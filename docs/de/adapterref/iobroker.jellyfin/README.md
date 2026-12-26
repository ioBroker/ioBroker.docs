---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.jellyfin.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.jellyfin.svg
BADGE-Number of Installations: https://iobroker.live/badges/jellyfin-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/jellyfin-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.jellyfin/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
---
<img src="../../admin/jellyfin.png" alt="Logo" width="100">

# ioBroker.jellyfin – Anleitung

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Sieh in ioBroker, was auf deinen [Jellyfin](https://jellyfin.org)-Apps läuft, und steuere sie: Film anhalten, wenn es klingelt, Licht dimmen, wenn ein Film startet, die Musik-Playlist vom Wandpanel starten oder das Cover in der Visualisierung anzeigen.

## Was du damit machen kannst

- **Sehen, was läuft:** auf jeder Jellyfin-App (Fernseher, Handy, Tablet, Browser) und auf Lautsprechern über das DLNA-Plugin von Jellyfin. Du siehst Titel, Serie, Folge, Interpret, Album, Cover und Position.
- **Etwas starten:** einen Film, eine Serie, ein Lied, ein Album, alle Lieder eines Interpreten oder eine Playlist, auf Wunsch gemischt
- **Wiedergabe steuern:** Abspielen, Pause, Stopp, nächster / vorheriger Titel, spulen, an eine Stelle springen
- **Lautstärke:** lauter, leiser, stumm (je nach Gerät, siehe [Welche Geräte was können](#welche-geräte-was-können))
- **Meldungen:** kurzen Text auf dem Fernseher anzeigen, z. B. „Es hat geklingelt“
- **Server:** Version sehen, ob ein Update wartet, und die Bibliotheken neu einlesen lassen

## Was du brauchst

- Einen Jellyfin-Server **ab Version 12**
- Die Jellyfin-App auf den Geräten, die du sehen oder steuern willst – für Lautsprecher das DLNA-Plugin von Jellyfin
- Node.js 22, js-controller 6.0.11 und Admin 7.6.20 oder neuer

## Einrichtung

1. **Schlüssel in Jellyfin anlegen:** Jellyfin im Browser öffnen → **Dashboard** → **API-Schlüssel** → **+**, Name `ioBroker`, Schlüssel kopieren.
2. **Adapter installieren:** in ioBroker **Adapter** öffnen, nach `jellyfin` suchen und installieren.
3. **Einstellungen** der Instanz ausfüllen und speichern:

| Einstellung | Was du einträgst |
|---|---|
| Server-Adresse | die Adresse, mit der du Jellyfin im Browser öffnest, **mit Port**, z. B. `http://192.168.1.10:8096` (hinter einem Reverse Proxy auch mit Pfad, z. B. `https://example.com/jellyfin`) |
| API-Schlüssel | der Schlüssel aus Schritt 1 |
| Nur steuerbare Geräte anzeigen | anhaken, wenn du nur Geräte haben willst, die Befehle annehmen |

Fertig. Jede Jellyfin-App, die sich mit dem Server verbindet, erscheint jetzt als Gerät unter `jellyfin.0` – benannt nach dem Gerät, z. B. `Firefox` oder `SHIELD`.

Im Expertenmodus der Einstellungen gibt es zusätzlich Aktualisierungsintervall, Cover-Größe und Zeitlimit für Anfragen. Die Vorgaben passen fast immer.

## Deine Geräte in ioBroker

Jedes Gerät hat drei Ordner:

| Ordner | Inhalt |
|---|---|
| `info` | Name, App, Benutzer, ob es verbunden ist (`reachable`, und umgekehrt `unreachable`) und ob es gerade Befehle annimmt (`remoteControl`) |
| `media` | was läuft: `state` (`play` / `pause` / `stop`), `title`, `series`, `season`, `episode`, `artist`, `album`, `cover`, `elapsed`, `duration` – und die Werte, die du ändern kannst: `seek`, `volume`, `mute`, `repeat`, `shuffle` |
| `command` | Tasten (`play`, `pause`, `playPause`, `stop`, `next`, `previous`, `forward`, `rewind`, `volumeUp`, `volumeDown`, `toggleMute`) und Textfelder, um etwas zu starten oder eine Meldung zu zeigen |

Unter `jellyfin.0.server` stehen Server-Version, ob ein Update oder Neustart ansteht, wie viele Geräte verbunden sind und abspielen, die Liste aller Playlists (`playlists`) und die Taste `refreshLibrary`.

## Im Alltag

### Etwas starten

Schreib den Namen in das passende Feld unter `jellyfin.0.<gerät>.command`. Groß- und Kleinschreibung ist egal, die Jellyfin-ID geht auch.

| Du willst … | Feld | Beispiel |
|---|---|---|
| einen Film, eine Serie, eine Folge oder ein Lied | `playTitle` | `Kevin - Allein zu Haus` |
| eine Playlist | `playPlaylist` | Auswahlliste – oder den Namen schreiben |
| ein Album | `playAlbum` | `Thriller` |
| alle Lieder eines Interpreten | `playArtist` | `Michael Jackson` |
| etwas davon gemischt | `playShuffled` | Name einer Playlist, eines Albums, Interpreten oder einer Serie |

- **Reihenfolge:** Playlists laufen so, wie du sie in Jellyfin angelegt hast, Alben nach Titelnummer, ein Interpret Album für Album. Eine Serie beginnt mit der ersten Folge.
- **`playTitle` findet alles** – auch Alben, Interpreten und Playlists. Heißt ein Lied genauso wie sein Album, nimmt es eventuell das Lied. Dann nimm `playAlbum`.
- **`playShuffled` ist kein Schalter:** Das Feld startet einmal gemischt. Für die normale Reihenfolge startest du über `playPlaylist` oder `playAlbum` neu.
- **Playlists auswählen:** `playPlaylist` bietet alle Playlists deines Servers als Liste an – in VIS direkt als Auswahlfeld nutzbar. Eine neue Playlist erscheint spätestens nach 10 Minuten in der Liste, über den Namen lässt sie sich sofort starten.
- Der Adapter schickt die Titel selbst an das Gerät. Deshalb klappt das auch bei Geräten ohne eigene Playlist-Funktion, z. B. Lautsprechern über DLNA. Sehr lange Listen werden nach 1000 Titeln abgeschnitten.

### Während etwas läuft

- **Tasten:** `command.playPause`, `pause`, `play`, `stop`, `next`, `previous`, `forward`, `rewind` auf `true` setzen.
- **Springen:** `media.seek` auf eine Prozentzahl setzen, z. B. `50` für die Mitte.
- **Lautstärke:** `media.volume` (Prozent), `media.mute` – oder die Tasten `volumeUp`, `volumeDown`, `toggleMute`.
- **Wiederholen und Zufall:** `media.repeat` (`0` aus, `1` alle, `2` einen) und `media.shuffle` für die laufende Liste. Beides geht nur bei Apps, die das unterstützen, vor allem im Browser.

### Automatisierungen

- **Licht dimmen, wenn ein Film startet:** auf `jellyfin.0.<gerät>.media.state` = `play` reagieren, bei `pause` / `stop` wieder hell.
- **Pause, wenn es klingelt:** `jellyfin.0.<gerät>.command.pause` auf `true` setzen.
- **Meldung auf dem Fernseher:** Text in `jellyfin.0.<gerät>.command.message` schreiben.
- **Morgens Musik:** zu einer festen Zeit eine Playlist in `command.playShuffled` schreiben (Beispiel unter [Skripte](#skripte)).

### Fernbedienung in VIS

Die meisten Player-Widgets brauchen dieselben wenigen Werte. Nimm diese Datenpunkte deines Geräts:

| Feld im Widget | Datenpunkt |
|---|---|
| Status (spielt / Pause) | `media.state` |
| Titel / Interpret / Album | `media.title`, `media.artist`, `media.album` |
| Cover | `media.cover` (Bildadresse, die ohne Anmeldung funktioniert) |
| Position und Länge | `media.elapsed`, `media.duration` (Sekunden; die Position zählt beim Abspielen jede Sekunde weiter) |
| Fortschrittsbalken / springen | `media.seek` (Prozent, schreiben zum Springen) |
| Tasten | `command.playPause`, `command.next`, `command.previous`, `command.stop` |
| Lautstärke / stumm | `media.volume`, `media.mute` |
| Playlist-Auswahl | `command.playPlaylist` |

## Welche Geräte was können

Der Adapter zeigt, was der Jellyfin-Server meldet, und schickt die Befehle an die App. Was ein Gerät kann, hängt von der App ab:

| Gerät | Nimmt Befehle an | Status | Lautstärke-Wert | Lauter / leiser | Stumm |
|---|---|---|---|---|---|
| Browser | ✔ | ✔ | ✔ | ✔ | ✔ |
| TV-App (Fire TV, NVIDIA SHIELD, Android TV) | ✔ | ✔ | ✘ nur ein kleiner Schritt | ✔ | ✔ (nicht, wenn der Ton über einen AV-Receiver läuft) |
| iPad-App | ✔ – ein gestarteter Film läuft sofort | ✔ | ✘ | ✘ | ✔ |
| Android-Handy-App, Web-Player | ✔ – ein gestarteter Film wartet, bis man einmal auf Play tippt | ✔ | ✘ | ✘ | ✔ |
| Android-Handy-App, integrierter Player (Standard) | ✘ | ✔ | – | – | – |
| Lautsprecher und AV-Receiver über DLNA (z. B. Sonos, Denon) | ✔ | teilweise, siehe unten | ✔ | noch nicht getestet | teilweise |
| Jellify (Musik-App eines anderen Entwicklers) | ✘ – hält keine Verbindung für Befehle | ✔ (noch nicht getestet) | – | – | – |

Auf dem Android-Handy stellst du in den App-Einstellungen auf den Web-Player um.

### Lautsprecher über DLNA

Starten, Playlists und Lautstärke funktionieren. Beim Status gibt es zwei Lücken, die von Jellyfin kommen – man sieht sie auch in den Jellyfin-Apps:

- **Pause und Stopp:** Jellyfin merkt nicht zuverlässig, wenn ein DLNA-Gerät pausiert oder stoppt, und zählt die Zeit weiter. Nach Pause oder Stopp über den Adapter zeigt der Adapter deshalb selbst `pause` bzw. `stop` an, bis du Play, Weiter / Zurück drückst oder etwas Neues startest. Die Taste `playPause` schaltet anhand dieser Anzeige um. Pausierst du direkt am Lautsprecher oder in dessen App, bekommt das niemand mit.
- **Titel nach „Weiter“:** Bei manchen Geräten (z. B. Denon) meldet Jellyfin Titel und Cover des neuen Lieds erst spät.

Willst du am Gerät immer den genauen Stand sehen, nimm für die Anzeige zusätzlich den Adapter des Herstellers (z. B. heos, denon oder sonos). Der Jellyfin-Adapter bleibt dann zum Starten deiner Musik.

## Gut zu wissen

- **Ein Gerät, zwei Verbindungen:** Die Apps für Handy, Tablet und Fernseher melden sich zweimal beim Server an (App und Player). Der Adapter fasst beides zu einem Gerät zusammen: Du siehst, was der Player zeigt, und die Befehle gehen an die App.
- **Befehle werden nur gesendet, wenn die App sie gerade annimmt.** Sonst steht ein kurzer Hinweis im Log. Apps auf Handy und Tablet nehmen Befehle nur an, solange sie im Vordergrund sind. Nach dem Öffnen einer App kann es bis zu einer Minute dauern, bis `info.remoteControl` auf `true` springt.
- **Meldungen:** TV-Apps blenden eine Meldung mit Anzeigedauer nach 2–3 Sekunden aus. Im Browser bleibt eine Meldung ohne Anzeigedauer stehen, bis man sie schließt.
- **Alte Geräte werden nie automatisch gelöscht.** So bleiben Skripte und VIS-Verknüpfungen erhalten, wenn ein Gerät länger aus ist. Geräte, die du nicht mehr nutzt, löschst du im Reiter **Objekte**; ein Gerät, das noch verbunden ist, wird nach einigen Sekunden neu angelegt. Auch die Option „Nur steuerbare Geräte anzeigen“ löscht vorhandene Geräte nicht.

## Fragen und Probleme

| Meldung im Log oder Zustand | Was tun |
|---|---|
| The Jellyfin server rejected the API key | Schlüssel prüfen oder im Jellyfin-Dashboard einen neuen anlegen |
| Jellyfin was not found at this address | Adresse und Port prüfen – hinter einem Reverse Proxy auch den Pfad |
| Cannot reach the Jellyfin server | Läuft der Server und ist er vom ioBroker-Rechner erreichbar? Der Adapter versucht es weiter und verbindet sich von selbst, sobald der Server wieder da ist |
| Jellyfin … is not supported | Server auf Version 12 oder neuer aktualisieren |
| … not sent – device does not accept … | Die App nimmt gerade keine Befehle an: App öffnen bzw. in den Vordergrund holen |
| nothing found for "…" | Schreibweise prüfen. Gesucht wird in den Bibliotheken des Benutzers, der in der App angemeldet ist |
| "…" has no entries | Die Playlist ist leer. Nach dem Verschieben von Dateien vergibt Jellyfin neue IDs – dann die Playlist neu befüllen |
| Gerät steht auf `remoteControl` = `false`, obwohl die App offen ist | kurz warten; hilft das nicht, App neu starten oder in der App ab- und wieder anmelden |
| Gerät steht auf `reachable` = `false` | Die App ist geschlossen oder das Gerät aus. Sobald die App wieder verbunden ist, aktualisiert sich alles von selbst |

**Ein Wert ändert sich nicht, obwohl das Gerät tut, was es soll:** Loglevel der Instanz auf *debug* stellen. Im Log steht dann bei jeder Änderung eine Zeile `Jellyfin reports …` mit dem, was Jellyfin meldet. Fehlt dort zum Beispiel die Pause, kommt sie gar nicht bei Jellyfin an.

Etwas anderes? Bitte ein [Issue](https://github.com/Schimi1983/ioBroker.jellyfin/issues) mit Log (Loglevel *debug*) anlegen und dazuschreiben, welche Jellyfin-App auf welchem Gerät.

<details>
<summary>Für Fortgeschrittene</summary>

### Alle Datenpunkte eines Geräts

| Datenpunkt | Typ | Zugriff | Beschreibung |
|---|---|---|---|
| `info.name` | string | lesen | Gerätename |
| `info.client` / `info.version` | string | lesen | App und Version |
| `info.user` | string | lesen | Jellyfin-Benutzer |
| `info.reachable` | boolean | lesen | Sitzung besteht auf dem Server |
| `info.unreachable` | boolean | lesen | Gegenteil von `info.reachable` (für vis, iot und Gerätelisten) |
| `info.remoteControl` | boolean | lesen | Sitzung nimmt gerade Befehle an |
| `info.lastActivity` | number | lesen | letzte Aktivität (Zeitstempel in ms) |
| `media.state` | string | lesen | `play`, `pause`, `stop` |
| `media.title`, `media.type`, `media.series`, `media.season`, `media.episode`, `media.artist`, `media.album`, `media.genre`, `media.year` | string | lesen | aktueller Titel |
| `media.cover` | string | lesen | Cover-Adresse (ohne Anmeldung nutzbar) |
| `media.duration` / `media.elapsed` | number (s) | lesen | Länge und Position (zwischen den Meldungen des Servers vom Adapter weitergezählt) |
| `media.seek` | number (%) | lesen/schreiben | Position in Prozent, schreiben zum Springen |
| `media.volume` | number (%) | lesen/schreiben | Lautstärke (nur gefüllt, wenn die App ihre Lautstärke meldet) |
| `media.mute` | boolean | lesen/schreiben | stumm (nur gefüllt, wenn die App ihre Lautstärke meldet) |
| `media.repeat` | number | lesen/schreiben | `0` aus, `1` alle, `2` einen (nur gefüllt, wenn die App das unterstützt) |
| `media.shuffle` | boolean | lesen/schreiben | zufällige Reihenfolge der laufenden Warteschlange an/aus (nur gefüllt, wenn die App das unterstützt, z. B. der Browser) |
| `media.itemId` | string | lesen | Jellyfin-ID des aktuellen Titels |
| `command.*` | boolean | schreiben | Tasten |
| `command.playTitle` | string | lesen/schreiben | Titel (Suche, exakte Treffer zuerst; findet auch Playlists, Alben und Interpreten) oder Jellyfin-ID |
| `command.playPlaylist` | string | lesen/schreiben | Name oder ID einer Playlist; die Werteliste enthält die Playlists aller Benutzer, alle 10 Minuten aktualisiert |
| `command.playAlbum` | string | lesen/schreiben | Name oder ID eines Albums, Titel in Album-Reihenfolge |
| `command.playArtist` | string | lesen/schreiben | Name oder ID eines Interpreten, alle Lieder nach Album und Titelnummer |
| `command.playShuffled` | string | lesen/schreiben | Name oder ID einer Playlist, eines Albums, Interpreten oder einer Serie – in zufälliger Reihenfolge |
| `command.message` | string | lesen/schreiben | Text oder JSON `{"text":"…","header":"…","timeoutMs":5000}` |
| `command.generalCommand` | string | lesen/schreiben | beliebiger Jellyfin-Befehl, z. B. `GoHome` oder `{"Name":"SetVolume","Arguments":{"Volume":"30"}}` |

Server-Datenpunkte: `server.name`, `server.version`, `server.updateAvailable`, `server.restartPending`, `server.activeDevices`, `server.playingDevices`, `server.playlists` (JSON `[{"id":"…","name":"…","count":12}]`), `server.refreshLibrary` (Taste).

Geräte-IDs: Browser behalten ihre eigene (gekürzte) ID; Apps werden über App, Gerätename und Benutzer erkannt (16-stelliger Hash), damit beide Verbindungen einer App im selben Gerät landen.

### Skripte

```typescript
const tv = 'jellyfin.0.<gerät>';

// Pause, wenn es klingelt
on({ id: 'doorbell.0.ring', val: true }, () => setState(`${tv}.command.pause`, true));

// morgens eine Playlist gemischt starten
schedule('0 7 * * 1-5', () => setState(`${tv}.command.playShuffled`, 'Guten Morgen'));

// ein Album starten
setState(`${tv}.command.playAlbum`, 'Thriller');

// Meldung an alle Geräte, die Meldungen anzeigen können
sendTo('jellyfin.0', 'message', { text: 'Es hat geklingelt', header: 'Haustür' });
// Meldung an ein Gerät (Objekt-ID oder Teil des Gerätenamens)
sendTo('jellyfin.0', 'message', { text: 'Essen ist fertig', device: 'SHIELD' }, res => log(JSON.stringify(res)));
```

`sendTo` antwortet mit `{ sent: <Anzahl Geräte>, errors: [...] }`. In Blockly nimmst du den Baustein *Steuere* mit denselben Datenpunkten.

### Experteneinstellungen

In den Instanz-Einstellungen bei eingeschaltetem Expertenmodus: Aktualisierungsintervall (wie oft der Server den Wiedergabestatus schickt, Standard 5 s), Cover-Höhe (Standard 300 px, 0 = Originalgröße) und Zeitlimit für Anfragen (Standard 10 s).

</details>

## Hinweis

Jellyfin ist ein freies Software-Projekt. Dieser Adapter gehört nicht zum Jellyfin-Projekt und wird von ihm nicht unterstützt. Das Jellyfin-Logo ist © der Jellyfin-Mitwirkenden ([jellyfin-ux](https://github.com/jellyfin/jellyfin-ux)), Lizenz [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Unterstützung

Der Adapter ist kostenlos und bleibt es. Wenn er dir nützt und du Danke sagen willst, kannst du die Entwicklung unterstützen:

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Fehlermeldungen und Ideen in den [Issues](https://github.com/Schimi1983/ioBroker.jellyfin/issues) helfen genauso.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.5.0 (2026-12-24)

- (Schimi1983) The adapter can no longer be installed directly from GitHub, only from the ioBroker repository or npm; updates in the admin work as before
- (Schimi1983) Commands that cannot be carried out (app closed, nothing found, invalid text) are now acknowledged as well instead of staying open; the reason is in the log
- (Schimi1983) An invalid or empty value for `media.volume` or `media.seek` no longer sets the volume to 0 or jumps to the start
- (Schimi1983) If the server cannot be reached when the adapter starts, all devices are shown as not connected instead of keeping the old playback state
- (Schimi1983) A connection that was lost without notice (server crashed, network gone) is detected after about two minutes and set up again
- (Schimi1983) Devices deleted in the Objects tab are created completely when their app is connected again
- (Schimi1983) `sendTo` with an unknown command is answered with an error

### 0.4.0 (2026-12-12)

- (Schimi1983) New state `info.unreachable` per device (opposite of `info.reachable`), so vis, iot and device lists detect offline devices (closes #14)

### 0.3.1 (2026-11-30)

- (Schimi1983) Playlists on DLNA speakers did not start (server answered 400, the DLNA session has no user) – the playlist is now read as its owner
- (Schimi1983) DLNA speakers: `stop` is shown after a stop sent by the adapter, and `playPause` switches between pause and play based on the shown state

### 0.3.0 (2026-11-29)

- (Schimi1983) Playlists keep their order: the adapter sends the songs of playlists, albums and artists itself (Jellyfin sorted them by name)
- (Schimi1983) New `command.playAlbum` and `command.playArtist`; `command.playTitle` also finds artists
- (Schimi1983) DLNA speakers (Sonos, Denon …): after a pause sent by the adapter the state shows `pause`, because Jellyfin does not notice it
- (Schimi1983) README reworked: start something (table), while playing, DLNA speakers, more log messages explained
- (Schimi1983) Update of @iobroker/testing to 6.3.4 (#12)
- (Schimi1983) `media.shuffle` switches the random order of the current queue on and off (role `media.mode.shuffle`, only for apps that support it, e.g. the browser) (#9)

### 0.2.0 (2026-11-28)

- (Schimi1983) Start playlists: `command.playPlaylist` (with a selection list of all playlists), `command.playShuffled` (playlist, album, artist or series in random order) and `server.playlists`; `command.playTitle` also finds playlists (#8)
- (Schimi1983) README rewritten: setup, everyday use, music and playlists, remote control in VIS, which devices work how
- (Schimi1983) With log level "debug" the adapter logs what Jellyfin reports for each device (play/pause, position, volume, mute) whenever it changes - helps to find out whether a wrong state comes from Jellyfin or from the adapter

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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