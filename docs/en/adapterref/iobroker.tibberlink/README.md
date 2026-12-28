---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
---
![Logo](admin/tibberlink.png)

# ioBroker.tibberlink

[![NPM version](https://img.shields.io/npm/v/iobroker.tibberlink?style=flat-square)](https://www.npmjs.com/package/iobroker.tibberlink)
[![Downloads](https://img.shields.io/npm/dm/iobroker.tibberlink?label=npm%20downloads&style=flat-square)](https://www.npmjs.com/package/iobroker.tibberlink)
![node-lts](https://img.shields.io/node/v-lts/iobroker.tibberlink?style=flat-square)
![Libraries.io dependency status for latest release](https://img.shields.io/librariesio/release/npm/iobroker.tibberlink?label=npm%20dependencies&style=flat-square)

![GitHub](https://img.shields.io/github/license/hombach/iobroker.tibberlink?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub commit activity](https://img.shields.io/github/commit-activity/m/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/hombach/iobroker.tibberlink?logo=github&style=flat-square)

![GitHub Workflow Status](https://img.shields.io/github/actions/workflow/status/hombach/iobroker.tibberlink/test-and-release.yml?branch=master&logo=github&style=flat-square)
[![CodeQL](https://github.com/hombach/ioBroker.tibberlink/actions/workflows/codeql-analysis.yml/badge.svg)](https://github.com/hombach/ioBroker.tibberlink/actions/workflows/codeql-analysis.yml)
[![Appveyor-CI](https://ci.appveyor.com/api/projects/status/github/hombach/ioBroker.tibberlink?branch=master&svg=true)](https://ci.appveyor.com/project/hombach/iobroker-tibberlink)
[![SNYK Known Vulnerabilities](https://snyk.io/test/github/hombach/ioBroker.tibberlink/badge.svg)](https://snyk.io/test/github/hombach/ioBroker.tibberlink)

## Versions

![Beta](https://img.shields.io/npm/v/iobroker.tibberlink.svg?color=red&label=beta)
![Stable](https://iobroker.live/badges/tibberlink-stable.svg)
![Installed](https://iobroker.live/badges/tibberlink-installed.svg)

[![NPM](https://nodei.co/npm/iobroker.tibberlink.png?downloads=true)](https://nodei.co/npm/iobroker.tibberlink/)

## Sentry

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable error reporting, see <a href="https://github.com/ioBroker/plugin-sentry#plugin-sentry">Sentry-Plugin Documentation</a>!

## Adapter for Utilizing Tibber Energy Data in ioBroker

This adapter connects your Tibber account's API data to ioBroker, whether for a single home or multiple residences.
It also supports direct local reading of the Tibber Pulse sensor via your home network, enabling real-time monitoring and data collection without relying solely on the cloud API.

If you're not currently a Tibber user, I would greatly appreciate it if you could use my referral link: [Tibber Referral Link](https://invite.tibber.com/mu8c82n5).

## Documentation

- [Standard Configuration](#standard-configuration) — first setup, API token, homes, historical data
- [Calculator Configuration](/#/docs/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md) — price-based automation channels & Smart Battery Buffer
- [Graph Output Configuration](/#/docs/adapterref/iobroker.tibberlink/docu/GraphOutput.md) — visualizing prices with E-Charts / FlexCharts
- [Vehicles & Chargers Configuration](/#/docs/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md) — Tibber Data API setup for cars & wallboxes
- [Direct local poll of Pulse data](/#/docs/adapterref/iobroker.tibberlink/docu/LocalPulse.md) — reading the Pulse locally, supported meter modes

## Standard Configuration

- Create a new instance and enter your Tibber API token from the [Tibber Developer API](https://developer.tibber.com). For the first save, add one live-feed line and select "None available".
- Save and leave the configuration so the adapter can query your home(s) from the Tibber server, then open the settings again.
- In the homes table, add each home you want to use. Price poll, Pulse live feed and historical consumption can be enabled independently. The Pulse feed only works if the hardware is installed and Tibber has verified the connection. A configured Home ID that Tibber no longer returns is logged as a warning — unused homes do not have to be added.
- Optionally choose which live-feed fields to load (power and timestamp are always included).
- Optional historical consumption: set the number of datasets for hours, days, weeks, months and years (`0` disables an interval). Very large requests may get no response from Tibber; 48 is a reasonable value for hours.
- Optional historical production (grid feed-in, including profit): uses the same interval counts as consumption. Only useful with a PV system / feed-in contract.
- Optional price history: hourly prices of the last 1–31 full days (default 7), written once at start and again daily shortly after midnight, for homes with an active price poll.
- Save the settings.

## Historical consumption and production

Hours and days are refreshed once per hour, weeks, months and years once per day after 01:00 local time. All configured intervals are fetched once at adapter start.

When daily historical consumption is enabled, the adapter writes `Homes.<HOME-ID>.Consumption.currentMonthConsumption`: the current calendar month's consumption in `kWh`, summed from Tibber's daily data. If fewer days are configured than the month already has, the value covers only those days.

If production data is enabled, the adapter also writes `Homes.<HOME-ID>.Production.currentMonthProduction` (kWh) and `currentMonthProfit` from the daily production data, with the same day-count limitation.

## Donate

<a href="https://www.paypal.com/donate/?hosted_button_id=F7NM9R2E2DUYS"><img src="https://raw.githubusercontent.com/Hombach/ioBroker.tibberlink/master/docu/bluePayPal.svg" height="40"></a>  
If you enjoyed this project — or just feeling generous, consider buying me a beer. Cheers! :beers:

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (HombachC) create missing parent folders, devices and channels above the adapter states (ioBroker Admin health check "missingParents") and use official roles for calculator outputs, price JSON states, `startsAt`, `LastUpdated` and the live feed states
- (HombachC) run adapter tests on Ubuntu and Windows only (removed macOS from the GitHub Actions test matrix)

### 7.5.3 (2026-12-21)

- (HombachC) guard expensive `log.debug` formatting (`JSON.stringify`, array joins, SML hex formatting) behind `isDebugLogEnabled()` so it is skipped at normal log levels
- (HombachC) replace `date-fns` with lightweight native `Date` helpers (`src/lib/dateUtils.ts`) and remove `date-fns` from dependencies
- (HombachC) ProjectUtils: skip unchanged state writes for read-only states (write-on-change with 1 h TTL, invalidated on stale-value resets and object deletions) and avoid `JSON.stringify` in `isLikeEmpty()` to reduce CPU and IPC load
- (Schimi1983) debug log: the homes answer of the Tibber API is logged without the account owner's name, e-mail, phone and address (#1020)
- (HombachC) updated dependencies

### 7.5.2 (2026-12-18)

- (HombachC) local Pulse and live feed: when no new data arrives for about 1 minute (e.g. during a power or internet outage), the power states in W are set to 0 and marked with q = 2 (connection problem), other instantaneous values (current, voltage, ...) are reset to `null`; counters stay unchanged
- (HombachC) updated dependencies
- (Schimi1983) fewer state writes while tomorrow's prices are not published yet: the empty price states are only reset once, not again on every retry

### 7.5.1 (2026-12-10)

- (HombachC) CI: fail if the committed `build/` does not match a fresh build of `src/`
- (Schimi1983) calculator: states of removed channels (or channels moved to another home) are deleted on adapter start (#1014)
- (HombachC) calculator: skip channel cleanup and log a warning when CalculatorList is not an array, so a corrupted config cannot delete all channel states
- (Schimi1983) fewer object database requests: states that exist are remembered, so writing a state no longer checks its object every time (#1007)
- (HombachC) updated @iobroker/adaptercore to 3.5.0

### 7.5.0 (2026-12-05)

- (HombachC) BREAKING: unify timestamps - PricesToday/PricesTomorrow/PricesHistory.lastUpdate now ISO 8601 (UTC) instead of locale text (#1002, reported by Schimi1983)
- (HombachC) calculator BlockStartFullHour/BlockEndFullHour now use the text role; existing objects are updated on start (#1002)
- (HombachC) reduce Tibber API load: consumption/production statistics are now updated hourly (hour/day) and once a day (week/month/year) instead of every 15 minutes; all are still fetched on adapter start (#983)
- (HombachC) reviewed and trimmed user documentation to match current adapter behavior
- (HombachC) tests: official FlexCharts templates only use supported placeholders and render to a valid chart option
- (Schimi1983) calculator: output states are only written when the value changes (or the last command was not confirmed) instead of every 15 minutes - devices no longer get the same command again and again; the new option "Resend outputs on every run" keeps the old behaviour (#1008)
- (Schimi1983) fixed FlexCharts error "Cannot read properties of null (reading 'filter')" on adapter start with active calculator channels
- (HombachC) FlexCharts: skip generation without an error log when price data is not available yet

### 7.4.5 (2026-12-04)

- (HombachC) tomorrow's prices are now first requested at a random time between 13:01 and 13:04 (was 13:00-13:02), as asked by the Tibber API guide; the afternoon retry no longer runs in parallel to it
- (Schimi1983) local Pulse: new states under BridgeInfo (Bridge firmware, Wi-Fi signal, Tibber cloud connection, Pulse reachable) and a clear warning if the configured node ID is not paired with the Bridge
- (Schimi1983) local Pulse: Bridge metrics (PulseInfo) are read every 5 minutes instead of every minute - the Pulse only sends new metrics every 5 minutes
- (Schimi1983) fewer Tibber requests on adapter start: prices are fetched once instead of again 4-6 minutes later, and tomorrow's prices are not retried before 13:00 (they are not published yet)
- (HombachC) updated dependencies

### Old Changes see CHANGELOG OLD

## License

MIT License

Copyright (c) 2023-2026 C.Hombach <tibberLink@homba.ch>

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