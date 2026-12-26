---
chapters: {"pages":{"en/adapterref/iobroker.siku/README.md":{"title":{"en":"ioBroker.siku"},"content":"en/adapterref/iobroker.siku/README.md"},"en/adapterref/iobroker.siku/DEVELOPMENT.md":{"title":{"en":"Development and dependency security"},"content":"en/adapterref/iobroker.siku/DEVELOPMENT.md"},"en/adapterref/iobroker.siku/RELEASING.md":{"title":{"en":"Releasing and official ioBroker inclusion"},"content":"en/adapterref/iobroker.siku/RELEASING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.siku/README.md
title: ioBroker.siku
hash: 2ImooYduC/j86Qa++aSAw4vcCD/uboMrHDJVHCLaSeY=
---
![Logo](../../../en/adapterref/iobroker.siku/admin/siku.svg)

![NPM-Version](https://img.shields.io/npm/v/iobroker.siku.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.siku.svg)
![Anzahl der Installationen](https://iobroker.live/badges/siku-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/siku-stable.svg)
![NPM](https://nodei.co/npm/iobroker.siku.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/ChrMaass/ioBroker.siku/workflows/Test%20and%20Release/badge.svg)

# ioBroker.siku

## Überblick

Dieser Adapter integriert **SIKU RV V2-** Wohnraumlüftungsgeräte und kompatible Geräte der **Oxxify smart-** Serie in ioBroker. Dies schließt ausdrücklich Geräte ein, die unter den Bezeichnungen **Oxxify.smart 30** , **Oxxify.smart 50** und **Oxxify.smart 50 K** vermarktet werden.

Der aktuelle Stand des Repositorys zielt auf eine funktionsreiche **öffentliche Betaversion** für den Betrieb im lokalen Netzwerk und den offiziellen ioBroker ab. `latest` Aufnahme.

## Merkmale

- UDP-Kommunikation basierend auf dem dokumentierten Herstellerprotokoll
- Unterstützung mehrerer Geräte in **einer** Adapterinstanz
- Senderfindung im lokalen Netzwerk
- JSON-Konfigurationsbasierte Admin-Seite für mehrere Geräte
- Standardmäßig erfolgt alle 24 Stunden eine separate RTC-Zeitprüfung.
- Neustart-persistente RTC-Planung basierend auf dem Zeitstempel des letzten Prüfversuchs
- Zeitsynchronisation nur bei Überschreitung des konfigurierten Drift-Schwellenwerts
- Zustandsbasierte Steuerung der wichtigsten Betriebsparameter
- Vollständige wöchentliche Zeitplanabbildung über ioBroker-Zustände mit paketgrößensicheren Lesevorgängen alle 15 Minuten
- Lokalisierte Enumerationsbezeichnungen für Lüftergeschwindigkeit, Lüftermodus und Timermodus
- Lesbare lokale Zeitstempel-Begleitstaaten für Umfrage- und Entdeckungszeitstempel
- Gerätespezifische Passwörter werden in ihrem verschachtelten Konfigurationspfad verschlüsselt und vor normalen Konfigurationszugriffen geschützt.
- Eine Adapterinstanz pro ioBroker-Host, um UDP-Portkonflikte zu vermeiden

## Unterstützte Kernfunktionen

- Erkennung von Mastergeräten per Broadcast (`0x007C`, `0x00B9`)
- Verwaltung mehrerer Geräte über stabile Geräte-IDs
- Abfrage von Status-, Sensor- und Diagnosewerten
- Schreiben zentraler Parameter über Zustände, zum Beispiel:
  - Leistung
  - Lüftergeschwindigkeit
  - manuelle Lüftergeschwindigkeit
  - Lüftermodus
  - Timer-Modus
  - Sollwert für Luftfeuchtigkeit
  - Sensor-Aktivierungsflags
- Einmalige Schreib-Reset-Befehle mit anschließendem Rücklesen anstelle unsicherer Wiederholungsversuche
- Wochenablaufstruktur wie zum Beispiel:
  - `schedule.monday.p1.speed`
  - `schedule.monday.p1.endHour`
  - `schedule.monday.p1.endMinute`
  - ... bis zu `schedule.sunday.p4.*`
- Diagnostische Werte wie zum Beispiel:
  - Filter-Countdown
  - Öffnungszeiten
  - Alarmstufe
  - Anzeige für Filterwechsel
  - letzte Entdeckung / letzte Umfrage / letzte Überprüfung

### Wochenplan

Der Adapter aktualisiert die Woche nur dann, wenn das Gerät alle 28 Zeitabschnitte genau einmal mit gültigen Geschwindigkeiten (0–3), Stunden (0–23) und Minuten (0–59) zurückgibt. Andernfalls bleiben der letzte vollständige Zeitplan und `diagnostics.lastScheduleRead` unverändert, und die nächste Abfrage versucht die Aktualisierung erneut.

Vor jeder Änderung liest der Adapter den Zeitabschnitt allein und anschließend zusammen mit einem zweiten Zeitabschnitt, der für das zu bearbeitende Feld ausgewählt wird. Stimmen beide Lesungen nicht überein, fordert er drei Zeitabschnitte an und verlangt, dass die letzten beiden Lesungen übereinstimmen. Die letzte Anfrage enthält den gesamten Zieltag und einen Zeitabschnitt aus jedem anderen Wochentag. Diese sechs zusätzlichen Selektoren ändern sich mit jeder Bestätigung auf dem jeweiligen Gerät, sodass eine verzögerte Antwort auf eine frühere Änderung nicht allein deshalb bestehen kann, weil sie dieselbe Größe hat. Alle zehn Selektoren müssen übereinstimmen, in beliebiger Reihenfolge. Nur der Zielzeitabschnitt wird verwendet, und alle sechs seiner Bytes müssen über drei unterschiedlich große Antworten hinweg übereinstimmen. Nur das bearbeitete Byte wird ersetzt. Keine ioBroker-Standardwerte, ausstehenden Änderungen oder zwischengespeicherten Werte liefern die übrigen Bytes.

Die zuletzt verifizierte Woche oder das exakte Schreibecho kann eine Änderung verwerfen, sie aber niemals autorisieren. Widersprechen sich die Lesungen untereinander oder dieser Referenzwert, **bricht der Adapter die Änderung ab** und versucht, die Woche neu zu laden. Eine konsistente externe Änderung kann beim nächsten Befehl zur neuen Referenz werden. Prüfen Sie den aktualisierten Zeitplan und senden Sie bei Bedarf eine neue Änderung.

Jeder Schreibvorgang wird nur einmal gesendet. Fehlt das Echo oder ist es ungültig, bleibt das Ergebnis ungewiss, selbst wenn das Gerät die Änderung übernommen hat. Der Adapter wiederholt den Befehl niemals. Die Selektorfolge wiederholt sich nach 4.096 Bestätigungen pro Gerät und beginnt nach einem Neustart an einer zufälligen Position. Sie ist keine Transaktions-ID. Feldaktualisierungen sind nicht atomar, daher sollten gleichzeitige Änderungen aus anderen Anwendungen vermieden werden.

## Gerätereferenzen

Der Adapter ist für die SIKU RV V2-Familie wie z. B. **SIKU RV 50 W Pro WiFi V2** , kompatible Geräte der **Oxxify Smart-** Serie und verwandte Geräte der gleichen Protokollfamilie konzipiert.

Die aktuelle Kompatibilitätsbeschreibung und die Suchbegriffe umfassen explizit **Oxxify.smart 30** , **Oxxify.smart 50** , **Oxxify.smart 50 K** , **Oxxify smart** , **Oxxify smart 30** , **Oxxify smart 50** , **Oxxify smart 50 K** und kompatible, per App steuerbare, dezentrale Wärmerückgewinnungs-Lüftungsanlagen.

- Hersteller-Produktseite: [SIKU RV 50 W Pro WiFi V2](https://www.siku.at/SIKU-RV-50-W-Pro-WiFi-V2/50523)
- Herstellerübersicht: [SIKU-Produkte](https://www.siku.at/en/products/)
- Übersicht kompatibler Serien: [Oxxify dezentrale Lüftungssysteme](https://raumluft-shop.de/lueftung/dezentrale-lueftungsanlage-mit-waermerueckgewinnung/oxxify.html)
- Beispiele für kompatible Produkte: [Oxxify.smart 30](https://raumluft-shop.de/oxxify-smart-30.html) und [Oxxify.smart 50](https://raumluft-shop.de/oxxify-smart-50.html)
- Offizielle Beschreibung der mobilen App: [SIKU RV WIFI im App Store](https://apps.apple.com/at/app/siku-rv-wifi/id1444515926)

## Entwicklung

Nützliche Skripte:

| Skript                       | Zweck                                                                                   |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| `npm run build`              | Kompilieren Sie die TypeScript-Quellen                                                  |
| `npm run check`              | Führe die Typüberprüfung ohne Build durch.                                              |
| `npm run lint`               | ESLint ausführen                                                                        |
| `npm run test`               | Führen Sie Unit- und Pakettests durch                                                   |
| `npm run coverage`           | TypeScript-Testabdeckung erzwingen und melden                                           |
| `npm run test:integration`   | Starten und testen Sie einen isolierten lokalen ioBroker-Controller                     |
| `npm run audit:dependencies` | Prüfen Sie sowohl den gesamten Entwicklungsbaum als auch die Produktionsabhängigkeiten. |
| `npm run release`            | Erstelle eine offizielle Version/ein offizielles Tag mithilfe des Release-Tools.        |

Der Adapter wurde mit den offiziellen ioBroker-Tools generiert und in TypeScript entwickelt.

Siehe [DEVELOPMENT.md](/#/docs/adapterref/iobroker.siku/DEVELOPMENT.md) für die unterstützte Toolchain, lokale Integrationstests, manuelle Admin-Tests und die Entfernung des veralteten Hot-Reload-Stacks des Entwicklungsservers.

## CI / CD

- Bei normalen Pull-Requests wird nach Linting, Typüberprüfung und Unit-Coverage ein schlanker Ubuntu-Smoke-Test durchgeführt.
- Dependabot Pull Requests führen vor dem automatischen Zusammenführen die vollständige Matrix der unterstützten Betriebssysteme/Node.js durch.
- `main` Führt die für die Aufnahme in das ioBroker-Repository erforderliche, releaserelevante Linux/macOS/Windows-Matrix aus.
- Für zusätzliche Prüfungen steht weiterhin ein separater, geplanter/manueller Windows-Regressionsworkflow zur Verfügung, da der Bootstrap des ioBroker-Controllers dort deutlich langsamer ist.
- Änderungen zur Laufzeit können nach erfolgreicher Installation automatisch eine Patch-Version erhalten. `main` run; docs, tests, workflows und nur für die Entwicklung vorgesehene Abhängigkeitsaktualisierungen erzeugen keine leeren Releases.
- Getaggte Releases werden über Trusted Publishing direkt von GitHub Actions auf npm veröffentlicht.
- GitHub-Releases werden automatisch mit generierten Versionshinweisen durch die Standard-Bereitstellungsaktion von ioBroker erstellt.

## Veröffentlichungsbereitschaft

Eine kurze Checkliste für Releases und Repositories finden Sie in der [Datei RELEASING.md](/#/docs/adapterref/iobroker.siku/RELEASING.md) .

## Beta-Notizen

- Erkennung, Abfrage, Zeitprüfungen und Zeitplanabrufe wurden bereits anhand mehrerer realer Geräte validiert.
- Die Live-Schreibtests wurden bewusst konservativ gehalten.
- Netzwerk-/Dienstfunktionen wie Wi-Fi-Neukonfiguration, Passwortänderungen oder Werksreset werden absichtlich nicht als normale beschreibbare Zustände angezeigt.

## Erweiterte Messagebox-API

Der Adapter legt diese frei `sendTo` Befehle für Skripte und Integrationen:

- `discover` Führt die UDP-Broadcast-Erkennung durch. Ohne explizites Passwort versucht der Adapter innerhalb eines Empfangsfensters von maximal 10 Sekunden das Standardpasswort und alle konfigurierten Gerätepasswörter (maximal 16). Konfigurationsaktualisierungen werden nur für Anrufe zurückgegeben und angewendet, die von einer ioBroker-Admin-Instanz geleitet werden; andere Anrufer erhalten `discoveryFoundNotSaved` Die
- `syncTimeAll`: Führe eine manuelle RTC-Prüfung/Synchronisierung für alle konfigurierten Geräte durch.
- `syncTimeDevice`: Führen Sie eine manuelle RTC-Prüfung/Synchronisierung für ein konfiguriertes Gerät durch `deviceId` Die
- `readDevice`: Ausgewählte Rohprotokollparameter von einem explizit angegebenen IPv4/Geräte-ID-Ziel für Diagnosezwecke lesen.

Die Diagnose `readDevice` Die Antwort serialisiert Paketmetadaten und zurückgegebene Parameterwerte als Hexadezimalzeichenketten. Gerätepasswörter werden niemals zurückgegeben; die Antwort enthält lediglich `passwordLength` Die

Das herstellereigene UDP-Protokoll überträgt sein kurzes Gerätepasswort unverschlüsselt, auch während der Erkennung. Betreiben Sie den Adapter nur in einem vertrauenswürdigen, isolierten lokalen Netzwerk. Die oben genannte Admin-Ursprungsprüfung dient der Nachrichtenweiterleitung für die Konfigurationsverarbeitung und stellt keine Sicherheitsbarriere gegen bereits in ioBroker ausgeführten Schadcode dar.

## Changelog

<!-- Release script placeholder for the next version. Keep this heading at the start of a line. -->
### **WORK IN PROGRESS**

### 0.2.5 (2026-12-26)

- Synchronize the clock at dispatch time and verify uncertain replies without repeating writes.
- Update dependencies and restore clean dependency audits.
- Ignore control, reset and weekly schedule commands for disabled devices.
- Prevent older poll and schedule read-back results from overwriting newly confirmed changes.
- Reject incomplete or invalid weekly schedules and read the current period before changing a single field.
- Cancel conflicting schedule edits instead of overwriting confirmed changes with delayed replies.

### 0.2.4 (2026-09-29)

- Update the runtime adapter-core dependency to 3.4.3.
- Update compatible development dependencies, remove the obsolete dev-server hot-reload stack,
  and enforce full dependency audits in CI.

### 0.2.3 (2026-07-26)

- Harden RTC scheduling, UDP shutdown/error handling, malformed response isolation, schedule write recovery and
  password/object lifecycle behavior.

### 0.2.2 (2026-07-11)

- Harden repository-checker compatibility for nested password protection, compact-mode CI scripts and release recovery.

### 0.2.1 (2026-07-10)

- Create the localized fan-speed text state object before writing its value.

### 0.2.0 (2026-07-10)

- Correct nested encryption and migration of per-device passwords from earlier beta versions.
- Harden UDP response correlation and write-only reset handling to prevent stale or repeated commands.
- Restrict fan-speed writes to protocol-defined values and expose localized enum labels.
- Persist the 24-hour RTC schedule across restarts and keep clock reads outside normal polling.
- Split weekly schedule reads into protocol-size-safe chunks and refresh them every 15 minutes.
- Extract the object factory and operation scheduler, expand tests and enforce coverage in CI.
- Modernize ioBroker dependencies, release actions and automatic patch-release classification.

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Christian Maaß <christian@maass.it>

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