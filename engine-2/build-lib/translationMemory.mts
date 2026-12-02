import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

import * as utils from './utils.mts';
import * as consts from './consts.mts';
import { pairTranslation, type TranslationCache } from './markdownTranslate.mts';

/**
 * The translation memory: every paragraph, heading and table cell that was translated once, keyed
 * by its source text, one file per language pair.
 *
 * Without it a document was translated whole whenever its hash changed. A readme that got one new
 * sentence went to the engine with all its other paragraphs again, into every language. The run of
 * 21.11.2026 sent 5.9 million characters of documents that had a translation already, of which
 * 0.48 million were new or changed; the one of 15.09.2026 sent 4.9 million for 0.085 million.
 *
 * The files are a cache and not part of the repository: `ensureTranslationMemory` fills them again
 * out of the documents themselves, for nothing, whenever they are missing - see `pairTranslation`.
 */

const MEMORY_DIR = path.join(import.meta.dirname, '..', 'translation-memory');
const REPO_DIR = path.join(consts.SRC_DOC_DIR, '..');

/** One line of a memory file */
interface MemoryLine {
    /** the key: a hash of the source text */
    k: string;
    /** the translation */
    t: string;
}

/** The memory of one language pair */
export class TranslationMemory implements TranslationCache {
    private readonly entries = new Map<string, string>();
    readonly file: string;
    hits = 0;
    misses = 0;

    // no parameter properties here: node strips types, it does not compile them
    constructor(fromLang: string, toLang: string) {
        this.file = path.join(MEMORY_DIR, `${fromLang}-${toLang}.jsonl`);
        if (fs.existsSync(this.file)) {
            for (const line of fs.readFileSync(this.file, 'utf-8').split('\n')) {
                if (!line) {
                    continue;
                }
                try {
                    const entry = JSON.parse(line) as MemoryLine;
                    // a later line is the newer translation of the same text
                    this.entries.set(entry.k, entry.t);
                } catch {
                    // the last line of a run that was killed while writing - what stands before it is fine
                }
            }
        }
    }

    /** The key of a source text. 132 bits of a hash: no two paragraphs of this site will ever share one */
    static key(source: string): string {
        return crypto.createHash('sha256').update(source).digest('base64url').slice(0, 22);
    }

    get size(): number {
        return this.entries.size;
    }

    get(source: string): string | undefined {
        const translated = this.entries.get(TranslationMemory.key(source));
        if (translated === undefined) {
            this.misses++;
        } else {
            this.hits++;
        }
        return translated;
    }

    /**
     * Keeps a translation. Written at once and line by line: what was paid for is not lost when the
     * run stops halfway.
     */
    set(source: string, translated: string): void {
        const k = TranslationMemory.key(source);
        if (this.entries.get(k) === translated) {
            return;
        }
        this.entries.set(k, translated);
        fs.mkdirSync(MEMORY_DIR, { recursive: true });
        fs.appendFileSync(this.file, `${JSON.stringify({ k, t: translated } satisfies MemoryLine)}\n`);
    }

    /** Replaces the whole memory, written in one go */
    replace(pairs: Map<string, string>): void {
        this.entries.clear();
        const lines: string[] = [];
        for (const [source, translated] of pairs) {
            const k = TranslationMemory.key(source);
            this.entries.set(k, translated);
            lines.push(JSON.stringify({ k, t: translated } satisfies MemoryLine));
        }
        fs.mkdirSync(MEMORY_DIR, { recursive: true });
        fs.writeFileSync(this.file, lines.length ? `${lines.join('\n')}\n` : '');
    }
}

const memories = new Map<string, TranslationMemory>();

/** The memory of one language pair, read once per run */
export function getMemory(fromLang: string, toLang: string): TranslationMemory {
    const name = `${fromLang}-${toLang}`;
    let memory = memories.get(name);
    if (!memory) {
        memory = new TranslationMemory(fromLang, toLang);
        memories.set(name, memory);
    }
    return memory;
}

/** The hits and misses of all memories used in this run, for the log */
export function memoryStats(): { hits: number; misses: number } {
    let hits = 0;
    let misses = 0;
    for (const memory of memories.values()) {
        hits += memory.hits;
        misses += memory.misses;
    }
    return { hits, misses };
}

/**
 * A key for a plain text instead of a run of a document - a title, the name of a badge, a word of
 * the user interface. Such a text is sent without HTML escaping and comes back without it, so it
 * must not meet the run of a document that happens to read the same.
 */
export function textKey(text: string): string {
    return `text:${text}`;
}

/**
 * What a document is translated from: its body without the license, the changelog and the badges,
 * which is also what the hash in the header of its translation is made of - see `translateFile`.
 */
function translatableBody(text: string): { title: string; body: string } {
    const { header, body } = utils.extractHeader(text);
    const { body: withoutBadges } = utils.extractBadges(utils.extractLicenseAndChangelog(body).body);
    return { title: header.title || utils.getTitle(withoutBadges), body: withoutBadges };
}

/** How far back in the history of a source its translated version is looked for */
const HISTORY_DEPTH = 30;

function git(args: string[]): string | null {
    try {
        return execFileSync('git', ['-C', REPO_DIR, ...args], {
            maxBuffer: 1 << 28,
            stdio: ['ignore', 'pipe', 'ignore'],
        }).toString('utf-8');
    } catch {
        return null;
    }
}

/**
 * The committed versions of a file, newest first
 *
 * @yields {string} the content of the file as one commit holds it
 */
function* committedVersions(file: string): Generator<string> {
    const relative = path.relative(REPO_DIR, file).replace(/\\/g, '/');
    const commits = git(['log', `-n${HISTORY_DEPTH}`, '--format=%H', '--', relative]);
    for (const commit of (commits || '').split('\n').filter(Boolean)) {
        const content = git(['show', `${commit}:${relative}`]);
        if (content !== null) {
            yield content;
        }
    }
}

/**
 * Fills the memory of one language pair out of the documents and their translations.
 *
 * A translation is only taken when the hash in its header says which version of the source it was
 * made from, and that version is at hand: the source as it is on disk, or else one of its committed
 * versions. That is what covers the documents that are out of date - the readme was downloaded
 * again, its translation is still the one of an older version, and exactly the paragraphs of that
 * older version are the ones the next run does not have to pay for.
 *
 * @returns how many documents gave pairs and how many pairs there are
 */
export function buildTranslationMemory(fromLang: string, toLang: string): { documents: number; pairs: number } {
    const pairs = new Map<string, string>();
    let documents = 0;

    for (const file of utils.getAllFiles(consts.SRC_DOC_DIR + fromLang, true)) {
        const sourceFile = file.replace(/\\/g, '/');
        const targetFile = sourceFile.replace(`/${fromLang}/`, `/${toLang}/`);
        if (!fs.existsSync(targetFile)) {
            continue;
        }
        const sourceText = fs.readFileSync(sourceFile, 'utf-8');
        if (utils.extractHeader(sourceText).header.translatedFrom) {
            continue;
        }
        const targetText = fs.readFileSync(targetFile, 'utf-8');
        const targetHeader = utils.extractHeader(targetText).header;
        if (targetHeader.translatedFrom !== fromLang || !targetHeader.hash) {
            continue;
        }

        let source: { title: string; body: string } | null = translatableBody(sourceText);
        if (utils.getFileHash(source.body) !== targetHeader.hash) {
            source = null;
            for (const version of committedVersions(sourceFile)) {
                const candidate = translatableBody(version);
                if (utils.getFileHash(candidate.body) === targetHeader.hash) {
                    source = candidate;
                    break;
                }
            }
            if (!source) {
                continue;
            }
        }

        const found = pairTranslation(source.body, translatableBody(targetText).body);
        if (found.length) {
            documents++;
        }
        for (const [from, to] of found) {
            pairs.set(from, to);
        }
        if (source.title && targetHeader.title) {
            pairs.set(textKey(source.title), targetHeader.title);
        }
    }

    getMemory(fromLang, toLang).replace(pairs);
    return { documents, pairs: pairs.size };
}

/**
 * Makes sure every language pair has its memory - builds the missing ones out of the documents.
 *
 * @param rebuild build all of them again, which also drops what is no longer used anywhere
 */
export function ensureTranslationMemory(rebuild?: boolean): void {
    for (const fromLang of consts.SYNC_LANGUAGES) {
        for (const toLang of consts.SYNC_LANGUAGES) {
            if (fromLang === toLang) {
                continue;
            }
            const memory = getMemory(fromLang, toLang);
            if (!rebuild && fs.existsSync(memory.file)) {
                continue;
            }
            const result = buildTranslationMemory(fromLang, toLang);
            console.log(
                `Translation memory ${fromLang} => ${toLang}: ${result.pairs} entries out of ${result.documents} documents`,
            );
        }
    }
}
