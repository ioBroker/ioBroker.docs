---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-tv/README.md
title: ioBroker.philips-tv
hash: de/08ij8ahqO+2SK0DQ0DDuaS3iFc9re1YVK+grHHeI=
---
![Logo](../../../en/adapterref/iobroker.philips-tv/admin/philips-tv.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.philips-tv.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.philips-tv.svg)
![Anzahl der Installationen](https://iobroker.live/badges/philips-tv-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/philips-tv-stable.svg)
![NPM](https://nodei.co/npm/iobroker.philips-tv.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.philips-tv/workflows/Test%20and%20Release/badge.svg)

# ioBroker.philips-tv

## Philips TV-Adapter für ioBroker

Adapter zur Steuerung von Philips-Fernsehern über das Netzwerk

## Haftungsausschluss

Die Entwickler dieses Moduls stehen in keiner Verbindung zu Koninklijke Philips NV oder deren Tochtergesellschaften, Logos oder Marken und werden von diesen auch nicht unterstützt.

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @AlCalzone (<https://github.com/alcalzone>) nicht möglich gewesen, der die früheren Versionen dieses Adapters erstellt hat.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.0.0 (2026-12-16)
- (bluefox) The build toolchain was modernized: TypeScript 6, ESLint 9 with `@iobroker/eslint-config`, `@iobroker/testing` without chai
- (bluefox) The configuration dialog is responsive now and uses translation files (added Ukrainian)
- (bluefox) After submitting the PIN, the configuration dialog takes over the credentials and asks to save, so an IP address that was not saved yet is no longer lost (#446)
- (bluefox) Errors of the pairing were answered twice to the configuration dialog
- (bluefox) TVs without power state endpoint (e.g. API v1) no longer log an error on every poll, they count as on while the API answers (#433, #456)
- (bluefox) HTTP errors of the TV are logged as short message with status and URL instead of the whole response
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 0.5.4 (2024-07-29)
* (foxriver76) fixed the pairing process due to changes in json config
* (foxriver76) stability improvements

### 0.5.3 (2023-02-27)
* (foxriver76) update lib

### 0.5.2 (2022-10-26)
* (foxriver76) we renamed `customAmbilightCommand` to `currentAmbilightConfiguration` and update the state on polling (closes #431)
Please delete `customAmbilightCommand` manually

### 0.5.1 (2022-10-17)
* (foxriver76) fix `ESOCKETTIMEDOUT` on post requests

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2022 Moritz Heusinger <moritz.heusinger@gmail.com>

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