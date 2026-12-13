---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.epson-esc-vp21/README.md
title: ioBroker.epson-esc-vp21
hash: wC3lX8jqVBAKQl/KLix8SKIlvWldHs/gUicDlzCbpXw=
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

| Option           | Standard | Beschreibung                                                                           |
| ---------------- | -------- | -------------------------------------------------------------------------------------- |
| Netzwerkadresse  | (leer)   | IP-Adresse oder Hostname des Projektors (erforderlich)                                 |
| Portnummer       | `3629`   | TCP-Port der ESC/VP.net-Schnittstelle                                                  |
| Umfrageintervall | `60`     | Sekunden zwischen zwei Abfragen aller Werte (normalerweise nicht kritisch, siehe oben) |
| Gerätetyp        | Generic  | Wählt zusätzliche Datenpunkte aus, die nur bei einigen Projektoren vorhanden sind      |

Der Gerätetyp "Generic" sollte für alle Epson-Projektoren funktionieren, die ESC/VP21 unterstützen.
Wenn Sie Ihren Gerätetyp auswählen, zeigt der Adapter zusätzliche Objekte an, die nicht auf allen Geräten vorhanden sind.

Unterstützte Gerätetypen:

- Generic
- Epson EH-TW5650
- Epson EH-LS12000

Falls Ihr Projektor nicht in der Liste aufgeführt ist, teilen Sie es uns bitte mit.

## Staaten

Alle Datenpunkte werden unterhalb `epson-esc-vp21.<instance>.projector` angelegt:

| Zustand                                                                                 | Beschreibbar | Beschreibung                                                                                                             |
| --------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `state`                                                                                 | Ja           | Einschalten (`true`) / Standby (`false`)                                                                                 |
| `power_state`                                                                           | NEIN         | Detaillierter Energiezustand, z. B. `Lamp on`, `Warmup`, `Standby, network on`                                           |
| `lamp_hours`, `operation_time`                                                          | NEIN         | Lampenstunden / Betriebsdauer in Stunden                                                                                 |
| `serial_number`, `wfd_display_name`                                                     | NEIN         | Vom Projektor gemeldete Informationen                                                                                    |
| `signal`                                                                                | NEIN         | Signalstatus, z. B. `0` kein Signal, `1` 2D, `2` 3D, `255` nicht unterstützt                                             |
| `error_code`, `error`                                                                   | NEIN         | Vom Projektor gemeldeter Fehlercode (`0` = kein Fehler) und dessen Beschreibung; nicht für EH-TW5650 (nicht unterstützt) |
| `source`, `aspect`, `color_mode`, `gamma`, `frame_interpolation`, `luminance`, `ovscan` | Ja           | Auswahlmöglichkeiten, die Werte sind die Codes des Projektors (siehe unten)                                              |
| `brightness`, `contrast`, `sharpness`, `color_temperature`, `tint`, ...                 | Ja           | Bildeinstellungen (0 – 255)                                                                                              |
| `auto_keystone`, `auto_source_search`, `illumination`, `horizontal_reverse`, ...        | Ja           | Schalter                                                                                                                 |
| `volume`, `horizontal_position`, `vertical_position`, `tracking`, ...                   | Ja           | Nur EH-TW5650                                                                                                            |
| `zoom`, `focus`, `vertical_lens_shift`, `horizontal_lens_shift` (0 – 1023), ...         | Ja           | Nur EH-LS12000                                                                                                           |

Einige Datenpunkte werden vom Projektor nur zurückgegeben, wenn er eingeschaltet ist (z. B. bei Epson EH-TW5650 sind nur `state`, `power_state`, `lamp_hours` und `serial_number` gesetzt, während sich der Projektor im Standby befindet).
Die Auswahlmöglichkeiten verwenden die Parameter-Codes des ESC/VP21-Befehls, z. B. `30` für die Quelle HDMI1 oder `A0` für HDMI2
(`luminance` und `ovscan` sind Zahlen, `A0` ist `160`). Für die Gerätetypen EH-TW5650 und EH-LS12000 enthalten die Zustände die Liste der Codes mit ihren Bezeichnungen; für den Gerätetyp `generic` kann ein beliebiger zweistelliger Code geschrieben werden. Werte, die der Projektor nicht unterstützt, werden auf `null` (Zahlen, Schalter) bzw. `n/a` (Texte) gesetzt.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**

-->
### 0.5.0 (2026-12-13)
* (Azador) Admin translations moved to the short i18n file format
* (Azador) Removed obsolete devDependencies eslint and @eslint/js
* (Azador) Release script now pauses for a manual review before committing
* (Azador) Dependabot now runs on a cron schedule
* (Azador) Source, aspect ratio, color mode, gamma, frame interpolation, luminance and overscan can be changed; the states list the values of the EH-TW5650 and EH-LS12000
* (Azador) New states `signal` (signal status) and `error_code` / `error` (error state of the projector)
* (Azador) Fixed the power state reported by the projector on its own (IMEVENT): it was shown as `Cooldown` while the projector was on, and the prompt of the message was taken as reply to the pending command
* (Azador) All data points are read again when the projector reports a change, e.g. of the input
* (Azador) The adapter waits up to 60 s for a reply (the projector answers late e.g. during warmup or after switching the input or the lamp mode) instead of reconnecting after three timeouts of 10 s; late replies are no longer taken as reply to the next command
* (Azador) Overscan "Auto" (code A0) is read correctly instead of being set to `null`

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