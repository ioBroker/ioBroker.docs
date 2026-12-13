![Logo](admin/epson-esc-vp21.png)
# ioBroker.epson-esc-vp21

[![NPM version](https://img.shields.io/npm/v/iobroker.epson-esc-vp21.svg)](https://www.npmjs.com/package/iobroker.epson-esc-vp21)
[![Downloads](https://img.shields.io/npm/dm/iobroker.epson-esc-vp21.svg)](https://www.npmjs.com/package/iobroker.epson-esc-vp21)
![Number of Installations](https://iobroker.live/badges/epson-esc-vp21-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/epson-esc-vp21-stable.svg)

**Tests:** ![Test and Release](https://github.com/Azador/ioBroker.epson-esc-vp21/workflows/Test%20and%20Release/badge.svg)

## epson-esc-vp21 adapter for ioBroker

Adapter for [Epson projectors](https://epson.com/projectors) with ESC/VP21 support via TCP/IP (ESC/VP.net, e.g. EH-TW5650).

The projector sends status changes by itself to open connections, so changes are normally updated within seconds.
If the connection is lost, the adapter reconnects automatically.

## Configuration

| Option          | Default  | Description                                                                 |
|-----------------|----------|-----------------------------------------------------------------------------|
| Network address | (empty)  | IP address or hostname of the projector (required)                          |
| Port number     | `3629`   | TCP port of the ESC/VP.net interface                                        |
| Poll interval   | `60`     | Seconds between two polls of all values (normally not critical, see above)  |
| Device type     | Generic  | Selects additional data points that only exist on some projectors           |

The device type "Generic" should work for all Epson projectors that support ESC/VP21.
If you select your device type, the adapter shows additional objects that do not exist on all devices.

Supported device types:

* Generic
* Epson EH-TW5650
* Epson EH-LS12000

If your projector is missing in the list, let me know.

## States

All states are created below `epson-esc-vp21.<instance>.projector`:

| State                                                                          | Writable | Description                                                          |
|--------------------------------------------------------------------------------|----------|----------------------------------------------------------------------|
| `state`                                                                        | yes      | Power on (`true`) / standby (`false`)                                |
| `power_state`                                                                  | no       | Detailed power state, e.g. `Lamp on`, `Warmup`, `Standby, network on` |
| `lamp_hours`, `operation_time`                                                 | no       | Lamp hours / operation time in hours                                 |
| `serial_number`, `wfd_display_name`                                            | no       | Information reported by the projector                                |
| `signal`                                                                       | no       | Signal status, e.g. `0` no signal, `1` 2D, `2` 3D, `255` not supported |
| `error_code`, `error`                                                          | no       | Error code reported by the projector (`0` = no error) and its description; not for EH-TW5650 (not supported) |
| `source`, `aspect`, `color_mode`, `gamma`, `frame_interpolation`, `luminance`, `ovscan` | yes | Selections, the values are the codes of the projector (see below) |
| `brightness`, `contrast`, `sharpness`, `color_temperature`, `tint`, ...         | yes      | Picture settings (0 – 255)                                           |
| `auto_keystone`, `auto_source_search`, `illumination`, `horizontal_reverse`, ... | yes    | Switches                                                             |
| `volume`, `horizontal_position`, `vertical_position`, `tracking`, ...          | yes      | EH-TW5650 only                                                       |
| `zoom`, `focus`, `vertical_lens_shift`, `horizontal_lens_shift` (0 – 1023), ... | yes     | EH-LS12000 only                                                      |

Several data points are only returned by the projector if it is switched on (e.g. in case of the Epson EH-TW5650,
only `state`, `power_state`, `lamp_hours` and `serial_number` are set while the projector is in standby).
The selections use the parameter codes of the ESC/VP21 command, e.g. `30` for the source HDMI1 or `A0` for HDMI2
(`luminance` and `ovscan` are numbers, `A0` is `160`). For the device types EH-TW5650 and EH-LS12000 the states
contain the list of the codes with their names; for the device type `generic` any two-digit code can be written.
Values that the projector does not support are set to `null` (numbers, switches) or `n/a` (texts).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**

-->
### 0.5.0 (2026-12-13)
* (Azador) Admin translations moved to the short i18n file format
* (Azador) Removed obsolete devDependencies eslint and @eslint/js
* (Azador) Release script now pauses for a manual review before committing
* (Azador) Dependabot now runs on a cron schedule
* (Azador) Source, aspect ratio, color mode, gamma, frame interpolation, luminance and overscan can be changed; the states list the values of the EH-TW5650 and EH-LS12000
* (Azador) New states `signal` (signal status) and `error_code` / `error` (error state of the projector)
* (Azador) Fixed the power state reported by the projector on its own (IMEVENT): it was shown as `Cooldown` while the projector was on, and the prompt of the message was taken as reply to the pending command
* (Azador) All data points are read again when the projector reports a change, e.g. of the input
* (Azador) The adapter waits up to 60 s for a reply (the projector answers late e.g. during warmup or after switching the input or the lamp mode) instead of reconnecting after three timeouts of 10 s; late replies are no longer taken as reply to the next command
* (Azador) Overscan "Auto" (code A0) is read correctly instead of being set to `null`

### 0.4.0 (2026-12-09)
* (Azador) **Breaking:** State `projector.ht_soft_focus_detail` (EH-LS12000 only) renamed to `projector.hr_soft_focus_detail`; the old state is deleted unless it has custom settings (e.g. history)
* (Azador) Fixed Dutch and Chinese names of the projector objects, also on existing installations

### 0.3.3 (2026-12-09)
* (Azador) Network address, port and poll interval are validated on start; the adapter does not connect with an invalid configuration
* (Azador) Default network address is empty instead of "Beamer"
* (Azador) Translated names of the projector objects are no longer overwritten on start
* (Azador) Fixed Polish name of projector.state, removed unused translation, port 65535 allowed in the admin UI
* (Azador) New adapter icon (own drawing instead of a product photo)

### 0.3.2 (2026-12-09)
* (Azador) Added Ukrainian names for the instance objects
* (Azador) Older changelog entries moved to CHANGELOG_OLD.md
* (Azador) Switched to @iobroker/eslint-config and its code formatting

### 0.3.1 (2026-12-08)
* (Azador) Requires admin >= 7.6.20
* (Azador) Timers use the adapter's own setTimeout/clearTimeout
* (Azador) Added Ukrainian translation and translated device type names in the admin UI
* (Azador) Tests also run on Node.js 26, fixed repository checker findings

Older changes can be found in CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2022-2026 Azador <github@lobo.uber.space>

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