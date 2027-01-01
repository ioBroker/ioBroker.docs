![Logo](admin/ham.png)
# ioBroker Homebridge accessories manager

![Number of Installations](http://iobroker.live/badges/ham-installed.svg)
![Number of Installations](http://iobroker.live/badges/ham-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.ham.svg)](https://www.npmjs.com/package/iobroker.ham)

![Test and Release](https://github.com/ioBroker/iobroker.ham/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/ham/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.ham.svg)](https://www.npmjs.com/package/iobroker.ham)

Use Homebridge plugins in ioBroker or run a global installed Homebridge as ioBroker adapter.
All States from Homebridge will be available in ioBroker too and can also be controlled there.

## Description
This adapter provides three different modes:

### Default (Wrapper) Mode
In the default mode the adapter allows you to use Homebridge Plugin Modules directly.
You can explore all available plugins at the NPM website by [searching for the keyword `homebridge-plugin`](https://www.npmjs.com/search?q=homebridge-plugin).

You simply add the list of modules to the Adapter configuration and provide the configuration
in the JSON-editor (see Plugin descriptions).
After this, all Homebridge objects will be created in ioBroker too and all writable objects can
be changed too.

**IMPORTANT: This mode allows to use the device integrations of the provided Homebridge plugins. No "bridge" is provided that can be used by the Home App!**

A link of successfully tried plugins with examples can be found here: https://forum.iobroker.net/viewtopic.php?f=20&t=15021

### Local-Homebridge-Mode
If you want to have a published bridge to be used by the Home App and want to also interact with it from ioBroker and get the data, but do not already have homebridge installed then use this mode.

The Local mode installs the current compatible version of Homebridge and runs it as ioBroker user. You provide the complete Homebridge configuration using ioBroker. 
The installation of the Homebridge modules is also done via ioBroker.

**IMPORTANT: When using child bridges (new Homebridge feature since 1.3.x) the adapter CAN NOT access the data provided by these child bridges! Only the main bridge is accessible!**

### Global-Homebridge-Mode
If you already use Homebridge (Apple OpenSource SmartHome) as a global installation on the host where also ioBroker runs on,
then you can use this existing Homebridge installation and start this Homebridge
installation as ioBroker process. **In this case the Homebridge server is started by ioBroker.**

**IMPORTANT: You need to make sure the global service is NOT started by the system or such. ioBroker itself will do the start! See below for best practice setup details.**

**IMPORTANT: Because ioBroker starts the Homebridge also the logging is done by ioBroker. YOu can set the loglevel from the instance to silly to also see all Homebridge logs, else it will be filtered for the important stuff.**

Additionally, all states from Homebridge are available as states in ioBroker and allow to be controlled from ioBroker.

For this to work you need to provide the location of the systems global node-modules folder. For this call **npm root -g**. Additionally, you need to provide the path of the Homebridge configuration directory (usually .homebridge in the "users" folder).

**IMPORTANT: ioBroker runs as user "iobroker", but Homebridge normally as root or Homebridge user (depending on how you installed it). You need to make sure that the Homebridge "persistence" folder can be accessed by the ioBroker user, else you will see errors that the file can not be saved (which can crash the adapter!)**

**IMPORTANT: When using child bridges (new Homebridge feature since 1.3.x) the adapter CAN NOT access the data provided by these child bridges! Only the main bridge is accessible!**

#### Install as Global Bridge details
Thanks to @Anzic23 here some details on how to set up Homebridge ideally for global mode:

1. `sudo npm install -g --unsafe-perm homebridge homebridge-config-ui-x`
2. install hb-service (`sudo hb-service install --user homebridge`) This step is needed to create the necessary files and directories
3. uninstall hb-service (`sudo hb-service uninstall`)
4. after installing homebridge
```bash
sudo chmod 777 -R /var/lib/homebridge/
sudo chmod 777 -R /usr/lib/node_modules/homebridge
```
in iobroker
Global Homebridge Path:
`/usr/lib/node_modules/homebridge`

Global Homebridge Config Directory Path:
`/var/lib/homebridge`

## Following plugins were tested in Default mode

* homebridge-chamberlain v1.0.1 - plugin for Chamberlain garage door openers with MyQ
* homebridge-doorbird v0.0.4 - Plugin for Doorbird
* homebridge-dyson-link v2.2.2 - Dyson Link devices
* homebridge-edomoticz v2.1.11 - A fully-fledged up-to-date Plugin for Domoticz
* homebridge-Fibaro-HC2 v2.1.5 - Fibaro HomeCenter integration
* homebridge-homee v0.2.4 - A fully-fledged up-to--date Plugin for Homee
* homebridge-ikea-tradfri-gateway v1.0.26 - Tradfri
* homebridge-noolite v0.0.29 - Noolite via USB MTRF-64 or МТRF-64 modules
* homebridge-platform-wemo v1.0.1 - Belkin WeMo Platform plugin
* homebridge-seasons v1.0.1  - A plugin to display the current season of the year.
* homebridge-vera v0.8.2 - VeraLink is an application for Z-Wave accessories from Vera (Node.js 8.11.3)
... and many more

## TODO
* Tests
* More documentation?!
* Test and find out if ESM modules will work in which mode (I expect none)

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 6.0.2 (2026-12-28)
- (@Apollon77) Fixed: the time Homebridge needs to save its cache no longer shortens the second that plugins have for asynchronous work when the adapter stops

### 6.0.1 (2026-12-24)
- (@Apollon77) Fixed: adapters that are based on this adapter (e.g. ham-wemo) work again with their own name and with `exitAfter`

### 6.0.0 (2026-12-23)
- (@Apollon77) BREAKING: Node.js 22 (>= 22.20), 24 or 26 is required, also js-controller >= 6.0.11 and Admin >= 7.6.17
- (@bluefox/@Apollon77) BREAKING: Homebridge 2.6.0 (HAP-NodeJS 2.4.0) in wrapper and local mode. Plugins must be compatible with Homebridge 2 - check your plugins for updates! Plugins that are not maintained anymore (e.g. homebridge-sun-position) may stop working.
- (@bluefox) Global mode supports Homebridge 2 installations (Homebridge 1 still works)
- (@Apollon77) Added the Ukrainian translation
- (@bluefox) Fixed: a local Homebridge in another version is updated to the Homebridge version the adapter requires
- (@bluefox) Fixed: the valid values of characteristics are written to `common.states`
- (@bluefox) Fixed: the option "Use insecure Homebridge mode" is used in global and local mode
- (@Apollon77) Wrapper mode: accessories of plugins with child bridge settings and external accessories (e.g. cameras) are available too
- (@Apollon77) Global and local mode: external accessories (e.g. cameras) are available too
- (@Apollon77) Messages of the plugins (except in child bridges) are written to the log with their level (info, warn or error), because they can contain e.g. a code for the login. Before, info messages were only visible with log level debug, and warnings and errors were not in the log.
- (@Apollon77) If Homebridge cannot start, the instance stops with an error and js-controller restarts it. Before, the instance stayed green without any function.
- (@Apollon77) When the instance stops, plugins get time to finish their work (e.g. to save data or to close connections)
- (@Apollon77) Fixed: a state does not jump back to the old value anymore after a write to a slow device
- (@Apollon77) Fixed: value changes are not lost anymore when a plugin updates an accessory directly after adding it (global and local mode)
- (@Apollon77) Fixed: an error in one accessory does not block all following accessories anymore (global and local mode)
- (@Apollon77) Fixed: the update button of the Homebridge tab updates the plugin. Before, only the version in the settings was changed. All instances share the installed plugins, so use the same version in each of them.
- (@Apollon77) Fixed: if a device rejects a value, the state gets the value of the device again
- (@Apollon77) Fixed: a value that changed to `false`, 0 or an empty text during the start is not overwritten by the older value
- (@Apollon77) Fixed: "update all modules" without additional modules does not reinstall Homebridge at every start anymore
- (@Apollon77) Fixed: after a restart during the installation of a plugin, the instance waits until npm has finished instead of starting a second npm
- (@Apollon77) Homebridge tab: if a plugin has several configuration sections, the tab asks which one to edit, and removing the plugin removes all of them
- (@Apollon77) Homebridge tab: saving does not revert changes that were made in the settings meanwhile
- (@Apollon77) Homebridge tab: an existing configuration of a plugin is found in more cases, and the tab asks if it cannot find it
- (@Apollon77) Fixed: changes that plugins make to the Homebridge configuration (e.g. a renewed login token of homebridge-ring) are kept in wrapper and local mode
- (@Apollon77) Optimize value determination on accessory initialization

### 5.3.1 (2022-09-28)
* (bluefox) Updated GUI packages

### 5.3.0 (2022-09-15)
* (Apollon77) Add option to enable Homebridge debug logging

## License
The MIT License (MIT)

Copyright (c) 2018-2026 Apollon77 <ingo@fischer-ka.de>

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