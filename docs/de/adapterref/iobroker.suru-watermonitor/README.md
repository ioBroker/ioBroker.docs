---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.suru-watermonitor/README.md
title: ioBroker.suru-watermonitor
hash: bW3gNsnweRqwVCW8hdHqzR1dTRUzgK5438oUQY4QqCw=
---
![Logo](../../../en/adapterref/iobroker.suru-watermonitor/admin/suru-watermonitor.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.suru-watermonitor.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.suru-watermonitor.svg)
![Anzahl der Installationen](https://iobroker.live/badges/suru-watermonitor-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/suru-watermonitor-stable.svg)
![NPM](https://nodei.co/npm/iobroker.suru-watermonitor.png?downloads=true)
![Testen und Release](https://github.com/NurPech/ioBroker.suru-watermonitor/workflows/Test%20and%20Release/badge.svg)

# ioBroker.suru-watermonitor

## Adapter suru-watermonitor für ioBroker

Liest Daten des [SURU WaterMonitor](https://www.suru-water.com)-Wasserzählers bzw. Rohrüberwachers aus der SURU-Cloud. Die Cloud-API ist nicht öffentlich und wurde durch Reverse Engineering ermittelt, siehe auch die [Home-Assistant-Integration](https://github.com/teuffel/homeassistant-suru-watermonitor), von der dieser Adapter portiert wurde.

### Konfiguration

| Einstellung       | Beschreibung                                                                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------ |
| E-Mail / Passwort | Zugangsdaten Ihres SURU-Kontos (dieselben wie in der SURU-App). Das Passwort wird verschlüsselt gespeichert. |
| Umfrageintervall  | Minuten zwischen den Cloud-Anfragen, 5 bis 1440 (Standard: 60).                                              |

### Staaten

Pro Einheit im Konto wird ein Gerät angelegt (`suru-watermonitor.0.<unitId>.*`):

| Zustand            | Beschreibung                                                                                       |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| `meterReading`     | Zählerstand in m³                                                                                  |
| `consumptionToday` | Verbrauch seit 00:00 UTC in l                                                                      |
| `waterHardness`    | Wasserhärte in °dH                                                                                 |
| `phValue`          | pH-Wert                                                                                            |
| `lastMeasured`     | Zeitstempel der letzten Messung                                                                    |
| `alarm`            | `true`, wenn der Rohrüberwacher einen aktiven Alarm oder Vorfall meldet                            |
| `activeIncidents`  | JSON-Array der aktiven Vorfallstypen (`highFlow`, `continuousWaterFlow`, `temperature`, `lowFlow`) |

`info.connection` zeigt an, ob die letzte Cloud-Anfrage erfolgreich war.

### Haftungsausschluss

Dies ist ein inoffizieller Adapter. Er steht in keiner Verbindung zu SURU / SenseGuard und wird von diesen weder unterstützt noch befürwortet. Alle Produktnamen und Logos sind Eigentum ihrer jeweiligen Inhaber.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.2 (2026-11-14)
* (M1kad0) Added a timeout to all HTTP requests
* (M1kad0) Use role `value` instead of `value.volume` for `meterReading`
* (M1kad0) Translated the admin UI for all supported languages and removed an unused key
* (M1kad0) Added a link to the SURU WaterMonitor product page and aligned the author name

### 0.1.1 (2026-10-28)
* (M1kad0) Consumption errors (e.g. HTTP 403) no longer abort the unit update (#3)

### 0.1.0 (2026-10-07)
* (M1kad0) initial release

## License
MIT License

Copyright (c) 2026 M1kad0 <leonie+iobroker@sgessinger.de>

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