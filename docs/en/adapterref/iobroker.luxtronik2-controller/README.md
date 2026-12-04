---
chapters: {"pages":{"en/adapterref/iobroker.luxtronik2-controller/README.md":{"title":{"en":"ioBroker.luxtronik2-controller"},"content":"en/adapterref/iobroker.luxtronik2-controller/README.md"},"en/adapterref/iobroker.luxtronik2-controller/documentation/readme_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.luxtronik2-controller/documentation/readme_en.md"},"en/adapterref/iobroker.luxtronik2-controller/documentation/readme_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.luxtronik2-controller/documentation/readme_de.md"}}}
---
<img src="admin/luxtronik2-controller.png" alt="Projekt Logo" width="20%">

# ioBroker.luxtronik2-controller

[![NPM version](https://img.shields.io/npm/v/iobroker.luxtronik2-controller.svg)](https://www.npmjs.com/package/iobroker.luxtronik2-controller)
[![Downloads](https://img.shields.io/npm/dm/iobroker.luxtronik2-controller.svg)](https://www.npmjs.com/package/iobroker.luxtronik2-controller)

[![NPM](https://nodei.co/npm/iobroker.luxtronik2-controller.png?downloads=true)](https://nodei.co/npm/iobroker.luxtronik2-controller/)

**Tests:** ![Test and Release](https://github.com/TbsJah/ioBroker.luxtronik2-controller/workflows/Test%20and%20Release/badge.svg)

## luxtronik2-controller adapter for ioBroker

**100% local monitoring, control, and optimization** for heat pumps with [Luxtronik 2.x / 3.x controllers](https://www.alpha-innotec.com/en/products/accessories/control/luxtronik) (Alpha Innotec, Novelan, Buderus, Siemens, etc.) — completely **cloud-free**.

Communicates directly via **Native TCP (Port 8889)** and optionally combines it with **Modbus TCP (Hybrid Mode)** to write parameters directly into volatile RAM without EEPROM flash wear. Includes built-in **PV surplus automation**, live **COP/JAZ calculation**, intelligent cycle optimization, and smart pump control (HUP & ZIP).

**Manual:** [English](/#/docs/adapterref/iobroker.luxtronik2-controller/documentation/readme_en.md) · [Deutsch](/#/docs/adapterref/iobroker.luxtronik2-controller/documentation/readme_de.md)

> **💡 No LAN cable near your heat pump? No problem!**
> If your Luxtronik 2.0 controller only has a free USB port instead of a nearby network socket, you can easily connect it via Wi-Fi using the clever **USB 2.0 powered WiFi/Ethernet Bridge** project by _obermolch_. It powers itself directly from the controller's USB port and bridges the connection wirelessly without extra wall power supplies.
> Check out the full guide and community discussion here: [ioBroker Forum: USB 2.0 powered WiFi/Ethernet Bridge für Luxtronik 2.0](https://forum.iobroker.net/topic/85773/usb-2-0-powered-wifi-ethernet-bridge-f%C3%BCr-luxtronik-2-0).

**If you like this project and want to support its development, feel free to drop a tip here: https://paypal.me/TJahnke**

### Features

#### 🔌 Communication & Operating Modes

- **3 Flexible Operating Modes:** Switch seamlessly between safe **Read-Only** (monitoring only, all hardware writes blocked), **Native Write** (Port `8889`), and **Modbus Hybrid** mode.
- **Native TCP & WebSocket Communication:** Direct local connection via classic TCP (`8888` / `8889`) or WebSockets (`8214`) with broad compatibility across V1.x, V2.x, and V3.x firmwares (dynamic scaling factors and adaptive write-queue timing).
- **Hybrid Modbus TCP Support (0% Flash Wear):** Writes volatile parameters (target temperatures, heating curves, operating modes) and coils directly into controller RAM via Modbus TCP (Port `502`) without wearing out the EEPROM flash memory, while continuing to read full telemetry over the native port. Active Modbus states are automatically tagged with `(Modbus)` in the object tree.

#### ☀️ PV Automation & Efficiency

- **PV Surplus Management (PV-Ready):** Fully integrated solar surplus automation that uses your live grid feed-in to raise heating and/or hot water setpoints (wear-free via Modbus TCP):
    - **Dynamic Sequence Priority:** Continuously monitors live temperatures and reroutes surplus between hot water and heating once the prioritized target reaches saturation.
    - **Hysteresis & Smart Timers:** Customizable start/stop delays and a dedicated stop threshold (Schmitt trigger logic) prevent self-cancelling feedback loops when the heat pump ramps up.
    - **Battery Prioritization:** Optionally includes home battery charging power in the surplus calculation to prioritize the heat pump as thermal storage.
    - **Hardware Cycle Protection:** Waits for active heating or hot water cycles to finish naturally before reverting setpoints when solar yield drops, protecting the compressor.
- **COP & JAZ (Efficiency Calculator):** Live efficiency tracking (_Today_, _Last 7 Days_, _Current Month_, _Current Year_), automatically split into _Heating_, _Hot Water_, and _Total_. Supports internal Luxtronik counters or high-precision external meters (e.g., Shelly 3EM, M-Bus heat meters) with persistent storage (`hidden.cop_buckets`) and anti-flapping zero-drop protection.

#### 🛡️ Hardware Protection & Smart Optimization

- **Hardware & EEPROM Flash Protection:**
    - **Read-Before-Write Cache:** Intercepts and blocks redundant write commands if the controller already holds the target value.
    - **Flash Write Counters:** Transparently tracks daily (`write_cycles_today`) and cumulative (`write_cycles_total`) EEPROM write operations.
    - **Idle Defaults & Interactive Heat Curve:** Automatically restores safe baseline settings in standby, featuring a live interactive SVG heat curve preview in the Admin UI.
    - **Firmware `.90` Crash Shield:** Automatically detects buggy manufacturer firmwares (`V1.90` / `V2.90`) and blocks network writes to prevent hardware crashes.
- **Compressor Protection (Cycle Optimization):** Intelligently couples heating and domestic hot water (DHW) cycles to prevent unnecessary compressor stops and starts.
- **Dynamic HUP Control (Auto-PWM Detection):** Automatically scales the 0–10V control voltage of the heating circulation pump (HUP) based on the supply/return temperature spread. PWM-controlled pumps are automatically detected and bypassed.
- **Smart 3-Way Circulation Pump (ZIP) Control:**
    - Choose between **Internal Luxtronik Controller**, **External Actor** (e.g., Shelly with 0% flash wear), or **Modbus TCP (Coil 7)**.
    - Trigger circulation on-demand via ioBroker motion sensors/buttons (with anti-cycling cooldown) or synchronously during hot water generation.
    - Includes live virtual status (`Virtual_ZIP_Status`) and a real-time remaining runtime countdown in seconds (`Virtual_ZIP_Remaining_Time`).

#### 📊 Monitoring, Diagnostics & Customization

- **Integrated Actions (Macros):** Pre-defined triggers for forced heating (`Zwangsheizen`), forced hot water (`Zwangswarmwasser`), circulation (`Activate_Zip`), manual idle resets (`Setze_Vorgabewerte`), and full raw data dumps (`Dump_Raw_To_Log`).
- **Smart Object Management & Visibility Filter:** Queries hardware visibility flags (Command `3005`) on startup to hide unsupported components (cooling, solar, ventilation, uninstalled mixing circuits) and cleanly removes deselected datapoints and empty folders on restart.
- **Custom Datapoints:** Flexibly add custom telemetry values (Index `3004`) and writable parameters (Index `3003`) via the Admin UI, including custom scaling factors, units, and automatic Unix timestamp formatting.
- **Extended Status Texts & Calculations:** Live calculation of temperature spread, thermal/electrical energy sums, and translated clear-text system states (German & English).
- **Intelligent Notifications & Firmware Checks:** Dispatches error logs, connectivity alerts, and critical shutdowns (e.g., flow rate issues) to **Telegram** and the **ioBroker Notification Center** (with 60-minute anti-spam cooldown & live test button). Also supports scheduled (Cron) and manual firmware update checks including changelog retrieval.
- **Automated DTA Backup:** One-click links and Cron-scheduled downloads of internal `.dta` diagnostic logs directly from the heat pump to `0_userdata.0/luxtronik_backups` for analysis in tools like _OpenDTA_.

## Acknowledgements & History

This project builds upon the preliminary work of existing open-source projects. Special thanks go to:

- **[Bouni](https://github.com/bouni/luxtronik-2):** Whose pioneering work and code developments form the essential foundation for communication with Luxtronik controllers.
- **[BenPru](https://github.com/BenPru/luxtronik) & rhammen:** A special thanks to BenPru and rhammen for their continuous further development regarding the access and control of the Luxtronik controller. Without their dedication, efforts, and ideas, this adapter would not have reached the advanced state it is in today. _(If you appreciate their work, feel free to buy them a coffee! ☕) [BenPru](https://github.com/sponsors/BenPru) [rhammen](https://github.com/sponsors/rhammen)_

## ⚠️ Warning

Some settings provided by this integration can affect the performance of your heat pump. Misconfigurations can cause the controller to enter a fault state, which requires a manual on-site reset.

This project aims to protect your heat pump by restricting the configuration options to safe values. However, no guarantees can be made. Please be careful, consult your Luxtronik manual, and do not change any settings that you do not fully understand.

## 🔧 Compatibility

The integration allows you to monitor and control heat pumps with a Luxtronik2 controller. It works locally without internet access.
It was and is being tested with an LWD50A (LD5) from Alpha Innotec.
It is used by manufacturers such as:

- Alpha Innotec,
- Siemens,
- Novelan,
- Roth,
- Elco,
- Buderus,
- Nibe,
- Wolf Heiztechnik.

## ⚠️ Disclaimer ⚠️

_This project is not affiliated with Alpha Innotec, Novelan, ait-deutschland GmbH, or any other company. It is a personal project that is maintained in spare time. Use at your own risk._

## Installation

> **Note for Raspberry Pi / ARM users:**
> You might see red error messages in the installation log related to `node-gyp`, `serialport`, or `usocket`. These are optional dependencies and can be completely ignored. The network-based control (TCP) of the Luxtronik will still work without any issues.

//### **WORK IN PROGRESS**

## Changelog
### 2.1.3 (2026-12-04)

- Moved the Beginner/Expert mode toggle (`expert_mode`, default `false`) and `Validate configuration & sensors` button into a top toolbar at the top of the _Connection_ tab, and added a dedicated validation button inside the PV panel
- Improved PV surplus configuration and widget options: fixed labels for separate grid import (`pv_grid_import_dp`) and battery discharge (`pv_battery_discharge_dp`), added visibility toggles (`pv_grid_separate_import`, `pv_battery_separate_discharge`), added an optional display-only current PV generation datapoint (`pv_production_dp`, `pv_production_unit`), and made `<luxtronik-pv-cockpit>` tiles optional while auto-hiding unconfigured sensors
- Fixed configuration validator checks (`src/configValidator.ts`): checked `Holding 5` (`sync_modbus_holding_5`) instead of non-existent `Holding 10` for hot water / cycle optimization EEPROM warnings, and added a wattage threshold (`ignoreStaleBelowWatts`) so constant low standby power values (e.g. `0.02 kW` when compressor is idle) do not trigger false stale warnings
- Fixed Snapshot vs. Live separation in Heating Circuits balancing (`src/heatingCircuitManager.ts`, `admin/webcomponents/luxtronik-heating-circuits.js`): persisted complete frozen snapshot values alongside separate live deviations and statuses, and added explanatory hover tooltips
- Updated `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js`) to use a transparent card background matching the other `@iobroker/web-components` widgets, and added startup log output for `operation_mode: 'simulation'` in `src/main.ts`
- Fixed repository checker findings (`[E1144]`, `[W0063]`, `[W2004]`, `[W5507]`, `[W5611]`) across `io-package.json`, `package.json`, and `src/scripts/generateConfig.ts`

### 2.1.2 (2026-12-04)

- Fix Checkbox, include_zwe_in_heating_energy

### 2.1.1 (2026-12-04)

- Improved Admin UI layout (`src/scripts/generateConfig.ts`, `io-package.json`): moved the Beginner/Expert mode toggle (`expert_mode`, default `false`) and a prominent `Validate configuration & sensors` button into a top toolbar at the top of the _Connection_ tab, and added a dedicated validation button inside the PV panel
- Improved PV surplus configuration (`src/scripts/generateConfig.ts`, `src/pvManager.ts`): fixed German/English labels for separate grid import (`pv_grid_import_dp`) and battery discharge (`pv_battery_discharge_dp`), gated both fields behind explicit checkboxes (`pv_grid_separate_import`, `pv_battery_separate_discharge`) for cleaner bidirectional meter setups, and added an optional display-only current PV generation datapoint (`pv_production_dp`, `pv_production_unit`)
- Fixed configuration validator (`src/configValidator.ts`): corrected the false-positive native EEPROM warning for hot water / cycle optimization to check Modbus `Holding 5` (`sync_modbus_holding_5`) instead of non-existent `Holding 10`, suppressed false stale-sensor warnings for `0 W` heat pump power during compressor idle, and added validation/SVG preview support for `pv_production_dp`
- Fixed Snapshot vs. Live separation in Heating Circuits balancing (`src/heatingCircuitManager.ts`, `admin/webcomponents/luxtronik-heating-circuits.js`): persisted complete frozen snapshot values (WP supply/return, manifold supply/avg return, total flow, circuit averages/max-diff) alongside separate live deviations and statuses so switching between **Snapshot** and **Live** cleanly updates all tiles, manifolds, and circuits, and added explanatory hover tooltips
- Updated `<luxtronik-pv-cockpit>` (`admin/webcomponents/luxtronik-pv-cockpit.js`, `.json`): added optional current PV generation tile, automatically hid unconfigured optional sensors (PV generation, battery, WP power), and made all cockpit tiles/sections individually toggleable in the widget settings
- Updated `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js`): switched card styling to a transparent background matching all other `@iobroker/web-components` widgets across light and dark themes
- Added dedicated startup log output for `operation_mode: 'simulation'` in `src/main.ts`

### 2.1.0 (2026-12-04)

- Added new `@iobroker/web-components` PV Surplus Cockpit (`<luxtronik-pv-cockpit>`) backed by the new virtual state `Information.17_PV_Surplus.pv_status_json` (`src/pvManager.ts`, `src/mapping/info.ts`), displaying live Grid/Battery/WP power flow, calculated surplus, thresholds with countdown timers, base vs. boost setpoints, sensor freshness, sunset/night lock status, and plain-text explanations
- Added configuration validator & live PV sign/unit preview (`src/configValidator.ts`, `src/main.ts`, `src/scripts/generateConfig.ts`): new `validateConfig` button checks foreign sensor existence, types, units, freshness, threshold/voltage plausibility, custom naming collisions, and native EEPROM write usage; new `getPvPreview` (`imageSendTo`) renders a live SVG balance preview directly in the PV panel
- Added decision & simulation log (`src/decisionLogger.ts`, `Information.08_OperatingState.decision_log_json`) and central Simulation / Dry-Run mode (`operation_mode: "simulation"`): evaluates all automation rules on live telemetry while centrally blocking and logging TCP/EEPROM (`src/rawFunctions.ts`), Modbus TCP (`src/modbusManager.ts`), external relay/ZIP (`src/zipManager.ts`), and `syncConfigValue` (`src/main.ts`) hardware writes; integrated an interactive, filterable decision log panel into `<luxtronik-cycle-timeline>`
- Added time-weighted electricity & heat cost calculation (`src/costManager.ts`, `src/copManager.ts`, `Information.16_Efficiency.Costs.*`) supporting fixed tariffs, dynamic external price datapoints (e.g. Tibber/aWATTar in `€/kWh` or `ct/kWh`), and optional foregone PV feed-in tariff valuation; extended `<luxtronik-cop-cockpit>` with Today/Month/Year electricity costs, `ct/kWh` heat costs, and Heating vs. Hot Water comparison
- Added Beginner / Expert view toggle (`expert_mode` in `io-package.json` and `src/scripts/generateConfig.ts`) hiding advanced registers, protection timers, factors, and custom values by default while keeping operating mode and safety warnings always visible
- Expanded the Mocha regression test suite in `src/main.test.ts` to cover `pv_status_json`, configuration validation, PV live SVG preview, decision logging & deduplication, central Simulation Mode hardware write blocking, and time-weighted cost calculation

### 2.0.1 (2026-12-03)

- Hardened ZIP shutoff handling and timer safety in `src/zipManager.ts`: prevented state-change feedback loops on failed stops by always acknowledging `Activate_Zip` (`ack: true`), keeping unconfirmed stops visible via `Virtual_ZIP_Status = true`, and scheduling bounded backoff retries (max. 3 attempts: 5 s / 10 s / 15 s); guaranteed automatic shutoff timers independently of database/display state writes (`Virtual_ZIP_Remaining_Time`) and replaced existing timers only after scheduling the new timer
- Fixed concurrent PV evaluations and Compact-Mode instance isolation in `src/pvManager.ts`, `src/actionHandlers.ts`, `src/logger.ts`, and `src/main.ts`: concurrent `evaluatePvBoost()` and `deactivateBoost()` calls now await the actual pending hardware operation and propagate its result or error; moved all PV runtime state, timers, and sensor caches into per-instance `WeakMap` storage (`isPvBoostActive(adapter)`, `isPvWaitingForCycleEnd(adapter)`) and refactored `logger.ts` with per-instance `WeakMap` + `AsyncLocalStorage` contexts (`runWithLoggerContext`, `unregisterLogger`)
- Unified custom datapoint validation in `src/objectManager.ts`, `src/virtualStates.ts`, and `src/main.ts`: introduced shared `getValidatedCustomStates()` across object creation, cleanup, polling (`updateCustomStates`), and write handling so colliding custom names (e.g. `WW Vorlauf` vs. `WW_Vorlauf`) can no longer overwrite the accepted value during polling
- Added temporal event debouncing (300 ms window, 1000 ms max wait) for rapid foreign heating circuit sensor updates in `src/heatingCircuitManager.ts` with `dispose()` timer cleanup in `onUnload()`, while keeping `init()` and `onHeatpumpPoll()` immediate
- Expanded the Mocha regression test suite in `src/main.test.ts` (and enabled `"mocha"` types in `tsconfig.json`) to cover ZIP feedback-loop protection, DB-error-resilient shutoff timers, parallel PV evaluation promises, custom collision protection during polling, two-instance Compact-Mode isolation (PV & logger), and heating circuit debouncing

## License

MIT License

Copyright (c) 2026 TbsJah <github.tbsjah@googlemail.com>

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