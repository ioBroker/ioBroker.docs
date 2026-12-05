---
chapters: {"pages":{"en/adapterref/iobroker.onvif/README.md":{"title":{"en":"ioBroker.onvif"},"content":"en/adapterref/iobroker.onvif/README.md"},"en/adapterref/iobroker.onvif/README-de.md":{"title":{"en":"ioBroker.onvif"},"content":"en/adapterref/iobroker.onvif/README-de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.onvif/README.md
title: ioBroker.onvif
hash: /dmoQU9FYRERhXOfA1uX2EHSjtQI9ClLaqHjWUVUl1E=
---
![Logo](../../../en/adapterref/iobroker.onvif/admin/onvif.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.onvif.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.onvif.svg)
![Anzahl der Installationen](https://iobroker.live/badges/onvif-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/onvif-stable.svg)
![NPM](https://nodei.co/npm/iobroker.onvif.png?downloads=true)
![Testen und Release](https://github.com/iobroker-community-adapters/ioBroker.onvif/workflows/Test%20and%20Release/badge.svg)

# ioBroker.onvif

## ONVIF-Adapter für ioBroker

**Adapter für ONVIF-Kameras**

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

[zur deutschen Dokumentation](/#/docs/adapterref/iobroker.onvif/README-de.md)

## Kameras hinzufügen

### Entdeckung:

Bei jedem Start des Adapters wird eine Erkennung mit dem in den Einstellungen hinterlegten Benutzernamen und Passwort durchgeführt und versucht, sich bei der Kamera anzumelden, sofern die Kamera noch nicht unter „Objekte“ hinzugefügt wurde.

Die Erkennung kann in den Einstellungen manuell durchgeführt werden. Falls die Kameras unterschiedliche Zugangsdaten verwenden, müssen diese eingegeben und die Erkennung erneut durchgeführt werden. Die Details des Vorgangs sind im Protokoll einsehbar.

Damit eine Kamera wieder erkannt wird, muss sie einfach unter Objekte gelöscht werden.

### Manuelle Suche

Falls die automatische Erkennung nicht funktioniert, können Kameras manuell gesucht werden. Dazu müssen ein IP-Bereich und die Ports manuell eingegeben und die Suche ausgeführt werden. Details zum Vorgang finden Sie im Protokoll.

### Kameras ignorieren

Kameras, deren IP-Adresse in der Einstellung „Kameras mit diesen IPs ignorieren“ (kommagetrennt) eingetragen ist, werden vom Adapter nicht kontaktiert. Dies gilt für die automatische Erkennung, die manuelle Suche und bereits unter „Objekte“ erstellte Kameras.

### Zugangsdaten und Passwörter

Anstatt Benutzer und Passwort einzutippen, können Sie in den Einstellungen einen Zugang aus dem zentralen Zugangsspeicher von admin auswählen (Einstellungen → Zugangsdaten, admin 7.9.0 oder neuer). Ein Zugang mit Login und Passwort liefert beides; ein Zugang mit nur einem Schlüssel liefert das Passwort, der Benutzer wird aus den Einstellungen übernommen. Eine über einen Zugang gefundene Kamera speichert nur ihre ID, daher wird ein geändertes Passwort von allen diesen Kameras verwendet: Die Instanz wird neu gestartet, wenn sich ein verwendeter Zugang ändert.

Alle Passwörter werden verschlüsselt gespeichert: das der Einstellungen (als `pass`) und das jeder Kamera (im Native-Bereich ihres Geräts). Die Klartext-Passwörter von Version 1.x werden beim ersten Start verschlüsselt: Die Instanz wird dabei einmal neu gestartet. Die Stream-URLs im Native-Bereich einer Kamera enthalten kein Passwort mehr; der Adapter ergänzt es, wenn ffmpeg sie verwendet.

### Gerätemanager

Der Reiter "Kameras" der Einstellungen (und der Geräte-Manager von admin) zeigt alle Kameras: ein aktuelles Bild auf der Karte jeder verbundenen Kamera (Kameras ohne Snapshot-URL holen es mit ffmpeg, daher nur auf Anforderung), und in den Details eine Live-Ansicht (ein Bild nach dem anderen) mit den Stream-URLs ohne Passwort, z. B. für go2rtc. Dort können Sie außerdem Kameras suchen, eine Kamera über ihre IP-Adresse hinzufügen, Benutzer und Passwort (oder den Zugang) einer Kamera ändern, deren Informationen erneut auslesen und sie löschen.

Für eine PTZ-Kamera bietet die Live-Ansicht Steuerelemente: Pfeile (gedrückt halten, auch die Pfeiltasten), Zoom, Geschwindigkeit, die Grundposition und die Voreinstellungen der Kamera. Die Grundposition entfällt, wenn die Kamera meldet, keine zu haben (z. B. Reolink).

## Staaten

onvif.0.IP\_PORT.events Ereignisse der Kamera, z. B. Bewegungserkennung. Manchmal muss das Ereignis ausgelöst werden, um es anzuzeigen.

onvif.0.IP\_PORT.general Allgemeine Informationen zu den Kameras

Die Informationen zur Kamera in onvif.0.IP\_PORT.infos werden nur beim Start des Adapters oder bei remote.Refresh aktualisiert.

Video- und Screenshot-URL:

onvif.0.IP\_PORT.infos.streamUris.MediaProfile\_Channel1\_MainStream.snapshotUrl.uri

onvif.0.IP\_PORT.Fernsteuerung der Kamera

onvif.0.IP\_PORT.remote.Refresh Aktualisiere die Informationsdaten

onvif.0.IP\_PORT.remote.gotoHomePosition PTZ-Kamera in die Ausgangsposition bringen

onvif.0.IP\_PORT.remote.gotoPreset Wählt die Voreinstellungsnummer einer PTZ-Kamera (die Voreinstellungen der Kamera werden als Werte angeboten)

onvif.0.IP\_PORT.remote.snapshot Speichert Snapshot unter onvif.0.IP\_PORT.snapshot

Nur für PTZ-Kameras:

onvif.0.IP\_PORT.remote.ptzLeft, ptzRight, ptzUp, ptzDown, ptzZoomIn, ptzZoomOut Bewegt die Kamera um einen Schritt (Schaltfläche)

onvif.0.IP\_PORT.remote.ptzSpeed Geschwindigkeit eines Schritts, 0,05 bis 1 (Standard 0,5)

onvif.0.IP\_PORT.remote.ptzStep Dauer eines Schritts in ms, 100 bis 5000 (Standard 500)

onvif.0.IP\_PORT.remote.ptzStop Beendet eine Bewegung

onvif.0.IP\_PORT.remote.ptzSetPreset Speichert die aktuelle Position als neue Voreinstellung mit dem hier eingetragenen Namen

## Nachricht

Der Adapter empfängt die Nachricht „Snapshot“ und gibt das Bild zurück.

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

Das Bild ist ein Buffer, der in einem Skript als `{ type: 'Buffer', data: [...] }` (`Buffer.from(result.data)` Die Nachricht "getSnapshot" mit `{ id: '192_168_178_100_80' }` Antworten `{ img: { rawImage } }` mit demselben Puffer; mit `{ id: '192_168_178_100_80', base64: true }` Es beantwortet `{ img: { base64 } }`, das JPEG als Base64-Zeichenkette.

Die Nachricht "getSnapshotDataUrl" antwortet mit `{ id: '192_168_178_100_80' }` immer: dem Bild als `data:image/jpeg;base64,...`, oder `''`, falls keines vorhanden ist (wird vom Geräte-Manager verwendet).

Die Nachricht "ptz" bewegt eine PTZ-Kamera und antwortet immer mit `{ result }` oder `{ error }`:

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

`x` schwenkt (> 0 nach rechts), `y` neigt (> 0 nach oben), `zoom` > 0 zoomt hinein; jeweils von -1 bis 1. Eine Bewegung stoppt von selbst, wenn `time` abgelaufen ist, sodass ein verlorener "stop"-Befehl die Kamera nicht bis zu ihrem Endanschlag fährt.

Die Meldung "Hilfe" (`sendTo('onvif.0', 'help', {}, result => ...)`) Antworten `{ help, commands }`: eine Beschreibung aller Nachrichten und Zustände für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren sowie die Liste aller Befehle, jeweils mit `write: true` wenn es über die reine Informationsrückgabe hinausgehende Auswirkungen hat.

## Bewegungsnachricht an Telegram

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

## Stream in die Visualisierung einbinden

Soll der Stream in Apple HomeKit angezeigt werden, erstellen Sie bitte eine Kamera direkt in Yahka. Falls das nicht funktioniert oder HKSV benötigt wird, installieren Sie Scrypted in einem Docker-Container und fügen Sie die Kamera mit dem ONVIF- und HomeKit-Plugin hinzu.

## go2rtsp Docker

Ein Stream wird üblicherweise über RTSP bereitgestellt. Eine Konvertierung mit MotionEye ist sehr ressourcenintensiv und führt zu Verzögerungen. Eine Konvertierung zu WebRTC ist schneller und ressourcenschonender. Ich empfehle [go2rtsp](https://github.com/AlexxIT/go2rtc) . Dafür muss ein Docker-Container von alexxit/go2rtc erstellt werden. <https://hub.docker.com/r/alexxit/go2rtc>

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

Für den Pfad /config und das Netzwerk als Host muss ein Volume festgelegt werden.

Dann ist go2rtsp über

```
http://IP:1984
```

Anschließend können Sie einen Stream hinzufügen. Die Stream-URL finden Sie beispielsweise unter `onvif.0.IP_PORT.infos.streamUris.ProfileName.live_stream_tcp.uri`

<img src="addgo.png" height="300">

### Stream als iFrame einfügen

Füge die `iFrame` Widget im Vis und verwenden Sie den Stream-Link von go2rtsp als Quelle

`http://192.168.178.1:1984/stream.html?src=camera&mode=webrtc`

## Rtsp2Web Docker

Alternativ kann ein [RTSPtoWeb-](https://github.com/deepch/RTSPtoWeb) Docker-Container verwendet werden. Dessen Einrichtung ist jedoch komplizierter. Ein Docker-Container muss aus ghcr.io/deepch/rtsptoweb:latest erstellt werden.

<details>

```
docker run --name rtsp-to-web -v /YOURPATHFORCONFIG:/config --network host ghcr.io/deepch/rtsptoweb:latest
```

Für den Pfad /config muss ein Volume festgelegt werden und das Netzwerk muss auf Host eingestellt sein.

Dann kann rtsptoweb über folgendes erreicht werden:

```
http://IP:8083
```

Anschließend können Sie einen Stream hinzufügen. Die Stream-URL finden Sie beispielsweise unter `onvif.0.IP_PORT.infos.streamUris.ProfileName.live_stream_tcp.uri`

<img src="addstream.png" height="600">

### Als Nächstes benötigen wir die Stream-ID. Dazu bearbeiten Sie den Stream und kopieren die ID aus der URL.

`http://192.168.178.2:8083/pages/stream/edit/ddbdb583-9f80-4b61-bafa-613aa7a5daa5`

## Einzelnen Strahl in das Vis einfügen

Wählen Sie anschließend ein HTML-Objekt in der Ansicht aus. Geben Sie dann im Widget unter HTML den rtsp2web-Server mit der Stream-ID ein:

<img src="html.png" height="150">

## **Wenn mehrere Streams hinzugefügt werden sollen, müssen `webrtc-url` und `webrtc-video` in HTML und Skript durch eine neue ID ersetzt werden, z. B. `webrtc-url2` und `webrtc-video2` **

```html
<input
  type="hidden"
  name="webrtc-url"
  id="webrtc-url"
  value="http://192.168.0.2:8083/stream/ddbdb583-9f80-4b61-bafa-613aa7a5daa5/channel/0/webrtc"
/>

<video id="webrtc-video" autoplay muted playsinline controls style="max-width: 100%; max-height: 100%;"></video>
```

Fügen Sie dieses Skript im Widget unter „Skripte“ hinzu:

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

## Alle Streams als iFrame

Alternativ können Sie die Kameraübersicht auch als iFrame einfügen: Fügen Sie das Widget hinzu. `iFrame` und geben Sie den rtsp2web-Server als Quelle ein:

`http://192.168.0.2:8083/pages/multiview/full?controls`

</details>

## FFMpeg-Unterstützung

Falls die Kamera keine Snapshot-Funktion besitzt, erstellt ffmpeg einen Snapshot aus dem RTSP-Stream.

## Web-Komponente "ONVIF-Kamera" (vis-2, Geräte, Aura)

Der Adapter stellt die Web-Komponente `<iob-onvif-camera>` (`common.webComponents`) bereit: Die Hosts der ioBroker-Web-Komponenten (vis-2, Geräte, Aura, admin) bieten sie in ihrer Palette an. Sie zeigt das Bild einer Kamera, ein Bild nach dem anderen: Das nächste wird "Abfrageintervall" ms nach dem Eintreffen des letzten angefordert (Standard 3000 ms; ein Bild einer 4K-Kamera ist etwa 1 MB groß), und nur, solange das Element sichtbar ist. Ein Klick öffnet das Bild groß in einem Dialog (Standard alle 300 ms).

Für eine PTZ-Kamera (eine mit den Datenpunkten `remote.ptz*`) gibt es PTZ-Steuerelemente: Pfeile (gedrückt halten; auf dem fokussierten Bild auch die Pfeiltasten, `+`, `-` und `Home`), Zoom, Grundposition und die Voreinstellungen der Kamera; der Dialog hat außerdem einen Geschwindigkeitsregler. Sie senden die Nachricht "ptz": Eine Bewegung dauert 1 s und wird erneuert, solange ein Steuerelement gehalten wird, sodass die Kamera von selbst anhält, wenn die Seite geschlossen wird. "PTZ-Steuerelemente auf dem Bild" schaltet sie im Element ab; in einem kleinen Element (weniger als 160 × 120 px) sind sie ausgeblendet; der Dialog zeigt sie immer. Im Bearbeitungsmodus des Hosts wird nichts gesendet.

Einstellungen: Kamera (das Gerät `onvif.0.IP_PORT`), Name, PTZ-Steuerelemente auf dem Bild, Abfrageintervall, Abfrageintervall im Dialog. Die Bilder kommen mit der Nachricht `getSnapshotDataUrl` über die Verbindung des Hosts (Web oder admin): Der Browser benötigt weder das Passwort noch den Port der Kamera.

Die Quellen befinden sich in `src-webcomponents/`; `npm run build:wc` baut sie nach `admin/webcomponents/`.

## Snapshot-Server in die Visualisierung einbeziehen

Der Adapter bietet einen Snapshot-Server ohne Passwort. Aktivieren Sie den Server in den Instanzeinstellungen, um den aktuellen Snapshot [unter http://iobrokerIp:8095/CAMERAIP\_PORT](http://iobrokerIp:8095/CAMERAIP_PORT) abzurufen, z. B. <http://192.168.0.1:8095/192_168_0_1_80> .

"Server-Bindungsadresse" beschränkt den Server auf eine Adresse des ioBroker-Hosts, z. B. `127.0.0.1` für einen Proxy auf demselben Rechner; `0.0.0.0` (Standard) lauscht auf allen IPv4-Adressen. Mit js-controller 8 wird der Port in den genutzten Ressourcen des Hosts aufgeführt, sodass andere Instanzen ihn nicht belegen, und es wird eine Warnung protokolliert, wenn eine andere Instanz denselben Port bereits angemeldet hat.

Fügen Sie ein Bild-Widget in die Ansicht ein, geben Sie die URL als Quelle an und wählen Sie eine Aktualisierungszeit aus.

## Snapshots über den Web-Adapter

Anstatt des eigenen Servers (oder zusätzlich dazu) können die Snapshots auch von einer Instanz des Web-Adapters bereitgestellt werden: Wählen Sie dazu in den Instanzeinstellungen "Web-Instanz" (oder "alle") aus. Der Snapshot ist dann unter `http(s)://iobrokerIp:8082/onvif.0/CAMERAIP_PORT` erreichbar, z. B. <https://192.168.0.1:8082/onvif.0/192_168_0_1_80> - über den Port von Web, mit dessen HTTPS und, falls für Web eine Authentifizierung aktiviert ist, erst nach dessen Anmeldung. Ein eigener Port ist nicht erforderlich. Die Web-Instanz fordert für jedes Bild bei der onvif-Instanz über die Nachricht `getSnapshotDataUrl` an, sodass dies auch dann funktioniert, wenn onvif auf einem anderen Host läuft (der Adapter muss ebenfalls auf dem Host von Web installiert sein).

## Snapshot in die Visualisierung einbeziehen

Verwenden Sie nach Möglichkeit die snapshotURI, z. B.

onvif.0.IP\_PORT.infos.streamUris.MediaProfile\_Channel1\_MainStream.snapshotUrl.uri

### _Verwenden Sie den Zustand nicht als Datenstrom, da sonst die Festplattenlast zu hoch wird._

#### Aktualisieren Sie den Status über onvif.0.IP\_PORT.remote.snapshot

Weisen Sie eine `String img src` Element zum Zustand onvif.0.IP\_PORT.snapshot.

Oder alternativ, wenn `String img src` Funktioniert nicht

Füge den Status onvif.0.IP\_PORT.snapshot ein als `HTML` Element in die Vis mit folgendem Inhalt

```javascript
<img src="{onvif.0.IP_PORT.snapshot}" width="500px" />
```

Neuen Snapshot bei Ereignis erstellen:

```javascript
on('onvif.0.192_168_178_100_80.events.RuleEngine/CellMotionDetector/Motion', (obj) => {
  if (obj.state.val === true) {
    setState('onvif.0.192_168_178_100_80.remote.snapshot', true, false);
  }
});
```

## Diskussion (deutsch)

<https://forum.iobroker.net/topic/63145/test-adapter-onvif-camera-v1-0-0>

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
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

### 1.1.7 (2026-08-20)

- (mcm1957) clean release built to fix missing tagging and github release

### 1.1.6 (2026-08-08)

- (TA2k) Faster reconnect after a camera reboot (detection in ~30-50s instead of ~4min)
- (TA2k) Connection state now reflects the real reconnect instead of flipping back to true too early
- (TA2k) Throttled the repeated event error log messages during a reboot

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