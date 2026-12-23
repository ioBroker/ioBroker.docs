---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.jellyfin/README.md
title: ioBroker.jellyfin
hash: xG/tfVgUoTTiked3VRANcmYqYbtGnInCBBlMFGWvNwk=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.jellyfin.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.jellyfin.svg)
![Anzahl der Installationen](https://iobroker.live/badges/jellyfin-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/jellyfin-stable.svg)
![Testen und Veröffentlichen](https://github.com/Schimi1983/ioBroker.jellyfin/workflows/Test%20and%20Release/badge.svg)
![GitHub-Sponsoren](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)

<img src="admin/jellyfin.png" alt="Logo" width="100">

# ioBroker.jellyfin

**🇩🇪 Deutsche Anleitung: [docs/de/README.md](https://github.com/Schimi1983/ioBroker.jellyfin/blob/main/docs/de/README.md)**

Sehen Sie in ioBroker, was auf Ihren [Jellyfin](https://jellyfin.org)-Apps gerade läuft, und steuern Sie sie: Pausieren Sie den Film, wenn es klingelt, dimmen Sie das Licht, wenn ein Film startet, starten Sie Ihre Musikwiedergabeliste von einem Wand-Panel aus oder zeigen Sie das Cover in Ihrer Visualisierung an.

## Was Sie tun können

- **Sehen Sie, was gerade läuft:** auf jeder Jellyfin-App (Fernseher, Telefon, Tablet, Browser) und auf Lautsprechern über das Jellyfin-DLNA-Plugin. Sie sehen Titel, Serie, Episode, Interpret, Album, Cover und Position.
- **Etwas starten:** einen Film, eine Serie, einen Titel, ein Album, alle Titel eines Künstlers oder eine Wiedergabeliste, auf Wunsch zufällig gemischt
- **Wiedergabe steuern:** abspielen, pausieren, stoppen, nächster / vorheriger, vor- und zurückspringen, zu einer Position springen
- **Lautstärke:** lauter, leiser, stumm (hängt vom Gerät ab, siehe [Welche Geräte wie funktionieren](#which-devices-work-how))
- **Nachrichten:** einen kurzen Text auf dem Fernseher anzeigen, z. B. „Es klingelt an der Tür“
- **Server:** Version anzeigen, prüfen, ob ein Update bereitsteht, und einen Scan der Medienbibliothek starten

## Was Sie benötigen

- Ein Jellyfin-Server **in Version 12 oder neuer**
- Die Jellyfin-App auf den Geräten, die Sie sehen oder steuern möchten - bei Lautsprechern das Jellyfin-DLNA-Plugin

## Aufstellen

1. **Einen Schlüssel in Jellyfin erstellen:** öffnen Sie Jellyfin im Browser → **Dashboard** → **API-Schlüssel** → **+**, benennen Sie ihn `ioBroker` und kopieren Sie den Schlüssel.
2. **Adapter installieren:** öffnen Sie in ioBroker **Adapter**, suchen Sie nach `jellyfin` und installieren Sie ihn.
3. **Füllen Sie die Einstellungen** der Instanz aus und speichern Sie:

| Einstellung                    | Was einzutragen ist                                                                                                                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Server-Adresse                 | die Adresse, mit der Sie Jellyfin im Browser öffnen, **mit Port**, z. B. `http://192.168.1.10:8096` (hinter einem Reverse Proxy zusätzlich mit dem Pfad, z. B. `https://example.com/jellyfin`) |
| API-Schlüssel                  | der Schlüssel aus Schritt 1                                                                                                                                                                    |
| Nur steuerbare Geräte anzeigen | aktivieren Sie das Kontrollkästchen, wenn Sie nur Geräte angezeigt bekommen möchten, die Befehle annehmen                                                                                      |

Das war's. Jede Jellyfin-App, die sich mit dem Server verbindet, erscheint jetzt als Gerät unterhalb von `jellyfin.0` - benannt nach dem Gerät, z. B. `Firefox` oder `SHIELD`.

Der Expertenmodus der Einstellungen zeigt zusätzlich das Aktualisierungsintervall, die Cover-Größe und das Anfrage-Timeout an. Die Standardwerte passen für fast alle.

## Ihre Geräte in ioBroker

Jedes Gerät hat drei Ordner:

| Ordner    | Inhalt                                                                                                                                                                                                                                 |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info`    | Name, App, Benutzer, ob sie verbunden ist (`reachable`, und das Gegenteil `unreachable`) und ob sie gerade Befehle annimmt (`remoteControl`)                                                                                           |
| `media`   | was gerade läuft: `state` (`play` / `pause` / `stop`), `title`, `series`, `season`, `episode`, `artist`, `album`, `cover`, `elapsed`, `duration` - und die Werte, die Sie ändern können: `seek`, `volume`, `mute`, `repeat`, `shuffle` |
| `command` | Schaltflächen (`play`, `pause`, `playPause`, `stop`, `next`, `previous`, `forward`, `rewind`, `volumeUp`, `volumeDown`, `toggleMute`) und Textfelder, um etwas zu starten oder eine Nachricht anzuzeigen                               |

`jellyfin.0.server` zeigt die Serverversion, ob ein Update oder Neustart ansteht, wie viele Geräte verbunden sind und wiedergeben, die Liste aller Wiedergabelisten (`playlists`) und die Schaltfläche `refreshLibrary`.

## Alltägliche Nutzung

### Etwas starten

Tragen Sie den Namen in das passende Feld unterhalb von `jellyfin.0.<device>.command` ein. Groß- und Kleinschreibung spielen keine Rolle, die Jellyfin-Element-ID funktioniert ebenso.

| Du willst …                                       | Feld           | Beispiel                                                                   |
| ------------------------------------------------- | -------------- | -------------------------------------------------------------------------- |
| ein Film, eine Serie, eine Episode oder ein Titel | `playTitle`    | `Home Alone`                                                               |
| eine Wiedergabeliste                              | `playPlaylist` | Auswahlliste - oder den Namen eintragen                                    |
| ein Album                                         | `playAlbum`    | `Thriller`                                                                 |
| alle Titel eines Künstlers                        | `playArtist`   | `Michael Jackson`                                                          |
| eines davon, zufällig gemischt                    | `playShuffled` | Name einer Wiedergabeliste, eines Albums, eines Künstlers oder einer Serie |

- **Reihenfolge:** Wiedergabelisten werden so abgespielt, wie Sie sie in Jellyfin angelegt haben, Alben nach Titelnummer, ein Künstler Album für Album. Eine Serie beginnt mit ihrer ersten Episode.
- **Die Suche mit `playTitle` findet alles** – Alben, Interpreten und Playlists ebenfalls. Wenn ein Titel denselben Namen trägt wie sein Album, wählt sie unter Umständen den Titel aus. Verwenden Sie dann stattdessen `playAlbum`.
- ** `playShuffled` ist kein Schalter:** Das Feld startet die Liste einmalig in zufälliger Reihenfolge. Für die normale Reihenfolge starten Sie erneut mit `playPlaylist` oder `playAlbum`.
- **Wiedergabeliste auswählen:** `playPlaylist` bietet alle Wiedergabelisten Ihres Servers als Liste an, sodass Sie sie direkt als Dropdown in VIS verwenden können. Eine neue Wiedergabeliste erscheint innerhalb von 10 Minuten in der Liste; über ihren Namen können Sie sie sofort starten.
- Der Adapter sendet die Titel direkt an das Gerät. Deshalb funktioniert das auch bei Geräten ohne eigene Wiedergabelisten-Funktion, z. B. bei Lautsprechern über DLNA. Sehr lange Listen werden nach 1000 Titeln abgeschnitten.

### Während etwas läuft

- **Schaltflächen:** Setzen Sie `command.playPause`, `pause`, `play`, `stop`, `next`, `previous`, `forward`, `rewind` auf `true`.
- **Springen:** Setzen Sie `media.seek` auf einen Prozentwert, z. B. `50` für die Mitte.
- **Lautstärke:** `media.volume` (Prozent), `media.mute` - oder die Tasten `volumeUp`, `volumeDown`, `toggleMute`.
- **Wiederholen und Zufallswiedergabe:** `media.repeat` (`0` aus, `1` alle, `2` eins) und `media.shuffle` für die aktuelle Liste. Beide funktionieren nur mit Apps, die das unterstützen, vor allem im Browser.

### Automatisierungen

- **Licht dimmen, wenn ein Film startet:** reagiert auf `jellyfin.0.<device>.media.state` = `play`, wechselt bei `pause` / `stop` zurück auf hell.
- **Pause beim Klingeln an der Tür:** einstellen `jellyfin.0.<device>.command.pause` Zu `true` Die
- **Nachricht auf dem Fernseher:** Schreiben Sie einen Text in `jellyfin.0.<device>.command.message`.
- **Musik am Morgen:** Schreiben Sie zu einer festen Uhrzeit eine Wiedergabeliste in `command.playShuffled` (Beispiel unter [Skripte](#scripts)).

### Fernsteuerung in VIS

Die meisten Player-Widgets benötigen dieselben wenigen Werte. Verwenden Sie dafür die folgenden Datenpunkte Ihres Geräts:

| Widget-Feld                         | Zustand                                                                                                     |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Status (wird abgespielt / pausiert) | `media.state`                                                                                               |
| Titel / Interpret / Album           | `media.title`, `media.artist`, `media.album`                                                                |
| Abdeckung                           | `media.cover` (Bildadresse, die ohne Anmeldung funktioniert)                                                |
| Position und Länge                  | `media.elapsed`, `media.duration` (Sekunden; die Position zählt während der Wiedergabe jede Sekunde weiter) |
| Fortschrittsanzeige / Sprung        | `media.seek` (Prozent, zum Springen schreiben)                                                              |
| Tasten                              | `command.playPause`, `command.next`, `command.previous`, `command.stop`                                     |
| Lautstärke / stumm                  | `media.volume`, `media.mute`                                                                                |
| Auswahl der Wiedergabeliste         | `command.playPlaylist`                                                                                      |

## Welche Geräte wie funktionieren

Der Adapter zeigt an, was der Jellyfin-Server meldet, und sendet die Befehle an die App. Was ein Gerät kann, hängt von der App ab:

| Gerät                                                       | Nimmt Befehle an                                                      | Status                 | Volumenwert               | Lautstärke lauter / leiser | Stumm                                                |
| ----------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------- | ------------------------- | -------------------------- | ---------------------------------------------------- |
| Browser                                                     | ✔                                                                     | ✔                      | ✔                         | ✔                          | ✔                                                    |
| TV-App (Fire TV, NVIDIA SHIELD, Android TV)                 | ✔                                                                     | ✔                      | ✘ nur ein kleiner Schritt | ✔                          | ✔ (nicht, wenn der Ton über einen AV-Receiver läuft) |
| iPad-App                                                    | ✔ - ein gestarteter Film wird sofort abgespielt                       | ✔                      | ✘                         | ✘                          | ✔                                                    |
| Android-Telefon-App, Web-Player                             | ✔ - ein gestarteter Film wartet, bis Sie einmal auf Wiedergabe tippen | ✔                      | ✘                         | ✘                          | ✔                                                    |
| Android-Telefon-App, integrierter Player (Standard)         | ✘                                                                     | ✔                      | –                         | –                          | –                                                    |
| Lautsprecher und AV-Receiver über DLNA (z. B. Sonos, Denon) | ✔                                                                     | teilweise, siehe unten | ✔                         | noch nicht getestet        | teilweise                                            |

Wechseln Sie auf dem Android-Telefon in den App-Einstellungen zum Web-Player.

### Lautsprecher über DLNA

Starten, Wiedergabelisten und Lautstärke funktionieren. Beim Status gibt es zwei Lücken, die von Jellyfin herrühren. Sie können sie auch in den Jellyfin-Apps sehen:

- **Pause und Stopp:** Jellyfin bemerkt nicht zuverlässig, wenn ein DLNA-Gerät pausiert oder stoppt, und zählt die Zeit weiter. Nach einer vom Adapter gesendeten Pause oder einem Stopp zeigt der Adapter daher selbst `pause` bzw. `stop` an, bis Sie auf Wiedergabe, Weiter / Zurück drücken oder etwas Neues starten. Die Taste `playPause` schaltet anhand dieses Zustands um. Eine Pause am Lautsprecher selbst oder in dessen eigener App bemerkt niemand.
- **Titel nach „Weiter“:** Bei manchen Geräten (z. B. Denon) meldet Jellyfin Titel und Cover des neuen Liedes nur verzögert.

Wenn Sie immer den genauen Zustand des Geräts sehen möchten, verwenden Sie für die Anzeige zusätzlich den Adapter des Herstellers (z. B. heos, denon oder sonos). Der Jellyfin-Adapter bleibt dann für das Starten Ihrer Musik zuständig.

## Gut zu wissen

- **Ein Gerät, zwei Verbindungen:** Die Apps für Telefon, Tablet und Fernseher verbinden sich zweimal mit dem Server (App und Player). Der Adapter fasst beide zu einem Gerät zusammen: Sie sehen, was der Player anzeigt, und Befehle gehen an die App.
- **Befehle werden nur gesendet, wenn die App sie im Moment annimmt.** Andernfalls steht ein kurzer Hinweis im Log. Apps auf Telefonen und Tablets nehmen Befehle nur an, solange sie im Vordergrund sind. Nachdem eine App geöffnet wurde, kann es bis zu einer Minute dauern, bis `info.remoteControl` auf `true` wechselt.
- **Nachrichten:** TV-Apps blenden eine Nachricht mit Anzeigedauer nach 2-3 Sekunden aus. Im Browser bleibt eine Nachricht ohne Anzeigedauer stehen, bis Sie sie schließen.
- **Alte Geräte werden nie automatisch gelöscht**, damit Ihre Skripte und VIS-Links erhalten bleiben, wenn ein Gerät eine Zeit lang aus ist. Löschen Sie nicht mehr benötigte Geräte im Reiter **Objekte**. Die Option "Only show devices that can be controlled" löscht ebenfalls keine vorhandenen Geräte.

## Fragen und Probleme

| Meldung im Log oder Datenpunkt                                     | Was zu tun                                                                                                                                                       |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Der Jellyfin-Server hat den API-Schlüssel abgelehnt                | prüfen Sie den Schlüssel oder erstellen Sie im Jellyfin-Dashboard einen neuen                                                                                    |
| Jellyfin wurde unter dieser Adresse nicht gefunden                 | prüfen Sie Adresse und Port - hinter einem Reverse-Proxy auch den Pfad                                                                                           |
| Der Jellyfin-Server ist nicht erreichbar                           | Läuft der Server, und ist er vom ioBroker-Rechner aus erreichbar? Der Adapter versucht es weiter und verbindet sich von selbst, sobald der Server wieder da ist. |
| Jellyfin … wird nicht unterstützt                                  | aktualisieren Sie den Server auf Version 12 oder neuer                                                                                                           |
| … nicht gesendet - Gerät nimmt … nicht an                          | Die App nimmt im Moment keine Befehle an: öffnen Sie sie oder bringen Sie sie in den Vordergrund                                                                 |
| nichts gefunden für „…“                                            | prüfen Sie die Schreibweise. Die Suche umfasst die Bibliotheken des Benutzers, der in der App angemeldet ist                                                     |
| „…“ hat keine Einträge                                             | die Wiedergabeliste ist leer. Nachdem Dateien verschoben wurden, vergibt Jellyfin neue IDs - füllen Sie die Wiedergabeliste erneut                               |
| Gerät zeigt `remoteControl` = `false`, obwohl die App geöffnet ist | warten Sie einen Moment; hilft das nicht, starten Sie die App neu oder melden Sie sich ab und wieder an                                                          |
| Gerät zeigt `reachable` = `false`                                  | Die App ist geschlossen oder das Gerät ist aus. Sobald die App wieder verbunden ist, aktualisiert sich alles von selbst                                          |

**Ein Wert ändert sich nicht, obwohl das Gerät das Richtige tut:** Stellen Sie den Log-Level der Instanz auf _debug_. Das Log zeigt dann für jede Änderung eine Zeile `Jellyfin reports …` mit dem, was Jellyfin meldet. Fehlt dort zum Beispiel die Pause, erreicht sie Jellyfin nie.

Etwas anderes? Bitte eröffnen Sie ein [Issue](https://github.com/Schimi1983/ioBroker.jellyfin/issues) mit dem Log (Log-Level _debug_) und teilen Sie uns mit, welche Jellyfin-App auf welchem Gerät läuft.

<details>
<summary>For advanced users</summary>

### Alle Zustände eines Geräts

| Zustand                                                                                                                                  | Typ             | Zugang          | Beschreibung                                                                                                               |
| ---------------------------------------------------------------------------------------------------------------------------------------- | --------------- | --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `info.name`                                                                                                                              | Zeichenkette    | lesen           | Gerätename                                                                                                                 |
| `info.client` / `info.version`                                                                                                           | Zeichenkette    | lesen           | App und Version                                                                                                            |
| `info.user`                                                                                                                              | Zeichenkette    | lesen           | Jellyfin-Nutzer                                                                                                            |
| `info.reachable`                                                                                                                         | boolescher Wert | lesen           | Eine Sitzung ist auf dem Server vorhanden.                                                                                 |
| `info.unreachable`                                                                                                                       | boolescher Wert | lesen           | Gegenteil von `info.reachable` (für vis-, iot- und device-Listen)                                                          |
| `info.remoteControl`                                                                                                                     | boolescher Wert | lesen           | Die Sitzung nimmt jetzt Befehle entgegen.                                                                                  |
| `info.lastActivity`                                                                                                                      | Nummer          | lesen           | letzte Aktivität (Zeitstempel in ms)                                                                                       |
| `media.state`                                                                                                                            | Zeichenkette    | lesen           | `play`, `pause`, `stop`                                                                                                    |
| `media.title`, `media.type`, `media.series`, `media.season`, `media.episode`, `media.artist`, `media.album`, `media.genre`, `media.year` | Zeichenkette    | lesen           | aktueller Artikel                                                                                                          |
| `media.cover`                                                                                                                            | Zeichenkette    | lesen           | Cover-URL (keine Anmeldung erforderlich)                                                                                   |
| `media.duration` / `media.elapsed`                                                                                                       | Nummer(n)       | lesen           | Länge und Position (laufend gezählt zwischen den Meldungen des Servers)                                                    |
| `media.seek`                                                                                                                             | Nummer (%)      | lesen/schreiben | Position in Prozent, schreibe zum Springen                                                                                 |
| `media.volume`                                                                                                                           | Nummer (%)      | lesen/schreiben | Lautstärke (wird nur angezeigt, wenn die App ihre Lautstärke meldet)                                                       |
| `media.mute`                                                                                                                             | boolescher Wert | lesen/schreiben | Stumm (wird nur ausgefüllt, wenn die App ihre Lautstärke meldet)                                                           |
| `media.repeat`                                                                                                                           | Nummer          | lesen/schreiben | `0` aus, `1` alle, `2` eins (nur ausfüllen, wenn die App dies unterstützt)                                                 |
| `media.shuffle`                                                                                                                          | boolescher Wert | lesen/schreiben | Zufallsreihenfolge der aktuellen Warteschlange an/aus (wird nur gefüllt, wenn die App das unterstützt, z. B. der Browser)  |
| `media.itemId`                                                                                                                           | Zeichenkette    | lesen           | Quallen-ID des aktuellen Artikels                                                                                          |
| `command.*`                                                                                                                              | boolescher Wert | schreiben       | Tasten                                                                                                                     |
| `command.playTitle`                                                                                                                      | Zeichenkette    | lesen/schreiben | Titel (Suche, genaue Übereinstimmung bevorzugt; findet auch Wiedergabelisten, Alben und Interpreten) oder Jellyfin-Item-ID |
| `command.playPlaylist`                                                                                                                   | Zeichenkette    | lesen/schreiben | Name oder ID einer Playlist; die Werteliste enthält alle Playlists aller Benutzer und wird alle 10 Minuten aktualisiert    |
| `command.playAlbum`                                                                                                                      | Zeichenkette    | lesen/schreiben | Name oder ID eines Albums, Songs in der Albumreihenfolge                                                                   |
| `command.playArtist`                                                                                                                     | Zeichenkette    | lesen/schreiben | Name oder ID eines Künstlers, alle Songs nach Album und Titelnummer                                                        |
| `command.playShuffled`                                                                                                                   | Zeichenkette    | lesen/schreiben | Name oder ID einer Playlist, eines Albums, Künstlers oder einer Serie - in zufälliger Reihenfolge                          |
| `command.message`                                                                                                                        | Zeichenkette    | lesen/schreiben | Text oder JSON `{"text":"…","header":"…","timeoutMs":5000}`                                                                |
| `command.generalCommand`                                                                                                                 | Zeichenkette    | lesen/schreiben | jeder Jellyfin-Befehl, z.B. `GoHome` oder `{"Name":"SetVolume","Arguments":{"Volume":"30"}}`                               |

Server-Datenpunkte: `server.name`, `server.version`, `server.updateAvailable`, `server.restartPending`, `server.activeDevices`, `server.playingDevices`, `server.playlists` (JSON `[{"id":"…","name":"…","count":12}]`), `server.refreshLibrary` (Button).

Geräte-IDs: Browser verwenden ihre eigene (gekürzte) ID; Apps werden durch App-, Gerätenamen und Benutzer (16-stelliger Hash) identifiziert, sodass beide Verbindungen einer App auf demselben Gerät landen.

### Skripte

```typescript
const tv = 'jellyfin.0.<device>';

// pause when the doorbell rings
on({ id: 'doorbell.0.ring', val: true }, () => setState(`${tv}.command.pause`, true));

// start a playlist in the morning, shuffled
schedule('0 7 * * 1-5', () => setState(`${tv}.command.playShuffled`, 'Good morning'));

// start an album
setState(`${tv}.command.playAlbum`, 'Thriller');

// message on all devices that can show messages
sendTo('jellyfin.0', 'message', { text: 'Someone is at the door', header: 'Doorbell' });
// message on one device (object id or part of the device name)
sendTo('jellyfin.0', 'message', { text: 'Dinner is ready', device: 'SHIELD' }, res => log(JSON.stringify(res)));
```

Die Antwort von `sendTo` ist `{ sent: <number of devices>, errors: [...] }`. Verwenden Sie in Blockly den Block _control_ mit denselben Zuständen.

### Experteneinstellungen

Sichtbar in den Instanzeinstellungen, wenn der Expertenmodus aktiviert ist: Aktualisierungsintervall (wie oft der Server den Wiedergabestatus sendet, Standard 5 s), Cover-Höhe (Standard 300 px, 0 = Originalgröße) und Anfrage-Timeout (Standard 10 s).

</details>

## Haftungsausschluss

Jellyfin ist ein freies Softwareprojekt. Dieser Adapter steht in keiner Verbindung zum Jellyfin-Projekt und wird von diesem auch nicht unterstützt. Das Jellyfin-Logo ist © den Jellyfin-Mitwirkenden ( [jellyfin-ux](https://github.com/jellyfin/jellyfin-ux) ) und unter der Lizenz [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) lizenziert.

## Unterstützung

Der Adapter ist und bleibt kostenlos. Wenn er Ihnen nützlich ist und Sie sich bedanken möchten, können Sie die Entwicklung unterstützen:

Fehlerberichte und Ideen in den [Issues](https://github.com/Schimi1983/ioBroker.jellyfin/issues) sind genauso hilfreich.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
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

### 0.1.7 (2026-11-20)

- (Schimi1983) The elapsed time (`media.elapsed`, `media.seek`) now counts on every second while playing, instead of jumping with each report of the server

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