---
BADGE-Release QA: https://github.com/Zorax24/ioBroker.heiko/actions/workflows/test-and-release.yml/badge.svg
BADGE-GitHub release: https://img.shields.io/github/v/release/Zorax24/ioBroker.heiko
BADGE-License: https://img.shields.io/github/license/Zorax24/ioBroker.heiko
chapters: {"pages":{"de/adapterref/iobroker.heiko/README.md":{"title":{"de":"ioBroker.heiko"},"content":"de/adapterref/iobroker.heiko/README.md"},"de/adapterref/iobroker.heiko/guide.md":{"title":{"de":"HEIKO · Einrichtung und Fehlerhilfe"},"content":"de/adapterref/iobroker.heiko/guide.md"},"de/adapterref/iobroker.heiko/controls.md":{"title":{"de":"Steuerungen und State-Semantik"},"content":"de/adapterref/iobroker.heiko/controls.md"},"de/adapterref/iobroker.heiko/operations.md":{"title":{"de":"Installation und Betrieb"},"content":"de/adapterref/iobroker.heiko/operations.md"},"de/adapterref/iobroker.heiko/validation.md":{"title":{"de":"Validierung und Belege"},"content":"de/adapterref/iobroker.heiko/validation.md"}}}
---
# ioBroker.heiko

[English](https://github.com/Zorax24/ioBroker.heiko/blob/main/README.md) · [Deutsch](/#/adapters/heiko) · [Polski](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/pl/README.md)

[![Release QA](https://github.com/Zorax24/ioBroker.heiko/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/Zorax24/ioBroker.heiko/actions/workflows/test-and-release.yml) [![GitHub release](https://img.shields.io/github/v/release/Zorax24/ioBroker.heiko)](https://github.com/Zorax24/ioBroker.heiko/releases/latest) [![License](https://img.shields.io/github/license/Zorax24/ioBroker.heiko)](../../LICENSE)

Lies Temperaturen, Verdichterfrequenz und Betriebszustand deiner [HEIKO](https://heiko.pl/)-Wärmepumpe lokal in ioBroker aus. Der **USR-W600** sendet die Daten direkt an den Adapter. Bei Bedarf kannst du auch Betriebsart und Sollwerte ändern.

**Erprobt** · HEIKO THERMAL 12 mit USR-W600. Für andere Modelle und Firmwarestände fehlt der Nachweis.

**Mindestversionen** · Node.js 22.22.2 · js-controller 6.0.11 · Admin 7.6.20

## Schnellstart

1. **Installieren.** Sobald **heiko** im gewählten Repository gelistet ist, unter **Admin → Adapter** installieren. Eine Instanz anlegen und den Zugriff auf das eigene Netz beschränken.
2. **W600 verbinden.** Bisheriges Ziel für die Rückkehr zur alten Konfiguration sichern. Als TCP-Ziel die LAN-Adresse des ioBroker-Rechners eintragen. Der Standardport ist `8899`. Niemals `0.0.0.0` als Ziel verwenden oder den Port ins Internet freigeben.
3. **Empfang prüfen.** Die Zeitstempel müssen sich aktualisieren und die Messwerte mit dem Regler übereinstimmen. Eine Verbindung allein belegt das noch nicht. `null` bedeutet, dass kein Wert verfügbar ist.

**Du nutzt die Hersteller-App?** Durch die Umstellung kann die Verbindung zur App ausfallen. Prüfe vorher die [Weiterleitung an MyHeatPump](/#/docs/adapterref/iobroker.heiko/guide.md#herstellerweiterleitung). Weiterleitung, Cloud-Zugriff und Schreibzugriffe sind bei neuen Instanzen ausgeschaltet.

## Wichtige Datenpunkte

| Unter `heiko.0` | Bedeutung |
| --- | --- |
| `info.bridgeListening` · `info.connection` | Empfangsbereit · W600 verbunden |
| `meta.last_seen` · `meta.last_setparams` | Letzter Kontakt · letzte Einstellungsdaten |
| `realtime.Tuo` · `status.effectiveFlowSetpoint` | Vorlauftemperatur · wirksamer Sollwert |
| `control.directWriteReady` | Lokales Schreiben möglich |

Lies vor dem ersten Schreibzugriff die [Hinweise zur Steuerung](/#/docs/adapterref/iobroker.heiko/controls.md). Eine Änderung ist erst bestätigt, wenn der Regler den neuen Wert zurückmeldet.

**Seit 0.16.0** · Standardmäßig ist eine W600-Verbindung erlaubt. Trage unter `allowedSourceIp` eine einzelne IPv4- oder IPv6-Adresse ein, um den Zugriff zu begrenzen. Ein leeres Feld erlaubt alle Adressen. Bei einer ungültigen Adresse startet der TCP-Server nicht. Aktiviere `allowSecondClient` nur zur Überwachung mit zwei Clients. Zwei aktive Verbindungen sperren lokale Schreibzugriffe. Lass `allowReservedCommands` ausgeschaltet. Die Wirkung von Befehl 08 und 09 ist unbekannt.

**Update auf 0.15.0+** · Sichere zuerst ioBroker. Stelle Skripte, Aliase und Visualisierungen mithilfe der [ID-Tabelle](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/migration.md) von `Einstellungen.*` auf `confirmedSettings.*` um.

## Anleitungen und Hilfe

[Einrichtung und Bilder](/#/docs/adapterref/iobroker.heiko/guide.md) · [Installation, Fehlerhilfe und Rückkehr zur alten Version](/#/docs/adapterref/iobroker.heiko/operations.md) · [Datenpunkte](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/MAPPING.md) · [Testergebnisse](/#/docs/adapterref/iobroker.heiko/validation.md)

Entferne vor einer [Fehlermeldung](https://github.com/Zorax24/ioBroker.heiko/issues) Gerätekennungen, Adressen und private Messwerte.

Unabhängiges Community-Projekt mit KI-Unterstützung. [Integration für Home Assistant](https://github.com/Zorax24/home-assistant-heiko)

[Versionsgeschichte](https://github.com/Zorax24/ioBroker.heiko/blob/main/README.md#changelog) · [MIT-Lizenz](https://github.com/Zorax24/ioBroker.heiko/blob/main/LICENSE) · [Rechte Dritter](https://github.com/Zorax24/ioBroker.heiko/blob/main/THIRD_PARTY_NOTICES.md)

## Changelog

### 0.16.0 (2026-12-16)

- Accept one W600 client by default. Allow an optional second client and restrict connections to a configured source IP. Undocumented commands 08 and 09 now require separate opt-in.
- Register the listening TCP port on supported controllers. Schedule cloud polls after completion and skip unchanged object metadata.
- Use English option labels and adapter messages. Mark heater runtimes with the ioBroker minute unit m. State IDs and numeric values stay unchanged.
- Move the protocol mapping to docs/en and update the setup guides.

### 0.15.0 (2026-12-16)

- Breaking change: settings move from Einstellungen.* to confirmedSettings.*. Back up ioBroker and update scripts, aliases and dashboards using the migration table.
- Migrate confirmed values and custom settings once. Mark migrated readings as stale until fresh data arrives. Never replay pending commands.
- Preserve history configuration when readings disappear, correct state roles and declare optional cloud access.
- Simplify the guides, document installation through Admin and remove unused code.

### 0.14.3 (2026-12-15)

- Show controller setup and database startup in the integration test logs for ioBroker review. Adapter behavior is unchanged.

### 0.14.2 (2026-12-15)

- Require a successful test run on the release tag before publishing. Adapter behavior is unchanged.

### 0.14.1 (2026-12-15)

- Update the installation guide and consolidate the release notes in the README. No changes to heat pump controls.
- Use GitHub Actions for npm publishing with a verifiable build origin.

### 0.14.0 (2026-12-15)

- Require Node.js 22.22.2 or later and migrate listener settings to `bind` and `port`.
- Disable upstream forwarding and raw-frame retention by default on new instances.
- Use portable IDs on new instances and preserve existing parameter IDs. Translate object names and descriptions and align state roles with ioBroker.
- Apply the same 16–24 °C whole-degree cooling limits to both local write paths.
- Limit raw requests to reads and check frame shape and telemetry freshness.

### 0.13.2

- Add Polish configuration labels, display names and descriptions for all 128 parameters, telemetry and operating/control states.
- Add Polish selection labels and a Polish quick-start guide. Existing object IDs, numeric options, ranges and control behavior remain unchanged.
- Extend offline translation and installed-object checks. Diagnostic messages and vendor/OS errors retain their existing languages.

## License

[MIT License](LICENSE)

Copyright (c) 2026 Zorax24 <zorax245@gmail.com>

[Third-party notices](THIRD_PARTY_NOTICES.md)