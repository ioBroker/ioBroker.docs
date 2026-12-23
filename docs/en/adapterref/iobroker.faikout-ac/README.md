# ioBroker.faikout-ac

![Version](https://img.shields.io/github/package-json/v/RaW79/ioBroker.faikout-ac)
![Status](https://img.shields.io/badge/status-beta-orange)
![License](https://img.shields.io/badge/license-MIT-green)
<p align="right"><a href="https://buymeacoffee.com/raw07" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="40" alt="Buy Me A Coffee"></a></p>

ioBroker adapter for **Faikout** – the ESP32-based Daikin controller by [RevK](https://github.com/revk/ESP32-Faikout).

The adapter connects to one or more Faikout devices via MQTT and automatically detects which features each device supports. All corresponding states are created and kept up to date via MQTT push. No manual topic or state configuration required. Sensors, control commands and device parameters are available directly in ioBroker for use in scripts, visualisations and automations.

> **Beta.** Successfully tested with **single-split** and **multi-split** Daikin devices. Feedback and issues welcome.

## Design Principles

The adapter communicates with Faikout devices through their native interfaces: MQTT for real-time data and partly HTTP for device discovery. **There is no dependency on implementation details of any other platform.** The MQTT broker already running in the network is used directly, no additional infrastructure required. The Faikout device remains accessible to other automation platforms at the same time, in the spirit of an open platform approach rather than a device-specific standalone solution.

## Requirements

- ioBroker with js-controller >= 6.0.11 and Admin >= 7.6.17, Node.js >= 22
- MQTT broker (e.g. Mosquitto) reachable by ioBroker
- Faikout device(s) in the local network publishing to that broker

## Installation

Install via ioBroker Admin:

1. ioBroker Admin -> **Adapters** -> search for `faikout-ac` -> click **Install**
2. Add a **Faikout** instance (`faikout-ac.0`)

## Setup

1. Tab **MQTT Connection**: enter broker host, port and credentials
2. Tab **Devices**: add one row per Faikout device (name + IP address); enable **Demand Control** and/or **Humidity Control** checkboxes per device as needed; for multi-split systems assign all indoor units of the same outdoor unit to the same group (A–E)
3. **Save** the configuration
4. Click **Discover** for each device. Discovery queries the device via HTTP and may take up to 20 seconds per device to complete.
5. States appear under `faikout-ac.0.<Name>.*`

## States

After discovery, states appear under `faikout-ac.0.<DeviceName>.*`. Only states supported by the connected device are created. Each state has a description visible in the ioBroker object tree. Read-only states are shown with a lock icon and cannot be written.

### Control (`<DeviceName>.` – writable)

| State | Description |
|-------|-------------|
| `power` | Switches the air conditioner on or off. |
| `mode` | Operating mode: `H` = Heat, `C` = Cool, `A` = Auto, `D` = Dry, `F` = Fan only. |
| `temp` | Target temperature as set on the Daikin unit (°C). Can be written to change the setpoint directly. |
| `fan` | Fan speed: `A` = Auto, `Q` = Quiet/Night, `1`–`5` = manual levels. |
| `swingv` | Vertical louvre swing on/off. |
| `swingh` | Horizontal louvre swing on/off. |
| `powerful` | Powerful mode: temporarily increases capacity for fast heating or cooling. |
| `econo` | Economy mode: limits power consumption. |
| `demand` | Compressor load limit (0–100 %). Used by Demand Control or can be set manually to cap the outdoor unit's power draw, e.g. for solar-guided control. |
| `comfort` | Comfort mode (device-specific feature). |
| `streamer` | Air purifier / streamer discharge on/off (device-specific). |
| `led` | Display LED on/off. |
| `quiet` | Quiet mode for the outdoor unit. |
| `humidify` | Humidifier setting (device-specific, values: `X`/`L`/`S`/`H`/`C`). |

### Faikout Auto Mode (`<DeviceName>.` – writable)

These states control the built-in automation of the Faikout controller itself. They are only present if the device operates in auto mode.

| State | Description |
|-------|-------------|
| `autot` | Target temperature for Faikout auto mode (°C). The controller keeps the room within a band around this value. |
| `autor` | Hysteresis / tolerance around the target (°C). A value of `0` disables auto mode. |
| `autoe` | Enables or disables auto mode. |
| `autop` | Automatic power on/off: the unit switches itself on when the room leaves the target band and off when it returns. |
| `auto0` | Scheduled power-off time (`HH:MM`). `00:00` = disabled. |
| `auto1` | Scheduled power-on time (`HH:MM`). `00:00` = disabled. |
| `env_set` | Room temperature reference sent to the Faikout device (°C). The device uses this value for its auto mode instead of its own sensor. Can be set via the **External Sensor** tab in the adapter config, or written directly by scripts and automations (must be updated regularly, times out after `tcontrol` seconds on the device). |

### Sensors (`<DeviceName>.` – read only)

| State | Description |
|-------|-------------|
| `home` | Indoor temperature measured by the Daikin unit (°C). |
| `outside` | Outdoor temperature reported by the Daikin unit (°C). |
| `temp` | Current target temperature as confirmed by the unit (°C). |
| `env` | Room temperature reference currently active on the device (°C). Reflects what the device is actually using for auto mode. |
| `liquid` | Refrigerant liquid temperature (°C), if supported. |
| `inlet` | Inlet air temperature (°C), if supported. |
| `hum` | Relative humidity (%), if a humidity sensor is connected. |
| `comp` | Compressor speed (rpm), if reported by the unit. |
| `fanrpm` | Indoor fan speed (rpm), if reported. |
| `consumption` | Current power consumption (W). |
| `Whheating` | Cumulative heating energy (Wh) – persists on the device across restarts. |
| `Whcooling` | Cumulative cooling energy (Wh). |
| `Whoutside` | Outdoor unit energy meter (Wh). |
| `anglev` | Current vertical vane angle. |
| `angleh` | Current horizontal vane angle. |
| `antifreeze` | Anti-freeze protection active. The unit is operating in a protective mode and not following normal commands. |
| `autob` | MAC address of the BLE sensor assigned as reference device. |

### BLE Sensor (`<DeviceName>.` – read only)

Present only if a Bluetooth BLE sensor is paired with the Faikout device.

| State | Description |
|-------|-------------|
| `ble_temp` | Temperature measured by the BLE sensor (°C). |
| `ble_hum` | Relative humidity from the BLE sensor (%). |
| `ble_bat` | BLE sensor battery level (%). |
| `ble_volt` | BLE sensor battery voltage (V). |

### Device Info (`<DeviceName>.info` – read only)

Diagnostic states created automatically for each device.

| State | Description |
|-------|-------------|
| `info.connection` | `true` if the device is actively publishing via MQTT. Set to `false` when the MQTT connection is lost or the device goes offline. |
| `info.deviceId` | Unique hardware ID of the Faikout device (MAC-based). |
| `info.appName` | Firmware application name as reported by the device. |
| `info.ip` | IP address of the Faikout device in the local network. |
| `info.protocol` | Protocol version negotiated with the Daikin unit (e.g. `S21`, `CN_WIRED`). |
| `info.fantype` | Fan type code as configured on the device (affects available fan speed levels). |
| `info.lastUpdate` | Timestamp of the last received MQTT status message. |
| `info.lastError` | Last error message reported by the device via MQTT, if any. |

### Demand Control States (`<DeviceName>.demand_ctrl` – only if Demand Control is enabled)

These states are only created when Demand Control is activated for a device in the adapter configuration. They show the current state of the automatic compressor load regulation.

| State | R/W | Description |
|-------|-----|-------------|
| `demand_ctrl.active` | R | `true` while demand control is running for this device. |
| `demand_ctrl.demand_calc` | R | The demand value (%) currently calculated by the control curve, before any boost or taper correction. Useful for monitoring and chart display. |
| `demand_ctrl.outdoor_temp` | R | The outdoor temperature value used for the last calculation cycle. |
| `demand_ctrl.room_temp` | R | The room temperature value used for the last calculation cycle. |
| `demand_ctrl.guard_active` | R | `true` when Guard mode is active, i.e. the room temperature has exceeded the guard threshold and the system has switched to a higher heatback value to protect the room from overheating. |
| `demand_ctrl.override_active` | R/W | Set to `true` to suspend the automatic demand calculation and use `override_value` instead. Useful for temporary manual intervention without disabling the feature entirely. |
| `demand_ctrl.override_value` | R/W | The fixed demand value (%) sent to the device while `override_active` is `true`. |

### Device Configuration (`<DeviceName>.config` – Advanced)

> **Important:** Writing to states in this folder sends settings commands directly to the Faikout device via MQTT. Changes take effect immediately on the hardware. Only modify these states if you understand what you are doing. Incorrect values can affect the behaviour of the air conditioner or the Faikout controller.

The `config` folder contains the device settings that the adapter reads from the Faikout device during discovery and can write back via MQTT. This includes operating parameters such as MQTT topic prefixes, sensor assignments, timer thresholds, BLE configuration and internal Faikout settings like `livestatus` and `fixstatus`.

These states are intended for advanced users who want to automate or monitor device-level settings via scripts. For normal use, all relevant settings are managed through the adapter configuration tabs.

## Demand Control

In heating mode the adapter automatically adjusts the `demand` value (outdoor unit power limit) based on outdoor temperature (weather-compensated control curve). Optional extensions:

- **Boost:** increases demand step by step when room temperature falls below setpoint
- **Taper:** reduces demand linearly when room temperature exceeds setpoint
- **Guard:** overheating protection, switches to a higher heatback value when the guard threshold is reached

Result: steady compressor operation instead of cycling and full-load peaks.

![Demand Control Configuration](doc/demand-control.png)

## Humidity Control (Dew Point)

The adapter calculates the dew point from room temperature and humidity (Faikout BLE sensor or any ioBroker state). If the margin between room temperature and dew point is too small, or relative humidity is too high, it switches the device to dehumidification mode (**Dry**) automatically. Once the margin is sufficient again, a fan run-on follows to dry the heat exchanger.

- Configurable start and stop thresholds (dew point margin in K, maximum humidity in %)
- Time window, maximum runtime with forced pause and run-on time
- Detects manual overrides on the device and monitors sensor data freshness

![Humidity Control Configuration](doc/feuchteregelung.png)

## Multi-Split Support

Multiple indoor units on one outdoor unit can be grouped together. Demand control calculates independently per indoor unit (own room temperature, own curve), but uses the highest minimum demand across all group members as a floor. This prevents the outdoor unit from being throttled too much while another unit still needs heating output. The outdoor temperature sensor is shared within the group.

## Further Features

- Automatic device discovery (only active fields are created as states)
- Multiple Faikout devices per adapter instance
- Schedule: weekday-based switching times per device with multiple actions (power, fan, powerful, setpoint, manual demand value)
- External temperature sensor: any ioBroker state is forwarded cyclically as room temperature (`env`) to the Faikout device

## Changelog

### 0.1.994
- Set fixstatus=true on discovery: MQTT status payload always contains single values instead of min/max arrays or fractional booleans

### 0.1.993
- Device password support in discovery (POST auth for all settings pages), unique MQTT client-ID via stored host token, improved discovery error messages (4 distinct cases), MQTT activity warning after discovery, Info tab wording corrections

### 0.1.992
- Fix MQTT client-ID uniqueness (host-scoped), foreign state read for env sensor, lockmode state sync, English log messages

### 0.1.991
- Fix German string in discovery callback

### 0.1.99
- Fix device connection role (indicator.reachable), consumption role (value.power), preserve common.custom on object update, remove direct install link from doc

### 0.1.98
- Fix env_set state: read/write flags, role level

### 0.1.97
- Maintenance release

### 0.1.96
- Fix state roles (fan, mode, env_set, info.connection), update existing objects on upgrade

### 0.1.94
- Fix object structure: missing humidity_ctrl channel, read/write flags on config states, 11-language state names

### 0.1.93
- Fix CI test setup for repochecker compliance

### 0.1.92
- Fix CI test setup for repochecker compliance

### 0.1.91
- Switch to npm trusted publishing (OIDC)

### 0.1.9
- Fix npm OIDC trusted publishing

### 0.1.8
- Switch to npm trusted publishing (OIDC)

### 0.1.7
- Responsive layout fixes for all admin tabs, installation instructions updated

### 0.1.6
- Repochecker fixes: multilingual translations (11 languages), node:http, this.setTimeout, prettier config

### 0.1.5
- Schedule modes for grouped activation/deactivation of schedule entries
- Adapter title fix (Faikout AC)
- Language detection fix via socket

### 0.1.4
- Full bilingual UI (EN/DE) for all admin tabs
- CI pipeline (Node 22/24/26 on Ubuntu/Windows/macOS)

## License

MIT License

Copyright (c) 2026 RWS <RWS@nurfuerspam.de>

See [LICENSE](LICENSE) file for details.