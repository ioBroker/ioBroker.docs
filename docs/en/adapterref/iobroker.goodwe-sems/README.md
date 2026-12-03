---
chapters: {"pages":{"en/adapterref/iobroker.goodwe-sems/README.md":{"title":{"en":"ioBroker.goodwe-sems"},"content":"en/adapterref/iobroker.goodwe-sems/README.md"},"en/adapterref/iobroker.goodwe-sems/README.de.md":{"title":{"en":"ioBroker.goodwe-sems"},"content":"en/adapterref/iobroker.goodwe-sems/README.de.md"}}}
---
![Logo](admin/goodwe-sems.png)

*[Auf Deutsch lesen](/#/docs/adapterref/iobroker.goodwe-sems/README.de.md)*

# ioBroker.goodwe-sems

[![NPM version](https://img.shields.io/npm/v/iobroker.goodwe-sems.svg)](https://www.npmjs.com/package/iobroker.goodwe-sems)
[![Downloads](https://img.shields.io/npm/dm/iobroker.goodwe-sems.svg)](https://www.npmjs.com/package/iobroker.goodwe-sems)
![Test and Release](https://github.com/bueste/ioBroker.goodwe-sems/actions/workflows/test-and-release.yml/badge.svg)
[![Donate](https://img.shields.io/badge/Donate-PayPal-00457C?style=flat&logo=paypal&logoColor=white)](https://www.paypal.com/ncp/payment/TT6MTBLXX9L9U)
[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/stefanbuehler)

Reads inverter, battery and power-flow data from the **[GoodWe](https://www.goodwe.com) [SEMS Portal](https://www.semsportal.com) (cloud)** - for installations that (e.g. because there is no LAN access to the inverter) **cannot** be polled with the local [ioBroker.goodwe](https://github.com/FossyTom/ioBroker.goodwe) adapter (Modbus/UDP, port 8899).

Login uses your **normal SEMS Portal account** (the same one you use at semsportal.com / in the SEMS app). A GoodWe "organization"/OpenAPI account is **not** required.

## Table of contents

- [Why this adapter?](#why-this-adapter)
- [API origin and limitations (please read)](#api-origin-and-limitations-please-read)
- [Installation](#installation)
- [Configuration](#configuration)
- [Object/state structure](#objectstate-structure)
- [Error handling, backoff and rate limits](#error-handling-backoff-and-rate-limits)
- [Pushover notifications](#pushover-notifications)
- [Security & privacy](#security--privacy)
- [Development](#development)
- [Changelog](#changelog)
- [License](#license)

## Why this adapter?

GoodWe ET/EH/BH/BT inverters can normally be read out locally via Modbus/UDP (see [ioBroker.goodwe](https://github.com/FossyTom/ioBroker.goodwe)). If there is no LAN access to the inverter (e.g. because only a WLAN/LTE stick is connected to the SEMS Portal and the target network is otherwise unreachable), the only remaining option is the cloud detour via the **[SEMS Portal](https://www.semsportal.com)** ([GoodWe](https://www.goodwe.com)) that the installation is already being monitored through anyway.

## API origin and limitations (please read)

GoodWe officially offers three APIs (see the [GoodWe API technical document](https://community.goodwe.com/solution/API)):

- **OpenAPI** - only for SEMS *organization* accounts, requires activation by GoodWe.
- **Real-time Data Monitoring API** - for third parties, requires a license agreement plus a device whitelist.
- **Batch Remote Control Interface** - Kafka-based, remote control only.

None of these are accessible with a **normal** SEMS Portal account (the kind most private users have). This adapter instead speaks the same **undocumented HTTPS API** that the official SEMS app/website itself uses (login via `CrossLogin`/`SEMS+ cross-login`, data retrieval via `GetMonitorDetailByPowerstationId`). These endpoints have not been released or documented by GoodWe for third-party use; the implementation is based on independent traffic analysis as well as the following open-source reference projects:

- [pygoodwe](https://github.com/yaleman/pygoodwe) (MIT)
- [goodwe-sems-home-assistant](https://github.com/TimSoethout/goodwe-sems-home-assistant)
- [openHAB SEMSPortal binding](https://www.openhab.org/addons/bindings/semsportal/)

**Consequences:**

- GoodWe can change the API at any time without notice - the adapter may (temporarily) break as a result.
- There is **no documented real-time/push mechanism** (websocket/SignalR) for third parties. An `msgSocketAdr` field appears in some older login responses but is not actually used by any of the reference projects above - using it would be pure reverse engineering without reliable documentation and a significantly higher risk (account lockout, unstable connection). This adapter therefore deliberately polls over HTTPS at a configurable interval (default 5 minutes) instead of faking an untested websocket connection.
- A **rate-limit code (`GY0429`)** has been observed (documented, among others, in the Home Assistant integration). The adapter recognizes this code and automatically pauses (default 5-minute cool-down) instead of endangering the account with repeated requests.
- Use at your own risk, see [LICENSE](https://github.com/bueste/ioBroker.goodwe-sems/blob/main/LICENSE) (MIT, no warranty).

**Fields not returned by this endpoint:** verified against a live daytime response, the `GetMonitorDetailByPowerstationId` gateway response used by this adapter does not include a station timestamp (`info.time`), nor month-to-date generation/income/currency fields (`kpi.month_generation`, `kpi.day_income`, `kpi.total_income`, `kpi.currency`). The corresponding states (`Station.PortalTimestamp`, `KPI.MonthGeneration`, `KPI.TodayIncome`, `KPI.TotalIncome`, `KPI.Currency`) are therefore never created for any account/time of day - this is a permanent gap in the gateway API itself, not a temporary absence during low-generation hours. `PowerFlow.*` states are created only when the portal actually returns power-flow data for the plant.

**Battery data (opt-in, experimental):** the gateway endpoint above does not include battery state of charge/power/voltage/etc. either, even for plants that do have a battery - GoodWe's own web portal (`semsplus.goodwe.com`) retrieves this via a *separate*, entirely different, undocumented API (session obtained via `cross-login`, device discovery via `relatedDevices`, data via a `BAT_SYS`-typed device's own `telemetry` endpoint). This was reverse-engineered and verified field-by-field against real captured browser traffic (HAR) from a GW8K-ET + LX battery system. If you enable the **"Fetch battery data"** option in the instance configuration, the adapter additionally calls this second API for every inverter that reports an attached `BAT_SYS` device, using the *same* SEMS credentials already configured (no separate login needed) - and creates `Inverters.<sn>.Battery.SOC/Power/Voltage/Current/Temperature/MaxChargeCurrent/MaxDischargeCurrent`.

This is **more fragile and less certain than the rest of the adapter**: it is a second, independently-authenticated, undocumented, signed API that GoodWe could change, rate-limit, or block without notice, entirely separately from the main monitoring API above. It is therefore off by default. If it stops working, the rest of the adapter (PV generation, KPIs, inverter telemetry) is unaffected - a battery-telemetry failure is caught and logged at debug level per inverter, never thrown.

## Installation

Once this adapter is listed in the official ioBroker adapter repository, install it the normal way: **Admin -> Adapters -> search for "goodwe-sems" -> install**.

Until then, an ioBroker administrator can add it manually on the ioBroker host:

```
iobroker url iobroker.goodwe-sems
```

## Configuration

| Field | Description |
|---|---|
| SEMS account / password | Same credentials as at semsportal.com. The password is stored encrypted by ioBroker. |
| Plant ID (optional) | Leave empty for automatic detection (`GetPowerStationIdByOwner`). For accounts with several plants: copy the ID manually from the portal URL (`.../powerstation/powerstatussnmin/<ID>`). |
| Poll interval | Default 300 s. The adapter enforces a minimum of 60 s regardless of configuration. |
| Pushover | See [Pushover notifications](#pushover-notifications). |

## Object/state structure

```
goodwe-sems.0.info.connection              SEMS Portal reachable (bool)
goodwe-sems.0.info.lastSuccess             Timestamp of the last successful poll
goodwe-sems.0.info.lastError               Last error message
goodwe-sems.0.info.consecutiveErrors       Number of consecutive failed attempts
goodwe-sems.0.info.rateLimited             SEMS Portal is currently rate-limiting (bool)
goodwe-sems.0.info.activePollInterval      Currently effective interval incl. backoff (s)
goodwe-sems.0.info.rawResponse             Raw JSON response (only when the debug option is enabled)

goodwe-sems.0.Station.Name / .Capacity / .Address / .Latitude / .Longitude / .PortalTimestamp / .Status / .StationId
goodwe-sems.0.KPI.CurrentPower / .TodayGeneration / .MonthGeneration / .TotalGeneration / .TodayIncome / .TotalIncome / .Currency
goodwe-sems.0.PowerFlow.PV / .Load / .Grid / .Battery / .LoadStatus / .GridStatus / .PvStatus / .BatteryStatus
goodwe-sems.0.EVCharger.*                  (only if reported by the portal)

goodwe-sems.0.Inverters.<serial>.Name / .Model / .Status / .WarningCode
goodwe-sems.0.Inverters.<serial>.CurrentPower / .TodayGeneration / .TotalGeneration / .Temperature
goodwe-sems.0.Inverters.<serial>.PV1..4.Voltage / .Current
goodwe-sems.0.Inverters.<serial>.AC_L1..3.Voltage / .Current / .Frequency
goodwe-sems.0.Inverters.<serial>.Battery.SOC / .Power / .Voltage / .Current / .Temperature / .MaxChargeCurrent / .MaxDischargeCurrent
                                            (only with the "Fetch battery data" option enabled AND an attached battery)
```

With two inverters (as in the original requirement this adapter was built for), two `Inverters.<serial>.*` branches are created automatically - the number is not hardcoded, it is driven entirely by what the portal returns for the configured account.

Fields that the portal delivers but this adapter does not (yet) know about are not lost: with the debug option enabled, the full raw response ends up in `info.rawResponse` (JSON), so it can be inspected and added via PR if needed.

## Error handling, backoff and rate limits

- Every poll cycle is fully wrapped in try/catch; a single failure can never permanently stop the polling loop.
- Dedicated error classes (`SemsAuthError`, `SemsRateLimitError`, `SemsNetworkError`, `SemsProtocolError`) drive targeted behaviour:
  - **Rate limit (`GY0429`)** -> immediate pause (default 300 s), `info.rateLimited = true`.
  - **Login failure** -> exponential backoff (capped at 1 h) so that wrong credentials do not put additional strain on the account.
  - **Network/protocol errors** -> moderate backoff.
- After a configurable number of consecutive failures (default 3), the plant is considered "offline" and, if enabled, a Pushover notification is triggered.
- Everything is additionally written to the ioBroker log in a structured way (`error`/`warn`/`debug` depending on severity).

## Pushover notifications

Configurable in three modes:

1. **Via an existing `ioBroker.pushover` instance** (`sendTo`) - recommended, no duplicate credential management.
2. **Directly via the Pushover API** (your own user key + API/app token, stored encrypted) - also works without a separate Pushover instance.
3. **Both at the same time.**

Triggered on: SEMS login failure, SEMS rate limit, a prolonged outage, unexpected adapter error - each individually toggleable. An internal cool-down (default 1 h per category) prevents spam during ongoing issues.

## Security & privacy

- The SEMS password and the Pushover API token are marked as `encryptedNative`/`protectedNative` at the root of `io-package.json` and are stored encrypted by ioBroker, never logged in plain text (the account name is masked in log messages, e.g. `st***@gmail.com`).
- The adapter performs **read-only** access only (`GetMonitorDetailByPowerstationId`, `GetPowerStationIdByOwner`). There is deliberately **no** remote-control/write function (`SaveRemoteControlInverter`) - that would be a considerably larger security and liability risk and was not part of the requirement.
- No third-party dependency for HTTP access: the built-in `fetch` of Node.js >=22 is used instead of an additional HTTP library - a smaller attack surface, less supply-chain risk.
- The API base URL returned by the login response is validated (HTTPS on GoodWe-owned domains only) before any further request uses it, so a manipulated login response cannot redirect the session token to a foreign host.
- All network errors are caught in a typed way; no unchecked data from the API response is ever executed (`eval`, `Function`, and similar are not used anywhere).

## Development

```
npm install
npm run lint
npm test          # unit tests (lib/mapping.js, lib/semsApi.js, lib/notify.js) + package consistency check
```

Recommended additionally before every release:

```
npx @iobroker/repochecker@latest .
```

Pull requests are welcome, especially to add further fields delivered by the portal (see `info.rawResponse` with the debug option enabled) or to improve translations.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.0.13 (2026-11-29)
- Rate limiting of the gateway is recognised: the poll backs off and info.rateLimited is set
- At most one new login per poll, a failing login aborts the poll instead of being repeated for every device
- A failing device list fails the poll instead of being reported as success
- The station power is no longer written as a partial sum if the data of an inverter could not be read; an inverter that is off counts as 0
- Failing battery requests are shown as warning

### 1.0.12 (2026-11-29)
- Fix: today's and total generation were missing since GoodWe requires the wanted counter group in the telecounting request (one request per group)
- Fix: a request GoodWe rejects no longer triggers a new login on every poll
- Fix: missing counters are no longer reported as 0, station totals are only written if every inverter delivers its value
- Failing device requests are logged as warning once and shown in info.lastError

### 1.0.11 (2026-09-13)

- Docs only: changed the contact email in the copyright lines from a personal address to iobroker@mailcarrier.ch. No functional changes.

### 1.0.10 (2026-09-13)

- Docs/metadata only, no functional code changes: added a contact email to the copyright lines. Bumped @iobroker/adapter-core, @iobroker/testing and @alcalzone/release-script-plugin-license to current recommended versions, bumped ioBroker/testing-action-check to v2, and raised the required admin version to >=7.8.23. Fixed a real bug in .github/dependabot.yml: the cooldown block used the wrong property name ("default" instead of "default-days"), so GitHub Dependabot silently ignored it. Expanded the common.news translations for versions 1.0.3-1.0.9 that were significantly shorter than the English original into proper full translations.

### 1.0.9 (2026-08-26)

- Fix: remove the leftover top-level "Battery" channel that v1.0.8 no longer populates (reported by a tester after updating). Stopped creating it, and added a startup migration that removes it from already-running installations after confirming via getObjectListAsync() that it has no child objects.

Older changelog entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Stefan Bühler <iobroker@mailcarrier.ch>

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