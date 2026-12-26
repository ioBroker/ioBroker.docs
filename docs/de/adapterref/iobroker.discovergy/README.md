---
chapters: {"pages":{"en/adapterref/iobroker.discovergy/README.md":{"title":{"en":"ioBroker.discovergy"},"content":"en/adapterref/iobroker.discovergy/README.md"},"en/adapterref/iobroker.discovergy/docs/en/01.erste-schritte/01.installation-und-einrichtung.md":{"title":{"en":"Installation and setup"},"content":"en/adapterref/iobroker.discovergy/docs/en/01.erste-schritte/01.installation-und-einrichtung.md"},"en/adapterref/iobroker.discovergy/docs/en/README.md":{"title":{"en":"Discovergy – Documentation"},"content":"en/adapterref/iobroker.discovergy/docs/en/README.md"},"en/adapterref/iobroker.discovergy/docs/en/05.hintergrund/01.funktionsweise.md":{"title":{"en":"How the adapter works"},"content":"en/adapterref/iobroker.discovergy/docs/en/05.hintergrund/01.funktionsweise.md"},"en/adapterref/iobroker.discovergy/docs/en/03.referenz/01.einstellungen.md":{"title":{"en":"Settings"},"content":"en/adapterref/iobroker.discovergy/docs/en/03.referenz/01.einstellungen.md"},"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/02.anmeldung.md":{"title":{"en":"Login and connection"},"content":"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/02.anmeldung.md"},"en/adapterref/iobroker.discovergy/docs/en/01.erste-schritte/README.md":{"title":{"en":"Getting started"},"content":"en/adapterref/iobroker.discovergy/docs/en/01.erste-schritte/README.md"},"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/README.md":{"title":{"en":"Guides"},"content":"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/README.md"},"en/adapterref/iobroker.discovergy/docs/en/03.referenz/README.md":{"title":{"en":"Reference"},"content":"en/adapterref/iobroker.discovergy/docs/en/03.referenz/README.md"},"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/README.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/README.md"},"en/adapterref/iobroker.discovergy/docs/en/05.hintergrund/README.md":{"title":{"en":"Background"},"content":"en/adapterref/iobroker.discovergy/docs/en/05.hintergrund/README.md"},"en/adapterref/iobroker.discovergy/docs/en/03.referenz/02.datenpunkte.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.discovergy/docs/en/03.referenz/02.datenpunkte.md"},"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/03.skripte-und-pv-ueberschuss.md":{"title":{"en":"Use values in scripts and for PV surplus"},"content":"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/03.skripte-und-pv-ueberschuss.md"},"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/02.visualisierung-und-history.md":{"title":{"en":"Visualise, store and monitor"},"content":"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/02.visualisierung-und-history.md"},"en/adapterref/iobroker.discovergy/docs/en/03.referenz/03.logmeldungen.md":{"title":{"en":"Log messages"},"content":"en/adapterref/iobroker.discovergy/docs/en/03.referenz/03.logmeldungen.md"},"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/01.keine-werte.md":{"title":{"en":"No values or no new values"},"content":"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/01.keine-werte.md"},"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/01.verbrauch-und-kosten.md":{"title":{"en":"Evaluate consumption and costs"},"content":"en/adapterref/iobroker.discovergy/docs/en/02.anleitungen/01.verbrauch-und-kosten.md"},"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/03.unplausible-werte.md":{"title":{"en":"Implausible values"},"content":"en/adapterref/iobroker.discovergy/docs/en/04.fehlerbehebung/03.unplausible-werte.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.discovergy/README.md
title: ioBroker.discovergy
hash: Z0Es0a9e4BQmMVEbdF6MgVDSDjRPqyQkcCJoBa96TJY=
---
![Logo](../../../en/adapterref/iobroker.discovergy/admin/Discovergy_logo.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.discovergy.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.discovergy.svg)
![Anzahl der Installationen](https://iobroker.live/badges/discovergy-stable.svg)
![Testen und Veröffentlichen](https://github.com/DrozmotiX/ioBroker.discovergy/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.discovergy

Liest die Live-Werte Ihrer inexogy-Smart-Meter (ehemals Discovergy) in ioBroker ein: Zählerstände für Verbrauch und Einspeisung, Leistung, Spannung, Strom und weitere Werte, abgefragt über die [inexogy-API](https://api.inexogy.com/docs/).

## Sentry

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) !

## Anforderungen

- Ein inexogy-Konto mit mindestens einem Zähler
- js-controller 6.0.11 oder neuer, Admin 8.0.0 oder neuer, Node.js 22 oder neuer

## Aufstellen

1. Installieren Sie den Adapter über den ioBroker-Admin (stabiles Repository).
2. Geben Sie in den Instanzeinstellungen die **E-Mail-Adresse und das Passwort Ihres inexogy-Kontos** ein (dieselben, die Sie auch für das inexogy-Webportal verwenden).
3. Wählen Sie das Abfrageintervall in Sekunden (Standard 30, 1 bis 1800).

Noch kein Zähler vorhanden? Sie können den Adapter mit dem öffentlichen inexogy-Demokonto testen, siehe [Kann ich den Adapter mit dem Demokonto testen?](/#/docs/adapterref/iobroker.discovergy/docs/en/01.erste-schritte/01.installation-und-einrichtung.md#test-adapter-own-meter-using).

Der Adapter legt für jeden Zähler einen Ordner an (benannt nach der Seriennummer) mit dessen Werten sowie einen `info`-Kanal mit den Zählerdetails an.

Verwenden Sie eine Instanz pro inexogy-Konto. inexogy erlaubt nur eine gleichzeitige Verbindung pro öffentlicher IP-Adresse. Mehrere Instanzen oder andere API-Clients hinter derselben IP können zu Fehlern vom Typ "too many requests" führen.

## Dokumentation

Die vollständige Benutzerdokumentation behandelt Einrichtung, Datenpunkte, Logmeldungen, Fehlerbehebung und Rezepte (Verbrauch, VIS, Skripte, Nulleinspeisung):

- [Deutsch](https://github.com/DrozmotiX/ioBroker.discovergy/blob/master/docs/de/README.md)
- [Englisch](/#/docs/adapterref/iobroker.discovergy/docs/en/README.md)

## Unbekannte Werte

inexogy fügt von Zeit zu Zeit neue Felder hinzu. Wenn das Log eine Warnung zu einem unbekannten Feld anzeigt, funktioniert der Adapter trotzdem weiter. Bitte eröffnen Sie ein [Issue](https://github.com/DrozmotiX/ioBroker.discovergy/issues) mit dem Feldnamen und dem Wert aus dem Log, damit das Feld einen passenden Namen, eine Einheit und einen Faktor erhalten kann.

## Unterstützt mich

Wenn Ihnen meine Arbeit gefällt, können Sie gerne eine persönliche Spende leisten
(dies ist ein persönlicher Spendenlink für DutchmanNL, ohne Bezug zum ioBroker-Projekt!)
[![Spenden](https://raw.githubusercontent.com/DrozmotiX/ioBroker.wled/master/admin/button.png)](http://paypal.me/DutchmanNL)

## Mitwirkende

- AlCalzone
- Zoernert

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### __WORK IN PROGRESS__
-->
### 0.9.0 (2026-12-25)
* (DutchmanNL) **BREAKING**: The adapter now requires Admin 8.0.0 or newer ([#443](https://github.com/DrozmotiX/ioBroker.discovergy/pull/443))
* (DutchmanNL) **NEW**: Settings page rebuilt with the tabs "Overview" (all meters with their current values) and "Account and polling" with a connection test ([#443](https://github.com/DrozmotiX/ioBroker.discovergy/pull/443))
* (DutchmanNL) **NEW**: User documentation in German and English ([#445](https://github.com/DrozmotiX/ioBroker.discovergy/pull/445))
* (DutchmanNL) **FIXED**: README updated: inexogy API link, requirements, setup with the inexogy e-mail address, Travis badge removed ([#427](https://github.com/DrozmotiX/ioBroker.discovergy/issues/427))
* (DutchmanNL) **FIXED**: Missing e-mail address or password now stops the instance with a clear message; spaces around the e-mail address are removed, the password is used exactly as entered ([#430](https://github.com/DrozmotiX/ioBroker.discovergy/issues/430))
* (DutchmanNL) **FIXED**: An empty, 0 or invalid polling interval no longer causes continuous polling, 30 seconds are used instead ([#424](https://github.com/DrozmotiX/ioBroker.discovergy/issues/424))
* (DutchmanNL) **FIXED**: `timestamp` is written once per poll instead of twice ([#429](https://github.com/DrozmotiX/ioBroker.discovergy/issues/429))
* (DutchmanNL) **FIXED**: API requests time out after 15 seconds with a log line instead of blocking the polling for minutes ([#423](https://github.com/DrozmotiX/ioBroker.discovergy/issues/423))
* (DutchmanNL) **FIXED**: Error messages show the HTTP status and explain it (access denied, too many requests, inexogy outage) instead of always "check your credentials"; log lines name the serial number instead of the internal meter ID; warning if the account has no active meter ([#421](https://github.com/DrozmotiX/ioBroker.discovergy/issues/421))
* (DutchmanNL) **FIXED**: On HTTP 429 (too many requests) the current polling round is aborted and continued with the next regular round ([#425](https://github.com/DrozmotiX/ioBroker.discovergy/issues/425))
* (DutchmanNL) **FIXED**: If the meter list cannot be read at startup (no internet, inexogy outage), the adapter retries after 1, 5, 15 and then every 30 minutes instead of staying idle until restart; an error with one meter no longer stops the others ([#420](https://github.com/DrozmotiX/ioBroker.discovergy/issues/420))
* (DutchmanNL) **FIXED**: `info.connection` is only true after a polling round in which every active meter delivered data, errors are no longer hidden by an immediate reset to true ([#422](https://github.com/DrozmotiX/ioBroker.discovergy/issues/422))
* (DutchmanNL) **FIXED**: The meter list and the info states are updated every hour, new meters appear without restarting the instance ([#426](https://github.com/DrozmotiX/ioBroker.discovergy/issues/426))
* (DutchmanNL) **FIXED**: Roles follow the ioBroker state roles (meter readings `value.energy.consumed`/`value.energy.produced`, power `value.power.consumed`/`value.power.produced`, time values `value.time` and more); names distinguish phases and registers (en/de), IDs are unchanged ([#428](https://github.com/DrozmotiX/ioBroker.discovergy/issues/428))
* (DutchmanNL) **FIXED**: `Power_T1..T3_*` are phases L1 to L3, not tariffs: display names changed to "Power phase 1..3 consumption/feed-in", IDs are unchanged ([#433](https://github.com/DrozmotiX/ioBroker.discovergy/issues/433))
* (DutchmanNL) **FIXED**: Meters with type RLM are no longer skipped, RLM meters deliver live values like all others ([#434](https://github.com/DrozmotiX/ioBroker.discovergy/issues/434))
* (DutchmanNL) **FIXED**: Object properties are no longer overwritten on every start; the adapter only writes a property if its own default changed, your changes to name, role, unit or write flag stay (the first start with this version updates the objects once) ([#432](https://github.com/DrozmotiX/ioBroker.discovergy/issues/432))
* (DutchmanNL) **ENHANCED**: Fields of the inexogy API that are not yet known are stored as raw value states (role `state`, no unit, no factor) instead of being dropped; the warning appears once per field and start instead of an error in every polling round, plus one summary line, and the field name is reported via Sentry ([#435](https://github.com/DrozmotiX/ioBroker.discovergy/issues/435))
* (DutchmanNL) **NEW**: State `Power` with the total power in W including sign (consumption positive, feed-in negative), e.g. for zero export control; `Power_Consumption` and `Power_Delivery` stay ([#438](https://github.com/DrozmotiX/ioBroker.discovergy/issues/438))
* (DutchmanNL) **BREAKING**: Energy values (kWh, kvarh) are divided by the `kWhScalingFactor` of each meter as required by the inexogy API instead of a fixed 10^10. For meters with a different factor (e.g. transformer meters) the meter readings jump once to the correct value after the update, check SourceAnalytix and history afterwards ([#436](https://github.com/DrozmotiX/ioBroker.discovergy/issues/436))
* (DutchmanNL) **NEW**: Meter readings in kWh (`energy*`, `energyOut*`, `energyProducer*`) that are lower than the last written value are ignored with a one-time warning, so a short 0 or lower value from inexogy no longer looks like a meter reset in SourceAnalytix ([#439](https://github.com/DrozmotiX/ioBroker.discovergy/issues/439))
* (DutchmanNL) **NEW**: Meters without measurement for more than 30 days are no longer polled (no more error lines for removed meters), new state `info.outdated` marks them and meter folders that are no longer in your account; nothing is deleted automatically ([#440](https://github.com/DrozmotiX/ioBroker.discovergy/issues/440))
* (DutchmanNL) **ENHANCED**: Login via OAuth 2 access token as defined in the inexogy API instead of sending e-mail and password with every request (Basic Auth); if the inexogy login server is not reachable, Basic Auth is used as fallback. The settings stay the same ([#437](https://github.com/DrozmotiX/ioBroker.discovergy/issues/437))
* (DutchmanNL) **FIXED**: Admin: the login fields are labelled "E-mail address / Password of your inexogy account", wrong translations of the password label in 7 languages fixed, unused translations removed; news of 0.5.12 link #84 instead of #215 ([#431](https://github.com/DrozmotiX/ioBroker.discovergy/issues/431))
* (DutchmanNL) Maintenance: admin translations use the short i18n format (`admin/i18n/{lang}.json`), updated @iobroker/testing to 6.3.4, added contact email to the README copyright line, removed `process.exit()` (compact mode), moved the Sentry notice up in the README, completed the Chinese admin texts, Dependabot also checks `src-admin` ([#397](https://github.com/DrozmotiX/ioBroker.discovergy/issues/397))

### 0.8.0 (2026-11-14)
* (DutchmanNL) **BREAKING**: The adapter now requires Node.js 22 and Admin 7.8.23 or newer
* (tipp88) **FIXED**: Meters reporting `storageNumber`, `storageNumbers` or `gatewayStatus` no longer log "State type : … unknown", the values are stored ([#344](https://github.com/DrozmotiX/ioBroker.discovergy/issues/344), [#345](https://github.com/DrozmotiX/ioBroker.discovergy/pull/345), [#396](https://github.com/DrozmotiX/ioBroker.discovergy/issues/396), [#410](https://github.com/DrozmotiX/ioBroker.discovergy/issues/410))
* (DutchmanNL) Maintenance: modernise CI and release tooling, update dependencies, resolve repository checker findings
* (DutchmanNL) **FIXED**: Removed non-existent version 0.6.1 from changelog to comply with ioBroker repository checker requirements (E2004)
* (DutchmanNL) **ENHANCED**: Cleaned up common.news entries in io-package.json to maintain only published versions
* (DutchmanNL) **ENHANCED**: Tests now also run on Node.js 26 ([#385](https://github.com/DrozmotiX/ioBroker.discovergy/issues/385))
* (DutchmanNL) **ENHANCED**: Updated @iobroker/testing to 6.3.1

### 0.7.0 (2026-02-15)
* (DutchmanNL) release fixes and improvements in 0.7.0, resolved #316 #313

### 0.6.0 (2024-12-04) - API change to Inexogy
* (DutchmanNL) Bugfix: API change to Inexogy. Fixes #249
* (DutchmanNL) Migrate admin settings to JSON config. Fixes #211

### 0.5.13 (2023-10-31)
* (sbeh) Support more characters in login credentials fixes #117, #227

## License
MIT License

Copyright (c) 2025-2026 DutchmanNL <rdrozda@hotmail.com>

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