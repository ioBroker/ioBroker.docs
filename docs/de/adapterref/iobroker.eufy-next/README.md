# ioBroker.eufy-next – Deutsche Beschreibung

Adapter für **Anker eufy**-Geräte (Kameras, Türklingeln, HomeBases, Schlösser, Sensoren, Keypads, Saugroboter,
Mähroboter, Lampen) auf Basis des [`@mega-yfue/eufy-sdk`](https://github.com/mega-yfue/eufy-sdk) und der aktuellen
eufy-v6-Cloud. Hersteller: [eufy (Anker Innovations)](https://www.eufy.com/). Die vollständige Beschreibung steht in
der englischen [README](https://github.com/Exc3pt10n/ioBroker.eufy-next/blob/main/README.md).

> Unabhängiges, inoffizielles Projekt – nicht mit Anker Innovations oder eufy verbunden.

## Verfügbarkeit

Der Adapter steht im ioBroker-Repository „Beta (latest)“ und wird über npm als `iobroker.eufy-next` verteilt.
Wer bisher aus GitHub installiert hat, installiert einmal neu aus npm; Einstellungen und Objekte bleiben erhalten.

## Einrichtung

1. E-Mail, Passwort und Ländercode (z. B. `DE`) des eufy-Kontos eintragen. Am besten ein zweites eufy-Konto anlegen,
   die Geräte in der eufy-App damit teilen und dieses Konto verwenden – dann meldet der Adapter das Handy nie ab.
2. Instanz starten. eufy schickt beim ersten Login einen **Bestätigungscode** (E-Mail oder SMS, einstellbar). Im Tab
   **Anmeldung (2FA / Captcha)** der Instanzeinstellungen eingeben und *Code senden* klicken (oder in
   `eufy-next.0.auth.verifyCode` schreiben). Während der Anmeldung die Einstellungen **nicht speichern**, sonst startet
   die Instanz neu und der Code verfällt.
3. Wird ein Captcha verlangt, erscheint es im selben Tab (und in `info.captchaImage`).

Die Sitzung wird im Datenverzeichnis der Instanz gespeichert; spätere Neustarts kommen ohne 2FA aus.

## Datenpunkte

Alle Geräte erscheinen unter `eufy-next.0.<Seriennummer>` mit genau den Datenpunkten, die das SDK für dieses Gerät
anbietet (z. B. `camera.nightVision`, `battery.level`, `arming.mode`, `light.brightness`):

- **Erreichbarkeit:** `info.available` (`true` = erreichbar) und umgekehrt `info.unreachable` (`true` = nicht
  erreichbar, Rolle `indicator.maintenance.unreach`).
- **Werte** werden live aktualisiert; schreibbare Werte lösen beim Setzen (ohne `ack`) einen Befehl aus.
- **Ereignisse** (Bewegung, Person, Klingel, Alarm …) unter `events.<name>.triggered`, `lastTriggered`, `payload`.
- **Snapshots** von Kameras: `snapshot.url` (Datei), `snapshot.dataUrl` (für `<img src>`), aktualisiert bei Ereignissen
  mit Vorschaubild. Dafür in der eufy-App eine Benachrichtigungsart *mit Vorschaubild* wählen.
- **Livestream:** `livestream.start` drücken. Sobald der Player Daten von der Kamera hat, wird `livestream.active` zu
  `true` und `livestream.url` enthält die Player-Seite (go2rtc, Port 1984). Schlägt der Start fehl, steht der Grund in
  `livestream.error`. Akku-Kameras senden ihren Ton nur stoßweise; Pausen füllt der Adapter mit Stille,
  sonst bleibt das Bild im Browser schwarz. Mit der Option *Livestream mit Ton* aus gibt es nur Bild.
  Der Stream endet nach der Höchstdauer (Standard 120 s), weil Akku-Kameras beim Streamen leerlaufen. Den Player-Port
  nur im Heimnetz nutzen und nicht ins Internet weiterleiten. Mit *Auf Adresse lauschen* lässt sich go2rtc auf eine
  Adresse des Hosts beschränken (Standard `0.0.0.0` = alle Schnittstellen).
- **Station:** `station.reboot` startet eine HomeBase oder eine Kamera ohne HomeBase neu; `station.p2pConnected` zeigt
  eine offene P2P-Sitzung (`false` ist der normale Ruhezustand).
- **PTZ-Presets** (`ptz.presetGoto` …), 360°-Schwenk (`ptz.rotate360`) und Bewegungsverfolgung (`ptz.motionTracking`), **Schnellantworten** der Türklingel (`doorbell.quickResponse`) sowie
  `sendTo` mit `listActions` / `callAction` für Skripte.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.11.0 (2026-12-27)

- (Exc3pt10n) Uses `@mega-yfue/eufy-sdk` 0.8
- (Exc3pt10n) `ptz.presetGoto` moves the camera to a preset again: the SDK now sends the go-to command (6035), before it
  sent the frame that saves a preset (6032)
- (Exc3pt10n) New devices through the SDK, e.g. the locks T85F0, T85F1, T85D2 and T85P1
- (Exc3pt10n) The SDK's new commands for vacuums (stop, wash/dry mops, mapping) and mowers (pause, resume, dock) carry
  no description there, so the adapter creates no states for them; they can be called with `callAction`

### 0.10.0 (2026-12-24)

- (Exc3pt10n) Uses `@mega-yfue/eufy-sdk` 0.7. The settings of a device, their choices and the way they are written now
  follow the description eufy publishes for each product
- (Exc3pt10n) **Breaking:** some choices have new numbers, as the eufy app uses them for the product. For example
  `camera.nightVision` of an eufyCam S (T8142) is now 100 = off, 102 = infrared, 103 = spotlights (was 0, 1, 2), and
  `camera.notificationStyle` of an indoor camera (T8410) is 0, 1, 2 (was 1, 2, 3). The current choices are in
  `common.states` of each object — check scripts and visualisations that write them
- (Exc3pt10n) **Breaking:** settings the product's description does not list are gone, e.g. sound detection, privacy and
  anti-theft detection on the T8142. Obsolete objects are removed on start (objects with custom settings are kept, with
  a warning)
- (Exc3pt10n) If the eufy cloud returns no product description, existing objects are kept and the device is set up again
  later
- (Exc3pt10n) `info.modelName` shows the product code (e.g. `T8142`): the SDK no longer knows a product name
- (Exc3pt10n) Removed the setting *Value cache TTL*: the SDK no longer has this cache
- (Exc3pt10n) Security: dependency `axios` 1.23.0 (npm audit)

### 0.9.0 (2026-12-09)

- (Exc3pt10n) New state `info.unreachable` (role `indicator.maintenance.unreach`) next to `info.available`, as the
  ioBroker type detector expects
- (Exc3pt10n) Livestream: the ports of the player, RTSP and WebRTC (TCP and UDP) are declared in js-controller's
  used-resources registry (js-controller with that feature; older versions are unaffected)
- (Exc3pt10n) Signal strength states (`link.rssi`, `camera.wifiRssi`, …) use the role `value.rssi`
- (Exc3pt10n) The German documentation moved from `docs/de/` to `doc/de/` and is listed in `common.docs`

### 0.8.0 (2026-12-08)

- (Exc3pt10n) Livestream: new option *Listen on address* (`bind`) to restrict the player, RTSP and WebRTC to one
  address of the host
- (Exc3pt10n) The player's web server settings use the ioBroker standard names `port`, `secure`, `certPublic` and
  `certPrivate`; existing settings are carried over automatically on the first start
- (Exc3pt10n) A failed verification code or captcha answer is no longer written to the log
- (Exc3pt10n) Object ids from cloud names keep only letters, digits, `_` and `-`
- (Exc3pt10n) Roles: `info.model` / `info.modelName` use `info.model`, `station.p2pConnected` uses `indicator`

### 0.7.1 (2026-12-03)

- (Exc3pt10n) `snapshot.refreshLive` stores the live picture again: the SDK returns it together with its size, and the
  adapter discarded it silently. A snapshot call that returns no image is now logged as a warning

### 0.7.0 (2026-12-03)

- (Exc3pt10n) Uses `@mega-yfue/eufy-sdk` 0.6. The object tree follows the SDK's new device descriptions:
- (Exc3pt10n) New: `link.lastSeen` / `link.rssi` (check-in and signal), `ptz.motionTracking` and `ptz.rotate360` on pan &
  tilt cameras, `leak.lowTemperature` / `lowTemperatureThreshold` on water sensors
- (Exc3pt10n) Lights are switched with `light.spotlightEnabled`; `light.isOn` is read-only. A successful write now shows
  the new value right away instead of waiting for the device's report
- (Exc3pt10n) **Breaking:** objects move or disappear with the SDK: `lastSeen` / `rssi` of sensors and keypads move from
  `contact.*`, `leak.*`, `smoke.*`, `keypad.*` to `link.*`; locks keep `lock.battery` and no longer get `battery.level`;
  the `co` and `smartDrop` capabilities are gone. Obsolete objects are removed on start (objects with custom settings
  are kept, with a warning) — adjust scripts and visualisations that use them
- (Exc3pt10n) Security: dependencies `cross-spawn` 7.1.2 and `node-forge` 1.4.4 (npm audit)

### 0.6.0 (2026-11-27)

- (Exc3pt10n) Livestream: pauses in the camera's sound are filled with silence. Battery cameras send their sound in
  bursts, and browser players stopped the picture (black image) while the audio track had no data
- (Exc3pt10n) New option *Livestream with sound* (on by default); off streams video only
- (Exc3pt10n) The log names who started or stopped a livestream; `livestream.error` is only reset when it held an error

### 0.5.0 (2026-11-27)

- (Exc3pt10n) Livestream: `livestream.active` and `livestream.url` are only set once go2rtc really has the camera's
  stream; before, a player opened right away could show "streams: unknown error" on battery cameras with a low frame
  rate
- (Exc3pt10n) Livestream starts faster (shorter ffmpeg stream analysis)
- (Exc3pt10n) New state `livestream.error` with the reason of a failed start

Older changes: CHANGELOG_OLD.md

## License

MIT License, see [LICENSE](LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

The underlying [eufy-sdk](https://github.com/mega-yfue/eufy-sdk) is licensed under Apache-2.0.