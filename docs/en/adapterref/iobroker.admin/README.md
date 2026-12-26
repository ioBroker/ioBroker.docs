---
BADGE-Number of Installations: https://iobroker.live/badges/admin-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.admin.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.admin/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/admin/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.admin.svg
---
# Admin

The admin adapter is used to configure the whole ioBroker-Installation and all its adapters. 
It provides a web-interface, which can be opened by "http://<IP-Address of the server>:8081" 
in the web browser. This adapter is automatically installed together with ioBroker.

## Configuration
The configuration dialog of the adapter "admin" provides the following settings: 

![img_002](img/admin_img_002.jpg)

**IP:** the IP-address of the "admin" web-server can be chosen here. 
Different IPv4 and IPv6 addresses can be selected. The default value is 0.0.0.0. 
If you think, that 0.0.0.0 is invalid setting, please let it stay there, because it 
is absolutely valid. If you change the address, you will be able to reach the web-server 
only through this address. **Port:** You can specify the port of the "admin" web-server. 
If there are more web servers on the PC or device the port must be customized to avoid problems 
of a double port allocation. **Coding:** enable this option if secure https protocol should be used. 

**Authentication:** If you want the authentication with login/password you should enable this check-box. 
Default password for user "admin" is "iobroker" **Buffer:** to speed up the load of the pages enable this option. 
Normally only the developer wants to have this option unchecked.

## Handling
The main page of the admin consist of several tabs. **Adapter:** Here the instances of 
a adapters can be installed or deleted. With the update button 

![img_005](img/admin_img_005.jpg)

on the top left we can get if the new versions of adapters are available. 

![img_001](img/admin_img_001.jpg)

The available and installed versions of the adapter is shown. For overall view the state of the 
adapter is coloured (red=in planning; orange=alpha; yellow=beta). The updates to a newer version of 
the adapter are made here also. If there is a newer version the lettering of the tab will be green. 
If the question mark icon in the last column is active you can get from there to web site with information of the adapter. 
The available adapter are sorted in alphabetical order. Already installed instance are in the upper part of the list. 

**Instance:** The already installed instance are listed here and can be accordingly configured. If the title of the 
instance are underlined you can click on it and the corresponding web site will be opened. 

![img_003](img/admin_img_003.jpg)

**Objects:** the managed objects (for example setup / variables / programs of the connected hardware) 

![img_004](img/admin_img_004.jpg)

**States:** the current states (values of the objects)   
If the adapter history is installed, you can log chosen data points. 
The logged data points are selected on the right and appear with a green logo. 

**Scripts:** this tab is only active if the "javascript" adapter is installed.

**Node-red:** this tab is only visible if the "node-red" adapter installed and enabled.

**Hosts:** the computer which ioBroker is installed on. Here the latest version of js-controller can be installed on. 
If there is a new version the letters of the tab are green. To search for a new version you have to click on the update 
icon on the bottom left corner. 

**Enumeration:** here the favourites, trades and spaces from the CCU are listed. 

**Users:** here the users can be added. To do this click on the (+). By default there is an admin. 

**Groups:** if you click on the (+) on the bottom left you can create user groups. From the pull-down menu the users get assigned to the groups. 

**Event:** A list of the running updates of the conditions. 

**Hosts:**
Information about the computer on which ioBroker is installed. The current version of the js controller can be updated here. If a new version is available, the label of the tab appears in green.

**Log:** here the log is displayed In the tab instance the the logged log level 
of the single instance can be set. In the selection Menu the the displayed minimum log level is selected. If an error occurs the 
lettering of the log appears in red.

**System settings:**
Settings such as language, time and date format and other system-wide settings are made in the menu that opens here.

![img_006](img/admin_img_006.jpg)

The repositories and security settings can also be set here.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (@GermanBluefox) Overview: administrators can export a documentation of the installation as Markdown: rooms, devices and what depends on each device (#3886)
- (@GermanBluefox) Overview: the js-controller update in the "System status" tile is no longer cut off
- (@Gaspode69) Health: missing objects in the namespace of an adapter are listed apart as "Adapter diagnostics" and do not count in the score (#3854)
- (@GermanBluefox) Health: the IDs of states without an object show when they were written last and where a kept one is named
- (@GermanBluefox) Health: a room of the channel above a state without an object no longer keeps the state
- (@GermanBluefox) Health: the temporary folder of the system is a kind of its own, on Windows nothing in it is chosen
- (@GermanBluefox) Health: the question to delete in "Free up disk space" stands next to the buttons
- (@GermanBluefox) Health: the house counts the too weak signals apart, "Load the mesh" explains what it does
- (@GermanBluefox) Health: the object IDs in the findings are links to the object browser (#3842)
- (@Brainbug01) The page is reloaded after admin was updated from npm or a URL in the install dialog; the window with the command stayed open
- (@GermanBluefox) Custom settings of not installed adapters are shown in the object custom dialog and can be deleted (#3843)

### 8.4.4 (2026-12-25)
- (@searchformyusername) Quick access: the Node.js update symbol of a host is only shown for an update within the installed major version (#3152)
- (@M1kad0) An adapter listed in `ifInstalledDependencies` is no longer demanded if it is not installed (#3877)
- (@Gaspode69) Health: generic value states such as AES_KEY no longer make push-buttons silent sensors (#3858)
- (@GermanBluefox) Health: states without an object that nobody wrote for 30 days can be deleted, and all IDs of a finding copied
- (@GermanBluefox) Health: Iobix, the power button of the ioBroker logo, can be chosen instead of Mio
- (@GermanBluefox) Health: repeated or garbled text after an answer of the AI is cut off
- (@Brainbug01) Health: "Free up disk space" keeps the newest backups of each adapter instance and each host (#3848)
- (@GermanBluefox) Health: clearer text for commands that a device has not confirmed (#3868)
- (@GermanBluefox) Health: the English texts say "state" instead of "data point" (#3867)
- (@GermanBluefox) Health: old values of js-controller before 7.2.3 on instances (e.g. `hue.0`) are explained and can be deleted (#3860)
- (@GermanBluefox) Health: house view with the radio devices and their problems by room, and the Zigbee mesh
- (@GermanBluefox) Health: a device with an `unreach` state is judged by it, not by `online`, so sleeping Shelly sensors on battery are no longer unreachable
- (@GermanBluefox) Instances: the list can be grouped by the process the instances run in: own process, js-controller or compact group
- (@GermanBluefox) Instances: compact groups can get a name and a color; instances can be moved to another group or host by drag and drop
- (@GermanBluefox) Instances: a daemon with a web extension is no longer shown as running when its host does not run
- (@GermanBluefox) Instances: "default group" in the dialog of the compact group no longer moves the instance into the process of js-controller
- (@GermanBluefox) Instances: dark host icons are shown on white, so they stay visible in the dark theme
- (@GermanBluefox) Objects: the buttons to expand show the open folder again and the buttons to collapse the closed one
- (@GermanBluefox) `@tsconfig/node22` is only a development dependency and outdated e-mail addresses of the authors were removed (#3881)
- (@monlex13) Base settings: "With password" (multi-host) and "No stdout outputs" (log) stay off after saving; they were shown and saved as on again
- (@searchformyusername) The dialog of the Node.js update says that Node.js stays in the installed major version and links to the description of a major upgrade (#2553)

### 8.4.3 (2026-12-21)
- (@GermanBluefox) The prompt for external MCP clients no longer mentions admin-local tools in the knowledge part (#3812)
- (@GermanBluefox) Health: buttons and remote controls are no silent sensors (#3834)
- (@GermanBluefox) Health: a presence (`sensor.presence`) is no silent sensor (#3833)
- (@GermanBluefox) Health: unreachable devices and silent sensors can be hidden until they are reachable again (#3844)
- (@GermanBluefox) Health with Mio can be switched off completely in the settings of admin
- (@GermanBluefox) States can be selected by room and function
- (@GermanBluefox) News condition `number-of-objects` counts the objects in memory instead of loading them all from the database (#3850)
- (@GermanBluefox) System health: missing parents are also checked in 0_userdata.0, alias objects are no longer checked for data points with children (#3821)

### 8.4.2 (2026-12-19)
- (@GermanBluefox) Health: icon and widget sets are no longer adapters without an instance (#3837)
- (@GermanBluefox) Switches of Mio and the Christmas decoration are kept in `system.config`
- (@GermanBluefox) Health: a device of an instance is no longer counted again from `info.clients` (#3832)
- (@GermanBluefox) Health: states without an object; Mio deletes those of deleted instances (#3824)
- (@GermanBluefox) Updated gui-components to 10.4.18: the usage button in the object browser is as big as the other icons

### 8.4.1 (2026-12-19)
- (@GermanBluefox) Health: "Free up disk space" for old backups, logs, temporary files and caches
- (@GermanBluefox) Christmas decoration from December 1 to January 5, can be switched off
- (@GermanBluefox) Added a switch to turn off the pop-ups of the system status (#3822)
- (@dodoshell) Admin no longer stops when the answer for a closed tab cannot be delivered (#3825)
- (@GermanBluefox) Rating: a comment with a question points to the forum and the issues
- (@GermanBluefox) Health: uninstall adapters that have no instance on a host
- (@ofri-peretz) Adapter files: a directory under `/adapter/admin/` returns 404 instead of a crash
- (@GermanBluefox) Assistant: MCP tools that change something need a confirmation (#3812)
- (@GermanBluefox) Assistant: the prompt for external MCP clients lists no admin-only tools (#3812)
- (@searchformyusername) Log search includes the last hour when the clocks go back (#3813)
- (@GermanBluefox) Health: "Open" resolves placeholders like `%web_port%` in links
- (@GermanBluefox) Health: instances can be hidden in "What Mio checks"
- (@GermanBluefox) Health: the summary of Mio no longer triggers commands of the assistant
- (@GermanBluefox) Health: scenes in `scene.0` are no longer deleted by a repair (#3817)
- (@GermanBluefox) Health: missing members of scenes are found
- (@GermanBluefox) Safari over plain HTTP no longer reloads the page on navigation (#3819)
- (@GermanBluefox) Updated gui-components to 10.4.17 (#3807, #3809)
- (@GermanBluefox) Hosts: update a Docker container to its newest image via [iob-docker-agent](https://github.com/ioBroker/iob-docker-agent)
- (@GermanBluefox) Health: an offline Ping target or MQTT client is reported by itself (#3818)
- (@GermanBluefox) Object browser: usage markers follow changes without reopening the tab
- (@GermanBluefox) Health: reports misplaced objects, missing folders and objects of removed adapters (#3821)
- (@GermanBluefox) Health: `STICKY_UNREACH` of hm-rpc no longer marks a device as unreachable

### 8.4.0 (2026-12-17)
- (@GermanBluefox) Hosts: the updates of the operating system can be installed from admin, the listed packages or the whole system (`apt-get full-upgrade`), and admin shows when the system has to be restarted and restarts it after asking; also from the notifications of the host. Needs js-controller 8.1
- (@GermanBluefox) Health: the admin adapter checks all hosts, also without an open browser, writes the result to `admin.0.health.*` and reports new errors as a notification; what Mio checks and what is not reported applies to the whole system and can be changed by administrators only. See [docs/systemHealth.md](docs/systemHealth.md)
- (@GermanBluefox) Health: a picture for every kind of finding, small cards for batteries and sensors, points per repair and "Wake up" for stopped instances
- (@GermanBluefox) Health: the score of an area shows a percent sign (#3804)
- (@GermanBluefox) Log: "requesting/received all objects" only at level debug (#3801)
- (@GermanBluefox) Health: removing the settings of a deleted instance from objects works with js-controller (#3798)
- (@GermanBluefox) Health: the dialog of a repair lists the IDs of the objects that are deleted or changed (#3800)
- (@GermanBluefox) Health: "Open" shows a device or object in the tree of the object browser instead of its JSON (#3802)
- (@GermanBluefox) Health: the ID stands under the name of a device or object, names need not be unique (#3803)
- (@GermanBluefox) Health: "Enabled instances that are not running" instead of "Instances that are not running" (#3805)
- (@GermanBluefox) Health: servers on the same port are taken from the registry of the host (js-controller 8) (#3799)
- (@GermanBluefox) Menu: "Rooms and functions" under the categories, also found by the quick filter (#3810)
- (@GermanBluefox) Health: adapters report their own findings, e.g. a license that expires (`common.supportedMessages.health`, message `getHealth`, see [docs/systemHealth.md](docs/systemHealth.md))
- (@GermanBluefox) Health: certificates of servers that end within 14 days or have ended
- (@GermanBluefox) Health: after a repair, only one Mio is shown
- (@GermanBluefox) Health: devices that are reported show their own icon, with the problem as a badge
- (@GermanBluefox) Health: logins without HTTPS, databases open in the network without a password and the default password of the user admin
- (@GermanBluefox) AI chat: `@iobroker/mcp-server` 1.13.0 with `explain_state`, `storage_usage`, `list_backups` and the security check of `diagnose`
- (@GermanBluefox) Health: talk with Mio by voice or text; he explains the findings and proposes repairs (AI of the system settings, assistant or pi-agent)
- (@GermanBluefox) Health: "Ask Mio" on every finding, and a short summary by the AI after each check
- (@GermanBluefox) Health: a voice mode for Mio like a call; over HTTP he offers his own HTTPS page
- (@GermanBluefox) Health: commands that the device has not confirmed (`ack`), also for unreachable devices and adapters that never confirm
- (@GermanBluefox) Health: Mio can be switched off: a help symbol and plain words instead of the cat
- (@GermanBluefox) Health: devices with a weak radio signal (RSSI, link quality) at two checks in a row
- (@GermanBluefox) Health: own data points that nobody wrote for a year and nothing uses
- (@GermanBluefox) Health: data points of the user with very big values
- (@GermanBluefox) Health: passwords and private keys in plain text in data points
- (@GermanBluefox) Health: exceptions by ID or pattern that are never reported
- (@GermanBluefox) Health: the voice mode reads only the beginning of a long answer and has a stop button

## License

The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>

[Full license text](LICENSE)