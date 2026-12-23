![Logo](admin/espresense.png)
# ioBroker.espresense

[![NPM version](https://img.shields.io/npm/v/iobroker.espresense.svg)](https://www.npmjs.com/package/iobroker.espresense)
[![Downloads](https://img.shields.io/npm/dm/iobroker.espresense.svg)](https://www.npmjs.com/package/iobroker.espresense)
![Number of Installations](https://iobroker.live/badges/espresense-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/espresense-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.espresense.png?downloads=true)](https://nodei.co/npm/iobroker.espresense/)

**Tests:** ![Test and Release](https://github.com/ticaki/ioBroker.espresense/workflows/Test%20and%20Release/badge.svg)

## ESPresense adapter for ioBroker

This adapter connects ioBroker to [ESPresense](https://espresense.com). ESPresense is firmware for ESP32 boards
("nodes"): each node scans for Bluetooth Low Energy (BLE) devices such as phones, watches and beacons, estimates
their distance from the signal strength (RSSI), and publishes the results via MQTT.

The adapter:

- receives the ESPresense MQTT data (`espresense/rooms/#`, `espresense/devices/#`, `espresense/settings/#`),
  either through its own built-in MQTT broker or as a client of an external broker,
- creates states for nodes (rooms), devices and per-device ESPresense settings,
- decides which room each device is in (nearest node, with hysteresis),
- optionally tracks "coming home" / "leaving" via an entry node and a door contact,
- calculates an x/y(/z) position from the distances to several nodes,
- exposes ESPresense node settings as writable states (also for all nodes at once) and helps with calibration.

German-language support thread: https://forum.iobroker.net/topic/71189/test-adapter-espresense
Bugs and feature requests: [GitHub issues](https://github.com/ticaki/ioBroker.espresense/issues)

## Contents

- [Requirements](#requirements)
- [Setup](#setup)
- [Configuration](#configuration)
- [Room assignment](#room-assignment)
- [Coming home](#coming-home)
- [Position](#position)
- [Calibration](#calibration)
- [iPhones and other Apple devices](#iphones-and-other-apple-devices)
- [States](#states)
- [Troubleshooting / FAQ](#troubleshooting--faq)

## Requirements

- Node.js >= 22.19, js-controller >= 6.0.11, admin >= 7.6.20
- At least one ESP32 node running the [ESPresense firmware](https://espresense.com/firmware/) **v5 or newer** (tested with
  v5.0.1). Older nodes still report data, but settings, calibration and inputs/outputs follow the v5 API; the adapter logs
  a warning for nodes with an older firmware.
  For room detection, one node per room is the usual setup; for a position you need at least 3 nodes.
- An MQTT broker: the one built into this adapter or an existing one (Mosquitto, the ioBroker MQTT adapter, ...).

## Setup

1. Install the adapter and open the instance configuration.
2. Choose the MQTT mode:
   - **Built-in broker:** enable *Start own mqtt server*, choose a free port (1024–49151, default 1883) and set a
     user name and password. In the web UI of every ESPresense node (section MQTT) enter the **IP address of the
     ioBroker host**, this port, user name and password. The adapter itself connects to its broker via `127.0.0.1`.
     The broker is a complete MQTT 3.1/3.1.1 broker, but the adapter only processes `espresense/...` topics.
   - **External broker:** leave *Start own mqtt server* off and enter IP, port, user name and password of your
     broker. Point the ESPresense nodes to the same broker.
3. Save. After a few seconds the nodes appear below `espresense.0.rooms.*` and all BLE devices the nodes hear
   appear below `espresense.0.devices.*`.
4. Select the devices you actually want to track (see [Device selection](#device-selection)) — otherwise every
   phone, TV and headset of your neighbourhood is created as a device.
5. Optional: configure [coming home](#coming-home), enter the node coordinates for [positions](#position) and
   [calibrate](#calibration) your devices.

Tip: it is good practice to enroll/name the devices you care about in ESPresense and to limit what the nodes report
(ESPresense `include`/`exclude`/`query` settings). This reduces network traffic and load.

## Configuration

### MQTT and general

| Option | Default | Description |
|---|---|---|
| Start own mqtt server (`MQTTUseServer`) | off | Start the built-in MQTT broker. The nodes have to use the ioBroker IP as MQTT server. |
| Server ip of external mqtt server (`MQTTServerIp`) | – | Only for an external broker (disabled when the built-in broker is used). |
| Port (`MQTTServerPort`) | 1883 | Port of the built-in broker (must be free on the ioBroker host) or of the external broker. |
| User name / Password | – | Credentials of the built-in broker (enter the same in ESPresense) or of the external broker. |
| Time after a device is displayed as absent (`unseenTime`) | 20 s | Device states that have not been updated for this long are reset (e.g. `presense` → `false`, distances → `-1`). It also limits how old a distance may be to be used for the position, and the room assignment uses max(unseenTime, 30 s) as its staleness limit. |
| MQTT handle interval (`MQTTHandleInterval`) | 10 s | Incoming messages are collected for this many seconds; per topic only the newest message is processed. This greatly reduces system load with many devices/nodes but delays updates by up to this time. `0` = process every message immediately. |
| retained (`retainGlobal`) | off | Setting commands sent to the nodes (`.../set`) are published retained, so nodes (also new ones) get them again after a restart. Only settings you actually write are stored retained. Commands (`restart`, `update`, `enroll`, `cancelEnroll`) and switch states (`output_<n>`, `led_<n>`) are never retained. Retained `/set` messages already on the broker are **not** cleared by the adapter: an empty retained message is delivered to the nodes and would reset that setting (or restart the node). Clear them with an MQTT tool if needed. |

### Room assignment

| Option | Default | Description |
|---|---|---|
| Hysteresis (`roomHysteresis`) | 20 % | Another room must be this much closer **and** at least 0.3 m closer before the device changes rooms (0–90 %). |
| Minimum time before switching rooms (`roomMinDwell`) | 5 s | The closer room has to stay clearly closer for this long before the switch happens (0–300 s). |

See [Room assignment](#room-assignment).

### Coming home

| Option | Default | Description |
|---|---|---|
| Entry room (`entryRoom`) | empty | Node name at the entrance (e.g. the node next to the front door). Default for all devices; can be overridden per device in the device table. Empty = feature off. |
| Door contact (`doorSensorId`) | empty | Optional state of the front door contact. |
| Away after not seen inside (`presenceLeaveTimeout`) | 15 min | A device that was home and vanished inside (not via the entry) is marked away after this time. |
| Door check window (`presenceDoorWindow`) | 120 s | After the door closed: time in which the device has to show up in another room to stay home. |
| Home without entry detection after (`presenceFallback`) | 10 min | Safety net: a device seen inside without interruption this long counts as home, even if the entry node missed it. |

See [Coming home](#coming-home).

### Node tuning

| Option | Default | Description |
|---|---|---|
| Profile for all ESPresense nodes (`nodeTuning`) | not managed | Sends report rate and RSSI smoothing to **all** nodes on adapter start, retained on `espresense/rooms/*/<key>/set` so rebooting and new nodes get it too. Profiles: *Firmware default* (`skip_ms` 5000 / `rssi_window_ms` 15000 / `skip_distance` 0.5 — clears the values set by the adapter), *Balanced* (3000 / 8000 / 0.5), *Fast* (2000 / 5000 / 0.3, about 2.5x more MQTT messages), *Custom*. |
| `nodeSkipMs`, `nodeRssiWindowMs`, `nodeSkipDistance` | 3000 / 8000 / 0.5 | Values for the *Custom* profile |

How fast positions and rooms react depends mostly on the nodes: they smooth the RSSI over `rssi_window_ms` and report a
device at most every `skip_ms` (earlier if it moved more than `skip_distance`). With firmware defaults a move takes
roughly 30 s to show up; *Balanced* or *Fast* is noticeably quicker. iPhones decide themselves how often they transmit
(less often when locked and at rest). While a profile is active, values written to `global.skip_ms`,
`global.rssi_window_ms` and `global.skip_distance` are overwritten on the next adapter start.

### Device selection

The *Devices* section contains a drop-down with all devices seen during the last 5 minutes, plus the buttons
*Add device* / *Remove device*, and a table of the selected devices:

| Column | Description |
|---|---|
| id | ESPresense device id (read-only), e.g. `phone:tim`, `irk:...`, `iBeacon:...` or a MAC address |
| name | Display name used for the device object |
| entryRoom | Optional per-device entry room (node name); overrides the global entry room |

Save the configuration after adding/removing devices. **As soon as at least one device is selected, only the selected
devices are processed**, and on start the adapter removes the objects of all other devices below `devices.*`. With an
empty table all devices are processed.

## Room assignment

Every device is assigned to the room (= node name) with the smallest distance. The result is written to
`devices.<id>.room` (or `not_home`) and `devices.<id>.roomDistance`. Per room, `rooms.<node>.devices` lists the
device ids in that room and `rooms.<node>.occupancy` their count.

BLE distances are noisy: RSSI jumps by several dB with body orientation, walls and reflections, and a device often
reports to a node only every 5–15 s. Picking the nearest node blindly makes devices jump between neighbouring
rooms. Therefore:

- A different room is only taken if it is closer by at least *Hysteresis* percent **and** by at least 0.3 m, and
  this stays true for *Minimum time before switching rooms*.
- A reading is valid only if it is not older than max(unseenTime, 30 s) and not farther away than
  `rooms.<node>.max_distance_ioBroker` (if that is set, `-1` = no limit). If the current room's reading becomes
  invalid, the device switches immediately to the best valid room.
- Without any valid reading the room is `not_home`. Rooms are re-evaluated every 5 s, so devices that stop
  reporting become `not_home`.
- Other ESPresense nodes that are reported as devices (`node:...`) are ignored for rooms and positions.

`rooms.<node>.max_distance_ioBroker` limits the range of a node inside the adapter. Unlike ESPresense's own
`max_distance`, the device is still reported, so the adapter notices when it leaves the range. It also controls the
legacy `presense` states (see [States](#states)).

## Coming home

Plain room presence has a weakness: a phone that is detected through a window, in the garden or on the parking lot
counts as "home". With an **entry room** the adapter tracks presence like this (issue #74):

**Arriving** (device is away):

- The device is detected in the entry room → `home = true`, `presenceEvent = arrived`.
- The device is detected in any room without interruption for *Home without entry detection after* → home
  (safety net if the entry node missed it).
- Otherwise readings in other rooms are ignored, `devices.<id>.room` stays `not_home`.

**Leaving** (device is home):

- The device disappears (no valid reading, i.e. room becomes `not_home`) and the last room it was seen in was the
  entry room → away immediately.
- The device has not been seen anywhere for *Away after not seen inside* → away.
- With a door contact: when the contact reports *closed*, the *door check window* starts. If the device is seen in
  any room other than the entry room within the window, it stays home. Otherwise, when the window has passed and
  the device is gone or still only at the entry node → away. A device standing outside the door is therefore marked
  away; it comes back via the entry room anyway.

Leaving sets `home = false` and `presenceEvent = left`. The door contact counts as **open** for `true`, `1` and the
strings `open`, `on`, `true`, `1` (case-insensitive); every other value counts as **closed**. Only a real change of
the contact counts: the same value reported again does not restart the window.

Only devices that are **selected in the device table** or have an **ESPresense alias** (an entry below
`settings.*`, e.g. an enrolled phone) take part — random BLE devices of the neighbourhood get no presence of their own.
Devices without an entry room (neither global nor per device) keep plain room presence and get no `home` state.
`home` survives an adapter restart.

Typical setup:

1. Place a node close to the front door (e.g. in the hallway) and name it e.g. `hallway`.
2. Enter `hallway` as entry room (globally or per device).
3. Optional: select the door contact state (e.g. `zigbee.0.xxxx.opened`) as door contact.
4. Use `devices.<id>.home` (or `presenceEvent`) in your scripts and scenes.

## Position

The adapter calculates the position of a device from its distances to the nodes.

1. Measure the position of every node in metres in your own coordinate system (e.g. origin in a corner of the
   house, x/y along the outer walls, z = height above the floor). Use a tape measure — errors of 50 cm already matter.
2. Write it as JSON into `rooms.<node>.positionsArray`, e.g. `[3.5,1.2,0.8]` (`[x,y]` is accepted as well, z = 0).

Calculation:

- At least **3 nodes** with coordinates must have a current distance to the device (not older than unseenTime).
- If fewer than 4 nodes are used or all nodes are at (almost) the same height (< 0.5 m difference), only x/y are
  solved and z is the mean node height. A real 3D position needs >= 4 nodes that are not on one level.
- Weighted least squares: near nodes count much more than far ones, because short BLE distances are much more
  reliable. The result is smoothed with a Kalman filter.
- `devices.<id>.position` contains the position as JSON `[x,y,z]` in metres. `devices.<id>.positionQuality` is the
  RMS residual of the fit in metres: `0` = all distances agree perfectly, larger = less reliable.

Realistic expectations: BLE RSSI positioning reaches roughly 1–2 m accuracy in a good setup. More nodes help a lot —
with 5 or more nodes hearing a device the position becomes much more stable. Good calibration (next section) matters
more than anything else.

## Calibration

ESPresense v5 calculates the distance as

```
distance = 10 ^ ((rssi@1m − (rawRssi + rx_offset_rssi)) / (10 · absorption))
```

- `rssi@1m`: the RSSI of the device at 1 m. Many devices broadcast their own value; otherwise the node uses
  `ref_rssi`. It can be overridden per device.
- `rx_offset_rssi`: additive correction of a node's receiver (a node that reads weaker or stronger than the others).
- `absorption`: how fast the signal fades with distance. Typical indoor 2.5–3.5, free air about 2.

### Node settings

These are writable states per node in `rooms.<node>.*`; writing them sends `espresense/rooms/<node>/<setting>/set`.
The same states below `global.*` are sent to **all** nodes (`espresense/rooms/*/<setting>/set`).

| State | Meaning |
|---|---|
| `absorption` | Path loss exponent (see above) |
| `rx_offset_rssi` | Receiver offset in dB (ESPresense v5). `rx_adj_rssi` is the deprecated v4 setting and read-only here. |
| `ref_rssi` | RSSI@1m used for devices that do not broadcast their own value |
| `tx_ref_rssi` | RSSI@1m the node itself advertises (used when nodes measure each other) |
| `forget_ms` | Time after which a node forgets a device it no longer hears |
| `max_distance` | Max distance the node reports (ESPresense side) |

### Per-device rssi@1m

`settings.<id>.config.rssi_at_1m` is the device's own rssi@1m override in ESPresense. Writing it publishes
`espresense/settings/<id>/config` (retained) with `rssi@1m`; `0` or an empty value removes the override so the node
default is used again. This only works for devices for which ESPresense has published a settings entry
(`settings.<id>` exists, e.g. after enrolling or giving the device an alias in ESPresense).

### Calibration button `calibrate2m`

For each device and node there is a button `devices.<id>.<node>.calibrate2m`:

1. Place the device **exactly 2 m** away from that node (free line of sight, the way the device is usually
   carried/oriented).
2. Press the button. The adapter collects all RSSI values that node reports for the device for **45 s** (at least 5
   readings are required, otherwise calibration is aborted — see the log).
3. It calculates `rssi@1m = median(rssi) + 10 · absorption · log10(2)` with the node's `absorption` (2.7 if unknown)
   and writes it to the device's ESPresense settings (`espresense/settings/<id>/config`, retained).

Recommendations (also from the [ESPresense calibration guide](https://espresense.com/guides/calibration/)):

- Calibrate at 2 m or more. Below that, near-field effects distort the RSSI.
- Don't overfit to one spot: check the result at another location and orientation and repeat if necessary. In our
  tests the same phone/node pair differed by about 9 dB between two spots because of orientation and reflections.
- Use `rx_offset_rssi` for nodes that consistently read weaker or stronger than the others, and `absorption` for
  distances that are right at 2 m but wrong farther away.

Real example: an iPhone was shown at 1.1 m while it was 2 m away (default rssi@1m −65). After `calibrate2m` the
rssi@1m became −58 and the node reported 2.04–2.13 m.

### Manual distance correction (`convert`)

As a simple alternative per device and node: write the real distance in metres into `devices.<id>.<node>.convert`.
The adapter computes `convertFactor` (in %) from the current `distance`, and from then on
`distanceConverted = distance · convertFactor / 100`. `distanceConverted` is the value used for rooms and positions.
This only scales the result inside ioBroker; prefer the calibration above, which fixes the cause in ESPresense.

## iPhones and other Apple devices

iPhones and Apple Watches use random, rotating MAC addresses, so without further setup they appear as a stream of
new unknown devices. Enroll them in ESPresense (the node learns the device's IRK) and give them a name; they are then
reported with a stable id such as `phone:<name>` and appear below `devices.<id>`. See the ESPresense guides
[Apple](https://espresense.com/apple/) and [Enrolling devices](https://espresense.com/guides/enrolling-devices/).
Then select the device in the adapter's device table.

## States

`<id>` is the ESPresense device id and `<node>` the node (room) name; characters not allowed in ioBroker ids are
replaced.

### `devices.<id>.*`

| State | Type | Unit | Writable | Description |
|---|---|---|---|---|
| `presense` | boolean | | – | `true` while at least one node reports the device (within `max_distance_ioBroker` if set); reset to `false` after unseenTime. Role `indicator.reachable`, kept for compatibility — use `room` / `home` for new setups. |
| `room` | string | | – | Current room (node name) or `not_home` |
| `roomDistance` | number | m | – | Distance to the node of the current room (updated on room change or change >= 0.2 m) |
| `home` | boolean | | – | Coming-home presence (only with an entry room) |
| `presenceEvent` | string | | – | Last presence event: `arrived` or `left` (only with an entry room) |
| `position` | array (JSON) | m | – | Position `[x,y,z]` (keeps the last value when the device is gone; check `positionQuality`) |
| `positionQuality` | number | m | – | RMS residual of the position fit: 0 = perfect, larger = less reliable, `-100` = no position |

### `devices.<id>.<node>.*` (one channel per node that hears the device)

| State | Type | Unit | Writable | Description |
|---|---|---|---|---|
| `distance` | number | m | – | Distance reported by ESPresense |
| `distanceConverted` | number | m | – | `distance · convertFactor / 100`, used for room and position |
| `convert` | number | m | yes | Enter the real distance to compute `convertFactor` (resets to 0) |
| `convertFactor` | number | % | – | Distance correction factor, default 100 |
| `calibrate2m` | boolean (button) | | yes | Start a 45 s rssi@1m calibration at 2 m |
| `presense` | boolean | | – | Device seen by this node (within `max_distance_ioBroker` if set) |
| `rssi` | number | dB | – | RSSI reported by ESPresense |
| `rawRssi` | number | dBm | – | Raw RSSI as received (before `rx_offset_rssi`) |
| `rssiVar` | number | | – | RSSI variance |
| `rssi@1m` | number | dB | – | rssi@1m the node uses for this device |
| `friendlyRoomName` | string | | – | Name of the node |
| `mac`, `id`, `name`, `disc`, `idType`, `raw`, `var`, `int`, `close` | | | – | Further values as published by ESPresense |

### `rooms.<node>.*`

| State | Type | Unit | Writable | Description |
|---|---|---|---|---|
| `status` | string | | – | Node status (`online` / `offline`) |
| `restart` | boolean (button) | | yes | Restart the node |
| `positionsArray` | array (JSON) | m | yes | Node coordinates `[x,y,z]` for the position calculation (adapter only) |
| `max_distance_ioBroker` | number | m | yes | Range limit inside the adapter for room assignment and `presense`; `-1` = off (adapter only) |
| `devices` | array (JSON) | | – | Ids of the devices currently in this room |
| `occupancy` | number | | – | Number of devices in this room |
| `absorption` | number | | yes | See [Node settings](#node-settings) |
| `rx_offset_rssi` | number | dB | yes | See [Node settings](#node-settings) |
| `ref_rssi` | number | dBm | yes | See [Node settings](#node-settings) |
| `tx_ref_rssi` | number | dB | yes | See [Node settings](#node-settings) |
| `forget_ms` | number | ms | yes | See [Node settings](#node-settings) |
| `max_distance` | number | m | yes | See [Node settings](#node-settings) |
| `skip_distance` | number | m | yes | Report early if a device moved more than this (0–10) |
| `skip_ms` | number | ms | yes | Skip reporting if the last report is younger than this (0–3000000) |
| `max_divisor` | number | | yes | Max divisor for the report interval (2–10) |
| `rssi_window_ms` | number | ms | yes | RSSI smoothing window (100–60000); lower reacts faster but is noisier |
| `include`, `exclude` | string | | yes | Only publish / never publish these device id prefixes (space separated) |
| `known_macs`, `known_irks` | string | | yes | Stable ids for fixed MACs / Apple IRKs (space separated) |
| `query`, `requery_ms` | string / number | – / ms | yes | Actively query these device id prefixes (e.g. `flora:`), re-query interval in ms (30000–3600000) |
| `count_ids`, `count_enter`, `count_exit`, `count_ms` | string / number | – / m / m / ms | yes | Device counting (`telemetry.count`): id prefixes, start/stop distance, max age |
| `name` | string | | yes | Room name of the node. Writing renames the node (takes effect after a restart; empty = MAC). The node then appears under a new `rooms.<name>` |
| `enroll` | string | | yes | Start BLE enrollment (2 min): `id\|name`, `name` or `PRESS`. See the ESPresense Apple guide |
| `cancelEnroll` | boolean (button) | | yes | Stop enrollment |
| `update` | string | | yes | Firmware update: a `http(s)://` URL, or e.g. `PRESS` for the built-in release URL. The node restarts. Empty values are ignored |
| `arduino_ota`, `auto_update`, `prerelease` | boolean | | yes | ESPresense firmware update options (sent as `ON`/`OFF`) |
| `update_error` | string | | – | Last firmware update error |
| `input_<n>` | boolean | | – | Inputs configured on the node (motion sensor, button, switch) |
| `output_<n>` | boolean | | yes | Outputs (relays) configured on the node (sent as `ON`/`OFF`) |
| `led_<n>.*` | | | yes | MQTT-controlled LEDs: `state`, `brightness` (0–255), `color.r/g/b`; writing sends one JSON command to `led_<n>/set` |
| `power`, `energy`, `voltage`, `current` | number | W, kWh, V, A | – | Energy meter, if configured |
| `temperature`, `humidity`, `co2`, `tvoc`, `*_temperature`, `*_humidity`, `*_pressure`, `*_lux`, `ds18b20_temperature_<n>`, `raw_weight` | number | | – | Sensors of the node (AHTX0, BME280, BMP180/280, SCD30, BH1750, TSL2561, DS18B20, HX711 …) |
| `rx_adj_rssi` | number | dB | – | Deprecated v4 setting (use `rx_offset_rssi`) |
| `motion`, `switch`, `button`, `button_1`, `*_timeout` | | | – | ESPresense v4 only (v5 uses `input_<n>`) |
| `telemetry.*` | | | – | Node telemetry: `ip`, `uptime`, `firm`, `rssi`, `ver`, `count`, `adverts`, `seen`, `reported`, `freeHeap`, `maxHeap`, `scanStack`, `loopStack`, `bleStack` |

### `settings.<id>.config.*`

ESPresense per-device settings (`espresense/settings/<id>/config`), e.g. for enrolled devices or aliases.

| State | Type | Unit | Writable | Description |
|---|---|---|---|---|
| `id` | string | | – | Device id / alias in ESPresense |
| `name` | string | | – | Device name |
| `rssi_at_1m` | number | dBm | yes | Per-device rssi@1m override (-100 … 0); 0/empty removes it |

If the alias/settings of a device are removed in ESPresense (empty retained message), the adapter deletes
`settings.<id>` (issue #166).

### `global.*`

All writable node settings (`absorption`, `rx_offset_rssi`, `ref_rssi`, `max_distance`, `restart`, `update`, ...). Writing
a value sends it to **all** nodes. Node-local values (`positionsArray`, `max_distance_ioBroker`, `status`, `name`,
`enroll`, `output`) have no global state. See also the *retained* option.

## Troubleshooting / FAQ

**All distances are too short (or too long).**
The rssi@1m of the device does not match. Use `calibrate2m` (or set `settings.<id>.config.rssi_at_1m`). If distances
are right at 2 m but wrong farther away, adjust `absorption`. If only one node is off, use its `rx_offset_rssi`.

**Devices flap between two rooms.**
Increase *Hysteresis* and/or *Minimum time before switching rooms*, calibrate the device, and set
`max_distance_ioBroker` for nodes that "see" through walls. More nodes (one per room) help most.

**A device shows `not_home` although it is present.**
The device advertises too rarely or a node misses it. Increase *unseenTime* (the room assignment always waits at
least 30 s). With coming home enabled, also check the entry room name and *Away after not seen inside*.

**Lots of unknown devices appear.**
These are random/rotating MAC addresses of phones, TVs, headsets, etc. Select the devices you want in the device
table (then only these are processed) and/or use the ESPresense `include`/`exclude`/`query` settings.

**High CPU or system load.**
Increase the *MQTT handle interval* (messages per topic are merged over this period) and limit what the nodes report
(see above).

**`settings.<id>` disappeared.**
The alias / device settings were removed in ESPresense; the adapter deletes the matching `settings.<id>` tree.

**Writing `rssi_at_1m` does nothing / logs "No ESPresense settings known".**
ESPresense has not published settings for this device yet. Enroll the device or give it an alias in ESPresense, or
use `calibrate2m`, which creates the settings entry.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (ticaki) Repository checker issues fixed (fixed #241): release-script updated, dependabot also covers `src-admin`, `this.delay()` instead of own sleep, i18n files in short format
- (ticaki) A node restart via the adapter (`rooms.<room>.restart`, `global.restart`) no longer switches the room of devices or resets their values: readings from before the restart stay valid 15 s longer
- (ticaki) Floorplan: upload a sketch (PNG, JPG, WebP, GIF, SVG) as background, with size, position, rotation and transparency; once fixed it can only be changed after a confirmation

### 1.0.0 (2026-12-18)
- (ticaki) **BREAKING**: Node.js >= 22.19 and admin >= 7.6.20 are required
- (ticaki) **BREAKING**: ESPresense firmware v5 is required (calibration model, settings, inputs/outputs/LEDs); the adapter warns about older nodes
- (ticaki) **BREAKING**: `positionQuality` is now the residual of the position fit in metres (0 = perfect) instead of an internal value (default -100); the position is calculated differently (see below)
- (ticaki) **BREAKING**: removed `global.positionsArray`, `global.status`, `settings.<id>.max_distance_ioBroker`; `rooms.<node>.status` is read-only
- (ticaki) **BREAKING**: retained `espresense/rooms/*/<key>/set` messages are no longer cleared on adapter start (clearing restarted and reset all nodes); remove old retained commands with an MQTT tool if needed
- (ticaki) New position calculation: weighted least squares over all nodes (from 3 nodes, also nodes along a hallway), Kalman smoothing that follows real moves immediately
- (ticaki) Room assignment with hysteresis: `devices.<id>.room` / `roomDistance`, `rooms.<node>.devices` / `occupancy`
- (ticaki) Coming home: entry room per device, optional door contact, `devices.<id>.home` / `presenceEvent` (fixed #74)
- (ticaki) Calibration: per-device rssi@1m (`settings.<id>.config.rssi_at_1m`) and calibration button `devices.<id>.<node>.calibrate2m`
- (ticaki) Complete ESPresense v5 MQTT API: all node settings (rx_offset_rssi, ref_rssi, skip_*, rssi_window_ms, requery_ms, count_*, forget_ms, ...), name, update, enroll/cancelEnroll, input_<n>, output_<n>, led_<n> control, energy meter and sensors; commands are never retained
- (ticaki) Node tuning profiles (report rate / RSSI smoothing) in the instance settings
- (ticaki) Floorplan / calibration tab in the instance settings: drag nodes, compare plan and measured node distances, device positions and distance circles
- (ticaki) Port field suggests the next free port for the built-in MQTT server; the port is reported to the used-resources registry of js-controller 8
- (ticaki) Built-in MQTT server: aedes 2.1 with current security fixes, max. 100 subscriptions per client
- (ticaki) Fixed: every adapter start restarted all ESPresense nodes and reset their settings
- (ticaki) Fixed crash when a device alias is removed in ESPresense (fixed #166)
- (ticaki) Fixed crashes on malformed MQTT messages (payloads that are not JSON objects, topics with missing levels, device ids like `__proto__`)
- (ticaki) Fixed: a new instance did not start until the settings were saved once (missing default for the MQTT port)
- (ticaki) Fixed: writing `max_distance_ioBroker` also sent a useless MQTT command to the node
- (ticaki) Dependencies updated, @iobroker/testing 6 (fixed #228), Node.js 26 added to the tests (fixed #222)
- (ticaki) Removed obsolete pull_request_target workflow (fixed #225), npm release via trusted publishing (fixed #133)
- (ticaki) English documentation in the README

### 0.6.3 (2025-02-06)
* (ticaki) Position quality added. 0 is best value

### 0.6.1 (2025-02-06)
* (ticaki) downgrade level to 8.0.1

### 0.6.0 (2025-02-05)
* (ticaki) Position determination with permitted massive deviation added.

### 0.5.0 (2025-01-28)
* (ticaki) Simple room detection integrated
* (ticaki) Friendly room name added to devices
* (ticaki) global commands now work.
* (ticaki) Data point var added.

## License
MIT License

Copyright (c) 2024-2026 ticaki <github@renopoint.de>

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