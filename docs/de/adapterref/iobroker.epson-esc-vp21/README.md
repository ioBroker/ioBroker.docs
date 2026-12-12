---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.epson-esc-vp21/README.md
title: ioBroker.epson-esc-vp21
hash: U3/z6+cYi/sT0mH8/jUF5We5jxmFEo7dgeIJPWpwQkI=
---
![Logo](../../../en/adapterref/iobroker.epson-esc-vp21/admin/epson-esc-vp21.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.epson-esc-vp21.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.epson-esc-vp21.svg)
![Anzahl der Installationen](https://iobroker.live/badges/epson-esc-vp21-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/epson-esc-vp21-stable.svg)
![Testen und Release](https://github.com/Azador/ioBroker.epson-esc-vp21/workflows/Test%20and%20Release/badge.svg)

# ioBroker.epson-esc-vp21

## epson-esc-vp21-Adapter für ioBroker

Adapter für [Epson-Projektoren](https://epson.com/projectors) mit ESC/VP21-Unterstützung über TCP/IP (ESC/VP.net, z. B. EH-TW5650).

Der Projektor sendet Statusänderungen selbstständig an offene Verbindungen, daher werden Änderungen normalerweise innerhalb weniger Sekunden aktualisiert.
Wenn die Verbindung verloren geht, stellt der Adapter die Verbindung automatisch wieder her.

## Konfiguration

| Option           | Standard  | Beschreibung                                                                           |
| ---------------- | --------- | -------------------------------------------------------------------------------------- |
| Netzwerkadresse  | (leer)    | IP-Adresse oder Hostname des Projektors (erforderlich)                                 |
| Portnummer       | `3629`    | TCP-Port der ESC/VP.net-Schnittstelle                                                  |
| Umfrageintervall | `60`      | Sekunden zwischen zwei Abfragen aller Werte (normalerweise nicht kritisch, siehe oben) |
| Gerätetyp        | Generisch | Wählt zusätzliche Datenpunkte aus, die nur bei einigen Projektoren vorhanden sind      |

Der Gerätetyp "Generic" sollte für alle Epson-Projektoren funktionieren, die ESC/VP21 unterstützen.
Wenn Sie Ihren Gerätetyp auswählen, zeigt der Adapter zusätzliche Objekte an, die nicht auf allen Geräten vorhanden sind.

Unterstützte Gerätetypen:

- Generic
- Epson EH-TW5650
- Epson EH-LS12000

Falls Ihr Projektor nicht in der Liste aufgeführt ist, teilen Sie es uns bitte mit.

## Staaten

Alle Datenpunkte werden unterhalb `epson-esc-vp21.<instance>.projector` angelegt:

| Zustand                                                                          | Beschreibbar | Beschreibung                                                                   |
| -------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------ |
| `state`                                                                          | Ja           | Einschalten (`true`) / Standby (`false`)                                       |
| `power_state`                                                                    | NEIN         | Detaillierter Energiezustand, z. B. `Lamp on`, `Warmup`, `Standby, network on` |
| `lamp_hours`, `operation_time`                                                   | NEIN         | Lampenstunden / Betriebsdauer in Stunden                                       |
| `serial_number`, `source`, `aspect`, `color_mode`, `gamma`, ...                  | NEIN         | Vom Projektor gemeldete Informationen                                          |
| `brightness`, `contrast`, `sharpness`, `color_temperature`, `tint`, ...          | Ja           | Bildeinstellungen (0 – 255)                                                    |
| `auto_keystone`, `auto_source_search`, `illumination`, `horizontal_reverse`, ... | Ja           | Schalter                                                                       |
| `volume`, `horizontal_position`, `vertical_position`, `tracking`, ...            | Ja           | Nur EH-TW5650                                                                  |
| `zoom`, `focus`, `vertical_lens_shift`, `horizontal_lens_shift` (0 – 1023), ...  | Ja           | Nur EH-LS12000                                                                 |

Einige Datenpunkte werden vom Projektor nur zurückgegeben, wenn er eingeschaltet ist (z. B. beim Epson EH-TW5650 sind im Standby nur `state`, `power_state`, `lamp_hours` und `serial_number` gesetzt).
Werte, die der Projektor nicht unterstützt, werden auf `null` (Zahlen, Schalter) bzw. `n/a` (Texte) gesetzt.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**

-->
### **WORK IN PROGRESS**
* (Azador) Admin translations moved to the short i18n file format
* (Azador) Removed obsolete devDependencies eslint and @eslint/js
* (Azador) Release script now pauses for a manual review before committing
* (Azador) Dependabot now runs on a cron schedule

### 0.4.0 (2026-12-09)
* (Azador) **Breaking:** State `projector.ht_soft_focus_detail` (EH-LS12000 only) renamed to `projector.hr_soft_focus_detail`; the old state is deleted unless it has custom settings (e.g. history)
* (Azador) Fixed Dutch and Chinese names of the projector objects, also on existing installations

### 0.3.3 (2026-12-09)
* (Azador) Network address, port and poll interval are validated on start; the adapter does not connect with an invalid configuration
* (Azador) Default network address is empty instead of "Beamer"
* (Azador) Translated names of the projector objects are no longer overwritten on start
* (Azador) Fixed Polish name of projector.state, removed unused translation, port 65535 allowed in the admin UI
* (Azador) New adapter icon (own drawing instead of a product photo)

### 0.3.2 (2026-12-09)
* (Azador) Added Ukrainian names for the instance objects
* (Azador) Older changelog entries moved to CHANGELOG_OLD.md
* (Azador) Switched to @iobroker/eslint-config and its code formatting

### 0.3.1 (2026-12-08)
* (Azador) Requires admin >= 7.6.20
* (Azador) Timers use the adapter's own setTimeout/clearTimeout
* (Azador) Added Ukrainian translation and translated device type names in the admin UI
* (Azador) Tests also run on Node.js 26, fixed repository checker findings

### 0.3.0 (2026-11-08)
* (Azador) Requires Node.js >= 22 (Node.js 20 is end of life) and js-controller >= 7.2.2
* (Azador) Updated dependencies
* (Azador) Added tier and licenseInformation to io-package.json

Older changes can be found in CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2022-2026 Azador <github@lobo.uber.space>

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