---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tibberlink/README.md
title: ioBroker.tibberlink
hash: h8VJ5ySNFfrLlpj/YzZTaDEon4jOvxLbj23gYdqzTIo=
---
![Logo](../../../en/adapterref/iobroker.tibberlink/admin/tibberlink.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.tibberlink?style=flat-square)
![Downloads](https://img.shields.io/npm/dm/iobroker.tibberlink?label=npm%20downloads&style=flat-square)
![node-lts](https://img.shields.io/node/v-lts/iobroker.tibberlink?style=flat-square)
![Libraries.io-Abhängigkeitsstatus für die neueste Veröffentlichung](https://img.shields.io/librariesio/release/npm/iobroker.tibberlink?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/hombach/iobroker.tibberlink?style=flat-square)
![GitHub-Repo-Größe](https://img.shields.io/github/repo-size/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub letzter Commit](https://img.shields.io/github/last-commit/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub-Issues](https://img.shields.io/github/issues/hombach/iobroker.tibberlink?logo=github&style=flat-square)
![GitHub-Workflow-Status](https://img.shields.io/github/actions/workflow/status/hombach/iobroker.tibberlink/test-and-release.yml?branch=master&logo=github&style=flat-square)
![CodeQL](https://github.com/hombach/ioBroker.tibberlink/actions/workflows/codeql-analysis.yml/badge.svg)
![Appveyor-CI](https://ci.appveyor.com/api/projects/status/github/hombach/ioBroker.tibberlink?branch=master&svg=true)
![SNYK Bekannte Schwachstellen](https://snyk.io/test/github/hombach/ioBroker.tibberlink/badge.svg)
![Beta](https://img.shields.io/npm/v/iobroker.tibberlink.svg?color=red&label=beta)
![Stabil](https://iobroker.live/badges/tibberlink-stable.svg)
![Installiert](https://iobroker.live/badges/tibberlink-installed.svg)
![NPM](https://nodei.co/npm/iobroker.tibberlink.png?downloads=true)

# ioBroker.tibberlink

## Versionen

## Sentry

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Informationen und Hinweise zum Deaktivieren der Fehlerberichterstattung finden Sie unter \[Link einfügen].<a href="https://github.com/ioBroker/plugin-sentry#plugin-sentry"> Sentry-Plugin-Dokumentation</a> !

## Adapter zur Nutzung von Tibber-Energiedaten in ioBroker

Dieser Adapter verbindet die API-Daten Ihres Tibber-Kontos mit ioBroker, egal ob es sich um ein einzelnes Haus oder mehrere Wohneinheiten handelt. Er unterstützt außerdem das direkte lokale Auslesen des Tibber Pulse-Sensors über Ihr Heimnetzwerk und ermöglicht so Echtzeitüberwachung und Datenerfassung, ohne ausschließlich auf die Cloud-API angewiesen zu sein.

Falls Sie derzeit kein Tibber-Nutzer sind, würde ich mich sehr freuen, wenn Sie meinen Empfehlungslink verwenden könnten: [Tibber-Empfehlungslink](https://invite.tibber.com/mu8c82n5) .

## Dokumentation

- [Standardkonfiguration](#standard-configuration) – Ersteinrichtung, API-Token, Startseiten, historische Daten
- [Rechnerkonfiguration](/#/docs/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md) – preisbasierte Automatisierungskanäle & intelligenter Batteriepuffer
- [Konfiguration der Diagrammausgabe](/#/docs/adapterref/iobroker.tibberlink/docu/GraphOutput.md) – Visualisierung von Kursen mit E-Charts / FlexCharts
- [Fahrzeug- und Ladegerätekonfiguration](/#/docs/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md) – Tibber Data API-Einrichtung für Autos und Wallboxen
- [Direkte lokale Abfrage von Pulse-Daten](/#/docs/adapterref/iobroker.tibberlink/docu/LocalPulse.md) – lokales Auslesen der Pulse-Daten, unterstützte Zählermodi

## Standardkonfiguration

- Erstellen Sie eine neue Instanz und geben Sie Ihren Tibber-API-Token ein, den Sie über die [Tibber Developer API](https://developer.tibber.com) erhalten. Fügen Sie beim ersten Speichern eine Zeile für den Live-Feed hinzu und wählen Sie "Keine verfügbar".
- Speichern Sie die Konfiguration und verlassen Sie sie, damit der Adapter Ihre Haushalte vom Tibber-Server abfragen kann. Öffnen Sie danach die Einstellungen erneut.
- Fügen Sie in der Haushaltstabelle jeden Haushalt hinzu, den Sie nutzen möchten. Preisabfrage, Pulse-Live-Feed und historischer Verbrauch können unabhängig voneinander aktiviert werden. Der Pulse-Feed funktioniert nur, wenn die Hardware installiert und die Verbindung von Tibber verifiziert wurde. Eine konfigurierte Home-ID, die Tibber nicht mehr zurückliefert, wird als Warnung protokolliert. Nicht genutzte Haushalte müssen nicht hinzugefügt werden.
- Optional können Sie auswählen, welche Felder des Live-Feeds geladen werden sollen (Leistung und Zeitstempel sind immer enthalten).
- Optional: Historischer Verbrauch. Legen Sie die Anzahl der Datensätze für Stunden, Tage, Wochen, Monate und Jahre fest (`0` deaktiviert ein Intervall). Sehr große Anfragen erhalten unter Umständen keine Antwort von Tibber. Für Stunden ist 48 ein sinnvoller Wert.
- Optional: Historische Produktion (Netzeinspeisung einschließlich Erlös). Es werden dieselben Intervallanzahlen wie beim Verbrauch verwendet. Dies ist nur mit einer PV-Anlage bzw. einem Einspeisevertrag sinnvoll.
- Optional: Preishistorie. Stündliche Preise der letzten 1 bis 31 vollen Tage (Standard: 7). Sie werden einmal beim Start und danach täglich kurz nach Mitternacht geschrieben, und zwar für Haushalte mit aktiver Preisabfrage.
- Einstellungen speichern.

## Historischer Verbrauch und Produktion

Stunden- und Tageswerte werden einmal pro Stunde aktualisiert. Wochen-, Monats- und Jahreswerte werden einmal täglich nach 01:00 Uhr Ortszeit aktualisiert. Alle konfigurierten Intervalle werden einmal beim Start des Adapters abgerufen.

Wenn der tägliche historische Verbrauch aktiviert ist, schreibt der Adapter `Homes.<HOME-ID>.Consumption.currentMonthConsumption`: den Verbrauch des laufenden Kalendermonats in `kWh`, summiert aus den Tagesdaten von Tibber. Sind weniger Tage konfiguriert, als der Monat bereits hat, umfasst der Wert nur diese Tage.

Wenn die Produktionsdaten aktiviert sind, schreibt der Adapter außerdem `Homes.<HOME-ID>.Production.currentMonthProduction` (kWh) und `currentMonthProfit` aus den täglichen Produktionsdaten. Dabei gilt dieselbe Einschränkung bei der Anzahl der Tage.

## Spenden

<a href="https://www.paypal.com/donate/?hosted_button_id=F7NM9R2E2DUYS"><img src="https://raw.githubusercontent.com/Hombach/ioBroker.tibberlink/master/docu/bluePayPal.svg" height="40"></a>\
&#x20;Wenn dir dieses Projekt gefallen hat – oder du einfach nur großzügig sein möchtest –, spendiere mir doch ein Bier. Prost! 😉

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 7.5.1 (2026-12-10)

- (HombachC) CI: fail if the committed `build/` does not match a fresh build of `src/`
- (Schimi1983) calculator: states of removed channels (or channels moved to another home) are deleted on adapter start (#1014)
- (HombachC) calculator: skip channel cleanup and log a warning when CalculatorList is not an array, so a corrupted config cannot delete all channel states
- (Schimi1983) fewer object database requests: states that exist are remembered, so writing a state no longer checks its object every time (#1007)

### 7.5.0 (2026-12-05)

- (HombachC) BREAKING: unify timestamps - PricesToday/PricesTomorrow/PricesHistory.lastUpdate now ISO 8601 (UTC) instead of locale text (#1002, reported by Schimi1983)
- (HombachC) calculator BlockStartFullHour/BlockEndFullHour now use the text role; existing objects are updated on start (#1002)
- (HombachC) reduce Tibber API load: consumption/production statistics are now updated hourly (hour/day) and once a day (week/month/year) instead of every 15 minutes; all are still fetched on adapter start (#983)
- (HombachC) reviewed and trimmed user documentation to match current adapter behavior
- (HombachC) tests: official FlexCharts templates only use supported placeholders and render to a valid chart option
- (Schimi1983) calculator: output states are only written when the value changes (or the last command was not confirmed) instead of every 15 minutes - devices no longer get the same command again and again; the new option "Resend outputs on every run" keeps the old behaviour (#1008)
- (Schimi1983) fixed FlexCharts error "Cannot read properties of null (reading 'filter')" on adapter start with active calculator channels
- (HombachC) FlexCharts: skip generation without an error log when price data is not available yet

### 7.4.5 (2026-12-04)

- (HombachC) tomorrow's prices are now first requested at a random time between 13:01 and 13:04 (was 13:00-13:02), as asked by the Tibber API guide; the afternoon retry no longer runs in parallel to it
- (Schimi1983) local Pulse: new states under BridgeInfo (Bridge firmware, Wi-Fi signal, Tibber cloud connection, Pulse reachable) and a clear warning if the configured node ID is not paired with the Bridge
- (Schimi1983) local Pulse: Bridge metrics (PulseInfo) are read every 5 minutes instead of every minute - the Pulse only sends new metrics every 5 minutes
- (Schimi1983) fewer Tibber requests on adapter start: prices are fetched once instead of again 4-6 minutes later, and tomorrow's prices are not retried before 13:00 (they are not published yet)
- (HombachC) updated dependencies

### 7.4.4 (2026-12-02)

- (Schimi1983) live feed: connections are now closed when the adapter stops, reconnects are handled by tibber-api with backoff, and info.connection is only true when all live feeds are connected
- (Schimi1983) Tibber Data API (vehicles and chargers): requests now send the same User-Agent as the other Tibber connections
- (HombachC) updated dependencies

### 7.4.3 (2026-11-29)

- (HombachC) updated @iobroker/testing to 6.3.4
- (Schimi1983) fixed calculator channels not being calculated right after the adapter start
- (HombachC) local Pulse states now use the official ioBroker roles (e.g. value.power, value.energy.consumed); existing objects are updated once on start
- (HombachC) updated dependencies
- (Schimi1983) the User-Agent sent to Tibber now contains ioBroker and adapter version plus an anonymous installation id instead of parts of the API token, as required by Tibber
- (Schimi1983) calculator: all output states of a channel are created before the first calculation, and block states are removed when a channel no longer uses them

### Old Changes see CHANGELOG OLD

## License

MIT License

Copyright (c) 2023-2026 C.Hombach <tibberLink@homba.ch>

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