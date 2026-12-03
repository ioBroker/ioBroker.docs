---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.octopus-energy-monitor/README.md
title: ioBroker.octopus-energy-monitor
hash: ti4YYzIYuOgfurYccPWsS06Wyj+cewJLSkWEBLQgGSI=
---
![Logo](../../../en/adapterref/iobroker.octopus-energy-monitor/admin/octopus-energy-monitor.svg?v=3)

![NPM-Version](https://img.shields.io/npm/v/iobroker.octopus-energy-monitor.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.octopus-energy-monitor.svg)
![Anzahl der Installationen](https://iobroker.live/badges/octopus-energy-monitor-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/octopus-energy-monitor-stable.svg)
![NPM](https://nodei.co/npm/iobroker.octopus-energy-monitor.png?downloads=true)
![Testen und Release](https://github.com/tipp88/ioBroker.octopus-energy-monitor/workflows/Test%20and%20Release/badge.svg)

# ioBroker.octopus-energy-monitor

## ioBroker.octopus-energy-monitor

Der **Octopus Energy Monitor-** Adapter ruft regelmäßig die täglichen Stromverbrauchsdaten von **[Octopus Energy](https://octopus.energy) (Kraken API)** und **[Inexogy](https://www.inexogy.com) (Discovergy/Statistics API)** ab und speichert sie automatisch in Ihrem ioBroker-Objektbaum.

Seine Hauptaufgabe besteht darin, Abweichungen zwischen den Abrechnungs- und Messdaten Ihres intelligenten Stromzählers (Inexogy) und Ihres Energieversorgers (Octopus Energy) zu erkennen. Jede Nacht vergleicht der Adapter beide Datensätze und kennzeichnet täglich Abweichungen, die einen konfigurierbaren Schwellenwert überschreiten.

### 🌟 Funktionen

- **Vollständige Kraken GraphQL-Unterstützung:** Authentifiziert über Ihre Octopus JWT-Token und löst Kontoeigenschaften dynamisch auf, um präzise Verbrauchsdaten abzurufen.
- **Dynamische Tarif- und Zeitfensterunterstützung:** Erkennt automatisch Ihren aktiven Octopus-Tarif (z. B. Intelligent Octopus Go) und dessen spezifische Nutzungszeitfenster. Keine manuelle Konfiguration der „Go“-Stunden erforderlich!
- **Automatische Kostenberechnung:** Berechnet automatisch die täglichen, monatlichen und jährlichen Energiekosten in **Euro (€)** auf Basis Ihrer aktuellen Tarife.
- **Hierarchische Historie:** Strukturiert Daten in einer übersichtlichen `history.YYYY.MM.DD` Baum mit automatischer Aggregation von Verbrauch und Kosten über Monate und Jahre.
- **Geschätzter Zählerstand:** Berechnet Ihren aktuellen Stromzählerstand, indem der letzte offizielle Kraken-Zählerstand mit Ihrem nachfolgenden täglichen Verbrauch kombiniert wird.
- **Inexogy (Discovergy) Vergleich:** Nutzt die Inexogy API, um Verbrauchsdaten mit den Daten Ihres Anbieters zu vergleichen und so Abrechnungsdifferenzen aufzudecken.
- **Master Data Insight:** Bietet Transparenz über Ihren Kontostand, Zählerdetails und beteiligte Netzbetreiber (MOP/DNO).
- **Intelligente Ladesteuerung:** Intelligente Octopus-Geräte (Elektrofahrzeuge/Ladegeräte) werden dynamisch abgerufen und das intelligente Laden (Anhalten/Fortsetzen) kann direkt über ioBroker gesteuert werden.
- **Inexogy Stammdaten & Live-Ablesung:** Seriennummern, Standortdetails und aktuelle Zählerstände von Inexogy abrufen.
- **Intelligentes Caching:** Minimiert die API-Last, indem nur fehlende Datenpunkte nachträglich synchronisiert werden (standardmäßig 30 Tage).
- **§14a EnWG Preisberechnung:** Optionale Tarifberechnung für steuerbare Verbrauchseinrichtungen mit benutzerdefinierten Zeitfenstern (NT/HT) und automatischem Rückfall auf den Standardtarif (ST).
- **Benutzerdefinierte Abrechnungszeiträume:** Erfasst und verfolgt den Energieverbrauch und die Kosten basierend auf Ihrem benutzerdefinierten Abrechnungszeitraum (z. B. 18. bis 17.) gemäß der `octopus.periods` Kanal, aufgeteilt nach Standardraten-Slots (z. B. Go/Standard) mit einem statischen `current` Ordner zur besseren Übersicht.
- **Datenbankverlauf-Synchronisierung:** Native Backend-Integration mit InfluxDB-, SQL- und History-Adaptern zum direkten Pushen und Nachbefüllen von rohen 15-Minuten-Verbrauchsintervallen, ohne den ioBroker-Objektbaum aufzublähen.

---

### ⚙️ Installation

So installieren Sie diesen Adapter in Ihrer ioBroker-Umgebung:

1. Öffnen Sie Ihre ioBroker-Admin-Benutzeroberfläche.
2. Wechseln Sie zum Tab **„Adapter“** .
3. Suche nach **„Octopus Energy Monitor“** (oder `octopus-energy-monitor`).
4. Klicken Sie auf die Schaltfläche **+** (Hinzufügen) neben dem Adapter, um eine neue Instanz zu erstellen.

---

### 🔧 Konfiguration

1. **Octopus Energy (Kraken):**
   - Geben Sie Ihre üblichen Octopus-Anmeldedaten (E-Mail-Adresse und Passwort) ein.
   - Geben Sie Ihre Kontonummer ein (beginnt normalerweise mit 5). `A-`).
   - **Beginn des Abrechnungszeitraums:** Tag des Monats, an dem Ihr Abrechnungszyklus beginnt (Standardwert ist `1` (für einen normalen Kalendermonat). Wenn Ihr Zyklus vom 18. eines Monats bis zum 17. des Folgemonats dauert, wählen Sie `18` um die Ordner für den Abrechnungszeitraum unter `octopus.periods.<startDate>` und ein statisches `octopus.periods.current` Alias, einschließlich Slot-Split-Metriken.

2. **Inexogy:**
   - Geben Sie Ihre E-Mail-Adresse und Ihr Passwort für das Inexogy-Portal ein. Der Adapter verwaltet automatisch die Basisauthentifizierung und übersetzt sie in Discovergy-API-Abfragen.

3. **Allgemeine Einstellungen:**
   - **Aktualisierungsintervall:** Mindestens 5 Minuten zwischen Synchronisierungsläufen (Standard: 60). Dies ändert nichts an der 15-minütigen Auflösung der Verbrauchsdaten.
   - **Historische Synchronisierungstage:** 1–731 Tage (Standard: 30), genug für zwei Jahre einschließlich eines Schalttags. Setzen Sie die Datenaufbewahrung mindestens ebenso hoch oder auf 0 für unbegrenzte Aufbewahrung.
   - **Abweichungsschwelle:** Legt fest, wie groß die `kWh`-Differenz zwischen Octopus und Inexogy mindestens sein muss, damit der Zustand `hasDiscrepancy: true` ausgelöst wird. Der Standardwert ist `0.1 kWh`.
     Für markierte Tage im Synchronisierungsfenster prüft der Adapter Octopus nach einer Stunde erneut gegen den zwischengespeicherten Inexogy-Messwert und danach höchstens einmal pro Tag, solange die Abweichung bestehen bleibt. Bestehende Markierungen ohne Wiederholungszeitstempel sind sofort berechtigt. Jede Synchronisierung wiederholt höchstens einen zwischengespeicherten Tag, beginnend mit dem neuesten, und beachtet die Abklingzeit der Octopus-API. Leere oder Null-Antworten ersetzen keine positiven zwischengespeicherten Messwerte. Ist der Export von Intervalldaten in die Datenbank aktiviert, werden korrigierte Octopus-Viertelstundenwerte anhand des Zeitstempels verglichen: Fehlende Punkte werden eingefügt und geänderte Werte aktualisiert. Unveränderte Punkte und Punkte, die nur in der Datenbank vorhanden sind, bleiben unberührt. Eine Antwort, die nur Tageswerte enthält, erzeugt niemals Intervallpunkte. Fehlgeschlagene Datenbankkorrekturen werden nach einer Stunde wiederholt, ohne Octopus erneut abzufragen.

4. **§14a EnWG-Einstellungen (optional):**
   - **§ 14a EnWG-Berechnung aktivieren:** Ist diese Option aktiviert, werden die täglichen Energiepreise unter Berücksichtigung der reduzierten Netzentgelte für steuerbare Verbrauchsgeräte berechnet.
   - **Gültig ab (JJJJ-MM-TT):** Legt fest, ab wann die EnWG-Berechnung beginnen soll. Eine Änderung dieses Datums (oder der Netzgebühren/Zeitfenster) löst eine automatische, rückwirkende Neuberechnung aller historischen Daten aus.
   - **Netzentgelte:** Geben Sie Ihre lokalen Netzentgelte für Nord-, Nord- und Südengland ein. Verwenden Sie das Kontrollkästchen, um anzugeben, ob die eingegebenen Werte brutto (einschließlich 19 % MwSt.) oder netto sind.
   - **Konfigurierbare Zeitfenster:** Definieren Sie Ihre lokalen NT- (Niedrigtarif) und HT-Zeiten (Hochtarif) pro Monat. Nicht definierte Zeiten greifen automatisch auf den ST-Tarif (Standardtarif) zurück. Die Zeitfenster dürfen sich nicht innerhalb desselben Monats überschneiden.

5. **Synchronisierung der Verlaufsdatenbank (optional):**
   - **Datenbanksynchronisierung aktivieren:** Wählen Sie Ihren Ziel-ioBroker-Historienadapter (z. B. InfluxDB) aus. Der Adapter registriert automatisch 15-Minuten-Zustände und überträgt die Rohdatenpunkte des Intervalls nachträglich in die ausgewählte Datenbank.
   - **Octopus-Tageswerte in die Datenbank exportieren:** Optional und unabhängig vom 15-Minuten-Export. Verwendet dieselbe Datenbankinstanz. Jeder abgeschlossene Berliner Kalendertag liefert pro verfügbarer Datenreihe einen Punkt um lokale Mitternacht. Zum Beispiel wählen Sie `octopus-energy-monitor.0.octopus.daily.tariff.go.consumption` in einem Diagramm für tägliche GO-kWh; verwenden Sie `tariff.go.cost` im selben Tageskanal für Bruttoeuro. Gesamtreihen sind `consumption` und `cost`; §14a-Reihen sind `enwg.nt.consumption` und `enwg.nt.costGross` (ebenso ST/HT). Die Diagrammobjekte sind Verlaufsreihen, keine Live-Messwerte. Vorhandene aufbewahrte Tage werden aus dem lokalen Verlauf nachgetragen (bis zu 30 geänderte Tage pro Synchronisierung), ohne zusätzliche Octopus-Anfragen. Unveränderte Werte werden nicht erneut übertragen. Korrigierte oder ungültig gewordene Werte aktualisieren oder entfernen nur den ursprünglichen Punkt, sofern das Backend dies unterstützt. Nicht unterstützte Operationen werden gemeldet und nicht durch doppelte oder Nullwerte ersetzt. Die Aufbewahrung des lokalen Verlaufs löscht keine alten Datenbankpunkte. Nettokosten, Grundgebühren, Vergleiche und Inexogy sind ausgeschlossen.

Der Adapter synchronisiert den konfigurierten Rückblickzeitraum und speichert Tagesdaten unter `octopus-energy-monitor.0.history.YYYY.MM.DD`.

### Historische Preisentwicklung

Neu abgerufene Tage verwenden die vertraglich vereinbarten und datierten Bruttopreise, die für jedes Intervall gelten. Fehlende oder uneindeutige Preise führen nicht zum Ausschluss des Verbrauchs: Die Kosten werden berücksichtigt. `null`, mit `totalCostAvailable=false` und täglich `costStatus=missing_historical_price` Dynamische Tarife, die anhand von Prognosen oder Produktnamen identifiziert werden, bleiben so lange unbepreist, bis tatsächliche historische Intervallpreise vorliegen; Prognosen und aktuelle Preise werden nicht ersetzt.

Die monatlichen Grundgebühren werden anteilig nach Kalendertag berechnet, wobei die Länge des jeweiligen Monats und der entsprechende Vertrag/Preiszeitraum berücksichtigt werden. `totalCostWithStandingChargeAvailable` Gibt an, ob der Gesamtbetrag verfügbar ist. Dies ist eine Schätzung, keine Lieferantenrechnung.

Vorhandene positive Tage bleiben im Cache. Aktivieren Sie **„Veraltete Tage mit historischen Preisen neu berechnen“** , um sie einmalig innerhalb des konfigurierten Synchronisierungs-/Aufbewahrungszeitraums zu korrigieren, jedoch nur, wenn vollständige historische Verbrauchspreise und Grundgebühren verfügbar sind. Versionsmarkierungen pro Quelle setzen unvollendete Arbeiten nach API-Limits oder Neustarts fort. Vorhandene Datenbankintervalle werden nicht erneut exportiert. Nicht korrigierte JSON-Einträge bleiben erhalten. `costStatus=legacy_unverified` Ihre bisherigen Beträge bleiben erhalten. Durch Deaktivieren der Option werden weitere Korrekturen an älteren Systemen verhindert.

### Synchronisierungsdiagnose

`info.sync` enthüllt `running`, `currentDay` (letzter Bearbeitungstag) und die geschätzte `nextRun` Zeitstempel. `info.api.octopus` Und `info.api.inexogy` Es werden der Zeitstempel der letzten erfolgreichen Antwort, ein bereinigter Fehlercode und der Status der Ratenbegrenzung/Abklingzeit angezeigt. Octopus-Abklingzeiten berücksichtigen die Wiederholungsrichtlinie; es wird keine automatische Wiederholungsrichtlinie von Inexogy angewendet. Diese Angaben beschreiben API-Antworten, nicht die Anzahl der garantierten Tage.

Neu ermittelte Intervalltage zeigen `quality` Unterhalb jeder täglichen Datenquelle: erwartete/empfangene unterschiedliche Viertelstunden, fehlende Intervalle, Duplikate, Konflikte, ungültige Intervalle und `complete` An Berliner Sommerzeittagen werden 92 oder 100 statt 96 Intervalle erwartet. Bei Antworten, die nur den Tag selbst betreffen, erfolgt keine Intervallqualitätsprüfung. Fehlende Intervalle dienen lediglich der Diagnose: Positive, zwischengespeicherte Tage werden aufgrund dieses Hinweises nicht erneut abgerufen. Tage ohne Datenverbrauch werden weiterhin erneut versucht.

### Automatische Netzgebühren gemäß §14a

Bei ausgewähltem §14a und automatischer Abfrage fragt **Modul-3-Gebühren abrufen und importieren** vor dem Speichern das konfigurierte Octopus-Konto der laufenden Instanz ab. Die Schaltfläche kopiert den heutigen, validierten Berliner Zeitplan als Netto-EUR/kWh in die manuellen Ersatzfelder und ersetzt die Tabelle der Zeitfenster durch ganzjährige NT/HT-Fenster (`*` für alle Monate). Meldet Octopus ein anderes Modul mit einem gültigen Zeitplan, zeigt ein Dialog Datum, Preise und Zeitfenster an. In diesem Dialog verwirft **Abbrechen** die Vorschau, und **Trotzdem importieren** kopiert die angezeigten Werte in die manuellen Ersatzfelder. Prüfen Sie Tarife und Monatszuordnungen, bevor Sie speichern.

Aktivieren Sie **Automatische Octopus-Modul-3-Netzentgelte** zusammen mit der §14a-Berechnung. Die Abfrage benötigt Octopus-Zugangsdaten, ein Konto und einen Netzbetreiber-Code des ausgewählten Zählerstandorts. Manuelle Entgelte und Zeitfenster sind im automatischen Modus optional. Der reine Inexogy-Betrieb verwendet die manuellen Einstellungen.

Der Adapter fragt für jedes erforderliche Berliner Kalenderdatum das `variableGridFees` des deutschen OE-Backends ab. Verwendet werden nur Modul-3-Antworten mit einem vollständigen, eindeutigen Viertelstundenplan, passendem Betreiber, eindeutiger Gültigkeitsangabe mit Zeitstempel und einer eindeutigen Basis für das Standardentgelt. API-Beträge werden als **Netto-Cent/kWh** behandelt, konsistent mit der Germany-Home-Assistant-Integration. Bei automatischen Brutto-Anpassungen wird die Umsatzsteuer des historischen Vertrags verwendet. Zeitfenster über Mitternacht und Tage mit Zeitumstellung werden unterstützt. Lässt sich der API-Zeitplan nicht anwenden, dienen gültige manuelle Einstellungen als Ersatz. Ohne Ersatz warnt der Adapter einmal pro Instanzstart, erfasst den regulären Verbrauch und die Tarifkosten und markiert die §14a-Werte des Tages als nicht verfügbar.

Der Cache im Arbeitsspeicher ist nach Konto, Betreiber und Datum getrennt (24 Stunden für gültige Antworten, 15 Minuten für Ersatzergebnisse; höchstens 400 Einträge). Das Backend verfügt über eigene Wiederholungs- und Abklingdiagnosen unter `info.api.gridFees`. Tägliche Quellobjekte erfassen `gridFeeSource` (`api`, `manual`, `manual_fallback` oder `unavailable`), `gridFeeFallbackReason` und die angewendete `gridFeeSchedule`. Diese Felder beschreiben die Berechnung dieses Tages, nicht die aktuellen Tarife.

Durch die Änderung der Einstellungen gemäß §14a werden die Tage innerhalb des konfigurierten Synchronisierungs-/Aufbewahrungszeitraums neu berechnet. Konfigurationsmarkierungen pro Quelle setzen unvollständige Neuberechnungen nach Neustarts oder API-Limits fort, ohne zwischengespeicherte Datenbankintervalle erneut zu exportieren. Positive Tage, die mit manuellem Fallback berechnet wurden, bleiben zwischengespeichert; eine spätere API-Wiederherstellung allein löst keinen erneuten Download der Verbrauchsdaten aus. Automatische Gebühren werden durch simulierte API-Tests abgedeckt, müssen aber vor der Veröffentlichung noch anhand eines realen Modul-3-Kontos und einer Rechnung validiert werden. Die berechneten Kosten bleiben Schätzungen.

Die aktuelle Netzgebührenabfrage kann eingesehen werden unter `info.api.gridFees`: `rawResponse` enthält die APIs `module` Und `gridFees` Felder vor der Validierung, `responseDate` ist der gewünschte Berlin-Tag. `httpStatus` ist der zurückgegebene Status (0, wenn keine Antwort erfolgt), und `responseTimestamp` datiert den Diagnoseversuch. `rejectionReason` Es werden fehlende Daten/Module, andere Module als Modul 3, leere Gebühren, ungültige Einträge, Gültigkeitsfehler, Lücken und Überschneidungen unterschieden; die Eintragsindizes beginnen bei null. Ein leerer Grund bedeutet, dass die Validierung erfolgreich war. Cache-Treffer aktualisieren diese Felder nicht, und es werden keine zusätzlichen Anfragen zur Diagnose ausgelöst. Fehlgeschlagene Versuche löschen die Antwort im JSON-Format. `null` Authentifizierungs-Header, Token und Kontodaten sind nicht enthalten. Diese Diagnosemeldungen geben lediglich die Ergebnisse der API wieder und stellen keine unabhängige Bestätigung der Modulregistrierung dar.

## Changelog
### **WORK IN PROGRESS**
* (tipp88) Update `@iobroker/testing` to 6.3.4 so integration tests create the database configuration on a fresh js-controller 8 installation.
* (tipp88) Keep Octopus and Inexogy synchronization running when the history adapter starts later. Retry registration and export missing intervals after it becomes available.

### 1.3.0 (2026-11-23)
* (tipp88) Recheck cached Octopus days with an open consumption discrepancy and update corrected daily totals.
* (tipp88) Repair changed and missing Octopus database intervals on discrepancy rechecks.
* (tipp88) Handle sync cancellation on shutdown and keep scheduled syncs running after errors.
* (tipp88) Use the configured sync interval for Octopus rate-limit cooldowns and the next-run estimate; honor longer Retry-After delays.
* (tipp88) Preserve published Octopus billing periods and tariff totals when daily readings or tariff metadata are temporarily missing.
* (tipp88) Allow sync intervals from 5 minutes and historical sync windows up to 731 days.
* (tipp88) Batch daily history existence checks per series and warn only once per instance start when automatic grid fees fall back to manual settings.
* (tipp88) Read daily export inputs by exact Octopus state IDs in monthly batches instead of wildcard searches.
* (tipp88) Add an optional Octopus daily database export for total, tariff and §14a consumption and gross costs.
* (tipp88) Make Cancel the primary action in the grid-fee import confirmation.
* (tipp88) Select the grid-fee dialog language from the ioBroker system configuration, independently of the client language.
* (tipp88) Import manual NT/HT time windows for all months (`*`) instead of the lookup month.
* (tipp88) Use the Admin theme and language for the grid-fee dialog and distinguish connection, API and invalid-schedule errors.
* (tipp88) Display the reported module, date, prices and windows in a dialog with an optional manual fallback import.
* (tipp88) Add a settings button to import a validated Module 3 schedule into the unsaved manual fallback fields.
* (tipp88) Fetch automatic grid fees without manual settings and report unavailable §14a pricing when neither source provides a valid schedule.
* (tipp88) Initialize the current billing period on rollover before its first daily reading, resetting totals and tariff slots while preserving the completed period.

### 1.2.1 (2026-11-16)
* (tipp88) Use adapter-managed timers for API retry and pagination delays while preserving cancellation on unload.
* (tipp88) Add missing responsive layout sizes for historical repricing and automatic grid-fee checkboxes.
* (tipp88) Update @iobroker/testing from 6.3.1 to 6.3.2.

### 1.2.0 (2026-11-09)
* (tipp88) Expose raw Module 3 response fields, request date, HTTP status and precise grid-fee rejection reasons.
* (tipp88) Add opt-in, date-specific Module 3 grid fees with validated schedules, scoped caching and manual fallback.
* (tipp88) Record applied grid-fee sources and resume interrupted EnWG recalculations per source without duplicate interval exports.
* (tipp88) Expose sync/API diagnostics and DST-aware daily interval completeness without refetching positive cached days.
* (tipp88) Add bounded API retries, Retry-After cooldowns, expiry-aware JWT refresh and cancellable requests.
* (tipp88) Paginate bounded, meter-scoped Octopus measurements with duplicate and cursor checks.
* (tipp88) Resolve historical consumption prices and monthly standing charges by agreement and gross-price validity.
* (tipp88) Preserve consumption when historical prices are missing; expose unavailable costs as null with availability indicators.
* (tipp88) Add opt-in, versioned historical repricing within sync/retention limits without repeated interval exports.
* (tipp88) Use Europe/Berlin calendar-day boundaries and tariff times, including 23/25-hour daylight-saving days.
* (tipp88) Exclude out-of-day intervals while retaining the final Inexogy interval ending at midnight.
* (tipp88) Updated axios from 1.20.0 to 1.21.0.
* (tipp88) Updated development dependencies: @iobroker/testing 6.1.0 → 6.3.1, @iobroker/types 7.2.2 → 7.2.5, and @types/node 22.20.1 → 22.20.5.
* (tipp88) Handle all Octopus tariff windows for consumption and cost calculations, including Inexogy comparisons.
* (tipp88) Reject unmatched tariff intervals instead of assigning them to the first tariff.
* (tipp88) Recalculate affected multi-window tariff days once within the sync/retention range, resuming after API limits without re-exporting cached intervals.
* (tipp88) Compare only finite, positive daily consumption values while continuing to refetch zero-consumption days.
* (tipp88) Log discrepancies only when a day's stored comparison changes to a discrepancy.
* (tipp88) Mark unavailable comparisons explicitly and clear outdated daily and tariff-slot differences.

### 1.1.0 (2026-09-24)
* (tipp88) Added standalone Inexogy and Octopus operation with independent data retrieval and history export.
* (tipp88) Restricted comparisons to days with data from both providers.
* (tipp88) Added Inexogy monthly, yearly and current billing-period consumption totals.
* (tipp88) Fixed current billing-period aggregation on the first synchronization by prioritizing recent history.
* (tipp88) Added diagnostics for Octopus usage API HTTP and GraphQL errors.
* (tipp88) Stopped repeated Octopus requests within a synchronization after an API rate-limit response.
* (tipp88) Added EnWG NT, ST and HT consumption and cost totals to Octopus billing periods.

### 1.0.1 (2026-09-14)
* (tipp88) Fixed consumption data for previous days not updating automatically when initially retrieved with 0 kWh (Issue #31).
* (tipp88) Upgraded axios dependency to 1.20.0.
* (tipp88) Upgraded `@iobroker/testing` devDependency to 6.1.0.

## License
MIT License

Copyright (c) 2026 tipp88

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