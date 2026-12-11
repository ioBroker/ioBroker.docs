---
chapters: {"pages":{"en/adapterref/iobroker.schlueter-thermostat/README.md":{"title":{"en":"ioBroker.schlueter-thermostat"},"content":"en/adapterref/iobroker.schlueter-thermostat/README.md"},"en/adapterref/iobroker.schlueter-thermostat/docs/en/README.md":{"title":{"en":"ioBroker.schlueter-thermostat"},"content":"en/adapterref/iobroker.schlueter-thermostat/docs/en/README.md"}}}
---
# ioBroker.schlueter-thermostat

[![NPM version](https://img.shields.io/npm/v/iobroker.schlueter-thermostat.svg)](https://www.npmjs.com/package/iobroker.schlueter-thermostat)
[![Downloads](https://img.shields.io/npm/dm/iobroker.schlueter-thermostat.svg)](https://www.npmjs.com/package/iobroker.schlueter-thermostat)
![Number of Installations](https://iobroker.live/badges/schlueter-thermostat-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/schlueter-thermostat-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.schlueter-thermostat.png?downloads=true)](https://nodei.co/npm/iobroker.schlueter-thermostat/)

![ioBroker](https://img.shields.io/badge/ioBroker-Adapter-blue)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

**Tests:** ![Test and Release](https://github.com/patricknitsch/ioBroker.schlueter-thermostat/workflows/Test%20and%20Release/badge.svg)

---

##

## 🌍 Overview

<img align="left" src="admin/schlueter-thermostat.jpg" alt="image" width="128" /><p>
This adapter integrates <strong>Schlüter / OJ Microline OWD5 thermostats</strong> into ioBroker via the <strong>official cloud APIs</strong>.

It is based on the HA Integration from @robbinjanssen. For more informations see the documentation.

> Works via the cloud out of the box. Optional **local control (in testing)**: the adapter can act as the thermostats' device gateway on your LAN (relay or local-only mode) – see the documentation.

##

## 🚀 How to Start

1. Install adapter in ioBroker
2. Open instance configuration
3. Enter:

| Setting       | Description                           |
| ------------- | ------------------------------------- |
| Username      | Your Schlüter/OJ cloud login          |
| Password      | Cloud password                        |
| API Key       | Below works in most cases             |
| Customer ID   | Found in thermostat info (default: 3) |
| Poll Interval | Default: 60 seconds                   |

4. Save & start adapter

Optional local control (in testing, for users who know DNS): see the documentation, section _Local control_.

For API-Key you can try with: `f219aab4-9ac0-4343-8422-b72203e2fac9`.
You can find this Key in Forum: `https://community.home-assistant.io/t/mwd5-wifi-thermostat-oj-electronics-microtemp/445601`, so it looks like a
global Key.

##

## Documentation

[🇺🇸 Documentation](/#/docs/adapterref/iobroker.schlueter-thermostat/docs/en/README.md)

[🇩🇪 Dokumentation](https://github.com/patricknitsch/ioBroker.schlueter-thermostat/blob/main/docs/de/README.md)

##

## Compact Architecture Overview

### Architecture Badges

![Cloud Architecture](https://img.shields.io/badge/Architecture-Cloud%20API%20Bridge-blue?style=for-the-badge&logo=cloudflare)
![Apply Concept](https://img.shields.io/badge/Control-Apply%20Based-green?style=for-the-badge)
![Local Control](<https://img.shields.io/badge/Local-Relay%20|%20Local%20only%20(in%20testing)-brightgreen?style=for-the-badge>)
![Mode Support](https://img.shields.io/badge/Modes-Schedule%20|%20Comfort%20|%20Manual%20|%20Boost%20|%20Eco%20|%20Frost%20Protection%20|%20Vacation-orange?style=for-the-badge)

### Compact Program Structure

```mermaid
flowchart LR
  UI[User / UI] --> IO[ioBroker States]
  IO --> ADP[Adapter]

  ADP -->|read| OWD5[OWD5 Cloud]
  ADP -->|write| OCD5[OCD5 Cloud]
  OCD5 --> TH[Thermostat]

  TH -->|DNS redirect, port 9513| GW[Local gateway - in testing]
  GW --> ADP
  GW -.->|relay| VG[Vendor device gateway]

  ADP --> OBJ[Object Tree]
  OBJ --> RO[Read States]
  OBJ --> AP[Apply Controls]
```

### Internal Flow (Mini)

```mermaid
flowchart TB
  READY[onReady] --> LOGIN[Cloud Login]
  LOGIN --> POLL[pollOnce]
  POLL --> UPSERT[Update Objects + States]
  UPSERT --> BACKOFF{All offline?}
  BACKOFF -- yes --> INC[Increase interval up to 1h then 12:00/00:00]
  BACKOFF -- no --> RESET[Reset to base interval]
  INC --> POLL
  RESET --> POLL

  APPLYBTN[Apply Button] --> LOCAL{Connected locally?}
  LOCAL -- yes --> CMD[Local command + acknowledgement]
  LOCAL -- no / failed --> ROUTER[applyRouter]
  ROUTER --> API[updateThermostat]
```

##

## 📌 Notes

- Developed and tested with a single thermostat
- Multi-device environments supported, but feedback welcome

##

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.10.2 (2026-12-10)
* (patricknitsch) New state `unreachable` (role `indicator.maintenance.unreach`) for vis and iot, the inverse of `online`

### 0.10.1 (2026-12-04)
* (patricknitsch) Device Manager: small cards as in the Shelly adapter, every function under its own icon with a small dialog, compact info view
* (patricknitsch) The active mode is shown in green, in the Device Manager and in the web component
* (patricknitsch) Web component in the new design of the Device Manager card: small values, one icon per function with its own dialog, info list
* (patricknitsch) Fix repository checker warning W5042: the web component build script moved to `scripts/` (refers to #133)
* (patricknitsch) AI agents (MCP) can ask the adapter for help: it describes its states and how to control the thermostats
* (patricknitsch) Updated test dependencies so that the automatic tests run again (refers to #130)
* (@GermanBluefox) The used gateway port is reported to js-controller 8, which warns when a port is used twice

### 0.10.0 (2026-11-27)

- (patricknitsch) Local control (WD5): heating status read from the field that follows the heating on all known firmware; on firmware 1013W213 `heating` stayed off locally and the local energy estimate stayed at 0
- (patricknitsch) Repository checker findings: local control settings translated into all admin languages, `@types/mocha` removed (part of `@iobroker/testing`), Dependabot also watches `src-webcomponents`
- (patricknitsch) Local control: the gateway uses the adapter's timers (cleared by ioBroker on unload) instead of plain Node timers
- (patricknitsch) Local control (WD5): edit the weekly schedule under `apply.scheduleProgram` (filled with the schedule the thermostat reports) and send it locally with `apply.scheduleProgram.apply`
- (patricknitsch) Web component: pages Overview / Times / Schedule; the mode is chosen from a list (the mode buttons were hidden on small cards); the weekly schedule can be edited and sent
- (patricknitsch) Device Manager: action "Weekly schedule" opens a page with a tab per day to edit and send the schedule

### 0.9.0 (2026-11-19)

- (patricknitsch) Web component `iob-schlueter-thermostat-card` (ioBroker web-components): thermostat card in the look of the Device Manager with temperatures, status and controls, usable in vis-2, devices, admin and other hosts
- (patricknitsch) Update Dependencies

### 0.8.0 (2026-11-14)

- (patricknitsch) Add Node.js 26 in test-and-release.yml
- (patricknitsch) Update Dependencies
- (patricknitsch) Change icon from png to jpg
- (patricknitsch) Add experimental local control (BETA): own device gateway with relay and local-only mode, see docs
- (patricknitsch) Remove the legacy cleanup (option "Legacy Cleanup"); no longer needed since 0.5.2
- (patricknitsch) Docs: DNS redirect via CNAME
- (patricknitsch) Local control: DNS check button, DNS check on start and warning when no thermostat connects
- (patricknitsch) Device Manager: live status indicators on the cards (heating, temperatures, mode, vacation, energy, connection) and in the instance toolbar
- (patricknitsch) Device Manager: compact single-page controls with thermostat and serial number; information tab removed
- (patricknitsch) New state setpoint.active (setpoint of the current mode, in schedule mode of the current event), shown on the Device Manager card
- (patricknitsch) Notifications when the local connection of a thermostat is lost / restored
- (patricknitsch) Default customer ID is 3 for new instances

**Older changelog entries can be found in CHANGELOG_OLD.md.**

## License

MIT License

Copyright (c) 2026 patricknitsch <patricknitsch@web.de>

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