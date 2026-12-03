---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.viessmannapi/README.md
title: ioBroker.viessmannapi
hash: zUgyombmh6Knnhnn/cMhO6ymeDNy9LeMvWAZpxdNYjI=
---
![Logo](../../../en/adapterref/iobroker.viessmannapi/admin/viessmannapi.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.viessmannapi.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.viessmannapi.svg)
![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/viessmannapi-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/viessmannapi-stable.svg)
![Abhängigkeitsstatus](https://img.shields.io/david/TA2k/iobroker.viessmannapi.svg)
![NPM](https://nodei.co/npm/iobroker.viessmannapi.png?downloads=true)
![Testen und Release](https://github.com/TA2k/ioBroker.viessmannapi/workflows/Test%20and%20Release/badge.svg)

# ioBroker.viessmannapi

## viessmannapi-Adapter für ioBroker

Adapter für Viessmannapi

**Man benötigt eine ClientID von der Viessmann API** <https://app.developer.viessmann-climatesolutions.com/> besuchen und eine Client ID mit diesen Optionen erstellen:

Name: iobroker

**Google reCAPTCHA deaktivieren**

URI: <http://localhost:4200/>

Die Client-ID in die Einstellungen kopieren

**Außentemperatur findet sich zB hier: viessmannapi.0.XXXXX.0.features.heating.sensors.temperature.outside.properties.value.value**

**Remote-Befehle sind möglich unter viessmannapi.0.XXXXX.0.features.heating.dhw\.temperature.main.commands.setTargetTemperature.setValue**

**Kompatibilitätsliste** : <https://documentation.viessmann.com/static/compatibility>

**Regelungen für Wand- oder Kompaktgeräte**

Vitotronic 200, Typ HO1, HO1A, HO1B, HO1D, HO2B, HO2C Vitotronic 200 RF, Typ HO1C, HO1E

**Regelungen für bodenstehende Heizkessel**

Vitotronic 200, Typ KO1B, KO2B, KW6, KW6A, KW6B, KW1, KW2, KW4, KW5 Vitotronic 300, Typ KW3

**Regelungen für Wärmepumpen und Hybridgeräte**

Vitotronic 200, Typ WO1A, WO1B, WO1C

**Regelungen für Festbrennstoffkessel**

Vitoligno 200-S mit Ecotronic (ab Softwarestand 2.03) Vitoligno 250-S mit Ecotronic (ab Softwarestand 2.00) Vitoligno 300-C mit Ecotronic (ab Softwarestand 2.12) Vitoligno 300-P mit Vitotronic 200 FO1 Vitoligno 300-S mit Ecotronic (ab Softwarestand 2.04)

**Liste aller Datenpunkte: <https://documentation.viessmann.com/static/iot/data-points>**

**Fragen zu fehlenden Datenpunkten bitte direkt an Viessmann <https://www.viessmann-community.com/t5/The-Viessmann-API/bd-p/dev-viessmann-api>**

Beispiele:

```
Vorlauftemperatur:
viessmannapi.0.XXXX.features.heating.circuits.0.sensors.temperature.supply.properties.value.value,

Anzahl Zündungen:
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.starts.value

Betriebsstunden
viessmannapi.0.XXXXX.features.heating.burners.0.statistics.properties.hours.value

Kesseltemperatur
viessmannapi.0.XXXXX.features.heating.boiler.sensors.temperature.main.properties.unit.value

Kompressor aktiv:		viessmannapi.0.xxx.0.features.heating.compressors.0.properties.active.value
Heizkreispumpe aktiv:		viessmannapi.0.xxx.0.features.heating.circuits.1.circulation.pump.properties.status.value
Warmwasserbereitung:		viessmannapi.0.xxx.0.features.heating.dhw.charging.properties.active.value
Heizungsmodus:			viessmannapi.0.xxx.0.features.heating.circuits.1.operating.modes.active.properties.value.value
Heizprogramm:			viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.active.properties.value.value
Temperatur Heizprogramm normal:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.normal.properties.temperature.value
Temperatur Heizprogramm reduz.:	viessmannapi.0.xxx.0.features.heating.circuits.1.operating.programs.reduced.properties.temperature.value
Warmwasser Soll Temperatur:	viessmannapi.0.xxx.0.features.heating.dhw.temperature.properties.value.value
Warmwasser Ist Temperatur:	viessmannapi.0.xxx.0.features.heating.dhw.sensors.temperature.dhwCylinder.properties.value.value
Temperatur Außensensor:		viessmannapi.0.xxx.0.features.heating.sensors.temperature.outside.properties.value.value
Statistik Kompressor Starts:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.starts.value
Statistik Kompressor Stunden:	viessmannapi.0.xxx.0.features.heating.compressors.0.statistics.properties.hours.value
Temperatursensoren der Heizkreise:   viessmannapi.0.xxxxxxx.0.features.heating.circuits.0.sensors.temperature.supply.properties.value.value

Primärkreis Vorlauftemperatur:		viessmann.0.xxx.0.features.heating.primaryCircuit.sensors.temperature.supply.properties.value.value
Sekundärkreis Vorlauftemperatur:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.supply.properties.value.value
Sekundärkreis Rücklauftemperatur:	viessmann.0.xxx.0.features.heating.secondaryCircuit.sensors.temperature.return.properties.value.value
?					viessmann.0.xxx.0.features.heating.sensors.temperature.return.properties.value.value

```

**Beispiel zum Setzen eines Zeitplans:**

```
var standard = '{"mon":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"tue":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "wed":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"thu":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "fri":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],"sat":[{"start":"00:00","end":"24:00","mode":"standard","position":0}],\
              "sun":[{"start":"00:00","end":"24:00","mode":"standard","position":0}]}'

setState("viessmannapi.0.xxxxxxx.0.features.ventilation.schedule.commands.setSchedule.setValue", JSON.parse(standard));
```

## Anzahl der Datenpunkte reduzieren

Die Viessmann-API liefert sehr viele Datenpunkte. In den Instanzeinstellungen lässt sich die Anzahl auf der Seite "Datenpunkte" reduzieren.
Alle Optionen sind standardmäßig deaktiviert. Ohne sie verhält sich der Adapter wie bisher. Die Pfade der verbleibenden Datenpunkte ändern sich nicht.

| Einstellung                                         | Wirkung                                                                                                                                                                                                                                                                                                |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Nur diese Features (Erlaubnisliste)                 | Nur die genannten Features werden angelegt und aktualisiert, z.B. `heating.dhw.*, heating.circuits.0.*`                                                                                                                                                                                                |
| Diese Features nicht (Ausschlussliste)              | Die genannten Features werden nicht angelegt und aktualisiert, z.B. `device.messages.*`                                                                                                                                                                                                                |
| Nur Werte und Befehle (keine Metadaten)             | Keine Datenpunkte für Metadaten: `feature`, `gatewayId`, `deviceId`, `apiVersion`, `isEnabled`, `isReady`, `uri` je Feature, `type` je Eigenschaft, `name` und `params` je Befehl. Werte (`properties`), `timestamp` und Befehle (`uri`, `isExecutable`, `setValue`) bleiben erhalten                  |
| Gateway-Ereignisse nicht abrufen                    | Der Ordner `events` wird nicht mehr abgerufen                                                                                                                                                                                                                                                          |
| Ausgefilterte Datenpunkte beim Adapterstart löschen | Löscht beim Start des Adapters die bereits vorhandenen Objekte, die durch die Einstellungen oben ausgeschlossen sind. Das gilt auch für die Features der Geräte, die nicht in der Geräte-Erlaubnisliste stehen, und für `events`. Objekte mit eigenen Einstellungen (z.B. History) werden nie gelöscht |

Hinweise:

- In beiden Listen ist `*` nur am Ende erlaubt: `heating.dhw.*` trifft `heating.dhw` und alles darunter. Ohne `*` muss der Name exakt stimmen.
- Ohne die Lösch-Option bleiben ausgefilterte Datenpunkte mit ihrem letzten Wert stehen und werden nicht mehr aktualisiert.
- Wird eine Option wieder abgeschaltet, legt der Adapter die Datenpunkte beim nächsten Start wieder an.

## Changelog
### **WORK IN PROGRESS**

- fix: commands with a single object parameter (e.g. `setSchedule`) now send the JSON written to `setValue` as an object instead of a string; boolean parameters are no longer sent as 1/0

### 2.6.0 (2026-11-24)

- optional filters to reduce the number of objects: feature blocklist, skip metadata states, disable events, delete filtered objects
- new settings page (jsonConfig) with grouped options, help texts and tooltips

### 2.5.0 (2026-07-16)

- cleanup disabled features (e.g. unused RoomControl rooms) once and skip them server-side via skipDisabled

### 2.4.5 (2026-05-01)

- remove logbook from objects

### 2.4.4 (2025-12-16)

- fix for depreacted endpoint

### 2.4.3 (2025-08-10)

- fix for new role preventing data update

### 2.4.2 (2025-07-11)

- change api host name

### 2.4.1 (2025-03-31)

- Update to new viessmann api

### 2.3.2

- (TA2k) Fix Login flow

## License

MIT License

Copyright (c) 2023-2030 TA2k <tombox2020@gmail.com>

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