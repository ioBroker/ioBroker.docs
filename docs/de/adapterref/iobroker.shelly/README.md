---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.shelly?style=flat-square
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.shelly?label=npm%20downloads&style=flat-square
BADGE-node-lts: https://img.shields.io/node/v-lts/iobroker.shelly?style=flat-square
BADGE-Libraries.io dependency status for latest release: https://img.shields.io/librariesio/release/npm/iobroker.shelly?label=npm%20dependencies&style=flat-square
BADGE-GitHub: https://img.shields.io/github/license/iobroker-community-adapters/iobroker.shelly?style=flat-square
BADGE-GitHub repo size: https://img.shields.io/github/repo-size/iobroker-community-adapters/iobroker.shelly?logo=github&style=flat-square
BADGE-GitHub commit activity: https://img.shields.io/github/commit-activity/m/iobroker-community-adapters/iobroker.shelly?logo=github&style=flat-square
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/iobroker-community-adapters/iobroker.shelly?logo=github&style=flat-square
BADGE-GitHub issues: https://img.shields.io/github/issues/iobroker-community-adapters/iobroker.shelly?logo=github&style=flat-square
BADGE-GitHub Workflow Status: https://img.shields.io/github/actions/workflow/status/iobroker-community-adapters/iobroker.shelly/test-and-release.yml?branch=master&logo=github&style=flat-square
BADGE-Beta: https://img.shields.io/npm/v/iobroker.shelly.svg?color=red&label=beta
BADGE-Stable: https://iobroker.live/badges/shelly-stable.svg
BADGE-Installed: https://iobroker.live/badges/shelly-installed.svg
chapters: {"pages":{"de/adapterref/iobroker.shelly/README.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/README.md"},"de/adapterref/iobroker.shelly/ble-devices.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/ble-devices.md"},"de/adapterref/iobroker.shelly/protocol-coap.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/protocol-coap.md"},"de/adapterref/iobroker.shelly/protocol-mqtt.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/protocol-mqtt.md"},"de/adapterref/iobroker.shelly/restricted-login.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/restricted-login.md"},"de/adapterref/iobroker.shelly/state-changes.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/state-changes.md"},"de/adapterref/iobroker.shelly/faq.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/faq.md"},"de/adapterref/iobroker.shelly/debug.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/debug.md"},"de/adapterref/iobroker.shelly/devicemanager.md":{"title":{"de":"ioBroker.shelly"},"content":"de/adapterref/iobroker.shelly/devicemanager.md"}}}
---
![Logo](../../admin/shelly.png)

# ioBroker.shelly

This is the German documentation - [🇺🇸 English version](https://github.com/iobroker-community-adapters/ioBroker.shelly/blob/master/docs/en/README.md)

## Inhaltsverzeichnis

- [Devicemanager](/#/docs/adapterref/iobroker.shelly/devicemanager.md)
- [MQTT Protokoll](/#/docs/adapterref/iobroker.shelly/protocol-mqtt.md)
- [CoAP/CoIoT Protokoll](/#/docs/adapterref/iobroker.shelly/protocol-coap.md)
- [BLE Geräte](/#/docs/adapterref/iobroker.shelly/ble-devices.md)
- [Geschützter Login](/#/docs/adapterref/iobroker.shelly/restricted-login.md)
- [Zustandsänderungen](/#/docs/adapterref/iobroker.shelly/state-changes.md)
- [Debug](/#/docs/adapterref/iobroker.shelly/debug.md)
- [FAQ](/#/docs/adapterref/iobroker.shelly/faq.md)

## Anforderungen

1. Node.js 22 (oder neuer)
2. js-controller 7.2.2 (oder neuer)
3. Admin Adapter 8.0.11 (oder neuer)

## Geräte-Generationen

Für mehr Informationen, siehe [*unterstützte Geräte*](https://github.com/iobroker-community-adapters/ioBroker.shelly/blob/master/README.md#supported-devices).

- **Gen 1**: ESP8266 Geräte, [CoAP/CoIoT](/#/docs/adapterref/iobroker.shelly/protocol-coap.md) oder [MQTT](/#/docs/adapterref/iobroker.shelly/protocol-mqtt.md)
- **Gen 2+**: ESP32 Geräte, [MQTT](/#/docs/adapterref/iobroker.shelly/protocol-mqtt.md)

## Allgemein

Der Adapter kann über MQTT (empfohlen) oder CoAP/CoIoT mit den Geräten kommunizieren.

- Der Standard-Modus des Adapters ist MQTT (siehe [Dokumentation](/#/docs/adapterref/iobroker.shelly/protocol-mqtt.md) für mehr Informationen)
- CoAP/CoIoT ist ausschließlich mit Gen1 Geräten kompatibel!
- **Falls Gen2-Geräte integriert werden sollen, muss MQTT konfiguriert werden!**

Fragen? Schaue zuerst in die [FAQ](/#/docs/adapterref/iobroker.shelly/faq.md)!

![iobroker_general](./img/iobroker_general.png)

## Features

- Der Adapter ist in den ioBroker Device Manager integriert. Weitere Informationen in der [Devicemanager-Dokumentation](/#/docs/adapterref/iobroker.shelly/devicemanager.md).

## Einschränkungen

- Der Shelly Adapter unterstützt keine Einbindung von Shellies unter Verwendung von NAT (z.B. viele VPNS und den Shelly Range Extender)

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**

-->
### 12.3.0-alpha.2 (2026-12-27)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (mcm1957) Added: support for Shelly Nolu Bars, Floor, Hexo, Mosaic, Neonix, Ropix and Trigon Gen4 (refers to #1798)
- (Schimi1983) Fixed: invalid mDNS packets are ignored when searching for devices (refers to #1841)
- (Schimi1983) Fixed: passwords are masked in the debug log (refers to #1840)
- (Schimi1983) Fixed: MQTT devices are no longer disconnected by the online check right after they reconnected (refers to #1837)
- (Schimi1983) Changed: the log names the state if a command could not be sent because the device is offline (refers to #1837)
- (@GermanBluefox) Fixed: adapter crashed if a device disconnected while its values were being read
- (mcm1957) Added device pictures for Shelly IR Controller Gen4, Shelly Nolu (Floor, Trigon, Hexo, Mosaic, Bars) Gen4, and Inkbird IAM-T1
- (mcm1957) Added: Shelly IR Controller Gen4 (shellyirctrlg4) has been added

### 12.2.1 (2026-12-19)

- (Joylancer) Added: Added POWERSTRIP_UI LED control for Shelly Power Strip Gen 4
- (mcm1957) Added: missing components for POWERSTRIP_UI
- (Schimi1983) Fixed: CPU load for Gen 2+ reduced, WiFi AP clients no longer read all objects of instance in every poll cycle [#1823]
- (mcm1957) Fixed: night mode enable no longer overwriting brightness for POWERSTRIP_UI, PLUGS_UI and PLUGPM_UI
- (mcm1957) Fixed: color state role for POWERSTRIP_UI and PLUGS_UI LED colors

### 12.2.0 (2026-12-18)

- (mcm1957) Added: support for Gen2+ devices connected through a Shelly Range Extender
- (@GermanBluefox) Added: state `unreachable`, the inverse of `online`, added to satisfy state-detector
- (mcm1957) Added: usedReources support for js-controller 8 has been added
- (mcm1957) Added: new state `mqtt.ip` to show the IP address the device has connected from
- (mcm1957) Added: new states `ip` (real device IP) and `relayed` (true if behind a range extender)
- (mcm1957) Added: MQTT.connected state for Gen1/Gen2+ devices 
- (mcm1957) Added: dynamic AP client states (apClients.{mac}.*) have been added, updated from WiFi.ListAPClients
- (mcm1957) Added: extended device info states added: originalId, matter, provision, profile, discoverable
- (mcm1957) Added: extended WiFi states for Gen2+ devices: all WiFi.GetConfig fields (AP, station, fallback station, roaming)
- (mcm1957) Changed: online state for MQTT devices now requires both PING reachability and an active MQTT connection
- (mcm1957) Changed: `hostname` state now always includes the port
- (mcm1957) Changed: Limit timezone difference messages to one message per connection (if enabled at all)
- (mcm1957) Fixed: stale/inverted switch status after MQTT command for Shelly 1PM Gen4 and 1PM Mini Gen4 (refers to #1706)
- (Schimi1983) Fixed: event listeners of closed connections were not removed (#1735)
- (Schimi1983) Fixed: MQTT commands with QoS 1/2 failed after 65535 messages (#1736)- (hanneshoerti) Fixed HTTP polling of Gen2+ devices with authentication enabled when the request contains quoted parameters (e.g. owner/role addressing of virtual components) - the device rejected every request (#1800)
- (Schimi1983) Fixed: the new state `unreachable` stayed `true` although the device was online - it was named `unreach` there and was never updated. The old `unreach` states are removed automatically (#1802)
- (Schimi1983) Fixed: MQTT devices which connect via the same IP address (e.g. behind a range extender) no longer disturb each other
- (Schimi1983) Fixed: MQTT devices no longer stay offline after a reconnect when the old connection is closed late (#1793)
- (@GermanBluefox) Fixed: Corrected several roles so that visualizations and voice assistants recognize the devices better
- (schmi1983) Fixed: stop the CoAP listener completely when the adapter stops (#1739)
- (@GermanBluefox) Fixed: BLE button presses being reported twice when several gateways receive the same button
- (@GermanBluefox) Fixed: high CPU load / MQTT reconnect storm with many devices caused by deleteOldStates() (#1727)
- (mcm1957) dependencies have been updated

### 12.1.2 (2026-11-13)

- (mcm1957) Power units corrected for Top AC Portable EV Charger (topacportableevcharger) (#1702)

### 12.1.1 (2026-11-08)

- (mcm1957) Shelly Pro 1PM: fixed outdated switch status after Switch.Set via MQTT (refers to #1694)

## License

The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2018-2025 Thorsten Stueben <thorsten@stueben.de>,
                        Apollon77 <iobroker@fischer-ka.de> and
                        Matthias Kleine <info@haus-automatisierung.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.