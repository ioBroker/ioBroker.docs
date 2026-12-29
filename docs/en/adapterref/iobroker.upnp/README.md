---
chapters: {"pages":{"en/adapterref/iobroker.upnp/README.md":{"title":{"en":"ioBroker.upnp"},"content":"en/adapterref/iobroker.upnp/README.md"},"en/adapterref/iobroker.upnp/doc/en/DOCUMENTATION.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.upnp/doc/en/DOCUMENTATION.md"}}}
---
![Logo](admin/upnp-discovery.png)
# ioBroker.upnp

![Number of Installations](http://iobroker.live/badges/upnp-installed.svg) ![Number of Installations](http://iobroker.live/badges/upnp-stable.svg) ![Logo](http://img.shields.io/npm/v/iobroker.upnp.svg) ![Image](https://travis-ci.org/Jey-Cee/ioBroker.upnp.svg?branch=master)
	 
[German documentation](https://github.com/Jey-Cee/ioBroker.upnp/blob/master/doc/de/DOCUMENTATION.md) 

[English documentation](/#/docs/adapterref/iobroker.upnp/doc/en/DOCUMENTATION.md)

This adapter helps users discover and control UPnP-compatible devices in their network, making it easier to integrate media players and other smart devices into ioBroker. It provides convenient access to device information and basic control functions from a central place.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
- (Skeletor-ai) Fix: create the missing parent folder objects above the device objects (E3009, Admin "missing parents") [#439]
- (copilot) Adapter requires node.js >= 22 now
- (Skeletor-ai) Fix: the SSDP server was not stopped on unload (it was out of scope, so unload threw before cleaning up the alive/SID states)
- (Skeletor-ai) Use adapter timers instead of plain setTimeout/setInterval in main.js
- (Skeletor-ai) Fix jsonCustom schema errors, add missing Ukrainian translation file name, add tsconfig for type checking
- (Skeletor-ai) Test on Node.js 26 and Windows, use pull_request for the Dependabot auto-merge workflow
- (Skeletor-ai) Reduce common.news to the 7 latest entries
- (Skeletor-ai) Updated dependencies (@iobroker/testing 6, node-ssdp 6)
### 1.1.16 (2026-11-03)
* chore(deps): bump follow-redirects from 1.16.1 to 1.16.2
* chore(deps-dev): bump @types/node from 25.9.8 to 25.9.9
* chore(deps-dev): bump fast-uri from 3.1.7 to 3.1.9
* chore(deps): bump follow-redirects from 1.16.0 to 1.16.1
* chore(deps-dev): bump proxy-addr from 2.0.7 to 2.0.8

### 1.1.15 (2026-10-03)
* chore(deps-dev): bump brace-expansion from 1.1.18 to 1.1.21
* chore(deps-dev): bump @grpc/grpc-js from 1.14.3 to 1.14.5
* chore(deps): bump axios from 1.18.1 to 1.20.0
* chore(deps-dev): bump @types/node from 25.9.5 to 25.9.8
* chore(deps-dev): bump immutable from 3.8.3 to 3.8.4
* chore(deps-dev): bump js-yaml from 4.3.1 to 4.3.2

### 1.1.14 (2026-09-03)
* chore(deps-dev): bump @humanfs/node from 0.16.7 to 0.16.8
* chore(deps-dev): bump browserslist from 4.28.4 to 4.28.8
* chore(deps-dev): bump fast-uri from 3.1.5 to 3.1.7
* chore(deps-dev): bump @iobroker/testing from 5.2.2 to 5.3.0
* chore(deps-dev): bump @types/node from 25.9.4 to 25.9.5
* chore(deps-dev): bump @alcalzone/release-script-plugin-license
* chore(deps-dev): bump @tsconfig/node22 from 22.0.5 to 22.0.6
* chore(deps): bump @xmldom/xmldom from 0.9.10 to 0.9.12
* chore(deps-dev): bump brace-expansion from 1.1.13 to 1.1.18
* chore(deps-dev): bump engine.io from 6.6.6 to 6.6.9
* chore(deps-dev): bump js-yaml from 4.2.0 to 4.3.1
* chore(deps-dev): bump fast-uri from 3.1.4 to 3.1.5
* chore(deps-dev): bump socket.io-parser from 4.2.6 to 4.2.7

### 1.1.13 (2026-08-03)
* chore(deps-dev): bump fast-uri from 3.1.2 to 3.1.4
* chore(deps): bump axios from 1.16.0 to 1.18.1

### 1.1.12 (2026-07-03)
* chore(deps-dev): bump @alcalzone/release-script from 5.1.1 to 5.2.1
* chore(deps-dev): bump @alcalzone/release-script-plugin-license
* chore(deps-dev): bump @alcalzone/release-script-plugin-iobroker
* chore(deps-dev): bump @alcalzone/release-script-plugin-manual-review
* chore(deps-dev): bump @iobroker/eslint-config from 2.2.0 to 2.3.4
* chore(deps-dev): bump @types/node from 25.6.0 to 25.9.4
* chore(deps-dev): bump js-yaml from 4.1.1 to 4.2.0
* chore(deps-dev): bump http-proxy-middleware from 3.0.5 to 3.0.7

### 1.1.11 (2026-06-03)
* chore(deps-dev): bump protobufjs from 7.5.5 to 7.5.8
* chore(deps-dev): bump @protobufjs/utf8 from 1.1.0 to 1.1.1
* chore(deps): bump fast-xml-builder from 1.1.5 to 1.2.0
* chore(deps-dev): bump fast-uri from 3.1.0 to 3.1.2
* chore(deps): bump fast-xml-parser from 5.7.1 to 5.7.2
* chore(deps): bump axios from 1.15.0 to 1.16.0
* Update from template: S6020-addChangelogOld
* Update from template: X0000-dropNode20
* Update from template: W8917-dependabot-addIgnoreTypesNode
* chore(deps): bump fast-xml-parser from 5.5.9 to 5.7.1

### 1.1.10 (2026-05-03)
* chore(deps-dev): bump typescript from 6.0.2 to 6.0.3
* chore(deps-dev): bump @types/node from 25.5.0 to 25.6.0
* chore(deps): bump @xmldom/xmldom from 0.9.9 to 0.9.10
* chore(deps-dev): bump protobufjs from 7.5.4 to 7.5.5
* chore(deps): bump follow-redirects from 1.15.11 to 1.16.0
* chore(deps): bump axios from 1.14.0 to 1.15.0
* Update from template: X0000-updateNodeJsAtTestAndRelease

### 1.1.9 (2026-04-04)
* fix: remove unused envelope variable (lint)
* fix: SOAP envelope operator-precedence bug in createMessage()

### 1.1.8 (2026-04-03)
* chore(deps): bump lodash from 4.17.23 to 4.18.1

### 1.1.7 (2026-04-02)
* Split documentation into separate files for German and English

### 1.1.6 (2026-04-02)
* Split documentation into separate files for German and English

### 1.1.5 (2026-04-01)
* fix lint issues

### 1.1.4 (2026-04-01)
* fix TypeError: Cannot read properties of undefined (reading 'deviceList')

### 1.1.3 (2026-04-01)
* fix TypeError: Cannot read properties of undefined (reading 'deviceList')

### 1.1.2 (2026-04-01)
* fix admin pinned to version 7.6.20

### 1.1.1 (2026-03-31)
* (iobroker-bot) Adapter requires node.js >= 20 now.
* (Jey Cee) Update dependencies
* (Jey Cee) GH actions
* (Jey Cee) replace packet xml2js, request and ip

### 1.1.0 (2024-09-30)
* (Jey Cee) Migrate config to JSONConfig 
* (Jey Cee) Fix issues found by adapter checker
* (Jey Cee) Use default test and release action

### 1.0.21 (2022-02-27)
* small fixes

### 1.0.20 (2021-12-04)
* (foxriver76) ensure compatibility with future controller versions
__requires controller v3.3.0__

### 1.0.19 (2021-05-28)
* (bluefox) added support for Admin5

### 1.0.17 (2021-02-21)
* (jey-cee) fix warning messages with js-controller 3.2.x [Github issue #63](https://github.com/iobroker-community-adapters/ioBroker.upnp/issues/63)

### 1.0.16 (2020-04-27)
* (jey-cee) fixes for js-controller 3

### 1.0.15 (2019-08-27)
* (jey-cee) make control of devices work again (including player controls)

### 1.0.14 (2019-08-04)
* (bluefox) Tried to fix error with player

### 1.0.11 (2019-03-07)
* (bluefox) Invalid characters in XML will be replaced

### 1.0.7 (2019-03-01)
Breaking change: naming was changed and command to poll has another name - "request"
* (bluefox) refactoring
* (bluefox) scheduling per action configurable from admin

### 0.3.9
* fix auto discover

### 0.3.8
* (jey-cee) changes for object name's
* (jey-cee) fix for empty USN
* (jey-cee) added simple media player controls

### 0.3.7
* (jey-cee) fixed auto discover

### 0.3.6
*(jey-cee) fixed problem with settings

### 0.3.5
* (jey-cee) added option in settings for disable auto discover

### 0.3.4
* (jey-cee) added Travis-CI Tests

### 0.3.3
* (jey-cee) try to fix bug that cause to crash the adapter when sending actions
* (jey-cee) added unsubscribe on subscription error
* (jey-cee) added sync between Arguments and the related State Variable
* (jey-cee) fixed bug when sending an action and there comes no answer

### 0.3.2
* (jey-cee) updated version number from 0.2.4 to 0.3.2

### 0.3.0
* (jey-cee) added native Argument_No for object type argument
* (jey-cee) changed state update handling for event messages, fix for A_ARG_TYPE states
* (jey-cee) added possibility for controling UPnP devices

### 0.2.4
* (jey-cee) updated npm package node-upnp-subscriptions to resolve max handler problem
* (jey-cee) added support for 2nd stage deviceList
* (jey-cee) bugfix: iobroker stops while updating a lot of objects
* (jey-cee) added handling for initial messages from devices

### 0.2.3
* (jey-cee) fixed Dead message handler
* (jey-cee) added Subscription to service (only event message handling)
* (jey-cee) when adapter stops Alive state is set to false and sid(subscription id) is cleared

### 0.2.2
* (jey-cee) added listener for Alive/Dead messages from devices
* (jey-cee) if new devices joining the network they will added automatically
* (jey-cee) replace whitespace chars in device id's on creation, because objects and sub-object with whitespace chars wasn't usable

### 0.2.1
* (jey-cee) bug fixing: corrected creation of native's and smaller Bugs

### 0.2.0
* (jey-cee) getting all xml data from UPnP devices

### 0.1.0
* (jey-cee) initial release

## License
The MIT License (MIT)

Copyright (c) 2016-2026 Jey Cee <iobroker@all-smart.net>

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