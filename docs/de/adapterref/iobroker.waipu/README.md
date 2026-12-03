---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.waipu/README.md
title: ioBroker.waipu
hash: 3fzgcasTGptzZZpOLQC3Qp+3NO8G0vNYmf2kH+FomiQ=
---
# ioBroker.waipu

**Deutsch:** [README.de.md](README.de.md)

Integriert **waipu.tv** in ioBroker: Senderliste, EPG (TV-Programm), aktuell laufende Sendungen und Cloud-Aufnahmen (DVR) - direkt als ioBroker-Datenpunkte.

> **Hinweis:** Dieser Adapter ist nicht von waipu.tv autorisiert. Er nutzt eine inoffizielle API, deren Endpunkte sich jederzeit ändern können.

**Hersteller / Dienst:** <https://www.waipu.tv>

## Herkunft

Das Wissen über die API basiert auf der Open-Source-Arbeit an **ha-waipu** (Home-Assistant-Integration von GB-1972). Dieser Adapter ist eine neue, eigenständige Implementierung für ioBroker - mit eigener Struktur, Fehlerbehandlung und Datenpunktverwaltung. Vielen Dank für die Vorarbeit an ha-waipu! 🙏

## Merkmale

- **Senderliste:** alle in Ihrem Abo enthaltenen Sender als Datenpunkte
- **EPG:** aktuelle und nächste Sendung pro Sender, plus ein EPG-JSON-Fenster (30 Min. zurück / 2 Std. voraus)
- **Cloud-Aufnahmen (DVR):** Liste, Anzahl und Details Ihrer waipu.tv-Aufnahmen
- **Verbindungsstatus:** `info.connection` zeigt den Anmelde- und Verbindungsstatus
- **Automatische Token-Erneuerung:** die Sitzung bleibt über den Refresh-Token aktiv; Token werden verschlüsselt gespeichert

## Anforderungen

- ioBroker mit js-controller >= 3.3.0
- Ein gültiges **waipu.tv-Konto** (Abo - Sender, EPG und DVR hängen von Ihrem Tarif ab)

## Installation

1. Öffnen Sie ioBroker → **Adapter** → installieren Sie den Adapter (von npm oder aus einem Archiv)
2. Fügen Sie eine Instanz hinzu (z. B. `waipu.0`)
3. Geben Sie Ihre **waipu.tv-E-Mail** und Ihr **Passwort** in den Instanzeinstellungen ein
4. Wählen Sie ein Aktualisierungsintervall (Standard: 15 Minuten) und speichern Sie - der Adapter meldet sich an und füllt die Datenpunkte

## Konfiguration

| Feld                                     | Beschreibung                                                        |
| ---------------------------------------- | ------------------------------------------------------------------- |
| **waipu.tv-E-Mail**                      | E-Mail-Adresse Ihres waipu.tv-Kontos                                |
| **waipu.tv-Passwort**                    | Passwort Ihres waipu.tv-Kontos (verschlüsselt gespeichert)          |
| **Aktualisierungsintervall (Minuten)**   | 5-1440, Standard 15                                                 |
| Geräte-ID / Access-Token / Refresh-Token | Wird vom Adapter bei der Anmeldung automatisch gefüllt (nur lesbar) |

## Datenpunkte

| Zustand             | Typ             | Beschreibung                                                                    |
| ------------------- | --------------- | ------------------------------------------------------------------------------- |
| `info.connection`   | boolescher Wert | Verbindung zu waipu.tv aktiv                                                    |
| `channels.<id>.*`   | verschieden     | Sendername, Logo, EPG-JSON, `currentProgram`, `nextProgram`, Start-/Stoppzeiten |
| `recordings.list`   | JSON            | Alle Cloud-Aufnahmen (JSON)                                                     |
| `recordings.count`  | Nummer          | Anzahl der Aufnahmen                                                            |
| `recordings.<id>.*` | verschieden     | Titel, Status, Sender, Startzeit, Dauer je Aufnahme                             |

## Fehlerbehebung

- ** `info.connection = false` + Anmeldefehler im Log:** prüfen Sie Ihre Zugangsdaten und starten Sie die Instanz anschließend neu
- **Keine Sender / kein EPG:** prüfen Sie Ihren Tarif (manche Sender sind gesperrt) und das Log auf API-Änderungen
- **API-Änderungen:** Da die API inoffiziell ist, können sich Endpunkte jederzeit ändern - ein Adapter-Update behebt das in der Regel

## Haftungsausschluss

- Inoffizielle API, nicht von waipu.tv unterstützt
- Nutzung auf eigene Gefahr, vorgesehen für den privaten Gebrauch; bitte beachten Sie die Nutzungsbedingungen von waipu.tv
- Keine Haftung für Schäden oder Ausfälle

## Changelog
### 0.1.38
- Object dump i18n completed (all recommended languages)
- CI: skip re-publish on existing npm version; id-token:write for npm trusted publishing (provenance)

### 0.1.37
- Review fixes for official latest repo: English log messages, i18n object names (en/de), `common.custom` check before deleting stale recording objects, code-level `updateInterval` bounds (5–1440 min), removed invalid `role` on channel objects

### 0.1.36
- Release alignment and checker fixes.

### 0.1.35
- Compact mode disabled: fixes connection issues during first login after adapter start.

### 0.1.34
- Compact mode enabled (S1039); .vscode settings committed (S4036).
### 0.1.28
- Checker fixes: full news translations, changelog link, token-free trusted publishing.
### 0.1.27
- Publish switched back to the proven npm token flow.
### 0.1.25
- npm publish via environment pinning (release).
### 0.1.24
- Trusted publishing fully configured; publish now with environment pinning.
### 0.1.23
- OIDC login verified; publish attempt after npm configuration.
### 0.1.22
- Trusted publishing configured at npm.
### 0.1.21
- Repository URL pinned to final location.
### 0.1.20
- News window trimmed to 7 entries.
### 0.1.19
- Re-check triggered from CI.
### 0.1.15
- Changelog 0.1.10 completed; 0.1.11 removed (never on npm).
### 0.1.14
- News trimmed to exactly 7.
### 0.1.13
- Changelog 0.1.9 added.
### 0.1.12
- Changelog 0.1.11 completed.
### 0.1.11
- README changelog completed.
### 0.1.10
- News entries aligned to published npm versions.
### 0.1.9
- Re-check triggered from CI.
### 0.1.5
- npm provenance activated.
### 0.1.4
- Release v0.1.3 removed (never released); versions cleaned up.
### 0.1.2
- Release-Automation enabled.
### 0.1.0
- First public version: channels, EPG, recordings.

Older entries: CHANGELOG_OLD.md

## License

MIT — full text: [LICENSE](LICENSE).

Copyright (c) 2026 Thorhammer1967 <junk-alles@t-online.de>