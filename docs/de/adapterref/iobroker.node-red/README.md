---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.node-red?style=flat-square
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.node-red?label=npm%20downloads&style=flat-square
BADGE-node-lts: https://img.shields.io/node/v-lts/iobroker.node-red?style=flat-square
BADGE-Libraries.io dependency status for latest release: https://img.shields.io/librariesio/release/npm/iobroker.node-red?label=npm%20dependencies&style=flat-square
BADGE-GitHub: https://img.shields.io/github/license/iobroker/iobroker.node-red?style=flat-square
BADGE-GitHub repo size: https://img.shields.io/github/repo-size/iobroker/iobroker.node-red?logo=github&style=flat-square
BADGE-GitHub commit activity: https://img.shields.io/github/commit-activity/m/iobroker/iobroker.node-red?logo=github&style=flat-square
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/iobroker/iobroker.node-red?logo=github&style=flat-square
BADGE-GitHub issues: https://img.shields.io/github/issues/iobroker/iobroker.node-red?logo=github&style=flat-square
BADGE-GitHub Workflow Status: https://img.shields.io/github/actions/workflow/status/iobroker/iobroker.node-red/test-and-release.yml?branch=master&logo=github&style=flat-square
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/node-red/svg-badge.svg
BADGE-Beta: https://img.shields.io/npm/v/iobroker.node-red.svg?color=red&label=beta
BADGE-Stable: https://iobroker.live/badges/node-red-stable.svg
BADGE-Installed: https://iobroker.live/badges/node-red-installed.svg
---
![Logo](../../admin/node-red.png)

# ioBroker.node-red

## Changelog
### 7.1.3 (2026-12-18)
* (@GermanBluefox) With the projects feature, admin shows the state usages of the flows of the active project

### 7.1.2 (2026-12-11)
* (@GermanBluefox) Contains the changes of 7.1.1, which was not published

### 7.1.1 (2026-12-11)
* (@GermanBluefox) Added an upgrade message for users coming from 6.x (#687)
* (@GermanBluefox) admin shows where the flows use states (message `getStateUsages`)

### 7.1.0 (2026-10-19)
* (@GermanBluefox) The tab in admin runs through the port of admin
* (@GermanBluefox) The port Node-RED really listens on is reported to the registry of used resources of js-controller 8
* (@GermanBluefox) Removed `prepare` script
* (@GermanBluefox) The monaco code editor uses the theme of the selected editor theme
* (@GermanBluefox) Wildcards are allowed in the adapter instance of `ioBroker in` and `ioBroker list` nodes, e.g. `hm-rpc.*.ABC.1.STATE`

### 7.0.2 (2026-08-15)
-   (@GermanBluefox) Allowed to use admin instance with authentication (Admin 7.6.4 is required)
-   (@thiloms) Added an additional memory based context storage (`memoryOnly`)
-   (@thiloms) The file based context storage was renamed from `default` to `file`. Existing data is kept, but nodes with an explicitly selected store must be re-selected in the editor
-   (@GermanBluefox) The adapter backend was rewritten in TypeScript. The sources are now located in `src` and are compiled into `build`
-   (@GermanBluefox) Disabled the node-red notification about a new node-red version, as node-red is updated together with the adapter
-   (@GermanBluefox) Updated node-red to 5

## License

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.