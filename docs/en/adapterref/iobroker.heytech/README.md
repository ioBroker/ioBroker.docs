<h1>
    <img alt="" src="admin/heytech.png" width="64"/>
    ioBroker.heytech
</h1>

[![NPM version](http://img.shields.io/npm/v/iobroker.heytech.svg)](https://www.npmjs.com/package/iobroker.heytech)
[![Downloads](https://img.shields.io/npm/dm/iobroker.heytech.svg)](https://www.npmjs.com/package/iobroker.heytech)
[![Dependency Status](https://img.shields.io/david/jey-cee/iobroker.heytech.svg)](https://david-dm.org/jey-cee/iobroker.heytech)
[![Known Vulnerabilities](https://snyk.io/test/github/jey-cee/ioBroker.heytech/badge.svg)](https://snyk.io/test/github/Author/ioBroker.heytech)

[![NPM](https://nodei.co/npm/iobroker.heytech.png?downloads=true)](https://nodei.co/npm/iobroker.heytech/)

**Tests:** Linux/Mac: [![Travis-CI](http://img.shields.io/travis/jey-cee/ioBroker.heytech/master.svg)](https://travis-ci.org/jey-cee/ioBroker.heytech)
Windows: [![AppVeyor](https://ci.appveyor.com/api/projects/status/github/jey-cee/ioBroker.heytech?branch=master&svg=true)](https://ci.appveyor.com/project/jey-cee/ioBroker-heytech/)

## HEYtech adapter for ioBroker

This adapter connects to the HEYtech controller gets automaticly data and can control outputs.

## Manual 

Type in IP, Port and if set the PIN.
Normaly you can leave the "Auto detect" function on. If this does not work you can choose your hardware manual.

## Links
[HEYTech](https://rolladensteuerung.de/index.htm)

## Changelog
### **WORK IN PROGRESS**
- (copilot) Adapter requires node.js >= 22 now
### 1.1.13 (2026-12-04)
* test: cover socket disconnects during HEYtech initialization and queued commands
* fix: recheck socket while draining pending HEYtech commands
* chore(deps): bump follow-redirects from 1.16.1 to 1.16.2
* style: apply Prettier formatting to initialization socket guard
* fix: stop initialization writes when HEYtech socket disconnects

### 1.1.12 (2026-11-03)
* chore(deps-dev): bump fast-uri from 3.1.7 to 3.1.9
* chore(deps-dev): bump proxy-addr from 2.0.7 to 2.0.8
* chore(deps): bump follow-redirects from 1.16.0 to 1.16.1
* chore(deps-dev): bump @grpc/grpc-js from 1.14.3 to 1.14.5
* chore(deps): bump axios from 1.18.1 to 1.20.0

### 1.1.11 (2026-10-03)
* chore(deps-dev): bump immutable from 3.8.3 to 3.8.4
* chore(deps-dev): bump js-yaml from 4.3.1 to 4.3.2

### 1.1.10 (2026-09-03)
* chore(deps-dev): bump browserslist from 4.28.2 to 4.28.8
* chore(deps-dev): bump @humanfs/node from 0.16.7 to 0.16.8
* chore(deps-dev): bump fast-uri from 3.1.5 to 3.1.7
* chore(deps-dev): bump @tsconfig/node22 from 22.0.5 to 22.0.6
* chore(deps-dev): bump @alcalzone/release-script-plugin-license
* chore(deps-dev): bump js-yaml from 4.2.0 to 4.3.1
* chore(deps-dev): bump fast-uri from 3.1.4 to 3.1.5
* chore(deps-dev): bump socket.io-parser from 4.2.6 to 4.2.7

### 1.1.9 (2026-08-03)
* chore(deps-dev): bump engine.io from 6.6.6 to 6.6.9
* chore(deps-dev): bump @iobroker/testing from 5.2.2 to 5.3.0
* chore(deps-dev): bump fast-uri from 3.1.2 to 3.1.4
* chore(deps): bump axios from 1.16.0 to 1.18.1

### 1.1.8 (2026-07-03)
* chore(deps-dev): bump @alcalzone/release-script from 5.2.0 to 5.2.1
* Bump js-yaml from 4.1.1 to 4.2.0
* Bump http-proxy-middleware from 3.0.5 to 3.0.7

### 1.1.7 (2026-06-03)
* Bump @alcalzone/release-script-plugin-iobroker from 5.1.2 to 5.2.0
* Bump @alcalzone/release-script-plugin-license from 5.1.1 to 5.2.0
* Bump @alcalzone/release-script from 5.1.1 to 5.2.0
* Bump @iobroker/eslint-config from 2.2.0 to 2.3.4
* Bump @alcalzone/release-script-plugin-manual-review from 5.1.1 to 5.2.0
* Bump protobufjs from 7.5.5 to 7.5.8
* Bump @protobufjs/utf8 from 1.1.0 to 1.1.1
* Bump fast-uri from 3.1.0 to 3.1.2
* Bump axios from 1.15.0 to 1.16.0
* Update from template: S6020-addChangelogOld
* Update from template: X0000-dropNode20
* Update from template: W8917-dependabot-addIgnoreTypesNode

### 1.1.6 (2026-05-03)
* Bump typescript from 6.0.2 to 6.0.3
* Bump @types/node from 25.5.0 to 25.6.0
* Bump protobufjs from 7.5.4 to 7.5.5
* Bump follow-redirects from 1.15.11 to 1.16.0
* Bump axios from 1.14.0 to 1.15.0
* Update from template: X0000-updateNodeJsAtTestAndRelease

### 1.1.5 (2026-04-03)
* Bump lodash from 4.17.23 to 4.18.1

### 1.1.4 (2026-04-02)
* (jey-cee) fix some issues found by adapter checker

### 1.1.3 (2026-03-31)
* (jey-cee) automate release

### 1.1.2 (2026-03-31)
* (jey-cee) fix linting errors

### 1.1.1 (2026-03-31)
* (jey-cee) update dependencies
* (jey-cee) update testing
* (jey-cee) fix repochecker issues

### 1.1.0 (2024-09-30)
* (Jey Cee) Delete group objects if the group was removed from configuration
* (Jey Cee) Migrate configuration to JSON Config
* (Jey Cee) Update dependencies
* (Jey Cee) Fix issues found by adapter checker

### 0.2.4 / 0.2.5 / 1.0.0 / 1.0.1
* back to original & updated telnet-rxjs dependency

### 0.2.3 
* brigthness fixes (dot instead of comma) and less state updates

### 0.2.2 
* Telnet Dependency Update für aktuellere Node Versionen

### 0.2.1 
* Minor Bugfix actual brightness

### 0.2.0 
* Update Version

### 0.1.9
* (AnsgarSchulte) Support of Controller Version 1.014p of HEYtech RS874LL

### 0.1.8 
* (AnsgarSchulte) Support of Controller Version 8.027o

### 0.1.7
* (AnsgarSchulte) Set percentage shutter opening above 'percent' state. Definition of shutter groups in order to switch whole rooms at once

### 0.1.6
* (AnsgarSchulte) Bugfixes for stable setStates and shutter detection

### 0.1.5
* telnet connection will automaticly reconnect on refresh intervall to check weather and shutter status

### 0.1.4
* update lux calculation (Thanks to stefan)

### 0.1.3
* update calculation for brightness

### 0.1.2
* added LUX calculation

### 0.1.1
* added travis file

### 0.1.0
* ready for beta test

### 0.0.1
* (Author) initial release

## License
MIT License

Copyright (c) 2019-2026 Jey Cee <jey-cee@live.com>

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