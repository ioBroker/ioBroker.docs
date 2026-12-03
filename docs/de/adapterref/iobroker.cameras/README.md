---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.cameras/README.md
title: ioBroker.cameras
hash: ngVDK0Yd0SmLAuUUnk6u8ylv1spj29Y8WTkPNgbBmys=
---
![Logo](../../../en/adapterref/iobroker.cameras/admin/cameras.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.cameras.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.cameras.svg)
![Abhängigkeitsstatus](https://img.shields.io/david/ioBroker/iobroker.cameras.svg)
![Bekannte Sicherheitslücken](https://snyk.io/test/github/ioBroker/ioBroker.cameras/badge.svg)
![NPM](https://nodei.co/npm/iobroker.cameras.png?downloads=true)
![Travis-CI](https://img.shields.io/travis/ioBroker/ioBroker.cameras/master.svg)

# ioBroker.cameras

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## IP-Cameras-Adapter für ioBroker

Sie können Ihre Web-/IP-Kameras in vis und andere Visualisierungen integrieren. Wenn Sie eine Kamera mit dem Namen `cam1` konfigurieren, ist sie über den Webserver unter `http(s)://iobroker-IP:8082/cameras.0/cam1` verfügbar.

**Verwenden Sie genau diese URL - ohne Dateiendung.** Jede Anfrage an sie holt ein neues Bild von der Kamera, sodass ein periodisches Neuladen ein Live-Bild liefert.

Der Adapter speichert zusätzlich das letzte Bild als Datei unter `cameras.0/cam1.jpg`, die der Webserver zufällig auch unter `http(s)://iobroker-IP:8082/cameras.0/cam1.jpg` ausliefert. Diese Datei wird nur beim Start des Adapters und bei jeder verarbeiteten `image`-Nachricht neu geschrieben - sie wird **nicht** durch eine Anfrage aktualisiert. Ein Widget auf `.jpg` zu richten, zeigt daher ein Bild, das sich nie aktualisiert, unabhängig vom eingestellten Aktualisierungsintervall.

Zusätzlich kann das Bild über eine Nachricht angefordert werden:

```js
sendTo('cameras.0', 'image', {
    name: 'cam1', 
    width: 100, // optional 
    height: 50, // optional
    angle: 90,   // optional
    noCache: true // optional, if you want to get the image not from cache
}, result => {
    const img = 'data:' + result.contentType + ';base64,' + result.data;
    console.log('Show image: ' + img);    
}); 
```

Das Ergebnis liegt immer im Format `jpg` vor.

### Nachrichten für Skripte und KI-Agenten

`sendTo('cameras.0', 'help', {}, result => ...)` antwortet mit `{ help, commands }`: einer Beschreibung aller Nachrichten für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren sowie der Liste aller Befehle, jeweils mit `write: true`, falls er über das Zurückgeben von Informationen hinaus wirkt.

`getCameras` und `snapshot {camera, width?, height?, fileName?}` entsprechen `list` und `image` in der Form, die andere Kamera-Adapter verwenden: `{cameras: [{id, name}]}` und `{data, contentType}`, wobei die Kamera über ihren Namen oder ihre Beschreibung angegeben wird; Fehler werden als `{error, reason}` zurückgegeben.

### vis-2-Widgets

Der Adapter bringt zwei Widgets für vis-2 mit: **Polling Camera** lädt in dem angegebenen Intervall ein neues Bild (Snapshot), **RTSP Camera** zeigt den Live-Stream. Wählen Sie die Kamera im Widget über ihre Instanz und ihren Namen aus, z. B. `0/cam1`. Ein Klick auf das Bild öffnet es in einem Dialog, optional mit einer zweiten Kamera in höherer Auflösung.

![vis-2-Widgets](../../../en/adapterref/iobroker.cameras/img/vis2-widget-cameras.jpg)

### Webkomponenten

Für Aura, admin und jeden anderen Host von [ioBroker-Web-Komponenten](https://github.com/ioBroker/web-components) bringt der Adapter beide Bilder ebenfalls als Web-Komponenten mit (`common.webComponents`, Dateien in `admin/webcomponents/`). Sie tragen die Namen der Widgets von ioBroker.devices, daher zeigen vis-2 und devices stattdessen ihr eigenes Widget an, wo es denselben Namen hat.

| Etikett                | Name            | Shows                                                                                                                                                                                        |
| ---------------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `iob-cameras-rtsp`     | RTSP Camera     | das Bild der Kamera, das erneut angefordert wird, sobald es eingetroffen ist: das neueste Bild, solange der Adapter die Kamera ohnehin streamt, andernfalls bei jedem Mal ein neuer Snapshot |
| `iob-cameras-snapshot` | Snapshot Camera | ein neues Bild im angegebenen Intervall                                                                                                                                                      |

Einstellungen beider: die Kamera (ein Datenpunkt davon, z. B. `cameras.0.cam1.running`), ein Name, der über dem Bild angezeigt wird, die Breite, auf die der Adapter das Bild skaliert (standardmäßig 640, 0 für die Größe der Kamera; der Dialog verlangt mindestens 1280) und die Drehung. Die Snapshot Camera hat außerdem das Polling-Intervall, "Bypass cache", eine weitere Kamera für den Dialog (z. B. dieselbe in höherer Auflösung) und das Polling-Intervall im Dialog. Ein Klick auf das Bild öffnet es groß in einem Dialog des Hosts.

Beide erhalten das Bild mit der Nachricht `image` über die Verbindung des Hosts, sodass sie sowohl auf Seiten von admin als auch von web funktionieren und Bilder nur anfordern, solange sie sichtbar sind.

### Das Bild an einen Messenger senden

`result.data` ist das JPEG als Base64-String, daher kann es nicht direkt an einen Messenger übergeben werden. Wandeln Sie es zuerst in `Buffer` oder eine Datei um. In einem Skript des javascript-Adapters (auch über den Block _Javascript function_ in Blockly verwendbar):

```js
sendTo('cameras.0', 'image', { name: 'cam1' }, result => {
    if (result.error) {
        log(`Cannot get image: ${result.error}`, 'warn');
        return;
    }
    const image = Buffer.from(result.data, 'base64');

    // Telegram accepts the buffer directly
    sendTo('telegram.0', 'send', { text: image, type: 'photo', caption: 'cam1' });

    // Every other adapter gets a file path, e.g. pushover, signal or email attachments
    const fileName = createTempFile('cam1.jpg', image);
    sendTo('pushover.0', 'send', { message: 'cam1', file: fileName });
});
```

Unterstützte Kameras:

- Mehr als 50 Hersteller mit ihren Modelllisten, z. B. Hikvision, Dahua, Axis, Reolink (inkl. E1 Pro), Foscam, TP-Link/Tapo
- `Eufy` über den Adapter `eusec`
- `UniFi Protect` - jede Kamera, die von einer UniFi-Konsole oder einem NVR verwaltet wird, siehe unten
- [HiKam](https://support.hikam.de/support/solutions/articles/16000070656-zugriff-auf-kameras-der-2-generation-via-onvif-f%C3%BCr-s6-q8-a7-2-generation-) der zweiten und dritten Generation über ONVIF (für S6, Q8, A7 2. Generation), A7 Pro, A9
- [WIWICam M1 über den HiKam-Adapter](https://www.wiwacam.com/de/mw1-minikamera-kurzanleitung-und-faq/)
- RTSP Native - wenn Ihre Kamera das RTSP-Protokoll unterstützt
- Screenshots über eine HTTP-URL - wenn Sie den Snapshot Ihrer Kamera über eine URL abrufen können

### Eine Kamera hinzufügen

Der Dialog fragt zuerst nach dem **Hersteller**. Anschließend zeigt er nur, was passt:

- **Universal (custom URL / RTSP)** für eine Snapshot-URL (mit oder ohne Basic-Authentifizierung) oder einen RTSP-Stream. Der RTSP-Stream nimmt den ganzen Link entgegen, z. B. `rtsp://192.168.1.10:554/stream1` oder `rtsps://...`; ein Login im Link wird in die Felder für Benutzer und Passwort übernommen.
- Ein Hersteller mit eigener Implementierung (Eufy, HiKam, INSTAR, UniFi Protect) bietet diese als _Connection_ an, neben der Modelliste, sofern der Hersteller eine besitzt.
- Jeder andere Hersteller führt zu seiner Modelliste. Das wichtigste Feld ist der **Stream-Pfad**: Die Liste zeigt die Pfade des Herstellers, sortiert nach der Anzahl der Modelle, die sie verwenden, sodass der richtige meist unter den ersten ist. _Search model_ ist optional und grenzt die Liste nur ein. Sie können auch einen eigenen Pfad eingeben.

Die gespeicherte Konfiguration behält ihr Format bei, bestehende Kameras werden mit ihrem Hersteller angezeigt. Der bisherige Typ `Reolink E1` ist veraltet: Er funktioniert weiterhin, wird für neue Kameras nicht mehr angeboten, und sein Dialog wandelt ihn mit einem Klick in die Modelliste `Reolink` um.

### UniFi Protect

Protect streamt jede Kamera über die Konsole erneut weiter, daher ist die Adresse die der Konsole (oder des NVR), nicht die der Kamera. Anstelle von Zugangsdaten enthält der Stream-Link ein Token: `rtsp://<console>:7447/<token>` oder `rtsps://<console>:7441/<token>?enableSrtp`. Protect selbst verwendet immer diese beiden Ports. Das Feld _RTSP-Port_ wird nur benötigt, wenn die Konsole über eine Portweiterleitung oder einen Proxy erreicht wird; bleibt es leer, folgt es der RTSPS-Einstellung.

Es gibt zwei Möglichkeiten, eine Kamera zu konfigurieren:

- **Mit einem API-Schlüssel** (Protect 5.3 oder neuer): Erstellen Sie unter _UniFi OS → Settings → Control Plane → Integrations_ einen Schlüssel, geben Sie ihn zusammen mit der IP-Adresse der Konsole ein und drücken Sie _Kameras laden_. Das Token wird danach bei jedem Start aus Protect gelesen, und Snapshots werden von Protect selbst erstellt (etwa 0,3 s, ohne `ffmpeg` nötig). Hat Protect für die gewählte Qualität noch keinen RTSP-Stream, schaltet der Adapter ihn ein - genauso wie das Aktivieren von "RTSP" für die Kamera in der Protect-Oberfläche.
- **Nur mit dem Token**: Aktivieren Sie RTSP für die Kamera in Protect und fügen Sie den Link (oder nur dessen letzten Teil) in _Stream-Token_ ein. Snapshots werden dann aus dem Stream mit `ffmpeg` dekodiert.

**Empfohlen: Geben Sie beides ein.** Der API-Schlüssel hält das Token aktuell - Protect stellt ein neues aus, wenn RTSP aus- und wieder eingeschaltet wird oder die Kamera erneut hinzugefügt wird. Ein von Hand eingegebenes Token funktioniert dann nicht mehr, bis es ersetzt wird. Das Token bleibt als Fallback erhalten: Kann die API nicht erreicht werden oder wurde der Schlüssel gelöscht, wird der Stream mit dem konfigurierten Token genutzt und Snapshots stammen von `ffmpeg`.

Verwenden Sie **nur das Token**, wenn Sie ioBroker keinen API-Schlüssel geben möchten - der Schlüssel öffnet die gesamte Protect-API, alle Kameras und deren Einstellungen, während ein Token nur Lesezugriff auf einen einzigen Stream gewährt - oder wenn Ihr Protect älter als 5.3 ist. Der Live-Stream nutzt in beiden Fällen RTSP/RTSPS mit dem Token; der Schlüssel betrifft nur Snapshots und die Art, wie das Token bezogen wird.

Die Konsole verwendet ein selbstsigniertes Zertifikat, das bei diesen Anfragen nicht geprüft wird. Viele Protect-Kameras senden H.265; Snapshots werden nur aus Schlüsselbildern erstellt, da sonst das erste Bild eine graue Fläche ist. Die Snapshot-API von Protect kennt nur eine hohe und eine niedrige Auflösung, daher verwendet _mittel_ die hohe.

### Eufy

Ist der Adapter [eusec](https://github.com/bropat/ioBroker.eusec) installiert, listet der Dialog dessen Kameras und Türklingeln mit den Namen aus der Eufy-App auf:

- Eine Kamera **mit eigenem RTSP** verwendet den Link, den `eusec` in `rtsp_stream_url` bereitstellt. RTSP wird dafür automatisch eingeschaltet; erscheint kein Link, aktivieren Sie RTSP für die Kamera in der Eufy-App.
- Eine Kamera **ohne RTSP** (viele Akku-Kameras) wird als _live über Station_ markiert: Für ein Bild drückt der Adapter `start_stream` von `eusec`, wodurch die Kamera über die Station in deren eigenen go2rtc gestreamt wird, und das Snapshot wird von dort geholt. Das erste Bild dauert einige Sekunden, und eine Akku-Kamera wird jedes Mal aufgeweckt. `eusec` beendet den Stream nach dessen _maximaler Livestream-Dauer_; Bilder innerhalb dieser Zeit wecken die Kamera nicht erneut auf. Eine solche Kamera wird nur durch eine Anfrage aufgeweckt. Anders als alle anderen Typen erhält sie beim Start des Adapters kein Bild, da dies bei jedem Neustart ihren Akku belasten würde. Der RTSP-Server des go2rtc in `eusec` darf keine Anmeldung verlangen - dessen Passwort ist eine geschützte Einstellung von `eusec`, die andere Adapter nicht lesen können.

Ohne `eusec` kann eine Kamera mit RTSP über ihre IP-Adresse eingegeben werden.

### URL-Bild

Dies ist eine normale URL-Anfrage, bei der alle Parameter in der URL stehen. Zum Beispiel `http://mycam/snapshot.jpg`

### URL-Bild mit Basisauthentifizierung

Dies ist eine URL-Anfrage für ein Bild, bei der alle Parameter in der URL stehen. Sie können aber die Zugangsdaten für die Basisauthentifizierung angeben. Zum Beispiel `http://mycam/snapshot.jpg`

Beide URL-Typen - sowie die HTTP-Pfade der Modelllisten - akzeptieren auch einen **MJPEG-Stream** (`multipart/x-mixed-replace`, oft `.../video.mjpg` oder `.../mjpg/video.cgi`): Dessen erstes Bild wird übernommen und die Verbindung danach geschlossen; `ffmpeg` ist nicht nötig. Ein Videostream über HTTP (ASF, MP4, ...) kann so nicht dekodiert werden; er schlägt sofort fehl mit dem Hinweis, die Snapshot- oder RTSP-URL der Kamera zu verwenden.

### FFmpeg

Wenn Sie auf Snapshots von RTSP-Kameras zugreifen möchten, können Sie `ffmpeg` verwenden. Sie müssen `ffmpeg` auf Ihrem System installieren:

- Für Windows gibt es `ffmpeg` bereits vorkompiliert, ein Download ist nicht nötig. (Die Windows-Version stammt von hier: <https://www.gyan.dev/ffmpeg/builds/ffmpeg-git-full.7z>)
- Linux: `sudo apt-get install ffmpeg -y`

Viele Kameras senden H.265. Beginnt der Stream zwischen zwei Schlüsselbildern, dekodiert `ffmpeg` das erste Bild als flache graue Fläche. Der Adapter erkennt ein solches Bild, holt den Snapshot erneut von einem Schlüsselbild und behält dies für die Kamera bei, solange sie läuft (ein Hinweis erscheint im Log). _Nur Schlüsselbilder_ in den Expertenoptionen des RTSP-Typs setzt dies dauerhaft.

So aktualisieren Sie die Windows-Version von `ffmpeg`:

- Laden Sie die Datei <https://www.gyan.dev/ffmpeg/builds/ffmpeg-git-full.7z> herunter
- Entpacken Sie `bin/ffmpeg.exe`
- Benennen Sie `ffmpeg.exe` in `win-ffmpeg.exe` um
- Zippen Sie `win-ffmpeg.exe` zu `win-ffmpeg.zip`
- Legen Sie `win-ffmpeg.zip` in das Stammverzeichnis dieses Repositorys
- Führen Sie `win-ffmpeg.exe --version` aus, um die Version zu erhalten, und speichern Sie sie in der Konstante `main.ts` `WIN_FFMPEG_VERSION` (z. B. `2025-02-02-git-957eb2323a-full_build-www.gyan.dev`)

Hier ist ein Beispiel, wie der Reolink E1 hinzugefügt wird:

![rtsp](../../../en/adapterref/iobroker.cameras/img/rtsp.png)

### Ezviz - So aktivieren Sie RTSP für EZVIZ-Kameras wieder

Aus einem nicht bekannten Grund hat EZVIZ RTSP für seine Kameras deaktiviert:

- Öffnen Sie die EZVIZ-App und gehen Sie zu: Profile / Settings / Lan Live View
- Starten Sie die Suche und wählen Sie anschließend die Kamera aus:
- Melden Sie sich mit dem Kamera-Passwort an (das Standardpasswort steht auf dem Aufkleber der Kamera)
- Tippen Sie auf das Einstellungs-Symbol und wählen Sie Local Service Settings aus
- RTSP aktivieren

## So fügen Sie eine neue Kamera hinzu (für Entwickler)

### Der einfache Weg: ein neuer Hersteller für den universellen Typ

Die meisten Kameras benötigen keinen Code. Der Typ `universal` wird durch die Datendateien in `src-admin/public/data/` gesteuert, die von ispyconnect.com erzeugt werden:

1. Fügen Sie den Hersteller in der Map `MANUFACTURERS` am Anfang von `tools/parser.js` hinzu
2. Führen Sie `node tools/parser.js <manufacturer>` aus - dies schreibt `src-admin/public/data/<manufacturer>.json` und aktualisiert `manufacturers.json`
3. Führen Sie `node tools/logos.js` aus, um ein Logo hinzuzufügen. Dabei wird das Markenzeichen aus `simple-icons` verwendet, wenn diese Sammlung den Hersteller enthält; andernfalls wird ein Monogramm erzeugt. Um stattdessen das echte Logo zu verwenden, legen Sie einfach `<manufacturer>.svg`, `.png` oder `.jpg` in `src-admin/public/data/` ab - bestehende Dateien werden niemals überschrieben (es sei denn, `--force` wird angegeben)

Der neue Hersteller erscheint anschließend in der Herstellerliste des Kamera-Dialogs.

Der Port einer Zeile wird nur übernommen, wenn die Kamera werkseitig plausibel auf diesem Port lauscht (`PLAUSIBLE_PORTS` in `tools/parser.js`). `ispyconnect` speichert den Port, über den der Einreichende seine Kamera erreicht hat; dabei handelt es sich häufig um eine Portweiterleitung des Routers, und diese darf nicht zum Standard für jede Person werden, die dieses Modell besitzt. Alles Übrige wird als `0` geschrieben, sodass der Dialog 80 bzw. 554 anbietet - das Port-Feld kann dort in jedem Fall geändert werden.

### Ein eigener Kameratyp

Nur erforderlich, wenn die Kamera eine eigene Logik benötigt. Erstellen Sie einen Pull Request mit:

- `src/types.d.ts` - fügen Sie den Schlüssel zur `CameraType`-Union hinzu, fügen Sie ein `CameraConfigMyCam extends CameraConfig`-Interface hinzu und ergänzen Sie es in der `CameraConfigAny`-Union
- `src/cameras/MyCamCamera.ts` - erweitern Sie `GenericCamera` für einen einfachen HTTP-Snapshot oder `GenericRtspCamera` für RTSP (füllen Sie `this.settings` und `this.decodedPassword` in `init()` aus, bevor Sie `super.init()` aufrufen)
- `src/cameras/Factory.ts` - fügen Sie das `case` für den neuen Typ hinzu
- `src-admin/src/Types/MyCam.tsx` - der Konfigurationsdialog, der `ConfigGeneric` erweitert
- `src-admin/src/Tabs/Cameras.tsx` - importieren Sie den Dialog und fügen Sie ihn der `TYPES`-Struktur hinzu, z. B. `mycam: { Config: MyCamConfig as unknown as IConfigGeneric, name: 'MyCam' },`. Der Schlüssel muss identisch mit dem im Backend verwendeten `type` sein.
- `src-admin/src/Components/TypeSelector.tsx` - fügen Sie den Typ unter seinem Hersteller in `DEDICATED` hinzu (die ID der Modellliste, sofern vorhanden), andernfalls bietet der Dialog ihn nicht an. Ein Typ, der durch einen anderen ersetzt wird, erhält `deprecated: true`: Bestehende Kameras funktionieren weiterhin, neue können ihn nicht auswählen
- Fügen Sie die neuen Beschriftungen zu allen Dateien in `src-admin/src/i18n/` hinzu

### go2rtc (optional)

Wenn `go2rtc` in den Einstellungen aktiviert ist, ersetzt ein lokaler Prozess von [go2rtc](https://github.com/AlexxIT/go2rtc) die `ffmpeg`-Prozesse: einen pro Snapshot im Adapter und einen pro Kamera in der Web-Erweiterung. go2rtc hält eine einzige Verbindung pro Kamera und versorgt alle Verbraucher von dieser aus.

go2rtc bindet seine API an `127.0.0.1` und ist vom Browser aus nie direkt erreichbar. Der gesamte Zugriff erfolgt über den Adapter `web`, sodass dieselbe Authentifizierung und dasselbe http/https-Schema wie im restlichen ioBroker verwendet wird - es muss kein zusätzlicher Port geöffnet werden. Neben dem bestehenden WebSocket bietet jede Kamera außerdem `/<instance>/<camera>/stream.mjpeg`, das in einem einfachen `<img src="...">` verwendet werden kann.

Wenn die ausführbare Datei nicht gefunden wird oder nicht startet, wechselt der Adapter transparent auf `ffmpeg`.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
* (@hdering) Added: README shows how to send the image of the `image` message to Telegram or another messenger (#78)
* (@GermanBluefox) Fixed issues reported by the repository checker (#332)
-->

## Changelog
### 3.6.0 (2026-11-23)
* (@GermanBluefox) Fixed: the message `image` answers the text of an error (e.g. a timeout of the camera) instead of an empty `error` object
* (@GermanBluefox) Added the standard commands of the shared catalog: camera.getCameras (`getCameras`), camera.snapshot (`snapshot`)

### 3.5.0 (2026-11-19)
* (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 3.4.0 (2026-11-08)
* (@GermanBluefox) Added web components `iob-cameras-rtsp` and `iob-cameras-snapshot` for Aura and other hosts (`common.webComponents`)

### 3.3.1 (2026-11-05)
* (@GermanBluefox) ioBroker.web can stop the web extension and start it again with new settings instead of restarting itself (`supportsHotReload`, with a version of web that supports it). When it is stopped, the web extension now also closes the live streams and WebRTC connections of the browsers and removes its web socket routes

### 3.3.0 (2026-10-16)
* (@GermanBluefox) Migrated widgets to React 19 - vis-2 >= 2.20.0 is required, if installed

## License
MIT License

Copyright (c) 2020-2026 bluefox <dogafox@gmail.com>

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