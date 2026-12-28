---
chapters: {"pages":{"en/adapterref/iobroker.millheater/README.md":{"title":{"en":"ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/README.md"},"en/adapterref/iobroker.millheater/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/vis-templates/README.md"}}}
---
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

- Additional mode control for Wi-Fi sockets
- Automatic detection of the connected device type
- Child lock and commercial lock control
- Connection status for each device
- Device cards in the admin's device manager for daily operation
- Device-specific power control for oil and panel heaters
- Effective power and total energy consumption (kWh) of each device, with independently selectable power and energy sources
- Local communication with Mill devices; no cloud connection required
- Manual search for Mill devices on the local network
- Manage multiple Mill devices in one adapter instance
- Open-window detection settings
- Optional polling while a heater is switched off
- PID controller settings for panel heaters
- Predictive heating settings
- Reading and changing temperature calibration and temperature presets
- Reading and editing weekly programs and one-time timers
- Reading room temperature, Wi-Fi socket humidity, heating power and device status
- Recognition of devices by their MAC address, even after an IP address change
- Selectable PID or Slow PID controller type for panel and storage heaters
- Separate fast and slow polling intervals
- Separate status and control for each device
- Setting the target temperature and operating mode
- Suitable for external automation, including PV surplus control
- Support for convection, oil, panel and storage heaters, and Wi-Fi sockets
- Vacation mode and time-zone settings
- Widgets and ready-made views for vis 1

## Requirements

- ioBroker
- Node.js 22 or newer, subject to the requirements of the installed ioBroker version
- Supported Mill Generation 3 devices with an available local API
- The Mill devices and ioBroker must be reachable over the local network

## Configuration

Configure your Mill devices in the adapter's device list. Enter the IP address or hostname of each device, optionally followed by a TCP port from 1 to 65535 (for example, `192.0.2.10:8080`). The Mill local API uses TCP port 80 by default. If a device announces a different API port, the adapter uses that port. Up to 84 devices can be managed by one adapter instance.

Use **Search for Mill devices** to find devices on your local network. The search takes about eight seconds and is started manually; the adapter does not perform automatic background scans. Discovered devices are checked before being added, and devices already assigned to configured hosts are skipped. Newly added entries are marked **New** until you save the configuration. If a name occurs more than once, the adapter appends `#` and the full MAC address to each affected newly discovered entry; existing entries keep their names. The read-only `info.discoveryRunning` state indicates when this search is active.

mDNS discovery normally works only within the same local network. It may not reach devices across VLANs, routed networks or Docker bridge networks unless mDNS forwarding is configured. A device configured by hostname may temporarily also appear under its IP address until the adapter can reliably identify it.

### Configuration parameters

| Admin setting | Description | Default |
| --- | --- | ---: |
| Name | Optional name used to identify the device in ioBroker | — |
| IP address or hostname | Network address used to communicate with the Mill device; an optional TCP port can be specified | — |
| Poll when device is switched off | Continue polling while the device is switched off | Enabled |
| Show energy in Device Manager | Show the total energy on this device's card | Disabled |
| HTTP timeout | Maximum time to wait for a local API response, in seconds | 5 |
| Polling interval 1 | Fast polling interval for frequently changing values, in seconds | 30 |
| Polling interval 2 | Slow polling interval for settings and less frequently changing values, in seconds | 86400 |

The timeout and polling intervals must be whole numbers. The adapter checks the values in the Admin interface and again when it starts:

- HTTP timeout: 1 to 60 seconds
- Fast polling interval: at least the HTTP timeout plus 1 second; maximum 3,600 seconds (1 hour)
- Slow polling interval: at least the fast polling interval plus the HTTP timeout; maximum 86,400 seconds (24 hours)

### Polling while a heater is switched off

The `pollWhenOff` option determines whether the adapter continues to query a heater while it is switched off.

- **Enabled:** Polling continues while the heater is off. This is appropriate when the heater may also be switched on or off outside ioBroker.
- **Disabled:** Once the adapter detects that the heater is off (`operation_mode = Off`), polling stops for that device. An external switch-on is not detected while polling is stopped. To resume communication, switch the heater on through ioBroker or restart the adapter.

When external control or detection of an externally switched-on heater is required, leave this option enabled.

### Power and energy

The states under `consumption` provide the effective power and one cumulative energy counter per device. The original Mill values under `control-status` remain unchanged.

The sources are selected independently through the writable states `consumption.power_source` and `consumption.energy_source`:

- `power_source`: `mill` uses `control-status.current_power`, `external` uses the state ID in `power_source_id`, and `none` disables power acquisition.
- `energy_source`: `power` calculates energy from `consumption.power`, `external` counts the difference of the energy counter in `energy_source_id`, and `none` disables energy acquisition.

The state IDs are configured directly in the object tree or by script. An ID is ignored unless its corresponding source is set to `external`.

The source settings, cumulative energy value and external energy counter baseline are stored as states; their object definitions are stored in ioBroker's Objects database. A full backup must include both States and Objects; for a selective backup or restore, include the corresponding states and objects as well. External power values must have unit W or kW; external energy counters must have unit Wh, kWh or MWh. Values are used only when the state is acknowledged (`ack=true`), has good quality (`q=0`), is numeric and within the supported range. The adapter reads selected states once at startup and subscribes to subsequent changes. It never writes to external data points or checks their adapter/device connection status. By default, it does not apply an age timeout: a source that stops updating while retaining good-quality state metadata remains accepted until its value or quality changes.

`consumption.power_max_age` optionally limits the age of a positive external power value when `power_source=external` and `energy_source=power`. The value is configured per device in minutes; `0` (default) disables the limit, and the maximum is 1440 minutes (24 hours). The age is measured from the data point update timestamp, so writing the same value again refreshes it. When the limit is reached, the last power value is retained with bad quality and energy integration stops. It resumes only after a fresh, valid update. Without this limit, an external source that freezes while reporting a positive value can continue adding energy indefinitely.

When a selected source cannot provide a valid value, the last numeric value is retained and its quality is marked as bad. The associated status state explains the problem. The adapter does not replace a failed source with another one. Energy calculated from power is paused while power is invalid; an external energy counter is used exclusively when selected. A selected external energy counter is never combined with energy calculated from power.

`consumption.energy` is the cumulative total in kWh and is retained across restarts. `consumption.reset_energy_counter` resets this internal total. When an external energy counter is selected, its current reading becomes the new baseline; the external counter itself is never reset.

During adapter downtime, the two energy calculation methods behave differently. With `energy_source=external`, the next valid counter reading is compared with the last stored baseline, so an increase accumulated while the adapter was stopped is added after restart, provided it passes the plausibility check. With `energy_source=power`, no energy is estimated for an interruption or restart gap; integration resumes with the next valid power readings.

Some Mill firmware versions report rated power instead of measured power. The adapter does not attempt to detect this. The user selects the appropriate source for each device.

## Supported heater types

The adapter supports the following Mill Generation 3 device types:

- Convection heaters
- Oil heaters
- Panel heaters
- Storage heaters
- Wi-Fi sockets

The adapter detects the device type from information reported by the Mill API and provides the corresponding device-specific settings where applicable.

### Convection heaters

Convection heaters provide the common temperature, status and settings supported by the device. They do not have the additional oil, panel or socket controls listed above.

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

Panel heaters also provide additional settings for their PID temperature controller; these are described in the data point overview below. The writable state `settings.controller_type` lets you select **PID** or **Slow PID**.

### Storage heaters

Storage heaters also provide `settings.controller_type` to select **PID** or **Slow PID**. They do not have the panel-specific power limit or PID parameter settings.

### Wi-Fi sockets

Wi-Fi sockets provide the writable state `settings.additional_mode`. It accepts integer values from `0` to `4` and selects one of the additional socket modes supported by the device. The read-only state `control-status.humidity` reports the relative humidity measured by the socket, in percent.

## Operating modes and temperature

The `control-status.operation_mode` state shows the current operating mode and can be used to change it.

| Value | Description |
| --- | --- |
| `Control individually` | The heater follows the target temperature set by ioBroker without using timers or the weekly program. |
| `Independent device` | The heater operates independently of the weekly program and can use timers. |
| `Off` | The device is switched off. |
| `Weekly program` | The heater follows its weekly schedule. |

For control by ioBroker, especially for PV surplus automation, use **`Control individually`**. This prevents the weekly program or timers from changing the target temperature managed by your automation.

The target temperature is set through `control-status.set_temperature`. Values from 5 °C to 35 °C are accepted. The target temperature can also be changed while the heater is switched off. Depending on the device, the new value may not be reported back by the heater until it is switched on again.

Temperature presets, the weekly program and one-time timers are described with their data points below.

## Device identification

The adapter uses the MAC address to identify each physical Mill device. The IP address or hostname is used to communicate with the device; it is not its identity.

- The same MAC address identifies the same physical device, even if its configured IP address changes.
- A different MAC address at a configured address is treated as a different device.
- Previously known devices can be recognised again by their MAC address.
- If a MAC address is missing or invalid, an already established device identity is retained.

Network discovery is available only when requested from the instance settings; the adapter does not scan in the background. If two configured devices report the same MAC address, the duplicate device is disabled to prevent it from overwriting the data of the device already assigned to that MAC address.

## Data points

The adapter creates a separate data point tree for each identified Mill device. The device ID is based on its MAC address. Device-specific settings are only available for the corresponding heater type.

The following overview shows the main structure:

```text
millheater.0
├── info
│   ├── connection
│   └── discoveryRunning
└── <device MAC address>
    ├── consumption
    │   ├── energy
    │   ├── energy_baseline
    │   ├── energy_source
    │   ├── energy_source_id
    │   ├── energy_status
    │   ├── power
    │   ├── power_max_age
    │   ├── power_source
    │   ├── power_source_id
    │   ├── power_status
    │   └── reset_energy_counter
    ├── control-status
    │   ├── ambient_temperature
    │   ├── connected_to_cloud
    │   ├── control_signal
    │   ├── current_power
    │   ├── humidity                         (Wi-Fi socket)
    │   ├── lock_active
    │   ├── open_window_active_now
    │   ├── operation_mode
    │   ├── raw_ambient_temperature
    │   ├── set_temperature
    │   └── switched_on
    ├── info
    │   ├── connection
    │   ├── deviceType
    │   ├── host
    │   ├── name
    │   └── unreachable
    ├── settings
    │   ├── additional_mode                 (Wi-Fi socket)
    │   ├── child_lock
    │   ├── commercial_lock
    │   ├── controller_type                 (panel/storage heater)
    │   ├── heating_level_percentage        (oil heater)
    │   ├── limited_heating_power           (panel heater)
    │   ├── non_repeatable_timers
    │   │   ├── active
    │   │   └── timers
    │   ├── open_window
    │   │   ├── drop_temperature_threshold
    │   │   ├── drop_time_range
    │   │   ├── enabled
    │   │   ├── increase_temperature_threshold
    │   │   ├── increase_time_range
    │   │   └── max_time
    │   ├── pid_parameters                  (panel heater)
    │   │   ├── kd
    │   │   ├── kd_filter_N
    │   │   ├── ki
    │   │   ├── kp
    │   │   └── windup_limit_percentage
    │   ├── predictive_heating_type
    │   ├── temperature
    │   │   ├── away
    │   │   ├── comfort
    │   │   └── sleep
    │   ├── temperature_calibration_offset
    │   ├── vacation_mode
    │   │   ├── period
    │   │   └── reset
    │   └── weekly_program
    │       ├── active
    │       └── timers
    ├── status
    │   ├── custom_name
    │   ├── mac_address
    │   ├── name
    │   ├── operation_key
    │   └── version
    └── system
        ├── cloud_communication
        ├── reboot
        └── timezone_offset
```

The instance-level state `millheater.0.info.connection` is `true` when at least one configured device is connected. The read-only state `millheater.0.info.discoveryRunning` is `true` while the manual mDNS search is active; Admin uses it to show the progress message and temporarily hide the device table. Each device has two reachability states: `info.unreachable` is the official offline indicator (`indicator.maintenance.unreach`; `true` when the device cannot be reached), while `info.connection` is retained for compatibility with its deprecated `indicator.reachable` role and the inverse value (`true` when the device is online). Use `info.unreachable` in new scripts and automations.

### `consumption` – Power and energy

The source selectors, external state IDs and reset button are writable. Measured values and status states are read-only.

| State | Description | Unit | Read | Write |
| --- | --- | --- | :---: | :---: |
| `power_source` | `mill`, `external` or `none`; selects the effective power source | | ✓ | ✓ |
| `power_source_id` | External power state ID; used only when `power_source=external` | | ✓ | ✓ |
| `power_max_age` | Maximum age in minutes of a positive external power value used for energy calculation; `0` disables the limit (max. 1440 min) | min | ✓ | ✓ |
| `power` | Effective power from the selected source; retains its last numeric value on errors | W | ✓ | |
| `power_status` | `ok`, `waiting`, `inactive`, `not_configured`, `missing`, `unavailable` or `invalid` | | ✓ | |
| `energy_source` | `power`, `external` or `none`; selects how total energy is counted | | ✓ | ✓ |
| `energy_source_id` | External energy counter state ID; used only when `energy_source=external` | | ✓ | ✓ |
| `energy` | Cumulative total energy; retained across restarts | kWh | ✓ | |
| `energy_baseline` | Internal JSON baseline for the selected external energy counter; do not edit manually | JSON | ✓ | |
| `energy_status` | Status of the selected energy source | | ✓ | |
| `reset_energy_counter` | Resets the internal cumulative energy total; the external counter is never modified | Button | | ✓ |

### `control-status` – Current values

| State | Description | Unit | Read | Write |
| --- | --- | --- | :---: | :---: |
| `ambient_temperature` | Current room temperature including the calibration offset | °C | ✓ | |
| `connected_to_cloud` | Whether the heater is currently connected to the Mill cloud | | ✓ | |
| `control_signal` | Current controller output | % | ✓ | |
| `current_power` | Current heating power | W | ✓ | |
| `humidity` | Relative humidity reported by Wi-Fi sockets | % | ✓ | |
| `lock_active` | Lock status reported by the heater | | ✓ | |
| `open_window_active_now` | Current open-window detection status | | ✓ | |
| `operation_mode` | Current operating mode | | ✓ | ✓ |
| `raw_ambient_temperature` | Room temperature without the calibration offset | °C | ✓ | |
| `set_temperature` | Current target temperature | °C | ✓ | ✓ |
| `switched_on` | Whether the heater is switched on | | ✓ | |

### `info` – Device information

| State | Description |
| --- | --- |
| `connection` | Legacy compatibility state with the inverse value; `true` when the heater is online |
| `deviceType` | Detected type: `Convection`, `Oil`, `Panel`, `Storage`, `Unknown` or `Wi-Fi Socket` |
| `host` | Configured IP address or hostname |
| `name` | Name configured for this device in the adapter |
| `unreachable` | Official offline indicator; `true` when the heater cannot be reached |

### `settings` – General settings

| State | Description | Values | Read | Write |
| --- | --- | --- | :---: | :---: |
| `additional_mode` | Select an additional operating mode (Wi-Fi socket) | 0–4 | ✓ | ✓ |
| `child_lock` | Enable or disable the child lock | `true` / `false` | ✓ | ✓ |
| `commercial_lock` | Enable or disable the commercial lock | `true` / `false` | ✓ | ✓ |
| `controller_type` | Select the temperature controller (panel/storage heater) | `pid` (PID), `hysteresis_or_slow_pid` (Slow PID) | ✓ | ✓ |
| `heating_level_percentage` | Set the heating level (oil heater) | 40, 60, 100 % | ✓ | ✓ |
| `limited_heating_power` | Limit the maximum heating power (panel heater) | 10–100 % | ✓ | ✓ |
| `predictive_heating_type` | Select predictive heating behaviour | `Off`, `Simple`, `Advanced` | ✓ | ✓ |
| `temperature_calibration_offset` | Adjust the measured room temperature | -30 to +30 °C | ✓ | ✓ |

Predictive heating determines how the heater prepares for a scheduled temperature change:

- **Off:** The temperature changes at the scheduled time.
- **Simple:** The heater starts warming up earlier using a fixed lead time per degree.
- **Advanced:** The heater estimates the required lead time from its learned room behaviour.

### `settings.non_repeatable_timers` – One-time timers

The read-only `active` state indicates whether one-time timers are active. The writable `timers` state contains a JSON array with a date/time and a type for each timer:

```json
[
  { "time": "15.01.2027 06:00", "type": "Normal" },
  { "time": "15.01.2027 22:00", "type": "Off" }
]
```

Use the local date/time format `DD.MM.YYYY HH:mm` in the ioBroker host's time zone. The accepted types are `AlwaysHeating`, `Normal` and `Off`. Up to 84 one-time timers are supported; each date/time must be unique. Writing the array replaces the timer list; write `[]` to clear it. One-time timers are used in **`Independent device`** mode.

### `settings.open_window` – Open-window detection

These settings control the heater's open-window detection. Its current status is shown separately in `control-status.open_window_active_now`.

| State | Description | Unit | Read | Write |
| --- | --- | --- | :---: | :---: |
| `drop_temperature_threshold` | Temperature drop required to detect an open window | °C | ✓ | ✓ |
| `drop_time_range` | Period in which the temperature drop is evaluated | seconds | ✓ | ✓ |
| `enabled` | Enable or disable open-window detection | | ✓ | ✓ |
| `increase_temperature_threshold` | Time range when an increase of temperature will be expected | seconds | ✓ | ✓ |
| `increase_time_range` | Period in which the temperature increase is evaluated | seconds | ✓ | ✓ |
| `max_time` | Maximum duration of an open-window detection event | seconds | ✓ | ✓ |

When open-window detection is active and the heater detects a sudden temperature drop, it can temporarily stop heating. The heater resumes normal operation when the configured temperature conditions are met or the maximum duration is reached.

### `settings.pid_parameters` – PID controller (panel heaters only)

Panel heaters provide access to the PID controller settings. Changing PID parameters switches the heater's controller to PID mode.

| State | Description | Accepted values | Read | Write |
| --- | --- | --- | :---: | :---: |
| `kd` | Derivative gain | Finite number ≥ 0 | ✓ | ✓ |
| `kd_filter_N` | Derivative filter parameter | Finite number ≥ 0 | ✓ | ✓ |
| `ki` | Integral gain | Finite number ≥ 0 | ✓ | ✓ |
| `kp` | Proportional gain | Finite number ≥ 0 | ✓ | ✓ |
| `windup_limit_percentage` | Limit for the integral part | 0–100 % | ✓ | ✓ |

Change these values only if you understand their effect on temperature control. Mill does not publish upper limits for the first four parameters; the adapter therefore checks that they are finite and non-negative but does not impose an additional maximum.

### `settings.temperature` – Temperature presets

The `away`, `comfort` and `sleep` states configure the stored Away, Comfort and Sleep temperature presets. They accept 5 °C to 35 °C and do not directly change the current target temperature.

| State | Description | Values | Read | Write |
| --- | --- | --- | :---: | :---: |
| `away` | Stored Away temperature preset | 5–35 °C | ✓ | ✓ |
| `comfort` | Stored Comfort temperature preset | 5–35 °C | ✓ | ✓ |
| `sleep` | Stored Sleep temperature preset | 5–35 °C | ✓ | ✓ |

### `settings.vacation_mode` – Vacation mode

The `period` state contains the start and end of the vacation period as a JSON string. Use it to define when the heater should enter and leave vacation mode. Enter the dates in local time using the format `DD.MM.YYYY HH:mm`:

```json
{
  "start": "15.01.2027 12:30",
  "end": "20.01.2027 18:00"
}
```

Either date can be `null` when it is not required. When both dates are set, the end must be later than the start. To clear both dates, write `true` to `settings.vacation_mode.reset`. The reset state returns to `false` after the command.

### `settings.weekly_program` – Weekly program

The read-only `active` state indicates whether the weekly program is active. The writable `timers` state contains the switching points as a JSON array. Each entry has a weekday (`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` or `Sun`), a time in `HH:mm` format and a type:

```json
[
  { "day": "Mon", "time": "06:00", "type": "Comfort" },
  { "day": "Mon", "time": "22:00", "type": "Sleep" },
  { "day": "Sat", "time": "08:00", "type": "Normal" }
]
```

The accepted types are `AlwaysHeating`, `Away`, `Comfort`, `Normal`, `Off` and `Sleep`. Up to 84 switching points (12 per day) are supported. A weekday/time combination must be unique. Writing the array replaces the weekly program; write `[]` to clear it. To activate the schedule on the heater, select **`Weekly program`** as the operating mode.

### `status` – Device status

| State | Description | Read | Write |
| --- | --- | :---: | :---: |
| `custom_name` | Custom name stored on the heater | ✓ | ✓ |
| `mac_address` | MAC address used to identify the heater | ✓ | |
| `name` | Model name reported by the heater | ✓ | |
| `operation_key` | Operation key reported by the heater | ✓ | |
| `version` | Version information reported by the heater | ✓ | |

The custom name can be changed through `status.custom_name`. It must contain 1 to 32 characters; leading and trailing spaces are removed.

### `system` – System functions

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

## Device manager

Every configured device has a card in the device manager of the admin (tab *Devices*, admin 7.6.20 or newer). The cards are meant for the daily operation only; adding or removing devices and all settings stay in the instance settings and in the object tree.

- **Status line:** reachability (`info.unreachable`; `true` means offline), fault report (`status.operation_key`, shown as a warning when not empty), an on/off toggle, a heating indicator and the open-window state.
- **On/off:** a click asks for confirmation and writes `control-status.operation_mode`. Switching off sets `Off`; switching on restores the last thermostat mode (`Control individually`, `Weekly program` or `Independent device`), default `Control individually`. The adapter keeps this mode in `native.lastThermostatMode` of the device object, so it survives a restart; the object is only written when the mode changes.
- **Heating:** The indicator uses the value appropriate for each heater type: oil heaters use `control-status.current_power`, panel and storage heaters use `control-status.control_signal`. Wi-Fi sockets and convection heaters use `control_signal` when available and fall back to `current_power` otherwise.
- **Values and controls:** room temperature, operation mode (select), target temperature and effective power from `consumption.power`. When Show energy in Device Manager is enabled for a device, the card also displays its cumulative energy consumption (`consumption.energy`) in kWh. The displayed total uses the independently selected energy source and is retained across adapter restarts. A notice is shown when the selected energy source cannot provide a valid measurement. The target temperature slider writes `control-status.set_temperature` and is shown in `Control individually` only, because only there the target shown is the temperature the slider sets. In `Off` the device reports 0 °C as set temperature; the card hides the target then.

All controls write the same states as a user or a script (ack = false), so the adapter's validation applies unchanged.

## vis widgets

The adapter brings a widget set *millheater* for **vis 1** (`iobroker.vis` 1.x): device card, phone card, room
temperature with target and − / +, values, operation mode, device title, today's operation of several devices, total
power and a history chart. Every widget needs only the device object (`millheater.0.<mac>`) and finds its data points
itself. Ready-made views for tablet and phone are in [`vis-templates/`](/#/docs/adapterref/iobroker.millheater/vis-templates/README.md).

- **On/off** writes `control-status.operation_mode`: off = `Off`, on = the last thermostat mode seen in this browser
  (default `Control individually`), never permanent heating.
- **Target − / +** writes `control-status.set_temperature` and is enabled in `Control individually` only.
- **Heating:** The heating indicator uses the value appropriate for each heater type, as described in the Device Manager section.
- **Power:** The widgets and the chart always use `consumption.power`; the original `control-status.current_power` remains unchanged and is still used where the heater's own heating activity is evaluated. If you previously recorded `control-status.current_power` for the history chart, change the history configuration to record `consumption.power` instead. Existing history remains under the old data point and is not transferred automatically.
- **Unavailable power:** Power widgets display `– W` whenever `consumption.power_status` is not `ok`, including `waiting` immediately after startup. This avoids displaying a retained or initial numeric value as if it were a current measurement.
- **Today's operation:** The widget reads the weekly schedule from `settings.weekly_program.timers`. If the weekly program is unavailable, it falls back to the device's operating mode for the current day.

vis 2 is not supported yet.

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

The VIS 1 widget source is maintained in `src-vis/millheater.ts`. Run `npm run watch:widgets` in a separate terminal alongside `npm run watch` when working on the widgets.

Run `npm run build` before creating a package manually with `npm pack`. The ioBroker dev-server builds the adapter automatically before packing it.

## Development guidelines

The adapter follows the ioBroker development and coding guidelines.

For state objects, the adapter uses the official ioBroker state roles.

### State updates

The adapter uses `setStateChanged()` for state updates wherever possible.

This avoids unnecessary database writes and state change events when a value has not changed. This is particularly useful for regularly polled device data.

The adapter follows these principles:

- Connection status updates are only written when the connection state changes.
- Device values are only written when their values change.
- Invalid or missing API values never overwrite existing states.
- Successfully processed write commands are acknowledged immediately using `ack = true`.

## Local API

The adapter communicates directly with Mill devices through their local HTTP API. A Mill cloud account is not required for local communication. The local API is provided by Mill International AS and is documented in the [Generation 3 REST API documentation](https://github.com/Mill-International-AS/Generation_3_REST_API).

The availability of individual functions depends on the heater type and firmware.

## Changelog

### 0.9.0
- (@SmarthomeElektroniker) Add selectable power and energy sources and a cumulative energy counter per device. The original Mill data points remain unchanged.
- (@SmarthomeElektroniker) Add the external data point IDs to the device object tree and a reset for the internal energy counter.
- (@SmarthomeElektroniker) Use `consumption.power` in VIS widgets and the history chart. Existing history recorded from `control-status.current_power` is not transferred; change the history configuration to `consumption.power`.
- (@SmarthomeElektroniker) Show `– W` in VIS power widgets while the power status is not `ok`, including `waiting` after startup; the Device Manager energy line can be enabled per device.
- (@webbummler) Add an optional per-device age limit for external power values used to calculate energy.

### 0.8.0
- (@webbummler) Add a manual search in Admin to find Mill devices on the local network. Newly found devices are marked as **New** until the configuration is saved. The adapter does not search automatically.
- (@webbummler) Skip devices that are already configured. If a newly found device has a name that is already in use, its MAC address is added to distinguish it. Existing device names remain unchanged.
- (@webbummler) Show a status message in Admin while the device search is running.
- (@webbummler) Correct the roles of existing data points to follow ioBroker standards and ensure that online/offline indicators are displayed correctly. Existing device values and settings are preserved.
- (@webbummler) Update project dependencies.

### 0.7.0
- (@webbummler) Add the official ioBroker `info.unreachable` state for each device and use it in the Device Manager and VIS widgets; retain `info.connection` for backward compatibility.
- (@webbummler) Synchronize Admin translations, including host validation messages across all supported languages.

### 0.6.0
- (@webbummler) Improve state-write error handling and restore device values after failed writes.
- (@webbummler) Restore device values when writes are rejected because the pending-write queue is full.
- (@webbummler) Improve initialization recovery and ensure API requests resume after MAC changes, even when identity registration fails.
- (@webbummler) Validate IP addresses and hostnames consistently; allow optional TCP ports and reject unsupported syntax or port values.
- (@webbummler) Strengthen numeric validation and fix UTF-8 decoding of streamed API responses.
- (@webbummler) Reuse shared mode and weekly-program values; reorganize integration tests.
- (@webbummler) Test and document local date/time formats, including DST behavior.
- (@webbummler) Fix VIS weekly-program and heating displays; add storage-heater support.
- (@webbummler) Update project dependencies.

### 0.5.0
- (@webbummler) Add storage heater support and selectable PID or Slow PID temperature control for panel and storage heaters.
- (@webbummler) Add support for reading and editing weekly programs and one-time timers.
- (@webbummler) Show relative humidity reported by Wi-Fi sockets.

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