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
### 2.10.3 (2026-12-27)

- Improved `<luxtronik-pv-cockpit>` (`admin/webcomponents/luxtronik-pv-cockpit.js`):
    - Split **PV-Boosts** duration into **Aktiv** (actual compressor runtime during boost) and **Passiv** (boost active while compressor is idle/saturated) with a detailed hover breakdown
    - Replaced `Sensor veraltet` on the battery tile with a neutral `0 W · Standby (ruhend)` display when the battery rests at `0 W` or enters night standby without timestamp updates
    - Enhanced **Direct-PV** calculation with multi-point interval sampling, separate grid import OID support (`pv_grid_import_dp`), multi-bucket history merging across enabled instances, and automatic cold-start grid sign calibration against `pv_status_json.surplus.netGridW`
    - Hardened PV analytics loading with `try/catch/finally` error handling and added sensor point counts, detected grid polarity, and peak power values to the collapsible `(i)` info line

### 2.10.2 (2026-12-27)

- update workflow

### 2.10.1 (2026-12-27)

- Added widget-specific History / InfluxDB Bucket configurator (`src/widgetHistoryManager.ts`, `src/main.ts`, `admin/jsonConfig.json`):
    - Added `getHistoryInstancesWithBuckets` and `configureWidgetHistory` `onMessage` commands to enumerate installed `influxdb.*`, `history.*`, and `sql.*` instances including real bucket/database names
    - Added Admin settings controls to assign all required data points per widget group (`Takte verstehen`, `PV sinnvoll nutzen`, `Temperatur- & Modusverlauf`, or `Alle Widgets`) with type-specific logging defaults (`move`, `add`, or `missing_only`) while preserving existing logging on external/foreign meters
- Upgraded shared V2 Web Component base (`admin/webcomponents/luxtronik-base.js`):
    - Added 16 dashboard theme presets (`Automatisch`, `Hell`, `Dark`, `Transparent`, `Lovelace`, `AMOLED`, `Glass`, `Material 3`, `Material 3 Dark`, `Frosted Glass`, `Catppuccin Latte/Frappé/Macchiato/Mocha`, `Liquid Glass`, `Liquid Glass Dark`)
    - Added unified `LuxDateRangeController` time-range popover (quick presets from Today to Last Year, editable `Von`/`Bis` timestamps, interactive month calendar with range highlight, and Live reset)
    - Added shared per-OID history instance auto-detection (`common.custom`) and compact collapsible `(i)` info toggle buttons
- Enhanced `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js`, `.json`):
    - Added time-weighted **Average Outside Temperature** KPI tile with Min/Max display (`showMetricAvgTemp`, `outsideTempOid`)
    - Integrated the date-range popover (`showDateSelector`), automatic per-OID history lookup across all 3 tracks, and multi-day axis formatting
    - Replaced the always-visible coverage note with a collapsible `(i)` header icon, aligned all header pills/badges to a uniform height, and made every KPI and section individually optional in widget settings
- Enhanced `<luxtronik-history-chart>` (`admin/webcomponents/luxtronik-history-chart.js`, `.json`):
    - Integrated the date-range popover (`showDateSelector`), automatic per-OID history lookup for all curves and mode/ZIP bands, dynamic span-based aggregation, and all 16 theme presets
    - Added a collapsible `(i)` info icon in the header and granular visibility toggles (`showHeaderActivePills`, `showLiveReadout`, `showLegend`, `showFooter`)
- Enhanced `<luxtronik-pv-cockpit>` (`admin/webcomponents/luxtronik-pv-cockpit.js`, `.json`):
    - Integrated the date-range popover (`showDateSelector`) into PV Gain & Share analytics, added a **Daylight Window & Autarky** progress bar (`showDaylightBar`), and added **Ø COP (PV vs. Grid)** and **CO₂ Savings** indicators (`showCopCo2Extras`)
    - Replaced permanent `Warum?` and `Donut-Basis` notes with collapsible `(i)` icons, displayed `PV inaktiv` instead of `PV – (veraltet)` during night/inverter standby, renamed `PV-Mitnahme` to `Direkt-PV` with equal-width left-aligned legend chips aligned to the bottom KPI row, and added all 16 theme presets plus granular section toggles

### 2.10.0 (2026-12-26)

- Enhanced `<luxtronik-history-chart>` (`admin/webcomponents/luxtronik-history-chart.js`, `.json`):
    - Added selectable return temperature sensor (`returnSource`: internal `temperature_return`, external `temperature_return_ext`, or both) with an optional toolbar switch (`showReturnSwitch`) and dedicated color/opacity settings
    - Replaced dimmed toolbar mode labels with dynamic top-right active mode/ZIP pills (`HZ aktiv`, `WW aktiv`, `AB aktiv`, `KL aktiv`, `ZIP aktiv`, `EVU-Sperre`, `PV/Pool aktiv`, `2. Erz. aktiv`) shown only while active
    - Added optional data gap filling (`fillGaps`, default `false`) to connect lines continuously across gaps with pre-window anchor loading and synced band/tooltip handling
    - Added responsive Desktop, Tablet, and Mobile layouts (automatic via `ResizeObserver` plus manual `layoutMode` override) with mobile live-value grid, horizontally scrollable legend, compact axes, and docked touch tooltip
- Enhanced `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js`, `.json`):
    - Added live operating mode and status pills (`Leerlauf`, `Heizen`, `Warmwasser`, `Abtauen`, `Kühlen`, `Verdichter EIN`, `ZIP aktiv`, `PV-Boost`/override) in a single-line header alongside the coverage badge
    - Added window-based **Thermal Energy**, **Electrical Energy**, and calculated **COP** KPI tiles alongside Starts, Median Cycle Length, and Defrosts, with automatic adapter external-meter detection (`cop_oid_thermal_total`, `cop_oid_power_total`), per-OID `common.custom` history lookup, live-power integration fallback, manual OID overrides (`thermalEnergyOid`, `electricalEnergyOid`), and automatic Wh/kWh/MWh conversion
    - Increased the height of the 3 timeline track bars for better readability, added a visually separated decision log dynamically sized to show 3 full entries by default (`decisionVisibleCount`), added a **Modbus vs. EEPROM** channel filter with live counters, fixed timeframe subtitle updates, and added responsive Desktop/Tablet/Mobile layouts (`layoutMode`) with touch tooltip
- Enhanced `<luxtronik-pv-cockpit>` (`admin/webcomponents/luxtronik-pv-cockpit.js`, `.json`):
    - Added a switchable **PV Gain & Share** analytics section (`24 h` / `7 T` / `30 T`, `showGainAnalytics`, `gainDefaultHours`) featuring an interactive SVG donut chart (`PV-Boost`, optional `PV-Mitnahme` from grid/PV history, and `Ohne PV`) plus 4 KPI tiles (**Wärme mit PV**, **Strom mit PV**, **Ersparnis (ca.)** using configurable `gridPriceCt` & `feedInTariffCt`, and **PV-Boosts** count/runtime)
    - Consolidated the PV generation pill and phase status badge into a single-line header and added responsive Desktop, Tablet, and Mobile layouts (`layoutMode`)
- Fixed ZIP shutoff timer race condition and test stability (`src/zipManager.ts`, `src/main.test.ts`):
    - Removed premature synchronous `clearZipTimer()` outside the serialized queue in `startZipTimerAndCountdown()` so stale shutoff timer callbacks cannot cause duplicate switch-on commands during queued ZIP extensions, and completed JSDoc comments
    - Filtered ZIP shutoff timers (`ms >= 10_000`) in the stale-timer regression test in `src/main.test.ts` to ignore short `decisionLogger` debounce timers

### 2.9.5 (2026-12-26)

- Added backwards-compatible Admin `getStateUsages` support (`src/stateUsages.ts`, `src/main.ts`, `src/help.ts`, `io-package.json`): reports user-configured foreign datapoints (COP meters & dynamic tariff, PV sensors, ZIP relays & motion sensors, heating circuit sensors) with `active` flags and instance config links without requiring Admin 8 or js-controller 8
- Added `titleCheckbox: 'enabled'` to the `heating_circuits` accordion (`src/scripts/generateConfig.ts`) for direct circuit toggling in Admin >= 8.3.19 (ignored gracefully on older Admin versions)
- Fixed inverter and parameter scaling/range warnings reported on Alpha Innotec Hybrox 8 (V3.92.3):
    - `Information.12_SystemInfo.pump_frequency` (C0231): automatically normalizes RPM-reporting inverter models (`> 200` -> `/ 60`) to `Hz` in `src/main.ts` while leaving Hz-reporting models unchanged
    - `Information.03_Outputs.pump_pwm` (C0183): added `factor: 10` (tenths of a percent) in `src/mapping/info.ts`
    - `Settings.03_HotWater.extra_dhw_duration` (P1147): added `factor: 60` (controller stores seconds, state displays minutes) in `src/mapping/settings.ts`
    - `Settings.11_SmartGrid.smart_grid_heating_reduction` (P1120): lowered `min` to `-20 K` to match negative controller offsets
    - `Settings.02_Heating.heating_target_temp_room_thermostat` (P1148): lowered `min` to `0 °C` for setups without an active room thermostat
- Replaced plain `setTimeout`/`clearTimeout` calls with `adapter.setTimeout`/`adapter.clearTimeout` (with `AbortSignal.timeout` fallback) across `backupManager.ts`, `decisionLogger.ts`, `modbusManager.ts`, `notificationManager.ts`, `rawFunctions.ts`, `updateManager.ts`, `zipManager.ts`, and `main.ts` to resolve repochecker `[S5005]`, completed JSDoc annotations, aligned `heatpump_duration` in `src/virtualStates.ts`, and expanded regression tests (`src/main.test.ts`, `src/help.test.ts`)

* Enhanced `<luxtronik-history-chart>` (`admin/webcomponents/luxtronik-history-chart.js` & `.json`):
    - Added selectable return temperature sensor (`returnSource`: internal `temperature_return`, external `temperature_return_ext`, or both) with an optional in-chart switch (`showReturnSwitch`) and dedicated color/opacity settings
    - Moved operating mode and ZIP indicators to dynamic top-right active pills (`HZ aktiv`, `WW aktiv`, `AB aktiv`, `KL aktiv`, `ZIP aktiv`, `EVU-Sperre`, `PV/Pool aktiv`, `2. Erz. aktiv`) shown only while active
    - Added optional data gap filling (`fillGaps`, default `false`) to connect lines continuously across gaps with pre-window anchor loading and synced band/tooltip handling
    - Added responsive Desktop, Tablet, and Mobile layouts (automatic via `ResizeObserver` plus manual `layoutMode` override) with mobile live-value grid, horizontally scrollable legend, compact axes, and docked touch tooltip
* Enhanced `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js` & `.json`):
    - Added live operating mode and status pills (`Heizen`, `Warmwasser`, `Abtauen`, `Kühlen`, `Leerlauf`, `VD EIN`, `ZIP aktiv`, `PV-Boost`/override) to the top-right header
    - Added window-based **Thermal Energy**, **Electrical Energy**, and calculated **COP** KPI tiles alongside Starts, Median Cycle Length, and Defrosts (supporting automatic external meter detection from adapter settings, manual `thermalEnergyOid`/`electricalEnergyOid` overrides, and automatic Wh/kWh/MWh conversion)
    - Expanded the decision log list to display 3 full entries without clipping by default (configurable via `decisionVisibleCount`, `2–10`), added responsive Desktop/Tablet/Mobile layouts (`layoutMode`) with touch tooltip, and fixed subtitle updates on timeframe changes
* Fixed ZIP shutoff timer race condition in `src/zipManager.ts`: removed premature `clearZipTimer()` outside the serialized operation queue in `startZipTimerAndCountdown()` so stale timer callbacks no longer trigger duplicate switch-on commands when a ZIP extension is queued, and completed JSDoc annotations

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