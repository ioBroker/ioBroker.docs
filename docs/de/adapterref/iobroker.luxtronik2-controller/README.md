---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.luxtronik2-controller/README.md
title: ioBroker.luxtronik2-Controller
hash: 21dZcu/z5o61w5uoLVi1+HZDNn6eO8vPTlgl7UYhExU=
---
<p align="center">
  <img src="admin/luxtronik2-controller.png" alt="ioBroker.luxtronik2-controller Logo" width="180">
</p>

# ioBroker.luxtronik2-Controller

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

> **☕ Entwicklung unterstützen:** Wenn dieser Adapter Ihnen Energie spart, Ihren Kompressor schützt oder Ihr Smart-Home-Setup verbessert, können Sie seine Weiterentwicklung gerne unterstützen: **[paypal.me/TJahnke](https://paypal.me/TJahnke)**

---

## ✨ Hauptfunktionen

### 🔌 Kommunikation, Betriebsmodi und Admin-Oberfläche

- **4 flexible Betriebsmodi:**
  - **Nur Lesen:** Reine Überwachung ohne Flash-Verschleiß, alle Schreiboptimierungen sind deaktiviert.
  - **Lesen und Schreiben (natives TCP / WebSocket):** Direktes Schreiben von Parametern über Port `8889` (`8888` bei der Legacy-Version V1.x) oder den WebSocket-Port `8214`.
  - **Lesen und Schreiben mit Modbus TCP (hybrid, 0% Flash-Verschleiß):** Liest die vollständige Telemetrie über den nativen Port, schreibt flüchtige Sollwerte, Heizkurven-Offsets, Betriebsmodi und Coils direkt in den RAM der Steuerung über **Modbus TCP (Port `502`)**, ohne den EEPROM-Flash-Speicher zu belasten. Aktive Modbus-Zustände werden im Objektbaum automatisch mit `(Modbus)` markiert.
  - **Simulation / Trockenlauf:** Wertet alle Automatisierungsregeln live mit echten Sensordaten aus, blockiert jeden Hardware-Schreibbefehl und protokolliert alle simulierten Aktionen im Entscheidungslog.
- **Einsteiger- und Expertenmodus sowie Live-Konfigurationsprüfung:** Übersichtliche Admin-Oberfläche mit 6 Reitern, einer einsteigerfreundlichen Standardansicht, einem umschaltbaren Expertenmodus und einer integrierten Diagnoseschaltfläche **"Konfiguration & Sensoren prüfen"**, die fremde Datenpunkte, Einheiten (`W` vs. `kW`), Aktualität der Daten, Schwellenwerte und EEPROM-Schreibpfade validiert.

### ☀️ PV-Überschussautomatisierung und Effizienz

- **PV-Überschussmanagement (PV-bereit):** Nutzt die aktuelle Netzeinspeisung, um Warmwasser- und/oder Heizungssollwerte automatisch anzuheben (verschleißfrei über Modbus TCP):
  - **Flexible Zählerunterstützung:** Unterstützt bidirektionale Netz- und Batteriezähler sowie getrennte Datenpunkte für Netzbezug, Netzeinspeisung, Batterieladung und Batterieentladung (`W` oder `kW`), mit konfigurierbarer Vorzeichenpolarität.
  - **Eigenverbrauch und Batterielogik:** Berücksichtigt optional den eigenen Stromverbrauch der Wärmepumpe in der PV-Bilanz und addiert die Ladeleistung eines Hausspeichers, um die Wärmepumpe als thermischen Speicher zu priorisieren.
  - **Dynamische Boost-Priorität und Sonnenuntergangsschutz:** Wählbar zwischen _Gleichzeitig_, _Warmwasser zuerst_ oder _Heizung zuerst_, mit automatischer Umleitung bei Sättigung, sowie einstellbarer Sperre des Boosts bei Sonnenuntergang anhand der Systemkoordinaten von ioBroker.
  - **Schmitt-Trigger-Hysterese und Zyklusschutz:** Separate Abschaltschwelle, Verzögerungen beim Zurücksetzen und Logik zum Abschluss von Zyklen verhindern häufiges Ein- und Ausschalten, wenn Wolken vorbeiziehen oder der Kompressor hochfährt.
- **COP-/JAZ-Effizienz und zeitgewichteter Kostenrechner:**
  - Erfasst COP/JAZ für _Heute_, _Letzte 7 Tage_, _Aktueller Monat_ und _Aktuelles Jahr_, aufgeteilt in _Gesamt_, _Heizung_ und _Warmwasser_ (sowie _Kühlung / EER_, sofern unterstützt), gespeichert in `hidden.cop_buckets`.
  - Unterstützt interne Luxtronik-Zähler (optional mit Einbeziehung des ZWE-Notheizstabs `P1059`) oder externe Zähler (z. B. Shelly 3EM, M-Bus-Wärmezähler).
  - **Zeitgewichtete Energie- und Wärmekosten:** Berechnet die Kosten für Strom und Wärmeerzeugung (`ct/kWh`) entweder mit einem festen Tarif oder einem dynamischen Strompreis-Datenpunkt (z. B. Tibber / aWATTar), optional mit Bewertung des PV-Eigenverbrauchs zum entgangenen Einspeisetarif.

### 🌡️ Abgleich des Heizkreises und Pumpenoptimierung

- **Hydraulischer und thermischer Abgleich des Heizkreises (`18_HeatingCircuits`):** Optionaler Abgleichassistent für mehrere Verteiler (z. B. Erdgeschoss / Obergeschoss mit eigenen Vorlauffühlern), Rohrquerschnitte, Kreislängen, Durchflussmengen sowie externe Rücklauf- und Raumsensoren (MQTT, Zigbee, ESPHome usw.). Berechnet Fließgeschwindigkeit, Umlaufzeit, Fortschritt der Wärmefront und konkrete Abgleichempfehlungen (_Drosseln_, _Öffnen_, _OK_).
- **Optimierung der Kompressorzyklen (`Takt-Optimierung`):** Koppelt Heizung und Warmwasserbereitung (DHW) intelligent über sanfte Vorab-Einschaltung, Zyklusverlängerung und erzwungenes Heizen nach der Warmwasserbereitung, um Kompressorstarts zu minimieren.
- **Dynamische 0-10-V-Steuerung der Heizungsumwälzpumpe (HUP):** Regelt die Spannung der 0-10-V-Heizungsumwälzpumpe automatisch anhand der Spreizung zwischen Vor- und Rücklauf (`ΔT`), mit automatischer Erkennung von PWM-Pumpen und Spannungsskalierung der Firmware (`100` für V2.x / `10` für V3.x).
- **Steuerung der intelligenten Zirkulationspumpe (ZIP):** Unterstützt _Interne Luxtronik_, _Externes Relais / Aktor_ (z. B. Shelly, 0% Flash-Verschleiß) oder _Modbus TCP (Coil 7)_ (0% Flash-Verschleiß), mit Auslösung durch Bewegungsmelder, Synchronisation mit der Warmwasserbereitung, Abkühlzeitgebern, `Virtual_ZIP_Status` und einem Live-Countdown `Virtual_ZIP_Remaining_Time`.

### 🛡️ Hardwareschutz, Diagnose und DTA-Analyse

- **Hardware- & EEPROM-Flash-Schutz:** Read-before-write-Cache, tägliche/gesamte Flash-Schreibzyklen-Zähler (`write_cycles_today` / `write_cycles_total`), automatische Wiederherstellung der Standby-Basislinie mit einer interaktiven SVG-Vorschau der Heizkurve und ein automatischer **Firmware-`.90`-Crash-Shield** (`V1.90` / `V2.90`).
- **Automatische Verlaufsverwaltung und benutzerdefinierte Datenpunkte:** Konfiguration der Protokollierung nach InfluxDB / SQL / Verlauf mit einem Klick für ausgewählte Telemetriegruppen, Filterung der Hardware-Sichtbarkeit (Befehl `3005`) sowie benutzerdefinierte Lese- und Schreibregister (`rawValues` / `rawParams`).
- **Entscheidungsprotokoll, Alarme & Firmware-Prüfungen:** Protokolliert jede Automatisierungsentscheidung in `decision_log_json`, sendet Fehler-, Ablauf- und Update-Alarme über **Telegram** und das **ioBroker-Benachrichtigungszentrum** und prüft auf offizielle Firmware-Updates einschließlich Änderungsprotokollen.
- **DTA-Backups & DTA-Luchs / OpenDTA-Unterstützung:** Manuelle Downloads mit einem Klick (`/NewProc`, `/proclog`) und per Cron geplante `.dta`-Backups nach `0_userdata.0/luxtronik_backups` zur visuellen Analyse in **[DTA-Luchs](https://dtaluchs.de/)** (auch für das Self-Hosting per Docker verfügbar über [GitHub](https://github.com/siedi/dtaluchs)) oder **[OpenDTA](https://sourceforge.net/projects/opendta/)**.

### 🧩 Sofort einsatzbereite Web-Komponenten (`@iobroker/web-components`)

Enthält **14 benutzerdefinierte Dashboard-Widgets** für **VIS-2**, **Aura** und die **ioBroker WebUI** - sie lassen sich ohne manuelle Datenpunkt-Verkabelung oder eigene Skripte platzieren:

- **Hauptdashboards:** `<luxtronik-hydraulics-flow-extended>` (animierte Hydraulik- & Energieflussdarstellung mit optionalem Puffer, Warmwasserspeicher, ZIP-Schleife, 1-2 Heizkreise & Abgleichschublade), `<luxtronik-hydraulics-flow>`, `<luxtronik-status-card>`, `<luxtronik-dhw-tank>`
- **Analysen & Verlauf:** `<luxtronik-dta-analytics>` (von DTA-Luchs inspirierte 3-in-1-Übersicht, Zeitreihen- & KPI-Statistik-Widget mit externem Ansichtswechsel), `<luxtronik-history-chart>`, `<luxtronik-cycle-timeline>`, `<luxtronik-cop-cockpit>`
- **Einstellungen, Zeitpläne & Diagnose:** `<luxtronik-heatcurve-tuner>`, `<luxtronik-heating-circuits>`, `<luxtronik-pv-cockpit>`, `<luxtronik-health-monitor>`, `<luxtronik-schedule-radar>`, `<luxtronik-diagnostics-feed>`

![Luxtronik Hydraulik & Erweiterter Energiefluss](../../../en/adapterref/iobroker.luxtronik2-controller/admin/img/Widget_Hydraulics_Extended.png)

![Luxtronik DTA-Analyse-Widget](../../../en/adapterref/iobroker.luxtronik2-controller/admin/img/Widget_DTA_Analytics.png)

---

## 🔧 Kompatibilität

Funktioniert zu 100 % lokal ohne Internetzugang mit Wärmepumpen, die mit einer Steuerung **Luxtronik 2.x / 3.x** ausgestattet sind (kontinuierlich getestet an einer Alpha Innotec LWD50A / LD5). Kompatible OEM-Marken sind unter anderem:

- Alpha Innotec · Novelan · Siemens · Roth · Elco · Buderus · Nibe · Wolf Heiztechnik

---

> **💡 Kein LAN-Kabel in der Nähe Ihrer Wärmepumpe? Kein Problem!**
> Wenn Ihre Luxtronik-2.0-Steuerung nur einen freien USB-Anschluss statt einer nahegelegenen Netzwerkdose hat, können Sie sie per WLAN über das Projekt **USB 2.0 powered WiFi/Ethernet Bridge** von _obermolch_ anbinden. Sie wird direkt über den USB-Anschluss der Steuerung mit Strom versorgt, ohne zusätzliche Netzteile.
> Vollständige Anleitung und Community-Diskussion: [ioBroker-Forum: USB 2.0 powered WiFi/Ethernet Bridge für Luxtronik 2.0](https://forum.iobroker.net/topic/85773/usb-2-0-powered-wifi-ethernet-bridge-f%C3%BCr-luxtronik-2-0).

---

## ⚠️ Warnung & Haftungsausschluss

Einige Einstellungen, die diese Integration bereitstellt, wirken sich direkt auf den Betrieb der Wärmepumpe aus. Fehlkonfigurationen können dazu führen, dass die Steuerung in einen Störungszustand übergeht, der ein manuelles Zurücksetzen vor Ort erfordert. Lesen Sie stets das Handbuch Ihrer Luxtronik und ändern Sie nur Parameter, die Sie verstehen.

_Dieses Projekt ist nicht mit Alpha Innotec, Novelan, ait-deutschland GmbH oder einem anderen Hersteller verbunden. Es handelt sich um ein von der Community gepflegtes Open-Source-Projekt. Die Nutzung erfolgt auf eigene Gefahr._

> **Hinweis für Raspberry-Pi- / ARM-Nutzer:** Rote Logmeldungen zu `node-gyp`, `serialport` oder `usocket` während der Installation stammen von optionalen seriellen Unterabhängigkeiten und können gefahrlos ignoriert werden. Die Netzwerkkommunikation (TCP / WebSockets) funktioniert uneingeschränkt.

---

//### **IN BEARBEITUNG**

## 🙌 Danksagungen & Geschichte

Dieses Projekt baut auf der wegweisenden Arbeit der Open-Source-Entwickler in der Luxtronik-Community auf:

- **[Bouni](https://github.com/bouni/luxtronik-2):** Wesentliche Grundlage für die TCP-Kommunikation mit Luxtronik-Steuerungen.
- **[BenPru](https://github.com/BenPru/luxtronik) & rhammen:** Kontinuierliche Weiterentwicklung des Steuerungszugriffs und der ioBroker-Integration. _(Unterstützen Sie deren Arbeit: [BenPru](https://github.com/sponsors/BenPru) · [rhammen](https://github.com/sponsors/rhammen))_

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