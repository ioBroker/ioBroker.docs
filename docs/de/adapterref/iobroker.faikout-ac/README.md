---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.faikout-ac/README.md
title: ioBroker.faikout-ac
hash: 6MH/mBka0QCJqDjvs6ATcDuDewoJ0Fp+fhIWTlsBkKc=
---
# ioBroker.faikout-ac

![Version](https://img.shields.io/github/package-json/v/RaW79/ioBroker.faikout-ac)
![Status](https://img.shields.io/badge/status-beta-orange)
![Lizenz](https://img.shields.io/badge/license-MIT-green)

<p align="right"><a href="https://buymeacoffee.com/raw07" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="40" alt="Buy Me A Coffee"></a></p>

ioBroker-Adapter für **Faikout** - den ESP32-basierten Daikin-Controller von [RevK](https://github.com/revk/ESP32-Faikout).

Der Adapter verbindet sich über MQTT mit einem oder mehreren Faikout-Geräten und erkennt automatisch, welche Funktionen das jeweilige Gerät unterstützt. Alle entsprechenden Datenpunkte werden angelegt und über MQTT-Push aktuell gehalten. Eine manuelle Konfiguration von Topics oder Datenpunkten ist nicht erforderlich. Sensoren, Steuerbefehle und Geräteparameter stehen direkt in ioBroker für Skripte, Visualisierungen und Automatisierungen zur Verfügung.

> **Beta.** Erfolgreich getestet mit **Single-Split**- und **Multi-Split**-Geräten von Daikin. Rückmeldungen und Fehlermeldungen sind willkommen.

## Gestaltungsprinzipien

Der Adapter kommuniziert mit Faikout-Geräten über deren native Schnittstellen: MQTT für Echtzeitdaten und teilweise HTTP für die Geräteerkennung. **Es besteht keine Abhängigkeit von Implementierungsdetails einer anderen Plattform.** Der bereits im Netzwerk laufende MQTT-Broker wird direkt genutzt; zusätzliche Infrastruktur ist nicht erforderlich. Das Faikout-Gerät bleibt gleichzeitig für andere Automatisierungsplattformen erreichbar, im Sinne eines offenen Plattformansatzes statt einer gerätespezifischen Standalone-Lösung.

## Anforderungen

- ioBroker mit js-controller >= 6.0.11 und Admin >= 7.6.17, Node.js >= 22
- Vom ioBroker erreichbarer MQTT-Broker (z. B. Mosquitto)
- Faikout-Gerät(e) im lokalen Netzwerk, die Daten an diesen Broker senden

## Installation

Installation über den ioBroker Admin:

1. ioBroker Admin -> **Adapter** -> nach `faikout-ac` suchen -> auf **Installieren** klicken
2. Eine **Faikout**-Instanz hinzufügen (`faikout-ac.0`)

## Aufstellen

1. Reiter **MQTT Connection**: Broker-Host, Port und Zugangsdaten eingeben
2. Reiter **Devices**: Für jedes Faikout-Gerät eine Zeile hinzufügen (Name + IP-Adresse); bei Bedarf die Checkboxen **Demand Control** und/oder **Humidity Control** pro Gerät aktivieren; bei Multi-Split-Systemen alle Inneneinheiten derselben Außeneinheit derselben Gruppe (A-E) zuweisen
3. **Speichern** Sie die Konfiguration
4. Klicken Sie für jedes Gerät auf **Discover**. Die Erkennung fragt das Gerät per HTTP ab und kann pro Gerät bis zu 20 Sekunden dauern.
5. Datenpunkte erscheinen unter `faikout-ac.0.<Name>.*`

## Staaten

Nach der Erkennung erscheinen die Datenpunkte unter `faikout-ac.0.<DeviceName>.*`. Es werden nur Datenpunkte angelegt, die vom angeschlossenen Gerät unterstützt werden. Jeder Datenpunkt besitzt eine Beschreibung, die im ioBroker-Objektbaum sichtbar ist. Nur lesbare Datenpunkte werden mit einem Schlosssymbol angezeigt und können nicht beschrieben werden.

### Steuerung (`<DeviceName>.` - beschreibbar)

| Zustand    | Beschreibung                                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `power`    | Schaltet die Klimaanlage ein oder aus.                                                                                                                                                                       |
| `mode`     | Betriebsmodus: `H` = Heizen, `C` = Kühlen, `A` = Auto, `D` = Entfeuchten, `F` = Nur Lüfter.                                                                                                                  |
| `temp`     | Zieltemperatur, wie sie am Daikin-Gerät eingestellt ist (°C). Kann beschrieben werden, um den Sollwert direkt zu ändern.                                                                                     |
| `fan`      | Lüfterstufe: `A` = Auto, `Q` = Leise/Nacht, `1`-`5` = manuelle Stufen.                                                                                                                                       |
| `swingv`   | Vertikale Lamellenschwenkung ein/aus.                                                                                                                                                                        |
| `swingh`   | Horizontale Lamellenschwenkung ein/aus.                                                                                                                                                                      |
| `powerful` | Powerful-Modus: erhöht vorübergehend die Leistung für schnelles Heizen oder Kühlen.                                                                                                                          |
| `econo`    | Economy-Modus: begrenzt den Stromverbrauch.                                                                                                                                                                  |
| `demand`   | Begrenzung der Kompressorlast (0-100 %). Wird von Demand Control verwendet oder kann manuell gesetzt werden, um die Leistungsaufnahme der Außeneinheit zu begrenzen, z. B. für eine solargeführte Steuerung. |
| `comfort`  | Komfortmodus (gerätespezifische Funktion).                                                                                                                                                                   |
| `streamer` | Luftreiniger-/Streamer-Entladung ein/aus (gerätespezifisch).                                                                                                                                                 |
| `led`      | Display-LED ein/aus.                                                                                                                                                                                         |
| `quiet`    | Flüsterbetrieb für die Außeneinheit ein/aus.                                                                                                                                                                 |
| `humidify` | Befeuchtereinstellung (gerätespezifisch, Werte: `X`/`L`/`S`/`H`/`C`).                                                                                                                                        |

### Faikout Auto-Modus (`<DeviceName>.` - beschreibbar)

Diese Datenpunkte steuern die eingebaute Automatik des Faikout-Controllers selbst. Sie sind nur vorhanden, wenn das Gerät im Auto-Modus betrieben wird.

| Zustand   | Beschreibung                                                                                                                                                                                                                                                                                                                                                                               |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `autot`   | Zieltemperatur für den Faikout-Auto-Modus (°C). Der Controller hält den Raum innerhalb eines Bereichs um diesen Wert.                                                                                                                                                                                                                                                                      |
| `autor`   | Hysterese/Toleranz um den Zielwert (°C). Ein Wert von `0` deaktiviert den Auto-Modus.                                                                                                                                                                                                                                                                                                      |
| `autoe`   | Aktiviert oder deaktiviert den Auto-Modus.                                                                                                                                                                                                                                                                                                                                                 |
| `autop`   | Automatisches Ein- und Ausschalten: Das Gerät schaltet sich selbst ein, wenn die Raumtemperatur den Zielbereich verlässt, und wieder aus, wenn sie in den Bereich zurückkehrt.                                                                                                                                                                                                             |
| `auto0`   | Geplante Ausschaltzeit (`HH:MM`). `00:00` = deaktiviert.                                                                                                                                                                                                                                                                                                                                   |
| `auto1`   | Geplante Einschaltzeit (`HH:MM`). `00:00` = deaktiviert.                                                                                                                                                                                                                                                                                                                                   |
| `env_set` | Raumtemperaturreferenz, die an das Faikout-Gerät gesendet wird (°C). Das Gerät verwendet diesen Wert für seinen Auto-Modus anstelle des eigenen Sensors. Kann über den Reiter **External Sensor** in der Adapterkonfiguration gesetzt oder direkt von Skripten und Automationen geschrieben werden (muss regelmäßig aktualisiert werden, läuft auf dem Gerät nach `tcontrol` Sekunden ab). |

### Sensoren (`<DeviceName>.` - nur lesbar)

| Zustand       | Beschreibung                                                                                                                      |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `home`        | Vom Daikin-Gerät gemessene Innentemperatur (°C).                                                                                  |
| `outside`     | Vom Daikin-Gerät gemeldete Außentemperatur (°C).                                                                                  |
| `temp`        | Aktuelle Zieltemperatur, wie vom Gerät bestätigt (°C).                                                                            |
| `env`         | Auf dem Gerät aktuell aktive Raumtemperaturreferenz (°C). Zeigt, welchen Wert das Gerät für den Auto-Modus tatsächlich verwendet. |
| `liquid`      | Temperatur der Kältemittelflüssigkeit (°C), sofern unterstützt.                                                                   |
| `inlet`       | Ansauglufttemperatur (°C), sofern unterstützt.                                                                                    |
| `hum`         | Relative Luftfeuchtigkeit (%), sofern ein Feuchtesensor angeschlossen ist.                                                        |
| `comp`        | Kompressordrehzahl (U/min), sofern vom Gerät gemeldet.                                                                            |
| `fanrpm`      | Drehzahl des Innenlüfters (U/min), sofern gemeldet.                                                                               |
| `consumption` | Aktuelle Leistungsaufnahme (W).                                                                                                   |
| `Whheating`   | Kumulierte Heizenergie (Wh) - bleibt über Neustarts hinweg auf dem Gerät erhalten.                                                |
| `Whcooling`   | Kumulierte Kühlenergie (Wh).                                                                                                      |
| `Whoutside`   | Energiezähler der Außeneinheit (Wh).                                                                                              |
| `anglev`      | Aktueller Winkel der vertikalen Lamellen.                                                                                         |
| `angleh`      | Aktueller Winkel der horizontalen Lamellen.                                                                                       |
| `antifreeze`  | Frostschutz aktiv. Das Gerät arbeitet in einem Schutzmodus und folgt nicht den normalen Befehlen.                                 |
| `autob`       | MAC-Adresse des BLE-Sensors, der als Referenzgerät zugewiesen ist.                                                                |

### BLE-Sensor (`<DeviceName>.` - nur lesbar)

Nur vorhanden, wenn ein Bluetooth-BLE-Sensor mit dem Faikout-Gerät gekoppelt ist.

| Zustand    | Beschreibung                                   |
| ---------- | ---------------------------------------------- |
| `ble_temp` | Vom BLE-Sensor gemessene Temperatur (°C).      |
| `ble_hum`  | Relative Luftfeuchtigkeit des BLE-Sensors (%). |
| `ble_bat`  | Batteriestand des BLE-Sensors (%).             |
| `ble_volt` | Batteriespannung des BLE-Sensors (V).          |

### Geräteinformationen (`<DeviceName>.info` - nur lesbar)

Diagnosedatenpunkte, die automatisch für jedes Gerät angelegt werden.

| Zustand           | Beschreibung                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `info.connection` | `true`, wenn das Gerät aktiv per MQTT sendet. Wird auf `false` gesetzt, wenn die MQTT-Verbindung verloren geht oder das Gerät offline ist. |
| `info.deviceId`   | Eindeutige Hardware-ID des Faikout-Geräts (MAC-basiert).                                                                                   |
| `info.appName`    | Vom Gerät gemeldeter Name der Firmware-Anwendung.                                                                                          |
| `info.ip`         | IP-Adresse des Faikout-Geräts im lokalen Netzwerk.                                                                                         |
| `info.protocol`   | Mit dem Daikin-Gerät ausgehandelte Protokollversion (z. B. `S21`, `CN_WIRED`).                                                             |
| `info.fantype`    | Im Gerät konfigurierter Lüftertypcode (beeinflusst die verfügbaren Lüfterstufen).                                                          |
| `info.lastUpdate` | Zeitstempel der zuletzt empfangenen MQTT-Statusnachricht.                                                                                  |
| `info.lastError`  | Letzte vom Gerät per MQTT gemeldete Fehlermeldung, sofern vorhanden.                                                                       |

### Demand-Control-Datenpunkte (`<DeviceName>.demand_ctrl` - nur, wenn Demand Control aktiviert ist)

Diese Datenpunkte werden nur angelegt, wenn Demand Control für ein Gerät in der Adapterkonfiguration aktiviert ist. Sie zeigen den aktuellen Zustand der automatischen Regelung der Kompressorlast.

| Zustand                       | R/W | Beschreibung                                                                                                                                                                                                       |
| ----------------------------- | --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `demand_ctrl.active`          | R   | `true`, solange Demand Control für dieses Gerät läuft.                                                                                                                                                             |
| `demand_ctrl.demand_calc`     | R   | Der von der Regelkurve aktuell berechnete Bedarfswert (%), vor einer Boost- oder Taper-Korrektur. Nützlich zur Überwachung und für die Diagrammdarstellung.                                                        |
| `demand_ctrl.outdoor_temp`    | R   | Der Außentemperaturwert, der für den letzten Berechnungszyklus verwendet wurde.                                                                                                                                    |
| `demand_ctrl.room_temp`       | R   | Der Raumtemperaturwert, der für den letzten Berechnungszyklus verwendet wurde.                                                                                                                                     |
| `demand_ctrl.guard_active`    | R   | `true`, wenn der Guard-Modus aktiv ist, d. h. die Raumtemperatur die Guard-Schwelle überschritten hat und das System auf einen höheren Heatback-Wert umgeschaltet hat, um den Raum vor Überhitzung zu schützen.    |
| `demand_ctrl.override_active` | R/W | Auf `true` setzen, um die automatische Bedarfsberechnung auszusetzen und stattdessen `override_value` zu verwenden. Nützlich für vorübergehende manuelle Eingriffe, ohne die Funktion vollständig zu deaktivieren. |
| `demand_ctrl.override_value`  | R/W | Der feste Bedarfswert (%), der an das Gerät gesendet wird, während `override_active` auf `true` steht.                                                                                                             |

### Gerätekonfiguration (`<DeviceName>.config` - Erweitert)

> **Wichtig:** Schreibvorgänge auf Datenpunkte in diesem Ordner senden Einstellungsbefehle direkt über MQTT an das Faikout-Gerät. Änderungen wirken sofort auf die Hardware. Diese Datenpunkte sollten nur geändert werden, wenn Sie wissen, was Sie tun. Falsche Werte können das Verhalten der Klimaanlage oder des Faikout-Controllers beeinflussen.

Der Ordner `config` enthält die Geräteeinstellungen, die der Adapter während der Erkennung vom Faikout-Gerät liest und über MQTT zurückschreiben kann. Dazu gehören Betriebsparameter wie MQTT-Topic-Präfixe, Sensorzuweisungen, Timer-Schwellenwerte, BLE-Konfiguration sowie interne Faikout-Einstellungen wie `livestatus` und `fixstatus`.

Diese Datenpunkte sind für fortgeschrittene Anwender gedacht, die Geräteeinstellungen über Skripte automatisieren oder überwachen möchten. Für die normale Nutzung werden alle relevanten Einstellungen über die Konfigurationsreiter des Adapters verwaltet.

## Demand Control

Im Heizbetrieb passt der Adapter den Wert `demand` (Leistungsgrenze der Außeneinheit) automatisch anhand der Außentemperatur an (witterungsgeführte Heizkurve). Optionale Erweiterungen:

- **Boost:** erhöht den Bedarf schrittweise, wenn die Raumtemperatur unter den Sollwert fällt
- **Taper:** reduziert den Bedarf linear, wenn die Raumtemperatur den Sollwert übersteigt
- **Guard:** Überhitzungsschutz, schaltet auf einen höheren Heatback-Wert um, wenn die Guard-Schwelle erreicht wird

Ergebnis: gleichmäßiger Verdichterbetrieb statt Taktung und Volllastspitzen.

![Demand Control Konfiguration](../../../en/adapterref/iobroker.faikout-ac/doc/demand-control.png)

## Humidity Control (Taupunkt)

Der Adapter berechnet den Taupunkt aus Raumtemperatur und Luftfeuchtigkeit (Faikout-BLE-Sensor oder beliebiger ioBroker-Datenpunkt). Ist der Abstand zwischen Raumtemperatur und Taupunkt zu gering oder die relative Luftfeuchtigkeit zu hoch, schaltet er das Gerät automatisch in den Entfeuchtungsmodus (**Dry**). Sobald der Abstand wieder ausreichend ist, folgt ein Nachlauf des Lüfters, um den Wärmetauscher zu trocknen.

- Konfigurierbare Start- und Stopp-Schwellenwerte (Taupunktabstand in K, maximale Luftfeuchtigkeit in %)
- Zeitfenster, maximale Laufzeit mit erzwungener Pause und Nachlaufzeit
- Erkennt manuelle Eingriffe am Gerät und überwacht die Aktualität der Sensordaten

![Humidity Control Konfiguration](../../../en/adapterref/iobroker.faikout-ac/doc/feuchteregelung.png)

## Multi-Split-Unterstützung

Mehrere Inneneinheiten an einer Außeneinheit können zu einer Gruppe zusammengefasst werden. Demand Control berechnet unabhängig pro Inneneinheit (eigene Raumtemperatur, eigene Heizkurve), verwendet aber den höchsten Mindestbedarf aller Gruppenmitglieder als untere Grenze. So wird die Außeneinheit nicht zu stark gedrosselt, solange eine andere Einheit noch Heizleistung benötigt. Der Außentemperatursensor wird innerhalb der Gruppe gemeinsam genutzt.

## Weitere Funktionen

- Automatische Geräteerkennung (nur aktive Felder werden als Datenpunkte angelegt)
- Mehrere Faikout-Geräte pro Adapter-Instanz
- Zeitplan: wochentagsabhängige Schaltzeiten pro Gerät mit mehreren Aktionen (Power, Lüfter, Powerful, Sollwert, manueller Demand-Wert)
- Externer Temperatursensor: Ein beliebiger ioBroker-Datenpunkt wird zyklisch als Raumtemperatur (`env`) an das Faikout-Gerät weitergeleitet

## Changelog

### 0.1.994
- Set fixstatus=true on discovery: MQTT status payload always contains single values instead of min/max arrays or fractional booleans

### 0.1.993
- Device password support in discovery (POST auth for all settings pages), unique MQTT client-ID via stored host token, improved discovery error messages (4 distinct cases), MQTT activity warning after discovery, Info tab wording corrections

### 0.1.992
- Fix MQTT client-ID uniqueness (host-scoped), foreign state read for env sensor, lockmode state sync, English log messages

### 0.1.991
- Fix German string in discovery callback

### 0.1.99
- Fix device connection role (indicator.reachable), consumption role (value.power), preserve common.custom on object update, remove direct install link from doc

### 0.1.98
- Fix env_set state: read/write flags, role level

### 0.1.97
- Maintenance release

### 0.1.96
- Fix state roles (fan, mode, env_set, info.connection), update existing objects on upgrade

### 0.1.94
- Fix object structure: missing humidity_ctrl channel, read/write flags on config states, 11-language state names

### 0.1.93
- Fix CI test setup for repochecker compliance

### 0.1.92
- Fix CI test setup for repochecker compliance

### 0.1.91
- Switch to npm trusted publishing (OIDC)

### 0.1.9
- Fix npm OIDC trusted publishing

### 0.1.8
- Switch to npm trusted publishing (OIDC)

### 0.1.7
- Responsive layout fixes for all admin tabs, installation instructions updated

### 0.1.6
- Repochecker fixes: multilingual translations (11 languages), node:http, this.setTimeout, prettier config

### 0.1.5
- Schedule modes for grouped activation/deactivation of schedule entries
- Adapter title fix (Faikout AC)
- Language detection fix via socket

### 0.1.4
- Full bilingual UI (EN/DE) for all admin tabs
- CI pipeline (Node 22/24/26 on Ubuntu/Windows/macOS)

## License

MIT License

Copyright (c) 2026 RWS <RWS@nurfuerspam.de>

See [LICENSE](LICENSE) file for details.