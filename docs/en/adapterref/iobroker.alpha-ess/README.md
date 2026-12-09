![Logo](admin/alpha-ess.png)

# ioBroker.alpha-ess

![Number of Installations (latest)](https://iobroker.live/badges/alpha-ess-installed.svg)
![Number of Installations (stable)](https://iobroker.live/badges/alpha-ess-stable.svg)
[![NPM version](https://img.shields.io/npm/v/iobroker.alpha-ess.svg)](https://www.npmjs.com/package/iobroker.alpha-ess)

[![Downloads](https://img.shields.io/npm/dm/iobroker.alpha-ess.svg)](https://www.npmjs.com/package/iobroker.alpha-ess)
[![Known Vulnerabilities](https://snyk.io/test/github/Gaspode69/ioBroker.alpha-ess/badge.svg)](https://snyk.io/test/github/Gaspode69/ioBroker.alpha-ess)

## Alpha ESS adapter for ioBroker

This adapter connects ioBroker to the official [Alpha ESS Open API](https://open.alphaess.com/). It reads power, energy, system, battery configuration, and wallbox data. Supported battery and wallbox settings can also be changed from ioBroker.

The available values depend on the system model and on the functions exposed by Alpha ESS for that system.

## Features

- Realtime power data for PV, grid, load, battery, and connected charging equipment
- Daily energy totals and system information
- Charging and discharging schedules and SOC limits
- Summary values, including monthly and yearly statistics
- Fallback power data for systems without realtime API support
- Wallbox status, start/stop control, and current setting
- State quality information for connection and API errors

## Requirements

- ioBroker with js-controller 6.0.11 or newer and Admin 7.6.20 or newer
- Node.js 22 or newer
- An Alpha ESS account and a system registered in the Open API developer portal
- A personal application ID, application secret, and the serial number of the Alpha ESS system

The adapter uses the cloud API and therefore requires internet access. It does not connect directly to the inverter or provide a Modbus connection.

## Setup

1. Sign in to the [Alpha ESS Open API portal](https://open.alphaess.com/) and register the system.
2. Create or select a personal application to obtain its application ID and secret.
3. Find the system serial number (SN) and check code. Alpha ESS documents the registration process in the [Open API repository](https://github.com/alphaess-developer/alphacloud_open_api).
4. Install the adapter from the ioBroker adapter page and create an instance.
5. Enter the application ID, application secret, and system serial number in the instance settings.
6. Enable only the data groups required for the system and save the configuration.

The application secret is stored as an encrypted and protected native setting by ioBroker. Do not publish it in issue reports or log excerpts.

## Configuration

| Option | Unit | Description |
| --- | --- | --- |
| Personal application ID | — | Application ID from the Alpha ESS Open API portal |
| Personal application secret | — | Secret belonging to the application ID |
| Alpha ESS system ID | — | System serial number (SN) |
| Realtime data | seconds | Power and SOC values; minimum interval: 10 seconds |
| System information | seconds | Model and system metadata; minimum interval: 10 seconds |
| Recent power data | fixed | Fetches fallback power data every 5 minutes for systems without realtime support |
| Energy data | minutes | Daily energy totals; minimum interval: 5 minutes |
| Charging settings | minutes | Charging schedule and SOC limit; minimum interval: 1 minute |
| Discharging settings | minutes | Discharging schedule and cutoff SOC; minimum interval: 1 minute |
| Summary data | minutes | Statistical summaries; minimum interval: 5 minutes |
| Wallbox data | minutes | Wallbox status and start/stop control; minimum interval: 1 minute |
| Household Current | seconds | Household current setting; minimum interval: 10 seconds |
| Update unchanged states | — | Writes a new state update even when the value did not change |

Short intervals create more cloud requests. Use the longest interval that is suitable for the automation and observe the limits of the Alpha ESS Open API.

Polling intervals are pauses after a group's request and state processing have completed. Slow cloud responses or database operations therefore increase the time between updates.

## Data points

Enabled and supported data groups appear below `alpha-ess.<instance>`:

| Folder | Contents | Writable values |
| --- | --- | --- |
| `Realtime` | Current PV, grid, load, battery, and charging power | — |
| `Recent` | Five-minute fallback power data | — |
| `System` | System identification and metadata | — |
| `Energy` | Daily energy totals | — |
| `Settings_Charge` | Charging periods and charging SOC limit | All settings in this folder |
| `Settings_Discharge` | Discharging periods and cutoff SOC | All settings in this folder |
| `Summary` | Daily, monthly, yearly, and total statistics | — |
| `Wallbox` | Serial number, model, status, and charging control | `Charging_Start`, `Charging_Stop` |
| `Household_Current` | Household Current setting | `Current` |

Folders and states are created only when the corresponding endpoint is enabled and the API returns the attribute. Unsupported or disabled states may therefore be absent.

### Writing settings

Write to a writable state with acknowledgement (`ack`) set to `false`, as ioBroker does for changes made in the Objects view or by `setState(id, value, false)`. The adapter sends the complete settings group to Alpha ESS and reads the values back after the request. Avoid several concurrent writes to values in the same group.

Wallbox support currently handles one wallbox per Alpha ESS system. Before automating charging, verify the accepted range and behavior for the installed wallbox model.

The `Household_Current.Current` state represents **Household Current**. When migrating from a version before 4.2.0, the adapter deletes the obsolete `Wallbox_Current` folder and its states on startup. Update scripts and visualizations that use `Wallbox_Current.Current` to use `Household_Current.Current`. The existing activation and polling interval settings are retained.

## State quality

The `q` attribute shows whether a value is current:

| Quality | Meaning |
| --- | --- |
| `0x00` | Value is current |
| `0x01` | Value was not updated in the expected interval; see the debug log |
| `0x02` | Network or cloud connection problem |
| `0x12` | Adapter is stopped or disconnected |
| `0x44` | The API returned an error or the adapter detected an internal error |

`info.connection` is `true` after a successful API response and `false` when communication fails.

The watchdog checks progress every minute. A state becomes overdue after its configured interval plus 20 seconds. Quality changes are coordinated with polling writes so that the watchdog cannot restore an older value. Each overdue state produces one warning after its quality changes to `0x01`, followed by a recovery message when updates resume.

Long-running polling groups are reported separately, including their processing phase. If a running group makes no progress, or an individual state operation remains pending, for more than five minutes, the watchdog reports the stall once and continues waiting. This also covers a group's first poll before any values have been received. Processing continues when those operations finish. After one hour without progress, the watchdog may request an adapter restart, at most once per hour. The last automatic restart timestamp is saved in `watchdog-restart.json` in the instance's local data directory, independently of the ioBroker database, so the limit survives process restarts. If this timestamp cannot be read or saved safely, automatic recovery is disabled for that process and an error is logged. Replacement polls are never launched while old operations are pending.

## Troubleshooting

- **No states are created:** Confirm that the data group is enabled and check the debug log. Some Alpha ESS systems do not support every endpoint.
- **Authentication fails:** Verify the application ID and secret, then confirm that the system SN is registered for that application in the Open API portal.
- **Timestamp error (`6006`):** Synchronize the ioBroker host clock and timezone using NTP.
- **Values remain stale:** Inspect the state quality and debug log, increase the polling interval, and check whether the Alpha ESS cloud is reachable.
- **A written value changes back:** The API response is authoritative. Check the value range and format accepted by the system and avoid writing the same settings group concurrently.

When reporting a problem, include the adapter version, Node.js and js-controller versions, system model, affected state ID, and a debug log covering one failed request. Remove the application secret and other credentials first.

## Support

- [GitHub issues](https://github.com/Gaspode69/ioBroker.alpha-ess/issues)
- [ioBroker forum thread](https://forum.iobroker.net/topic/60009/)
- [Storion4you community thread](https://www.storion4you.de/thread/683)

## Disclaimer

**All product and company names or logos are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation with or endorsement by them or any associated subsidiaries! This personal project is maintained in spare time and has no business goal.**

## Changelog
### 4.4.0 (2026-12-07)

- (Gaspode) Hardened shutdown for slow or closed database connections with a shared 500 ms time budget and exactly one unload callback; prevented further writes after shutdown and repeated DB-closed errors while preserving best-effort `0x12` quality updates

### 4.3.0 (2026-12-06)

- (Gaspode) Fixed misleading watchdog warnings and competing state writes during slow database operations
- (Gaspode) Added polling progress monitoring and recovery after one hour without progress, with automatic restarts limited to once per hour across process restarts
- (Gaspode) Added `Recent.Battery_power` for API attribute `pbat`

### 4.2.1 (2026-11-30)

- (Gaspode) Migrated translation files to the short i18n format
- (Gaspode) Added a link to the older changelog

### 4.2.0 (2026-11-29)
- (Gaspode) **Breaking change:** Renamed `Wallbox_Current.Current` to `Household_Current.Current` and corrected its description; the obsolete folder is deleted automatically
- (Gaspode) Adapter requires Node.js 22 or newer
- (Gaspode) Added Node.js 26 tests and updated development tooling
- (Gaspode) Improved setup, configuration, data point, and troubleshooting documentation
- (Gaspode) Improved the configuration layout on small screens

### 4.1.0 (2026-02-14)

- (Gaspode) Read and write Household Current (originally described as wallbox current)

For older changes, see CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2025-2026 Gaspode <gaspode69@online.de> (**NO SUPPORT VIA EMAIL**)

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