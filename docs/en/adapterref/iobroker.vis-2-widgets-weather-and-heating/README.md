<img src="admin/vis-2-widgets-weather-and-heating.png" alt="logo" width="200"/>

# ioBroker.vis-2-widgets-weather-and-heating

![Number of Installations](http://iobroker.live/badges/vis-2-widgets-weather-and-heating-installed.svg) ![Number of Installations](http://iobroker.live/badges/vis-2-widgets-weather-and-heating-stable.svg)
[![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-weather-and-heating.svg)](https://www.npmjs.com/package/iobroker.vis-2-widgets-weather-and-heating)
[![NPM version](http://img.shields.io/npm/v/iobroker.vis-2-widgets-weather-and-heating.svg)](https://www.npmjs.com/package/iobroker.vis-2-widgets-weather-and-heating)

[![Known Vulnerabilities](https://snyk.io/test/github/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating/badge.svg)](https://snyk.io/test/github/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating)
![GitHub Actions](https://github.com/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating/workflows/Test%20and%20Release/badge.svg)

[![NPM](https://nodei.co/npm/iobroker.vis-2-widgets-weather-and-heating.png?downloads=true)](https://nodei.co/npm/iobroker.vis-2-widgets-weather-and-heating/)

![node-lts](https://img.shields.io/node/v-lts/iobroker.vis-2-widgets-weather-and-heating?style=flat-square)
![Libraries.io dependency status for latest release](https://img.shields.io/librariesio/release/npm/iobroker.vis-2-widgets-weather-and-heating?label=npm%20dependencies&style=flat-square)

![GitHub](https://img.shields.io/github/license/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub commit activity](https://img.shields.io/github/commit-activity/m/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)

**If you like it, please consider a donation:**
                                                                          
[![paypal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/donate/?hosted_button_id=34ESBMJ932QZC) 

## Weather widgets

### Weather

![Weather widget](./src-widgets/public/img/vis-widget-weather.png)

Displays a weather forecast as a chart for DasWetter.com, weatherunderground, or Brightsky. Select the matching adapter instance in the widget settings. Hourly precipitation is shown in mm/h, and daily precipitation in mm.

### Weather Day

![Weather day widget](./src-widgets/public/img/vis-widget-weatherday.png)

Shows the available daily weather forecast fields for the selected weather adapter. The icons and displayed values can be configured in the widget settings.

### Meteored Weather

![Meteored weather widget](./src-widgets/public/img/vis-widget-WeatherMeteored.png)

Embeds a weather widget created on [METEORED](https://www.daswetter.com/users/widget). Enter the widget ID in the settings and whitelist the VIS domain in the METEORED settings.

## Chart widgets

### General EChart

![General EChart widget](./src-widgets/public/img/vis-widget-echart.png)

Displays custom chart data from ioBroker data points. The configured OID can provide key/value pairs, for example:

```json
[{"year":"2008","value":7000},{"year":"2009","value":2309000},{"year":"2010","value":4445000}]
```

The widget can also calculate and display value differences. It includes automatic data adjustments for the `sbfspot` and `ebus` adapters.

### Source Analytics Two-Weeks Bar Chart

![Source analytics two-weeks bar chart](./src-widgets/public/img/vis-widget-SourceAnalytics2WeeksBarGraph.png)

Compares the daily values of the current week with those of the previous week. It supports configurable headings, colors, units, legends, decimal places, and Y-axis settings.

## Heating widgets

These widgets are based on [Pittini's HeatingControl VIS project](https://github.com/Pittini/iobroker-heatingcontrol-vis) and provide similar controls for VIS-2.

### Room Overview

![Heating room overview](./src-widgets/public/img/vis-widget-HeatingRoomsOverview.png)

Displays an overview of the configured heating rooms and their current values.

### Heating Time Schedule

![Heating time schedule](./src-widgets/public/img/vis-widget-heatingtimeschedule.png)

Provides a visual weekly schedule for configuring heating periods and active times.

### General Parameters

![Heating general parameters](./src-widgets/public/img/vis-widget-HeatingGeneralParams.png)

Displays and controls the general HeatingControl parameters, such as presence, vacation, guests, holiday mode, and fireplace mode.

### Room

![Heating room](./src-widgets/public/img/vis-widget-HeatingRoom.png)

Shows a room's target temperature and heating status. The widget can also display valve position and battery status.

### Room Profile Parameters

![Heating room profile parameters](./src-widgets/public/img/vis-widget-HeatingRoomProfileParams.png)

Displays and edits the profile parameters for an individual heating room.

### Window Status Overview

![Heating window status overview](./src-widgets/public/img/vis-widget-HeatingWindowStatusOverview.png)

Provides an overview of open and closed windows that belong to the configured heating system.

### Room Selector

![Room selector](./src-widgets/public/img/vis-widget-RoomSelector.png)

Provides a compact room selection control for HeatingControl. The available rooms and the selected room are read from and written to configured data points.

## Notification widget

### Inform My Landlord

![Inform my landlord widget](./src-widgets/public/img/vis-widget-InformMyLandlord.png)

Sends a prioritized message through Email, Telegram, WhatsApp CallMeBot, Signal CallMeBot, or Pushbullet. Configure the matching adapter instance and recipient in the adapter settings. Pushbullet confirms submission to the adapter, not delivery to the recipient.

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 1.7.0 (2026-12-25)
* (copilot) #298: Y-axis lines and gridlines are configurable, zero-precipitation values remain visible, and the legend can be hidden.
* (copilot) #299: Added Brightsky support to the weather chart and day widget with automatic forecast OID mapping.

### 1.6.1 (2026-12-23)
* (@GermanBluefox) Migrated to React 19 and vis-2@2.20.x (vis-2 >= 2.20.0 is required now)
* (@GermanBluefox) Adapted MUI Grid of WeatherDay and HeatingTimeSchedule widgets to MUI v9 (`size`, `sx`)
* (René) new widget Room Selector added
* (René) dependencies updated
* (René) bug fix testing

### 1.5.0 (2026-09-13)
* (René) new widget "inform landloard" added, to send messages to landlord
* (René) dependencies updated

### 1.4.3 (2026-07-05)
* (René) dependencies updated

### 1.4.2 (2026-06-05)
* (René) see #264: decimal places for temperature values can now be configured in weather day widget 
* (René) decimal places for Y axis can now be configured in SourceAnalytics bar graph widget 
* (René) #263: bug fix to switch color for datepicker in dark mode

## License
The MIT License (MIT)

Copyright (c) 2024-2026  rg-engineering <info@rg-engineering.eu>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.