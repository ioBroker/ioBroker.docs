---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.sungrow-wifi-v31-local.svg
BADGE-Test and Release: https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/actions/workflows/test-and-release.yml/badge.svg
---
# ioBroker.sungrow-wifi-v31-local (Deutsch)

**English description:** [README.md](https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/blob/main/README.md)

Liest [Sungrow](https://en.sungrowpower.com/)-String-Wechselrichter **lokal** über Modbus TCP des WLAN-Sticks aus, ganz ohne Cloud.
Getestet mit einem **SG3K6-D** und WLAN-Stick mit Firmware WiFi V31_001_247.

- Erkennt automatisch, ob der Stick die AES-Verschlüsselung neuerer Sungrow-Firmware nutzt, und spricht dann verschlüsselt.
- Trennt nach jeder Abfrage, weil die Sticks oft nur **eine** Verbindung gleichzeitig zulassen. Eine hängende Verbindung blockiert sonst alle weiteren.

## Voraussetzungen

- ioBroker mit js-controller ≥ 6.0.11 und Admin ≥ 7.6.20
- Node.js 22 oder neuer
- Sungrow-String-Wechselrichter mit WLAN-Stick im selben Netzwerk

## Installation

Den Adapter in der ioBroker-Admin-Oberfläche aus der Adapterliste installieren und danach eine Instanz anlegen.

## Konfiguration

| Feld | Bedeutung |
|---|---|
| IP-Adresse | IP des WLAN-Sticks. Im Router fest zuweisen. |
| Port / Slave-ID | 502 / 1 |
| Verschlüsselung | „Automatisch erkennen“ (Standard), „Immer verschlüsselt“ oder „Aus“ |
| Abfrageintervall | Standard 30 s, 5 s bis 3600 s |
| Verbindung offen halten | Standard aus. Nur einschalten, wenn kein anderes Programm auf den Stick zugreift. |

Es darf kein anderer Modbus-Client gleichzeitig auf den Stick zugreifen, z. B. der ioBroker-Modbus-Adapter oder evcc.

## Datenpunkte

`sungrow-wifi-v31-local.0.inverter.*`

| Datenpunkt | Register | Einheit |
|---|---|---|
| `activePower` | 5031–5032 | W |
| `dcPower` | 5017–5018 | W |
| `dailyYield` | 5003 | kWh |
| `totalYield` | 5004–5005 | kWh |
| `mppt1Voltage` / `mppt1Current` | 5011 / 5012 | V / A |
| `mppt2Voltage` / `mppt2Current` | 5013 / 5014 | V / A |
| `gridVoltage` / `gridCurrent` | 5019 / 5022 | V / A |
| `gridFrequency` | 5036 | Hz |
| `temperature` | 5008 | °C |
| `powerFactor` | 5035 | |
| `reactivePower` | 5033–5034 | var |
| `runningTime` | 5006–5007 | h |
| `workState` / `workStateText` | 5038 | Code / Text |
| `deviceTypeCode`, `nominalPower` | 5000, 5001 | –, kW |

`workStateText` enthält den Betriebszustand als englischen Text:

| Text | Bedeutung |
|---|---|
| `Running` | Betrieb |
| `Running with warning` | Betrieb mit Warnung |
| `Derating` | Leistungsreduzierung |
| `Dispatch run` | Netzbetreiber-Abregelung |
| `Starting` | Startet |
| `Standby` / `Initial standby` | Standby / Initialer Standby |
| `Stopped` / `Key stop` | Gestoppt / Gestoppt (Taste) |
| `Emergency stop` | Notaus |
| `Fault` / `Communication fault` | Fehler / Kommunikationsfehler |

`sungrow-wifi-v31-local.0.info.*`

| Datenpunkt | Bedeutung |
|---|---|
| `connection` | `true`, solange der Wechselrichter antwortet |
| `lastUpdate` | Zeitpunkt der letzten erfolgreichen Abfrage |

Die Register stammen aus Sungrows Protokoll für String-Wechselrichter. Es sind Input-Register mit den dokumentierten
Nummern; die Protokolladresse ist die Nummer minus 1. U32-Werte stehen mit dem niederwertigen Wort zuerst.

Nachts ist der Wechselrichter aus und antwortet nicht. `info.connection` steht dann auf `false`, die letzten Werte bleiben erhalten. Das wird einmal als Info protokolliert, nicht als Warnung.

Namen von Datenpunkten, die du selbst geändert hast, behält der Adapter beim Neustart bei.

## Danksagung

Die Verschlüsselung ist nach der Community-Bibliothek
[SungrowModbusTcpClient](https://github.com/rpvelloso/Sungrow-Modbus) nachgebaut.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.3 (2026-12-16)
- (Exc3pt10n) Stopping the instance now also aborts a running poll and key handshake; info.connection is set to false
- (Exc3pt10n) Names of data points changed by the user are kept on restart
- (Exc3pt10n) More specific roles: value.energy.produced for the yields, value.power.active for the AC power, value.power for the nominal power
- (Exc3pt10n) "No data from inverter" (e.g. at night) is logged as info instead of warning
- (Exc3pt10n) A host consisting only of spaces is reported as missing
- (Exc3pt10n) Documentation links in the admin (common.docs); test files are no longer part of the npm package

### 0.6.2 (2026-12-13)
- (Exc3pt10n) Socket timeouts use the adapter timers, so no timer survives stopping the instance
- (Exc3pt10n) Admin texts moved to translation files (admin/i18n), layout fixed for small screens
- (Exc3pt10n) Removed duplicate test dependencies already contained in @iobroker/testing

### 0.6.1 (2026-12-07)
- (Exc3pt10n) Updated dependencies (security fixes for cross-spawn and node-forge)

### 0.6.0 (2026-11-26)
- (Exc3pt10n) **Breaking:** The adapter is now distributed via npm; installing from GitHub is no longer supported
- (Exc3pt10n) **Breaking:** Data point names, log messages and the texts in `inverter.workStateText` are now English (e.g. `Running` instead of `Betrieb`); adjust scripts that compare these texts
- (Exc3pt10n) **Breaking:** Requires js-controller 6.0.11 and admin 7.6.20
- (Exc3pt10n) Instance settings translated into all ioBroker languages
- (Exc3pt10n) Poll interval, port and slave ID are validated in the adapter as well
- (Exc3pt10n) `info.lastUpdate` is created on installation

Older entries: CHANGELOG_OLD.md

## License

MIT License, see [LICENSE](LICENSE)

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>