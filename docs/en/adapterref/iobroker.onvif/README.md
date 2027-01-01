---
chapters: {"pages":{"en/adapterref/iobroker.onvif/README.md":{"title":{"en":"ioBroker.onvif"},"content":"en/adapterref/iobroker.onvif/README.md"},"en/adapterref/iobroker.onvif/README-de.md":{"title":{"en":"ioBroker.onvif"},"content":"en/adapterref/iobroker.onvif/README-de.md"}}}
---
![Logo](admin/onvif.png)

# ioBroker.onvif

[![NPM version](https://img.shields.io/npm/v/iobroker.onvif.svg)](https://www.npmjs.com/package/iobroker.onvif)
[![Downloads](https://img.shields.io/npm/dm/iobroker.onvif.svg)](https://www.npmjs.com/package/iobroker.onvif)
![Number of Installations](https://iobroker.live/badges/onvif-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/onvif-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.onvif.png?downloads=true)](https://nodei.co/npm/iobroker.onvif/)

**Tests:** ![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.onvif/workflows/Test%20and%20Release/badge.svg)

## ONVIF adapter for ioBroker

**Adapter for ONVIF cameras**

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

[zur deutschen Dokumentation](/#/docs/adapterref/iobroker.onvif/README-de.md)

## Add cameras

### Discovery:

Each time the adapter is started, a discovery is performed with the user name and password entered in the settings and an attempt is made to log in to the camera. If the camera has not yet been added under Objects.

You can perform the discovery manually in the settings. If the cameras have different credentials, you have to enter them and perform a discovery. In the log you can see the details of the process.

In order for a camera to be detected again, it must simply be deleted under Objects.

### Manual search

Cameras can be searched for manually if Discovery does not work. To do this, an IP range and ports must be entered and executed manually. In the log you can see details about the process.

### Ignore cameras

Cameras whose IP is entered in the setting "Ignore cameras with these IPs" (comma separated) are never contacted by the adapter. This applies to the discovery, the manual search and cameras already created under Objects.

### Credentials and passwords

Instead of typing user and password, you can select a credential of the central credential storage of admin
(Settings → Credentials, admin 7.9.0 or newer) in the settings. A credential with login and password gives both; a
credential with only a key gives the password, the user is taken from the settings. A camera found with a credential
keeps only its ID, so a changed password is used by all these cameras: the instance restarts when a credential in use
changes.

All passwords are stored encrypted: the one of the settings (as `pass`) and the one of every camera (in the native of
its device). The plain text passwords of version 1.x are encrypted at the first start: the instance restarts once.
The stream URLs in the native of a camera contain no password anymore; the adapter adds it when ffmpeg uses them.

### Device manager

The tab "Cameras" of the settings (and the device manager of admin) shows all cameras: a current picture on the card of
every connected camera (cameras without a snapshot URL take it with ffmpeg, so only on request), and in the details a
live view (one picture after the other) with the stream URLs without password, e.g. for go2rtc. There you can also
discover cameras, add a camera by its IP address, change the user and password (or the credential) of a camera, read
its infos again and delete it.

For a PTZ camera the live view has controls: arrows (press and hold, also the arrow keys), zoom, speed, the home
position and the presets of the camera. The home position is left out if the camera says it has none (e.g. Reolink).

## States

onvif.0.IP_PORT.events Events of the camera like e.g. motion detection. Sometimes you have to trigger the event to see it.

onvif.0.IP_PORT.general General information about the cameras

onvif.0.IP_PORT.infos Information about the camera is only updated at adapter start or at remote.Refresh

Video and Snapshot URL:

onvif.0.IP_PORT.infos.streamUris.MediaProfile_Channel1_MainStream.snapshotUrl.uri

onvif.0.IP_PORT.remote Control of the camera

onvif.0.IP_PORT.remote.Refresh Updating the info data

onvif.0.IP_PORT.remote.gotoHomePosition Set PTZ camera to home position

onvif.0.IP_PORT.remote.gotoPreset Select PTZ camera preset number (the presets of the camera are offered as values)

onvif.0.IP_PORT.remote.snapshot Save snapshot to onvif.0.IP_PORT.snapshot

Only for PTZ cameras:

onvif.0.IP_PORT.remote.ptzLeft, ptzRight, ptzUp, ptzDown, ptzZoomIn, ptzZoomOut Move the camera one step (button)

onvif.0.IP_PORT.remote.ptzSpeed Speed of a step, 0.05 to 1 (default 0.5)

onvif.0.IP_PORT.remote.ptzStep Duration of a step in ms, 100 to 5000 (default 500)

onvif.0.IP_PORT.remote.ptzStop Stop a move

onvif.0.IP_PORT.remote.ptzSetPreset Save the current position as a new preset with the name written here

## Message

Adapter receives message "snapshot" and returns image

```javascript
sendTo('onvif.0', 'snapshot', '192_168_178_100_80', (result) => {
  if (result) {
    sendTo('telegram.0', {
      text: result,

      type: 'photo',

      caption: 'camera2',
    });
  }
});
```

The image is a Buffer, which arrives in a script as `{ type: 'Buffer', data: [...] }` (`Buffer.from(result.data)`).
The message "getSnapshot" with `{ id: '192_168_178_100_80' }` answers `{ img: { rawImage } }` with the same Buffer; with
`{ id: '192_168_178_100_80', base64: true }` it answers `{ img: { base64 } }`, the JPEG as a base64 string.

The message "getSnapshotDataUrl" with `{ id: '192_168_178_100_80' }` always answers: the picture as
`data:image/jpeg;base64,...`, or `''` if there is none (used by the device manager).

The message "ptz" moves a PTZ camera and always answers `{ result }` or `{ error }`:

```javascript
// move to the right at half speed for 2 seconds (at most 10 s; "stop" ends it earlier)
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'move', x: 0.5, y: 0, zoom: 0, time: 2000 });
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'stop' });
// the presets: { result: [{ token: '1', name: 'Gate' }, ...], home: true } - home: false if the camera has no home
// position (its PTZ nodes say so); "home" is refused then
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'presets' }, (result) => log(result));
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'preset', preset: '1' });
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'home' });
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'setPreset', name: 'Gate' });
```

`x` pans (> 0 to the right), `y` tilts (> 0 up), `zoom` > 0 zooms in; each from -1 to 1. A move stops by itself when
`time` is over, so a lost "stop" does not drive the camera to its end stop.

The message "help" (`sendTo('onvif.0', 'help', {}, result => ...)`) answers `{ help, commands }`: a description of all
messages and states for AI agents (e.g. ioBroker.pi-agent) and script authors, and the list of all commands, each with
`write: true` if it has an effect beyond returning information.

## Motion message to Telegram

```javascript
on('onvif.0.192_168_178_100_80.events.RuleEngine/CellMotionDetector/Motion', (obj) => {
  if (obj.state.val === true) {
    sendTo('onvif.0', 'snapshot', '192_168_178_100_80', (result) => {
      if (result) {
        sendTo('telegram.0', {
          text: result,

          type: 'photo',

          caption: 'Camera 2',
        });
      }
    });
  }
});
```

## Include stream into vis

If stream should be displayed in Apple Homekit then please create a camera directly in yahka. If that doesn't work or hksv is needed then install scrypted in a docker and add the camera with onvif and homekit plugin

## go2rtsp Docker

A stream is normally provided via rtsp stream. A conversion via motion eye is very resource-intensive and has a delay. A conversion to webrtc is faster and saves resources. My recommendation is a [go2rtsp](https://github.com/AlexxIT/go2rtc). A docker from alexxit/go2rtc must be created for this.
https://hub.docker.com/r/alexxit/go2rtc

```
 image: alexxit/go2rtc
    network_mode: host # important for WebRTC, HomeKit, UDP cameras
    privileged: true # only for FFmpeg hardware transcoding
    restart: unless-stopped # autorestart on fail or config change from WebUI
    environment:
      - TZ=Europe/Berlin # timezone in logs
    volumes:
      - "~/go2rtc:/config" # folder for go2rtc.yaml file (edit from WebUI)
```

A volume must be set for the path /config and the network as host.

Then go2rtsp is accessible via

```
http://IP:1984
```

Then you can add a stream. The stream url can be found e.g. under
`onvif.0.IP_PORT.infos.streamUris.ProfileName.live_stream_tcp.uri`

<img src="addgo.png" height="300">

### Insert stream as iFrame

Add the `iFrame` widget in the Vis and use the stream link from go2rtsp as the source

`http://192.168.178.1:1984/stream.html?src=camera&mode=webrtc`

## Rtsp2Web Docker

An alternative is a [RTSPtoWeb](https://github.com/deepch/RTSPtoWeb) Docker. However, this is more complicated to set up.
A Docker must be created from ghcr.io/deepch/rtsptoweb:latest.

<details>

```
docker run --name rtsp-to-web -v /YOURPATHFORCONFIG:/config --network host ghcr.io/deepch/rtsptoweb:latest
```

A volume must be set for the path /config and the network must be set as host.

Then rtsptoweb can be reached via

```
http://IP:8083
```

Then you can add a stream. The stream url can be found e.g. under
`onvif.0.IP_PORT.infos.streamUris.ProfileName.live_stream_tcp.uri`

<img src="addstream.png" height="600">

### Then we need the Stream Id. To do this, stream edit and copy out the Id in the URL

`http://192.168.178.2:8083/pages/stream/edit/ddbdb583-9f80-4b61-bafa-613aa7a5daa5`

## Insert individual stream in the vis

Then select an HTML object in the vis. Then enter the rtsp2web server with stream id in the widget under HTML:

<img src="html.png" height="150">

## **If multiple streams are to be added, `webrtc-url` and `webrtc-video` in html and script must be replaced with a new id e.g. `webrtc-url2` and `webrtc-video2`**

```html
<input
  type="hidden"
  name="webrtc-url"
  id="webrtc-url"
  value="http://192.168.0.2:8083/stream/ddbdb583-9f80-4b61-bafa-613aa7a5daa5/channel/0/webrtc"
/>

<video id="webrtc-video" autoplay muted playsinline controls style="max-width: 100%; max-height: 100%;"></video>
```

Add this script in the widget under Scripts:

```javascript
setTimeout(function () {
  function startPlay(videoEl, url) {
    const webrtc = new RTCPeerConnection({
      iceServers: [
        {
          urls: ['stun:stun.l.google.com:19302'],
        },
      ],
      sdpSemantics: 'unified-plan',
    });
    webrtc.ontrack = function (event) {
      console.log(event.streams.length + ' track is delivered');
      videoEl.srcObject = event.streams[0];
      videoEl.play();
    };
    webrtc.addTransceiver('video', { direction: 'sendrecv' });
    webrtc.onnegotiationneeded = async function handleNegotiationNeeded() {
      const offer = await webrtc.createOffer();

      await webrtc.setLocalDescription(offer);

      fetch(url, {
        method: 'POST',
        body: new URLSearchParams({ data: btoa(webrtc.localDescription.sdp) }),
      })
        .then((response) => response.text())
        .then((data) => {
          try {
            webrtc.setRemoteDescription(new RTCSessionDescription({ type: 'answer', sdp: atob(data) }));
          } catch (e) {
            console.warn(e);
          }
        });
    };

    const webrtcSendChannel = webrtc.createDataChannel('rtsptowebSendChannel');
    webrtcSendChannel.onopen = (event) => {
      console.log(`${webrtcSendChannel.label} has opened`);
      webrtcSendChannel.send('ping');
    };
    webrtcSendChannel.onclose = (_event) => {
      console.log(`${webrtcSendChannel.label} has closed`);
      startPlay(videoEl, url);
    };
    webrtcSendChannel.onmessage = (event) => console.log(event.data);
  }

  const videoEl = document.querySelector('#webrtc-video');
  const webrtcUrl = document.querySelector('#webrtc-url').value;

  startPlay(videoEl, webrtcUrl);
}, 1000);
```

<img src="widgetskript.png" height="200">

## All streams as iFrame

Alternatively, you could also insert the camera overview as an iframe:
Add the widget `iFrame` and enter the rtsp2web server as source:

`http://192.168.0.2:8083/pages/multiview/full?controls`

</details>

## FFMpeg support

If the camera does not have snapshot support, ffmpeg will create a snapshot from the rtsp stream.

## Web component "ONVIF camera" (vis-2, devices, Aura)

The adapter brings the web component `<iob-onvif-camera>` (`common.webComponents`): the hosts of ioBroker web
components (vis-2, devices, Aura, admin) offer it in their palette. It shows the picture of a camera, one picture
after the other: the next one is requested "Polling interval" ms after the last one arrived (default 3000 ms: a
picture of a 4K camera is about 1 MB), and
only while the element is visible. A click opens the picture big in a dialog (default every 300 ms).

For a PTZ camera (one with the states `remote.ptz*`) it has PTZ controls: arrows (press and hold; on the focused
picture also the arrow keys, `+`, `-` and `Home`), zoom, home position and the presets of the camera; the dialog has a
speed slider too. They send the message "ptz": a move lasts 1 s and is renewed while a control is held, so the camera
stops by itself when the page is closed. "PTZ controls on the picture" switches them off in the box; in a small box
(less than 160 × 120 px) they are hidden; the dialog always has them. In the edit mode of the host nothing is sent.

Settings: camera (the device `onvif.0.IP_PORT`), name, PTZ controls on the picture, polling interval, polling
interval in the dialog. The pictures come with the message `getSnapshotDataUrl` over the connection of the host
(web or admin): the browser needs neither the password nor the port of the camera.

The sources are in `src-webcomponents/`; `npm run build:wc` builds them into `admin/webcomponents/`.

## Include snapshot server in vis

The adapter offers a snapshot server without password. Activate the server in the instance settings and then you can get the current snapshot http://iobrokerIp:8095/CAMERAIP_PORT e.g. http://192.168.0.1:8095/192_168_0_1_80.

"Server bind address" limits the server to one address of the ioBroker host, e.g. `127.0.0.1` for a proxy on the same machine; `0.0.0.0` (default) listens on all IPv4 addresses. With js-controller 8 the port is listed in the used resources of the host, so other instances do not take it, and a warning is logged if another instance has declared the same port.

Insert an image widget in the vis and specify the url as source and select an update time

## Snapshots via the web adapter

Instead of the own server (or in addition), the snapshots can be served by an instance of the web adapter: choose it as "Web instance" in the instance settings (or "all"). The snapshot is then at `http(s)://iobrokerIp:8082/onvif.0/CAMERAIP_PORT`, e.g. https://192.168.0.1:8082/onvif.0/192_168_0_1_80 – on the port of web, with its HTTPS and, if web has authentication enabled, only after its login. No own port is needed. The web instance asks the onvif instance for every picture with the message `getSnapshotDataUrl`, so it works also if onvif runs on another host (the adapter has to be installed on the host of web, too).

## Include snapshot in vis

If possible use the snapshotUri e.g.

onvif.0.IP_PORT.infos.streamUris.MediaProfile_Channel1_MainStream.snapshotUrl.uri

### _Do not use the state as a stream, otherwise the disk load will be too high._

#### Update the state via onvif.0.IP_PORT.remote.snapshot

Assign a `String img src` element to the state onvif.0.IP_PORT.snapshot.

Or as an alternative if `String img src` does not work

Insert the state onvif.0.IP_PORT.snapshot as `HTML` element into the vis with the following content

```javascript
<img src="{onvif.0.IP_PORT.snapshot}" width="500px" />
```

Create new snapshot on event:

```javascript
on('onvif.0.192_168_178_100_80.events.RuleEngine/CellMotionDetector/Motion', (obj) => {
  if (obj.state.val === true) {
    setState('onvif.0.192_168_178_100_80.remote.snapshot', true, false);
  }
});
```

## Discussion (german)

<https://forum.iobroker.net/topic/63145/test-adapter-onvif-camera-v1-0-0>

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.1.2 (2026-12-27)
- (@GermanBluefox) Fixed: the source of an event overwrote its value for a moment, e.g. in `events.VideoSource/MotionAlarm`; the source has its own state now, e.g. `events.VideoSource/MotionAlarm_Source`
- (@GermanBluefox) The states of events have the type of their value again instead of `mixed`, so the device manager shows person, vehicle, animal etc.
- (@GermanBluefox) The objects of events are not rewritten with every event

### 2.1.0 (2026-12-14)
- (@GermanBluefox) Device manager: camera picture on the card, big view with PTZ, presets and events

### 2.0.0 (2026-12-03)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (GermanBluefox) Breaking: requires admin 7.9.0 or newer
- (GermanBluefox) User and password can be taken from a credential of the central credential storage of admin (Settings → Credentials)
- (GermanBluefox) All passwords are stored encrypted now, also the ones of the cameras and in their stream URLs; existing ones are migrated at the first start
- (GermanBluefox) Added the device manager, also as the tab "Cameras" in the settings: pictures of the cameras, live view, add, change the login and delete cameras
- (GermanBluefox) Added the message "getSnapshotDataUrl"
- (GermanBluefox) Added the setting "Server bind address" for the snapshot server (default `0.0.0.0`)
- (GermanBluefox) The port of the snapshot server is reported to the used resources of js-controller 8
- (GermanBluefox) Added a web extension: the snapshots can be served by the web adapter, with its HTTPS and login
- (GermanBluefox) New layout of the settings: tabs "Discovery", "Snapshots" and "Cameras"; "high resolution" applies to all snapshots and is always shown
- (GermanBluefox) A camera that refuses the login is no longer asked every 30 seconds, which kept Reolink cameras locked: the next try is after 5 minutes, then after up to an hour. Snapshots are not requested meanwhile; discovery and manual search no longer add such a camera
- (GermanBluefox) A camera password that cannot be decrypted is no longer overwritten with an empty one
- (GermanBluefox) PTZ: controls in the live view of the device manager, the message "ptz" and the states `remote.ptzLeft` ... `remote.ptzZoomOut`, `remote.ptzStop`, `remote.ptzSpeed`, `remote.ptzStep` and `remote.ptzSetPreset`; `remote.gotoPreset` offers the presets of the camera; a camera without a home position (e.g. Reolink) gets no home button
- (GermanBluefox) Added the web component "ONVIF camera" for vis-2, devices and Aura: the picture of a camera, big on a click, with PTZ controls for a PTZ camera
- (GermanBluefox) A failed snapshot is logged with its reason (e.g. "Request timeout for 7000 ms") instead of the whole request
- (rug1024) Fixed HTTP 500 for concurrent snapshot requests to the same camera
- (GermanBluefox) Added ignore list for camera IPs (#391)
- (GermanBluefox) Fixed warning about missing connection object (#391)
- (GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
- (GermanBluefox) Fixed a crash on a remote command when the camera is not connected
- (GermanBluefox) Translated the remaining labels in the settings and updated the CI check action
- (GermanBluefox) Fixed: writing `remote.refresh` (as the README called it) now reads the infos again like `remote.Refresh`
- (GermanBluefox) Added the option `base64: true` to the message "getSnapshot": the picture comes as a base64 string instead of a serialized Buffer
- (GermanBluefox) The adapter was refactored to TypeScript and the settings use translation files. Because the code is compiled now, the adapter can only be installed from npm, not from GitHub
- (GermanBluefox) Fixed a crash of the adapter when the port of the snapshot server is already in use: it is logged now

### 1.1.9 (2026-09-13)

- (TA2k) Reduced log noise: a missing snapshot url is now logged once per camera as info instead of a warning per profile
- (TA2k) Updated onvif to 0.8.3 and dev dependencies

### 1.1.8 (2026-08-21)

- (TA2k) Fixed reconnect loop: the watchdog now only rebuilds on non-retryable event errors, so cameras that periodically reset the event socket ("socket hang up") are left to the onvif library's own retry instead of reconnecting every 30s
- (TA2k) Retryable event errors are logged at debug instead of warn and no longer flip the connection state
- (TA2k) Updated onvif to 0.8.2 and dev dependencies

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023-2024 TA2k <tombox2020@gmail.com>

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

```

```