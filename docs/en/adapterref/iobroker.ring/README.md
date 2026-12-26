![Logo](admin/ring.png)

# Ring Adapter

![Number of Installations](http://iobroker.live/badges/ring-installed.svg) ![Number of Installations](http://iobroker.live/badges/ring-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.ring.svg)](https://www.npmjs.com/package/iobroker.ring)
[![Downloads](https://img.shields.io/npm/dm/iobroker.ring.svg)](https://www.npmjs.com/package/iobroker.ring)

[![NPM](https://nodei.co/npm/iobroker.ring.png?downloads=true)](https://nodei.co/npm/iobroker.ring/)

The Ring adapter works with Ring devices like the Ring Video Doorbell and Ring Cam and shows if someone rings the
doorbell or if motion is detected.
The Ring Video Doorbell or Cam sends a videostream if a motion or doorbell is detected.

## Install & Configuration

After installing the Adapter, you have to enter your Token.
Ring now requires the use of Two-Factor Authentication (2fa) for all accounts.
For getting the token, please do following on your shell.

```shell
npx -p ring-client-api ring-auth-cli
```
>[!IMPORTANT]
>current ring-auth-cli seems to required node.js 24. Please update to node.js 24.

You can use special variables for your livestream and snapshot path and filename. These variables will be replaced with
a counter, timestamp, ring id or kind of ring.

* `%d`: Unix timestamp. Example: `test_%d -> test_1588331430061`
* `%g`: Formatted dated YYYYMMDD. Example: `test_%g -> test_20240614`
* `%t`: Formatted time HHiiss. Example: `test_%t -> test_235901`
* `%i`: ID of your ring device: Example: `test_%i -> test_234567890`
* `%n`: Counter since ring instance start. Example: `test_%n -> test_1`
* `%k`: Kind of your ring device: Example: `test_%k -> test_doorbell`

### FAQ

#### I don't receive events, snapshots and videos on motion or detected person

Congrats, it's very likely that your current token was put on a blacklist by ring, denying you the push notification you
would need.
The best way to resolve this is to remove any previous browsers/adapter tokens on the ring website and generate a new
token for the adapter.

In order for this adapter to properly react on events, Ring must send the push notification to the
used [Ring Api Client](https://github.com/dgreif/ring) for this adapter to react on it. The logic in this adapter was
checked multiple times and works for plenty of users, so if you experience issues regarding missing events, it's
unlikely
the fault of this adapter.

### V5 Breaking Changes

1. Some datapoints got renamed to be more consistent (e.g. `livestream_request` got reduced to `request` as it already
   is in channel `livestream`).
2. You can now configure whether you want to react on events (with recording, snapshot, ...) or not.
3. Binary states got removed.

### V3 Rewrite Breaking Changes

1. The Device Names got extended by their description (e.g., from `Device 1234567`
   to `Device 1234567 ("Floodlight Garden")`)
2. Snapshot/Livestream Data is now in a respective channel, containing the other data points.
3. The snapshot/livestream object got changed from type meta to state with type file.
4. Events (Motion, Ding, etc.) are now in the respective channel.
5. Due to `ring-api` dropping the support for node before `v16.x` this adapter needs `node v16.x` or `node v18.x`
6. Active refreshes are reduced to once every 2 hours, as we are listening/reacting to events.

### SIP (before Version 3.x)

You can use the SIP Information for a SIP Video Conference with your SIP client.
The adapter will not provide all ring devices because the used API does not include all ring devices.

You can use, for example, the Blink SIP client on [http://icanblink.com/](http://icanblink.com/).
To get video working go into Blink's Preferences and under "Accounts", switch the tab to "Media" and deselect "Encrypt
audio and video" under "RTP Options".
Be careful, the SIP information expires after a few seconds!
Hopefully I will be able to support a video stream soon.
Unfortunately, [ring.com](https://ring.com) does not have an official API that support this feature.
If you press the `livestream request` button you get new SIP Information for building up a SIP Video Call session.
If you are using the [ring.com](https://ring.com) cloud, you find under history a http link to your last motion /
doorbell recorded video.

## Installation

Install this adapter using ioBroker repositories.

>[!NOTE]
> This adapter does not support installation from GitHub.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- Fixed missed doorbell presses when Ring reuses the event ID of an earlier motion notification.

### 7.3.0 (2026-12-05)
- (GermanBluefox) Added support for device type `cocoa_doorbell_v6` (Battery Doorbell Pro 2nd Gen). Its objects are created under `cocoa_<id>` now instead of `unknown_<id>`; the old `unknown_<id>` objects can be deleted (#1074)
- (bluefox) Dependencies have been updated (sharp 0.35.6; in the admin tab MUI 9.6, gui-components 10.4.10)
- (bluefox) The devices are shown in the device manager of the admin now: locations with their mode, cameras with connection, battery and WiFi status, buttons for snapshot, HD snapshot and video, switches for light and siren, intercoms with "open door". The details show the last snapshots

### 7.2.0 (2026-11-28)
- (bluefox) `ring-client-api` is required as `^15.0.0-beta.0` now instead of exactly `15.0.0-beta.0`, so the stable 15.x is used as soon as it is released
- (bluefox) Dependencies have been updated (suncalc 2.1; in the admin tab React 19.3, MUI 9.5, gui-components 10.4)
- (bluefox) Ring delivers the same push notification several times, sometimes over 20 minutes and more. These repeats are recognized by their ding id and ignored now, so `Events.doorbell` and `Events.motion` no longer flap after a single event and no additional snapshots or recordings are taken (#548, #711, #632)
- (bluefox) Auto save: "1 hour" did not create a job at all and "1 day" ran every minute. Both work now. The former "1 day" option was in fact 12 hours and is shown as "12 hours" now, "1 day" is a new option (#828)
- (bluefox) "Delete old one" works now when the ioBroker files are stored in Redis (#671)
- (l-naumann) `Location_<id>.locationMode` follows the mode of a Ring Alarm system again (#879)
- (bluefox) The `%n` counters of snapshots and HD snapshots were swapped
- (bluefox) The adapter really starts now when the image library `sharp` cannot be loaded on the system: 7.1.0 still loaded it on start for the text overlay of snapshots. Without `sharp` snapshots get no text overlay and HD snapshots are not sharpened (#1024, #797)
- (bluefox) A failed text overlay stored the error instead of the snapshot; it stores the snapshot without text now. An empty HD snapshot is reported instead of being passed to `sharp` (#615)
- (bluefox) Livestreams without text overlay are no longer re-encoded: the H.264 stream of the camera is copied, which needs only a fraction of the CPU and avoids the artifacts on weak systems. With overlay, ffmpeg encodes with the "ultrafast" preset (#674)
- (bluefox) Cameras with two battery slots (e.g. Spotlight Cam Battery) get `Info.second_battery_percentage` and `Info.second_battery_percentage_category`; `Info.battery_percentage` is the first slot only (#150)

### 7.1.0 (2026-11-21)
- (Speedbreaker12) Live events (motion, doorbell, intercom ding) work again: since the end of October 2026 `@eneris/push-receiver` 4.3.0 could not decrypt Ring's push notifications. `ring-client-api` was updated to 15.0.0-beta.0, which brings `@eneris/push-receiver` 4.4.0
- (bluefox) Ring devices `cocoa_doorbell_v4w` (Wired Doorbell 2K Plus), `cocoa_doorbell_v5` and `cocoa_spotlight` are recognized as `cocoa`, `intercom_handset_video` (Intercom Video) as `intercom`. **Note:** these devices were created below `unknown_<id>` before and move to `cocoa_<id>` / `intercom_<id>` now - adjust your scripts and delete the old `unknown_<id>` branch
- (bluefox) `Events.motion` and, for doorbells, `Events.doorbell` are created on start now; before they only appeared with the first push event
- (bluefox) The adapter no longer crashes on start when the image library `sharp` cannot be loaded on the system; HD snapshots are just not sharpened then
- (copilot) Adapter requires node.js >= 22.19.0 now
- (ToxSox) Ring Wired Video Doorbell (2026 model, device type `doorbell_tahoe`) is now recognized as doorbell

### 7.0.2 (2026-09-20)
- (mcm1957) dependencies have been corrected

### 7.0.1 (2026-09-04)
- (mcm1957) **BREAKING:** enhanced security (added encryption) requires that you enter the access refreshtoken one more time 
- (bluefox) The admin tab was rewritten in React (`src-tab/`), replacing the materialize page - doorbell cameras are listed now, they were silently skipped before
- (bluefox) The tab no longer assumes the web adapter runs on port 8082; it derives host, port and protocol from the URL states
- (bluefox) The adapter was refactored: TypeScript 6, @iobroker/eslint-config, gulp removed
- (bluefox) **BREAKING:** `build/` is no longer committed and `common.nogit` is set - the adapter can only be installed from npm, no longer directly from GitHub
- (bluefox) `ring-client-api` is ESM only and is loaded dynamically now, which fixes `ERR_REQUIRE_ESM` on Node.js 22.0 - 22.11
- (bluefox) All backend timers are managed by js-controller now and are stopped when the instance unloads
- (bluefox) Scheduled jobs (daily sun calculation, auto save) are cancelled on unload and no longer collide between instances
- (bluefox) Fixed: the health state was never refreshed after switching a camera light
- (bluefox) Fixed: a failing livestream target preparation still deleted the target file and never reported the error to the caller
- (bluefox) Fixed: several `async` methods returned before the work they started was finished
- (bluefox) Removed the unused config values `email`, `password`, `pollsec`, `sentry_enable`, `timeout` and `twofaceauth`; `renew_registration` has a default now
- (bluefox) Removed the leftover `admin/index_m.html` - the configuration dialog has been JsonConfig for a while
- (Speedbreaker12) #993 Add doorbell_sunray (Battery Video Doorbell 2K) as doorbell
- (Speedbreaker12) #993 #854 Add stickup_cam_mini_ptz_v1 (Pan-Tilt Indoor Cam) as stickup cam
- (Speedbreaker12) #993 Unsupported device logging no longer dumps the whole device object (could expose the Ring refresh token in the log)
- (GermanBluefox) Devices previously created below `unknown_<id>` are recreated below `doorbell_<id>` / `stickup_<id>`; the old objects stay behind and have to be deleted manually
- (copilot) Adapter requires node.js >= 22 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (copilot) Adapter requires admin >= 7.6.17 now

* (copilot) **CI/CD**: Updated ioBroker Copilot Instructions template from v0.4.0 to v0.4.2

### 6.4.0 (2025-06-27)

* (theimo1221) #820 Support Node-JS 22

### 6.3.0 (2024-11-08)

* (theimo1221) #768 Add df_doorbell_clownfish
* (theimo1221) #738 Add stickup_cam_medusa
* (theimo1221) #685 Add cocoa_doorbell_v3

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2018-2025 Thorsten <thorsten@stueben.de> / <https://github.com/schmupu>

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