---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bluesound/README.md
title: ioBroker.bluesound
hash: /k4jXvVxLr1Kobq67NGh3WyL4NFEPqxCEbyFFXilhd4=
---
![Logo](../../../en/adapterref/iobroker.bluesound/admin/bluesound.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.bluesound.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.bluesound.svg)
![Anzahl der Installationen](https://iobroker.live/badges/bluesound-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/bluesound-stable.svg)
![NPM](https://nodei.co/npm/iobroker.bluesound.png?downloads=true)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/bluesound/svg-badge.svg)
![Testen und Veröffentlichen](https://github.com/Uwe1958/ioBroker.bluesound/workflows/Test%20and%20Release/badge.svg)

# ioBroker.bluesound

## Bluesound-Adapter für ioBroker

Adapter zur Steuerung von Bluesound-Geräten

## Funktionen umfassten

Der Adapter verwendet API-Aufrufe im folgenden Format: http\://--playerIP--:11000/xxx

Beim Start werden die Voreinstellungen vom Player ausgelesen und dem Kanal _„Voreinstellungen“_ hinzugefügt. Playermodell und -name werden im Kanal _„Info“_ gespeichert. Während der Wiedergabe werden die Titel im Kanal _„Info“_ festgelegt.

Der Spielerstatus wird im durch _'config.pollingtime'_ festgelegten Intervall abgefragt und das Ergebnis wird sowohl in _'control.state'_ als auch in _'info.\*'_ gespeichert.

PollingTime-Werte bis zu 120 Sekunden sind sinnvoll. Der Adapter kann nicht mit Werten über 300 Sekunden gestartet werden. Der Standardwert beträgt 30 Sekunden.

Der Timeout-Parameter wird über den optionalen Parameter _'config.TimeOut'_ als Timeout für den API-Aufruf festgelegt. Der Standardwert beträgt 2 Sekunden.

Folgende Funktionen sind implementiert:

- Spielerstopp (ausgelöst durch Setzen _von 'control.stop'_ auf true)
- Spielerstart (ausgelöst durch Setzen _von 'control.start'_ auf true)
- Spielerpause (ausgelöst durch Setzen von 'control.pause' auf true)
- Spielt Presetxxx ab (ausgelöst durch Setzen _von '.presets.preset(x).start'_ auf true)
- Lautstärke ändern (ausgelöst durch Ändern von _'control.volume'_ )
- Zufallswiedergabe (ausgelöst durch Setzen _von 'control.shuffle'_ auf true, Umschaltmodus)
- Wiedergabeliste vorwärts (ausgelöst durch Setzen _von 'control.forward'_ auf true)
- Wiedergabeliste rückwärts abspielen (ausgelöst durch Setzen _von 'control.backward'_ auf true)
- Playlist leeren (ausgelöst durch Setzen von _'control.clearplaylist'_ auf true)

Die Bibliothekssuche für LocalMusic wurde hinzugefügt. Eine dynamische Menüliste ist in _„info.list“_ verfügbar. Dieses Objekt sollte als „Objekt-ID“ für eine JSON-Tabelle festgelegt werden, um das aktuelle Menü anzuzeigen. Das Objekt _„control.command“_ wird verwendet, um den nächsten Befehl an den Player zu übergeben. Es wird aktualisiert, indem es als „Ausgewählte ID“ dieser Tabelle definiert wird. Die Tabellenüberschrift selbst wird mithilfe von _„info.listheader“_ über Objektbindung für den Namen der ersten Überschrift aktualisiert. Für eine bessere Darstellung sollte nur die erste Überschrift angezeigt und ihre Breite auf 100 % gesetzt werden.

Alle Inhalte werden bis auf Albumebene angezeigt (mit Ausnahme des Menüs „Songs“, in dem die Songs direkt aufgelistet werden). Wird ein Album ausgewählt, wird dessen Inhalt sofort abgespielt und ersetzt entweder den Inhalt der aktuellen Playlist oder wird ihr hinzugefügt. Dieses Verhalten hängt vom Wert von _„info.playliststate“_ ab. Ist der Wert „true“, wird die Playlist ersetzt, andernfalls werden die neuen Inhalte hinzugefügt. Dieser Wert kann über _„control.playlist“_ (Schaltfläche mit Umschaltfunktion) geändert werden. Bei jedem Drücken dieser Schaltfläche wird der Wert von _„info.playliststate“_ invertiert.

Die Bibliothekssuche wurde hinzugefügt. Wenn in _„control.search“_ (über ein Eingabefeld im Browser) eine Suchanfrage eingegeben wird, werden die Suchergebnisse in _„info.list“_ angezeigt und können wie beim Durchsuchen der Bibliothek weiter verfeinert werden.

Es ist nun auch möglich, Musik von Radiosendern zu streamen. Die Sender sind in einer vom Player bereitgestellten Menüstruktur angeordnet. Nach Auswahl eines Senders wird die Musik sofort abgespielt.

Streaming von folgenden Quellen ist jetzt verfügbar: Amazon, TuneIn, Calm Radio, Deezer, Neil Young Archives, Qobuz, Radio Paradise und Tidal. Jeder Dienst verfügt über eine eigene, in der Anwendung integrierte Menüstruktur. Das Objekt _„info.list“_ dient zur Visualisierung des Menüs.

Der Inhalt der aktuellen Playlist ist im Objekt _„info.playlist“_ (JSON) verfügbar und kann so visualisiert werden. Er ist außerdem als HTML-Tabelle in _„info.playlisthtml“_ enthalten und kann direkt in einem HTML-Widget angezeigt werden. Das Format der resultierenden Tabelle lässt sich per CSS anpassen (siehe Beispiel unten).

```javascript
.playlist table {
    background-color: rgba(0, 0, 0, 0.0) !important;
    width: 100%;
    border-collapse: collapse;
    display: block;
    overflow-y: auto;
    max-height: 100%;
}
.playlist img {
    margin: 10px;
    height: 50px;
    width:  50px;
}

.playlist .title {
    color: #ffffff;
    font-size: 18px;
    padding-top: 10px;
    font-weight: bold;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.playlist .artist {
    color: #888888;
    padding-bottom: 10px;
}

.playlist .current {
    color: #2f9bde;
    font-size: 18px;
    padding-top: 10px;
    font-weight: bold;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.playlist div {
    height: 800px;
}
```

## Changelog
### 1.6.0 (2026-12-21)

- (Uwe Nagel) Add control.clearplaylist
- (Uwe Nagel) Fix issue #236 (Cope with empty playlist)
- (dependabot) Bump semver to 6.3.2
- (dependabot) Bump axios to 1.22.0
- (dependabot) Bump @tsconfig/node22 to 22.0.7
- (dependabot) Bump @types/node to 22.20.7
- (dependabot) Bump node-forge to 1.4.4
- (dependabot) Bump cross-spawn to 7.1.2
- (Uwe Nagel) Update @iobroker/testing to 6.3.4
- (Uwe Nagel) Fix issues detected by repository checker
- (dependabot) Bump node-forge to 1.4.3
- (Uwe Nagel) Update package-lock.json via npm ci
- (dependabot) Bump follow-redirects to 1.16.1
- (Uwe Nagel) Update package-lock.json via npm i
- (github-actions) Update from template: X0000-setupAutomergeDependabot
- (dependabot) Bump @type/node to 22.20.5
- (dependabot) Bump brace-expansion
- (dependabot) Bump moment to 2.31.0
- (dependabot) Bump @grpc/grpc-js to 1.14.5
- (Uwe Nagel) Update @iobroker/testing to 6.3.0
- (Uwe Nagel) Bump @tsconfig/node22 from 22.0.5 to 22.0.6
- (Uwe Nagel) Bump @types/node from 22.20.0 to 22.20.1
- (Uwe Nagel) Bump axios from 1.19.0 to 1.20.0
- (Uwe Nagel) Add Testing for node.js 26
- (Uwe Nagel) Update @iobroker/testing to 6.1.0
- (Uwe Nagel) Fix issues detected by repository checker
- (Uwe Nagel) Bump browserslist from 4.28.2 to 4.28.8
- (Uwe Nagel) Bump @humanfs/node from 0.16.7 to 0.16.8
- (Uwe Nagel) Update to @alcalzone/release-script-plugin-license 5.2.2
- (Uwe Nagel) Bump brace-expansion
- (Uwe Nagel) Bump adm-zip and deepl-node

### 1.5.0 (2026-08-10)

- (Uwe Nagel) Amazon service added
- (Uwe Nagel) TuneIn service added
- (Uwe Nagel) Deezer service added
- (Uwe Nagel) NYA service added
- (Uwe Nagel) Qobuz service added
- (Uwe Nagel) RadioParadise service added
- (Uwe Nagel) Tidal service added

### 1.4.0 (2026-07-25)

- (Uwe Nagel) Fixes @types/node version
- (Uwe Nagel) Corrected translation files
- (Uwe Nagel) Bump @iobroker/adapter-core from 3.3.2 to 3.4.1
- (Uwe Nagel) Translation converted to short format
- (dependabot) Bump @iobroker/eslint-config from 2.2.0 to 2.3.4
- (dependabot) Bump axios from 1.16.0 to 1.16.1
- (dependabot) Bump @types/node from 25.6.0 to 25.9.1
- (Uwe Nagel) Radio stations added

### 1.3.1 (2026-06-05)

- (copilot) Adapter requires node.js >= 22 now
- (Uwe Nagel) Code consolidation and update @alcalzone/release-script to 5.2.1
- (Uwe Nagel) Fixed issue 184
- (Uwe Nagel) Fixed issue 152
- (Uwe Nagel) Fixed issue 162

### 1.3.0 (2025-12-03)

- (Uwe Nagel) Library search added
- (Uwe Nagel) Add control.search
- (Uwe Nagel) Add info.playlisthtml
- (Uwe Nagel) Add info.playliststate
- (Uwe Nagel) Function setPlaylistToggle added
- (Uwe Nagel) Add control.playlist
- (Uwe Nagel) Function readPlaylist added
- (Uwe Nagel) Add info.playlist
- (Uwe Nagel) Library browsing added

## License

MIT License

Copyright (c) 2025-2026 Uwe Nagel <uwenagel@kabelmail.de>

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