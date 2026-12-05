/**
 * The snapshots for the crawlers, drawn by the server itself.
 *
 * With `prerender.autoSnapshots` the server starts the pipeline step that draws the pages as the app
 * shows them (build-lib/snapshots.mts) a minute after its own start, and again every
 * `autoSnapshotsHours`. The step draws only what changed: a page whose `X-Page-Version` is still the
 * one it was drawn in is left alone, unless it is older than `snapshotMaxAgeDays`. So after an
 * update of the site and a restart, the changed pages get new snapshots without a zip to copy.
 *
 * It runs as a process of its own, at the lowest priority, with few tabs: the headless Chrome takes
 * memory and processor time, and a crash of it must not take the site down. Only one run at a time -
 * a run that is still going when the next one is due is left to finish. When the server stops, the
 * run stops with it: it watches the IPC channel to the server.
 */
import { fork, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import Logger from './logger.js';
import type { AppConfig } from '../types.js';

const logger = new Logger();

const ENGINE_DIR = path.join(import.meta.dirname, '../..');
const SCRIPT = path.join(ENGINE_DIR, 'build-lib', 'snapshots.mts');
/** after the start the server has other things to do first: the search, the caches, the first visitors */
const START_DELAY = 60_000;
const HOUR = 60 * 60 * 1000;

/**
 * The server the pages are drawn from.
 *
 * `prerender.snapshotBase` when set. Otherwise the server itself: over plain HTTP on its port, and a
 * server with HTTPS under the address it is published under - its certificate is made out for that
 * name, not for localhost, and the app writes the links of a page on localhost with http://.
 */
function baseOf(config: AppConfig, port: number): string {
    const base =
        config.prerender?.snapshotBase ||
        (config.secure ? config.prerender?.origin || 'https://www.iobroker.com' : `http://localhost:${port}`);
    return base.replace(/\/+$/, '');
}

/**
 * Starts drawing the snapshots in the background, if `prerender.autoSnapshots` is set.
 *
 * @param config the configuration of the server
 * @param port the port the server listens on
 */
export function startSnapshotRunner(config: AppConfig, port: number): void {
    const settings = config.prerender;
    if (!settings?.autoSnapshots) {
        return;
    }
    if (!fs.existsSync(SCRIPT)) {
        logger.warn(`Snapshots: ${SCRIPT} is missing - the server does not draw them`);
        return;
    }
    const base = baseOf(config, port);
    const tabs = Math.max(1, Number(settings.autoSnapshotsTabs) || 2);
    const hours = Number(settings.autoSnapshotsHours ?? 24);
    let child: ChildProcess | null = null;

    const run = (): void => {
        if (child) {
            logger.log('Snapshots: the run before is still drawing - this one is left out');
            return;
        }
        const started = Date.now();
        logger.log(`Snapshots: drawing the changed pages from ${base} with ${tabs} tabs in the background`);
        const step = fork(SCRIPT, [`--base=${base}`, `--tabs=${tabs}`], {
            cwd: ENGINE_DIR,
            // the flags of the server are not those of the step
            execArgv: [],
            stdio: ['ignore', 'inherit', 'inherit', 'ipc'],
        });
        child = step;
        if (step.pid) {
            try {
                // Chrome, started by the step, inherits it
                os.setPriority(step.pid, os.constants.priority.PRIORITY_LOW);
            } catch {
                // not allowed here - it runs at the normal priority
            }
        }
        step.on('error', error => logger.warn(`Snapshots: cannot start the step: ${error.message}`));
        step.on('exit', (code, signal) => {
            child = null;
            const minutes = Math.round((Date.now() - started) / 60_000);
            if (code === 0) {
                logger.log(`Snapshots: done after ${minutes} min`);
            } else {
                logger.warn(`Snapshots: the step ended with ${signal || `code ${code}`} after ${minutes} min`);
            }
        });
    };

    setTimeout(run, START_DELAY).unref();
    if (hours > 0) {
        setInterval(run, hours * HOUR).unref();
    }
    logger.log(`Snapshots: drawn in ${START_DELAY / 1000} s from ${base}${hours > 0 ? `, then every ${hours} h` : ''}`);
}
