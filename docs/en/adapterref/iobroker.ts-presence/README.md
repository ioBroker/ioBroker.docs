---
BADGE-Test and Release: https://github.com/Flyor/ioBroker.ts-presence/workflows/Test%20and%20Release/badge.svg
---
![Logo](admin/ts-presence.png)
# ioBroker.ts-presence

**Tests:** ![Test and Release](https://github.com/Flyor/ioBroker.ts-presence/workflows/Test%20and%20Release/badge.svg)

## ts-presence adapter for ioBroker

Shows who is online on one or more TeamSpeak servers, in which channel, and whether they are idle, away or muted.
Known people get a name (alias) and their own states, independent of the server they are on.

The data comes from the public viewer of [TSViewer.com](https://www.tsviewer.com). No ServerQuery login is needed,
but the server must be registered at TSViewer. TSViewer refreshes a server at most once per minute, so the adapter
polls every 60 seconds or slower.

German documentation: [doc/de/README.md](https://github.com/Flyor/ioBroker.ts-presence/blob/main/doc/de/README.md)

### Disclaimer
This adapter is an independent open-source project. It is not affiliated with, endorsed or supported by
TeamSpeak Systems GmbH or TSViewer.com. TeamSpeak is a trademark of TeamSpeak Systems GmbH and is only used to name
the supported software. The adapter reads the viewer script that TSViewer offers for embedding into web pages; this is
not an official API and may change at any time.

### Similar adapters
There is no other TeamSpeak adapter in the ioBroker repositories. Adapters like `discord` cover other voice
platforms only.

## Requirements
- The TeamSpeak server is registered at [TSViewer.com](https://www.tsviewer.com) and you know its TSViewer ID
  (the number after `ID=` in the TSViewer link).
- Internet access from the ioBroker host to `www.tsviewer.com`.

## Configuration
| Setting | Default | Meaning |
|---|---|---|
| Servers | – | One row per server: active, name, TSViewer ID. The ID is in the address of the server page at tsviewer.com after `ID=`; or use the search field above the table |
| Persons | – | Name (alias), one or more UIDs (comma separated) and/or the start of the nickname |
| Query interval | 60 s | 60 – 3600 seconds |
| Idle from | 5 min | Clients idle longer are shown as idle (yellow) |
| Away from | 30 min | Clients idle longer, or with away flag, are shown as away (grey) |
| Object per client | on | Off: only persons, lists and HTML are written |
| Group by channel | off | Server HTML list with one heading per occupied channel |
| Hide away / long idle | off | Removes away clients from the HTML lists |
| Only channels containing / Hide channels containing | – | Comma separated parts of the channel path, e.g. `Dota, Lobby` / `AFK` |

Filters only change the HTML lists; JSON lists and objects always contain everything.
A client is always in exactly one channel. If a person is connected twice, the most active connection is used (`sessions` in `persons.onlineList`).

The settings page lists all clients that are online right now, with their UIDs, so they can be copied into the
person table. Writing a name into `servers.<sID>.clients.<uid>.alias` does the same automatically: the client is
added to that person (or a new person is created) and the instance restarts. An empty value removes the assignment.

## States
```
ts-presence.0.
  info.connection                      TSViewer reachable (at least one server)
  servers.<sID>.reachable              data for this server received
  servers.<sID>.unreachable            no data for this server (inverted, for the type detector)
  servers.<sID>.serverName / clientsOnline / maxClients / lastUpdate
  servers.<sID>.connectUrl             ts3server:// link
  servers.<sID>.viewerUrl              TSViewer page of the server
  servers.<sID>.clientList             JSON of all online clients (with alias and status)
  servers.<sID>.html                   coloured name list (HTML, filtered)
  servers.<sID>.channels               occupied channels with client names (JSON)
  servers.<sID>.clients.<uid>.*        nick, alias, uid, channel, status, away, awayMessage,
                                       inputMuted, outputMuted, idleMin, country (alias is writable)
  persons.<name>.online / nick / server / channel / status / away / inputMuted / outputMuted /
                 idleMin / onlineSince / lastSeen
  persons.onlineCount / anyOnline / onlineList (JSON) / html
  servers.<sID>.banner.wide / large / stripe / shortStripe / vertical / narrowVertical   banner image URLs
  persons.<name>.banner.large / medium / small   banner image URLs (known after the person was online once)
```
Status values: `active`, `idle`, `microphone off`, `speakers off`, `away`, `offline` (persons, and clients kept because of custom settings).

If TSViewer cannot be reached, the last data stays valid for 5 minutes (or 3 query intervals, whichever is longer).
After that, persons are set to offline and the client lists are emptied until new data arrives. `lastSeen` keeps the time of
the last received data.

`<name>` is the person name reduced to `a-z A-Z 0-9 _ -`. Accents are removed (`Jörg` -> `Jorg`, `Weiß` -> `Weiss`). Names in other scripts get a short hash (e.g. `x_1a2b3c4d`), names
used by the adapter itself (`html`, `onlineCount`, `anyOnline`, `onlineList`) a trailing `_`. The original name is the
name of the channel object.

## Visualisation
- **Banners (VIS 1):** the adapter brings the widget **TeamSpeak Presence Banner** (widget set `ts-presence`). Drag it onto the page,
  choose the banner in the dropdown (server or person and size) - done. The instance settings show a preview of every banner with its
  datapoint. TSViewer renders the images live; the widget reloads them every 60 s. In other visualisations show the
  `banner.*` URL in an image widget.
- **TSViewer's own viewer:** TSViewer offers integration code for web pages. Put it into an HTML widget, or show
  `servers.<sID>.viewerUrl` in an iframe widget.
- **Coloured name list:** bind `persons.html` or `servers.<sID>.html` to an HTML widget (vis, vis-2, jarvis).
- **Own layouts:** use `persons.onlineList` / `servers.<sID>.clientList` (JSON) with table or list widgets.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.7 (2026-12-16)
* (Flyor) Letters like `ß`, `Ł` and `Ø` are converted to base letters in object ids instead of being dropped (`Weiß` -> `Weiss`); persons with such names get new objects
* (Flyor) Objects that versions before 0.3.6 left below `persons.html` etc. are removed
* (Flyor) Removed servers that are kept because of custom settings no longer show old clients

### 0.3.6 (2026-12-16)
* (Flyor) Persons are no longer shown as online when TSViewer is unreachable for more than 5 minutes (or 3 query intervals); `lastSeen` only advances with new data
* (Flyor) Person names in other scripts (e.g. Cyrillic, Chinese) get their own object ids
* (Flyor) Person names like `html` or `onlineCount` no longer overwrite the adapter's own states
* (Flyor) Alias: names are compared like object ids (`Jorg` finds `Jörg`), quick successive writes are stored together
* (Flyor) VIS widget: own attribute names and texts, so other widgets are not affected; existing widgets keep working
* (Flyor) Offline persons no longer keep old values (nickname, away, muted, online since)
* (Flyor) Clients kept because of custom settings (e.g. history) are set to `offline` when they leave
* (Flyor) The banner of a person is removed together with the UID; `info.connection` is set to false on stop
* (Flyor) A warning is logged if "Idle from" is greater than "Away from"

### 0.3.5 (2026-12-14)
* (Flyor) Fix: the banner datapoints of persons were deleted again at every start

### 0.3.4 (2026-12-14)
* (Flyor) Persons and clients whose object ids would differ only in case are no longer created twice (a warning is logged for persons)

### 0.3.3 (2026-12-14)
* (Flyor) Additional state `servers.<sID>.unreachable` (role `indicator.maintenance.unreach`)
* (Flyor) Objects of removed servers, persons or clients are kept if they have custom settings (e.g. history)
* (Flyor) The person table is stored with `updateConfig`
* (Flyor) VIS widget texts in all 11 languages
* (Flyor) German documentation moved to `doc/de`, `common.docs` added

### 0.3.2 (2026-12-13)
* (Flyor) Releases are published to npm automatically by GitHub Actions (trusted publishing)

### 0.3.1 (2026-12-13)
* (Flyor) VIS 1 widget renamed to "TeamSpeak Presence Banner", new preview image, banner selection as dropdown

### 0.3.0 (2026-12-13)
* (Flyor) Banner images of servers and persons: datapoints per size, preview in the settings, VIS 1 widget "TS Banner"

### 0.2.1 (2026-12-12)
* (Flyor) Server search: exact names and IP addresses work (TSViewer redirects them to the server page)
* (Flyor) Search results stay visible in a field; a unique hit is added to the server table

### 0.2.0 (2026-12-12)
* (Flyor) Server search in the settings
* (Flyor) Alias writable on online clients (creates / extends the person)
* (Flyor) HTML lists: group by channel, channel filter, hide away clients; new state `channels`
* (Flyor) More log output (info: servers, persons online/offline; debug: every client per round)

### 0.1.0 (2026-12-12)
* (Flyor) First version: TSViewer servers, persons with aliases, HTML and JSON lists

## License
MIT License

Copyright (c) 2026 Flyor <AskMe@Stonehiller.de>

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