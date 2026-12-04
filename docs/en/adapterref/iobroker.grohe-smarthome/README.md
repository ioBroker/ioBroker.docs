---
chapters: {"pages":{"en/adapterref/iobroker.grohe-smarthome/README.md":{"title":{"en":"ioBroker.grohe-smarthome"},"content":"en/adapterref/iobroker.grohe-smarthome/README.md"},"en/adapterref/iobroker.grohe-smarthome/docs/en/README.md":{"title":{"en":"ioBroker Grohe Smarthome Adapter"},"content":"en/adapterref/iobroker.grohe-smarthome/docs/en/README.md"}}}
---
# ioBroker.grohe-smarthome

[![NPM version](https://img.shields.io/npm/v/iobroker.grohe-smarthome.svg)](https://www.npmjs.com/package/iobroker.grohe-smarthome)
[![Downloads](https://img.shields.io/npm/dm/iobroker.grohe-smarthome.svg)](https://www.npmjs.com/package/iobroker.grohe-smarthome)
![Number of Installations](https://iobroker.live/badges/grohe-smarthome-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/grohe-smarthome-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.grohe-smarthome.png?downloads=true)](https://nodei.co/npm/iobroker.grohe-smarthome/)

![ioBroker](https://img.shields.io/badge/ioBroker-Adapter-blue)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

**Tests:** ![Test and Release](https://github.com/patricknitsch/ioBroker.grohe-smarthome/workflows/Test%20and%20Release/badge.svg)

## ioBroker Grohe Smarthome Adapter
<img align="left" src="admin/grohe-smarthome.png" alt="image" width="200"/>
This adapter connects ioBroker to the <strong>Grohe Smarthome / Ondus</strong> cloud and exposes Grohe devices as states (and some controls) inside ioBroker.

It supports:

- **Grohe Sense** (type `101`)
- **Grohe Sense Guard** (type `103`)
- **Grohe Blue Home** (type `104`)
- **Grohe Blue Professional** (type `105`)

The adapter logs in via Grohe’s OIDC/Keycloak flow, stores a **refresh token encrypted** in a state, and polls the Grohe cloud API on a configurable interval.

Ideas and Concept came from the Home-Assistant Integration **ha-grohe_smarthome**. Special thanks goes to **Flo-Schilli**. 

---

## Documentation

[🇺🇸 Documentation](/#/docs/adapterref/iobroker.grohe-smarthome/docs/en/README.md)

[🇩🇪 Dokumentation](https://github.com/patricknitsch/ioBroker.grohe-smarthome/blob/main/docs/de/README.md)

---

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.8.1 (2026-12-04)
* (patricknitsch) Web component: the info dialog uses the width of the dialog (two columns)
* (patricknitsch) Device Manager and web component: small cards as in the Shelly adapter, every function under its own icon with a small dialog, compact info view
* (patricknitsch) Agents (MCP, e.g. pi-agent) can ask the adapter for help: it describes its states and controls
* (patricknitsch) Fix repository checker warnings W5042 and W8905: build script moved to `scripts/`, Dependabot also covers `src-webcomponents/`

### 0.8.0 (2026-11-19)
* (patricknitsch) Web component `iob-grohe-device-card` (ioBroker web-components): Grohe Sense, Sense Guard and Blue as a card in the look of the Device Manager, with an Info tab and a Controls tab, usable in devices, vis-2, admin and other hosts
* (patricknitsch) Web component: info button with general appliance information (IDs, notification details, consumption averages, pressure measurement, Blue maintenance and operating data)
* (patricknitsch) Update Dependencies

### 0.7.2 (2026-10-29)
* (patricknitsch) Adapter no longer stays idle when the login fails on startup (e.g. no network at boot) – it retries with the regular backoff
* (patricknitsch) Log in again with email/password when Grohe rejects the refresh token during runtime, instead of failing until a restart
* (patricknitsch) Store renewed refresh tokens during runtime
* (patricknitsch) Sense Guard: total water consumption is stored persistently (`consumption.totalWaterConsumptionSync`) – the history is fetched only once in calendar-year chunks, afterwards only the recent months once per day
* (patricknitsch) Sense Guard: total water consumption keeps its last value when the Grohe API fails

### 0.7.1 (2026-10-09)
* (patricknitsch) Add Node.js 26 in test-and-release.yml
* (patricknitsch) Update Dependencies
* (patricknitsch) Sense Guard: config updates (sprinkler, withdrawal limit) send only the changed keys via PUT – no more extra `/details` request before writing
* (patricknitsch) Sense Guard: sprinkler and withdrawal limit states are updated from the API response after saving
* (patricknitsch) Sense Guard: config is synced from the dashboard data on every poll instead of every 10th poll
* (patricknitsch) Sense Guard: new state `controls.sprinkler.pending` shows unsaved sprinkler changes; unsaved changes are no longer overwritten by polling
* (patricknitsch) Device Manager: show sprinkler save status (saved / unsaved changes)
* (patricknitsch) Sense Guard: withdrawal limit is sent 3 s after the last change instead of on every keystroke
* (patricknitsch) Sense Guard: fix withdrawal limit and sprinkler values being reset by outdated config from the API right after writing
* (patricknitsch) Fix total water consumption using the UTC date instead of the local date (wrong day shortly after midnight)

### 0.7.0 (2026-08-05)
* (patricknitsch) Isolate per-appliance errors during polling so one broken device doesn't abort the whole poll cycle
* (patricknitsch) Add app-matching remaining filter sensor for Grohe Blue (`remainingFilterApp`)

**Older entries can be found in CHANGELOG_OLD.md.**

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