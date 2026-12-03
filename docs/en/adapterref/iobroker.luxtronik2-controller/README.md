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
### 2.0.1 (2026-12-03)

- Hardened ZIP shutoff handling and timer safety in `src/zipManager.ts`: prevented state-change feedback loops on failed stops by always acknowledging `Activate_Zip` (`ack: true`), keeping unconfirmed stops visible via `Virtual_ZIP_Status = true`, and scheduling bounded backoff retries (max. 3 attempts: 5 s / 10 s / 15 s); guaranteed automatic shutoff timers independently of database/display state writes (`Virtual_ZIP_Remaining_Time`) and replaced existing timers only after scheduling the new timer
- Fixed concurrent PV evaluations and Compact-Mode instance isolation in `src/pvManager.ts`, `src/actionHandlers.ts`, `src/logger.ts`, and `src/main.ts`: concurrent `evaluatePvBoost()` and `deactivateBoost()` calls now await the actual pending hardware operation and propagate its result or error; moved all PV runtime state, timers, and sensor caches into per-instance `WeakMap` storage (`isPvBoostActive(adapter)`, `isPvWaitingForCycleEnd(adapter)`) and refactored `logger.ts` with per-instance `WeakMap` + `AsyncLocalStorage` contexts (`runWithLoggerContext`, `unregisterLogger`)
- Unified custom datapoint validation in `src/objectManager.ts`, `src/virtualStates.ts`, and `src/main.ts`: introduced shared `getValidatedCustomStates()` across object creation, cleanup, polling (`updateCustomStates`), and write handling so colliding custom names (e.g. `WW Vorlauf` vs. `WW_Vorlauf`) can no longer overwrite the accepted value during polling
- Added temporal event debouncing (300 ms window, 1000 ms max wait) for rapid foreign heating circuit sensor updates in `src/heatingCircuitManager.ts` with `dispose()` timer cleanup in `onUnload()`, while keeping `init()` and `onHeatpumpPoll()` immediate
- Expanded the Mocha regression test suite in `src/main.test.ts` (and enabled `"mocha"` types in `tsconfig.json`) to cover ZIP feedback-loop protection, DB-error-resilient shutoff timers, parallel PV evaluation promises, custom collision protection during polling, two-instance Compact-Mode isolation (PV & logger), and heating circuit debouncing

### 2.0.0 (2026-12-02)

- Added running heating cycle extension (`CycleOpt-Extend`) in `src/main.ts`: when an active heating cycle approaches its shutoff threshold (`return >= target + hysteresis - 0.5 K`) while a DHW lock time is ending within 25 minutes and DHW demand exists, the adapter gently extends the cycle via `heating_temperature` (wear-free via SHI Holding 23 / `10002` in Modbus Hybrid mode, capped at a 35-minute safety limit) until DHW seamlessly takes over without a compressor stop
- Added virtual status datapoints `Information.08_OperatingState.cycle_optimization_active` (boolean) and `Information.08_OperatingState.adapter_override_state` (descriptive override state for cycle extension, pre-heat, after-DHW heating, DHW coupling, forced heating, and PV boost) for Grafana overlays and timeline visualizations
- Updated `src/historyConfigurator.ts` to automatically include `cycle_optimization_active` and `adapter_override_state` in the `hist_log_pv_boost` logging group
- Updated `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js` / `.json`) to use `adapter_override_state` as default Track 3, subscribe live to custom Track 3 states, automatically detect the adapter's configured `history_instance`, and color-code cycle coupling, DHW coupling, and PV boost phases

### 1.7.1 (2026-12-02)

- rework

### 1.7.0 (2026-12-02)

- Hardened hardware write safety across `rawFunctions.ts`, `modbusManager.ts`, and `main.ts`: added central input validation (rejecting `NaN`, `Infinity`, invalid parameter IDs, and Int32/Int16 overflows instead of serializing `0`), explicit error propagation for firmware-protected (`V1.90`/`V2.90`) and failed Modbus/TCP writes, serialized TCP read/write queuing, and proper buffering for fragmented TCP write responses
- Hardened circulation pump (ZIP) control in `zipManager.ts` and `main.ts`: serialized concurrent ZIP operations to prevent corrupting `originalZipConfig`, enforced persistent crash-recovery storage (`hidden.zip_original_config`) before any controller modification with automatic startup recovery, added rollback for partial deaeration writes, isolated per-relay shutdown error handling (keeping `Virtual_ZIP_Status = true` on unconfirmed stops), prioritized ZIP shutdown during `onUnload()`, and fixed overnight schedule windows (`22:00–06:00`) including previous-day overhang
- Fixed telemetry and control reliability in `main.ts` and `actionHandlers.ts`: separated `CMD 3003` parameter and `CMD 3004` live-telemetry checks (skipping control/COP on missing live data and flagging `info.connection = false` after repeated partial failures), deduplicated offline notifications, validated `config.interval` against `NaN`, guarded forced hot water and forced heating against missing/implausible sensors (clamping hot water targets to `30–70 °C`), applied `sync_hotwater_temperature_hysteresis` in `setIdleDefaults()`, and removed the false-positive `initValues[6]` cooling visibility trigger
- Fixed strict time and date conversion in `convert.ts` and `main.ts`: rejected invalid timer strings (`99:99`, trailing text) and impossible calendar dates, separated clock times from durations, and added `dateStringToUnixSeconds()` for writable `role: 'date'` parameters (e.g. vacation dates)
- Fixed external heating circuit sensor routing and startup cleanup in `main.ts`, `objectManager.ts`, and `heatingCircuitManager.ts`: routed foreign sensor updates to `HeatingCircuitManager` (including in read-only mode), protected `Information.18_HeatingCircuits.*` during startup cleanup, preserved `is_stable_heating` during mid-cycle sensor updates, coalesced concurrent recalculations, shared a single cached object tree on startup, and added naming-collision detection for `Custom.*` datapoints
- Hardened COP/JAZ and energy meter calculations in `copManager.ts` and `virtualStates.ts`: prevented missing meter readings (`null`) from resetting references to `0`, added full atomic rollback for buckets and meter references on database errors, validated and auto-repaired malformed `history_7d` JSON, replaced the rigid monotonic freeze with debounced reset detection, added optional ZWE backup heater energy (`P1059` / `include_zwe_in_heating_energy`) support, and built timer JSON tables directly from the in-memory `rawParams` snapshot with diff caching
- Improved PV surplus management in `pvManager.ts`: fixed midnight-spanning night lock and night emergency stop, added a 100 W real net surplus start guard against heat pump self-triggering, batched initial sensor loading, switched minimum-runtime checks to actual compressor runtime (`Time_WPein_akt` / `VD1out`), updated boost/reset flags only after confirmed hardware writes, and added sensor freshness validation with a periodic watchdog
- Improved firmware update checks and automated DTA backups in `updateManager.ts`, `backupManager.ts`, `admin/jsonConfig.json`, and `io-package.json`: switched update notifications to version-based tracking (`hidden.update_manager.last_notified_version`), enabled TLS certificate verification with HTTP status and size limits, protected DTA backups against concurrent runs, HTML error pages, and oversized downloads (20 MB limit), and added optional timestamp-sorted retention (`autoBackupMaxFiles`, `autoBackupRetentionDays`)
- Replaced the placeholder test in `src/main.test.ts` with an isolated Mocha regression test suite covering hardware write validation, TCP fragmentation, ZIP serialization/recovery, COP atomic rollbacks, heating circuit stability, PV guards, and backup retention

### 1.6.0 (2026-12-02)

- Added missing cooling configuration parameters (`cooling_release_temperature` `P0110`, `cooling_start_after_hours` `P0850`, `cooling_stop_after_hours` `P0851`) under `Settings.12_Cooling`
- Improved cooling visibility detection (`visiIndex: 5`): automatically keeps cooling datapoints visible even when the controller reports `RAW 3005 [5] = 0` (e.g. while `cooling_operation_mode = 0`) if cooling operating hours (`C0066`), active cooling status, cooling mode, or cooling energy counters are present, and added a clarifying help hint to `filter_visibility`
- Fixed `opStateCoolingString` status calculation in `virtualStates.ts` to read the correct mapping keys (`cooling_release_temperature` `P0110` and `ID_WEB_FreigabKuehl` `C0146`)
- Improved Custom Datapoints (`Custom.*`): switched the `factor` column in Admin UI (`admin/jsonConfig.json`) to a flexible text input supporting decimal factors (`0.1`, `0,1`) and fractions (`1/3600`), added unified `parseCustomFactor()` handling for both reading and writing, and guarded against empty or invalid `luxId` entries
- Added Cooling efficiency tracking (**EER / SEER**) under `Information.16_Efficiency.Cooling.*` (_Today_, _Last 7 Days_, _Current Month_, _Current Year_) in `copManager.ts` and `<luxtronik-cop-cockpit>`, cleanly separating cooling cycles (`WP_BZ_akt = 7`) from the heating/DHW `Total` COP/JAZ bucket so summer cooling power does not skew annual heating efficiency
- Fixed PV sunset cutoff (`src/pvManager.ts`) across midnight by calculating both local sunrise and sunset (blocking new PV boost starts from `sunset - buffer` through `sunrise` instead of unlocking at `00:00`) and added an astronomical night fail-safe to automatically deactivate lingering boosts after sunset
- Added optional separate datapoints for grid import (`pv_grid_import_dp`) and battery discharge (`pv_battery_discharge_dp`) in the PV surplus configuration so unidirectional export/charge meters can be balanced accurately alongside heat pump power compensation, plus detailed `(Grid / Bat / WP)` surplus breakdown logging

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