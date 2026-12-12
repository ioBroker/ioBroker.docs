---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.violet/README.md
title: ioBroker.violet
hash: 9Pquh0+V6HqkZEUmZexv6N56RPHBmXBbwWZH0yyqxL8=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.violet.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.violet.svg)
![Anzahl der Installationen](https://iobroker.live/badges/violet-installed.svg)
![Testen und Release](https://github.com/AlPi-BRV/ioBroker.violet/actions/workflows/test-and-release.yml/badge.svg)
![Lizenz](https://img.shields.io/github/license/AlPi-BRV/ioBroker.violet)

<img src="admin/violet.png" alt="Violet" width="96" align="right">

# ioBroker.violet

Adapter für den **Violet-Poolcontroller** von PoolDigital (inkl. Dosiermodul und Relais-Erweiterungen).

🇩🇪 **[Deutsche Anleitung](https://github.com/AlPi-BRV/ioBroker.violet/blob/main/docs/de/README.md)**

> \[!WARNING]
> **Update von 0.7.x oder älter auf 0.8.0: Alle Datenpunkt-IDs haben sich geändert** (Deutsch → Englisch, z. B. `wasser.chlor` → `water.chlorine`, `pumpe.schalten` → `pump.switch`). Der Adapter verschiebt Ihre vorhandenen Datenpunkte automatisch (Werte und Verlaufseinstellungen bleiben erhalten), aber **VIS-Ansichten, Skripte, Blockly und andere Adapter, die diese Datenpunkte verwenden, müssen angepasst werden** – in den meisten VIS-Projekten betrifft das nahezu jedes Widget. Bitte lesen Sie [Upgrade auf 0.8.0](#upgrade-to-080-english-ids) **vor** dem Update und erstellen Sie ein Backup (z. B. Export Ihres VIS-Projekts).

## Merkmale

- Liest alle Werte des Violet zyklisch (`http://<IP>/getReadings?ALL`) und ordnet sie einer festen Struktur zu
  (`wasser`, `temperatur`, `pumpe`, `dosierung`, `relais`, `heizung`, `solar`, `rueckspuelung`, `analog`, …)
- **Fragebogen in der Konfiguration**: Es werden nur die Bereiche als Datenpunkte angelegt, die Sie tatsächlich nutzen
- Eigene Namen für Temperatursensoren, Relais, Analogeingänge und DMX-Szenen – mit Live-Werten in der Konfiguration angezeigt oder mit einem Klick vom Violet übernommen
- **Schalten EIN / AUS / AUTO** (Hauptschalter "Schalten erlauben", standardmäßig deaktiviert)
- **Einstellungen der Poolanzeige** (Reiter "Anzeige"): optimale Bereiche für pH, Redox und Chlor (Werte außerhalb in Rot), Zuordnung der Temperaturzeilen und der großen Anzeige
- **Virtuelle Relais**: bis zu 8 ioBroker-Datenpunkte (true/false) anderer Geräte, in der Relaisansicht der Poolanzeige schaltbar
- **Wassertemperatur in der Pumpenleitung**: optional eingefrorener Wert, während die Pumpe aus ist (`temperatures.sensor1_pool`, in der Anzeige mit \* markiert)
- **Umgewälzte Wassermenge des Tages** in m³, berechnet aus den Laufzeiten des Violet und der Förderleistung der Pumpe
- **Violet-Meldungen** (Warnungen, Alarme, Erinnerungen) als Datenpunkt `messages.active` und als Hinweis in der Poolanzeige
- **Poolanzeige** im Stil der klassischen ProCon.IP-Anzeige, direkt vom Adapter bereitgestellt
- Datenpunktnamen, Konfiguration und Poolanzeige auf Deutsch und Englisch; Konfiguration in 11 Sprachen

## Grundsätze

- Der Adapter **liest und schaltet** – er **konfiguriert den Violet nie** (keine Sollwerte, Kalibrierung, Dosierraten oder Zeitpläne).
- **Dosierung** (Chlor, pH, Flockungsmittel, Elektrolyse) ist nur lesbar.
- **Abdeckung** ist nur lesbar (kein dokumentierter Schaltbefehl).

## Schalten

Mit "Schalten erlauben" erhält jede ausgewählte Funktion einen Datenpunkt `switch`:

| Wert   | Wirkung                                   |
| ------ | ----------------------------------------- |
| `ON`   | manuell ein                               |
| `OFF`  | manuell aus                               |
| `AUTO` | zurück in den Automatikbetrieb des Violet |

- Schaltbar: Filterpumpe, Heizung, Solar, Licht, ECO, Nachfüllen, Rückspülen, Spülen, PV-Überschuss (nur EIN/AUS), Relais EXT1/EXT2, DMX-Szenen
- `pump.speed_setpoint` (1 = ECO, 2 = Normal, 3 = Boost) – wird beim Einschalten verwendet und sofort angewendet, während die Pumpe manuell läuft
- "Dauer für manuelles EIN/AUS" in Minuten, 0 = dauerhaft
- Der Datenpunkt `switch` zeigt immer den tatsächlichen Modus des Violet an
- Befehl: `GET /setFunctionManually?FUNCTION,ACTION,DURATION,VALUE` – jeder Befehl und jeder Fehler wird protokolliert

### Statuscodes

| Code | Bedeutung                                                                              |
| ---- | -------------------------------------------------------------------------------------- |
| 0    | Auto – aus                                                                             |
| 1    | Auto – ein                                                                             |
| 2    | Auto – aus, blockiert durch eine Steuerregel (z. B. Heizung bei ausgeschalteter Pumpe) |
| 3    | Auto – ein, erzwungen durch eine Notfallregel                                          |
| 4    | Manuell ein                                                                            |
| 5    | Aus durch eine Notfallregel                                                            |
| 6    | Manuell aus                                                                            |

Quelle: Schnittstellenbeschreibung von PoolDigital (getReadings, Revision 14.07.2024).

## Umgewälzte Wassermenge

Im Reiter "Pumpe" tragen Sie die Förderleistung der Pumpe in m³/h ein – bei drehzahlgeregelten Pumpen pro Drehzahlstufe.
Wenn der Absorber oder die Heizung den Durchfluss verringert, tragen Sie dort den niedrigeren Wert ein (leer = gleich wie allein; laufen beide, gilt der niedrigere Wert).

- Datenpunkt `pump.circulated_today` (m³), in der Poolanzeige hinter der Laufzeit: `06h 07m (25.9 m³)`
- Grundlage: die vom Violet selbst gezählten Laufzeiten je Stufe – ein Neustart von ioBroker verfälscht den Wert nicht
- Die Verringerung durch Absorber / Heizung wird vom Adapter bei jeder Abfrage gezählt; Rücksetzung um Mitternacht
- Datenpunkt `pump.flow_rate` (m³/h): aktueller Durchfluss der laufenden Stufe aus den eingetragenen Werten (Absorber/Heizung berücksichtigt), 0 = Pumpe aus – wird in der Poolanzeige in der Pumpenzeile unter der Laufzeit angezeigt
- Ein echter Durchflusssensor in m³/h (z. B. Impulseingang 2) hat dort Vorrang, solange er einen Wert über 0 liefert
- Nur eine Berechnung – es wird nichts an den Violet geschrieben

## Wärmeleistung (Absorber / Heizung)

Im Reiter "Pumpe" (Abschnitt "Wärmeleistung") kann der Adapter berechnen, wie viel Wärme Absorber und Heizung ins Becken bringen:

- Leistung (kW) = (Rücklauf − Wassertemperatursensor 1) × Durchfluss der laufenden Pumpenstufe × 1,163 – der Durchfluss stammt aus den oben eingetragenen Förderleistungen (mit Absorber / Heizung: der niedrigere Wert)
- Sensoren: Absorber-Rücklauf (im Violet meist Sensor 4) und optional ein Heizungs-Rücklaufsensor
- Position des Heizungs-Rücklaufsensors: "nur hinter der Heizung" oder "hinter Absorber und Heizung (in Reihe)". Bei Reihenschaltung und beiden laufenden Komponenten gilt: Heizung = Gesamt − Absorber
- Datenpunkte `solar.power` / `heater.power` (kW) und `solar.energy_today` / `heater.energy_today` (kWh, Rücksetzung um Mitternacht); in der Poolanzeige in einer Zeile unter der Laufzeit: `4.2 kW · 11.6 kWh`
- Negative Werte (Abkühlung durch den Absorber) werden als 0 angezeigt. Für Langzeitstatistiken verwenden Sie z. B. den Adapter sourceanalytics
- "Art der Heizung" (Öl-/Gas-Wärmetauscher, Wärmepumpe, elektrisch) legt die Bezeichnung in der Poolanzeige fest

### Wärmepumpen-COP

Bei „Wärmepumpe" als Heizungsart kann jeder ioBroker-Datenpunkt mit dem Stromverbrauch ausgewählt werden (z. B. ein Shelly, Einheit W oder kW).

- `heater.electrical_power` (kW) und `heater.electricity_today` (kWh, inklusive Standby)
- `heater.cop` = Heizleistung ÷ Stromverbrauch, nur während die Heizung läuft (ab 0,1 kW), sonst leer
- `heater.cop_today` = Heizenergie heute ÷ Strom heute (ab 0,05 kWh)
- In der Poolanzeige nach der Heizenergie: der aktuelle COP während des Betriebs, sonst der COP von heute
- Die Heizleistung basiert auf der eingegebenen Fördermenge – der COP ist eine gute Schätzung, keine kalibrierte Messung

## Vom Violet übernehmen

Im Tab „Verbindung" kann der Adapter Vorgaben vom Violet übernehmen: Namen der Temperatursensoren, Relais, Analog- und Impulseingänge sowie DMX-Szenen, die Fördermengen der Pumpe und welche Funktionen installiert sind (Dosierung, Relaiserweiterungen, Heizung, Solar).

- „Leere Felder füllen" ergänzt nur, was fehlt; „Alles ersetzen" überschreibt auch eigene Namen und Fördermengen
- Funktionen werden nur eingeschaltet, nie ausgeschaltet; Standardnamen des Violet („EXT1-Relais 3", „Szene 9", „---") werden übersprungen
- Die Werte erscheinen nur im Formular – sie gelten nach „Speichern"
- Benutzername und Passwort des Violet müssen gespeichert sein
- Beim allerersten Start einer neuen Instanz geschieht dies automatisch (nur leere Felder)
- Es wird nichts auf den Violet geschrieben; nur die aufgeführten Werte werden ausgewertet, die Antwort des Violet wird nicht gespeichert

## Elektrolysezelle

Bei der Elektrolyse verwendet der Violet dieselben Felder wie bei flüssigem Chlor, jedoch mit einer anderen Bedeutung (Information von PoolDigital): Die Tagesmenge ist das in **g** erzeugte Chlor, der „Kanister"-Füllstand sind die **verbleibenden Betriebsstunden der Zelle**, der Kanisterwechsel ist der **Zellenwechsel**.

- Datenpunkte unter `dosing.electrolysis`: `produced_today` (g), `cell_remaining_hours` (h), `cell_change` (Datum)
- Optional (Tab „Funktionen", sichtbar bei Elektrolyse): Die Lebensdauer der Zelle in Stunden eintragen – derselbe Wert wie im Violet. Dann werden `cell_wear` (%) und `cell_warning` (ab Warnschwelle) ergänzt
- Der Zellenwechsel wird im Violet wie ein Kanisterwechsel bestätigt – es wird nichts auf den Violet geschrieben
- Bitte melden Sie sich, wenn Ihre Werte anders aussehen – der Autor des Pools verwendet flüssiges Chlor

## Violet-Meldungen

Der Adapter liest die Meldungen des Violet einmal pro Minute über `GET /getNotifications?ALL`
(Ersatz für ältere Firmware: Änderung von `last_error_id`).

| Datenpunkt                        | Bedeutung                                                                                                             |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `messages.active`                 | `true`, sobald eine neue, noch nicht quittierte Meldung vorliegt – ideal für ein Signalsymbol in Ihrer Visualisierung |
| `messages.count`                  | Anzahl der neuen Meldungen                                                                                            |
| `messages.text`, `.time`, `.type` | Letzte Meldung                                                                                                        |
| `messages.list`                   | Die letzten 20 Meldungen als JSON (`open`: noch nicht am Violet bestätigt)                                            |
| `messages.acknowledge`            | Schaltfläche: in ioBroker quittieren                                                                                  |

Eine Meldung gilt als neu, solange sie nicht am Violet bestätigt (`GUI_STATE` von `getNotifications`) und nicht in ioBroker quittiert ist. Das Quittieren in ioBroker ändert nichts am Violet. Ältere Firmware ohne `GUI_STATE`: Hier zählt nur das Quittieren in ioBroker.
In der Poolanzeige erscheint eine neue Meldung als blinkender gelber Punkt in der Fußzeile; ein Klick öffnet den Violet in einem neuen Fenster und quittiert die Meldung in ioBroker.

## Poolanzeige

Wird vom Adapter selbst bereitgestellt, mit integriertem Webserver, ohne weitere Adapter:
`http://<ioBroker-IP>:8099/` (Port und Schrift in der Konfiguration, Tab „Verbindung").

- Sie baut sich selbst auf: Es werden nur vorhandene Funktionen, angeschlossene Sensoren und konfigurierte Relais angezeigt
- Pumpenzeile mit Drehzahlstufen (aktive Stufe in Grün) und PV-Anzeige (nur wenn der PV-Überschuss genutzt und aktiv ist)
- Lichtzeile mit DMX-Szenen (falls verwendet)
- Schaltfläche „Relais" in der Kopfzeile: zeigt die Schalter der Relaiserweiterungen statt der Temperaturen
- Schaltet nur, wenn „Schalten erlauben" aktiviert ist; die Schnittstelle akzeptiert nur die freigegebenen `switch`-Datenpunkte (niemals Dosierung)
- Schnittstelle: `GET /api/data` (Werte), `GET /api/set?id=…&value=…` (Schalten), `GET /api/ack` (Meldungen quittieren)
- **Nur im eigenen Heimnetz verwenden** – nicht ins Internet freigeben (keine Anmeldung)
- Vorschau ohne Adapter: `www/index.html` lokal mit `?demo=1` öffnen (Optionen: `&lang=en`, `&font=arial`, `&msg=1`, `&ohne=heizung,solar,pv,dmx,relais`)

## Installation

Installieren Sie den Adapter im ioBroker-Admin unter **Adapter**.

Starten Sie die Instanz nach einem Update neu.

## Umstieg auf 0.8.0 (englische IDs)

Bis Version 0.7.x hatten die Datenpunkte deutsche IDs. Seit 0.8.0 sind alle IDs englisch. Der Adapter verschiebt bestehende Datenpunkte beim ersten Start nach dem Update automatisch (Wert- und Historieneinstellungen bleiben erhalten, ältere Historiendaten bleiben unter der alten ID). Skripte, VIS-Ansichten und andere Adapter, die diese Datenpunkte verwenden, müssen einmalig angepasst werden.

| bis 0.7.x                                                          | ab 0.8.0                                                                                                  |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| `wasser.*`                                                         | `water.*` (`chlor` → `chlorine`, `eingefroren` → `frozen`)                                                |
| `temperatur.sensorN`                                               | `temperatures.sensorN`                                                                                    |
| `pumpe.*`                                                          | `pump.*` (`stufe` → `level`, `drehzahl_soll` → `speed_setpoint`, `umwaelzung_heute` → `circulated_today`) |
| `dosierung.chlor`, `.elektrolyse`, `.flockung`                     | `dosing.chlorine`, `.electrolysis`, `.flocculant`                                                         |
| `heizung.*`, `nachspeisung.*`, `rueckspuelung.*`                   | `heater.*`, `refill.*`, `backwash.*`                                                                      |
| `licht.*`, `abdeckung.*`, `dmx.szeneN`                             | `light.*`, `cover.*`, `dmx.sceneN`                                                                        |
| `relais.extX_Y`                                                    | `relays.extX_Y`                                                                                           |
| `meldungen.*`                                                      | `messages.*` (`aktiv` → `active`, `quittieren` → `acknowledge`)                                           |
| `eingaenge.eingangN`, `analog.impulsN`                             | `inputs.inputN`, `analog.pulseN`                                                                          |
| `diagnose.*`                                                       | `diagnostics.*`                                                                                           |
| `….schalten`                                                       | `….switch`                                                                                                |
| `….aktiv`, `….laufzeit_heute`, `….letzter_start`, `….letztes_ende` | `….active`, `….runtime_today`, `….last_on`, `….last_off`                                                  |
| `….tagesmenge`, `….kanister_rest`, `….reichweite`, `….sperren`     | `….dosed_today`, `….canister_remaining`, `….range`, `….locks`                                             |

Die vollständige Liste finden Sie in [lib/idmap.js](https://github.com/AlPi-BRV/ioBroker.violet/blob/main/lib/idmap.js).

**Tipps für die Umstellung**

- **Vor** dem Update: Exportieren Sie Ihr VIS-Projekt (VIS-Editor: Projekt exportieren; oder ein BackItUp-Backup) und sichern Sie die Skripte – dann geht nichts verloren.
- In der exportierten VIS-Datei können Sie die IDs anhand der obigen Tabelle ersetzen (suchen nach `violet.0.`) und die Datei anschließend wieder importieren. Ersetzen Sie zuerst die längeren IDs (z. B. `dosierung.chlor.tagesmenge` vor `dosierung.chlor`).
- Das Log der Instanz zeigt, wie viele Datenpunkte verschoben wurden. Skripte mit alten IDs zeigen nur Warnungen wie „state … not found" – suchen Sie im Skript-Adapter nach `violet.0.`.
- Wenn Sie noch nichts ändern möchten: Bleiben Sie bei 0.7.x, bis Sie Zeit für die Umstellung haben.

## Häufig gestellte Fragen

**Warum kann ich die Dosierung nicht umschalten?** - Absichtlich: Eine falsche Dosierung kann für Badegäste gefährlich sein. Die Dosierung wird ausschließlich vom Violet gesteuert.

**Warum gibt es so wenige Datenpunkte?** - Es werden nur die Bereiche angelegt, die im Tab "Functions" angehakt sind. Die vollständigen Rohdaten sind immer unter `info.rawJson` verfügbar.

**Die Poolanzeige zeigt "No data".** - Prüfen Sie, ob die Instanz läuft und "Provide pool display" aktiviert ist; testen Sie `http://<ioBroker-IP>:8099/api/data` im Browser.

## Marken

Violet und das Violet-Logo sind Marken der **PoolDigital GmbH & Co. KG**, Kapellenstraße 10a, 86441 Zusmarshausen, Deutschland - [www.pooldigital.de](https://www.pooldigital.de).
Verwendet mit freundlicher Genehmigung von PoolDigital. Dieser Adapter ist ein unabhängiges Community-Projekt und kein offizielles Produkt von PoolDigital.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.8.1 (2026-12-12)
- Messages: messages already confirmed on the Violet are no longer counted as new (`GUI_STATE` of `getNotifications` is evaluated); `messages.list` shows `open` per message
- (@GermanBluefox) The used port of the pool display is reported to js-controller 8, which warns when a port is used twice

### 0.8.0 (2026-11-07)
- **Breaking change – English object IDs** (requested by the ioBroker review): all data points now have English IDs, e.g. `wasser.chlor` → `water.chlorine`, `pumpe.schalten` → `pump.switch`, `meldungen.quittieren` → `messages.acknowledge`. Existing data points are moved automatically on the first start: last value and history settings (`common.custom`) are taken over, the old objects are deleted. Older history data stays stored under the old IDs. **Please adapt your scripts and visualizations** – see [Upgrade to 0.8.0](#upgrade-to-080-english-ids)
- States of other adapters (heat pump power, virtual relays) are only taken over when acknowledged (`ack = true`)
- New data point `pump.flow_rate` (m³/h): calculated flow rate of the running pump level from the configured delivery rates (absorber/heating considered)
- Pool display: the line "Flow rate" in the pump row now shows the calculated value; a flow sensor input that only delivers 0 (no sensor connected) is no longer shown
- npm keyword `dosing` instead of `dosierung`

### 0.7.1 (2026-10-22)
- Data point names in all 11 ioBroker languages (requested by the repository check); own names from the configuration stay unchanged
- Data points `schalten`: role changed from `level.mode` (not in the ioBroker role catalogue) to `text` – values `ON` / `OFF` / `AUTO` are unchanged
- Obsolete data point `info.cellState` (from 0.6.10) is removed; names of existing data points are updated on start, also for sensors that currently deliver no value
- Pool display: relay rows that go beyond the temperature and water value rows are shown side by side (3 per row) in a full-width row – no empty cells, the display no longer grows in height (preview: `?demo=1&alle=1`)

### 0.7.0 (2026-10-14)
- Take over from the Violet: names of temperature sensors, relays, analog/pulse inputs and DMX scenes, delivery rates of the pump and installed functions (tab "Connection", buttons "Fill empty fields" / "Replace all"; needs user name and password of the Violet). On the very first start of a new instance this happens automatically. Read only – nothing is written to the Violet, and only the needed values are evaluated
- Own names for DMX scenes (tab "Relays"), used for data points and in the pool display
- Pool display: a flow sensor in m³/h (e.g. pulse input 2) is shown in the pump row below the runtime instead of among the water values
- Heat pump: COP (now and today) and electricity of today from a power data point of your choice (e.g. Shelly); configuration in the tab "Pump" when the type of heating is "Heat pump"
- Pool display: heat output, heat energy and COP in a second line below the runtime (the row no longer shifts)
- Fix: the Violet reports the pump speeds with the normal status codes – a pump switched on manually (code 4) was treated as stopped: no flow for water volume and heat output, water values frozen

### 0.6.11 (2026-10-12)
- Electrolysis: chlorine produced today (g), remaining cell hours and last cell change are now taken directly from the Violet (the canister fields have this meaning for electrolysis – information from PoolDigital); the own operating hours counter, cell output, start value and button "cell replaced" are removed
- Wear in % and warning remain optional (cell lifetime in the configuration)

### 0.6.10 (2026-10-12)
- New: heat output of absorber and heating (kW) and heat energy of today (kWh), calculated from return temperatures and the configured pump flow; return sensor behind heating only or behind absorber and heating in series
- New: electrolysis cell – operating hours counter, remaining hours, wear in %, warning threshold, chlorine produced today (g), button "cell replaced"; canister values are no longer created for electrolysis
- New: type of heating (heat exchanger, heat pump, electric) as name in the pool display
- Fix: status 2 (auto, off by rule) no longer counts as running for the water volume reduction

### 0.6.9 (2026-10-11)
- Maintenance according to the ioBroker repository checker: admin >= 7.6.20, tests with Node.js 22/24/26, translation files in short format (admin/i18n/<lang>.json), dependabot settings

### 0.6.8 (2026-10-11)
- Fix: water values (and pool temperature) stayed frozen for about 2 hours after the pump started – the Violet writes `PUMP_LAST_ON` in local time; the runtime is now calculated against the Violet clock

### 0.6.7 (2026-10-11)
- Code formatted to the ioBroker standard (ESLint/Prettier), no functional changes
- Automatic tests on GitHub (test-and-release workflow), release script prepared

### 0.6.6 (2026-10-11)
- Repository checker: Node.js 22 required, dependencies updated (adapter-core 3.4.3, admin 7.6.17), installation notes adjusted, admin layout on small screens

### 0.6.5 (2026-10-11)
- Repository checker: old news entries removed from io-package.json (max. 7), obsolete `common.main` removed

### 0.6.4 (2026-10-11)
- Pool display: relay view keeps the size of the display (up to 3 relays per cell), lamps aligned
- Configuration: "Virtual relays (other ioBroker devices)"

### 0.6.3 (2026-10-11)
- Pool display: smaller "blocked" text so the switches no longer shift; smaller * in the large display

### 0.6.2 (2026-10-11)
- Water values (pH, redox, chlorine) frozen while the pump is off (option, data point `wasser.eingefroren`), no red marking without flow
- Pool display reloads itself after an adapter update

### 0.6.1 (2026-10-11)
- Status codes corrected according to the official interface description of PoolDigital: 2 = auto, blocked by rule (was shown as manual on), 5 = off by emergency rule

### 0.6.0 (2026-10-11)
- New tab "Display": optimal ranges (values outside in red), temperature rows and large display freely assignable
- Virtual relays (other devices, ON/OFF only) in the relay view of the pool display
- Water temperature (sensor 1) frozen while the pump is off – for sensors in the pump piping
- Electrodes selectable individually (pH, redox, chlorine); chlorine or electrolysis
- Flocculant (dosed today) shown in the pool display
- Author contact updated

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Alexander Pietz <alex@1-5worlds.de>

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