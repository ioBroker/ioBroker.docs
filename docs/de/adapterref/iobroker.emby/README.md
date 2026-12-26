---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.emby.svg
BADGE-Stable version: https://iobroker.live/badges/emby-stable.svg
BADGE-Number of installations: https://iobroker.live/badges/emby-installed.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.emby.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.emby/actions/workflows/test-and-release.yml/badge.svg
BADGE-License: https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.emby
---
![Logo](../../admin/emby.png)

# ioBroker.emby – Anleitung auf Deutsch

Der Adapter verbindet ioBroker mit deinem [Emby](https://emby.media)-Medienserver. Du siehst in ioBroker, was auf deinen Emby-Apps (Fernseher, Handy, Tablet, Browser) läuft, und kannst sie steuern, zum Beispiel:

- Titel und Poster des aktuellen Films oder der Folge in deiner Visualisierung anzeigen,
- den Fernseher pausieren, wenn es klingelt,
- eine Meldung auf dem Fernseher anzeigen („Es hat geklingelt“),
- abends die Lautstärke herunterregeln,
- einen Film, eine Playlist oder einen Interpreten per Skript oder VIS-Knopf starten.

Die englische Fassung mit Änderungsprotokoll: [README.md](https://github.com/iobroker-community-adapters/ioBroker.emby/blob/master/README.md).

## Schnellstart

1. **Adapter installieren** – über die Adapterliste in ioBroker Admin – und eine Instanz anlegen.
2. **API-Schlüssel in Emby anlegen:** Emby-Weboberfläche öffnen, *Einstellungen (Zahnrad) › Erweitert › API-Schlüssel*, *Neuer API-Schlüssel* (+) und einen Namen eingeben, z. B. `ioBroker`. Den Schlüssel kopieren. Ohne Schlüssel siehst du nur, was läuft, kannst aber nichts steuern.
3. **Instanz-Einstellungen ausfüllen:**
   - *Adresse des Emby-Servers*: IP-Adresse oder Hostname **mit Port**, z. B. `192.168.0.100:8096`. Du siehst sie in der Adresszeile des Browsers, wenn die Emby-Weboberfläche offen ist.
   - *Sichere Verbindung (https)*: nur anhaken, wenn du Emby mit `https://` aufrufst (z. B. hinter einem Reverse-Proxy).
   - *API-Schlüssel*: den Schlüssel aus Schritt 2 einfügen.
   - Speichern und schließen. Die Instanz wird grün, sobald sie mit dem Server verbunden ist.
4. **Eine Emby-App öffnen** (Fernseher, Handy, Browser) und etwas starten. Nach wenigen Sekunden erscheint im Objektbaum unter `emby.0` ein Ordner mit dem Namen des Geräts. Emby meldet nur geöffnete Apps – jedes Gerät erscheint also, wenn es das erste Mal benutzt wird.
5. **Die Objekte nutzen** – in der Visualisierung oder in Skripten: Was läuft, steht unter `media`, die Knöpfe und Einstellungen zum Steuern unter `command` (siehe [Im Alltag](#im-alltag)).

Voraussetzungen: Emby-Server (getestet mit 4.10), den ioBroker erreichen kann, Node.js ab 22.19, js-controller ab 6.0.11, Admin ab 7.7.22.

## Einstellungen

| Einstellung | Was sie macht | Empfehlung |
| --- | --- | --- |
| Adresse des Emby-Servers | IP-Adresse oder Hostname des Emby-Servers mit Port | z. B. `192.168.0.100:8096` |
| Sichere Verbindung (https) | Verbindet mit https statt http | Nur wenn du Emby mit `https://` aufrufst |
| API-Schlüssel | Erlaubt ioBroker, deine Emby-Apps zu steuern. Wird verschlüsselt gespeichert. | Immer eintragen |
| Zu ignorierende Geräte | Geräte, die in ioBroker nicht erscheinen sollen, mit Komma getrennt. Den Ordnernamen unter `emby.0` eintragen (oder den Wert von `info.deviceId`). Bereits angelegte Ordner kannst du danach im Objektbaum löschen. | Leer lassen |
| Verzögerung bis „pausiert“ / „Leerlauf“ | Wenn die Wiedergabe endet, wartet `media.state` so lange, bevor er sich ändert. Zwischen zwei Folgen bleibt der Status dann `playing`, statt zu flackern. | 500 ms; erhöhen (z. B. 3000), wenn der Status zwischen Folgen weiter flackert |
| Aktualisierungsintervall | Wie oft ioBroker den Server nach dem Stand aller Geräte fragt. Emby meldet Änderungen ohnehin sofort; das hält `info.lastActivity` aktuell und wird fürs automatische Aufräumen gebraucht. | 60 s |
| In Emby gelöschte Geräte entfernen | Löschst du ein Gerät in Emby (*Einstellungen › Geräte*), wird auch sein Ordner in ioBroker entfernt. | An |
| Inaktive Geräte entfernen nach (Tage) | Entfernt die Ordner von Geräten, die so viele Tage nicht benutzt wurden, z. B. alte Handys oder Browser. Skripte und History-Einstellungen an diesen Objekten gehen verloren. | 0 (nie); z. B. 90, wenn sich viele alte Geräte sammeln |

## Deine Geräte in ioBroker

Jede Emby-App bekommt einen eigenen Ordner unter `emby.0`. Der Ordnername kommt aus der Geräte-ID, die Emby der App gibt – er bleibt also nach Neustarts und Neuverbindungen gleich. Angezeigt wird der Gerätename aus Emby; du kannst ihn in Emby unter *Einstellungen › Geräte* ändern.

- Mehrere Browser-Tabs mit Emby zählen als ein Gerät.
- Ausgeschaltete Geräte behalten ihren Ordner mit `info.online = false`, damit Skripte und Visualisierungen weiter funktionieren. Sie werden wie unter [Einstellungen](#einstellungen) beschrieben entfernt, oder du löschst sie selbst.
- Lange Geräte-IDs (z. B. von Browsern) werden auf einen 16-stelligen Code gekürzt.

## Im Alltag

### Etwas starten

Schreib den Namen in das passende Feld unter `emby.0.<Gerät>.command`. Groß- und Kleinschreibung ist egal, die Emby-ID des Titels funktioniert auch.

| Du willst … | Feld | Beispiel |
| --- | --- | --- |
| einen Film, eine Serie, eine Folge oder ein Lied | `playTitle` | `Kevin allein zu Haus` |
| eine Playlist | `playPlaylist` | Auswahlliste – oder den Namen schreiben |
| ein Album | `playAlbum` | `Thriller` |
| alle Lieder eines Interpreten | `playArtist` | `Michael Jackson` |
| eins davon gemischt | `playShuffled` | Name einer Playlist, eines Albums, Interpreten oder einer Serie |

- **Reihenfolge:** Playlists laufen so, wie du sie in Emby angelegt hast, Alben nach Titelnummer, die Lieder eines Interpreten Album für Album. Eine Serie beginnt mit der ersten Folge.
- **`playTitle` findet alles** – auch Alben, Interpreten und Playlists. Heißt ein Lied wie sein Album, kann es das Lied erwischen. Dann `playAlbum` nehmen.
- **`playShuffled` ist kein Schalter:** Das Feld startet die Liste einmal in zufälliger Reihenfolge. Für die normale Reihenfolge neu mit `playPlaylist` oder `playAlbum` starten.
- **Playlist auswählen:** `playPlaylist` bietet alle Playlists deines Servers als Liste an – in VIS direkt als Auswahlfeld nutzbar. Eine neue Playlist taucht innerhalb von 10 Minuten in der Liste auf; über ihren Namen kannst du sie sofort starten.
- Die Felder gibt es nur bei fernsteuerbaren Geräten, und sie brauchen den API-Schlüssel.

### Während etwas läuft

- **Knöpfe:** `command.toggleplay`, `pause`, `play`, `stop`, `next`, `previous` auf `true` setzen. `forward` springt 30 s vor, `rewind` 10 s zurück.
- **Springen:** `command.seek` auf einen Prozentwert setzen, z. B. `50` für die Mitte. Position und `media.elapsed` zählen beim Abspielen jede Sekunde weiter.
- **Lautstärke:** `command.volume` (Prozent) – oder die Knöpfe `volumeUp`, `volumeDown`, `togglemute`.
- **Wiederholen und Zufall:** `media.repeat` (`0` aus, `1` alle, `2` einen) und `media.shuffle` für die aktuelle Liste. Nur Apps, die diese Funktionen melden, bekommen die Felder.

### Meldungen aus Skripten

Zeigt eine Meldung auf einem Gerät, z. B. wenn es klingelt:

```js
sendTo('emby.0', 'message', {
    text: 'Es hat geklingelt',
    header: 'Haustür', // optional, Standard „ioBroker“
    device: 'Wohnzimmer TV', // optional: Gerätename oder Ordnername; ohne: alle verbundenen Geräte
});
```

Ohne `timeoutMs` bleibt die Meldung stehen, bis sie geschlossen wird – für eine Türklingel genau richtig. Mit `timeoutMs` zeigen alle getesteten Apps sie nur 2–3 Sekunden. Alle Optionen stehen in der [englischen Anleitung](https://github.com/iobroker-community-adapters/ioBroker.emby/blob/master/README.md#messages-from-scripts-sendto).

## Welche Geräte was können

Der Adapter schickt jedem Gerät dieselben Befehle; was passiert, entscheidet die Emby-App. Getestet mit Emby-Server 4.10.2:

| | Browser (Firefox) | Android-Handy | iPad | Android TV (NVIDIA Shield, Fire TV) |
| --- | --- | --- | --- | --- |
| Abspielen, Pause, Stopp, Springen, Weiter | ✓ | ✓ | ✓ | ✓ |
| Zurück | ✓ | ✓ | erst nach einigen Minuten Laufzeit | ✓ |
| Lautstärke, Stumm | ✓ | ✓ | ✓ | – (keine Wirkung) |
| Kurze Meldung (`command.message`) | ca. 2–3 s | ca. 2–3 s | ca. 2–3 s | ca. 2–3 s |
| Dialog (`command.dialog`) | ✓ (Popup) | ✓ | ✓ | ✓ |

Browser können eine Wiedergabe blockieren, die ohne Klick im Tab gestartet wird (Autoplay-Sperre).

## Probleme?

| Problem | Lösung |
| --- | --- |
| Die Instanz bleibt rot / gelb | Adresse und Port prüfen (`http://<Adresse>` im Browser im selben Netz öffnen) und die Einstellung *Sichere Verbindung*. Im Log der Instanz steht der Grund. |
| Es erscheint kein Gerät | Emby meldet nur geöffnete Apps. Eine Emby-App oder die Weboberfläche öffnen und etwas starten. Prüfen, ob das Gerät unter *Zu ignorierende Geräte* steht. |
| Kein Ordner `command` / Knöpfe tun nichts | API-Schlüssel eintragen. Manche Apps lassen sich gar nicht fernsteuern; welche Befehle eine App kann, steht in `info.supportedCommands`. |
| Lautstärke und Stumm wirken am Fernseher nicht | Die Emby-Apps für Android TV (NVIDIA Shield, Fire TV) ignorieren diese Befehle. |
| Eine Meldung verschwindet nach 2–3 Sekunden | Das entscheidet die App. `command.dialog` oder `sendTo` ohne `timeoutMs` nehmen. |
| `media.state` springt zwischen zwei Folgen auf `idle` | *Verzögerung bis „pausiert“ / „Leerlauf“* erhöhen. |
| Log: `nothing found for "…"` | Schreibweise prüfen, oder den Titel über seine ID starten (`media.itemId` eines Geräts, das ihn gespielt hat, oder die Zahl am Ende der Adresse des Titels in der Emby-Weboberfläche). Alben findet Emby nur, wenn die Lieder Album-Tags haben. |
| In der Emby-Weboberfläche gestartet, bleibt aber pausiert | Browser spielen Ton erst nach einem Klick auf die Seite ab. Einmal in den Emby-Tab klicken (oder dort Play drücken), danach klappen die Befehle. |
| `media.elapsed` / `command.seek` hängen nach oder `forward` tut nichts in der Weboberfläche | Während die Weboberfläche Musik umwandelt, meldet sie keine Position und kann nicht springen. Der Adapter zählt die Zeit dann ab dem Moment, in dem er den Start sieht. |
| Alte Geräte sammeln sich | In Emby löschen (*Einstellungen › Geräte*) oder *Inaktive Geräte entfernen nach (Tage)* setzen. |

## Alle Datenpunkte

Die vollständigen Tabellen aller Datenpunkte (Info, Media, Poster, Befehle, Server) stehen in der [englischen Anleitung](https://github.com/iobroker-community-adapters/ioBroker.emby/blob/master/README.md#objects).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 3.4.0 (2026-12-24)

- (Schimi1983) Corrected the roles of `info.userName`, `media.seriesName` and `media.episode` - only scripts or visualizations that search data points by role are affected and have to be adapted
- (Schimi1983) Volume, position, repeat and shuffle return to the actual value if a command could not be carried out (device switched off, invalid value, server error) instead of keeping the written value
- (Schimi1983) Repeat and shuffle are confirmed right after they were sent, also for apps that do not report them back
- (Schimi1983) The server address may be entered with http:// or https:// in front or with spaces around it; an invalid address is logged as warning only once instead of every 5 seconds
- (Schimi1983) Deleted devices no longer leave a single playlist object behind

### 3.3.0 (2026-12-09)
- (Schimi1983) New state info.unreachable per device (opposite of info.online, role indicator.maintenance.unreach), so visualisations and voice assistants detect offline devices

### 3.2.0 (2026-12-05)
- (Schimi1983) Start something on a device by name or id: commands playTitle, playPlaylist (with selection list), playAlbum, playArtist and playShuffled; new state server.playlists
- (Schimi1983) Playback position (media.elapsed, command.seek) counts on every second while playing
- (Schimi1983) New states media.repeat and media.shuffle (writable), media.artist, media.album, media.episode, media.itemId, server.activeDevices and server.playingDevices; new buttons volumeUp, volumeDown, forward (30 s) and rewind (10 s), sent as a jump because the Emby apps ignore the fast-forward command
- (Schimi1983) Object names in all 11 languages, corrected description texts (nl, pl, uk)
- (Schimi1983) After a lost connection the adapter reconnects after 5 s (doubled up to 60 s) and logs only the first failure as warning
- (Schimi1983) German manual in docs/de/README.md

### 3.1.2 (2026-11-17)
- (Schimi1983) Repository checker suggestions: @iobroker/testing updated to 6.3.2, .vscode/settings.json with JSON schemas added
- (Schimi1983) README rewritten for users without technical background (quick start, settings with recommendations, problem solving); texts of the settings page made clearer in all languages

### 3.1.1 (2026-11-04)
- (Schimi1983) Roles of existing states corrected to the official ioBroker state roles (e.g. button.play, media.genre, media.cover, text); object IDs and values are unchanged

## License

MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2023 thewhobox <admin@mikegerst.de>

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