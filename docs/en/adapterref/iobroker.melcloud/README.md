![Logo](admin/melcloud.png)

_Icon made by [Freepik](https://www.flaticon.com/authors/freepik) from [www.flaticon.com](https://www.flaticon.com/")_

# ioBroker.melcloud

[![NPM version](http://img.shields.io/npm/v/iobroker.melcloud.svg)](https://www.npmjs.com/package/iobroker.melcloud)
[![Downloads](https://img.shields.io/npm/dm/iobroker.melcloud.svg)](https://www.npmjs.com/package/iobroker.melcloud)
![Number of Installations (latest)](http://iobroker.live/badges/melcloud-installed.svg)
![Number of Installations (stable)](http://iobroker.live/badges/melcloud-stable.svg)
[![Known Vulnerabilities](https://snyk.io/test/github/Black-Thunder/ioBroker.melcloud/badge.svg)](https://snyk.io/test/github/Black-Thunder/ioBroker.melcloud)

[![NPM](https://nodei.co/npm/iobroker.melcloud.png?downloads=true)](https://nodei.co/npm/iobroker.melcloud/)

[![Test and Release](https://github.com/Black-Thunder/ioBroker.melcloud/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/Black-Thunder/ioBroker.melcloud/actions/workflows/test-and-release.yml) [![Reviewdog](https://github.com/Black-Thunder/ioBroker.melcloud/actions/workflows/code-quality.yml/badge.svg)](https://github.com/Black-Thunder/ioBroker.melcloud/actions/workflows/code-quality.yml)

## melcloud adapter for ioBroker

This adapter integrates Mitsubishi Electric devices via MELCloud (https://www.melcloud.com/) into ioBroker.

Documentation:

- [English description](https://github.com/Black-Thunder/ioBroker.melcloud/tree/master/docs/en/melcloud.md)
- [Deutsche Beschreibung](https://github.com/Black-Thunder/ioBroker.melcloud/tree/master/docs/de/melcloud.md)

Discussion:

- [ioBroker Forum](https://forum.iobroker.net/topic/40705/)

## System health

On compatible Admin versions, **System health** requests `getHealth` from each running instance.
The adapter answers from local information without contacting MELCloud. It returns an empty list when there are no findings.

| Check                     | What to do                                                                                            |
| ------------------------- | ----------------------------------------------------------------------------------------------------- |
| `credentialsUnavailable`  | Select a valid credential or supply the missing email and password in the instance settings.          |
| `loginRejected`           | MELCloud rejected the login. Correct the credentials and restart the instance.                        |
| `accountLocked`           | Check saved credentials and wait for the account lockout to end before trying again.                  |
| `rateLimited`             | MELCloud is limiting requests. Increase the polling interval and check scripts for frequent commands. |
| `sessionFailed`           | Session setup or renewal keeps failing. Check internet access and try signing in to the MELCloud app. |
| `deviceRefreshFailed`     | Device updates keep failing. Check your devices in the MELCloud app and inspect the adapter log.      |
| `tlsVerificationDisabled` | Disable “Ignore SSL errors”. Check the system clock and trusted certificates if needed.               |

Session and device refresh warnings appear after three consecutive failures. Admin already monitors connection and device availability.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->

### 4.1.0 (2026-12-26)

- (Black-Thunder) Added `getHealth` for MELCloud account, polling and TLS issues in Admin's system health check.
- (Black-Thunder) Isolate commands and credential subscriptions when MELCloud instances share a compact-mode process.
- (Black-Thunder) Retry transient login and polling failures with increasing delays, honor MELCloud rate limits and cancel pending requests on shutdown.
- (Black-Thunder) Acknowledge repeated controls, restore the last known device value on command failure and reset report buttons after each request.
- (Black-Thunder) Removed session keys, request and response bodies, personal names and raw errors from adapter logs.
- (Black-Thunder) Keep device objects until a device is missing from three consecutive valid, non-empty MELCloud inventories. Only remove the exact device and its children.

### 4.0.1 (2026-12-10)

- (Black-Thunder) Added a deviceUnreachable state for ioBroker device detection while retaining deviceOnline for existing scripts and visualizations.

### 4.0.0 (2026-08-26)

- (Black-Thunder) Adapter requires node.js >= 22, js-controller >=7.2.2 and admin >=7.9.0 now
- (Black-Thunder) Support for the central ioBroker credentials store was added, while legacy username/password configuration remains supported for backwards compatibility

### 3.0.4 (2026-04-10)

- (Black-Thunder) Retry and queue handling was added when device information is missing

### 3.0.3 (2026-01-21)

- (Black-Thunder) Setting ATW device zone operation modes was fixed
- (Black-Thunder) Dependencies were updated

## License

MIT License

Copyright (c) 2025-2026 Black-Thunder <glwars@aol.de>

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