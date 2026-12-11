![Logo](admin/netatmo.png)

# ioBroker.netatmo

[![NPM version](https://img.shields.io/npm/v/iobroker.netatmo.svg)](https://www.npmjs.com/package/iobroker.netatmo)
[![Downloads](https://img.shields.io/npm/dm/iobroker.netatmo.svg)](https://www.npmjs.com/package/iobroker.netatmo)
![Number of Installations](https://iobroker.live/badges/netatmo-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/netatmo-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.netatmo.png?downloads=true)](https://nodei.co/npm/iobroker.netatmo/)

**Tests:** [![Test and Release](https://github.com/PArns/ioBroker.netatmo/actions/workflows/test-and-release.yml/badge.svg?branch=master)](https://github.com/PArns/ioBroker.netatmo/actions/workflows/test-and-release.yml?query=branch%3Amaster)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## What does this adapter do?

The adapter brings your Netatmo devices into ioBroker. You see their values (e.g. temperature, rain, doorbell ring) as states and can use them in scripts and visualizations. Some devices can also be controlled (e.g. camera on/off, roller shutters).

| Product | What you get | Own access data needed? |
|---|---|---|
| Weather station with its modules (outdoor, rain, wind, indoor) | measurements, min/max, trends, battery | no |
| Healthy Home Coach | air quality, CO2, humidity, noise | no |
| Cameras (Welcome, Presence) and door/window sensors | status, events, persons at home, camera on/off, live stream | recommended (live stream only with) |
| iDiamant / Bubendorff roller shutters | position, open/close/stop | no |
| Smart Video Doorbell | ring, calls, events | yes |
| Smart Smoke Alarm, Smart Carbon Monoxide Alarm | status, alarms | yes |

Thermostats and valves (Netatmo Energy) are not part of this adapter.

## What you need

* A Netatmo account with your devices.
* Recommended: **own access data** for the Netatmo interface (free, takes about 2 minutes, see step 2 below). Netatmo calls this an "app", but it is not the Netatmo app on your phone or tablet. Without own access data, the adapter uses access data shared by all ioBroker users: cameras and roller shutters are then updated only every 20 minutes; doorbell, smoke and CO alarms and the camera live stream need own access data.
* Only for instant messages from cameras, doorbell, smoke and CO alarm: the ioBroker [iot adapter](https://github.com/ioBroker/ioBroker.iot) with an ioBroker Pro account (Assistant or Remote license). Without it, these devices are still updated, just every few minutes instead of immediately.

## Setup in 3 steps

Open the settings of the adapter instance.

1. **Choose your products** in the tab "Devices & login".
2. **Own access data** (recommended):
   * Click "Create Netatmo app" and log in with your Netatmo account. This creates free access data on the Netatmo developer site https://dev.netatmo.com, nothing is installed on your phone.
   * Fill in the form (e.g. name "ioBroker" and a short description) and save.
   * Copy the "client ID" and "client secret" of the new app into the two fields of the adapter settings.
3. **Log in**: click "Log in with Netatmo", log in and allow access. The adapter saves the login and restarts. If no window opens, allow popups for the ioBroker admin page.

Repeat step 3 whenever you change the products or the access data, otherwise some data may be missing.

If you use cameras, doorbell or alarms and have the iot adapter: select your iot instance in the tab "Realtime events".

In the tab "Advanced" you see how many requests the adapter sent to Netatmo in the last hour and how often it currently updates your devices, see [How often is data updated?](#how-often-is-data-updated). The elevation for the dew point calculation is taken from Netatmo and shown there; tick "Enter elevation manually" only if it is wrong.

## Using the data

You find all data in the objects tab under `netatmo.0`, sorted by home and device.

* `netatmo.0.info.connection` shows whether the connection to Netatmo works.
* Each device shows its status in the folder `info`, see [Device status](#device-status).
* **Doorbell:** `ring` becomes `true` when somebody rings (also when nobody answers) and goes back to `false` after 60 seconds. `incoming_call`, `missed_call` and `accepted_call` show time and snapshot picture of the last call. Netatmo sends these messages with a delay of a few seconds up to about 2 minutes, and it does not always report an answered call.
* **Cameras:** each known person has `atHome` (`true` when at home) and `last_seen`; when a camera sees a known person, `atHome` changes immediately (with the iot adapter). The last event of each camera is in `LastEventData.<camera>`: `type` 1 = human, 2 = animal, 3 = vehicle, 4 = big movement and 5 = small movement of a door/window sensor, 6 = door/window opened, 7 = siren.
* **Pictures:** the links in `snapshot_url` and `vignette_url` (doorbell and cameras) are only valid for a few hours, Netatmo sets this time. That is why the adapter stores the picture of every ring and camera event right away, see [Stored pictures](#stored-pictures).
* **Smoke and CO alarm:** the latest alarms are also taken over with every update, so they show up without the iot adapter too, just a few minutes later.
* **Roller shutters:** set `targetPosition` (0–100 %, `-1` = stop, `-2` = jalousie mode for shutters with tiltable slats) or use the buttons `open`, `close` and `stop`. Netatmo does not report position changes made with the remote or the Netatmo app immediately; they show up with the next update.

### How often is data updated?

From March 1, 2027, Netatmo allows only 100 requests per user and hour (before: 500). The adapter therefore plans the updates itself, there is nothing to set:

| Devices | How often |
|---|---|
| Weather station, Home Coach | every 10 minutes, right after the device has sent new values to Netatmo (it does so about every 10 minutes, more frequent requests would not return newer values) |
| Cameras, doorbell, smoke/CO alarms, shutters | as often as the remaining requests allow: at most every 5 minutes with own access data; without own access data cameras and shutters every 20 minutes |

The adapter counts every request, including switching (e.g. shutters, camera monitoring), logins and restarts, and uses at most 85 of the 100 requests per hour. When you switch a lot, it automatically updates less often (at the latest every 30 or 60 minutes) and faster again afterwards. If Netatmo still reports the limit (e.g. because other programs use the same Netatmo account), the adapter uses fewer requests for the next 24 hours.

Doorbell rings, persons and alarms are not affected when you use the iot adapter: they arrive immediately as realtime events.

The current values are in the states `info.requests.lastHour` (requests in the last hour), `info.requests.limit` (at most used by the adapter) and `info.requests.plan` (current update intervals).

### Stored pictures

For the doorbell and the cameras, the adapter downloads the picture of each ring and camera event and keeps it in the ioBroker files. In the folder `pictures` of the device you find:

* `last`: link to the newest picture of this device
* one state per event type (for example `incoming_call`, `missed_call`, `human`, `animal`, `vehicle`): link to the newest picture of this type
* `<type>_list` (only when more than one picture is kept): list of the stored pictures with time and link

The links start with `/netatmo.0/…` and can be used directly in vis and vis-2 (image widget). In the browser they open with the web adapter, for example `http://<ioBroker>:8082/netatmo.0/…`.

In the configuration (tab "Realtime events") you set how many pictures are kept per device and event type: 1 = only the newest (default), up to 50, 0 = do not store pictures. The oldest pictures are deleted automatically. Many pictures need space in the ioBroker files and in the backup.

The button "Delete stored pictures" in the same tab removes all pictures of the instance at once, for example to free space.

### Device status

Each device has a folder `info` with the values Netatmo provides for this device type:

| State | Meaning |
|---|---|
| `info.reachable` | `false` when the device cannot be reached, e.g. without WiFi or radio connection |
| `info.error` | error reported by Netatmo (cameras, doorbell, alarms, shutters), empty if ok |
| `info.wifi_strength`, `info.rf_strength` | signal strength (lower is better) |
| `info.wifi_status`, `info.rf_status` | signal as text: `good`, `average` or `bad` (weather station, Home Coach) |
| `info.battery`, `info.battery_level`, `info.battery_state` | battery in %, voltage in mV, battery state |
| `info.firmware` | firmware version |

A device going offline or coming back is also written to the log.

### Mark persons as away or home (cameras)

For example for an alarm system, in a script:

```javascript
// all persons of all homes away
sendTo('netatmo.0', 'setAway');
// all persons of one home away
sendTo('netatmo.0', 'setAway', { homeId: '1234567890abcdefg' });
// only certain persons away
sendTo('netatmo.0', 'setAway', { homeId: '1234567890abcdefg', personsId: ['123123123123123'] });
// same parameters to mark persons as home
sendTo('netatmo.0', 'setHome', { homeId: '1234567890abcdefg' });
```

The `homeId` is the name of the top folder of your home in the objects tab, the person IDs are in the folder of the known persons.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 4.6.0 (2026-12-09)
* (@Schimi1983) Maintenance: release builds no longer wait for a macOS test runner
* (@Schimi1983) The adapter runs in compact mode again: each instance keeps its own data, so several instances can share one process (#313)
* (@Schimi1983) The adapter is now written in TypeScript. Objects, states and settings stay the same; nothing to do after the update
* (@Schimi1983) Home Coach without location data, shutters/CO alarms without rooms and realtime events without device ID no longer stop the update with an error
* (@Schimi1983) Cameras: errors of `setAway`/`setHome` (sendTo) are now returned to the script instead of no answer
* (@Schimi1983) The message after deleting the stored pictures is shown in German on German systems
* (@Schimi1983) Dependencies `moment` and `dewpoint` removed (dew point calculated by the adapter itself, same formula)

### 4.5.0 (2026-12-09)
* (@Schimi1983) Doorbell and cameras: the picture of each ring and camera event is stored in the ioBroker files (links from Netatmo expire after a few hours); number of pictures per device and event type adjustable, links in the folder `pictures` of the device (#312)
* (@Schimi1983) Outdoor cameras (Presence): the sub-events of the event history (`Presence.event-*`) are filled again from the current Netatmo answer, with time, message and picture links per sub-event; the camera of an event is stored again (#178)

### 4.4.1 (2026-12-03)
* (@Schimi1983) README: test badge shows the master branch, translation badge removed (the adapter is not translated on Weblate)
* (@Schimi1983) README: picture links of doorbell and cameras are only valid for a few hours
* (@Schimi1983) The adapter no longer runs in compact mode: the start in compact mode failed, the instance ran twice and restarted about every 30 seconds with a new login each time (#313)
* (@Schimi1983) Tests run on macOS again (Node.js 24), a failing test no longer cancels the others

### 4.4.0 (2026-12-02)
* (@Schimi1983) Weather station and Home Coach: the update is timed about one minute after the device has sent new values to Netatmo. Before, the values could be up to 10 minutes old when they were fetched; the number of requests stays the same
* (@Schimi1983) `info.requests.limit` was shown with the quality "initial value" (orange in the objects tab) when the limit equals the default of 85

### 4.3.1 (2026-12-02)
* (@Schimi1983) Netatmo library uses only the timers of the adapter; README links the older changelog

Older changes: CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2016-2026 Patrick Arns <iobroker@patrick-arns.de>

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