---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.dirigera/README.md
title: ioBroker.dirigera
hash: bESuNyfmS5OB9n8tyspbpu9HFco/noZb/MC3WQk74Q4=
---
![Logo](../../../en/adapterref/iobroker.dirigera/admin/dirigera.png)

# ioBroker.dirigera

Verbindet den [IKEA DIRIGERA Hub](https://www.ikea.com/gb/en/p/dirigera-hub-for-smart-products-white-smart-50503409/) über seine lokale API mit ioBroker. Jedes am Hub angelernte Gerät, sowohl Zigbee als auch Matter, seine Szenen und Tastendrücke der Fernbedienungen erscheinen als Datenpunkte. Keine Cloud, kein IKEA-Konto, keine Matter-Kopplung.

> Dieser Adapter wird weder von IKEA hergestellt noch unterstützt. Die lokale API des Hubs ist von IKEA nicht dokumentiert; ein Firmware-Update des Hubs könnte sie verändern.

## Anforderungen

Node.js 22.12 oder neuer (die Hub-Bibliothek ist nur ESM und wird mit `require()` geladen), js-controller 6.0.11 oder neuer, admin 7.6.20 oder neuer.

## Aufstellen

1. Installieren Sie den Adapter und öffnen Sie die Instanzeinstellungen.
2. Drücken Sie **Hub finden** oder geben Sie die IP-Adresse des Hubs ein (Ihr Router listet sie auf).
3. Drücken Sie **Mit Hub koppeln** und drücken Sie anschließend innerhalb von 60 Sekunden die Aktionstaste auf der Unterseite des Hubs.
4. Speichern. `info.connection` wird auf true gesetzt, und die Geräte erscheinen unter `dirigera.0.devices`.

## Staaten

| Zustand                                                                                   | Bedeutung                                                                                         |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `devices.<id>.unreachable`                                                                | Gerät vom Hub nicht erreichbar                                                                    |
| `devices.<id>.info.*`                                                                     | Modell, Firmware, Raum, zuletzt gesehen, Status des Firmware-Updates                              |
| `devices.<id>.isOn`, `lightLevel`, `colorTemperature`, `colorHue`, `colorSaturation`      | Lichter                                                                                           |
| `devices.<id>.isOn`                                                                       | Steckdosen: ein- und ausschalten                                                                  |
| `devices.<id>.blindsTargetLevel` / `blindsCurrentLevel`                                   | Jalousien, 100 = offen (Zielwert beschreibbar)                                                    |
| `devices.<id>.blindsState`                                                                | Jalousienbewegung: `stopped`, `up`, `down`                                                        |
| `devices.<id>.stop`                                                                       | Jalousien: `true` schreiben, um die Bewegung zu stoppen                                           |
| `devices.<id>.currentActivePower`, `currentVoltage`, `currentAmps`, `totalEnergyConsumed` | Steckdosen und Energiesensoren                                                                    |
| `devices.<id>.childLock`, `statusLight`                                                   | Steckdosen und Luftreiniger: Tastensperre und Status-LED                                          |
| `devices.<id>.fanMode`                                                                    | Luftreiniger: 0 aus, 1 automatisch, 2 niedrig, 3 mittel, 4 hoch, 5 an                             |
| `devices.<id>.filterAlarmStatus`, `filterElapsedTime`, `filterLifetime`                   | Luftreiniger-Filter: Anzeige zum Filterwechsel, benutzte Minuten, Minuten der Lebensdauer         |
| `devices.<id>.currentTemperature`, `currentRH`, `currentCO2`, `currentPM25`, `vocIndex`   | Luftqualitätssensoren (`currentPM25` auch bei Luftreinigern)                                      |
| `devices.<id>.isDetected`, `isOpen`, `waterLeakDetected`, `illuminance`                   | Weitere Sensoren                                                                                  |
| `devices.<id>.batteryPercentage`                                                          | Batterie                                                                                          |
| `devices.<id>.lastPress`                                                                  | Fernbedienung: `singlePress`, `doublePress`, `longPress` (wird bei jedem Tastendruck geschrieben) |
| `scenes.<id>.trigger`                                                                     | Schreiben Sie `true`, um die Szene auszuführen                                                    |

Schalter, Helligkeitsstufen, Farben, der Lüftermodus, die Kindersicherung und die Statusleuchte sind beschreibbar, sofern das Gerät meldet, dass es diese Werte annimmt; andernfalls sind sie nur lesbar. Ein von Ihnen geschriebener Wert wird bestätigt (`ack: true`), sobald der Hub ihn zurückmeldet. Ein Wert, der dem aktuellen entspricht, wird sofort bestätigt, ohne eine Anfrage an den Hub zu senden.

Der STYRBAR hat einen `lastPress` für alle vier Tasten: Der Hub meldet, dass eine Taste gedrückt wurde, aber nicht, welche. Der BILRESA mit zwei Tasten erscheint als ein Gerät pro Taste, jeweils mit eigenem `lastPress`.

Vom Hub entfernte Geräte werden standardmäßig nicht gelöscht: `unreachable` wird auf true gesetzt. Löschen Sie deren Objekte von Hand, wenn sie endgültig entfernt wurden, oder aktivieren Sie in den Instanzeinstellungen die Option **Objekte entfernter Geräte löschen**. Der Adapter löscht dann die Objekte eines Geräts, einschließlich Einstellungen wie Verlauf und Raum, sobald der Hub dessen Entfernung meldet und es nicht mehr auflistet. Geräte, die entfernt wurden, während der Adapter nicht verbunden war, sowie Szenen müssen weiterhin von Hand gelöscht werden.

## Probleme beim Melden

Der Adapter wurde ohne eigenen Hub entwickelt, anhand aufgezeichneter Daten. Wenn ein Gerät fehlt, falsche Werte anzeigt oder ein Befehl keine Wirkung hat: Drücken Sie in den Instanzeinstellungen auf **Diagnosedatei erstellen**, laden Sie `diagnostics.json` unter Admin → Dateien → `dirigera.0` herunter und hängen Sie die Datei an ein [GitHub-Issue](https://github.com/typhosj/ioBroker.dirigera/issues) an. Der Adapter ersetzt Namen und entfernt Kopplungscodes, Seriennummern, Standort, Medien- und Benutzerdaten. Prüfen Sie die Datei, bevor Sie sie veröffentlichen, und löschen Sie sie danach unter Dateien: Jede Person mit Zugriff auf die ioBroker-Dateien kann sie lesen.

Besonders gesucht werden: ob sich Jalousien in die richtige Richtung bewegen, ob Energiewerte in kWh angegeben sind und welche Fernbedienungen Tastendrücke melden.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.0 (2026-12-25)

- (typhosj) New option, off by default: delete the objects of a device when it is removed from the hub (#13)
- (typhosj) The settings page says where to find the diagnostics file, and the message after creating it is shorter (#12)

### 0.1.3 (2026-12-20)

- (typhosj) Every button event from the hub is written to the debug log with its full content, to find out how remotes with several buttons can be told apart (#5)

### 0.1.2 (2026-12-09)

- (typhosj) The device state `isReachable` is replaced by `unreachable` (true when the hub cannot reach the device), with the role the type detector expects; existing objects are converted on start

### 0.1.1 (2026-12-09)

- (typhosj) The hub certificate check can no longer be turned off from outside the adapter
- (typhosj) The hints in the instance settings use the full width on every screen size
- (typhosj) The instance settings and their messages are translated correctly into all eleven admin languages
- (typhosj) Hub IDs with capital letters get object IDs in lower case, so no two differ only in case

### 0.1.0 (2026-12-08)

- (typhosj) Initial release

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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