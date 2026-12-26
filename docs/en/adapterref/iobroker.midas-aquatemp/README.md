![Logo](admin/midas-aquatemp.png)

# ioBroker.midas-aquatemp

[![NPM version](https://img.shields.io/npm/v/iobroker.midas-aquatemp.svg)](https://www.npmjs.com/package/iobroker.midas-aquatemp)
[![Downloads](https://img.shields.io/npm/dm/iobroker.midas-aquatemp.svg)](https://www.npmjs.com/package/iobroker.midas-aquatemp)
![Number of Installations](https://iobroker.live/badges/midas-aquatemp-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/midas-aquatemp-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.midas-aquatemp.png?downloads=true)](https://nodei.co/npm/iobroker.midas-aquatemp/)

**Tests:
** ![Test and Release](https://github.com/Miro1310/ioBroker.midas-aquatemp/workflows/Test%20and%20Release/badge.svg)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more
details and instructions on disabling error reporting, please refer to
the [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Use of Sentry reporting
starts with js-controller 3.0.

## midas-aquatemp adapter for ioBroker

## Documentation

### Configuration

| Field                  | Description                                                                                                                                                                                                                                                       |
|------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Username**           | Your Linked-Go cloud account e-mail address. It is strongly recommended to create a dedicated second account for the adapter, as simultaneous logins from other apps may cause conflicts.                                                                         |
| **Password**           | Password for the Linked-Go cloud account.                                                                                                                                                                                                                         |
| **Refresh interval**   | How often the adapter polls the device for new data, in seconds. Minimum is 60 seconds.                                                                                                                                                                           |
| **API Level**          | The cloud API version used to communicate with the device. Start with **API 3** (default). If your device is not found or data is missing, try API 2 or API 1 instead.                                                                                            |
| **Device MAC**         | MAC address of the device as shown in the Linked-Go app. Only required when **Use Device Mac** is enabled.                                                                                                                                                        |
| **Use Device Mac**     | If enabled, the adapter skips the automatic device discovery and connects directly using the MAC address above. Use this if the device cannot be found via the normal device list. Note: the `flowSwitch` state may not be available in this mode on all devices. |
| **Allow insecure TLS** | Disables TLS certificate verification. **For troubleshooting only — not recommended for normal use.**                                                                                                                                                             |

TLS certificate validation is enabled by default. It can only be disabled via the **Allow insecure TLS** adapter setting
above; when active, the adapter logs a warning on startup.

### Online status

| State         | Role                            | Description                                                                                                       |
|---------------|---------------------------------|-------------------------------------------------------------------------------------------------------------------|
| `online`      | `indicator.reachable`           | `true` if the device is reachable via the cloud API. The role is deprecated; the state is kept for compatibility. |
| `unreachable` | `indicator.maintenance.unreach` | Always the inverse of `online`. Used by type-detector (e.g. vis, iot) to detect the online/offline status.        |

### Supported devices

The following devices are confirmed to work with this adapter. Other [Midas](https://www.midas-gmbh.de/) / Poolsana
devices that use the Linked-Go cloud API may also be compatible, but this cannot be guaranteed.

If your device is not listed and you have successfully used it with this adapter, feel free to open an issue or pull
request to add it.

**Confirmed working:**

- Poolsana InverterPro Series (17, 21) with Wifi-Adapter for Midas Inverter-heater
- Poolsana Prime 8
- XPS-50, 5kW, COP5,1, until to 16m³

If you have problems, contact us.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.3.6 (2026-12-26)

- FEAT: #185 Add state `unreachable` (role `indicator.maintenance.unreach`), the inverse of `online`, so that type-detector recognizes the online/offline status

### 1.3.5 (2026-09-27)

- FIX: Detected issues by repository checker
- FIX: #163 Add faktor input for power consumption calculation (default: 1.0)

### 1.3.4 (2026-09-13)

- CHORE: (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
- FIX: #161 No sensor data when useDeviceMac is enabled (device discovery via deviceList was required internally even
  though it is skipped in this mode)

### 1.3.3 (2026-07-25)

- FIX: #138 Correct power consumption calculation to handle decimal values
- FIX: #126 Repository checker and Claude Review for latest repro

### 1.3.2 (2026-07-05)

- FIX: Code style and linting issues

## License

MIT License

Copyright (c) 2024-2026 MiRo1310 <michael.roling@gmx.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.