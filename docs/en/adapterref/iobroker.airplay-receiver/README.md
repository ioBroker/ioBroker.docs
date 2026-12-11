![Logo](admin/airplay-receiver.png)

# ioBroker.airplay-receiver

[![NPM version](https://img.shields.io/npm/v/iobroker.airplay-receiver.svg)](https://www.npmjs.com/package/iobroker.airplay-receiver)
[![Downloads](https://img.shields.io/npm/dm/iobroker.airplay-receiver.svg)](https://www.npmjs.com/package/iobroker.airplay-receiver)
[![License](https://img.shields.io/github/license/sadam6752-tech/ioBroker.airplay-receiver.svg)](LICENSE)

[![NPM](https://nodei.co/npm/iobroker.airplay-receiver.png?downloads=true)](https://nodei.co/npm/iobroker.airplay-receiver/)

![Test and Release](https://github.com/sadam6752-tech/ioBroker.airplay-receiver/workflows/Test%20and%20Release/badge.svg)

## AirPlay receiver adapter for ioBroker

Turns ioBroker players into AirPlay speakers. An iPhone, iPad or Mac shows every configured speaker in its AirPlay
list; the music sent there plays on any ioBroker player that takes a URL:

- the voice satellites of [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant), for example a
  [Waveshare ESP32-S3-AUDIO board](https://www.waveshare.com/wiki/ESP32-S3-AUDIO-Board) running ESPHome,
- the tile panels of ioBroker.satellite-display, for example a Waveshare ESP32-S3-Touch-LCD-2 with a MAX98357A
  amplifier,
- a [Dune HD](https://dune-hd.com/) media player through ioBroker.dune-hd-remote,
- any other adapter with a state that plays a URL (role `media.url`).

```
iPhone ──AirPlay 1 (RTSP/RTP, ALAC)──▶ adapter ──▶ ffmpeg ──FLAC/MP3 over HTTP──▶ player
                                          └── writes the stream URL into the player's play URL state
```

- **Nothing to install on the system.** mDNS (Bonjour) is pure JavaScript, ffmpeg comes with the adapter
  ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)). No Docker, no shairport-sync, no avahi needed.
- **No clicks on Wi-Fi.** Lost UDP packets are asked for again (twice) before a gap is played as silence.
- **Volume and title.** The AirPlay volume sets the player's volume (on its own scale), artist and title go to its
  display when it has one.
- **Pauses keep the stream.** While the iPhone pauses, the stream goes on with silence, so the player does not drop
  it; only a pause longer than the stop time stops the player.
- **One speaker, one player.** Each AirPlay speaker plays on exactly one player. AirPlay 1 has no multi-room sync, so
  the adapter does not spread one stream over several players.
- **AirPlay 1 only.** Current iPhones and Macs still stream to AirPlay 1 speakers. AirPlay 2 features (multi-room
  sync with HomePods, the Home app) are not available.

## Requirements

- A player adapter with a state that plays a URL, e.g. ioBroker.assistant 1.4.10 or newer
  (`assistant.0.satellites.<satellite>.controls.<player>.url`), ioBroker.satellite-display
  (`satellite-display.0.satellites.<panel>.media.url`) or ioBroker.dune-hd-remote (`dune-hd-remote.0.media.playUrl`).
- The iPhone and the ioBroker host in the same network (mDNS does not cross routers).
- The player must reach the HTTP port of the adapter (default 8095).

## Settings

### Speakers

One row per AirPlay speaker. Only the name and the play URL state are needed; the other fields come from a preset
that the play URL state selects. Type a value to override the preset, or `-` for none.

| Column         | Meaning                                                                                                  |
| -------------- | -------------------------------------------------------------------------------------------------------- |
| AirPlay name   | Name in the AirPlay list of the iPhone, e.g. `Gast`                                                      |
| Play URL state | The state that plays a URL; the list offers every writable state with role `media.url`, or type one      |
| Stream         | _Auto_ (the preset) or FLAC/MP3 with 44.1/48 kHz, mono or stereo                                         |
| Stop state     | State written to stop the player                                                                         |
| Stop value     | Value written to the stop state (`stop`, `true`, a number …); a stop state of its own defaults to `true` |
| Volume state   | Volume of the player; the value is scaled to its `min` … `max` (0 … 1 without a max)                     |
| Title state    | Text state for "Artist – Title"; `-` for a satellite without a display (e.g. an Echo Dot)                |
| RTSP port      | 0 = any free port (announced via mDNS); set a fixed port only for a firewall rule                        |

| Preset (play URL state)                              | Stream              | Stop                          | Volume                             | Title                             |
| ---------------------------------------------------- | ------------------- | ----------------------------- | ---------------------------------- | --------------------------------- |
| `assistant.0.satellites.<sat>.controls.<player>.url` | FLAC 48 kHz mono    | `stop` into the URL state     | `controls.<player>.volume` (0 … 1) | `controls.media_title` (48 bytes) |
| `satellite-display.0.satellites.<panel>.media.url`   | FLAC 48 kHz mono    | `media.stop` = `true`         | `media.volume` (0 … 100)           | `media.title` (48 bytes)          |
| `dune-hd-remote.0.media.playUrl`                     | MP3 44.1 kHz stereo | `control.stop` = `true`       | `control.volume` (0 … 100)         | none                              |
| any other state                                      | MP3 44.1 kHz stereo | empty text into the URL state | none                               | none                              |

MP3 is sent like an internet radio stream (`audio/mpeg`, no ID3 tag), which most players accept. For a Chromecast
choose the `url2play` state of ioBroker.chromecast and set its stop state.

Without any row, _one speaker for every satellite with a media player_ creates a speaker per satellite of
ioBroker.assistant, named after the satellite. Rows of version 0.0.x (a satellite player instead of a play URL state)
are converted once at the start.

Removing a row deletes the objects of that speaker (`airplay-receiver.0.receivers.<name>`) at the next start. When one
of its states has History, InfluxDB, SQL or other custom settings, the objects are kept and the log names those states;
remove the settings and restart the adapter to delete them.

### Settings

| Setting                                     | Default       | Meaning                                                                         |
| ------------------------------------------- | ------------- | ------------------------------------------------------------------------------- |
| Instance of ioBroker.assistant              | `assistant.0` | For the satellite search and the rows of version 0.0.x                          |
| HTTP port of the stream / Listen on         | 8095, all     | The player fetches `http://<host>:8095/<name>.flac` or `.mp3`                   |
| Address of this host for the player         | empty         | Empty = the address the iPhone reached; set it if ioBroker has several networks |
| Volume of the sender sets the player volume | on            | AirPlay -30 … 0 dB → the volume state, mute → its minimum                       |
| Wait for a lost packet                      | 350 ms        | How long a gap waits for its retransmission                                     |
| Audio kept until the player connects        | 1500 ms       | The beginning of a song is not lost while the player opens the stream           |
| Stop the player after a pause of            | 60 s          | Silence keeps the stream open until then; a longer pause stops the player       |
| Path of ffmpeg                              | empty         | Empty = the bundled ffmpeg                                                      |

### Devices

The tab **Devices** shows a card per running speaker (Device Manager of the admin; the instance must run):

- whether it is announced and whether it plays or is idle,
- the connected sender (e.g. the name of the iPhone) with its audio format, and the player it plays on in short
  (`assistant · Gast`, `satellite-display · panel-mobil`, `dune-hd-remote.1`; the full state is in the details),
- a warning when a state of the player no longer exists in ioBroker (e.g. its satellite was deleted in
  ioBroker.assistant),
- a slider for the volume of the player (0–100 % of its own range) when the speaker has a volume state,
- the action _End the AirPlay session_: the sender is disconnected and the player stopped,
- for a speaker of the automatic search (the speaker table is empty): _Take the found speakers into the speaker table_,
  which writes a row for every found speaker (one row ends the search, so all of them are taken along),
- the details: AirPlay name, RTSP port, audio from the sender, stream to the player, stream URL and the states of the
  player.

The instance action _Find players_ lists the players of ioBroker.assistant and ioBroker.satellite-display that are not
in the speaker table yet, each with a checkbox; the ticked ones get a row after a confirmation (one per device). A
satellite that both adapters know (the same address in `native.esphome` of ioBroker.assistant and `native.host` of
ioBroker.satellite-display) is one device: a line says so above its two play URL states, and it is listed apart,
needing no row, when a speaker already plays on it through the other adapter. A new row has only the name of the
device and its play URL state; the preset fills the rest, and a player without a title state gets `-` there. The
instance restarts with the new rows: close the settings without saving and open them again. Speakers are changed and
removed in the tab Speakers.

A satellite without a display (an Echo Dot, for example) has no `controls.media_title`. When the title state comes from
the preset and does not exist, the speaker starts without a title and the log says so once as info; `-` in the title
state of its row says it on purpose.

When a state of a player is missing, the log warns once per state, and nothing is written there until it exists
again (instead of a warning "has no existing object" for every play, stop and volume change).

### AirPlay outputs

The opposite direction: an AirPlay speaker of the network (an AV receiver, an AirPort Express, a speaker with AirPlay)
becomes a player for ioBroker. A URL written to `airplay-receiver.0.outputs.<name>.url` plays there; ffmpeg fetches
the stream, decodes it to PCM (44.1 kHz, 16 bit, stereo) and the adapter sends it as ALAC over AirPlay. Other
adapters can use the output like any player with role `media.url` (in ioBroker.webradio choose the state in its
settings table).

| State (below `outputs.<name>`) | Meaning                                                    |
| ------------------------------ | ---------------------------------------------------------- |
| `url`                          | URL to play (write it, `ack: false`); an empty value stops |
| `volume`                       | Volume of the speaker, 0–100 %                             |
| `stop`                         | Button: stops                                              |
| `playing`                      | It plays now                                               |
| `found`                        | The speaker is found in the network (mDNS `_raop._tcp`)    |

Set up the outputs in the tab **AirPlay outputs** (one row per speaker, the list offers the speakers found in the
network), or tick them under _Find AirPlay speakers_ in the tab **Devices**, where every output also has a card with
its volume and a stop button. The receivers of this adapter are left out of the list, or a stream would play into
itself.

AirPlay 1 speakers (e.g. Onkyo and Pioneer AV receivers) play over AirPlay 1. A speaker that turns AirPlay 1 down
(ANNOUNCE 403, e.g. a JBL BAR or an Apple TV) is paired the way an iPhone does it without a PIN (transient pairing)
and gets the stream over AirPlay 2 (encrypted RTSP, ChaCha20-Poly1305 audio); the adapter remembers such a speaker
until it restarts. If an AirPlay 2 speaker stops by itself (a JBL BAR does after some time), the output reconnects,
at most once a minute.

- An Apple TV, a HomePod or a Mac plays only when its AirPlay access is set to "Everyone" (Apple TV: Settings →
  AirPlay and HomeKit → Allow Access; Mac: Allow AirPlay for); otherwise the log says
  `pair-setup: 470 Connection Authorization Required`.
- A speaker with a password (`pw=true`) or a PIN is not supported.
- **Groups (multiroom):** in the tab **AirPlay outputs**, a group names two or more outputs. It gets the same states
  below `outputs.<group>` and plays one stream on all its speakers in sync: one ffmpeg, one clock, every frame with
  the same RTP time to every speaker, each playing it after its own fixed delay of about 2 s (AirPlay 1 and
  AirPlay 2 speakers can be mixed). A speaker that is lost or stops by itself joins again at the running point; a
  speaker that is not found is left out and the others play. A speaker plays one thing at a time: when a group
  starts, its outputs stop; an output used on its own leaves the group, which plays on.
- **Same URL in sync (no group needed):** an output that gets the URL another output plays already joins that stream
  and plays in sync with it, starting at the running point; each speaker keeps its own volume and delay. So a player
  such as webradio adds a speaker to what plays by writing the same URL to its output, and takes it out with an empty
  url; the others play on. The option **Outputs with the same URL play in sync** in the tab AirPlay outputs (on by
  default) switches this off: then every output plays its own stream.
- **Volume in a group:** the volume of the group sets all its speakers together; the volume of a member output is its
  share of it: speaker volume = group volume × output volume / 100. Set e.g. the louder speaker's output to 60 % and
  the other to 100 %, then the group slider moves both while they stay balanced; the slider on a member's card
  changes that speaker alone, also while the group plays. Played on its own, an output uses its volume as usual.
- **Bringing a group together:** every speaker adds a delay of its own (DSP of an AV receiver, buffer of a soundbar)
  that the protocol does not tell exactly, so speakers of different makes can be tens to a few hundred milliseconds
  apart, AirPlay 1 and AirPlay 2 speakers in particular. The column _Delay (ms)_ of an output makes it play that much
  later (-500 … 2000 ms): set it by ear for the speaker that plays first. Where speakers report their latency in the
  RECORD answer (`Audio-Latency`), a group evens it out by itself.

The web stream is fetched by the adapter itself and handed to ffmpeg through a pipe: the static ffmpeg builds crash on
some Linux hosts as soon as they open a URL on their own.

## What happens

1. The adapter announces `_raop._tcp` for every speaker. The name on the iPhone is the AirPlay name.
2. The iPhone connects (RTSP), sends the encrypted session key and starts streaming ALAC over UDP.
3. When audio arrives the adapter writes the stream URL into the play URL state; the player opens the HTTP stream.
   Each listener gets its own ffmpeg, which turns ALAC into FLAC or MP3.
4. Volume changes on the iPhone go to the volume state, artist and title to the title state.
5. Pause on the iPhone: the stream goes on with silence. Stop, another speaker chosen, or a pause longer than the stop
   time: the adapter writes the stop value.

## Latency

AirPlay 1 gives no way to delay the player to the iPhone, so the delay is whatever the player buffers:

| Player                           | Delay        |
| -------------------------------- | ------------ |
| ioBroker.assistant satellite     | about 2–3 s  |
| Dune HD, Chromecast, other boxes | about 3–10 s |

Music is fine; video on the iPhone is not delayed to match.

## States

For every speaker below `airplay-receiver.0.receivers.<name>`:

| State       | Meaning                       |
| ----------- | ----------------------------- |
| `connected` | A sender is connected         |
| `playing`   | Audio is arriving             |
| `client`    | Name of the sender (iPhone)   |
| `title`     | Track title                   |
| `artist`    | Artist                        |
| `album`     | Album                         |
| `volume`    | Volume of the sender, 0–100 % |
| `streamUrl` | The URL the player fetches    |

`info.connection` is true while the speakers are announced.

## Help for AI agents and scripts

The adapter declares `common.supportedMessages.help` and answers the message `help` with a description of itself and
its states (`{ help, commands }`, js-controller 8). AI agents such as ioBroker.pi-agent read it to answer "what plays
on AirPlay?" or "where does the iPhone sound go?". There are no commands that change something: playback is started
and stopped on the iPhone, speakers are set up in the settings.

```js
sendTo('airplay-receiver.0', 'help', {}, answer => log(answer.help));
```

## Used ports

With js-controller 8 the adapter declares its fixed ports in the used resources registry of the host
(`system.host.<host>.usedResources.tcpPort`), so the admin shows them as occupied: the HTTP port of the streams and
every fixed RTSP port. RTSP port 0, the RTP UDP ports (chosen by the system) and mDNS (UDP 5353, shared) are not
declared. Before opening a port the adapter warns when another instance declares it. Older controllers are not
affected.

## Troubleshooting

| Symptom                               | Cause and remedy                                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| The speaker does not show up          | iPhone and ioBroker in different networks or VLANs; a firewall blocks UDP 5353 (mDNS)                 |
| It shows up, but nothing plays        | Look at the log: does the adapter write the URL? Can the player reach port 8095 of the ioBroker host? |
| The iPhone connects and drops at once | A firewall blocks the RTSP port or UDP; set a fixed RTSP port and open it together with UDP           |
| Wrong address in the stream URL       | Set _Address of this host for the player_                                                             |
| The player refuses the stream         | Choose another _Stream_ (MP3 44.1 kHz stereo is the most compatible)                                  |
| Dropouts                              | Weak Wi-Fi of the player; raise _Wait for a lost packet_                                              |

## Provenance

The protocol code is written for this adapter from public protocol descriptions. The AirPort Express RSA key in
`lib/airport-key.js` has been public since 2011 and is used by every open AirPlay 1 receiver; projects such as
shairport-sync and nodetunes served as protocol reference only. The sender of the AirPlay outputs
(`lib/raop-sender.js`, `lib/airplay-output.js`) is ported from All2Play Audio, a Windows/Linux AirPlay sender by the
same author under the MIT license. AirPlay is a trademark of Apple Inc.; this adapter is not affiliated with Apple.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.3.1 (2026-12-10)

- (sadam6752-tech) Same URL in sync: writing the URL again to an output whose speaker dropped out of the stream
  connects it at once (before, it waited 10–30 s for the next try and the write did nothing)

### 0.3.0 (2026-12-10)

- (sadam6752-tech) Groups of AirPlay outputs (multiroom): one stream on several AirPlay speakers in sync, with the same
  states as an output; a lost speaker joins again at the running point, an output used on its own leaves the group
- (sadam6752-tech) Delay (ms) per output to bring the speakers of a group together by ear; a latency the speakers
  report (Audio-Latency) is evened out by itself
- (sadam6752-tech) In a group, the volume of each member output is its share of the group volume, so speakers of
  different loudness can be evened out
- (sadam6752-tech) Outputs that get the same URL play one stream in sync, without a group: a speaker joins what plays
  at the running point and keeps its own volume (option "Outputs with the same URL play in sync", on by default)

### 0.2.1 (2026-12-10)

- (sadam6752-tech) AirPlay outputs: switching to a new URL while one plays no longer clears the url state (webradio
  took the output for stopped and its stop button did nothing); the url state shows the URL that plays
- (sadam6752-tech) No warning "setTimeout called, but adapter is shutting down" when the adapter stops while an output
  plays

### 0.2.0 (2026-12-10)

- (sadam6752-tech) AirPlay outputs: a URL written to `outputs.<name>.url` plays on an AirPlay speaker of the network,
  over AirPlay 1 (AV receiver, AirPort Express) or AirPlay 2 (transient pairing, e.g. JBL BAR, Apple TV with access
  "Everyone"); volume, stop, playing and found states, a tab for the output table, cards and "Find AirPlay speakers"
  in the tab Devices; the receivers of this adapter are left out
- (sadam6752-tech) A web stream for an output is fetched by the adapter and handed to ffmpeg through a pipe (the static
  ffmpeg crashed on some Linux hosts when it opened a URL itself); a live stream that breaks off is fetched again

### 0.1.7 (2026-12-09)

- (sadam6752-tech) Tab Devices: players are taken into the speaker table with one click; "Find players" has a
  checkbox per player, and a speaker of the automatic search has "Take the found speakers into the speaker table"
- (sadam6752-tech) A satellite without a display (e.g. an Echo Dot) no longer warns at every start: a preset title
  state that does not exist is switched off, and the settings explain `-` in the title state

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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