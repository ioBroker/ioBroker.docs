![Logo](admin/unifi-network.png)

# ioBroker.unifi-network

[![NPM version](https://img.shields.io/npm/v/iobroker.unifi-network.svg)](https://www.npmjs.com/package/iobroker.unifi-network)
[![Downloads](https://img.shields.io/npm/dm/iobroker.unifi-network.svg)](https://www.npmjs.com/package/iobroker.unifi-network)
![Number of Installations](https://iobroker.live/badges/unifi-network-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/unifi-network-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.unifi-network.png?downloads=true)](https://nodei.co/npm/iobroker.unifi-network/)

**Tests:** ![Test and Release](https://github.com/Scrounger/ioBroker.unifi-network/workflows/Test%20and%20Release/badge.svg) ![Coverage](https://img.shields.io/badge/coverage-98%25-brightgreen)

## unifi-network adapter for ioBroker

Unifi Network uses the websocket interface to receive real-time information from the unifi-network application

## Important

1. The adapter is developed exclusively on the basis of the UniFi OS. Compatibility with a self-hosted network controller should be given, but cannot be guaranteed.

2. **This adapter can be very resource intensive!**<br>This depends on your environment, i.e. how many unifi-devices and clients are in your network. This can be influenced somewhat via the realtime api `debounce time [s]` parameter in the adapter settings. Real-time events are not affected by this setting, only the "cyclical" real time update of devices, clients, etc.

3. **Not all states are directly available after the adapter has started**<br>States are only created and updated when the data is sent by the network controller, this can take some time until the data is sent for the first time

## Configuration

### Local user (UniFi OS)

You will need a local user created in your UniFi OS Console to log in with. Ubiquiti SSO Cloud Users will not work. It is recommended you use the Administrator or a user with full read/write access to get the most out of the integration, but it is not required.

1. Login to your Local Portal on your UniFi OS device, and click on Users.\
   **Note**: This **must** be done from the UniFi OS by accessing it directly by IP address (e.g. 192.168.1.1), not via unifi.ui.com or within the UniFi Network app.

2. Go to **Admins & Users** from the left hand side menu and select the Admins tab or go to [IP address]/admins/ (e.g. 192.168.1.1/admins/).

3. Click on **+** in the top right corner and select **Add Admin**.

4. Select **Restrict to local access only** and enter a new username and password.

5. Select **Hotspot Operator** and **Site Admin** for the Network role.\
   **Note** This is not absolutely necessary, if the permissions are not sufficient, you will be informed via log message

![image info](./doc/config_local_user.png)

## Messages for scripts and AI agents

`sendTo('unifi-network.0', 'help', {})` answers `{ help, commands }`: a description of all messages (`clientList`, `deviceList`, `wlanList`, `lanList`, `firewallGroupList`, ...) and of the states to control the network, written for AI agents (e.g. ioBroker.pi-agent) and script authors. `commands` lists every message with `write: true` if it changes something.

## Development

Tests against a real controller and recorded fixtures:

1. Create a git-ignored `.env` in the project root:

    ```env
    UNIFI_HOST=192.168.1.1
    UNIFI_USER=your-local-user
    UNIFI_PASSWORD=your-password
    # optional
    UNIFI_PORT=443
    UNIFI_SITE=default
    ```

    - `UNIFI_HOST`, `UNIFI_USER`, `UNIFI_PASSWORD`: required
    - `UNIFI_PORT`: HTTPS port, default `443`
    - `UNIFI_SITE`: site name, default `default`

2. Record the API responses (read-only, one file per endpoint):

    ```bash
    npm run record:api
    ```

    - `-- --dry-run`: only shows which files would be written or deleted
    - `-- --no-anonymize`: stores the raw data without anonymization

3. Record the real-time events (interactive):

    ```bash
    npm run record:events
    ```

    Writes to `test/fixtures/local/<version>/events/{handled,ignored,unknown}/`, file names `event-<KEY>.json` and `message-<name>.json`. Fixtures in the old flat `events/` layout are no longer read and can be deleted.

    - `-- --only=<ids>`: only the listed scenarios, comma-separated (ids in `tools/eventScenarios.ts`)
    - `-- --missing`: only scenarios without a fixture, existing files are kept
    - `-- --destructive`: also scenarios that delete data on the controller
    - `-- --dry-run`: only shows which files would be written
    - `-- --no-anonymize`: stores the raw data without anonymization

4. Record all real-time events, known and unknown (`q` + Enter or Ctrl+C saves):

    ```bash
    npm run record:all
    ```

    Writes to `test/fixtures/local/<version>/events/{handled,ignored,unknown}/`. Enter at the prompt uses 15 minutes.

    - `-- --missing`: only writes files that do not exist yet
    - `-- --client=<mac>`: records every message of one client with its time of arrival instead, e.g. to analyze a wrong online state. Writes a new file to `test/fixtures/local/client-traces/` on every run, the event fixtures are not changed
    - `-- --dry-run`: only shows which files would be written
    - `-- --no-anonymize`: stores the raw data without anonymization

5. Run the tests:

    ```bash
    npm run test:ts        # offline, uses recorded fixtures
    npm run test:live      # against the controller
    npm run test:all       # all of the above
    npm run test:coverage  # runs test:all with coverage report (src/) in coverage/index.html
    ```

Fixtures are stored in `test/fixtures/local/` and are git-ignored, as they contain controller data. The live tests need the controller credentials in the git-ignored `.env` file. The coverage report is written to `coverage/` (git-ignored).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.7.1 (2026-12-28)
- (Scrounger) dependencies updated
- (GermanBluefox) state `isOnline` of clients has the role `sensor.presence` instead of `indicator.reachable`
- (krobipd) frequency of clients that roam to a 6 GHz radio (`6e`) is shown as `6 GHz`
- (krobipd) selection lists of the settings are requested only once from the controller and loaded again after a failed request
- (Scrounger) states are set back to the last confirmed value if a command is rejected
- (Scrounger) WLAN blacklist / whitelist settings are shown if only WLAN is enabled
- (Scrounger) `isOnline` of clients and guests that left the WLAN no longer changes back to `true`, if the controller sends them again without access point (#172)
- (Scrounger) events of clients excluded by the blacklist / whitelist are ignored, log messages no longer show `undefined` as client name

### 1.7.0 (2026-12-09)
- (Scrounger) Network >= 11.x types adopted
- (Scrounger) dependencies updated

### 1.6.4 (2026-11-30)
- (Scrounger) dependencies updated

### 1.6.3 (2026-11-27)
- (Scrounger) token renewal bug fixes

### 1.6.2 (2026-11-26)

- (Scrounger) bug fixes in user sync, client updates, whitelist and API timeouts
- (Scrounger) state properties (step, expert, icon) and timestamps updated correctly
- (Scrounger) warning texts corrected
- (Scrounger) performance optimizations

## License

MIT License

Copyright (c) 2025-2026 Scrounger <scrounger@gmx.net>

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