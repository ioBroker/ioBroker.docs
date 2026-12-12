---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.airly/README.md
title: ioBroker.airly
hash: fWfqxiBaUYih0xODCJl0+umROhHCqVT4oopZgY062Do=
---
# IoBroker.airly

Der Adapter liest die Luftqualitätsdaten (PM2.5, PM10, CAQI-Index) für Ihren Standort von [Luftig](https://airly.org).

Dieser Adapter ist im offiziellen ioBroker-**Stable**-Repository verfügbar und kann daher direkt über den Reiter Adapter in der Admin-Oberfläche installiert werden.

## Konfiguration

| Einstellung     | Bedeutung                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `apikey`        | Airly API-Schlüssel (developer.airly.org)                                                                                    |
| `latitude`      | Ihre Längengradangabe                                                                                                        |
| `longitude`     | Ihr Längengrad                                                                                                               |
| `mode`          | `point` - interpoliert für Ihre genauen Koordinaten (Standard); `nearest` - Daten von der nächstgelegenen physischen Station |
| `maxDistanceKM` | Suchradius für die nächstgelegene Station (km); wird nur im Modus `nearest` verwendet                                        |
| `pollInterval`  | Wie oft Messwerte abgerufen werden sollen (Minuten)                                                                          |

Bei jeder Abfrage wird eine einzige Anfrage an den `measurements/point` (oder `measurements/nearest`) Endpunkt von Airly gesendet, der Ihre Koordinaten direkt entgegennimmt – es muss keine separate Stationssuche durchgeführt werden.

Airly begrenzt seine kostenlose öffentliche API auf **100 Aufrufe pro Tag** - etwa einen Aufruf alle 15 Minuten. Halten Sie `pollInterval` bei **20 Minuten oder mehr** (≈72 Aufrufe pro Tag), um sicher innerhalb des Kontingents zu bleiben. Das verbleibende tägliche Kontingent wird bei jeder Abfrage im Debug-Log protokolliert.

## Staaten

| Zustand             | Beschreibung                       |
| ------------------- | ---------------------------------- |
| `pm25.value`        | PM2,5-Konzentration (µg/m³)        |
| `pm25.limitPercent` | PM10-Konzentration (µg/m³)         |
| `pm10.value`        | PM10 als % der Norm                |
| `pm10.limitPercent` | CAQI-Indexwert                     |
| `caqi.value`        | CAQI-Indexwert                     |
| `caqi.level`        | CAQI-Stufe (z. B. `LOW`, `MEDIUM`) |
| `caqi.description`  | API erreichbar / Daten gültig      |
| `info.connection`   | Zeitstempel der letzten Messung    |
| `info.lastUpdate`   | Zeitstempel der letzten Messung    |

`caqi.level` und `caqi.description` sind Textwerte, die direkt von der Airly-API zurückgegeben werden. Ihre Sprache wird von Airly (basierend auf der Anfrage/dem API-Standard, üblicherweise Englisch) ausgewählt und **nicht** vom Adapter übersetzt, sodass sie möglicherweise nicht mit der Sprache der ioBroker-Benutzeroberfläche übereinstimmt.

## Installation

Öffnen Sie im ioBroker-Adminbereich den Tab **Adapter**, suchen Sie nach **Airly** und klicken Sie auf die Schaltfläche **+**, um es zu installieren und eine Instanz hinzuzufügen. Öffnen Sie anschließend die Instanzeinstellungen und geben Sie Ihren Airly-API-Schlüssel und die Koordinaten ein.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.0.0 (2026-11-10)
* (tnowak) First stable release — marks the adapter as production-ready for the ioBroker stable repository (no functional changes since 0.3.8)

### 0.3.8 (2026-11-10)
* (tnowak) Maintenance: added Node.js 26 to the CI matrix, bumped the ioBroker testing actions to v2 and @iobroker/adapter-core to 3.4.3, raised the admin dependency to 7.8.23, grouped Dependabot updates, and removed the pull_request_target automerge workflow

### 0.3.7 (2026-08-07)
* (tnowak) Review feedback: removed the incomplete Sentry plugin configuration, enforced the poll-interval minimum (5 min) in code, and documented that caqi.level/description are API-provided and not translated

### 0.3.6 (2026-07-11)
* (tnowak) Read coordinates fresh on every poll and skip the request (instead of sending NaN) when they are invalid, logging the offending value; set info.connection = false on stop

### 0.3.5 (2026-07-08)
* (tnowak) Fixed the jsonConfig schema URL in .vscode/settings.json and bumped @iobroker/adapter-dev

Older entries are kept in CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2026 tnowak <tnowak@netventure.pl>

See [LICENSE](LICENSE) for the full text.