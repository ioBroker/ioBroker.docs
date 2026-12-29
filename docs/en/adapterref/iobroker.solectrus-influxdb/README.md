---
chapters: {"pages":{"en/adapterref/iobroker.solectrus-influxdb/README.md":{"title":{"en":"ioBroker.solectrus-influxdb"},"content":"en/adapterref/iobroker.solectrus-influxdb/README.md"},"en/adapterref/iobroker.solectrus-influxdb/docs/en/README.md":{"title":{"en":"SOLECTRUS InfluxDB Adapter -- Documentation"},"content":"en/adapterref/iobroker.solectrus-influxdb/docs/en/README.md"}}}
---
# ioBroker.solectrus-influxdb

[![NPM version](https://img.shields.io/npm/v/iobroker.solectrus-influxdb.svg)](https://www.npmjs.com/package/iobroker.solectrus-influxdb)
[![Downloads](https://img.shields.io/npm/dm/iobroker.solectrus-influxdb.svg)](https://www.npmjs.com/package/iobroker.solectrus-influxdb)
![Number of Installations](https://iobroker.live/badges/solectrus-influxdb-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/solectrus-influxdb-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.solectrus-influxdb.png?downloads=true)](https://nodei.co/npm/iobroker.solectrus-influxdb/)

**Tests:** ![Test and Release](https://github.com/patricknitsch/ioBroker.solectrus-influxdb/workflows/Test%20and%20Release/badge.svg)

## 🌞 SOLECTRUS InfluxDB Adapter for ioBroker

![ioBroker](https://img.shields.io/badge/ioBroker-Adapter-blue)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green)
![InfluxDB](https://img.shields.io/badge/InfluxDB-2.x-orange)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

## Overview
The SOLECTRUS InfluxDB Adapter stores selected ioBroker states into an InfluxDB 2.x database and optionally computes derived values using a built-in formula engine.

It is designed for energy monitoring systems such as photovoltaic installations, battery storage, heat pumps, wallboxes, grid import/export monitoring, and custom sensors.

### Features

- **Sensor Mapping** -- Map any ioBroker state to an InfluxDB measurement/field with configurable data type (int, float, bool, string)
- **Internal Sensors** -- Mirror and monitor states without writing them to InfluxDB
- **Reliable Buffering** -- Persistent write buffer (up to 100k points) survives InfluxDB outages and adapter restarts
- **Data-SOLECTRUS Formula Engine** (optional) -- Compute derived values from multiple inputs using formulas, source mirroring, or rule-based state machines
- **State Machine Mode** -- Generate string/boolean states from rule conditions (first-match-wins), ideal for status labels and operating modes
- **Formula Builder** -- Visual editor with drag-and-drop building blocks, live preview, operator tooltips, and example patterns
- **Folder Grouping** -- Organize sensors and computed values into folders for better overview
- **Built-in Backup** -- Create, upload, restore, download and delete local backups of the instance config, sensors and Data-SOLECTRUS items right from the **Backup** tab, no other adapter required

### Quick Start

1. Install the adapter via the ioBroker admin UI
2. Configure InfluxDB connection (URL, Organization, Bucket, Token) on the **InfluxDB** tab
3. Map your ioBroker states on the **Sensors** tab
4. (Optional) Enable **Data-SOLECTRUS** checkbox to unlock the formula engine with **Data Values** and **Data Runtime** tabs
5. Save and start the adapter

---

## Documentation

[🇺🇸 Documentation](/#/docs/adapterref/iobroker.solectrus-influxdb/docs/en/README.md)

[🇩🇪 Dokumentation](https://github.com/patricknitsch/ioBroker.solectrus-influxdb/blob/main/docs/de/README.md)

---

### Requirements
- js-controller >= 8.0.2
- **ioBroker.admin >= 8.4.0** (the admin UI does not work on Admin 6/7)
- Node.js >= 22
- InfluxDB 2.x

---

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 2.6.0 (2026-12-28)
* (patricknitsch) The Sensors, Data Values and Backup tabs of the settings were rebuilt with the current ioBroker admin libraries
* (patricknitsch) The build of the settings page uses TypeScript 7 as well, no change for users
* (patricknitsch) The development tools were updated (TypeScript 7), no change for users
* (patricknitsch) The automatic tests before every release now include the unit tests on Linux, Windows and macOS
* (patricknitsch) js-controller 8.0.2 and admin 8.4.0 or newer are required, so that all functions work (system health, "Used in", help for AI agents)
* (patricknitsch) Update Dependencies

### 2.5.0 (2026-12-17)
* (patricknitsch) Backups without their own directory are kept in the data directory of the instance (as the settings say), so an adapter update no longer deletes them. Backups made with older versions in the adapter directory are lost with this update: download them on the Backup tab beforehand if you need them
* (patricknitsch) Values waiting for InfluxDB are kept in the data directory of the instance, so an adapter update no longer loses them
* (patricknitsch) Admin "System health" shows what is wrong in the instance: incomplete or rejected InfluxDB settings, no enabled sensor, a filling buffer, implausible values, stale sources and failing formulas
* (patricknitsch) Admin "Used in" also lists the Synology Chat state of the notifications and works while the instance is stopped

### 2.4.0 (2026-12-14)
* (patricknitsch) Updated the development guidelines for AI agents
* (patricknitsch) Internal rename of the setting for the selected InfluxDB credential; the existing selection is taken over automatically (refers to #303)
* (patricknitsch) Admin 8.3.28 / js-controller 8: the objects tab shows where the adapter uses a state ("Used in"): sources of sensors and inputs of the formula engine, a click opens the matching settings tab
* (patricknitsch) InfluxDB connection errors, sensors without updates, implausible values and missing JSON fields are shown in the ioBroker notifications (bell in the admin, forwarded by notification-manager); can be switched off in the settings

### 2.3.3 (2026-12-10)
* (patricknitsch) Agents (MCP, e.g. pi-agent) can ask the adapter for help: it describes its sensor values, states and commands
* (patricknitsch) Updated test dependencies so that the automatic tests run again (refers to #278)

### 2.3.2 (2026-11-27)
* (patricknitsch) New forecast sensors INVERTER_POWER_FORECAST_MIN and INVERTER_POWER_FORECAST_MAX for the variability band of pvnode Plus (refers to #275)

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