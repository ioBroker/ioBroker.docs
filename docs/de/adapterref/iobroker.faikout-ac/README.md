---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.faikout-ac/README.md
title: ioBroker.faikout-ac
hash: NpJ1XkbEczKy0vEqNUOo7FzUk7KZ1ijx0W0MtrjsIoM=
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
3. Speichern, dann für jedes Gerät auf **Erkennen** klicken
4. Datenpunkte erscheinen unter `faikout-ac.0.<Name>.*`

## Changelog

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