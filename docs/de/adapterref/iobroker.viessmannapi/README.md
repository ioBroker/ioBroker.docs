---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.viessmannapi/README.md
title: ioBroker.viessmannapi
hash: V99iW0GEYGLYcJp53vEL/fjltPUW4JFlBMil/iMtt1A=
---
![Logo](../../../en/adapterref/iobroker.viessmannapi/admin/viessmannapi.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.viessmannapi.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.viessmannapi.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/viessmannapi-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/viessmannapi-stable.svg)
![Abhängigkeitsstatus](https://img.shields.io/david/TA2k/iobroker.viessmannapi.svg)
![NPM](https://nodei.co/npm/iobroker.viessmannapi.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/TA2k/ioBroker.viessmannapi/workflows/Test%20and%20Release/badge.svg)

# ioBroker.viessmannapi

## viessmannapi-Adapter für ioBroker

Adapter für Viessmannapi

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

**Eine Client-ID für die Viessmann-API ist erforderlich**
Besuchen Sie <https://app.developer.viessmann-climatesolutions.com/> und erstellen Sie eine Client-ID mit folgenden Optionen:

Name: iobroker

**Deaktivieren Sie Google reCAPTCHA**

URI: <http://localhost:4200/>

Kopieren Sie die Client-ID in die Adaptereinstellungen

**Die Außentemperatur finden Sie z. B. hier:
viessmannapi.0.XXXXX.0.features.heating.sensors.temperature.outside.properties.value.value**

**Fernbefehle sind verfügbar unter
viessmannapi.0.XXXXX.0.features.heating.dhw\.temperature.main.commands.setTargetTemperature.setValue**

**Kompatibilitätsliste**:
<https://documentation.viessmann.com/static/compatibility>

**Regler für Wand- oder Kompaktgeräte**

Vitotronic 200, Typ HO1, HO1A, HO1B, HO1D, HO2B, HO2C
Vitotronic 200 RF, Typ HO1C, HO1E

**Regler für Standkessel**

Vitotronic 200, Typ KO1B, KO2B, KW6, KW6A, KW6B, KW1, KW2, KW4, KW5
Vitotronic 300, Typ KW3

**Regler für Wärmepumpen und Hybridgeräte**

Vitotronic 200, Typ WO1A, WO1B, WO1C

**Regler für Festbrennstoffkessel**

Vitoligno 200-S mit Ecotronic (ab Softwareversion 2.03)
Vitoligno 250-S mit Ecotronic (ab Softwareversion 2.00)
Vitoligno 300-C mit Ecotronic (ab Softwareversion 2.12)
Vitoligno 300-P mit Vitotronic 200 FO1
Vitoligno 300-S mit Ecotronic (ab Softwareversion 2.04)

**Liste aller Datenpunkte:
<https://documentation.viessmann.com/static/iot/data-points>**

**Fragen zu fehlenden Datenpunkten richten Sie bitte direkt an Viessmann
<https://www.viessmann-community.com/t5/The-Viessmann-API/bd-p/dev-viessmann-api>**

Beispiele:

```
Supply temperature:
viessmannapi.0.XXXX.features.heating.circuits.0.sensors.temperature.supply.properties.value.value,

Number of burner starts:
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.starts.value

Operating hours
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.hours.value

Boiler temperature
viessmannapi.0.XXXXX.features.heating.boiler.sensors.temperature.main.properties.unit.value

Compressor active:		viessmannapi.0.xxx.0.features.heating.compressors.0.properties.active.value
Heating circuit pump active:	viessmannapi.0.xxx.0.features.heating.circuits.1.circulation.pump.properties.status.value
Hot water charging:		viessmannapi.0.xxx.0.features.heating.dhw.charging.properties.active.value
Heating mode:			viessmannapi.0.xxx.0.features.heating.circuits.1.operating.modes.active.properties.value.value
Heating program:		viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.active.properties.value.value
Temperature program normal:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.normal.properties.temperature.value
Temperature program reduced:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.reduced.properties.temperature.value
Hot water target temperature:	viessmannapi.0.xxx.0.features.heating.dhw.temperature.properties.value.value
Hot water actual temperature:	viessmannapi.0.xxx.0.features.heating.dhw.sensors.temperature.dhwCylinder.properties.value.value
Outside temperature sensor:	viessmannapi.0.xxx.0.features.heating.sensors.temperature.outside.properties.value.value
Statistics compressor starts:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.starts.value
Statistics compressor hours:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.hours.value
Temperature sensors of the heating circuits:   viessmannapi.0.xxxxxxx.0.features.heating.circuits.0.sensors.temperature.supply.properties.value.value

Primary circuit supply temperature:	viessmann.0.xxx.0.features.heating.primaryCircuit.sensors.temperature.supply.properties.value.value
Secondary circuit supply temperature:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.supply.properties.value.value
Secondary circuit return temperature:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.return.properties.value.value
?					viessmann.0.xxx.0.features.heating.sensors.temperature.return.properties.value.value

```

**Beispiel für das Einrichten eines Zeitplans:**

```
var standard = '{"mon":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"tue":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "wed":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"thu":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "fri":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"sat":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "sun":[{"start":"00:00","end":"24:00","mode":"standard","position":0}]}'

setState("viessmannapi.0.xxxxxxx.0.features.ventilation.schedule.commands.setSchedule.setValue", JSON.parse(standard));
```

## Datenpunkt-IDs, Installationen und Gateways

Die IDs der Geräte folgen einem von zwei Aufbauten, die auf der Seite "Polling" unter "Datenpunkt-IDs" gewählt werden:

- **IDs mit Gateway-Seriennummer**: `viessmannapi.0.<installation>.<gateway serial>.<device>`. Die IDs hängen nur von der Installations-ID und der Gateway-Seriennummer ab, sodass zwei Gateways, die jeweils ein Gerät `0` besitzen, nicht kollidieren, und weder die Reihenfolge noch die Anzahl der von der API zurückgegebenen Gateways diese IDs verändert.
- **Bisherige IDs**: `viessmannapi.0.<installation>.<device>`, wie in Version 2.6.2 und früher.
- **Automatisch** (Standard): Die Entscheidung wird einmalig beim ersten Start nach der Lieferung der Installationen durch die API getroffen (davor wird nichts angelegt) und anschließend in den Instanzeinstellungen gespeichert; der js-controller startet die Instanz nach dem Speichern einmal neu. Eine Instanz, die bereits Geräte unter `<installation>.<device>` oder Datenpunkte links davon unter `<installation>.<device>.features…` / `.general…` besitzt (etwa Zustände, die wegen ihrer Verlaufseinstellungen erhalten geblieben sind), behält die bisherigen IDs, eine neue Instanz verwendet die IDs mit Gateway-Seriennummer. Bestehende Installationen behalten daher nach dem Update ihre IDs, ohne dass etwas zu tun ist, und das spätere Löschen von Objekten ändert die IDs nicht. Das Log nennt bei jedem Start den verwendeten Aufbau (`Data point ids ...`). Können die Einstellungen nicht gespeichert werden, wird eine Warnung protokolliert und der Aufbau beim nächsten Start erneut ermittelt.

Um den Aufbau später zu ändern, wählen Sie ihn explizit aus. Beim Umschalten werden die Datenpunkte unter den neuen IDs angelegt; die alten Objekte bleiben bestehen, werden aber nicht mehr aktualisiert (löschen Sie sie manuell, passen Sie Skripte und Visualisierungen an). Eine Neuinstallation des Adapters beginnt wieder mit "Automatisch" und wählt ohne vorhandene Objekte die IDs mit Gateway-Seriennummer. Um die alten IDs zurückzubekommen, setzen Sie "Bisherige IDs" vor dem ersten Start.

Auf derselben Seite legen drei Listen fest, was der Adapter liest. Sie werden nur gefüllt, während die Instanz läuft und angemeldet ist: Speichern Sie zuerst die Zugangsdaten, lassen Sie den Adapter starten und wählen Sie erst dann aus.

- **Installationen**: leer = alle Installationen. Nicht ausgewählte Installationen werden weder abgefragt noch angelegt; ihre vorhandenen Datenpunkte bleiben unverändert.
- **Gateways**: leer = bei den IDs mit Gateway-Seriennummer alle Gateways, auch jene, die beim Adapterstart offline sind; bei den bisherigen IDs je Installation ein Gateway, und zwar das online befindliche Gateway an "Gateway-Nummer" (1 = erstes online befindliches Gateway, wie in 2.6.2). Andernfalls werden genau die ausgewählten Gateways gelesen, jeweils unter ihrer Seriennummer, und "Gateway-Nummer" wird nicht verwendet. Ein über die Seriennummer gelesenes Gateway, das beim Adapterstart offline ist, wird trotzdem gelesen (eine Infozeile im Log); seine Werte werden aktualisiert, sobald es antwortet, seine Fehler werden bis zur nächsten Antwort nur einmal protokolliert. Ein ausgewähltes Gateway, das nicht mehr existiert, wird übersprungen (eine Infozeile im Log); kein anderes Gateway rückt an seine Stelle.
- **Gateways, die ihre bisherigen Datenpunkte behalten** (nur bei bisherigen IDs): Ein ausgewähltes Gateway, das hier aufgeführt ist, behält seine Geräte unter `viessmannapi.0.<installation>.<device>`. Je Installation höchstens eines; sind mehrere aufgeführt, zählt das mit dem niedrigsten Wert `<installation>:<serial>` (eine Warnung nennt es). Solange es fehlt, werden diese IDs nicht aktualisiert, und kein anderes Gateway wird dorthin geschrieben.

Befehle (`setValue`) gehen an das Gateway, zu dem das Gerät gehört. Jedes gelesene Gerät verursacht pro Aktualisierung einen API-Aufruf (der kostenlose Tarif erlaubt 1450 Aufrufe pro Tag), daher kostet das Lesen aller Gateways einer Installation mehr Aufrufe als das Lesen eines einzelnen; die Geräte-Positivliste gilt für die Geräte aller Gateways. Übersteigen die regulären Aufrufe 1450 pro Tag, nennt eine Warnung beim Start die Anzahl der abgefragten Geräte, das Intervall und die Aufrufe pro Tag.

## Reduzieren Sie die Anzahl der Datenpunkte

Die Viessmann-API liefert sehr viele Datenpunkte. In den Instanzeinstellungen auf der Seite "Datenpunkte" können Sie deren Anzahl reduzieren.
Alle Optionen sind standardmäßig deaktiviert; ohne sie verhält sich der Adapter wie bisher. Die Pfade der verbleibenden Datenpunkte ändern sich nicht.

| Einstellung                                      | Wirkung                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nur diese Features (Positivliste)                | Nur die aufgelisteten Features werden angelegt und aktualisiert, z. B. `heating.dhw.*, heating.circuits.0.*`                                                                                                                                                                                                    |
| Nicht diese Features (Sperrliste)                | Die aufgelisteten Features werden nicht angelegt und nicht aktualisiert, z. B. `device.messages.*`                                                                                                                                                                                                              |
| Nur Werte und Befehle (keine Metadaten)          | Keine Datenpunkte für Metadaten: `feature`, `gatewayId`, `deviceId`, `apiVersion`, `isEnabled`, `isReady`, `uri` pro Feature, `type` pro Property, `name` und `params` pro Befehl. Werte (`properties`), `timestamp` und Befehle (`uri`, `isExecutable`, `setValue`) bleiben erhalten                           |
| Gateway-Ereignisse nicht abrufen                 | Der Ordner `events` wird nicht mehr abgerufen                                                                                                                                                                                                                                                                   |
| Gefilterte Datenpunkte beim Adapterstart löschen | Beim Start des Adapters werden die bestehenden Objekte gelöscht, die durch die obigen Einstellungen ausgeschlossen werden. Dies betrifft auch die Features von Geräten, die nicht in der Geräte-Positivliste stehen, sowie `events`. Objekte mit eigenen Einstellungen (z. B. Historie) werden niemals gelöscht |

Anmerkungen:

- In beiden Listen ist `*` nur am Ende erlaubt: `heating.dhw.*` trifft auf `heating.dhw` und alles darunter zu. Ohne `*` muss der Name exakt übereinstimmen.
- Ohne die Löschoption bleiben gefilterte Datenpunkte mit ihrem letzten Wert bestehen und werden nicht mehr aktualisiert.
- Wird eine Option wieder deaktiviert, legt der Adapter die Datenpunkte beim nächsten Start erneut an.

## Changelog
### **WORK IN PROGRESS**

- the adapter now requires admin 7.6.20 or newer.
- feat: new instances read all gateways with ids `<installation>.<gateway serial>.<device>`; existing instances keep `<installation>.<device>` (detected once and stored in the setting "Data point ids"); installations and gateways can be selected in the settings (#80, #53)
- feat: warning at start when the regular requests exceed 1450 per day
- fix: update intervals are limited to 1440 minutes; longer ones stopped the adapter at start
- fix: help texts of the installation and gateway selection are translated
- fix: empty objects in the API answer (e.g. `commands: {}`) no longer create empty channels; empty channels that already exist stay and can be deleted by hand (#132)

### 2.6.2 (2026-12-13)

- the adapter now requires Node.js 22 or newer, js-controller 6.0.11 or newer and admin 7.6.17 or newer.
- fix: errors while writing objects/states (e.g. a DB call failing, unexpected array elements) are logged with the state id and no longer crash the adapter
- fix: arrays of booleans create boolean states instead of empty channels
- fix: when an array in the API response gets shorter, becomes a single value or null, or has a null entry, the states it no longer has are set to null once instead of keeping old values
- fix: installations are fetched again on the next poll when the fetch at start failed, and the events are read then; an empty installation list is checked once an hour; info.connection is only true while installations are known (#103, #138)
- fix: a failed login is retried, at start and after a failed token refresh: temporary failures after 1, 2, 4 ... min up to hourly, logins rejected by Viessmann (wrong password, client not registered) hourly with one error line per streak; no polls while a login is pending; no token request without an authorization code (#45, #27)
- fix: with several installations, one without a gateway at gatewayIndex no longer stops the others; an invalid gatewayIndex falls back to the first gateway (#80)
- fix: after HTTP 429 all API requests pause until the limit resets; several commands in a row trigger one refresh (#138)
- fix: multi-parameter commands keep the value types of the JSON (true, "", "0815"); invalid JSON is no longer sent as {}
- fix: tokens and authorization code no longer appear in the debug log
- fix: API requests time out after 30 s; a request the API does not answer is one info line and is retried at the next poll, instead of error lines
- fix: installation and gateway states such as aggregatedStatus are refreshed about once an hour with the same ids as at start, unless the daily request budget is nearly used up (#51); devices read at start only are named in the log
- fix: one-time cleanup of disabled features keeps objects with history settings
- fix: no timers or requests are started after the adapter was stopped
- fix: commands are only sent to the Viessmann API host
- fix: setValue is acknowledged when the command was executed, never over a newer value
- fix: the refresh token is kept when a token refresh answer carries none; the token refresh interval falls back to 3500 s without a usable expires_in
- fix: a response with a single feature is now stored under the feature name and the filters apply to it; for devices that deliver exactly one feature the ids move (e.g. features.properties.value.value -> features.device.serial.properties.value.value), the old objects stay but are no longer updated (#141, #105)

### 2.6.1 (2026-12-12)

- fix: no warning on every poll when the API changes the shape of a value (#145, #146): `null` is no longer written into a channel created for a former object, a single value replaces such a channel by a state, a `common.type` that is missing or does not fit the value is corrected (`mixed` if it keeps changing)
- fix: numbers with 16-17 significant digits (e.g. `1566.1000000000001`) are no longer stored as strings
- fix: commands with a single object parameter (e.g. `setSchedule`) now send the JSON written to `setValue` as an object instead of a string; boolean parameters are no longer sent as 1/0

### 2.6.0 (2026-11-24)

- optional filters to reduce the number of objects: feature blocklist, skip metadata states, disable events, delete filtered objects
- new settings page (jsonConfig) with grouped options, help texts and tooltips

### 2.5.0 (2026-07-16)

- cleanup disabled features (e.g. unused RoomControl rooms) once and skip them server-side via skipDisabled

### 2.4.5 (2026-05-01)

- remove logbook from objects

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