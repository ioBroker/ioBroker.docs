---
BADGE-Test and Release: https://github.com/bueste/ioBroker.miele-cloud/workflows/Test%20and%20Release/badge.svg
---
<img src="../../admin/miele-cloud.svg" alt="Logo" width="150">

# ioBroker.miele-cloud

Verbindet [Miele@home-Geräte](https://www.miele.ch) über die offizielle
[Miele 3rd Party API](https://developer.miele.com) mit ioBroker: Status, Temperaturen, Türen, Programme und
Fernsteuerung.

## Eigenschaften

- Miele meldet Änderungen selbst (Ereignisstrom), es wird nichts abgefragt
- Anmeldung im Browser. Der Adapter sieht und speichert das Miele-Passwort nie
- Die Anmeldung bleibt über Neustarts erhalten, das Zugangstoken wird automatisch erneuert
- Jeder Verbindungsunterbruch steht mit Ursache und Dauer im Log
- Es entstehen nur die Datenpunkte und Befehle, die ein Gerät wirklich anbietet

## Voraussetzungen

- Node.js 22 oder neuer, js-controller ab 6.0.11, admin ab 7.6.20
- Miele-Konto mit den in der Miele-App verbundenen Geräten
- Eigene Anwendung auf [developer.miele.com](https://developer.miele.com) (Client-ID und Client-Secret)

## Einrichtung

1. Auf [developer.miele.com](https://developer.miele.com) eine Anwendung registrieren, Client-ID und Client-Secret
   notieren.
2. Instanz anlegen, beide Werte und das Land des Miele-Kontos eintragen, speichern.
3. **Bei Miele anmelden** drücken. Auf der Miele-Seite das Land wählen, anmelden und den Zugriff bestätigen.
4. Miele schickt den Browser zurück zum ioBroker, es erscheint eine Bestätigung. Fertig.

Die Einstellungsseite zeigt, ob der Adapter angemeldet ist und bis wann.

Der Rückweg ist `<Adresse des Admin>/oauth2_callbacks/miele-cloud.<Instanz>/`. Der Adapter nimmt nur die Antwort
auf eine Anmeldung an, die er selbst begonnen hat, und nur innerhalb von 30 Minuten.

### Falls die Anmeldung nicht automatisch abgeschlossen wird

**Die Anmeldung wird nicht automatisch abgeschlossen** ankreuzen, **Anmeldeseite öffnen (manuell)** drücken und
anmelden. Der Browser zeigt danach eine Fehlerseite unter `http://localhost`, das ist normal. Deren ganze Adresse
kopieren, bei **Adresse nach der Anmeldung** einfügen und **Anmeldung abschliessen** drücken.

## Datenpunkte

Pro Gerät ein Eintrag mit dem Namen aus der Miele-App.

| Kanal | Inhalt |
|---|---|
| `info` | Name, Typ, Modell, Seriennummer, Modul, Firmware, `reachable` |
| `status` | `code`, `text`, `working`, Fernsteuerung, Licht, Lüfterstufe, Schleuderzahl, Trockenstufe, Akku |
| `signals` | `door` (Tür), `failure` (Störung), `info` (Hinweis) |
| `program` | `id`, `name`, `type`, `typeText`, `phase`, `phaseText` (nicht bei Kühl-, Gefrier- und Weingeräten) |
| `time` | `remaining`, `elapsed`, `startIn` (Minuten), `estimatedEnd` |
| `temperature` | `zone1`…, `targetZone1`…, `coreZone1`…, `coreTargetZone1`… |
| `consumption` | Wasser, Energie und Prognosen |
| `plates` | Kochzonen |
| `control` | schreibbare Datenpunkte |

`info.connection` der Instanz ist `true`, solange der Ereignisstrom offen ist.

## Steuern

Welche Befehle gehen, hängt vom Gerät und seinem Zustand ab. Oft muss am Gerät die Fernsteuerung oder
MobileStart aktiviert sein. `control.availableActions` zeigt, was Miele momentan annimmt,
`control.lastResult` das Ergebnis des letzten Befehls.

| Datenpunkt | Befehl |
|---|---|
| `start`, `stop`, `pause` | Taster |
| `power`, `light`, `ambientLight` | ein / aus |
| `superCooling`, `superFreezing` | ein / aus |
| `targetTemperatureZone1`… | °C, mit den Grenzen des Geräts |
| `ventilationStep`, `mode` | Zahl |
| `startTime` | Startvorwahl als `HH:MM` |
| `program` | startet ein Programm; die Liste erscheint, sobald das Gerät eingeschaltet ist |
| `name` | benennt das Gerät um |
| `command` | beliebige Aktion als JSON, z. B. `{"processAction": 1}` |
| `programRequest` | Programm mit Parametern als JSON, z. B. `{"programId": 6}` |

## Umstieg von mielecloudservice

1. miele-cloud installieren und eine Instanz anlegen. Der alte Adapter kann vorerst weiterlaufen.
2. **Client-ID von mielecloudservice übernehmen** drücken. Das Client-Secret muss einmal neu eingetragen werden
   (auf developer.miele.com nachsehen): ioBroker schützt es, andere Adapter können es nicht lesen.
3. Speichern und **Bei Miele anmelden**.
4. Skripte, Visualisierungen und Aufzeichnungen auf die neuen Datenpunkte umstellen.
5. Läuft alles, den alten Adapter ausschalten und löschen.

| mielecloudservice | miele-cloud |
|---|---|
| `<Gerät>.temperatureZone-1` | `<Gerät>.temperature.zone1` |
| `<Gerät>.ACTIONS.targetTemperatureZone-1` | `<Gerät>.control.targetTemperatureZone1` |
| `<Gerät>.signalDoor` | `<Gerät>.signals.door` |
| `<Gerät>.Status`, `<Gerät>.Status_raw` | `<Gerät>.status.text`, `<Gerät>.status.code` |
| `<Gerät>.ACTIONS.SuperFreezing`, `...SuperCooling` | `<Gerät>.control.superFreezing`, `...superCooling` |
| `info.connection` | `info.connection` |

Beide Adapter nicht dauerhaft gleichzeitig mit derselben Miele-Anwendung betreiben, Miele begrenzt die Zahl der
Zugänge.

## Hinweis

Miele und Miele@home sind Marken der Miele & Cie. KG. Dieses Projekt ist kein Angebot von Miele. Das Miele-Logo wird mit Erlaubnis verwendet.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.3 (2026-12-09)
* (Stefan Bühler) new state `info.unreachable` (role `indicator.maintenance.unreach`, inverse of `info.reachable`) so that the type detector recognises the appliances; object IDs are restricted to letters, digits, `_` and `-`

### 0.1.2 (2026-12-02)
* (Stefan Bühler) the German documentation is shown in admin, the product name is no longer translated

### 0.1.1 (2026-11-29)
* (Stefan Bühler) object names are translated into all ioBroker languages

### 0.1.0 (2026-11-29)
* (Stefan Bühler) first release: status, temperatures, doors, programs and control of Miele@home appliances
* (Stefan Bühler) login with one click, Miele sends the browser back to ioBroker; copying the address is the fallback
* (Stefan Bühler) every interruption of the connection is logged with its cause
* (Stefan Bühler) the settings page shows the login state and can take over the client ID of mielecloudservice
* (Stefan Bühler) switches stay up to date after a restart and do not flicker after a command; a login is only given up after repeated rejections

## License
MIT License

Copyright (c) 2026 Stefan Bühler <iobroker@mailcarrier.ch>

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