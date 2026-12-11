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
### 2.6.0 (2026-12-10)

- Added new switchable `@iobroker/web-components` widget `<luxtronik-dta-analytics>` (`admin/webcomponents/luxtronik-dta-analytics.js`, `.json`) inspired by DTA analytics dashboards:
    - **Three switchable views:** **Overview** (current temperatures/status, 7-day vs. 30-day KPI cards with sparklines, and firmware history timeline from `Information.12_SystemInfo.firmware`), **Time Series** (synchronized temperature `°C` curves with live legend values, auto-hidden/optional compressor `Hz`, and pixel-aligned rounded binary/operating-mode signal bars with hover crosshair, tooltip, and table toggle), and **KPIs / Statistics** (daily, weekly, or monthly charts and tables with auto-trimmed empty leading days for outside temperature min/avg/max, midnight-split stacked heating/DHW/ZWE runtime hours, starts, defrosts, energy, and COP)
    - **External & internal switch control:** Supports switching views via an external ioBroker datapoint (`viewStateDp` accepting `0/1/2`, `boolean`, or view names with optional two-way sync via `syncViewState`) as well as a compact internal switch bar (`showSwitchBar`), track toggles (`°C`, `Hz`, `Signale`), and selectable card themes (`transparent`, `warm-light`, `dark-slate`)
    - **Clean history querying:** Pre-checks and caches `common.custom[historyInstance].enabled` before calling `getHistory()` to avoid `No Data` log spam for unlogged states, and automatically includes configured external COP meters (`cop_oid_power_total`, `cop_oid_thermal_total`)
- Improved live power (`Thermisch`, `Elektrisch`) and `COP Live` calculation in `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js`, `.json`):
    - Added live thermal power calculation from actual WP/heat-meter flow rate (`flowRateDp`, `heat_amount_flow_rate`, or optional `primaryFlowLph`) and temperature spread (`ΔT`), avoiding inflated estimates from secondary manifold flow sums
    - Automatically reads configured adapter PV heat pump power (`pv_wp_power_dp`, `pv_status_json.surplus.wpPowerW`) and external COP/energy meters (`cop_oid_power_total`, `cop_oid_thermal_total`) from `system.adapter.<instance>` with tick-anchored cumulative meter delta smoothing, plus optional widget overrides (`elecPowerDp`, `thermalPowerDp`)
- Improved tablet and narrow-tile layout in `<luxtronik-hydraulics-flow-extended>`: added CSS `@container` breakpoints, wrapped footer rows to prevent text overlap, preserved readable diagram scaling with horizontal scroll, and added `hideEnergyFooterOnTablet` to automatically hide the bottom energy footer on tablets and compact tiles

### 2.5.1 (2026-12-10)

- Release issue

### 2.5.0 (2026-12-10)

- Added new switchable `@iobroker/web-components` widget `<luxtronik-dta-analytics>` (`admin/webcomponents/luxtronik-dta-analytics.js`, `.json`) inspired by DTA analytics dashboards:
    - **Three switchable views:** **Overview** (current temperatures/status, 7-day vs. 30-day KPI cards with sparklines, and firmware history timeline), **Time Series** (synchronized temperature `°C`, auto-hidden/optional compressor `Hz`, and binary/operating-mode signal tracks with hover crosshair, tooltip, and table toggle), and **KPIs / Statistics** (daily, weekly, or monthly charts and tables for outside temperature min/avg/max, stacked heating/DHW/ZWE runtime hours, starts, defrosts, energy, and COP)
    - **External & internal switch control:** Supports switching views via an external ioBroker datapoint (`viewStateDp` accepting `0/1/2`, `boolean`, or view names with optional two-way sync via `syncViewState`) as well as a compact internal switch bar (`showSwitchBar`), track toggles (`°C`, `Hz`, `Signale`), and selectable card themes (`transparent`, `warm-light`, `dark-slate`)
- Improved live power (`Thermisch`, `Elektrisch`) and `COP Live` calculation in `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js`, `.json`):
    - Added live thermal power calculation from actual WP/heat-meter flow rate (`flowRateDp`, `heat_amount_flow_rate`, or optional `primaryFlowLph`) and temperature spread (`ΔT`), avoiding inflated estimates from secondary manifold flow sums
    - Automatically reads configured adapter PV heat pump power (`pv_wp_power_dp`, `pv_status_json.surplus.wpPowerW`) and external COP/energy meters (`cop_oid_power_total`, `cop_oid_thermal_total`) from `system.adapter.<instance>` with tick-anchored cumulative meter delta smoothing, plus optional widget overrides (`elecPowerDp`, `thermalPowerDp`)
- Improved tablet and narrow-tile layout in `<luxtronik-hydraulics-flow-extended>`: added CSS `@container` breakpoints, wrapped footer rows to prevent text overlap, preserved readable diagram scaling with horizontal scroll, and added `hideEnergyFooterOnTablet` to automatically hide the bottom energy footer on tablets and compact tiles

### 2.4.1 (2026-12-10)

- Improved live power (`Thermisch`, `Elektrisch`) and `COP Live` calculation in `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js`, `.json`) during active compressor cycles when internal controller live power states are empty:
    - Added live thermal power calculation from flow rate (`l/h`) and temperature spread (`ΔT`)
    - Automatically reads configured adapter power and external energy meter settings from `system.adapter.<instance>` (`pv_wp_power_dp`, `pv_status_json.surplus.wpPowerW`, `cop_oid_power_total`, `cop_oid_thermal_total`) and derives live power from cumulative energy/thermal meter deltas (`energy_total`, `thermalenergy_total`)
    - Added optional widget settings for external live power datapoints (`elecPowerDp`, `thermalPowerDp` with automatic W/kW scaling)
- Improved tablet and narrow-tile responsiveness in `<luxtronik-hydraulics-flow-extended>`: added CSS `@container` breakpoints, wrapped footer rows to prevent text overlap on long meter readings, preserved readable diagram scaling (`min-width: 660px` with horizontal scroll), and added an optional setting (`hideEnergyFooterOnTablet`) to automatically hide the bottom PV/battery/meter footer on tablets and compact tiles

### 2.4.0 (2026-12-09)

- Added new fully configurable `@iobroker/web-components` widget `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js` / `.json`) featuring an animated hydraulic & energy flow SVG (heat pump with inverter-scaled fan, 3-way valve, HUP, optional buffer tank, DHW tank with active coil & ZIP loop, 1–2 configurable heating circuit blocks, detailed WP telemetry, collapsible individual heating circuit balancing cards from `Information.18_HeatingCircuits`, PV/battery/smart meter footer, and interactive quick actions for 1× DHW heating, ZIP Start/Stop, 1× forced heating, and Cooling Auto/Off)
- Hardened core TCP, Modbus, cost & shutdown handling (`src/rawFunctions.ts`, `src/main.ts`, `src/costManager.ts`, `src/modbusManager.ts`, `src/zipManager.ts`, `src/updateManager.ts`, `src/virtualStates.ts`, `src/mapping/info.ts`):
    - Blocked placeholder parameter IDs (`>= 9000`) in `rawFunctions.ts`, added per-adapter TCP socket tracking with `abortAllTcpConnections()` on `onUnload()`, and enforced `V1.90.0`/`V2.90.0` firmware write protection consistently in `writeRawParameter()`
    - Fixed `thermalenergy_ZWE1` (`P1059`) scaling factor (`10` instead of `100`), `opStateHotWaterString` using `BUPout` (index `38`), string-to-number scaling in `onStateChange()`, `Virtual_ZIP_Status` recovery preservation on startup, and manual `check_firmware` trigger support
    - Enforced a true rolling 7-calendar-day window in `costManager.ts` (pruning stale entries after multi-day pauses) and avoided touching leftover actor relays during ZIP stop in non-actor modes
- Fixed Web Component edge cases (`luxtronik-base.js`, `luxtronik-history-chart.js`, `luxtronik-cycle-timeline.js`): added subscription sequence guards against stale `getState()` responses, fixed `requestAnimationFrame` hover throttling and light/dark theme contrast in `<luxtronik-history-chart>`, cleared cached series on instance change, and fixed Track-3 resubscription on socket change and sliding-window segment clamping in `<luxtronik-cycle-timeline>`
- Expanded automated regression test suite (`src/main.test.ts`) to cover mapping validation, placeholder ID blocking, `V2.90.1` write allowance, custom factor parsing, `opStateHotWaterString`, ZIP mode-switch safety, and `costManager.ts` rollback & 7-day pruning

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