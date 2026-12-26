---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.evcc-battery-control.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.evcc-battery-control.svg
BADGE-Number of Installations: https://iobroker.live/badges/evcc-battery-control-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/evcc-battery-control-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.evcc-battery-control/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
---
<img src="admin/evcc-battery-control.png" alt="Logo" width="100">

# ioBroker.evcc-battery-control

[![NPM version](https://img.shields.io/npm/v/iobroker.evcc-battery-control.svg)](https://www.npmjs.com/package/iobroker.evcc-battery-control)
[![Downloads](https://img.shields.io/npm/dm/iobroker.evcc-battery-control.svg)](https://www.npmjs.com/package/iobroker.evcc-battery-control)
![Number of Installations](https://iobroker.live/badges/evcc-battery-control-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/evcc-battery-control-stable.svg)

**Tests:** ![Test and Release](https://github.com/Schimi1983/ioBroker.evcc-battery-control/workflows/Test%20and%20Release/badge.svg)

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

**🇩🇪 German manual: [doc/de/README.md](https://github.com/Schimi1983/ioBroker.evcc-battery-control/blob/main/doc/de/README.md)**

Connects your home batteries with [evcc](https://evcc.io) and keeps the power at your grid meter at **0 W**: when the house draws power from the grid, the batteries discharge; when your solar system feeds into the grid, they charge. Works with one or several batteries, also of different makes. evcc decides what the batteries should do (e.g. charge cheaply from the grid at night, don't discharge while the car charges fast). Without evcc the adapter does plain zero feed-in.

> ℹ️ This is a community project, not part of evcc, and not the [evcc adapter](https://github.com/Newan/ioBroker.evcc) (which shows evcc's loadpoints and vehicles in ioBroker).

> ⚠️ **Early version (0.x).** Test it while you watch your system. Never let two controls write to the same battery at the same time (e.g. this adapter and the automation of another adapter or a script).

> ⚠️ **Use at your own risk.** The adapter controls charging and discharging of your batteries. There is no warranty and no liability for damage to batteries, inverters or other devices, for a lost manufacturer warranty, for costs (e.g. power from the grid, lost feed-in tariff) or for any other consequences of its use. Zendure, evcc and all other product names belong to their owners; this project is not affiliated with them.

## What you need

- A **grid meter** in ioBroker that shows the power at the house connection in watts: **positive = drawing from the grid, negative = feeding in** – e.g. a Shelly 3EM, a Tibber Pulse (local) or a reading head on the electricity meter (smartmeter adapter).
- One or more **batteries whose power can be set in ioBroker**, for example:
    - **Zendure** (SolarFlow 2400 AC / AC+, 800 Pro, Hyper 2000 …) with Zendure's official local MQTT connection: switch it on in the Zendure app and let it point to an MQTT broker in ioBroker (e.g. the MQTT adapter as server). No cloud, no Zendure account. Zendure can change this interface with a firmware update. If the log reports missing command topics (e.g. `Zendure/select/<serial>/acMode/set`), enter them in the MQTT instance under "Create topics at start".
    - a battery that **another adapter** already integrates: zendure-solarflow, victron-gx, Fronius GEN24 or Marstek Venus via the modbus adapter,
    - **any other battery** whose state of charge you can read and whose power you can set in ioBroker.
- Optional: **evcc** connected to ioBroker via MQTT.

## Setup

Install the adapter, **start the instance** and open its settings. Device lists and search buttons only work while the instance runs. Fields marked **ⓘ** show an explanation when you move the mouse over them.

### 1. General: grid meter

Press **Find grid meter**. It enters the meter if it is unambiguous: a Tibber Pulse (local data switched on in the Tibberlink adapter), a smart meter reading head or a single Shelly 3EM. Please check that it measures the whole house connection. Otherwise choose its data point with the object browser. If your meter shows feeding in as positive, tick **Invert sign**.

### 2. Batteries

One entry per battery – create it with **+**:

1. **Name**, e.g. `Garage`. The values of the battery appear under this name (`devices.Garage`).
2. **Device type** – how the battery is connected:

   | Device type | What you choose / need |
   |---|---|
   | Zendure (local MQTT or own broker) | the device from the list (model and serial number); a device on an own broker shows "own broker", see [own MQTT broker](#zendure-on-an-own-mqtt-broker-experimental) |
   | Zendure via adapter **zendure-solarflow** | the device from the list; switch off that adapter's own automation for the device |
   | Victron GX via adapter **victron-gx** | the device from the list; ESS mode 3 (external control), "Modbus control" on in victron-gx; single-phase systems |
   | Fronius GEN24 via the **modbus** adapter | the device from the list; storage control enabled, Fronius GEN24 template of the modbus adapter, `StorCtl_Mod` = 3; evcc must not control this battery. The SunSpec scale factors (`…_SF` registers) are applied automatically if they are polled, so no factor needs to be entered in the modbus adapter |
   | Marstek Venus via the **modbus** adapter (untested) | the device from the list. Only one program should access the Marstek via Modbus at a time (e.g. not evcc or a script as well). In the modbus adapter (one instance per battery): click "Load from template library" on the "Holding Registers" tab, choose "Marstek" and your model, and set "Max address gap to combine" to 0 in the general settings. If you would rather enter them by hand: registers 42000, 42010, 42020, 42021 (writable) and the state of charge – 34002 for generation 3 (Venus E 3.0), 32104 for Venus E / E Gen 2.0 / Venus C and for Venus A / Venus D; optionally the power (30006 for Venus E 3.0, A and D, otherwise 32202). They are found by their address. While the control runs, the adapter takes over the battery (RS485 control, force mode); when you switch the control off, the battery goes back to its own mode. evcc must not control this battery |
   | Other – choose data points yourself | the data points, see [Own data points](#own-data-points) |
   | Regulates itself - only observe | a battery that its own inverter already controls, e.g. Fronius GEN24 with BYD controlled by evcc; see [Battery that regulates itself](#battery-that-regulates-itself) |

   With a device from a list, data points, sign and units are filled in for you. The adapter templates are marked *untested* until a user with the device has confirmed them.
3. **Power and capacity:** maximum charge/discharge power (Zendure: 0 = what the device can do), **capacity** (usable, e.g. `8.04` kWh – comma or point), and for all except Zendure **min./max. charge** in %.
4. **Priority** (only with several batteries): batteries with *first* take the power first, the next ones only get what is left – e.g. when the first one is full or empty. All the same = balanced by state of charge.
5. **Include this battery:** untick to leave a battery out (e.g. for maintenance) – the entry stays.

> Coming from 0.4.x? Your entries from the old tabs "Zendure" and "Other batteries" are moved to "Batteries" automatically at the first start – names and values stay the same.

#### Zendure

- **IP address** (recommended): the adapter then respects a charge power you lowered in the Zendure app (the device does not report it via MQTT) and checks directly at the device that smartMode stays on. With newer firmware (the device then shows its own web page at this address) the adapter also reads the energy counters and reports errors and restarts of the device in the log. If the log reports HTTP 404, the device has no local interface – leave the field empty.
- If your device is missing from the list, enter it by hand as `<MQTT folder>.<serial number>`, e.g. `mqtt.0.Zendure.ABC123`.
- **smartMode** is switched on by the adapter itself: the device keeps the frequent changes in its working memory and does not wear out its flash memory.
- **Devices without smartMode** (older models, e.g. Hyper 2000 or ACE 1500) write every command to their flash. The adapter recognises this and then sends commands at most every 20 s and only for changes of 30 W or more – the control is slower, a warning in the log tells you.
- **What you additionally see** under `devices.<name>`: model and firmware, battery state and remaining time as reported by the device, coldest/warmest battery pack and the difference of the cell voltages. With newer firmware and an IP address also `energyFromGrid` (kWh charged from the grid) and `energyToHome` (kWh delivered to the house) – counted by the device itself, e.g. for statistics or the efficiency. Under `devices.<name>.packs.<serial>` there are the values of each battery pack. These values are for information only; the control does not use them.

#### Own data points

| Field | What to enter |
|---|---|
| State of charge | state with the charge level in % |
| Control via | **one setpoint (+/-)**: one value in watts, + charge / − discharge (tick "Invert" if your device expects + discharge) – or **charge + discharge**: one value each |
| Measured power | optional but recommended: calmer control at full/empty batteries, and the test buttons can check the direction. One value + charge / − discharge, or – with **Power comes as** "two data points" – one value each for charging and discharging |
| Advanced → setpoint unit | watts, or **percent** of a reference power ("100 % equals") – for devices that expect percent |
| Advanced → write again every | 0 = only on changes; for devices that fall back to their own control after a timeout, set it shorter than that timeout |
| Advanced → change direction only via 0 W | for devices with a relay between charging and discharging: the battery goes to 0 W first, the new direction follows when the measured power is near 0 W (set automatically for the zendure-solarflow template) |

**Smallest power and steps:** Some devices only accept certain values, e.g. an EcoFlow charges with 200 W or more in steps of 100 W. If you use one data point each for charging and discharging and they state such limits (minimum, maximum, step), the adapter keeps to them by itself – nothing to set. Solar surplus below the smallest power is not charged. A value of 0 W still means "stop"; ioBroker may log a "less than min" warning for it, which you can ignore.

**Test the direction** before the first start (all types except Zendure): switch the control off (`control.enabled` = false) and press **Test: charge 100 W** / **Test: discharge 100 W**. The battery runs at 100 W (or its smallest power, if that is more) for 30 s and goes back to 0 W; the adapter tells you whether it went the right way or whether you have to tick "Invert". Saving is not needed for this.

#### Battery that regulates itself

For a house battery that already has its own control (e.g. a BYD on a Fronius GEN24, or a battery that evcc controls directly) next to a battery the adapter controls (e.g. a Zendure). The adapter **never writes** to this battery – it only reads it and decides when the other batteries may work:

- The other batteries **charge** only when this battery is (nearly) full – **Other batteries charge from** (default 95 %).
- They **discharge** only when this battery is (nearly) empty – **Other batteries discharge at** (default 10 %). Enter the minimum charge set in its inverter, or a little above it.
- **Hysteresis** (default 3 %) keeps them from switching on and off all the time around these values.
- Between these values the house battery does everything on its own and the other batteries stay at 0 W.
- Energy is never moved from one battery into the other: while this battery discharges, the others do not charge, and vice versa. For this, enter its **measured power** (one value +/− or one value each for charging and discharging).
- If its values are missing or its adapter loses the connection, the other batteries go to 0 W. Optionally also if its values were not updated for a while (**Values outdated after**, 0 = off) – only for adapters that report regularly, e.g. modbus.
- A fixed evcc mode (charge from the grid, hold …) applies to the other batteries in any case.

| Field | What to enter |
|---|---|
| State of charge | its charge level in %. With the modbus adapter and a Fronius GEN24 (`ChaState`) the scale factor `ChaState_SF` is applied automatically if it is polled |
| Measured power | strongly recommended: + charge / − discharge (tick "Invert" if it is the other way round), or – with **Power comes as** "two data points" – one value each for charging and discharging |

Needs at least one battery that the adapter controls. The self test is not possible while such a battery is set up, and the test buttons do not exist for it.

### 3. evcc (optional)

Tick **Use evcc** and choose evcc and its battery from the lists. What evcc needs is described under [evcc](#evcc).

### 4. Save

The log shows which batteries were found and what the control does. Then measure each battery once: button **Start self test** in its entry (see [Self test](#self-test)).

## Everyday use

All values are in the object tree under `evcc-battery-control.0`:

| State | Meaning |
|---|---|
| `control.enabled` | switch the control on/off. Off = all batteries go to 0 W |
| `control.followOptimizer` | follow the suggestions of the evcc optimizer (off = only zero feed-in) |
| `control.externalStop` | set to `true` by an [external watchdog](#external-watchdog-optional): all batteries go to 0 W and stay there until you set it back to `false` (also after a restart) |
| `control.switchThreshold` | minimum power per battery for a switch between charging and discharging (protects the relay), default 100 W |
| `status.info` | what the control does right now, in plain text |
| `status.power` | power of all batteries together (+ charging / − discharging) |
| `status.grid` | grid power the control works with (+ import / − export) |
| `status.gridSensor` | `OK` or why the grid meter is not trusted right now |
| `devices.<name>.*` | power, charge level, status and limits per battery |
| `devices.<name>.test.start` / `.stop` | start / stop the self test of this battery (also via the button in the settings, see [Self test](#self-test)) |
| `status.tuning` | where the control settings come from (self test or settings) |
| `info.heartbeat` / `info.failsafe` | time of the last control cycle (about every 10 s while the adapter controls) and the MQTT messages that set all batteries to 0 W – for an [external watchdog](#external-watchdog-optional) |
| `devices.<name>.capacity` | capacity from the settings (kWh) |

`<name>` is the name of the battery from the settings. In the object tree it only contains letters, digits, `_` and `-`; umlauts and other special characters are replaced (`Küche oben` → `Kueche_oben`). Batteries created with version 0.5.3 or older keep their id.

### Safety

- If the grid meter stops delivering values (or delivers implausible ones), the batteries are set to 0 W until it works again.
- If evcc stops sending data for 5 minutes, its commands are ignored (no endless charging from the grid).
- When the adapter stops, all batteries are set to 0 W.
- A Zendure device only switches between charging and discharging when it runs without load (protects the relay); the same applies to other batteries with "change direction only via 0 W". Small changes of direction (below `control.switchThreshold`) are held back for all batteries.
- With separate charge and discharge setpoints, the unused direction is set to 0 W and confirmed before the other one is written.
- The log warns when the control oscillates or a battery reacts clearly slower than at its self test (the tuning is not changed automatically – repeat the self test).
- These protections reduce risks but cannot rule them out – use at your own risk (see the note at the top).

### External watchdog (optional)

If ioBroker crashes hard or the network fails, the adapter can no longer set the batteries to 0 W, and e.g. a Zendure keeps its last command. If your MQTT broker runs **outside ioBroker** (e.g. Mosquitto or EMQX on another server), a small watchdog there can take over. The adapter provides two states for it – let your MQTT adapter publish both (retained):

- `info.heartbeat`: time of the last control cycle (ms since 1970), updated about every 10 s while the adapter controls the batteries.
- `info.failsafe`: the MQTT messages that set **every** battery to 0 W (`mqtt`), plus the batteries that cannot be reached via MQTT (`other`, with `revertsByItself` = the device falls back to its own control after a timeout, e.g. Fronius GEN24). It is built from all configured batteries, so new batteries are included automatically.

The watchdog can also publish `true` to `control/externalStop` (let your MQTT adapter subscribe it): the adapter then keeps all batteries at 0 W, even after ioBroker comes back, until you set the state back to `false`.

Only batteries whose setpoints belong to an MQTT adapter instance (e.g. Zendure) can be reached; batteries of other adapters (Modbus, victron-gx …) need their own protection. Example (bash with mosquitto-clients and jq; the topic prefix depends on your MQTT adapter, the clocks of both servers must be in sync):

```bash
#!/bin/bash
BROKER=192.168.1.10                       # broker the batteries are connected to
PREFIX=evcc-battery-control/0             # as published by your MQTT adapter
while true; do
  hb=$(mosquitto_sub -h "$BROKER" -t "$PREFIX/info/heartbeat" -C 1 -W 20 2>/dev/null)
  fs=$(mosquitto_sub -h "$BROKER" -t "$PREFIX/info/failsafe" -C 1 -W 5 2>/dev/null) && [ -n "$fs" ] && plan=$fs
  if [ $(( $(date +%s%3N) - ${hb:-0} )) -gt 60000 ] && [ -n "$plan" ]; then
    echo "$plan" | jq -r '.mqtt[] | "\(.topic)\t\(.payload)"' |
      while IFS=$'\t' read -r topic payload; do mosquitto_pub -h "$BROKER" -t "$topic" -m "$payload"; done
  fi
  sleep 10
done
```

## Self test

Every battery reacts with a different delay - a local device within seconds, a battery controlled via a cloud much slower. The self test measures this, and the adapter then sets up the control to suit the **slowest** battery, so it does not oscillate.

1. Choose a quiet moment: no cooking, washing or car charging. If evcc keeps the battery in a fixed mode (e.g. hold), switch `control.followOptimizer` off for the test and on again afterwards.
2. Press **Start self test** in the entry of the battery (tab "Batteries") – or set `devices.<name>.test.start`. The control must be on. You can start several batteries right away: they are measured one after the other (`test.state` of the waiting ones shows "waiting").
3. The battery charges and discharges a few times with a small power (up to 400 W, at most half of what it can do); the other batteries keep their power. Zendure devices then also get very small powers (10, 20, 30 W …) to find out from which power on they really charge and discharge. This takes about 5–15 minutes. `devices.<name>.test.state` shows the progress.
4. The results are in `devices.<name>.test.*`. Once **all** batteries are measured, the control uses them automatically (`status.tuning`, see below). Do not delete this folder: without the results the control falls back to the values from the settings.

| Result | Meaning |
|---|---|
| `deadTime` | seconds until the meter shows the first reaction |
| `responseTime` | seconds until the meter shows about two thirds - the control is tuned with this value |
| `settleTime` | seconds until 90 % |
| `gain` | how much of the commanded power arrives at the meter (about 100 % is right; much less: check limits, units or sign) |
| `meterNoise` | how far the grid meter swings to both sides while the house is quiet (W) |
| `meterInterval` | seconds between two values of the grid meter |
| `minCharge`, `minDischarge` | Zendure only: smallest power the device really charges / discharges with. The control keeps one step above it for safety (e.g. 40 W at a measured 30 W) – some devices stop at the measured value when the power is lowered. Smaller powers are sent as 0 or as that minimum. Without a measurement 50 W apply (the value the firmware states). |

With "Tune automatically" (on by default) the adapter sets up the control from these results:

- **Integral factor (KI)** to suit the slowest battery, so the control does not oscillate.
- **Dead band**: the largest of 15 W, `meterNoise` and half the smallest power of the batteries (Zendure: the minimum used by the control, without measurement 50 W), at most 50 W. Smaller deviations are ignored – otherwise the control would chase the restlessness of the meter or switch a battery between 0 W and its minimum all the time.
- **Control cycle**: `meterInterval`, at least 1 s and at most 5 s. A faster cycle would only see the same meter value again.

`status.tuning` shows the values in use and where each comes from. Results of a self test from version 0.8.0 or older have no meter values yet: then dead band and cycle stay at the settings until the next self test.

The test stops on its own if a consumer switches on several times, the grid meter is not plausible, evcc requests a fixed mode or the control is switched off. `devices.<name>.test.stop` stops it by hand. Repeat it after a firmware update or when you change the grid meter.

## evcc

With evcc the batteries follow evcc's battery modes:

| evcc mode | What the batteries do |
|---|---|
| normal | zero feed-in; with the optimizer also its plan ("charge X W, feed in the rest") |
| holddischarge | no discharging, surplus is still charged |
| charge | charge from the grid (with the power planned by the optimizer, otherwise full power) |
| holdcharge | no charging, the home consumption is still covered |
| discharge | discharge into the grid (the device must allow feeding back) |

The adapter shows all batteries to evcc as **one** battery (`evcc-battery-control.0.evcc.*`): powers and capacities are added up, the charge level is the mean weighted by capacity (all count equally while a capacity is missing). Let your MQTT adapter publish the states of `evcc-battery-control.0.*` and add a battery meter in evcc, for example:

```yaml
meters:
  - name: home_battery
    type: custom
    usage: battery
    power:
      source: mqtt
      topic: evcc-battery-control/0/evcc/power
    soc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/soc
    capacity: 5.76 # kWh, see evcc-battery-control.0.evcc.capacity
    minsoc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/minSoc
    maxsoc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/maxSoc
    batterymode:
      source: mqtt
      topic: evcc-battery-control/0/control/evccMode
    batterymodes: [normal, holddischarge, charge, holdcharge, discharge]
```

A [battery that regulates itself](#battery-that-regulates-itself) is not part of this battery: evcc reads it itself (e.g. a Fronius GEN24 with BYD as its own meter), so nothing is counted twice and evcc keeps controlling it as before.

The topics depend on the settings of your MQTT adapter. `batterymodes` tells evcc which modes the battery offers (needed for an MQTT battery mode, see the [evcc documentation](https://docs.evcc.io/en/user-defined-devices)). Remove `discharge` if your device must not feed into the grid. `batterymodes` must have the same indentation as `batterymode` (not below it) - otherwise evcc reports "invalid keys: batterymodes". Older evcc versions do not know `batterymodes` at all: then update evcc.

Further values for evcc: `evcc.maxChargePower`, `evcc.maxDischargePower`, `evcc.minSoc`, `evcc.maxSoc`, `evcc.pvPower`.

## Expert settings

Usually nothing to change: after the self test the control tunes itself ("Tune automatically", on by default: KI, dead band and cycle, see [Self test](#self-test); KP stays at the setting). The values only show up on the settings page when you switch "Tune automatically" off. The defaults (KP 0.3, KI 0.1, dead band 15 W, cycle 2 s) were tested with Zendure devices and a Shelly 3EM, where it takes 5–6 s from a command until the meter shows it.

### Zendure on an own MQTT broker (experimental)

Instead of Zendure's official local MQTT (switched on in the app), a Zendure device can also report to an own MQTT broker (e.g. Mosquitto) that replaces the Zendure cloud. This way was worked out by **maxclaudi** – thank you for sharing it! Background, his zURLtool and the ESP bridge: [maxclaudi's thread in the ioBroker forum](https://forum.iobroker.net/topic/82263).

> ⚠️ Switching a device to an own broker is not supported by Zendure: the warranty may be lost, and the app and firmware updates no longer work via the cloud. Only do it if you know how to switch back.

> ⚠️ **Firmware 2.1.0** (analysed by maxclaudi on a SolarFlow 2400 AC Pro): pointing the device to a plain Mosquitto is no longer enough there. According to him his ESP bridge (version of 2026-12-21 or newer) supports this firmware. Read [his thread](https://forum.iobroker.net/topic/82263) before you update a device or switch it over.

1. Run an MQTT broker, e.g. Mosquitto.
2. Switch the device over to that broker (zURLtool or ESP bridge, see the thread).
3. Add an instance of the MQTT adapter as **client** to that broker and let it subscribe `/<productKey>/<deviceId>/#`.
4. As soon as the device reports, it shows up in the device list of the type "Zendure (local MQTT or own broker)" as "own broker" – choose it like any other Zendure device.
5. In the **Expert** tab switch on **Zendure devices on an own MQTT broker** and choose your **country**: the device needs the grid standard of your country.

There you can also set the smallest charge power (0 or at least this value is sent, default 50 W) and the charge and discharge steps (default 50 and 10 W; the ace 1500 needs 100 W charge steps). Below 100 W the device only takes the discharge values 30, 60, 90 and 100 W – the adapter uses these automatically. The adapter starts the regular reports of the device, asks for all values every 15 minutes, gives the device the time (it has no clock of its own) and switches on smartMode. This connection is new and only tested at a few devices so far – please report problems in the GitHub issues.

**Values and settings of the device:** all values the device reports appear under `devices.<name>.properties`, named as the device sends them. Under `devices.<name>.control` you can change settings like charge/discharge limit (`minSoc`, `socSet`), maximum power, lamp or fan. `acMode`, `inputLimit`, `outputLimit` and `setAutoInputOutputLimit` (− charge / + discharge) only work while the control is off (`control.enabled` = false) – otherwise two controls would work on one battery. smartMode and country are only shown under `properties`, not changeable here.

## Support

The adapter is free and stays free. If it is useful to you and you want to say thanks, you can support the development:

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Bug reports and ideas in the [issues](https://github.com/Schimi1983/ioBroker.evcc-battery-control/issues) help just as much.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Schimi1983) Self test: the buttons to start and stop it are no longer shown in red in the object list as long as they were never pressed.

### 0.14.0 (2026-12-24)

- (Schimi1983) The adapter can no longer be installed directly from GitHub, only from the ioBroker repository or npm; updates in the admin work as before.
- (Schimi1983) Direction test: the log now says if the test did not start because the control is running.
- (Schimi1983) A stop by the external watchdog or a change of another `control` state is no longer missed while the adapter starts; values written while it was stopped are confirmed.
- (Schimi1983) When the adapter stops, the 0 W commands get enough time on slow systems too.
- (Schimi1983) Own data points: if a setpoint does not exist, the log names it, and the battery is controlled as soon as it is there - without a restart.
- (Schimi1983) Direction test: writes the values the same way as the control (e.g. MQTT topics that are not in the object tree).
- (Schimi1983) Zendure on an own MQTT broker: every changed device setting gets an answer; if the device does not take or confirm it, the last reported value is shown again (empty if the device never reported one).
- (Schimi1983) Zendure on an own MQTT broker: the names of the device settings are translated (for newly added batteries).

### 0.13.2 (2026-12-22)

- (Schimi1983) Settings page: cycle, dead band, KP and KI are hidden while "Tune automatically" is on.
- (Schimi1983) Marstek Venus: the instructions now use the ready-made template of the modbus adapter instead of entering the registers by hand.

### 0.13.1 (2026-12-22)

- (Schimi1983) Marstek Venus A and Venus D: the instructions now name their registers (untested).
- (Schimi1983) Direction test: takes over the control of the battery before anything else is written (Marstek), repeats the command once if the battery does not react, and writes the measured power to the log.

### 0.13.0 (2026-12-22)

- (Schimi1983) Own data points, one each for charging and discharging: the adapter keeps to the smallest and largest power and the step they state (e.g. EcoFlow: 200-2900 W in steps of 100 W).

### 0.12.3 (2026-12-22)

- (Schimi1983) A battery whose "Include this battery" is unticked keeps its data points (incl. the self-test results); only batteries removed from the settings are deleted.
- (Schimi1983) When no battery is reachable, evcc keeps the last state of charge instead of 0 %.
- (Schimi1983) Fewer write commands: full batteries during grid charging, Zendure with own MQTT broker, own data points in percent or with a scale factor.
- (Schimi1983) Own data points: a battery that stops reporting stays marked offline until it reports again; without a power data point a slowly changing state of charge no longer counts as a failure.
- (Schimi1983) Direction test: correct test power for Fronius, works before the settings are complete, test power is stopped on a restart.
- (Schimi1983) Device templates: each template is defined in one place; a test checks settings page, translations and README for every template.

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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