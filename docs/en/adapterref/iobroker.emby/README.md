---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.emby.svg
BADGE-Stable version: https://iobroker.live/badges/emby-stable.svg
BADGE-Number of installations: https://iobroker.live/badges/emby-installed.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.emby.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.emby/actions/workflows/test-and-release.yml/badge.svg
BADGE-License: https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.emby
---
![Logo](admin/emby.png)
# ioBroker.emby

[![NPM version](https://img.shields.io/npm/v/iobroker.emby.svg)](https://www.npmjs.com/package/iobroker.emby)
[![Stable version](https://iobroker.live/badges/emby-stable.svg)](https://github.com/ioBroker/ioBroker.repositories)
[![Number of installations](https://iobroker.live/badges/emby-installed.svg)](https://www.iobroker.dev/adapter/iobroker-community-adapters/ioBroker.emby/statistics)
[![Downloads](https://img.shields.io/npm/dm/iobroker.emby.svg)](https://www.npmjs.com/package/iobroker.emby)
[![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.emby/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.emby/actions/workflows/test-and-release.yml)
[![License](https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.emby)](https://github.com/iobroker-community-adapters/ioBroker.emby/blob/master/LICENSE)

> [!IMPORTANT]
> This adapter cannot be installed from GitHub. Install it from the adapter list in ioBroker Admin.

**🇩🇪 Deutsche Anleitung: [docs/de/README.md](https://github.com/iobroker-community-adapters/ioBroker.emby/blob/master/docs/de/README.md)**

Connects ioBroker to your [Emby](https://emby.media) media server. You see in ioBroker what is playing on your Emby apps (TV, phone, tablet, web browser) and can control them, for example:

- show the title and poster of the current film or episode in your visualisation,
- pause the TV when the doorbell rings,
- show a message on the TV ("Someone is at the door"),
- turn the volume down at night.

## Quick start

1. **Install the adapter** from the adapter list in ioBroker Admin and create an instance.
2. **Create an API key in Emby:** open the Emby web interface, go to *Settings (gear icon) > Advanced > API Keys*, click *New API Key* (+) and enter a name, e.g. `ioBroker`. Copy the key. Without a key you can only see what is playing, but not control anything.
3. **Fill in the instance settings:**
   - *Address of the Emby server*: the IP address or host name **with port**, e.g. `192.168.0.100:8096`. You see it in the address bar of your browser when the Emby web interface is open.
   - *Secure connection (https)*: only tick it if you open Emby with `https://` (e.g. behind a reverse proxy).
   - *API key*: paste the key from step 2.
   - Save and close. The instance turns green as soon as it is connected to the server.
4. **Open an Emby app** (TV, phone, browser) and start something. Within a few seconds a folder with the name of the device appears in the object tree under `emby.0`. Emby only reports apps that are open, so every device appears the first time it is used.
5. **Use the objects** in your visualisation or scripts: what is playing is under `media`, the buttons and settings for controlling the device under `command` (see [Everyday use](#everyday-use) and [Objects](#objects)).

Requirements: Emby Server (tested with 4.10) that ioBroker can reach, Node.js 22.19 or newer, js-controller 6.0.11 or newer, Admin 7.7.22 or newer.

## Settings

| Setting | What it does | Recommendation |
| ------------- | ------------- | ------------- |
| Address of the Emby server | IP address or host name of the Emby server with port | e.g. `192.168.0.100:8096` |
| Secure connection (https) | Connects with https instead of http | Only if you open Emby with `https://` |
| API key | Allows ioBroker to control your Emby apps. Stored encrypted. | Always enter one |
| Devices to ignore | Devices that should not be shown in ioBroker, separated by commas. Enter the folder name under `emby.0` (or the value of `info.deviceId`). Folders already created can then be deleted in the object tree. | Leave empty |
| Delay before "paused" / "idle" | When playback stops, `media.state` waits this long before it changes. Between two episodes the state then stays `playing` instead of flickering. | 500 ms; increase (e.g. 3000) if the state still flickers between episodes |
| Update interval | How often ioBroker asks the server for the current state of all devices. Emby reports changes immediately anyway; this keeps `info.lastActivity` up to date and is needed for the automatic cleanup. | 60 s |
| Remove devices deleted in Emby | If you delete a device in Emby (*Settings > Devices*), its folder in ioBroker is removed too. | On |
| Remove inactive devices after (days) | Removes the folders of devices that have not been used for this many days, e.g. old phones or browsers. Scripts and history settings on these objects are lost. | 0 (never); e.g. 90 if many old devices pile up |

## Devices in ioBroker

Every Emby app gets its own folder under `emby.0`. The folder name is derived from the device ID that Emby assigns to the app, so it stays the same after restarts and reconnects. The display name of the folder is the device name in Emby; you can change it in Emby under *Settings > Devices*.

- Several browser tabs with Emby count as one device.
- Devices that are switched off keep their folder with `info.online = false`, so scripts and visualisations keep working. They are removed as described in [Settings](#settings) or can be deleted by hand.
- Long device IDs (e.g. of web browsers) are shortened to a 16-character code.

### Upgrade from 2.x to 3.0.0

Up to version 2.x the folder names were the Emby session IDs, which change when an app reconnects. From 3.0.0 on they are derived from the device ID. Existing objects are moved automatically on the first start (version 2.x) or as soon as the app is used again (version 1.3.0), including values, history settings and room/function assignments. Scripts, visualisations and aliases that use the old IDs have to be adjusted; the log shows `Migrated objects of "…" from <old id> to <new id>` for every device. History data already recorded stays under the old IDs.

## Everyday use

### Start something

Write the name into the matching field below `emby.0.<device>.command`. Upper and lower case do not matter, the Emby item id works as well.

| You want … | Field | Example |
| --- | --- | --- |
| a film, a series, an episode or a song | `playTitle` | `Home Alone` |
| a playlist | `playPlaylist` | selection list – or write the name |
| an album | `playAlbum` | `Thriller` |
| all songs of an artist | `playArtist` | `Michael Jackson` |
| any of these shuffled | `playShuffled` | name of a playlist, album, artist or series |

- **Order:** playlists play the way you created them in Emby, albums by track number, the songs of an artist album by album. A series starts with its first episode.
- **`playTitle` finds everything** – albums, artists and playlists too. If a song has the same name as its album, it may pick the song. Use `playAlbum` then.
- **`playShuffled` is not a switch:** the field starts the list once in random order. For the normal order, start again with `playPlaylist` or `playAlbum`.
- **Choosing a playlist:** `playPlaylist` offers all playlists of your server as a list, so you can use it directly as a drop-down in VIS. A new playlist shows up in the list within 10 minutes; by its name you can start it right away.
- The fields only exist for devices that can be remote controlled, and need the API key.

### While something is playing

- **Buttons:** set `command.toggleplay`, `pause`, `play`, `stop`, `next`, `previous` to `true`. `forward` jumps 30 s ahead, `rewind` 10 s back.
- **Jump:** set `command.seek` to a percentage, e.g. `50` for the middle. The position and `media.elapsed` count on every second while something plays.
- **Volume:** `command.volume` (percent) – or the buttons `volumeUp`, `volumeDown`, `togglemute`.
- **Repeat and shuffle:** `media.repeat` (`0` off, `1` all, `2` one) and `media.shuffle` for the current list. Only apps that report these functions get the fields.

## Objects

The tables are a reference for scripts and visualisations. `x` stands for the folder of a device.

### Adapter

| Object | Description |
| ------------- | ------------- |
| info.connection | `true` while ioBroker is connected to the Emby server |
| server.name | Name of the Emby server |
| server.version | Version of the Emby server |
| server.updateAvailable | `true` if a server update is available |
| server.restartPending | `true` if the server has to be restarted (e.g. after a plugin update) |
| server.refreshLibrary | Button: scans all libraries |
| server.activeDevices | Number of devices connected to the server |
| server.playingDevices | Number of devices playing right now |
| server.playlists | All playlists of the server (JSON list with id, name and number of entries) |

The server states are read every 10 minutes and need the API key.

### Info

| Object | Description | Info |
| ------------- | ------------- | ------------- |
| x.info.online | Session is currently reported by the server | `false` after the client was closed or switched off |
| x.info.unreachable | Opposite of `info.online` | `true` while the client is switched off. Used by visualisations and voice assistants to show the device as offline |
| x.info.deviceId | Emby device ID of the client | |
| x.info.sessionId | Current Emby session ID | Changes when the client reconnects |
| x.info.deviceName | Name of the device |  |
| x.info.userName | Name of the user logged in on the device |  |
| x.info.supportedCommands | Commands supported by the client (JSON array) |  |
| x.info.lastActivity | Time of the last activity reported by the server | Timestamp (ms). Emby keeps sessions of closed clients for a while, so this shows whether a client is really in use |

### Media

| Object | Description | Info |
| ------------- | ------------- | ------------- |
| x.media.state | State of the client | `playing`, `paused`, `idle` |
| x.media.title | Title of the item |  |
| x.media.originaltitle | Original title |  |
| x.media.description | Description of the item |  |
| x.media.type | Type of the item | `Episode`, `Movie`, `Audio`, `None`, … |
| x.media.seriesName | Name of the series | Only for episodes, otherwise empty |
| x.media.seasonName | Name of the season | Only for episodes, otherwise empty |
| x.media.endtime | Expected end of playback | `HH:MM` |
| x.media.elapsed | Playback position in seconds | `null` if unknown. Counts on every second while playing |
| x.media.duration | Duration of the item in seconds | `null` if unknown |
| x.media.rating | Community rating | `null` if unknown |
| x.media.agerating | Official age rating |  |
| x.media.year | Production year | `null` if unknown |
| x.media.genres | Genres (comma separated) |  |
| x.media.tags | Taglines (comma separated) |  |
| x.media.backdropimage | Backdrop image tags (comma separated) |  |
| x.media.ratio | Aspect ratio of the primary image | `null` if unknown |
| x.media.isMuted | Client is muted | Not all clients report this |
| x.media.artist | Artist of the song | Only for music, otherwise empty |
| x.media.album | Album of the song | Only for music with an album tag, otherwise empty |
| x.media.episode | Episode number | Only for episodes |
| x.media.itemId | Emby id of the item | Can be written to `command.playTitle` to start the same item again |
| x.media.repeat | Repeat | `0` off, `1` all, `2` one. Writable, only for apps that support it |
| x.media.shuffle | Shuffle the current list | Writable, only for apps that support it |

### Posters

| Object | Description | Info |
| ------------- | ------------- | ------------- |
| x.posters.main | URL of the main poster (movie or series) |  |
| x.posters.season | URL of the season poster | Only for episodes |
| x.posters.episode | URL of the episode image | Only for episodes |

### Commands

Only created for clients that support remote control, and only for commands the client reports.

| Object | Description | Info |
| ------------- | ------------- | ------------- |
| x.command.play | Resume playback | Button |
| x.command.pause | Pause playback | Button |
| x.command.toggleplay | Toggle play/pause | Button |
| x.command.stop | Stop playback | Button |
| x.command.next | Next item (episode, track) | Button |
| x.command.previous | Previous item | Button. The iOS app goes back reliably only after the item has played for a few minutes (see [Tested clients](#tested-clients)) |
| x.command.seek | Playback position in % | Also shows the current position (counts on while playing); write a value 0-100 to jump there |
| x.command.forward | Skip 30 s forward | Button |
| x.command.rewind | Skip 10 s back | Button |
| x.command.playTitle | Play a film, series, episode or song | Name or item id, see [Start something](#start-something) |
| x.command.playPlaylist | Play a playlist | Name or item id; offers the playlists of the server as selection |
| x.command.playAlbum | Play an album | Name or item id |
| x.command.playArtist | Play all songs of an artist | Name or item id |
| x.command.playShuffled | Play a playlist, album, artist or series in random order | Name or item id |
| x.command.generalCommand | Send any general command of the Emby API | JSON, e.g. `{"Name": "SetSubtitleStreamIndex", "Arguments": {"Index": 2}}`. The names the client supports are in `info.supportedCommands` |
| x.command.mute | Mute | Button |
| x.command.unmute | Unmute | Button |
| x.command.togglemute | Toggle mute | Button |
| x.command.goHome | Go to the home screen | Button |
| x.command.goToSearch | Open the search | Button |
| x.command.back | Navigate back | Button |
| x.command.volumeUp | Louder | Button, only for apps that support it |
| x.command.volumeDown | Quieter | Button, only for apps that support it |
| x.command.volume | Volume 0-100 | Also shows the current volume reported by the client. The Android TV apps do not change the volume (see [Tested clients](#tested-clients)) |
| x.command.message | Show a short message | Text. The apps show it only for about 2-3 seconds. For important messages use `command.dialog` |
| x.command.dialog | Show a dialog that stays until it is closed | `Header\|Text`, without `\|` the header is "ioBroker" |

## Messages from scripts (sendTo)

Shows a message on a client, e.g. when the doorbell rings:

```js
sendTo('emby.0', 'message', {
    text: 'Someone is at the door',
    header: 'Doorbell', // optional, default "ioBroker"
    timeoutMs: 10000, // optional; without it the message stays until it is closed (recommended)
    device: 'Living room TV', // optional: device name, object ID, device ID or session ID; without it all connected clients that can show messages
}, result => log(JSON.stringify(result))); // { result: 'ok', sent: ['<object id>', ...] } or { error: '...' }
```

A plain string is accepted too: `sendTo('emby.0', 'message', 'Hello')`.

How long a message stays is decided by the app: with `timeoutMs` all tested apps showed it only for about 2-3 seconds, whatever the value. Without `timeoutMs` the message stays until it is closed (in the web client as a popup). For a doorbell, leave out `timeoutMs`.

## Tested clients

The adapter sends the same commands to every client; what happens depends on the Emby app. Tested with Emby Server 4.10.2:

| | Web client (Firefox) | Android phone | iPad (iOS) | Android TV (NVIDIA Shield, Fire TV) |
| --- | --- | --- | --- | --- |
| Play, pause, stop, seek, next | ✓ | ✓ | ✓ | ✓ |
| Previous | ✓ | ✓ | only after a few minutes of playback, otherwise the app restarts the item or skips forward | ✓ (tested after a few minutes of playback) |
| Volume, mute | ✓ | ✓ | ✓ | – (no effect) |
| Message with display time (`command.message`, `timeoutMs`) | about 2-3 s | about 2-3 s | about 2-3 s | about 2-3 s |
| Dialog (`command.dialog`, message without `timeoutMs`) | ✓ (popup) | ✓ | ✓ | ✓ |

Web browsers may block playback that is started without a click in the tab (autoplay).

## Problems?

| Problem | Solution |
| ------------- | ------------- |
| The instance stays red / yellow | Check the address and port (open `http://<address>` in a browser on the same network) and the *Secure connection* setting. The log of the instance shows the reason. |
| No device appears | Emby only reports apps that are open. Open an Emby app or the web interface and start something. Check that the device is not in *Devices to ignore*. |
| There is no `command` folder / buttons do nothing | Enter an API key. Some apps do not support remote control at all; the commands an app supports are listed in `info.supportedCommands`. |
| Volume and mute have no effect on the TV | The Emby apps for Android TV (NVIDIA Shield, Fire TV) ignore these commands, see [Tested clients](#tested-clients). |
| A message disappears after 2-3 seconds | That is decided by the app. Use `command.dialog` or `sendTo` without `timeoutMs`, see [Messages from scripts](#messages-from-scripts-sendto). |
| `media.state` jumps to `idle` between two episodes | Increase *Delay before "paused" / "idle"*. |
| Log: `nothing found for "…"` | Check the spelling, or start the item by its id (`media.itemId` of a device that played it, or the number at the end of the item's address in the Emby web interface). Albums are only found if the songs have album tags. |
| Started in the Emby web interface, but it stays paused | Browsers only play sound after a click on the page. Click once in the Emby tab (or press play there), then the commands work. |
| `media.elapsed` / `command.seek` lag behind or `forward` does nothing in the web interface | While the web interface converts music, it reports no position and cannot jump. The adapter then counts the time from when it sees the playback start. |
| Old devices pile up | Delete them in Emby (*Settings > Devices*) or set *Remove inactive devices after (days)*. |

## Credits

This adapter would not have been possible without the great work of @thewhobox <iobroker@mikegerst.de>, who wrote the initial versions of this adapter and donated it to the iobroker-community-adapters organization.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 3.4.0 (2026-12-24)

- (Schimi1983) Corrected the roles of `info.userName`, `media.seriesName` and `media.episode` - only scripts or visualizations that search data points by role are affected and have to be adapted
- (Schimi1983) Volume, position, repeat and shuffle return to the actual value if a command could not be carried out (device switched off, invalid value, server error) instead of keeping the written value
- (Schimi1983) Repeat and shuffle are confirmed right after they were sent, also for apps that do not report them back
- (Schimi1983) The server address may be entered with http:// or https:// in front or with spaces around it; an invalid address is logged as warning only once instead of every 5 seconds
- (Schimi1983) Deleted devices no longer leave a single playlist object behind

### 3.3.0 (2026-12-09)
- (Schimi1983) New state info.unreachable per device (opposite of info.online, role indicator.maintenance.unreach), so visualisations and voice assistants detect offline devices

### 3.2.0 (2026-12-05)
- (Schimi1983) Start something on a device by name or id: commands playTitle, playPlaylist (with selection list), playAlbum, playArtist and playShuffled; new state server.playlists
- (Schimi1983) Playback position (media.elapsed, command.seek) counts on every second while playing
- (Schimi1983) New states media.repeat and media.shuffle (writable), media.artist, media.album, media.episode, media.itemId, server.activeDevices and server.playingDevices; new buttons volumeUp, volumeDown, forward (30 s) and rewind (10 s), sent as a jump because the Emby apps ignore the fast-forward command
- (Schimi1983) Object names in all 11 languages, corrected description texts (nl, pl, uk)
- (Schimi1983) After a lost connection the adapter reconnects after 5 s (doubled up to 60 s) and logs only the first failure as warning
- (Schimi1983) German manual in docs/de/README.md

### 3.1.2 (2026-11-17)
- (Schimi1983) Repository checker suggestions: @iobroker/testing updated to 6.3.2, .vscode/settings.json with JSON schemas added
- (Schimi1983) README rewritten for users without technical background (quick start, settings with recommendations, problem solving); texts of the settings page made clearer in all languages

### 3.1.1 (2026-11-04)
- (Schimi1983) Roles of existing states corrected to the official ioBroker state roles (e.g. button.play, media.genre, media.cover, text); object IDs and values are unchanged

## License

MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2023 thewhobox <admin@mikegerst.de>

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