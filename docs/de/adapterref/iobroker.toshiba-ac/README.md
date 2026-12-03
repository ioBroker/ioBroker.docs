---
chapters: {"pages":{"en/adapterref/iobroker.toshiba-ac/README.md":{"title":{"en":"ioBroker.toshiba-ac"},"content":"en/adapterref/iobroker.toshiba-ac/README.md"},"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.toshiba-ac/README.md
title: ioBroker.toshiba-ac
hash: SmpOFPXkdnbhSulj/RAPV100V6rnBzpRB/PpuPqSuJs=
---
![Testen und Release](https://github.com/Exc3pt10n/ioBroker.toshiba-ac/actions/workflows/test-and-release.yml/badge.svg?branch=main)

<img src="admin/toshiba-ac.png" width="80" alt="Logo"/>

# ioBroker.toshiba-ac

Liest Toshiba-Split-Klimageräte (einzeln und Multi-Split) und steuert diese über die **Toshiba Home AC Control**-Cloud. Dies ist dieselbe Cloud, die auch die Toshiba Home AC Control App ([App Store](https://apps.apple.com/app/id1436487864)) verwendet. Jede Inneneinheit erscheint als eigenes Gerät mit Ein/Aus, Betriebsmodus, Temperaturen, Lüfter, Schwenkung, Sondermodi und, sofern unterstützt, Energieverbrauch. Änderungen werden in Echtzeit übermittelt.

> **Hinweis zur Entwicklung:** Dieser Adapter wurde mit Unterstützung von **Claude** (KI von Anthropic, über Claude Code) entwickelt. Anforderungen, Tests an einer realen Installation und die Prüfung jeder Änderung übernimmt der Maintainer.

## Anforderungen

- Klimageräte, die bereits in der **Toshiba Home AC Control**-App eingerichtet sind und funktionieren (WLAN-Adapter RB-N101S-G / RB-N106S-G oder integriertes WLAN, z. B. Shorai Edge, Seiya, Daiseikai, Haori).
- Benutzername (E-Mail) und Passwort des App-Kontos.
- js-controller ≥ 6.0.11, Admin ≥ 7.6.20, Node.js ≥ 22.
- Ausgehende Verbindungen zu `mobileapi.toshibahomeaccontrols.com` (HTTPS) und `toshibasmaciothubv1.azure-devices.net` (MQTT, Port 8883, alternativ WebSocket über Port 443).

## Installation

Installieren Sie den Adapter wie jeden anderen Adapter über die ioBroker-Admin-Oberfläche (_Adapter_). Legen Sie anschließend eine Instanz an und geben Sie die Zugangsdaten der Toshiba Home AC Control App ein.

## Konfiguration

| Einstellung                              | Standard   | Beschreibung                                                                                 |
| ---------------------------------------- | ---------- | -------------------------------------------------------------------------------------------- |
| Benutzername / Passwort                  | –          | Zugangsdaten der Toshiba Home AC Control App (das Passwort wird verschlüsselt gespeichert)   |
| Aktualisierungsintervall der Datenpunkte | 10 Minuten | Ersatzweise Abfrage per HTTP (1-1440 min). Änderungen treffen normalerweise in Echtzeit ein. |
| Aktualisierung des Energieverbrauchs     | 30 min     | Nur für Geräte mit Energiemeldung (5-1440 min)                                               |
| MQTT über WebSocket                      | aus        | Aktivieren, wenn Port 8883 in Ihrem Netzwerk blockiert ist                                   |

## Objekte

Jede **Inneneinheit** erscheint als eigenes Gerät, benannt nach dem Gerätenamen in der App (z. B. `toshiba-ac.0.Living_room`). Bei einem **Multi-Split-System** erhält jede Inneneinheit einen eigenen Objektbaum.

| Zustand                 | Typ             | Beschreibbar | Beschreibung                                                                                                                                      |
| ----------------------- | --------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `power`                 | boolescher Wert | ✔            | Ein/Aus                                                                                                                                           |
| `mode`                  | Nummer          | ✔            | Betriebsmodus: `1` AUTO, `2` COOL, `3` HEAT, `4` DRY, `5` FAN\_ONLY                                                                               |
| `targetTemperature`     | Nummer          | ✔            | Zieltemperatur in °C (17-30, 5-13 im Frostschutzmodus 8 °C)                                                                                       |
| `indoorTemperature`     | Nummer          |              | Raumtemperatur in °C                                                                                                                              |
| `outdoorTemperature`    | Nummer          |              | Außentemperatur in °C                                                                                                                             |
| `fanMode`               | Zeichenkette    | ✔            | `AUTO`, `QUIET`, `LOW`, `MEDIUM_LOW`, `MEDIUM`, `MEDIUM_HIGH`, `HIGH`                                                                             |
| `swingMode`             | Zeichenkette    | ✔            | `OFF`, `SWING_VERTICAL`, `SWING_HORIZONTAL`, `SWING_VERTICAL_AND_HORIZONTAL`, `FIXED_1` … `FIXED_5`                                               |
| `powerSelection`        | Zeichenkette    | ✔            | Leistungsbegrenzung `POWER_50`, `POWER_75`, `POWER_100`                                                                                           |
| `meritA`                | Zeichenkette    | ✔            | Sondermodus: `OFF`, `ECO`, `HIGH_POWER`, `CDU_SILENT_1/2` (leise Außeneinheit), `HEATING_8C` (8 °C Frostschutz), `SLEEP_CARE`, `FLOOR`, `COMFORT` |
| `meritB`                | Zeichenkette    | ✔            | Kaminmodus `OFF`, `FIREPLACE_1`, `FIREPLACE_2` (nur, wenn unterstützt)                                                                            |
| `airPureIon`            | boolescher Wert | ✔            | Plasma-Ionen-Luftreiniger (nur, wenn unterstützt)                                                                                                 |
| `selfCleaning`          | boolescher Wert |              | Selbstreinigung läuft                                                                                                                             |
| `energyConsumptionYear` | Nummer          |              | Verbrauch des laufenden Jahres in Wh (nur, wenn unterstützt)                                                                                      |
| `info.*`                |                 |              | Name, IDs, Firmware, Modell der Innen- und Außeneinheit (sofern von der Cloud bereitgestellt), Rohzustand, letzte Aktualisierung                  |

Die Wertelisten (`states`) der beschreibbaren Objekte enthalten nur die Werte, die das Gerät laut Cloud unterstützt.

Ein mit `ack=false` geschriebener Wert wird an das Gerät gesendet. Sobald das Gerät die Änderung meldet, wird der Zustand mit `ack=true` bestätigt. Ohne Bestätigung liest der Adapter den tatsächlichen Zustand nach 15 Sekunden erneut aus.

### Beispiel (JavaScript-Adapter)

```js
// heat the living room to 22 °C
setState('toshiba-ac.0.Living_room.mode', 3); // HEAT
setState('toshiba-ac.0.Living_room.targetTemperature', 22);
setState('toshiba-ac.0.Living_room.power', true);
```

## Multi-Split-Systeme

Alle Inneneinheiten eines Multi-Split-Systems nutzen eine gemeinsame Außeneinheit, die **nicht gleichzeitig heizen und kühlen** kann. Wird eine Inneneinheit auf einen kollidierenden Betriebsmodus umgestellt, nimmt das Gerät die Änderung nicht an oder zeigt einen Modus-Konflikt an. Der Adapter liest dann den tatsächlichen Zustand zurück.

## So funktioniert es

1. Anmeldung an der Toshiba REST API (`mobileapi.toshibahomeaccontrols.com`) mit den App-Zugangsdaten.
2. Der Adapter meldet sich wie ein weiteres Smartphone an (eigene zufällige Client-ID in `info.clientId`) und erhält ein Zugriffstoken für Toshibas Azure IoT Hub.
3. Änderungen von Datenpunkten und Temperaturen treffen über den IoT Hub (MQTT) in Echtzeit ein. Befehle werden auf dieselbe Weise gesendet.

Das Protokoll ist nicht offiziell dokumentiert. Die Implementierung folgt der Open-Source-Python-Bibliothek [toshiba-ac](https://github.com/KaSroka/Toshiba-AC-control) von Kamil Sroka. Änderungen durch Toshiba können den Adapter jederzeit beeinträchtigen.

## Fehlerbehebung

- **Nur eine aktive Sitzung pro Konto:** Laut anderen Integrationen akzeptiert die Toshiba-Cloud nur eine aktive Sitzung pro Konto. Ist die App gleichzeitig geöffnet, können Befehle oder Anfragen fehlschlagen. Abhilfe: Legen Sie in der App ein zweites Konto an und teilen Sie die Geräte mit diesem, oder nutzen Sie die App nur selten.
- **"Login failed":** Prüfen Sie die Zugangsdaten, indem Sie sich in der App ab- und wieder anmelden.
- **Keine Echtzeit-Updates / `info.connection` bleibt `false`:** Ist Port 8883 blockiert? Aktivieren Sie "MQTT over WebSocket".
- **HTTP 403 beim Energieverbrauch:** Die Toshiba-Cloud lehnt diese Anfrage häufig ab. Der Adapter versucht es später erneut. `energyConsumptionYear` behält bis dahin den letzten Wert.
- **HTTP 403 / 429:** Die Toshiba-Cloud begrenzt die Anfragerate. Der Adapter wartet dann mindestens 10 Minuten. Wählen Sie kein zu kurzes Abfrageintervall.
- Für Details setzen Sie das Log-Level der Instanz auf `debug`. Die Rohzustände stehen außerdem in `info.rawState`.

## Entwicklung

Siehe [DEVELOPMENT.md](/#/docs/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.3 (2026-11-28)

- (Exc3pt10n) Maintenance release without functional changes: a variable in the HTTP client was renamed because the ioBroker repository checker took it for an own wait function (W5051)

### 0.2.2 (2026-11-27)

- (Exc3pt10n) Requests to the Toshiba cloud are paced with the adapter's `delay()` function instead of an own wait function
- (Exc3pt10n) Version tags now start their own workflow run (as required by the ioBroker repository checker)

### 0.2.1 (2026-11-25)

- (Exc3pt10n) Maintenance release: first release that is published to npm by the release pipeline (trusted publishing with provenance). No functional changes

### 0.2.0 (2026-11-25)

- (Exc3pt10n) Published on npm. **Breaking** for testers who installed from GitHub (`…/tarball/main` or `…/tarball/release`): installing from GitHub is no longer possible, install the adapter from npm / the Admin interface instead
- (Exc3pt10n) **Breaking:** `mode` is now a number with role `level.mode.airconditioner` (`1` AUTO, `2` COOL, `3` HEAT, `4` DRY, `5` FAN_ONLY). Scripts that write `'HEAT'` etc. keep working, but read the value as a number now
- (Exc3pt10n) Object names in English; instance settings, title and description translated into all ioBroker languages
- (Exc3pt10n) Configurable intervals are limited in the adapter as well (1–1440 / 5–1440 minutes)
- (Exc3pt10n) An unsupported `meritB` state with custom settings (e.g. history) is kept read-only instead of being deleted
- (Exc3pt10n) Unit names that differ only in upper/lower case get distinct object ids
- (Exc3pt10n) Timers use the adapter's timer functions, so nothing keeps running after the instance stops
- (Exc3pt10n) README in English, older changelog entries moved to `CHANGELOG_OLD.md`, developer notes to `DEVELOPMENT.md`

Older changes: CHANGELOG_OLD.md

## License

MIT License – see [LICENSE](https://github.com/Exc3pt10n/ioBroker.toshiba-ac/blob/main/LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>

This project is not affiliated with Toshiba Corporation. "Toshiba" is a trademark of its respective owners.