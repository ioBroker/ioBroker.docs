import fs from 'node:fs';
import path from 'node:path';
import type { Languages } from '../types.js';
import { toHtml } from './prerender.js';
import { DEFAULT_LANGUAGE, LANGUAGES, escapeHtml, withLanguage } from './siteData.js';

/**
 * The privacy policy as a plain page: /privacy-static.
 *
 * /policy is a page of the app. A browser gets the shell and the app draws the text into it, a
 * crawler the list in `prerender.ts` knows gets it prerendered - and every other client reads a
 * page without a word of the policy in it. The checks of the app stores are such clients: the
 * plugin directory of OpenAI reported the policy of the ChatGPT plugin as "not accessible"
 * (12.12.2026), because its checker is none of the crawlers in that list.
 *
 * This page is the same document, `<lang>/privacy.md`, rendered on the server into HTML that needs
 * no script and no stylesheet from elsewhere: whatever fetches the address gets the whole text in
 * the first answer. It is the address to give where a privacy policy URL is asked for. The text is
 * the one of /policy and changes with it; the canonical link names /policy, so a search engine
 * keeps that one.
 */

const ROUTE = '/privacy-static';

const WORDS: Record<string, Record<Languages, string>> = {
    title: { en: 'Privacy Policy', de: 'Datenschutzerklärung', ru: 'Политика конфиденциальности' },
    description: {
        en: 'Privacy policy of ioBroker GmbH for the website, the apps and the services of ioBroker.',
        de: 'Datenschutzerklärung der ioBroker GmbH für die Website, die Apps und die Dienste von ioBroker.',
        ru: 'Политика конфиденциальности ioBroker GmbH для сайта, приложений и сервисов ioBroker.',
    },
    imprint: { en: 'Imprint', de: 'Impressum', ru: 'О компании' },
    onSite: { en: 'This policy on the website', de: 'Diese Erklärung auf der Website', ru: 'Эта политика на сайте' },
    languages: { en: 'Languages', de: 'Sprachen', ru: 'Языки' },
} as const;

const LANGUAGE_NAMES: Record<Languages, string> = { en: 'English', de: 'Deutsch', ru: 'Русский' };

/*
 * The values of DESIGN.md, written out because this page carries no theme: the surface ladder, the
 * reading blues, the one hairline, the `//` before a section title. Light or dark is what the
 * reader's system asks for - there is no switch without a script.
 */
const STYLE = `
@font-face{font-family:Roboto;src:url(/Roboto-Regular.woff2) format('woff2');font-weight:400;font-display:swap}
@font-face{font-family:Roboto;src:url(/Roboto-Bold.woff2) format('woff2');font-weight:700;font-display:swap}
@font-face{font-family:Audiowide;src:url(/Audiowide-Regular.woff2) format('woff2');font-display:swap}
:root{color-scheme:light dark;--canvas:#FFFFFF;--surface:#E6EEF7;--text:#005894;--heading:#005894;--subtle:#3A678C;--accent:#1D90CA;--link:#005894;--hairline:rgba(0,88,148,0.14)}
@media (prefers-color-scheme:dark){:root{--canvas:#080B1C;--surface:#031D38;--text:#FFFFFF;--heading:#1D90CA;--subtle:rgba(255,255,255,0.55);--link:#7ec3f3;--hairline:rgba(126,195,243,0.14)}}
*{box-sizing:border-box}
body{margin:0;background:var(--canvas);color:var(--text);font:16px/1.7 Roboto,Arial,sans-serif}
.wrap{max-width:840px;margin:0 auto;padding:0 24px}
header{border-bottom:1px solid var(--hairline)}
header .wrap{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding-top:20px;padding-bottom:20px}
.brand{display:flex;align-items:center;gap:10px;color:var(--heading);font-family:Audiowide,Roboto,Arial,sans-serif;font-size:20px;text-decoration:none}
.languages a{margin-left:14px}
.languages a[aria-current]{color:var(--text);font-weight:700;text-decoration:none}
a{color:var(--link)}
a:focus-visible{outline:none;box-shadow:0 0 0 2px var(--accent);border-radius:2px}
h1,h2,h3{color:var(--heading);line-height:1.3}
h1{font-family:Audiowide,Roboto,Arial,sans-serif;font-weight:400;font-size:32px;margin:40px 0 28px}
h2{font-size:22px;margin:40px 0 12px}
h2::before{content:'// ';color:var(--accent)}
h3{font-size:18px;margin:28px 0 8px}
html[lang=ru] h1,html[lang=ru] .brand{font-family:Roboto,Arial,sans-serif;font-weight:700}
img{max-width:100%;height:auto}
code{background:var(--surface);padding:1px 5px;border-radius:4px}
footer{border-top:1px solid var(--hairline);margin-top:56px;color:var(--subtle);font-size:14px}
footer .wrap{padding-top:20px;padding-bottom:40px}
footer a{color:inherit}
`;

interface CachedPage {
    mtimeMs: number;
    html: string;
}

const cache = new Map<Languages, CachedPage>();

function say(key: keyof typeof WORDS, lang: Languages): string {
    return WORDS[key][lang] || WORDS[key][DEFAULT_LANGUAGE];
}

function build(source: string, lang: Languages, origin: string): string {
    const languages = LANGUAGES.map(language => {
        const current = language === lang ? ' aria-current="page"' : '';
        return `<a href="${escapeHtml(withLanguage(ROUTE, language))}" hreflang="${language}" lang="${language}"${current}>${LANGUAGE_NAMES[language]}</a>`;
    }).join('');
    const title = say('title', lang);

    return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} - ioBroker</title>
<meta name="description" content="${escapeHtml(say('description', lang))}">
<link rel="canonical" href="${escapeHtml(origin + withLanguage('/policy', lang))}">
<link rel="icon" href="/favicon.ico" sizes="any">
<style>${STYLE.trim()}</style>
</head>
<body>
<header><div class="wrap">
<a class="brand" href="/"><img src="/brand/iobroker-bildmarke.svg" width="32" height="32" alt="">ioBroker</a>
<nav class="languages" aria-label="${escapeHtml(say('languages', lang))}">${languages}</nav>
</div></header>
<main class="wrap">
${toHtml(source)}
</main>
<footer><div class="wrap">
<a href="${escapeHtml(withLanguage('/policy', lang))}">${escapeHtml(say('onSite', lang))}</a> · <a href="${escapeHtml(withLanguage('/imprint', lang))}">${escapeHtml(say('imprint', lang))}</a> · © ioBroker GmbH
</div></footer>
</body>
</html>
`;
}

/**
 * The page in a language, or null when the document is missing on the disk.
 *
 * Rendered once per change of the document: the markdown pass is the only work in it.
 *
 * @param publicDir the directory the site is served from, with `<lang>/privacy.md` in it
 * @param lang the language of the page
 * @param origin the address of the site, for the canonical link
 */
export function staticPolicyPage(publicDir: string, lang: Languages, origin: string): string | null {
    const file = path.join(publicDir, lang, 'privacy.md');
    let mtimeMs: number;
    try {
        mtimeMs = fs.statSync(file).mtimeMs;
    } catch {
        return lang === DEFAULT_LANGUAGE ? null : staticPolicyPage(publicDir, DEFAULT_LANGUAGE, origin);
    }
    const cached = cache.get(lang);
    if (cached?.mtimeMs === mtimeMs) {
        return cached.html;
    }
    const html = build(fs.readFileSync(file, 'utf-8'), lang, origin);
    cache.set(lang, { mtimeMs, html });
    return html;
}
