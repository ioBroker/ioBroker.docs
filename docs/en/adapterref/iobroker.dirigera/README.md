![Logo](admin/dirigera.png)

# ioBroker.dirigera

Connects the [IKEA DIRIGERA hub](https://www.ikea.com/gb/en/p/dirigera-hub-for-smart-products-white-smart-50503409/)
to ioBroker over its local API. Every device paired to the hub, Zigbee and Matter alike, its
scenes and remote button presses appear as states. No cloud, no IKEA account, no Matter pairing.

> This adapter is not made or endorsed by IKEA. The hub's local API is not documented by IKEA; a
> hub firmware update could change it.

## Why not Matter?

ioBroker can also reach the hub over Matter. This adapter has two advantages:

- **Pair once.** The hub's Matter bridge passes on only the Zigbee devices. Every Matter device
  paired to the hub has to be shared with ioBroker one by one, each with its own pairing code. This
  adapter pairs with the hub once and then has all devices.
- **Same view as the IKEA app.** The adapter reads the data the hub itself holds, so devices, rooms
  and values match the app. Scenes are included.

## Requirements

Node.js 22.12 or newer (the hub library is ESM-only and is loaded with `require()`), js-controller
6.0.11 or newer, admin 7.6.20 or newer.

## Setup

1. Install the adapter and open the instance settings.
2. Press **Find hub**, or enter the hub's IP address (your router lists it). Give the hub a fixed
   IPv4 address in the router; an IPv6 address may change, and the adapter then loses the hub.
3. Press **Pair with hub**, then press the action button on the underside of the hub within
   60 seconds.
4. Save. `info.connection` turns true and the devices appear under `dirigera.0.devices`.

## States

| State | Meaning |
|---|---|
| `devices.<id>.unreachable` | Device not reachable by the hub |
| `devices.<id>.info.*` | Model, firmware, room, last seen, firmware update status |
| `devices.<id>.isOn`, `lightLevel`, `colorTemperature`, `colorHue`, `colorSaturation` | Lights |
| `devices.<id>.isOn` | Outlets: switch on and off |
| `devices.<id>.blindsTargetLevel` / `blindsCurrentLevel` | Blinds, 100 = open (target writable) |
| `devices.<id>.blindsState` | Blinds movement: `stopped`, `up`, `down` |
| `devices.<id>.stop` | Blinds: write `true` to stop the movement |
| `devices.<id>.currentActivePower`, `currentVoltage`, `currentAmps`, `totalEnergyConsumed` | Outlets and energy sensors |
| `devices.<id>.childLock`, `statusLight` | Outlets and air purifiers: button lock and status LED |
| `devices.<id>.fanMode` | Air purifier: 0 off, 1 auto, 2 low, 3 medium, 4 high, 5 on |
| `devices.<id>.filterAlarmStatus`, `filterElapsedTime`, `filterLifetime` | Air purifier filter: replace indicator, minutes used, minutes of lifetime |
| `devices.<id>.currentTemperature`, `currentRH`, `currentCO2`, `currentPM25`, `vocIndex` | Air quality sensors (`currentPM25` also on air purifiers) |
| `devices.<id>.isDetected`, `isOpen`, `waterLeakDetected`, `illuminance` | Other sensors |
| `devices.<id>.batteryPercentage` | Battery |
| `devices.<id>.lastPress` | Remote: `singlePress`, `doublePress`, `longPress` (written on every press) |
| `scenes.<id>.trigger` | Write `true` to run the scene |

Switches, levels, colours, the fan mode, child lock and status light are writable where the device
reports that it accepts them; otherwise they are read-only. A value you write is confirmed
(`ack: true`) when the hub reports it back; a value equal to the current one is confirmed at once,
without a request to the hub.

The hub reports some products as several devices, for example the GRILLPLATS plug (outlet and energy
meter) and the TIMMERFLOTTE sensor (temperature and humidity). The adapter joins them to one device.
A state that several parts have is in a channel per part: a remote with two buttons, such as the
BILRESA, has `devices.<id>.part1.lastPress` and `devices.<id>.part2.lastPress`.

The STYRBAR has one `lastPress` for all four buttons: the hub reports that a button was pressed, but
not which one.

Devices removed from the hub are not deleted by default: `unreachable` turns true. Delete their
objects by hand if they are gone for good, or turn on **Delete objects of removed devices** in the
instance settings. The adapter then deletes the objects of a device, including settings such as
history and room, when the hub reports its removal and no longer lists it. Devices removed while the
adapter was not connected, and scenes, still have to be deleted by hand.

A device that is paired with the hub again gets a new ID there. The adapter recognizes it by its
serial number and model and keeps its objects, including history, room and the IDs used in scripts.
For this:

- This version of the adapter must have been connected to the hub before the device is paired again.
- **Delete objects of removed devices** should be off meanwhile. Otherwise the objects are deleted when
  the hub removes the device before it lists the new one.
- Serial number and model must be unique. If several devices share them, the device gets new objects.

## Reporting problems

The adapter was developed without a hub of its own, against recorded data. If a device is missing,
shows wrong values or a command does nothing: press **Create diagnostics file** in the instance
settings, download `diagnostics.json` under Admin → Files → `dirigera.0`, and attach it to a
[GitHub issue](https://github.com/typhosj/ioBroker.dirigera/issues). The adapter replaces names and
removes pairing codes, serial numbers, location, media and user data. A serial number leaves a
four-character `serialHash`, which shows whether a device kept its number after pairing again. Look through the file before
you post it, and delete it under Files afterwards: anyone with access to the ioBroker files can read it.

Wanted in particular: whether blinds move in the right direction, whether energy values are in
kWh, and which remotes report button presses.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.5.0 (2026-12-28)

- (typhosj) **Breaking:** The object IDs of all devices no longer end in a number such as `_1`; until now this applied only to devices that the hub marks as one product (reported in the forum)
- (typhosj) The old objects of these devices are deleted, including settings such as history and room; scripts, aliases and visualizations need the new IDs
- (typhosj) A device that is paired with the hub again is recognized by its serial number and keeps its objects, including history and room (reported in the forum)
- (typhosj) New state `info.serialNumber`

### 0.4.0 (2026-12-27)

- (typhosj) "Find hub" prefers the IPv4 address of the hub and takes an IPv6 address only when the hub reports no other (reported in the forum)
- (typhosj) The diagnostics file has a short hash in place of each serial number, to find out whether a device keeps its number when it is paired again (reported in the forum)
- (typhosj) README: advantages over connecting the hub through Matter (reported in the forum)

### 0.3.0 (2026-12-26)

- (typhosj) **Breaking:** Products that the hub reports as several devices, such as GRILLPLATS plugs and TIMMERFLOTTE sensors, are now one device with a new object ID (reported in the forum)
- (typhosj) The old objects of these devices are deleted, including settings such as history and room; scripts and visualizations need the new IDs
- (typhosj) Settings page: "Pair with hub" looked like plain text and is now a filled button, and all buttons are aligned on the left (reported in the forum)

### 0.2.0 (2026-12-25)

- (typhosj) New option, off by default: delete the objects of a device when it is removed from the hub (#13)
- (typhosj) The settings page says where to find the diagnostics file, and the message after creating it is shorter (#12)

### 0.1.3 (2026-12-20)

- (typhosj) Every button event from the hub is written to the debug log with its full content, to find out how remotes with several buttons can be told apart (#5)

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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