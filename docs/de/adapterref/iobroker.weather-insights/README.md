---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.weather-insights/README.md
title: ioBroker.weather-insights
hash: B1ct+V08ZzRaazRmW390w5MZynBVoi7X5GxPjMc7bF0=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.weather-insights.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.weather-insights.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/ioBroker.weather-insights/workflows/Test%20and%20Release/badge.svg)

<img src="admin/weather-insights.png" width="100" />

# ioBroker.weather-insights

Wetter-Adapter liefern Werte. Dieser Adapter zieht daraus **Schlussfolgerungen**: fallender Luftdruck bedeutet, dass ein Sturm kommen kann, steigender Luftdruck bedeutet besseres Wetter, ein geringer Abstand zwischen Temperatur und Taupunkt bedeutet Nebel, und so weiter.

Er arbeitet mit Ihren eigenen Sensoren (jeder Datenpunkt in ioBroker: eine Wetterstation, ein BME280, Zigbee, Homematic ...), mit der kostenlosen [Open-Meteo](https://open-meteo.com)-Vorhersage (ohne API-Schlüssel) oder mit beidem. Jeder Sensor ist optional: Ein nicht konfigurierter Eingang wird aus der Vorhersage der aktuellen Stunde entnommen.

## Was Sie erhalten

| Kanal          | Schlussfolgerungen                                                                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pressure`     | Meeresspiegel-Luftdruck, Änderung über 1/3/6/12/24 h, Tendenz (Met-Office-Skala −4…+4), WMO-Kennzeichen der Tendenz (Code 0…8), **Zambretti**-Vorhersage für 6–12 h |
| `storm`        | Sturmrisiko 0…3 aus dem Druckfall bzw. -anstieg in 3 h, „Bombe“-Zyklogenese in 24 h und gemessenen Böen; Sturmrisiko heute/morgen aus den vorhergesagten Böen       |
| `humidity`     | Taupunkt, Frostpunkt, absolute Feuchte, Spreizung, Wolkenuntergrenze, Schwüle                                                                                       |
| `indoor`       | Innen-Taupunkt und absolute Feuchte, Schimmelrisiko, **Lüftungsempfehlung** (trocknet das Öffnen des Fensters den Raum?)                                            |
| `wind`         | Geschwindigkeit in m/s, Beaufort-Stärke von Wind und Böen, Böenfaktor, Richtungsänderung in 3 h (Drehung im bzw. gegen den Uhrzeigersinn)                           |
| `temperature`  | Gefühlte Temperatur, Windchill, Hitzeindex, Humidex, Änderung in 3 h                                                                                                |
| `frost`        | Frostrisiko 0…3 (Bodenfrost möglich, Frost in den nächsten 18 h erwartet, aktueller Frost), Reifrisiko und Glatteisrisiko                                           |
| `fog`          | Nebelrisiko 0…3                                                                                                                                                     |
| `thunderstorm` | Gewitterrisiko aus lokaler Schwüle und fallendem Luftdruck sowie aus der vorhergesagten CAPE; heute und morgen                                                      |
| `front`        | Kaltfront durchgezogen (Druckminimum, danach Anstieg und Temperaturrückgang) oder Warmfront im Anmarsch                                                             |
| `health`       | **Wetterempfindlichkeit / Migräne** für heute, morgen und übermorgen, Migräne-Tagebuch und Auswertung                                                               |
| `forecast`     | Gemessener minus vorhergesagter Luftdruck und Temperatur (zeigt eine falsche Höheneinstellung oder einen ungünstig platzierten Sensor)                              |
| `summary`      | Höchste aktive Wetterwarnung und deren Text                                                                                                                         |

`pressure.course` enthält den stündlichen Meeresspiegel-Luftdruck von vor 24 h bis 48 h voraus als JSON (`[[ts, hPa, 0 measured | 1 forecast]]`); der Vorhersageteil wird um die Differenz zwischen Sensor und Vorhersage verschoben, sodass die Kurve keinen Sprung aufweist.

`info.sources` zeigt für jeden Eingang an, ob er vom Sensor oder aus der Vorhersage stammt.

Textdatenpunkte werden auf Deutsch geschrieben, wenn die Systemsprache Deutsch ist, andernfalls auf Englisch.

## Widget

Die Web-Komponente `<iob-weather-insights>` zeigt den Luftdruck mit Tendenz und Zambretti-Vorhersage, den Druckverlauf (gemessen durchgezogen, Vorhersage gestrichelt, die Zeitfenster der stärksten Änderung in der Farbe der Wetterempfindlichkeitsstufe hinterlegt), die aktiven Warnungen sowie die Stufen für heute, morgen und übermorgen. Sie ist verfügbar in vis-2, Devices und Aura sowie auf dem Tab **Übersicht** der Instanzeinstellungen (admin 8.3.10 oder neuer).

Ein Klick auf das Widget (oder auf die Schaltfläche in dessen oberer rechter Ecke) zeigt es vergrößert in einem Dialog, mit den Stunden des Diagramms alle 6 h und einer Legende. Die Einstellung **Bei Klick vergrößern** schaltet dies ab. Im Bearbeitungsmodus eines Hosts hat sie keine Wirkung.

## Konfiguration

**Sensoren**: Wählen Sie die Datenpunkte Ihrer Sensoren aus. Die Einheiten werden aus den Objekten gelesen (hPa, Pa, inHg, mmHg; °C, °F, K; m/s, km/h, mph, kn). Ein Absolutdrucksensor misst den Stationsdruck; dieser wird mit der Höhe auf Meeresspiegelniveau umgerechnet. „Automatisch erkennen“ vergleicht den Wert beim Start einmalig mit der Vorhersage (oder der Normatmosphäre) und protokolliert das Ergebnis.

Nur bestätigte Werte (`ack = true`) gelten als Messwerte: Ein Wert mit `ack = false` ist ein Befehl oder ein Wert, den kein Adapter bestätigt hat, und wird ignoriert (je Datenpunkt einmalig protokolliert). Ein Skript, das einen Sensorwert in `0_userdata.0` schreibt, muss ihn mit `ack = true` schreiben: `setState(id, value, true)`.

Wird der Luftdruck-Datenpunkt von der Standard-Historieninstanz aufgezeichnet, lädt der Adapter beim Start die letzten 24 Stunden, sodass die Tendenz sofort verfügbar ist. Andernfalls benötigt er zunächst 3 Stunden Daten. Der Verlauf der Werte wird im Datenverzeichnis der Instanz gespeichert und übersteht Neustarts.

**Standort und Vorhersage**: Standardmäßig wird der Standort aus den Systemeinstellungen verwendet. Lassen Sie die Höhe leer, um die Höhe der Rasterzelle der Vorhersage zu nutzen; geben Sie die tatsächliche Höhe des Sensors ein, um einen exakten Meeresspiegel-Luftdruck zu erhalten.

**Wetterempfindlichkeit**: Empfindlichkeit (niedrig/normal/hoch) und ob steigender, fallender oder beide Druckrichtungen relevant sind.

## Wetterempfindlichkeit (Migräne)

Für jeden Tag sucht der Adapter die stärkste Änderung des Meeresspiegel-Luftdrucks in einem beliebigen 6-Stunden-Fenster (zur Information auch 3, 12 und 24 Stunden) und ordnet sie einer Stufe zu:

| Änderung in 6 h | Ebene          |
| --------------- | -------------- |
| unter 2 hPa     | 0 – gering     |
| 2–4 hPa         | 1 – mäßig      |
| 4–6 hPa         | 2 – erhöht     |
| 6–9 hPa         | 3 – stark      |
| über 9 hPa      | 4 – sehr stark |

Die Empfindlichkeit „hoch“ multipliziert die Grenzwerte mit 0,7, „niedrig“ mit 1,3. `health.today.text` liest z. B. `Moderate: pressure falling 4.2 hPa, 14:00-20:00`.

Dies sind technische Startwerte, **keine medizinisch validierten Grenzwerte**. Um sie an sich selbst anzupassen, drücken Sie an Migränetagen `health.migraineToday` (oder `health.migraineYesterday`). Der Adapter speichert die größte 6-Stunden-Änderung jedes Tages in `health.diary` (JSON, editierbar). Mit mindestens 14 Tagen und 3 Migränetagen vergleicht `health.analysis` beide Gruppen, und `health.suggestedSensitivity` nennt die Empfindlichkeit, die sie am besten trennt (`low`, `normal` oder `high`; `null`, solange das Tagebuch zu kurz ist).

Ein Wert, der noch nicht berechnet werden kann – die Druck-Tendenz ohne 3 Stunden Daten, ein nicht konfigurierter Sensor, der auch nicht aus der Vorhersage stammt –, ist `null`, der Wert, den ioBroker für „kein Wert“ verwendet.

## Verwendete Regeln

- Druck-Tendenz: Begriffe des UK Met Office (steady < 0,1 hPa, slowly 0,1–1,5, rising/falling 1,6–3,5, quickly 3,6–6,0, very rapidly > 6,0 hPa in 3 h); Kennzeichnung nach der WMO-Code-Tabelle 0200.
- Sturm: Fall von 3,6 / 6 / 8 hPa in 3 h → Stufe 1 / 2 / 3; ein schneller Anstieg nach einem Tief bringt ebenfalls starken Wind;
  Fall von 24 hPa × sin(Breitengrad)/sin(60°) in 24 h → Stufe 3; Böen der Beaufort-Stärke 8 / 9-10 / 11+ → Stufe 1 / 2 / 3.
- Zambretti: Negretti & Zambra, Tabellen wie in der weit verbreiteten Implementierung von beteljuice, mit Windrichtung und Jahreszeit.
- Taupunkt: Magnus-Formel; Hitzeindex: NOAA; Windchill: JAG/TI; Wolkenuntergrenze: 125 m pro K Spreizung.
- Nebel: Spreizung ≤ 3 / 2 / 1 K bei wenig Wind. Frost: Lufttemperatur jetzt ≤ 0 °C, vorhergesagtes Minimum ≤ 0 °C in 18 h, ≤ 3 °C möglicher Bodenfrost.
- Gewitter: CAPE ≥ 300 / 1000 / 2500 J/kg; lokal ≥ 25 °C mit Taupunkt ≥ 16 °C, mehr bei fallendem Luftdruck.

## Changelog

<!--
   Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### 0.0.4 (2026-12-13)

- (@GermanBluefox) a sensor value is taken only if it is confirmed (`ack = true`); a value with `ack = false` is ignored and logged once
- (@GermanBluefox) the buttons `health.migraineToday` and `health.migraineYesterday` are write-only (`read: false`), as the role `button` requires
- (@GermanBluefox) the absolute humidity (`humidity.absolute`, `indoor.absolute`) has the role `value.humidity.absolute`

### 0.0.3 (2026-11-29)

- (@GermanBluefox) widget: a click shows it enlarged in a dialog, with a finer chart (every 6 h) and a legend; can be switched off in the settings

### 0.0.2 (2026-11-29)

- (@GermanBluefox) the integration tests use `@iobroker/testing` instead of `@iobroker/legacy-testing`; they work with js-controller 8 now, which has no install script any more
- (@GermanBluefox) first release with npm trusted publishing (provenance)

### 0.0.1 (2026-11-25)

- (@GermanBluefox) initial release: pressure tendency, Zambretti, storm, humidity, ventilation, wind, frost, fog, thunderstorms, fronts and weather sensitivity
- (@GermanBluefox) web component for vis-2, devices, Aura and the admin overview

## License

MIT License

Copyright (c) 2026 bluefox <dogafox@gmail.com>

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