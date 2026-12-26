![Logo](admin/g-homa.png)
# ioBroker.g-homa

[![NPM version](https://img.shields.io/npm/v/iobroker.g-homa.svg)](https://www.npmjs.com/package/iobroker.g-homa)
[![Downloads](https://img.shields.io/npm/dm/iobroker.g-homa.svg)](https://www.npmjs.com/package/iobroker.g-homa)
![Number of Installations](https://iobroker.live/badges/g-homa-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/g-homa-stable.svg)

**Tests:** ![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.g-homa/workflows/Test%20and%20Release/badge.svg)

ioBroker adapter for G-Homa Wifi plugs. Provides a local command server so the plugs don't phone home anymore.
On start the adapter searches the network for G-Homa plugs and points them to this server.

## Configuration
- **Server port**: TCP port of the local command server the plugs connect to (default 50000).
- **WiFi key**: needed to include new plugs (button "add device"). It is stored encrypted.
- **Network Interface**: the interface whose network is searched for plugs, if the host has several.
- **Server IP for the plugs**: only needed if the plugs cannot reach the IP of the network interface, e.g. if ioBroker runs in Docker: enter the IP of the Docker host.
- **Configure only these plugs**: IP or MAC addresses, separated by commas. Only these plugs are pointed to the adapter on start; empty means all plugs found in the network.

Every plug gets the states `state` (switch), `info.alive`/`info.unreach`, `info.lastSeen`, `info.ip`, `info.port` and `lastSwitchSource`, plugs with energy measurement also `voltage`, `current`, `power` and `powerFactor`.

## Credits
This adapter would not have been possible without the great work of @AlCalzone (https://github.com/alcalzone), who created the previous releases of this adapter.

## Changelog
<!-- 
	Placeholder for next versions (this needs to be indented):
	### __WORK IN PROGRESS__
-->
### **WORK IN PROGRESS**
- (bluefox) `setup.js` ends by itself when it is done instead of terminating the process forcibly

### 1.0.0 (2026-12-15)
- (bluefox) The adapter was refactored to TypeScript and JsonConfig
- (bluefox) The adapter can only be installed from npm now, not directly from GitHub
- (bluefox) Plugs found by the inclusion are configured immediately, not only after the next adapter restart
- (bluefox) A second inclusion is refused while one is still running
- (bluefox) The selected network interface is saved by the configuration dialog
- (bluefox) The adapter no longer redirects the console output and no longer exits the whole process on errors (compact mode)
- (bluefox) The command server is not started any more if the adapter was stopped during its start
- (bluefox) The WiFi key is stored encrypted now. A key stored in plain text is encrypted when the adapter starts for the first time after the update, so start it once before you open its configuration
- (bluefox) New state `info.unreach` per plug with the role `indicator.maintenance.unreach`, the inverse of `info.alive` (#88)
- (bluefox) New option "Server IP for the plugs" for installations where the plugs cannot reach the IP of the network interface, e.g. Docker (#24)
- (bluefox) New option "Configure only these plugs": IP or MAC addresses of the plugs the adapter points to itself on start; empty means all plugs as before (#26)
- (bluefox) `setup.js`: `--ignore`/`--restore` work, numeric WiFi keys keep leading zeros, `--interface` is optional again
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 0.5.3 (2020-05-31)
* (AlCalzone) Added more translations

### 0.5.2 (2020-05-08)
* (AlCalzone) Don't log `plug added` for known plugs

### 0.5.1 (2019-10-10)
* (AlCalzone) Defined missing `info.connection` object

### 0.5.0 (2019-08-09)
* (AlCalzone) Improve detection of G-Homa devices

Older changes: CHANGELOG_OLD.md

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2020 AlCalzone <d.griesel@gmx.net>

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