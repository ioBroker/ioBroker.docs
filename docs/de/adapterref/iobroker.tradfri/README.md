---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tradfri/README.md
title: ioBroker.tradfri
hash: m466jEwrutjxluZAgXoF38i1Y3F7U4oS0Y3H/pcsdxs=
---
![Logo](../../../en/adapterref/iobroker.tradfri/admin/tradfri.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.tradfri.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.tradfri.svg)
![Anzahl der Installationen](https://iobroker.live/badges/tradfri-stable.svg)
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.tradfri/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.tradfri

## Anforderungen

- Node.js >= 22.19
- js-controller >= 7.2.5, admin >= 8.3.5
- Trådfri-Tor

## Installation

1. Installieren Sie diesen Adapter in der ioBroker-Admin-Oberfläche.
2. Fügen Sie eine Adapter-Instanz hinzu.
3. Konfigurieren Sie die Instanz, indem Sie die IP-Adresse oder den Hostnamen Ihres Gateways eingeben (oder den Adapter es erkennen lassen) sowie den Sicherheitscode, der auf dem Etikett an der Unterseite des Gateways zu finden ist.

Beim ersten Start verwendet der Adapter den Sicherheitscode, um seine eigenen Zugangsdaten (Identität und Pre-Shared-Key) zu erzeugen, und speichert diese verschlüsselt in den Instanzeinstellungen. Danach startet der Adapter neu und verbindet sich mit diesen Zugangsdaten. Der Sicherheitscode bleibt in den Einstellungen gespeichert: Akzeptiert das Gateway die Zugangsdaten nicht mehr, erzeugt der Adapter damit neue.

## Virtuelle Gruppen

Virtuelle Gruppen fassen Lampen, Steckdosen, Rollläden und Luftreiniger zusammen, die auf dem Gateway nicht in derselben Gruppe liegen. Jede virtuelle Gruppe erhält den Kanal `tradfri.X.VG-<ID>` mit denselben Datenpunkten wie eine echte Gruppe. Das Schreiben eines Datenpunkts dort steuert alle Geräte der Gruppe.

Die virtuellen Gruppen werden im Reiter "Virtuelle Gruppen" in den Instanzeinstellungen verwaltet: Sie können eine Gruppe hinzufügen, ihren Namen und ihre Geräte ändern oder sie löschen. Alle Änderungen werden sofort übernommen, ein Speichern der Einstellungen ist nicht erforderlich.

Skripte können die Gruppen ebenfalls mit `sendTo` verwalten:

```js
// Creates a virtual group and returns its ID
sendTo('tradfri.0', 'addVirtualGroup', null, ret => console.log(ret.result));
// Changes the name and/or the devices (instance IDs of the devices)
sendTo('tradfri.0', 'editVirtualGroup', { id: 1, name: 'Living room', deviceIDs: [65537, 65538] }, ret => {});
// Deletes a virtual group
sendTo('tradfri.0', 'deleteVirtualGroup', { id: 1 }, ret => {});
// Lists the groups: type "real", "virtual" or "both"
sendTo('tradfri.0', 'getGroups', { type: 'virtual' }, ret => console.log(ret.result));
// Lists the devices: type "lightbulb", "plug", "blind" or "all"
sendTo('tradfri.0', 'getDevices', { type: 'all' }, ret => console.log(ret.result));
```

Ein Gruppen-Datenpunkt wird nur gesetzt, wenn alle Geräte der Gruppe denselben Wert haben. Weichen die Werte voneinander ab, wird der Datenpunkt gelöscht.

## Senden benutzerdefinierter CoAP-Pakete

Sie können benutzerdefinierte CoAP-Pakete von anderen Adaptern senden, indem Sie `sendTo` Beispiel aus JavaScript:

```js
sendTo("tradfri.0", "request", options, (ret) => {
	// do something with the result
});
```

Der `options` Das Objekt sieht wie folgt aus:

```js
{
	path: string,
	method?: "get" | "post" | "put" | "delete", // optional, default = "get"
	payload?: object                            // optional, should be a JSON object
}
```

Das Ergebnisobjekt `ret` sieht folgendermaßen aus:

```js
{
	error: string | null,
	result: {
		code: string,            // see https://tools.ietf.org/html/rfc7252#section-12.1.2
		payload: object | Buffer
	}
}
```

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @AlCalzone (<https://github.com/alcalzone>) nicht möglich gewesen, der die früheren Versionen dieses Adapters erstellt hat.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### 4.1.1 (2026-12-16)
- (bluefox) Fixed the issues reported by the repository checker

### 4.1.0 (2026-12-16)
- (bluefox) Changes of a lightbulb or a virtual group that arrive within 50 ms are sent to the gateway together, e.g. a lightbulb that is turned on with a new color comes on in that color (#37)
- (bluefox) If a lightbulb does not apply on/off or the brightness (e.g. a single lightbulb of a virtual group), the change is sent again up to 2 times. A change made by somebody else in the meantime is not undone (#41)

### 4.0.0 (2026-12-16)
- (bluefox) The identity and the pre-shared key are stored encrypted now. Existing values are encrypted on the first start
- (bluefox) The pre-shared key is not written to the debug log anymore
- (bluefox) The warning about an unknown device type contains the device data now (#57)
- (bluefox) Fixed: a connection timeout no longer deletes the stored credentials
- (bluefox) Fixed: the transition duration of a single lightbulb was ignored (#538)
- (bluefox) The settings page is now JsonConfig. The virtual groups are managed in the device manager (tab "Virtual groups")
- (bluefox) The adapter was refactored: ESLint 9 with `@iobroker/eslint-config`, TypeScript 6, no gulp, tests with `node:assert`
- (bluefox) Removed the own process handlers for unhandled errors and `process.exit()` (compact mode)
- (bluefox) Updated all dependencies, `alcalzone-shared` was replaced by native code
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 3.1.3 (2022-04-24)
* Fix: support for Node.js 18

### 3.1.2 (2021-12-31)
* Fixed a typo preventing the adapter from controlling air purifiers

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2022 AlCalzone <d.griesel@gmx.net>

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