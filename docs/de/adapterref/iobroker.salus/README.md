---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.salus/README.md
title: ioBroker.salus
hash: hugbLumQfAPORHooI+MBzzEXNxcLM+qegyA1w6gFTho=
---
![Logo](../../../en/adapterref/iobroker.salus/admin/salus.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.salus.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.salus.svg)
![Testen und Veröffentlichen](https://github.com/2K-Darkness/ioBroker.salus/workflows/Test%20and%20Release/badge.svg)
![Lizenz](https://img.shields.io/badge/license-MIT-blue.svg)

# ioBroker.salus

**ioBroker-Adapter für [Salus Controls](https://salus-controls.com/) Smart Home & iT600-Fußbodenheizung (FBH) mit Universal Gateway (UGE600 / UG600 / UG800).**

Kommuniziert **zu 100 % lokal** mit dem Salus Gateway über die verschlüsselte lokale HTTP-API (AES-256-CBC), ohne auf Cloud-Dienste angewiesen zu sein.

---

## Merkmale

- **Lokale Kommunikation:** Keine Cloud-Verbindung erforderlich. Direkte Kommunikation mit dem Salus Gateway im lokalen Netzwerk.
- **Thermostat-Unterstützung (SQ610, SQ610RF, TS600, HTRP-RF usw.):**
  - Live-**Ist-Temperatur** (`value.temperature`)
  - Einstellen der **Soll-Temperatur** (`level.temperature`) mit einer Genauigkeit von 0,5 °C
  - Auslesen der relativen **Luftfeuchtigkeit** (`value.humidity`)
  - **Heizung aktiv**-Anzeige (`indicator.working`)
  - **Betriebsmodus / Haltetyp** (`level.mode.thermostat`: Auto/Zeitplan, Permanenter Halt, Standby/Aus)
  - **Tastensperre**-Status und -Steuerung (`switch.lock`)
  - **Batteriestand** (für kabellose Thermostate mit Batterie)
  - **Online-/Erreichbarkeitsstatus** (`indicator.reachable` & `indicator.maintenance.unreach`)
- **Fußbodenheizungs-Verteilerzentralen (it600WC / KL08RF / KL04RF):**
  - Online-Status und RF-Verbindungswerte (RSSI / LQI)
  - Fehler- und Fehlercodeanzeige (`ErrorCodeWC_d`)
- **Gateway-Werte:**
  - LAN-MAC-Adresse, Modell, Firmware-Version und Verbindungsstatus des Gateways.
- **Moderne Benutzeroberfläche:** Integriertes, responsives `jsonConfig.json`-Einstellungsfenster für die ioBroker-Admin-Oberfläche.

---

## Voraussetzungen und Gateway-Einrichtung

1. **Lokaler WLAN-Modus:**
   Stellen Sie sicher, dass der lokale WLAN-Modus am Gateway aktiv ist:
   - Öffnen Sie die Salus Smart Home App.
   - Tippen Sie auf Ihr Gateway -> Einstellungen (Zahnradsymbol).
   - Prüfen Sie, ob **"Disable Local WiFi Mode"** auf ** `No` ** gesetzt ist.
2. **Feste IP-Adresse:**
   Weisen Sie dem Salus Gateway in Ihrem Router eine feste IP-Adresse oder eine DHCP-Reservierung zu.

---

## Konfiguration

Im ioBroker-Admin-Panel für die `salus`-Instanz:

| Feld                     | Beschreibung                                                                                                                                                                                                | Standard           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| **Gateway-IP-Adresse**   | Die lokale IP-Adresse Ihres UGE600 (z. B. `192.168.0.28`)                                                                                                                                                   | Erforderlich       |
| **Gateway-EUID**         | Die EUID Ihres Gateways. Im lokalen WLAN-Modus lautet diese in der Regel `0000000000000000`. Falls das fehlschlägt, geben Sie den 16-stelligen Hex-Code ein, der auf dem Aufkleber unter dem Gateway steht. | `0000000000000000` |
| **Abstimmungsintervall** | Zeitabstand in Sekunden zwischen den Statusabfragen (Minimum: 10, empfohlen: 30)                                                                                                                            | `30`               |

---

## Datenpunkte

### Thermostate (`salus.0.thermostats.<uniId>.*`)

| Zustand              | Typ             | Rolle                           | R/W | Einheit | Beschreibung                                                |
| -------------------- | --------------- | ------------------------------- | --- | ------- | ----------------------------------------------------------- |
| `currentTemperature` | Nummer          | `value.temperature`             | R   | °C      | Aktuelle Raumtemperatur                                     |
| `targetTemperature`  | Nummer          | `level.temperature`             | R/W | °C      | Soll-Heiztemperatur (5,0 - 35,0 °C)                         |
| `humidity`           | Nummer          | `value.humidity`                | R   | %       | Relative Raumluftfeuchtigkeit                               |
| `heating`            | boolescher Wert | `indicator.working`             | R   | -       | `true`, wenn der Heizkreis aktiv ist                        |
| `holdType`           | Nummer          | `level.mode.thermostat`         | R/W | -       | 0 = Zeitplan, 2 = Permanenter Halt, 7 = Aus                 |
| `locked`             | boolescher Wert | `switch.lock`                   | R/W | -       | Tastensperre aktiv / umschalten                             |
| `online`             | boolescher Wert | `indicator.reachable`           | R   | -       | Zigbee-Online-Status des Thermostats                        |
| `unreachable`        | boolescher Wert | `indicator.maintenance.unreach` | R   | -       | Invertierter Online-Status (`true` bei Nichterreichbarkeit) |
| `battery`            | Nummer          | `value.battery`                 | R   | %       | Batteriestand (batteriebetriebene Modelle)                  |
| `model`              | Zeichenkette    | `info.model`                    | R   | -       | Modellkennung (z. B. `SQ610`)                               |
| `firmware`           | Zeichenkette    | `info.firmware`                 | R   | -       | Installierte Firmware-Version                               |

### Verteilerzentralen (`salus.0.wiringCenters.<uniId>.*`)

| Zustand       | Typ             | Rolle                           | R/W | Beschreibung                                                |
| ------------- | --------------- | ------------------------------- | --- | ----------------------------------------------------------- |
| `online`      | boolescher Wert | `indicator.reachable`           | R   | Erreichbarkeitsstatus                                       |
| `unreachable` | boolescher Wert | `indicator.maintenance.unreach` | R   | Invertierter Online-Status (`true` bei Nichterreichbarkeit) |
| `errorCode`   | Zeichenkette    | `info.status`                   | R   | Hardware-Fehlercode (`0000` = normal)                       |
| `hasError`    | boolescher Wert | `indicator.alarm`               | R   | `true`, wenn ein Hardwarefehler erkannt wird                |
| `rssi`        | Nummer          | `value.rssi`                    | R   | Signalstärke der letzten Nachricht (dBm)                    |

---

## Integration in Smart-Home-Systeme (HomeKit, Lovelace, Alexa)

Da dieser Adapter den offiziellen ioBroker-Rollen folgt:

- **Apple HomeKit (Yahka):** Ordnen Sie `currentTemperature` auf `CurrentTemperature`, `targetTemperature` auf `TargetTemperature` und `heating` auf `CurrentHeatingCoolingState` zu.
- **ioBroker.lovelace:** Erkennt Thermostate automatisch als Klima-Entitäten.
- **ioBroker.iot (Alexa / Google Assistant):** Weisen Sie `targetTemperature` und `currentTemperature` direkt zu.

---

## Changelog

### 0.1.10 (2026-12-16)
* (2K-Darkness) Add `unreachable` states (`indicator.maintenance.unreach`) for thermostats, wiring centers, and gateway
* (2K-Darkness) Update `@iobroker/testing` dependency, migrate `.npmignore` to `package.json` `files`, and add ESLint configuration

### 0.1.9 (2026-11-14)
* (2K-Darkness) Prune old news entries and remove unpublished 0.1.7 for repository builder compliance

### 0.1.8 (2026-11-13)
* (2K-Darkness) Sync package-lock.json with updated testing dependency for clean CI builds

### 0.1.7 (2026-11-13)
* (2K-Darkness) Address review findings: use adapter setTimeout/clearTimeout, remove EUID from info log, remove unused setSwitch, update testing dependency and workflow check action

### 0.1.6 (2026-11-12)
* (2K-Darkness) Review compliance update: support compact mode, sanitize object IDs, update adapter-core, refine documentation

### 0.1.5 (2026-11-01)
* (2K-Darkness) Prevent objects.jsonl bloat by creating objects once via setObjectNotExistsAsync with in-memory caching

### 0.1.4 (2026-10-29)
* (2K-Darkness) Add folder objects for device categories and align RSSI state role to value.rssi for repochecker compliance

### 0.1.3 (2026-10-26)
* (2K-Darkness) Automated release with package provenance via GitHub Actions

### 0.1.2 (2026-10-26)
* (2K-Darkness) CI/CD testing pipeline update and package validation

### 0.1.1 (2026-10-26)
* (2K-Darkness) Repository compliance update (Node.js 22, admin translations, js-controller and admin dependencies)

### 0.1.0 (2026-10-26)
* (2K-Darkness) Initial release
* Direct local AES-256 encrypted communication with Salus UGE600 gateway
* Auto-detection and full read/write support for SQ610 thermostats
* Auto-detection of it600WC underfloor heating wiring centers
* JSON configuration panel for ioBroker Admin

---

## License

MIT License

Copyright (c) 2026 2K-Darkness <2K-Darkness@gmx.de>

See [LICENSE](LICENSE) for full license text.