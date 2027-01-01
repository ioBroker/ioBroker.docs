![Logo](admin/devices.svg)
# ioBroker.devices

![Number of Installations](http://iobroker.live/badges/devices-installed.svg)
![Number of Installations](http://iobroker.live/badges/devices-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.devices.svg)](https://www.npmjs.com/package/iobroker.devices)

![Test and Release](https://github.com/ioBroker/iobroker.devices/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/devices/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.devices.svg)](https://www.npmjs.com/package/iobroker.devices)

## Device adapter for ioBroker

Manage and create devices for using it in other adapters like material, iot, matter...

**Important: enable tab in admin, like log and scripts**

![Screen](img/screen.png)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## ioBroker.devices Adapter User Manual

### Overview

The `ioBroker.devices` adapter is a component of the ioBroker smart home platform designed to simplify device management by creating and managing virtual devices.

These virtual devices provide a standardized interface for physical devices, making it easier to integrate, script, visualize, and control devices across different manufacturers and protocols.

The adapter ensures consistency in data point naming and structure, reducing the need to modify scripts or visualizations when hardware changes.

It wraps any collection of states in ioBroker (physical **or** virtual) into well‑formed **devices** with rich information:
* `type`, `role`, `smartName`, `color`, `room`, `function`, `icon`, `unit` and more

The result is consumed by dashboards (Material UI, VIS‑2), voice assistants (Alexa/Google), matter adapter, the **iot/cloud** adapter and scripts, giving you a clean, future‑proof object tree.

**Note:** The adapter does **not** poll hardware.

### Purpose

The `ioBroker.devices` adapter serves the following purposes:
- Standardization: Creates virtual devices with consistent data point structures, regardless of the underlying hardware or protocol from different data points.
- Simplified Maintenance: Allows users to swap physical devices without updating scripts or visualizations by remapping data points in the adapter. 
- Enhanced Compatibility: Integrates seamlessly with visualization adapters (e.g., Material UI, VIS), IoT adapters (e.g., Alexa, Google Home).
- User-Friendly: Simplifies device management for beginners while offering flexibility for advanced users.

#### Standardization
Many adapters like mqtt, knx or similarly deliver data points with different names and structures. This adapter creates a virtual device with a consistent structure, making it easier to manage and visualize devices.
It adds automatic roles, units and names to the states.

#### Simplified Maintenance
The `ioBroker.devices` adapter allows users to create virtual devices that can be easily remapped to different physical devices.
This means that if you change a physical device, you don't need to update your scripts, visualizations or history settings; you just need to remap the data points in the adapter.

#### Enhanced Compatibility
The adapter knows what the devices should look like and how to use them. It creates a virtual device with the same structure as the physical device, making it easier to integrate with other adapters.

#### User-Friendly
The `ioBroker.devices` adapter is designed to be user-friendly, making it accessible for beginners while still offering advanced features for experienced users. The intuitive interface allows users to create and manage virtual devices without needing extensive technical knowledge.

## Configuration

Once installed, configure the adapter via the Devices tab in the ioBroker admin interface.

### Creating a Virtual Device

Open Devices Tab in admin.

#### Add Device

- Click the "+" button to create a new virtual device.
- Enter a Name for the device (e.g., "LivingRoomLight").
- Select a Device Type (e.g., Light, Switch, Thermostat) from the predefined list.
- Optionally, assign a Category (e.g., Lighting, Heating) for the organization.

Map Data Points:

For each function (e.g., on/off, brightness), map the virtual device’s data point to the corresponding state of the physical device (e.g., `hm-rpc.0.12345.1.STATE` for a Homematic switch).

Use the interface to browse and select states from other adapters.

Save: Click "Save" to create the virtual device. It will appear under alias.0.<DeviceName> in the Objects tab.

#### Types of Devices

The `ioBroker.devices` adapter supports three main approaches to device creation:

1. Automatically Detected Devices

Some adapters (e.g., ioBroker.zigbee, ioBroker.hm-rpc) already provide a valid structure for the devices, and they will be detected automatically **if some category (function or room) is assigned**.
Without the assigned category, the automatically detected device will not be processed.

2. Linked Devices

Linked devices are virtual devices manually created to mirror a specific physical device’s data points with `ioBroker.linkeddevices`.

It is suggested to use `ioBroker.devices` and `alias.0` branch instead of `linkeddevices`.

3. Aliases

Aliases are lightweight virtual devices that act as shortcuts or simplified references to existing states without creating a full device structure.

You can create a new virtual device in a `alias.0` branch. By selecting the device type, you should fill all required states (marked with *). Optionally, you can add not required states (e.g., humidity by temperature sensor).
For every required state and filled optional state, the adapter creates a structure of aliases.
If you created e.g. a temperature device named `Temperature` and provided both states (temperature and humidity) you will find the following states and channel in `alias.0` branch:
- `alias.0.Temperature` - channel
- `alias.0.Temperature.temperature` - state with unit '°C'. It should have a virtual link to some real state with temperature. If you remove the alias in `ioBroker.devices` adapter, this state will stay without a link.
- `alias.0.Temperature.humidity` - state with unit '%'. This will have a virtual link to real state (e.g., to `hm-rpc.0.JHAGHGJJJ.1.HUMIDITY`). If you remove alias in `ioBroker.devices` adapter, this state will be deleted.

Almost every device type could have additional states (indicators) for battery, connectivity, error and some more else. They are optional, but some adapters (e.g., `material` or `matter`) could interpret it.

For every state, you can provide all settings that aliases support:
- Different states for read and write
- Convert formula for read and write

#### Managing Devices
Edit Device: In the Devices tab, click the pencil icon next to a device to modify its name, type, category, color, name, icon or data point mappings.

Delete Device: Click the trash can icon to remove a virtual device. This does not affect the physical device or its adapter.

Organize Devices: Use categories to group devices (e.g., "Lighting", "Heating") for easier management in visualizations.

### Sensors with fallback sources
If a sensor fails, everything that reads it shows an old value or nothing, even if a second sensor hangs in the same room. The button "Sensors with fallback sources" in the toolbar creates a read-only value with several comparable sensors as sources: the first one in the list that works gives the value.

The value is the state `devices.0.fallback.<name>.value`. Use this ID in aliases, scripts, visualizations and for the history. It has the timestamp of the source, not the time when it was copied.

**This is only for measured values, not for actuators, alarms or safety functions.**

A source is used if

- its object exists, and its unit is the same as the unit of the other sources (a source without unit is accepted),
- its last report is a confirmed number of good quality and not older than the maximum age. What counts is the timestamp: an equal value that is reported again is fresh, and `0` is a value. Choose the maximum age longer than the interval in which the sensor reports. Without a maximum age only the other rules count,
- the value is in the valid range, if there is one,
- its instance runs and is connected (`info.connection`), if the instance runs all the time,
- the state for the reachability of the device does not say the contrary, if there is one, e.g. `UNREACH`.

If the active source fails, the next one that works takes over at once. A better source takes over again only after it has worked for the recovery time (2 minutes by default) without interruption and has reported once more after that. So a single packet does not switch back.

If no source works, the value is `null` with the quality `0x01`: neither `0` nor the old value.

The instance of this adapter does the work: while it is stopped, the value stays as it is, with its old timestamp.

Next to `value` there are these states:

| State        | Meaning                                                                                                                         |
|--------------|---------------------------------------------------------------------------------------------------------------------------------|
| `sourceId`   | ID of the active source, empty if there is none                                                                                 |
| `sourceTs`   | time of its last report                                                                                                         |
| `status`     | `ok` - the first source is used, `fallback` - another one, `unavailable` - none, `error` - the settings are invalid             |
| `reason`     | why the better sources are not used, e.g. `hm-rpc.0.ABC.1.TEMPERATURE: tooOld`                                                  |
| `lastSwitch` | the last change as JSON: `ts`, `from`, `to` and `reason`                                                                        |

The reasons are `missing`, `unit`, `notRunning`, `notConnected`, `noValue`, `type` (not a number), `ack` (not confirmed), `quality`, `range`, `tooOld` and `recovering` (works again, but not yet long enough).

A source must not depend on the value itself, also not over aliases or other sensors with fallback sources. Who creates such a sensor needs the right to read all sources. If not everybody may read a source, the same restriction applies to the value and to the names of the sources.

The system health of admin reports a sensor that has had no value for an hour or has used a fallback source for a day, and one that has changed its source 10 times in 24 hours.

### Device passports
When a battery has to be changed, nobody knows which type is in the device or when it was changed last. The device passport keeps this: name, place, manufacturer, model, serial number, date of purchase, end of the warranty, type and number of batteries, a link to the manual, notes, invoices and a maintenance log. Open it with the button in the line of a device, or all passports with the button "Device passports" in the toolbar.

What the adapter of the device tells (e.g. the model) is shown as detected. What you enter has priority and is never overwritten. The end of the warranty is not calculated from the date of purchase.

**Only administrators can see and change the passports and open the invoices.**

#### Which device a passport belongs to
A passport has an ID of its own and is stored in this adapter (`devices.0.passports` and the files in `devices.0.passportFiles`), not in the objects of the device. So it stays when an adapter deletes these objects. It finds its device again by a fixed identifier:

| Adapter                | Identifier                                                  |
|------------------------|-------------------------------------------------------------|
| `zigbee`               | IEEE address                                                |
| `hm-rpc`               | address of the device                                       |
| `shelly`               | MAC address                                                 |
| `tuya`                 | UUID and MAC address                                        |
| `matter`               | serial number, if the device tells it                       |
| `ble`                  | public address                                              |
| other adapters         | `native.mac` and `native.serialNumber` of the device object |

- If exactly one passport has the identifier, the device is assigned without asking, also with a new ID or in another adapter. The history of the assignment shows it, and you can remove the assignment.
- If the object has another identifier than before, the device was probably replaced. The passport and the system health of admin ask you. A new device gets a new passport with the same name, place and battery type, which refers to the old one. The old passport keeps its log and purchase data.
- Without an identifier the passport follows the ID of the object. Check the assignment after you have paired such a device again.
- A passport without a device stays in the list. You can assign any object by hand.

An alias shows the passports of the devices it points to. For something without own objects, e.g. a lamp behind an actuator, create a passport for the alias itself. It stays when the alias is renamed.

Passports are part of the backup of ioBroker. **If you delete the instance of this adapter, all passports are lost.** Their files, with the invoices, stay in `iobroker-data/files/devices.0.passportFiles` until you delete this folder by hand.

### Web components of other adapters
Adapters can bring web components (`common.webComponents`, see [`@iobroker/web-components`](https://github.com/ioBroker/web-components)). In the edit mode, "Add widget" lists them with the widgets of their adapter, and a component becomes a tile like any other widget.

The settings dialog of such a tile shows the size and the color of the tile and then the settings of the component, rendered by JSON-Config. A setting of type `selectSendTo` or `autocompleteSendTo` gets its options from the adapter via `sendTo`, as in JSON-Config. Without `instance` in the setting, devices asks the first instance of the adapter that brings the component (`<adapter>.0`), not `devices.0`. The same applies to the forms a component opens as a dialog.

## Type of devices
This adapter is built with the help of `type-detector`. All possible devices could be found [here](https://github.com/ioBroker/ioBroker.type-detector/blob/master/DEVICES.md) 

## Video
[![Video](https://img.youtube.com/vi/0Aecm5YAk7M/0.jpg)](https://www.youtube.com/watch?v=0Aecm5YAk7M)

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@GermanBluefox) Updated axios to 1.23.0 (security fixes)

### 4.5.0 (2026-12-26)
* (@GermanBluefox) Added `tile.html`: shows a single widget for the mobile apps
* (@GermanBluefox) The button "Delete" in the settings of a tile asks first: before, a click on it deleted the tile at once
* (@GermanBluefox) Fixed: the channel `info` was missing, which the health check of admin reported
* (@GermanBluefox) Added sensors with fallback sources: a read-only value that takes the next sensor when the preferred one fails (#782)
* (@GermanBluefox) Added device passports: battery type, purchase data, invoices and a maintenance log that stay when a device is paired again (#781)
* (@GermanBluefox) Added the device type `presence` (presence sensors, e.g. mmWave radar, and the presence of persons) with its own widget, and the symbol for present persons in the state of a room
* (@GermanBluefox) Camera widget: privacy, night vision, image, speaker and microphone, status light, recording, pan/tilt/zoom with saved positions and a button to take a picture, for the states of Matter cameras
* (@GermanBluefox) Media player widget: buttons for power, rewind and fast forward, and the genre. TV widget: rewind and fast forward also with own states
* (@GermanBluefox) Updated type-detector to 6.4.0
* (@GermanBluefox) Fixed: renaming a detected device of another adapter deleted its original datapoints. Now only the name is changed, and the dialog does not offer to delete its datapoints anymore
* (@GermanBluefox) Fixed: saving the properties of a device that is a single state overwrote the role of this state, so the device was not detected anymore

### 4.4.9 (2026-12-21)
* (@GermanBluefox) Widgets: on a phone the widgets stand two to a row, so a 2×1 widget (weather, clock, map) fills the whole width; before, phones of 430 to 600 px got three columns and a 2×1 widget only two thirds of the width
* (@GermanBluefox) Sensor widgets: big value beside the symbol in the 1×1 size of the ioBroker themes
* (@GermanBluefox) Universal widget: decimal comma, decimal places and colour levels for states of type `mixed`
* (@GermanBluefox) Universal widget: history of the state in the background
* (@GermanBluefox) Info widget: values of devices with several values are shown at once
* (@GermanBluefox) Widgets: sorted or grouped widgets can be deleted again
* (@GermanBluefox) Added the device type `modeSelect`: the tile shows the mode and lets you choose another one
* (@GermanBluefox) Slider widget: the choice of a mode opens in the ioBroker themes too
* (@GermanBluefox) Updated packages

### 4.4.8 (2026-12-13)
* (@GermanBluefox) Widgets: the web components of adapters that list them in the short form of `@iobroker/web-components` (an object with the manifest path in `manifest`, e.g. trips, flow, echarts) are offered as tiles too; up to now the backend passed only plain paths to the page
* (@GermanBluefox) Widgets: the gauge shows the history of its state in the background of the tile, if the state is recorded; the period (or off) is chosen in the settings of the gauge

### 4.4.7 (2026-12-12)
* (@GermanBluefox) Widgets: in the ioBroker themes the logo of the start page ends at the bottom with the letters of the title and keeps a little more distance to it, instead of floating centred between the date and the title
* (@GermanBluefox) Widgets: blinds in the ioBroker themes show their position as a fill of the 1×1 and 1×½ tiles, as the dimmer shows its brightness, but upright and like the blind itself: the fill comes down from the top as far as the blind is closed, a closed blind fills the whole tile; a curtain fills from both sides to the middle

### 4.4.6 (2026-12-12)
* (@GermanBluefox) Widgets: the themes "ioBroker Dark" and "ioBroker Light" are at the top of the theme list
* (@GermanBluefox) Widgets: blinds in the ioBroker themes: the symbol has the size of the other symbols on a round plate again (it was bigger and oval and pushed the position onto the name), and the 1×1 and 1×½ tiles are worked as in the other themes: drag up/down (curtain: sideways) to set the position, tap to open, stop or close
* (@GermanBluefox) Widgets: the buttons for the background image (upload, camera, browse) keep the width of their text in a narrow settings dialog and wrap to a second line, instead of the text running over the frame

## Third-party notices
The Aura themes of the widgets take their look - the palette, the shadows and the tile animations - from
[Aura domu](https://github.com/krystianokris/aura-domu), published under the MIT License:

MIT License

Copyright (c) 2026 krystianokris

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

## License
MIT License

Copyright (c) 2019-2026 bluefox <dogafox@gmail.com>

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