'use strict';

import fs from 'node:fs';
import path from 'node:path';
import httpModule from 'node:http';
import httpsModule from 'node:https';
import http2Module from 'node:http2';
import type { Express, Request, Response, NextFunction } from 'express';
import express from 'express';
import { configurePrerender, crawlerName, isCrawler, pickLanguage, renderPage } from './prerender.js';
import { DEFAULT_LANGUAGE, escapeHtml, isLanguage, readJson, walk, type JsonPage } from './siteData.js';
import { buildSitemapIndex, buildSitemapPart } from './sitemap.js';
import { legacyTarget } from './legacyPages.js';
import { staticPolicyPage } from './staticPolicy.js';
import bodyParser from 'body-parser';
import compression from 'compression';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';

import Logger from './logger.js';
import { startSnapshotRunner } from './snapshotRunner.js';
import type { AppConfig } from '../types.js';

// HTTP(S) module depending on `secure`

const logger = new Logger();

// Brute-force protection
// `skipSuccessfulRequests` replaces the former `req.brute.reset()`: only responses >= 400 count.
const bruteforce = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { error: { text: 'Too many requests in this time frame.' } },
    // The server runs directly on 443 without a reverse proxy, so `trust proxy` is intentionally disabled.
    // An `X-Forwarded-For` here can only be spoofed by the client - the warning would be a false positive.
    validate: { xForwardedForHeader: false },
});

// App container
type ServerLike = httpModule.Server | httpsModule.Server | http2Module.Http2SecureServer;

const app: {
    app: Express;
    server: ServerLike | null;
} = {
    app: express(),
    server: null,
};

// Additional types for configuration and redirects
type SiteConfig = AppConfig['sites'][number];

type RedirectsMap = Record<string, string>;

// Normalize port
function normalizePort(val: string | number): number | string | false {
    const port = parseInt(String(val), 10);

    if (isNaN(port)) {
        return val;
    }

    if (port >= 0) {
        return port;
    }

    return false;
}

function httpGet(url: string): Promise<string> {
    return new Promise((resolve, reject) => {
        const lib = url.startsWith('https') ? httpsModule : httpModule;
        const request = lib.get(url, (response: any) => {
            if (response.statusCode < 200 || response.statusCode > 299) {
                reject(new Error(`Failed to load page, status code: ${response.statusCode}`));
            }
            const body: Uint8Array[] = [];
            response.on('data', (chunk: Uint8Array) => body.push(chunk));
            response.on('end', () => resolve(Buffer.concat(body).toString()));
        });
        request.on('error', (err: Error) => reject(err));
    });
}

/**
 * Answers out of a small cache in front of a host that sends no CORS header.
 *
 * The browser cannot ask those hosts itself, so every visitor's request turns into a request of
 * ours - and the two product catalogues change a few times a year, not a few times a second. When
 * the upstream is unreachable a stale answer is served instead of an error: an old price list is
 * worth more to a reader than an empty page.
 */
const proxyCache = new Map<string, { at: number; body: string }>();

function cachedProxy(url: string, maxAgeMs: number): (req: Request, res: Response) => void {
    return (_req: Request, res: Response): void => {
        const cached = proxyCache.get(url);
        const send = (body: string, state: string): void => {
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Cache-Control', `public, max-age=${Math.round(maxAgeMs / 1000)}`);
            res.setHeader('X-Cache', state);
            res.send(body);
        };

        if (cached && Date.now() - cached.at < maxAgeMs) {
            send(cached.body, 'hit');
            return;
        }

        httpGet(url)
            .then(body => {
                proxyCache.set(url, { at: Date.now(), body });
                send(body, 'miss');
            })
            .catch((error: unknown) => {
                console.error(`Cannot fetch ${url}: ${String(error)}`);
                if (cached) {
                    send(cached.body, 'stale');
                    return;
                }
                res.status(502).json({ error: 'upstream-unavailable' });
            });
    };
}

/** The catalogues are edited by hand and rarely - ten minutes is short enough for that */
const PRODUCTS_CACHE_MS = 10 * 60 * 1000;

/** The forum counter is generated every few hours, so the same order of magnitude fits */
const FORUM_CACHE_MS = 10 * 60 * 1000;

/** A year - what the HSTS preload list asks for as the least, and what most sites send */
const HSTS_MAX_AGE = 365 * 24 * 60 * 60;

/**
 * The request handler for the HTTP/2 server, which answers HTTP/1.1 on the same port as well.
 *
 * Express does not know HTTP/2. For every request it swaps the prototypes of `req` and `res` for its
 * own, and those lead back to `http.IncomingMessage` and `http.ServerResponse`. An HTTP/2 request
 * keeps its `url`, `method` and `headers` on `Http2ServerRequest.prototype`, though, so it would lose
 * them there - and every request would end in an error. HTTP/2 requests are therefore handed to a
 * view of the app whose prototypes carry the methods of express on top of the HTTP/2 classes.
 * HTTP/1.1 requests are the ordinary ones and go to the app as before.
 */
function http2Handler(
    expressApp: Express,
): (req: httpModule.IncomingMessage | http2Module.Http2ServerRequest, res: unknown) => void {
    const withApp = { app: { configurable: true, enumerable: true, writable: true, value: expressApp } };
    const request = Object.create(
        Object.create(http2Module.Http2ServerRequest.prototype, Object.getOwnPropertyDescriptors(express.request)),
        withApp,
    );
    const response = Object.create(
        Object.create(http2Module.Http2ServerResponse.prototype, Object.getOwnPropertyDescriptors(express.response)),
        withApp,
    );
    // `handle` takes the prototypes from `this.request` and `this.response`; router and settings are the app's
    const http2App = Object.create(expressApp, { request: { value: request }, response: { value: response } }) as {
        handle: (req: unknown, res: unknown) => void;
    };

    return (req, res): void => {
        if (!(req instanceof http2Module.Http2ServerRequest)) {
            expressApp(req, res as httpModule.ServerResponse);
            return;
        }
        // HTTP/2 names the host in `:authority`, but `req.hostname` reads the `Host` header only
        if (!req.headers.host && req.headers[':authority']) {
            req.headers.host = req.headers[':authority'];
        }
        http2App.handle(req, res);
    };
}

export default function init(config: AppConfig): {
    app: Express;
    server: ServerLike | null;
} {
    const port = normalizePort(process.env.PORT || config.port || 443);

    let httpsOptions: httpsModule.ServerOptions | Record<string, never>;
    if (!config.secure) {
        httpsOptions = {};
    } else {
        httpsOptions = {
            key: fs.readFileSync(config.certs.key || `${import.meta.dirname}/certs/cert.key`),
            cert: fs.readFileSync(config.certs.cert || `${import.meta.dirname}/certs/cert.crt`),
            ca: fs.readFileSync(config.certs.chain || `${import.meta.dirname}/certs/chain.crt`),
        };
    }

    app.app.disable('x-powered-by');

    /*
     * HSTS: from the first answer on, the browser asks this host by HTTPS only. It comes first, so
     * that the redirects of the other host names below carry it as well. Only on the HTTPS server -
     * a browser ignores the header over plain HTTP, and port 80 is not this server anyway.
     */
    if (config.secure && config.hsts !== false) {
        const hsts = config.hsts || {};
        const value = [
            `max-age=${hsts.maxAge ?? HSTS_MAX_AGE}`,
            hsts.includeSubDomains ? 'includeSubDomains' : '',
            hsts.preload ? 'preload' : '',
        ]
            .filter(Boolean)
            .join('; ');
        console.log(`Strict-Transport-Security: ${value}`);
        app.app.use((_req: Request, res: Response, next: NextFunction): void => {
            res.setHeader('Strict-Transport-Security', value);
            next();
        });
    }

    /*
     * The address the site is published under - not the one a request came in on, or a test server
     * would name itself as the page to index. The prerendered pages, the sitemap and the redirect
     * below all take it from here.
     */
    const siteOrigin = (config.prerender?.origin || 'https://www.iobroker.com').replace(/\/+$/, '');

    /*
     * The other names of the site - www.iobroker.net, where it lived before, and iobroker.com - send
     * their visitors to that one address, path and query included, so that old links keep working and
     * a search engine moves the pages over instead of finding each of them twice.
     *
     * Only GET and HEAD: the upload further down is a POST, and a client following a 301 repeats it
     * as a GET without its body.
     */
    const redirectHosts = (config.redirectHosts || []).map(host => host.toLowerCase());
    if (redirectHosts.length) {
        app.app.use((req: Request, res: Response, next: NextFunction): void => {
            if (
                (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') &&
                redirectHosts.includes(req.hostname.toLowerCase())
            ) {
                // other sites read the adapter documents from here - without this header their
                // browsers stop at the redirect instead of following it
                res.set('Access-Control-Allow-Origin', '*');
                res.redirect(301, `${siteOrigin}${req.originalUrl}`);
                return;
            }
            next();
        });
    }

    // Compress every response. Must be registered before the static handlers below,
    // otherwise the site is delivered uncompressed - nothing else in front of it does gzip.
    app.app.use(compression());

    // X\-Frame\-Options
    app.app.use((req: Request, res: Response, next: NextFunction) => {
        res.set('X-Frame-Options', 'SAMEORIGIN');
        next();
    });

    /*
     * /docu/, the documentation of the old site, is gone for good (02.11.2026). It answers with
     * 410 Gone instead of 404: Google treats 410 as "removed on purpose" and drops the addresses
     * from the index and from crawling a little sooner, and it stops spending the crawl on the
     * hundreds of `/docu/index-NNN.htm?page_id=...` it still knows. `noindex` on top for every other
     * crawler. robots.txt keeps the path open, otherwise no crawler would ever see this answer.
     *
     * Registered before the sites below, so that an old config.json that still lists /docu/
     * cannot bring it back.
     */
    app.app.use('/docu', (_req: Request, res: Response): void => {
        res.status(410)
            .set('X-Robots-Tag', 'noindex')
            .type('html')
            .send(
                '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
                    '<meta name="robots" content="noindex"><title>Gone | ioBroker</title></head>' +
                    '<body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.5">' +
                    '<h1>This page no longer exists</h1>' +
                    '<p>The old documentation under /docu/ has been removed. The current documentation is at <a href="/docs">www.iobroker.com/docs</a>.</p>' +
                    '<p lang="de">Die alte Dokumentation unter /docu/ wurde entfernt. Die aktuelle Dokumentation finden Sie unter <a href="/docs?lang=de">www.iobroker.com/docs</a>.</p>' +
                    '</body></html>',
            );
    });

    config.sites?.forEach((site: SiteConfig) => {
        console.log(`Install path ${site.route} => ${site.path}`);
        let redirects: RedirectsMap | undefined;
        if (site.redirects && fs.existsSync(site.redirects)) {
            try {
                // `require` of a JSON file - the module system has no such thing any more, and
                // reading the file says plainly what was meant by it
                redirects = JSON.parse(fs.readFileSync(site.redirects, 'utf-8')) as RedirectsMap;
            } catch (e) {
                console.error(`Cannot read ${site.redirects}: ${e}`);
            }
        }
        app.app.use(site.route, (req: Request, res: Response, next: NextFunction) => {
            /*
             * These are archives, kept for readers, not for search engines. robots.txt does not
             * block them for that very reason: a crawler that may not fetch a page never sees this
             * header, and an address known from a link stays in the index as "blocked by robots.txt".
             */
            res.setHeader('X-Robots-Tag', 'noindex');

            if (req.url.endsWith('.html')) {
                req.url = req.url.replace(/\.html$/, '.htm');
            } else if (req.url.endsWith('/')) {
                req.url += 'index.htm';
            }

            if (redirects) {
                const name = req.url.split('?')[0].replace(/^\//, '');
                if (redirects[name]) {
                    return res.redirect(redirects[name]);
                }
            }

            if (req.url.startsWith('/.git')) {
                res.status(404).send('not found');
            } else {
                express.static(site.path)(req, res, next);
            }
        });
    });

    /*
     * The pages of the site that stood on iobroker.com before the relaunch: they answered with
     * 404 until 17.09.2026, although a search engine still knows them and other sites still link
     * to them. `legacyPages.ts` says where each of them leads today.
     *
     * Before the static handler and before the page handler, because none of those addresses is a
     * file or a route of the app - and only GET and HEAD, so that nothing that carries a body is
     * repeated as a GET without it.
     */
    app.app.use((req: Request, res: Response, next: NextFunction): void => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
            next();
            return;
        }
        const target = legacyTarget(req.originalUrl);
        if (!target) {
            next();
            return;
        }
        // other sites read documents from here - without this their browsers stop at the redirect
        res.set('Access-Control-Allow-Origin', '*');
        res.redirect(301, target);
    });

    // CORS for adapterref
    app.app.options('/{*splat}/adapterref/{*rest}', cors());
    app.app.use('/{*splat}/adapterref/{*rest}', cors());

    // Static directory
    const publicDir = path.join(import.meta.dirname, '../..', config.public);
    console.log(`Serving ${publicDir}`);

    /*
     * The prerendered pages: where the words of the interface are kept, how much memory the pages
     * may take and whether they go to disk as well. The address they name is `siteOrigin` above.
     */
    const frontEndSrc = path.join(import.meta.dirname, '../../front-end/src');
    const prerenderDumpDir = config.prerender?.dumpDir
        ? path.resolve(import.meta.dirname, '../..', config.prerender.dumpDir)
        : undefined;
    // written by the pipeline step 11.snapshots - see build-lib/snapshots.mts
    const snapshotDir = path.resolve(
        import.meta.dirname,
        '../..',
        config.prerender?.snapshotDir || 'prerender-snapshots',
    );
    configurePrerender({
        maxBytes: (config.prerender?.maxCacheMB ?? 128) * 1024 * 1024,
        dumpDir: prerenderDumpDir,
        frontEndSrc: fs.existsSync(frontEndSrc) ? frontEndSrc : undefined,
        snapshotDir,
    });
    if (!fs.existsSync(frontEndSrc)) {
        console.warn(`No ${frontEndSrc} - the pages for crawlers carry no texts of the interface`);
    }
    if (prerenderDumpDir) {
        console.log(`Prerendered pages are written to ${prerenderDumpDir}`);
    }
    // a line for every page sent to a crawler - see `prerender.log` in types.d.ts
    const logCrawlers = !!config.prerender?.log;
    /*
     * `index: false`, so that a request for a directory is not answered with the index.html lying
     * in it. The start page went out that way, before the handler below ever saw it, and so was
     * the one page of the site that carried no title and no description of its own.
     *
     * The cache: everything went out with `max-age=0` until 18.09.2026, so a second visit fetched
     * the whole megabyte again. What carries a hash in its name (`/assets/index-D5QAjf5I.js`) can
     * never change under that name and is kept for a year; a font the same, by its own name. The
     * pictures of the site change with a release: a day.
     *
     * The documents and the indexes are a different matter. `blog.json`, `content.json` and the
     * markdown behind them are the content of the site, and they change with every deployment.
     * They went out with an hour until 20.09.2026, and an hour is long enough for a new blog post
     * to be invisible to everybody who had been on the site shortly before: the browser did not
     * ask, it answered out of its own copy. `no-cache` does not forbid the copy, it only says the
     * browser has to ask first - and the ETag then turns nearly every one of those questions into
     * a 304 of a few bytes.
     */
    app.app.use(
        express.static(publicDir, {
            index: false,
            setHeaders: (res: Response, filePath: string): void => {
                if (/[\\/]assets[\\/]/.test(filePath) || /\.(?:woff2?|ttf|eot|otf)$/i.test(filePath)) {
                    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
                } else if (/\.(?:png|jpe?g|gif|svg|webp|avif|ico|mp4|webm)$/i.test(filePath)) {
                    res.setHeader('Cache-Control', 'public, max-age=86400');
                } else if (/\.(?:md|json)$/i.test(filePath)) {
                    res.setHeader('Cache-Control', 'public, no-cache');
                    /*
                     * The documents themselves: the markdown the pages are built from and the JSON
                     * indexes. Other sites read them (the CORS header above is for exactly that), so
                     * they stay open - but a search engine that indexes `de/basics/README.md` has the
                     * text of a page a second time, without its layout, its links or its language
                     * markers, competing with the page itself.
                     *
                     * Set here and not by the address: the page of a document is called the same way
                     * (`/docs/dev/bestpractices.md`), and a test on the path put `noindex` on all
                     * of them until 07.10.2026 - only a file served from the disk is meant.
                     */
                    res.setHeader('X-Robots-Tag', 'noindex');
                } else if (/\.(?:txt|xml)$/i.test(filePath)) {
                    res.setHeader('Cache-Control', 'public, max-age=3600');
                }
            },
        }),
    );
    // the stylesheets of the snapshots - named by their content, so a file never changes
    app.app.use(
        '/prerender-css',
        express.static(path.join(snapshotDir, 'css'), { index: false, immutable: true, maxAge: '365d' }),
    );

    /*
     * The snapshots to look at in a browser: /prerender-snapshots/ lists them, and
     * /prerender-snapshots/en/blog.html shows one. Opened from the disk a snapshot has no styles and
     * no pictures - they are addressed from the root of the site, and only here is that the site.
     * The scripts are left out, so what is seen is the snapshot, not the app drawing itself over it
     * again. And no search engine is to keep these as pages of their own.
     */
    app.app.use(
        '/prerender-snapshots',
        (req: Request, res: Response, next: NextFunction): void => {
            res.setHeader('X-Robots-Tag', 'noindex, nofollow');

            if (req.path === '/') {
                const manifest = readJson<{ pages?: Record<string, { file: string; renderedAt: number }> }>(
                    path.join(snapshotDir, 'manifest.json'),
                );
                const rows = Object.entries(manifest?.pages ?? {})
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(
                        ([key, entry]) =>
                            `<li><a href="/prerender-snapshots/${escapeHtml(encodeURI(entry.file))}">${escapeHtml(key)}</a> - ${new Date(entry.renderedAt).toISOString()}</li>`,
                    );
                res.type('html').send(
                    `<!doctype html><meta charset="utf-8"><title>Snapshots</title><h1>${rows.length} snapshots</h1><ul>${rows.join('')}</ul>`,
                );
                return;
            }
            // the stylesheets and the manifest are plain files
            if (!req.path.endsWith('.html')) {
                next();
                return;
            }

            let file: string;
            try {
                file = path.resolve(snapshotDir, `.${decodeURIComponent(req.path)}`);
            } catch {
                res.status(400).end();
                return;
            }
            if (!file.startsWith(path.join(snapshotDir, path.sep))) {
                res.status(404).end();
                return;
            }
            fs.readFile(file, 'utf-8', (error, html) => {
                if (error) {
                    res.status(404).type('text').send('No such snapshot');
                    return;
                }
                res.type('html').send(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ''));
            });
        },
        express.static(snapshotDir, { index: false }),
    );

    /**
     * The pages the single page application renders itself. No file lies behind such a path, so a
     * request that reaches this point is answered with the shell and the router takes over from
     * there. Everything else (the language folders with the markdown, the JSON indexes, the icons)
     * has already been served by `express.static` above and falls through to the 404.
     *
     * The same list exists in `front-end/src/utils/routes.ts` and the two have to agree. Since the
     * router stopped hiding its routes behind a "#", this list is what decides whether reloading a
     * page works or gives a 404 - under the hash router every address reached the server as "/".
     */
    const APP_ROUTES = [
        '/',
        '/installation',
        '/adapters',
        '/blog',
        '/docs',
        '/productoverview',
        '/statistics',
        '/imprint',
        '/policy',
        // the results page; the search API answers at /api/search, so the two no longer collide
        '/search',
    ];
    const shellFile = path.join(publicDir, 'index.html');
    let shell: { mtimeMs: number; text: string } | undefined;

    /**
     * The page of the app for this address, with the head the address deserves.
     *
     * Two handlers use it: the one for the routes of the app below, and the last one of all, for
     * an address that names nothing. An address that names nothing is answered with the page as
     * well - with 404 and `noindex`, which `renderPage` sets - so that the reader gets the 404
     * page of the site instead of the bare line of express ("Cannot GET /...").
     */
    const sendPage = (req: Request, res: Response): void => {
        try {
            const { mtimeMs } = fs.statSync(shellFile);
            if (shell?.mtimeMs !== mtimeMs) {
                shell = { mtimeMs, text: fs.readFileSync(shellFile, 'utf-8') };
            }

            const forCrawler = isCrawler(req.get('user-agent'));
            /*
             * The language the address names wins. Without one a crawler gets English - the page
             * hreflang calls x-default - and a visitor the language of the browser, as before. A
             * crawler used to get what `Accept-Language` asked for too; most send none, so every
             * address was English to them and German and Russian were never indexed.
             */
            const requested = isLanguage(req.query.lang) ? req.query.lang : undefined;
            const language = requested ?? (forCrawler ? DEFAULT_LANGUAGE : pickLanguage(req.get('accept-language')));

            const started = Date.now();
            const page = renderPage({
                shell: shell.text,
                pathname: req.path,
                origin: siteOrigin,
                lang: language,
                publicDir,
                forCrawler,
            });
            if (logCrawlers && forCrawler) {
                console.log(
                    `Prerender: ${crawlerName(req.get('user-agent'))} ${page.status} ${language} ${req.originalUrl} - ${page.snapshot ? 'snapshot' : 'page of the server'}${page.fromCache ? ' from the cache' : ''}, ${Math.round(Buffer.byteLength(page.html) / 1024)} KB, ${Date.now() - started} ms`,
                );
            }

            res.status(page.status);
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            // the answer differs by both, so a cache in between must not mix them up
            res.setHeader('Vary', 'Accept-Language, User-Agent');
            // what the pipeline compares before it draws the page again - see build-lib/snapshots.mts
            res.setHeader('X-Page-Version', page.version);
            const variant = forCrawler ? (page.snapshot ? 'crawler-snapshot' : 'crawler') : 'app';
            res.setHeader('X-Prerender', `${variant}-${page.fromCache ? 'hit' : 'miss'}`);
            res.send(page.html);
        } catch (error) {
            // whatever went wrong while describing the page, the shell itself still works
            console.error(`Cannot render ${req.path}: ${String(error)}`);
            res.sendFile(shellFile);
        }
    };

    /*
     * The privacy policy without the app: the whole text in the first answer, for the checkers of
     * the app stores that read no script and are not in the list of crawlers - see staticPolicy.ts.
     */
    app.app.get(['/privacy-static', '/privacy-static/'], (req: Request, res: Response, next: NextFunction): void => {
        const language = isLanguage(req.query.lang) ? req.query.lang : pickLanguage(req.get('accept-language'));
        try {
            const html = staticPolicyPage(publicDir, language, siteOrigin);
            if (!html) {
                next();
                return;
            }
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'public, no-cache');
            res.setHeader('Vary', 'Accept-Language');
            res.send(html);
        } catch (error) {
            console.error(`Cannot render /privacy-static: ${String(error)}`);
            next();
        }
    });

    app.app.get('/{*splat}', (req: Request, res: Response, next: NextFunction): void => {
        const isAppRoute = APP_ROUTES.some(route => req.path === route || req.path.startsWith(`${route}/`));
        if (!isAppRoute) {
            next();
            return;
        }
        sendPage(req, res);
    });

    /**
     * Every page of the site in every language, with the other languages named beside each: an
     * index at the address robots.txt and Search Console know, and the parts it lists
     * (see `sitemap.ts`).
     */
    app.app.get('/sitemap.xml', (_req: Request, res: Response): void => {
        try {
            res.type('application/xml').send(buildSitemapIndex(publicDir, siteOrigin));
        } catch (error) {
            console.error(`Cannot build the sitemap: ${String(error)}`);
            res.status(500).end();
        }
    });
    app.app.get(/^\/sitemap-([a-z]+(?:-[a-z-]+)?)\.xml$/, (req: Request, res: Response, next: NextFunction): void => {
        try {
            const xml = buildSitemapPart(publicDir, siteOrigin, (req.params as Record<string, string>)[0]);
            if (xml === null) {
                next();
                return;
            }
            res.type('application/xml').send(xml);
        } catch (error) {
            console.error(`Cannot build the sitemap: ${String(error)}`);
            res.status(500).end();
        }
    });

    // The front-end asks these three of its own server, always - the hosts behind them send no
    // CORS header, so a browser cannot reach them directly.
    app.app.get('/api/products/net', cachedProxy('https://iobroker.net/api/v1/public/products', PRODUCTS_CACHE_MS));
    /*
     * The two catalogues are two endpoints, not two hosts. `public/products` holds the adapter
     * licenses and `public/accessProducts` the access licenses (remote access, assistants), and both
     * servers answer both of them with the same bytes. This used to ask `public/products` of
     * iobroker.pro as well, on the assumption that the pro server would answer it with its own
     * catalogue - so the page got the adapter licenses twice and remote access and the assistants
     * not at all. The profile app on iobroker.pro asks for `public/accessProducts`, which is what
     * settles which name is right.
     */
    app.app.get(
        '/api/products/pro',
        cachedProxy('https://iobroker.pro/api/v1/public/accessProducts', PRODUCTS_CACHE_MS),
    );
    app.app.get('/api/iobroker/forum.json', cachedProxy(`${siteOrigin}/data/forum.json`, FORUM_CACHE_MS));

    /*
     * How many adapters there are, and nothing else.
     *
     * The start page shows that number ("800+"), and until 18.09.2026 it took the whole
     * `adapters.json` for it: 373 kilobytes over the wire, 1.8 megabytes unpacked, on the page
     * every visitor sees first, for one number. The file is read here anyway and is kept in
     * memory between requests (`readJson` re-reads it only when it changed on disk).
     */
    app.app.get('/api/adapters/count', (_req: Request, res: Response): void => {
        let total = 0;
        walk(readJson<JsonPage>(path.join(publicDir, 'adapters.json')), (_key, page) => {
            if (page.content) {
                total++;
            }
        });
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.json({ total });
    });
    app.app.use(bodyParser.json({ limit: 50000000, type: 'application/json' }));

    // Redirect install scripts
    app.app.get('/fix.sh', (req: Request, res: Response) => res.redirect(301, 'https://iobroker.net/fix.sh'));
    app.app.get('/install.sh', (req: Request, res: Response) => res.redirect(301, 'https://iobroker.net/install.sh'));
    app.app.get('/diag.sh', (req: Request, res: Response) => res.redirect(301, 'https://iobroker.net/diag.sh'));

    // Upload endpoint
    app.app.post('/', bruteforce, (req: Request, res: Response): void => {
        const file = (req.query as any).file as string | undefined;
        const secret = (req.query as any).secret as string | undefined;

        if (!file) {
            res.status(501).json({ error: 'no file name found' });
            return;
        }
        if (secret !== config.secret) {
            console.error(`invalid secret ${secret}`);
            res.status(401).json({ error: 'invalid secret' });
            return;
        }

        const dataDir = path.join(config.public, 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir);
        }

        const safeName = file.replace(/[^.\w]/g, '_');
        const target = path.join(dataDir, safeName);

        console.log(`upload ${target}`);
        if (req.body.html) {
            fs.writeFileSync(target, req.body.html);
        } else {
            fs.writeFileSync(target, typeof req.body === 'object' ? JSON.stringify(req.body) : req.body);
        }
        res.json({ result: 'ok' });
    });

    /*
     * Everything that got this far names nothing: no file, no route of the app, none of the
     * addresses of the old site. Until 18.09.2026 express answered that itself, with a white page
     * and the line "Cannot GET /whatever" - the first thing a reader saw who followed an old link.
     * It gets the page of the app now, which shows the 404 page of the site, and the status stays
     * 404 because `renderPage` sets it for an address it cannot describe.
     *
     * A file is left alone: a picture or a stylesheet that is missing is a plain 404, not a page,
     * and so is a request that does not ask for HTML - the API answers those.
     */
    const FILE_ADDRESS =
        /\.(?:js|mjs|css|map|json|md|txt|xml|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|eot|zip|gz|pdf|mp4|webm|sh)$/i;
    app.app.use((req: Request, res: Response, next: NextFunction): void => {
        if (
            (req.method !== 'GET' && req.method !== 'HEAD') ||
            req.path.startsWith('/api/') ||
            FILE_ADDRESS.test(req.path) ||
            !req.accepts('html')
        ) {
            next();
            return;
        }
        sendPage(req, res);
    });

    if (!config.secure) {
        app.app.use((req: Request, res: Response, next: NextFunction) => {
            res.header('Access-Control-Allow-Origin', '*');
            res.header('Access-Control-Allow-Methods', 'GET');
            res.header('Access-Control-Allow-Headers', 'Content-Type');

            next();
        });
    }

    // Create HTTP(S) server
    if (!config.secure) {
        app.server = httpModule.createServer(app.app);
    } else if (config.http2 !== false) {
        // `allowHTTP1`: clients without HTTP/2 - older tools, some crawlers - still get HTTP/1.1 on the same port
        app.server = http2Module.createSecureServer({ ...httpsOptions, allowHTTP1: true }, http2Handler(app.app));
    } else {
        app.server = httpsModule.createServer(httpsOptions, app.app);
    }

    // Non-null assertion, as it is always assigned above
    app.server.listen(port, config.bind as any);

    app.server.on('error', error => {
        if (error.syscall !== 'listen') {
            throw error;
        }

        const bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${String(port)}`;

        switch (error.code) {
            case 'EACCES':
                logger.error(`${bind} requires elevated privileges`);
                process.exit(1);
                break;
            case 'EADDRINUSE':
                logger.error(`${bind} is already in use`);
                process.exit(1);
                break;
            default:
                throw error;
        }
    });
    app.server.on('listening', () => {
        const addr = app.server!.address();
        const bind =
            typeof addr === 'string' ? `pipe ${addr}` : `port ${addr && 'port' in addr ? addr.port : 'unknown'}`;

        logger.log(`WEB Side started on ${bind}`);
        // the snapshots for the crawlers, drawn in the background - only with prerender.autoSnapshots
        if (addr && typeof addr !== 'string') {
            startSnapshotRunner(config, addr.port);
        }
    });

    return app;
}
