/**
 * What the calendar puts on the site: the Christmas decoration and the Christmas sale.
 *
 * The decoration - the cap on the logo and the snow over the home page banner - comes back by
 * itself every year, from the first of December to Epiphany. The sale has fixed dates of its own and
 * is gone by itself once it is over; for the next one, put its dates and its post in `CHRISTMAS_SALE`.
 */

/** 1 December to 6 January, every year, in the reader's own time */
export function isChristmasTime(now: Date = new Date()): boolean {
    const month = now.getMonth();
    return month === 11 || (month === 0 && now.getDate() <= 6);
}

/**
 * The Christmas sale 2026: new prices from 10.12.2026 9:00, and on top of them up to 25 % off until
 * 10.01.2027 23:59 (blog/de/2026_12_10.md). The times are German winter time, whatever clock the
 * reader has.
 */
export const CHRISTMAS_SALE = {
    start: new Date('2026-12-10T09:00:00+01:00'),
    end: new Date('2027-01-10T23:59:59+01:00'),
    /** the post that explains the new prices, the discount and the subscription */
    post: '/blog/2026_12_10',
};

/**
 * Where the sale stands: announced (the dates are known, the prices not yet in the shop), running,
 * or nothing to show - before it was announced there is no such thing as "before", the code is only
 * deployed once it is.
 */
export function getSalePhase(now: number = Date.now()): 'upcoming' | 'running' | null {
    if (now > CHRISTMAS_SALE.end.getTime()) {
        return null;
    }
    return now < CHRISTMAS_SALE.start.getTime() ? 'upcoming' : 'running';
}
