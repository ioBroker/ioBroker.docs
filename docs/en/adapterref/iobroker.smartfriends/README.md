![Logo](admin/smartfriends.png)

# ioBroker.smartfriends

[![NPM version](http://img.shields.io/npm/v/iobroker.smartfriends.svg)](https://www.npmjs.com/package/iobroker.smartfriends)
[![Downloads](https://img.shields.io/npm/dm/iobroker.smartfriends.svg)](https://www.npmjs.com/package/iobroker.smartfriends)
![Number of Installations (latest)](http://iobroker.live/badges/smartfriends-installed.svg)
![Number of Installations (stable)](http://iobroker.live/badges/smartfriends-stable.svg)
[![Known Vulnerabilities](https://snyk.io/test/github/Black-Thunder/ioBroker.smartfriends/badge.svg)](https://snyk.io/test/github/Black-Thunder/ioBroker.smartfriends)

[![NPM](https://nodei.co/npm/iobroker.smartfriends.png?downloads=true)](https://nodei.co/npm/iobroker.smartfriends/)

[![Test and Release](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/test-and-release.yml) [![Reviewdog](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/code-quality.yml/badge.svg)](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/code-quality.yml)

## smartfriends adapter for ioBroker

This adapter enables a direct **local integration** of the **SmartFriends Box** (e.g. Smart Friends Box by Schellenberg, ABUS, Paulmann, STEINEL, etc.) into ioBroker – **without using the official cloud**.

The adapter establishes a direct connection to the gateway to control and query devices locally.

The adapter verifies the gateway certificate chain against the bundled CA before login. It checks the configured IPv4 address for certificates with a Subject Alternative Name (SAN). Existing SmartFriends boxes with no SAN and the exact common name `homeserver` continue to work without configuration changes. This shared name does not distinguish individual boxes. **Ignore SSL errors** is off by default and disables enforcement of both checks.

## Documentation:

- [English description](https://github.com/Black-Thunder/ioBroker.smartfriends/tree/master/docs/en/smartfriends.md)
- [Deutsche Beschreibung](https://github.com/Black-Thunder/ioBroker.smartfriends/tree/master/docs/de/smartfriends.md)

## Discussion:

- [ioBroker Forum](https://forum.iobroker.net/topic/83202)

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->
### 2.2.0-alpha.2 (2026-12-28)

- (Black-Thunder) Show validated technical identifiers, option mappings and skip reasons even for unfamiliar devices in debug logs.
- (Black-Thunder) Count all distinct masters, explain gateway response codes and reduce repeated discovery and keepalive logs.
- (Black-Thunder) Add device discovery and mapping diagnostics with debug traces for known buttons and their numeric command codes, excluding device names and live state values.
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

## Acknowledgements

Special thanks und credits to [LoPablo](https://github.com/LoPablo/SchellenbergApi) for reverse engineering the API!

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