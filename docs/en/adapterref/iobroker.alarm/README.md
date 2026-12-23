---
chapters: {"pages":{"en/adapterref/iobroker.alarm/README.md":{"title":{"en":"ioBroker.alarm"},"content":"en/adapterref/iobroker.alarm/README.md"},"en/adapterref/iobroker.alarm/docs/en/alarm_en.md":{"title":{"en":"ioBroker.alarm"},"content":"en/adapterref/iobroker.alarm/docs/en/alarm_en.md"}}}
---
![Logo](admin/alarm.png)
# ioBroker.alarm

![Number of Installations](http://iobroker.live/badges/alarm-installed.svg) ![Number of Installations](http://iobroker.live/badges/alarm-stable.svg)[![NPM version](http://img.shields.io/npm/v/iobroker.alarm.svg)](https://www.npmjs.com/package/iobroker.alarm)
[![Downloads](https://img.shields.io/npm/dm/iobroker.alarm.svg)](https://www.npmjs.com/package/iobroker.alarm)
[![Known Vulnerabilities](https://snyk.io/test/github/misanorot/ioBroker.alarm/badge.svg)](https://snyk.io/test/github/misanorot/ioBroker.alarm)

[![NPM](https://nodei.co/npm/iobroker.alarm.png?downloads=true)](https://nodei.co/npm/iobroker.alarm/)

**Github Actions**:

![GitHub Actions](https://github.com/misanorot/ioBroker.alarm/workflows/Test%20and%20Release/badge.svg)

[![paypal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=ZYHW84XXF5REJ&source=url)

## Alarmsystem for ioBroker

**[English description](/#/docs/adapterref/iobroker.alarm/docs/en/alarm_en.md)**  
**[Deutsche Beschreibung](https://github.com/misanorot/ioBroker.alarm/blob/master/docs/de/alarm.md)**

This adapter allows you to set up a home alarm system without extensive programming knowledge. It offers the ability to configure 3 security circuits and monitor them during night rest, activation, or deactivation. Additionally, internal adapter states can be directly linked to external states. These links are configured in the Shortcuts tab. A simple presence simulation can be easily configured to enhance protection against burglars. Notifications about various events are also possible and can be sent via various channels such as Telegram or Email. (Provided the corresponding adapter is installed!)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 5.5.0 (2026-12-20)
* (@GermanBluefox) Admin shows below every object ID the current value of the state and how long ago it was updated last (live, details in the tooltip); an ID that does not exist or is no state is marked

### 5.4.0 (2026-12-15)
* (@misanorot) Fixed password disarming during delayed activation (as well as night rest and panic) no longer falsely reporting a wrong password, and resetting the mode to disarmed when aborting delayed activation
* (@misanorot) Alarm panel widgets (vis-2, devices tile, web component): added option to optionally hide the "Night" button (`showNight`)

### 5.3.0 (2026-12-14)
* (@GermanBluefox) Activation with open circuits now says which ones are still open (phrase 1). Closing such a circuit later is announced (new phrase "c"), logged and sent: it is monitored from then on. When the last one is closed, the system is no longer "activated with warnings"
* (@GermanBluefox) Admin shows which states the circuits, shortcuts, other alarms, zones, presence devices and speech outputs use (message `getStateUsages`)

### 5.2.1 (2026-11-16)
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 5.2.0 (2026-11-09)
* (@GermanBluefox) Added the alarm panel as web component `<iob-alarm-panel>` for Aura and other hosts (`common.webComponents`)

## License
[MIT License](https://github.com/misanorot/ioBroker.alarm/blob/master/LICENSE)

Copyright (c) 2019-2026 misanorot <audi16v@gmx.de>