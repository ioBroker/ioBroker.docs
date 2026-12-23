![Logo](admin/viessmannapi.png)

# ioBroker.viessmannapi

[![NPM version](https://img.shields.io/npm/v/iobroker.viessmannapi.svg)](https://www.npmjs.com/package/iobroker.viessmannapi)
[![Downloads](https://img.shields.io/npm/dm/iobroker.viessmannapi.svg)](https://www.npmjs.com/package/iobroker.viessmannapi)
![Number of Installations (latest)](https://iobroker.live/badges/viessmannapi-installed.svg)
![Number of Installations (stable)](https://iobroker.live/badges/viessmannapi-stable.svg)
[![Dependency Status](https://img.shields.io/david/TA2k/iobroker.viessmannapi.svg)](https://david-dm.org/TA2k/iobroker.viessmannapi)

[![NPM](https://nodei.co/npm/iobroker.viessmannapi.png?downloads=true)](https://nodei.co/npm/iobroker.viessmannapi/)

**Tests:** ![Test and Release](https://github.com/TA2k/ioBroker.viessmannapi/workflows/Test%20and%20Release/badge.svg)

## viessmannapi adapter for ioBroker

Adapter for Viessmannapi

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

**A client ID for the Viessmann API is required**
Visit https://app.developer.viessmann-climatesolutions.com/ and create a client ID with these options:

Name: iobroker

**Disable Google reCAPTCHA**

URI: http://localhost:4200/

Copy the client ID into the adapter settings

**The outside temperature can be found e.g. here:
viessmannapi.0.XXXXX.0.features.heating.sensors.temperature.outside.properties.value.value**

**Remote commands are available under
viessmannapi.0.XXXXX.0.features.heating.dhw.temperature.main.commands.setTargetTemperature.setValue**

**Compatibility list**:
https://documentation.viessmann.com/static/compatibility

**Controllers for wall-mounted or compact units**

Vitotronic 200, type HO1, HO1A, HO1B, HO1D, HO2B, HO2C
Vitotronic 200 RF, type HO1C, HO1E

**Controllers for floor-standing boilers**

Vitotronic 200, type KO1B, KO2B, KW6, KW6A, KW6B, KW1, KW2, KW4, KW5
Vitotronic 300, type KW3

**Controllers for heat pumps and hybrid units**

Vitotronic 200, type WO1A, WO1B, WO1C

**Controllers for solid fuel boilers**

Vitoligno 200-S with Ecotronic (from software version 2.03)
Vitoligno 250-S with Ecotronic (from software version 2.00)
Vitoligno 300-C with Ecotronic (from software version 2.12)
Vitoligno 300-P with Vitotronic 200 FO1
Vitoligno 300-S with Ecotronic (from software version 2.04)

**List of all data points:
https://documentation.viessmann.com/static/iot/data-points**

**Please ask questions about missing data points directly at Viessmann
https://www.viessmann-community.com/t5/The-Viessmann-API/bd-p/dev-viessmann-api**

Examples:

```
Supply temperature:
viessmannapi.0.XXXX.features.heating.circuits.0.sensors.temperature.supply.properties.value.value,

Number of burner starts:
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.starts.value

Operating hours
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.hours.value

Boiler temperature
viessmannapi.0.XXXXX.features.heating.boiler.sensors.temperature.main.properties.unit.value

Compressor active:		viessmannapi.0.xxx.0.features.heating.compressors.0.properties.active.value
Heating circuit pump active:	viessmannapi.0.xxx.0.features.heating.circuits.1.circulation.pump.properties.status.value
Hot water charging:		viessmannapi.0.xxx.0.features.heating.dhw.charging.properties.active.value
Heating mode:			viessmannapi.0.xxx.0.features.heating.circuits.1.operating.modes.active.properties.value.value
Heating program:		viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.active.properties.value.value
Temperature program normal:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.normal.properties.temperature.value
Temperature program reduced:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.reduced.properties.temperature.value
Hot water target temperature:	viessmannapi.0.xxx.0.features.heating.dhw.temperature.properties.value.value
Hot water actual temperature:	viessmannapi.0.xxx.0.features.heating.dhw.sensors.temperature.dhwCylinder.properties.value.value
Outside temperature sensor:	viessmannapi.0.xxx.0.features.heating.sensors.temperature.outside.properties.value.value
Statistics compressor starts:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.starts.value
Statistics compressor hours:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.hours.value
Temperature sensors of the heating circuits:   viessmannapi.0.xxxxxxx.0.features.heating.circuits.0.sensors.temperature.supply.properties.value.value

Primary circuit supply temperature:	viessmann.0.xxx.0.features.heating.primaryCircuit.sensors.temperature.supply.properties.value.value
Secondary circuit supply temperature:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.supply.properties.value.value
Secondary circuit return temperature:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.return.properties.value.value
?					viessmann.0.xxx.0.features.heating.sensors.temperature.return.properties.value.value

```

**Example for setting a schedule:**

```
var standard = '{"mon":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"tue":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "wed":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"thu":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "fri":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"sat":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "sun":[{"start":"00:00","end":"24:00","mode":"standard","position":0}]}'

setState("viessmannapi.0.xxxxxxx.0.features.ventilation.schedule.commands.setSchedule.setValue", JSON.parse(standard));
```

## Data point ids, installations and gateways

The ids of the devices have one of two layouts, chosen on the page "Polling" under "Data point ids":

- **Ids with gateway serial**: `viessmannapi.0.<installation>.<gateway serial>.<device>`. The ids depend only on the installation id and the gateway serial, so two gateways that both have a device `0` do not collide, and neither the order nor the number of gateways the API returns changes them.
- **Previous ids**: `viessmannapi.0.<installation>.<device>`, as in version 2.6.2 and before.
- **Automatic** (default): decided once, at the first start after the API delivered the installations (before that, nothing is created), and then stored in the instance settings; js-controller restarts the instance once after storing. An instance that already has devices at `<installation>.<device>`, or data points left of them at `<installation>.<device>.features…` / `.general…` (for example states kept because of their history settings), keeps the previous ids, a new instance uses the ids with gateway serial. Existing installations therefore keep their ids after the update without doing anything, and deleting objects later does not change the ids. The log names the layout in use at every start (`Data point ids ...`). If the settings cannot be stored, a warning is logged and the layout is detected again at the next start.

To change the layout later, select it explicitly. Switching creates the data points under the new ids; the old objects stay but are no longer updated (delete them by hand, adapt scripts and visualisations). A re-installation of the adapter starts with "Automatic" again and, without objects, chooses the ids with gateway serial: to get the old ids back, set "Previous ids" before the first start.

On the same page three lists choose what the adapter reads. They are only filled while the instance is running and logged in: first save the credentials, let the adapter start, then select.

- **Installations**: empty = all installations. Installations that are not selected are neither requested nor created; their existing data points stay untouched.
- **Gateways**: empty = with the ids with gateway serial all gateways, also those that are offline at adapter start; with the previous ids one gateway per installation, the online gateway at "Gateway number" (1 = first online gateway, as in 2.6.2). Otherwise exactly the selected gateways are read, below their serial, and "Gateway number" is not used. A gateway read by serial that is offline at adapter start is read anyway (one info line in the log); its values update once it answers, its errors are logged once until it answers again. A selected gateway that no longer exists is skipped (one info line in the log), no other gateway takes its place.
- **Gateways that keep their previous data points** (previous ids only): a selected gateway listed here keeps its devices at `viessmannapi.0.<installation>.<device>`. At most one per installation; if several are listed, the one with the lowest value `<installation>:<serial>` counts (a warning names it). While it is gone, these ids are not updated, no other gateway is written there.

Commands (`setValue`) go to the gateway the device belongs to. Each read device costs one API call per update (the free plan allows 1450 calls per day), so reading all gateways of an installation costs more calls than reading one; the device allowlist applies to the devices of all gateways. If the regular calls exceed 1450 per day, a warning at start names the number of polled devices, the interval and the calls per day.

## Reduce the number of data points

The Viessmann API delivers a lot of data points. In the instance settings their number can be reduced on the page "Data points".
All options are off by default; without them the adapter behaves as before. The paths of the remaining data points do not change.

| Setting | Effect |
| --- | --- |
| Only these features (allowlist) | Only the listed features are created and updated, e.g. `heating.dhw.*, heating.circuits.0.*` |
| Not these features (blocklist) | The listed features are not created and updated, e.g. `device.messages.*` |
| Only values and commands (no metadata) | No data points for metadata: `feature`, `gatewayId`, `deviceId`, `apiVersion`, `isEnabled`, `isReady`, `uri` per feature, `type` per property, `name` and `params` per command. Values (`properties`), `timestamp` and commands (`uri`, `isExecutable`, `setValue`) are kept |
| Do not fetch gateway events | The folder `events` is no longer fetched |
| Delete filtered data points at adapter start | At adapter start, deletes the existing objects that the settings above exclude. This also applies to the features of devices that are not in the device allowlist, and to `events`. Objects with own settings (e.g. history) are never deleted |

Notes:

- In both lists `*` is only allowed at the end: `heating.dhw.*` matches `heating.dhw` and everything below it. Without `*` the name must match exactly.
- Without the delete option, filtered data points stay with their last value and are no longer updated.
- If an option is switched off again, the adapter creates the data points again at its next start.

## Changelog
### **WORK IN PROGRESS**

- the adapter now requires admin 7.6.20 or newer.
- feat: new instances read all gateways with ids `<installation>.<gateway serial>.<device>`; existing instances keep `<installation>.<device>` (detected once and stored in the setting "Data point ids"); installations and gateways can be selected in the settings (#80, #53)
- feat: warning at start when the regular requests exceed 1450 per day
- fix: update intervals are limited to 1440 minutes; longer ones stopped the adapter at start
- fix: help texts of the installation and gateway selection are translated
- fix: empty objects in the API answer (e.g. `commands: {}`) no longer create empty channels; empty channels that already exist stay and can be deleted by hand (#132)

### 2.6.2 (2026-12-13)

- the adapter now requires Node.js 22 or newer, js-controller 6.0.11 or newer and admin 7.6.17 or newer.
- fix: errors while writing objects/states (e.g. a DB call failing, unexpected array elements) are logged with the state id and no longer crash the adapter
- fix: arrays of booleans create boolean states instead of empty channels
- fix: when an array in the API response gets shorter, becomes a single value or null, or has a null entry, the states it no longer has are set to null once instead of keeping old values
- fix: installations are fetched again on the next poll when the fetch at start failed, and the events are read then; an empty installation list is checked once an hour; info.connection is only true while installations are known (#103, #138)
- fix: a failed login is retried, at start and after a failed token refresh: temporary failures after 1, 2, 4 ... min up to hourly, logins rejected by Viessmann (wrong password, client not registered) hourly with one error line per streak; no polls while a login is pending; no token request without an authorization code (#45, #27)
- fix: with several installations, one without a gateway at gatewayIndex no longer stops the others; an invalid gatewayIndex falls back to the first gateway (#80)
- fix: after HTTP 429 all API requests pause until the limit resets; several commands in a row trigger one refresh (#138)
- fix: multi-parameter commands keep the value types of the JSON (true, "", "0815"); invalid JSON is no longer sent as {}
- fix: tokens and authorization code no longer appear in the debug log
- fix: API requests time out after 30 s; a request the API does not answer is one info line and is retried at the next poll, instead of error lines
- fix: installation and gateway states such as aggregatedStatus are refreshed about once an hour with the same ids as at start, unless the daily request budget is nearly used up (#51); devices read at start only are named in the log
- fix: one-time cleanup of disabled features keeps objects with history settings
- fix: no timers or requests are started after the adapter was stopped
- fix: commands are only sent to the Viessmann API host
- fix: setValue is acknowledged when the command was executed, never over a newer value
- fix: the refresh token is kept when a token refresh answer carries none; the token refresh interval falls back to 3500 s without a usable expires_in
- fix: a response with a single feature is now stored under the feature name and the filters apply to it; for devices that deliver exactly one feature the ids move (e.g. features.properties.value.value -> features.device.serial.properties.value.value), the old objects stay but are no longer updated (#141, #105)

### 2.6.1 (2026-12-12)

- fix: no warning on every poll when the API changes the shape of a value (#145, #146): `null` is no longer written into a channel created for a former object, a single value replaces such a channel by a state, a `common.type` that is missing or does not fit the value is corrected (`mixed` if it keeps changing)
- fix: numbers with 16-17 significant digits (e.g. `1566.1000000000001`) are no longer stored as strings
- fix: commands with a single object parameter (e.g. `setSchedule`) now send the JSON written to `setValue` as an object instead of a string; boolean parameters are no longer sent as 1/0

### 2.6.0 (2026-11-24)

- optional filters to reduce the number of objects: feature blocklist, skip metadata states, disable events, delete filtered objects
- new settings page (jsonConfig) with grouped options, help texts and tooltips

### 2.5.0 (2026-07-16)

- cleanup disabled features (e.g. unused RoomControl rooms) once and skip them server-side via skipDisabled

### 2.4.5 (2026-05-01)

- remove logbook from objects

## License

MIT License

Copyright (c) 2023-2026 TA2k <tombox2020@gmail.com>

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