<img src="admin/bluetooth-player.svg" alt="ioBroker.bluetooth-player" width="120"/>

# ioBroker.bluetooth-player

Turns ordinary **Bluetooth speakers** into network players. The adapter connects to one or more
Bluetooth speakers and plays on them:

- **any URL**: internet radio, mp3/aac/flac/ogg files, HLS, `.m3u` / `.pls` playlists (decoded with `ffmpeg`)
- **Music Assistant** via **Sendspin**: the protocol Music Assistant uses for its own players and
  for speakers such as Third Reality. Every speaker appears in Music Assistant as a player and can
  be grouped with other players.
- **AirPlay**: every speaker can also be an AirPlay receiver (via `shairport-sync`)

Only one source plays on a speaker at a time. The source that starts last takes over.

## Requirements

- Linux with **BlueZ** (`bluetoothctl`) and a Bluetooth controller (built in or a USB dongle)
- An audio system that can play to Bluetooth speakers: **bluez-alsa** or **PipeWire / PulseAudio**
- `ffmpeg` to play URLs
- `shairport-sync` (optional) for AirPlay
- `avahi-daemon` (optional, usually installed already) for AirPlay discovery

The built-in Bluetooth of a Raspberry Pi usually drives one or two speakers reliably. For more
speakers, or when WLAN and Bluetooth share the chip, use a USB Bluetooth dongle.

## Setting up the system

Nothing has to be set up on the command line. On every start (and with **Check system**) the
adapter sets up the host itself, as long as **Audio output → Set up the system automatically** is on
(the default):

- installs the missing packages with apt: `bluez`, `bluez-alsa-utils`, `libasound2-plugin-bluez`,
  `alsa-utils`, `ffmpeg` (with PipeWire: `pulseaudio-utils`, with AirPlay: `shairport-sync`)
- allows the ioBroker user to use Bluetooth and bluez-alsa with the D-Bus policy
  `/etc/dbus-1/system.d/iobroker-bluetooth-player.conf`. This works without group membership, so
  ioBroker does not have to be restarted.
- unblocks Bluetooth (`rfkill`) and switches the controller on
- starts and enables the services `bluetooth` and `bluealsa`
- stops the services that get in the way: `bluealsa` when PipeWire / PulseAudio is used, and the
  system service `shairport-sync`, because the adapter starts its own AirPlay receivers

For this the adapter uses the sudo rights that the ioBroker installer gives the `iobroker` user
(`systemd-run` and `apt-get` without password). Every change is written to the log. In an
installation without these rights (installer option `--hardened`) the adapter changes nothing and
logs the commands to run once instead.

bluez-alsa and PipeWire/PulseAudio must not run at the same time, because both want to own the
Bluetooth audio profile.

### bluez-alsa (default, recommended for headless systems, e.g. Raspberry Pi OS Lite)

Nothing to do: **Audio output → Audio system** is **bluez-alsa (aplay)** by default, and the
adapter sets up everything it needs.

### PipeWire for the ioBroker user (advanced)

Choose **Audio system → PulseAudio / PipeWire**. The adapter installs `pulseaudio-utils` and stops
bluez-alsa. PipeWire itself has to run for the `iobroker` user:

```bash
sudo apt install pipewire pipewire-pulse wireplumber libspa-0.2-bluetooth
sudo loginctl enable-linger iobroker
sudo -u iobroker XDG_RUNTIME_DIR=/run/user/$(id -u iobroker) \
     systemctl --user enable --now pipewire pipewire-pulse wireplumber
iobroker restart
```

WirePlumber enables Bluetooth only for a user with an active login seat by default. Without a
login (headless) Bluetooth audio stays off until you turn that check off for the `iobroker` user:

- WirePlumber 0.5: create `~iobroker/.config/wireplumber/wireplumber.conf.d/80-no-seat.conf` with
  `wireplumber.profiles = { main = { monitor.bluez.seat-monitoring = disabled } }`
- WirePlumber 0.4 (Debian 12): copy `/usr/share/wireplumber/bluetooth.lua.d/50-bluez-config.lua` to
  `~iobroker/.config/wireplumber/bluetooth.lua.d/` and set `["with-logind"] = false`

Then restart WirePlumber (or reboot). Leave **Pulse server** empty. The adapter finds the socket
in `/run/user/<uid of iobroker>` itself.

### An existing desktop PipeWire / PulseAudio

If a desktop user already runs PipeWire or PulseAudio, the `iobroker` user cannot reach its socket
directly. Enable the TCP protocol in that session (e.g. `pactl load-module module-native-protocol-tcp auth-ip-acl=127.0.0.1`)
and set **Pulse server** to `tcp:127.0.0.1:4713`.

## Checks and test sound

Every part has its own button in the instance settings. A check installs what is missing first
(with the same rights as the automatic setup) and then lists what is fine (✔), what is wrong (✘) and
further information (•):

| Button                   | Tab                       | Checks                                                                                           |
| ------------------------ | ------------------------- | ------------------------------------------------------------------------------------------------ |
| **Play test**            | Speakers                  | Plays a short chime on the selected (saved) speaker; connects it if needed                       |
| **Check system**         | Speakers                  | Runs the setup again and all checks below                                                        |
| **Check audio output**   | Audio output              | bluez-alsa service and the A2DP output of every speaker, or the PulseAudio sinks, or the command |
| **Check shairport-sync** | Music Assistant & AirPlay | Version, stdout output, AirPlay 2 / nqptp, Avahi, the receivers of the speakers                  |
| **Check ffmpeg**         | Advanced                  | Installs ffmpeg if missing, converts a test tone, HTTPS / HLS, MP3 / AAC / Opus / FLAC / Vorbis  |
| **Check bluetoothctl**   | Advanced                  | Bluetooth service, rfkill, D-Bus access, the controllers, the speakers (paired / connected)      |

## Used resources (js-controller 8)

With js-controller 8 the adapter reports what it occupies on the host, so other instances can avoid it:

- the Bluetooth controller of the speakers (`bluetooth`, e.g. `hci0`);
- the TCP port of every Sendspin player and AirPlay receiver;
- the UDP ports of every AirPlay receiver (10 per receiver, from 6001).

Bluetooth controllers that other instances registered are never used.

## Bluetooth controller

If the host has several Bluetooth controllers (e.g. a built-in one and a USB dongle), choose the one
for the speakers under **Bluetooth controller** on the first tab. All controllers are listed; the
ones other programs use are marked and never taken by this adapter:

- controllers that another instance on the same host registered as used (js-controller 8), or that
  it is configured for (a setting like `hciDevice` with an address or `hciN`, for example of the BLE
  gateway);
- controllers that BlueZ cannot see because a program holds them exclusively.

**Automatic** takes the first free controller.

## Pairing a speaker

1. Put the speaker into pairing mode.
2. In the instance settings press **Scan**. After 15 seconds the found speakers are in the list
   (audio devices first; BLE sensors and beacons are left out).
3. Select the speaker, press **Pair and add**, and then **save** the settings.

You can also add a speaker by hand with its Bluetooth address (`AA:BB:CC:DD:EE:FF`), for example
one that was paired with `bluetoothctl` before.

Per speaker you can set:

| Column          | Meaning                                                                                   |
| --------------- | ----------------------------------------------------------------------------------------- |
| Keep connected  | Reconnect the speaker automatically. Otherwise it is only connected when something plays. |
| Music Assistant | Offer the speaker to Music Assistant as a Sendspin player                                 |
| AirPlay         | Offer the speaker as an AirPlay receiver                                                  |
| Output delay    | Latency of the Bluetooth chain, for playback in sync with other players (empty = default) |
| Sendspin port   | TCP port of the Sendspin player (empty = automatic: 8928, 8929, …)                        |
| AirPlay port    | Port of the AirPlay receiver (empty = automatic: 7000, 7001, …)                           |

## States

Per speaker under `bluetooth-player.0.speakers.<address without colons>`:

| State                                     | Description                                                               |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `url`                                     | Write a URL to play it. An empty value stops the playback.                |
| `announce`                                | Announcement over what plays, see [Announcements](#announcements-sayit)   |
| `stop`                                    | Stops whatever plays (URL, Music Assistant, AirPlay) and announcements    |
| `volume`, `muted`                         | Volume 0–100 % (software volume, synced with Music Assistant)             |
| `connected`                               | Bluetooth connection. Write `true`/`false` to connect or disconnect.      |
| `state`, `source`, `error`                | `idle` / `connecting` / `playing` / `error` and the source that plays     |
| `title`, `artist`, `album`, `cover`       | Metadata from Music Assistant, or the ICY stream title of a radio station |
| `outputDelay`                             | Output delay in ms for the Music Assistant sync                           |
| `sendspin.connected`, `.server`, `.group` | Connection to Music Assistant                                             |
| `sendspin.play/pause/next/previous`       | Controls the Music Assistant queue of this player                         |
| `sendspin.pairingToken`                   | Token for pairing the player permanently with Music Assistant             |

For several speakers at once:

| State              | Description                                                    |
| ------------------ | -------------------------------------------------------------- |
| `control.url`      | Plays a URL on all speakers listed in `control.targets`        |
| `control.targets`  | Names or addresses, separated by commas. Empty = all speakers  |
| `control.announce` | Announcement on all speakers, or on the `speakers` of the JSON |
| `control.stop`     | Stops all speakers                                             |
| `control.volume`   | Sets the volume of all speakers                                |

`speakers.<id>.url` and `control.url` have the role `media.url`. Adapters that send a stream to
players, like spotify-connect, airplay-receiver or webradio, offer these states as a target, so a
Bluetooth speaker can play Spotify, AirPlay or a radio station of these adapters.

From scripts:

```js
sendTo('bluetooth-player.0', 'play', { url: 'https://stream.example.com/radio.mp3', speakers: ['Kitchen'] });
sendTo('bluetooth-player.0', 'stop', { speakers: ['Kitchen'] });
sendTo(
    'bluetooth-player.0',
    'announce',
    { url: 'http://192.168.1.10/gong.mp3', volume: 60, speakers: ['Kitchen'] },
    res => log(res.error || 'played'),
);
```

When a URL plays on several speakers, one `ffmpeg` feeds all of them. Every speaker has its own
Bluetooth latency, so the speakers are close but not sample-exact in sync. Use Music Assistant
groups for synchronous playback.

## Announcements (sayit)

An announcement plays over what plays on a speaker, and that continues afterwards:

- a URL or a file (radio, podcast) waits and continues where it was. When the URL plays on several speakers, it goes on on the others and this speaker skips that part;
- Music Assistant and AirPlay go on silently and continue in time (also in a Music Assistant group);
- on a speaker that plays nothing, the adapter connects it if needed and plays the announcement.

Announcements play one after another. A source that starts meanwhile waits until they are over. `stop` ends them too.

Write to `speakers.<id>.announce` (or `control.announce` for all speakers):

- a URL or a local file, like `http://192.168.1.10:8082/sounds/gong.mp3`
- or JSON: `{"url": "...", "volume": 60}` or `{"file": "/sayit.0/tts.mp3"}` for a file of the ioBroker file
  storage. The adapter reads the file itself, so no web server is needed, also not on a slave host.
  `volume` (0–100) is the volume of the announcement; without it, the volume of the speaker is used.
  For `control.announce`: `"speakers": ["Kitchen", "AA:BB:CC:DD:EE:FF"]`, default all speakers.

**sayit** has the output type _Bluetooth speakers (bluetooth-player)_: select the instance (all speakers)
or one speaker. sayit generates the text and the adapter plays it with the volume of sayit (`tts.volume`).

## Music Assistant

Music Assistant finds the speakers by itself through mDNS (`_sendspin._tcp`) and connects to them.
The ioBroker host and Music Assistant must be in the same network, and the ports (8928, 8929, …)
must be reachable from Music Assistant.

- A speaker appears in Music Assistant as a guest player without any further setup.
- For a permanent pairing, use the token from `speakers.<id>.sendspin.pairingToken` when Music
  Assistant asks for the pairing code of the player.
- **Synchronous playback** in groups: Bluetooth adds roughly 150–300 ms of latency. Set the delay in
  the player settings of Music Assistant, or in the state `outputDelay`, so that the speaker plays in
  sync with the other players of the group. Increase the value if the speaker is ahead, decrease it
  if it lags behind.
- Volume, mute and the metadata (title, artist, cover) are synced in both directions.
- When another source (URL, AirPlay) takes the speaker, the player reports itself as unavailable
  to Music Assistant.

## AirPlay

Enable **AirPlay** for the speaker. On the next start the adapter installs `shairport-sync`, stops
its system service and starts one `shairport-sync` per speaker with the speaker's name (Avahi makes
them visible in the network). The Debian package supports classic AirPlay. For AirPlay 2,
shairport-sync must be built with AirPlay 2 support and `nqptp` must run. **Check shairport-sync**
shows what is installed.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.7 (2026-12-12)

- (@GermanBluefox) Objects of a removed speaker or of switched off Music Assistant are not deleted if other adapters have settings for them (`common.custom`, e.g. history); a warning lists them
- (@GermanBluefox) Roles: `outputDelay` is `level.timer`, `sendspin.connected` is `indicator`
- (@GermanBluefox) The trace of the Sendspin messages comes with the log level "silly" instead of the environment variable `SENDSPIN_TRACE`

### 0.1.6 (2026-12-05)

- (@GermanBluefox) Sendspin: playback works again after stop (active roles are kept when server/activate omits them) (#8)
- (@GermanBluefox) Dependencies were updated, Dependabot waits 7 days for new versions and skips major updates of TypeScript and @types/node (#5)

### 0.1.5 (2026-11-30)

- (@GermanBluefox) Version 0.1.4 was not published, its changes come with this version. The integration tests now also run with js-controller 8 (@iobroker/testing 6.3.4)
- (@GermanBluefox) The states `url` and `control.url` have the role `media.url`: spotify-connect, airplay-receiver and webradio offer the speakers as a target
- (@GermanBluefox) Added the email address of the author to io-package.json (#1)

### 0.1.3 (2026-11-28)

- (@GermanBluefox) The package declares Linux as its only operating system (package.json "os"), the tests run on Linux

### 0.1.2 (2026-11-28)

- (@GermanBluefox) The settings are translated into all languages of ioBroker
- (@GermanBluefox) Node.js 22.12 or newer is required (the mDNS library needs it)
- (@GermanBluefox) All timers are the ones of the adapter: nothing runs on after the instance stopped
- (@GermanBluefox) Without a Bluetooth controller the log, the controller selection and "Check system" tell why, e.g. for an LXC container (Proxmox), which cannot use Bluetooth
- (@GermanBluefox) The controller list of the settings is no longer empty when it is opened while the instance starts

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>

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