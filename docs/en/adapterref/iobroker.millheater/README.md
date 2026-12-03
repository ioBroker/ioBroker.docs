![Logo](admin/millheater.png)

# ioBroker.millheater

![Number of Installations](https://iobroker.live/badges/millheater-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/millheater-stable.svg)
[![NPM version](https://img.shields.io/npm/v/iobroker.millheater.svg)](https://www.npmjs.com/package/iobroker.millheater)
[![Downloads](https://img.shields.io/npm/dm/iobroker.millheater.svg)](https://www.npmjs.com/package/iobroker.millheater)
[![Test and Release](https://github.com/webbummler/ioBroker.millheater/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/webbummler/ioBroker.millheater/actions/workflows/test-and-release.yml)

## About

The `millheater` adapter integrates Mill heaters into ioBroker using the local API of the heater.

The adapter is designed for smart heating automation. It provides the values and controls needed to operate Mill devices from ioBroker, for example to use available photovoltaic (PV) surplus power for heating.

For this purpose, select **`Control individually`** as the operating mode on the heater. In this mode, the heater follows the target temperature set by ioBroker instead of its weekly program or timers. Depending on the heater type, ioBroker can also adjust the available heating power.

This makes it possible, for example, to use available PV surplus power for heating by automatically adjusting the heating level according to the available surplus.

The adapter communicates directly with the heater over the local network. No Mill cloud account or cloud connection is required for communication between ioBroker and the heater.

The adapter currently supports Millheat heater generation 3.

## Features

- Local communication with Mill devices; no cloud connection required
- Manage multiple Mill devices in one adapter instance
- Support for convection, oil and panel heaters, and Wi-Fi sockets
- Automatic detection of the connected device type
- Recognition of devices by their MAC address, even after an IP address change
- Separate status and control for each device
- Reading room temperature, heating power and device status
- Setting the target temperature and operating mode
- Reading and changing temperature calibration and temperature presets
- Device-specific power control for oil and panel heaters
- Additional mode control for Wi-Fi sockets
- Child lock and commercial lock control
- Open-window detection settings
- Predictive heating settings
- PID controller settings for panel heaters
- Vacation mode and time-zone settings
- Separate fast and slow polling intervals
- Optional polling while a heater is switched off
- Connection status for each device
- Suitable for external automation, including PV surplus control

## Requirements

- ioBroker
- Supported Mill Generation 3 devices with an available local API
- The Mill devices and ioBroker must be reachable over the local network
- Node.js 22 or newer, subject to the requirements of the installed ioBroker version

## Configuration

Configure the Mill devices in the adapter's device list. Enter the IP address or hostname for each device. Up to 84 devices can be managed by one adapter instance.

Use a fixed IP address, a DHCP reservation or a hostname that reliably resolves to the heater. The MAC address is used to identify the physical device independently of its network address. If the IP address changes, update the address in the adapter configuration; the adapter can then recognise the device by its MAC address.

### Configuration parameters

| Parameter | Description | Default |
| --- | --- | ---: |
| Device address | IP address or hostname of each Mill device | — |
| HTTP timeout | Maximum time to wait for an API response, in seconds | 5 |
| Fast polling interval | Update interval for frequently changing values, in seconds | 30 |
| Slow polling interval | Update interval for settings and less frequently changing values, in seconds | 86400 |
| `pollWhenOff` | Continue polling while a heater is switched off | Enabled |

The timeout and polling intervals must be whole numbers. The adapter checks the values in the Admin interface and again when it starts:

- HTTP timeout: 1 to 60 seconds
- Fast polling interval: at least the HTTP timeout plus 1 second; maximum 3,600 seconds (1 hour)
- Slow polling interval: at least the fast polling interval plus the HTTP timeout; maximum 86,400 seconds (24 hours)

### Polling while a heater is switched off

The `pollWhenOff` option determines whether the adapter continues to query a heater while it is switched off.

- **Enabled:** Polling continues while the heater is off. This is appropriate when the heater may also be switched on or off outside ioBroker.
- **Disabled:** Once the adapter detects that the heater is off (`operation_mode = Off`), polling stops for that device. An external switch-on is not detected while polling is stopped. To resume communication, switch the heater on through ioBroker or restart the adapter.

When external control or detection of an externally switched-on heater is required, leave this option enabled.

## Supported heater types

The adapter supports the following Mill Generation 3 device types:

- Convection heaters
- Oil heaters
- Panel heaters
- Wi-Fi sockets

The adapter detects the device type from information reported by the Mill API and provides the corresponding device-specific settings where applicable.

### Oil heaters

Oil heaters provide the writable state `settings.heating_level_percentage`:

| Value | Heating level |
| ---: | --- |
| `40` | 40 % |
| `60` | 60 % |
| `100` | 100 % |

The setting controls the selected percentage of the heater's nominal power and can be adjusted by ioBroker automation according to the available PV surplus.

### Panel heaters

Panel heaters provide the writable state `settings.limited_heating_power`. It accepts integer values from `10` to `100` and limits the maximum available heating power as a percentage.

Panel heaters also provide additional settings for their PID temperature controller; these are described in the data point overview below.

### Wi-Fi sockets

Wi-Fi sockets provide the writable state `settings.additional_mode`. It accepts integer values from `0` to `4` and selects one of the additional socket modes supported by the device.

### Convection heaters

Convection heaters provide the common temperature, status and settings supported by the device. They do not have the additional oil, panel or socket controls listed above.

## Operating modes and temperature

The `control-status.operation_mode` state shows the current operating mode and can be used to change it.

| Value | Description |
| --- | --- |
| `Off` | The device is switched off. |
| `Weekly program` | The heater follows its weekly schedule. |
| `Independent device` | The heater operates independently of the weekly program and can use timers. |
| `Control individually` | The heater follows the target temperature set by ioBroker without using timers or the weekly program. |

For control by ioBroker, especially for PV surplus automation, use **`Control individually`**. This prevents the weekly program or timers from changing the target temperature managed by your automation.

The target temperature is set through `control-status.set_temperature`. Values from 5 °C to 35 °C are accepted. The target temperature can also be changed while the heater is switched off. Depending on the device, the new value may not be reported back by the heater until it is switched on again.

The states `settings.temperature.comfort`, `settings.temperature.sleep` and `settings.temperature.away` configure the stored Comfort, Sleep and Away temperature presets. They accept 5 °C to 35 °C and do not directly change the current target temperature.

## Device identification

The adapter uses the MAC address to identify each physical Mill device. The IP address or hostname is used to communicate with the device; it is not its identity.

- The same MAC address identifies the same physical device, even if its configured IP address changes.
- A different MAC address at a configured address is treated as a different device.
- Previously known devices can be recognised again by their MAC address.
- If a MAC address is missing or invalid, an already established device identity is retained.

The adapter does not automatically scan the network for devices at unknown addresses. If two configured devices report the same MAC address, the duplicate device is disabled to prevent it from overwriting the data of the device already assigned to that MAC address.

## Data points

The adapter creates a separate data point tree for each identified Mill device. The device ID is based on its MAC address. Device-specific settings are only available for the corresponding heater type.

The following overview shows the main structure:

```text
millheater.0
├── info
│   └── connection
└── <device MAC address>
    ├── info
    │   ├── connection
    │   ├── name
    │   ├── host
    │   └── deviceType
    ├── status
    │   ├── name
    │   ├── custom_name
    │   ├── version
    │   ├── operation_key
    │   └── mac_address
    ├── control-status
    │   ├── ambient_temperature
    │   ├── connected_to_cloud
    │   ├── control_signal
    │   ├── current_power
    │   ├── lock_active
    │   ├── open_window_active_now
    │   ├── operation_mode
    │   ├── raw_ambient_temperature
    │   ├── set_temperature
    │   └── switched_on
    ├── settings
    │   ├── additional_mode                 (Wi-Fi socket)
    │   ├── child_lock
    │   ├── commercial_lock
    │   ├── heating_level_percentage        (oil heater)
    │   ├── limited_heating_power           (panel heater)
    │   ├── open_window
    │   │   ├── enabled
    │   │   ├── drop_temperature_threshold
    │   │   ├── drop_time_range
    │   │   ├── increase_temperature_threshold
    │   │   ├── increase_time_range
    │   │   └── max_time
    │   ├── pid_parameters                  (panel heater)
    │   │   ├── kp
    │   │   ├── ki
    │   │   ├── kd
    │   │   ├── kd_filter_N
    │   │   └── windup_limit_percentage
    │   ├── predictive_heating_type
    │   ├── temperature
    │   │   ├── comfort
    │   │   ├── sleep
    │   │   └── away
    │   ├── temperature_calibration_offset
    │   └── vacation_mode
    │       ├── period
    │       └── reset
    └── system
        ├── cloud_communication
        ├── reboot
        └── timezone_offset
```

The instance-level state `millheater.0.info.connection` is `true` when at least one configured device is connected. Each device also has its own `info.connection` state.

### Device information – `info`

| State | Description |
| --- | --- |
| `connection` | Connection to the heater's local API; independent of whether the heater is switched on |
| `name` | Name configured for this device in the adapter |
| `host` | Configured IP address or hostname |
| `deviceType` | Detected type: `Oil`, `Panel`, `Wi-Fi Socket`, `Convection` or `Unknown` |

### Device status – `status`

| State | Description | Read | Write |
| --- | --- | :---: | :---: |
| `name` | Model name reported by the heater | ✓ | |
| `custom_name` | Custom name stored on the heater | ✓ | ✓ |
| `version` | Version information reported by the heater | ✓ | |
| `operation_key` | Operation key reported by the heater | ✓ | |
| `mac_address` | MAC address used to identify the heater | ✓ | |

The custom name can be changed through `status.custom_name`. It must contain 1 to 32 characters; leading and trailing spaces are removed.

### Current values – `control-status`

| State | Description | Unit | Read | Write |
| --- | --- | --- | :---: | :---: |
| `ambient_temperature` | Current room temperature including the calibration offset | °C | ✓ | |
| `raw_ambient_temperature` | Room temperature without the calibration offset | °C | ✓ | |
| `connected_to_cloud` | Whether the heater is currently connected to the Mill cloud | | ✓ | |
| `control_signal` | Current controller output | % | ✓ | |
| `current_power` | Current heating power | W | ✓ | |
| `lock_active` | Lock status reported by the heater | | ✓ | |
| `open_window_active_now` | Current open-window detection status | | ✓ | |
| `operation_mode` | Current operating mode | | ✓ | ✓ |
| `set_temperature` | Current target temperature | °C | ✓ | ✓ |
| `switched_on` | Whether the heater is switched on | | ✓ | |

### General settings – `settings`

| State | Description | Values | Read | Write |
| --- | --- | --- | :---: | :---: |
| `child_lock` | Enable or disable the child lock | `true` / `false` | ✓ | ✓ |
| `commercial_lock` | Enable or disable the commercial lock | `true` / `false` | ✓ | ✓ |
| `predictive_heating_type` | Select predictive heating behaviour | `Off`, `Simple`, `Advanced` | ✓ | ✓ |
| `temperature_calibration_offset` | Adjust the measured room temperature | -30 to +30 °C | ✓ | ✓ |
| `temperature.comfort` | Stored Comfort temperature preset | 5–35 °C | ✓ | ✓ |
| `temperature.sleep` | Stored Sleep temperature preset | 5–35 °C | ✓ | ✓ |
| `temperature.away` | Stored Away temperature preset | 5–35 °C | ✓ | ✓ |

Predictive heating determines how the heater prepares for a scheduled temperature change:

- **Off:** The temperature changes at the scheduled time.
- **Simple:** The heater starts warming up earlier using a fixed lead time per degree.
- **Advanced:** The heater estimates the required lead time from its learned room behaviour.

### Open-window detection – `settings.open_window`

These settings control the heater's open-window detection. Its current status is shown separately in `control-status.open_window_active_now`.

| State | Description | Unit | Read | Write |
| --- | --- | --- | :---: | :---: |
| `enabled` | Enable or disable open-window detection | | ✓ | ✓ |
| `drop_temperature_threshold` | Temperature drop required to detect an open window | °C | ✓ | ✓ |
| `drop_time_range` | Period in which the temperature drop is evaluated | seconds | ✓ | ✓ |
| `increase_temperature_threshold` | Temperature increase used by the detection function | °C | ✓ | ✓ |
| `increase_time_range` | Period in which the temperature increase is evaluated | seconds | ✓ | ✓ |
| `max_time` | Maximum duration of an open-window detection event | seconds | ✓ | ✓ |

When open-window detection is active and the heater detects a sudden temperature drop, it can temporarily stop heating. The heater resumes normal operation when the configured temperature conditions are met or the maximum duration is reached.

### PID controller – `settings.pid_parameters` (panel heaters only)

Panel heaters provide access to the PID controller settings. Changing PID parameters switches the heater's controller to PID mode.

| State | Description | Accepted values | Read | Write |
| --- | --- | --- | :---: | :---: |
| `kp` | Proportional gain | Finite number ≥ 0 | ✓ | ✓ |
| `ki` | Integral gain | Finite number ≥ 0 | ✓ | ✓ |
| `kd` | Derivative gain | Finite number ≥ 0 | ✓ | ✓ |
| `kd_filter_N` | Derivative filter parameter | Finite number ≥ 0 | ✓ | ✓ |
| `windup_limit_percentage` | Limit for the integral part | 0–100 % | ✓ | ✓ |

Change these values only if you understand their effect on temperature control. Mill does not publish upper limits for the first four parameters; the adapter therefore checks that they are finite and non-negative but does not impose an additional maximum.

### Vacation mode – `settings.vacation_mode`

The `period` state contains the start and end of the vacation period as a JSON string. Use it to define when the heater should enter and leave vacation mode. Enter the dates in local time using the format `DD.MM.YYYY HH:mm`:

```json
{
  "start": "15.01.2027 12:30",
  "end": "20.01.2027 18:00"
}
```

Either date can be `null` when it is not required. When both dates are set, the end must be later than the start. To clear both dates, write `true` to `settings.vacation_mode.reset`. The reset state returns to `false` after the command.

### System functions – `system`

| State | Description | Values | Read | Write |
| --- | --- | --- | :---: | :---: |
| `cloud_communication` | Allow or disable the heater's communication with the Mill cloud | `true` / `false` | ✓ | ✓ |
| `reboot` | Restart the heater control MCU | Button | | ✓ |
| `timezone_offset` | Time-zone offset used by the heater | -840 to +720 minutes | ✓ | ✓ |

The time-zone offset is entered in whole minutes. It represents the difference between the heater's local time and UTC. The adapter accepts values from -840 to +720 minutes. The setting is relevant to the heater's time-based functions, such as its weekly program and timers.

`system.cloud_communication` controls whether the heater itself is allowed to communicate with the Mill cloud:

- `true`: Cloud communication is allowed.
- `false`: Cloud communication is disabled.

A heater reboot is required for a change to take effect. Use `system.reboot` to restart the heater control MCU. The adapter does not restart the heater automatically when cloud communication is changed. This setting does **not** disable the local connection between ioBroker and the heater. The actual cloud connection is shown separately in `control-status.connected_to_cloud`.

## Using the adapter for automations

The adapter can be used with ioBroker scripts, Blockly, Node-RED or other automation tools. For example, a PV surplus automation can use the available surplus to control how much heating power is requested:

- For oil heaters, select 40 %, 60 % or 100 % heating level.
- For panel heaters, adjust the maximum heating power between 10 % and 100 %.
- For all supported heater types, adjust the target temperature between 5 °C and 35 °C.

For this type of automation, use `Control individually` so that the heater's weekly program or timers do not override the values set by ioBroker. Make sure that your automation does not conflict with other controls of the same heater.

## Polling

The adapter updates each device at the two intervals configured in the adapter settings. Fast polling is intended for values that change frequently, such as room temperature, heating power and operating mode. Slow polling refreshes settings and values that normally change less often, such as temperature presets, locks, calibration, vacation mode and controller settings.

The intervals are managed independently for each heater. A slower response from one device does not prevent the other configured devices from being updated.

## Development

The source code is written in TypeScript.

## Development guidelines

The adapter follows the ioBroker development and coding guidelines.

For state objects, the adapter uses the official ioBroker state roles.

### State updates

The adapter uses `setStateChanged()` for state updates wherever possible.

This avoids unnecessary database writes and state change events when a value has not changed. This is particularly useful for regularly polled device data.

The adapter follows these principles:

- Device values are only written when their values change.
- Successfully processed write commands are acknowledged immediately using `ack = true`.
- Connection status updates are only written when the connection state changes.
- Invalid or missing API values never overwrite existing states.

## Local API

The adapter communicates directly with Mill devices through their local HTTP API. A Mill cloud account is not required for local communication. The local API is provided by Mill International AS and is documented in the [Generation 3 REST API documentation](https://github.com/Mill-International-AS/Generation_3_REST_API).

The availability of individual functions depends on the heater type and firmware.

## Changelog

### Unreleased

- Add child-lock, commercial-lock and cloud-communication controls.
- Add open-window detection settings and predictive heating configuration.
- Add Comfort, Sleep and Away temperature presets.
- Add PID controller settings for panel heaters.
- Add time-zone offset and vacation-period settings.
- Extend device information and status data points.

### 0.2.4

- Device custom names can now be changed directly via ioBroker. Input validation ensures names contain 1–32 characters.

### 0.2.3

- Improve security and reliability of API communication and logging.
- Improve device identification and replacement handling, including after adapter restarts.
- Improve management of historical device data while protecting active devices and their existing values.
- Ensure consistent handling of the operating mode reported by the Mill API.
- Extend integration tests for security, reliability and device management.

### 0.2.2

- Improve API security and reliability: external response data is sanitized before logging, response sizes and total request durations are limited, and pending state changes are capped at 10 per device.

### 0.2.1

- Update dependencies.

### 0.2.0

- **BREAKING:** The adapter now supports multiple Mill devices within a single instance. The configuration and device data point structure have changed. Existing scripts and visualizations may need to be adapted.
- Introduce per-device handling for status, polling and control.
- Identify physical devices by MAC address, including recognition after an IP address change.
- Handle device replacement and previously known devices.
- Add the `pollWhenOff` option to control polling while a heater is switched off.
- Improve device-specific state handling and write operations.
- Improve configuration validation and polling behaviour.

Older changelogs can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 webbummler [moin@webbummler.de](mailto:moin@webbummler.de)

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