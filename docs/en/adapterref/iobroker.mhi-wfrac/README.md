---
chapters: {"pages":{"en/adapterref/iobroker.mhi-wfrac/README.md":{"title":{"en":"ioBroker.mhi-wfrac"},"content":"en/adapterref/iobroker.mhi-wfrac/README.md"},"en/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md":{"title":{"en":"Local WF-RAC simulator"},"content":"en/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md"}}}
---
![Logo](admin/mhi-wfrac.png)
# ioBroker.mhi-wfrac

[![NPM version](https://img.shields.io/npm/v/iobroker.mhi-wfrac.svg)](https://www.npmjs.com/package/iobroker.mhi-wfrac)
[![Downloads](https://img.shields.io/npm/dm/iobroker.mhi-wfrac.svg)](https://www.npmjs.com/package/iobroker.mhi-wfrac)
![Number of Installations](https://iobroker.live/badges/mhi-wfrac-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/mhi-wfrac-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.mhi-wfrac.png?downloads=true)](https://nodei.co/npm/iobroker.mhi-wfrac/)

**Tests:** ![Test and Release](https://github.com/hacki11/ioBroker.mhi-wfrac/workflows/Test%20and%20Release/badge.svg)

## mhi-wfrac adapter for ioBroker

Mitsubishi Heavy Industries Air Conditioners with WLAN Adapter WF-RAC

This Adapter integrates WF-RAC (Wifi) equipped Mitsubishi Heavy Industries Air Conditioners in ioBroker.

The code is based on 
- https://github.com/wolkeSoftware/ioBroker.woso_mitsu_aircon_rac
- https://github.com/W0w3/ioBroker.mhi_aircon 
- https://github.com/jeatheak/Mitsubishi-WF-RAC-Integration
- https://github.com/mcheijink/WF-RAC

Thank you very much for your work - It really helped me a lot.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.4.1 (2026-12-17)
- (hacki11) Fix adapter checker findings

### 2.4.0 (2026-12-13)
- (hacki11) Use one shared connection queue per device with a one-second gap between requests
- (hacki11) Increase the request timeout to 20 seconds to allow slow or busy devices to respond
- (hacki11) Add a WF-RAC simulator with multiple device and firmware profiles, offline scenarios, and error injection
- (hacki11) Maintenance (Adapter requirements & dependency updates)
- (hacki11) Add an inverted `unreachable` state with role `indicator.maintenance.unreach`, keeping `online` for compatibility
- (Helmut21, hacki11) Add account API V2 support for November 2026 firmware: WF-RAC 010/142, WF-RAC-HTTPS 033/222, and WCBN4612L 054/999 (wireless/MCU versions) based on the ([reference](https://github.com/blues-sechseck/Mitsubishi-WF-RAC-Integration/blob/main/docs/wf-rac-module-reference.md#account-management-v2-firmware-from-november-2026)).
- (hacki11) Automatically select the account API version and re-register when a firmware update changes it during runtime
- (Diet1976, hacki11) Fix: the configured retries (axios-retry) never happened - a single failed request set the device offline (#34)
- (Diet1976, hacki11) Fix: devices unreachable at adapter start are registered later instead of missing until a restart
- (Diet1976, hacki11) Fix: no unhandled rejection when a state of an unregistered device is written
- (Diet1976, hacki11) Fix: an error while writing ioBroker states no longer marks the device offline
- (Diet1976, hacki11) Fix: requests to one device are sent one after another (the module handles only one connection)

### 2.3.0 (2026-07-07)
- (copilot) Adapter requires node.js >= 22 now
- (hacki11) Add support for WF-RAC firmware v200
- (hacki11) Maintenance work for repo checker warnings and project housekeeping

### 2.2.0 (2026-02-28)
* (hacki11) Update dependencies
* (hacki11) Update minimum node version
* (hacki11) Fix ioBroker issues

### 2.1.7 (2025-05-17)
* (hacki11) Set `online` to false on adapter shutdown

## Development

### Local WF-RAC simulator

The devcontainer automatically starts three simulator containers alongside ioBroker.
Their dashboards appear in VS Code's **Ports** tab with the labels below.

| Device address in ioBroker | Initial firmware (wireless/MCU) | Dashboard / Ports label |
| --- | --- | --- |
| `wfrac-legacy` | WF-RAC 010/131, API V1 | [localhost:8181](http://localhost:8181) / `wfrac-legacy` |
| `wfrac-v2` | WF-RAC-HTTPS 033/222, API V2 | [localhost:8182](http://localhost:8182) / `wfrac-v2` |
| `wfrac-zt` | WCBN4612L 054/999, API V2 | [localhost:8183](http://localhost:8183) / `wfrac-zt` |

The development setup adds these addresses to the adapter configuration. ioBroker
communicates with each simulated device on port **51443**, using HTTP or HTTPS
according to its firmware profile. The separate dashboard/control server remains
available even when the simulated device is offline.

`npm run simulator` runs the **same simulator as one standalone Node.js process**,
with HTTPS on `127.0.0.1:51443` and its dashboard on `http://127.0.0.1:8080` by default.
It is an alternative to Docker; you do not need to run it when using the three
devcontainer simulators.

```sh
npm run test:js                     # Fast unit tests
npm run test:simulator              # Simulator tests
npm run test:integration:simulator  # Adapter tests against the simulator, plus simulator tests
```
The simulator is excluded from the published adapter package.
See the [simulator guide](/#/docs/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md) for standalone configuration,
manual Docker commands, control API examples, and implementation limits.

## License
MIT License

Copyright (c) 2025-2026 hacki11  
Copyright (c) 2023 W0w3  
Copyright (c) 2023 wolkeSoftware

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