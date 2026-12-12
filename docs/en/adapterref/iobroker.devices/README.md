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

**Note:** The adapter does **not** poll hardware. It runs as a tab‑only “web” instance → zero CPU/RAM footprint.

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
### 4.4.7 (2026-12-12)
* (@GermanBluefox) Widgets: in the ioBroker themes the logo of the start page ends at the bottom with the letters of the title and keeps a little more distance to it, instead of floating centred between the date and the title
* (@GermanBluefox) Widgets: blinds in the ioBroker themes show their position as a fill of the 1×1 and 1×½ tiles, as the dimmer shows its brightness, but upright and like the blind itself: the fill comes down from the top as far as the blind is closed, a closed blind fills the whole tile; a curtain fills from both sides to the middle

### 4.4.6 (2026-12-12)
* (@GermanBluefox) Widgets: the themes "ioBroker Dark" and "ioBroker Light" are at the top of the theme list
* (@GermanBluefox) Widgets: blinds in the ioBroker themes: the symbol has the size of the other symbols on a round plate again (it was bigger and oval and pushed the position onto the name), and the 1×1 and 1×½ tiles are worked as in the other themes: drag up/down (curtain: sideways) to set the position, tap to open, stop or close
* (@GermanBluefox) Widgets: the buttons for the background image (upload, camera, browse) keep the width of their text in a narrow settings dialog and wrap to a second line, instead of the text running over the frame

### 4.4.5 (2026-12-12)
* (@GermanBluefox) Widgets: the texts of the sphere widget no longer grow beyond the tile; a long alarm text such as "Alarm: Wohnzimmer" ends with "…" instead of being cut off
* (@GermanBluefox) Widgets: rooms get the modern line icons of gui-components that fit their name (sofa for the living room, pot for the kitchen, bed, bath, car, trees and more, also in English, Russian and other languages); in the ioBroker themes each kind of room has its own colour. The dated room icons of the admin give way to them, pictures and emojis picked by the user stay
* (@GermanBluefox) Fixed the warnings of the repository checker: stray compiled files removed from `packages/dm-widgets/src`, the GUI notification uses an adapter timer, dependabot also watches `src-www` and `packages/dm-widgets`, the license is the last section of the README
* (@GermanBluefox) Updated dependencies with security fixes (lodash, ws, follow-redirects, node-forge)

### 4.4.4 (2026-12-12)
* (@GermanBluefox) Widgets: new themes "ioBroker Dark" and "ioBroker Light" in the brand colours: calm surfaces instead of frames; a tile that is on is tinted in the colour of its kind (amber light, teal blinds, orange heating, red open window), its symbol sits on a round plate and its status takes the same colour
* (@GermanBluefox) Widgets: new size 1×½, one column wide with the symbol on the left and name and status on the right, for switches, lights, sensors, alarms and the other device widgets; on dimmers and color lights a swipe sideways dims
* (@GermanBluefox) Widgets: the settings dialog of dimmers, color lights, blinds, alarms and images shows the name of the widget instead of "Image settings"
* (@GermanBluefox) Widgets: windows, doors and contacts can say "open is the good state" (e.g. shore power): the status line shows them green with the active text while open and red with the inactive text while closed, not as an open door
* (@GermanBluefox) Updated @iobroker/gui-components to 10.4.15: line icons in the icon selector

### 4.4.3 (2026-12-11)
* (@GermanBluefox) Widgets: new widget "Sphere" - a cube in four dimensions, a pearl, a swarm of points or a crystal; the rooms sit on it, every event and every small update runs through it, with color presets or own colors
* (@GermanBluefox) README: the MIT notice of Aura domu, whose look the Aura themes borrow
* (@GermanBluefox) Widgets: the dialog "Add widget" was transparent with the Aura themes
* (@GermanBluefox) Widgets: new sizes that span the whole row, ½, one or two rows high; the Sphere offers them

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