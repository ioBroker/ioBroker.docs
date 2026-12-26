---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.jellyfin.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.jellyfin.svg
BADGE-Number of Installations: https://iobroker.live/badges/jellyfin-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/jellyfin-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.jellyfin/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
---
<img src="admin/jellyfin.png" alt="Logo" width="100">

# ioBroker.jellyfin

[![NPM version](https://img.shields.io/npm/v/iobroker.jellyfin.svg)](https://www.npmjs.com/package/iobroker.jellyfin)
[![Downloads](https://img.shields.io/npm/dm/iobroker.jellyfin.svg)](https://www.npmjs.com/package/iobroker.jellyfin)
![Number of Installations](https://iobroker.live/badges/jellyfin-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/jellyfin-stable.svg)

**Tests:** ![Test and Release](https://github.com/Schimi1983/ioBroker.jellyfin/workflows/Test%20and%20Release/badge.svg)

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

**🇩🇪 Deutsche Anleitung: [docs/de/README.md](https://github.com/Schimi1983/ioBroker.jellyfin/blob/main/docs/de/README.md)**

See in ioBroker what is playing on your [Jellyfin](https://jellyfin.org) apps and control them: pause the film when the doorbell rings, dim the lights when a film starts, start your music playlist from a wall panel or show the cover in your visualization.

## What you can do

- **See what is playing:** on every Jellyfin app (TV, phone, tablet, browser) and on speakers via the Jellyfin DLNA plugin. You see title, series, episode, artist, album, cover and position.
- **Start something:** a film, a series, a song, an album, all songs of an artist or a playlist, shuffled if you like
- **Control playback:** play, pause, stop, next / previous, skip forward and back, jump to a position
- **Volume:** up, down, mute (depends on the device, see [Which devices work how](#which-devices-work-how))
- **Messages:** show a short text on the TV, e.g. "Someone is at the door"
- **Server:** see the version, whether an update is waiting, and start a library scan

## What you need

- A Jellyfin server **version 12 or newer**
- The Jellyfin app on the devices you want to see or control – for speakers the Jellyfin DLNA plugin
- Node.js 22, js-controller 6.0.11 and Admin 7.6.20 or newer

## Setup

1. **Create a key in Jellyfin:** open Jellyfin in the browser → **Dashboard** → **API keys** → **+**, name it `ioBroker`, copy the key.
2. **Install the adapter:** in ioBroker open **Adapters**, search for `jellyfin` and install it.
3. **Fill in the settings** of the instance and save:

| Setting | What to enter |
|---|---|
| Server address | the address you use to open Jellyfin in the browser, **with port**, e.g. `http://192.168.1.10:8096` (behind a reverse proxy also with the path, e.g. `https://example.com/jellyfin`) |
| API key | the key from step 1 |
| Only show devices that can be controlled | tick it if you only want devices that accept commands |

That's it. Every Jellyfin app that connects to the server now appears as a device below `jellyfin.0` – named after the device, e.g. `Firefox` or `SHIELD`.

The expert mode of the settings additionally shows the update interval, the cover size and the request timeout. The defaults fit almost everyone.

## Your devices in ioBroker

Every device has three folders:

| Folder | Content |
|---|---|
| `info` | name, app, user, whether it is connected (`reachable`, and the opposite `unreachable`) and whether it accepts commands right now (`remoteControl`) |
| `media` | what is playing: `state` (`play` / `pause` / `stop`), `title`, `series`, `season`, `episode`, `artist`, `album`, `cover`, `elapsed`, `duration` – and the values you can change: `seek`, `volume`, `mute`, `repeat`, `shuffle` |
| `command` | buttons (`play`, `pause`, `playPause`, `stop`, `next`, `previous`, `forward`, `rewind`, `volumeUp`, `volumeDown`, `toggleMute`) and text fields to start something or to show a message |

`jellyfin.0.server` shows the server version, whether an update or restart is pending, how many devices are connected and playing, the list of all playlists (`playlists`) and the button `refreshLibrary`.

## Everyday use

### Start something

Write the name into the matching field below `jellyfin.0.<device>.command`. Upper and lower case do not matter, the Jellyfin item id works as well.

| You want … | Field | Example |
|---|---|---|
| a film, a series, an episode or a song | `playTitle` | `Home Alone` |
| a playlist | `playPlaylist` | selection list – or write the name |
| an album | `playAlbum` | `Thriller` |
| all songs of an artist | `playArtist` | `Michael Jackson` |
| any of these shuffled | `playShuffled` | name of a playlist, album, artist or series |

- **Order:** playlists play the way you created them in Jellyfin, albums by track number, an artist album by album. A series starts with its first episode.
- **`playTitle` finds everything** – albums, artists and playlists too. If a song has the same name as its album, it may pick the song. Use `playAlbum` then.
- **`playShuffled` is not a switch:** the field starts the list once in random order. For the normal order, start again with `playPlaylist` or `playAlbum`.
- **Choosing a playlist:** `playPlaylist` offers all playlists of your server as a list, so you can use it directly as a drop-down in VIS. A new playlist shows up in the list within 10 minutes; by its name you can start it right away.
- The adapter sends the songs to the device itself. This is why it also works on devices without their own playlist function, e.g. speakers via DLNA. Very long lists are cut after 1000 songs.

### While something is playing

- **Buttons:** set `command.playPause`, `pause`, `play`, `stop`, `next`, `previous`, `forward`, `rewind` to `true`.
- **Jump:** set `media.seek` to a percentage, e.g. `50` for the middle.
- **Volume:** `media.volume` (percent), `media.mute` – or the buttons `volumeUp`, `volumeDown`, `toggleMute`.
- **Repeat and shuffle:** `media.repeat` (`0` off, `1` all, `2` one) and `media.shuffle` for the current list. Both only work with apps that support it, mainly the browser.

### Automations

- **Dim the lights when a film starts:** react to `jellyfin.0.<device>.media.state` = `play`, back to bright on `pause` / `stop`.
- **Pause when the doorbell rings:** set `jellyfin.0.<device>.command.pause` to `true`.
- **Message on the TV:** write a text into `jellyfin.0.<device>.command.message`.
- **Music in the morning:** write a playlist into `command.playShuffled` at a fixed time (example under [Scripts](#scripts)).

### Remote control in VIS

Most player widgets need the same few values. Use these states of your device:

| Widget field | State |
|---|---|
| Status (playing / paused) | `media.state` |
| Title / artist / album | `media.title`, `media.artist`, `media.album` |
| Cover | `media.cover` (image address that works without login) |
| Position and length | `media.elapsed`, `media.duration` (seconds; the position counts on every second while playing) |
| Progress bar / jump | `media.seek` (percent, write to jump) |
| Buttons | `command.playPause`, `command.next`, `command.previous`, `command.stop` |
| Volume / mute | `media.volume`, `media.mute` |
| Playlist selection | `command.playPlaylist` |

## Which devices work how

The adapter shows what the Jellyfin server reports and sends the commands to the app. What a device can do depends on the app:

| Device | Accepts commands | Status | Volume value | Volume up / down | Mute |
|---|---|---|---|---|---|
| Browser | ✔ | ✔ | ✔ | ✔ | ✔ |
| TV app (Fire TV, NVIDIA SHIELD, Android TV) | ✔ | ✔ | ✘ only a small step | ✔ | ✔ (not if the sound goes through an AV receiver) |
| iPad app | ✔ – a started film plays at once | ✔ | ✘ | ✘ | ✔ |
| Android phone app, web player | ✔ – a started film waits until you tap play once | ✔ | ✘ | ✘ | ✔ |
| Android phone app, integrated player (default) | ✘ | ✔ | – | – | – |
| Speakers and AV receivers via DLNA (e.g. Sonos, Denon) | ✔ | partly, see below | ✔ | not tested yet | partly |
| Jellify (music app of another developer) | ✘ – keeps no connection for commands | ✔ (not tested yet) | – | – | – |

On the Android phone switch to the web player in the app settings.

### Speakers via DLNA

Starting, playlists and volume work. The status has two gaps that come from Jellyfin – you can see them in the Jellyfin apps too:

- **Pause and stop:** Jellyfin does not reliably notice when a DLNA device pauses or stops and keeps counting the time. After a pause or stop sent by the adapter, the adapter therefore shows `pause` or `stop` itself until you press play, next / previous or start something new. The `playPause` button toggles based on this state. A pause on the speaker itself or in its own app is not noticed by anyone.
- **Title after "next":** on some devices (e.g. Denon) Jellyfin reports title and cover of the new song only late.

If you always want to see the exact state of the device, use the manufacturer's adapter for the display as well (e.g. heos, denon or sonos). The Jellyfin adapter then stays for starting your music.

## Good to know

- **One device, two connections:** the apps for phone, tablet and TV connect to the server twice (app and player). The adapter merges both into one device: you see what the player shows, and commands go to the app.
- **Commands are only sent if the app accepts them right now.** Otherwise there is a short note in the log. Apps on phones and tablets only accept commands while they are in the foreground. After an app was opened, it can take up to a minute until `info.remoteControl` turns `true`.
- **Messages:** TV apps hide a message with a display time after 2–3 seconds. In the browser a message without display time stays until you close it.
- **Old devices are never deleted automatically**, so your scripts and VIS links survive when a device is off for a while. Delete devices you no longer use in the **Objects** tab; a device that is still connected is created again after a few seconds. The option "Only show devices that can be controlled" also does not delete existing devices.

## Questions and problems

| Message in the log or state | What to do |
|---|---|
| The Jellyfin server rejected the API key | check the key or create a new one in the Jellyfin dashboard |
| Jellyfin was not found at this address | check address and port – behind a reverse proxy also the path |
| Cannot reach the Jellyfin server | is the server running and reachable from the ioBroker computer? The adapter keeps trying and connects by itself as soon as the server is back |
| Jellyfin … is not supported | update the server to version 12 or newer |
| … not sent – device does not accept … | the app does not accept commands right now: open it or bring it to the foreground |
| nothing found for "…" | check the spelling. The search covers the libraries of the user signed in to the app |
| "…" has no entries | the playlist is empty. After files were moved, Jellyfin gives them new ids – fill the playlist again |
| device shows `remoteControl` = `false` although the app is open | wait a moment; if that does not help, restart the app or sign out and in again |
| device shows `reachable` = `false` | the app is closed or the device is off. As soon as the app is connected again, everything updates by itself |

**A value does not change although the device does what it should:** set the log level of the instance to *debug*. The log then shows a line `Jellyfin reports …` for every change with what Jellyfin reports. If, for example, the pause is missing there, it never reaches Jellyfin.

Something else? Please open an [issue](https://github.com/Schimi1983/ioBroker.jellyfin/issues) with the log (log level *debug*) and tell us which Jellyfin app on which device.

<details>
<summary>For advanced users</summary>

### All states of a device

| State | Type | Access | Description |
|---|---|---|---|
| `info.name` | string | read | device name |
| `info.client` / `info.version` | string | read | app and version |
| `info.user` | string | read | Jellyfin user |
| `info.reachable` | boolean | read | session exists on the server |
| `info.unreachable` | boolean | read | opposite of `info.reachable` (for vis, iot and device lists) |
| `info.remoteControl` | boolean | read | the session accepts commands right now |
| `info.lastActivity` | number | read | last activity (timestamp in ms) |
| `media.state` | string | read | `play`, `pause`, `stop` |
| `media.title`, `media.type`, `media.series`, `media.season`, `media.episode`, `media.artist`, `media.album`, `media.genre`, `media.year` | string | read | current item |
| `media.cover` | string | read | cover URL (no login needed) |
| `media.duration` / `media.elapsed` | number (s) | read | length and position (counted on locally between the reports of the server) |
| `media.seek` | number (%) | read/write | position in percent, write to jump |
| `media.volume` | number (%) | read/write | volume (only filled if the app reports its volume) |
| `media.mute` | boolean | read/write | mute (only filled if the app reports its volume) |
| `media.repeat` | number | read/write | `0` off, `1` all, `2` one (only filled if the app supports it) |
| `media.shuffle` | boolean | read/write | random order of the current queue on/off (only filled if the app supports it, e.g. the browser) |
| `media.itemId` | string | read | Jellyfin id of the current item |
| `command.*` | boolean | write | buttons |
| `command.playTitle` | string | read/write | title (search, exact match preferred; also finds playlists, albums and artists) or Jellyfin item id |
| `command.playPlaylist` | string | read/write | name or id of a playlist; the value list contains all playlists of all users, refreshed every 10 minutes |
| `command.playAlbum` | string | read/write | name or id of an album, songs in album order |
| `command.playArtist` | string | read/write | name or id of an artist, all songs by album and track number |
| `command.playShuffled` | string | read/write | name or id of a playlist, album, artist or series – in random order |
| `command.message` | string | read/write | text or JSON `{"text":"…","header":"…","timeoutMs":5000}` |
| `command.generalCommand` | string | read/write | any Jellyfin command, e.g. `GoHome` or `{"Name":"SetVolume","Arguments":{"Volume":"30"}}` |

Server states: `server.name`, `server.version`, `server.updateAvailable`, `server.restartPending`, `server.activeDevices`, `server.playingDevices`, `server.playlists` (JSON `[{"id":"…","name":"…","count":12}]`), `server.refreshLibrary` (button).

Device ids: browsers use their own (shortened) id; apps are identified by app, device name and user (16-character hash), so both connections of an app end up in the same device.

### Scripts

```typescript
const tv = 'jellyfin.0.<device>';

// pause when the doorbell rings
on({ id: 'doorbell.0.ring', val: true }, () => setState(`${tv}.command.pause`, true));

// start a playlist in the morning, shuffled
schedule('0 7 * * 1-5', () => setState(`${tv}.command.playShuffled`, 'Good morning'));

// start an album
setState(`${tv}.command.playAlbum`, 'Thriller');

// message on all devices that can show messages
sendTo('jellyfin.0', 'message', { text: 'Someone is at the door', header: 'Doorbell' });
// message on one device (object id or part of the device name)
sendTo('jellyfin.0', 'message', { text: 'Dinner is ready', device: 'SHIELD' }, res => log(JSON.stringify(res)));
```

The answer of `sendTo` is `{ sent: <number of devices>, errors: [...] }`. In Blockly use the block *control* with the same states.

### Expert settings

Visible in the instance settings with the expert mode switched on: update interval (how often the server sends the playback status, default 5 s), cover height (default 300 px, 0 = original size) and request timeout (default 10 s).

</details>

## Disclaimer

Jellyfin is a free software project. This adapter is not affiliated with or endorsed by the Jellyfin project. The Jellyfin logo is © the Jellyfin contributors ([jellyfin-ux](https://github.com/jellyfin/jellyfin-ux)), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Support

The adapter is free and stays free. If it is useful to you and you want to say thanks, you can support the development:

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Bug reports and ideas in the [issues](https://github.com/Schimi1983/ioBroker.jellyfin/issues) help just as much.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.5.0 (2026-12-24)

- (Schimi1983) The adapter can no longer be installed directly from GitHub, only from the ioBroker repository or npm; updates in the admin work as before
- (Schimi1983) Commands that cannot be carried out (app closed, nothing found, invalid text) are now acknowledged as well instead of staying open; the reason is in the log
- (Schimi1983) An invalid or empty value for `media.volume` or `media.seek` no longer sets the volume to 0 or jumps to the start
- (Schimi1983) If the server cannot be reached when the adapter starts, all devices are shown as not connected instead of keeping the old playback state
- (Schimi1983) A connection that was lost without notice (server crashed, network gone) is detected after about two minutes and set up again
- (Schimi1983) Devices deleted in the Objects tab are created completely when their app is connected again
- (Schimi1983) `sendTo` with an unknown command is answered with an error

### 0.4.0 (2026-12-12)

- (Schimi1983) New state `info.unreachable` per device (opposite of `info.reachable`), so vis, iot and device lists detect offline devices (closes #14)

### 0.3.1 (2026-11-30)

- (Schimi1983) Playlists on DLNA speakers did not start (server answered 400, the DLNA session has no user) – the playlist is now read as its owner
- (Schimi1983) DLNA speakers: `stop` is shown after a stop sent by the adapter, and `playPause` switches between pause and play based on the shown state

### 0.3.0 (2026-11-29)

- (Schimi1983) Playlists keep their order: the adapter sends the songs of playlists, albums and artists itself (Jellyfin sorted them by name)
- (Schimi1983) New `command.playAlbum` and `command.playArtist`; `command.playTitle` also finds artists
- (Schimi1983) DLNA speakers (Sonos, Denon …): after a pause sent by the adapter the state shows `pause`, because Jellyfin does not notice it
- (Schimi1983) README reworked: start something (table), while playing, DLNA speakers, more log messages explained
- (Schimi1983) Update of @iobroker/testing to 6.3.4 (#12)
- (Schimi1983) `media.shuffle` switches the random order of the current queue on and off (role `media.mode.shuffle`, only for apps that support it, e.g. the browser) (#9)

### 0.2.0 (2026-11-28)

- (Schimi1983) Start playlists: `command.playPlaylist` (with a selection list of all playlists), `command.playShuffled` (playlist, album, artist or series in random order) and `server.playlists`; `command.playTitle` also finds playlists (#8)
- (Schimi1983) README rewritten: setup, everyday use, music and playlists, remote control in VIS, which devices work how
- (Schimi1983) With log level "debug" the adapter logs what Jellyfin reports for each device (play/pause, position, volume, mute) whenever it changes - helps to find out whether a wrong state comes from Jellyfin or from the adapter

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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