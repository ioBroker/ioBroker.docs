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
- IP: choose the IP of your weather station, you should make sure that the IP is fixed and does not change
- Port: Enter the port to connect to (default is 45000)
- Interval: Enter an interval in seconds (I would recommend at minimum 10 seconds to not overload the system or network)
- Get ... : choose which data to request (firmware, current values, max/min values, daily max/min values)

Save.

The scheduler will start and connect to the weather station after the first interval time. You should see message in the log like 'Scheduler pulling for new data'. If you set the log mode to debug you will also see the data strings received.

Values the station reports as "no value" (all bits set, e.g. `0xffff`) are discarded (visible in debug log). Values outside of a plausible range are discarded and logged as warning.

### Gateway (WFC01 water timer)

If you use an Ecowitt gateway with WFC01 water timers, enter the IP of the gateway as 'Gateway IP Address' in the 'Scheduler' tab. The gateway is queried in the scheduler interval, so the scheduler must be enabled. Every device is created as channel `gateway.<device id>` with its status, flow and water usage values. The datapoints are read-only.

### Units

In the tab 'Unit Settings' you can choose the display unit for rain (mm, in), temperature (°C, °F), pressure (hPa, inHg, mmHg), wind speed (km/h, mph, m/s, knots, fpm) and solar radiation (lx, W/m²). Existing datapoints and their current values are converted when the unit is changed.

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
- Removed the unmaintained `expr-eval` dependency (security alerts without a fix); unit conversions are plain functions now
- Display unit mph now uses the exact factor 1.60934 like the listener conversion

### 1.6.1 (2026-12-04)
- Removed empty min/max limits stored by 1.3.0 (e.g. `soilad`), which caused "greater than max null" warnings on every update (#395)
- Raised the solar radiation plausibility limit to 250000 lx so real readings above 200000 lx are accepted; the saturated value 300000 lx is still rejected (#395)

### 1.6.0 (2026-11-30)
- Updated binary-parser to 3.0.0; Node.js 22.12 or newer is required now
- Listener: values the station reports as -9999 for sensors that are not connected are discarded instead of producing warnings on every update (#171)

### 1.5.0 (2026-11-28)
- Fixed values being rejected as out of range when a non-default display unit is used (e.g. temperatures above 80 °F, wind speeds above 1000 fpm). Limits are now converted to the display unit and updated on existing datapoints, also when the unit setting is changed
- Scheduler: values the station reports as "no value" (e.g. UV raw 0xffff) are discarded
- Tightened plausibility limits for UV raw and solar radiation, added limits for 24h rain, yearly piezo rain, total rain and VPD
- New datapoints are created with the configured display unit right away
- mmHg can now be selected as pressure unit; inHg is shown with 2 decimals
- Fixed names of event and hourly rain datapoints
- Removed the unused UV unit setting
- Type checking (tsc) is now part of CI

### 1.4.0 (2026-11-28)
- #379 Added WS3900A Ecowitt listener fields: rain of the last 24h (last24hrain), VPD, console battery voltage, heap and interval
- Added heat index (heatindex) to current and max values in scheduler mode
- Fixed missing scheduler values: time of daily max UV index (uvi_time) and daily min relative pressure
- Fixed rain display in inches: values are now shown with 2 decimals; small amounts were previously rounded to 0
- Fixed swapped units of the water leak distance (depth_ch, now mm) and the leak sensor battery (ldsbatt, now V). Existing datapoints are corrected automatically
- water_action (WFC01 gateway) is now read-only: writing was never implemented and had no effect. Existing datapoints are switched to read-only automatically
- Temperature unit changes are now also applied to numbered channels (e.g. temp1 - temp8)
- Listener: ignores invalid forward URLs instead of failing, no longer forwards internal fields, limits request size to 1 MB and shuts down cleanly
- Scheduler: handles responses split over several TCP packets, adds a 10 s connection timeout and no longer queries a gateway when no gateway address is set
- Improved stability: fewer database lookups per update, no more errors for unknown fields, failed gateway requests are logged instead of crashing
- Updated dependencies

### 1.3.0 (2026-11-10)
- #331 Added WH51 raw soil moisture AD values (soilad1 - soilad16)
- #319 Added WH52 / DP110 soil sensor (moisture, temperature, EC, AD values, battery)
- Added WN20 rain gauge battery voltage (wn20batt)
- Fixed channel numbers 10 and higher being mapped to the wrong channel (e.g. soilmoisture12 overwrote channel 2)
- Restored automated npm deploy via trusted publishing
- Updated @iobroker/testing to 6.3.1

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