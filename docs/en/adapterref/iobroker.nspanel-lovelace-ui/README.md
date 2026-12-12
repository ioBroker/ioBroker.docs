![Logo](admin/nspanel-lovelace-ui.png)

# ioBroker.nspanel-lovelace-ui

[![NPM version](https://img.shields.io/npm/v/iobroker.nspanel-lovelace-ui.svg)](https://www.npmjs.com/package/iobroker.nspanel-lovelace-ui)
[![Downloads](https://img.shields.io/npm/dm/iobroker.nspanel-lovelace-ui.svg)](https://www.npmjs.com/package/iobroker.nspanel-lovelace-ui)
![Number of Installations](https://iobroker.live/badges/nspanel-lovelace-ui-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/nspanel-lovelace-ui-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.nspanel-lovelace-ui.png?downloads=true)](https://nodei.co/npm/iobroker.nspanel-lovelace-ui/)

**Tests:** ![Test and Release](https://github.com/ticaki/ioBroker.nspanel-lovelace-ui/actions/workflows/test-and-release.yml/badge.svg?branch=main)

[![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/nspanel-lovelace-ui/287x66-grey.png)](https://weblate.iobroker.net/projects/adapters/nspanel-lovelace-ui/)

## nspanel-lovelace-ui adapter for ioBroker

NsPanel Lovelace UI is a Firmware for the nextion screen inside of NSPanel in the Design of Lovelace UI Design.

### Short Description

The NSPanel Lovelace UI is an alternative user interface for the Sonoff NSPanel, specifically designed for integration with iobroker. It typically relies on Tasmota (firmware) and MQTT (messaging protocol) to provide custom controls and displays directly on the NSPanel's small touchscreen.

### What is the NSPanel?

The Sonoff NSPanel is a smart wall switch with:

- two physical relay switches
- a 3.5-inch touchscreen
- temperature and brightness sensors

It was originally developed for the eWeLink app, but can be integrated much more powerfully with ioBroker using alternative firmware

### What does the "NSPanel Lovelace UI" do?

With this custom UI, you can:

- Display Lovelace-like Cards on the NSPanel
- Display sensor values ​​(e.g., temperature, humidity)
- Control scenes and automations
- Control lights, thermostats, and other devices directly on the screen

---

### Installation & Questions

Documentation: https://ticaki.github.io/ioBroker.nspanel-lovelace-ui (German and English, icon overview under `/icons/`)  
Adapter Community (ioBroker Forum): [Forum](https://forum.iobroker.net/topic/80055/alphatest-nspanel-lovelace-ui-v0-1-1)

---

## The following HMI components are already integrated into the NSPanel adapter:

### HMI Cards

- [x] screensaver
- [x] screensaver2
- [x] screensaver3
- [x] cardChart
- [x] cardLChart
- [x] cardPChart
- [ ] cardLChart2 (new - in progress)
- [x] cardEntities
- [x] cardSchedule
- [x] cardGrid
- [x] cardGrid2
- [x] cardGrid3
- [x] cardThermo
- [ ] cardMedia
- [x] cardUnlock
- [x] cardQR
- [ ] cardAlarm
- [x] cardPower

### HMI Popups

- [x] popupInSel
- [x] popupFan
- [x] popupThermo
- [x] popupNotify
- [x] popupShutter
- [x] popupShutter2
- [x] popupLight
- [x] popupLight2
- [x] popupTimer
- [x] popupSlider
- [ ] popupColor (new - in progress)

---

## Buzzer Control

The adapter supports buzzer control for NSPanel devices using the Tasmota `Buzzer` command. This enables button sounds, urgent message notifications, and general buzzer control.

### Prerequisites

To use the buzzer functionality, ensure your NSPanel Tasmota firmware has `SetOption111 1` enabled. This uses BuzzerPwm for piezo buzzer frequency output instead of on/off signal.

### Usage Methods

#### 1. State-based Control

Each panel has a buzzer control state: `panels.{panelName}.cmd.buzzer`

```javascript
// Set buzzer command (tone, duration, count, frequency)
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '1,2,3,0xF54');

// Examples:
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '1'); // Single beep
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '1,5'); // Longer beep
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '2,3,5'); // 5 beeps
```

#### 2. SendTo Interface

```javascript
// Basic buzzer command
sendTo('nspanel-lovelace-ui.0', 'buzzer', {
    panel: 'panelTopic',
    command: '1,2,3,0xF54',
});

// Button feedback sound
sendTo('nspanel-lovelace-ui.0', 'buzzer', {
    panel: 'kitchen_panel',
    command: '1',
});

// Urgent notification
sendTo('nspanel-lovelace-ui.0', 'buzzer', {
    panel: 'living_room',
    command: '3,5,10,0x800', // High-pitched, multiple beeps
});
```

### Buzzer Command Format

The buzzer command follows Tasmota's format: `tone,duration,count,frequency`

- **tone**: 1-4 (tone type)
- **duration**: 1-10 (duration units, ~100ms each)
- **count**: 1-255 (number of beeps)
- **frequency**: 0x100-0xFFFF (piezo frequency in hex)

**Examples:**

- `1` - Single short beep
- `1,5` - Single longer beep
- `2,3,5` - 5 medium beeps with tone 2
- `1,2,3,0xF54` - 3 short beeps with custom frequency

---

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (tt-tom17) cardTrash: an item without a date hides itself instead of writing an error to the log on every run - the source can hold fewer dates than the page has items (a waste calendar running out of dates)
- (tt-tom17) cardPower: the unit of the two house values is a free text (e.g. kWh, %) - before only W, kW and MW could be chosen
- (tt-tom17) cardPower: every tile gets the full color settings of a page item (color dialog with all modes, logarithmic scaling, best color) plus a second icon and color for a negative value - before the scale was fixed to red-yellow-green
- (tt-tom17) cardPower: a tile can show icon and value only (daily energy, state of charge) - no flow, no name, never part of the internal sum; the automatic unit step (W/kW/MW) can be switched off per tile, the unit is then a free text (kWh, %) - before an energy tile ran at full speed and every unit other than W/kW/MW was mangled. The flow line disappears with TFT 6.4.0
- (tt-tom17) cardPower / HMI: a value tile hides its flow line, dot and name and shows the value on the line of the icon - bit mask in field 70 of entityUpd, read by TFT 6.4.0 (HMI/tools/power_value_tiles.py, EU, us-l, us-p); the web panel draws it the same way. Portrait panels get the value in two lines
- (tt-tom17) screensaver / HMI: the display reports when a screensaver reaches its standby brightness (`event,standby,<page>,1,<brightness>` - TFT 6.4.0, HMI/tools/screensaver_standby_event.py, the web panel sends it as well) - new read-only state `panels.<panel>.info.standby`, true until the display is woken by a touch, shows another page, restarts or goes offline; an older TFT never sets it
- (ticaki) popupNotify: the icon can blink - new option `iconBlinkColor` (sendTo `setPopupNotification`, state `cmd.pagePopup.iconBlinkColor`), the small and the large icon alternate every second between `iconColor` and this color (TFT 6.4.0, web panel); older TFTs ignore it
- (ticaki) Admin: "Install TFT firmware" button in the Tasmota tools works again (panel model was missing); readable error messages instead of error keys

### 2.9.1 (2026-12-10)
- (ticaki) icon fields of page items and screensaver items (incl. MR icons) can use a datapoint - its value (icon name or text) is shown and a change redraws; a font suffix `¬<id>` at the end of the value overrides the font size
- (ticaki) the states `buttons.left` and `buttons.right` are no longer set to true at every adapter start - a trigger on them only fires on a real button press; new default value false
- (ticaki) hardware button dialog no longer offers deleted pages - the states lists of `cmd.goToNavigationPoint` and `cmd.mainNavigationPoint` are replaced at adapter start instead of growing
- (ticaki) hardware buttons: new mode "show screensaver"
- (ticaki) climate mode buttons: nothing is written (warning in the log) if the states of the mode datapoint disappear - before the built-in mode list was used and could write a wrong value
- (ticaki) admin tab Panelinfo: switch to turn off WiFi power saving on Tasmota panels (faster reaction, slightly more power)
- (ticaki) Berry driver 13 (beta, and emulator driver -13): for 1 s after each message the serial port is read every 5 ms instead of every 100 ms (faster display acknowledgements); the driver has the display watchdog itself (pageStartup after 140 s without CustomSend), so the adapter no longer puts it into Rule3 for these drivers - Rule3 then only holds the detach rules of the hardware buttons or is cleared and turned off

### 2.9.0 (2026-12-06)
- (ticaki) new page item kind "list" for grid pages, cardEntities and cardSchedule: one read-only item per matching state, labelled with the name of its device - battery overview (value.battery / lowbat) or states of chosen roles; rooms "-all-" (default), chosen rooms or none (no room restriction, narrow it with the path filter); filter by min/max, max. count and path, sorted and filtered when the page opens
- (ticaki) page item dialog: the kind is chosen with the tabs Standard | Special and a selection (device with details, Alexa timer, list)
- (ticaki) device with details: masks for icloud, matter, sonos, alexa2, homepilot20, nuki-extended, tuya and wled - a matter device is the folder of its node, homepilot20 takes the device name from the state `name`, alexa2 has separate masks for Echo and smart home devices
- (ticaki) cardThermo2: the heating circuit of an item is respected for state, navigation, raw and device items and for empty slots - before they showed up for every circuit and caused extra pages
- (ticaki) screensaver: indicators, favorite and left items no longer send texts the display does not show - fewer display updates

### 2.8.0 (2026-12-04)
- (ticaki) screensaver items: the date format "Custom (JSON)" can now be selected, works without expert mode and reports invalid input
- (ticaki) adapter crash fixed when several panels changed pages at the same time
- (ticaki) web panel: heating circuits of cardThermo2 can be selected
- (ticaki) web panel: tapping the mode text of cardThermo2 no longer sets the maximum temperature
- (ticaki) cardThermo2: headline of a circuit with a multilingual channel name
- (ticaki) cardThermo2: automatic items of a circuit no longer appear under the previous circuit after a circuit made of single states
- (@GermanBluefox) the used ports (MQTT server, web panels) are reported to js-controller 8, which warns when a port is used twice
- (ticaki) cardThermo2: default heating circuit per page, a page link can open another circuit
- (ticaki) screensaver: values computed by a read function (e.g. date calculations) are now refreshed at least every hour
- (ticaki) optimizations

### 2.7.1 (2026-11-30)
- (ticaki) much faster adapter start, especially with many objects and several panels
- (ticaki) memory leak fixed: timers were left behind for every page item of the admin configuration
- (ticaki) a panel without usable configuration no longer affects the panels after it on an adapter start

### 2.7.0 (2026-11-30)
- (ticaki) **please check:** light icons - on/off colors you set yourself now take precedence over the automatic lamp color; a switched-off dimmable lamp shows its off color; dimmed icons stay clearly visible in every color
- (ticaki) new page item kind "device with details": a tap operates the device, a long press (grid pages) or a tap on icon/name (cardEntities, TFT 6.3.0) opens a page with the states of the device you select - suggestions for Shelly, Sonoff, Zigbee2MQTT, HomeMatic and HomematicIP
- (ticaki) device page (TFT 6.3.0): instead of the detail page a device can open a page with big icon, status line, status icons and freely assignable values, buttons and switches - three layouts ("control", "progress", "values") for all panel models and the web panel; with an older TFT the detail page opens
- (ticaki) home battery: new alias channel `battery` (`ACTUAL` = charge level, optional `POWER` = charging/discharging) as page item and on the screensaver (template `text.battery.channel`)
- (ticaki) switching from the old script: a new button in the NSPanel settings converts the configuration of NSPanelTs.ts (v4.4 up to v5.1.1.x) into a configuration script of the adapter; what has no counterpart is marked as TODO
- (ticaki) trash page (.ics import): optional pickup time after which today's date disappears, without it an event with a time of its own ends at that time
- (ticaki) trash page (.ics import): up to 5 upcoming dates can be written to states, e.g. for own scripts - the documentation has an example that shows the next pickup as info icon next to the clock - fixed #954
- (ticaki) screensaver: indicators can be pinned to their place, other indicators no longer move up onto it
- (ticaki) screensaver: the color of the own info icon can be set with `cmd.screenSaver.infoColor`
- (ticaki) screensaver: several true/false states for the visibility of an item show and hide it instead of moving it to the first place
- (ticaki) Alexa media page: new toolbar item "Timer" for the selected Echo, option to leave the music on the old Echo when switching the speaker, suggestions and format check for playlists
- (ticaki) Alexa media page: the playlist selection goes to the currently selected Echo
- (ticaki) media page: order of the toolbar items by drag and drop, the headline can show only the active device
- (ticaki) timer page item: a running timer can show the remaining time instead of the icon
- (ticaki) page items: prefix and suffix of the name are always shown, also with a typed name and in the popup; selections and fans show the value of a name state instead of its ID
- (ticaki) alarm/unlock page: the lockout after wrong PINs can no longer be bypassed - every attempt during the lockout extends the wait, pages with shared status share it across all panels
- (ticaki) TFT 6.3.0: the background of a grid cell blinks as soon as the long press is recognized (eu, also device pages); 33 more large icons for the notification popup; us-p: the shutter popup can be opened from the schedule page
- (ticaki) pages keep their scroll position when a popup is closed; selection popups no longer show an empty entry as "error"
- (ticaki) web panel: the schedule page looks and works like on the real panel (unless the web panel extensions are enabled)
- (ticaki) panels are ready faster after an adapter start
- (ticaki) panel setup: understandable hint if the panel does not answer because its HTTP API is off (Tasmota 15.4.0.2 or newer: `SetOption128 1`), the log names the cause of network errors
- (ticaki) admin: single page items and screensaver items can be exported and imported in their dialogs
- (ticaki) admin fixes: clearing the state of a screensaver item no longer crashes the tab, item dialogs no longer lose settings when applied (e.g. icon for the value 0, heat circuit of an Alexa timer, long press of a media item), help links readable in light themes
- (ticaki) dependencies updated - fixed #960

## License

MIT License

Copyright (c) 2024-2026 ticaki <github@renopoint.de>  
Copyright (c) 2024-2026 tt-tom17 <tgb@kabelmail.de>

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