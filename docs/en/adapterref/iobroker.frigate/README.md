---
chapters: {"pages":{"en/adapterref/iobroker.frigate/README.md":{"title":{"en":"ioBroker.frigate"},"content":"en/adapterref/iobroker.frigate/README.md"},"en/adapterref/iobroker.frigate/docs/en/README.md":{"title":{"en":"ioBroker.frigate — Documentation"},"content":"en/adapterref/iobroker.frigate/docs/en/README.md"}}}
---
![Logo](admin/frigate.png)

# ioBroker.frigate

[![NPM version](https://img.shields.io/npm/v/iobroker.frigate.svg)](https://www.npmjs.com/package/iobroker.frigate)
[![Downloads](https://img.shields.io/npm/dm/iobroker.frigate.svg)](https://www.npmjs.com/package/iobroker.frigate)
![Number of Installations](https://iobroker.live/badges/frigate-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/frigate-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.frigate.png?downloads=true)](https://nodei.co/npm/iobroker.frigate/)

**Tests:** ![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.frigate/workflows/Test%20and%20Release/badge.svg)

> [!IMPORTANT]
> This adapter cannot be installed from GitHub

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## frigate adapter for ioBroker

Adapter for [Frigate NVR](https://frigate.video/) — an open-source, self-hosted video surveillance system with AI-powered object detection.

## Documentation

[🇺🇸 Documentation](/#/docs/adapterref/iobroker.frigate/docs/en/README.md)

[🇩🇪 Dokumentation](https://github.com/iobroker-community-adapters/ioBroker.frigate/blob/main/docs/de/README.md)

## Messages for scripts and AI agents

`sendTo('frigate.0', 'help', {}, result => ...)` answers `{ help, commands }`: a description of all messages and of the
states for AI agents (e.g. ioBroker.pi-agent) and script authors, and the list of all commands, each with `write: true`
if it has an effect beyond returning information.

## Discussion and questions

[https://forum.iobroker.net/topic/64928/frigate-adapter-für-iobroker](https://forum.iobroker.net/topic/64928/frigate-adapter-für-iobroker)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 3.8.0 (2026-12-27)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (@GermanBluefox) "Frigate Live" and "Frigate Snapshot" (devices widgets and web components): if the camera has events, the enlarged view shows the strip of the last events below the picture, like `iob-frigate-history`. A click on an event shows its clip ("Frigate Live") or its snapshot in the place of the picture; without events the dialog stays the picture alone
- (@GermanBluefox) Dependencies have been updated, among them the MQTT broker (aedes 2) with several security fixes

### 3.7.0 (2026-12-18)
- (@GermanBluefox) `iob-frigate-history`: a click on the tile opens a big dialog with the live picture and the strip of the events below it, where an event is chosen and shown in the place of the live picture (clip or snapshot, ‹ › and the arrow keys go through the events and back to live). The events on the tile are an overview only, as they are too small to choose from; the click sends `frigate-camera-click` like the other components instead of `frigate-event-click`

### 3.6.0 (2026-12-18)
- (@GermanBluefox) The web components choose the camera from a list instead of an object ID: `frigate:getCameras` with `{ ids: true }` gives the cameras of all instances by their device, so tiles that are set up already keep their camera

### 3.5.0 (2026-12-17)
- (@GermanBluefox) The commands in `remote.*` and `notifications.*` (e.g. `pauseNotifications`) are confirmed with ack
- (@GermanBluefox) Added the web component `iob-frigate-history` ("Frigate Camera with History"): the live picture of a camera with its last events as thumbnails; a click on an event plays its clip or shows its snapshot, with label, score, time, zones and the GenAI description. For it the adapter answers the new message `frigate:getEventPicture` (thumbnail or snapshot of an event over the socket), and the web extension serves the clip of an event at `<route><camera>/events/<id>/clip.mp4`
- (@GermanBluefox) The web extension works with a web instance on another host: an address that only means "this machine" (`0.0.0.0` of Frigate in Docker, `localhost`) is replaced by the address of the host of the frigate instance

### 3.4.0 (2026-11-19)
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
- (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
- (@GermanBluefox) Every export in Frigate left 12 objects behind for good in `job_state.export.results.<camera>_<id>`, with the status "running" (a motion search one state per result): Frigate only reports the jobs that are queued or running. The objects of a job are now deleted as soon as it is no longer in `job_state`, and the job states from before the start are deleted at the start
- (@GermanBluefox) New settings "Event history per camera" (off: only `events.history`) and "Event history as single states" (off: only the JSON). As single states each event takes about 34 objects, (cameras + 1) × the number of events, which brought installations with many cameras over the limit at which ioBroker warns about too many objects (5000 per instance). Objects that are no longer needed are deleted at the start. Both settings are on by default, so nothing changes until they are switched off. The history of each camera is now also written as JSON to `<camera>.history.json`
- (@GermanBluefox) Dependencies have been updated; Dependabot now also updates the web components

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2024-2025 TA2k <tombox2020@gmail.com>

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