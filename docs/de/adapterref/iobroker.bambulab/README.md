---
chapters: {"pages":{"en/adapterref/iobroker.bambulab/README.md":{"title":{"en":"ioBroker.bambulab"},"content":"en/adapterref/iobroker.bambulab/README.md"},"en/adapterref/iobroker.bambulab/docs/CLOUD.md":{"title":{"en":"Cloud-Verbindung (Fork / geplanter Upstream)"},"content":"en/adapterref/iobroker.bambulab/docs/CLOUD.md"},"en/adapterref/iobroker.bambulab/DEV.md":{"title":{"en":"Entwicklung (Fork Cloud)"},"content":"en/adapterref/iobroker.bambulab/DEV.md"},"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md":{"title":{"en":"Nachricht an Maintainer (Issue #186) – zum Kopieren"},"content":"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bambulab/README.md
title: ioBroker.bambulab
hash: wNv4sEI/+COyAwSlbcBctUtd0OSL2qXXH7GbGemUv94=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.bambulab.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.bambulab.svg)
![Anzahl der Installationen](https://iobroker.live/badges/bambulab-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/bambulab-stable.svg)
![NPM](https://nodei.co/npm/iobroker.bambulab.png?downloads=true)
![Testen und Release](https://github.com/DrozmotiX/ioBroker.bambulab/workflows/Test%20and%20Release/badge.svg)

<img src="admin/bambulab.png" alt="Logo" width="200"/>

# IoBroker.bambulab
## Bambulab 3D-Druck-Adapter für ioBroker
## Erste Schritte
Mit Dank an [kmxak](https://forum.iobroker.net/user/kmxak), [djalexz](https://forum.iobroker.net/user/djalexz), alle anderen, die an [diesem Forum-Thread beteiligt waren und von ihm inspiriert wurden](https://forum.iobroker.net/topic/61585/bambu-lab-3d-drucker-mqtt-integration) integriert dieser Adapter Bambulab-3D-Drucker in ioBroker.

Wählen Sie den **Verbindungsmodus** im Adapter-Admin:

### LAN (Standard)
Geben Sie die **IP-Adresse**, den **LAN-Zugriffscode** (API-Token), die **Seriennummer** und das **Modell** des Druckers an.
Erforderlich für die **volle Steuerung** (Lüfter, Temperaturen, G-Code). Beim **H2D** aktivieren Sie den **Entwicklermodus (3D-Druck)** am Drucker, wenn Sie die Steuerung durch Drittanbieter über das LAN nutzen.

Zugangsdaten werden lokal gespeichert und nicht an Dritte weitergegeben.

### Cloud (optional, Bambu-Konto)
Verwendet denselben Cloud-MQTT-Broker wie die Bambu-App / Home Assistant ([Issue #186](https://github.com/DrozmotiX/ioBroker.bambulab/issues/186)):

- **E-Mail-Code-Anmeldung** (Google/OAuth-kompatibel); Token wird im Datenverzeichnis der Adapter-Instanz gespeichert.
- **Standard bleibt LAN** für neue Instanzen.
- **Cloud** = hauptsächlich **Überwachung** und **eingeschränkte Steuerung** (z. B. Kammer-LED). Beim **H2D** lehnt die Firmware häufig Remote-Befehle `print.*` (Lüfter, Pause, G-Code) **ab**; siehe Datenpunkt `info.cloudPrintControlBlocked`.
- Details: [`docs/CLOUD.md`](/#/docs/adapterref/iobroker.bambulab/docs/CLOUD.md) (Deutsch/Englisch).

## Auffinden des API-Tokens und der Seriennummer
Der Speicherort des API-Tokens und der Seriennummer hängt von Ihrem Druckermodell ab:

### A1/A1 mini Serie
1. Navigieren Sie auf dem Display Ihres Druckers zu **Einstellungen** → **Netzwerk**
2. Aktivieren Sie **"LAN Mode Only"** (nur Lan-Modus)
3. Nach dem Aktivieren werden IP-Adresse, Zugriffstoken und Seriennummer angezeigt

### P1S-Serie
1. Navigieren Sie auf dem Display Ihres Druckers zu **Einstellungen** → **Netzwerk**
2. Das Zugriffstoken ist direkt in den Netzwerkeinstellungen sichtbar (kein LAN-Modus erforderlich)
3. Die Seriennummer finden Sie im selben Menü oder in den Geräteinformationen

### X1/X1C-Serie
1. Navigieren Sie auf dem Display Ihres Druckers zu **Einstellungen** → **Netzwerk**
2. Das Access-Token ist direkt in den Netzwerkeinstellungen sichtbar
3. Die Seriennummer finden Sie im selben Menü oder in den Geräteinformationen

**Hinweis:** Sie müssen das Druckermodell in den Adaptereinstellungen korrekt auswählen. Die Serien X1 und H2 übermitteln Nachrichten nach der initialen Anfrage selbstständig (Push), während die Serie P1x eine Abfrage im eingestellten Intervall benötigt (Standard: alle 5 Sekunden).

## Unterstützte Modelle
| Drucker-Modell | Status                  |
|---------------|-------------------------|
| AMS           | :white_check_mark:      |
| A1            | :white_check_mark:      |
| H2C           | :white_check_mark:      |
| P1p           | :white_check_mark:      |
| P1s           | :white_check_mark:      |
| X1            | :white_check_mark:      |

## Unterstützte Befehle
| Befehl            | X1C                 | X1                  | P1P                      | P1S                      | A1                       |
|--------------------|---------------------|---------------------|--------------------------|--------------------------|--------------------------|
| Benutzerdefinierter G-Code      | :white_check_mark:  | :white_check_mark:  | :white_check_mark:       | :white_check_mark:       | :white_check_mark:       |
| Pause              | :white_check_mark:  | :white_check_mark:  | :white_check_mark:       | :white_check_mark:       | :white_check_mark:       |
| Fortsetzen             | :white_check_mark:  | :white_check_mark:  | :white_check_mark:       | :white_check_mark:       | :white_check_mark:       |
| Stopp               | :white_check_mark:  | :white_check_mark:  | :white_check_mark:       | :white_check_mark:       | :white_check_mark:       |
| Fan-Aux            | :white_check_mark:  | :white_check_mark:  | :interrobang: falls vorhanden | :white_check_mark:       | :x: Keine Hardware-Unterstützung  |
| Lüfterkammer        | :white_check_mark:  | :white_check_mark:  | :interrobang: falls vorhanden | :white_check_mark:       | :x: Keine Hardware-Unterstützung  |
| Fan-ToolHead       | :white_check_mark:  | :white_check_mark:  | :interrobang: falls vorhanden | :white_check_mark:       | :white_check_mark:       |
| Light-Chamber      | :white_check_mark:  | :white_check_mark:  | :interrobang: falls vorhanden | :white_check_mark:       | :white_check_mark:       |
| Light-Logo         | :white_check_mark:  | :white_check_mark:  | :x: Keine Hardware-Unterstützung  | :x: Keine Hardware-Unterstützung  | :x: Keine Hardware-Unterstützung  |
| Temperatur-Bett    | :white_check_mark:  | :white_check_mark:  | :white_check_mark:       | :white_check_mark:       | :white_check_mark:       |
| Temperatur-Düse | :white_check_mark:  | :white_check_mark:  | :white_check_mark:       | :white_check_mark:       | :white_check_mark:       |
| Geschwindigkeitsstufe | :white_check_mark: | :white_check_mark: | :white_check_mark: | :white_check_mark: | :white_check_mark: |

## Aufgaben
[ ] Aktuelle Control-Datenpunkte im Ordner control umstrukturieren/vervollständigen [ ] Definitionen der Datenpunkt-Attribute optimieren

## Unterstützen Sie mich
Wenn Ihnen meine Arbeit gefällt, erwägen Sie bitte eine persönliche Spende (dies ist ein persönlicher Donate-Link für DutchmanNL, ohne Bezug zum ioBroker-Projekt!) [![Spenden](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/master/admin/button.png)](http://paypal.me/DutchmanNL)

## Was ist Sentry.io und welche Daten werden an die Server dieses Unternehmens übermittelt?
Sentry.io ist ein Dienst für Entwickler, um einen Überblick über Fehler in ihren Anwendungen zu erhalten. Genau dies wird in diesem Adapter umgesetzt.

Wenn der Adapter abstürzt oder ein anderer Fehler im Code auftritt, wird diese Fehlermeldung, die auch im ioBroker-Log erscheint, an Sentry übermittelt.
Wenn Sie iobroker GmbH die Erhebung diagnostischer Daten erlauben, wird zusätzlich Ihre Installations-ID übermittelt (dabei handelt es sich nur um eine eindeutige ID **ohne** weitere Informationen über Sie, wie E-Mail-Adresse, Name oder ähnliches).
Dadurch kann Sentry Fehler gruppieren und anzeigen, wie viele eindeutige Personen von einem Fehler betroffen sind.
All dies hilft mir, fehlerfreie Adapter bereitzustellen, die praktisch nie abstürzen.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->
### 0.5.0 (2026-11-25)
* (crunchip77) Optional Bambu Cloud MQTT connection: email code login, credentials stored per adapter instance, LAN (printer IP + access code) stays the default. See `docs/CLOUD.md` for limits (#186, #294)
* (crunchip77) H2D: cloud vs. LAN behaviour tested and documented, new state `info.cloudPrintControlBlocked` when the firmware rejects remote print commands (#294)
* (FiraSenax) Add H2C printer support: local MQTT, firmware and module discovery, dual-nozzle current and target temperatures (#272)
* (mono1982-runner1) Add state attribute for extruder `z_bias` (X2D/H2D dual nozzle) (#317)
* (crunchip77) AMS empty slots: stale filament data (type, colour, weight, `remain_g`, H2D extras) is reset, also via `tray_exist_bits` when the firmware keeps old tray JSON (#204, #296)
* (crunchip77) AMS/filament state names: `remain` in % instead of print time, drying profile vs. `dry_time`, clearer `tray_weight`/`total_len`, `remain_g` estimate (#295)
* (crunchip77) Second AMS unit (`ams_exist_bits` 3) is processed again; MQTT type normalisation for `err2.err_code` and nozzle `tar_id` stops the log spam on H2D (#292, #295)
* (FiraSenax) Restore JavaScript type checking and refresh the runtime dependency lock (#273, #274)
* (DutchmanNL & Copilot) Update all dependencies to latest versions, consolidating 17 Dependabot PRs (#246)
* (DutchmanNL & Copilot) Synchronize admin translations with jsonConfig.json, add missing translations and remove orphaned keys (#202, #248)
* (DutchmanNL & Copilot) Fix ESLint errors and establish a lint-first validation workflow (#244)
* (DutchmanNL) Raise minimum Node.js to 22, modernise CI (Node 24, testing-action-check v2) and release tooling, resolve repository checker findings (#277, #278)
* (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
* (ioBroker-Bot) Template updates: tests on Node.js 22 to 26, Dependabot automerge and settings, `CHANGELOG_OLD.md` (#279, #280, #281, #282, #285, #293)

### 0.4.3 (2025-09-16)
* (DutchmanNL) Improve error messages if printer is offline or not reachable.
* (DutchmanNL) Added HD2 printer to the selection menu for easier access (#142)
* (DutchmanNL) Solve several type definition issues. #203, #202, #201, #200, #199, #198
* (DutchmanNL) Implemented a buffer system to reduce CPU usage and improve performance (#145)
* (DutchmanNL & Copilot) Fix type conversion errors by replacing deprecated `tonumber` with proper `TOINTEGER`/`TOFLOAT` modifiers. #197
* (DutchmanNL & Copilot) Add missing state attribute definitions for HD2 printer during printing (height, platform, tool, mapping). Fixes #194
* (DutchmanNL & Copilot) Fix repository checker issues: update devDependencies to latest versions and correct news entries

### 0.4.1 (2025-09-13)
* (DutchmanNL & Copilot) Fix HMS error code translations timeout error handling (#183)
* (DutchmanNL & Copilot) Block dangerous G-code commands during printing for safety (#185)
* (DutchmanNL & Copilot) Fix P1S fan speed display issues - double conversion and incorrect mapping (#184)
* (DutchmanNL & Copilot) Add comprehensive API token location documentation for all Bambulab printer models (#182)

### 0.4.0 (2025-09-13)
* (DutchmanNL) Add missing state definitions to resolve adapter warnings (#181)
* (DutchmanNL) Empty finishTime and avoid time calculation when not printing (#179)
* (DutchmanNL) Fix MQTT reconnection to prevent maximum call stack size exceeded error (#177)

### 0.3.5 (2025-09-13)
* (DutchmanNL & Copilot) Fix several type mismatches #143 #139 #130
* (DutchmanNL) Updated missing definitions for full MQTT API incl H2D
* (DutchmanNL & Copilot) Fix repository checker issues and improve admin UI compatibility

Older changes can be found at CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2025-2026 DutchmanNL <oss@drozmotix.eu>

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