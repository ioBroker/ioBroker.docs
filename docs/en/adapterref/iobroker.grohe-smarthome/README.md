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
### **WORK IN PROGRESS**
* (patricknitsch) js-controller 8.0.2 and admin 8.4.0 or newer are required, so that all functions work (system health, "Used in", help for AI agents)

### 0.10.1 (2026-12-18)
* (patricknitsch) The adapter no longer reads `process.env` (repository checker E5049, compact mode): the one-time warning about `HTTPS_PROXY` without `NODE_USE_ENV_PROXY=1` is removed; the proxy hint stays in the documentation

### 0.10.0 (2026-12-17)
* (patricknitsch) The system health of admin shows what only the adapter knows: missing or rejected Grohe login, Grohe limiting the requests, polling stopped by the raw states mode and firmware updates of appliances (message `getHealth`, common.supportedMessages.health)
* (patricknitsch) The objects tab of admin shows that the notifications use the Synology Chat state, also while the instance is stopped (message `getStateUsages`, common.supportedMessages.stateUsages and common.stateUsagesCollector)
* (patricknitsch) Device Manager: every request of the Device Manager is handled once; before, it was handled twice, so an action (e.g. opening or closing the valve) could be sent twice

### 0.9.0 (2026-12-14)
* (patricknitsch) Alarms, warnings, appliances going offline / online and Grohe cloud connection errors are shown in the ioBroker notifications (bell in the admin, forwarded by notification-manager); can be switched off in the settings
* (patricknitsch) HTTP 408 on a valve command is handled: the valve state is read back and the command counts as done if the valve moved; otherwise a clear error and a warning notification. Failed commands are logged with an explanation instead of `Request failed with status code …`
* (patricknitsch) Valve and control events (category 3) are shown in the ioBroker notifications too, with severity info, and can be selected without a messaging provider
* (patricknitsch) Grohe API requests use the built-in `fetch` of Node.js instead of axios (one dependency less). Behind a proxy, set `NODE_USE_ENV_PROXY=1` in addition to `HTTPS_PROXY` (Node.js 22.21+ / 24+); the adapter warns if it is missing

### 0.8.2 (2026-12-10)
* (patricknitsch) New state `status.unreachable` (role `indicator.maintenance.unreach`) for vis and iot, the inverse of `status.online` (refers to #148)

### 0.8.1 (2026-12-04)
* (patricknitsch) Web component: the info dialog uses the width of the dialog (two columns)
* (patricknitsch) Device Manager and web component: small cards as in the Shelly adapter, every function under its own icon with a small dialog, compact info view
* (patricknitsch) Agents (MCP, e.g. pi-agent) can ask the adapter for help: it describes its states and controls
* (patricknitsch) Fix repository checker warnings W5042 and W8905: build script moved to `scripts/`, Dependabot also covers `src-webcomponents/`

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