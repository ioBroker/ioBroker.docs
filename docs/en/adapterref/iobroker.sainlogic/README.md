---
chapters: {"pages":{"en/adapterref/iobroker.sainlogic/README.md":{"title":{"en":"ioBroker.sainlogic"},"content":"en/adapterref/iobroker.sainlogic/README.md"},"en/adapterref/iobroker.sainlogic/docs/en/README.md":{"title":{"en":"Guide: Fields and Cleanup"},"content":"en/adapterref/iobroker.sainlogic/docs/en/README.md"}}}
---
![Logo](admin/sainlogic.png)

# ioBroker.sainlogic

[![NPM version](https://img.shields.io/npm/v/iobroker.sainlogic.svg)](https://www.npmjs.com/package/iobroker.sainlogic)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sainlogic.svg)](https://www.npmjs.com/package/iobroker.sainlogic)
![Number of Installations (latest)](http://iobroker.live/badges/sainlogic-installed.svg)
![Number of Installations (stable)](http://iobroker.live/badges/sainlogic-stable.svg)
[![Known Vulnerabilities](https://snyk.io/test/github/phifogg/ioBroker.sainlogic/badge.svg)](https://snyk.io/test/github/phifogg/ioBroker.sainlogic)
[![Test and Release](https://github.com/phifogg/ioBroker.sainlogic/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/phifogg/ioBroker.sainlogic/actions/workflows/test-and-release.yml)

## sainlogic adapter for ioBroker

Read data from a sainlogic based weather station

## Supported devices

Basically any device working with the sainlogic hardware, the firmware usually reports as 'EasyWeather Vx.x.x'.

Known working devices:

1. ELV WS980Wifi
1. Eurochron EFWS2900 (Listener mode only)
1. Froggit WH400SE
1. Froggit DP1500 (Ecowitt protocol only)
1. Sainlogic WS3500 (Listener mode only)
1. WH51 Moisture sensor
1. Ecowitt GW1000
1. Froggit WH3000SE (Listener mode only)
1. Ecowitt WS3900A (Listener mode, Ecowitt protocol)

## Usage

The adapter supports two modes to show data of your weather station:

- **Listener mode**: the weather station pushes its data to the adapter (WeatherUnderground or Ecowitt protocol).
- **Scheduler mode**: the adapter pulls the data from the weather station in a fixed interval (binary WS980 protocol).

Both modes can be active at the same time.

In Listener mode the adapter also supports additional sensors delivered by your weather station, e.g. extra temperature/humidity channels, soil moisture and soil EC (WH51, WH52), leak detection, lightning, PM2.5/CO2 and rain gauges. Numbered channels (e.g. `temp1` - `temp8`) are created as separate channels. If you have another additional sensor please raise a github issue and post your data string as this helps me to extend the functionality.

### Listener mode:

With latest firmware releases the weather station supports sending data to a custom server. The adapter will act as such a server. The setup needs two steps:

#### Configure Weather station

Use the 'WS View'app on your mobile device to configure the weatherstation. Configure the following settings for customized server settings:

- Server: IP/Hostname of your IOBroker server
- Path: anything, just remember it for the adapter configuration
  _Note:_ on some stations it has been proven success to add a question mark at the end of the path. Some others work without it. Best is to try both.
- Port: any number between 1024 and 65000 (default is 45000), needs to be unique and free on your IOBroker system
- Station ID: not used
  _Note:_ some station still require any value to be set
- Station Key: not used
  _Note:_ some station still require any value to be set
- Protocol Type: WeatherUnderground or Ecowitt (must match the protocol selected in the adapter)
- Upload Interval: anything supported by your weather station

The Ecowitt protocol usually delivers more fields (e.g. battery states, additional sensors) than WeatherUnderground. Some stations only send data with one of the two protocols, see [Station specific infos](#station-specific-infos).

#### Configure the Listener

In the instance configuration choose the tab 'Listener' and set the following:

- Active: true
- IP: choose the IP of your IOBroker which the weatherstation will be able to connect to (default is 0.0.0.0 to allow all IPs), this is mainly relevant if you have multiple networks, otherwise the default will do
- Port: Enter the same port as in the WS View app
- Path: Enter the same path as in the WS View app
- Protocol: Wunderground or Ecowitt, the same as in the WS View app
- Forward URL: If you want to forward the received data to another consumer you can specify an additional address. E.g. you may receive data in WU format and still want to forward this to WeatherUnderground.

_Note_: The forwarding URL needs to end with a trailing question mark (?). Example: https://weatherstation.wunderground.com/weatherstation/updateweatherstation.php?

Save.
The listener will start and wait on incoming connections. Based on your interval you should see in the log a message ' Listener received update: ...' with the data.

### Scheduler mode:

If your weather station supports pulling for data you can configure the scheduler to do so. The protocol used is based on [WS980 documentation](https://github.com/RrPt/WS980).

#### Configure the scheduler

In the instance configuration choose the tab 'Scheduler' and set the following:

- Active: true
- IP: choose the IP of your weather station, you should make sure that the IP is fixed and does not change (or use the button 'Search weather station', see below)
- Port: Enter the port to connect to (default is 45000)
- Interval: Enter an interval in seconds (I would recommend at minimum 10 seconds to not overload the system or network)
- Get ... : choose which data to request (firmware, current values, max/min values, daily max/min values)

Save.

#### Search the weather station

The button 'Search weather station' (the instance must be running) looks for stations in two ways at once, both read-only:

- **Broadcast**: a UDP broadcast to port 46000 (`CMD_BROADCAST`). Stations that support it answer with IP, port, MAC address and name (tested with EasyWeather V1.7.6). Broadcasts only reach the network of the ioBroker host, and not every firmware answers them.
- **Scan**: a TCP connection to every address of the subnet on the configured port, asking for the firmware. This also works across routers. Stations found this way are then asked directly (UDP port 46000) for MAC address and name.

The button opens a dialog with short instructions; the search starts with the button 'Scan'. Leave 'Subnet to scan' empty to scan the networks of the ioBroker host. If the station is in another network, enter it, e.g. `192.168.1.0/24`; several entries separated by commas and single addresses are possible, at most 1024 addresses. A firewall between the networks must allow TCP to the station port (45000), and UDP port 46000 in both directions for MAC address and name.

The stations found are shown in a dialog with IP address, port, firmware, MAC address and name. Select one and click 'Use' (or double-click it) to fill in IP address and port. Save to keep them.

The scheduler will start and connect to the weather station after the first interval time. You should see message in the log like 'Scheduler pulling for new data'. If you set the log mode to debug you will also see the data strings received.

Values the station reports as "no value" (all bits set, e.g. `0xffff`) are discarded (visible in debug log). Values outside of a plausible range are discarded and logged as warning.

### Gateway (WFC01 water timer)

If you use an Ecowitt gateway with WFC01 water timers, enter the IP of the gateway as 'Gateway IP Address' in the 'Scheduler' tab. The gateway is queried in the scheduler interval, so the scheduler must be enabled. Every device is created as channel `gateway.<device id>` with its status, flow and water usage values. The datapoints are read-only.

### Monitoring

The state `info.connection` is `true` while all active sources deliver data: the listener, the weather station and the gateway polled by the scheduler. The instance is shown in green in the admin only then. If a source delivers no data for the time set in the tab 'Monitoring' (15 minutes by default), `info.connection` changes to `false` and a warning with the name of the source is logged once; when data arrives again, this is logged, too.

Choose a time longer than the upload interval of your station. For the scheduler, at least three scheduler intervals are waited. 0 switches the monitoring off: `info.connection` then stays `true` after the first data.

### Units

In the tab 'Unit Settings' you can choose the display unit for rain (mm, in), temperature (°C, °F), pressure (hPa, inHg, mmHg), wind speed (km/h, mph, m/s, knots, fpm) and solar radiation (lx, W/m²). Existing datapoints and their current values are converted when the unit is changed.

### Rain detection

`weather.current.raining` is `true` while the current rain rate (`weather.current.rain` or `weather.current.rain_piezo`) is above the value 'Raining above (mm/h)' in the tab 'Unit Settings', otherwise `false`. By default (0) any rain counts. The state is updated with every rain rate the station sends; if the fields of both rain rates are switched off, it is not updated. It depends on the rate reported by the station, so it can take some time after the first drops and after the end of the rain until it changes.

### Received fields

The adapter records every field the station sends (listener, scheduler and gateway) in the state `info.fields` as JSON: source (`wunderground`, `ecowitt`, `scheduler`, `gateway`), raw key (e.g. `tempf`, `soilmoisture12`), mapped datapoint (`null` if the adapter does not know the field yet), target states, last value and when it was first/last received. Station credentials (`ID`, `PASSWORD`, `PASSKEY`) are stored without their value. The state is written at most once per minute.

Upload protocol parameters (Wunderground `ID`, `PASSWORD`, `action`, `realtime`, `rtfreq`, Ecowitt `PASSKEY`) are marked with `protocolKey: true` and are not shown in the overview of the tab 'Fields'. Other unknown fields are logged once on info level. If your station sends a field the adapter does not support yet, please attach the matching entry of `info.fields` to an issue.

### Field settings

A step-by-step guide for the tabs 'Fields' and 'Cleanup' with common tasks is available in [English](/#/docs/adapterref/iobroker.sainlogic/docs/en/README.md) and [German](https://github.com/phifogg/ioBroker.sainlogic/blob/master/docs/de/README.md). The tabs link to it, too.

In the tab 'Fields' (requires admin 8 or newer) you choose which fields are written to states:

- **Field mode**: 'Create all known fields' (default, as in earlier versions) or 'Only fields switched on below'.
- **Channel groups**: switch off all current values (`weather.current`), daily values (`weather.daily`) or sensor battery and signal values (`weather.info`) at once. A switched off group wins over the switches of the fields. Max and min values are selected in the 'Scheduler' tab.
- **Received fields**: an overview of every field in `info.fields` (the station is not queried), grouped by channel, with search and filter. Each row has a switch, the status under the current settings (also before saving), station key, target state, the live value and when it was received last. Fields with a saved switch that are not received any more are listed, too.
- **Custom fields**: fields the adapter does not know yet can be switched on as custom fields. A dialog sets the kind (temperature °F, rain in, pressure inHg, wind mph, solar W/m², humidity, number with unit, text; converted and shown in the display units like the built-in fields) and the target state: `weather.custom.<key>` by default, or a state of your choice inside the instance outside the channels of the built-in fields.

Switching a field off only stops updates: existing states are kept until they are deleted in the tab 'Cleanup'.

### Cleanup

The tab 'Cleanup' finds states the adapter no longer writes and deletes them after confirmation:

- **Switched off**: the channel group, the field or the custom field is switched off in the tab 'Fields', or the max/min values are not queried by the scheduler (scheduler or the matching 'Get … Values' option switched off).
- **Not updated / never updated**: no new value for more than 'Days without update' (default 30).
- **No field definition**: states of fields the adapter does not support any more, e.g. the old state of a custom field whose target state was changed.

The search uses the saved settings of the running instance. The adapter's own states in `info` (e.g. `info.fields`) are never listed. States with settings of other adapters (e.g. history, shown in the column 'Used by') are not selected automatically. 'Delete selected states' searches again and only deletes selected states that are still obsolete. Deleting a state removes its value and its settings; recorded history data and scripts stay bound to the old ID.

## Station specific infos

### Froggit DP1500

It seems this station does not send any data when WeatherUnderground is selected as protocol. It works correctly with Ecowitt.

### Eurochron EFWS2900

Station does not answer to scheduler commands, so only listener mode is supported.

### Sainlogic WS3500

Station does not answer to scheduler commands, so only listener mode is supported.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- New state `weather.current.raining`: `true` while the rain rate is above a configurable value (tab 'Unit Settings', by default any rain) (#92)
- New monitoring: `info.connection` shows whether the station delivers data, and a warning is logged if no data arrives for a configurable time (tab 'Monitoring', 15 minutes by default) (#7)
- (@dfuhfggf33-web) Solar radiation keeps 2 decimals when converting between lx and W/m²: small values at dawn and dusk are no longer shown as 0, values in lx now have decimals (#281)

### 2.3.0 (2026-12-28)
- Fixed: the 10 minute average of the wind direction (`winddir_avg10m`, sent by Ecowitt gateways) overwrote the current wind direction and falsified `windheading`; it is stored in its own state `weather.current.winddir_avg10m` now (#291)
- New sensor WN38 (black globe thermometer): `weather.current.bgt`, `weather.current.wbgt` and `weather.info.bgtbatt` (#291)
- Fixed: all channels of the leaf wetness sensor WN35 were written to `weather.current.leafwetness`; each channel has its own state `weather.current.<n>.leafwetness` now, the old state is no longer updated for these sensors and is offered in the tab 'Cleanup'. New: battery `weather.info.<n>.leaf_batt` (#291)
- Fixed: `weather.info.wh57batt` is a battery level from 0 to 5, not a voltage (#291)

### 2.2.0 (2026-12-24)
- Tab 'Scheduler Settings': new button 'Search weather station' finds stations by UDP broadcast and by scanning a subnet, also in another network than ioBroker; select one in a dialog to fill in IP address and port (#26)

### 2.1.0 (2026-12-09)
- Tab 'Fields': new overview of all received fields with a switch, status, target state and live value, grouped by channel, with search and filter; the status follows the settings of the tab before saving. It replaces the field table and the button 'Load received fields'; fields that are not received any more but have a switch setting are listed, too. Saved switches are kept
- Unknown keys are stored as custom fields directly in the overview: switch them on, kind and unit in a dialog; the tab 'Custom fields' and its button 'Load unknown fields' are removed, saved custom fields are kept. The link to report a new field is in the tab 'Fields' now
- Custom fields can be written to a target state of your choice inside the instance (not in the channels of the built-in fields); the old state stays and is offered in the tab 'Cleanup'
- Guide (`docs/`) updated for the overview and custom fields, new screenshots
- Requires admin 8 or newer (the overview is a React component)

### 2.0.1 (2026-12-09)
- Tab 'Cleanup': the buttons 'Select all' and 'Deselect all' take the full width on very small screens (repochecker W5508)

### 2.0.0 (2026-12-06)
- New tab 'Fields': choose which fields are written (all known fields or only fields enabled in a table), switch off whole channel groups and load the received fields into the table
- New tab 'Custom fields': fields the adapter does not know yet can be written to own states in `weather.custom`, with a kind (temperature °F, rain in, pressure inHg, wind mph, solar W/m², humidity, number with unit, text) that follows the display units like the built-in fields; units for numbers can be picked from the units of the built-in fields or entered freely
- New tab 'Cleanup': find and delete states that are switched off, outdated or no longer defined and were not updated for a given number of days; buttons to select or deselect all states of the list
- New state `info.fields` lists every field received from the station, including fields the adapter does not support yet, with a suggestion how to store them
- Guide for the tabs 'Fields', 'Custom fields' and 'Cleanup' in English and German (`docs/`), linked from the admin; issue form for reporting new fields, linked from the tab 'Custom fields'
- Admin settings are translated into all languages; unused translation keys of the old admin page removed
- Particulate matter states (`pm25_co2`, `pm10_co2`, `pm25_24h_co2`, `pm10_24h_co2`) use the unit `µg/m³` instead of `ug/m3`; existing states are updated with their next value
- Wunderground protocol: the station time (`dateutc`) is now written to `info.dateutc` like for Ecowitt
- Display unit mph now uses the exact factor 1.60934 like the listener conversion
- (@GermanBluefox) The used listener port is reported to js-controller 8, which warns when a port is used twice
- Removed the unmaintained `expr-eval` dependency (security alerts without a fix); unit conversions are plain functions now

## Credits

Credits go to:
lemuba, StrathCole, Glasfaser, Latzi: for relentless testing of my bugs :)
Lisa for her [code to translate wind degrees in a heading](https://www.programmieraufgaben.ch/aufgabe/windrichtung-bestimmen/ibbn2e7d)

## License

MIT License

Copyright (c) 2025-2026 Fogg <foggch@gmail.com>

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