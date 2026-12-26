---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.minmax/README.md
title: ioBroker.minmax
hash: 1iXqDbc+09Ngi8Xg3cTDqJz/en1b0xJ6FGW0M/Kk5CA=
---
![Logo](../../../en/adapterref/iobroker.minmax/admin/minmax.png)

![Anzahl der Installationen](https://iobroker.live/badges/minmax-stable.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.minmax.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.minmax.svg)
![Bekannte Schwachstellen](https://snyk.io/test/github/rg-engineering/ioBroker.minmax/badge.svg)
![GitHub Actions](https://github.com/rg-engineering/ioBroker.minmax/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.minmax.png?downloads=true)
![node-lts](https://img.shields.io/node/v-lts/iobroker.minmax?style=flat-square)
![Libraries.io-Abhängigkeitsstatus für die neueste Version](https://img.shields.io/librariesio/release/npm/iobroker.minmax?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/rg-engineering/ioBroker.minmax?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)
![GitHub-Issues](https://img.shields.io/github/issues/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)

# ioBroker.minmax

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

**Wenn es Ihnen gefällt, erwägen Sie bitte eine Spende:**

[![PayPal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/donate/?hosted_button_id=34ESBMJ932QZC)

## Beschreibung

Dieser Adapter erfasst die Minimal- und Maximalwerte ausgewählter numerischer Datenpunkte für den aktuellen Tag, Monat und das aktuelle Jahr. Die Statistiken werden aktualisiert, wenn sich ein Datenpunkt ändert, und an Kalendergrenzen auch dann neu initialisiert, wenn sich der Quellwert nicht geändert hat. Der aktuelle Quellwert dient als Startwert der Statistik für einen neuen Zeitraum. Optional berechnet der Adapter außerdem die Differenz zwischen Minimum und Maximum für jeden Zeitraum.

## Einstellungen

Aktivieren Sie die Min/Max-Erfassung für jeden benötigten Datenpunkt in der Objektansicht. Optional können Sie einen Namen für dessen Ausgabedatenpunkte festlegen und die Berechnung der täglichen, monatlichen und jährlichen Differenzen aktivieren. Jeder Ausgabename muss innerhalb der Adapterinstanz eindeutig sein. Nur Datenpunkte, deren Objekttyp `number` ist, werden erfasst; nicht numerische Laufzeitwerte werden ignoriert.

Konfigurieren Sie die Zeitzone in den Adaptereinstellungen. Sie bestimmt die Grenzen von Tag, Monat und Jahr sowie die angezeigten Uhrzeiten und Datumsangaben. Die Standardzeitzone ist `Europe/Berlin`.

Der Adapter benötigt Node.js 22 oder neuer.

### Aktualisierung auf Version 2.x

Beim ersten Start nach der Aktualisierung auf 2.x versucht der Adapter, die alte Konfiguration `minmax.json` in die Einstellungen pro Datenpunkt zu übernehmen, die in der Objektansicht sichtbar sind (`common.custom`). Bereits sichtbare Einstellungen haben Vorrang; fehlende Einstellungen können aus der alten Datei ergänzt werden. Nach Abschluss eines Migrationsversuchs wird `minmax.json` gelöscht und ist nicht mehr erforderlich.

Die alte Datei enthält keine Angabe, welche Adapterinstanz ihre Einträge besitzt. Können Einträge nicht eindeutig zugeordnet werden, etwa wenn mehrere minmax-Instanzen konfiguriert sind, schreibt der Adapter eine Warnung ins Protokoll und verwirft diese Einträge. Überprüfen Sie nach der Aktualisierung in der Objektansicht sorgfältig die aktivierten Datenpunkte und deren Einstellungen. Kann die Datei nicht gelesen oder geparst werden oder lässt sich die Migration nicht speichern, bleibt sie erhalten, damit der Adapter den Vorgang bei einem späteren Start erneut versuchen kann.

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 2.1.1 (2026-12-22)
* (copilot) Sanitize output names, reject collisions, and preserve linked output objects.
* (copilot) Correct output roles and update existing objects; localize month names for system languages.
* (copilot) Remove the unused admin tab registration and align author metadata.
* (copilot) Remove the unused timezone translation and clarify date/time output names.
* (René) dependencies updated

### 2.0.0 (2026-11-08)
* (René) redesign based on typescript

### 1.2.16 (2026-03-18)
* (René) changes requested by adapter checker and dependencies updated

### 1.2.15 (2025-10-22)
* (René) test release

### 1.2.14 (2025-10-21)
* (René) changes requested by adapter checker

## License

MIT License

Copyright (c) 2019-2026 René G. <info@rg-engineering.eu>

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