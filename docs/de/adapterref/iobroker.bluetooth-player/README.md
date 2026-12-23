---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bluetooth-player/README.md
title: ioBroker.bluetooth-player
hash: CRSRBAcYVOHQmUhGz2LK7gA0V8iYVX6YGMc/Nu8hOE4=
---
<img src="admin/bluetooth-player.svg" alt="ioBroker.bluetooth-player" width="120"/>

# ioBroker.bluetooth-player

Macht gewöhnliche **Bluetooth-Lautsprecher** zu Netzwerkplayern. Der Adapter verbindet sich mit einem oder mehreren
Bluetooth-Lautsprechern und spielt darauf ab:

- **beliebige URL**: Internetradio, mp3/aac/flac/ogg-Dateien, HLS, `.m3u`- / `.pls`-Playlists (dekodiert mit `ffmpeg`)
- **Music Assistant** über **Sendspin**: das Protokoll, das Music Assistant für eigene Player und
  für Lautsprecher wie Third Reality verwendet. Jeder Lautsprecher erscheint in Music Assistant als Player und kann
  mit anderen Playern gruppiert werden.
- **AirPlay**: jeder Lautsprecher kann außerdem als AirPlay-Empfänger dienen (über `shairport-sync`)

Auf einem Lautsprecher spielt jeweils nur eine Quelle. Die Quelle, die zuletzt startet, übernimmt.

## Anforderungen

- Linux mit **BlueZ** (`bluetoothctl`) und einem Bluetooth-Controller (eingebaut oder als USB-Dongle)
- Ein Audiosystem, das an Bluetooth-Lautsprecher ausgeben kann: **bluez-alsa** oder **PipeWire / PulseAudio**
- `ffmpeg` zum Abspielen von URLs
- `shairport-sync` (optional) für AirPlay
- `avahi-daemon` (optional, meist schon installiert) für die AirPlay-Erkennung

Das eingebaute Bluetooth eines Raspberry Pi steuert in der Regel ein oder zwei Lautsprecher zuverlässig. Für mehr
Lautsprecher, oder wenn WLAN und Bluetooth denselben Chip nutzen, verwenden Sie einen USB-Bluetooth-Dongle.

## Einrichtung des Systems

Auf der Kommandozeile muss nichts eingerichtet werden. Bei jedem Start (und mit **Check system**) richtet der
Adapter den Host selbst ein, sofern **Audioausgabe → Das System automatisch einrichten** aktiv ist (Standard):

- installiert die fehlenden Pakete mit apt: `bluez`, `bluez-alsa-utils`, `libasound2-plugin-bluez`,
  `alsa-utils`, `ffmpeg` (mit PipeWire: `pulseaudio-utils`, mit AirPlay: `shairport-sync`)
- erlaubt dem ioBroker-Benutzer die Nutzung von Bluetooth und bluez-alsa über die D-Bus-Richtlinie
  `/etc/dbus-1/system.d/iobroker-bluetooth-player.conf`. Das funktioniert ohne Gruppenmitgliedschaft, daher muss
  ioBroker nicht neu gestartet werden.
- hebt die Sperre für Bluetooth auf (`rfkill`) und schaltet den Controller ein
- startet und aktiviert die Dienste `bluetooth` und `bluealsa`
- stoppt die Dienste, die stören: `bluealsa`, wenn PipeWire / PulseAudio verwendet wird, sowie den
  Systemdienst `shairport-sync`, weil der Adapter eigene AirPlay-Empfänger startet

Dafür nutzt der Adapter die sudo-Rechte, die das ioBroker-Installationsprogramm dem Benutzer `iobroker` gibt
(`systemd-run` und `apt-get` ohne Passwort). Jede Änderung wird im Log protokolliert. Bei einer Installation ohne diese Rechte
(Option des Installationsprogramms `--hardened`) ändert der Adapter nichts und protokolliert stattdessen die Befehle, die einmalig manuell ausgeführt werden müssen.

bluez-alsa und PipeWire/PulseAudio dürfen nicht gleichzeitig laufen, weil beide das Bluetooth-Audioprofil belegen wollen.

### bluez-alsa (Standard, für headless Systeme empfohlen, z. B. Raspberry Pi OS Lite)

Nichts zu tun: **Audioausgabe → Audiosystem** ist standardmäßig auf **bluez-alsa (aplay)** eingestellt, und der
Adapter richtet alles Nötige selbst ein.

### PipeWire für den ioBroker-Benutzer (fortgeschritten)

Wählen Sie **Audiosystem → PulseAudio / PipeWire**. Der Adapter installiert `pulseaudio-utils` und stoppt
bluez-alsa. PipeWire selbst muss für den Benutzer `iobroker` laufen:

```bash
sudo apt install pipewire pipewire-pulse wireplumber libspa-0.2-bluetooth
sudo loginctl enable-linger iobroker
sudo -u iobroker XDG_RUNTIME_DIR=/run/user/$(id -u iobroker) \
     systemctl --user enable --now pipewire pipewire-pulse wireplumber
iobroker restart
```

WirePlumber aktiviert Bluetooth standardmäßig nur für einen Benutzer mit aktiver Anmeldesitzung. Ohne Anmeldung (headless) bleibt Bluetooth-Audio aus, bis Sie diese Prüfung für den Benutzer `iobroker` deaktivieren:

- WirePlumber 0.5: Legen Sie `~iobroker/.config/wireplumber/wireplumber.conf.d/80-no-seat.conf` mit
  `wireplumber.profiles = { main = { monitor.bluez.seat-monitoring = disabled } }` an
- WirePlumber 0.4 (Debian 12): Kopieren Sie `/usr/share/wireplumber/bluetooth.lua.d/50-bluez-config.lua` nach
  `~iobroker/.config/wireplumber/bluetooth.lua.d/` und setzen Sie `["with-logind"] = false`

Starten Sie danach WirePlumber neu (oder den Rechner). Lassen Sie **Pulse-Server** leer. Der Adapter findet den Socket
in `/run/user/<uid of iobroker>` selbst.

### Ein bestehendes Desktop-PipeWire / PulseAudio

Wenn ein Desktop-Benutzer bereits PipeWire oder PulseAudio betreibt, kann der Benutzer `iobroker` dessen Socket nicht direkt erreichen. Aktivieren Sie in dieser Sitzung das TCP-Protokoll (z. B. `pactl load-module module-native-protocol-tcp auth-ip-acl=127.0.0.1`) und setzen Sie **Pulse-Server** auf `tcp:127.0.0.1:4713`.

## Prüfungen und Testton

Jeder Bereich hat in den Instanzeinstellungen eine eigene Schaltfläche. Eine Prüfung installiert zuerst, was fehlt
(mit denselben Rechten wie die automatische Einrichtung), und listet dann auf, was in Ordnung ist (✔), was fehlerhaft ist (✘) und
weitere Informationen (•):

| Taste                    | Tab                       | Schecks                                                                                                      |
| ------------------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Play test**            | Lautsprecher              | Spielt einen kurzen Ton auf dem ausgewählten (gespeicherten) Lautsprecher ab; verbindet ihn bei Bedarf       |
| **Check system**         | Lautsprecher              | Führt die Einrichtung erneut aus und alle folgenden Prüfungen                                                |
| **Check audio output**   | Audioausgabe              | bluez-alsa-Dienst und die A2DP-Ausgabe jedes Lautsprechers, bzw. die PulseAudio-Senken oder der Befehl       |
| **Check shairport-sync** | Music Assistant & AirPlay | Version, stdout-Ausgabe, AirPlay 2 / nqptp, Avahi, die Empfänger der Lautsprecher                            |
| **Check ffmpeg**         | Erweitert                 | Installiert ffmpeg, falls es fehlt, konvertiert einen Testton, HTTPS / HLS, MP3 / AAC / Opus / FLAC / Vorbis |
| **Check bluetoothctl**   | Erweitert                 | Bluetooth-Dienst, rfkill, D-Bus-Zugriff, die Controller, die Lautsprecher (gekoppelt / verbunden)            |

## Verwendete Ressourcen (js-controller 8)

Mit js-controller 8 meldet der Adapter, was er auf dem Host belegt, damit andere Instanzen diese Ressourcen meiden können:

- den Bluetooth-Controller der Lautsprecher (`bluetooth`, z. B. `hci0`);
- den TCP-Port jedes Sendspin-Players und AirPlay-Empfängers;
- die UDP-Ports jedes AirPlay-Empfängers (10 pro Empfänger, ab 6001).

Bluetooth-Controller, die andere Instanzen registriert haben, werden nie verwendet.

## Bluetooth-Controller

Wenn der Host mehrere Bluetooth-Controller hat (z. B. einen eingebauten und einen USB-Dongle), wählen Sie unter **Bluetooth-Controller** auf dem ersten Tab den Controller für die Lautsprecher aus. Alle Controller werden aufgelistet; diejenigen, die von anderen Programmen genutzt werden, sind markiert und werden von diesem Adapter nie belegt:

- Controller, die eine andere Instanz auf demselben Host als belegt registriert hat (js-controller 8), oder für die sie konfiguriert ist (eine Einstellung wie `hciDevice` mit einer Adresse oder `hciN`, zum Beispiel für das BLE-Gateway);
- Controller, die BlueZ nicht sehen kann, weil ein Programm sie exklusiv belegt.

**Automatisch** nimmt den ersten freien Controller.

## Einen Lautsprecher koppeln

1. Versetzen Sie den Lautsprecher in den Kopplungsmodus.
2. Drücken Sie in den Instanzeinstellungen auf **Scannen**. Nach 15 Sekunden stehen die gefundenen Lautsprecher in der Liste (Audiogeräte zuerst; BLE-Sensoren und Beacons werden ausgelassen).
3. Wählen Sie den Lautsprecher aus, drücken Sie auf **Koppeln und hinzufügen** und speichern Sie anschließend die Einstellungen mit **Speichern**.

Sie können einen Lautsprecher auch manuell über seine Bluetooth-Adresse (`AA:BB:CC:DD:EE:FF`) hinzufügen, zum Beispiel einen, der zuvor mit `bluetoothctl` gekoppelt wurde.

Pro Lautsprecher können Sie festlegen:

| Spalte             | Bedeutung                                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------------------------- |
| Verbunden halten   | Den Lautsprecher automatisch wieder verbinden. Andernfalls wird er nur verbunden, wenn etwas abgespielt wird. |
| Music Assistant    | Den Lautsprecher Music Assistant als Sendspin-Player anbieten                                                 |
| AirPlay            | Den Lautsprecher als AirPlay-Empfänger anbieten                                                               |
| Ausgabeverzögerung | Latenz der Bluetooth-Kette, für die Wiedergabe synchron mit anderen Playern (leer = Standard)                 |
| Sendspin-Port      | TCP-Port des Sendspin-Players (leer = automatisch: 8928, 8929, …)                                             |
| AirPlay-Port       | Port des AirPlay-Empfängers (leer = automatisch: 7000, 7001, …)                                               |

## Staaten

Pro Lautsprecher unter `bluetooth-player.0.speakers.<address without colons>`:

| Zustand                                   | Beschreibung                                                                                        |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `url`                                     | Schreiben Sie eine URL, um sie abzuspielen. Ein leerer Wert stoppt die Wiedergabe.                  |
| `announce`                                | Durchsage über das, was gerade läuft, siehe [Durchsagen](#announcements-sayit)                      |
| `stop`                                    | Stoppt alles, was gerade läuft (URL, Music Assistant, AirPlay), sowie Durchsagen                    |
| `volume`, `muted`                         | Lautstärke 0–100 % (Software-Lautstärke, mit Music Assistant synchronisiert)                        |
| `connected`                               | Bluetooth-Verbindung. Schreiben Sie `true`/`false`, um zu verbinden oder die Verbindung zu trennen. |
| `state`, `source`, `error`                | `idle` / `connecting` / `playing` / `error` und die Quelle, die gerade spielt                       |
| `title`, `artist`, `album`, `cover`       | Metadaten von Music Assistant oder der ICY-Streamtitel eines Radiosenders                           |
| `outputDelay`                             | Ausgabeverzögerung in ms für die Synchronisation mit Music Assistant                                |
| `sendspin.connected`, `.server`, `.group` | Verbindung zu Music Assistant                                                                       |
| `sendspin.play/pause/next/previous`       | Steuert die Music-Assistant-Warteschlange dieses Players                                            |
| `sendspin.pairingToken`                   | Token, um den Player dauerhaft mit Music Assistant zu koppeln                                       |

Für mehrere Lautsprecher gleichzeitig:

| Zustand            | Beschreibung                                                                         |
| ------------------ | ------------------------------------------------------------------------------------ |
| `control.url`      | Spielt eine URL auf allen Lautsprechern ab, die in `control.targets` aufgeführt sind |
| `control.targets`  | Namen oder Adressen, durch Kommas getrennt. Leer = alle Lautsprecher                 |
| `control.announce` | Durchsage auf allen Lautsprechern oder auf dem `speakers` des JSON                   |
| `control.stop`     | Stoppt alle Lautsprecher                                                             |
| `control.volume`   | Setzt die Lautstärke aller Lautsprecher                                              |

`speakers.<id>.url` und `control.url` haben die Rolle `media.url`. Adapter, die einen Stream an Player senden, wie spotify-connect, airplay-receiver oder webradio, bieten diese Datenpunkte als Ziel an, sodass ein Bluetooth-Lautsprecher Spotify, AirPlay oder einen Radiosender dieser Adapter abspielen kann.

Aus Skripten:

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

Wenn eine URL auf mehreren Lautsprechern abgespielt wird, versorgt ein einziges `ffmpeg` alle davon. Jeder Lautsprecher hat seine eigene Bluetooth-Latenz, daher sind die Lautsprecher zwar nah beieinander, aber nicht auf Sample-Genauigkeit synchron. Verwenden Sie Music-Assistant-Gruppen für synchrone Wiedergabe.

## Durchsagen (sayit)

Eine Durchsage wird über das abgespielt, was auf einem Lautsprecher gerade läuft, und das läuft danach weiter:

- Eine URL oder eine Datei (Radio, Podcast) wartet und wird dort fortgesetzt, wo sie unterbrochen wurde. Wird die URL auf mehreren Lautsprechern abgespielt, läuft sie auf den übrigen weiter, und dieser Lautsprecher überspringt diesen Teil;
- Music Assistant und AirPlay laufen lautlos weiter und setzen sich zeitlich korrekt fort (auch in einer Music-Assistant-Gruppe);
- Bei einem Lautsprecher, der nichts abspielt, verbindet der Adapter ihn bei Bedarf und spielt die Durchsage ab.

Durchsagen werden nacheinander abgespielt. Eine Quelle, die inzwischen startet, wartet, bis sie beendet sind. `stop` beendet sie ebenfalls.

Schreiben Sie in `speakers.<id>.announce` (oder `control.announce` für alle Lautsprecher):

- eine URL oder eine lokale Datei, wie `http://192.168.1.10:8082/sounds/gong.mp3`
- oder JSON: `{"url": "...", "volume": 60}` oder `{"file": "/sayit.0/tts.mp3"}` für eine Datei des ioBroker-Dateispeichers. Der Adapter liest die Datei selbst, daher wird kein Webserver benötigt, auch nicht auf einem Slave-Host. `volume` (0–100) ist die Lautstärke der Durchsage; ohne diesen Wert wird die Lautstärke des Lautsprechers verwendet. Für `control.announce`: `"speakers": ["Kitchen", "AA:BB:CC:DD:EE:FF"]`, Standard sind alle Lautsprecher.

**sayit** hat den Ausgabetyp _Bluetooth-Lautsprecher (bluetooth-player)_: Wählen Sie die Instanz (alle Lautsprecher) oder einen einzelnen Lautsprecher aus. sayit erzeugt den Text, und der Adapter spielt ihn mit der Lautstärke von sayit (`tts.volume`) ab.

## Music Assistant

Music Assistant findet die Lautsprecher selbstständig über mDNS (`_sendspin._tcp`) und verbindet sich mit ihnen. Der ioBroker-Host und Music Assistant müssen im selben Netzwerk sein, und die Ports (8928, 8929, …) müssen von Music Assistant erreichbar sein.

- Ein Lautsprecher erscheint in Music Assistant als Gastplayer, ohne dass weitere Einrichtung nötig ist.
- Für eine dauerhafte Kopplung verwenden Sie den Token aus `speakers.<id>.sendspin.pairingToken`, wenn Music Assistant nach dem Kopplungscode des Players fragt.
- **Synchrone Wiedergabe** in Gruppen: Bluetooth fügt etwa 150–300 ms Latenz hinzu. Stellen Sie die Verzögerung in den Playereinstellungen von Music Assistant oder im Datenpunkt `outputDelay` ein, damit der Lautsprecher synchron mit den anderen Playern der Gruppe spielt. Erhöhen Sie den Wert, wenn der Lautsprecher voraus ist, und verringern Sie ihn, wenn er hinterherhinkt.
- Lautstärke, Stummschaltung und Metadaten (Titel, Interpret, Cover) werden in beide Richtungen synchronisiert.
- Wenn eine andere Quelle (URL, AirPlay) den Lautsprecher übernimmt, meldet der Player an Music Assistant, dass er nicht verfügbar ist.

## AirPlay

Aktivieren Sie **AirPlay** für den Lautsprecher. Beim nächsten Start installiert der Adapter `shairport-sync`, beendet
seinen Systemdienst und startet `shairport-sync` pro Lautsprecher mit dem Namen des Lautsprechers (Avahi macht
sie im Netzwerk sichtbar). Das Debian-Paket unterstützt klassisches AirPlay. Für AirPlay 2
muss shairport-sync mit AirPlay-2-Unterstützung kompiliert sein, und `nqptp` muss laufen. **Prüfen Sie shairport-sync**,
um anzuzeigen, was installiert ist.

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