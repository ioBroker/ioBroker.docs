---
chapters: {"pages":{"en/adapterref/iobroker.meteoalarm/README.md":{"title":{"en":"ioBroker.meteoalarm"},"content":"en/adapterref/iobroker.meteoalarm/README.md"},"en/adapterref/iobroker.meteoalarm/docs/en/meteoalarm.md":{"title":{"en":"ioBroker.meteoalarm"},"content":"en/adapterref/iobroker.meteoalarm/docs/en/meteoalarm.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.meteoalarm/README.md
title: ioBroker.meteoalarm
hash: oh7vTLNhjQamOfztRoHd9V2vFdd/VFph59bAZxd4ZzQ=
---
![Logo](../../../en/adapterref/iobroker.meteoalarm/admin/meteoalarm.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.meteoalarm.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.meteoalarm.svg)
![Anzahl der Installationen](https://iobroker.live/badges/meteoalarm-stable.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/meteoalarm/svg-badge.svg)
![NPM](https://nodei.co/npm/iobroker.meteoalarm.png?downloads=true)

# ioBroker.meteoalarm

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## meteoalarm-Adapter für ioBroker

Dieser Adapter ruft Wetterwarnungen von <https://meteoalarm.org> ab, darunter Informationen zu Wind, Schnee, Regen, Höchst- und Tiefsttemperaturen usw. Diese Informationen sind in der jeweiligen Landessprache und für detaillierte Regionen verfügbar.

HINWEIS: Es kann zu Zeitverzögerungen zwischen dieser Website und der Website [www.meteoalarm.org](http://www.meteoalarm.org) kommen. Für die aktuellsten Informationen zu den Warnstufen, die von den teilnehmenden nationalen Wetterdiensten veröffentlicht werden, nutzen Sie bitte <https://www.meteoalarm.org> .

Der Entwickler kann nicht garantieren, dass die Warnungen rechtzeitig behandelt werden oder dass Fehler und Probleme auftreten, die dazu führen, dass Warnungen überhaupt nicht behandelt werden!

## Wie man es benutzt

Geben Sie die Position ein, für die Sie Warnungen erhalten möchten, oder klicken Sie in den Einstellungen auf die Karte. Der Adapter ermittelt selbstständig die Meteoalarm-Region(en) der Position. Wird keine Region gefunden, rufen Sie bitte <https://meteoalarm.org> auf und prüfen Sie, ob Ihr Standort auf der Karte angezeigt wird.

[Englische Beschreibung](/#/docs/adapterref/iobroker.meteoalarm/docs/en/meteoalarm.md)

[Deutsche Anleitung](https://github.com/iobroker-community-adapters/ioBroker.meteoalarm/blob/master/docs/de/meteoalarm.md)

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @jack-blackson ( <https://github.com/jack-blackson> )", der Vorversionen dieses Adapters vor V4.xx erstellt hat, nicht möglich gewesen.

Glockensymbol, entworfen von Freepik von [www.flaticon.com](http://www.flaticon.com)

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

### 5.0.0 (2026-12-17)
- (bluefox) The adapter was rewritten in TypeScript and the settings use JsonConfig now
- (bluefox) Changed: the position can be picked on a map, and the adapter determines the meteoalarm region(s) of the position by itself after saving - the button "Load geocode" is gone
- (bluefox) The states htmlToday, JSON, link, location, color, lastUpdate and notification have the roles html, json, text.url and text instead of value
- (bluefox) Removed the dependencies csv-parse, @turf/turf and @sentry/*; the Sentry plugin of js-controller is used

### 4.0.2 (2026-12-17)
- (bluefox) Fixed: a run that got no answer from meteoalarm.org kept running, and all following runs were refused with "already running" (#131). Requests time out after 30 seconds now, and a run is stopped after 4 minutes
- (bluefox) Fixed: if the feed was not available, the run did not stop and could delete the existing alarms
- (bluefox) Fixed: the geocode was not found for regions made of several areas, e.g. on the coast of Croatia (#201)
- (bluefox) Replaced the dependency bent by axios
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires admin >= 7.7.22 now

### 4.0.1 (2025-06-24)
* (mcm1957) Invalid dependency has been removed.
* (mcm1957) Dependencies have been updated.

### 4.0.0 (2025-06-06)
* (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation.
* (mcm1957) Adapter requires node.js 20, js-controller 6.0.11 and admin 7.4.10 now.
* (mcm1957) @iobroker/eslint-config has been added and linter error have been fixed.
* (mcm1957) Dependencies have been updated.

### 3.0.3 (2024-08-11)
* (jack-blackson) Updated repositories
* (jack-blackson) Small adjustments in package settings

## License
The MIT License (MIT)

Copyright (c) 2025-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2019-2024 jack-blackson <blacksonj7@gmail.com>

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