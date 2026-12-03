---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.awekas-connector/README.md
title: ioBroker.awekas-connector
hash: v/w6PLxtD2mscS9Q3k5CMDZBsJmHBlKVijGpBHzhFlk=
---
![Logo](../../../en/adapterref/iobroker.awekas-connector/admin/awekas-weather-connector.png)

![NPM](https://nodei.co/npm/iobroker.awekas-connector.png?downloads=true)
![Testen und Release](https://github.com/awekas/ioBroker.awekas-connector/actions/workflows/test-and-release.yml/badge.svg?branch=main)

# ioBroker.awekas-connector

## awekas-connector-Adapter für ioBroker

Wetterdaten von Ihrer AWEKAS-Wetterstation abrufen

Dieser Adapter wird von der AWEKAS GmbH entwickelt und gepflegt, dem Betreiber des AWEKAS-Wetternetzwerks ([www.awekas.at](https://www.awekas.at)).
Er liest die Daten Ihrer eigenen Wetterstation über die AWEKAS Stations-API aus.

### Anforderungen

- ioBroker js-controller 6.0.11 oder neuer, Admin 7.6.20 oder neuer, Node.js 22 oder neuer (automatisierte Tests laufen mit 22, 24 und 26)
- eine bei AWEKAS registrierte Wetterstation - die Stations-API ist für jede registrierte Station kostenlos verfügbar
- optional: ein (kostenpflichtiges) Abonnement von **AWEKAS Stationsweb** - nur für die Prognosewerte erforderlich; alle übrigen Werte funktionieren auch ohne

### Konfiguration

| Einstellung           | Beschreibung                                                                                                                          |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| AWEKAS-API-Schlüssel  | Ihr persönlicher API-Schlüssel von <https://my.awekas.at>. Er wird verschlüsselt gespeichert und niemals im Log ausgegeben.           |
| Anforderungsintervall | Sekunden zwischen zwei Anfragen. Minimum 60 s, Standard 60 s.                                                                         |
| Sprache               | Sprache für den Prognosetext und die Windrichtung. Standard: Systemsprache von ioBroker (de, en, es, it, fr, nl, pl; sonst Englisch). |

### Staaten

| Kanal                             | Inhalt                                                                                                                    |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `info`                            | `connection` (API erreichbar), `error` (letzter API-Fehler), `fetchdate`                                                  |
| `current`                         | aktuelle Messwerte (Temperatur, Luftfeuchtigkeit, Luftdruck, Wind, Regen, Solar, zusätzliche Sensoren, Luftqualität, ...) |
| `day`                             | tägliche Minimal- und Maximalwerte sowie deren Zeitstempel                                                                |
| `forecast.day0` … `forecast.day5` | Prognose für heute und die nächsten fünf Tage (nur mit aktivem, kostenpflichtigem AWEKAS-Stationsweb-Abonnement)          |
| `station`                         | Stationsdaten (Standort, Position, Hardware, Software, Stationsweb-Status), einmal täglich aktualisiert                   |

Werte, die Ihre Station nicht misst, bleiben leer (`null`). Zeitstempel werden in Millisekunden gespeichert (Rolle `value.time`).

### Faire Nutzung der AWEKAS-API

Die AWEKAS Stations-API erlaubt 240 Anfragen pro Stunde und 2 Anfragen pro Sekunde. Der Adapter bleibt deutlich unter diesen Grenzen und schont die AWEKAS-Server:

- niemals mehr als eine Anfrage gleichzeitig und niemals häufiger als alle 60 Sekunden
- zufällige Startverzögerung und ±10 % Jitter, damit viele Installationen nicht zum selben Zeitpunkt abfragen
- bei Verbindungs- oder Serverfehlern wird das Intervall schrittweise erhöht (5, 10, 20, 40, maximal 60 Min.)
- wird das Kontingent überschritten, wartet der Adapter 15 Minuten; ein `Retry-After`-Header wird berücksichtigt
- bei einem ungültigen Schlüssel oder wenn AWEKAS meldet, dass der API-Zugang nicht aktiv ist, fragt der Adapter nicht weiter ab, bis die Einstellungen geändert werden

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.2.2 (2026-11-25)

- (awekas) object tree is created also before the adapter is configured; start-up errors are logged
- (awekas) license holder and translations of the adapter title corrected
- (awekas) more specific state roles: precipitation today and last hour, wind gust, particulate matter, rain sensor, station model, end of the Stationsweb subscription
- (awekas) language names in the settings are translated, unused admin/words.js removed
- (awekas) no state updates after the adapter has been stopped
- (awekas) AWEKAS Plus has been discontinued and is no longer required: hint removed from README and settings, state `station.awekasplus` removed (kept if it has custom settings such as history)
- (awekas) README states that only the forecast needs a paid AWEKAS Stationsweb subscription

### 0.2.1 (2026-11-25)

- (awekas) requires admin >= 7.6.20
- (awekas) state roles of forecast values and 24h precipitation aligned with the ioBroker role catalogue
- (awekas) test dependencies are now provided by @iobroker/testing only

### 0.2.0 (2026-11-22)

- (awekas) requires js-controller >= 6.0.11, admin >= 7.6.17 and Node.js >= 22
- (awekas) development tooling updated (shared ioBroker ESLint config, release-script 5, testing 6), tests now also on Node.js 26

### 0.1.1 (2026-11-22)

- (awekas) translations of the settings page for Portuguese, Russian, Ukrainian and Chinese
- (awekas) releases are now published via npm trusted publishing (no npm token)

### 0.1.0 (2026-11-22)

- (awekas) complete rework: the adapter now starts correctly (adapter name matched io-package.json)
- (awekas) removed axios (was not declared as dependency) - uses built-in fetch, no runtime dependency besides adapter-core
- (awekas) API key stored encrypted, never logged - **please re-enter your API key in the adapter settings after the update**
- (awekas) configurable interval (min. 60 s), language selection
- (awekas) load protection for the AWEKAS API: jitter, back-off, Retry-After, stop on permanent errors
- (awekas) missing values no longer abort the update of all following states
- (awekas) states structured in channels `info`, `current`, `day`, `forecast.dayN`, `station` with proper roles
- (awekas) new: station data from station.php (once a day), value lists for condition and pressure tendency, Polish language
- (awekas) requires js-controller >= 5.0.19, admin >= 6.17.14, Node.js >= 20

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2023-2026 AWEKAS GmbH <mail@awekas.at> https://www.awekas.at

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