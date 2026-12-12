---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.emby/README.md
title: ioBroker.emby
hash: 5yDJYvT0gR3Uo5n1VxuieHh4L8o83Kf3dV7VdRTJ+kI=
---
![Logo](../../../en/adapterref/iobroker.emby/admin/emby.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.emby.svg)
![Stabile Version](https://iobroker.live/badges/emby-stable.svg)
![Anzahl der Installationen](https://iobroker.live/badges/emby-installed.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.emby.svg)
![Testen und Release](https://github.com/iobroker-community-adapters/ioBroker.emby/actions/workflows/test-and-release.yml/badge.svg)
![Lizenz](https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.emby)

# ioBroker.emby

> \[!IMPORTANT]
> Dieser Adapter kann nicht von GitHub installiert werden. Installieren Sie ihn aus der Adapterliste in ioBroker Admin.

**🇩🇪 Deutsche Anleitung: [docs/de/README.md](https://github.com/iobroker-community-adapters/ioBroker.emby/blob/master/docs/de/README.md)**

Verbindet ioBroker mit Ihrem [Emby-](https://emby.media) Medienserver. In ioBroker sehen Sie, was auf Ihren Emby-Apps (Fernseher, Smartphone, Tablet, Webbrowser) wiedergegeben wird und können diese steuern, zum Beispiel:

- Zeigen Sie den Titel und das Poster des aktuellen Films oder der aktuellen Folge in Ihrer Visualisierung an.
- Das Fernsehprogramm wird pausiert, wenn es an der Tür klingelt.
- Eine Nachricht im Fernsehen anzeigen („Jemand ist an der Tür“),
- Drehen Sie die Lautstärke nachts leiser.

## Schnellstart

1. **Installieren Sie den Adapter** aus der Adapterliste in ioBroker Admin und erstellen Sie eine Instanz.
2. **Erstellen Sie einen API-Schlüssel in Emby:** Öffnen Sie die Emby-Weboberfläche, gehen Sie zu _Einstellungen (Zahnradsymbol) > Erweitert > API-Schlüssel_ , klicken Sie auf _Neuer API-Schlüssel_ (+) und geben Sie einen Namen ein, z. B. „API-Schlüssel“. `ioBroker` Kopieren Sie den Schlüssel. Ohne Schlüssel können Sie zwar sehen, was gerade abgespielt wird, aber nichts steuern.
3. **Füllen Sie die Instanzeinstellungen aus:**
   - _Adresse des Emby-Servers_ : die IP-Adresse oder der Hostname **mit Port** , z. B. `192.168.0.100:8096` Sie sehen es in der Adressleiste Ihres Browsers, wenn die Emby-Weboberfläche geöffnet ist.
   - _Sichere Verbindung (https)_ : Aktivieren Sie diese Option nur, wenn Sie Emby mit `https://` (z. B. hinter einem Reverse-Proxy).
   - _API-Schlüssel_ : Fügen Sie den Schlüssel aus Schritt 2 ein.
   - Speichern und schließen. Die Instanz wird grün, sobald sie mit dem Server verbunden ist.
4. **Öffnen Sie eine Emby-App** (TV, Smartphone, Browser) und starten Sie eine Anwendung. Innerhalb weniger Sekunden erscheint im Objektbaum unter einem Ordner ein Ordner mit dem Namen des Geräts. `emby.0` Emby meldet nur geöffnete Apps, daher wird jedes Gerät nur beim ersten Öffnen angezeigt.
5. **Objekte verwenden:** Verwenden Sie die Objekte in Ihrer Visualisierung oder Ihren Skripten: Was gerade abgespielt wird, finden Sie unter `media`, die Schaltflächen und Einstellungen zur Steuerung des Geräts unter `command` (siehe [Alltägliche Nutzung](#everyday-use) und [Objekte](#objects)).

Voraussetzungen: Emby Server (getestet mit 4.10), den ioBroker erreichen kann, Node.js 22.19 oder neuer, js-controller 6.0.11 oder neuer, Admin 7.7.22 oder neuer.

## Einstellungen

| Einstellung                                | Was es tut                                                                                                                                                                                                                                                          | Empfehlung                                                                                |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Adresse des Emby-Servers                   | IP-Adresse oder Hostname des Emby-Servers mit Port                                                                                                                                                                                                                  | z.B `192.168.0.100:8096`                                                                  |
| Sichere Verbindung (https)                 | Verbindet sich mit https statt http                                                                                                                                                                                                                                 | Nur wenn Sie Emby öffnen mit `https://`                                                   |
| API-Schlüssel                              | Ermöglicht ioBroker die Steuerung Ihrer Emby-Anwendungen. Verschlüsselte Speicherung.                                                                                                                                                                               | Immer eins eingeben                                                                       |
| Zu ignorierende Geräte                     | Geräte, die in ioBroker nicht angezeigt werden sollen, durch Kommas getrennt. Geben Sie den Ordnernamen unter ein. `emby.0` (oder der Wert von `info.deviceId` Bereits erstellte Ordner können dann im Objektbaum gelöscht werden.                                  | Leer lassen                                                                               |
| Verzögerung vor "pausiert" / "im Leerlauf" | Wenn die Wiedergabe stoppt, `media.state` Es wartet so lange, bevor es sich ändert. Zwischen zwei Episoden bleibt der Zustand dann bestehen. `playing` statt zu flackern.                                                                                           | 500 ms; erhöhen (z. B. 3000), falls der Zustand zwischen den Episoden weiterhin flackert. |
| Leerzeichen aus der Status-ID entfernen    | Wie oft fragt ioBroker den Server nach dem aktuellen Status aller Geräte ab? Emby meldet Änderungen ohnehin sofort; dadurch bleibt die Kontrolle erhalten. `info.lastActivity` muss auf dem neuesten Stand sein und wird für die automatische Bereinigung benötigt. | 60er Jahre                                                                                |
| In Emby gelöschte Geräte entfernen         | Wenn Sie ein Gerät in Emby löschen ( _Einstellungen > Geräte_ ), wird auch dessen Ordner in ioBroker entfernt.                                                                                                                                                      | An                                                                                        |
| Entfernen Sie inaktive Geräte nach (Tagen) | Entfernt die Ordner von Geräten, die seit so vielen Tagen nicht mehr verwendet wurden, z. B. alte Handys oder Browser. Skripte und Verlaufseinstellungen dieser Geräte gehen dabei verloren.                                                                        | 0 (nie); z. B. 90, wenn sich viele alte Geräte ansammeln                                  |

## Geräte in ioBroker

Jede Emby-App erhält ihren eigenen Ordner unter `emby.0` Der Ordnername wird von der Geräte-ID abgeleitet, die Emby der App zuweist, und bleibt daher nach Neustarts und erneuten Verbindungen unverändert. Der angezeigte Ordnername entspricht dem Gerätenamen in Emby; Sie können ihn in Emby unter _Einstellungen > Geräte_ ändern.

- Mehrere Browser-Tabs mit Emby zählen als ein Gerät.
- Ausgeschaltete Geräte behalten ihren Ordner bei `info.online = false` Skripte und Visualisierungen funktionieren somit weiterhin. Sie werden wie in [den Einstellungen](#settings) beschrieben entfernt oder können manuell gelöscht werden.
- Lange Geräte-IDs (z. B. von Webbrowsern) werden auf einen 16-stelligen Code verkürzt.

### Upgrade von Version 2.x auf 3.0.0

Bis Version 2.x entsprachen die Ordnernamen den Emby-Sitzungs-IDs, die sich bei einer erneuten App-Verbindung ändern. Ab Version 3.0.0 werden sie von der Geräte-ID abgeleitet. Vorhandene Objekte werden beim ersten Start (Version 2.x) bzw. bei der nächsten Nutzung der App (Version 1.3.0) automatisch verschoben, einschließlich Werten, Verlaufseinstellungen und Raum-/Funktionszuweisungen. Skripte, Visualisierungen und Aliase, die die alten IDs verwenden, müssen angepasst werden; das Protokoll zeigt dies an. `Migrated objects of "…" from <old id> to <new id>` Für jedes Gerät. Bereits aufgezeichnete Verlaufsdaten bleiben unter den alten IDs erhalten.

## Alltägliche Nutzung

### Etwas starten

Tragen Sie den Namen in das passende Feld unter `emby.0.<device>.command` ein. Groß- und Kleinschreibung spielen keine Rolle, die Emby-Element-ID funktioniert ebenfalls.

| Du willst …                                       | Feld           | Beispiel                                                                   |
| ------------------------------------------------- | -------------- | -------------------------------------------------------------------------- |
| ein Film, eine Serie, eine Episode oder ein Titel | `playTitle`    | `Home Alone`                                                               |
| eine Wiedergabeliste                              | `playPlaylist` | Auswahlliste - oder den Namen eintragen                                    |
| ein Album                                         | `playAlbum`    | `Thriller`                                                                 |
| alle Titel eines Künstlers                        | `playArtist`   | `Michael Jackson`                                                          |
| eines davon, zufällig gemischt                    | `playShuffled` | Name einer Wiedergabeliste, eines Albums, eines Künstlers oder einer Serie |

- **Reihenfolge:** Playlists werden in der Reihenfolge abgespielt, in der Sie sie in Emby erstellt haben, Alben nach Titelnummer, die Titel eines Künstler-Albums album für Album. Eine Serie beginnt mit ihrer ersten Episode.
- ** `playTitle` findet alles** - auch Alben, Künstler und Wiedergabelisten. Hat ein Titel denselben Namen wie sein Album, wählt er unter Umständen den Titel aus. Verwenden Sie dann `playAlbum`.
- ** `playShuffled` ist kein Schalter:** Das Feld startet die Liste einmal in zufälliger Reihenfolge. Für die normale Reihenfolge starten Sie erneut mit `playPlaylist` oder `playAlbum`.
- **Wiedergabeliste auswählen:** `playPlaylist` bietet alle Wiedergabelisten Ihres Servers als Liste an, sodass Sie sie direkt als Dropdown in VIS verwenden können. Eine neue Wiedergabeliste erscheint innerhalb von 10 Minuten in der Liste; über ihren Namen können Sie sie sofort starten.
- Die Felder gibt es nur für Geräte, die fernsteuerbar sind, und sie benötigen den API-Schlüssel.

### Während etwas läuft

- **Schaltflächen:** Setzen Sie `command.toggleplay`, `pause`, `play`, `stop`, `next`, `previous` auf `true`. `forward` springt 30 s vor, `rewind` 10 s zurück.
- **Springen:** Setzen Sie `command.seek` auf einen Prozentwert, z. B. `50` für die Mitte. Position und `media.elapsed` zählen jede Sekunde weiter, solange etwas abgespielt wird.
- **Lautstärke:** `command.volume` (Prozent) – oder die Schaltflächen `volumeUp`, `volumeDown`, `togglemute`.
- **Wiederholen und Zufallswiedergabe:** `media.repeat` (`0` aus, `1` alle, `2` eins) sowie `media.shuffle` für die aktuelle Liste. Nur Apps, die diese Funktionen melden, erhalten die Felder.

## Objekte

Die Tabellen dienen als Referenz für Skripte und Visualisierungen. `x` steht für den Ordner eines Geräts.

### Adapter

| Objekt                    | Beschreibung                                                                      |
| ------------------------- | --------------------------------------------------------------------------------- |
| Info-Verbindung           | `true`, während ioBroker mit dem Emby-Server verbunden ist                        |
| Servername                | Name des Emby-Servers                                                             |
| server.version            | Version des Emby-Servers                                                          |
| server.updateAvailable    | `true` wenn ein Serverupdate verfügbar ist                                        |
| Serverneustart ausstehend | `true` wenn der Server neu gestartet werden muss (z. B. nach einem Plugin-Update) |
| server.refreshLibrary     | Schaltfläche: Durchsucht alle Bibliotheken                                        |
| server.activeDevices      | Anzahl der mit dem Server verbundenen Geräte                                      |
| server.playingDevices     | Anzahl der Geräte, die gerade abspielen                                           |
| server.playlists          | Alle Playlists des Servers (JSON-Liste mit ID, Name und Anzahl der Einträge)      |

Die Serverzustände werden alle 10 Minuten ausgelesen und benötigen den API-Schlüssel.

### Info

| Objekt                   | Beschreibung                                          | Info                                                                                                                                                    |
| ------------------------ | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| x.info.online            | Die Sitzung wird aktuell vom Server gemeldet.         | `false` nachdem der Client geschlossen oder ausgeschaltet wurde                                                                                         |
| x.info.unreachable       | Gegenteil von `info.online`                           | `true`, während der Client ausgeschaltet ist. Wird von Visualisierungen und Sprachassistenten verwendet, um das Gerät als offline anzuzeigen            |
| x.info.deviceId          | Emby-Geräte-ID des Clients                            |                                                                                                                                                         |
| x.info.sessionId         | Aktuelle Emby-Sitzungs-ID                             | Änderungen beim erneuten Verbinden des Clients                                                                                                          |
| x.info.deviceName        | Name des Geräts                                       |                                                                                                                                                         |
| x.info.userName          | Name des Benutzers, der auf dem Gerät angemeldet ist  |                                                                                                                                                         |
| x.info.supportedCommands | Vom Client unterstützte Befehle (JSON-Array)          |                                                                                                                                                         |
| x.info.lastActivity      | Zeitpunkt der letzten vom Server gemeldeten Aktivität | Zeitstempel (ms). Emby speichert Sitzungen geschlossener Clients eine Zeit lang, daher zeigt dieser Wert an, ob ein Client tatsächlich in Gebrauch ist. |

### Medien

| Objekt                | Beschreibung                                | Info                                                                                  |
| --------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| x.media.state         | Zustand des Mandanten                       | `playing`, `paused`, `idle`                                                           |
| x.media.title         | Titel des Artikels                          |                                                                                       |
| x.media.originaltitle | Originaltitel                               |                                                                                       |
| x.media.description   | Artikelbeschreibung                         |                                                                                       |
| xmediatype            | Art des Artikels                            | `Episode`, `Movie`, `Audio`, `None`, …                                                |
| x.media.seriesName    | Name der Serie                              | Nur für Episoden, ansonsten leer                                                      |
| x.media.seasonName    | Name der Jahreszeit                         | Nur für Episoden, ansonsten leer                                                      |
| x.media.endtime       | Voraussichtliches Ende der Wiedergabe       | `HH:MM`                                                                               |
| x.media.elapsed       | Wiedergabeposition in Sekunden              | `null`, falls unbekannt. Zählt während der Wiedergabe jede Sekunde weiter             |
| x.media.duration      | Dauer des Elements in Sekunden              | `null` falls unbekannt                                                                |
| x.media.rating        | Community-Bewertung                         | `null` falls unbekannt                                                                |
| x.media.agerating     | Offizielle Altersfreigabe                   |                                                                                       |
| x.media.year          | Produktionsjahr                             | `null` falls unbekannt                                                                |
| x.mediagenres         | Genres (durch Komma getrennt)               |                                                                                       |
| x.media.tags          | Slogans (durch Komma getrennt)              |                                                                                       |
| x.media.backdropimage | Hintergrundbild-Tags (durch Komma getrennt) |                                                                                       |
| x.media.ratio         | Seitenverhältnis des Hauptbildes            | `null` falls unbekannt                                                                |
| x.media.isMuted       | Der Client ist stummgeschaltet.             | Nicht alle Kunden melden dies.                                                        |
| x.media.artist        | Künstler des Titels                         | Nur für Musik, ansonsten leer                                                         |
| x.media.album         | Album des Titels                            | Nur für Musik mit Album-Tag, ansonsten leer                                           |
| x.media.episode       | Episodennummer                              | Nur für Episoden                                                                      |
| x.media.itemId        | Emby-ID des Elements                        | Kann in `command.playTitle` geschrieben werden, um dasselbe Element erneut zu starten |
| x.media.repeat        | Wiederholen                                 | `0` aus, `1` alle, `2` eins. Schreibbar, nur für Apps, die dies unterstützen          |
| x.media.shuffle       | Aktuelle Liste zufällig abspielen           | Schreibbar, nur für Apps, die dies unterstützen                                       |

### Poster

| Objekt            | Beschreibung                           | Info             |
| ----------------- | -------------------------------------- | ---------------- |
| x.posters.main    | URL des Hauptplakats (Film oder Serie) |                  |
| x.posters.season  | URL des Saisonplakats                  | Nur für Episoden |
| x.posters.episode | URL des Episodenbildes                 | Nur für Episoden |

### Befehle

Nur für Clients erstellt, die Fernsteuerung unterstützen, und nur für Befehle, die der Client meldet.

| Objekt                   | Beschreibung                                                                                 | Info                                                                                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| x.command.play           | Wiedergabe fortsetzen                                                                        | Taste                                                                                                                                                                 |
| x.command.pause          | Wiedergabe pausieren                                                                         | Taste                                                                                                                                                                 |
| x.command.toggleplay     | Wiedergabe/Pause umschalten                                                                  | Taste                                                                                                                                                                 |
| x.command.stop           | Wiedergabe stoppen                                                                           | Taste                                                                                                                                                                 |
| x.command.next           | Nächster Eintrag (Folge, Titel)                                                              | Taste                                                                                                                                                                 |
| x.command.previous       | Vorheriger Eintrag                                                                           | Schaltfläche. Die iOS-App kehrt erst dann zuverlässig zurück, nachdem das Element einige Minuten lang abgespielt wurde (siehe [Getestete Clients](#tested-clients) ). |
| x.command.seek           | Wiedergabeposition in %                                                                      | Zeigt außerdem die aktuelle Position (zählt während der Wiedergabe weiter); schreiben Sie einen Wert von 0-100, um dorthin zu springen                                |
| x.command.forward        | 30 s vorspulen                                                                               | Taste                                                                                                                                                                 |
| x.command.rewind         | 10 s zurückspringen                                                                          | Taste                                                                                                                                                                 |
| x.command.playTitle      | Einen Film, eine Serie, eine Episode oder einen Titel abspielen                              | Name oder Element-ID, siehe [Etwas starten](#start-something)                                                                                                         |
| x.command.playPlaylist   | Eine Playlist abspielen                                                                      | Name oder Element-ID; bietet die Playlists des Servers zur Auswahl an                                                                                                 |
| x.command.playAlbum      | Ein Album abspielen                                                                          | Name oder Element-ID                                                                                                                                                  |
| x.command.playArtist     | Alle Titel eines Künstlers abspielen                                                         | Name oder Element-ID                                                                                                                                                  |
| x.command.playShuffled   | Eine Playlist, ein Album, einen Künstler oder eine Serie in zufälliger Reihenfolge abspielen | Name oder Element-ID                                                                                                                                                  |
| x.command.generalCommand | Senden Sie einen beliebigen allgemeinen Befehl der Emby-API.                                 | JSON, z. B. `{"Name": "SetSubtitleStreamIndex", "Arguments": {"Index": 2}}` Die vom Client unterstützten Namen sind in `info.supportedCommands`                       |
| x.command.mute           | Stumm                                                                                        | Taste                                                                                                                                                                 |
| x.command.unmute         | Stummschaltung aufheben                                                                      | Taste                                                                                                                                                                 |
| x.command.togglemute     | Stummschaltung umschalten                                                                    | Taste                                                                                                                                                                 |
| x.command.goHome         | Zum Startbildschirm wechseln                                                                 | Taste                                                                                                                                                                 |
| x.command.goToSearch     | Suche öffnen                                                                                 | Taste                                                                                                                                                                 |
| x.command.back           | Zurück                                                                                       | Taste                                                                                                                                                                 |
| x.command.volumeUp       | Lauter                                                                                       | Schaltfläche, nur für Apps, die dies unterstützen                                                                                                                     |
| x.command.volumeDown     | Leiser                                                                                       | Schaltfläche, nur für Apps, die dies unterstützen                                                                                                                     |
| x.command.volume         | Band 0-100                                                                                   | Zeigt außerdem die vom Client gemeldete aktuelle Lautstärke an. Die Android-TV-Apps ändern die Lautstärke nicht (siehe [Getestete Clients](#tested-clients) ).        |
| x.command.message        | Zeigen Sie eine kurze Nachricht an                                                           | Text. Die Apps zeigen ihn nur für etwa 2-3 Sekunden an. Für wichtige Nachrichten verwenden Sie `command.dialog`                                                       |
| x.command.dialog         | Zeigen Sie einen Dialog an, der so lange angezeigt wird, bis er geschlossen wird.            | `Header\|Text`, ohne `\|` Der Header lautet "ioBroker"                                                                                                                |

## Nachrichten von Skripten (sendTo)

Zeigt eine Nachricht auf einem Client an, z. B. wenn die Türklingel klingelt:

```js
sendTo('emby.0', 'message', {
    text: 'Someone is at the door',
    header: 'Doorbell', // optional, default "ioBroker"
    timeoutMs: 10000, // optional; without it the message stays until it is closed (recommended)
    device: 'Living room TV', // optional: device name, object ID, device ID or session ID; without it all connected clients that can show messages
}, result => log(JSON.stringify(result))); // { result: 'ok', sent: ['<object id>', ...] } or { error: '...' }
```

Eine einfache Zeichenkette wird ebenfalls akzeptiert: `sendTo('emby.0', 'message', 'Hello')` Die

Wie lange eine Nachricht angezeigt wird, entscheidet die App: mit `timeoutMs` Alle getesteten Apps zeigten es nur für etwa 2-3 Sekunden an, unabhängig vom Wert. Ohne `timeoutMs` Die Meldung bleibt so lange sichtbar, bis sie geschlossen wird (im Webclient als Popup). Bei einer Türklingel lassen Sie bitte Folgendes weg: `timeoutMs` Die

## Getestete Kunden

Der Adapter sendet dieselben Befehle an alle Clients; was dann passiert, hängt von der Emby-Anwendung ab. Getestet mit Emby Server 4.10.2:

|                                                            | Webclient (Firefox) | Android-Smartphone | iPad (iOS)                                                                                          | Android TV (NVIDIA Shield, Fire TV)          |
| ---------------------------------------------------------- | ------------------- | ------------------ | --------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Wiedergabe, Pause, Stopp, Suche, Nächste                   | ✓                   | ✓                  | ✓                                                                                                   | ✓                                            |
| Vorherige                                                  | ✓                   | ✓                  | Erst nach einigen Minuten Wiedergabe, andernfalls startet die App das Element neu oder springt vor. | ✓ (getestet nach wenigen Minuten Wiedergabe) |
| Lautstärke, Stummschaltung                                 | ✓                   | ✓                  | ✓                                                                                                   | – (keine Wirkung)                            |
| Nachricht mit Anzeigezeit (`command.message`, `timeoutMs`) | etwa 2-3 Sekunden   | etwa 2-3 Sekunden  | etwa 2-3 Sekunden                                                                                   | etwa 2-3 Sekunden                            |
| Dialog (`command.dialog`, Nachricht ohne `timeoutMs`)      | ✓ (Popup)           | ✓                  | ✓                                                                                                   | ✓                                            |

Webbrowser können die Wiedergabe blockieren, die ohne Klick im Tab gestartet wird (Autoplay).

## Probleme?

| Problem                                                                                            | Lösung                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Der Status bleibt rot/gelb.                                                                        | Überprüfen Sie Adresse und Port (offen). `http://<address>` in einem Browser im selben Netzwerk) und der Einstellung _für sichere Verbindungen_ . Das Protokoll der Instanz zeigt den Grund.                                                                        |
| Es wird kein Gerät angezeigt                                                                       | Emby meldet nur geöffnete Apps. Öffnen Sie eine Emby-App oder die Weboberfläche und starten Sie eine Anwendung. Prüfen Sie, ob das Gerät nicht in der _Liste der zu ignorierenden Geräte aufgeführt_ ist.                                                           |
| Es gibt kein `command` Ordner / Schaltflächen haben keine Funktion                                 | Geben Sie einen API-Schlüssel ein. Einige Apps unterstützen die Fernsteuerung überhaupt nicht; die von einer App unterstützten Befehle sind aufgelistet in `info.supportedCommands` Die                                                                             |
| Lautstärke und Stummschaltung haben keine Auswirkung auf den Fernseher.                            | Die Emby-Apps für Android TV (NVIDIA Shield, Fire TV) ignorieren diese Befehle, siehe [Getestete Clients](#tested-clients) .                                                                                                                                        |
| Eine Nachricht verschwindet nach 2-3 Sekunden.                                                     | Das entscheidet die App. `command.dialog` oder `sendTo` ohne `timeoutMs` Siehe [Meldungen von Skripten](#messages-from-scripts-sendto) .                                                                                                                            |
| `media.state` springt zu `idle` zwischen zwei Episoden                                             | _Verzögerung vor "Pausiert" / "Leerlauf"_ erhöhen.                                                                                                                                                                                                                  |
| Protokoll: `nothing found for "…"`                                                                 | Prüfen Sie die Schreibweise, oder starten Sie das Element über seine ID (`media.itemId` eines Geräts, das es abgespielt hat, oder die Zahl am Ende der Adresse des Elements in der Emby-Weboberfläche). Alben werden nur gefunden, wenn die Titel Album-Tags haben. |
| In der Emby-Weboberfläche gestartet, aber es bleibt pausiert                                       | Browser spielen Ton erst nach einem Klick auf die Seite ab. Klicken Sie einmal im Emby-Tab (oder drücken Sie dort Play), dann funktionieren die Befehle.                                                                                                            |
| `media.elapsed` / `command.seek` hinken nach oder `forward` hat keine Wirkung in der Weboberfläche | Während die Weboberfläche Musik konvertiert, meldet sie keine Position und kann nicht springen. Der Adapter zählt die Zeit dann ab dem Moment, in dem er den Start der Wiedergabe erkennt.                                                                          |
| Alte Geräte stapeln sich                                                                           | Löschen Sie sie in Emby ( _Einstellungen > Geräte_ ) oder stellen Sie ein _, dass inaktive Geräte nach (Tagen) entfernt werden sollten_ .                                                                                                                           |

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @thewhobox <iobroker@mikegerst.de> nicht möglich gewesen, der die ersten Versionen dieses Adapters geschrieben und ihn der iobroker-community-adapters-Organisation gespendet hat.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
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

### 3.1.0 (2026-11-03)
- (GermanBluefox) Repository maintenance: added email to copyright line in README and LICENSE (#330)
- (Schimi1983) New commands stop, next, previous, seek (in %) and generalCommand; new states media.elapsed and media.duration
- (Schimi1983) New server states (name, version, update available, restart pending) and button to scan all libraries
- (Schimi1983) Messages can be sent from scripts with sendTo('emby.0', 'message', {...})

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