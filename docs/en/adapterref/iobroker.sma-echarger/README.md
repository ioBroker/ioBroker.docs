---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.sma-echarger.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.sma-echarger.svg
BADGE-Number of Installations: https://iobroker.live/badges/sma-echarger-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/sma-echarger-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.sma-echarger.png?downloads=true
BADGE-Test and Release: https://github.com/SpongeTroN86/ioBroker.sma-echarger/workflows/Test%20and%20Release/badge.svg
---
![Logo](admin/sma-echarger.png)

# ioBroker.sma-echarger

[![NPM version](https://img.shields.io/npm/v/iobroker.sma-echarger.svg)](https://www.npmjs.com/package/iobroker.sma-echarger)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sma-echarger.svg)](https://www.npmjs.com/package/iobroker.sma-echarger)
![Number of Installations](https://iobroker.live/badges/sma-echarger-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/sma-echarger-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.sma-echarger.png?downloads=true)](https://nodei.co/npm/iobroker.sma-echarger/)

**Tests:** ![Test and Release](<https://github.com/SpongeTroN86/ioBroker.sma-echarger/workflows/Test%20and%20Release/badge.svg>)

[German documentation / Deutsche Dokumentation](https://github.com/SpongeTroN86/ioBroker.sma-echarger/blob/master/docs/de/README.md)

## SMA eCharger adapter for ioBroker

This adapter connects your [**SMA eCharger**](https://www.sma.de/produkte/ladeloesungen-elektromobilitaet/sma-echarger) (e.g., EVC22-3AC-20) locally via its HTTPS JSON API to ioBroker. It allows you to monitor live charging values, read device parameters, and control charging modes or power limits.

### Features

* **Live Measurements (`Live.*`):** Current charging power (`chargingPower`), total and session energy (`totalEnergy`, `sessionEnergy`), calculated charged session range (`sessionRange` in km based on configured vehicle consumption), vehicle/charging status (`vehicleStatus`), device health (`deviceStatus`), phase currents (`currentL1`–`currentL3`), and voltages (`voltageL1`–`voltageL3`).
* **Automatic Permission Detection & Cleanup:** On startup, the adapter checks which parameters are editable for the configured account (*User* vs. *Installer*). Only permitted `Control.*` states are created, and previously created states are automatically removed from the object tree if permissions are downgraded.
* **Device Parameters (`Parameter.*` / Expert Mode):** Raw SMA configuration parameters are kept in `Debug.All_Parameters` by default to keep the object tree clean. Enable **Expert mode** in the instance settings to create all `Parameter.*` states in the object tree (also automatically cleaned up when disabled or when switching from Installer to User).

* **Remote Control (`Control.*`):**
  * Change the charging mode (`Control.chargingMode`: Fast, PV Surplus, Target Charging, Stop).
  * Adjust maximum active power (`Control.inverterMaxPower` / `Control.inverterMaxPowerIn`) and maximum charging current (`Control.chargingCurrentLimit`, 6–32 A).
  * Enable/disable charging release (`Control.chargingRelease`) and charging lock (`Control.chargingLock`).
  * **Target Charging (`Control.plan*`):**
    1. Set the target energy in kWh via `Control.planTargetEnergy` (`Parameter.Chrg.Plan.En`) — or simply enter the desired target range in km via `Control.planTargetRange` to have the required kWh calculated automatically based on your configured vehicle consumption. **Note:** The target energy (`> 0`) must not be smaller than the already charged session energy (`Live.sessionEnergy` / 1000), otherwise the wallbox stops charging and falls back to *PV Surplus* (protected automatically by the adapter).
    2. Set **either** the remaining duration in minutes via `Control.planDuration` (`DurTmm`) **or** a fixed target time via `Control.planStopTime` (`StopTm`, Unix timestamp in seconds) — alternatively, enter a readable date/time (`DD.MM.YYYY HH:MM` or `YYYY-MM-DD HH:MM`) into `Control.planTargetTimeInput` to calculate and apply it automatically.
    3. Set `Control.chargingMode` (`Parameter.Chrg.ActChaMod`) to `4720` (*Target charging*) to start.
  * Built-in 5-second cooldown per parameter, duplicate filtering, and automatic value reset on blocked commands to protect the wallbox hardware.

## Configuration

1. Open the adapter instance settings in ioBroker.
2. Enter the local **IP address** of your SMA eCharger.
3. Enter your **Username** (`user` for reading values, or `admin` / an installer account if you want to modify inverter power limits like `WMax`) and **Password**.
4. Set the desired **Poll interval** in seconds (default: `15` seconds).
5. Optionally enable **Expert mode** if you want all raw `Parameter.*` states to be created in the object tree.
6. Optionally enter your **Vehicle consumption (kWh/100 km)** (default: `18`, set to `0` to disable range calculation) to automatically calculate `Live.sessionRange` and control target charging in kilometers via `Control.planTargetRange`.

### Disclaimer

*SMA* and *eCharger* are registered trademarks of SMA Solar Technology AG. This project is an independent open-source adapter and is not affiliated with or endorsed by SMA Solar Technology AG.
[https://www.sma.de/produkte/ladeloesungen-elektromobilitaet/sma-echarger](https://www.sma.de/produkte/ladeloesungen-elektromobilitaet/sma-echarger)

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.5.3 (2026-12-10)
* (SpongeTroN86) Updated `Control.inverterMaxPower` (`Parameter.Inverter.WMax`) value range to support negative values (down to `-11000` W / `-1380` W) required since SMA eCharger firmware `2.7.33.R`

### 0.5.2 (2026-11-29)
* (SpongeTroN86) Fixed integration test setup by updating `@iobroker/testing` / setting `JS_CONTROLLER_VERSION`
* (SpongeTroN86) Sanitized parameter object IDs strictly to `[a-zA-Z0-9_-]` per segment while preserving channel hierarchy
* (SpongeTroN86) Linked `CHANGELOG_OLD.md` in `README.md`

### 0.5.0 (2026-11-29)
* (SpongeTroN86) Added admin button to manually clean up orphaned `Parameter.*` and `Control.*` states while protecting states with active `common.custom` settings (e.g., History, InfluxDB, SQL)
* (SpongeTroN86) Revoked write permissions (`write: false`) for unauthorized or inactive states on startup instead of automatically deleting them
* (SpongeTroN86) Filtered out sensitive `Parameter.Acs.*` credentials completely from state creation and `Debug.All_Parameters`
* (SpongeTroN86) Sanitized dynamic `Parameter.*` object IDs against `FORBIDDEN_CHARS` and enabled direct writes via `native.channelId`
* (SpongeTroN86) Assigned specific ioBroker state roles (`value.power`, `value.energy`, `value.current`, `value.voltage`, `value.distance`) to `Live.*` states
* (SpongeTroN86) Standardized all log messages, state names, and `jsonConfig` base keys to English

### 0.4.0 (2026-11-22)       
* (SpongeTroN86) Added live session range calculation (`Live.sessionRange`) and target range input (`Control.planTargetRange`) based on vehicle energy consumption
* (SpongeTroN86) Changed `Control.chargingRelease` and `Control.chargingLock` to native `boolean` switches (`role: "switch"`) for better compatibility with visualization adapters like `vis-2`
* (SpongeTroN86) Automatically reset `Control.planTargetRange` to `0` when the charging cable is disconnected (`vehicleStatus === 200111`)

### 0.3.2 (2026-11-21)
* (SpongeTroN86) fix: create missing parent channels (`Debug`, `Control`, and `Parameter.*` sub-channels) in object tree
* (SpongeTroN86) fix: use standard ioBroker state roles (`level`) for writable control states

## License

MIT License

Copyright (c) 2026 SpongeTroN86 <rolf@bunter-waeschekorb.de>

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