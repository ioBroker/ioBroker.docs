![Logo](admin/electrolux-aeg.png)

# ioBroker.electrolux-aeg

[![NPM version](https://img.shields.io/npm/v/iobroker.electrolux-aeg.svg)](https://www.npmjs.com/package/iobroker.electrolux-aeg)
[![Downloads](https://img.shields.io/npm/dm/iobroker.electrolux-aeg.svg)](https://www.npmjs.com/package/iobroker.electrolux-aeg)
![Number of Installations](https://iobroker.live/badges/electrolux-aeg-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/electrolux-aeg-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.electrolux-aeg.png?downloads=true)](https://nodei.co/npm/iobroker.electrolux-aeg/)

**Tests:** ![Test and Release](https://github.com/TA2k/ioBroker.electrolux-aeg/workflows/Test%20and%20Release/badge.svg)

## electrolux-aeg adapter for ioBroker

Adapter for Electrolux and AEG

Supported appliances are managed through the official [Electrolux](https://www.electrolux.com/) and [AEG](https://www.aeg.com/) connected appliance services.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Login

1. Enter the email and password of the account you use in the Electrolux or AEG app.
2. Under **App name**, pick the app the account belongs to. An Electrolux account does not log in with AEG selected, and the other way round.
3. Click **Test login**. It checks the values on the page without saving and says whether email or password are wrong, the account service refused the login for another reason, or it did not answer. The instance must be running for the button to work.
4. Save. **Connection** next to the button shows whether the instance is connected.

If the login fails at start, the log says what to check. The adapter does not retry a failed first login; restart the instance after fixing the cause.

## Control

electrolux-aeg.0.XXXX.remote

A double oven has the buttons once per cavity, for example `remote.upperOven_START` and `remote.bottomOven_STOPRESET`.

## Settings

electrolux-aeg.0.XXXX.control

Every writable capability the appliance reports becomes a state in this channel: dropdowns for capabilities with a fixed list of values, switches for ON/OFF capabilities, numbers with their allowed range, and buttons for write-only triggers. Capabilities nested in a container are named `container_capability`, for example `userSelections_analogTemperature`. The limits of an oven temperature and the values on offer, such as the temperatures and spin speeds of a washing machine, follow the selected program. `startTime` and `stopTime` are in seconds and empty while none is set; write `-1` or an empty value (`null`) to clear one. Writing a state sends the change to the appliance and the value is mirrored back from the appliance on the next update.

Most appliances only accept commands, including `remote.START`, after remote start was armed on the appliance itself. The adapter cannot switch that on; it logs a warning when the appliance reports remote control as switched off.

Some settings are rejected by the cloud for some models. The write is then logged as a warning and the state falls back to the reported value; use `remote.CustomCommand` to send a raw payload in that case.

## Status

electrolux-aeg.0.XXXX.status

## Live Events

electrolux-aeg.0.XXXX.events

## Derived states

The adapter computes a few convenience states from the raw payload, so scripts do not have to. They live next to the raw values under `electrolux-aeg.0.XXXX.status`:

| State | Meaning |
| --- | --- |
| `running` | A program is in progress. `PAUSED`, `DELAYED_START`, `PREHEATING`, `RINSE_HOLD` and `WRINKLE_GUARD` count as running. |
| `finishTime` | Estimated end of the running program, in milliseconds since the epoch. Empty when no program is running or the appliance reports no remaining time - an oven only does once a cooking duration is set on the appliance; a kitchen timer does not reach the cloud. With a delayed start it includes the wait. Only rewritten when the estimate moves by more than a minute. |
| `cycleFinished` | `true` for the single update in which a program stopped. Trigger on the change to `true`. It does not tell whether the program completed or was aborted by hand: the appliance reports both the same way, so do not use it as "the food is ready". |

A double oven has them once per cavity, for example `status.upperOven_running`.

## System health

From admin 8.4.0 on, the page **Health** in admin also lists what only this adapter knows: settings it cannot start with, a login the cloud refused or a session it no longer accepts (each with what to do), and every appliance the cloud reports as disconnected. A finding disappears as soon as the problem is gone.

## Changelog

### 1.2.0 (2026-12-27)
- Fixed `status.finishTime` for a delayed start: it now includes the wait instead of only the duration of the program.
- Double ovens now have start and stop buttons as well as `running`, `finishTime` and `cycleFinished` for each cavity. The ice maker of a fridge can be switched on and off.
- Target temperatures in Fahrenheit now have the unit °F instead of °C.
- The minimum, maximum and step of an oven temperature now follow the selected program.
- Fixed the settings of washing machines and other appliances that describe them as a path, for example `control.userSelections_analogTemperature`: they are now sent in the form the cloud expects, together with the selected program, and show the value the appliance reports.
- `control.startTime` and `control.stopTime` can now be set to a number of seconds. They only offered the value for "not set" before; write `-1` or `null` to clear them.
- Values and commands an appliance marks as disabled are no longer offered. Their buttons, and settings that could not be sent, are removed on the first start.
- The values on offer, for example temperatures and spin speeds, now follow the selected program.
- The adapter now asks the cloud once more shortly after a program should have ended, so `status.cycleFinished` no longer waits for the next update when the cloud does not report the end.
- The live connection is now checked every five minutes and replaced when it no longer answers.

### 1.1.0 (2026-12-21)
- The page **Health** of admin 8.4.0 and later now shows settings the adapter cannot start with, a failed login or a session the cloud no longer accepts, and appliances that are not connected to the cloud.

### 1.0.1 (2026-12-07)
- A failed login now says what to check instead of "Login failed #1" or "Login failed #2": a wrong email or password or the wrong app, another account problem, or no answer from the account service, each with the restart that follows.
- Added a **Test login** button to the settings page. It checks email, password and the app with the values on the page before saving. The page also shows whether the instance is connected.
- Updated axios to 1.22.0 and ws to 8.23.1.

### 1.0.0 (2026-09-04)

- Breaking: WebSocket updates no longer create a second object tree. Values from `<appliance>.properties.*` now live under `<appliance>.status.*`, and the old tree is deleted on the first start. Update scripts, aliases, VIS and history settings.
- Breaking: `status.finishTime` is a number in milliseconds since the epoch instead of an ISO 8601 string, and `status.timeToEndMinutes` is gone - `status.properties.reported.timeToEnd` carries the remaining time in seconds with a role and a unit.
- Breaking: removed the `status.properties.metadata` tree and the empty `desired` / `metadataDesired` halves of the cloud shadow. The metadata timestamps froze after the first poll; instead every start now stamps the reported values with the moment the appliance changed them.
- Breaking: the enums of the capability document are one JSON list state instead of an empty channel per value, 140 objects on one oven. The empty channels of an older version are removed on the first start.
- Added the derived states `status.running`, `status.finishTime` and `status.cycleFinished`.
- Added a `control` channel with a writable state for every writable capability, so settings no longer have to be sent as a hand written `remote.CustomCommand` payload.
- Well known reported values now carry a role and a unit, so the type detector, VIS and the history adapters can use them.
- The session is kept in the instance data directory and reused after a restart, so a restart no longer needs a new login. The file holds the tokens only, with owner only permissions.
- WebSocket pushes now update the status tree with every derived and control state, not only the `events` channel, and an upgrade the cloud rejects with a 403 refreshes the access token instead of retrying with the dead one. Connect, close and reconnect moved to `debug`, the cloud drops an idle connection every ten minutes.
- Buttons below `remote` are released after the press, `Refresh` in particular stayed pressed for good. Control states the appliance does not report, such as `targetFoodProbeTemperatureC` without a probe, are initialized as empty.
- The network interface commands never become control states - one of them unregisters the appliance from the account - and a command is logged with a warning when the appliance reports remote control as switched off.
- Failures no longer take credentials or the instance with them: a failed request logs neither the Authorization header nor the password, an answer that does not carry what the next step reads is reported instead of ending in a TypeError, the update interval and the appliance brand are validated, and an error while a WebSocket message or a state change is processed is logged instead of ending the adapter process.
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

### 0.0.14 (2026-08-06)

- Button states (`remote.Refresh`, `remote.START`, `remote.STOPRESET`) are now write-only (`read: false`) as required by the ioBroker state role specification.
- Sanitize remote command names coming from the cloud API before using them as object IDs; the raw command name is still sent to the API.
- Redact WebSocket debug logs instead of logging the raw payload.
- Await the logout request during unload and give it a shorter timeout than regular requests.
- Update axios to 1.19.0.

Older changes are documented in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2023-2026 TA2k <tombox2020@gmail.com>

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