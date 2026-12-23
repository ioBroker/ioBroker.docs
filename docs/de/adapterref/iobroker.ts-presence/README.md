---
BADGE-Test and Release: https://github.com/Flyor/ioBroker.ts-presence/workflows/Test%20and%20Release/badge.svg
---
# ioBroker.ts-presence (Deutsch)

Zeigt an, wer auf einem oder mehreren TeamSpeak-Servern online ist, in welchem Kanal, und ob jemand idle,
abwesend oder stumm geschaltet ist. Bekannte Personen bekommen einen Namen (Alias) und eigene Datenpunkte,
egal auf welchem Server sie gerade sind.

Die Daten kommen aus dem öffentlichen Viewer von [TSViewer.com](https://www.tsviewer.com). Ein ServerQuery-Zugang
ist nicht nötig, der Server muss aber bei TSViewer eingetragen sein. TSViewer aktualisiert höchstens einmal pro
Minute, deshalb fragt der Adapter frühestens alle 60 Sekunden ab.

## Einrichtung
1. **Server:** je Zeile Aktiv, Name und TSViewer-ID. Die ID steht in der Adresse der Server-Seite auf tsviewer.com hinter `ID=`. Alternativ das Suchfeld über der Tabelle nutzen (Name oder IP, dann „Bei TSViewer suchen“).
2. **Personen:** Name (Alias), dazu eine oder mehrere UIDs (mit Komma getrennt) und/oder der Anfang des Nicknames.
   Unten auf der Einstellungsseite steht, wer gerade online ist, samt UID zum Kopieren.
   Einfacher: Einen Namen in `servers.<sID>.clients.<uid>.alias` schreiben. Der Adapter legt die Person dann selbst an
   bzw. ergänzt sie und startet neu. Leer schreiben entfernt die Zuordnung.
3. **Optionen:** Abfrageintervall (60–3600 s), Idle ab (Standard 5 min), Abwesend ab (Standard 30 min),
   Objekt je Client (aus = nur Personen, Listen und HTML).

## Anzeige-Filter
- **Nach Kanal gruppieren:** Server-Liste mit einer Überschrift je besetztem Kanal.
- **Abwesende / lange inaktive ausblenden.**
- **Nur Kanäle mit** / **Kanäle ausblenden mit:** Teile des Kanalpfads, mit Komma getrennt, z. B. `Dota, Lobby` bzw. `AFK`.

Filter wirken nur auf die HTML-Listen. JSON und Objekte enthalten immer alles. Ein Client ist immer in genau einem
Kanal. Ist eine Person doppelt verbunden, zählt die aktivste Verbindung (`sessions` in `persons.onlineList`).
`servers.<sID>.channels` listet alle besetzten Kanäle mit Namen (JSON).

## Log
- **info:** beobachtete Server und Personen beim Start, erster Datenabruf je Server, Person online/offline.
- **debug:** je Runde jeder Client mit Kanal, Status und Idle-Zeit, Zusammenfassung der Runde.

## Farben / Status
| Status | Farbe | Bedeutung |
|---|---|---|
| active | grün | aktiv |
| idle | gelb | länger als „Idle ab“ untätig |
| microphone off | orange | Mikrofon aus |
| speakers off | rot | Lautsprecher aus |
| away | grau | Abwesend-Flag oder länger als „Abwesend ab“ untätig |

Hinter dem Namen stehen die Idle-Minuten in Klammern, ab 100 Minuten in Stunden.

## Wenn TSViewer nicht erreichbar ist
Die letzten Daten gelten noch 5 Minuten (bzw. 3 Abfrageintervalle, falls das länger ist). Danach stehen alle Personen
auf offline und die Client-Listen sind leer, bis wieder Daten kommen. `lastSeen` bleibt beim letzten Datenempfang stehen.

## VIS
- **Banner (VIS 1, am einfachsten):** Der Adapter bringt das Widget **TeamSpeak Presence Banner** mit (Widget-Set `ts-presence`).
  Auf die Seite ziehen, rechts unter „Banner“ in der Liste Server oder Person samt Größe wählen – fertig.
  In den Instanz-Einstellungen unter „Banner für VIS“ sind alle Banner als Bild mit ihrem Datenpunkt zu sehen.
  Personen-Banner gibt es, sobald die Person einmal online war. Das Bild lädt alle 60 s neu (einstellbar);
  Klick öffnet die TSViewer-Seite. Nach der Installation lädt VIS 1 das Widget-Set automatisch neu
  (ggf. Editor einmal neu laden).
- **TSViewer-eigener Viewer:** Den Einbindungscode, den TSViewer für Webseiten anbietet, in ein HTML-Widget setzen,
  oder `servers.<sID>.viewerUrl` in einem iframe-Widget anzeigen.
- **Farbige Namensliste:** `persons.html` oder `servers.<sID>.html` an ein HTML-Widget binden (vis, vis-2, jarvis).
- **Eigene Darstellung:** `persons.onlineList` bzw. `servers.<sID>.clientList` (JSON) mit Tabellen- oder Listen-Widgets.

## Hinweis
Unabhängiges Open-Source-Projekt, nicht verbunden mit TeamSpeak Systems GmbH oder TSViewer.com. Der Adapter liest
das Viewer-Skript, das TSViewer zum Einbinden in Webseiten anbietet. Das ist keine offizielle Schnittstelle und
kann sich jederzeit ändern.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.7 (2026-12-16)
* (Flyor) Letters like `ß`, `Ł` and `Ø` are converted to base letters in object ids instead of being dropped (`Weiß` -> `Weiss`); persons with such names get new objects
* (Flyor) Objects that versions before 0.3.6 left below `persons.html` etc. are removed
* (Flyor) Removed servers that are kept because of custom settings no longer show old clients

### 0.3.6 (2026-12-16)
* (Flyor) Persons are no longer shown as online when TSViewer is unreachable for more than 5 minutes (or 3 query intervals); `lastSeen` only advances with new data
* (Flyor) Person names in other scripts (e.g. Cyrillic, Chinese) get their own object ids
* (Flyor) Person names like `html` or `onlineCount` no longer overwrite the adapter's own states
* (Flyor) Alias: names are compared like object ids (`Jorg` finds `Jörg`), quick successive writes are stored together
* (Flyor) VIS widget: own attribute names and texts, so other widgets are not affected; existing widgets keep working
* (Flyor) Offline persons no longer keep old values (nickname, away, muted, online since)
* (Flyor) Clients kept because of custom settings (e.g. history) are set to `offline` when they leave
* (Flyor) The banner of a person is removed together with the UID; `info.connection` is set to false on stop
* (Flyor) A warning is logged if "Idle from" is greater than "Away from"

### 0.3.5 (2026-12-14)
* (Flyor) Fix: the banner datapoints of persons were deleted again at every start

### 0.3.4 (2026-12-14)
* (Flyor) Persons and clients whose object ids would differ only in case are no longer created twice (a warning is logged for persons)

### 0.3.3 (2026-12-14)
* (Flyor) Additional state `servers.<sID>.unreachable` (role `indicator.maintenance.unreach`)
* (Flyor) Objects of removed servers, persons or clients are kept if they have custom settings (e.g. history)
* (Flyor) The person table is stored with `updateConfig`
* (Flyor) VIS widget texts in all 11 languages
* (Flyor) German documentation moved to `doc/de`, `common.docs` added

### 0.3.2 (2026-12-13)
* (Flyor) Releases are published to npm automatically by GitHub Actions (trusted publishing)

### 0.3.1 (2026-12-13)
* (Flyor) VIS 1 widget renamed to "TeamSpeak Presence Banner", new preview image, banner selection as dropdown

### 0.3.0 (2026-12-13)
* (Flyor) Banner images of servers and persons: datapoints per size, preview in the settings, VIS 1 widget "TS Banner"

### 0.2.1 (2026-12-12)
* (Flyor) Server search: exact names and IP addresses work (TSViewer redirects them to the server page)
* (Flyor) Search results stay visible in a field; a unique hit is added to the server table

### 0.2.0 (2026-12-12)
* (Flyor) Server search in the settings
* (Flyor) Alias writable on online clients (creates / extends the person)
* (Flyor) HTML lists: group by channel, channel filter, hide away clients; new state `channels`
* (Flyor) More log output (info: servers, persons online/offline; debug: every client per round)

### 0.1.0 (2026-12-12)
* (Flyor) First version: TSViewer servers, persons with aliases, HTML and JSON lists

## License
MIT License

Copyright (c) 2026 Flyor <AskMe@Stonehiller.de>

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