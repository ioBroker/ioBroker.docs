<p align="center">
  <img src="admin/luxtronik2-controller.png" alt="ioBroker.luxtronik2-controller Logo" width="180">
</p>

# ioBroker.luxtronik2-controller

<p align="center">
  <a href="https://www.npmjs.com/package/iobroker.luxtronik2-controller"><img src="https://img.shields.io/npm/v/iobroker.luxtronik2-controller.svg" alt="NPM version"></a>
  <a href="https://www.npmjs.com/package/iobroker.luxtronik2-controller"><img src="https://img.shields.io/npm/dm/iobroker.luxtronik2-controller.svg" alt="Downloads"></a>
  <img src="https://github.com/TbsJah/ioBroker.luxtronik2-controller/workflows/Test%20and%20Release/badge.svg" alt="Test and Release">
</p>

<p align="center">
  <a href="https://nodei.co/npm/iobroker.luxtronik2-controller/"><img src="https://nodei.co/npm/iobroker.luxtronik2-controller.png?downloads=true" alt="NPM"></a>
</p>

<p align="center">
  <strong>100% local monitoring, control, and optimization</strong> for heat pumps with
  <a href="https://www.alpha-innotec.com/en/products/accessories/control/luxtronik">Luxtronik 2.x / 3.x controllers</a>
  (Alpha Innotec, Novelan, Buderus, Siemens, Roth, Elco, Nibe, Wolf) — completely <strong>cloud-free</strong>.
</p>

<p align="center">
  📖 <strong>Documentation / Handbuch:</strong>
  <a href="documentation/readme_en.md">English</a> · <a href="documentation/readme_de.md">Deutsch</a>
</p>

---

> **☕ Support Development:** If this adapter saves you energy, protects your compressor, or improves your smart home setup, feel free to support its development: **[paypal.me/TJahnke](https://paypal.me/TJahnke)**

---

## ✨ Key Features

### 🔌 Communication, Operating Modes & Admin UX

- **4 Flexible Operating Modes:**
    - **Read-Only:** Pure monitoring with 0% flash wear and all write optimizations disabled.
    - **Read & Write (Native TCP / WebSocket):** Direct parameter writes via Port `8889` (`8888` on legacy V1.x) or WebSocket Port `8214`.
    - **Read & Write with Modbus TCP (Hybrid – 0% Flash Wear):** Reads full telemetry over the native port while writing volatile setpoints, heating curve offsets, operating modes, and coils directly into controller RAM via **Modbus TCP (Port `502`)** without wearing out the EEPROM flash memory. Active Modbus states are automatically tagged with `(Modbus)` in the object tree.
    - **Simulation / Dry-Run:** Evaluates all automation rules live on real sensor data while blocking every hardware write command and recording all simulated actions in the decision log.
- **Beginner & Expert Mode + Live Config Validator:** Clean 6-tab Admin UI with a beginner-friendly default view, toggleable Expert Mode, and a built-in **"Check Configuration & Sensors"** diagnostic button that validates foreign datapoints, units (`W` vs. `kW`), data freshness, thresholds, and EEPROM write paths.

### ☀️ PV Surplus Automation & Efficiency

- **PV Surplus Management (PV-Ready):** Uses live grid feed-in to automatically boost hot water and/or heating setpoints (wear-free via Modbus TCP):
    - **Flexible Metering:** Supports bidirectional grid/battery meters as well as separate grid import/export and battery charge/discharge datapoints (`W` or `kW`, configurable sign polarity).
    - **Self-Consumption & Battery Logic:** Optionally includes the heat pump's own power draw in the net PV balance and adds home battery charging power to prioritize the heat pump as thermal storage.
    - **Dynamic Boost Priority & Sunset Guard:** Choose between _Simultaneous_, _Hot Water First_, or _Heating First_ with automatic saturation rerouting, plus configurable sunset boost blocking using ioBroker system coordinates.
    - **Schmitt-Trigger Hysteresis & Cycle Protection:** Separate off-threshold, reset delays, and cycle-completion logic prevent short-cycling when clouds pass or the compressor ramps up.
- **COP / JAZ Efficiency & Time-Weighted Cost Calculator:**
    - Tracks COP/JAZ across _Today_, _Last 7 Days_, _Current Month_, and _Current Year_ split into _Total_, _Heating_, and _Hot Water_ (plus _Cooling / EER_ where supported), persisted in `hidden.cop_buckets`.
    - Supports internal Luxtronik counters (with optional `P1059` ZWE backup heater inclusion) or external meters (e.g., Shelly 3EM, M-Bus heat meters).
    - **Time-Weighted Energy & Heat Costs:** Calculates electricity and heat generation costs (`ct/kWh`) using either a fixed tariff or a dynamic electricity price datapoint (e.g., Tibber / aWATTar), optionally valuing PV self-consumption with lost feed-in tariff.

### 🌡️ Heating Circuit Balancing & Pump Optimization

- **Hydraulic & Thermal Heating Circuit Balancing (`18_HeatingCircuits`):** Optional balancing assistant supporting multiple manifolds (e.g., Ground Floor / Upper Floor with dedicated supply sensors), pipe cross-sections, circuit lengths, flow rates, and external return/room sensors (MQTT, Zigbee, ESPHome, etc.). Calculates flow velocity, circulation time, heat-front progress, and actionable balancing recommendations (_Throttle_, _Open_, _OK_).
- **Compressor Cycle Optimization (`Takt-Optimierung`):** Intelligently couples heating and domestic hot water (DHW) cycles via soft pre-ignition, cycle extension, and forced heating after DHW to minimize compressor starts.
- **Dynamic 0–10V HUP Control:** Automatically regulates 0–10V heating circulation pump voltage based on supply/return temperature spread (`ΔT`), with automatic PWM pump detection and firmware voltage scaling (`100` for V2.x / `10` for V3.x).
- **Smart Circulation Pump (ZIP) Control:** Supports _Internal Luxtronik_, _External Relay/Actor_ (e.g., Shelly with 0% flash wear), or _Modbus TCP (Coil 7)_ (0% flash wear) with motion sensor triggers, DHW synchronization, cooldown timers, `Virtual_ZIP_Status`, and a live `Virtual_ZIP_Remaining_Time` countdown.

### 🛡️ Hardware Protection, Diagnostics & DTA Analysis

- **Hardware & EEPROM Flash Protection:** Read-before-write cache, daily/total flash write cycle counters (`write_cycles_today` / `write_cycles_total`), automatic standby baseline restoration with an interactive SVG heating curve preview, and an automatic **Firmware `.90` Crash Shield** (`V1.90` / `V2.90`).
- **Automatic History Management & Custom Datapoints:** One-click InfluxDB / SQL / History logging configuration for curated telemetry groups, hardware visibility filtering (Command `3005`), and custom read/write register definitions (`rawValues` / `rawParams`).
- **Decision Log, Alerts & Firmware Checks:** Records every automation decision in `decision_log_json`, dispatches error/flow/update alerts via **Telegram** and the **ioBroker Notification Center**, and checks for official firmware updates including changelogs.
- **DTA Backups & DTA-Luchs / OpenDTA Support:** One-click manual downloads (`/NewProc`, `/proclog`) and Cron-scheduled `.dta` backups to `0_userdata.0/luxtronik_backups` for visual analysis in **[DTA-Luchs](https://dtaluchs.de/)** (also available for Docker self-hosting via [GitHub](https://github.com/siedi/dtaluchs)) or **[OpenDTA](https://sourceforge.net/projects/opendta/)**.

### 🧩 Ready-to-Use Web Components (`@iobroker/web-components`)

Includes **14 custom dashboard widgets** for **VIS-2**, **Aura**, and **ioBroker WebUI** — ready to place without manual datapoint wiring or custom scripts:

- **Main Dashboards:** `<luxtronik-hydraulics-flow-extended>` (animated hydraulics & energy flow with optional buffer, DHW tank, ZIP loop, 1–2 heating circuits & balancing drawer), `<luxtronik-hydraulics-flow>`, `<luxtronik-status-card>`, `<luxtronik-dhw-tank>`
- **Analytics & History:** `<luxtronik-dta-analytics>` (DTA-Luchs-inspired 3-in-1 Overview, Time Series & KPI Statistics widget with external view switching), `<luxtronik-history-chart>`, `<luxtronik-cycle-timeline>`, `<luxtronik-cop-cockpit>`
- **Tuning, Schedules & Diagnostics:** `<luxtronik-heatcurve-tuner>`, `<luxtronik-heating-circuits>`, `<luxtronik-pv-cockpit>`, `<luxtronik-health-monitor>`, `<luxtronik-schedule-radar>`, `<luxtronik-diagnostics-feed>`

![Luxtronik Hydraulics & Energy Flow Extended](admin/img/Widget_Hydraulics_Extended.png)

![Luxtronik DTA Analytics Widget](admin/img/Widget_DTA_Analytics.png)

---

## 🔧 Compatibility

Works 100% locally without internet access with heat pumps equipped with a **Luxtronik 2.x / 3.x** controller (tested continuously on an Alpha Innotec LWD50A / LD5). Compatible OEM brands include:

- Alpha Innotec · Novelan · Siemens · Roth · Elco · Buderus · Nibe · Wolf Heiztechnik

---

> **💡 No LAN cable near your heat pump? No problem!**
> If your Luxtronik 2.0 controller only has a free USB port instead of a nearby network socket, you can connect it via Wi-Fi using the **USB 2.0 powered WiFi/Ethernet Bridge** project by _obermolch_. It powers itself directly from the controller's USB port without extra wall power supplies.
> Full guide and community discussion: [ioBroker Forum: USB 2.0 powered WiFi/Ethernet Bridge für Luxtronik 2.0](https://forum.iobroker.net/topic/85773/usb-2-0-powered-wifi-ethernet-bridge-f%C3%BCr-luxtronik-2-0).

---

## ⚠️ Warning & Disclaimer

Some settings provided by this integration directly affect heat pump operation. Misconfigurations can cause the controller to enter a fault state requiring a manual on-site reset. Always consult your Luxtronik manual and only change parameters you understand.

_This project is not affiliated with Alpha Innotec, Novelan, ait-deutschland GmbH, or any other manufacturer. It is a community-maintained open-source project. Use at your own risk._

> **Note for Raspberry Pi / ARM users:** Red log messages regarding `node-gyp`, `serialport`, or `usocket` during installation come from optional serial sub-dependencies and can be safely ignored. Network communication (TCP / WebSockets) works without restrictions.

---

//### **WORK IN PROGRESS**

## Changelog
### 2.9.4 (2026-12-20)

- Fixed false stale-telemetry rejections on unchanged adapter-owned states (`src/actionHandlers.ts`, `src/hupManager.ts`, `src/virtualStates.ts`): evaluate live telemetry freshness against `info.lastUpdate` instead of individual `state.ts` timestamps written via `setStateChangedAsync()`, preventing skipped HUP optimization during steady temperature spreads, `null` spread resets on constant sensor readings, and aborted forced heating/DHW actions after extended idle periods while still blocking genuinely stale polls and bad-quality/unconfirmed states

### 2.9.3 (2026-12-17)

- `mapping/info.ts`
    - Added required virtual states `compressor_runtime_current` and `compressor_runtime_string` under `Information.08_OperatingState`
- `virtualStates.ts`
    - Clarified `heatpump_state_string` to display the actual operating mode name and detailed duration (including days) instead of a generic running text
    - Added continuous compressor runtime tracking across mode transitions (`VD1out.lc` / `Time_WPein_akt`) for `compressor_runtime_current` and `compressor_runtime_string`
    - Aligned `compressor_runtime_*` writes with `isCreatedStateAvailable()`, `>= 0` index guards, and `{ val, ack: true }`

### 2.9.2 (2026-12-17)

- Fixed js-controller 7.0.0 object validation warnings on string timer states (`Settings.07_Tables.*`): `ensureAllObjectsExist()` in `src/objectManager.ts` now applies `common.min` and `common.max` only to `number` states and repairs existing non-numeric objects accordingly
- Fixed HUP optimization stalling with `voltage_state:stale` in `src/hupManager.ts`: removed `maxAgeMs` freshness checks on static setting parameters `heating_system_circ_pump_voltage_nominal` (P0867) and `heating_max_circ_pump_speed` (P1032) while keeping quality (`q`), confirmation (`ack`), and value range validation active

### 2.9.1 (2026-12-17)

- Clarified `Information.08_OperatingState.heatpump_state_string` to state the active operating mode (e.g. "Heizbetrieb seit ...") instead of implying total compressor runtime across mode changes
- Added `Information.08_OperatingState.compressor_runtime_current` and `compressor_runtime_string` to track continuous compressor runtime across mode transitions (Heating / DHW / Defrost) with day formatting

### 2.9.0 (2026-12-17)

- Upgraded shared Web Components base class (`admin/webcomponents/luxtronik-base.js`) to the new V2 design system:
    - Added 3 selectable card themes (`light`, `dark`, `transparent`, plus `auto` host/system detection), 5 semantic accent palettes (`emerald`, `blue`, `amber`, `violet`, `slate`), shared SVG icons, quality badges, and automatic + toggleable `@container` compact layouts
    - Added full `q` / `ack` / timestamp state metadata tracking separating confirmed vs. pending requested values, three-state booleans (`true` / `false` / `null`) to prevent unknown values from displaying as "Off", and proper null/deletion handling (`W03` / `W06`)
    - Added `requestAnimationFrame` render batching (`_scheduleUpdate`), accessible Shadow DOM confirmation dialogs (`_confirmAction`), and visible write/error feedback with edit-mode protection

* Redesigned `<luxtronik-status-card>` (`admin/webcomponents/luxtronik-status-card.js` & `.json`) on top of `LuxtronikBaseCard`:
    - Applied the V2 design system with selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes, automatic + toggleable compact layout, collapsible details, and contextual "Why?" status explanations
    - Replaced duplicate socket/formatting logic with the shared `q`/`ack`/freshness contract, three-state booleans for compressor/ZIP/PV boost, and separated confirmed vs. pending DHW setpoints (`W03` / `W06`)
    - Added optional confirmation dialogs, offline/edit-mode button locking, and visible write status/error feedback for quick actions

* Redesigned `<luxtronik-dhw-tank>` (`admin/webcomponents/luxtronik-dhw-tank.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `blue`), compact layout, and a temperature gradient scale showing actual, confirmed target, recharge threshold, and pending setpoint markers
    - Strictly separated confirmed setpoint, local preview draft, and unconfirmed (`ack=false`) pending requests, clearing input values on data loss and reading valid min/max bounds from the ioBroker object definition (`W03` / `W06`)
    - Split "Save target", "Heat once", and "Circulation (ZIP)" into three distinct, labeled actions with optional confirmation dialogs and explicit visibility for unconfirmed ZIP stop/start states

* Redesigned `<luxtronik-pv-cockpit>` (`admin/webcomponents/luxtronik-pv-cockpit.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `emerald`), compact container layout, threshold progress bar, and explanatory "Why?" card distinguishing net surplus from heat pump compensation
    - Removed misleading 0 W fallbacks for missing/stale/faulty grid, battery, and heat pump readings and added `updatedAt` snapshot staleness detection alongside `info.connection`
    - Updated countdown expiry handling to show "awaiting evaluation/confirmation" instead of prematurely assuming an active boost, and surfaced partial DHW/heating boost application and write/rollback errors separately

* Redesigned `<luxtronik-schedule-radar>` (`admin/webcomponents/luxtronik-schedule-radar.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `amber`), compact layout, interactive `Mo`–`So` weekday navigation with today indicator, and a "next scheduled change" forecast across all three tracks
    - Added strict time/table validation and `q`/`ack` quality checks so missing, unconfirmed, or malformed timer tables are never shown as active release phases (`W03` / `W06`)
    - Added interval merging alongside previous-day midnight carryover, separated current operating mode (`WP_BZ_akt`) from schedule release status, and avoided redundant DOM rebuilds when table signatures are unchanged

* Redesigned `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `amber`), responsive compact container layout, and window KPIs (starts in window, short-cycle share, median cycle duration, defrost count, and data coverage)
    - Fixed backward extrapolation (`W04`): queries an explicit pre-window anchor point and renders missing ranges or bad-quality samples as "Unknown / unrecorded" instead of stretching the first known state across the full window
    - Bound history queries, anchor lookbacks, logger checks, and custom Track 3 subscriptions to socket/instance generations and surfaced history limit truncation

* Redesigned `<luxtronik-cop-cockpit>` (`admin/webcomponents/luxtronik-cop-cockpit.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `blue`), interactive period switcher (`Heute`, `7 Tage`, `Monat`, `Jahr`), accessible tabular view, and responsive compact layout eliminating horizontal overflow on narrow tiles (~300 px)
    - Subscribed to `Information.16_Efficiency.Live.live_quality_json` to clearly label measured vs. estimated live power, sample windows, and JAZ measurement start, and separated defrost, backup-heater-only, and cooling (`EER`) operating states
    - Added proper negative electricity price/cost formatting, explicit fallback tariff warning badges, unknown PV coverage hints, and `q`/`ack`/freshness handling (`W03` / `W06`)

* Redesigned `<luxtronik-heating-circuits>` (`admin/webcomponents/luxtronik-heating-circuits.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `violet`), responsive compact layout, centered deviation bars, and a sortable compact comparison table under `<details>`
    - Strictly separated Snapshot and Live views so missing snapshot room temperatures never fall back to live readings, and explicitly labeled live fallbacks as well as uncaptured circuits in Snapshot mode
    - Distinguished offline, missing summary, faulty summary, and unconfigured states, displayed summary age and per-circuit sensor quality, and skipped redundant DOM rebuilds when summary signatures are unchanged

* Redesigned `<luxtronik-hydraulics-flow>` (`admin/webcomponents/luxtronik-hydraulics-flow.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `emerald`), compact vertical stacking on narrow cards, and optional subtle flow animation respecting `prefers-reduced-motion`
    - Preferred centralized `16_Efficiency.Live` power & `live_quality_json` sources with clear measured/estimated/fallback labeling, separated heating/DHW/defrost/cooling/ZWE operating modes, and stopped deriving missing actuator states from compressor state
    - Surfaced measurement age, unconfirmed ZIP stop/start requests (`ack=false`), offline/edit-mode button locks, optional confirmation dialogs, and visible write feedback

* Redesigned `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js` & `.json`) in the V2 design system:
    - Fixed `W01` unit bug in `_toWatts()`: removed magnitude-based `< 30` kW guessing and resolved external power units strictly from explicit widget settings (`elecPowerUnit` / `thermalPowerUnit`), adapter configuration, or ioBroker object metadata (`common.unit`)
    - Subscribed to `Information.16_Efficiency.Live.live_quality_json`, cleaned up the three non-existent fallback state paths, routed all foreign/config updates through `rAF` batching (`_scheduleUpdate`) with socket/instance generation guards, and stopped deriving unknown actuator states from compressor state
    - Added V2 theme/accent/compact support (backwards-compatible with legacy `cardBackground`), light/dark-adaptive SVG colors, strict live/snapshot separation for heating circuits, confirmation dialogs for quick actions, and eliminated `0 W` fallbacks on missing/stale energy footer sensors

* Redesigned `<luxtronik-heatcurve-tuner>` (`admin/webcomponents/luxtronik-heatcurve-tuner.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `violet`), and a responsive 3-anchor compact fallback eliminating horizontal overflow at ~300 px
    - Separated confirmed curve offset, local preview draft, and unconfirmed (`ack=false`) pending requests, clamped slider bounds strictly to the backend object definition (`Settings.02_Heating.heating_temperature`), and withheld reference curves when parameters are missing or stale (`W03`)
    - Added real return/target points, heating limit marker, active override/PV boost visibility, optional confirmation dialogs, and explicit explanatory disclaimer

* Redesigned `<luxtronik-diagnostics-feed>` (`admin/webcomponents/luxtronik-diagnostics-feed.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `slate`), compact wrapping tabs for narrow cards (~300 px), service KPIs (native writes today, firmware, last poll age), and explicit timezone labels on timestamps
    - Separated missing/faulty history states from confirmed empty error/outage logs so missing data never triggers a false green "all clear" status (`W03` / `W06`)
    - Verified active Modbus channel configuration before enabling the optional error-reset button (`B01`), guarded actions with confirmation dialogs and visible write feedback, and surfaced unconfirmed ZIP stop states

* Redesigned `<luxtronik-health-monitor>` (`admin/webcomponents/luxtronik-health-monitor.js` & `.json`) in the V2 design system:
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes (default `amber`), compact layout, and a `24 h` / `7 Tage` recent cycle summary (starts, short-cycle share, median duration, defrosts) clearly separated from the lifetime `hours / starts` gauge
    - Replaced misleading "VD1 Aus" defaults on missing/stale data with explicit three-state status badges (`VD1 läuft` / `VD1 Aus` / `VD1 unbekannt`), surfaced active defrost and backup-heater states, and added counter-reset detection (`W03` / `W06`)
    - Made cycle rating thresholds (`warnMinutes`, `goodMinutes`, `targetMinutes`) configurable with model/weather context, added lock-timer reasons and last pump/cycle optimization notes, and reframed write counters accurately as native adapter commands rather than physical EEPROM wear

* Redesigned `<luxtronik-history-chart>` and `<luxtronik-dta-analytics>` (`admin/webcomponents/`) in the V2 design system (completing the full 14-widget V2 overhaul):
    - Added selectable themes (`auto`, `light`, `dark`, `transparent`), accent palettes, and compact layouts across all Web Components
    - `<luxtronik-history-chart>`: broke lines across real data gaps and bad-quality samples, guarded live-point appending by freshness/quality, added pre-window anchors for mode/ZIP bands, bound history queries to socket/instance generations, and added keyboard & touch tooltip navigation
    - `<luxtronik-dta-analytics>`: replaced blocking fetch flags with socket/instance/timeframe generation guards (`W02`), separated Cooling mode `7` runtime from Heating (`W05`), prevented missing history from rendering fake zero KPIs (`W06`), added DST-safe day lengths, TTL-cached logging checks, and visible data-origin/coverage badges

## 🙌 Acknowledgements & History

This project builds upon the pioneering work of open-source developers in the Luxtronik community:

- **[Bouni](https://github.com/bouni/luxtronik-2):** Essential foundation for TCP communication with Luxtronik controllers.
- **[BenPru](https://github.com/BenPru/luxtronik) & rhammen:** Continuous further development of controller access and ioBroker integration. _(Support their work: [BenPru](https://github.com/sponsors/BenPru) · [rhammen](https://github.com/sponsors/rhammen))_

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