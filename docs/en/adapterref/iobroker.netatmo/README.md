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

The adapter brings your [Netatmo](https://www.netatmo.com) devices into ioBroker. You see their values (e.g. temperature, rain, doorbell ring) as states and can use them in scripts and visualizations. Some devices can also be controlled (e.g. camera on/off, roller shutters).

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
* **Doorbell:** `ring` becomes `true` when somebody rings (also when nobody answers) and goes back to `false` after 60 seconds. `incomingCall`, `missedCall` and `acceptedCall` show time and snapshot picture of the last call. Netatmo sends these messages with a delay of a few seconds up to about 2 minutes, and it does not always report an answered call.
* **Cameras:** each known person has `atHome` (`true` when at home) and `lastSeen`; when a camera sees a known person, `atHome` changes immediately (with the iot adapter). The last event of each camera is in `lastEventData.<camera>`: `type` 1 = human, 2 = animal, 3 = vehicle, 4 = big movement and 5 = small movement of a door/window sensor, 6 = door/window opened, 7 = siren.
* **Pictures:** the links in `snapshotUrl` and `vignetteUrl` (doorbell and cameras) are only valid for a few hours, Netatmo sets this time. That is why the adapter stores the picture of every ring and camera event right away, see [Stored pictures](#stored-pictures).
* **Smoke and CO alarm:** the latest alarms are also taken over with every update, so they show up without the iot adapter too, just a few minutes later.
* **Roller shutters:** set `targetPosition` (0–100 %, `-1` = stop, `-2` = jalousie mode for shutters with tiltable slats) or use the buttons `open`, `close` and `stop` (only `true` moves the shutter, `false` does nothing). Netatmo does not report position changes made with the remote or the Netatmo app immediately; they show up with the next update.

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
* one state per event type (for example `incomingCall`, `missedCall`, `human`, `animal`, `vehicle`): link to the newest picture of this type
* `<type>List` (only when more than one picture is kept): list of the stored pictures with time and link

The links start with `/netatmo.0/…` and can be used directly in vis and vis-2 (image widget). In the browser they open with the web adapter, for example `http://<ioBroker>:8082/netatmo.0/…`.

In the configuration (tab "Realtime events") you set how many pictures are kept per device and event type: 1 = only the newest (default), up to 50, 0 = do not store pictures. The oldest pictures are deleted automatically. Many pictures need space in the ioBroker files and in the backup.

The button "Delete stored pictures" in the same tab removes all pictures of the instance at once, for example to free space.

### Device status

Each device has a folder `info` with the values Netatmo provides for this device type:

| State | Meaning |
|---|---|
| `info.reachable` | `false` when the device cannot be reached, e.g. without WiFi or radio connection |
| `info.unreachable` | the opposite of `info.reachable`: `true` when the device is offline (used by vis and the Alexa/Google integration to show the device as unavailable) |
| `info.error` | error reported by Netatmo (cameras, doorbell, alarms, shutters), empty if ok |
| `info.wifiStrength`, `info.rfStrength` | signal strength (lower is better) |
| `info.wifiStatus`, `info.rfStatus` | signal as text: `good`, `average` or `bad` (weather station, Home Coach) |
| `info.battery`, `info.batteryLevel`, `info.batteryState` | battery in %, voltage in mV, battery state |
| `info.firmware` | firmware version |

A device going offline or coming back is also written to the log.

### Update to version 5: new object names

Version 5 cleans up the objects. The adapter does this automatically at the first start, but **scripts, vis views and aliases that use netatmo objects must be adjusted once**.

* **New names:** all names start with a small letter and have no underscores, for example `LastUpdate` → `lastUpdate`, `Temperature.TemperatureMax` → `temperature.temperatureMax`, `incoming_call` → `incomingCall`, `snapshot_url` → `snapshotUrl`. Exceptions: `CO2` → `co2`, `date_setup` → `setupDate`, `Last_fw_Upgrade` → `lastFirmwareUpgrade`. Home and device folders (e.g. `70-ee-50-…`) keep their names.
* **Times are real timestamps:** all times (e.g. `lastUpdate`, `temperatureMaxDate`, `lastEvent`, `setupDate`) are now numbers (milliseconds) instead of text. vis, vis-2 and scripts can format them directly, e.g. `formatDate(getState('netatmo.0.….lastUpdate').val, 'DD.MM.YYYY hh:mm')`.
* **Removed:** `snapshot_id`, `snapshot_key`, `vignette_id`, `vignette_key`, `face_id`, `face_key` and the `…_version` states. They were internal Netatmo keys; use the picture links (`snapshotUrl`, `vignetteUrl`, `faceUrl`) or the [stored pictures](#stored-pictures) instead.
* **History (history, influxdb, sql):** the logging settings and the last value are taken over to the new objects, logging continues there. Values logged before the update stay in the database under the old name.

<details>
<summary>All renamed names</summary>

| Before | Now |
|---|---|
| `AbsoluteHumidity` | `absoluteHumidity` |
| `AbsolutePressure` | `absolutePressure` |
| `accepted_call` | `acceptedCall` |
| `AirQuality` | `airQuality` |
| `alim_status` | `alimStatus` |
| `battery_level` | `batteryLevel` |
| `battery_state` | `batteryState` |
| `battery_status` | `batteryStatus` |
| `Calibrating` | `calibrating` |
| `camera_id` | `cameraId` |
| `co_detected` | `coDetected` |
| `CO2` | `co2` |
| `date_setup` | `setupDate` |
| `detection_chamber_status` | `detectionChamberStatus` |
| `DewPoint` | `dewPoint` |
| `event_id` | `eventId` |
| `Events` | `events` |
| `face_url` | `faceUrl` |
| `GustAngle` | `gustAngle` |
| `GustStrength` | `gustStrength` |
| `HealthIdx` | `healthIdx` |
| `HealthIdxString` | `healthIdxString` |
| `Humidity` | `humidity` |
| `incoming_call` | `incomingCall` |
| `is_arrival` | `isArrival` |
| `Known` | `known` |
| `Last_fw_Upgrade` | `lastFirmwareUpgrade` |
| `last_seen` | `lastSeen` |
| `last_setup` | `lastSetup` |
| `LastEvent` | `lastEvent` |
| `LastEventData` | `lastEventData` |
| `LastEventDeviceId` | `lastEventDeviceId` |
| `LastEventId` | `lastEventId` |
| `LastEventType` | `lastEventType` |
| `LastKnownPersonName` | `lastKnownPersonName` |
| `LastKnownPersonSeen` | `lastKnownPersonSeen` |
| `LastMovementDetected` | `lastMovementDetected` |
| `LastMovementType` | `lastMovementType` |
| `LastPushType` | `lastPushType` |
| `LastUnknownPersonSeen` | `lastUnknownPersonSeen` |
| `LastUpdate` | `lastUpdate` |
| `missed_call` | `missedCall` |
| `module_id` | `moduleId` |
| `Noise` | `noise` |
| `out_of_sight` | `outOfSight` |
| `person_id` | `personId` |
| `Persons` | `persons` |
| `Place` | `place` |
| `Presence` | `presence` |
| `Pressure` | `pressure` |
| `PressureTrend` | `pressureTrend` |
| `Rain` | `rain` |
| `rf_status` | `rfStatus` |
| `rf_strength` | `rfStrength` |
| `sd_status` | `sdStatus` |
| `setup_date` | `setupDate` |
| `snapshot_url` | `snapshotUrl` |
| `sound_test` | `soundTest` |
| `sub_type` | `subType` |
| `sub_type_text` | `subTypeText` |
| `subevent_id` | `subeventId` |
| `SubType` | `subType` |
| `SumRain1` | `sumRain1` |
| `SumRain1Max` | `sumRain1Max` |
| `SumRain1MaxDate` | `sumRain1MaxDate` |
| `SumRain24` | `sumRain24` |
| `SumRain24Max` | `sumRain24Max` |
| `SumRain24MaxDate` | `sumRain24MaxDate` |
| `tag_big_move` | `tagBigMove` |
| `tag_open` | `tagOpen` |
| `tag_small_move` | `tagSmallMove` |
| `Temperature` | `temperature` |
| `TemperatureAbsoluteMax` | `temperatureAbsoluteMax` |
| `TemperatureAbsoluteMaxDate` | `temperatureAbsoluteMaxDate` |
| `TemperatureAbsoluteMin` | `temperatureAbsoluteMin` |
| `TemperatureAbsoluteMinDate` | `temperatureAbsoluteMinDate` |
| `TemperatureMax` | `temperatureMax` |
| `TemperatureMaxDate` | `temperatureMaxDate` |
| `TemperatureMin` | `temperatureMin` |
| `TemperatureMinDate` | `temperatureMinDate` |
| `TemperatureTrend` | `temperatureTrend` |
| `Unknown` | `unknown` |
| `video_id` | `videoId` |
| `video_status` | `videoStatus` |
| `video_url` | `videoUrl` |
| `vignette_url` | `vignetteUrl` |
| `wifi_status` | `wifiStatus` |
| `wifi_strength` | `wifiStrength` |
| `Wind` | `wind` |
| `WindAngle` | `windAngle` |
| `WindStrength` | `windStrength` |
| `<type>_list` (pictures) | `<type>List` |

</details>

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
### 5.1.0 (2026-12-24)

* (@Schimi1983) The shutter buttons `open`, `close` and `stop` react only to `true`; before, writing `false` also moved the shutter. Scripts that move a shutter by writing `false` have to write `true` instead
* (@Schimi1983) Corrected the roles of the shutter buttons `open`, `close` and `stop`, of `rain.rain`, `pressureTrend` and `info.firmware` - only scripts or visualizations that search data points by role are affected and have to be adapted
* (@Schimi1983) Cameras and shutters: a command that could not be carried out (e.g. device offline, request limit reached) no longer stays open or looks as if it was carried out; the state shows the last known value of the device again
* (@Schimi1983) Cameras and doorbell: an event without picture or message no longer shows the picture link and message of the previous event in `lastEventData`
* (@Schimi1983) Cameras: no invalid video link for events of a camera that is offline or without access to the live stream; unknown persons who were removed and are seen again are created completely
* (@Schimi1983) `sendTo`: unknown commands and `setAway`/`setHome` without active cameras are answered with an error instead of no answer
* (@Schimi1983) The client secret and the login code are no longer written to the debug log

### 5.0.1 (2026-12-19)
* (@Schimi1983) Webhook: if Netatmo is briefly unavailable at the start ("Service temporarily unavailable"), the registration is repeated twice after 5 minutes instead of logging an error
* (@Schimi1983) Event pictures: a picture that Netatmo does not provide yet (HTTP 404) is requested once more after 30 seconds; a missing picture is logged as info instead of a warning

### 5.0.0 (2026-12-12)
* (@Schimi1983) **Breaking change:** all object names are now uniform (camelCase, e.g. `LastUpdate` → `lastUpdate`, `incoming_call` → `incomingCall`). The adapter moves the objects automatically, including the last value and the history settings. Scripts, vis and aliases must be adjusted, see [Update to version 5](#update-to-version-5-new-object-names)
* (@Schimi1983) **Breaking change:** all times are timestamps (number) instead of text
* (@Schimi1983) Removed the internal Netatmo keys `snapshot_id`, `snapshot_key`, `vignette_id`, `vignette_key`, `face_id`, `face_key` and the `…_version` states
* (@Schimi1983) Roles: CO2 of the Home Coach is `value.co2`, its device ID `info.mac`, picture links of the last event `url.cam`
* (@Schimi1983) New state `info.unreachable` (role `indicator.maintenance.unreach`) next to `info.reachable`, so vis and iot detect offline devices (#323)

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