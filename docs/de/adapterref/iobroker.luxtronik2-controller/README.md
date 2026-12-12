---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.luxtronik2-controller/README.md
title: ioBroker.luxtronik2-Controller
hash: 6fV05hdKZALL4grcJuffIlnn54w5FvBQ8kr/WH6nNRY=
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

- **Schutz vor Hardware- und EEPROM-Flash-Verschleiß:** Cache mit Lesen-vor-Schreiben, tägliche und gesamte Zähler für Flash-Schreibzyklen (`write_cycles_today` / `write_cycles_total`), automatische Wiederherstellung der Standby-Grundwerte mit einer interaktiven SVG-Vorschau der Heizkurve sowie ein automatischer **Schutzschild gegen Firmware-Abstürze `.90` ** (`V1.90` / `V2.90`).
- **Automatische Verlaufsverwaltung und benutzerdefinierte Datenpunkte:** Konfiguration der Protokollierung nach InfluxDB / SQL / Verlauf mit einem Klick für ausgewählte Telemetriegruppen, Filterung der Hardware-Sichtbarkeit (Befehl `3005`) sowie benutzerdefinierte Lese- und Schreibregister (`rawValues` / `rawParams`).
- **Entscheidungsprotokoll, Alarme & Firmware-Prüfungen:** Protokolliert jede Automatisierungsentscheidung in `decision_log_json`, sendet Fehler-, Ablauf- und Update-Alarme über **Telegram** und das **ioBroker-Benachrichtigungszentrum** und prüft auf offizielle Firmware-Updates einschließlich Änderungsprotokollen.
- **DTA-Backups & DTA-Luchs / OpenDTA-Unterstützung:** Manuelle Downloads mit einem Klick (`/NewProc`, `/proclog`) und per Cron geplante `.dta`-Backups nach `0_userdata.0/luxtronik_backups` zur visuellen Analyse in **[DTA-Luchs](https://dtaluchs.de/)** (auch für das Self-Hosting per Docker verfügbar über [GitHub](https://github.com/siedi/dta-luchs)) oder **[OpenDTA](https://sourceforge.net/projects/opendta/)**.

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

### **WORK IN PROGRESS**

- Fix issues reported by ioBroker Repository Checker

### 2.6.1 (2026-12-11)

Readme/ Documentation adjusted and revised

### 2.6.0 (2026-12-10)

- Added switchable `@iobroker/web-components` widget `<luxtronik-dta-analytics>` (`admin/webcomponents/luxtronik-dta-analytics.js`, `.json`) inspired by DTA analytics dashboards:
    - **Three switchable views:** **Overview** (current temperatures/status, 7-day vs. 30-day KPI cards with sparklines, and firmware history timeline from `Information.12_SystemInfo.firmware`), **Time Series** (synchronized temperature `°C` curves with live legend values, auto-hidden/optional compressor `Hz`, and pixel-aligned binary/operating-mode signal bars with hover crosshair, tooltip, and table toggle), and **KPIs / Statistics** (daily, weekly, or monthly charts and tables for outside temperature min/avg/max, midnight-split stacked heating/DHW/ZWE runtime hours, starts, defrosts, energy, and COP)
    - **External & internal switch control:** Supports switching views via an external ioBroker datapoint (`viewStateDp` accepting `0/1/2`, `boolean`, or view names with optional two-way sync via `syncViewState`), compact internal switch bar (`showSwitchBar`), track toggles (`°C`, `Hz`, `Signale`), and selectable card themes (`transparent`, `warm-light`, `dark-slate`)
    - **Clean history querying:** Pre-checks and caches `common.custom[historyInstance].enabled` before calling `getHistory()` to avoid `No Data` log spam for unlogged states, and automatically includes configured external COP meters (`cop_oid_power_total`, `cop_oid_thermal_total`)
- Improved live power (`Thermisch`, `Elektrisch`) and `COP Live` calculation in `<luxtronik-hydraulics-flow-extended>` (`admin/webcomponents/luxtronik-hydraulics-flow-extended.js`, `.json`):
    - Added live thermal power calculation from actual WP/heat-meter flow rate (`flowRateDp`, `heat_amount_flow_rate`, or optional `primaryFlowLph`) and temperature spread (`ΔT`), avoiding inflated estimates from secondary manifold flow sums
    - Automatically reads configured adapter PV heat pump power (`pv_wp_power_dp`, `pv_status_json.surplus.wpPowerW`) and external COP/energy meters (`cop_oid_power_total`, `cop_oid_thermal_total`) from `system.adapter.<instance>` with tick-anchored cumulative meter delta smoothing, plus optional widget overrides (`elecPowerDp`, `thermalPowerDp`)
- Improved tablet and narrow-tile layout in `<luxtronik-hydraulics-flow-extended>`: added CSS `@container` breakpoints, wrapped footer rows to prevent text overlap, preserved readable diagram scaling with horizontal scroll, and added `hideEnergyFooterOnTablet` to automatically hide the bottom energy footer on tablets and compact tiles

### 2.4.0 (2026-12-09)

- Added fully configurable `@iobroker/web-components` widget `<luxtronik-hydraulics-flow-extended>` featuring an animated hydraulic & energy flow SVG (heat pump with inverter-scaled fan, 3-way valve, HUP, optional buffer tank, DHW tank with active coil & ZIP loop, 1–2 configurable heating circuit blocks, detailed WP telemetry, collapsible individual heating circuit balancing cards from `Information.18_HeatingCircuits`, PV/battery/smart meter footer, and interactive quick actions)
- Hardened core TCP, Modbus, cost & shutdown handling (`src/rawFunctions.ts`, `src/main.ts`, `src/costManager.ts`, `src/modbusManager.ts`, `src/zipManager.ts`, `src/updateManager.ts`, `src/virtualStates.ts`, `src/mapping/info.ts`)
- Fixed Web Component edge cases (`luxtronik-base.js`, `luxtronik-history-chart.js`, `luxtronik-cycle-timeline.js`) and expanded the automated regression test suite (`src/main.test.ts`)

---

### 2.3.5 (2026-12-09)

_Backend Bug Fixes & Hardening_

- **Enforced parameter bounds before scaling (`src/main.ts`):** Added `definition.min` / `definition.max` validation to both `syncConfigValue()` and manual `onStateChange()` writes so out-of-range inputs (e.g. `heating_temperature = 99` with `max: 20`) are rejected before scaling and never forwarded to the heat pump.
- **Atomic & resilient cost accounting (`src/costManager.ts`):**
    - Implemented two-phase state writes (`data` before `reference`) with LIFO rollback on write failures so failed database writes never advance meter references or lose cost increments.
    - Strictly separated missing meter readings (`null`) from genuine `0` values, preserving existing references across transient gaps instead of charging inflated deltas on recovery.
    - Replaced implicit 100% PV assumption during active PV boosts with an explicit `unknown_fallback` status and conservative grid-tariff fallback whenever mandatory PV sensors are missing or stale.
    - Filtered 7-day cost history strictly by calendar date (`today - 6 days`) so outdated consumption entries drop out reliably after multi-day pauses.
- **Fixed DHW status mapping (`src/virtualStates.ts`):** Replaced the non-existent `hotWaterBoilerValve` key with `resolveLuxId('BUPout', 38)` so `opStateHotWaterString` accurately reports `"Aufheizen"` / `"Heating up"` when the DHW output is active.
- **Improved HUP PWM pump detection (`src/hupManager.ts`):** Added a raw parameter fallback (`P1032` via `currentRawParams`) when `heating_max_circ_pump_speed` is unavailable, and safely skipped 0–10 V voltage optimization whenever a PWM pump is detected or the pump type cannot be determined.
- **TCP shutdown cleanup (`src/rawFunctions.ts`, `src/main.ts`):** Tracked active Port 8889 sockets per adapter instance and aborted them via `abortAllTcpConnections()` during `onUnload()`.

_Web Components Bug Fixes (`admin/webcomponents/`)_

- **Prevented stale/cross-instance overwrites (`luxtronik-base.js`, `luxtronik-status-card.js`):** Added subscription generation counters (`_subSeq`), active socket checks, and per-state timestamp guards (`_valueTs`) in `_resubscribe()` so delayed responses from previous instances or older initial `getState()` reads cannot overwrite newer live values.
- **Fixed `<luxtronik-pv-cockpit>` (`luxtronik-pv-cockpit.js`):** Corrected the heating offset state path (`Settings.02_Heating.heating_temperature`) and added `_resetDisplay()` to clear stale power, threshold, target, and diagnostic values when switching instances without data.
- **Fixed `<luxtronik-history-chart>` (`luxtronik-history-chart.js`):**
    - Invalidated cached series, mode, and ZIP buffers on timeframe changes so hidden series reload for the active range when re-enabled.
    - Updated `_buildStepIntervals()` to leave missing history empty instead of extrapolating current live states retroactively across the entire timeframe.
    - Fixed `requestAnimationFrame` hover throttling and improved Light/Dark theme contrast using inherited/neutral theme colors.
- **Fixed overnight schedule carryover (`luxtronik-schedule-radar.js`):** Included overhanging overnight intervals from the previous day (e.g. `22:00–06:00` showing as `00:00–06:00 (Vortag)` the next morning) and capped current-day overnight blocks cleanly at `24:00`.
- **Fixed custom track resubscription (`luxtronik-cycle-timeline.js`):** Unsubscribed the custom third track before replacing the socket in `set socket()` so subscriptions survive socket changes.

_Tests_

- **Added regression tests (`src/main.test.ts`):** Covered parameter bounds rejection in `syncConfigValue()` and `onStateChange()`, as well as HUP PWM fallback (`P1032`) and unknown pump-type guards.

### 2.3.4 (2026-12-08)

- Fixed `<luxtronik-cycle-timeline>` (`admin/webcomponents/luxtronik-cycle-timeline.js`):

## License

MIT License — Copyright (c) 2026 TbsJah `<github.tbsjah@googlemail.com>`