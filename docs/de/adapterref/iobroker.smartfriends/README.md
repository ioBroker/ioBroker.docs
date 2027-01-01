---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smartfriends/README.md
title: ioBroker.smartfriends
hash: 6F9SGPGnpo1vcrECahKudBaE+d+sU2tBV3Zk8GKk8T0=
---
![Logo](../../../en/adapterref/iobroker.smartfriends/admin/smartfriends.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.smartfriends.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.smartfriends.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/smartfriends-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/smartfriends-stable.svg)
![Bekannte Schwachstellen](https://snyk.io/test/github/Black-Thunder/ioBroker.smartfriends/badge.svg)
![NPM](https://nodei.co/npm/iobroker.smartfriends.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/test-and-release.yml/badge.svg)
![Reviewdog](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/code-quality.yml/badge.svg)

# ioBroker.smartfriends

## Smartfriends-Adapter für ioBroker

Dieser Adapter ermöglicht die direkte **lokale Integration** der **SmartFriends Box** (z. B. Smart Friends Box von Schellenberg, ABUS, Paulmann, STEINEL usw.) in ioBroker – **ohne die offizielle Cloud zu nutzen** .

Der Adapter stellt eine direkte Verbindung zum Gateway her, um Geräte lokal zu steuern und abzufragen.

Der Adapter überprüft die Zertifikatskette des Gateways vor der Anmeldung anhand der mitgelieferten CA. Bei Zertifikaten mit einem Subject Alternative Name (SAN) wird die konfigurierte IPv4-Adresse geprüft. Bestehende SmartFriends-Boxen ohne SAN und mit dem exakten Common Name `homeserver` funktionieren weiterhin ohne Änderungen an der Konfiguration. Dieser gemeinsame Name unterscheidet nicht zwischen einzelnen Boxen. **SSL-Fehler ignorieren** ist standardmäßig deaktiviert und schaltet die Durchsetzung beider Prüfungen ab.

## Dokumentation:

- [Englische Beschreibung](https://github.com/Black-Thunder/ioBroker.smartfriends/tree/master/docs/en/smartfriends.md)
- [Deutsche Beschreibung](https://github.com/Black-Thunder/ioBroker.smartfriends/tree/master/docs/de/smartfriends.md)

## Diskussion:

- [ioBroker-Forum](https://forum.iobroker.net/topic/83202)

## Danksagungen

Besonderer Dank und Anerkennung gebührt [LoPablo](https://github.com/LoPablo/SchellenbergApi) für das Reverse Engineering der API!

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->

### __WORK IN PROGRESS__

- (Black-Thunder) Verify the gateway TLS identity before login while supporting existing boxes with a CN-only `homeserver` certificate.
- (Black-Thunder) Use the default gateway port (4300) when omitted, preserve configured ports and reject fractional ports as in Admin.

### 2.2.0-alpha.1 (2026-12-27)

- (Black-Thunder) Process usable entries in partial gateway replies and retry synchronization when the inventory is unusable.
- (Black-Thunder) Refresh limits, units, enum options and button commands on existing states when device capabilities change.
- (Black-Thunder) Add supported devices announced by the gateway without restarting the adapter.
- (Black-Thunder) Keep device updates on the original state paths and route standalone controls to the correct device.
- (Black-Thunder) Reconnect after a gateway command timeout and fail outstanding commands so late replies cannot confirm another command.
- (Black-Thunder) Fix lost gateway messages when a network chunk contains a complete message and part of the next one.

### 2.2.0-alpha.0 (2026-12-27)

- (Black-Thunder) Isolate gateway connections so stopping an instance or changing its credentials does not disconnect other instances in compact mode.
- (Black-Thunder) Request full device lists after login, retry gateway error 72 once per session and correct calendar timestamps
- (Black-Thunder) Close failed sessions, apply reconnect delays and report a connection only after device synchronization
- (Black-Thunder) Acknowledge numeric controls only with values reported by the gateway.
- (Black-Thunder) Trigger buttons only on `true` and reset only buttons after sending.
- (Black-Thunder) Removed authentication data and raw gateway messages from debug logs

### 2.1.0 (2026-08-26)

- (Black-Thunder) Adapter requires js-controller >=7.2.2 and admin >=7.9.0 now
- (Black-Thunder) Support for the central ioBroker credentials store was added, while legacy username/password configuration remains supported for backwards compatibility
- (Black-Thunder) Automatic reconnection is now stopped when the gateway rejects the configured login parameters

### 2.0.0 (2026-06-01)

- (copilot) Adapter requires node.js >= 22 now
- (Black-Thunder) Additional irrelevant gateway messages are now ignored
- (Black-Thunder) Dependencies were updated

### 1.3.6 (2026-03-13)

- (Black-Thunder) Connection and reconnection logic to the gateway was refactored
- (Black-Thunder) Additional irrelevant gateway messages are now ignored
- (Black-Thunder) Adapter requires admin version >=7.6.20 now

## License

MIT License

Copyright (c) 2025-2026 Black-Thunder <glwars@aol.de>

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