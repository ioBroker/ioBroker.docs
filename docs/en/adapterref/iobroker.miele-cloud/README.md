---
BADGE-Test and Release: https://github.com/bueste/ioBroker.miele-cloud/workflows/Test%20and%20Release/badge.svg
---
<img src="admin/miele-cloud.svg" alt="Logo" width="150">

# ioBroker.miele-cloud

**Tests:** ![Test and Release](https://github.com/bueste/ioBroker.miele-cloud/workflows/Test%20and%20Release/badge.svg)

## miele-cloud adapter for ioBroker

Connects Miele@home appliances ([miele.com](https://www.miele.com)) to ioBroker through the official
[Miele 3rd Party API](https://developer.miele.com): status, temperatures, doors, programs and remote control.

German documentation: [doc/de/README.md](https://github.com/bueste/ioBroker.miele-cloud/blob/main/doc/de/README.md)

## Features

- Updates are pushed by Miele (server-sent events), nothing is polled
- Login in the browser (OAuth2 authorization code flow). The adapter never sees or stores your Miele password
- The login survives restarts, the access token is refreshed automatically
- Every interruption of the connection is logged with its cause and duration
- Only the states and commands an appliance really offers are created
- Previous and new Miele login service, chosen by the country of your account

## Requirements

- Node.js 22 or newer, js-controller 6.0.11 or newer, admin 7.6.20 or newer
- A Miele account with the appliances connected in the Miele app
- Your own application registered at [developer.miele.com](https://developer.miele.com) (client ID and client secret)

## Setup

1. Register an application at [developer.miele.com](https://developer.miele.com) and note client ID and client secret.
2. Create an instance, enter both values and the country of your Miele account, and save.
3. Press **Sign in at Miele**. On the Miele page choose your country, sign in and confirm the access.
4. Miele sends the browser back to ioBroker, a confirmation appears. Done.

The settings page shows whether the adapter is signed in and until when.

| Setting | Meaning |
|---|---|
| Client ID / Client secret | of your Miele application. The secret is stored encrypted |
| Country of the Miele account | decides which login service is used |
| Language of the texts | language of status, program and type texts |
| Login service | `Automatic` uses the new service in the countries Miele lists for it, otherwise the previous one |

The way back to ioBroker is `<address of admin>/oauth2_callbacks/miele-cloud.<instance>/`. The adapter only
accepts the answer to a login it started itself, within 30 minutes.

### If the login is not finished automatically

Tick **The login is not finished automatically**, press **Open login page (manual)** and sign in. The browser then
shows an error page at `http://localhost`, which is normal. Copy its complete address, paste it into
**Address after the login** and press **Finish login**.

### Coming from mielecloudservice

**Copy client ID from mielecloudservice** takes over the client ID. The client secret has to be entered once more:
ioBroker protects it, other adapters cannot read it. The state names differ, see the table in the
[German documentation](https://github.com/bueste/ioBroker.miele-cloud/blob/main/doc/de/README.md#umstieg-von-mielecloudservice).

## Objects

One device per appliance, named like in the Miele app. States without a value are only created once the appliance
reports one.

| Channel | States |
|---|---|
| `info` | name, type, model, serial number, module and firmware, `reachable`, `unreachable` |
| `status` | `code`, `text`, `working`, remote control flags, light, ventilation step, spin speed, drying step, battery |
| `signals` | `door`, `failure`, `info` |
| `program` | `id`, `name`, `type`, `typeText`, `phase`, `phaseText` (not for fridges, freezers and wine units) |
| `time` | `remaining`, `elapsed`, `startIn` (minutes), `estimatedEnd` |
| `temperature` | `zone1`…, `targetZone1`…, `coreZone1`…, `coreTargetZone1`… |
| `consumption` | water, energy and forecasts |
| `plates` | hob plates |
| `control` | writable states, see below |

`info.connection` of the instance is `true` while the event stream is open.

## Control

Which commands are possible depends on the appliance and on its current situation, many need remote control or
MobileStart to be enabled on the appliance. `control.availableActions` shows what Miele accepts at the moment,
`control.lastResult` the outcome of the last command.

| State | Command |
|---|---|
| `start`, `stop`, `pause` | buttons |
| `power`, `light`, `ambientLight` | on / off |
| `superCooling`, `superFreezing` | on / off |
| `targetTemperatureZone1`… | °C, with the limits of the appliance |
| `ventilationStep`, `mode` | number |
| `startTime` | delayed start as `HH:MM` |
| `program` | starts a program; the list appears once the appliance is switched on |
| `name` | renames the appliance |
| `command` | any [action](https://developer.miele.com/docs/swagger) as JSON, e.g. `{"processAction": 1}` |
| `programRequest` | program with parameters as JSON, e.g. `{"programId": 6}` |

## Troubleshooting

| Log message | Meaning |
|---|---|
| `Not signed in at Miele yet` | Press **Sign in at Miele** in the instance settings |
| `Connection to Miele lost after … Cause: …` | The cause follows in plain text, the adapter reconnects by itself |
| `HTTP 503, service unavailable or request limit reached` | Miele limits parallel connections. Do not run several adapters with the same application |
| `Miele rejected the stored login` | Sign in again |

## Disclaimer

Miele and Miele@home are trademarks of Miele & Cie. KG. This project is not affiliated with, endorsed or supported
by Miele. It uses the public 3rd Party API under the terms Miele sets for it. The Miele logo is used with permission.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.3 (2026-12-09)
* (Stefan Bühler) new state `info.unreachable` (role `indicator.maintenance.unreach`, inverse of `info.reachable`) so that the type detector recognises the appliances; object IDs are restricted to letters, digits, `_` and `-`

### 0.1.2 (2026-12-02)
* (Stefan Bühler) the German documentation is shown in admin, the product name is no longer translated

### 0.1.1 (2026-11-29)
* (Stefan Bühler) object names are translated into all ioBroker languages

### 0.1.0 (2026-11-29)
* (Stefan Bühler) first release: status, temperatures, doors, programs and control of Miele@home appliances
* (Stefan Bühler) login with one click, Miele sends the browser back to ioBroker; copying the address is the fallback
* (Stefan Bühler) every interruption of the connection is logged with its cause
* (Stefan Bühler) the settings page shows the login state and can take over the client ID of mielecloudservice
* (Stefan Bühler) switches stay up to date after a restart and do not flicker after a command; a login is only given up after repeated rejections

## License
MIT License

Copyright (c) 2026 Stefan Bühler <iobroker@mailcarrier.ch>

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