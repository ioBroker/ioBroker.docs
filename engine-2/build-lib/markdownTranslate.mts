import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkStringify from 'remark-stringify';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import { SKIP, visit } from 'unist-util-visit';
import type { Processor } from 'unified';
import type { Root } from 'mdast';
import type { Node } from 'unist';
import { parseInline, renderInline, type Slot } from './markdownInline.mts';

/**
 * Translating a markdown document without taking it apart.
 *
 * The old way cut the text into lines, replaced every image, link and piece of inline code with a
 * placeholder like `§§IIIII_0§§` and sent one paragraph per request. Two things were wrong with
 * that. The placeholders do not survive a translation engine reliably - the code even carried a
 * comment about them coming back in cyrillic - and a paragraph on its own gives the engine no
 * context, so the same term came back translated three different ways in one document.
 *
 * Here the document is parsed once and never leaves its syntax tree. Only the *text* is collected
 * and sent; images, links, code and raw HTML are nodes of their own and are simply not part of the
 * payload, so there is nothing for the engine to break. What comes back is written into the same
 * nodes and the tree is serialised again.
 */

/**
 * One block of the document on its way to the engine and back.
 *
 * A block - a paragraph, a heading, a table cell - travels whole, so the engine reads a sentence
 * and not the pieces between its bold words. `value` is that sentence as HTML.
 */
interface TextRun {
    id: number;
    value: string;
    apply: (translated: string) => void;
}

/**
 * The nodes whose children are words rather than more blocks. Everything else - a list, a
 * blockquote, a table - only holds these.
 */
const BLOCKS = new Set(['paragraph', 'heading', 'tableCell']);

/** How often the paragraphs an answer lost, or whose formatting it changed, are sent again */
const RETRIES = 2;

/** Between these two comments a document is left alone, whatever stands in there */
const NO_TRANSLATE_START = /^<!--\s*notranslate\s*-->$/i;
const NO_TRANSLATE_END = /^<!--\s*\/\s*notranslate\s*-->$/i;

/**
 * How much text goes into one request.
 *
 * The engine takes far more than this in one go, but a smaller payload keeps a single failure cheap
 * and makes the answer easier to check: every chunk is verified on its own. It is also
 * what keeps an answer below the token limit a server sets by default - six thousand characters of
 * Russian are some three thousand tokens.
 */
const CHUNK_LIMIT = 6000;

/**
 * Reading and writing in one processor, so the two can never drift apart: whatever dialect is
 * parsed here is the dialect that is written back.
 *
 * Every stringify option is named although most of them are today's defaults. The target files are
 * regenerated on every run, so a changed default in a future release would rewrite two and a half
 * thousand documents in a single commit.
 */
function processor(): Processor<Root, undefined, undefined, Root, string> {
    return unified().use(remarkParse).use(remarkGfm).use(remarkFrontmatter, ['yaml', 'toml']).use(remarkStringify, {
        bullet: '-',
        bulletOrdered: '.',
        // '_' and not '*': with emphasis and strong both on '*', a bold run next to an italic
        // one produces a '***' that reads back as something else. Fourteen documents changed
        // their meaning that way.
        emphasis: '_',
        strong: '*',
        fence: '`',
        fences: true,
        rule: '-',
        listItemIndent: 'one',
        resourceLink: false,
        tightDefinitions: true,
        incrementListMarker: true,
    });
}

/** Whether a run carries anything a translator could work with */
function isWorthTranslating(value: string): boolean {
    // a run of digits, punctuation or whitespace costs quota and comes back unchanged
    return /\p{L}/u.test(value);
}

/**
 * Names that mean nothing in any other language.
 *
 * A heading that reads only "Sentry" came back as "Posten" in German and "Часовой" in Russian: the
 * engine sees an ordinary word and translates the guard, not the service the chapter is about
 * (mcm1957 in the forum, 17.09.2026). A run that is nothing but such a name therefore never
 * travels. Only the whole run counts - a name inside a sentence stays where it is, the sentence
 * around it still has to be translated.
 */
const PROPER_NAMES = new Set(
    [
        'Sentry',
        'Blockly',
        'ioBroker',
        'Node-RED',
        'JavaScript',
        'TypeScript',
        'Alexa',
        'Google Home',
        'Matter',
        'MQTT',
        'Zigbee',
        'Z-Wave',
        'KNX',
        'Modbus',
        'Docker',
        'GitHub',
        'Homematic',
        'Raspberry Pi',
        'npm',
        'JSON',
        'YAML',
    ].map(name => name.toLowerCase()),
);

function isProperName(value: string): boolean {
    return PROPER_NAMES.has(
        value
            .trim()
            .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '')
            .toLowerCase(),
    );
}

/**
 * What of a value travels: the words without the whitespace at both ends, or null when the value
 * is not sent at all - blank, nothing but digits and punctuation, or a name that means nothing in
 * any other language.
 *
 * The whitespace at the ends of a block belongs to the document, not to the sentence: the engine
 * hands the words back without it. Only the core travels, the rest is put back. The core is also
 * what the translation memory is keyed with, so both have to cut it the same way.
 */
function coreOf(value: string): { leading: string; core: string; trailing: string } | null {
    /*
     * Asked of the words only. The tags of the payload carry letters of their own - "span",
     * "translate" - so a table cell holding nothing but two pieces of code used to count as text: it
     * was sent, cost a request, and its key, the same for every such cell of the site, came back from
     * the memory with the space between the two placeholders lost, which turned "`ate` `att`" into a
     * single piece of code.
     */
    const words = value.replace(/<[^>]*>/g, '').replace(/&[a-z]+;|&#\d+;/gi, ' ');
    if (!words.trim() || !isWorthTranslating(words) || isProperName(words)) {
        return null;
    }
    const leading = /^\s*/.exec(value)![0];
    const trailing = /\s*$/.exec(value)![0];
    return { leading, core: value.slice(leading.length, value.length - trailing.length), trailing };
}

function escapeHtml(value: string): string {
    return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function unescapeHtml(value: string): string {
    return value
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&');
}

/**
 * Every piece of the tree that should be translated, in the order it is read in.
 *
 * `code`, `inlineCode` and `html` keep their content in a `value` of their own and have no text
 * children, so walking the text nodes never reaches them - that is what makes code and raw HTML
 * safe here without a single guard. Of the attributes only the ones a reader sees are taken: the
 * alt text of an image and the title of a link, never their address.
 *
 * @param tree the parsed document
 */
export function collectRuns(tree: Root): TextRun[] {
    const runs: TextRun[] = [];

    const add = (value: string, apply: (translated: string) => void): void => {
        const cut = coreOf(value);
        if (cut) {
            runs.push({ id: runs.length, value: cut.core, apply: text => apply(cut.leading + text + cut.trailing) });
        }
    };

    visitBlocks(tree, node => {
        const slots: Slot[] = [];
        const html = renderInline(node.children, slots);
        add(html, translated => (node.children = parseInline(translated, slots)));

        /*
         * What a reader sees but the sentence does not carry: the alt text of an image and the
         * title of a link. They sit in the slots, which stay out of the block's payload, so they
         * are sent on their own - short strings, and each is a sentence in itself anyway.
         *
         * Mutating them afterwards works because `parseInline` puts these very objects back into
         * the tree; it does not copy them.
         */
        for (const slot of slots) {
            const held = slot as Node & { alt?: string | null; title?: string | null };
            if (typeof held.alt === 'string') {
                add(escapeHtml(held.alt), translated => (held.alt = unescapeHtml(translated)));
            }
            if (typeof held.title === 'string') {
                add(escapeHtml(held.title), translated => (held.title = unescapeHtml(translated)));
            }
        }
    });

    return runs;
}

/** A node whose children are words: a paragraph, a heading, a table cell */
type Block = Node & { children: Node[]; depth?: number };

/**
 * Calls `onBlock` for every block that is translated, in the order it is read in, and leaves out
 * what stands between `<!-- notranslate -->` and `<!-- /notranslate -->`.
 *
 * `collectRuns` and the translation memory both walk the document this way, so the n-th block of
 * a document is the same block for both of them.
 */
function visitBlocks(tree: Root, onBlock: (node: Block) => void): void {
    let skipping = false;

    visit(tree, (node: Node & { value?: string; children?: Node[] }) => {
        if (node.type === 'html' && typeof node.value === 'string') {
            const html = node.value.trim();
            if (NO_TRANSLATE_START.test(html)) {
                skipping = true;
            } else if (NO_TRANSLATE_END.test(html)) {
                skipping = false;
            }
            return;
        }

        // everything whose children are words: paragraphs, headings, table cells
        if (!BLOCKS.has(node.type) || !node.children) {
            return;
        }

        if (!skipping) {
            onBlock(node as Block);
        }

        // its children are dealt with as one - do not walk into them again
        return SKIP;
    });
}

/**
 * Everything of a block except its words, in the order it is read in: the bold, italic and struck
 * through runs, the links, the code, the images.
 *
 * The same thing `shapeOf` looks at for the whole document, so a translation whose block has the
 * same inline shape as the source cannot be what makes the document fail the check at the end.
 * An image is known by its file name only: `replaceImages` in documentation.mts points the image of
 * a translated document back into the folder of the source, so the path differs while the picture
 * is the same.
 */
function inlineShapeOf(children: Node[]): string[] {
    const shape: string[] = [];
    const walk = (nodes: Node[]): void => {
        for (const child of nodes) {
            const node = child as Node & { url?: string; value?: string; children?: Node[] };
            if (node.type === 'text') {
                continue;
            }
            if (node.type === 'image') {
                shape.push(`image:${(node.url || '').split('/').pop()}`);
            } else if (node.type === 'link') {
                shape.push(`link:${node.url ?? ''}`);
            } else if (node.children) {
                shape.push(node.type);
            } else {
                shape.push(`${node.type}:${node.value ?? ''}`);
            }
            if (node.children) {
                walk(node.children);
                shape.push(`/${node.type}`);
            }
        }
    };
    walk(children);
    return shape;
}

/**
 * The pairs of source and translation a document and its existing translation hold, for the
 * translation memory - in the form the memory is asked with: the core of a run of the source as
 * `collectRuns` cuts it, and what the engine would have answered for it.
 *
 * This only works because `translateMarkdown` keeps the shape of a document: the n-th paragraph of
 * the translation is the translation of the n-th paragraph of the source. A translation that does
 * not have the same blocks of the same kind - one the old engine made, or one of a different version
 * of the source - gives nothing, rather than pairs that do not belong together.
 *
 * A block is only taken when its bold, italic, links and code stand in the translation exactly as
 * in the source. Google lost a bold word here and there; taken from the memory, such a block would
 * change the shape of the document, and the whole document would end up with the old engine.
 *
 * @param source the source document as it was translated
 * @param translated its translation
 */
export function pairTranslation(source: string, translated: string): [string, string][] {
    const blocksOf = (markdown: string): Block[] => {
        const blocks: Block[] = [];
        visitBlocks(parseForTranslation(processor(), markdown), node => blocks.push(node));
        return blocks;
    };
    const sourceBlocks = blocksOf(source);
    const translatedBlocks = blocksOf(translated);

    if (
        sourceBlocks.length !== translatedBlocks.length ||
        sourceBlocks.some(
            (block, i) => block.type !== translatedBlocks[i].type || block.depth !== translatedBlocks[i].depth,
        )
    ) {
        return [];
    }

    const pairs: [string, string][] = [];
    const keep = (from: string, to: string): void => {
        const cutFrom = coreOf(from);
        const cutTo = to.trim();
        if (cutFrom && cutTo) {
            pairs.push([cutFrom.core, cutTo]);
        }
    };

    sourceBlocks.forEach((block, i) => {
        if (
            inlineShapeOf(block.children).join('\u0000') !== inlineShapeOf(translatedBlocks[i].children).join('\u0000')
        ) {
            return;
        }

        // the same shape means the placeholders are numbered the same way in both
        const sourceSlots: Slot[] = [];
        const translatedSlots: Slot[] = [];
        const sourceHtml = renderInline(block.children, sourceSlots);
        keep(sourceHtml, renderInline(translatedBlocks[i].children, translatedSlots));

        translatedSlots.forEach((slot, j) => {
            const to = slot as Node & { alt?: string | null; title?: string | null };
            const from = sourceSlots[j] as Node & { alt?: string | null; title?: string | null };
            if (typeof from.alt === 'string' && typeof to.alt === 'string') {
                keep(escapeHtml(from.alt), escapeHtml(to.alt));
            }
            if (typeof from.title === 'string' && typeof to.title === 'string') {
                keep(escapeHtml(from.title), escapeHtml(to.title));
            }
        });
    });

    return pairs;
}

/**
 * The runs of one chunk as the one HTML document that is sent.
 *
 * The value of a run is already HTML: `renderInline` escaped the words and left the tags that
 * carry the formatting. Escaping it again here would send `&lt;b&gt;` and the engine would
 * translate the tag name.
 */
export function buildPayload(runs: TextRun[]): string {
    return runs.map(run => `<p id="${run.id}">${run.value}</p>`).join('\n');
}

/**
 * The formatting of a fragment: its tags, sorted, links and placeholders with their number. Their
 * order may change with the sentence, how many there are of each may not - a translation that drops
 * a `<b>`, or splits one in two because the words it held stand apart in the other language, breaks
 * the shape of the document.
 *
 * @param html a fragment as `renderInline` makes it, or as the engine answered it
 */
export function markupOf(html: string): string {
    return [...html.matchAll(/<(b|i|s|a|span)\b[^>]*>/gi)]
        .map(match => {
            const n = /\bdata-n\s*=\s*["']?(\d+)/i.exec(match[0])?.[1];
            return n === undefined ? match[1].toLowerCase() : `${match[1].toLowerCase()}:${n}`;
        })
        .sort()
        .join(' ');
}

/**
 * Reads the answer back apart.
 *
 * The ids are what makes this safe: an engine that drops or merges a paragraph is noticed here
 * instead of quietly shifting every following translation by one.
 *
 * @param html what the engine answered
 */
export function parsePayload(html: string): Map<number, string> {
    const result = new Map<number, string>();
    const pattern = /<p\b[^>]*\bid\s*=\s*["']?(\d+)["']?[^>]*>([\s\S]*?)<\/p>/gi;
    let match: RegExpExecArray | null;

    while ((match = pattern.exec(html)) !== null) {
        // the inner HTML is handed on as it is - parseInline reads the tags and unescapes the words
        result.set(parseInt(match[1], 10), match[2].trim());
    }

    return result;
}

/** Groups the runs so that no request grows past {@link CHUNK_LIMIT} */
export function chunkRuns(runs: TextRun[], limit = CHUNK_LIMIT): TextRun[][] {
    const chunks: TextRun[][] = [];
    let current: TextRun[] = [];
    let size = 0;

    for (const run of runs) {
        // a single run longer than the limit still has to go somewhere - on its own
        if (current.length && size + run.value.length > limit) {
            chunks.push(current);
            current = [];
            size = 0;
        }
        current.push(run);
        size += run.value.length;
    }
    if (current.length) {
        chunks.push(current);
    }

    return chunks;
}

/**
 * The shape of a document: everything except the words.
 *
 * Used to check the result against the original. Serialising a tree and parsing it again should
 * give the same tree, but it does not always: a readme that mixes raw HTML into a paragraph can
 * come back with the paragraph split and a following line of dashes turned into a heading. That
 * changes the document, not just its spelling, and it is not something to discover in production.
 *
 * Inside a paragraph, a heading or a table cell only counts what it holds, not in which order: a
 * translation puts the bold word and the code where its own grammar wants them. "Click **Save** in
 * `Admin`" is "Klicken Sie in `Admin` auf **Speichern**" - the same block, and the strict order
 * would have thrown it out and sent the whole document to the old engine. A lost link, a lost
 * piece of code or a paragraph that became two is still caught.
 *
 * @param tree a parsed document
 */
function shapeOf(tree: Root): string[] {
    const shape: string[] = [];

    const signatureOf = (
        node: Node & { url?: string; value?: string; depth?: number; lang?: string | null },
    ): string | null => {
        switch (node.type) {
            case 'text':
            case 'yaml':
            case 'toml':
                // the words are what changes - they are not part of the shape
                return null;
            case 'link':
            case 'image':
                return `${node.type}:${node.url ?? ''}`;
            case 'code':
                return `code:${node.lang ?? ''}:${node.value ?? ''}`;
            case 'inlineCode':
            case 'html':
                return `${node.type}:${node.value ?? ''}`;
            case 'heading':
                return `heading:${node.depth ?? ''}`;
            default:
                return node.type;
        }
    };

    const inlineOf = (children: Node[], into: string[]): void => {
        for (const child of children) {
            const signature = signatureOf(child);
            if (signature !== null) {
                into.push(signature);
            }
            const nested = (child as Node & { children?: Node[] }).children;
            if (nested) {
                inlineOf(nested, into);
            }
        }
    };

    visit(tree, (node: Node & { children?: Node[] }) => {
        const signature = signatureOf(node);
        if (signature !== null) {
            shape.push(signature);
        }
        if (BLOCKS.has(node.type) && node.children) {
            const inline: string[] = [];
            inlineOf(node.children, inline);
            shape.push(...inline.sort());
            return SKIP;
        }
    });

    return shape;
}

/**
 * Cuts every row of a table down to the width of its header.
 *
 * A readme now and then carries a row with one cell more than its header:
 *
 *     | Setting | Description |
 *     |---------|-------------|
 *     | Border radius (px) | Rounded corner radius for cards | `4` |
 *
 * GFM throws the extra cell away when it renders, so nobody has ever seen that `4` on the site.
 * The parser keeps it, and writing the tree back then widens the whole table by an empty column -
 * a table that suddenly has three columns where it had two. Cutting the row to the header's width
 * changes nothing about what a reader sees and lets the document survive being written back.
 *
 * @param tree the parsed document
 */
function trimRaggedTables(tree: Root): void {
    visit(tree, 'table', (table: Node & { children?: (Node & { children?: Node[] })[] }) => {
        const width = table.children?.[0]?.children?.length;
        if (!width) {
            return;
        }
        for (const row of table.children!) {
            if (!row.children) {
                continue;
            }
            // too many: GFM drops what is beyond the header, so nobody misses it
            if (row.children.length > width) {
                row.children.length = width;
            }
            // too few: GFM fills the row up with empty cells, and so does writing it back
            while (row.children.length < width) {
                row.children.push({ type: 'tableCell', children: [] } as unknown as Node);
            }
        }
    });
}

/**
 * What the caller has to provide: something that translates one HTML document. `retry` says that
 * these paragraphs came back wrong before - an engine may take more care with them.
 */
export type HtmlTranslator = (html: string, retry?: boolean) => Promise<string>;

/**
 * Where translations of single runs are kept between two runs of the build - see
 * translationMemory.mts. Asked with the core of a run, as `collectRuns` cuts it.
 */
export interface TranslationCache {
    get(source: string): string | undefined;
    set(source: string, translated: string): void;
}

/** The document as `translateMarkdown` reads it - parsed, and with its tables cut to the width of their header */
function parseForTranslation(md: ReturnType<typeof processor>, markdown: string): Root {
    const tree = md.parse(markdown);
    trimRaggedTables(tree);
    return tree;
}

/** Throws if two shapes differ, naming the first place where they do */
function assertSameShape(before: string[], after: string[], what: string): void {
    if (before.join('\u0000') !== after.join('\u0000')) {
        const at = before.findIndex((entry, i) => entry !== after[i]);
        throw new Error(
            `${what}: at position ${at} it read ${JSON.stringify(before[at])} and now reads ${JSON.stringify(after[at])}`,
        );
    }
}

/**
 * Translates a markdown document.
 *
 * @param markdown the document, frontmatter included
 * @param translateHtml sends one HTML payload to the translation engine
 * @param memory the runs translated before - only what is not in there is sent
 */
export async function translateMarkdown(
    markdown: string,
    translateHtml: HtmlTranslator,
    memory?: TranslationCache,
): Promise<string> {
    const md = processor();
    const tree = parseForTranslation(md, markdown);
    const runs = collectRuns(tree);

    if (!runs.length) {
        // nothing but code, images and punctuation - the document is already what it will be
        return markdown;
    }

    const before = shapeOf(parseForTranslation(md, markdown));

    /*
     * A document whose markdown does not survive being written back fails the check at the end,
     * whatever the translation did - seven of the eighteen hundred sources are like that. Finding
     * it out here costs nothing; at the end it has been paid for, and then the old engine pays for
     * the same document a second time.
     */
    assertSameShape(before, shapeOf(md.parse(md.stringify(tree))), 'The document does not survive being written back');

    /*
     * A paragraph that was translated before is taken from the memory. That is what makes a change
     * to one sentence of a readme cost one sentence: the hash in the header only says that the
     * document changed, not where.
     */
    const pending = runs.filter(run => {
        const known = memory?.get(run.value);
        if (known === undefined) {
            return true;
        }
        run.apply(known);
        return false;
    });

    // the chunks are independent of each other; how many run at once is the engine's business
    const fresh: [string, string][] = [];
    await Promise.all(
        chunkRuns(pending).map(async chunk => {
            const translated = parsePayload(await translateHtml(buildPayload(chunk)));

            /*
             * A language model now and then leaves out a paragraph of fifty, or drops or splits a
             * `<b>` in one. Either fails the whole document, which then went to the old engine line
             * by line - for the review of November 2026 that happened in two runs out of two, each
             * time for another paragraph. Only the paragraphs that came back wrong go again, on
             * their own: what goes wrong is chance, not the paragraph.
             */
            for (let round = 0; ; round++) {
                const faulty = chunk.filter(run => {
                    const text = translated.get(run.id);
                    return text === undefined || markupOf(text) !== markupOf(run.value);
                });
                if (!faulty.length) {
                    break;
                }
                if (round >= RETRIES) {
                    throw new Error(
                        `The translation lost ${faulty.length} of ${chunk.length} paragraphs or changed their formatting (ids ${faulty
                            .map(run => run.id)
                            .join(', ')}) - the document is left untranslated rather than half translated`,
                    );
                }
                const again = parsePayload(await translateHtml(buildPayload(faulty), true));
                for (const run of faulty) {
                    const text = again.get(run.id);
                    if (text !== undefined) {
                        translated.set(run.id, text);
                    }
                }
            }

            for (const run of chunk) {
                const text = translated.get(run.id)!;
                run.apply(text);
                fresh.push([run.value, text]);
            }
        }),
    );

    const result = md.stringify(tree);

    /*
     * The last check: read the result back and compare it with what went in. Everything that is
     * not a word has to be in the same place - the same links, the same code, the same headings.
     * A document that does not survive this is handed back untouched, so the caller can fall back
     * to the older `translateMD` instead of writing something broken.
     */
    assertSameShape(before, shapeOf(md.parse(result)), 'The document did not survive being written back');

    /*
     * Only now into the memory: a translation that broke the document would break it again the next
     * time it came out of there, and send the document to the old engine on every run.
     */
    for (const [source, translated] of fresh) {
        memory?.set(source, translated);
    }

    return result;
}
