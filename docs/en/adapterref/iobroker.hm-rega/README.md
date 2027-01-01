![Logo](admin/homematic.png)
# ioBroker HomeMatic ReGaHSS Adapter

![Number of Installations](http://iobroker.live/badges/hm-rega-installed.svg)
![Number of Installations](http://iobroker.live/badges/hm-rega-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.hm-rega.svg)](https://www.npmjs.com/package/iobroker.hm-rega)

![Test and Release](https://github.com/ioBroker/ioBroker.hm-rega/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/hm-rega/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.hm-rega.svg)](https://www.npmjs.com/package/iobroker.hm-rega)

Connects HomeMatic CCU "Logic Layer" ("ReGaHSS") to ioBroker.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Homematic

> Homematic is the smart home system of eQ-3. It controls many different functions in a house or in a flat with simple or complex scenarios.

> The devices include products for the control of light, roller shutters and heating, hazard detectors, security sensors and products for the measurement of weather data. The radio communication makes the retrofitting easier. In new buildings, wired bus components can be used.

[Source](https://www.eq-3.de/produkte/homematic.html)

## Adapter Homematic ReGaHSS

This adapter connects to the Homematic logic layer "ReGaHSS" (**Re**sidential **Ga**teway).
It synchronizes plain text names, system variables, rooms, functions and programs between Homematic and ioBroker.

If you want to connect more than one CCU to ioBroker, install and configure one instance of this adapter for every CCU.

Together with this adapter, an instance of the adapter "hm-rpc" is installed too. Configure and activate this instance first.

One instance of this adapter can manage up to five different instances of the Homematic RPC adapter. Every service needs its own RPC instance:

- rfd (radio service of the CCU for the standard components)
- hs485d (Wired) (for the wired bus components)
- CUxD (additional software that provides a universal interface)
- Homematic IP (components with IP support)
- Virtual Devices

## Purpose

This adapter keeps the HomeMatic CCU variables in sync with ioBroker and makes it possible to start HomeMatic CCU programs from ioBroker.

The adapter can also be used as a "migration helper": you can copy device and channel names, rooms, functions and favorites from the CCU to ioBroker. This works only in one direction. Changes in ioBroker are overwritten with the next synchronization, so switch these options off after the first synchronization.

## Requirements

- Homematic gateway (CCU/CCU2/CCU3 …) **or** a radio module with suitable software (piVCCU, RaspberryMatic or similar)
- At least one instance of the adapter hm-rpc, which is already installed and configured

## Installation

Install one instance of the adapter in the ioBroker admin interface. When the installation is finished, the configuration window opens automatically.

Create and configure the instance of the hm-rpc adapter, which was installed together with this adapter, before you configure this adapter. If you need more services, create the additional hm-rpc instances too.

## Configuration

![Selection menu](media/settings-tabs.png)

*Selection menu at the top*

The selection menu at the top has three areas:

### Area "General settings"

![General settings](media/settings-general.png)

*General settings*

The basic settings are made in this area.

Enter the IP address of the CCU. The list of the field offers the CCU addresses of your hm-rpc instances, so configure hm-rpc first. You can also change the reconnection interval (default: 30 seconds).

![Assignment of the RPC instances](media/settings-interfaces.png)

*Assignment of the RPC instances*

After that, activate the required services and connect every service with the matching hm-rpc instance. The list only offers the hm-rpc instances with the matching module (e.g. the module "HomeMatic IP" for the service HomeMatic IP) and the same CCU address. If the instance of hm-rega is not running, the hm-rpc instance can be entered manually.

**Polling**

If polling is activated, the adapter reads the ReGaHSS data from the CCU at regular intervals. The interval is set in seconds in the field "interval (s)". Do not set a too small interval, because too many requests can crash the CCU.

**Trigger**

To reduce the number of requests from ioBroker to the ReGaHSS, the CCU can also send the data on change. For this, use a virtual button of the CCU, which is switched in a CCU program. By default, this is the button `BidCoS-RF.50.PRESS_SHORT` (virtual key 50 of the CCU, short press), e.g. pressed by a CCU program when a system variable changes. hm-rpc reports the key press, and hm-rega then reads the system variables and programs at once.

The trigger can be any ioBroker state, entered as full state ID or selected with the object selector, e.g. `hm-rpc.0.BidCoS-RF.50.PRESS_SHORT`, a virtual key of the HmIP-RCV or `0_userdata.0.trigger`. Every change of this state (with or without ack) starts the read. The short form without instance (`BidCoS-RF.50.PRESS_SHORT` or `BidCoS-RF:50.PRESS_SHORT`) is still supported: it is appended to the rfd instance if it starts with `BidCoS-RF`, otherwise to the wired instance, which must be enabled.

### Area "Synchronize"

![Synchronize](media/settings-sync.png)

*Synchronize*

Here you define which information is copied from the CCU to ioBroker. The adapter creates the according objects and states in ioBroker.

- **DutyCycle**: shows the duty cycle (in %). It is read when the adapter starts; to update it regularly, set the "interval (s)" next to it (0 = no cyclic update)
- **variables**: copies the system variables from the CCU, with **Invisible variables** also the hidden ones (see the FAQ)
- **programs**: copies the program names from the CCU
- **names**: copies the plain text names of the data points from the CCU
- **favorites**: copies the favorites and lists them
- **rooms**: copies the rooms and lists them
- **functions**: copies the functions and lists them

### Area "Additional settings"

![Additional settings](media/settings-additional.png)

*Additional settings*

Here you decide if https (an encrypted connection) must be used. If https is activated, you must enter the user name and the according password. The ports of the ReGaHSS API ("Rega port") and of the web interface are only shown in the *expert mode*.

When all settings are done, close the configuration page with the button "save and close" below the settings. The adapter stops, and the instance starts again with the new values.

### Instance

![Instance and signal](media/44785b82964bcdc198565b1681787dc0.png)

*Instance and signal*

You find the created instances in the area *Instances* of ioBroker. On the left side, the traffic light shows if the adapter is activated and if it is connected with the CCU.

If you move the mouse pointer over an icon, you get detailed information.

### Objects of the adapter

The area *Objects* shows all values and information, which the adapter reads from the CCU, in a tree structure.

The objects depend on your own installation. That is why only the general objects, which are the same for all users, are described here.

![Folder structure](media/c24d8382beda4c970093097959080524.png)

*Folder structure*

The first folders (normally a numeric ID) are the programs of the CCU.

The folders CCU and info contain the basic information of the gateway, including the duty cycle in percent (if it is activated).

At the end, the variables, which are created in the CCU, are listed.

## FAQ

### What are the ALARM states created in the device object?

States which end on `_ALARM` are created by the ReGa adapter to represent service messages. The alarm has three different states.

`_NO ALARM_` means that there is no service message for this state. When a service message appears, the state changes to `_ALARM_`. The time of the alarm on the CCU is stored in the "last changed" timestamp of the state (`state.lc`).

If you change the state in ioBroker, the alarm is acknowledged on the CCU and the service message disappears. The alarm state in ioBroker changes to `_ACKNOWLEDGED_`. It still contains the time of the alarm in the "last changed" timestamp, and the time of the acknowledgement in the timestamp of the state (`state.ts`).

### I have a HomeMatic CCU2/CCU3. How can I add it to the adapter settings?

Enter the IP address of your CCU in the adapter settings and then

* activate "rfd" for the normal HomeMatic devices,
* activate "HomeMatic IP" if you use HomeMatic IP devices,
* activate "Virtual Devices" if you use groups in HomeMatic (for example, if you combine several thermostats into one group).

### I changed rooms or other settings in HomeMatic, but the changes are not visible in ioBroker.

Restart the hm-rega instance, for example, with the restart button of hm-rega.x in the column "actions" on the tab "Instances".

Wait about 10 to 20 seconds and then check the tab "Enums" and the objects (`enum.xxx` – the expert mode must be switched on). If the changes are still not there, restart ioBroker. After that, the changes are available in ioBroker.

### How can I synchronize the hidden (invisible) variables, for example, of the HMIP-PSM?

Since version 2.4.0 it is possible to synchronize hidden variables. Open the settings of hm-rega. On the tab "Synchronize" you find the option `Invisible variables` if the option `variables` is activated.

### I want to execute my own scripts on the CCU from ioBroker. Is this possible?

Since version 2.3.0 you can execute your own scripts on the CCU with the command `sendTo`.

For example, you can read the uptime of your CCU with this script:

```javascript
const upTimeScript = `
    string stderr;
    string stdout;
    system.Exec("cat /proc/uptime | awk '// { printf $1/3600 }'", &stdout, &stderr);
    WriteLine(stdout);`;

sendTo('hm-rega.0', upTimeScript, res => {
    log(JSON.stringify(res), 'info');
});
```

### The web interface of my CCU uses another port than the standard http/https ports, and no connection is established. How can I configure another port?

This is a rare case, so the setting is only shown in the *expert mode*. Switch on the expert mode in the admin, and you find the option `Web interface port` on the tab "Additional settings". You can also change the port in the command line:

```bash
iob set hm-rega.0 --webinterfacePort 8765
```

To use the default ports again, enter `443` or `80` according to your protocol, or enter `0` for the automatic selection.

### My ReGa API does not use port 8181 (HTTPS: 48181). Can I use the adapter anyway?

Yes. Switch on the *expert mode* in the admin, and you can set the option `Rega port` on the tab "Additional settings".

You can also change the port in the command line: `iob set hm-rega.<instance> --homematicPort <port>`

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 6.3.0 (2026-12-27)
* (@GermanBluefox) The polling trigger can now be any full state ID (#826)
* (@GermanBluefox) Replaced the outdated screenshots of the instance settings in the documentation (#768)
* (@GermanBluefox) Devices whose interface no longer exists on the CCU (e.g. leftovers of deleted CUxD devices) and their channels are skipped: they aborted the script, so no device names, rooms, functions or favorites were read at all (`Cannot parse answer for devices`) (#793, #414)

### 6.2.0 (2026-12-12)
* (@GermanBluefox) Admin >= 7.6.20 is required now
* (@GermanBluefox) Fixed `401 Unauthorized` with HTTPS and CCU authentication: since 6.0.0 the instance settings stored username and password unencrypted, but the adapter decrypted them. They are now encrypted by the admin and decrypted by js-controller (`encryptedNative`), credentials stored unencrypted are encrypted on the next start. If the CCU still answers with 401, enter username and password again (#813)
* (@GermanBluefox) The state values are read again when a datapoint of the CCU delivers an ENUM text like `STATE_NOT_AVAILABLE` (e.g. unused channels of the HmIP-FALMOT-C12): such an answer could not be parsed, so no values were read at all (#673)
* (@GermanBluefox) Names and texts of system variables that contain "nan" or "inf" (e.g. "Finanzen") are no longer corrupted
* (@GermanBluefox) Logic and string system variables get no `min`/`max` anymore, existing ones are cleaned up (#491)
* (@GermanBluefox) Added the Ukrainian translation of the instance settings and adjusted the layout of the settings for very small and very large screens

### 6.1.0 (2026-09-22)
* (iobroker-bot) Adapter requires node.js >= 22.19.0 now.
* (@GermanBluefox) Removed prepare script
* (@GermanBluefox) Merged the English documentation into README.md and removed the docs folder
* (@GermanBluefox) The values of the device datapoints read from the CCU are converted to the type of the hm-rpc state (e.g. `STATE_NOT_AVAILABLE` of an ENUM to its index), values that cannot be converted are not written anymore. This removes the warnings "has to be type number but received type string" (hm-rpc #803, #1342, #1358)
* (@GermanBluefox) If hm-rpc deletes a device (e.g. during a firmware update), the adapter recreates the `*_ALARM` objects of the service messages instead of writing states without objects until the next restart (hm-rpc #1200)
* (@GermanBluefox) Write-only datapoints of hm-rpc, like `SET_STATE` of CUxD devices, do not get a value from the CCU anymore (hm-rpc #803)

### 6.0.0 (2026-08-15)
* (bluefox) migrated the adapter to TypeScript
* (bluefox) migrated the configuration dialog to JSON config (requires admin 6.17.14 or newer)
* (bluefox) the ports of the ReGaHSS API and of the web interface can now be configured in the expert mode
* (bluefox) required js-controller 5.0.19

### 5.1.0 (2024-08-29)
* (@foxriver76) added notification if devices are low on battery

## License
The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>  
Copyright (c) 2014 hobbyquaker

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