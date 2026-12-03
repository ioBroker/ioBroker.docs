---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.heos/README.md
title: ioBroker.heos
hash: Rpc6npAz5/YjiTzaiIzuwaAoNHCAsTtJfCNQAdzZKX8=
---
![Logo](../../../en/adapterref/iobroker.heos/admin/heos.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.heos.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.heos.svg)
![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/heos-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/heos-stable.svg)
![Bekannte Sicherheitslücken](https://snyk.io/test/github/withstu/ioBroker.heos/badge.svg)
![NPM](https://nodei.co/npm/iobroker.heos.png?downloads=true)

# ioBroker.heos

Steuern Sie Ihre HEOS-Lautsprecher und Receiver (Denon, Marantz) über ioBroker: Wiedergabe starten und pausieren, Lautstärke, Stummschaltung, Gruppen, Favoriten, Playlists und die aktuelle Wiedergabe.

## Schnellstart

1. **Installieren** Sie den Adapter im ioBroker-Admin (Adapter → nach "heos" suchen) und legen Sie eine Instanz an.
2. **Optional: Geben Sie Ihr HEOS-Konto ein** (Reiter "Account settings"). Es wird nur für Ihre Favoriten (Presets) und Playlists benötigt. Alles andere funktioniert ohne Konto.
3. **Speichern und starten.** Der Adapter findet Ihre HEOS-Geräte selbstständig im Netzwerk. Nach einigen Sekunden erscheint jedes Gerät unter `heos.0.players.<player id>`.
4. **Verwenden Sie es.** Die wichtigsten Datenpunkte jedes Players:

| Zustand                                                | Was es tut                                        |
| ------------------------------------------------------ | ------------------------------------------------- |
| `play`, `pause`, `stop`, `next`, `prev`                | Schaltflächen für die Wiedergabe                  |
| `volume`                                               | Lautstärke 0–100                                  |
| `muted`                                                | Stummschaltung ein/aus                            |
| `current_title`, `current_artist`, `current_image_url` | Was gerade abgespielt wird                        |
| `power`                                                | Gerät ein/Standby (nur bei unterstützten Geräten) |

**Quick Select** (nur bei einigen Modellen, z. B. Denon Home, Denon Home Sound Bar 550, HEOS Bar, AV-Receiver): `quick_select_supported` zeigt an, ob ein Player es unterstützt. Falls ja, enthält der Ordner `quick_selects` für jeden Quick Select einen Eintrag mit dem Namen aus der HEOS-App, einen `play`-Button zum Aufrufen und einen `save`-Button, um den aktuellen Zustand dort zu speichern. Was gespeichert wird, hängt vom Gerät ab (z. B. Eingang, Klangmodus, Lautstärke).

**Gruppen-Presets** (HEOS 3.34 oder neuer): In der HEOS-App gespeicherte Gruppen erscheinen im Ordner `group_presets`, jeweils mit ihrem Namen, den Playern, deren Player-IDs (`pids`; Player, die nicht verfügbar sind, fehlen), dem aktuellen Zustand (Active, Inactive, Disabled) und einem `apply`-Button, der die Player gruppiert. `group_presets_supported` zeigt an, ob Ihr HEOS-System es unterstützt. HEOS speichert im Preset keinen Gruppenleiter. Um einen auszuwählen, schreiben Sie eine Player-ID des Presets in `leader`, bevor Sie `apply` drücken (leer = HEOS entscheidet). Der Adapter bestätigt einen gültigen Wert mit `ack`. Eine Player-ID, die nicht Teil des Presets ist, wird nur als Warnung protokolliert. Der Wert bleibt beim Aktualisieren der Presets erhalten. `state` wird vom Gerät gemeldet und nach `apply` nicht immer aktualisiert.

**AV-Receiver (Denon, Marantz):** Dieser Adapter steuert alles, was über HEOS läuft (Streaming, Gruppen, Favoriten, aktuelle Wiedergabe). Für den Receiver selbst – Eingänge, Zonen, Klangmodi, Kanalpegel – verwenden Sie zusätzlich den [Denon/Marantz-Adapter](https://github.com/iobroker-community-adapters/ioBroker.denon). Beide Adapter können gleichzeitig laufen.

Um Ihre Favoriten abzuspielen, drücken Sie einmal `heos.0.sources.1028.browse`. Der Adapter legt dann für jeden Favoriten unter `heos.0.sources.1028` einen `play`-Button an. Für Playlists verwenden Sie `heos.0.sources.1025.browse`.

### Keine Player gefunden?

- ioBroker und die HEOS-Geräte müssen im **gleichen Netzwerk** sein. Die Suche verwendet Multicast (SSDP), der zwischen VLANs/Subnetzen oder durch ein Docker-Bridge-Netzwerk häufig blockiert wird.
- **ioBroker in Docker**: Verwenden Sie den Netzwerkmodus `host` oder `macvlan`, oder geben Sie die IP-Adresse eines HEOS-Geräts unter "Advanced settings → preferred IP addresses" ein. Ein Gerät genügt, da es alle anderen meldet.
- Die Geräte müssen Verbindungen auf **TCP-Port 1255** annehmen (kann in den erweiterten HEOS-Einstellungen deaktiviert werden, `https://<device-ip>/settings/`).

## Einstellungen erklärt

**Account settings**

- **Username / Password**: Ihr HEOS-Konto. Nur für Favoriten und Playlists nötig.

**General settings**

- **Queue settings**: Was passiert, wenn Sie eine Playlist starten: jetzt abspielen, als Nächstes abspielen, am Ende anhängen oder die Warteschlange ersetzen und abspielen.
- **Command scope**: Welche Player einen `scope/[cmd]`-Befehl erhalten (alle Player, alle Gruppenleiter oder die Player-IDs in `heos.0.command_scope_pid`).
- **Volume step**: Um wie viel `volume_up` / `volume_down` die Lautstärke ändern.
- **Automatic playback**: Startet automatisch die Wiedergabe, nachdem ein Player verbunden oder die Stummschaltung aufgehoben wurde. Sie können dies pro Player mit dem Datenpunkt `auto_play` deaktivieren.
- **Mute on regex**: Schaltet den Player stumm, solange die Titelinformationen dem Textmuster entsprechen, z. B. um Werbung stummzuschalten. Beispiel für Spotify: `spotify:ad:|Advertisement`.
- **Reboot on failure**: Startet ein HEOS-Gerät neu, wenn der Adapter erkennt, dass es nicht mehr ordnungsgemäß antwortet.

**Advanced settings** – normalerweise müssen Sie hier nichts ändern.

- **Heartbeat**: Wie oft (ms) die Verbindung geprüft wird und wie viele fehlgeschlagene Prüfungen erlaubt sind, bevor neu verbunden wird.
- **Search**: Wie lange (ms) und wie oft (ms) der Adapter nach Geräten sucht.
- **Reconnect / Request timeout**: Wartezeit vor dem Neuverbinden (ms) und für eine Antwort vom Gerät (s).
- **Network**: UDP-Quellport für die Gerätesuche (0 = automatisch), bevorzugte IP-Adressen (durch Komma getrennt, werden verwendet, wenn die automatische Suche fehlschlägt) und die Option, die automatische Suche komplett abzuschalten. **Encrypted connection**: Verbindet sich per TLS über Port 1265 statt Port 1255 (HEOS 3.67 oder neuer). Nur nötig, wenn Port 1255 auf Ihren Geräten deaktiviert ist oder Sie eine verschlüsselte Verbindung wünschen. Port 1265 ist auf den Geräten standardmäßig deaktiviert. Aktivieren Sie ihn pro Gerät in der HEOS-App (My Devices → Advanced Settings) oder unter `https://<device IP>/settings/`. Andernfalls wird die Verbindung abgelehnt.

Der Player-Datenpunkt `ignore_broadcast_cmd` legt fest, ob ein Player Befehle ignoriert, die an alle Player gesendet werden (z. B. `player/set_mute&state=on` oder die `play`-Buttons von Presets/Playlists).

## Haftungsausschluss

HEOS, DENON und Marantz sind Marken von D\&M Holdings Inc. Die Entwickler dieses Moduls werden in keiner Weise von D\&M Holdings Inc. oder deren Tochtergesellschaften, Logos oder Marken unterstützt oder sind mit diesen verbunden.

## Referenz

Die verwendete HEOS-API (HEOS CLI) ist hier dokumentiert: <https://rn.dmglobal.com/usmodel/HEOS_CLI_ProtocolSpecification-Version-1.24.pdf>

## Erweiterte Nutzung

### Staaten und ihre Bedeutungen

### Befehlszustand

Der HEOS-Player lässt sich über verschiedene Player-Zustände steuern. Für eine erweiterte Player-Steuerung steht der Befehlszustand zur Verfügung. Zum einen gibt es einen globalen Befehlszustand (heos.0.command), mit dem sich der gesamte Adapter oder mehrere Player mit einem einzigen Befehl steuern lassen. Zum anderen existiert für jeden Player ein eigener Befehlszustand.

#### HEOS-Befehlsstatus (heos.0.command)

- `system/connect`: Versuchen Sie, eine Verbindung zu HEOS herzustellen
- `system/disconnect`: Verbindung zu HEOS trennen
- `system/reconnect`: Trennen und Verbinden
- `system/load_sources`: Quellen neu laden
- `system/reboot`: Verbundenen Spieler neu starten
- `system/reboot_all`: Alle Spieler neu starten
- `group/set_group?pid=<pid1>,<pid2>,...`: Gruppe mit der Liste der Spieler-IDs festlegen, z. B. `group/set_group?pid=12345678,12345679` Die
- `group/set_group?pid=<pid1>`: Vorhandene Gruppe löschen, z. B. "group/set\_group?pid=12345678"
- `group/ungroup_all`: Alle Gruppen löschen
- `group/group_all` Alle Spieler in einer Gruppe zusammenfassen
- `player/[cmd]` Sende den Befehl an alle Spieler. Beispiel: player/set\_mute\&state=on
- `leader/[cmd]` Sende den Befehl an alle führenden Spieler. Beispiel: leader/set\_mute\&state=on
- `scope/[cmd]` Sende den Befehl an den konfigurierten Bereich: alle Spieler, führende Spieler oder durch Komma getrennte Spieler-PIDs in scope\_pids
- `...` Alle anderen Befehle werden versucht, an HEOS zu senden (Einzelheiten finden Sie im HEOS API-PDF).

#### Spielerbefehlsstatus (heos.0.players.123456789.command)

Hinweis: Mehrere Befehle sind möglich, wenn sie durch einen senkrechten Strich getrennt werden, z. B. set\_volume\&level=20|play\_preset\&preset=1

- `set_volume?level=0|1|..|100`: Stellen Sie die Lautstärke des Players ein.
- `set_play_state?state=play|pause|stop` Spielerstatus festlegen
- `set_play_mode?repeat=on_all|on_one|off&shuffle=on|off`: Wiederholungs- und Zufallswiedergabemodus einstellen
- `set_mute?state=on|off`: Spieler stumm schalten
- `volume_down?step=1..10` Geringere Lautstärke
- `volume_up?step=1..10` Lautstärke erhöhen
- `play_next` Nächstes Spiel abspielen
- `play_previous`: Vorheriges Spiel abspielen
- `play_preset?preset=1|2|..|n`: Voreinstellung n abspielen
- `play_stream?url=url_path`: URL-Stream abspielen
- `add_to_queue?sid=1025&aid=4&cid=[CID]` Wiedergabeliste mit \[CID] auf dem Player abspielen (Hilfe: 1 – Jetzt abspielen; 2 – Nächstes abspielen; 3 – Am Ende hinzufügen; 4 – Ersetzen und abspielen)

### Voreinstellungen & Wiedergabelisten

Jede Quelle, z. B. Voreinstellung/Favorit oder Wiedergabelisten, befindet sich im Ordner „Quellenstatus“ (`heos.0.sources` Ihre Voreinstellungen/Favoriten finden Sie im Unterordner mit der ID 1028 und die Wiedergabelisten im Unterordner mit der ID 1025. Der Adapter erstellt Ihre individuellen Voreinstellungen und Wiedergabelisten zunächst nicht, da Sie ein Update auslösen müssen, indem Sie die folgenden Zustände auf „true“ setzen:

- Voreinstellungen/Favoriten: `heos.0.sources.1028.browse`
- Wiedergabelisten: `heos.0.sources.1025.browse` Anschließend erstellt der Adapter die Zustände für die Voreinstellungen oder Wiedergabelisten, sodass Sie die Voreinstellung problemlos auf allen Playern abspielen können.

### Bildfarbenextraktion

Mit Version 1.7.6 werden die markanten Farben des Songcovers extrahiert und in drei neuen Player-Zuständen gespeichert:

- **current\_image\_color\_palette** : Von node-vibrant ausgewählte, prominente Farben.
- **current\_image\_color\_background** : Die Farbe mit der größten Populationsdichte im Bild. Kann als Hintergrundfarbe für die Spielersteuerung in VIS verwendet werden.
- **current\_image\_color\_foreground** : Die Farbe mit der zweitgrößten Population im Bild und einem guten Kontrast zum Hintergrund. Kann als Textfarbe für die Spielersteuerung in VIS verwendet werden.

## Suchen

Die Suchfunktion funktioniert nicht bei allen Anbietern. Spotify und Amazon Music unterstützen die Suchfunktion.

## Sag es

[Der SayIt-Adapter](https://github.com/ioBroker/ioBroker.sayit) wird unterstützt.

![Sag es](../../../en/adapterref/iobroker.heos/docs/media/sayit.png)
![Sayit-Konfiguration](../../../en/adapterref/iobroker.heos/docs/media/sayit-config.png)

## Material UI

[Der Material UI Adapter](https://github.com/ioBroker/ioBroker.material) wird unterstützt.

![Material](../../../en/adapterref/iobroker.heos/docs/media/material-ui.png)

## VIS

### Installation

- Erstellen Sie die folgenden Zeichenkettenzustände:
  - 0\_userdata.0.heos.queue\_pid
  - 0\_userdata.0.heos.queue\_html
  - 0\_userdata.0.heos.browse\_result\_html

### Spieleransicht

- Öffnen Sie die Datei: [player\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/player_view.json)
- Ersetzen Sie 123456789 durch die Spieler-PID.
- Ansicht in VIS importieren

![Spieleransicht](../../../en/adapterref/iobroker.heos/docs/media/player-view.png)

### Voreinstellungen

- Klicken Sie auf die Schaltfläche `heos.0.sources.1028.browse` Voreinstellungen laden
- Öffnen Sie die Datei: [presets\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/presets_view.json)
- Ansicht in VIS importieren

![Voreinstellungen konfigurieren](../../../en/adapterref/iobroker.heos/docs/media/presets-config.png)
![Voreinstellungen](../../../en/adapterref/iobroker.heos/docs/media/presets.png)

### Warteschlange

- Warteschlangen-Widget: [queue\_player\_widget.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/queue_player_widget.json)
- Warteschlangenansicht: [queue\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/queue_view.json)
- Skript zur Generierung des HTML-Codes für die Warteschlange: [queue.js](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/scripts/queue.js)

![Warteschlangen-Widget](../../../en/adapterref/iobroker.heos/docs/media/queue-widget.png)

### Quellen durchsuchen

- Browse-Widget: [browse\_player\_widget.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/browse_player_widget.json)
- Browseransicht: [browse\_view.json](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/views/browse_view.json)
- Browse-HTML-Generierungsskript: [browse.js](https://github.com/withstu/ioBroker.heos/blob/main/docs/vis/scripts/browse.js)

![Widget durchsuchen](../../../en/adapterref/iobroker.heos/docs/media/browse-widget.png)
![Quellen durchsuchen](../../../en/adapterref/iobroker.heos/docs/media/browse-sources.png)
![TuneIn durchsuchen](../../../en/adapterref/iobroker.heos/docs/media/browse-tunein.png)

Alternativ können Sie das Skript von Uhula verwenden: <https://forum.iobroker.net/post/498779>

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (cavernerg) Encrypted connection: README and settings help explain that port 1265 has to be enabled on the devices first
* (cavernerg) Group presets: new states `pids` (player ids of the preset) and `leader` (optional player id that leads the group when the preset is applied, confirmed with ack if it is a player of the preset)
* (cavernerg) Group presets: a second `apply` of the same preset was skipped or logged as "Response timed out" (the request time of `apply_group_preset` was never cleared)

### 3.3.0 (2026-11-27)
* (Schimi1983) Player timers use the adapter timer functions, so they are cleaned up reliably when the adapter stops
* (Schimi1983) Fix warnings "State ...quick_selects.<n>.connected has no existing object" on start/stop
* (Schimi1983) Player objects are only written when they are new or changed (less load on start and on player changes, history/smartName settings are kept)
* (withstu) Update dependencies
* (Schimi1983) README: quick start, troubleshooting and plain-language explanation of all settings; removed dead badge, updated API link to spec v1.24
* (Schimi1983) Settings: the heartbeat interval field was labelled "Volume step"
* (Schimi1983) Fix state metadata: buttons are write-only, `volume_lock` uses role `switch`, `connected_ip` uses role `info.ip`, `group_volume` gets range 0-100, valid time units
* (Schimi1983) Remove roles from folder objects, set `dataSource` to `push`, translate the heartbeat header in the settings
* (Schimi1983) New player state `update_available`: shows if a firmware update is available (checked on connect and once a day)
* (Schimi1983) README: hint to the Denon/Marantz adapter for receiver functions (inputs, zones, sound modes)
* (cavernerg) fix: do not share one array between preferred and next connect IPs
* (cavernerg) fix: refill connect list when SSDP discovery is disabled
* (cavernerg) fix: abandon startPlayers when the connection changed meanwhile
* (Schimi1983) Quick Select: new player state `quick_select_supported` and folder `quick_selects` with name, `play` and `save` button per Quick Select (only on supported devices)
* (Schimi1983) Group presets: new folder `group_presets` with name, players, state and `apply` button per preset from the HEOS app, plus indicator `group_presets_supported`
* (Schimi1983) New option "Encrypted connection" (TLS, port 1265) in the advanced settings, for HEOS 3.67 or newer

### 3.2.4 (2026-10-04)
* (withstu) Update dependencies
* (withstu) Fix #549

### 3.2.3 (2026-09-27)
* (withstu) Fix cover colors
* (withstu) Update dependencies

### 3.2.2 (2026-08-19)
* (withstu) Fix repository checker findings

### 3.2.1 (2026-08-19)
* (withstu) Package update
* (withstu) Improve number casting

## License
MIT License

Copyright (c) 2025-2026 withstu <withstu@gmx.de>

derived from https://forum.iobroker.net/topic/10420/vorlage-denon-heos-script by Uwe Uhula
TTS derived from https://github.com/ioBroker/ioBroker.sonos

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