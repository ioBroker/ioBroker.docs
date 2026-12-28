---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.electrolux-aeg/README.md
title: ioBroker.electrolux-aeg
hash: JHz9M6xTbLfOeVBLj7XUpbIkpekzAjOBiQuK/B3VvMo=
---
![Logo](../../../en/adapterref/iobroker.electrolux-aeg/admin/electrolux-aeg.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.electrolux-aeg.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.electrolux-aeg.svg)
![Anzahl der Installationen](https://iobroker.live/badges/electrolux-aeg-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/electrolux-aeg-stable.svg)
![NPM](https://nodei.co/npm/iobroker.electrolux-aeg.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/TA2k/ioBroker.electrolux-aeg/workflows/Test%20and%20Release/badge.svg)

# ioBroker.electrolux-aeg

## Electrolux-AEG-Adapter für ioBroker

Adapter für Electrolux und AEG

Unterstützte Geräte werden über die offiziellen vernetzten Gerätedienste [von Electrolux](https://www.electrolux.com/) und [AEG](https://www.aeg.com/) verwaltet.

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Login

1. Geben Sie die E-Mail-Adresse und das Passwort des Kontos ein, das Sie in der Electrolux- oder AEG-App verwenden.
2. Wählen Sie unter **„App-Name“** die App aus, zu der das Konto gehört. Ein Electrolux-Konto kann nicht angemeldet werden, wenn AEG ausgewählt ist, und umgekehrt.
3. Klicken Sie auf **„Anmeldung testen“** . Dadurch werden die Werte auf der Seite überprüft, ohne sie zu speichern. Anschließend wird angezeigt, ob E-Mail-Adresse oder Passwort falsch sind, der Kontodienst die Anmeldung aus einem anderen Grund abgelehnt hat oder keine Antwort erfolgte. Die Instanz muss ausgeführt werden, damit die Schaltfläche funktioniert.
4. Speichern. **Die Verbindungsanzeige** neben der Schaltfläche zeigt an, ob die Instanz verbunden ist.

Schlägt die Anmeldung beim Start fehl, gibt das Protokoll Hinweise zur Fehlersuche. Der Adapter versucht eine fehlgeschlagene Anmeldung nicht erneut; starten Sie die Instanz nach Behebung der Ursache neu.

## Kontrolle

electrolux-aeg.0.XXXX.remote

Ein Doppelbackofen hat die Schaltflächen je Garraum, zum Beispiel `remote.upperOven_START` und `remote.bottomOven_STOPRESET`.

## Einstellungen

electrolux-aeg.0.XXXX.control

Jede beschreibbare Fähigkeit, die das Gerät meldet, wird in diesem Kanal zu einem Datenpunkt: Auswahllisten für Fähigkeiten mit einer festen Liste von Werten, Schalter für Fähigkeiten mit EIN/AUS, Zahlen mit ihrem zulässigen Bereich und Schaltflächen für reine Auslöser. Fähigkeiten, die in einem Container verschachtelt sind, heißen `container_capability`, zum Beispiel `userSelections_analogTemperature`. Die Grenzwerte einer Ofentemperatur sowie die verfügbaren Werte, etwa die Temperaturen und Schleuderdrehzahlen einer Waschmaschine, richten sich nach dem gewählten Programm. `startTime` und `stopTime` werden in Sekunden angegeben und sind leer, solange keine Dauer eingestellt ist. Schreiben Sie `-1` oder einen leeren Wert (`null`), um einen Wert zu löschen. Beim Schreiben eines Datenpunkts wird die Änderung an das Gerät gesendet, und der Wert wird beim nächsten Update vom Gerät zurückgespiegelt.

Die meisten Geräte akzeptieren nur Befehle, einschließlich `remote.START` Nachdem die Fernstartfunktion am Gerät selbst aktiviert wurde, kann der Adapter diese nicht einschalten; er protokolliert eine Warnung, wenn das Gerät meldet, dass die Fernstartfunktion ausgeschaltet ist.

Manche Einstellungen werden von der Cloud für bestimmte Modelle abgelehnt. Der Schreibvorgang wird dann als Warnung protokolliert und der Status auf den gemeldeten Wert zurückgesetzt; verwenden `remote.CustomCommand` In diesem Fall eine Rohnutzlast senden.

## Status

electrolux-aeg.0.XXXX.status

## Live-Events

electrolux-aeg.0.XXXX.events

## Abgeleitete Zustände

Der Adapter berechnet einige Hilfszustände aus den Rohdaten, sodass Skripte dies nicht tun müssen. Sie befinden sich neben den Rohwerten unter `electrolux-aeg.0.XXXX.status`:

| Zustand         | Bedeutung                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `running`       | Ein Programm läuft gerade. `PAUSED`, `DELAYED_START`, `PREHEATING`, `RINSE_HOLD` und `WRINKLE_GUARD` gelten als laufend.                                                                                                                                                                                                                                                                                                    |
| `finishTime`    | Geschätztes Ende des laufenden Programms in Millisekunden seit der Epoche. Leer, wenn kein Programm läuft oder das Gerät keine verbleibende Zeit meldet - ein Backofen tut dies nur, wenn eine Garzeit am Gerät eingestellt ist; ein Küchentimer gelangt nicht in die Cloud. Bei einem verzögerten Start ist die Wartezeit enthalten. Wird nur neu geschrieben, wenn sich die Schätzung um mehr als eine Minute verschiebt. |
| `cycleFinished` | `true` für die einzelne Aktualisierung, in der ein Programm beendet wurde. Wird beim Wechsel auf `true` ausgelöst. Es ist nicht erkennbar, ob das Programm abgeschlossen oder von Hand abgebrochen wurde, da das Gerät beides gleich meldet. Verwenden Sie es daher nicht als Hinweis darauf, dass das Essen fertig ist.                                                                                                    |

Ein Doppelbackofen hat sie je Garraum, zum Beispiel `status.upperOven_running`.

## Systemzustand

Ab Admin 8.4.0 listet die Seite **Health** im Admin außerdem auf, was nur dieser Adapter kennt: Einstellungen, mit denen er nicht starten kann, eine Anmeldung, die die Cloud abgelehnt hat, oder eine Sitzung, die er nicht mehr akzeptiert (jeweils mit Hinweis, was zu tun ist), sowie jedes Gerät, das die Cloud als getrennt meldet. Ein Befund verschwindet, sobald das Problem behoben ist.

## Changelog

### 1.2.0 (2026-12-27)
- Fixed `status.finishTime` for a delayed start: it now includes the wait instead of only the duration of the program.
- Double ovens now have start and stop buttons as well as `running`, `finishTime` and `cycleFinished` for each cavity. The ice maker of a fridge can be switched on and off.
- Target temperatures in Fahrenheit now have the unit °F instead of °C.
- The minimum, maximum and step of an oven temperature now follow the selected program.
- Fixed the settings of washing machines and other appliances that describe them as a path, for example `control.userSelections_analogTemperature`: they are now sent in the form the cloud expects, together with the selected program, and show the value the appliance reports.
- `control.startTime` and `control.stopTime` can now be set to a number of seconds. They only offered the value for "not set" before; write `-1` or `null` to clear them.
- Values and commands an appliance marks as disabled are no longer offered. Their buttons, and settings that could not be sent, are removed on the first start.
- The values on offer, for example temperatures and spin speeds, now follow the selected program.
- The adapter now asks the cloud once more shortly after a program should have ended, so `status.cycleFinished` no longer waits for the next update when the cloud does not report the end.
- The live connection is now checked every five minutes and replaced when it no longer answers.

### 1.1.0 (2026-12-21)
- The page **Health** of admin 8.4.0 and later now shows settings the adapter cannot start with, a failed login or a session the cloud no longer accepts, and appliances that are not connected to the cloud.

### 1.0.1 (2026-12-07)
- A failed login now says what to check instead of "Login failed #1" or "Login failed #2": a wrong email or password or the wrong app, another account problem, or no answer from the account service, each with the restart that follows.
- Added a **Test login** button to the settings page. It checks email, password and the app with the values on the page before saving. The page also shows whether the instance is connected.
- Updated axios to 1.22.0 and ws to 8.23.1.

### 1.0.0 (2026-09-04)

- Breaking: WebSocket updates no longer create a second object tree. Values from `<appliance>.properties.*` now live under `<appliance>.status.*`, and the old tree is deleted on the first start. Update scripts, aliases, VIS and history settings.
- Breaking: `status.finishTime` is a number in milliseconds since the epoch instead of an ISO 8601 string, and `status.timeToEndMinutes` is gone - `status.properties.reported.timeToEnd` carries the remaining time in seconds with a role and a unit.
- Breaking: removed the `status.properties.metadata` tree and the empty `desired` / `metadataDesired` halves of the cloud shadow. The metadata timestamps froze after the first poll; instead every start now stamps the reported values with the moment the appliance changed them.
- Breaking: the enums of the capability document are one JSON list state instead of an empty channel per value, 140 objects on one oven. The empty channels of an older version are removed on the first start.
- Added the derived states `status.running`, `status.finishTime` and `status.cycleFinished`.
- Added a `control` channel with a writable state for every writable capability, so settings no longer have to be sent as a hand written `remote.CustomCommand` payload.
- Well known reported values now carry a role and a unit, so the type detector, VIS and the history adapters can use them.
- The session is kept in the instance data directory and reused after a restart, so a restart no longer needs a new login. The file holds the tokens only, with owner only permissions.
- WebSocket pushes now update the status tree with every derived and control state, not only the `events` channel, and an upgrade the cloud rejects with a 403 refreshes the access token instead of retrying with the dead one. Connect, close and reconnect moved to `debug`, the cloud drops an idle connection every ten minutes.
- Buttons below `remote` are released after the press, `Refresh` in particular stayed pressed for good. Control states the appliance does not report, such as `targetFoodProbeTemperatureC` without a probe, are initialized as empty.
- The network interface commands never become control states - one of them unregisters the appliance from the account - and a command is logged with a warning when the appliance reports remote control as switched off.
- Failures no longer take credentials or the instance with them: a failed request logs neither the Authorization header nor the password, an answer that does not carry what the next step reads is reported instead of ending in a TypeError, the update interval and the appliance brand are validated, and an error while a WebSocket message or a state change is processed is logged instead of ending the adapter process.
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

### 0.0.14 (2026-08-06)

- Button states (`remote.Refresh`, `remote.START`, `remote.STOPRESET`) are now write-only (`read: false`) as required by the ioBroker state role specification.
- Sanitize remote command names coming from the cloud API before using them as object IDs; the raw command name is still sent to the API.
- Redact WebSocket debug logs instead of logging the raw payload.
- Await the logout request during unload and give it a shorter timeout than regular requests.
- Update axios to 1.19.0.

Older changes are documented in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2023-2026 TA2k <tombox2020@gmail.com>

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