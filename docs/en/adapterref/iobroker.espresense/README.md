---
chapters: {"pages":{"en/adapterref/iobroker.espresense/README.md":{"title":{"en":"ioBroker.espresense"},"content":"en/adapterref/iobroker.espresense/README.md"},"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md":{"title":{"en":"Protocol nlui-ble, version 1"},"content":"en/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md"}}}
---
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

**Hardware:** ordinary ESP32 boards are all you need, e.g. a plain ESP32 dev board for a few euros with the ESPresense
firmware on it. Every board that ESPresense supports works. NSPanels are an optional extra kind of receiver, not a requirement.

The adapter:

- receives the ESPresense MQTT data (`espresense/rooms/#`, `espresense/devices/#`, `espresense/settings/#`),
  either through its own built-in MQTT broker or as a client of an external broker,
- creates states for nodes (rooms), devices and per-device ESPresense settings,
- decides which room each device is in: by the nearest node or, after a walk through every room, by what was learned (also
  rooms without a node),
- tells who is at home, by the rooms with a door to the outside and by door sensors,
- calculates an x/y(/z) position from the distances to several nodes,
- exposes ESPresense node settings as writable states (also for all nodes at once) and helps with calibration.

German-language support thread: https://forum.iobroker.net/topic/71189/test-adapter-espresense
Bugs and feature requests: [GitHub issues](https://github.com/ticaki/ioBroker.espresense/issues)

## Contents

- [Requirements](#requirements)
- [Setup](#setup)
- [Configuration](#configuration)
- [Room assignment](#room-assignment)
- [Rooms of ioBroker](#rooms-of-iobroker)
- [Coming home](#coming-home)
- [Position](#position)
- [Learning rooms and positions](#learning-rooms-and-positions)
- [Calibration](#calibration)
- [iPhones and other Apple devices](#iphones-and-other-apple-devices)
- [NSPanels as receivers](#nspanels-as-receivers)
- [Widget for vis and vis-2](#widget-for-vis-and-vis-2)
- [States](#states)
- [Troubleshooting / FAQ](#troubleshooting--faq)
- [Background: learning](#background-learning)
- [Protocol for receivers with their own firmware](#protocol-for-receivers-with-their-own-firmware)

## Requirements

- Node.js >= 22.19, js-controller >= 6.0.11, admin >= 7.6.20
- At least one ordinary ESP32 board (a "node") running the [ESPresense firmware](https://espresense.com/firmware/) **v5 or newer** (tested with
  v5.0.1). Older nodes still report data, but settings, calibration and inputs/outputs follow the v5 API; the adapter logs
  a warning for nodes with an older firmware.
  One node is enough to start. To learn rooms or get a position you need at least 3 nodes, but not one in every room.
  Everything in this adapter works with ESP32 nodes alone: rooms, presence, position, learning and the widget.
- An MQTT broker: the one built into this adapter or an existing one (Mosquitto, the ioBroker MQTT adapter, ...).

## Setup

Install the adapter and open the instance. The first tab *Setup* leads through five steps, on a phone or a computer. You can
stop after every step and go on later. On a phone the tabs are behind the second menu icon, in the grey bar.

1. **Connection:** where do the ESPresense nodes send their readings?
   - *To this adapter:* it brings its own MQTT broker. Choose a user name and a password (port 1883 or the next free one). Enter
     the **IP address of the ioBroker host**, this port, user name and password in the web UI of every node (section MQTT). It is
     a complete MQTT 3.1/3.1.1 broker, but the adapter only processes `espresense/...` topics.
   - *To my MQTT broker:* enter address, port, user name and password of your broker and point the nodes to the same one.

   After saving, the receivers found are listed by name.
2. **Devices:** tick the devices you want to track and give them a name, an icon and a colour. Without a selection every phone,
   TV and headset of your neighbourhood is created as a device (see [Device selection](#device-selection)).
3. **Map** (optional): the rooms do not need one, but with a map you also get a [position](#position).
   - *Picture:* upload it, tap two points and enter their distance, then tap the place of every receiver and enter its height
     above the floor. A picture shows one floor. For a receiver elsewhere choose *Not on this map*: its room is recognised, but
     there is no position in it.
   - *Plan of the adapter [3D Home](#floor-plan-from-3d-home):* brings rooms, walls and all floors.
4. **Teach rooms:** walk around once in every room with the device, also in rooms without a receiver
   (see [Learning rooms and positions](#learning-rooms-and-positions)). At least 3 receivers are needed. With fewer the setup
   ends after step 2: the nearest receiver is the room, and *Presence* works too.
5. **Final test:** go into every room once more. What was learned is switched on by itself if it is better than the nearest
   receiver. If it stays off, the page says why; you can switch it yourself with *Use what was learned for ...*.

If the adapter should also notice who is at home, go on in the tab *Presence* (see [Coming home](#coming-home)). Use
`devices.<id>.roomName` or `roomId` and `devices.<id>.home` in your scripts.

Tip: it is good practice to enroll/name the devices you care about in ESPresense and to limit what the nodes report
(ESPresense `include`/`exclude`/`query` settings). This reduces network traffic and load.

## Configuration

### MQTT and general

The connection is in the tab *Setup*, step *Connection*, everything else in the tab *Advanced*.

| Option | Default | Description |
|---|---|---|
| *To this adapter* / *To my MQTT broker* (`MQTTUseServer`) | off (= your broker) | Built-in broker or an existing one. |
| Address of the broker (`MQTTServerIp`) | – | Only for your own broker. |
| Port (`MQTTServerPort`) | 1883 | Port of the built-in broker (must be free on the ioBroker host) or of your broker. |
| User name / Password | – | For the built-in broker enter the same in ESPresense. |
| Time after a device is displayed as absent (`unseenTime`) | 20 s | Device states that have not been updated for this long are reset (e.g. `presense` → `false`, distances → `-1`). It also limits how old a distance may be to be used for the position, and the room assignment uses max(unseenTime, 30 s) as its staleness limit. |
| Period over which incoming MQTT messages are collected (`MQTTHandleInterval`) | 10 s | Incoming messages are collected for this many seconds; per topic only the newest message is processed. This greatly reduces system load with many devices/nodes but delays updates by up to this time. `0` = process every message immediately. Only used without a tuning profile or with the profile *Custom*. |
| Keep settings for new receivers, too (`retainGlobal`) | off | Setting commands sent to the nodes (`.../set`) are published retained, so nodes (also new ones) get them again after a restart. Only settings you actually write are stored retained. Commands (`restart`, `update`, `enroll`, `cancelEnroll`) and switch states (`output_<n>`, `led_<n>`) are never retained. Retained `/set` messages already on the broker are **not** cleared by the adapter: an empty retained message is delivered to the nodes and would reset that setting (or restart the node). Clear them with an MQTT tool if needed. |
| Write the single values per receiver (`stateDetails`) | Now and then | How often signal level, distance and statistics per receiver are written, see States. |
| Write position and accuracy continuously (`statePositionLive`) | on | The position is written as soon as the device moved by a quarter of its accuracy. Off: only after 0.25 m. |

### Room assignment

| Option | Default | Description |
|---|---|---|
| Hysteresis (`roomHysteresis`) | 20 % | Another room must be this much closer **and** at least 0.3 m closer before the device changes rooms (0–90 %). |
| Minimum time before switching rooms (`roomMinDwell`) | 5 s | The closer room has to stay clearly closer for this long before the switch happens (0–300 s). |

Both also apply to learned rooms. See [Room assignment](#room-assignment).

### Coming home

The settings are in the tab *Presence*, see [Coming home](#coming-home). The following ones are from 1.0. They are in the tab
*Advanced*, only shown if they are in use, and only count as long as no entrance is set up:

| Option | Default | Description |
|---|---|---|
| Entry room (`entryRoom`) | empty | Node name at the entrance (e.g. the node next to the front door) or ioBroker room (`enum.rooms.…`). Default for all devices; another room per device is possible (*Entrance room per device*). Empty = feature off. |
| Door contact (`doorSensorId`) | empty | Optional state of the front door contact. |
| Away after not seen inside (`presenceLeaveTimeout`) | 15 min | A device that was home and vanished inside (not via the entry) is marked away after this time. |
| Door check window (`presenceDoorWindow`) | 120 s | After the door closed: time in which the device has to show up in another room to stay home. |
| Home without entry detection after (`presenceFallback`) | 10 min | Safety net: a device seen inside without interruption this long counts as home, even if the entry node missed it. |

See [Entry room](#entry-room-settings-from-10).

### Node tuning

| Option | Default | Description |
|---|---|---|
| Profile for nodes, NSPanels and adapter (`nodeTuning`) | Balanced (new instances) | How quickly positions follow: report rate, RSSI smoothing, minimum change and the collecting interval of the adapter. Sent on adapter start to all nodes (retained on `espresense/rooms/*/<key>/set`, so rebooting and new nodes get it too) and to the NSPanels. *Calm* (5 s / 15 s / 0.5 m / 10 s; values of the node firmware, removes the values set by the adapter), *Balanced* (3 s / 9 s / 0.5 m / 6 s), *Fast* (2 s / 6 s / 0.3 m / 4 s), *Custom*, *not managed*: nothing is sent, NSPanels and collecting interval have their own settings. |
| `nodeSkipMs`, `nodeRssiWindowMs`, `nodeSkipDistance` | 3000 / 8000 / 0.5 | Values for the *Custom* profile |

How fast positions and rooms react depends mostly on the nodes: they smooth the RSSI over `rssi_window_ms` and report a
device at most every `skip_ms` (earlier if it moved more than `skip_distance`). With firmware defaults a move takes
roughly 30 s to show up; *Balanced* or *Fast* is noticeably quicker. iPhones decide themselves how often they transmit
(less often when locked and at rest). While a profile is active, values written to `global.skip_ms`,
`global.rssi_window_ms` and `global.skip_distance` are overwritten on the next adapter start.

### Device selection

The step *Devices* in the tab *Setup* lists all devices seen during the last 5 minutes. Tick the ones to track and give them a
name, an icon and a colour. Devices without a name are listed with their ESPresense id, e.g. `phone:tim`, `irk:...`, `iBeacon:...` or a
MAC address.

Save after a change. **As soon as at least one device is selected, only the selected
devices are processed**, and on start the adapter removes the objects of all other devices below `devices.*`. Without
a selection all devices are processed. A device without a tick is offered again as soon as it is received.

## Room assignment

Without learned rooms every device is assigned to the room (= node name) with the smallest distance. The result is written to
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
  reporting become `not_home`. With an [entrance](#coming-home) a device at home keeps its last room.
- Other ESPresense nodes that are reported as devices (`node:...`) are ignored for rooms and positions.

`rooms.<node>.max_distance_ioBroker` limits the range of a node inside the adapter. Unlike ESPresense's own
`max_distance`, the device is still reported, so the adapter notices when it leaves the range. It also controls the
legacy `presense` states (see [States](#states)).

## Rooms of ioBroker

Nodes are named after themselves, not necessarily after a room of your ioBroker. Assign every receiver (node or NSPanel) to a
room from `enum.rooms.*`; the assignment then identifies the room, whatever the receiver is called.

- **Where:** in the tab *Setup*, step *Teach rooms*, tap the room (*Name and walks*), in the table of the tab
  *Floorplan / Calibration* and, for panels, in the tab *NSPanels*, or directly in the state
  `rooms.<receiver>.roomEnum` (full id, e.g. `enum.rooms.living_room`; the state offers all rooms for selection). It is the same
  value and takes effect at once. An id that does not exist is refused and the old value is written back. Empty = no room.
- **Filled automatically** until you choose something: from the room in which the object `espresense.<n>.rooms.<receiver>` is a
  member, otherwise from the room linked in the [floor plan of 3D Home](#floor-plan-from-3d-home). The rooms of ioBroker are never changed.
- **Result per device:** `devices.<id>.roomId` and `devices.<id>.roomName` (in the language of the system). **Recommended for new
  scripts**; `devices.<id>.room` stays as it always was: the nearest node by distance (receiver id below `rooms.*`), also
  if learned points put the device into another room.
- **Several receivers in one room** count as one room: the nearest one speaks for the room, and a change between them is no change
  of the room. `areas.<room>.devices` and `areas.<room>.occupancy` list the devices per ioBroker room.
- Learned rooms without receiver have the same selection. Points already learned stay valid.
- Renaming a room changes `roomName` at once. If a room is deleted, the assignment is shown as invalid and logged once.

| room of the device (learned or by distance) | `roomId` | `roomName` |
|---|---|---|
| receiver with ioBroker room | `enum.rooms.…` | name of the ioBroker room |
| receiver or learned room without one | empty | name of the receiver or learned room |
| `not_home` | `not_home` | empty |

Without any assignment everything works as before.

## Coming home

A phone that is not received any more has either left or only fallen silent, and one that is received may be in the garden. So the
adapter looks at the way out. In the tab *Presence* add an **entrance** for every door that leads outside:

- **Room:** from which room does it lead outside? A receiver, a learned room or a room of ioBroker, several are possible.
- **Door sensor:** highly recommended, any state that says open or closed. Several entrances can use the same one.

**Leaving:** a device counts as away about half a minute after it was received last, if

- it was in the room of an entrance last (with a door sensor: while the door was open or within a minute after), or
- the entrance has a door sensor, the device was received at least every 10 s until the door was opened, and it fell silent while
  the door was open (at most a minute before it was closed) or within 60 s after it was closed. The room it was seen in last does
  not matter then: whoever leaves quickly is hardly noticed in the hallway.

As long as it is still received outside, it stays at home. A device that falls silent at any other time stays at home too, however
long.

A device that is received inside for the *time inside* has not left (30 s, 10 to 600 s; in the room of the entrance twice as long,
from the moment the door is closed). Make it longer if people who left are often still shown at home, shorter if people at home are
shown as away. Exception: the second rule above applies all the same.

**Arriving:** the device is received after a door was opened. For an entrance without a sensor it has to be in its room.

**Not at home (recommended):** once an entrance is set up, the step *Teach rooms* has a box *Not at home* at its end. Record there
how the device is received outside: in front of the door, on the driveway, in the garden. Without it a device that is still
received there often counts as back inside and stays at home. It needs taught rooms: at least two, and at least one of every
entrance. It only counts for the presence, never for the rooms.

**I am at home (optional):** if your phone already tells ioBroker whether you are at home (e.g. Apple Home), choose this state per
device (`true` = at home). For *away* and *at home* you choose what it does: *Accept* = it decides at once, *Condition* = both
have to say so, *Off* = ignored. By default only *away* is accepted.

**Buttons:** `devices.<id>.setHome` and `devices.<id>.setAway` count at once, whatever else is reported. After `setAway` the device can
arrive again only after it was completely gone once.

The tab shows for every device whether it is at home and why.

| Limits | |
|---|---|
| no door sensor | much less reliable: a phone that falls silent near the entrance counts as away, and whoever leaves quickly often stays at home |
| the door stays open and a phone falls silent in the room of the entrance | counts as away |
| a phone at home happens to fall silent within a minute after a door was closed | counts as away |
| a phone is received less often than every 10 s (e.g. locked and at rest) | leaving is only noticed if it was seen in the room of the entrance |
| still received outside for more than a minute after the door was closed | often stays at home. *Not at home* helps if the device was noticed in the room of the entrance before, not if you left too quickly for that |
| a room of an entrance has no receiver and was not taught | it is never recognised: teach it |

Only devices that are **selected** or have an **ESPresense alias** (an entry below `settings.*`, e.g. an enrolled phone) take
part. `devices.<id>.home` is the result, `presenceEvent` the last change (`arrived` or `left`). While a device is at home but not
received, its room stays the last one. The result survives an adapter restart.

### Entry room (settings from 1.0)

Without entrances the settings from 1.0 stay in effect. To change over, press *Take over as entrance* in the tab *Presence* and
save. All old entry rooms and the door contact become one entrance; add another one for every other door. The three times no
longer count then: a phone that falls silent inside stays at home without a time limit. Until then the adapter tracks presence like
this (issue #74):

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

Devices without an entry room get no `home` state. `home` survives an adapter restart.

## Position

The easy way is the step *Map* in the tab *Setup*: choose a map, tap the place of every receiver and enter its height above the
floor. The tab *Floorplan / Calibration* shows where your devices are; receivers can be moved there with *Move receivers*.

Without a map write the coordinates in metres into `rooms.<node>.positionsArray`, e.g. `[3.5,1.2,0.8]` (`[x,y]` is accepted as
well, z = 0). Errors of 50 cm already matter.

After guided walks or single points the position comes from what was learned there. Otherwise it is calculated from the distances:

- At least **3 nodes** with coordinates must have a current distance to the device (not older than unseenTime).
- If fewer than 4 nodes are used or all nodes are at (almost) the same height (< 0.5 m difference), only x/y are
  solved and z is the mean node height. A real 3D position needs >= 4 nodes that are not on one level.
- Weighted least squares: near nodes count much more than far ones, because short BLE distances are much more
  reliable. The result is smoothed with a Kalman filter.
- `devices.<id>.position` contains the position as JSON `[x,y,z]` in metres. `devices.<id>.positionQuality` is the
  RMS residual of the fit in metres: `0` = all distances agree perfectly, larger = less reliable.

Realistic expectations: BLE RSSI positioning reaches roughly 1–2 m accuracy in a good setup. More nodes help a lot —
with 5 or more nodes hearing a device the position becomes much more stable. Good calibration (next section) matters
more than anything else. Behind walls the distances stay wrong even then; [learned points](#learning-rooms-and-positions)
solve this.

## Learning rooms and positions

A wall makes a device look farther away, so the nearest receiver is often the wrong room and the calculated position is
metres off. The *pattern* of the signal strengths at all receivers, however, is characteristic for a place. If you record
it at some known places, the adapter compares the current pattern with them and gets room **and** position from that, also
for rooms without an own receiver (bathroom, dressing room).

You need at least 3 receivers (nodes or NSPanels), better 4 or more. The recommended way are the steps *Teach rooms* and
*Final test* in the tab *Setup*: one walk of a few minutes per room, no map needed.

- **All rooms:** teach every room you use, also those without a receiver. A device in a room that was not learned is easily
  assigned to a neighbouring one.
- **Free walk:** walk slowly through the whole room, into the corners too. Now and then put the device for 15 seconds where it
  often lies, turned a little, and step away from it. Without a map this is the only way, it tells the room.
- **Guided walk** (with a map): walk a round that is drawn on the map and press the buttons on the way: *Round begins*, *Back
  at the point* and at the end *Rounds done*. That is how the adapter also learns the position. Without the buttons it only learns the room, so start it on the phone.
- The recording runs in the adapter: the screen may turn off and the page may be closed.
- One walk per room is enough for all devices, only the final test is needed for each device.

**Final test:** the adapter checks in every room whether it finds the device, for 45 s lying and for 45 s carried around. Before
that there are 80 s to go there and put it down. Both parts have to be right 80 % of the time. The learned rooms are switched on for the device
once every room was tested, none is worse than with the nearest receiver and at least one is better. After another walk the tests are
calculated again from their recorded values, you do not have to repeat them. Another walk can make a neighbouring room worse. The page names it
then; walk around there once more, too. A test is a sample at one place: two rooms whose
receivers hang close together can pass and still be mixed up elsewhere. If more walks do not help, move a receiver or add one, or
give both rooms the same ioBroker room.

### Single points

Only with a map: points at known places refine what was learned, especially the position. Press *Record single points* in the tab
*Floorplan / Calibration*, choose the room, tap the place on the plan or drag the marker, start, stay there for 30 s and turn
around slowly once. The point is stored at once; repeat or delete it right away if needed. *Check* then leaves out every point
once and compares it with the others.

**Complex rooms without line of sight may need more points**: L-shaped rooms, rooms divided by furniture, and places a receiver sees only from the side or through
something. A panel flat on the wall, for example, hears much worse at a steep angle, and switches or cabinets next to it shade
further. There the signals change a lot within a metre.

**Colours of the rooms:** green: found in 80 % or more, yellow: 60 to 79 %, red: less. After the final test its result counts, the
weaker one of lying and carried. Before that the adapter leaves out every learned point and place of a walk once and searches it
with the rest; a room with fewer than 10 such checks has no colour yet. A warning sign at a point means that without it its place
is taken for another room. The colours only inform, the recognition does not use them.

Tap a learned point to view or delete it or to record it again. While learning, hold and drag a point to move it. Its values
stay, so move it only to where you really stood while recording. With a floor plan of
home3d the marker shows its distance to the nearest walls (surface, doors count as wall), so places can be measured with a tape. Rooms without receiver can be renamed; their id below `rooms.*` stays.

How the device lies matters: if it lies differently every time (desk, sofa), turn it slowly once all the way round while recording. In
a dock or holder leave it as it is. Why, and how the comparison works: [Background](#background-learning).

**Height of a point:** a learned point can have a height above the floor (floor, seat, table or any value). On furniture of a
home3d plan the height of the furniture is preset. The same place at another height is another point: the pattern of the
signals differs. If the points behind a position know their height, it becomes the height in `position` and `positionHome3d`.

**Walks in detail:** a walk records every single report of all receivers while
the device is carried through one room. During a walk the NSPanels report every 500 ms, the ESPresense nodes too if a tuning
profile is chosen; afterwards the normal rate is back.
- *Guided walk:* with a picture tap the start and then the corners of your round. With a plan of 3D Home choose a learned point or
  any place of the room as start; the adapter proposes a route along the walls, 45 cm away
  from them and from large furniture; in narrow places it comes closer. Furniture of 1 m² and more (bed, table, sofa) and
  everything higher than 1 m is walked around, over small and low pieces the arm reaches. It only knows what is drawn in
  home3d. Change the route in the plan (tap to add a waypoint, tap a line to insert one, drag to move). The route is the way
  of the device, not yours: lead it also where you only lean over, e.g. across the bed. It is stored for the room. Then: the
  device lies on the point for 10 s, follow the route and put it back for 10 s, the same in the other direction, then move freely. Keep a similar height during a
  round (it is asked for before the start), except below sloping ceilings.
- While a walk runs, a tap into the plan marks where the device is right now.

Walks take up to 30 minutes and are stored one file each in the files of the instance (`learning/walks/<id>.json`, up to 200).
Every walk is split into places of 5 s that rooms and positions are compared with, in addition to the learned points. Above 5000 places
the ones that differ by less than 3 dB are left out. Guided rounds with the button *Back at the point* also tell the
position, as do taps into the plan; everything else only tells the room.

Points and walks are part of the ioBroker backup (the points in `learning/points.json`). Teach a room again if a receiver was moved
or furniture changed a lot. If a node gets a new name, teach its room again; renamed NSPanels are taken over automatically.

### Floor plan from 3D Home

If you drew your flat in the adapter [home3d](https://github.com/psychoschurik/ioBroker.home3d) (3D Home), choose the card
*3D Home: ...* in the tab *Setup*, step *Map*. If no receiver has a place yet, the plan is ready at once: tap the place of every
receiver. Otherwise drag the plan (or enter its lower left corner, turn it by 90°) until walls and receivers fit together, then
*Fix*. The places of the receivers stay as they are.

- The step *Teach rooms* offers the rooms of the plan; those below 1.5 m² are listed separately. A receiver with the same name
  or hanging in the room belongs to it.
- Good places for the points are shown, and the room of a point follows from its place.
- The calculated position stays inside the outline of the recognised room, also if the room is L-shaped.
- `devices.<id>.positionHome3d` contains the position in metres in the coordinates of 3D Home (z downwards), so it can be shown there
  without conversion: `{"x":3.42,"y":3.9,"z":-1.85,"reference":"home3d.0/default/main"}`. `reference` names instance, project and plan the
  coordinates belong to, `y` is the height: that of the floor (`elevation` in 3D Home) plus the z of `position`. The room is `devices.<id>.roomId`, the same id as `area_id` in 3D Home.
- If the plan is extended in 3D Home, the rest of it stays where it is, its origin is the fixed point.
- Changes in 3D Home are taken over at once, the plan is read when the adapter starts and whenever its file changes.
- If a wall is corrected in 3D Home, the receivers and learned points next to it move along: they still hang where they hung, only the
  drawing was wrong. Walls are recognised by their place, not by ids, so it does not matter if rooms get other ids, are split or get more
  corners. A receiver at the wall moves as far as the wall, one in the middle of the room less. Nothing moves when you drag the plan in
  the *Floorplan* tab, that aligns the plan with the receivers.
- While comparing, every place of the rooms takes part, not only the learned points. Between and beside the points the
  signals are estimated; a room is as likely as its places together. Rooms you set up but did not learn are found as well. This is on as soon as the
  plan is fixed; switch off *Estimate places between learned points* (button *Walls and furniture* next to the plan) to compare
  with the learned points only.

**Several floors:** all floors of the plan with rooms are taken over, they lie on top of each other as in 3D Home. If there is more than one, a
selection above every view shows one floor at a time, with the number of devices on each.

- Choose the floor of every receiver in the table of the nodes. Until then it hangs on the floor the plan was placed with (the one at the
  zero level, if the plan is new). If a receiver is taken to another floor, the learned room it stood for stays with all its points.
- All heights (z) are measured from the ground of the floor, for receivers and devices. Only `positionHome3d` contains the height of the floor.
- The floor of a device is that of its room, there is no state of its own for it. All receivers on all floors count when it is determined.
  One receiver per floor is enough to tell the floors apart most of the time, also if nothing was learned there: the device is then in the room
  of the receiver. To tell the rooms of a floor apart, hang more receivers there and learn points on it. Hang the receivers of a floor
  low (about 1 m): just below the ceiling they hear the devices above nearly as well.

3D Home is only read, changes there are taken over at once. The file format is internal to that adapter: if it cannot be read, the last
valid plan stays in use and the log says why. Without 3D Home everything works as before.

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
| `max_distance` | Max distance the node reports (ESPresense side), `0` = off. With learned rooms see [Learning rooms and positions](#learning-rooms-and-positions) |

A node that does not exist any more (renamed or taken down) stays in the adapter because the MQTT broker keeps its last
messages. While it is offline, the bin button in the receiver table of the floorplan removes it: its stored messages on
the broker, its states and the settings of its own beacon. Learned points and walks are kept; a learned room that has
some goes on as a room without receiver. If the node reports again, it is created as usual.

### Per-device rssi@1m

`settings.<id>.config.rssi_at_1m` is the device's own rssi@1m override in ESPresense. Writing it publishes
`espresense/settings/<id>/config` (retained) with `rssi@1m`; `0` or an empty value removes the override so the node
default is used again. This only works for devices for which ESPresense has published a settings entry
(`settings.<id>` exists, e.g. after enrolling or giving the device an alias in ESPresense).

### Calibration button `calibrate2m`

In the *Floorplan* tab select a device and press *Calibrate 2 m*: a window shows the countdown, the number of values and the
result or the reason of a failure. For NSPanels you can choose what is corrected:

- **the device** (`rssi@1m`): how loud it is. Counts for all receivers, so do it once per device.
- **the panel** (`rx_offset_rssi`): how well it receives. Counts for this panel only and evens out differences between panels.
  First correct the device at one panel, then the offset of the others.

For each device and node there is also a button state `devices.<id>.<node>.calibrate2m`, which corrects the device:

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
Then select the device in the tab *Setup*, step *Devices*.

## NSPanels as receivers

This part is optional and only for those who have NSPanels anyway; the adapter does not need them. Its tab *NSPanels* is
only shown when the adapter nspanel-lovelace-ui is installed, or when
[receivers with their own firmware](#protocol-for-receivers-with-their-own-firmware) are switched on in the tab *Advanced*.

The panels need a special Tasmota firmware with the BLE driver. If you want to use this, ask ticaki for it, e.g. in the
[forum thread](https://forum.iobroker.net/topic/71189/test-adapter-espresense).

NSPanels running a Tasmota image with the BLE driver (`nlui-ble`) can be used as receivers next to or instead of
additional ESPresense nodes. Every panel becomes a room. The panels only deliver raw values; the adapter recognises the
devices and calculates the distance, with the same device ids as the ESPresense nodes. This is a second, optional MQTT
connection (tab *NSPanels*, off by default). The first connection stays required, the device list and the keys of
enrolled phones come from there.

1. Enable *Connect to the NSPanels*, save. In the settings of the NSPanel adapter press the button for the MQTT access,
   then select the instance here, press *Get access* and **save** (the password is sent only once). With an external
   broker or an older NSPanel adapter enter the data by hand. The internal broker uses a self-signed certificate:
   switch off *Check the certificate*.
2. Switch on the BLE scanner and save. Until then the adapter only listens. No other program may control the scanner of
   the panels at the same time.
3. Only the devices selected in the tab *Setup* are reported, everything else is filtered on the panel. **Without a selection the
   panels report nothing** (unlike ESPresense nodes). *Search devices* shows everything the panels recognise for 5
   minutes, strongest signal first; mark the devices, take them over and save. Entries marked *not unique* change or are
   shared by many devices.
4. Optional: room names. Without an entry the name of the panel is used. A room must not have the name of a real node.

With the scanner on, the panels also send a BLE signal every 30 seconds (setting *Panels send a BLE signal
themselves*, 0 = off; the panel firmware must support it). Nodes and panels hear it, a panel appears as
`devices.node_<panel room>.<receiver>`. Panels also report the ESPresense nodes they hear (`devices.node_<node>.<panel room>`). For all links between receivers, also between nodes, the adapter writes once per
hour `rssiHour` (dBm without receiver offset, mean of the middle half of the readings) and `rssiHourCount`; hours with
fewer than 40 readings are skipped. Slow changes show e.g. humidity or moved furniture.

To stop, switch off the scanner and save **before** you disable the connection or delete the instance, otherwise the panels
go on scanning.

`rooms.<panel>.*` of a panel only contains states that have an effect: `absorption` (default 2.7), `rx_offset_rssi`
(default 0, reception behind the display), `max_distance` (default 0 = off), `max_distance_ioBroker`, `positionsArray`, status
and telemetry. Calibration with `calibrate2m` works as for nodes. `global.*` commands do not reach panels.

After an outage of a panel or its broker (e.g. a restart of the NSPanel adapter) the last values stay valid for 60 s. The
log level *debug* shows for every device which id, distance and room was chosen and why; keys are never logged.

| State | Description |
|---|---|
| `info.scannerConnection` | Connected to the MQTT broker of the panels (`info.panelConnection` up to 2.1) |
| `scanners.epoch` | Number of the last configuration sent to the panels |
| `scanners.<mac>.name`, `room`, `ip`, `firmware` | Panel and its room |
| `scanners.<mac>.online`, `scanning` | Panel reports / BLE scanner is running |
| `scanners.<mac>.configConfirmed` | The panel uses the configuration of this adapter; `false` for minutes: another program controls it |
| `scanners.<mac>.scannerRequested` | The scanner was switched on by this adapter |
| `scanners.<mac>.lost` | BLE packets lost since the last report |

Up to 2.1 these states were called `panels.*`. The adapter takes over what it needs and removes the old ones. Devices with
their own firmware (see [the protocol](#protocol-for-receivers-with-their-own-firmware)) appear here as well.

## Widget for vis and vis-2

The widget *Device map* (widget set `espresense`) shows the map of the tab *Floorplan* in a view of vis or vis-2: the
picture or the plan of home3d with the devices at their places. Receivers are not shown. The devices are those with an
icon, i.e. the ones chosen in the settings, with the same icons, colours and names.

![Two widgets in a view: with the choice of the floor, and fixed to one floor with furniture and dark colours](img/widget-map.png)

*Left: the choice of the floor with the number of devices per floor. Right: a second widget fixed to one floor, only one
device, with furniture and dark colours.*

With a plan that has several floors one of them is shown; buttons above the map choose another one and tell how many
devices are on each floor. A device whose floor is not known is shown on all of them.

| Attribute | Meaning |
| --- | --- |
| Instance | number of the adapter instance, `0` for `espresense.0` |
| Floor | name of the floor shown first; empty: the base floor of the plan |
| Choose the floor | show the buttons for the floors. Without them the widget stays on the floor named above, e.g. one widget per floor |
| Only these devices | names of the devices to show, comma separated; empty: all |
| Names of the rooms / of the devices | labels in the map |
| Furniture | outlines of the furniture of home3d |
| Dark colours | for a dark background; the background itself is set with the CSS settings of the widget |

![The widget in the editor of vis-2 with its attributes](img/widget-editor.png)

*The widget in the editor of vis-2: widget set `espresense` in the palette, the attributes on the right. In vis 1 it looks
the same.*

The widget asks the adapter every 2 seconds while its view is visible, it does not need any states. The user of vis
therefore needs the right to send messages (`sendTo`), which is the default. After installing or updating the adapter,
vis and vis-2 are restarted to take over the widget; if it is missing, run `iobroker upload vis` or `iobroker upload vis-2`.

## States

`<id>` is the ESPresense device id and `<node>` the node (room) name; characters not allowed in ioBroker ids are
replaced.

### `devices.<id>.*`

| State | Type | Unit | Writable | Description |
|---|---|---|---|---|
| `presense` | boolean | | – | `true` while at least one node reports the device (within `max_distance_ioBroker` if set); reset to `false` after unseenTime. Role `sensor.presence`, kept for compatibility — use `room` / `home` for new setups. |
| `room` | string | | – | Nearest node (ESPresense node or NSPanel) by distance, its id below `rooms.*`, or `not_home`; as in 1.0, also with learned points. The room of the device is in `roomId`/`roomName` |
| `roomId` | string | | – | Current [ioBroker room](#rooms-of-iobroker) (`enum.rooms.…`), `not_home`, or empty if the room has none. Recommended |
| `roomName` | string | | – | Name of the current room in the language of the system; empty if `not_home`. Recommended |
| `roomDistance` | number | m | – | Distance to the node of the current room (updated on room change or change >= 0.2 m) |
| `home` | boolean | | – | [At home](#coming-home) (only with an entrance or entry room). Recommended for presence |
| `setHome`, `setAway` | boolean (button) | | yes | Set the device at home or away by hand (only with an entrance) |
| `presenceEvent` | string | | – | Last presence event: `arrived` or `left` (only with an entrance or entry room) |
| `position` | array (JSON) | m | – | Position `[x,y,z]` (keeps the last value when the device is gone or in a room that is not on the map; `positionQuality` = `-100` means no position) |
| `positionHome3d` | string (JSON) | m | – | Position in the adapter home3d: `{"x":3.42,"y":3.9,"z":-1.85,"reference":"home3d.0/default/main"}`. Only with a fixed [floor plan from 3D Home](#floor-plan-from-3d-home). Keeps the last value when the device is gone: check `roomId` for `not_home` |
| `positionQuality` | number | m | – | RMS residual of the position fit: 0 = perfect, larger = less reliable, `-100` = no position. With learned points: expected error in metres |

### `devices.<id>.<node>.*` (one channel per node that hears the device)

By default `distance`, `distanceConverted`, `rssi`, `rawRssi`, `rssiVar`, `var` and `int` are only written every 10 minutes, the
adapter itself always calculates with every report. Tab *Advanced*, *Write the single values per receiver*: *Current* (after a change of
2 dB or 20 %, at most every 4 seconds), *Now and then* (default) or *Off* (these states are removed).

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
| `unreach` | boolean | | – | The receiver cannot be reached: it is reported as offline, or nothing was heard of it for 5 minutes. ESPresense nodes and NSPanels; also shown at the receiver in the object list |
| `restart` | boolean (button) | | yes | Restart the node |
| `positionsArray` | array (JSON) | m | yes | Node coordinates `[x,y,z]` for the position calculation (adapter only) |
| `max_distance_ioBroker` | number | m | yes | Range limit inside the adapter for room assignment and `presense`; `-1` = off (adapter only) |
| `roomEnum` | string | | yes | [ioBroker room](#rooms-of-iobroker) of this receiver (`enum.rooms.…`), empty = none (adapter only) |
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

A [learned room](#learning-rooms-and-positions) without receiver only has `roomEnum`, `devices` and `occupancy`.

### `areas.<room>.*`

One channel per [ioBroker room](#rooms-of-iobroker) in use, dots of nested ids are replaced by `-`: `devices` (JSON array) and
`occupancy` (number) of all its receivers together.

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

**Does it work with ordinary ESP32 boards, or do I need NSPanels?**
Ordinary ESP32 boards with the ESPresense firmware are the normal case and enough for everything. NSPanels are only an
additional kind of receiver for those who own them.

**All distances are too short (or too long).**
The rssi@1m of the device does not match. Use `calibrate2m` (or set `settings.<id>.config.rssi_at_1m`). If distances
are right at 2 m but wrong farther away, adjust `absorption`. If only one node is off, use its `rx_offset_rssi`.

**Devices are shown in the wrong room or position, although everything is calibrated.**
Walls. [Learn the rooms](#learning-rooms-and-positions).

**The final test fits, but the room is still wrong or changes late.**
A change takes about 15 s, between rooms that are received alike up to a minute or more. The test is a sample at one place. Do
another walk in both rooms; if that does not help, move a receiver, add one, or give both rooms the same ioBroker room.

**Devices flap between two rooms.**
[Teach the rooms](#learning-rooms-and-positions). Without that: increase *Hysteresis* and/or *Minimum time before switching rooms*, calibrate the device, and set
`max_distance_ioBroker` for nodes that "see" through walls. More nodes help most.

**A device shows `not_home` although it is present.**
The device advertises too rarely or a node misses it. Increase *unseenTime* (the room assignment always waits at
least 30 s). With an [entrance](#coming-home) a device that only falls silent inside stays at home.

**A device stays at home although I left.**
The tab *Presence* says why. Add a door sensor to the entrance, teach the room of the entrance and record
[*Not at home*](#coming-home) in front of the door.

**Lots of unknown devices appear.**
These are random/rotating MAC addresses of phones, TVs, headsets, etc. Select the devices you want in the tab
*Setup*, step *Devices* (then only these are processed) and/or use the ESPresense `include`/`exclude`/`query` settings.

**High CPU or system load.**
In the tab *Advanced* choose the profile *Calm* and leave *Write the single values per receiver* at *Now and then* or *Off*. Select
your devices and limit what the nodes report (see above).

**`settings.<id>` disappeared.**
The alias / device settings were removed in ESPresense; the adapter deletes the matching `settings.<id>` tree.

**Writing `rssi_at_1m` does nothing / logs "No ESPresense settings known".**
ESPresense has not published settings for this device yet. Enroll the device or give it an alias in ESPresense, or
use `calibrate2m`, which creates the settings entry.

## Background: learning

Nothing of this is needed for the setup.

**The orientation of the device matters.** The antennas of a phone do not transmit equally in all directions, and the table,
windows and metal nearby reflect. Example of one phone that stayed at the same place on a desk (6 receivers, one learned point
there): the shown position was off by 2.5 m with the screen up, by 1 m with the screen down, nearly exact turned by 30° and 4 m off
turned by another 40°.

What to do about it:

- The device always lies the same way (charging dock, holder): record the place once without moving the device. It is then shown
  nearly exactly.
- It lies differently every time (desk, sofa): turn the device slowly once all the way round while recording. The error is then
  about 1 m, whatever its orientation.

Recording such a place several times in different orientations hardly improves this (simulated).

How it works:

- The raw signal strengths are stored, not distances. Changing `rx_offset_rssi`, `absorption` or `rssi@1m` later does not
  invalidate learned points. Every single report counts, also if the adapter collects messages over a period.
- `max_distance` of an ESPresense node decides what the node reports at all: it is silent about a device it calculates to
  be farther away, and behind walls that distance is far too large (a calibrated phone a few metres away behind a wall can
  count as more than 16 m). The limit also moves with `absorption`, `rx_offset_rssi` and the `rssi@1m` of the device.
  - Off (`0`): the node reports everything it hears. The weak signals from the rooms next door help to tell rooms apart.
    With very many foreign BLE devices around (a flat in a city centre) the node and the broker have more to do.
  - Limited: less traffic, but the node says nothing in rooms where it would still hear the device weakly.
  - The adapter switches it off once per node with the first walk or when learned rooms are switched on. After that the setting is yours.
  - Learned points and walks remember the limit that applied when they were recorded. Silence below that limit does not
    count against a place, so points recorded with different settings stay comparable.
- "Did not hear the device" is information, "was offline" is not: a receiver that fails or is added later is left out.
- Other devices and postures are louder or quieter. A common offset of up to ±10 dB over all receivers is compensated.
- Between the points of a room the position is interpolated, then smoothed like before. It always lies in the recognised room.
- *Hysteresis* and *Minimum time before switching rooms* apply in the same sense: another room has to fit better by this
  percentage for this time, or at least slightly better for most of a minute.
- The worse the points fit, the more the calculation from the distances counts for the position. If nothing fits any more or
  fewer than 3 receivers are left, the room by distance is used again (after 20 or 60 s).
- Whether a device is there at all (`not_home`) is still decided by the distances and `max_distance_ioBroker`.

`positionQuality` then is the **expected error in metres**: in about two of three cases the device lies within this distance,
never less than 0.3 m. It is calibrated with your own points: every point is left out once and found with the others, this is
repeated after every change of the points. A device that fits a learned point fully gets about half a metre. Without learned
points it remains the residual of the fit. A room without receiver only has `rooms.<id>.roomEnum`, `rooms.<id>.devices` and `rooms.<id>.occupancy`.
`devices.<id>.room` and `devices.<id>.roomDistance` stay the nearest node by distance, as without learned points; the learned
room is in `roomId`, `roomName` and the lists of the rooms. It can also be the room of an [entrance](#coming-home). On log level *debug* every position
is explained with signals, best rooms and the points used.

**Points of one device for another:** while learning, the points of the other devices are shown as diamonds. Tap one and record
there without moving the marker: this is a *shared point*, three of them are enough for a second device. From it the
difference between the two devices is known, and the other points of the first device are converted for the second one (and the other way round) until it recorded them itself; a real
measurement always wins. The difference is one value for all receivers, the mean over the receivers of the shared point: at one place the
receivers differ by fading much more than by device. In a room with a shared point the first one of that room is used,
elsewhere the first one of all. From three shared points on the adapter leaves out each of them once and checks whether the
median of all predicts them better; if so, it is used.

**Walls and furniture:** the button next to the plan of 3D Home contains two trials, both **off by default**:

- *Consider walls:* the loss of each wall (way through the material, slanting = more), door, window and piece of furniture is
  estimated from your points, starting from cautious values. Cupboards higher than 1.2 m come from 3D Home and can be classified
  as nearly empty, normal, or full / metal. *Check* (button *Record single points*) compares both variants with your own points, choose the better one.
- *Use the floor plan even without learned points:* room and position are estimated from usual values. A signal may be much
  weaker than expected (unknown obstacles), but hardly stronger, so every receiver limits the distance.

| Simulation, 4 receivers | Right room | Position error (median) |
|---|---|---|
| distances | 55 % | 2.0 m |
| plan without learned points | 72 % | 1.6 m |
| the same, a cupboard is missing in the plan | 63 % (distances: 52 %) | 1.8 m (2.2 m) |
| 1 point per room: without plan / with plan / with walls | 77 / 79 / 80 % | 1.6 / 1.4 / 1.4 m |
| 2 to 5 points per room: without plan / with plan / with walls | 84 / 83 / 83 % | 1.3 / 1.3 / 1.3 m |
| every third room set up, but not learned, 5 receivers: without plan / with plan / with walls | 60 / 79 / 81 % | 1.7 / 1.3 / 1.3 m |

With 2 to 5 points in every room the plan costs a little and gains a little: over 1250 simulated flats the right room was found
in 0.35 ± 0.14 percentage points less, the position was 5 cm better.

In a real flat single signals differed from the expected ones by up to 23 dB, therefore learned points remain the recommended way.

Typical gain in a simulation with walls, noise and changing posture (4 receivers, 7 rooms, 3 of them without receiver): the right
room in 76 % instead of 49 % of the cases, position error (median) 1.5 m instead of 2.3 m. Real flats differ; *Check* and
the final test show the values of yours.

## Protocol for receivers with their own firmware

**Needs version 2.2.0 of this adapter or newer.** Experimental: version 1 of the protocol may still change.

ESPresense nodes recognise the devices themselves. This protocol is for the opposite case: a device that can only listen
to Bluetooth Low Energy and has MQTT, e.g. a smart speaker or a display with a custom firmware. It delivers raw values,
the adapter recognises the devices (also iPhones with changing addresses), filters, smooths and calculates the distance.
No key ever goes to the device. The NSPanels with their Tasmota driver use the same protocol.

**An iPhone still needs one ESPresense node:** a phone is enrolled at a node, and its key comes from there. Without
an enrolled phone such a receiver sees only devices with a fixed identity, e.g. beacons. One node is enough.

- **Specification:** [docs/protocol-nlui-ble.md](/#/docs/adapterref/iobroker.espresense/docs/protocol-nlui-ble.md).
  It stands for itself, with all fields, the behaviour expected of the device, test vectors and a checklist, so that a
  firmware can be written from it alone, by a person or by an AI.
- **Switching it on:** tab *Advanced* > *Receivers with their own firmware*. The devices connect to the same broker as the
  ESPresense nodes. Their settings (scanner, rooms, device search) are in the tab *NSPanels*, their states below
  `scanners.<mac>`. The scanner must be switched on there, else the adapter only listens.
- If your firmware can identify the devices itself, you do not need this: publish in the format of ESPresense
  (`espresense/devices/<device id>/<node>`), that works with every version.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (ticaki) Settings on small screens: the bar of the tabs stays readable, and all headings have their widths (Responsive Design Initiative)
- (ticaki) Floor plan from 3D Home: buildings drawn as very thick walls (a neighbouring house, a garage) no longer make the plan unreadable, they are left out

### 2.2.0 (2026-12-28)
- (ticaki) Receivers with their own firmware: any device that delivers raw BLE readings can be a receiver now, over the normal MQTT connection of the adapter. Switch it on in the tab *Advanced*; the protocol is described in `docs/protocol-nlui-ble.md`
- (ticaki) The protocol tells what was open for a second firmware: the share of listening as a hint, behaviour after a lost connection, the median, the own beacon on older Bluetooth controllers. fixed #247
- (ticaki) The states of the NSPanels are called `scanners.*` and `info.scannerConnection` instead of `panels.*` and `info.panelConnection`; rooms and settings are taken over

### 2.1.0 (2026-12-27)
- (ticaki) New widget *Device map* for vis and vis-2: the map with the devices at their places, without receivers; with several floors the floor can be chosen
- (ticaki) `presense` of the devices has the role `sensor.presence` instead of the deprecated `indicator.reachable`: a phone that left is away, not unreachable
- (ticaki) The tab *NSPanels* is only shown when the adapter nspanel-lovelace-ui is installed (needs admin 8.4 or newer, older versions show it always). It now tells that the panels need a special Tasmota firmware and whom to ask for it

### 2.0.0 (2026-12-26)
- (ticaki) **BREAKING** for scripts: the single values per receiver below `devices.<id>.<receiver>` (`distance`, `distanceConverted`, `rssi`, `rawRssi`, `rssiVar`, `var`, `int`) are only written every 10 minutes now. To get distances and signal levels on change again (at most every 4 seconds), choose *Current* under *Write the single values per receiver* in the tab *Advanced*. Room, position and presence do not depend on them
- (ticaki) New tab *Setup*: leads step by step from the connection over the devices to learned rooms and a final test, on a phone or a computer. A map is optional: none, a picture or the plan of the adapter home3d (3D Home)
- (ticaki) Learned rooms: walk through every room once, then the adapter recognises it by the pattern of all receivers, also rooms without a receiver. A final test shows for every room whether that works better than the nearest receiver; if it does, the learned rooms are switched on for the device by themselves. With a map the position gets better too
- (ticaki) With the first walk, or when learned rooms are switched on, `max_distance` of every ESPresense node is set to 0 once, so that the nodes report weak signals too; it can be limited again afterwards
- (ticaki) New tab *Presence*: entrances with their rooms and door sensors tell who came home and who left, a phone that only falls silent inside stays at home. An own state per device (e.g. from Apple Home) and the new buttons `devices.<id>.setHome` and `setAway` can decide too. The previous entry room settings stay in effect until an entrance is set up
- (ticaki) Rooms of ioBroker: every receiver can be assigned to one, several receivers in a room count as one. New states `devices.<id>.roomId`, `devices.<id>.roomName` and `areas.*` with the devices per room; `devices.<id>.room` stays the nearest node
- (ticaki) Floorplan: a picture as background or the plan of home3d with rooms, walls and several floors, zoom and use on a phone, position for home3d in `devices.<id>.positionHome3d`
- (ticaki) Floorplan: nodes that do not exist any more can be removed together with their messages stored on the MQTT broker; "Calibrate 2 m" shows countdown and result
- (ticaki) NSPanels with BLE image can be used as receivers. They can also send a BLE signal themselves, so that the receivers measure each other
- (ticaki) New state `rooms.<receiver>.unreach` tells that a receiver has failed, also shown in the object list (fixed #230)
- (ticaki) Devices can have an icon and a colour
- (ticaki) The tuning profiles also cover NSPanels and the collecting interval of the adapter, which has its own setting only with "Custom"; new instances start with "Balanced"
- (ticaki) Less load: objects and texts are read only once at the start, which saves time and memory, and `position` and `positionQuality` are only written after a relevant change
- (ticaki) Fixed: restarting a node via the adapter switched the room of devices or reset their values
- (ticaki) Fixed: the distances measured between the nodes were missing in the floorplan as soon as devices were selected in the settings
- (ticaki) Fixed: the internal MQTT server lost stored messages (e.g. settings for the nodes) when other messages arrived at the same time; aedes 2.2.1 with current security fixes
- (ticaki) Fixed: identity resolving keys (IRK) were written to the log
- (ticaki) Repository checker issues fixed (fixed #241)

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