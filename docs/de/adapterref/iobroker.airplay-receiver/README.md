---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.airplay-receiver/README.md
title: ioBroker.airplay-receiver
hash: AatfGRmtZiKgPEk9iBKkVZDN0mBT1I4uIA1k489t2rA=
---
![Logo](../../../en/adapterref/iobroker.airplay-receiver/admin/airplay-receiver.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.airplay-receiver.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.airplay-receiver.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.airplay-receiver.svg)
![NPM](https://nodei.co/npm/iobroker.airplay-receiver.png?downloads=true)
![Testen und Release](https://github.com/sadam6752-tech/ioBroker.airplay-receiver/workflows/Test%20and%20Release/badge.svg)

# ioBroker.airplay-receiver

## AirPlay-Empfänger-Adapter für ioBroker

Macht ioBroker-Player zu AirPlay-Lautsprechern. Ein iPhone, iPad oder Mac zeigt jeden konfigurierten Lautsprecher in seiner AirPlay-Liste; die dorthin gesendete Musik wird auf jedem ioBroker-Player abgespielt, der eine URL annimmt:

- die Voice-Satelliten von [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant), zum Beispiel ein [Waveshare ESP32-S3-AUDIO-Board](https://www.waveshare.com/wiki/ESP32-S3-AUDIO-Board) mit ESPHome,
- die Kachel-Panels von ioBroker.satellite-display, zum Beispiel ein Waveshare ESP32-S3-Touch-LCD-2 mit einem MAX98357A-Verstärker,
- ein [Dune HD](https://dune-hd.com/)-Medienplayer über ioBroker.dune-hd-remote,
- jeder andere Adapter mit einem Datenpunkt, der eine URL abspielt (Rolle `media.url`).

```
iPhone ──AirPlay 1 (RTSP/RTP, ALAC)──▶ adapter ──▶ ffmpeg ──FLAC/MP3 over HTTP──▶ player
                                          └── writes the stream URL into the player's play URL state
```

- **Nichts auf dem System zu installieren.** mDNS (Bonjour) ist reines JavaScript, ffmpeg wird mit dem Adapter mitgeliefert
  ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)). Kein Docker, kein shairport-sync, kein avahi nötig.
- **Keine Aussetzer im WLAN.** Verlorene UDP-Pakete werden (zweimal) erneut angefordert, bevor eine Lücke als Stille abgespielt wird.
- **Lautstärke und Titel.** Die AirPlay-Lautstärke setzt die Lautstärke des Players (auf dessen eigener Skala), Interpret und Titel gehen an dessen Anzeige, sofern er eine hat.
- **Pausen halten den Stream.** Während das iPhone pausiert, läuft der Stream mit Stille weiter, sodass der Player ihn nicht abbricht; nur eine Pause, die länger als die Stoppzeit dauert, stoppt den Player.
- **Ein Lautsprecher, ein Player.** Jeder AirPlay-Lautsprecher spielt auf genau einem Player. AirPlay 1 kennt keine Multiroom-Synchronisation, daher verteilt der Adapter einen Stream nicht auf mehrere Player.
- **Nur AirPlay 1.** Aktuelle iPhones und Macs streamen weiterhin zu AirPlay-1-Lautsprechern. AirPlay-2-Funktionen (Multiroom-Synchronisation mit HomePods, die Home-App) sind nicht verfügbar.

## Anforderungen

- Ein Player-Adapter mit einem Datenpunkt, der eine URL abspielt, z. B. ioBroker.assistant ab 1.4.10
  (`assistant.0.satellites.<satellite>.controls.<player>.url`), ioBroker.satellite-display (`satellite-display.0.satellites.<panel>.media.url`) oder ioBroker.dune-hd-remote (`dune-hd-remote.0.media.playUrl`).
- Das iPhone und der ioBroker-Host müssen im selben Netzwerk sein (mDNS geht nicht über Router hinweg).
- Der Player muss den HTTP-Port des Adapters erreichen (Standard 8095).

## Einstellungen

### Lautsprecher

Eine Zeile pro AirPlay-Lautsprecher. Nur Name und Datenpunkt für die Play-URL werden benötigt; die übrigen Felder kommen aus einem Preset, das der Datenpunkt für die Play-URL auswählt. Geben Sie einen Wert ein, um das Preset zu überschreiben, oder `-` für keines.

| Spalte                | Bedeutung                                                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| AirPlay-Name          | Name in der AirPlay-Liste des iPhones, z. B. `Gast`                                                                                            |
| Datenpunkt Play-URL   | Der Datenpunkt, der eine URL abspielt; die Liste bietet jeden beschreibbaren Datenpunkt mit der Rolle `media.url` an, oder geben Sie einen ein |
| Stream                | _Auto_ (das Preset) oder FLAC/MP3 mit 44,1/48 kHz, Mono oder Stereo                                                                            |
| Datenpunkt Stopp      | Datenpunkt, in den der Wert zum Stoppen des Players geschrieben wird                                                                           |
| Stopp-Wert            | Wert, der in den Stopp-Datenpunkt geschrieben wird (`stop`, `true`, eine Zahl …); ein eigener Stopp-Datenpunkt ist standardmäßig `true`        |
| Datenpunkt Lautstärke | Lautstärke des Players; der Wert wird auf dessen `min` … `max` skaliert (0 … 1 ohne Maximum)                                                   |
| Datenpunkt Titel      | Textdatenpunkt für "Interpret - Titel"                                                                                                         |
| RTSP-Port             | 0 = ein beliebiger freier Port (per mDNS angekündigt); einen festen Port nur für eine Firewall-Regel setzen                                    |

| Preset (Datenpunkt Play-URL)                         | Stream              | Stoppen                                | Lautstärke                         | Titel                             |
| ---------------------------------------------------- | ------------------- | -------------------------------------- | ---------------------------------- | --------------------------------- |
| `assistant.0.satellites.<sat>.controls.<player>.url` | FLAC 48 kHz Mono    | `stop` in den URL-Datenpunkt schreiben | `controls.<player>.volume` (0 … 1) | `controls.media_title` (48 Bytes) |
| `satellite-display.0.satellites.<panel>.media.url`   | FLAC 48 kHz Mono    | `media.stop` = `true`                  | `media.volume` (0 … 100)           | `media.title` (48 Bytes)          |
| `dune-hd-remote.0.media.playUrl`                     | MP3 44,1 kHz Stereo | `control.stop` = `true`                | `control.volume` (0 … 100)         | keiner                            |
| jeder andere Datenpunkt                              | MP3 44,1 kHz Stereo | leerer Text in den URL-Datenpunkt      | keiner                             | keiner                            |

MP3 wird wie ein Internetradio-Stream gesendet (`audio/mpeg`, ohne ID3-Tag), was die meisten Player akzeptieren. Für einen Chromecast wählen Sie den `url2play`-Datenpunkt von ioBroker.chromecast und setzen dessen Stopp-Datenpunkt.

Ohne Zeile erstellt _ein Lautsprecher für jeden Satelliten mit einem Medienplayer_ pro Satellit von ioBroker.assistant einen Lautsprecher, benannt nach dem Satelliten. Zeilen der Version 0.0.x (ein Satelliten-Player statt eines Datenpunkts für die Play-URL) werden beim Start einmalig umgewandelt.

Das Entfernen einer Zeile löscht beim nächsten Start die Objekte dieses Lautsprechers (`airplay-receiver.0.receivers.<name>`). Hat einer seiner Datenpunkte History, InfluxDB, SQL oder andere benutzerdefinierte Einstellungen, bleiben die Objekte erhalten, und das Protokoll nennt diese Datenpunkte; entfernen Sie die Einstellungen und starten Sie den Adapter neu, um sie zu löschen.

### Einstellungen

| Einstellung                                             | Standard      | Bedeutung                                                                                            |
| ------------------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------------------- |
| Instanz von ioBroker.assistant                          | `assistant.0` | Für die Satellitensuche und die Zeilen der Version 0.0.x                                             |
| HTTP-Port des Streams / Lauschen auf                    | 8095, alle    | Der Player ruft `http://<host>:8095/<name>.flac` oder `.mp3` ab                                      |
| Adresse dieses Hosts für den Player                     | leer          | Leer = die Adresse, die das iPhone erreicht hat; setzen Sie sie, wenn ioBroker mehrere Netzwerke hat |
| Lautstärke des Senders setzt die Lautstärke des Players | An            | AirPlay -30 … 0 dB → der Lautstärke-Datenpunkt, stumm → dessen Minimum                               |
| Auf ein verlorenes Paket warten                         | 350 ms        | Wie lange eine Lücke auf ihre Neuübertragung wartet                                                  |
| Audio bleibt erhalten, bis der Player verbunden ist     | 1500 ms       | Der Anfang eines Songs geht nicht verloren, während der Player den Stream öffnet                     |
| Player stoppen nach einer Pause von                     | 60er Jahre    | Stille hält den Stream bis dahin offen; eine längere Pause stoppt den Player                         |
| Pfad von ffmpeg                                         | leer          | Leer = das mitgelieferte ffmpeg                                                                      |

### Geräte

Der Reiter **Geräte** zeigt eine Karte pro laufendem Lautsprecher (Geräte-Manager des Admin; die Instanz muss laufen):

- ob er angekündigt wird und ob er spielt oder im Leerlauf ist,
- den verbundenen Sender (z. B. den Namen des iPhones) mit seinem Audioformat und den Player, auf dem er abspielt, kurz (`assistant · Gast`, `satellite-display · panel-mobil`, `dune-hd-remote.1`; den vollständigen Zustand finden Sie in den Details),
- eine Warnung, wenn ein Datenpunkt des Players in ioBroker nicht mehr existiert (z. B. weil sein Satellit in ioBroker.assistant gelöscht wurde),
- einen Regler für die Lautstärke des Players (0–100 % seines Bereichs), wenn der Lautsprecher einen Lautstärke-Datenpunkt hat,
- die Aktion _AirPlay-Sitzung beenden_: der Sender wird getrennt und der Player gestoppt,
- die Details: AirPlay-Name, RTSP-Port, Audio vom Sender, Stream zum Player, Stream-URL und die Datenpunkte des Players.

Die Instanzaktion _Player finden_ listet die Player von ioBroker.assistant und ioBroker.satellite-display auf, die noch nicht in der Lautsprecher-Tabelle stehen. Ein Satellit, den beide Adapter kennen (dieselbe Adresse in `native.esphome` von ioBroker.assistant und `native.host` von ioBroker.satellite-display), ist ein Gerät: Seine beiden Play-URL-Datenpunkte werden in einer Zeile angezeigt, und er wird gesondert aufgeführt, ohne dass eine Zeile nötig ist, wenn ein Lautsprecher bereits über den anderen Adapter darauf abspielt. Lautsprecher werden weiterhin im Tab Lautsprecher hinzugefügt, entfernt und geändert.

Fehlt ein Datenpunkt eines Players, warnt das Log einmal pro Datenpunkt, und bis er wieder existiert, wird dort nichts geschrieben (statt einer Warnung "has no existing object" bei jedem Start, Stopp und jeder Lautstärkeänderung).

## Was geschieht

1. Der Adapter kündigt `_raop._tcp` für jeden Lautsprecher an. Der Name auf dem iPhone ist der AirPlay-Name.
2. Das iPhone verbindet sich (RTSP), sendet den verschlüsselten Sitzungsschlüssel und beginnt, ALAC über UDP zu streamen.
3. Sobald Audio ankommt, schreibt der Adapter die Stream-URL in den Play-URL-Datenpunkt; der Player öffnet den HTTP-Stream. Jeder Zuhörer erhält seinen eigenen ffmpeg, der ALAC in FLAC oder MP3 umwandelt.
4. Lautstärkeänderungen am iPhone gehen an den Lautstärke-Datenpunkt, Interpret und Titel an den Titel-Datenpunkt.
5. Pause am iPhone: Der Stream läuft mit Stille weiter. Bei Stopp, bei Wahl eines anderen Lautsprechers oder bei einer Pause, die länger als die Stoppzeit dauert, schreibt der Adapter den Stopp-Wert.

## Latenz

AirPlay 1 bietet keine Möglichkeit, den Player gegenüber dem iPhone zu verzögern, daher ist die Verzögerung das, was der Player puffert:

| Spieler                           | Verzögerung |
| --------------------------------- | ----------- |
| Satellit von ioBroker.assistant   | etwa 2-3 s  |
| Dune HD, Chromecast, andere Boxen | etwa 3-10 s |

Musik ist unproblematisch; Video auf dem iPhone wird nicht passend verzögert.

## Staaten

Für jeden Lautsprecher unter `airplay-receiver.0.receivers.<name>`:

| Zustand     | Bedeutung                       |
| ----------- | ------------------------------- |
| `connected` | Ein Sender ist verbunden        |
| `playing`   | Audio kommt an                  |
| `client`    | Name des Senders (iPhone)       |
| `title`     | Titel                           |
| `artist`    | Künstler                        |
| `album`     | Album                           |
| `volume`    | Lautstärke des Senders, 0-100 % |
| `streamUrl` | Die URL, die der Player abruft  |

`info.connection` ist wahr, solange die Lautsprecher angekündigt werden.

## Hilfe für KI-Agenten und Skripte

Der Adapter deklariert `common.supportedMessages.help` und beantwortet die Nachricht `help` mit einer Beschreibung seiner selbst und seiner Datenpunkte (`{ help, commands }`, js-controller 8). KI-Agenten wie ioBroker.pi-agent lesen sie, um Fragen wie "Was spielt über AirPlay?" oder "Wohin geht der Ton vom iPhone?" zu beantworten. Es gibt keine Befehle, die etwas verändern: Die Wiedergabe wird auf dem iPhone gestartet und beendet, Lautsprecher werden in den Einstellungen eingerichtet.

```js
sendTo('airplay-receiver.0', 'help', {}, answer => log(answer.help));
```

## Genutzte Ports

Mit js-controller 8 deklariert der Adapter seine festen Ports in der Registrierung der genutzten Ressourcen des Hosts (`system.host.<host>.usedResources.tcpPort`), sodass der Admin sie als belegt anzeigt: den HTTP-Port der Streams und jeden festen RTSP-Port. RTSP-Port 0, die RTP-UDP-Ports (vom System gewählt) und mDNS (UDP 5353, gemeinsam genutzt) werden nicht deklariert. Bevor er einen Port öffnet, warnt der Adapter, wenn eine andere Instanz ihn deklariert. Ältere Controller sind nicht betroffen.

## Fehlerbehebung

| Symptom                                                           | Ursache und Abhilfe                                                                                          |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Der Lautsprecher erscheint nicht                                  | iPhone und ioBroker in verschiedenen Netzen oder VLANs; eine Firewall blockiert UDP 5353 (mDNS)              |
| Er erscheint, aber es wird nichts abgespielt                      | Log prüfen: Schreibt der Adapter die URL? Kann der Player Port 8095 des ioBroker-Hosts erreichen?            |
| Das iPhone verbindet sich und trennt die Verbindung sofort wieder | Eine Firewall blockiert den RTSP-Port oder UDP; einen festen RTSP-Port setzen und zusammen mit UDP freigeben |
| Falsche Adresse in der Stream-URL                                 | _Adresse dieses Hosts für den Player_ setzen                                                                 |
| Der Player lehnt den Stream ab                                    | Einen anderen _Stream_ wählen (MP3 44,1 kHz Stereo ist am besten kompatibel)                                 |
| Aussetzer                                                         | Schwaches WLAN des Players; _Auf verlorenes Paket warten_ erhöhen                                            |

## Herkunft

Der Protokollcode wurde für diesen Adapter anhand öffentlicher Protokollbeschreibungen geschrieben. Der RSA-Schlüssel des AirPort Express in `lib/airport-key.js` ist seit 2011 öffentlich und wird von jedem offenen AirPlay-1-Empfänger verwendet; Projekte wie shairport-sync und nodetunes dienten nur als Referenz für das Protokoll. AirPlay ist eine Marke der Apple Inc.; dieser Adapter ist nicht mit Apple verbunden.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.1.6 (2026-11-25)

- (sadam6752-tech) Answers the message `help` (`common.supportedMessages.help`): AI agents such as ioBroker.pi-agent
  learn what the adapter does and which states tell what plays
- (sadam6752-tech) New tab Devices (Device Manager): a card per speaker with playing or idle, the sender and its audio
  format, the player it plays on, its volume and "End the AirPlay session"; the instance action "Find players" lists
  the players of ioBroker.assistant and ioBroker.satellite-display that are not in the table yet, one device (same
  address in both adapters) on one line
- (sadam6752-tech) A state of a player that no longer exists (e.g. a deleted satellite) is warned once in the log and
  marked on its card, instead of a warning for every write

### 0.1.5 (2026-11-18)

- (sadam6752-tech) A network outage writes one mDNS warning instead of one per packet (25 in 18 s when the router
  restarted); the repeats are counted, and one info line says when mDNS works again

### 0.1.4 (2026-11-16)

- (sadam6752-tech) The objects of a removed speaker are kept when one of its states has History, InfluxDB, SQL or
  other custom settings; the log names them, and the settings say so
- (sadam6752-tech) The README links the older changes in CHANGELOG_OLD.md

### 0.1.3 (2026-11-13)

- (sadam6752-tech) No gap of silence in the music after the process stood still for a moment (e.g. a slow start of
  ffmpeg): the packets that wait in the socket come first; this also made a test fail now and then
- (sadam6752-tech) The state `connected` of a speaker has the role `indicator` (`indicator.connected` is meant for the
  instance only); the stream choice _Auto_ is translated; the message command `listPlayers` of 0.0.x is removed
- (sadam6752-tech) A stop while the adapter is still starting no longer logs "Cannot open the HTTP port"

### 0.1.2 (2026-11-10)

- (sadam6752-tech) Preset for the tile panels of ioBroker.satellite-display: the `media.url` state fills stop,
  volume (0 … 100 %), title (48 bytes) and a FLAC 48 kHz mono stream by itself
- (sadam6752-tech) The stream is sent without chunked encoding, like an internet radio: an ESPHome player (ESP-IDF
  HTTP client) hung when it stopped the endless chunked stream; starting and switching are faster now

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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