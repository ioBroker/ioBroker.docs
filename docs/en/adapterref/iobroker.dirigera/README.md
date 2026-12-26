![Logo](admin/dirigera.png)

# ioBroker.dirigera

Connects the [IKEA DIRIGERA hub](https://www.ikea.com/gb/en/p/dirigera-hub-for-smart-products-white-smart-50503409/)
to ioBroker over its local API. Every device paired to the hub, Zigbee and Matter alike, its
scenes and remote button presses appear as states. No cloud, no IKEA account, no Matter pairing.

> This adapter is not made or endorsed by IKEA. The hub's local API is not documented by IKEA; a
> hub firmware update could change it.

## Requirements

Node.js 22.12 or newer (the hub library is ESM-only and is loaded with `require()`), js-controller
6.0.11 or newer, admin 7.6.20 or newer.

## Setup

1. Install the adapter and open the instance settings.
2. Press **Find hub**, or enter the hub's IP address (your router lists it).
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

The STYRBAR has one `lastPress` for all four buttons: the hub reports that a button was pressed, but
not which one. The BILRESA with two buttons appears as one device per button, each with its own
`lastPress`.

Devices removed from the hub are not deleted by default: `unreachable` turns true. Delete their
objects by hand if they are gone for good, or turn on **Delete objects of removed devices** in the
instance settings. The adapter then deletes the objects of a device, including settings such as
history and room, when the hub reports its removal and no longer lists it. Devices removed while the
adapter was not connected, and scenes, still have to be deleted by hand.

## Reporting problems

The adapter was developed without a hub of its own, against recorded data. If a device is missing,
shows wrong values or a command does nothing: press **Create diagnostics file** in the instance
settings, download `diagnostics.json` under Admin → Files → `dirigera.0`, and attach it to a
[GitHub issue](https://github.com/typhosj/ioBroker.dirigera/issues). The adapter replaces names and
removes pairing codes, serial numbers, location, media and user data. Look through the file before
you post it, and delete it under Files afterwards: anyone with access to the ioBroker files can read it.

Wanted in particular: whether blinds move in the right direction, whether energy values are in
kWh, and which remotes report button presses.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.0 (2026-12-25)

- (typhosj) New option, off by default: delete the objects of a device when it is removed from the hub (#13)
- (typhosj) The settings page says where to find the diagnostics file, and the message after creating it is shorter (#12)

### 0.1.3 (2026-12-20)

- (typhosj) Every button event from the hub is written to the debug log with its full content, to find out how remotes with several buttons can be told apart (#5)

### 0.1.2 (2026-12-09)

- (typhosj) The device state `isReachable` is replaced by `unreachable` (true when the hub cannot reach the device), with the role the type detector expects; existing objects are converted on start

### 0.1.1 (2026-12-09)

- (typhosj) The hub certificate check can no longer be turned off from outside the adapter
- (typhosj) The hints in the instance settings use the full width on every screen size
- (typhosj) The instance settings and their messages are translated correctly into all eleven admin languages
- (typhosj) Hub IDs with capital letters get object IDs in lower case, so no two differ only in case

### 0.1.0 (2026-12-08)

- (typhosj) Initial release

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