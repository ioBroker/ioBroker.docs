![Logo](admin/goodwe.png)
# ioBroker.goodwe

[![NPM version](https://img.shields.io/npm/v/iobroker.goodwe.svg)](https://www.npmjs.com/package/iobroker.goodwe)
[![Downloads](https://img.shields.io/npm/dm/iobroker.goodwe.svg)](https://www.npmjs.com/package/iobroker.goodwe)
![Number of Installations](https://iobroker.live/badges/goodwe-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/goodwe-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.goodwe.png?downloads=true)](https://nodei.co/npm/iobroker.goodwe/)

**Tests:** ![Test and Release](https://github.com/typhosj/ioBroker.goodwe/workflows/Test%20and%20Release/badge.svg)

## goodwe adapter for ioBroker

Communication with GoodWe Inverter ET/EH/BH/BT Series

Manufacturer: [GoodWe](https://www.goodwe.com/)

This adapter is based on the original work by Thomas Schönberger.

## Requirements

* Node.js 22 or newer
* js-controller 6.0.11 or newer
* admin 7.8.23 or newer

## Supported data

The adapter reads the GoodWe EMS Modbus protocol v1.7 register blocks for ET/EH/BH/BT devices:

* Device information, including optional SIMCCID
* Running data
* External communication and extended meter data
* Flash information
* BMS information and BMS detailed information
* CEI auto test information
* Power limit information
* Battery and EMS settings, including the grid export limit and the EMS mode
* Work mode, eco mode time slots and load control settings

Raw register values are kept as ioBroker states. Mode values are numeric states with ioBroker enum labels. Important bitfields are also exposed as decoded text states, for example active inverter errors, diagnostic status, BMS alarms and DRM status.

## Important states

| State area | Description |
| --- | --- |
| `DeviceInfo.*` | Inverter protocol, rated power, serial number, device type and firmware data |
| `RunningData.PV1.*` ... `RunningData.PV4.*` | PV voltage, current, power and mode |
| `RunningData.GridL1.*` ... `RunningData.GridL3.*` | Grid voltage, current, frequency and power |
| `RunningData.BackUpL1.*` ... `RunningData.BackUpL3.*` | Back-up output voltage, current, frequency, power and mode |
| `RunningData.Battery1.*` | Battery voltage, current, power and mode |
| `RunningData.*Energy*` | Daily and total energy counters |
| `RunningData.*Mode`, `RunningData.GridMode`, `RunningData.WorkMode`, `RunningData.OperationMode` | Numeric mode states with ioBroker enum labels |
| `RunningData.ErrorMessageActive` | Active inverter error bits as text |
| `RunningData.DiagStatusActive` | Active diagnostic bits as text, decoded from `RunningData.DiagStatusL` |
| `RunningData.DiagStatusH` | High word of the diagnostic status, kept as a raw number because the GoodWe protocol defines no bits for it |
| `ExtComData.*` | Smart meter and communication data |
| `BMSInfo.*` | BMS status, SOC, SOH, error and warning data |
| `BMSInfo.ErrorCodeActive` | Decoded BMS alarm bitfield |
| `BMSInfo.WarningCodeActive`, `BMSInfo.DRMStatusActive` | Decoded BMS warning and DRM bitfields when extended BMS polling is enabled |
| `FlashInfo.*` | Flash version and write-count information if enabled and supported by the inverter |
| `BMSDetail.*` | Detailed BMS values if enabled and supported by the inverter |
| `CEIAutoTest.*` | CEI auto test values if supported by the inverter |
| `PowerLimit.*` | Power limit and dispatch values if enabled and supported by the inverter |
| `Settings.Battery.*` | Battery capacity, module count, charge and discharge limits and depth of discharge as the SolarGo app shows it |
| `Settings.GridExportEnabled`, `Settings.GridExportLimit` | Grid export limit switch and value |
| `Settings.EmsMode`, `Settings.EmsPowerLimit` | EMS mode and the power the EMS mode works with |
| `Settings.WorkMode` | Work mode set in the SolarGo app: 0 general, 1 off-grid, 2 backup, 3 eco, 4 peak shaving, 5 self-use. With inverter control, 0 and 3 can be written |
| `Settings.EcoMode.Slot1.*` ... `Settings.EcoMode.Slot4.*` | Eco mode time slots: start, end, power, days, on/off and the whole slot as JSON; on ARM firmware 19 and newer also type, SoC and months. With inverter control, the JSON, on/off and power states can be written, see below |
| `Settings.LoadControl.*` | Load control output (mode, switch, SOC) as plain numbers, because GoodWe does not document their meaning. Read only, needs ARM firmware 19 or newer |

## Configuration

* `ipAddr`: IP address of the inverter.
  Empty on fresh installations. The adapter validates this as a usable IPv4 host address on startup.
* `transport`: How the adapter talks to the inverter. `udp` (default) uses UDP port 8899, the protocol of the GoodWe WiFi dongle. `tcp` uses Modbus TCP on port 502, for the WiFi/LAN dongle 2.0 (WLA0000-01-00P), which does not answer on UDP port 8899 when it is connected by LAN.
  Users have confirmed Modbus TCP on the dongle 2.0, also next to other Modbus clients such as a wallbox. If it does not work for you, please open an issue with a debug log.
* `discoverySubnet`: Optional `/24` subnet for network discovery, for example `192.168.178.0/24`.
* `pollCycle`: Seconds between two reads of the live data (`RunningData`, `ExtComData`, `BMSInfo`) and the battery, EMS, work mode and eco mode slot settings, from 2 to 3600.
  The other optional register groups, `Settings.LoadControl.*` included, do not follow this cycle: they share one slot that is served round robin about every 30 seconds, and `DeviceInfo` is read once per connection.
* `timeoutMs`: Request timeout in milliseconds, from 1000 to 30000.
* `retries`: Retry count per request, from 0 to 5.
* `pollExtended`: Master switch for optional register groups. `DeviceInfo`, `RunningData`, `ExtComData` and `BMSInfo` are always read.
* `pollSimccid`: Enables optional SIMCCID polling.
* `pollExtendedMeter`: Enables extended meter registers.
* `pollFlashInfo`: Enables flash information registers.
* `pollBmsExtended`: Enables extended BMS information registers.
* `pollBmsDetail`: Enables BMS detail registers, if supported by the inverter.
* `pollCeiAutoTest`: Enables CEI auto test registers.
* `pollPowerLimit`: Enables power limit registers, if supported by the inverter.
* `pollSettings`: Enables the battery, EMS, work mode, eco mode slot and load control setting registers.
* `enableControl`: Makes the EMS, grid export, work mode, eco mode slot, depth of discharge, charge current and discharge current states writable, see below. Off by default.

The basic settings page also provides discovery helpers:

* `Inverter IP`: Stores only the inverter IPv4 address.
* `Validate inverter IP`: Checks the configured address. With `udp` it sends the GoodWe ID request to UDP port 8899, with `tcp` it reads one register over Modbus TCP on port 502.
* `Discover inverters`: Scans the configured `/24` subnet with the selected connection, on UDP port 8899 or on Modbus TCP port 502, and displays found inverters with IP address, connection, model name, serial number and version information when provided by the inverter. `Use` takes over the IP address and the connection. A Modbus device on port 502 counts as an inverter only when it returns a GoodWe serial number from register 35003. The Modbus TCP search reads a register from every device on port 502 in the subnet; some devices serve only one Modbus client and may drop their existing connection for a moment.

## Inverter control

With `enableControl` switched on, the 21 states below become writable. Single values are sent as single
register writes; an eco mode slot and the EMS reset before a work mode switch go out as one write of
several registers (Modbus function 0x10). Every other state stays read-only.

| State | Register | Range | Description |
| --- | --- | --- | --- |
| `Settings.GridExportEnabled` | 47509 | 0-1 | Turns the grid export limit on or off |
| `Settings.GridExportLimit` | 47510 | 0-30000 W | Maximum power fed into the grid |
| `Settings.EmsMode` | 47511 | 1-12 | EMS mode, for example 1 auto, 11 charge battery, 12 discharge battery |
| `Settings.EmsPowerLimit` | 47512 | 0-30000 W | Power the selected EMS mode works with |
| `Settings.Battery.DischargeDepth` | 45356 | 0-95 % | Depth of discharge on grid, as the SolarGo app shows it |
| `Settings.Battery.DischargeDepthOffline` | 45358 | 0-95 % | Depth of discharge off grid, as the SolarGo app shows it |
| `Settings.Battery.ChargeCurrent` | 45353 | 0-100 A | Maximum battery charge current; the BMS may limit it further |
| `Settings.Battery.DischargeCurrent` | 45355 | 0-100 A | Maximum battery discharge current; the BMS may limit it further. The inverter returns to its default after a reboot, so a script has to write the value again |
| `Settings.WorkMode` | 47000 | 0, 3 | Work mode: 0 general, 3 eco. Sets the EMS mode to auto first, see below |
| `Settings.EcoMode.Slot1.Json` ... `Slot4.Json` | 47515-47530, from ARM 19 47547-47570 | JSON | One eco mode time slot, see [Eco mode time slots](#eco-mode-time-slots) |
| `Settings.EcoMode.Slot1.Enabled` ... `Slot4.Enabled` | as `Json` | 0, 1 | Switches one eco mode time slot off or on |
| `Settings.EcoMode.Slot1.Power` ... `Slot4.Power` | as `Json` | -100 to 100 % | Power of one eco mode time slot |

`GridExportLimit`, `EmsPowerLimit`, the depths of discharge, `ChargeCurrent` and `DischargeCurrent`
clamp values outside their range. The inverter stores the depth of discharge as the remaining reserve, 100 minus the value
shown; the adapter converts it both ways, so a written 90 % arrives as a reserve of 10 %. The range
ends at 95 %, where the SolarGo app stops. `GridExportEnabled`, `EmsMode` and `WorkMode` are enum
registers and accept only the values listed above - a value outside that list is refused instead of
being clamped into a mode nobody asked for. `WorkMode` shows all six work modes, because the SolarGo app can set any of them, but only general and
eco can be written: off-grid, backup and peak shaving change how the inverter treats the grid, and
self-use exists only on newer inverter platforms, not on the ET series. Before it writes `WorkMode`,
the adapter sets `EmsMode` to 1 (auto) and `EmsPowerLimit` to 0 in one request, as the SolarGo app does
on every work mode switch: a manual EMS mode such as charge battery keeps the inverter from following
the work mode. This happens on every `WorkMode` write, also when the work mode stays the same, and is
skipped when the inverter already holds auto and 0. If the inverter refuses the combined request, the
adapter writes `EmsMode` and then `EmsPowerLimit` one at a time. If the EMS mode cannot be set
either way, the work mode is not written. After a switch to general (0) the adapter also writes 1 to
register 47533, as the Home Assistant integration does: without it, an eco mode time slot that was
active kept running after the switch on ARM 17. The register is not documented. It is written only
when the work mode really changes to general, not when a script writes general again. On ARM 17 the
inverter answers 47533 by switching the active slot off, so a script that returns to eco has to set
`Enabled` of that slot to 1 again. Numbers written as plain decimal text,
for example `"500"` from an input field, are accepted, and `GridExportEnabled` also takes `true` and
`false`; any other value is refused. The states are numbers, so ioBroker notes text and booleans with an
info line in the log of the adapter that wrote them. After a
refused value and after every write the register group is read back, so the states show what the
inverter really stored.

A write while the inverter is offline is refused without sending anything, because every request would
only wait out its timeout. The first poll after the reconnect puts the value the inverter holds back on
the state.

Before a write the adapter reads the register group and skips the write when the inverter already holds
the value. A script that repeats the same setpoint every cycle therefore does not send a register write
every time.

Switching `enableControl` on keeps the battery, EMS, work mode and eco mode slot registers polled even when
`pollSettings` or `pollExtended` is off, because the writable states have to exist and be read back. Unlike the other
optional groups, a failed read of this group does not pause it for an hour; it is tried again in the
next poll cycle.

The battery, EMS, work mode and eco mode slot settings are read on every poll cycle, so a change made elsewhere, for example in the GoodWe app,
shows up in the states within one `pollCycle`.

### Eco mode time slots

Inverters with ARM firmware before 19 keep four eco mode time slots in registers 47515-47530. Each
slot `Settings.EcoMode.SlotN` has the states `Start` and `End` ("HH:MM", empty while the
slot has no time), `Power` (% of the rated power; negative charges the battery from the grid, positive
discharges it), `Days` (bit 0 Sunday to bit 6 Saturday, 127 every day) and `Enabled` (0 off, 1 on).
With inverter control on, `Enabled` and `Power` can be written directly, for example from a switch or
a slider, and the whole slot through its JSON state `Json`:

```json
{"start":"02:00","end":"05:00","power":-100,"days":127,"enabled":true}
```

A partial object is fine: `{"enabled":false}` keeps the other fields. The adapter reads the slot,
replaces the fields you wrote, sends all four registers in one request, so the inverter never holds a
half changed slot, and reads the slot back. An empty text `""` as start or end takes the time off the
slot, as the SolarGo app leaves unused slots, for example
`{"start":"","end":"","enabled":false}`. A write is refused for unknown fields, times that are
neither "HH:MM" between 00:00 and 23:59 nor `""`, a power outside -100 to 100, days outside 0-127, an
`enabled` that is not `true` or `false`, and for a slot that would be enabled without start and end
time or without any day.

A write to `Enabled` or `Power` is the same as a partial JSON with that one field: `Enabled` = 0 does
what `{"enabled":false}` does. `Enabled` takes 0, 1, `true` and `false`, `Power` a whole number from
-100 to 100; both also take these values as text. Anything else is refused, not clamped. `Start`,
`End` and `Days` stay read only, because start and end only make sense together.

A slot only acts while the work mode is eco (3). To charge the battery from the grid at night, for
example, write a slot with a negative power and then `WorkMode` = 3. A switch to general switches the
active slot off on ARM 17 (see [Inverter control](#inverter-control)); switch it on again before the
next switch to eco.

Firmware from ARM 19 keeps its slots in registers 47547-47570, six registers per slot. The adapter
checks this once per connection and reads the slots from there into the same states, so a script
works on both. These slots fill three more read-only states, which exist on every firmware but stay
empty before ARM 19: `Type` (0 eco mode, 1 dry contact load,
2 dry contact smart load, 3 peak shaving, 4 backup mode, 5 smart charge, 6 eco mode on the 745
platform, 85 not set), `Soc` (%) and `Months` (bit 0 January to bit 11 December; 0 and 4095 every
month). `Power` is in % for an eco slot. `Enabled` is 1 for a switched on slot of any type, and the
JSON state carries `type`, `soc` and `months` as well:

```json
{"start":"00:00","end":"23:59","power":-50,"days":127,"enabled":true,"type":0,"soc":80,"months":0}
```

On this firmware the JSON state takes `soc` (0-100) and `months` (0-4095) as well, and the slot is
written the same way, all six registers in one request. Only an eco mode slot (type 0) or a slot that
was never set (85) is written, and it is always written as an eco mode slot; `type` may be sent, but
only as 0. A write to a slot of any other type is refused, because it would replace a peak shaving,
dry contact, backup or smart charge slot set in the SolarGo app. Type 6 is refused as well: it scales
the power differently, and no ET inverter has shown it so far.

Every slot write checks the firmware again, so a firmware update does not need a restart of the
adapter.

### Risk

GoodWe does not document its writable registers. Control is off by default, and switching it on
happens at your own risk: a wrong value changes inverter settings that the adapter cannot restore.
Leave it off if you only want to read data.

## Troubleshooting

### Health page in admin

Admin 8.4.0 and later have a page "Health" that asks adapters for their problems. The adapter lists there what is wrong right now, from its last poll and without an extra request to the inverter:

* a missing or unusable inverter IP address in the instance settings, with the reason (area "Configuration");
* an active inverter fault from `RunningData.ErrorMessage`, by the names in `RunningData.ErrorMessageActive` (area "Devices"). While `RunningData.WorkMode` is off-grid, the missing grid ("Utility Loss") is the operating mode and is not reported;
* an active battery alarm from `BMSInfo.ErrorCode`, by the names in `BMSInfo.ErrorCodeActive` (area "Devices").

All of them are errors, so admin also raises its notification about new errors. An entry goes away by itself once the problem is gone. While the inverter does not answer, the adapter reports no faults, as its values may be old; admin itself reports the lost connection. Older admin versions do not ask, and nothing changes there.

### Inverter not found or not reachable

The adapter talks to the inverter directly, without the GoodWe cloud: over UDP port 8899, or over Modbus TCP on port 502 when `transport` is `tcp`. If the search finds nothing or the IP check fails, go through these points:

* The inverter is an ET, EH, BH or BT series device. Other series do not answer this protocol.
* The WiFi or LAN module of the inverter is connected to your network, and the router shows it with an IP address. Reserve that address in the router so it does not change.
* ioBroker can reach that address. A WiFi repeater, a guest network, a separate VLAN or a firewall between ioBroker and the inverter blocks the UDP packets.
* The inverter has the WiFi/LAN dongle 2.0: choose Modbus TCP under "Connection".
* The search only scans the /24 networks of the ioBroker host. If ioBroker runs in Docker or a VM with its own network, enter the inverter network under "Discovery subnet" (for example `192.168.178.0`) or type the IP address directly and use "Validate inverter IP".

### Optional register groups

Optional register groups depend on inverter model, firmware and connected hardware. If a group is not supported, the adapter pauses it for an hour after a failed read and keeps the main connection online. A reconnect after a connection loss ends the pause, so a group that only failed because the inverter was gone is read again right away.

Known model-dependent groups:

* `pollBmsDetail`: often unsupported unless the BMS exposes detail registers.
* `pollPowerLimit`: often unsupported on devices that do not expose power-limit telemetry.
* `pollCeiAutoTest`: can provide values on devices/firmware that support CEI auto test data.

If logs show optional register timeouts, disable the matching group in the advanced settings. Disabled optional register states are removed on adapter start.

For unstable network connections, keep `timeoutMs` low and raise `retries` instead. The inverter answers a healthy request within milliseconds, so a long timeout does not make a lost packet arrive - it only blocks the request queue until it expires. A value around 2000 with two retries recovers a lost answer in two seconds instead of waiting out a ten second timeout.

Recurring `retry` messages on debug level mean single UDP answers are getting lost. The larger the register group, the more often it is affected, so a group like `RunningData` shows up first. If they cluster at the same second of every minute, something outside the adapter is busy on the inverter periodically - the cloud upload of the WiFi module is the usual candidate. As long as no `timed out` warning follows, the retry recovered the request and no data was lost. Wiring the inverter to LAN instead of WiFi removes the cause; disabling optional register groups reduces the number of requests that can be hit.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.5.0 (2026-12-19)
- Modbus TCP is no longer marked as experimental: users have confirmed it on the WiFi/LAN dongle 2.0 (#59).
- A missing or unusable inverter address, active inverter faults and battery alarms show on the page "Health" of admin 8.4.0 and later.
- An unusable inverter address is logged as an error with the reason, no longer as a missing address.

### 1.4.0 (2026-11-26)
- The battery discharge current can be written when inverter control is on, so a script can restore a lower limit after a reboot of the inverter (#60).
- The work mode can be written when inverter control is on, limited to general and eco. Like the SolarGo app, the adapter first sets the EMS mode to auto (#61).
- Added the four eco mode time slots, on ARM firmware 19 and newer with type, SoC and months. With inverter control on, a whole slot can be written as JSON, and its on/off switch and power on their own (#61).
- A switch to general also switches the active eco mode time slot off, so it no longer keeps charging the battery on ARM 17 (#61).
- The work mode and the eco mode time slots are read on every poll cycle; with inverter control on even when the settings are not polled.

### 1.3.0 (2026-10-27)
- Added Modbus TCP on port 502 as a second, experimental connection for the GoodWe WiFi/LAN dongle 2.0, which does not answer the UDP protocol on port 8899 when it is connected by LAN. Choose it under "Connection" in the basic settings; UDP stays the default. The inverter search uses the selected connection (#59).
- The depth of discharge (on and off grid) and the battery charge current can be written when inverter control is on. The depth of discharge is written as the SolarGo app shows it; the adapter converts it into the reserve the inverter stores. The depth of discharge is limited to 95 %, the charge current to 100 A.
- Added the read-only states `Settings.WorkMode` (work mode set in the SolarGo app) and `Settings.LoadControl.*` (load control output), read with `pollSettings` in the slot of the optional groups. Inverters with older firmware may not offer the load control registers.
- Fixed a rejected register read failing the next request as well: the inverter repeats its rejection about 250 ms later, and the next request took it as its own answer. On an inverter without the EMS registers this could pause the following optional group for an hour.

### 1.2.1 (2026-10-25)
- Temperature states now carry the unit `°C` instead of `C`, so charts, widgets and the type detector show and recognise them as temperatures.
- States created by older versions get their unit and specific role on the next start: many still had no unit and the generic role `value`, so voltage, current, power and temperature were not recognised. Only a missing unit, the unit `C` and the role `value` are replaced; a unit or role you set by hand is kept, and writable control states are left alone.
- When the search finds no inverter or the IP check fails, the settings page now says what to check, and the README has a new troubleshooting section for it (reported in the forum).
- Fixed the smart meter values in `ExtComData`: `EnergyTotalSell` and `EnergyTotalBuy` were 100 times too high, the power factors (`PowerFactor`, `L1/L2/L3.PowerFactor`) were 10 times too high and showed values around 650 when negative, and a negative `TotalReactivePower` showed as about 65000 var. The adapter followed the GoodWe protocol document here, but the meter sends the energy in Wh and signed values. Charts and history of these states jump at the update.
- Fixed battery temperatures below 0 °C showing as about 6550 °C (`BMSInfo.PackTemperature`, and `BMSInfo.MaximumCellTemperature`/`MinimumCellTemperature` with the extended BMS data).
- Fixed `Settings.Battery.DischargeDepth` and `DischargeDepthOffline`: they showed the remaining reserve (for example 5 %) instead of the depth of discharge the SolarGo app shows (95 %).
- `RunningData.DiagStatusActive` now also shows bit 30 of the diagnostic status, `BMSEmergencyCharging`, which newer firmware sets.

### 1.2.0 (2026-09-14)
- Added the battery settings (registers 45350-45358) and the EMS settings (registers 47509-47512) as new `Settings.*` states, enabled with the new `pollSettings` option and read on every poll cycle.
- Added optional inverter control: with the new `enableControl` option the states `Settings.EmsMode`, `Settings.EmsPowerLimit`, `Settings.GridExportEnabled` and `Settings.GridExportLimit` become writable and are sent to the inverter as single register writes. Only these four registers are ever written: limit values are clamped to the range the adapter allows, mode values outside the list in this README are refused, numbers written as text are accepted, a write while the inverter is offline is refused, a value the inverter already holds is not written again, and the register group is read back after every write. While control is on, the EMS settings stay polled whatever `pollSettings` and `pollExtended` say. Control is off by default.
- Fixed optional register groups pausing for an hour after a connection loss. A group whose read failed only because the inverter was gone is read again right after the reconnect, and a poll cycle whose live data got no answer stops there instead of running the remaining reads into their timeouts as well.
- Fixed UDP answers being discarded when the inverter pads them into a larger datagram (the 257 byte running data frame arrives in 1024 bytes). The frame check read the checksum from the end of the datagram, so every padded answer ran into a timeout and a retry. On a live inverter the running data retries dropped from 1.57 % to 0.46 %.
- The network discovery scans at most four subnets, starting with the one of the configured inverter address. Container bridges and VPN adapters no longer turn a scan into thousands of probes.
- A register the inverter rejects is reported as a Modbus exception right away instead of running into the full timeout of every retry.
- Reworked the poll cycle to cut the UDP traffic to the inverter. `pollCycle` now means the interval of the live data (`RunningData`, `ExtComData`, `BMSInfo`) and accepts values from 2 seconds, where it started at 10 before. The optional register groups other than the settings no longer run all at once every cycle but share one slot that is served round robin roughly every 30 seconds, and the static `DeviceInfo` is read once per connection instead of every cycle. With the default settings this is 32 register requests per minute instead of 54, and every request that is not sent is one whose answer cannot get lost. The small `BMSInfo` read now goes first in every cycle, because the first request after the idle gap loses the most answers.

## License
MIT License

Copyright (c) 2023 Thomas Schönberger <SchoenbergerThomas@freenet.de>  
Copyright (c) 2025-2026 typhosj <typhosj@gmx.de>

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