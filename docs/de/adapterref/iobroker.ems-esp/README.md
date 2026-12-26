---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ems-esp/README.md
title: ioBroker.ems-esp
hash: WMF0+Fj8P+IlT4gkZKltKZZlFJ6zRpVxDSNzKB421Lk=
---
![Logo](../../../en/adapterref/iobroker.ems-esp/admin/ems-esp.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.ems-esp.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.ems-esp.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/ems-esp-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/ems-esp-stable.svg)
![NPM](https://nodei.co/npm/iobroker.ems-esp.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/tp1de/ioBroker.ems-esp/workflows/Test%20and%20Release/badge.svg)

# ioBroker.ems-esp

## Bosch/Buderus Heizsysteme mit km200/IP-inside- und/oder ems-esp-Schnittstelle

Der Adapter unterstützt eine Schnittstelle zu Heizsystemen der Bosch-Gruppe über EMS- oder EMS+-Bus. (Bosch / Buderus / Junkers / Netfit etc.).

## Der Adapter kann über API-Aufrufe mit dem Heizsystem kommunizieren. Unterstützte Gateways sind:

- km200, km200 hrv, km100, km50, HMC300 oder IP-inside (von der Bosch-Gruppe)

- Das EMS-ESP-Gateway ( <https://github.com/emsesp/EMS-ESP32> ) mit ESP32-Chip wurde mit dem Adapter getestet. Die neueste stabile Firmware-Version wurde ebenfalls für das EMS-ESP-Gateway getestet. Aktuelle Entwicklerversionen der Firmware funktionieren möglicherweise nicht stabil mit dem ioBroker-Adapter. Die Nutzung erfolgt auf eigene Gefahr.

  BITTE BEACHTEN SIE DIE REGELMÄSSIGEN ÄNDERUNGEN DER EMS\_ESP-FIRMWARE – DER ioBroker-Adapter FUNKTIONIERT MÖGLICHERWEISE NICHT MIT DIESER FIRMWARE!

- Die neuen Cloud-Gateways der Bosch-Gruppe (MX300 / EasyControl ...) werden nicht unterstützt, da sie keine LAN-API unterstützen!

Der ioBroker ems-esp-Adapter kann Daten von beiden Gateways lesen und schreiben, um alle Heizungskomponenten zu steuern. Er kann entweder für die originalen Bosch-Group-Gateways, das ems-esp-Gateway oder beide parallel verwendet werden. Alle Zustandsänderungen durch eigene Skripte oder den Objektbrowser müssen mit \`acknowledged = false\` markiert werden.

Deutsche Dokumentation: <https://github.com/tp1de/ioBroker.ems-esp/blob/main/doc/ems-esp-ds.pdf>

Englische Dokumentation: <https://github.com/tp1de/ioBroker.ems-esp/blob/main/doc/ems-esp-es.pdf>

Deutsches ioBroker-Forum: <https://forum.iobroker.net/topic/45862/neuer-adapter-ems-esp-f%C3%BCr-bosch-heizungen>

> **Ich rate dringend davon ab, Entwicklerversionen der EMS-ESP-Firmware mit diesem Adapter zu verwenden.**\
> &#x20;**Insbesondere NICHT frühe Versionen!!!!**
>
> **Ich kann nicht garantieren, dass der Adapter noch funktioniert.** **Erwarten Sie keine schnelle Reaktion von mir!**

### 7.1.1 (2026-12-22)

- KM200 letzte 12 Monate Aufzeichnungen fügen ungültige Raum-/Funktions-Enum-Mitglieder mit doppeltem Adapter-Namensraum hinzu #381
- Das Starten der Instanz löscht jetzt doppelte Enum-Einträge

### 7.1.0 (2026-12-15)

- Update für ems-esp 3.10.x

### 7.0.10 (2026-12-13)

- Update für ems-esp 3.10.x - Lesen mit API-Schlüssel ist zwingend erforderlich!
- Ich kann die Abwärtskompatibilität für Versionen <3.10.x nicht testen
- Installieren Sie diese Version nicht, wenn Ihre ems-esp-Version noch 3.9.x ist
- Der Port des Syslog-Servers wird an js-controller 8 gemeldet, der warnt, wenn ein Port doppelt verwendet wird

### 7.0.9 (2026-11-13)

- Update für ems-esp 3.10.x
- Dependabot-Updates

### 7.0.8 (2026-07-05)

- Behebung von Problemen, die vom Repository-Checker erkannt wurden

## License
MIT License

Copyright (c) 2025-2026 Thomas Petrick (tp1de) tp1de@gmx.de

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
*OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE."