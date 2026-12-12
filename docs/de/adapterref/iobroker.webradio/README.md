---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.webradio/README.md
title: ioBroker.webradio
hash: 1pizITYiAKZnkp3AFNkkCr5k9hZp9cb3YJ2SbKmSeWo=
---
![Logo](../../../en/adapterref/iobroker.webradio/admin/webradio.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.webradio.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.webradio.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.webradio.svg)
![NPM](https://nodei.co/npm/iobroker.webradio.png?downloads=true)
![Testen und Release](https://github.com/sadam6752-tech/ioBroker.webradio/workflows/Test%20and%20Release/badge.svg)

# ioBroker.webradio

## Webradio für ioBroker-Player

Der Adapter verwaltet eine Liste von Lieblings-Internetradiosendern und spielt sie auf jedem ioBroker-Player ab, der eine URL entgegennimmt:

- Sprachsatelliten von [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant) (ESPHome-Mediaplayer),
- Panels von [ioBroker.satellite-display](https://github.com/sadam6752-tech/ioBroker.satellite-display),
- AirPlay-Lautsprecher und -Empfänger über die AirPlay-Ausgänge von [ioBroker.airplay-receiver](https://github.com/sadam6752-tech/ioBroker.airplay-receiver) (0.2.1 oder neuer: 0.2.0 leert den Datenpunkt der Wiedergabe-URL beim Senderwechsel, sodass der Player wie gestoppt wirkt),
- Dune-HD-Mediaplayer ([ioBroker.dune-hd-remote](https://github.com/sadam6752-tech/ioBroker.dune-hd-remote)),
- jeder andere Datenpunkt mit der Rolle `media.url`.

Neue Sender finden Sie im offenen Katalog [radio-browser.info](https://www.radio-browser.info/) - über die Einstellungen oder durch einen KI-Agenten wie [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent): Der Adapter beschreibt seine Befehle über die Nachricht `help`, sodass „Spiele Radio Paradise in der Küche“ per Sprache funktioniert.

### Wie ein Sender den Player erreicht

ESPHome-Lautsprecher spielen nur einfaches MP3 oder FLAC über `http` - kein AAC, kein HLS, kein `https`. Für sie betreibt der Adapter einen kleinen Stream-Server: Der Player ruft `http://<ioBroker>:8096/play/<player>.flac` ab, der Adapter öffnet den Sender (folgt Weiterleitungen und Playlists), entnimmt dem Stream die Titelangaben (ICY-Metadaten) und `ffmpeg` wandelt das Audio in FLAC mit 48 kHz um. AirPlay-Ausgänge, Dune HD und andere Player erhalten die Sender-URL direkt; eine zweite Verbindung liest die Titel (kann abgeschaltet werden).

## Einstellungen

**Sender** - geben Sie in der Suche einen Namen (und gegebenenfalls einen Ländercode) ein, wählen Sie ein Ergebnis aus und klicken Sie auf _Zu Favoriten hinzufügen_; der Sender erscheint in der Tabelle, speichern Sie die Einstellungen. Eine Zeile können Sie auch von Hand ausfüllen: Name, Stream-URL (`http://` oder `https://`; auch eine Playlist `.pls`/`.m3u` funktioniert), Logo-URL und Tags. Die Logos werden in den Dateispeicher der Instanz kopiert, `webradio.0.storage` → `logos/<station>.<ext>` (im Admin unter **Dateien** sichtbar, werden bei Backups mitgesichert), und vom Stream-Server unter `/logo/<station>` bereitgestellt, weil die Logos von Radiosendern häufig umziehen oder verschwinden. Version 0.0.1 legte sie in `webradio.0.logos` ab; sie werden beim Start einmalig verschoben, und der alte Ordner wird entfernt. Ein Logo, das größer als 512 kB ist, wird auf ein PNG mit 256 px verkleinert.

Ohne Namen listet die Suche mit einem Ländercode die meistgespielten Sender dieses Landes auf. _Import und Export_ unterhalb der Tabelle nimmt eine M3U-, PLS- oder JSON-Playlist oder eine Liste von URLs (in das Feld eingefügt) entgegen und fügt deren Sender der Tabelle hinzu; Sender, deren URL bereits in der Tabelle enthalten ist, werden übersprungen. _Export_ schreibt die Tabelle als M3U (Logo und Tags als `tvg-logo` und `group-title`) oder als JSON in das Feld, damit Sie es kopieren können.

**Player** - mit _Selbst finden …_ wird jeder Satellit von ioBroker.assistant mit einem Medienplayer, jedes Panel von ioBroker.satellite-display und jeder AirPlay-Ausgang von ioBroker.airplay-receiver zu einem Player (ein Satellit, der auch ein Panel ist, wird nur einmal übernommen, und zwar als Panel; jeder AirPlay-Ausgang ist ein eigenes Gerät). Zeilen fügen weitere Player hinzu: den Datenpunkt, der eine URL abspielt, und bei Bedarf einen Stopp-Datenpunkt mit Wert, einen Lautstärke-Datenpunkt und einen Titel-Datenpunkt; leere Felder übernehmen die Voreinstellung (dieselben Voreinstellungen wie bei ioBroker.airplay-receiver), `-` bedeutet keine. Die Voreinstellung eines AirPlay-Ausgangs (`airplay-receiver.<n>.outputs.<output>.url`) stoppt mit `outputs.<output>.stop` und setzt die Lautstärke über `outputs.<output>.volume` (0 … 100 %); sie hat keinen Titel-Datenpunkt. _Stream_ bestimmt, wie der Sender gesendet wird: _Automatisch_ (Proxy für ESPHome-Player, die Sender-URL für die anderen), _Sender-URL_, _Proxy FLAC_ oder _Proxy MP3_. Eine Zeile mit dem Datenpunkt der Wiedergabe-URL eines gefundenen Players steuert diesen Player; eine ausgeschaltete Zeile blendet ihn aus.

Ein Sender, den etwas anderes (ein KI-Agent, ein Skript, ein anderer Adapter) direkt in einen Player schreibt - auch in den Sprachsatelliten eines Geräts, das Webradio als Panel ansteuert -, wird erkannt: Die URL eines Favoriten wird übernommen (Sender, Titel, Cover, Verlauf, Schlaftimer und Stopp funktionieren wie gewohnt), jede andere URL wird in `targets.<player>.external` angezeigt. Agenten sollten dennoch die Nachrichten des Adapters verwenden; die Hilfe weist sie darauf hin.

Ein Stopp am Player selbst (über dessen Taste oder eigene Oberfläche) wird über dessen Wiedergabezustand erkannt (der Datenpunkt mit der Rolle `media.state` neben dem URL-Datenpunkt, wie ioBroker.assistant und satellite-display ihn haben): Auch der Adapter stoppt, samt Schlaftimer und dem Einblenden des Weckradios. Eine Lautstärkeänderung am Player während des Einblendens beendet das Einblenden.

Ein Player, dessen Objekte gelöscht wurden (etwa ein entfernter Satellit), wird mit einer einzigen Warnung im Log übersprungen; es wird nichts auf ihn geschrieben.

**Einstellungen** - Port (8096) und Adresse des Stream-Servers, die Adresse, unter der die Player diesen Host erreichen (leer: die erste Netzwerkadresse), das Auslesen der Titel direkt abgespielter Sender, das Speichern der Logos, das Cover des gerade laufenden Titels (siehe _Datenschutz_), die tägliche Prüfung der Favoriten, ein fester radio-browser.info-Server und der Pfad zu einem eigenen ffmpeg (leer: das mit dem Adapter gelieferte), sowie für das **Weckradio** die Ziellautstärke (40 %) und die Minuten, in denen die Lautstärke von 0 aus ansteigt (5; 0 = sofort), für alle Player gleich.

Die **tägliche Prüfung** öffnet jeden Favoriten einmal am Tag (das erste Mal zwei Minuten nach dem Start; die Schaltfläche `info.checkStations` und die Nachricht `check_stations` starten sie sofort) und schreibt `stations.<station>.online`. Ein Sender aus radio-browser.info, der nicht antwortet, erhält die URL, die der Katalog jetzt führt, sofern diese antwortet; die neue URL wird im Objekt des Senders gespeichert und verwendet, bis sich die URL in den Einstellungen ändert - die Einstellungen bleiben unverändert.

**Geräteverwaltung** - der Reiter _Geräte_ der Einstellungen (und der Reiter _Geräte_ der Admin-Oberfläche, der gegebenenfalls über _Filtermenü_ eingeblendet werden muss) zeigt pro Player eine Karte: Radio ein/aus (Fortsetzen / Stopp), den Sender, die Lautstärke, die aktuelle Wiedergabe, den Schlaftimer, zurück und weiter; darunter den Stream, das nächste Wecken und die letzten Titel. Der Button _Weckradio_ einer Karte öffnet ein Formular mit Uhrzeit, Wochentagen und Sender. Die Instanzaktion _Favoriten-Sender prüfen_ überprüft sie.

Player werden von hier aus mit einem Klick in die Player-Tabelle (Reiter _Player_) übernommen:

- ein Player der automatischen Suche hat _Gefundenen Player in die Player-Tabelle übernehmen_, was eine Zeile für ihn schreibt;
- die Instanzaktion _Player finden_ listet die Player von ioBroker.assistant, ioBroker.satellite-display und ioBroker.airplay-receiver auf, die noch nicht in der Player-Tabelle stehen (auch die gefundenen), jeweils mit einer Checkbox; die angehakten erhalten nach einer Bestätigung eine Zeile. Ein Satellit, den beide Adapter kennen (dieselbe Adresse in `native.esphome` von ioBroker.assistant und `native.host` von ioBroker.satellite-display), ist ein Gerät; eine Zeile darüber weist darauf hin, und nur einer seiner beiden Datenpunkte der Wiedergabe-URL wird übernommen. Er wird gesondert aufgelistet und braucht keine Zeile, wenn bereits eine Zeile über den anderen Adapter auf ihm abspielt.

Eine neue Zeile hat nur den Namen des Players und seinen Datenpunkt der Wiedergabe-URL; die Voreinstellung füllt den Rest, und ein Satellit ohne Display (etwa ein Echo Dot ohne `controls.media_title`) erhält `-` im Titel-Datenpunkt. Die Instanz startet mit den neuen Zeilen neu: Schließen Sie die Einstellungen ohne Speichern und öffnen Sie sie erneut. Eine Zeile mit dem anderen Datenpunkt der Wiedergabe-URL eines gefundenen Geräts (dem Satelliten statt dem Panel) steht nun für dieses Gerät, sodass es nicht mehr doppelt spielt.

**Multiroom** - die Nachricht `play` mit `targets: ["kitchen", "bath"]` (oder `room` und `all: true`) spielt einen Sender gleichzeitig auf mehreren Playern ab. Player desselben Formats (alle ESPHome-Satelliten: FLAC 48 kHz mono) teilen sich eine Verbindung zum Sender und einen ffmpeg-Prozess; ein Player, der später hinzukommt, startet mit dem nächsten Frame. Die Player sind nicht auf die Millisekunde synchron: Jeder puffert für sich.

**Mitspielen** - während ein Sender auf einem Player läuft, können weitere Player ihm beitreten, ohne dass vorher eine Gruppe eingerichtet werden muss: die Aktion _Mit einem anderen Player mitspielen_ einer Karte im Reiter _Geräte_ (eine Auswahl der Player, die gerade spielen), der Datenpunkt `targets.<player>.join` (die ID oder der Name eines spielenden Players) oder die Nachricht `join`. Der hinzugefügte Player spielt denselben Sender. Ein AirPlay-Ausgang von ioBroker.airplay-receiver (0.3.0 oder neuer, Einstellung _joinSameUrl_ aktiviert) erhält genau die URL, die der andere Player abspielt, und tritt dessen Stream synchron ab dem laufenden Punkt bei; ESPHome-Player desselben Formats teilen sich einen Stream des Adapters; andere Player (Dune HD …) spielen einfach denselben Sender. Jeder Player behält seinen eigenen Lautstärkeregler (`targets.<player>.volume`), und das Stoppen eines Players lässt die anderen weiterlaufen.

## Staaten

| Zustand                                                           | Bedeutung                                                                                                 |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `webradio.0.targets.<player>.station`                             | ID eines Favoritensenders; Schreiben dieses Wertes spielt den Sender ab                                   |
| `webradio.0.targets.<player>.play` / `.stop`                      | Buttons (Wiedergabe ohne gewählten Sender: wie Fortsetzen)                                                |
| `webradio.0.targets.<player>.resume`                              | Button: der zuletzt gespielte Sender, sonst der erste Favorit                                             |
| `webradio.0.targets.<player>.join`                                | ID oder Name eines spielenden Players: Dieser spielt damit mit (der Datenpunkt ist danach leer)           |
| `webradio.0.targets.<player>.next` / `.prev`                      | Buttons: nächster / vorheriger Favorit, am Listenende wird von vorn begonnen (auch im gestoppten Zustand) |
| `webradio.0.targets.<player>.sleep`                               | Sleep-Timer in Minuten, 0 = aus; die Lautstärke wird in den letzten 30 s ausgeblendet                     |
| `webradio.0.targets.<player>.sleepLeft`                           | verbleibende Minuten des Sleep-Timers                                                                     |
| `webradio.0.targets.<player>.lastStation`                         | der zuletzt gespielte Sender (JSON), zum Fortsetzen                                                       |
| `webradio.0.targets.<player>.external`                            | URL, die aus einer anderen Quelle abspielt (kein Favorit), leer = keine                                   |
| `webradio.0.targets.<player>.history`                             | die letzten 50 Titel (JSON, neueste zuerst)                                                               |
| `webradio.0.targets.<player>.alarmTime` / `.alarmDays`            | Wake-up radio: Uhrzeit `HH:MM` (leer = aus), Wochentage `1-5`, `mo,we,fr` (leer = jeden Tag)              |
| `webradio.0.targets.<player>.alarmStation`                        | dessen Sender (leer = der zuletzt gespielte)                                                              |
| `webradio.0.targets.<player>.alarmNext`                           | der nächste Weckzeitpunkt (ISO-Zeit)                                                                      |
| `webradio.0.targets.<player>.playing`                             | ein Sender dieses Adapters wird auf dem Player abgespielt                                                 |
| `webradio.0.targets.<player>.title`                               | aktuelle Wiedergabe, wie vom Sender übermittelt                                                           |
| `webradio.0.targets.<player>.cover`                               | Cover des laufenden Titels (falls gefunden), sonst das Logo des Senders                                   |
| `webradio.0.targets.<player>.volume`                              | Lautstärke des Players, 0-100 %                                                                           |
| `webradio.0.targets.<player>.streamUrl`                           | die an den Player geschriebene URL                                                                        |
| `webradio.0.stations.<station>.name` / `.url` / `.logo` / `.tags` | die Favoriten                                                                                             |
| `webradio.0.stations.<station>.online` / `.checked`               | ob der Sender bei der letzten Prüfung geantwortet hat / Zeitpunkt der letzten Prüfung                     |
| `webradio.0.info.checkStations`                                   | Button: Favoriten jetzt prüfen                                                                            |
| `webradio.0.info.stations` / `webradio.0.info.targets`            | die Favoriten und die Player als JSON (vis-Widget)                                                        |

## vis-Widget "Radio"

Der Adapter bringt ein Widget für vis (Version 1): die Logos der Favoriten-Sender als Kacheln, ein Tipp spielt den Sender auf dem gewählten Player; darüber die Player-Auswahl, die Buttons zurück / letzter Sender / weiter / Stopp, einen Schlaf-Button (jeder Tipp: 15, 30, 60, 90 Minuten, aus; er zeigt die verbleibenden Minuten), einen Wecker-Button (er zeigt die Weckzeit und öffnet ein Panel mit Uhrzeit, Wochentagen und Sender), einen Mitspielen-Button 🔗, die Lautstärke und die aktuelle Wiedergabe (Logo, Sender, vom Sender gesendeter Titel).

Der Mitspielen-Button öffnet ein Panel mit allen Playern: je ein Schalter und ein Lautstärkeregler. Sie treten dem angezeigten Player bei, wenn dieser spielt, andernfalls dem ersten Player, der einen Sender spielt (das Panel nennt ihn). Das Einschalten eines Players lässt ihn mitspielen (derselbe Sender; AirPlay-Ausgänge von ioBroker.airplay-receiver treten dem Stream synchron bei), das Ausschalten stoppt nur diesen Player. Die Schalter sind für die Player eingeschaltet, die gerade diesen Sender spielen; solange nichts spielt, fordert das Panel dazu auf, zuerst einen Sender zu starten.

vis hält eine eigene Kopie der Widget-Dateien. Führen Sie nach der Installation oder Aktualisierung dieses Adapters `iobroker upload vis` aus, starten Sie vis neu und laden Sie die Seite neu (Strg+F5). Andernfalls zeigt vis unter Umständen weiterhin ein älteres Widget an. Im vis-Editor befindet sich das Widget im Widget-Set **webradio** und heißt **Radio**. Seine Attribute:

- **Adapter-Instanz** - `webradio.0`, sofern Sie nicht mehrere Instanzen betreiben
- **Fester Player** - ID oder Name eines Players (`kitchen`, `Kitchen`); leer: eine Liste, aus der der Player gewählt wird; die Auswahl wird pro Gerät gemerkt
- **Spalten**, **Aktuelle Wiedergabe anzeigen**, **Lautstärke anzeigen**, **Sendernamen unter den Logos**
- **Farben** - Thema dunkel, hell oder auto (folgt dem Gerät), sowie eigene Farben für Hintergrund, Text, Akzent und Kacheln

Das Widget liest `info.stations`, `info.targets` und `targets.<player>.station`, `playing`, `title`, `volume`, `sleep`,
`sleepLeft`, `alarmTime`, `alarmDays`, `alarmStation`, `alarmNext` (im Mitmach-Panel `playing`, `station` und
`volume` aller Player) und schreibt `station`, `stop`, `resume`, `next`, `prev`, `sleep`, `volume`, `join`,
`alarmTime`, `alarmDays` und `alarmStation` - sonst nichts. Die Logos kommen aus dem Dateispeicher über den Web-Adapter
(`/webradio.0.storage/logos/…`, dieselbe Adresse und dasselbe Protokoll wie vis), andernfalls vom Stream-Server.

vis 2 kann auch vis-1-Widgets anzeigen; dieses Set wurde für vis 1 erstellt und getestet.

## Nachrichten (Skripte und KI-Agenten)

`sendTo('webradio.0', '<command>', {...})` - der Befehl `help` beschreibt sie alle:

| Befehl            | Nachricht                                   | Antwort                                                                                      |
| ----------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `list_stations`   | `{}`                                        | `{stations: [{id, name, tags, url, logo}]}`                                                  |
| `search_stations` | `{query?, country?, tag?, limit?}`          | `{query, stations: [{uuid, name, url, country, tags, codec, bitrate}], hint?}`               |
| `list_targets`    | `{}`                                        | `{targets: [{id, name, rooms, kind, playing, station, title}]}`                              |
| `play`            | `{station, target?, room?, targets?, all?}` | `{ok, target, station, stationId, source, uuid?}`; mehrere Player: `targets`, `errors?`      |
| `join`            | `{target?, room?, with?}`                   | Wie `play`, plus `with`: spielt mit dem Player `with` mit (Standard: der einzige Player)     |
| `resume`          | `{target?, room?}`                          | wie `play`; `already: true`, wenn er spielt                                                  |
| `next` / `prev`   | `{target?, room?}`                          | wie `play`                                                                                   |
| `sleep`           | `{minutes, target?, room?}`                 | `{ok, target, minutes, endsAt}`; `minutes: 0` = aus                                          |
| `stop`            | `{target?, room?}`                          | `{ok, stopped}`                                                                              |
| `now_playing`     | `{target?, room?}`                          | `{targets: [...]}`                                                                           |
| `history`         | `{target?, room?, limit?}`                  | `{targets: [{id, name, history: [{time, station, title}]}]}`                                 |
| `alarm`           | `{target?, room?, time?, days?, station?}`  | `{ok, target, alarm: {time, days, station, volume, fade, next}}`                             |
| `check_stations`  | `{}`                                        | `{stations: [{id, name, online, url, refreshed?, error?}]}`                                  |
| `export_stations` | `{format?}`                                 | `{format, text}` (M3U oder JSON)                                                             |
| `import_stations` | `{text}`                                    | `{ok, format, added, skipped, restart}`; Hinzufügen ändert die Einstellungen und startet neu |

Die gemeinsamen Medienbefehle aus dem Katalog von ioBroker.assistant ([HELP.md](https://github.com/ioBroker/ioBroker.assistant/blob/main/HELP.md),
Familie `media`) sind ebenfalls vorhanden, unter ihren vollständigen Namen - die oben genannten Kurznamen behalten ihre Antworten. Sie sind in der Antwort von `help` mit `standard` gekennzeichnet, damit ioBroker.assistant und Agenten Webradio unter den anderen Playern finden:

| Befehl             | Nachricht                         | Antwort                                                                       |
| ------------------ | --------------------------------- | ----------------------------------------------------------------------------- |
| `media.getPlayers` | `{}`                              | `{players: [{id, name, room?, active, kinds: ['audio'], playing, station?}]}` |
| `media.search`     | `{query, type?, limit?, offset?}` | `{items: [{type: 'radio', uri, name, image?, favourite?, country?, …}]}`      |
| `media.play`       | `{uri?, device?}`                 | `{ok: true, device: {id, name}, station: {name, uri}, pending?}`              |
| `media.nowPlaying` | `{device?}`                       | `{device: {id, name}, state, title?, artist?, station?, image?, volume?}`     |

Fehler werden mit `{error, reason, candidates?}` gemeldet, und zwar mit `NOT_FOUND`, `AMBIGUOUS`, `BAD_REQUEST`, `NOT_CONNECTED` oder
`NOT_SUPPORTED`. `media.play` antwortet, sobald der Player meldet, dass er spielt (Player mit einem Wiedergabestatus), andernfalls, wenn
der Stream übergeben wurde; nach 15 s antwortet er `pending: true`. Ohne `uri` wird der zuletzt gespielte Sender fortgesetzt.

`station` ist eine Stream-URL, ein Favorit (ID, Name oder Teil des Namens; ein Favorit hat Vorrang vor einer Katalogstation mit demselben Namen), eine radio-browser.info-UUID oder ein beliebiger anderer Name - dann wird die meistgespielte Übereinstimmung in radio-browser.info verwendet. Die Antwort von `play` gibt an, welcher Fall zutrifft: `source` ist `favourite` (mit `stationId`), `catalog` (mit `uuid`) oder `url`. `room` ist ein Raum (`enum.rooms`) in beliebiger Sprache.

`country` in `search_stations` ist ein ISO-Code, wenn er aus zwei Buchstaben besteht (`RU`, `DE`), andernfalls ein Teil des englischen Ländernamens aus dem Katalog (`Russian Federation`). Das Feld `query` der Antwort zeigt die Filter so, wie der Katalog sie übernommen hat; `hint` erscheint, wenn die Filter nichts gefunden haben.

## Datenschutz

Suchanfragen, der Abspielzähler und die URL-Aktualisierung der täglichen Prüfung gehen mit dem User-Agent `ioBroker.webradio/<version>` an radio-browser.info. Die Stationen selbst sehen denselben User-Agent und die Adresse des ioBroker-Hosts. Mit der Einstellung _Cover des laufenden Songs anzeigen_ (standardmäßig aktiviert) gehen Interpret und Titel des laufenden Songs an die iTunes Search API von Apple (`itunes.apple.com`), höchstens 20 Mal pro Minute. Schalten Sie diese Einstellung aus, wird dorthin nichts gesendet. Darüber hinaus wird nichts gesendet.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.0.10 (2026-12-10)

- (sadam6752-tech) Play along: more players join a running station (card action in the tab Devices, a panel with a
  switch and a volume slider per player in the vis widget, state `join`, message `join`); AirPlay outputs of ioBroker.airplay-receiver 0.3.0 get the same URL and join its stream in sync,
  each player keeps its own volume, and stopping one leaves the others playing
- (sadam6752-tech) A player that still holds the URL of the station (an AirPlay output whose URL was not cleared) gets
  a stop first and the URL anew, so the first tap starts it

### 0.0.9 (2026-12-10)

- (sadam6752-tech) AirPlay outputs of ioBroker.airplay-receiver (0.2.1 or newer) are players: a preset for stop and volume (the
  volume of webradio reaches the speaker), found by the automatic search and by "Find players"

### 0.0.8 (2026-12-09)

- (sadam6752-tech) Tab Devices: players are taken into the player table with one click; "Find players" has a
  checkbox per player, and a player of the automatic search has "Take the found player into the player table"
- (sadam6752-tech) A row with the satellite of a found panel (or the other way round) is that device: it is no longer
  found a second time

### 0.0.7 (2026-12-08)

- Shared media commands of the catalog of ioBroker.assistant: `media.getPlayers`, `media.search`, `media.play`,
  `media.nowPlaying`, marked with `standard` in the help; the old commands stay as they are

### 0.0.6 (2026-11-27)

- More robust: failures of background tasks are logged instead of becoming unhandled rejections, the daily
  station check keeps running after an error, the playback and volume states of a player count only when the
  player confirms them (ack), objects with custom settings are never deleted, also not by a migration

Older entries are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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