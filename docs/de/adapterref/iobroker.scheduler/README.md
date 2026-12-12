---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.scheduler/README.md
title: ioBroker Scheduler Adapter
hash: Nglcpm9lm7eUBrVZnmX9QCrhor7k/UPkZJeIfWd6Ivo=
---
![Logo](../../../en/adapterref/iobroker.scheduler/admin/scheduler.png)

![Anzahl der Installationen](https://iobroker.live/badges/scheduler-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.scheduler.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.scheduler.svg)
![NPM](https://nodei.co/npm/iobroker.scheduler.png?downloads=true)

# ioBroker Scheduler-Adapter

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Code-Fehler automatisch an die Entwickler zu melden.**
Weitere Details und Informationen zum Deaktivieren der Fehlermeldung finden Sie in der
[Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!
Die Sentry-Meldung wird ab js-controller 3.0 verwendet.

Dieser Adapter dient dazu, Geräte nach einem Zeitplan zu steuern, zum Beispiel die Heizungs- oder Bewässerungssteuerung.

Sie können Profile mit unterschiedlicher Priorität erstellen: normal (z. B. Werktage), hoch (z. B. Wochenenden) und höchste (z. B. für Feiertage).
Das Profil mit der höheren Priorität überschreibt die anderen Profile.

Für jedes Profil wird die Variable „active“ erstellt.
Der Benutzer kann jedoch eine eigene Aktivierungsvariable auswählen, z. B. um Feiertage zu steuern.

Der Benutzer sollte Geräte zu einem Profil hinzufügen. Alle Geräte im Profil werden dann auf denselben Wert gesetzt.

Dieser Adapter verfügt über ein vis2-Widget.

![Screenshot](../../../en/adapterref/iobroker.scheduler/img/scheduler.png)

Zwei Widgets in einer dunklen vis-2-Ansicht: der Sollwert der Heizung und die Position der Rollläden am Wochenende.
Jeder Balken steht für eine Stunde und wird per Ziehen eingestellt. Rechts werden die Wochentage und Feiertage des Profils ausgewählt.

![vis-2-Widget, dunkles Design](../../../en/adapterref/iobroker.scheduler/img/vis2-widget-dark.png)

## Profiltypen und Datenpunkte

Der Typ des Profils bestimmt, welche Datenpunkte ihm hinzugefügt werden können und welcher Wert in sie geschrieben wird.

| Typ                              | Erforderlicher Datenpunkt         | Geschriebener Wert                                                                               |
| -------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| Prozent                          | `number` mit `min` und `max`      | Der Wert wird linear zwischen `min` und `max` skaliert: `min + round((max - min) * value / 100)` |
| Prozent                          | Einheit `%`                       | Der Wert 0-100 unverändert                                                                       |
| Temperatur                       | `number`                          | Der Wert unverändert                                                                             |
| Ein/Aus                          | `boolean`                         | `true` oder `false`                                                                              |
| Brauch                           | `number`                          | Der Wert unverändert                                                                             |
| Benutzerdefiniert mit Werteliste | `number`, `string` oder `boolean` | Der Wert des gewählten Eintrags, umgewandelt in den Typ des Datenpunkts                          |

Datenpunkte mit `common.type` `mixed` werden für alle Typen akzeptiert.
Der Dialog zur Auswahl der Datenpunkte bietet nur Datenpunkte an, die zum Typ des Profils passen.
Setzen Sie den `common.type` eines Datenpunkts nicht auf `custom`: Dies ist kein gültiger ioBroker-Typ, verwenden Sie stattdessen `number`.

## Werte: eigener Bereich und Werteliste

Profile der Typen Temperatur und Benutzerdefiniert haben die Karte **Werte**:

- **Eigener Bereich** (Min, Max, Schritt): ersetzt den Bereich der Balken, der sonst aus `min`/`max` des
  ersten Datenpunkts übernommen wird (bei Benutzerdefiniert auch aus dessen `states`) oder bei Temperatur 0-28° und bei Benutzerdefiniert 0-100 beträgt.
  Z. B. 30-60° für Warmwasser. Leere Felder behalten den automatischen Wert.
- **Werteliste** (nur Benutzerdefiniert): Die Balken wählen statt einer Zahl einen der Einträge. Jeder Eintrag hat eine Bezeichnung und
  entweder einen festen Wert oder einen Datenpunkt:
  - Ein fester Wert wird als Text geschrieben und in den Typ des Datenpunkts umgewandelt: eine Zahl für `number`,
    `true` für `true`/`1`/`on` und `false` sonst für `boolean`, der Text für `string`.
    Z. B. `"on"`/`"off"` für ein Gerät, das Text erwartet, oder die Stufen 0-3 einer Lüftung.
  - Ein Datenpunkt: Dessen aktueller Wert wird geschrieben, z. B. eine Komfort- und eine Spar-Temperatur, die in vis geändert werden.
    Ändert sich der Datenpunkt, während sein Eintrag aktiv ist, wird der neue Wert sofort geschrieben.

Das vis-2-Widget und die Web-Komponente zeigen die Bezeichnungen der Werteliste an den Balken an.

## Webkomponenten

Der Adapter stellt die Profilansicht zusätzlich als Web-Komponente bereit (`common.webComponents`, `@iobroker/web-components`), damit
Aura, `ioBroker.devices`, admin und jeder andere Host sie anzeigen können. vis-2 zeigt weiterhin sein eigenes Widget.

| Etikett                 | Shows                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------- |
| `iob-scheduler-profile` | Ein Profil: ein Balken pro Tagesintervall, die Wochentage und das Feiertags-Kennzeichen |

Einstellungen:

- **Profil** - ein Datenpunkt des Profils, z. B. `scheduler.0.Heating.Living room_active`; die Instanz wird aus der ID ermittelt
- **Titel** - wird über dem Profil angezeigt, bei leerem Feld nichts
- **Nur lesen**
- **Wochentage ausblenden**

Ziehen Sie einen Balken nach oben oder unten, um seinen Wert festzulegen, oder über mehrere Balken, um alle zu setzen. Tippen Sie auf die Zeit unter einem Balken, um ihn auszuwählen:
Eine Änderung wirkt dann auf alle ausgewählten Intervalle. Ein/Aus-Intervalle schalten Sie mit einem Tippen um.

Eine Web-Komponente darf keine Objekte schreiben. Daher sendet sie ihre Änderungen per Nachricht `setProfile`
(`{ id, intervals?, dow?, holiday? }`) an die Instanz, die sie im Auftrag des Benutzers der
Verbindung in das Instanzobjekt schreibt. Dafür muss die Instanz laufen. Nach jeder Änderung wird sie neu gestartet, so wie nach dem Speichern der Einstellungen in admin.

## Nachrichten für Skripte und KI-Agenten

Die Nachricht `help` (`sendTo('scheduler.0', 'help', {}, result => ...)`) liefert eine Beschreibung der Profile, ihrer
Datenpunkte und die Nachricht `setProfile`, verfasst für KI-Agenten (z. B. pi-agent) und Skriptautoren. Die Antwort
`{ help, commands }` listet außerdem alle Befehle auf, jeweils mit `write: true`, wenn sie etwas ändern.

admin fragt jede Instanz mit der Nachricht `getStateUsages` ab, welche Datenpunkte ihre Profile verwenden (Datenpunkte, Aktivierungsdatenpunkte, Werte­listen und der Feiertags-Datenpunkt), und zeigt dies im Objektbrowser an.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 2.3.1 (2026-12-11)
* (@GermanBluefox) Added: admin shows which profiles use a state (message `getStateUsages`); its link opens the profile in the settings

### 2.3.0 (2026-11-19)
* (@GermanBluefox) Added the message "help": a description of the profiles and of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 2.2.0 (2026-11-12)
* (@GermanBluefox) The adapter declares the versions it needs: js-controller 6.0.11 and admin 7.6.20 or newer. It cannot be installed from GitHub, because the build is not part of the repository
* (@GermanBluefox) Fixed profiles of type Custom: the adapter rejected the data points accepted by admin and did not write the value. Documented which data points every profile type needs (#448)
* (@GermanBluefox) The configuration explains itself: a help dialog (question mark above the bars) describes profiles, intervals, days, holidays, priority, types, activation state and the advanced options. The type, the priority, the activation state and the advanced options show a short hint, and a data point of the wrong type tells which data point the profile type needs
* (@GermanBluefox) The configuration is animated: folders open and close, the menu symbol turns into an arrow, the trash can opens its lid, the clock of a profile turns on hover, new data points pop in, the days of week bounce and the line of the current time breathes. No animation runs if the system asks for less motion
* (@GermanBluefox) Fixed: the values of a profile changed every time the configuration was opened, if the first data point has its own `min`/`max` (#309)
* (@GermanBluefox) Temperature and Custom profiles can have their own range of the bars, e.g. 30-60° for hot water (#308)
* (@GermanBluefox) Custom profiles can have a value list: the bars choose an entry, which writes a fixed value (also text like `"on"`/`"off"`) or the value of a state, e.g. a comfort temperature changed in vis (#268, #181, #33)
* (@GermanBluefox) Added the Ukrainian title and description, the Sentry notice and the dependabot entries of all frontend packages

### 2.1.1 (2026-11-09)
* (@GermanBluefox) Web component: the holiday button shows its whole name, and decimal values follow the number format of the system

### 2.1.0 (2026-11-08)
* (@GermanBluefox) Added the web component `iob-scheduler-profile` for Aura and other hosts (`common.webComponents`); it saves its changes through the new message `setProfile`

## License
The MIT License (MIT)

Copyright (c) 2021-2026 bluefox <dogafox@gmail.com>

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