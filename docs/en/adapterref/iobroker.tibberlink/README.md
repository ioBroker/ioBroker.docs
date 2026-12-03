---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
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

- Begin by creating a new instance of the adapter.
- You'll also require an API token from Tibber, which you can obtain here: [Tibber Developer API](https://developer.tibber.com).
- Enter your Tibber API token in the standard settings and configure at least one line for live feed settings (select "None available").
- Save the settings and exit the configuration to restart the adapter; this step allows your home(s) to be queried for the first time from the Tibber server.
- Return to the configuration screen and select the homes from which you wish to fetch real-time data using your Tibber Pulse. You can also select homes and disable the feed (Note: This works only if the hardware is installed and the Tibber server has verified the connection to Pulse).
- Note: If you have more than one home in your Tibber account, you must add all of them to avoid error messages caused by homes that may not be needed. Add them all and disable the unwanted ones.
- You have the option to deactivate the retrieval of price data for today and tomorrow, for instance, if you only intend to use the Pulse live feed.
- Optionally, you can enable the retrieval of historical consumption data. Please specify the number of datasets for hours, days, weeks, months, and years. You can use "0" to disable one or more of these intervals based on your preferences.
- Note: It's essential to be mindful of the dataset size, as excessively large requests may result in no response from the Tibber Server. We recommend experimenting with the dataset size to ensure optimal functionality. Adjusting the intervals and dataset numbers can help strike the right balance between obtaining insightful data and maintaining server responsiveness. For example, 48 is a recommended value for hours.
- Save the settings.

## Consumption Data Documentation

When daily historical consumption is enabled, the adapter provides an aggregated state for the current month:

- `Homes.<HOME-ID>.Consumption.currentMonthConsumption`

This state is the total consumption for the current calendar month in `kWh`, calculated from the daily consumption data returned by Tibber. If too few days are configured, the value will only reflect that number of days — not a complete month.

## Calculator Configuration

The Calculator adds price-based automation on top of the Tibber connection: per-home channels that switch external states based on the cheapest/most expensive hours, price thresholds, best-hour blocks, percentage ranges, Limited Time Frames (LTF), and a Smart Battery Buffer mode.

📖 **Full guide: [docu/CalculatorConfiguration.md](/#/docs/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md)**

## Graph Output Configuration

The adapter helps visualize price trends and calculator results — from a simple JSON-based approach via the "E-Charts" / "FlexCharts" adapters to a fully customized JavaScript solution.

📖 **Full guide: [docu/GraphOutput.md](/#/docs/adapterref/iobroker.tibberlink/docu/GraphOutput.md)**

## Direct local poll of Pulse data

The adapter can read the Tibber Pulse locally over your home network (via the Tibber Bridge) instead of relying solely on the cloud feed, writing meter data to ioBroker states every 2 seconds. Both binary SML and plain OBIS text meters are supported.

📖 **Full guide (bridge setup, supported meter modes): [docu/LocalPulse.md](/#/docs/adapterref/iobroker.tibberlink/docu/LocalPulse.md)**

## Vehicles & Chargers Configuration

In addition to the main API token, the adapter can read IoT device data (vehicles, chargers) from the separate **Tibber Data API** (`data-api.tibber.com`), which needs its own OAuth2 client registration and one-time authorization. Vehicle data is written to `Vehicles.<VIN>.*`, charger data to `Chargers.<id>.*`.

📖 **Full setup guide (client registration, authorization, available states): [docu/VehiclesAndChargers.md](/#/docs/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md)**

## Donate

<a href="https://www.paypal.com/donate/?hosted_button_id=F7NM9R2E2DUYS"><img src="https://raw.githubusercontent.com/Hombach/ioBroker.tibberlink/master/docu/bluePayPal.svg" height="40"></a>  
If you enjoyed this project — or just feeling generous, consider buying me a beer. Cheers! :beers:

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Schimi1983) local Pulse: new states under BridgeInfo (Bridge firmware, Wi-Fi signal, Tibber cloud connection, Pulse reachable) and a clear warning if the configured node ID is not paired with the Bridge
- (Schimi1983) local Pulse: Bridge metrics (PulseInfo) are read every 5 minutes instead of every minute - the Pulse only sends new metrics every 5 minutes

### 7.4.4 (2026-12-02)

- (Schimi1983) live feed: connections are now closed when the adapter stops, reconnects are handled by tibber-api with backoff, and info.connection is only true when all live feeds are connected
- (Schimi1983) Tibber Data API (vehicles and chargers): requests now send the same User-Agent as the other Tibber connections
- (HombachC) updated dependencies

### 7.4.3 (2026-11-29)

- (HombachC) updated @iobroker/testing to 6.3.4
- (Schimi1983) fixed calculator channels not being calculated right after the adapter start
- (HombachC) local Pulse states now use the official ioBroker roles (e.g. value.power, value.energy.consumed); existing objects are updated once on start
- (HombachC) updated dependencies
- (Schimi1983) the User-Agent sent to Tibber now contains ioBroker and adapter version plus an anonymous installation id instead of parts of the API token, as required by Tibber
- (Schimi1983) calculator: all output states of a channel are created before the first calculation, and block states are removed when a channel no longer uses them

### 7.4.2 (2026-11-27)

- (Schimi1983) local Pulse: Bridge requests now time out after 10 seconds and a poll is skipped while the previous one is still running
- (Schimi1983) local Pulse: the meter mode is now kept per Pulse
- (Schimi1983) Tibber Data API: the refresh token is now stored encrypted (existing tokens keep working)
  **Attention:** after downgrading to an older adapter version, or after restoring a backup onto a system with a different system secret, the stored token can no longer be used - please re-authorize the Data API with a new authorization code
- (Schimi1983) the Bridge password is now a masked field and is no longer readable by other adapters
- (Schimi1983) fixed calculator "best cost" switching ON when no current price is known - output now stays OFF
- (Schimi1983) fixed live feed field "accumulatedReward" being requested by the "accumulatedCost" option instead of its own option
- (Schimi1983) fixed calculator StopTime state not being written with the value rounded to 15 minutes
- (Schimi1983) calculator "Active" states now also accept "true"/"false" strings (e.g. from VIS) and repair such values on start
- (Schimi1983) fixed calculator output values like "12abc" or "12:00" being converted to numbers
- (Schimi1983) fixed calculator error when price states are still empty after the first start
- (Schimi1983) **Attention:** calculator StartTime/StopTime now require a time zone (e.g. "+01:00" or "Z"), as the warning and the calculator documentation already stated. Values without time zone (e.g. "2025-01-01T12:00:00.000") are no longer accepted - please add the offset in your scripts or VIS
- (HombachC) updated dependencies

### 7.4.1 (2026-11-11)

- (HombachC) added optional historical production (grid feed-in) data incl. profit as Homes.<id>.Production.\* (JSON per resolution, current month production and profit) based on tibber-api 6 getProduction - disabled by default
- (HombachC) added optional price history: hourly prices of the last N days (1-31, default 7) as Homes.<id>.PricesHistory.\* (JSON, average, minimum, maximum) based on tibber-api 6 getEnergyPriceRange - disabled by default
- (HombachC) updated iobroker/testing
- (HombachC) updated dependencies

### 7.4.0 (2026-11-06)

- (HombachC) keep polling PricesTomorrow in the afternoon while empty (#973)
- (HombachC) live feed: added optional states powerReactive and powerProductionReactive (reactive power Q+/Q- in kvar, provided by tibber-api 6) - disabled by default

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