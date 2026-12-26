![Logo](admin/tradfri.png)
# ioBroker.tradfri

[![NPM version](https://img.shields.io/npm/v/iobroker.tradfri.svg)](https://www.npmjs.com/package/iobroker.tradfri)
[![Downloads](https://img.shields.io/npm/dm/iobroker.tradfri.svg)](https://www.npmjs.com/package/iobroker.tradfri)
![Number of Installations](https://iobroker.live/badges/tradfri-installed.svg)
![Number of Installations](https://iobroker.live/badges/tradfri-stable.svg)
[![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.tradfri/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.tradfri/actions/workflows/test-and-release.yml)

## Requirements
* Node.js >= 22.19
* js-controller >= 7.2.5, admin >= 8.3.5
* Trådfri gateway

## Installation
1. Install this adapter in the ioBroker admin.
1. Add an adapter instance.
1. Configure the instance by entering the IP/hostname of your gateway (or let the adapter discover it) and the security code that can be found on the label at the bottom of the gateway.

On the first start, the adapter uses the security code to create its own credentials (identity and pre-shared key) and stores them encrypted in the instance settings. Afterwards the adapter restarts and connects with these credentials. The security code stays in the settings: if the gateway no longer accepts the credentials, the adapter creates new ones with it.

## Virtual groups
Virtual groups combine lights, plugs, blinds and air purifiers that are not in the same group on the gateway. Every virtual group gets the channel `tradfri.X.VG-<ID>` with the same states as a real group. Writing a state there operates all devices of the group.

The virtual groups are managed in the tab "Virtual groups" of the instance settings: add a group, change its name and devices, or delete it. All changes are applied immediately, there is no need to save the settings.

Scripts can manage them with `sendTo` too:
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

A group state is only set if all devices of the group have the same value. If they differ, the state is deleted.

## Sending custom CoAP packets
You can send custom CoAP packets from other adapters by using `sendTo`. Example from JavaScript:
```js
sendTo("tradfri.0", "request", options, (ret) => {
	// do something with the result
});
```
The `options` object looks as follows:
```js
{
	path: string,
	method?: "get" | "post" | "put" | "delete", // optional, default = "get"
	payload?: object                            // optional, should be a JSON object
}
```
The result object `ret` looks as follows:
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
This adapter would not have been possible without the great work of @AlCalzone (https://github.com/alcalzone), who created the previous releases of this adapter.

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