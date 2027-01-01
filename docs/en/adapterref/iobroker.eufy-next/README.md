---
chapters: {"pages":{"en/adapterref/iobroker.eufy-next/README.md":{"title":{"en":"ioBroker.eufy-next"},"content":"en/adapterref/iobroker.eufy-next/README.md"},"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md"},"en/adapterref/iobroker.eufy-next/CLAUDE.md":{"title":{"en":"ioBroker.eufy-next — development notes"},"content":"en/adapterref/iobroker.eufy-next/CLAUDE.md"}}}
---
![Logo](admin/eufy-next.svg)

# ioBroker.eufy-next

ioBroker adapter for **Anker eufy** devices — cameras, doorbells, HomeBases, locks, entry/leak/smoke sensors,
keypads, robot vacuums, mowers and smart lights — built on the new
[`@mega-yfue/eufy-sdk`](https://github.com/mega-yfue/eufy-sdk), which speaks the current eufy **v6 cloud**
with realtime events over push, MQTT and P2P.

Manufacturer: [eufy (Anker Innovations)](https://www.eufy.com/). German description: [doc/de/README.md](https://github.com/Exc3pt10n/ioBroker.eufy-next/blob/main/doc/de/README.md).

> Independent and unofficial. Not affiliated with, endorsed by, or sponsored by Anker Innovations or eufy.

## Availability

The adapter is part of the ioBroker *Beta (latest)* repository and is published on npm as `iobroker.eufy-next`.

## Installation

Install from npm only: `iobroker url iobroker.eufy-next`, or Admin → custom URL → tab **npm** with
`iobroker.eufy-next`. Do **not** install from GitHub (custom URL → tab **GitHub**, or a `tarball/main` URL): the
compiled `build/` directory is not in the repository, so the start file `build/main.js` is missing and the instance
fails with "start file not found". If you installed that way, uninstall and install again from npm; settings and
objects are kept.

## How it works

The adapter contains **no per-model code**. For every device it asks the SDK what that device exposes
(`dev.describe()`) and generates the object tree from that manifest:

| Manifest                                   | ioBroker                                                           |
| ------------------------------------------ | ------------------------------------------------------------------ |
| capability (`battery`, `camera`, `light`…) | channel `eufy-next.0.<SN>.<capability>`                            |
| read (`level`, `brightness`, `mode`…)      | state with type/role/unit/`states` derived from the value's `kind` |
| writable read / stateful action            | the same state becomes writable (`ack=false` → command)            |
| momentary action without arguments         | `button` state                                                     |
| action with one argument                   | control state (keeps the last value sent)                          |
| action with several arguments              | `json` command state (array or object by argument name)            |
| event (`motion`, `doorbellPress`…)         | `events.<name>.triggered` / `.lastTriggered` / `.payload`          |

So a device only gets the controls it really supports, and devices or capabilities added to the SDK appear
automatically after an SDK update.

### Object tree

```
eufy-next.0
├── info.connection / loginStatus / loginMessage / captchaImage / pushConnected / mqttConnected
├── auth.verifyCode / captchaAnswer / relogin
└── <SERIAL>
    ├── info.name / model / modelName / available / unreachable / lastSeen / capabilities …
    ├── camera.enabled / nightVision / statusLed …
    ├── battery.level / charging …
    ├── link.lastSeen / rssi                                      (where the device reports them)
    ├── arming.mode
    ├── events.motion.triggered / lastTriggered / payload
    ├── events.lastEvent
    ├── snapshot.url / dataUrl / updated / refreshStored / refreshLive   (cameras)
    ├── livestream.start / stop / url / rtsp / active / error     (cameras)
    ├── station.reboot / p2pConnected                             (HomeBase, standalone cameras)
    ├── ptz.presetGoto / presetSave / presetDelete / rotate360 / motionTracking   (pan & tilt cameras)
    └── doorbell.quickResponse / quickResponses                   (doorbells)
```

Values are updated live by the SDK's `propertyChanged` announcements. Writes are acknowledged when the
device reports the new value back.

### Snapshots

For cameras the latest event thumbnail (motion, person, doorbell …) is stored in the ioBroker file system as
`eufy-next.0/<SERIAL>/snapshot.jpg`; `snapshot.url` holds the path (`/files/eufy-next.0/<SERIAL>/snapshot.jpg`).
`snapshot.refreshLive` captures a fresh frame — this needs `ffmpeg` and wakes battery cameras, so use it sparingly.

### Livestream

Cameras that can stream get a `livestream` channel:

| State               | Role           | Meaning                                                          |
| ------------------- | -------------- | ---------------------------------------------------------------- |
| `livestream.start`  | `button.start` | Start streaming                                                  |
| `livestream.stop`   | `button.stop`  | Stop streaming                                                   |
| `livestream.url`    | `url`          | Player page `http://<host>:1984/stream.html?src=<SERIAL>` — only while streaming, otherwise empty |
| `livestream.rtsp`   | `url`          | `rtsp://<host>:8554/<SERIAL>` — only while streaming             |
| `livestream.active` | `indicator`    | Stream is playable: `true` only once the player server has the camera's data |
| `livestream.error`  | `text`         | Why the last start failed (e.g. no video from the camera); empty after a good start |

The adapter bundles [go2rtc](https://github.com/AlexxIT/go2rtc) as player server and pushes the camera's video
(copied, never re-encoded) and sound (as AAC) into it with ffmpeg. go2rtc starts with the first stream. The player
page plays via MSE/HLS (with sound) or WebRTC.

- **Maximum duration** (default 120 s, tab *Livestream*): the stream ends on its own. Battery cameras drain while
  streaming, so keep it short; there is no automatic restart.
- **Hostname**: the address put into the URLs. Empty = the host's first network address; set it if the player is
  opened from another device and that address is wrong.
- **Ports**: player/API 1984, RTSP 8554, WebRTC 8555 (TCP/UDP). The player port has **no login** — keep it in
  your home network and never forward it to the internet. RTSP can be protected with user/password.
  *Listen on address* restricts go2rtc to one address of the host (default `0.0.0.0` = all interfaces).
- While a stream runs, a still is stored as `snapshot.url` (option *Save a still from the running stream*).
- Sound: battery cameras send their sound in bursts. Browser players only play while picture and sound both have
  data, so the adapter fills the pauses with silence. Turn off *Livestream with sound* for video only.
- ffmpeg: the configured path, else the bundled `ffmpeg-static`.

### Station, PTZ presets, quick responses

- `station.reboot` restarts a HomeBase or a camera that is its own station (offline for a minute or two).
  `station.p2pConnected` shows whether a P2P session is open — sessions open on demand and close when idle, so
  `false` is the normal resting state, not a fault.
- `ptz.presetGoto` / `presetSave` / `presetDelete` take a preset id; `ptz.presets` lists stored presets where the
  camera can be asked for them.
- `doorbell.quickResponse` plays a quick response by voice id; `doorbell.quickResponsesRefresh` fills
  `doorbell.quickResponses` with the available ones where the doorbell supports reading them.

### Scripts: `listActions` / `callAction`

Every action a device offers — including those the SDK does not describe generically (e.g. `ptz.rotate`,
`ptz.preset.list`, `smartLight.setEffect`) — can be called from scripts:

```js
sendTo("eufy-next.0", "listActions", { sn: "T8410P..." }, (r) => log(JSON.stringify(r.result)));
sendTo("eufy-next.0", "callAction",
    { sn: "T8410P...", capability: "ptz", action: "rotate", args: ["left"] },
    (r) => log(r.error ?? JSON.stringify(r.result)));
// nested sub-APIs use a dot: action "preset.goto", args [2]
```

Only actions the device's manifest lists are accepted. Return values come back in `result` (Buffers as base64).

### Livestream over HTTPS

Tab *Livestream* → *Serve the player over HTTPS* with a certificate from the ioBroker system settings. Needed when
the player is embedded in a visualisation served over HTTPS (browsers block HTTP content there). The adapter then
also uses the player port + 1 on 127.0.0.1 internally.

## Requirements

- **Node.js ≥ 24.5.0** (required by the eufy-sdk; older versions log a warning and encrypted camera video may fail)
- js-controller ≥ 6.0.11, admin ≥ 7.6.20
- For snapshots from a running camera and for the livestream the adapter needs `ffmpeg` (remuxes the camera's video
  and encodes its sound) and [go2rtc](https://github.com/AlexxIT/go2rtc) (player server). Both are installed as npm
  dependencies (`ffmpeg-static`, `go2rtc-static`, which download the binary for your platform during installation).
  A different ffmpeg can be set in the options.

## Configuration

1. Enter e-mail, password and the **country code** of your eufy account (e.g. `DE`).
   Recommended: create a second eufy account, share your devices with it in the eufy app and use that one here.
2. Start the instance. On the first login eufy sends a **verification code** (e-mail/SMS).
   Open the instance settings → tab **Login (2FA / captcha)**, enter the code and press *Submit code*
   (alternatively write the code to `eufy-next.0.auth.verifyCode`).
   **Do not save the settings while a login is pending** — that restarts the instance and invalidates the code.
3. If a captcha is requested, it is shown on the same tab (and in `info.captchaImage`); enter the characters there
   or write them to `auth.captchaAnswer`.

The session is stored in the instance data directory, so later restarts log in without 2FA.

| Option                 | Description                                                                 |
| ---------------------- | --------------------------------------------------------------------------- |
| Send 2FA code via      | E-mail (default) or SMS                                                     |
| Cloud poll interval    | How often cloud-only values are polled (realtime values arrive immediately) |
| Reset event states     | `events.*.triggered` is reset to `false` after this many seconds            |
| Save camera thumbnail  | Store the latest event thumbnail as a file                                  |
| Snapshot as data URL   | Additionally put the snapshot into `snapshot.dataUrl` for vis image/HTML widgets |
| ffmpeg path            | Optional; default is the bundled ffmpeg                                     |
| Ignore devices         | Serial numbers to skip                                                      |
| Client identity        | Leave empty; a stable random identity is generated per instance             |
| Verbose SDK logging    | Show SDK info/warnings in the ioBroker log (debug level always contains them) |

Developer information: [DEVELOPMENT.md](/#/docs/adapterref/iobroker.eufy-next/DEVELOPMENT.md).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.11.0 (2026-12-27)

- (Exc3pt10n) Uses `@mega-yfue/eufy-sdk` 0.8
- (Exc3pt10n) `ptz.presetGoto` moves the camera to a preset again: the SDK now sends the go-to command (6035), before it
  sent the frame that saves a preset (6032)
- (Exc3pt10n) New devices through the SDK, e.g. the locks T85F0, T85F1, T85D2 and T85P1
- (Exc3pt10n) The SDK's new commands for vacuums (stop, wash/dry mops, mapping) and mowers (pause, resume, dock) carry
  no description there, so the adapter creates no states for them; they can be called with `callAction`

### 0.10.0 (2026-12-24)

- (Exc3pt10n) Uses `@mega-yfue/eufy-sdk` 0.7. The settings of a device, their choices and the way they are written now
  follow the description eufy publishes for each product
- (Exc3pt10n) **Breaking:** some choices have new numbers, as the eufy app uses them for the product. For example
  `camera.nightVision` of an eufyCam S (T8142) is now 100 = off, 102 = infrared, 103 = spotlights (was 0, 1, 2), and
  `camera.notificationStyle` of an indoor camera (T8410) is 0, 1, 2 (was 1, 2, 3). The current choices are in
  `common.states` of each object — check scripts and visualisations that write them
- (Exc3pt10n) **Breaking:** settings the product's description does not list are gone, e.g. sound detection, privacy and
  anti-theft detection on the T8142. Obsolete objects are removed on start (objects with custom settings are kept, with
  a warning)
- (Exc3pt10n) If the eufy cloud returns no product description, existing objects are kept and the device is set up again
  later
- (Exc3pt10n) `info.modelName` shows the product code (e.g. `T8142`): the SDK no longer knows a product name
- (Exc3pt10n) Removed the setting *Value cache TTL*: the SDK no longer has this cache
- (Exc3pt10n) Security: dependency `axios` 1.23.0 (npm audit)

### 0.9.0 (2026-12-09)

- (Exc3pt10n) New state `info.unreachable` (role `indicator.maintenance.unreach`) next to `info.available`, as the
  ioBroker type detector expects
- (Exc3pt10n) Livestream: the ports of the player, RTSP and WebRTC (TCP and UDP) are declared in js-controller's
  used-resources registry (js-controller with that feature; older versions are unaffected)
- (Exc3pt10n) Signal strength states (`link.rssi`, `camera.wifiRssi`, …) use the role `value.rssi`
- (Exc3pt10n) The German documentation moved from `docs/de/` to `doc/de/` and is listed in `common.docs`

### 0.8.0 (2026-12-08)

- (Exc3pt10n) Livestream: new option *Listen on address* (`bind`) to restrict the player, RTSP and WebRTC to one
  address of the host
- (Exc3pt10n) The player's web server settings use the ioBroker standard names `port`, `secure`, `certPublic` and
  `certPrivate`; existing settings are carried over automatically on the first start
- (Exc3pt10n) A failed verification code or captcha answer is no longer written to the log
- (Exc3pt10n) Object ids from cloud names keep only letters, digits, `_` and `-`
- (Exc3pt10n) Roles: `info.model` / `info.modelName` use `info.model`, `station.p2pConnected` uses `indicator`

### 0.7.1 (2026-12-03)

- (Exc3pt10n) `snapshot.refreshLive` stores the live picture again: the SDK returns it together with its size, and the
  adapter discarded it silently. A snapshot call that returns no image is now logged as a warning

### 0.7.0 (2026-12-03)

- (Exc3pt10n) Uses `@mega-yfue/eufy-sdk` 0.6. The object tree follows the SDK's new device descriptions:
- (Exc3pt10n) New: `link.lastSeen` / `link.rssi` (check-in and signal), `ptz.motionTracking` and `ptz.rotate360` on pan &
  tilt cameras, `leak.lowTemperature` / `lowTemperatureThreshold` on water sensors
- (Exc3pt10n) Lights are switched with `light.spotlightEnabled`; `light.isOn` is read-only. A successful write now shows
  the new value right away instead of waiting for the device's report
- (Exc3pt10n) **Breaking:** objects move or disappear with the SDK: `lastSeen` / `rssi` of sensors and keypads move from
  `contact.*`, `leak.*`, `smoke.*`, `keypad.*` to `link.*`; locks keep `lock.battery` and no longer get `battery.level`;
  the `co` and `smartDrop` capabilities are gone. Obsolete objects are removed on start (objects with custom settings
  are kept, with a warning) — adjust scripts and visualisations that use them
- (Exc3pt10n) Security: dependencies `cross-spawn` 7.1.2 and `node-forge` 1.4.4 (npm audit)

### 0.6.0 (2026-11-27)

- (Exc3pt10n) Livestream: pauses in the camera's sound are filled with silence. Battery cameras send their sound in
  bursts, and browser players stopped the picture (black image) while the audio track had no data
- (Exc3pt10n) New option *Livestream with sound* (on by default); off streams video only
- (Exc3pt10n) The log names who started or stopped a livestream; `livestream.error` is only reset when it held an error

### 0.5.0 (2026-11-27)

- (Exc3pt10n) Livestream: `livestream.active` and `livestream.url` are only set once go2rtc really has the camera's
  stream; before, a player opened right away could show "streams: unknown error" on battery cameras with a low frame
  rate
- (Exc3pt10n) Livestream starts faster (shorter ffmpeg stream analysis)
- (Exc3pt10n) New state `livestream.error` with the reason of a failed start

Older changes: CHANGELOG_OLD.md

## License

MIT License, see [LICENSE](LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The underlying [eufy-sdk](https://github.com/mega-yfue/eufy-sdk) is licensed under Apache-2.0.