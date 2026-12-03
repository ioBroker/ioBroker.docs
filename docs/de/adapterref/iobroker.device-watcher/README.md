---
BADGE-GitHub license: https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.device-watcher
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.device-watcher.svg
BADGE-GitHub repo size: https://img.shields.io/github/repo-size/iobroker-community-adapters/ioBroker.device-watcher
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/device-watcher/svg-badge.svg
BADGE-GitHub commit activity: https://img.shields.io/github/commit-activity/m/iobroker-community-adapters/ioBroker.device-watcher
BADGE-GitHub commits since latest release (by date): https://img.shields.io/github/commits-since/iobroker-community-adapters/ioBroker.device-watcher/latest
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/iobroker-community-adapters/ioBroker.device-watcher
BADGE-GitHub issues: https://img.shields.io/github/issues/iobroker-community-adapters/ioBroker.device-watcher
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.device-watcher.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/device-watcher-stable.svg
BADGE-Number of Installations: https://iobroker.live/badges/device-watcher-installed.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.device-watcher/workflows/Test%20and%20Release/badge.svg
BADGE-CodeQL: https://github.com/iobroker-community-adapters/ioBroker.device-watcher/actions/workflows/codeql.yml/badge.svg
chapters: {"pages":{"de/adapterref/iobroker.device-watcher/README.md":{"title":{"de":"ioBroker.device-watcher"},"content":"de/adapterref/iobroker.device-watcher/README.md"},"de/adapterref/iobroker.device-watcher/grafana.md":{"title":{"de":"ioBroker.device-watcher"},"content":"de/adapterref/iobroker.device-watcher/grafana.md"},"de/adapterref/iobroker.device-watcher/grafana_flux.md":{"title":{"de":"ioBroker.device-watcher"},"content":"de/adapterref/iobroker.device-watcher/grafana_flux.md"},"de/adapterref/iobroker.device-watcher/lovelace.md":{"title":{"de":"ioBroker.device-watcher"},"content":"de/adapterref/iobroker.device-watcher/lovelace.md"},"de/adapterref/iobroker.device-watcher/listSupportAdapter.md":{"title":{"de":"ioBroker.device-watcher"},"content":"de/adapterref/iobroker.device-watcher/listSupportAdapter.md"}}}
---
![Logo](../../admin/device-watcher.png)

# ioBroker.device-watcher

## Inhaltsverzeichnis

-   [Wie JSON Tabelle in Grafana mit InfluxQL anzeigen](/#/docs/adapterref/iobroker.device-watcher/grafana.md)
-   [Wie JSON Tabelle in Grafana mit Flux anzeigen](/#/docs/adapterref/iobroker.device-watcher/grafana_flux.md)
-   [Lovelace-UI HTML Tabelle Anzeigen](/#/docs/adapterref/iobroker.device-watcher/lovelace.md)
-   [Adapterliste - Was wird genau unterstützt](/#/docs/adapterref/iobroker.device-watcher/listSupportAdapter.md)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.15.19 (2026-11-28)
- (copilot) Fix hmiP mains-powered devices (lowBat val === null) being wrongly counted as battery devices (#716)
- (copilot) Add optional room, function and full path details to notification messages (#743)
- (copilot) Fix missing/inconsistent translations: typo key mismatch for "Add adapter name in notifications" causing untranslated label, and missing zh-cn/pl entries in lib/translations.js
- (GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help
- (Brainbug01) Fix adapter update list not being refreshed when `admin.*.info.updatesJson` changes after adapter start
- (arteck) add https://github.com/iobroker-community-adapters/ioBroker.device-watcher/issues/743
- (arteck) fix https://github.com/iobroker-community-adapters/ioBroker.device-watcher/issues/716

### 2.15.18 (2026-11-16)
- (softwarecrash) Fix false WLED offline detection by applying the configured timeout only while the connection state is false.
- (copilot) Adapter requires node.js >= 22.19.0 now
- (arteck) Dependencies have been updated
- (arteck) fix message ([main] Pending rescan detected – Schleife wird wiederholt)
- (GermanBluefox) (fix) Matter: TypeError 'endsWith' when no PowerSource battery state exists; detect BATTERY/LOWBAT under any endpoint (#733)

### 2.15.17 (2026-06-19)
- (mcm1957) Release of 2.15.16 has failed and has been restarted
- (arteck) i/o minimized
- (mcm1957) Dependencies have been updated

### 2.15.15 (2026-05-13)
* (arteck) fix adapter device mix

### 2.15.14 (2026-05-13)
* (arteck) fix high i/o

## License

MIT License

Copyright (c) 2025-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2025 Christian Behrends <mail@christian-behrends.de>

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