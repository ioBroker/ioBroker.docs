<img src="admin/zwavews.png" width="200" />

# ioBroker.zwavews

[![NPM version](https://img.shields.io/npm/v/iobroker.zwavews.svg)](https://www.npmjs.com/package/iobroker.zwavews)
[![Downloads](https://img.shields.io/npm/dm/iobroker.zwavews.svg)](https://www.npmjs.com/package/iobroker.zwavews)
![Number of Installations](https://iobroker.live/badges/zwavews-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/zwavews-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.zwavews.png?downloads=true)](https://nodei.co/npm/iobroker.zwavews/)

**Tests:**  
![Test and Release](https://github.com/arteck/ioBroker.zwavews/workflows/Test%20and%20Release/badge.svg)
![CodeQL](https://github.com/arteck/ioBroker.zwavews/actions/workflows/codeql.yml/badge.svg?branch=main)

## zwave-WS adapter for ioBroker

The `zwavews` adapter connects a [`zwave-js-ui`](https://zwave-js.github.io/zwave-js-ui/#/) to ioBroker and creates corresponding data points for devices, values, and statuses. This allows Z-Wave devices to be conveniently used in visualizations, logic, and automations.

The adapter runs [ioBroker.type-detector](https://github.com/ioBroker/ioBroker.type-detector) on supported value states separately for each Z-Wave endpoint. Detected types are stored on the device object in `native.typeDetector`, with endpoint-specific results in `native.typeDetectorEndpoints`. `native.commandClasses` lists command classes represented by node values without storing those values. Detection is refreshed after node initialization and value-add, value-remove or metadata events. Its status is recorded in `native.typeDetectorStatus`: `ok`, `no-values`, `stale` (incomplete or conflicting information), `read-error`, or `error`. Stale or failed results must not be assumed current.

Existing state roles are not changed by detection; a known role can be inferred temporarily for detection when a state has the generic `state` role. New states receive roles derived from the available metadata. A previously created `button.stop.blind` role on a `restorePrevious` value is incorrect and is logged as a warning, but is not changed automatically. Classification is heuristic: in particular, shutter direction and level scaling require device-specific verification.

New value states are writable only when the device metadata permits it; an explicitly read-only value supported by type detection also corrects an existing matching state's write permission without changing its role. Metadata arriving after an incomplete value event fills the initial state properties only if they have not been edited. Conflicting stored metadata is retained and marks detection as stale.

### Features
* **Real-time communication**: Instantly receives updates of device values and statuses via WebSocket.
* **Auto-Discovery**: Automatically creates and updates the device and state structure in ioBroker from the `zwave-js-ui` nodes.
* **Device Management**: View battery levels, connection status, and detailed device metrics right from the ioBroker interface.
* **Firmware Updates**: Observe firmware update progress directly via the adapter's logs and states.
* **State Control**: Send commands and update values natively through the ioBroker object tree.
* **Support for WebSocket**: You can connect to `zwave-js-ui` using WebSocket.

## Adapter Documentation

It is necessary to install zwave-js-ui (it is possible to migrate the zwave2 Devices to zwave-js-ui. Copy json cache file from /opt/iobroker/iobroker-data/zwave2/ into Z-Wave JS UI's store directory. then start zwave-js-ui) and activate WS communication. <br>
Switching from the zwave2 adapter is easy because all information is stored on the coordinator. <br>
You only need to wake up the battery-powered devices once so that zwave-js-ui can read them again or migrate it from zwave2. <br>

<img width="1444" height="740" alt="grafik" src="https://github.com/user-attachments/assets/876a81d3-04ab-43c6-914e-86772d0188e1" />
<p></p>

Activate WS Server Settings in `zwave-js-ui` we use the Home Assistant Settings for this:

<img width="1887" height="479" alt="grafik" src="https://github.com/user-attachments/assets/6ed8cf36-2d91-435f-91d7-86e430bb0c6c" />

## Inclusion of new devices

1. Choose the security in `info.inclusion_security` (optional). The choice applies to one inclusion and then goes back to `default`. An unknown value, or a change while an inclusion is open, is not accepted: the previous choice is written back.

| Value | Strategy |
| --- | --- |
| `default` | S2 if the device supports it, S0 only for devices that need it (e.g. door locks), otherwise unencrypted |
| `s2` | S2 if the device supports it, otherwise unencrypted (a device without S2 is not included with S0) |
| `s0` | S0 if the device supports it, also for a device with S2, otherwise unencrypted |
| `insecure` | unencrypted |

2. Set `info.inclusion` to `true` and put the device into inclusion mode.
3. If the device asks for its PIN, write the first 5 digits of its DSK to `info.inclusion_pin`.

`info.inclusion_message` tells what happens in plain text. `info.inclusion_state` has the same as JSON with fixed values for scripts and user interfaces:

| Field | Values |
| --- | --- |
| `v` | version of this format: 1 |
| `step` | `idle`, `open` (devices can join), `securing` (a device was found, keys are exchanged), `pin` (Z-Wave JS waits for the PIN). The next inclusion can start at `idle`, also while a device is still being interviewed |
| `security` | choice of the current or last inclusion |
| `endsAt` | end of the open inclusion (ms), 0 = no countdown (`open` with 0: opened outside this adapter, or left open by a lost connection and being closed) |
| `dsk` | at `pin`: the DSK without its first 5 digits |
| `end` | how the last start or inclusion ended: `none` (still running, or a device was found), `stopped`, `timeout`, `aborted`, `failed`, `refused`, `disconnected` |
| `endReason` | with `refused`: `busy`, `sending_off` (`info.sendMessageAllowed`), `not_connected`, `error` |
| `devices` | the last 10 devices, newest first |

| Field of a device | Values |
| --- | --- |
| `node`, `id` | node number and object id, e.g. 12 and `nodeID_012` |
| `step` | `found`, `secured` (joined), `reading` (interview), `ready` (interview done, objects created), `failed`. If the last interview attempt fails while the adapter is not connected, the device stays at `reading` until Z-Wave JS interviews it again |
| `chosen` | the choice it was included with (`default` if it is not known, e.g. included by another controller) |
| `security` | `s2_access`, `s2_auth`, `s2_unauth`, `s0`, `none`, empty = not known yet |
| `securityError` | empty, or why the key exchange failed: `cancelled`, `no_keys`, `no_callbacks`, `timeout`, `wrong_parameters`, `device_cancelled`, `wrong_pin`, `wrong_level`, `s0_downgrade`, `unknown` |
| `error` | at `failed`: `not_secured` (Z-Wave JS does not interview a device after a failed S2 key exchange: exclude it and include it again), `not_reachable`, `attempts` (all interview attempts failed), `disconnected` |
| `foundAt`, `joinedAt`, `doneAt` | time in ms, 0 = not yet |

## Removal of devices

Two commands remove a device from the Z-Wave network, for scripts and user interfaces:

```js
sendTo('zwavews.0', 'startRemoval', { node: 13, mode: 'button' }, answer => log(JSON.stringify(answer)));
sendTo('zwavews.0', 'stopRemoval', {}, answer => log(JSON.stringify(answer)));
```

| `mode` | What happens |
| --- | --- |
| `button` | Z-Wave JS waits for a device to be put into exclusion mode (usually a press on its button), for 120 seconds. **Any** device that is put into exclusion mode leaves the network, also a different one than `node` |
| `gone` | for a device that is broken or lost: Z-Wave JS removes it from the controller if it does not answer. Do not use it for a battery device that still works: it sleeps and does not answer either. `stopRemoval` cannot stop it |

If Z-Wave JS does not know the node any more, both modes only delete its leftover objects.

The answer comes within 5 seconds: `{ ok: true }` (started or stopped, the result follows in `info.removal_state`) or `{ ok: false, error }` (nothing started, `info.removal_state` is unchanged):

| `error` | Reason |
| --- | --- |
| `busy` | an inclusion or another removal is running, or Z-Wave JS is busy. While a removal is running, an inclusion is refused as `busy` too. For `stopRemoval`: a removal with mode `gone` is running |
| `sending_off` | `info.sendMessageAllowed` is off (does not apply to `stopRemoval`) |
| `not_connected` | no connection to Z-Wave JS |
| `controller` | the node is the controller itself |
| `bad_request` | `node` or `mode` is missing or wrong |
| `error` | Z-Wave JS refused, or did not answer in time |

`info.removal_state` has the running or last removal as JSON with fixed values:

| Field | Values |
| --- | --- |
| `v` | version of this format: 1 |
| `step` | `idle`, `open` (mode `button`: Z-Wave JS waits for a device), `removing` (mode `gone`: running) |
| `node`, `mode` | from the command |
| `startedAt`, `endsAt` | time in ms; `endsAt` is 0 when no exclusion is open |
| `end` | how it ended: `none` (still running, or never started), `removed` (the node is out, its objects are deleted), `other` (another node left the network: its objects are kept, marked as deleted, with status `dead`), `answers` (mode `gone`: the device still answers), `not_failed` (mode `gone`: the controller does not list the device as failed), `nothing` (Z-Wave JS ended the exclusion without removing a node: usually the device belongs to another network, or another program stopped the exclusion), `stopped`, `timeout`, `disconnected` (connection lost or adapter restarted: start it again to find out if the node is out), `failed` |
| `removed`, `removedId`, `removedName` | the node that left the network: number, object id and its name before that; 0 and empty if none did |

## Changelog
### **WORK IN PROGRESS**
* (DutchmanNL) add the removal of a device from the Z-Wave network (commands `startRemoval` and `stopRemoval`, state `info.removal_state`), see [Removal of devices](#removal-of-devices)
* (DutchmanNL) fix "node removed" event (read the fields Z-Wave JS sends): a node that left the network is marked as deleted again, with status `dead`

### 2.0.1 (2026-12-26)
* (DutchmanNL) add a security choice for the next inclusion (`info.inclusion_security`: default, S2, S0, unencrypted) and the state of the inclusion and its devices as JSON with fixed values (`info.inclusion_state`)

### 2.0.0 (2026-12-25)
* (arteck) add typeDetector functions

### 1.2.1 (2026-12-23)
* (DutchmanNL) add inclusion of new devices: switch `info.inclusion` (open for 240 seconds, then closes itself; a refused stop is repeated; one the adapter opened is closed at once if it is still open after a lost connection or an adapter restart, end time in `info.inclusion_deadline`), countdown `info.inclusion_timeout`, messages `info.inclusion_message` (opened, closed, security classes, PIN, device joined, interview), S2 PIN via `info.inclusion_pin` (cleared at adapter start); security classes and PIN are answered only for an inclusion the adapter opened
* (DutchmanNL) fix "node added", "grant security classes" and "validate dsk and enter pin" events (read the fields Z-Wave JS sends); create `info.inclusion_status` and `info.exclusion_status`
* (DutchmanNL) fix: a reconnect to Z-Wave JS no longer fakes key presses or scene events: stateless values (metadata `stateful: false`: Central Scene keys, Scene Activation, the Basic and Multilevel Switch event) are created but no longer written with their fallback (0 = KeyPressed, scene 1); only a value notification writes them

### 1.2.0 (2026-11-15)
* (arteck) fix https://github.com/arteck/ioBroker.zwavews/issues/123
* (arteck) fix eventData

### 1.1.0 (2026-08-20)
* (arteck) fix reconnect ws
* (arteck) add re-interview button
* (arteck) fix admin

## License

MIT License

Copyright (c) 2026 Arthur Rupp <arteck@outlook.com>,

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