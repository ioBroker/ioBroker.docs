---
chapters: {"pages":{"en/adapterref/iobroker.zigbee2mqtt/README.md":{"title":{"en":"ioBroker.zigbee2mqtt"},"content":"en/adapterref/iobroker.zigbee2mqtt/README.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/wiki.md":{"title":{"en":"Wiki"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/wiki.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_AdapterConfig.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_AdapterConfig.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started_move.md":{"title":{"en":"Installation incl. moving from ioBroker/Zigbee adapter"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started_move.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_faq.md":{"title":{"en":"FAQ"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_faq.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_Instruction_Proxmox_Container.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_Instruction_Proxmox_Container.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.zigbee2mqtt/README.md
title: ioBroker.zigbee2mqtt
hash: dGA/zA9bMI1dk87kmS43Zv8chMcI6nolA2aAws7WVbY=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.zigbee2mqtt.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.zigbee2mqtt.svg)
![Anzahl der Installationen](https://iobroker.live/badges/zigbee2mqtt-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/zigbee2mqtt-stable.svg)
![NPM](https://nodei.co/npm/iobroker.zigbee2mqtt.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/arteck/ioBroker.zigbee2mqtt/workflows/Test%20and%20Release/badge.svg)
![CodeQL](https://github.com/arteck/ioBroker.zigbee2mqtt/actions/workflows/codeql.yml/badge.svg?branch=main)

<img src="admin/zigbee2mqtt.png" width="200" />

# ioBroker.zigbee2mqtt

**Tests:**

## zigbee2mqtt-Adapter für ioBroker

Dieser Adapter ermöglicht die Steuerung der Datenpunkte der Geräte einer Zigbee2MQTT-Instanz in ioBroker.\
Zur Laufzeit speichert der Adapter erkannte Klassen in `native.typeDetector` und eine normalisierte Zusammenfassung der Expose-Typen und Features von Zigbee2MQTT in `native.exposeTypes`. Dadurch können Anwendungen wie [ioBroker.type-detector](https://github.com/ioBroker/ioBroker.type-detector) unterstützte Geräte klassifizieren, während allgemeine Expose-Informationen für nicht zugeordnete Geräte erhalten bleiben, ohne dass zusätzliche Datenpunkte angelegt werden.

## Fehlerbehebung

Wenn in den Logs die Meldung „Caught by controller\[1]: /opt/iobroker/node\_modules/iobroker.zigbee2mqtt/node\_modules/sharp/lib/sharp.js“ erscheint, überprüfen Sie Ihre VM-Einstellungen.

<img width="619" height="238" alt="grafik" src="https://github.com/user-attachments/assets/83879925-96f8-4c33-a6cd-2b68e4b41780" />
<img width="618" height="216" alt="grafik" src="https://github.com/user-attachments/assets/30c33952-b055-4d6f-99d9-f7cc49831db3" />
<img width="711" height="497" alt="grafik" src="https://github.com/user-attachments/assets/803340a6-f000-4e64-b53f-8e80f2a13127" />

## Adapterdokumentation

[Adapterdokumentation](/#/docs/adapterref/iobroker.zigbee2mqtt/docs/wiki.md)

## Zeitstempel aktualisieren

Aktivieren Sie in der Instanzkonfiguration die Option **Empfangene Datenpunkte immer aktualisieren, auch wenn sie unverändert sind**, um jeden regulären Datenpunkt einer empfangenen Zigbee2MQTT-Payload zu schreiben. Dies entspricht der Semantik der Zeitstempel in ioBroker: `ts` erfasst Aktualisierungen und `lc` erfasst Wertänderungen. Die Option ist standardmäßig deaktiviert, um das bisherige Verhalten beizubehalten und Schreibvorgänge zu reduzieren. Sie gilt für alle regulären Datenpunkte einschließlich zusätzlicher Felder. Die Verarbeitung von Aktionen/Ereignissen und Impulsen bleibt unverändert.

Fehlende Felder werden nicht aktualisiert. Zigbee2MQTT kann zwischengespeicherte Werte enthalten, daher garantiert `ts` keine neue physikalische Messung. Die Meldeintervalle der Sensoren und die Einstellungen für den Verlauf bleiben davon unberührt.

## Changelog
### 4.0.1 (2026-12-25)
* (arteck) fix languages

### 4.0.0 (2026-12-24)
* (arteck)  add full type detector functions

### 3.2.15 (2026-12-23)
* (@GermanBluefox) Reports to the system health of admin 8.4: incompatible Zigbee2MQTT settings, pending restart, endless pairing, routers missing from the coordinator, unsupported devices and unfinished interviews
* (arteck) Dependencies have been updated

### 3.2.14 (2026-12-05)
* (@GermanBluefox) The port of the internal MQTT server is reported to js-controller 8, which warns when a port is used twice

### 3.2.13 (2026-12-05)
* (arteck)  fix [#717](https://github.com/arteck/ioBroker.zigbee2mqtt/issues/717)

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2025-2026 Arthur Rupp <arteck@outlook.com>,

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