![Logo](admin/energypriceforecast.png)

# ioBroker.energypriceforecast

[![NPM version](https://img.shields.io/npm/v/iobroker.energypriceforecast.svg)](https://www.npmjs.com/package/iobroker.energypriceforecast)
[![Test and Release](https://github.com/BackupBaTTerY/ioBroker.energypriceforecast/workflows/Test%20and%20Release/badge.svg)](https://github.com/BackupBaTTerY/ioBroker.energypriceforecast/actions/workflows/test-and-release.yml)

## Energy Price Forecast EU adapter for ioBroker

Electricity price and CO2 forecast for 37 European bidding zones from
[energypriceforecast.eu](https://energypriceforecast.eu/).

Day-ahead prices are only published for the next day. This adapter continues
the series with a forecast of up to 120 hours, so an automation can already
decide today whether to charge the car tonight or wait for tomorrow's cheaper
hours. For every market it also reports the CO2 intensity of the grid.

What you get:

- the current price and CO2 intensity, moving on at every quarter hour
- the cheapest and the greenest window of a length you choose (e.g. the 3 hours
  your dishwasher runs), with a flag that is `true` while the window is running
- a plan of the N cheapest hours of every day, for devices that must run daily
  but not in one piece, like a heat pump or a water heater
- a combined score that ranks the present hour against the coming 24 hours
- the whole price series in 15-minute slots and the CO2 series as JSON, for
  charts and your own logic
- a flag when the published price for right now is missing, and a hint when a
  price spike is possible on one of the coming evenings
- how well the forecast did in the last 30 days, so you can decide how much to trust it

Prices, windows and quality figures are calculated on the server. The adapter
polls, maps and writes states; between two polls it keeps the states that
depend on the clock up to date by itself.

### Markets

AT, BE, BG, CH, CZ, DE, DK1, DK2, ES, FI, FR, GB, GR, HR, HU, the seven Italian
zones (NORD, CNOR, CSUD, SUD, CALA, SICI, SARD), NL, NO1–NO5, PL, PT, RO,
SE1–SE4, SI, SK.

Croatia (HR) has no published day-ahead source yet, so its prices are always
forecasts, as in Slovakia. In newly added markets the CO2 and forecast-quality
states stay empty until the API delivers them; an empty state is not a zero.

Prices are in the market's currency per kWh as the API reports it (EUR, DKK,
NOK, SEK, GBP, ...). By default they are wholesale prices; see
[Household price](#household-price) for what you actually pay.

### Great Britain (GB, beta)

Choose GB in the instance settings. Price states use `GBP/kWh`: 0.10 means
10 p/kWh, not 0.10 p/kWh. GB is hourly wholesale data, not the exact half-hourly
Agile tariff. Quarter-hour output repeats the hourly price and does not add
measured half-hour data. There is no GB household-price estimate. Own-tariff
formulas use surcharges in GBP/kWh. Quality remains unavailable until enough
history has been collected; an empty quality state is not a zero error.

## Configuration

| Setting | Meaning |
|---|---|
| Market | Bidding zone. Germany and Luxembourg share one zone. |
| Forecast horizon | 24, 48, 72 or 120 hours. Public access serves up to 48 h. |
| Window length | Hours the cheapest and greenest window should cover, 1–24. |
| Update interval | 15–120 minutes, default 30. This is how often the API is asked; the current price and the window flags follow the clock in between, see [How current the states are](#how-current-the-states-are). |
| Your tariff bills per | Quarter hour (default) or hour. Choose hour if your supplier charges the average price of each hour; the current price and the price series then come in whole hours. |
| Prices show | Wholesale price, household price estimate, or own tariff, see below. |
| Postal code | For the estimate in Germany (required) and the Netherlands (optional). |
| Factor, surcharge | For the own tariff. |
| Number of cheapest hours | 0 = off. See [Cheapest hours plan](#cheapest-hours-plan). |
| Block length, block start | The repeating block the hours are picked in. 24 hours from 0 o'clock = every calendar day. |
| API key | Optional. Only needed for a horizon beyond 48 h. Stored encrypted. |

## Household price

The exchange price is only part of the bill. Three settings decide what the
price states show:

| Setting | What the price states contain | Markets |
|---|---|---|
| Wholesale price | Day-ahead price and its forecast, without any fees or taxes | all |
| Household price estimate | Wholesale price + supplier markup + grid fee + levies, then VAT. In Germany the grid fee comes from the grid operator found by your postal code. | DE, AT, NL, DK1, DK2, NO1–NO5 |
| Own tariff | Wholesale price × factor + surcharge, with your own numbers | all |

For the own tariff, take your contract: the factor is usually 1 + VAT (1.19 in
Germany), the surcharge everything your supplier charges per kWh on top of the
exchange price, including VAT - grid fee, levies and margin. Example for a
German dynamic tariff with 20 ct/kWh on top: factor `1.19`, surcharge `0.20`.

Either way the cheapest window stays the same hours, because every hour gets
the same markup; only the amounts change. Fixed monthly charges are never
included, and the forecast-quality states always stay on the wholesale basis.
A setting that cannot work (e.g. the German estimate without a postal code)
falls back to the wholesale price and says so in the log.

## Cheapest hours plan

The cheapest window is one contiguous stretch - right for a dishwasher. A heat
pump or a water heater needs something else: a number of hours every day, and
it does not matter whether they are next to each other. That is the plan. Set
**Number of cheapest hours** to, say, 6, and the adapter picks the 6 cheapest
clock hours of every day; `plan.cheapestHours.active` is `true` while one of
them runs.

- **Block.** The hours are picked inside a fixed, repeating block: 24 hours
  from 0 o'clock by default, so every calendar day gets its own plan. A block
  of 12 hours starting at 6 gives one plan for 06:00-18:00 and one for
  18:00-06:00. Block times are the market's local time, also when the ioBroker
  host runs on UTC.
- **A plan stays put.** It is picked once per block and kept, across adapter
  restarts too. A new forecast does not reshuffle the hours in the middle of
  the day - a device that has already run three of its six hours must not be
  sent elsewhere for the rest.
- **Except once.** If part of the block was still a forecast when the plan was
  made, the hours that have not started yet are picked once more as soon as
  published prices cover the rest of the block. `plan.cheapestHours.settled`
  is `true` from then on, and nothing moves any more.
- **No partial plans.** A plan needs a price for every hour that is still
  ahead in its block. A block longer than your horizon never gets one; the
  adapter says so in the log.
- When the plan is switched on in the middle of a block, it picks from the
  hours that are left. Late in the evening that can be fewer than you asked for.

The plan uses the prices the instance shows, so with a household price it is
picked on the household price.

## How current the states are

The API is asked every 15 to 120 minutes. Prices change every quarter hour
and a window starts or ends in between, so right after every quarter hour the
adapter works these states out again from the last response, without another
request:

- `price.current`, `price.currentSource` and `price.publishedMissing`
- `co2.current` (CO2 values are hourly)
- `active`, `remainingMinutes` and `status` of the windows
- all `plan.cheapestHours` states and the spike hint

Everything else - the windows themselves, `combined.scoreNow`, the series and
the quality figures - changes with the next poll. If the API cannot be
reached, the clock-dependent states carry on from the last series for as long
as it reaches.

## States

| State | Meaning |
|---|---|
| `price.current` | Price of the quarter hour (or hour, see the billing setting) that is running |
| `price.currentSource` | `day_ahead` (published) or `forecast` |
| `price.publishedMissing` | `true` while the price for right now is only a forecast, i.e. the published price did not arrive. Always `true` in markets without published prices. |
| `price.spikePossible` | `true` while the series marks a possible price spike on a coming evening, `false` when it marks none. See [Price spike hint](#price-spike-hint). |
| `price.spikePeriods` | The marked stretches as `[{start, end}]`, soonest first; `[]` when there are none |
| `price.bestWindow.start` / `.end` | Cheapest window in the horizon (ISO 8601, UTC) |
| `price.bestWindow.average` | Average price in that window |
| `price.bestWindow.active` | `true` while the cheapest window is running |
| `price.bestWindow.remainingMinutes` | Minutes left while it runs, otherwise `0` |
| `price.bestWindow.status` | `upcoming`, `active` or `passed` |
| `co2.current`, `co2.bestWindow.*` | The same for CO2 intensity (gCO2/kWh) |
| `co2.json` | CO2 series as `[{start, end, value}]`, one entry per hour |
| `combined.scoreNow` | Share of the coming 24 h that are worse on price and CO2 than now; 100 = now is the best time |
| `combined.bestWindow.start` / `.end` | Best compromise between cheap and clean |
| `combined.bestWindow.active` | `true` while that window is running |
| `plan.cheapestHours.active` | `true` while one of the planned hours is running |
| `plan.cheapestHours.nextStart` | Start of the next planned hour that has not begun |
| `plan.cheapestHours.average` | Average price of the planned hours |
| `plan.cheapestHours.savingPercent` | How far that lies below the average of the whole block |
| `plan.cheapestHours.settled` | `true` once the plan rests on published prices and no longer changes |
| `plan.cheapestHours.json` | The plan as `{blockStart, blockEnd, settled, blockAverage, hours: [{start, end, value}]}` |
| `forecast.json` | Price series as `[{start, end, value, source}]` in 15-minute slots; a slot with a possible spike also has `spike_possible: true` |
| `forecast.lastDayAheadSlot` | Where published prices end and the forecast begins |
| `forecast.end` | End of the series |
| `quality.windowExactHitDays` / `.windowEvaluatedDays` | Days in the last 30 on which the forecast found exactly the cheapest window |
| `quality.windowWithinOneHourDays` | Days on which it was at most one hour off |
| `quality.windowMeanExtraCost` | What following the forecast window cost on average compared with the true cheapest one |
| `quality.hourlyMeanAbsError`, `quality.hourlyCorrelation` | Hourly accuracy over 30 days |
| `retail.basis` | `base`, `estimate` or `formula` - what the price states contain |
| `retail.gridArea`, `retail.gridFee`, `retail.supplierMarkup`, `retail.leviesAndTaxes`, `retail.vatPercent` | What the estimate is built from (ct/kWh, øre/kWh in DK and NO); only with the estimate |
| `retail.factor`, `retail.surcharge` | Your own tariff; only with the own tariff |
| `info.connection` | Last update succeeded |
| `info.apiKeyState` | `missing` for public access, `valid` with a key, otherwise why the key was refused |

Published prices come in their own 15-minute slots and are never changed.
The forecast is made for whole hours. Beyond the published prices the API
draws a straight line from the middle of one forecast hour to the middle of
the next and reports each quarter hour's value on that line, so the series
has no artificial step at every full hour. The four quarters of a forecast
hour therefore need not average exactly to the hourly forecast. With a tariff
billed by the hour the series holds whole hours instead.

The plan states exist only while the plan is switched on, the spike states
only in the markets that have the hint.

## Price spike hint

On some evenings the price jumps far above the forecast. The API marks
forecast hours between 16:00 and 22:59 local time in which such a spike is
possible, for DE, AT, BE, NL, FR, CZ, DK1 and DK2. It is a hint, not a price:
it never changes a value, and an hour whose price is already published is
never marked.

How often it is right: from 18 October to 13 November 2026, 106 of 192 marked
hours were real spikes - in a November with far more evening spikes than
usual. Over a whole year about one mark in seven is to be expected. Use it to
be careful (charge the battery before the evening, do not start the dryer at
18:00), not to count on a spike.

If the hint's own source stops for more than six hours, `price.spikePossible`
is empty instead of `false`: no mark then does not mean no spike.

## Examples for the JavaScript adapter

Replace the device ids with your own.

### Start the dishwasher in the cheapest window

```js
on({ id: 'energypriceforecast.0.price.bestWindow.active', val: true }, () => {
    setState('shelly.0.dishwasher.Relay0.Switch', true);
});
```

### Run the heat pump in the cheapest hours of the day

Needs the cheapest hours plan. The device follows the flag in both directions.

```js
on({ id: 'energypriceforecast.0.plan.cheapestHours.active', change: 'ne' }, obj => {
    setState('shelly.0.heatpump.Relay0.Switch', obj.state.val === true);
});
```

### Charge for 3 hours before 7 o'clock, in the cheapest quarter hours

Picks the cheapest quarter hours between now and the deadline from the price
series, again every quarter hour, so a better price that turns up later is
used. The quarter hours need not be next to each other.

```js
const NEEDED_QUARTERS = 12; // 3 hours
const DEADLINE_HOUR = 7; // local time
const CHARGER = 'go-e.0.allow_charging';
let chargedQuarters = 0;

schedule('1 */15 * * * *', () => {
    const now = Date.now();
    const deadline = new Date();
    deadline.setHours(DEADLINE_HOUR, 0, 0, 0);
    if (deadline.getTime() <= now) {
        deadline.setDate(deadline.getDate() + 1);
    }
    const slots = JSON.parse(getState('energypriceforecast.0.forecast.json').val)
        .filter(slot => Date.parse(slot.end) > now && Date.parse(slot.end) <= deadline.getTime())
        .sort((a, b) => a.value - b.value)
        .slice(0, Math.max(0, NEEDED_QUARTERS - chargedQuarters));
    const chargeNow = slots.some(slot => Date.parse(slot.start) <= now);
    if (chargeNow) {
        chargedQuarters++;
    }
    setState(CHARGER, chargeNow);
});

// A new charge starts when the car is plugged in again.
on({ id: 'go-e.0.car', val: true }, () => (chargedQuarters = 0));
```

With an hourly tariff the series has hourly slots; count hours instead of
quarters then and run the schedule once an hour.

## Feedback

The adapter is in testing. Feedback is collected in the
[official ioBroker tester thread](https://forum.iobroker.net/topic/85729/test-adapter-energypriceforecast.eu-v0.1.x)
(German); bugs are best reported as a
[GitHub issue](https://github.com/BackupBaTTerY/ioBroker.energypriceforecast/issues).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.0 (2026-12-08)

- Cheapest hours plan: the N cheapest hours of every day or other block, need not be contiguous
- The current price, the window flags and the plan follow the clock at every quarter hour, without waiting for the next poll
- New states: `co2.json` (CO2 series), `price.publishedMissing`, `combined.bestWindow.active` and the price spike hint
- Forecast quarter hours in `forecast.json` lie on a straight line between the hourly forecast values instead of repeating them
- `price.current` is now the price of the running quarter hour instead of the average of the hour; a new setting keeps whole hours for tariffs that bill by the hour
- Example scripts for the JavaScript adapter in the README

### 0.1.4 (2026-11-20)

- Hungary (HU), Slovenia (SI) and Croatia (HR) as new markets

### 0.1.3 (2026-10-31)

- Great Britain (GB, beta): hourly wholesale prices in GBP/kWh, own tariff with surcharges in GBP/kWh
- README in English only
- Updated test tooling (`@iobroker/testing` 6.3)

### 0.1.2 (2026-10-05)

- State and channel names in all eleven admin languages
- The retail component states only exist for the price basis in use; switching the basis removes the others
- `remainingMinutes` is 0 outside a window and `active` is `false` when there is no window, instead of empty values

Older releases are documented in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 BackupBaTTerY <StrompreisVorhersage@proton.me>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.