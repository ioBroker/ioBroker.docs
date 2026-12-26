---
BADGE-Number of Installations: https://iobroker.live/badges/ical-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ical.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.ical/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/ical/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ical.svg
---
![Logo](ical.png)
# ioBroker iCal-Adapter

Der Adapter liest deine Kalender (zum Beispiel von Google, Apple, Outlook oder Nextcloud) und macht zwei Dinge daraus:

- **Termine anzeigen:** Listen der nächsten Termine für die Visualisierung und für Skripte
- **Mit Terminen schalten:** Datenpunkte, die `true` sind, solange ein bestimmter Termin läuft, zum Beispiel „Urlaub“

Der Adapter liest nur. Er kann keine Termine anlegen oder ändern.

## Schnellstart

1. Die Adresse deines Kalenders kopieren, siehe [Adresse des Kalenders finden](#adresse-des-kalenders-finden).
2. In den Einstellungen des Adapters im Reiter **Kalender** eine Zeile hinzufügen und die Adresse in „Kalender URL oder Dateiname“ eintragen. Benutzername und Passwort sind nur nötig, wenn der Kalender eine Anmeldung verlangt. Den Beispiel-Kalender `http://11111.ics` löschen.
3. Speichern. Nach kurzer Zeit stehen die Termine unter `ical.0.data`, und `ical.0.info.connection` ist `true`.

## Adresse des Kalenders finden

Der Adapter braucht einen Link, der eine Kalenderdatei im Format „iCal“ (`.ics`) liefert. Der Link zur normalen Kalenderansicht im Browser funktioniert nicht.

> **Diese Adressen sind geheim:** Wer den Link kennt, kann deine Termine lesen. Der Link kann auch im Log von ioBroker stehen. Mache ihn unkenntlich, bevor du ein Log weitergibst.

### Google Kalender
1. [Google Kalender](https://calendar.google.com) am Computer öffnen und über das Zahnrad die **Einstellungen** aufrufen.
2. Links unter „Einstellungen für meine Kalender“ den Kalender auswählen und auf **Kalender integrieren** klicken.
3. Den Link unter **Privatadresse im iCal-Format** kopieren. Benutzername und Passwort bleiben im Adapter leer.

Fehlt die Privatadresse bei einem Firmen- oder Schulkonto, hat der Administrator die Freigabe gesperrt.

### Apple iCloud
1. Auf [icloud.com/calendar](https://www.icloud.com/calendar) in der Seitenleiste die Kalenderinformationen des Kalenders öffnen.
2. **Öffentlicher Kalender** einschalten und den Link kopieren.

Der Link beginnt mit `webcal://` und kann unverändert eingetragen werden. Am besten einen eigenen Kalender für ioBroker anlegen, denn jeder mit dem Link kann alle Termine dieses Kalenders lesen.

### Outlook.com und Microsoft 365
1. Outlook im Browser öffnen und in den **Einstellungen** unter **Kalender** den Punkt **Freigegebene Kalender** wählen.
2. Unter **Kalender veröffentlichen** den Kalender und die sichtbaren Details auswählen und auf **Veröffentlichen** klicken.
3. Den **ICS**-Link kopieren, nicht den HTML-Link.

In Firmen kann der Administrator diese Funktion gesperrt haben.

### Nextcloud
1. In der App „Kalender“ neben dem Kalender auf den Stift (**Kalender bearbeiten**) klicken.
2. Mit der rechten Maustaste auf **Exportieren** klicken und den Link kopieren. Er sieht so aus: `https://<DOMAIN>/remote.php/dav/calendars/<BENUTZER>/<KALENDER>/?export`. Wichtig ist das `?export` am Ende.
3. Im Adapter zusätzlich Benutzername und Passwort eintragen. Am besten in Nextcloud unter „Einstellungen“ → „Sicherheit“ ein eigenes App-Passwort erstellen. Bei aktiver Zwei-Faktor-Anmeldung ist das Pflicht.

### ownCloud
Der Link ist aufgebaut wie bei Nextcloud: `https://<DOMAIN>/remote.php/dav/calendars/<BENUTZER>/<KALENDER>?export`. Benutzername und Passwort werden ebenfalls benötigt.

### Baïkal
An die Adresse des Kalenders `?export&accept=ical` anhängen, also zum Beispiel `https://<SERVER>/baikal/cal.php/calendars/<BENUTZER>/<KALENDER>?export&accept=ical`. Klappt die Anmeldung nicht, in Baïkal unter „Settings“ den „WebDAV authentication type“ von `DIGEST` auf `BASIC` stellen.

### Lokale Datei
Statt einer Adresse geht auch der vollständige Pfad einer `.ics`-Datei, zum Beispiel `/opt/iobroker/kalender.ics`. Die Datei muss auf dem Rechner liegen, auf dem der Adapter läuft (bei Docker im Container). Alternativ die Datei im Admin unter **Dateien** in den Ordner `ical.0` hochladen und nur den Dateinamen eintragen, zum Beispiel `kalender.ics`.

## Einstellungen

### Optionen
| Einstellung | Bedeutung |
|---|---|
| Abrufintervall | So oft werden die Kalender heruntergeladen, siehe [Wann werden die Kalender gelesen?](#wann-werden-die-kalender-gelesen) |
| Tagesvorschau | So viele Tage im Voraus werden Termine angezeigt und ausgewertet. `0` = nur heute |
| Vergangene Tage | So viele Tage bleiben vergangene Termine sichtbar. `0` = ein Termin verschwindet, sobald er vorbei ist |
| Groß-/Kleinschreibung bei Ereignis-Suche ignorieren | „urlaub“ findet auch „Urlaub“ |
| Exakte Übereinstimmung für die Ereignissuche | Der Titel des Termins muss genau dem Namen des Ereignisses entsprechen. Sonst reicht es, wenn der Name im Titel vorkommt |

### HTML Einstellungen
Hier wird festgelegt, wie die Termine in `data.html`, `data.text` und im Feld `date` von `data.table` aussehen.

| Einstellung | Bedeutung |
|---|---|
| Sprache | Sprache für Texte wie „Heute“ oder „Morgen“ |
| Ersetze 00:00 mit | Text, der bei ganztägigen Terminen anstelle der Uhrzeit steht, zum Beispiel „ganztägig“. Mit einem Leerzeichen entfällt die Uhrzeit |
| Standardfarben für HTML | Farbe für alle Termine, die keine andere Farbe bekommen |
| Datumsangaben mit führender '0' | `03.01.` statt `3.1.` |
| Ersetze Datum mit Worten | „Heute“ oder „Morgen“ statt des Datums. Laufende Termine zeigen die Restzeit |
| Benutze Farben für HTML | Termine von heute sind rot, von morgen orange, von übermorgen gelb |
| Jeder Kalender hat eine eigene Farbe | Der Titel bekommt die Farbe des Kalenders. Wirkt nur zusammen mit „Benutze Farben für HTML“ |
| Start- und Endzeit verbergen | Alle Termine gelten als ganztägig. **Achtung:** Das gilt auch für die Ereignisse, `now` ist dann den ganzen Tag `true` |
| Jahr verbergen | `03.01.` statt `03.01.2027` |
| Pfeil für gestartete Ereignisse hinzufügen | Laufende Termine zeigen einen Pfeil und ihr Ende. Wirkt nur ohne „Ersetze Datum mit Worten“ |
| Ereignisfarbe als Box verwenden, falls verfügbar | Ein farbiges Kästchen vor jedem Termin, in der Farbe des Termins oder des Kalenders |

### Kalender
| Spalte | Bedeutung |
|---|---|
| Name | Frei wählbar, erscheint in `data.table` und in den CSS-Klassen |
| Kalender URL oder Dateiname | Siehe [Adresse des Kalenders finden](#adresse-des-kalenders-finden) |
| Benutzername, Passwort | Nur, wenn der Kalender eine Anmeldung verlangt |
| SSL-Fehler ignorieren | Nur für eigene Server mit selbst erstelltem Zertifikat |
| Farbe | Siehe „Jeder Kalender hat eine eigene Farbe“ |
| Filter | Termine ausblenden, siehe [Filter](#filter) |

„Benutzerdefinierter User-Agent“ wird nur gebraucht, wenn ein Server den Adapter abweist, einen Browser aber nicht.

### Ereignisse
Siehe [Mit Terminen schalten](#mit-terminen-schalten).

## Datenpunkte

| Datenpunkt | Inhalt |
|---|---|
| `data.html` | Liste der Termine für die Visualisierung. In VIS mit dem Widget „String (unescaped)“ anzeigen |
| `data.text` | Liste der Termine als einfacher Text, eine Zeile je Termin mit Ort |
| `data.table` | Liste der Termine als JSON für Tabellen-Widgets und Skripte |
| `data.count`, `data.countTomorrow`, `data.countYesterday` | Anzahl der Termine von heute, morgen und gestern |
| `events.*` | Zustand der eingerichteten Ereignisse |
| `info.connection` | `true`, wenn alle Kalender gelesen werden konnten |
| `control.refresh` | Taste, um die Kalender sofort neu einzulesen |

Die wichtigsten Felder in `data.table`:

| Feld | Inhalt |
|---|---|
| `date` | Datum und Uhrzeit, so wie in den Einstellungen festgelegt |
| `event` | Titel |
| `location` | Ort |
| `_section` | Beschreibung |
| `_date`, `_end` | Beginn und Ende (Weltzeit) |
| `_allDay` | `true` bei ganztägigen Terminen |
| `_calName`, `_calColor` | Name und Farbe des Kalenders |

Beispiel für den JavaScript-Adapter, das den nächsten Termin ausgibt:

```javascript
const events = JSON.parse(getState('ical.0.data.table').val);
const next = events.find(event => new Date(event._date) > new Date());
if (next) {
    log(`${next.event}, ${formatDate(new Date(next._date), 'DD.MM. hh:mm')}, Ort: ${next.location}`);
}
```

## Mit Terminen schalten

Im Reiter **Ereignisse** legst du fest, auf welche Termine ioBroker achten soll. Der Adapter sucht den Namen im Titel aller Termine. Das Ereignis „Urlaub“ findet also auch den Termin „Urlaub Eltern“. Wer das nicht möchte, schaltet „Exakte Übereinstimmung für die Ereignissuche“ ein.

Für jedes Ereignis gibt es diese Datenpunkte:

| Datenpunkt | `true`, wenn |
|---|---|
| `events.0.now.Urlaub` | der Termin gerade läuft |
| `events.0.later.Urlaub` | der Termin heute noch beginnt |
| `events.0.today.Urlaub` | der Termin heute stattfindet und noch nicht vorbei ist. Ist „Vergangene Tage“ größer als 0, bleibt er bis Mitternacht `true` |
| `events.1.Urlaub` | der Termin morgen stattfindet |
| `events.2.Urlaub` und weitere | der Termin in 2 Tagen stattfindet, bis zum Ende der Tagesvorschau |

Leerzeichen und einige Sonderzeichen im Namen fallen im Datenpunkt weg.

| Spalte | Bedeutung |
|---|---|
| Name | Text, der im Titel gesucht wird |
| Aktiv | Nur aktive Ereignisse werden ausgewertet |
| Set ID | Optional: ein eigener Datenpunkt, der zu Beginn und Ende des Termins geschrieben wird |
| EIN, AUS | Werte, die zu Beginn und am Ende in diesen Datenpunkt geschrieben werden, zum Beispiel `true` und `false` oder `21` und `18`. Bitte beide ausfüllen |
| Set Ack | Aus: Der Wert ist ein Befehl und schaltet zum Beispiel eine Lampe. Ein: Der Wert wird nur als Status eingetragen |
| Anzeigen | Aus: Der Termin wird nur ausgewertet und erscheint nicht in den Listen |

**Beispiel:** Die Heizung soll im Urlaub auf 17 °C stehen und danach wieder auf 21 °C. Name `Urlaub`, Aktiv ein, bei „Set ID“ die Solltemperatur auswählen, EIN `17`, AUS `21`, Set Ack aus.

## Wann werden die Kalender gelesen?
Der Adapter läuft dauerhaft. Er lädt die Kalender nach dem Start und danach im eingestellten **Abrufintervall** (5 bis 1440 Minuten, Standard 30). Es gibt keine festen Uhrzeiten, und eine kleine zufällige Verzögerung kommt hinzu. So fragen nicht alle Installationen die Kalender-Server gleichzeitig ab. Kann ein Kalender nicht gelesen werden, nutzt der Adapter die zuletzt bekannten Termine und versucht es spätestens nach etwa 30 Minuten erneut.

Die Ereignisse hängen nicht von diesem Intervall ab: `events.*` und `data.*` ändern sich genau zu Beginn und Ende eines Termins und um Mitternacht. Ein kurzes Intervall ist nur nötig, wenn Änderungen im Kalender schnell bemerkt werden sollen.

**Update von Version 1.23 oder älter:** Der bisherige Zeitplan der Instanz wird in ein Abrufintervall mit gleich vielen Abrufen pro Tag umgerechnet (mindestens alle 24 Stunden, höchstens alle 5 Minuten). Bitte den Wert in den Einstellungen prüfen. Wer zu einer älteren Version zurückkehrt, muss im Objekt `system.adapter.ical.0` den Modus wieder auf `schedule` stellen.

## Filter
Mit dem Filter eines Kalenders lassen sich Termine ausblenden. Sie fehlen dann in den Listen und schalten auch keine Ereignisse.

Mehrere Begriffe werden mit Semikolon getrennt. Ein Termin wird ausgeblendet, wenn einer davon in Titel, Beschreibung oder Ort vorkommt. Groß- und Kleinschreibung wird beachtet.

| Filter | Blendet aus |
|---|---|
| `Müll;Training` | alle Termine, in denen „Müll“ oder „Training“ vorkommt |
| `SUMMARY:Müll` | Termine, deren Titel mit „Müll“ beginnt |
| `LOCATION:Büro` | Termine, deren Ort mit „Büro“ beginnt |
| `DESCRIPTION:privat` | Termine, deren Beschreibung mit „privat“ beginnt |

Nach dem Doppelpunkt darf kein Leerzeichen stehen. Zeichen wie `.` `?` `*` `+` `(` `)` haben eine besondere Bedeutung, `/` ist nicht erlaubt.

**Für Fortgeschrittene:** Mit „Filter als regulärer Ausdruck“ wird ein vollständiger Ausdruck wie `/müll|training/i` eingetragen. Geprüft wird dieser Text:

```
SUMMARY:Titel
DESCRIPTION:Beschreibung
LOCATION:Ort
```

So bleiben nur Termine an einem bestimmten Ort übrig: `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!MeinOrt).*)$/`. Für zwei Orte: `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!((Zuhause)|(Büro))).*)$/`.

## Aussehen mit CSS anpassen
Wer die Liste aus `data.html` anders gestalten möchte, kann in VIS eigene CSS-Regeln hinterlegen. Jeder Termin besteht aus zwei Teilen. Die Klasse ohne `2` gehört zu Datum und Uhrzeit, die Klasse mit `2` zum Titel.

| Klasse | Termin |
|---|---|
| `icalWarn`, `icalWarn2` | beginnt heute, läuft bereits oder ist vorbei |
| `icalPreWarn`, `icalPreWarn2` | beginnt morgen |
| `icalPrePreWarn`, `icalPrePreWarn2` | beginnt übermorgen |
| `icalNormal`, `icalNormal2` | beginnt später |
| `iCal-<Kalendername>`, `iCal-<Kalendername>2` | gehört zu diesem Kalender. Das erste Leerzeichen im Namen wird durch `_` ersetzt |

Die ersten drei Zeilen gelten nur, wenn „Benutze Farben für HTML“ eingeschaltet ist. Sonst hat bei allen Terminen das Datum die Klasse `icalNormal`, und der Titel hat keine eigene Klasse.

Beispiel: Datum der heutigen Termine in Blau statt Rot, Titel der Termine aus dem Kalender „Google“ in Weiß:

```css
.icalWarn {
    color: blue;
}
.iCal-Google2 {
    color: white;
}
```

## Hilfe bei Problemen

- **`info.connection` ist `false` oder es fehlen alle Termine:** Im Log von ioBroker steht der Grund. Öffne die Adresse testweise im Browser. Es muss eine Datei heruntergeladen werden, die mit `BEGIN:VCALENDAR` beginnt.
- **Fehler 401 im Log:** Benutzername oder Passwort stimmen nicht.
- **Fehler 404 im Log:** Die Adresse stimmt nicht mehr, zum Beispiel weil sie beim Anbieter zurückgesetzt wurde.
- **Die Uhrzeiten sind um ein oder zwei Stunden verschoben:** Die Zeitzone des Rechners prüfen, auf dem ioBroker läuft. Bei Docker die Variable `TZ` setzen, zum Beispiel `Europe/Berlin`.
- **Ein Termin fehlt:** Liegt er innerhalb der Tagesvorschau? Blendet ihn der Filter aus? Passt er zu einem Ereignis, bei dem „Anzeigen“ ausgeschaltet ist?
- **Ein geänderter Termin erscheint nicht:** Mit `control.refresh` neu einlesen. Manche Anbieter liefern Änderungen erst nach einiger Zeit aus.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.24.2 (2026-12-26)
* (Schimi1983) Rewrote the documentation, it still described options that no longer exist (#753)
* (Schimi1983) A single date of a series is also shown if it was moved from a day outside of the displayed period (#987)

### 1.24.1 (2026-12-26)
* (GermanBluefox) `control.refresh` is no longer ignored if the calendars are being read at this moment

### 1.24.0 (2026-12-26)
* (Schimi1983) The first date of a recurring series is always shown, even if the recurrence rule does not return it
* (Schimi1983) The adapter runs permanently now (mode `daemon` instead of `schedule`): event states and `data.*` change exactly when an event starts or ends and at midnight
* (Schimi1983) The calendars are downloaded in a configurable interval instead of at fixed times. The schedule of existing instances is converted automatically during the first start
* (Schimi1983) Added `control.refresh` to read the calendars immediately and `info.connection`
* (Schimi1983) States are only written if their value has changed

### 1.23.0 (2026-12-26)
* (GermanBluefox) The adapter was converted to TypeScript. It must be built before it runs, so it can only be installed from npm and no longer directly from GitHub
* (GermanBluefox) Events that last several days show the number of days (e.g. "+2") on the last days of a month too
* (GermanBluefox) Locations from Outlook are shown in data.text as text and no longer as "[object Object]"
* (GermanBluefox) A changed date of a recurring event is no longer mixed up with another changed date of the same series
* (GermanBluefox) User events with "ical" in the name (e.g. "Medical check") are no longer created again with every start

### 1.22.1 (2026-12-26)
* (Schimi1983) The start of a recurring series is available again in data.table (`_object.rrule.origOptions.dtstart`), it was missing since the update of node-ical (#869)
* (Schimi1983) Fixed translations of the remaining time of running events: correct Russian plural forms, Italian/French/Spanish no longer use "left" as a direction, Portuguese texts added
* (Schimi1983) Fixed Russian texts for "in 3-6 days" (were one day off) and "four weeks left"
* (Schimi1983) Polish can be selected as language for the HTML output

## License

The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2014-2025, bluefox <dogafox@gmail.com>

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