![Logo](admin/wifilight.png)
# ioBroker.wifilight 

![Number of Installations](https://iobroker.live/badges/wifilight-installed.svg)
![Number of Installations](https://iobroker.live/badges/wifilight-stable.svg)
[![NPM version](https://img.shields.io/npm/v/iobroker.wifilight.svg)](https://www.npmjs.com/package/iobroker.wifilight)

![Test and Release](https://github.com/iobroker-community-adapters/iobroker.wifilight/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/wifilight/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.wifilight.svg)](https://www.npmjs.com/package/iobroker.wifilight)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Getting started

Control Wi-Fi lighting controllers on your local network. The current development version requires Node.js 22.19.0 or later, js-controller 6.0.11 or later and Admin 7.7.22 or later.

1. Connect the controller or Mi-Light bridge to your network. Reserve its IP address in your router so that the device ID stays stable.
2. Install **wifilight** in ioBroker Admin, create an instance and open its settings.
3. Select **Discover devices**. If the controller is missing, add a row manually. Discovery uses UDP broadcasts, which may not cross network boundaries.
4. Check the name, IP address, controller type and port. Set the poll interval in seconds (5–600, default 30) for devices that report their status.
5. Save the settings. In **Objects**, expand `wifilight.0` (or your instance number) and select the device. For example, a controller at `192.168.1.50` uses `wifilight.0.192_168_1_50`.

| Controller type in Admin | Default port |
| --- | ---: |
| LW12, LD382, LD382A, LD686, UFO | 5577 |
| MiLight, MiLightRGB, MiLightW | 8899 |

### Choosing a Wi-Fi LED controller

When the model number is missing, check which app the product listing recommends for setup. Support for the **Magic Home** or **Magic Home Pro** app is a useful clue, but firmware and local protocols vary. App support alone does not guarantee compatibility with this adapter.

<img src="docs/magic-home-pro.png" width="40" alt=""> **Magic Home Pro** · [Google Play (Android)](https://play.google.com/store/apps/details?id=com.zengge.wifi) · [App Store (iOS)](https://apps.apple.com/app/id1187808229)

<img src="docs/magic-home-controller.png" width="420" alt="Example of a 12–24 V Wi-Fi RGB LED controller">

*Example of a Wi-Fi RGB controller.*

## Controlling a light

Available states depend on the controller. To try a single change, write `true` to `on`, then set `bri` to `50`. When sending commands from scripts, use `ack: false`.

| State | Value or action |
| --- | --- |
| `on` | Switch the light on or off with `true` or `false`. |
| `bri` | Brightness from 0 to 100%. |
| `r`, `g`, `b`, `w` | Set one color channel from 0 to 255. Other channels retain their values. |
| `rgb` | RGB hex color, for example `#FF8000` for orange. |
| `trans` | Transition duration in tenths of a second. A value of `20` means two seconds. |
| `refresh` | Write `true` to request a status update. The adapter resets the state. |
| `reachable`, `unreachable` | Read-only connection indicators. An unknown value means the adapter has no confirmed status yet. |

### Combining commands

Write one of these strings to the device's `command` state. Use lowercase keys. You can separate assignments with commas or semicolons and use either `:` or `=`.

| Command | Effect |
| --- | --- |
| `on` | Switch on. |
| `{on:0}` | Switch off. |
| `r=255; g=128; b=0` | Set the RGB channels to orange. |
| `red:0` | Clear red while retaining green and blue. |
| `{r:0,g:0,b:255,transition:20}` | Fade the RGB channels to blue over two seconds. |
| `bri:50` | Set brightness to 50%. |

You can also use `off` to clear the RGB channels, `w` for white and `sat` for saturation where supported.

## Troubleshooting

- **Discovery finds nothing.** Check that the adapter and controller share a broadcast network, or enter the device manually.
- **The device is unreachable.** Check power, IP address, port and controller type. The adapter retries interrupted connections automatically.
- **No reachability indicators appear.** Mi-Light devices do not provide these states. Check the light itself to confirm that it received a command.

## Credits

Originally created by [soef](https://github.com/soef/ioBroker.wifilight), now maintained by the ioBroker community.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**
- (reloxx13) Added an `unreachable` indicator for devices that report reachability (#623).
- (reloxx13) Device names now follow changes to the adapter configuration (#622).
- (reloxx13) Fixed UDP error handling and broadcast timing during device discovery (#621).
- (reloxx13) Fixed crashes when changing `trans` or running JSON programs (#620).
- (reloxx13) Fixed split TCP frames, malformed MagicHome v2 messages and LW12/MiLightRGB handling (#619).
- (reloxx13) Added automatic reconnection with backoff after temporary socket errors or unexpected disconnects (#618).
- (reloxx13) Fixed startup in compact mode (#617).
- (reloxx13) Updated release tooling and dependencies, removed the unused translation dictionary and verified Node.js 22, 24 and 26 support (#630, #631, #632).
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now

### 2.0.3 (2025-01-29)
* (bluefox) Trying to reconnect after the EHOSTUNREACH error code
* (mcm1957) Dependencies have been updated

### 2.0.1 (2024-09-06)
* (bluefox) Corrected error with array comparison
* (bluefox) Added tests

### 2.0.0 (2024-09-05)
* (bluefox) The adapter was completely refactored
* (bluefox) Added compact mode
* (bluefox) JSON config GUI added

### 1.3.5 (2024-09-04)
* (bluefox) Formatting of the code

### 1.3.4 (2024-09-03)
* (bluefox) Formatting of the code

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker Community Developers, 2019-2020 soef <soef@gmx.net>, 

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