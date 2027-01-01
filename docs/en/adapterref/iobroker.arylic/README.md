![Logo](admin/arylic.png)

# ioBroker.arylic

[![NPM version](https://img.shields.io/npm/v/iobroker.arylic.svg)](https://www.npmjs.com/package/iobroker.arylic)
[![Downloads](https://img.shields.io/npm/dm/iobroker.arylic.svg)](https://www.npmjs.com/package/iobroker.arylic)
![Test and Release](https://github.com/schnti/ioBroker.arylic/workflows/Test%20and%20Release/badge.svg)

Controls [Arylic](https://www.arylic.com/) amplifiers over the network — the settings that neither AirPlay nor the web interface
offer: a maximum volume, tone, input, LEDs, standby.

Playback stays with AirPlay, DLNA or Music Assistant. This adapter does not play anything.

## Supported devices

| Device | Status |
| --- | --- |
| Arylic LA50 | tested |
| Up2Stream Mini/Pro/Amp V3, S10+ and other LinkPlay-based devices | use [ioBroker.wiim](https://github.com/KaiIOB/ioBroker.wiim) |

The LA50 has no HTTP API; it forwards plain text on TCP port 2018 to its amplifier chip, in the format
of the [Arylic UART API](https://developer.arylic.com/uartapi/). Devices with the LinkPlay HTTP API are
covered by ioBroker.wiim.

## Requirements

- Node.js 22 or newer
- js-controller 6.0.11 or newer
- admin 7.8.1 or newer

## Finding devices

With **Find devices automatically** on, the adapter listens for AirPlay announcements (mDNS) carrying
`manufacturer=Arylic`. The serial number is the device's object id; the network is asked again every
5 minutes, so a new IP address is picked up within that time. Devices found earlier are connected
right away after a restart. ioBroker must be in the same network segment; in Docker, use host
networking.

Devices in another subnet can be entered by IP address.

Found devices are listed in the instance settings and in the admin's device manager, with their
connection status, model, serial number and firmware.

## States

Per device, below `arylic.0.<serial>`:

| State | Command | Writable | Notes |
| --- | --- | --- | --- |
| `volume` | `VOL` | yes | 0–100 |
| `maxVolume` | `MXV` | yes | 30–100, upper limit for every source; kept after a factory reset |
| `mute` | `MUT` | yes | |
| `source` | `SRC` | yes | choices from `sources` |
| `sources` | `LST` | no | available inputs |
| `playing` | `PLA` | no | |
| `playPause`, `stop`, `next`, `previous` | `POP`, `STP`, `NXT`, `PRE` | button | |
| `standby` | `SYS:STANDBY` | button | ⚠️ see below |
| `sound.bass`, `sound.mid`, `sound.treble` | `BAS`, `MID`, `TRE` | yes | −10…10 dB |
| `sound.balance` | `BAL` | yes | −100…100 |
| `sound.virtualBass` | `VBS` | yes | |
| `sound.eqEnabled`, `sound.eqPreset` | `EQE`, `EQS` | yes | choices from `sound.eqPresets` (`PEQ`) |
| `sound.crossover`, `sound.crossoverFrequency` | `CFE`, `CFF` | yes | for a subwoofer, 50–300 Hz |
| `settings.led` | `LED` | yes | |
| `settings.beep` | `BEP` | yes | confirmation tone |
| `settings.name` | `NAM` | yes | device name, also the AirPlay name |
| `settings.muteDelay` | `DLY` | yes | seconds without signal until the output mutes |
| `settings.powerOnSource` | `POM` | yes | input after power-on, `NONE` = last one |
| `settings.autoSwitch` | `ASW` | yes | switch back to the previous input |
| `settings.volumeStep` | `VST` | yes | step for volume up/down, 0–10 |
| `settings.fixedVolume` | `VOF` | yes | fixed output level, 0 = off |
| `settings.standbyOnPower` | `SOP` | yes | start in standby after power-up |
| `info.connected` | | no | TCP connection to the device |
| `info.unreachable` | | no | inverse of `info.connected` |
| `info.ip` | `IPA` | no | |
| `info.ethernet`, `info.wifi` | `ETH`, `WIF` | no | wired / wireless connection |
| `info.multiroomChannel`, `info.multiroomMode` | `CHN`, `MRM` | no | |
| `info.mcuVersion` | `VER` | no | amplifier chip firmware |
| `info.model`, `info.serial`, `info.firmware` | | no | from the mDNS announcement |

Not included: `PMT` and `COE` restart the device on every change; title, artist and album are not
sent over TCP; `WWW` (internet) stayed `0` on an LA50 with internet access.

A write is a command (`ack=false`). The device's answer sets the value again with `ack=true` — if it
stays `ack=false`, the device did not accept the command.

⚠️ **Standby:** Nothing over the network wakes an LA50 from standby — the web interface is gone as
well, and the UART API has no wake command. Only the IR remote brings it back. This applies to the
`standby` button and to `settings.standbyOnPower`, which makes the device start in standby after
every power cut.

## Development

- `npm test` — unit tests and package checks
- `npm run live` — finds devices via mDNS and reads all values, without ioBroker; nothing is written.
  `npm run live -- 10.0.0.61` connects to one address.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.7 (2026-12-26)

- (Timo Schneider) a command that changes a value is confirmed only once instead of twice

### 0.1.6 (2026-12-22)

- (Timo Schneider) `info.ethernet` and `info.wifi` use the role `indicator`, so a device on only one of the two networks no longer counts as unreachable

### 0.1.5 (2026-12-17)

- (Timo Schneider) new state `info.unreachable` with the role `indicator.maintenance.unreach`
- (Timo Schneider) `info.model` and `info.serial` use the roles `info.model` and `info.serial`
- (Timo Schneider) outdated states with custom settings (history, InfluxDB, …) are kept and reported in the log instead of deleted
- (Timo Schneider) the next poll starts one poll interval after the previous one is through, so slow rounds never overlap
- (Timo Schneider) README points LinkPlay devices to ioBroker.wiim

### 0.1.4 (2026-12-11)

- (Timo Schneider) integration tests run against js-controller 8
- (Timo Schneider) Ethernet and Wi-Fi states use the role `indicator.reachable` instead of `indicator.connected`
- (Timo Schneider) device ids from configured names contain only `a-z`, `0-9`, `_` and `-`; umlauts become `ae`, `oe`, `ue`, `ss`
- (Timo Schneider) poll interval is capped at 3600 s in the adapter as well
- (Timo Schneider) connecting to an unreachable device gives up after 10 s
- (Timo Schneider) README links to the manufacturer

### 0.1.2 (2026-10-14)

- (Timo Schneider) maximum volume uses the role `level` instead of the unknown `level.volume.max`
- (Timo Schneider) names of states, channels and device manager labels in all ioBroker languages

### 0.1.1 (2026-10-14)

- (Timo Schneider) readable names (English, German) for all states and channels; buttons start with a value

### 0.1.0 (2026-10-14)

- (Timo Schneider) sound (balance, EQ, virtual bass, crossover), settings, playback buttons, network status
- (Timo Schneider) states grouped into `sound`, `settings`, `info`; outdated states are removed — **state ids changed**
- (Timo Schneider) choices for input and EQ preset come from the device
- (Timo Schneider) device manager: found devices with status, details, refresh and a link to the web interface (admin 7.8.1 or newer)
- (Timo Schneider) written values are checked: `"false"`/`"0"` count as false, numbers are limited to their range, text must not contain `;`
- (Timo Schneider) a device that stops answering is reconnected; an address change is picked up within 5 minutes
- (Timo Schneider) the device name comes from the device; quick button presses are no longer merged

### 0.0.2 (2026-10-13)

- (Timo Schneider) published through GitHub Actions (npm trusted publishing)

### 0.0.1 (2026-10-13)

- (Timo Schneider) initial release

## License

MIT License

Copyright (c) 2026 Timo Schneider <timo@schnti.de>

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