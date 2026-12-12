---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.alpha-ess/README.md
title: ioBroker.alpha-ess
hash: 2WVt9y3q7/0md4hsZ91iAPESBspbQjJDd9URKRshI7Q=
---
![Logo](../../../en/adapterref/iobroker.alpha-ess/admin/alpha-ess.png)

![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/alpha-ess-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/alpha-ess-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.alpha-ess.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.alpha-ess.svg)
![Bekannte Sicherheitslücken](https://snyk.io/test/github/Gaspode69/ioBroker.alpha-ess/badge.svg)

# ioBroker.alpha-ess

## Alpha ESS-Adapter für ioBroker

Dieser Adapter verbindet ioBroker mit der offiziellen [Alpha ESS Open API](https://open.alphaess.com/) . Er liest Daten zu Leistung, Energie, System, Batteriekonfiguration und Wallbox aus. Unterstützte Batterie- und Wallbox-Einstellungen können auch über ioBroker geändert werden.

Die verfügbaren Werte hängen vom Systemmodell und den von Alpha ESS für dieses System bereitgestellten Funktionen ab.

## Merkmale

- Echtzeit-Leistungsdaten für PV-Anlagen, Netz, Lasten, Batterien und angeschlossene Ladegeräte
- Tägliche Gesamtenergiemengen und Systeminformationen
- Lade- und Entladepläne und SOC-Grenzwerte
- Zusammenfassende Werte, einschließlich monatlicher und jährlicher Statistiken
- Ausweich-Leistungsdaten für Systeme ohne Echtzeit-API-Unterstützung
- Wallbox-Status, Start-/Stopp-Steuerung und aktuelle Einstellung
- Statusinformationen zur Verbindungsqualität und zu API-Fehlern

## Anforderungen

- ioBroker mit js-controller 6.0.11 oder neuer und Admin 7.6.20 oder neuer
- Node.js 22 oder neuer
- Ein Alpha ESS-Konto und ein im Open API-Entwicklerportal registriertes System.
- Eine persönliche Anwendungs-ID, ein Anwendungsgeheimnis und die Seriennummer des Alpha ESS-Systems

Der Adapter nutzt die Cloud-API und benötigt daher einen Internetzugang. Er stellt keine direkte Verbindung zum Wechselrichter her und bietet auch keine Modbus-Verbindung.

## Aufstellen

1. Melden Sie sich im [Alpha ESS Open API-Portal](https://open.alphaess.com/) an und registrieren Sie das System.
2. Erstellen oder wählen Sie eine persönliche Anwendung aus, um deren Anwendungs-ID und geheimes Geheimnis zu erhalten.
3. Ermitteln Sie die Systemseriennummer (SN) und den Prüfcode. Alpha ESS dokumentiert den Registrierungsprozess im [Open-API-Repository](https://github.com/alphaess-developer/alphacloud_open_api) .
4. Installieren Sie den Adapter von der ioBroker-Adapterseite und erstellen Sie eine Instanz.
5. Geben Sie in den Instanzeinstellungen die Anwendungs-ID, das Anwendungsgeheimnis und die Systemseriennummer ein.
6. Aktivieren Sie nur die für das System erforderlichen Datengruppen und speichern Sie die Konfiguration.

Das Anwendungsgeheimnis wird von ioBroker als verschlüsselte und geschützte native Einstellung gespeichert. Veröffentlichen Sie es nicht in Fehlerberichten oder Protokollauszügen.

## Konfiguration

| Option                               | Einheit  | Beschreibung                                                                              |
| ------------------------------------ | -------- | ----------------------------------------------------------------------------------------- |
| Persönliche Anwendungs-ID            | —        | Anwendungs-ID aus dem Alpha ESS Open API-Portal                                           |
| Geheimnis der persönlichen Anwendung | —        | Geheimnis, das zur Anwendungs-ID gehört                                                   |
| Alpha ESS System-ID                  | —        | Systemseriennummer (SN)                                                                   |
| Echtzeitdaten                        | Sekunden | Leistungs- und SOC-Werte; Mindestintervall: 10 Sekunden                                   |
| Systeminformationen                  | Sekunden | Modell- und Systemmetadaten; Mindestintervall: 10 Sekunden                                |
| Aktuelle Leistungsdaten              | behoben  | Ruft alle 5 Minuten alternative Leistungsdaten für Systeme ohne Echtzeitunterstützung ab. |
| Energiedaten                         | Minuten  | Tägliche Energiegesamtmenge; Mindestintervall: 5 Minuten                                  |
| Ladeeinstellungen                    | Minuten  | Ladeplan und SOC-Grenze; Mindestintervall: 1 Minute                                       |
| Entladeeinstellungen                 | Minuten  | Entladeplan und SOC-Abschaltschwelle; Mindestintervall: 1 Minute                          |
| Zusammenfassende Daten               | Minuten  | Statistische Zusammenfassungen; Mindestintervall: 5 Minuten                               |
| Wallbox-Daten                        | Minuten  | Status der Wandbox und Start-/Stopp-Steuerung; Mindestintervall: 1 Minute                 |
| Household Current                    | Sekunden | Einstellung Household current; minimales Intervall: 10 Sekunden                           |
| Status unverändert aktualisieren     | —        | Schreibt eine neue Statusaktualisierung, auch wenn sich der Wert nicht geändert hat.      |

Kurze Intervalle erzeugen mehr Cloud-Anfragen. Verwenden Sie das längste für die Automatisierung geeignete Intervall und beachten Sie die Grenzen der Alpha ESS Open API.

Polling-Intervalle sind Pausen nach Abschluss der Anfrage und der Verarbeitung der Zustände einer Gruppe. Langsame Antworten der Cloud oder Datenbankoperationen verlängern daher die Zeit zwischen den Aktualisierungen.

## Datenpunkte

Die aktivierten und unterstützten Datengruppen werden unten angezeigt. `alpha-ess.<instance>`:

| Ordner               | Inhalt                                                 | Schreibbare Werte                   |
| -------------------- | ------------------------------------------------------ | ----------------------------------- |
| `Realtime`           | Aktuelle PV-, Netz-, Last-, Batterie- und Ladeleistung | —                                   |
| `Recent`             | Fünf-Minuten-Fallback-Stromdaten                       | —                                   |
| `System`             | Systemidentifikation und Metadaten                     | —                                   |
| `Energy`             | Tägliche Energiegesamtmenge                            | —                                   |
| `Settings_Charge`    | Ladezeiträume und Lade-SOC-Grenze                      | Alle Einstellungen in diesem Ordner |
| `Settings_Discharge` | Entladezeiten und SOC-Grenzwert                        | Alle Einstellungen in diesem Ordner |
| `Summary`            | Tages-, Monats-, Jahres- und Gesamtstatistiken         | —                                   |
| `Wallbox`            | Seriennummer, Modell, Status und Ladekontrolle         | `Charging_Start`, `Charging_Stop`   |
| `Household_Current`  | Einstellung Household Current                          | `Current`                           |

Ordner und Zustände werden nur dann erstellt, wenn der entsprechende Endpunkt aktiviert ist und die API das Attribut zurückgibt. Nicht unterstützte oder deaktivierte Zustände können daher fehlen.

### Schreibeinstellungen

Schreiben Sie mit Bestätigung in einen beschreibbaren Zustand (`ack`) auf gesetzt `false`, wie ioBroker es bei Änderungen in der Objektansicht oder durch `setState(id, value, false)` Der Adapter sendet die gesamte Einstellungsgruppe an Alpha ESS und liest die Werte nach der Anfrage zurück. Vermeiden Sie mehrere gleichzeitige Schreibvorgänge auf Werte in derselben Gruppe.

Der Wallbox-Support verarbeitet derzeit eine Wallbox pro Alpha-ESS-System. Bevor Sie das Laden automatisieren, prüfen Sie den akzeptierten Wertebereich und das Verhalten für das installierte Wallbox-Modell.

Der Datenpunkt `Household_Current.Current` repräsentiert **Household Current**. Bei der Migration von einer Version vor 4.2.0 löscht der Adapter beim Start den veralteten Ordner `Wallbox_Current` samt seinen Datenpunkten. Aktualisieren Sie Skripte und Visualisierungen, die `Wallbox_Current.Current` verwenden, sodass sie `Household_Current.Current` verwenden. Die bestehenden Einstellungen für Aktivierung und Abfrageintervall bleiben erhalten.

## Staatsqualität

Der `q` Das Attribut zeigt an, ob ein Wert aktuell ist:

| Qualität | Bedeutung                                                                                       |
| -------- | ----------------------------------------------------------------------------------------------- |
| `0x00`   | Der Wert ist aktuell.                                                                           |
| `0x01`   | Der Wert wurde nicht im erwarteten Intervall aktualisiert; siehe Debug-Protokoll.               |
| `0x02`   | Netzwerk- oder Cloud-Verbindungsproblem                                                         |
| `0x12`   | Der Adapter ist gestoppt oder getrennt.                                                         |
| `0x44`   | Die API hat einen Fehler zurückgegeben oder der Adapter hat einen internen Fehler festgestellt. |

`info.connection` Ist `true` nach einer erfolgreichen API-Antwort und `false` wenn die Kommunikation scheitert.

Der Watchdog prüft den Fortschritt jede Minute. Ein Datenpunkt gilt als überfällig, wenn sein konfiguriertes Intervall plus 20 Sekunden verstrichen ist. Änderungen der Qualität werden mit den Schreibvorgängen des Pollings koordiniert, damit der Watchdog keinen älteren Wert wiederherstellen kann. Für jeden überfälligen Datenpunkt wird nach dessen Qualitätsänderung auf `0x01` genau eine Warnung ausgegeben, gefolgt von einer Meldung zur Wiederherstellung, sobald die Aktualisierungen wieder laufen.

Länger laufende Polling-Gruppen werden separat gemeldet, einschließlich ihrer Verarbeitungsphase. Macht eine laufende Gruppe länger als fünf Minuten keinen Fortschritt oder bleibt eine einzelne Datenpunkt-Operation länger als fünf Minuten ausstehend, meldet der Watchdog den Stillstand einmalig und wartet weiter. Dies gilt auch für den ersten Poll einer Gruppe, bevor Werte empfangen wurden. Die Verarbeitung wird fortgesetzt, sobald diese Operationen abgeschlossen sind. Nach einer Stunde ohne Fortschritt kann der Watchdog einen Neustart des Adapters anfordern, und zwar höchstens einmal pro Stunde. Der Zeitstempel des letzten automatischen Neustarts wird in `watchdog-restart.json` im lokalen Datenverzeichnis der Instanz gespeichert, unabhängig von der ioBroker-Datenbank, sodass die Begrenzung auch Neustarts des Prozesses übersteht. Kann dieser Zeitstempel nicht sicher gelesen oder gespeichert werden, wird die automatische Wiederherstellung für diesen Prozess deaktiviert und ein Fehler protokolliert. Ersatz-Polls werden niemals gestartet, solange alte Operationen noch ausstehen.

## Fehlerbehebung

- **Es wurden keine Zustände erstellt:** Stellen Sie sicher, dass die Datengruppe aktiviert ist, und überprüfen Sie das Debug-Protokoll. Einige Alpha ESS-Systeme unterstützen nicht alle Endpunkte.
- **Authentifizierung fehlgeschlagen:** Überprüfen Sie die Anwendungs-ID und das geheime Schlüsselwort und stellen Sie sicher, dass die System-SN für diese Anwendung im Open API-Portal registriert ist.
- **Zeitstempelfehler (`6006`):** Synchronisieren Sie die Hostuhr und die Zeitzone des ioBroker mithilfe von NTP.
- **Die Werte bleiben veraltet:** Überprüfen Sie die Statusqualität und das Debug-Protokoll, erhöhen Sie das Abfrageintervall und prüfen Sie, ob die Alpha ESS-Cloud erreichbar ist.
- **Ein geschriebener Wert ändert sich wieder:** Die API-Antwort ist maßgebend. Überprüfen Sie den vom System akzeptierten Wertebereich und das Format und vermeiden Sie es, dieselbe Einstellungsgruppe gleichzeitig zu schreiben.

Melden Sie ein Problem bitte mit folgenden Angaben: Adapterversion, Node.js- und js-Controller-Versionen, Systemmodell, betroffene Status-ID und ein Debug-Log einer fehlgeschlagenen Anfrage. Entfernen Sie zuvor das Anwendungsgeheimnis und alle anderen Zugangsdaten.

## Unterstützung

- [GitHub-Probleme](https://github.com/Gaspode69/ioBroker.alpha-ess/issues)
- [ioBroker-Forumsthread](https://forum.iobroker.net/topic/60009/)
- [Storion4you-Community-Thread](https://www.storion4you.de/thread/683)

## Haftungsausschluss

**Alle Produkt- und Firmennamen sowie Logos sind Marken™ oder eingetragene® Marken ihrer jeweiligen Inhaber. Ihre Verwendung impliziert weder eine Zugehörigkeit zu noch eine Unterstützung durch diese oder verbundene Tochtergesellschaften! Dieses private Projekt wird in der Freizeit betrieben und verfolgt keine geschäftlichen Ziele.**

## Changelog
### 4.4.0 (2026-12-07)

- (Gaspode) Hardened shutdown for slow or closed database connections with a shared 500 ms time budget and exactly one unload callback; prevented further writes after shutdown and repeated DB-closed errors while preserving best-effort `0x12` quality updates

### 4.3.0 (2026-12-06)

- (Gaspode) Fixed misleading watchdog warnings and competing state writes during slow database operations
- (Gaspode) Added polling progress monitoring and recovery after one hour without progress, with automatic restarts limited to once per hour across process restarts
- (Gaspode) Added `Recent.Battery_power` for API attribute `pbat`

### 4.2.1 (2026-11-30)

- (Gaspode) Migrated translation files to the short i18n format
- (Gaspode) Added a link to the older changelog

### 4.2.0 (2026-11-29)
- (Gaspode) **Breaking change:** Renamed `Wallbox_Current.Current` to `Household_Current.Current` and corrected its description; the obsolete folder is deleted automatically
- (Gaspode) Adapter requires Node.js 22 or newer
- (Gaspode) Added Node.js 26 tests and updated development tooling
- (Gaspode) Improved setup, configuration, data point, and troubleshooting documentation
- (Gaspode) Improved the configuration layout on small screens

### 4.1.0 (2026-02-14)

- (Gaspode) Read and write Household Current (originally described as wallbox current)

For older changes, see CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2025-2026 Gaspode <gaspode69@online.de> (**NO SUPPORT VIA EMAIL**)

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