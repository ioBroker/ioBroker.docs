![Logo](admin/judo.png)

# ioBroker.judoisoft

=================

![Number of Installations](http://iobroker.live/badges/judoisoft-installed.svg) ![Number of Installations](http://iobroker.live/badges/judoisoft-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.judoisoft.svg)](https://www.npmjs.com/package/iobroker.judoisoft)
[![Downloads](https://img.shields.io/npm/dm/iobroker.judoisoft.svg)](https://www.npmjs.com/package/iobroker.judoisoft)

[![NPM](https://nodei.co/npm/iobroker.judoisoft.png?downloads=true)](https://nodei.co/npm/iobroker.judoisoft/)

## judoisoft Adapter for ioBroker

A small excerpt just of the command options:

![möglichkeiten](https://github.com/arteck/iobroker.judoisoft/blob/master/doku/datenpunkte.png)

### Configure devices

On the first start after an upgrade, the adapter imports the existing settings into Device Manager as **Default device**. Edit that device in Device Manager. Its states use their existing IDs, such as `judoisoft.0.Date` in REST API mode.

With the instance running, open the adapter settings to access Device Manager. Choose **Add device** and set a stable device ID, such as `workshop`, to create objects like `judoisoft.0.workshop.Date`. Device Manager requires ioBroker Admin 7.8.20 or newer.

Each device has its own polling interval and credentials. For a local device, enter its IP address or host name. Enable **REST API** for the new JUDO connectivity module, which uses Basic Auth at `http://<ip>/api/rest/...` and defaults to `admin` / `Connectivity`. For cloud devices, enable **Cloud login** and enter the zero-based device index in your cloud account. Cloud login takes precedence when both options are enabled.

`judoisoft.0.info.connection` follows the default device when configured. Otherwise, it reports whether any device is connected. Each additional device reports its own connection at `judoisoft.0.<device>.info.connection`.

### Advanced Read (experimental)

In Device Manager, enable **Advanced Read (experimental)** for a device in REST API mode to poll additional telemetry. The option is off by default and uses the connectivity module's undocumented interface. The available values depend on the device type:

- **Valve position** (`WaterStopStatus` and `WaterStop`) and **battery capacity** in percent (`Battery`) are available for i-soft safe / SAFE+ (`0x33`, `0x56`, `0x57`) and i-soft K SAFE+ (`0x42`, `0x51`, `0x67`).
- **Regeneration status and total count** (`RegenerationActive` and `RegenerationCount`) are available for those six types plus SOFTwell KP (`0x62`) and types `0x32`, `0x53`, `0x6C`, `0x43`, `0x50`, `0x54`, `0x37`, `0x55`, `0x4E`, and `0x4F`.
- **Hours until maintenance** (`MaintenanceHours`) are available for all the types listed above and i-dos eco (`0x41`).

The `AdvancedRead` channel contains expert states for the raw payloads supported by the device.

The response formats are experimental. A failed read or a response of an unexpected length leaves the corresponding values as they were. An HTTP 401, 403 or 404 suspends advanced reads for the entire adapter instance until it restarts.

### MCP and agent help

The adapter advertises `common.supportedMessages.help`. Agents such as pi-agent can use `adapter_help` to discover the
state paths, telemetry, and controls for each configured device. Scripts can query the same help over the
ioBroker message bus. Replace `judoisoft.0` with the instance you want to query.

```javascript
sendTo('judoisoft.0', 'help', {}, response => log(response.help));
```

The read-only reply contains a `help` string and a `commands` array with `{ command: 'help', write: false }`.
Device controls use state writes with `ack: false`.

## Changelog
### 1.2.0 (2026-12-11)

- Add opt-in experimental REST polling of valve position, regeneration, maintenance hours and battery for i-soft safe / SAFE+ and i-soft K SAFE+, regeneration and maintenance hours for SOFTwell KP (`0x62`) and other supported types, and maintenance hours for i-dos eco (`0x41`). (#217)
- Manage multiple JUDO devices in one instance through ioBroker Device Manager. Each device has its own cloud, local, or REST API connection settings and polling interval.
- Import existing settings automatically as an editable default device. It keeps root-level IDs such as `judoisoft.0.Date`. Additional devices use IDs such as `judoisoft.0.workshop.Date`.
- Require ioBroker Admin 7.8.20 or newer.

### 1.1.7 (2026-09-09)
- try fix release
- Add Node.js 26 to CI test matrix - #218

### 1.1.6 (2026-09-09)
- fix #216

### 1.1.5 (2026-09-04)
- fix release

### 1.1.4 (2026-09-04)

- Add device selection for cloud connection - #194
- Fix issues detected by repository checker
- Derive `info.connection` from the active mode (local REST vs cloud) - #212
- Cloud login takes precedence over REST API when both are enabled

### Older entries
See CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2018-2026 Arthur Rupp arteck@outlook.com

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