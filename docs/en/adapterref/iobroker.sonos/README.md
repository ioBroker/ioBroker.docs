![Logo](admin/sonos.png)
# ioBroker.sonos

![Number of Installations](http://iobroker.live/badges/sonos-installed.svg)
![Number of Installations](http://iobroker.live/badges/sonos-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.sonos.svg)](https://www.npmjs.com/package/iobroker.sonos)

![Test and Release](https://github.com/ioBroker/ioBroker.sonos/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/sonos/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sonos.svg)](https://www.npmjs.com/package/iobroker.sonos)

Control and monitor SONOS devices with ioBroker.

## Widgets

The adapter ships one widget for both visualisation adapters. Both are installed with the adapter;
**vis** and **vis-2** are restarted automatically, and the editor needs a hard reload (Ctrl+F5).

**Sonos Control** switches rooms, controls playback, forms groups and starts favorites, playlists,
queue tracks, recent tracks and sources. Bind it to an *instance*, for example `sonos.0` - not to a
single state such as `play`. The widget discovers every speaker of that instance on its own.

Every discovered speaker appears as a chip at the top. Group membership is toggled with the
checkboxes. If a room belongs to a group, the now-playing area shows the track of the group, not the
last local title of that room. The library buttons (**Favorites**, **Playlists**, **Queue**,
**Recent**, **Sources**) open a sheet below them. **Recent** lists the last tracks of the selected
room.

![Sonos Control - player](img/widget-player.png)

*Rooms, grouping and now-playing*

![Sonos Control - favorites](img/widget-favorites.png)

*The library buttons open a sheet below the rooms*

![Sonos Control - sources](img/widget-sources.png)

*Sources: TuneIn, the music library, network shares, line-in and TV HDMI*

![Sonos Control - TV HDMI](img/widget-hdmi.png)

*TV HDMI: title TV, format, mute, night sound and speech enhancement*

### vis-2 and vis 1

There are two implementations of **Sonos Control** under the same template id `tplSonosControl`:
a React one for vis-2 (`src-widgets`) and the original jQuery one for vis 1 (`widgets/sonos.html`).

Each editor only ever shows one of them. Because the adapter declares `common.visWidgets`, vis-2
skips `widgets/sonos.html` completely and loads the React widget; vis 1 does not know about React
widget sets and loads the jQuery one. Views that were built with the vis-1 widget keep their
`oid` binding when they are opened in vis-2.

vis-2 additionally offers **Sonos room**, one speaker as a compact card with cover, title, transport
and volume. Its last button opens the same source selection in a dialog, so a single card can also
start a favorite, a playlist or a source. It has no vis-1 counterpart.

In vis-2 each part of Sonos Control (rooms, groups, volume, library) can be switched off, and the
widget can start on a given room.

### Sources

**Sources** browses TuneIn radio, the music library, network shares and line-in through the
speaker's content directory. Music services are listed only when the household actually reports
them, and services with a SMAPI catalog (Spotify for example) can be searched after a one-time
sign-in. Services without such a catalog only show what is already saved in the Sonos app as a
favorite or playlist.

**TV** appears only on speakers that really have an HDMI or optical input (Arc, Beam, Playbar,
Playbase, Ray, Amp). On the TV input there is no transport control - play, pause, seek, next and
previous are not offered; mute, night sound and speech enhancement are.

## Widgets for ioBroker.devices

Besides the vis widgets the adapter delivers two widgets for the dashboard of the
**ioBroker.devices** adapter. They are added there with **+ → SONOS player** / **SONOS rooms**, and
every widget is configured with its own settings dialog - no state has to be picked by hand.

**SONOS player** is one speaker. The settings ask for the instance and the speaker; the list of
speakers comes from the adapter itself, so it always matches the devices on the *SONOS devices* tab.

| Size      | What is shown                                                                       |
|-----------|-------------------------------------------------------------------------------------|
| 1x1       | The cover as background, the speaker, title, artist, play state and the progress    |
| 2x0.5     | A strip: cover thumbnail on the blurred cover, the speaker, title, artist, progress |
| 2x1, 2x2  | The large cover with the speaker and play state on it, title, artist and progress   |

The tiles are built like the media player of ioBroker.devices: a click opens the full player as a
dialog - cover, title, artist and album, the progress slider to jump within the track, previous /
play-pause / next, shuffle, repeat (off → all → one track), mute, volume and the source selection.

Cover, progress, volume, the shuffle/repeat buttons and the source button can be switched off
individually. On a speaker that plays its TV input, the transport buttons and the progress are
hidden because the HDMI input cannot be controlled - mute, volume and the source selection stay.

The source button opens the same selection the vis widget shows - favorites, playlists, the queue,
recently played and the browsable sources of the speaker - as a second dialog on top of the player.

**SONOS rooms** is the whole household in one widget: how many speakers are playing, what each of
them plays, and their volume. The small sizes show the counter and open the list in a dialog; 2x1
and 2x2 show the list directly.

Every row also has a source button that opens the source selection for that speaker, so a
favorite or a playlist can be started without leaving the overview.

It also forms groups: the link button of a speaker marks it as the group master, and the link
button of every other speaker then adds it to that group or removes it again. Clicking the master a
second time leaves the mode.

## Web components

The same two widgets - and the Control tab of the instance settings - also exist as web components
for every host that supports [`@iobroker/web-components`](https://github.com/ioBroker/web-components) -
Aura, vis-2, ioBroker.devices, admin. The adapter lists them in `common.webComponents`; each one is a single ES
module with a manifest next to it in `admin/webcomponents/`. React comes from the host, the
component itself only talks to the socket of the host - nothing has to run in the adapter for it.

| Element               | Name                 | What it shows                                                                                                                                             |
|-----------------------|----------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|
| `<iob-sonos-player>`  | SONOS player         | One speaker: cover, title, artist, progress, previous / play-pause / next, shuffle, repeat, mute, volume and the source selection                         |
| `<iob-sonos-rooms>`   | SONOS rooms          | Every speaker of an instance: what it plays, play/pause, volume, the source selection and the grouping with the link buttons, as in the devices widget    |
| `<iob-sonos-control>` | SONOS control centre | The Control tab of the instance settings as a dashboard: every speaker with what it plays, and for the selected one the player, its group and its library |

**SONOS player** is configured with the channel of the speaker (`sonos.0.root.<speaker>`) - the
instance comes from it - and an optional title. Cover, progress, shuffle/repeat, volume and the
source button can be switched off, and two optional rows from the vis-2 player can be switched on:
the chips to switch to another speaker of the instance, and the group toggles. The player follows
the size of its box: the parts that do not fit are left out, down to a strip with the speaker, the
title, a play button and a button that opens the whole player in a dialog. On the TV input of a
soundbar it shows night sound and speech enhancement instead of the transport.

**SONOS rooms** is configured with the instance. Volume, the source button and grouping can be
switched off, and speakers that are not reachable can be hidden. A low box shows only how many
speakers are playing; a click opens the list in a dialog.

**SONOS control centre** is configured with the instance and optionally the speaker that is
selected first. On the left it lists every speaker with what it plays; on the right it shows the
player of the selected one (cover, title, progress, transport, volume), its group (add and remove
speakers, group volume) and its library - favorites, playlists, queue, recently played and the
sources and music services to browse. The list of speakers, the group and the library can be
switched off. In a narrow box the speakers become a row of buttons on top, and in a narrow or low
box the player, the group and the library are shown one at a time, picked with tabs. While the
instance is stopped it says so.

All of them take an accent color; everything else comes from the theme of the host, light or dark.

## Control tab in admin

The instance settings have a third tab, **Control**. It is the same player as in vis, but inside
admin: pick a speaker on the left and control it on the right - transport, progress, volume,
grouping, and the library with favorites, playlists, queue, recently played and sources.

This is meant for checking that a freshly added speaker really answers, without leaving the adapter
configuration. The tab talks to the running instance, so it stays empty while the instance is
stopped.

The same view is available for dashboards as the web component **SONOS control centre**
(`<iob-sonos-control>`, see [Web components](#web-components)).

## Control page in the browser

The adapter ships a control page for the **web** adapter. It is reachable at

```
http://<ioBroker>:8082/sonos/
```

and offers the same as the vis widget: the room chips, what is playing with its cover, transport,
progress, volume, the grouping checkboxes and the source selection with favorites, playlists,
queue, recently played and the browsable sources of the speaker.

No web extension is involved. `iobroker upload sonos` puts the `www/` folder of the adapter into
its ioBroker file storage, and the web adapter serves it from there - its catch-all route reads the
first path segment of the URL as the adapter name. That is the same mechanism the adapter already
uses to hand a TTS file to a speaker.

The page talks to ioBroker through the socket of the web instance that serves it, so it inherits
that instance's authentication and its user rights. The socket client is not bundled: the page asks
the web adapter for `socket.io.js` and gets whatever that instance uses - socket.io or
`@iobroker/ws`.

`?instance=sonos.1` pins the page to one instance, `?room=Kitchen` opens it on a given speaker.
Without them the page falls back to the instance and the speaker it was used with last, both
remembered in the browser; only when nothing is remembered yet does it open the first instance and
its first speaker.

In admin the page also appears as a tile on the overview, next to the tiles of the other adapters.

## Reachability
Every speaker is checked every 30 seconds whether it accepts a connection. Two states show the result:
* **`alive`**: `true` while the speaker is reachable (role `indicator.reachable`)
* **`unreach`**: the inverse of `alive`, `true` while the speaker is not reachable (role `indicator.maintenance.unreach`).
  The type-detector reads this one for the devices and dashboards; it has deprecated `indicator.reachable`

`alive` turns `false` only after two failed checks in a row, so that one lost packet on Wi-Fi does not flip it.

## Handling of groups
* States for handling SONOS groups:
   * **`coordinator`**: set/get the coordinator, so the SONOS device which is the master and coordinating the group. It requires the IP address (channel name) of the SONOS device to be the coordinator, but with underscore `_` instead of dot `.`, so use for example `192_168_0_100` for IP address `192.168.0.100`. If the device does not belong to any group, then the value is equal to the own channel name (IP).
   * **`group_volume`**: the volume of the group
   * **`group_muted`**: mute status of the group.
   * **`add_to_group`**: Add a certain SONOS device to the SONOS device under which this state is. Use IP address with underscores (see above).
   * **`remove_from_group`**: Remove a certain SONOS device from the SONOS device under which this state is. Use IP address with underscores (see above).

*) These states will be updated if changes are made in the SONOS app.

## Stereo pairs
Two speakers paired to one room in the SONOS app - one plays left, the other right - are controlled
through one of them only, SONOS hides the other one. Every channel shows whether its speaker
belongs to a pair:
* **`pair_role`**: `left` or `right` for a speaker of a stereo pair, empty otherwise
* **`pair_partner`**: the other speaker of the pair, as IP address with underscores like `coordinator`, e.g. `192_168_1_21`

The channel of a paired speaker also gets a description in the object tree that names its partner
and tells which of the two controls the pair. The hidden speaker reports no playback and no volume
and takes no commands: use the channel of its partner. It needs no channel of its own; if it has
one, only `alive` and what belongs to the device itself - `led`, `button_lock`, the battery - work there.

## Battery
Speakers with a battery - Move and Roam - get two more states as soon as they report it:
* **`battery_level`**: the charge in percent
* **`battery_charging`**: `true` while the speaker is on its charging base or on USB power

The battery is read every 5 minutes. A speaker that is asleep keeps its last values, `alive`
shows whether they are current. Only S2 firmware reports the battery this way.

## Status LED, button lock and sleep timer
* **`led`**: switches the status LED of the speaker on or off
* **`button_lock`**: `true` locks the buttons on the speaker
* **`sleep_timer`**: minutes until the group stops playing. Write the minutes to set the sleep
  timer, `0` to cancel it. It belongs to the group, so every speaker of the group shows the same
  time, and writing it on any of them sets it for the whole group.

`led` and `button_lock` are created as soon as a device reports them, so a device without buttons
gets no `button_lock`. They are read every 5 minutes, `sleep_timer` every minute.

A Boost or a Bridge is no player, so the search does not find it. To switch its status LED, add its
IP address to the devices in the settings; `led` then appears under its channel.

## Alarms
The alarms of the SONOS app are under `sonos.0.alarms`, one channel per alarm, named by the ID that
SONOS gave it, e.g. `sonos.0.alarms.17`. Changes made in the SONOS app show up within a minute.

Every alarm has these states, all but `next_start` can be written:
* **`enabled`**: switches the alarm on or off
* **`time`**: start time as `hh:mm`, in the local time of the SONOS household
* **`recurrence`**: `ONCE`, `DAILY`, `WEEKDAYS`, `WEEKENDS` or `ON_` followed by the days, 0 is Sunday: `ON_135` rings on Monday, Wednesday and Friday
* **`duration`**: how long the alarm plays, `hh:mm`
* **`volume`**: 0 to 100
* **`room`**: the room that plays the alarm; write the name or the IP address of another speaker to move the alarm there
* **`source`**: what the alarm plays; write the title of a SONOS favorite, a URI or `SONOS Chime`
* **`play_mode`**: `NORMAL`, `REPEAT_ALL`, `SHUFFLE_NOREPEAT` or `SHUFFLE` (shuffle and repeat)
* **`include_grouped`**: the rooms grouped with the room play the alarm too
* **`next_start`**: when the alarm rings next, as a timestamp in ms; `null` while it is disabled
* **`delete`**: deletes the alarm

To create an alarm, write JSON to `sonos.0.alarms.create`. Only `room` and `time` are required, the
other settings are named like the states above:
```json
{"room": "Bedroom", "time": "06:45", "recurrence": "WEEKDAYS", "volume": 15, "source": "Radio Bob"}
```
Settings that are left out start as daily, for one hour, with the SONOS chime at volume 20.

Every speaker also has **`alarm_next`**: when the next enabled alarm of its room rings. A script can
use it, for example, to switch on a wake-up light ten minutes before the music starts:
```js
let timer;
on({ id: 'sonos.0.root.192_168_1_50.alarm_next' }, obj => {
    clearTimeout(timer);
    if (obj.state.val) {
        timer = setTimeout(() => setState('hue.0.Bedroom.on', true), obj.state.val - 10 * 60000 - Date.now());
    }
});
```
`next_start` and `alarm_next` are calculated in the time zone of the ioBroker host, which has to be
the one of the SONOS household.

## For AI agents
`sendTo('sonos.0', 'help', {})` answers `{ help: '...', commands: [{ command, write }] }`: a text for an AI agent
(e.g. ioBroker.pi-agent, or the MCP server with `send_to`) that describes the speakers and their states, groups,
favorites and playlists, browsing the music library and the music services with `media_browse` and `media_play`,
announcements, the alarms and the messages, and how to act (rooms instead of channels, changes only on request,
check the result). `commands` lists the messages, `write: true` for the ones that change something (`send`,
`play`, `playSound`).
An unknown message answers `{ error, commands }` with the list of all messages; before it answered with the message
itself.

The messages `getPlayers`, `getMedia`, `play` and `playSound` follow the shared catalog of commands of
ioBroker.assistant (marked with `standard` in `commands`), so every player adapter can be called the same way:
- `getPlayers` answers `{ players: [{ id, name, room, roomId, online, active, kinds }] }`.
- `getMedia { list: "favorites" | "playlists", search?, limit?, offset? }` answers `{ items: [{ type, uri, name, image? }] }`.
- `play { uri?, device?, positionSec?, shuffle? }` plays an item of `getMedia`, a URL or resumes, and answers
  `{ ok: true, device }` when the speaker plays (`pending: true` after 12 s) or `{ error, reason }`.
- `playSound { url | file, device?, room?, volume? }` plays a sound like `tts` on one speaker, the speakers of a room
  or all, and answers `{ ok: true, devices }` when it was played.

## Using it with the sayIt adapter
To use the [sayit adapter](https://github.com/ioBroker/ioBroker.sayit) with this SONOS adapter, ensure that the [web adapter](https://github.com/ioBroker/ioBroker.web) is instantiated and running too. The web adapter is required to allow the SONOS adapter to read the generated MP3 file from the sayit adapter.

sayIt writes the URL of the MP3 file to `sonos.X.root.<speaker>.tts`, and the speaker loads it from
the web adapter. So the speakers must be able to reach that URL: the web adapter must not require
authentication, and the address in the URL must be the one of the ioBroker host in your network.

If the speaker cannot play a file - it cannot load the URL or does not support the format - the
adapter logs the error, gives the speaker its volume and playback back and goes on with the next
announcement. Older versions left the volume at 0 and did not play any announcement afterwards
until the adapter was restarted.

## Favorites & Queue in VIS
Use states `favorites_list_html` and `queue_html` to show playlists and current queue with basic HTML widget in VIS. By clicking on a row, the playlist or track will be played immediately.

Writing `favorites_set` or `playlist_set` starts the favorite or playlist. Set **`autoplay`** of
the speaker to `false` to only load it without starting playback (default `true`).

For an own UI the same lists are available as JSON: `favorites_list_array`, `playlist_list_array`
and `queue_array`. `queue` joins the tracks with a comma and cannot be split back reliably, so use
`queue_array` - it carries one `{ artist, title, album, cover }` entry per track, and the index of
an entry is the value for `current_track_number`.
Format the table with the following CSS classes:

### Favorites
* `sonosFavoriteTable`: whole favorite table
* `sonosFavoriteRow`: rows with favorite information
* `sonosFavoriteNumber`: Number of favorites
* `sonosFavoriteCover`: Album art of favorite (grab image with `.sonosFavoriteCover img`)
* `sonosFavoriteTitle`: Name of favorite

### Queue
* `.sonosQueueTable`: whole table
* `.sonosQueueRow`: rows containing track information
* `.currentTrack`: added to the row containg the current playing track
* `.sonosQueueTrackNumber`: Number or track
* `.sonosQueueTrackCover`: Album art of track (grab image with `.sonosQueueTrackCover img`)
* `.sonosQueueTrackArtist`: Name of artist
* `.sonosQueueTrackAlbum`: Name of album (use `display:none`if not needed)
* `.sonosQueueTrackTitle`: Name of title

For long lists add `overflow:auto;` or `overflow-y:auto;` to basic HTML widget.
Please note: highlighting current playing favorite is not supported.

### Sample CSS
```
.sonosFavoriteTable {
    color: #bbb;
    font-size: 12px;
}
.sonosFavoriteRow {
    cursor: pointer;
}
.sonosFavoriteNumber {}
.sonosFavoriteCover img {
    width: 30px;
    height: 30px;
}
.sonosFavoriteTitle {}

.sonosQueueTable {
    color: #bbb;
    font-size: 12px;
}
.sonosQueueRow {
    display: table-row;
    cursor: pointer;
}
.sonosQueueRow.currentTrack {
    color: #fff;
    font-weight: bold;
}
.sonosQueueTrackNumber {}
.sonosQueueTrackCover img {
    width: 30px;
    height: 30px;
    display: table-column;
}
.sonosQueueTrackArtist {
    display: table-row;
}
.sonosQueueTrackAlbum {
    display: none;
}
.sonosQueueTrackTitle {
    display: table-row;
}
```

## Development

Five front-ends live next to the adapter, all built with vite - the first three additionally with
module federation:

| Sources              | Build output           | Loaded by                                                      |
|----------------------|------------------------|----------------------------------------------------------------|
| `src-widgets/`       | `widgets/sonos/`       | vis-2                                                          |
| `src-admin/`         | `admin/custom/`        | the **Control** tab of the instance settings                   |
| `src-devices/`       | `admin/dm-widgets/`    | the dashboard of ioBroker.devices                              |
| `src-web/`           | `www/`                 | the **web** adapter, at `/sonos/`                              |
| `src-webcomponents/` | `admin/webcomponents/` | every host of web components (Aura, vis-2, devices, admin)     |

```bash
npm run npm            # install the adapter and all five front-ends
npm run build          # all five of them plus the adapter - what CI and npm publish run
npm run build:widgets  # the vis-2 widget set         -> widgets/sonos/
npm run build:web      # the control page             -> www/
npm run build:admin    # the Control tab component    -> admin/custom/
npm run build:devices  # the ioBroker.devices widgets -> admin/dm-widgets/
npm run build:wc       # the web components           -> admin/webcomponents/
npm run build:all      # the same as build, in a single tasks.mts run
```

All of them are driven by `tasks.mts`, which node runs straight from source with its own type
stripping - there is no build step for the build script, but `npm run check:ts` type-checks it and
rejects syntax that could not be stripped.

`admin/custom/` and `admin/dm-widgets/` are committed, because a cold module federation build
pre-builds the whole shared GUI stack and takes several minutes. `npm run build` rebuilds them
together with everything else, `npm run build:admin` / `npm run build:devices` rebuild only one of
them - either way, commit the output when something below `src-admin/` or `src-devices/` changed.

`admin/webcomponents/` is committed as well. Every web component is a vite build of its own
(`vite build --mode player|rooms`), because a host imports exactly one file per component; the
build also writes the manifest next to the module and fails if it does not pass the check of
`@iobroker/web-components`. The texts are taken from the i18n files of `src-devices` and
`src-widgets`, the names from the ioBroker.devices widgets in `io-package.json`.

`src-devices` has a dev harness: `cd src-devices && npm start` opens the widgets on
`http://localhost:3000` against a real ioBroker admin on `localhost:8081`, so they can be developed
without rebuilding into `ioBroker.devices` every time.

`src-web` has the same: `cd src-web && npm start` serves the control page on
`http://localhost:3000` and proxies the socket, the socket client and the cover images to a web
instance on `localhost:8082`. The page recognises its dev server by that port, so it cannot be
changed - and because `src-devices` listens on 3000 as well, only one of the two harnesses can run
at a time.

## To Do
* Make `@svrooij/sonos` the default once the experimental backend has proven itself on real
  households, and drop `sonos-discovery`

## Configuration
- Web server - [optional] If web server enabled or not
- Update of elapsed time(ms) - Interval in ms how often to update elapsed timer when the title is playing. (Default 2000)
- Fade in (text2speech) - Interval in ms over which the volume is raised at the start of an announcement. 0 disables the fade in. (Default 0)
- Fade out (text2speech) - Interval in ms over which the volume is lowered at the end of an announcement. 0 disables the fade out. (Default 0)
- Sonos library - which client library talks to the speakers, see below
- Event port - only for `@svrooij/sonos`: the TCP port the speakers send their events to. Change it only if another program already uses it. (Default 6329)
- Household ID - [optional] the SONOS system the instance attaches to, see below

### Several SONOS systems in one network
With two SONOS systems (households) in the same network, e.g. an S1 and an S2 system, both answer
the discovery. The adapter therefore asks the configured speakers for their household on start and
attaches only to the household of the first one that answers; the log tells which one
(`Using SONOS household ... (from <ip>)`). The field `Household ID` in the settings overrides that,
leave it empty to read it from the configured speakers.

To control both systems, use one instance per household, each configured with the speakers of its
own household.

### Speakers with a new IP address
The channel of a speaker is named after the address it had when it was added (`root.192_168_1_50`).
The first time the speaker is found at that address, the channel is bound to its serial id
(`RINCON_...`, stored in `native.uuid` of the channel). If the router gives the speaker another address
later, it keeps its channel and its states - scripts and views keep working - and the log tells the
new address once. Another speaker that gets the old address does not take the channel over. The
search in the settings does not offer a moved speaker a second time.

A speaker that replaces another one - e.g. a new model that gets the fixed address of the old one -
takes the channel over with its states as soon as the old speaker is no longer part of the SONOS
system; remove it in the SONOS app if it is still listed there. While the old speaker belongs to the
system, also under another address, the channel stays with it and the log says so once. To hand the
channel over anyway, delete `uuid` in the native part of the channel (Admin → Objects) and restart the
instance.

### Sonos library

The adapter ships two client libraries and the setting picks one. Nothing else changes:
the states, their names and their values are the same either way.

| Setting                         | Library           | Status                               |
|---------------------------------|-------------------|--------------------------------------|
| `sonos-discovery (default)`     | `sonos-discovery` | What the adapter has always used     |
| `@svrooij/sonos (experimental)` | `@svrooij/sonos`  | Maintained replacement, being tested |

`sonos-discovery` has not seen a release since 2022 and one of its dependencies broke the
adapter on start, so the replacement is being prepared. It is offered here so that it can be
tried on real households - there is no SONOS hardware in the CI, and the parts that only real
speakers exercise cannot be covered by tests.

If you try it, the interesting cases are grouping speakers and dissolving the group again,
announcements over running playback, starting a favorite or a playlist, the TV input on a
soundbar, and searching a music service. **Switch back to the default if anything misbehaves**
and please report what you saw - the setting exists so that nobody has to downgrade the
adapter to get a working state back.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
## Changelog
### 4.9.2 (2026-12-19)
* (@GermanBluefox) The adapter no longer stops (UNCAUGHT_EXCEPTION) when a speaker does not answer a request of sonos-discovery in time or answers with an error; it logs a warning instead (#432)

### 4.9.1 (2026-12-19)
* (@GermanBluefox) TTS: if the transport of the speaker is not the queue (e.g. a soundbar falling back to the direct URI of the last announcement), the announcement is set via the transport URI and the previous transport URI is restored afterwards (#465)
* (@GermanBluefox) Fixed: `remove_from_group` did nothing without a log entry for some speakers (#464)
* (@GermanBluefox) Radio favorites (e.g. x-rincon-mp3radio) are started directly with their metadata, so the station artwork is kept (#463)
* (@GermanBluefox) With several SONOS systems (e.g. S1 and S2) in one network, the adapter attaches only to the household of the configured speakers instead of the first one that answers the discovery; an optional `Household ID` in the settings overrides it (#462)
* (@GermanBluefox) `speech.playSound` with a file from the ioBroker file storage that is empty or missing answers `NOT_FOUND` instead of failing; updated `@iobroker/types` to 8.0.0

### 4.9.0 (2026-12-05)
* (@GermanBluefox) Added the state `unreach` (role `indicator.maintenance.unreach`), the inverse of `alive`: the type-detector reads `unreach` for every device type and has deprecated `indicator.reachable`, which it still reads only for media players. `alive` stays as it is
* (@GermanBluefox) Fixed Spotify playlists and albums from `media_browse` failing with HTTP 500: they are played via the queue now and use the account serial that the speakers report (#458)

### 4.8.1 (2026-11-23)
* (@GermanBluefox) Added the standard commands of the shared catalog: media.getPlayers, media.getMedia, media.play, speech.playSound
* (@GermanBluefox) Updated `@iobroker/testing` to 6.3.3: the integration tests stop the adapter again with js-controller 8.0.0-alpha.23 and newer, which blocked the release of 4.8.0

### 4.7.0 (2026-11-19)
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
* (@GermanBluefox) Fixed the adapter stopping with "XmlError: Attribute value expected" when a speaker reports `<Cloud queue error>` (a queue of a streaming service started from the SONOS app that cannot be resumed): the value is kept as text and the rest of the event is processed. Reported to the library as [svrooij/node-sonos-ts#235](https://github.com/svrooij/node-sonos-ts/issues/235)
* (@GermanBluefox) Added the message `help`: describes the states, groups, media browsing, announcements, alarms and messages for an AI agent (e.g. ioBroker.pi-agent); an unknown message answers with an error and the list of messages instead of the message itself; declared with `common.supportedMessages.help`

Older changes can be found in CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2014-2026, bluefox <dogafox@gmail.com>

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