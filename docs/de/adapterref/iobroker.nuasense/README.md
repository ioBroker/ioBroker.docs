---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.nuasense/README.md
title: ioBroker.nuasense
hash: VSAbngh31Kk7WiaPzlYO8uJGDx93ULQrGtQCoDZuusM=
---
![Logo](../../../en/adapterref/iobroker.nuasense/admin/nuasense.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.nuasense.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.nuasense.svg)
![Testen und Release](https://github.com/nuasense/ioBroker.nuasense/workflows/Test%20and%20Release/badge.svg)

# ioBroker.nuasense

## NuaSense-Adapter für ioBroker

Was Ihre Wetterstation für Haus und Garten bedeutet, zeigt ioBroker an, wie es die Daten ausgibt. Auf Wunsch lässt sich Ihre Station außerdem von ioBroker an [NuaSense](https://nuasense.com) weiterleiten. Die ersten drei Stationen eines NuaSense-Kontos werden kostenlos angebunden.

### Lesen

Legen Sie in der [NuaSense-Konsole](https://platform.nuasense.com) unter **API Keys** einen API-Schlüssel an (Scope `ingest:write`; damit werden Ihre eigenen Stationen ausgelesen), tragen Sie ihn im Adapter ein und geben Sie an, woraus der Garten überwiegend besteht (Rasen, Gemüse, Blumenbeete und Sträucher) sowie die Ausbringrate Ihres Regners in mm pro Stunde (Versenkregner etwa 10, Tropfschlauch 2-4; 0 nur für Millimeter). Alle 15 Minuten (konfigurierbar) schreibt der Adapter pro Station:

| Zustand                                                                      | Bedeutung                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tonight.low`, `tonight.at`, `tonight.frost`, `tonight.grassLow`             | die kommende Nacht: Tiefstwert in °C, Zeitpunkt, `none` / `watch` (Bodennähe kann gefrieren: Töpfe hereinholen) / `frost`, Schätzwert in Bodennähe                                                                                                            |
| `garden.wateringMm`, `garden.wateringMinutes`                                | was der Garten heute braucht - Verdunstung minus der Regen der letzten 24 h und die Regenvorhersage für die nächsten 24 h; `0` bedeutet überspringen. Minuten bei der Ausbringrate Ihres Regners, bereit für ein Skript, das einmal täglich ein Ventil öffnet |
| `garden.rainNext24h`, `garden.rainLast24h`, `garden.et0`, `garden.et0Source` | die dahinterstehenden Werte; ET0 stammt von Ihrer eigenen Station, sobald sie einen Tag Daten hat, davor aus der Vorhersage                                                                                                                                   |
| `plausibility.verdict`, `.reading`, `.model`, `.difference`                  | Ihr letzter Messwert im Vergleich zum Vorhersagemodell für diese Stunde: `plausible`, oder `implausible`, wenn sie um mehr als 5 °C abweichen (falsche Einheit, Sensor im Innenraum) - eine Ursache wird nicht geraten                                        |
| `lastUpload`, `device`                                                       | wann die Station zuletzt gesendet hat und von welcher Quelle                                                                                                                                                                                                  |

**Advanced** (ein Kontrollkästchen) ergänzt die agronomischen Werte für Höfe, Weinberge und Baumschulen: `spray.*` (nächstes ruhiges, trockenes Zeitfenster) und `hourly.*` (ET0 pro Stunde, Blattnässestunden, Spritzqualität, VPD, Delta T, stündliche Mittelwerte).

`info.connection` zeigt an, ob NuaSense mit diesem Schlüssel geantwortet hat.

### Senden

Jede Wetterstation, die ioBroker bereits eingebunden hat - über die Adapter Ecowitt, Sainlogic, Bresser, Netatmo oder MQTT oder über rtl\_433 - kann zu einer NuaSense-Station werden:

1. Legen Sie in der NuaSense-Konsole unter **External stations → Add a station** eine Station an, wählen Sie _Home Assistant / weewx / Meteobridge / Node-RED_ und vergeben Sie einen Namen sowie eine Position. Der letzte Bildschirm zeigt einen Pfad wie `/station/kw7n-4hpd-x2vt`; der Teil nach `/station/` ist der Token.
2. Aktivieren Sie im Adapter auf dem Reiter _Forward a station_ die Weiterleitung, fügen Sie den Token ein und wählen Sie die Datenpunkte aus, die Temperatur (°C), Luftfeuchtigkeit (%), Luftdruck auf Stationshöhe (hPa), Wind (m/s oder km/h), Böen, Windrichtung, die Regensumme (mm, ein Zähler, der nur wächst) sowie Sonneneinstrahlung oder Helligkeit enthalten.
3. Der Adapter sendet einmal pro Minute, genau so wie eine Ecowitt-Konsole. `forward.lastStatus` zeigt die Antwort des Empfängers; die Konsole zeigt den ersten Upload innerhalb einer Minute.

Fehlende Werte werden einfach nicht gesendet. Der Pfad der Station ist an die erste Geräte-ID gebunden, die ihn verwendet. Halten Sie die Geräte-ID daher unverändert.

### Ihre Daten

Wenn Sie eine Station verbinden, speichert NuaSense deren Messwerte und berechnet daraus Ihre Vorhersage, Spritzfenster und Risiken. Die Messwerte werden aggregiert und anonymisiert verwendet, um Vorhersagen und Modelle für alle zu verbessern. Sie werden niemals einzeln ohne Ihre ausdrückliche Einwilligung weitergegeben. Sie können die Station jederzeit in der Konsole trennen und alle zugehörigen Daten löschen lassen.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.2.2 (2026-11-09)
* (NuaSense) object structure for the review: folders and channels for all states, valid roles, no null values

### 0.2.1 (2026-11-05)
* (NuaSense) checker fixes: workflow and tooling

### 0.2.0 (2026-11-05)
* (NuaSense) house & garden first: frost tonight, watering today in mm and minutes, rain next 24 h, plausibility; agronomy values behind Advanced

### 0.1.1 (2026-11-03)
* (NuaSense) checker fixes: Node.js 22, i18n for the admin UI, responsive sizes, trusted-publishing workflow, node:crypto

### 0.1.0 (2026-11-03)
* (NuaSense) first release: first look and hourly agronomy as states; optional forwarding of a station from ioBroker to NuaSense

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 NuaSense <manuel@nuasense.com>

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