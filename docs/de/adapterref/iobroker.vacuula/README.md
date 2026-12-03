---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vacuula/README.md
title: ioBroker.vacuula
hash: Ge948KEuELJKASIErlLPYRWy7iwhyjjYrWeyI5h9seQ=
---
![Logo](../../../en/adapterref/iobroker.vacuula/admin/vacuula.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.vacuula.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.vacuula.svg)
![Anzahl der Installationen](https://iobroker.live/badges/vacuula-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/vacuula-stable.svg)
![Testen und Release](https://github.com/muffin142/ioBroker.vacuula/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.vacuula.png?downloads=true)

# ioBroker.vacuula

## Vacuula-Adapter für ioBroker

Der Adapter verbindet sich über die HTTP-API mit einem [Vacuula Server](https://github.com/vacuula/vacuula), erkennt alle dort registrierten Neato-Roboter und stellt deren Status und Steuerungen als ioBroker-Datenpunkte bereit. Ein laufender und erreichbarer Vacuula Server ist erforderlich; die Roboter selbst werden nie direkt kontaktiert.

### Konfiguration

| Einstellung              | Beschreibung                                                                                                                                                                                                                                                             |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Protokoll**            | `HTTP` oder `HTTPS`, je nachdem, wie Ihr Vacuula Server erreichbar ist. Bei HTTPS muss das Serverzertifikat gültig und von Node.js vertrauenswürdig sein - selbstsignierte Zertifikate werden nicht akzeptiert.                                                          |
| **Serveradresse**        | Hostname, IPv4- oder IPv6-Adresse des Vacuula Servers, optional gefolgt von einem Port. Geben Sie kein Protokoll und keinen Pfad ein. Beispiele: `192.168.1.10`, `vacuula.local:8080`, `[fd00::10]:8080`. IPv6-Adressen müssen in eckige Klammern eingeschlossen werden. |
| **Abstimmungsintervall** | Intervall in Sekunden (5-3600, Standard 30), in dem die Roboterliste und der Status jedes Roboters abgefragt werden.                                                                                                                                                     |

### Objekte

`vacuula.0.info.connection` zeigt an, ob der Adapter den Vacuula Server erreichen kann. Er wird bei jeder Anfrage aktualisiert, nicht nur während der Abfrage.

Jeder vom Server gemeldete Roboter wird als Gerät `vacuula.0.<robotId>` angelegt. Der Gerätename ist der Name des Roboters, und seine Online-Anzeige in der Objektansicht ist mit dem Datenpunkt `connected` des Roboters verknüpft. Roboter, die vom Server nicht mehr gemeldet werden, bleiben erhalten, werden aber als getrennt markiert. Der detaillierte Status wird nur für verbundene Roboter abgefragt.

| Zustand                     | Typ             | Beschreibbar | Beschreibung                                                                                            |
| --------------------------- | --------------- | ------------ | ------------------------------------------------------------------------------------------------------- |
| `name`                      | Zeichenkette    | –            | Name des Roboters, wie er auf dem Server konfiguriert ist                                               |
| `connected`                 | boolescher Wert | –            | Roboter ist mit dem Vacuula Server verbunden                                                            |
| `lastUpdate`                | Nummer          | –            | Zeitpunkt der letzten erfolgreichen Aktualisierung des Roboterstatus (`status.*`), ms seit Epoch        |
| `status.modelName`          | Zeichenkette    | –            | Modell, z. B. `BotVacD7Connected`                                                                       |
| `status.firmware`           | Zeichenkette    | –            | Firmware-Version                                                                                        |
| `status.state`              | Nummer          | –            | `1` Leerlauf, `2` Reinigung, `3` Pausiert, `4` Andocken                                                 |
| `status.action`             | Nummer          | –            | Aktuelle Aktion, z. B. `4` Andocken, `9` Standort wiederfinden, `11` Reinigung, `13` Karten-IDs abrufen |
| `status.charge`             | Nummer          | –            | Akkustand in %                                                                                          |
| `status.isCharging`         | boolescher Wert | –            | Roboter wird geladen                                                                                    |
| `status.isDocked`           | boolescher Wert | –            | Roboter steht auf seiner Station                                                                        |
| `status.dockHasBeenSeen`    | boolescher Wert | –            | Roboter hat seine Station gefunden                                                                      |
| `status.isScheduleEnabled`  | boolescher Wert | –            | Reinigungsplan ist auf dem Roboter aktiviert                                                            |
| `status.error`              | Zeichenkette    | –            | Aktueller vom Roboter gemeldeter Fehler, leer, falls keiner vorliegt                                    |
| `status.alert`              | Zeichenkette    | –            | Aktuelle vom Roboter gemeldete Warnung, leer, falls keine vorliegt                                      |
| `status.category`           | Nummer          | –            | Vom Roboter gemeldeter Reinigungstyp: `2` Haus, `3` Spot, `4` Karte                                     |
| `status.mode`               | Nummer          | –            | Vom Roboter gemeldeter Energiemodus: `1` Eco, `2` Normal                                                |
| `status.navigationMode`     | Nummer          | –            | Vom Roboter gemeldeter Navigationsmodus: `1` Normal, `2` Extra Care, `3` Deep                           |
| `status.spotWidth`          | Nummer          | –            | Vom Roboter gemeldete Breite des Spots in cm                                                            |
| `status.spotHeight`         | Nummer          | –            | Vom Roboter gemeldete Höhe des Spots in cm                                                              |
| `parameters.category`       | Nummer          | ✓            | Reinigungstyp für den nächsten Start: `2` Haus, `3` Spot, `4` Karte                                     |
| `parameters.mode`           | Nummer          | ✓            | `1` Eco, `2` Normal                                                                                     |
| `parameters.navigationMode` | Nummer          | ✓            | `1` Normal, `2` Extra Care, `3` Deep                                                                    |
| `parameters.spotWidth`      | Nummer          | ✓            | Breite des Spotbereichs in cm                                                                           |
| `parameters.spotHeight`     | Nummer          | ✓            | Höhe des Spotbereichs in cm                                                                             |
| `parameters.mapId`          | Zeichenkette    | ✓            | Karte für die kartenbasierte Reinigung (`category = 4`), siehe `maps.<mapId>.id`                        |
| `parameters.boundaryId`     | Zeichenkette    | ✓            | Zone für die kartenbasierte Reinigung (`category = 4`), siehe `maps.<mapId>.zone.<boundaryId>.id`       |
| `commands.start`            | Taste           | ✓            | Reinigung mit dem aktuellen `parameters.*` starten                                                      |
| `commands.pause`            | Taste           | ✓            | Reinigung pausieren                                                                                     |
| `commands.resume`           | Taste           | ✓            | Pausierte Reinigung fortsetzen                                                                          |
| `commands.stop`             | Taste           | ✓            | Reinigung stoppen                                                                                       |
| `commands.findMe`           | Taste           | ✓            | Roboter einen Ton abspielen lassen, um ihn zu finden                                                    |

### Karten, Sperrlinien und Zonen

Für jeden verbundenen Roboter werden die Karten bei jedem Abfragezyklus in `vacuula.0.<robotId>.maps.<mapId>` geladen. Der Ordnername ist der Name der Karte. Für jede aktivierte Karte werden zusätzlich deren Begrenzungen geladen (Begrenzungen deaktivierter Karten werden nicht aktualisiert): Sperrlinien (`polyline`) landen in `…maps.<mapId>.blockingline.<boundaryId>`, Zonen (`polygon`) landen in `…maps.<mapId>.zone.<boundaryId>`, wobei jeder Kanal nach der Begrenzung benannt ist.

In den Objekt-IDs von Karten und Begrenzungen wird jedes Zeichen außer `a-z`, `A-Z`, `0-9`, `_` und `-` durch `-` ersetzt. Beispielsweise wird die Karte `2026-11-23T13:43:47Z` als `maps.2026-11-23T13-43-47Z` gespeichert. Die ursprüngliche ID ist im Datenpunkt `id` verfügbar.

Karten und Begrenzungen, die der Server nicht mehr meldet, werden **nicht** gelöscht, sodass Verlauf oder andere benutzerdefinierte Einstellungen an ihren Datenpunkten erhalten bleiben. Löschen Sie solche Objekte manuell in der Objektansicht, wenn Sie sie nicht mehr benötigen.

| Zustand                                                | Typ             | Beschreibbar | Beschreibung                                |
| ------------------------------------------------------ | --------------- | ------------ | ------------------------------------------- |
| `maps.<mapId>.id`                                      | Zeichenkette    | –            | ID der Karte (z. B. für `parameters.mapId`) |
| `maps.<mapId>.name`                                    | Zeichenkette    | –            | Name der Karte                              |
| `maps.<mapId>.enabled`                                 | boolescher Wert | –            | Karte ist aktiviert                         |
| `maps.<mapId>.<blockingline\|zone>.<boundaryId>.id`    | Zeichenkette    | –            | ID der Begrenzung                           |
| `maps.<mapId>.<blockingline\|zone>.<boundaryId>.color` | Zeichenkette    | –            | Farbe der Begrenzung, z. B. `#ff7a45`       |
| `maps.<mapId>.blockingline.<boundaryId>.enabled`       | boolescher Wert | ✓            | Sperrlinie ist aktiv                        |
| `maps.<mapId>.zone.<boundaryId>.enabled`               | boolescher Wert | –            | Zone ist aktiv                              |

Wenn Sie `enabled` einer Sperrlinie ändern, lädt der Adapter die Begrenzungen dieser Karte erneut vom Server, ändert nur diese eine Begrenzung und sendet die vollständige Liste mit `setMapBoundaries` zurück. Alle anderen Begrenzungen bleiben unverändert. Schlägt dies fehl, wird der Datenpunkt auf den Wert auf dem Server zurückgesetzt.

### Steuerung eines Roboters

Befehle werden ausgelöst, indem der zugehörige Datenpunkt `commands.*` auf `true` gesetzt wird (ohne ack). Der Adapter sendet den Befehl an den Server, setzt die Schaltfläche auf `false` zurück und aktualisiert sofort den Zustand des Roboters. Befehle, die der Roboter in seiner aktuellen Situation nicht ausführen kann (z. B. `resume`, solange nicht pausiert), werden vom Server abgelehnt und als Fehler im Log protokolliert.

Die Datenpunkte `parameters.*` sind die Parameter für `commands.start`. Sie werden ausschließlich von Ihnen gesetzt, niemals durch Polling. Die Werte, die der Roboter selbst meldet, werden schreibgeschützt unter `status.category`, `status.mode`, `status.navigationMode`, `status.spotWidth` und `status.spotHeight` angezeigt und bei jeder Aktualisierung neu eingelesen.

1. Setzen Sie die gewünschten Werte, z. B. `parameters.category = 3`, `parameters.mode = 1`, `parameters.spotWidth = 200`, `parameters.spotHeight = 200` für eine 2 × 2 m große Spot-Reinigung im Eco-Modus.
2. Satz `commands.start` Zu `true` Die

Jeder Wert, den Sie schreiben, wird sofort geprüft. Ein gültiger Wert wird bestätigt (ack = true) und für den nächsten Start gespeichert. Ein ungültiger Wert (z. B. `parameters.mode = 7`) wird mit einer Warnung im Log abgelehnt, und der vorherige Wert wird wiederhergestellt. Ein Parameter ohne Wert wird einmalig mit dem vom Roboter gemeldeten Wert gefüllt. Der Startbefehl sendet immer `category`, `mode` und `navigationMode`; `spotWidth` und `spotHeight` werden nur bei der Spot-Reinigung (`category = 3`) gesendet. Bei der Kartenreinigung (`category = 4`) werden `mapId` und `boundaryId` gesendet, sofern sie nicht leer sind. Ohne `boundaryId` wird die gesamte Karte gereinigt. `boundaryId` setzt `mapId` voraus.

Beispiel (JavaScript-Adapter):

```js
const robot = 'vacuula.0.OPS36118-f045da63f5f4';
await setStateAsync(`${robot}.parameters.category`, 2); // House
await setStateAsync(`${robot}.parameters.mode`, 2);     // Normal
await setStateAsync(`${robot}.commands.start`, true);
```

### Fehlerbehebung

Verbindungsprobleme und fehlgeschlagene Befehle werden im ioBroker-Log protokolliert. Ein andauernder Fehler wird einmalig als Fehler protokolliert und danach nur noch auf Debug-Ebene, bis er behoben ist, damit das Log nicht bei jedem Polling-Zyklus überflutet wird. Stellen Sie das Log-Level der Instanz auf `debug` ein, um jede an den Vacuula-Server gesendete Anfrage zu sehen.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.1.0 (2026-11-30)
* (muffin142) maps with their blocking lines and zones are loaded; blocking lines can be enabled/disabled
* (muffin142) map cleaning of a single zone via `parameters.mapId` / `parameters.boundaryId`

### 0.0.2 (2026-11-05)
* (muffin142) enabled automated releases

### 0.0.1 (2026-11-05)
* (muffin142) initial release

## License
MIT License

Copyright (c) 2026 muffin142 <muffin142@outlook.com>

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