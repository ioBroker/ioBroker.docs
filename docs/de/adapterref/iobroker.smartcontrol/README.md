---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smartcontrol/README.md
title: ioBroker.smartcontrol
hash: jOEY4xkpVcynpc75sXv+x344BoK5s8d6Nw5Upzsr4FI=
---
![Logo](../../../en/adapterref/iobroker.smartcontrol/admin/smartcontrol-banner.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.smartcontrol.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.smartcontrol.svg)
![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/smartcontrol-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/smartcontrol-stable.svg)
![Bekannte Sicherheitslücken](https://snyk.io/test/github/iobroker-community-adapters/ioBroker.smartcontrol/badge.svg)
![NPM](https://nodei.co/npm/iobroker.smartcontrol.png?downloads=true)
![Testen und Release](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/workflows/Test%20and%20Release/badge.svg)

# ioBroker.smartcontrol

## Sentry

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Smart Control Adapter für ioBroker

Der `ioBroker.smartcontrol` Der Adapter ist ein leistungsstarkes Werkzeug zur Verwaltung und Automatisierung verschiedener Szenarien in Ihrem [ioBroker-](https://github.com/ioBroker/ioBroker) Hausautomatisierungssystem. Er ermöglicht es Ihnen, Auslöser, Bedingungen und Aktionen zu definieren, um Ihre Smart-Geräte zu steuern und benutzerdefinierte Automatisierungsroutinen zu erstellen.

Mit `ioBroker.smartcontrol` Sie können Szenarien einfach anhand von Auslösern wie Bewegungsmeldern, Schaltern oder bestimmten Zeiten konfigurieren. Zusätzlich lassen sich Bedingungen festlegen, um weitere Anforderungen zu überprüfen, beispielsweise ob ein Feiertag ist oder ein Fenster geöffnet ist. Sobald die festgelegten Auslöser und Bedingungen erfüllt sind, können Sie definieren, welche Zielgeräte geschaltet oder gesteuert werden sollen.

Der Adapter verfügt außerdem über eine Timerfunktion, die nach Auslösung eines Bewegungsmelders aktiviert wird. Dieser Timer schaltet die angeschlossenen Geräte nach einer festgelegten Anzahl von Sekunden automatisch ab, wenn keine Bewegung mehr erkannt wird.

Durch die Verwendung `ioBroker.smartcontrol` Sie erhalten eine benutzerfreundliche und vielseitige Umgebung zur Automatisierung verschiedener Aspekte Ihres Zuhauses. Komplexe Skripte werden überflüssig, und die Automatisierung wird konsistenter und stabiler.

## Anweisungen

Alle Anweisungen zur Konfiguration und Verwendung des `ioBroker.smartcontrol` Die Adaptereinstellungen finden Sie in den Administratoreinstellungen des jeweiligen Adapters. Um auf die Anweisungen zuzugreifen, gehen Sie wie folgt vor:

1. Öffnen Sie die ioBroker-Admin-Oberfläche.
2. Wechseln Sie zum Tab „Instanzen“.
3. Finde die `ioBroker.smartcontrol` Klicken Sie anschließend auf das Schraubenschlüssel-Symbol, um die Einstellungen zu öffnen.
4. Detaillierte Anweisungen und Optionen zur Konfiguration des Adapters finden Sie auf der Einstellungsseite.

Lesen und befolgen Sie die Anweisungen sorgfältig, um Ihre gewünschten Automatisierungsszenarien einzurichten. `ioBroker.smartcontrol` Die

Außerdem können Sie die meisten dieser Anweisungen unten abrufen:

- [**Grundlegende Adapteranleitung**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md) – für die deutsche Version [hier klicken (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md)
- [**Zielgeräte**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md) – für Deutsch [hier klicken (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md)
- [**Zusätzliche Bedingungen**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md) - für die deutsche Version [klicken Sie hier (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md)
- [**Auslöser: Bewegungsmelder**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md) - für Deutsch, [klicken Sie hier (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md)
- [**Auslöser: Andere Geräte (Wandschalter usw.)**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md) - für Deutsch [hier klicken (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md)
- [**Auslöser: Zeitabhängig**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md) - für Deutsch, [klicken Sie hier (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md)
- [**Zonen**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md) – für Deutsch [klicken Sie hier (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md)
- [**Ausführungseinstellungen**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md) – für die deutsche Version [klicken Sie hier (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md)

### Screenshots der Adapter-Optionen (jsonConfig, Dez. 2026)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-start.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-triggers-motion.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-triggers-other.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-triggers-time.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-target-devices.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-conditions.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-zones.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-zones-execution.png)

![SmartControl-Optionen](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-further-options.png)

## Links und Ressourcen

- [**Link zum permanenten Smart Control ioBroker Forum (Startseite)**](https://forum.iobroker.net/topic/36728/smart-control-adapter-splash-page)

## Anmerkungen

- Adapter-Icon erstellt von [freepik](https://www.flaticon.com/authors/freepik) von [flaticon.com](https://www.flaticon.com/) .</sup></sub>

## Mitwirken

Dieser Adapter ist ein Gemeinschaftsprojekt der iobroker-community-adapters-Organisation. Mic-M hat ihn ursprünglich entwickelt, und dank seines Engagements ist er zu einem gut funktionierenden Adapter geworden. Aus persönlichen Gründen hat er die Weiterentwicklung jedoch eingestellt.

Wir freuen uns über Beiträge und die Zusammenarbeit aus der Community, um diesen Adapter weiterzuentwickeln und zu pflegen. Wenn Sie Interesse haben, die Leitung dieses Projekts zu übernehmen oder daran mitzuarbeiten, kontaktieren Sie uns bitte. Ihre Unterstützung ist uns sehr wichtig.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.2.3 (2026-12-10)
- (crunchip77) Linked wall switch on the same POWER datapoint as the target no longer cancels the motion off-timer (Tasmota telemetry / linked seconds 0) (#392)
- (crunchip77) Admin: empty optional number columns (duration, threshold, delay) can be saved (#393)

### 2.2.2 (2026-12-09)
- (crunchip77) Admin: zone sections stay open after editing a zone name; text fields are saved when leaving the field (#391)

### 2.2.1 (2026-12-06)
- (crunchip77) Admin: zone sections stay open and the cursor stays in place while typing (#388)
- (GermanBluefox) Admin: custom components and the trigger ACK options are translated into all languages
- (GermanBluefox) Removed the unused lib/tools.js

### 2.2.0 (2026-12-05)
- (GermanBluefox) Updated packages (axios, cron-parser 5 and others)
- (crunchip77) Admin: jsonConfig UI (replaces Materialize `index_m`) with verifyConfig gate (addresses #309)
- (crunchip77) Zone target overwrite: accept legacy string values at runtime (`"95"` or `{ val, delay }`)
- (crunchip77) Document that trigger names can use dots as group folders in zones (addresses #22)
- (crunchip77) Optional recheck of trigger and zone conditions after zone on-delay (addresses #4)
- (GermanBluefox) Help: tip how to send notifications via messenger states (fixes #6)
- (GermanBluefox) Added Ukrainian (uk) translations for io-package.json and admin (#368)
- (crunchip77) Admin: recheck-after-delay column as icon with tooltip; i18n and German label from #370 review
- (GermanBluefox) Admin UI (src-admin): updated packages (React 19.3, MUI 9.6, json-config 10, marked 18) and rebuilt the bundle
- (GermanBluefox) Repository checker: test packages now come from @iobroker/testing, added @iobroker/adapter-dev and .vscode/settings.json
- (GermanBluefox) Timers use adapter.setTimeout()/clearTimeout(), so they are cleared when the instance stops
- (GermanBluefox) Admin translations moved to the short i18n format (admin/i18n/{lang}.json)
- (GermanBluefox) Admin: the settings use the full height of the page (measured instead of a fixed offset)

### 2.1.0 (2026-11-29)
- (crunchip77) Accept valid 5-field cron triggers like `0 15 * * 1-5` again (fixes #281)
- (crunchip77) Number comparators accept negatives and decimals (`<-200`, `>26,5`) (fixes #164)
- (crunchip77) Boolean comparison values: accept 1/0/on/off; clearer error if the value column is empty (fixes #170)
- (crunchip77) Honour "Do not verify" for target off on timer timeout; URL targets (always do-not-verify) now call the off URL on every motion timeout (fixes #7)
- (crunchip77) Motion off-timer once per zone, restart on last PIR (fixes #147)
- (crunchip77) Time triggers at 00:00 fire before midnight re-schedule (fixes #8)
- (crunchip77) Admin: help markdown readable in light and dark ioBroker themes (fixes #5)
- (crunchip77) Migrate to ESLint 9 and @iobroker/eslint-config (fixes #212)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (copilot) Adapter requires admin >= 7.6.17 now
- (bluefox) Updated dependencies (adapter-core, release-script, testing, mocha) and repository checker fixes
- (bluefox) `npm run test:js` works again and unit tests run in CI via `test:unit`

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023 Christian Oelschlegel <iobrokermatrix@sciphy.de>  
Copyright (c) 2022 Oelison <iobrokersmartcontrol@sciphy.de>  
Copyright (c) 2020 Mic-M <iob.micm@gmail.com>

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