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
- (@GermanBluefox) Shows where states and objects are used (tab "Usage", markers and filter in the objects tab, warning before deleting)
- (@GermanBluefox) Sentry no longer sends a session on every page load (session tracking off, only errors are reported)

### 8.3.27 (2026-12-10)
- (@GermanBluefox) Symbol in the menu while an AI client accesses ioBroker over MCP (#3783)
- (@GermanBluefox) No backup hint in Docker if BackItUp is not installed
- (@GermanBluefox) Warn and require confirmation when installing a listed adapter from a different GitHub repository (fork) (#3774)
- (@GermanBluefox) Booleans show the texts of `common.states` with the keys "0"/"1" in the objects tab and in the value editor (#3771, #3772)
- (@GermanBluefox) Fixed German translation of "Create a copy" (#3788)
- (@ofri-peretz) Log search: a compressed log file that disappears while it is read no longer crashes the adapter
- (@GermanBluefox) Role `indicator.maintenance.unreach` in the object editor (#3792)

### 8.3.26 (2026-12-04)
- (@GermanBluefox) Audit log: icons of the adapters and users
- (@GermanBluefox) Multihost: adapter updates also cover the other hosts with an older version
- (@GermanBluefox) Log tab: "Clear on disk permanent" also works with "All hosts"
- (@GermanBluefox) Ports that the adapter does not report itself, taken from `native.port`, are marked as assumed; with `common.declareUsedResources: false` no port is shown
- (@GermanBluefox) Log tab: errors and warnings can be marked as read, the counters then count only new ones (#3631)
- (@GermanBluefox) The objects warning limit of an instance can be changed in the instance list (expert mode) and directly at the warning of js-controller

### 8.3.25 (2026-12-02)
- (@GermanBluefox) Supports the repositories of js-controller 8, which keeps the content of a repository as a file of `system.repositories.files` instead of in `system.repositories`: the number of updates, the automatic update of the repository, the name and the read time of the repository in the adapter tab and the repository settings work with both versions. Saving the system settings keeps what the host read of a repository (also the file of js-controller 8) only as long as its link is unchanged, so a changed link is read anew
- (@GermanBluefox) Updated `@iobroker/socket-classes` to 2.13.1, which answers the repository for the GUI from these files instead of asking the host for all of it, and `@iobroker/mcp-server` to 1.10.4, whose tools `search_adapter_repository`, `list_adapter_updates` and `upgrade_adapter` read them

### 8.3.24 (2026-12-02)
- (@GermanBluefox) Shorter name of the tab "Audit log" in the other languages, e.g. "Änderungen" in German
- (@GermanBluefox) Audit log: changes made over MCP are shown as "MCP via <instance>"
- (@GermanBluefox) Audit log: restarts of instances are shown, with a filter of their own (with a js-controller that logs them)
- (@GermanBluefox) The AI chat marks what it changes with `from` = `system.adapter.admin.0.mcp` (`@iobroker/mcp-server` 1.10.3)

### 8.3.23 (2026-12-01)
- (@muetze303) The width of the title column in the instance list can be changed and is remembered (#3773)
- (@GermanBluefox) "Install a specific version" marks the version installed before as "(previous)", with js-controller 8 (#3751)
- (@GermanBluefox) The data points of the overview chart can be chosen from `system.*` also without expert mode (#3768)
- (@GermanBluefox) The "System status" tile shows "Attention" with open system notifications of the host, e.g. an OS without security updates; a click shows them (#3535)
- (@oweitman) Object edit dialog: a dialog edits `common.states` of number, string and boolean states, checked against `min`, `max` and `step` (#3770)
- (@GermanBluefox) Improved authentication
- (@GermanBluefox) New tab "Audit log": installed, updated and deleted adapters and instances and their changed settings, from the js-controller with audit log (#3775)

## License

The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>

[Full license text](LICENSE)