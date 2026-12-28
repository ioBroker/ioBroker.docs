---
chapters: {"pages":{"en/adapterref/iobroker.solectrus-influxdb/README.md":{"title":{"en":"ioBroker.solectrus-influxdb"},"content":"en/adapterref/iobroker.solectrus-influxdb/README.md"},"en/adapterref/iobroker.solectrus-influxdb/docs/en/README.md":{"title":{"en":"SOLECTRUS InfluxDB Adapter -- Documentation"},"content":"en/adapterref/iobroker.solectrus-influxdb/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.solectrus-influxdb/README.md
title: ioBroker.solectrus-influxdb
hash: D6KDPr3Vb2NxESw8+v2WB+9ugL5ARnerAGvL25siwRk=
---
# ioBroker.solectrus-influxdb

![NPM-Version](https://img.shields.io/npm/v/iobroker.solectrus-influxdb.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.solectrus-influxdb.svg)
![Anzahl der Installationen](https://iobroker.live/badges/solectrus-influxdb-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/solectrus-influxdb-stable.svg)
![NPM](https://nodei.co/npm/iobroker.solectrus-influxdb.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/patricknitsch/ioBroker.solectrus-influxdb/workflows/Test%20and%20Release/badge.svg)
![ioBroker](https://img.shields.io/badge/ioBroker-Adapter-blue)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green)
![InfluxDB](https://img.shields.io/badge/InfluxDB-2.x-orange)
![Lizenz](https://img.shields.io/badge/License-MIT-lightgrey)

## 🌞 SOLECTRUS InfluxDB-Adapter für ioBroker

---

## Überblick

Der SOLECTRUS InfluxDB Adapter speichert ausgewählte ioBroker-Zustände in einer InfluxDB 2.x-Datenbank und berechnet optional abgeleitete Werte mithilfe einer integrierten Formel-Engine.

Es ist für Energiemonitoringsysteme wie Photovoltaikanlagen, Batteriespeicher, Wärmepumpen, Wanddosen, Netzimport-/Netzexportüberwachung und kundenspezifische Sensoren konzipiert.

### Merkmale

- **Sensor Mapping** -- Ordnen Sie jeden ioBroker-Status einer InfluxDB-Messung/einem Feld mit konfigurierbarem Datentyp (int, float, bool, string) zu.
- **Interne Sensoren** – Spiegeln und überwachen Sie Zustände, ohne sie in InfluxDB zu schreiben.
- **Zuverlässige Pufferung** – Der persistente Schreibpuffer (bis zu 100.000 Punkte) bleibt auch bei InfluxDB-Ausfällen und Adapterneustarts erhalten.
- **Data-SOLECTRUS Formel-Engine** (optional) – Berechnet abgeleitete Werte aus mehreren Eingaben mithilfe von Formeln, Quellspiegelung oder regelbasierten Zustandsautomaten
- **Zustandsmaschinenmodus** – Generiert Zeichenketten-/Boolesche Zustände aus Regelbedingungen (Ersttreffer gewinnt), ideal für Statusbezeichnungen und Betriebsmodi
- **Formelgenerator** – Visueller Editor mit Drag-and-Drop-Bausteinen, Live-Vorschau, Operator-Tooltips und Beispielmustern
- **Ordnergruppierung** – Sensoren und berechnete Werte zur besseren Übersicht in Ordnern organisieren
- **Integrierte Datensicherung** – Lokale Backups der Instanzkonfiguration, Sensoren und Data-SOLECTRUS-Elemente können direkt über die Registerkarte **„Datensicherung** “ erstellt, hochgeladen, wiederhergestellt, heruntergeladen und gelöscht werden; es ist kein weiterer Adapter erforderlich.

### Schnellstart

1. Installieren Sie den Adapter über die ioBroker-Admin-Oberfläche.
2. Konfigurieren Sie die InfluxDB-Verbindung (URL, Organisation, Bucket, Token) auf der Registerkarte **„InfluxDB“** .
3. Ordnen Sie Ihre ioBroker-Zustände auf der Registerkarte **„Sensoren“** zu.
4. (Optional) Aktivieren Sie das Kontrollkästchen **Data-SOLECTRUS** , um die Formel-Engine mit den Registerkarten **Datenwerte** und **Datenlaufzeit** freizuschalten.
5. Speichern und Adapter starten

---

## Dokumentation

[🇺🇸 Dokumentation](/#/docs/adapterref/iobroker.solectrus-influxdb/docs/en/README.md)

[🇩🇪 Dokumentation](https://github.com/patricknitsch/ioBroker.solectrus-influxdb/blob/main/docs/de/README.md)

---

### Anforderungen

- js-controller >= 8.0.2
- **ioBroker.admin >= 8.4.0** (die Admin-Oberfläche funktioniert nicht mit Admin 6/7)
- Node.js >= 22
- InfluxDB 2.x

---

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (patricknitsch) The automatic tests before every release now include the unit tests on Linux, Windows and macOS
* (patricknitsch) js-controller 8.0.2 and admin 8.4.0 or newer are required, so that all functions work (system health, "Used in", help for AI agents)

### 2.5.0 (2026-12-17)
* (patricknitsch) Backups without their own directory are kept in the data directory of the instance (as the settings say), so an adapter update no longer deletes them. Backups made with older versions in the adapter directory are lost with this update: download them on the Backup tab beforehand if you need them
* (patricknitsch) Values waiting for InfluxDB are kept in the data directory of the instance, so an adapter update no longer loses them
* (patricknitsch) Admin "System health" shows what is wrong in the instance: incomplete or rejected InfluxDB settings, no enabled sensor, a filling buffer, implausible values, stale sources and failing formulas
* (patricknitsch) Admin "Used in" also lists the Synology Chat state of the notifications and works while the instance is stopped

### 2.4.0 (2026-12-14)
* (patricknitsch) Updated the development guidelines for AI agents
* (patricknitsch) Internal rename of the setting for the selected InfluxDB credential; the existing selection is taken over automatically (refers to #303)
* (patricknitsch) Admin 8.3.28 / js-controller 8: the objects tab shows where the adapter uses a state ("Used in"): sources of sensors and inputs of the formula engine, a click opens the matching settings tab
* (patricknitsch) InfluxDB connection errors, sensors without updates, implausible values and missing JSON fields are shown in the ioBroker notifications (bell in the admin, forwarded by notification-manager); can be switched off in the settings

### 2.3.3 (2026-12-10)
* (patricknitsch) Agents (MCP, e.g. pi-agent) can ask the adapter for help: it describes its sensor values, states and commands
* (patricknitsch) Updated test dependencies so that the automatic tests run again (refers to #278)

### 2.3.2 (2026-11-27)
* (patricknitsch) New forecast sensors INVERTER_POWER_FORECAST_MIN and INVERTER_POWER_FORECAST_MAX for the variability band of pvnode Plus (refers to #275)

### 2.3.1 (2026-11-19)
* (patricknitsch) Adjustable delay for the InfluxDB connection failure notification: short outages no longer send a failure and a restored message (refers to #259)
* (patricknitsch) Update Dependencies

**Older changelog entries can be found in CHANGELOG_OLD.md.**

## License

MIT License

Copyright (c) 2026 patricknitsch <patricknitsch@web.de>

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