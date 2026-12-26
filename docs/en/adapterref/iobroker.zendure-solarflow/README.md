![Logo](admin/zendure-solarflow.png)

# ioBroker.zendure-solarflow

[![NPM version](https://img.shields.io/npm/v/iobroker.zendure-solarflow.svg)](https://www.npmjs.com/package/iobroker.zendure-solarflow)
[![Downloads](https://img.shields.io/npm/dm/iobroker.zendure-solarflow.svg)](https://www.npmjs.com/package/iobroker.zendure-solarflow)
![Number of Installations](https://iobroker.live/badges/zendure-solarflow-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/zendure-solarflow-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.zendure-solarflow.png?downloads=true)](https://nodei.co/npm/iobroker.zendure-solarflow/)

**Tests:** ![Test and Release](https://github.com/nograx/ioBroker.zendure-solarflow/workflows/Test%20and%20Release/badge.svg)

## Sentry

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Zendure Solarflow adapter for ioBroker

An ioBroker adapter to read and control Zendure Solarflow devices via the Zendure Cloud API, and locally via zenSDK (HTTP) or MQTT for legacy devices.

## Donate

If you find the adapter useful and want to support my work, feel free to donate via PayPal. Thank you!
(personal donation link for Nograx, unrelated to the ioBroker project)

[![Donate](https://img.shields.io/badge/PayPal-00457C?style=for-the-badge&logo=paypal&logoColor=white)](https://www.paypal.com/paypalme/PeterFrommert)

## Features

- Full telemetry from your Solarflow devices, including values not shown in the official app (e.g. battery voltage)
- Control devices like the official app - most settings are available
- Set output/input limits for zero feed-in scenarios without a Shelly Pro EM, or build more complex automations via script/Blockly
- Battery protect: stop input if a battery drops into low voltage (requires output limit set via the adapter)
- Control multiple Solarflow devices at once, with more precise calculations
- Built-in zero feed-in automation (PI-controlled, SOC-weighted power sharing across multiple devices), driven by your grid meter
- Works with all Zendure Solarflow devices
- **zenSDK**: local HTTP control for compatible devices, with data still relayed to the Zendure cloud so you keep full control if internet/Zendure servers are down

## Modes

- **Authentication Cloud Key** (recommended): the official Zendure method. Get a Cloud key from the app. By default zenSDK is used for compatible devices on the same network as ioBroker, giving full local control while still relaying data to the cloud. Cloud-only is also possible. Legacy devices already on a local MQTT server can relay to the cloud too, with no downside.
- **Local**: local-only mode. Point the adapter at a local MQTT server for legacy devices (see below); zenSDK devices are found via mDNS.
- **zenSDK only (mDNS / IP)**: no Zendure cloud and no MQTT server at all. Devices are found via [mDNS discovery](#mdns-discovery) or [configured by IP address](#zensdk-devices-by-ip-address) and polled/controlled locally via zenSDK only, so only zenSDK-compatible devices are supported.

### mDNS Discovery

When zenSDK is enabled, the adapter browses the network via mDNS/Bonjour for devices announcing as `Zendure-<model>-<serialNumber>` as long as it is running. The network is queried again after 5s, 15s, 30s and 60s, then every 5 minutes, so devices connected to the network later (or missed by an earlier query) are still found without restarting the adapter. This fills in or corrects IP addresses for known cloud devices, and auto-creates accessories (Mix series, Smart Meters) that have no cloud productKey and can't otherwise be created. Devices are matched by full serial number, not IP or a shortened suffix. Disable via the "Add devices found via mDNS discovery" setting.

### zenSDK devices by IP address

mDNS uses multicast, which is usually not routed between network segments. If your Zendure devices are in another VLAN / subnet than ioBroker, enter their IP addresses (or host names) in the "zenSDK devices by IP address" section of the adapter settings. The adapter queries each address via zenSDK (`http://<ip>/properties/report`) at start and then every 5 minutes, and identifies the device by the serial number it reports: a device already known (e.g. from the Zendure cloud device list) keeps its existing states and is switched to local zenSDK control, an unknown device is created with its serial number as key, just like a device found via mDNS. Works in every connection mode as long as zenSDK is enabled. Give the devices a fixed IP (DHCP reservation), and make sure ioBroker can reach them on TCP port 80.

## Supported Devices

### zenSDK Compatible Devices ✅ (full local control via HTTP)

> **Recommended by Zendure**: use the Authentication Cloud Key mode above - it gives full local control while keeping the cloud connection for convenience. No need to disconnect these devices from the cloud.

- Solarflow 1600 AC Plus, 2400 AC, 2400 AC Plus, 2400 Pro, 800, 800 Plus, 800 Pro, 3000 Mix AC+
- Solarflow 4000 Mix AC+, 4000 Mix Pro _(no cloud productKey yet - added via [mDNS discovery](#mdns-discovery) only)_

### Smart Meter Accessories 📊 (read-only, zenSDK/mDNS only)

- **Smart Meter 1CT** - live power of a single phase, via one current transformer
- **Smart Meter 3CT** - apparent power per phase (A/B/C) and total, via current transformers
- **Smart Meter D0** - live utility meter readings via IEC 62056-21 optical interface

### Legacy Devices 🔄 (local MQTT mode via Zendure Cloud Disconnector)

- HUB 1200, HUB 2000, Hyper 2000, AIO 2400, ACE 1500 - all support local mode and can still relay to the cloud

**Local mode benefits:** no data sent to Zendure servers (recommended to send them by relaying), direct/faster MQTT communication, full offline automation, and cloud relay can be re-enabled anytime. Firmware updates via the official app/Bluetooth still work.

## Offline-Mode (Disconnect from Zendure Cloud) for Legacy Devices

⚠️ **Warranty Warning:** Changing the MQTT server directly on the device (via Bluetooth tools or DNS redirect) is not officially supported and **will void your device's warranty**. Proceed at your own risk.

To disconnect a legacy device from the cloud, use the [Solarflow Bluetooth Manager](https://github.com/reinhard-brandstaedter/solarflow-bt-manager) by Reinhard Brandstätter or my [Zendure Cloud Disconnector](https://github.com/nograx/zendure-cloud-disconnector) - both set the device's MQTT URL via Bluetooth. Alternatively, redirect DNS requests for "mq.zen-iot.com" to your own MQTT server via your router.

**Note:** these Bluetooth tools only work for **Legacy Devices**. For **zenSDK** devices, use Zendure's official offline method instead.

Both tools force the default MQTT port (1883, or 8883 with SSL) and require authentication disabled on your server, since the device uses a hardcoded password. You can combine this with your cloud authentication key, or use full local mode.

## Important

To control charging/feed-in via script or Blockly, use the **`setDeviceAutomationInOutLimit`** control parameter - it controls the device without writing to flash memory. Negative values trigger charging from grid.

Optional for zenSDK devices: the adapter setting **Turn off smartMode in standby** (default off) turns `smartMode` off once the limit has been 0 for 10 minutes. This may reduce the standby consumption. While `smartMode` is off, the device saves written settings (e.g. input or output limit, also from your own scripts) in its flash memory instead of RAM. `smartMode` is turned on again before the next limit is set.

## Adapter Automation (Zero Feed-In Control)

The adapter includes a built-in zero feed-in controller. It reads your grid meter and continuously adjusts `setDeviceAutomationInOutLimit` of all participating devices, so that the grid power stays close to a configurable setpoint - no external script needed. It works with a single device as well as with a fleet of multiple devices.

### Setup

1. Open the adapter settings, tab **Automation & Calculations**, and check **Enable adapter automation**.
2. Select the **Trigger state(s)** of your grid/smart meter, in W or kW (taken from the state's unit). Every value change runs one control cycle, so they should update frequently (every 1-5 seconds is ideal):
   - **One state** (default): the current grid power (**positive = import from grid, negative = export to grid**).
   - **Two states**: one with the power currently drawn from the grid and one with the power currently fed into the grid (both 0 or positive). The automation uses import minus export; changes of both within 200 ms are combined into one control cycle.
3. Save - the adapter restarts and creates the `adapterAutomation` states.
4. Enable automation for each device that should be controlled: `<productKey>.<deviceKey>.adapterAutomation.automationEnabled = true`.
5. Switch on the global switch `adapterAutomation.automationEnabled = true`.

⚠️ While automation is active for a device, do not write `setDeviceAutomationInOutLimit` from your own scripts for that device - the automation will overwrite it. Devices with `automationEnabled = false` are left completely untouched.

### States

Global (`zendure-solarflow.X.adapterAutomation.*`):

| State                             | Default | Description                                                                                                                                                                                            |
| --------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `automationEnabled`               | `false` | Global on/off switch for the automation.                                                                                                                                                               |
| `setPoint`                        | `10`    | Target grid power in W. A small positive value (slight import) avoids feeding into the grid.                                                                                                           |
| `setPointNearlyFull`              | `-100`  | Target grid power in W, used instead of `setPoint` when all batteries are at least 90% and there is solar input. Negative values allow feeding into the grid.                                          |
| `acOnlyPenalty`                   | `50`    | Score lead in % that AC-only devices (and devices with `acChargingAllowed`) need over the other devices to become lead device, once the other devices average above 35% SOC. `0` disables the penalty. |
| `surplusChargeTrigger`            | `100`   | Grid export in W beyond the setpoint at which idle AC-only devices start charging from surplus. Minimum `30`.                                                                                          |
| `minIdleBeforeCharge`             | `60`    | Time in seconds a device must be idle (neither charging nor feeding in) before it may start charging. Minimum `5`.                                                                                     |
| `gridMeterTimeout`                | `5`     | Time in minutes without any value of the grid meter after which all devices are set to 0 W (see "Grid meter outage" below). `0` disables this.                                                         |
| `ignoreSuggestedInverseMaxPower`  | `false` | If `true`, the device's `inverseMaxPower` is used as maximum output instead of the suggested value (see below).                                                                                        |
| `suggestedInverseMaxPowerPerPack` | `false` | If `true`, the fixed power tiers of the suggested maximum output (60-500 W) apply per battery pack and are multiplied by the device's `packNum`.                                                       |
| `evccControlEnabled`              | `true`  | Only with **Control by evcc**: `false` pauses the control by evcc, e.g. to use your own charging schedule.                                                                                             |
| `evccStatus`                      |         | Read-only. Applied mode of evcc (see [Control by evcc](#control-by-evcc)), or `chargeBlocked` (grid charging blocked) or `paused`.                                                                     |
| `deviceOrder`                     |         | Read-only. Current device order, the first device is the lead device.                                                                                                                                  |

Per device (`<productKey>.<deviceKey>.adapterAutomation.*`):

| State                          | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `automationEnabled`            | Include this device in the automation (default `false`).                                                                                                                                                                                                                                                                                                                                                                                                        |
| `forceAcCharging`              | Charge this device from the grid at its full `chargeMaxLimit` until it is full, regardless of the current demand (default `false`).                                                                                                                                                                                                                                                                                                                             |
| `acChargingAllowed`            | Only for devices that can charge by AC but are not AC-only (e.g. SF 800 / 2400 Pro, Hyper 2000): charge this device from grid surplus like an AC-only device (default `false`).                                                                                                                                                                                                                                                                                 |
| `disableAcCharging`            | Only for AC-only devices (e.g. SF 2400 AC, SF 1600 AC+, SF 3000/4000 Mix AC+): the automation never charges this device from the grid - neither from surplus nor by `forceAcCharging`. A device that is charging stops at 0 W right away (default `false`).                                                                                                                                                                                                     |
| `feedInSolarOnly`              | Not for AC-only devices: feed in at most the current solar input, so the battery is not discharged. **Note:** this only applies while the solar input is above 50 W - at or below 50 W (e.g. at night) the device may feed in from its battery as usual (default `false`). The adapter never switches it by itself - set it from your own script, e.g. during a low-price window of a dynamic electricity tariff, to save the battery for more expensive hours. |
| `disableDischarge`             | Never discharge the battery for feed-in: like `feedInSolarOnly` while the solar input is above 50 W, but at or below 50 W (e.g. at night) the device doesn't feed in at all. AC-only devices (no solar input) don't feed in at all. Charging (surplus or `forceAcCharging`) is still possible. Takes precedence over `feedInSolarOnly` (default `false`). The adapter never switches it by itself.                                                              |
| `suggestedInverseMaxPower`     | Read-only. Maximum output power the automation uses for this device, calculated from SOC and the lowest cell voltage to protect the battery.                                                                                                                                                                                                                                                                                                                    |
| `suggestedInverseMaxPowerInfo` | Read-only. Reason for the current suggested value.                                                                                                                                                                                                                                                                                                                                                                                                              |
| `status`                       | Read-only. Status code of what the automation currently wants this device to do, see table below.                                                                                                                                                                                                                                                                                                                                                               |
| `lastCalibration`              | Read-only. Timestamp of the last time the device reached 100% SOC (its SOC is calibrated then).                                                                                                                                                                                                                                                                                                                                                                 |
| `timeSinceLastCalibration`     | Read-only. Days and hours since `lastCalibration`, e.g. `3d 5h` (updated every minute).                                                                                                                                                                                                                                                                                                                                                                         |

Status codes of `<device>.adapterAutomation.status`. The labels (`common.states`) are in the ioBroker system language (German or English). The lead device variant of a task is its code + 1 (`code % 10 === 1`).

| Code        | Status                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------- |
| `0`         | Automation disabled globally                                                                 |
| `1`         | Automation disabled for this device                                                          |
| `2`         | Waiting for a change of the automation trigger state                                         |
| `3`         | Stopped, the grid meter sends no values (see `gridMeterTimeout`)                             |
| `10`/`11`   | Feeding in                                                                                   |
| `20`/`21`   | Standby                                                                                      |
| `30`/`31`   | Charging from surplus                                                                        |
| `40`/`41`   | Holding the charge keep-alive                                                                |
| `50`/`51`   | Force charging                                                                               |
| `60`/`61`   | Waiting before charging may start (see `minIdleBeforeCharge`)                                |
| `70`/`71`   | Waiting for surplus charging                                                                 |
| `80`/`81`   | Fully charged, idle                                                                          |
| `90`/`91`   | Idle                                                                                         |
| `100`/`101` | Idle, battery at minimum SOC (`minSoc`)                                                      |
| `110`/`111` | Idle, no output power available (`suggestedInverseMaxPower` or `inverseMaxPower` is 0)       |
| `120`/`121` | Idle, SOC calibration running (`socStatus` is 1)                                             |
| `130`/`131` | Idle, battery discharge disabled (`disableDischarge`)                                        |
| `140`/`141` | Charging from the grid, demanded by evcc (mode `charge`)                                     |
| `150`/`151` | Waiting before charging from the grid demanded by evcc may start (see `minIdleBeforeCharge`) |
| `160`/`161` | Feeding in solar power only, discharge locked by evcc (modes `holddischarge` and `charge`)   |
| `170`/`171` | Idle, discharge locked by evcc (modes `holddischarge` and `charge`)                          |
| `180`/`181` | Idle, charging from surplus locked by evcc (mode `holdcharge`)                               |

### Sum of all devices

`zendure-solarflow.X.adapterAutomation.info.*` contains the values of all devices summed up. It's updated at most every 2 seconds when a device value changes, and every minute. It's calculated even if the automation is turned off. Smart meters and devices that are offline (`wifiState` = 0) are left out.

| State             | Description                                                                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `electricLevel`   | SOC in %, weighted by the capacity of each device. A device whose battery type is unknown counts with `calculations.energyWhMax`, otherwise like an average device. |
| `minSoc`          | Min. SOC (`minSoc`) in %, weighted by capacity like `electricLevel`.                                                                                                |
| `maxSoc`          | Max. SOC (`socSet`) in %, weighted by capacity like `electricLevel`.                                                                                                |
| `capacityWh`      | Capacity of all batteries in Wh (only devices with known capacity).                                                                                                 |
| `energyWh`        | Energy in all batteries in Wh (SOC × capacity).                                                                                                                     |
| `packPower`       | Charge/discharge power of all batteries in W, positive = charging (same as the device state).                                                                       |
| `outputPackPower` | Charge power of all batteries in W.                                                                                                                                 |
| `packInputPower`  | Discharge power of all batteries in W.                                                                                                                              |
| `outputHomePower` | Output power to the home in W.                                                                                                                                      |
| `gridInputPower`  | Grid input power (charging from the grid) in W.                                                                                                                     |
| `solarInputPower` | Solar input power in W.                                                                                                                                             |
| `chargeMaxLimit`  | Highest acceptable charge power (`chargeMaxLimit`) of all devices in W. A device that doesn't report it counts with its maximum input, like in the automation.      |
| `inverseMaxPower` | Maximum output power (`inverseMaxPower`) of all devices in W.                                                                                                       |
| `remainOutTime`   | Time until all batteries reach their `minSoc` at the current discharge power, empty if not discharging or more than 48 h.                                           |
| `remainInputTime` | Time until all batteries reach their `socSet` at the current charge power, empty if not charging or more than 48 h.                                                 |
| `devicesOnline`   | Number of devices in the sum.                                                                                                                                       |
| `devicesTotal`    | Number of devices (without smart meters).                                                                                                                           |

### How it works

- **PI controller:** The required output is calculated from the current home usage (grid power + current output) plus a PI correction towards the setpoint. Within a small dead band (setpoint to setpoint + 10 W) nothing is changed, to avoid constant adjustments.
- **Power sharing:** The required power is distributed across the active devices weighted by their SOC - fuller devices take a bigger share. Devices below their own `minSoc` get no share. Power a device cannot deliver (above its maximum) is passed on to devices with headroom.
- **Lead device:** Devices are ranked by SOC and solar input (re-sorted every full hour). The lead device is always active; further devices are added when demand rises (above 70% utilization of the active devices) or when they are nearly full. Once added, devices stay active for at least 5 minutes to avoid flapping. Idle devices are kept at 10 W standby for a few minutes, so they react faster.
- **Battery protection:** `suggestedInverseMaxPower` limits the output at low SOC / low cell voltage (e.g. only 60-500 W when cells are weak, optionally per battery pack via `suggestedInverseMaxPowerPerPack`) and at night (0-5 h) the limit is derived from the SOC. It never exceeds the device's `inverseMaxPower`.
- **AC-only devices** (e.g. SF 2400 AC, SF 1600 AC+, SF 3000/4000 Mix AC+) are preferred less as lead device once the other batteries are above 35%. When the grid meter shows a surplus (export at least `surplusChargeTrigger` W beyond the setpoint, default 100 W, continuously for 30 seconds), idle AC-only devices (and devices with `acChargingAllowed`) charge with that surplus, up to their `chargeMaxLimit` (Power in W).
- **Charge split:** The surplus is split so that the total charge power of each device (AC plus its own solar input) is weighted by its missing SOC and its battery capacity - a device whose own solar input already charges it gets less AC, the rest goes to the others. The capacity is derived from the attached battery packs (only used if known for all charging devices). For the Hyper 2000, the AC charge power is also limited by the total battery charge power (AC + solar) of its battery configuration: 950 W with one AB1000, 1200 W with one AB2000, 1600 W with two or more batteries.
- **Charging safety:** A device only switches to charging after it has been idle at 0 W for at least `minIdleBeforeCharge` seconds (default 60), so it does not flip directly between discharging and charging. While a surplus is confirmed, a device waiting in feed-in standby is released after `minIdleBeforeCharge` instead of 3 minutes, so it can start charging.
- **Charge control:** The charge power is calculated directly from the grid value without the devices' own (reported) charge power, so it reaches the surplus in one or two steps. After each change it is held until the devices have reached and reported their new charge power (10-30 s); a clear grid import (more than 300 W) reduces it immediately.
- **Grid meter outage:** If no trigger state sends a value for `gridMeterTimeout` minutes (default 5, an unchanged value counts too), all automated devices are set to 0 W and a warning is logged. Grid charging by `forceAcCharging` or evcc continues, as it doesn't need the grid meter. The control resumes with the next value. A meter that keeps sending the same wrong value isn't detected. If your meter adapter only writes changed values and they rarely change, increase the time.

### Control by evcc

If [evcc](https://evcc.io) manages your home battery (e.g. with its optimizer, "battery grid charging" or "prevent discharge during fast charging"), the automation can implement evcc's battery mode - no script, no evcc adapter and no MQTT needed. evcc decides _when_ to charge or to save the battery, the adapter controls the devices.

evcc can only charge the battery from the grid or lock discharging if it can control the battery. With the [REST API adapter](https://github.com/ioBroker/ioBroker.rest-api) (`rest-api`, default port 8093; as extension of a web instance its port and the path `/rest-api`, e.g. `http://iobroker:8082/rest-api`) all devices appear in evcc as one controllable battery:

- evcc reads the SOC (`electricLevel`), the charge/discharge power (`packPower`), the capacity (`capacityWh`, read once when evcc starts), the SOC limits (`minSoc`, `maxSoc`) and the power limits (`chargeMaxLimit`, `inverseMaxPower`) of all devices from `adapterAutomation.info`. The optimizer plans within these values.
- evcc writes its battery mode (1 = normal, 2 = holddischarge, 3 = charge, 4 = holdcharge) to `adapterAutomation.evccBatteryMode`.

Setup:

1. Install and start the REST API adapter (`rest-api`). The older `simple-api` adapter does not work, as its URLs and answers differ from the ready-made YAML.
2. In the adapter settings, tab **Automation & Calculations**, turn on **Control by evcc**.
3. Open **Set up evcc**: it shows whether the REST API adapter is installed and running, and a ready-made `evcc.yaml` with the address of your ioBroker, the capacity of your batteries and `scale: -1` for the power (evcc: positive = discharging, adapter: positive = charging). Choose where you configure evcc: on the **evcc settings page** (add a battery, "User-defined device") only the attributes of the meter are pasted - pasting `meters:` and `site:` there fails with "invalid keys: meters, site". For the **evcc.yaml** the meter and the `site` block are shown. Check it with `evcc meter verifybatterymodes`.
4. Optional: select a state that blocks grid charging by evcc while it is on, e.g. a contact for the power limitation by the grid operator (§14a EnWG in Germany).

evcc can also write the mode via MQTT instead of the REST API (`batterymode` with `source: mqtt`), if your MQTT adapter writes it to `adapterAutomation.evccBatteryMode`.

| evcc mode (number)                    | Effect on all devices with `automationEnabled`                                                                 |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `normal` (1)                          | Regular zero feed-in control                                                                                   |
| `holddischarge` (2), formerly `hold`  | Like `disableDischarge`: the battery is not discharged, charging from surplus is still possible                |
| `charge` (3)                          | Like `forceAcCharging` plus `disableDischarge`: devices that can charge by AC charge at their `chargeMaxLimit` |
| `holdcharge` (4)                      | No AC charging from surplus. Solar input connected directly to a device can't be blocked and still charges it  |
| `discharge` (5), `unknown` (0), other | Not supported, treated like `normal` (with a warning in the log)                                               |

evcc's demand is applied on top of the switches of each device, the switches themselves are not changed. `adapterAutomation.status` of each device shows when it acts on demand of evcc (codes `140`-`181`); if its own switch has the same effect, the regular code is shown. They have priority: `disableAcCharging` excludes an AC-only device from grid charging by evcc.

⚠️ evcc only writes the mode when it changes, so the adapter can't detect if evcc stops running. The last mode stays active until evcc writes a new one. To stop it by hand, set `evccControlEnabled` to `false`.

## Notes

This adapter authenticates on the official MQTT servers using the Cloud Authorization Code, which you can generate in the Zendure app.

### Sentry (error reporting and device statistics)

This adapter uses Sentry libraries to automatically report exceptions and code errors to the developer. In addition, the adapter sends anonymous usage statistics at most once a week (the time of the last report is kept in `info.lastStatisticsReport`, so restarts don't send them again): one event per used device class, containing only the device class, product key, product name and connection mode, and one event about the use of the automation, containing its status, the number of devices, the number of devices with automation enabled, the connection mode and whether the control by evcc is used (`evccControl`: disabled, paused or active). No device keys, serial numbers, IP addresses or credentials are transmitted. These statistics help to see which devices are in use and where support is missing.

For more details and for information on how to disable error reporting, see the [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry). Sentry reporting is used starting with js-controller 3.0.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 7.0.0 (2026-12-24)

- Adapter automation: New optional control by evcc - all devices appear in evcc as one controllable battery via the REST API adapter (ready-made evcc.yaml in the adapter settings), and the automation charges from the grid or saves the battery on demand of evcc. The evcc optimizer is integrated this way: its decisions when to charge the battery from the grid or to save it are carried out by the adapter
- New folder `adapterAutomation.info` with the values of all devices summed up (SOC, min. and max. SOC weighted by capacity, capacity, energy, charge/discharge, home output, grid input and solar power, max. charge and output power, remaining times)
- Adapter automation: If the grid meter sends no values for 5 minutes (new state `gridMeterTimeout`), all devices are set to 0 W until it's back, instead of keeping their last limit. Grid charging continues
- Adapter automation: `disableDischarge`, `forceAcCharging`, `disableAcCharging`, `feedInSolarOnly` and evcc's battery mode are now also applied while the grid power is within the target range (before, the devices kept their limit until it left that range)
- zenSDK: Commands and queries of the current values are no longer sent at the same time - a command aborts a running query, and the next query is sent 1.5 s after the last command (delayed by at most 5 s). Retries of a failed command wait 500 ms
- zenSDK devices: New setting to turn `smartMode` off after 10 minutes in standby (limit 0 W), off by default. This may reduce the standby consumption; while it's off, written settings are saved in the device's flash memory instead of RAM
- Adapter settings are now divided into two tabs: connection, and automation & calculations
- zenSDK devices: `acMode` is no longer reset to 0 in standby (limit 0 W). 0 is not officially supported by zenSDK
- Adapter automation: The unit of the trigger state is now taken into account - values in kW are converted to W (W is assumed if the state has no unit)
- Adapter automation: New setting to use two trigger states, one for grid import and one for grid export, instead of one grid power state (default stays one state)

### 6.5.0 (2026-12-03)

- Adapter automation: New per-device state `disableDischarge` to block feeding in from the battery entirely - like `feedInSolarOnly`, but also at or below 50 W solar input (e.g. at night); charging is still possible

### 6.4.2 (2026-11-22)

- zenSDK: Disable HTTP keep-alive for local requests to avoid reusing connections closed by the device. Requests can still time out if a device is unavailable or responds too slowly.

### 6.4.1 (2026-11-11)

- Adapter automation: Improved AC surplus charge control - grid import while charging (> 100 W) now cuts the charge budget right away, a lasting grid export during charging is corrected, and the lead device no longer feeds battery power into the grid at its standby while other devices charge from surplus

### 6.4.0 (2026-11-11)

- suggestedInverseMaxPower: The reason now states when the value is held at the minSoc hysteresis and at which SOC it is released
- Adapter automation: Fixed AC surplus charging with several devices staying "held" and never ramping up (#325) - while the charge budget is held, the devices keep their limits instead of re-splitting it every cycle, the hold is released after 30 s at the latest, and charge limit changes below 10 W / 5% are no longer sent
- Adapter automation: New global setting `suggestedInverseMaxPowerPerPack` (default `false`) - if enabled, the fixed power tiers of suggestedInverseMaxPower (60-500 W) are multiplied by the device's `packNum`

For older changes see CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Peter Frommert <peter.frommert@outlook.com>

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