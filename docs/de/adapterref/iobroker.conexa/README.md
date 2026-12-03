---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.conexa/README.md
title: ioBroker.conexa
hash: m2njhv+g4Pv/xrR4kpDO5WDNjslvbjxoHmgWn4XDQak=
---
![Logo](../../../en/adapterref/iobroker.conexa/admin/conexa.png)

![GitHub Actions Test und Release](https://github.com/ChristianPeymann/ioBroker.conexa/actions/workflows/test-and-release.yml/badge.svg)
![GitHub Version](https://img.shields.io/github/package-json/v/ChristianPeymann/ioBroker.conexa)
![Lizenz](https://img.shields.io/github/license/ChristianPeymann/ioBroker.conexa)
![Testen und Release](https://github.com/ChristianPeymann/ioBroker.conexa/workflows/Test%20and%20Release/badge.svg)
![Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?style=for-the-badge&logo=paypal&logoColor=white)

# ioBroker.conexa

## Projekt unterstützen ❤️

Wenn Ihnen dieser Adapter gefällt, würde ich mich über einen kleinen Beitrag freuen!

_Gebührentransparenz: PayPal.me berechnet etwa 2,49 % + 0,35 € pro Spende. Ko-fi erhebt keine Plattformgebühr (es fallen nur die üblichen Zahlungsabwicklungsgebühren an)._

## conexa-Adapter für ioBroker

Liest Zählerstände und Tarifprofile (TAF) lokal über die M2M-HAN-Schnittstelle aus.

## Übersicht & unterstützte Hardware

Dieser Adapter liest Zählerstände und Tarifprofile (TAF) vom [Theben CONEXA 3.0 Smart Meter Gateway](https://www.theben.de/de/conexa-3-0-9070900) aus.

Er kommuniziert lokal über die M2M-HAN-Schnittstelle mit dem Gateway per HTTPS und XML. Ein Cloud-Dienst ist nicht erforderlich.

## Voraussetzungen

- Die M2M-HAN-Schnittstelle muss am CONEXA-3.0-Gateway aktiviert sein.
- Der ioBroker-Host muss das Gateway im Netzwerk erreichen können, typischerweise über HTTPS-Port 443.
- Die M2M-Benutzerdaten müssen vom Messstellenbetreiber bereitgestellt werden.

## Konfiguration

Legen Sie die Adapter-Instanz in ioBroker an oder öffnen Sie sie und konfigurieren Sie Folgendes:

- **IP-Adresse / Hostname:** Netzwerkadresse des CONEXA-3.0-Gateways.
- **Port:** HTTPS-Port für die Verbindung zum Gateway (normalerweise 443).
- **Benutzername:** M2M-Benutzername.
- **Passwort:** M2M-Passwort.
- **Abfrageintervall:** Intervall in Minuten zwischen den Anfragen an das Gateway.

## Objektstruktur & Datenpunkte

Der Adapter legt Datenpunkte unterhalb von `conexa.0` an:

- `info.*`: Verbindungsanzeige und weitere Adapterinformationen.
- `gateway.*`: Gateway-Status, die strukturierte Systemprotokolltabelle in `logTableJson`, der Zeitstempel der nächsten Abfrage sowie die Nachverfolgung der Übermittlung an den Netzbetreiber.
- `gateway.marketTransmissions.*`: Summen der Übermittlungen für Ereignis 16001, heutige Anzahl, Zeitstempel der letzten Übermittlung und JSON-Verlauf.
- `usagePoints.*`: Dynamisch erkannte Tarifprofile wie TAF-1, TAF-2 und TAF-7.
- TAF-Datenpunkte: Rohwerte, berechnete Zählerstände in Wh und kWh, Verbrauch des letzten Intervalls in `deltaWh`, mittlere Leistung in `averagePowerW` sowie Erfassungszeitstempel.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**

-->
### **WORK IN PROGRESS**

### 0.1.12 (2026-11-19)

- (ChristianPeymann) Removed old news entries from io-package.json

### 0.1.11 (2026-11-19)

- (ChristianPeymann) Prevented case-insensitive collisions between dynamic usage point IDs
- (ChristianPeymann) Updated existing dynamic object names with 11-language translations
- (ChristianPeymann) Added configurable polling interval and translated its label
- (ChristianPeymann) Translated remaining error messages and removed unused template configuration

### 0.1.10 (2026-11-18)

- (ChristianPeymann) Translated all log messages to English
- (ChristianPeymann) Added full 11-language i18n support for dynamic objects
- (ChristianPeymann) Improved documentation and separated developer manual into DEVELOPMENT.md
- (ChristianPeymann) Updated package description to English

### 0.1.9 (2026-10-26)

- (ChristianPeymann) Adjusted minimum Node.js version to 22

### 0.1.8 (2026-10-26)

- (ChristianPeymann) Fixed state roles and added missing translations for object definitions

## License

MIT License

Copyright (c) 2026 Christian Peymann <christian.peymann@ewe.net>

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