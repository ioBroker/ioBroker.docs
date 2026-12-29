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
### 2.10.5 (2026-12-28)

- **[Schreiben/Regelung geändert: Ja · Modbus V3.9x SHI & ZIP]**
- Exposed direct volatile V3.9x Smart Home Interface (SHI) RAM registers under `Modbus_SHI.*` (`10000` heating mode, `10005` DHW mode, `10007` DHW offset, `10040`/`10041` power limit for dynamic control / § 14a EnWG, `10050`–`10053` & `10065` blocks, `10070` ZIP request, `10071` extra DHW) with 1:1 pass-through writes (including `UINT16` and boolean holding support) and removed the implicit `10065 = 0` reset from heating setpoint transactions so external locks remain untouched
- Separated physical `Information.03_Outputs.ZIPout` (`C0046`) strictly from V3.9x SHI ZIP request register `10070` and added a ~5 s Modbus read-back check in `src/zipManager.ts` comparing `10070`/`Coil 7` against `ZIPout` so requests reset by the controller (e.g. during active ZIP pause times) cleanly reset timers and `Virtual_ZIP_Status` (`modbusFeedback: "rejected"` in `zip_status_json`)
- Added `modbus_poll_enabled` option and empty-poll TCP skip in `src/modbusManager.ts` plus prominent SHI 10-minute watchdog documentation in Admin UI and `documentation/readme_de.md` for safe parallel operation alongside external EMS (`evcc`, § 14a EnWG, custom scripts)

### 2.10.4 (2026-12-28)

**WEBCOMPONENTS**

- Redesigned `<luxtronik-status-card>` (`admin/webcomponents/luxtronik-status-card.js`, `.json`):
    - Replaced the legacy status card with a clean stacked 2-card tile layout (**Wärmepumpe** live status + **Wärmepumpen-Energie** totals since commissioning), selectable via `displayMode` (`both`, `status`, `energy`)
    - Added live tiles for outside, supply, return, hot water, electrical power, and an optional 6th tile (`Live-COP`, `Wärmeleistung`, or `Spreizung`) plus dot-coded status rows (`Betriebszustand`, `Verdichter`, `Warmwasser-Soll`, and optional `Rücklauf-Soll`, `Adapter-Eingriff`, `Zirkulation`)
    - Added lifetime energy totals for thermal energy, electrical energy, calculated SPF (`Arbeitszahl`), compressor hours, compressor starts, and auxiliary heater hours (`ZWE1 + ZWE2`) with optional custom total-counter OIDs (`thermalTotalOid`, `energyTotalOid`)
    - Moved `"Warum?"` diagnostics and sensor age into a collapsible `(i)` info toggle (`showInfoButton`), made quick action buttons opt-in (`showActions`, default `false`), and added responsive `layoutMode` plus granular per-tile/per-row visibility settings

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