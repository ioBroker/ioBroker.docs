---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.meteonomiqs.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.meteonomiqs.svg
BADGE-Number of Installations: https://iobroker.live/badges/meteonomiqs-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/meteonomiqs-stable.svg
BADGE-License: https://img.shields.io/github/license/Schimi1983/ioBroker.meteonomiqs
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.meteonomiqs/actions/workflows/test-and-release.yml/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
BADGE-NPM: https://nodei.co/npm/iobroker.meteonomiqs.png?downloads=true
---
![Logo](../../admin/meteonomiqs.png)

# ioBroker.meteonomiqs: Anleitung

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Die Wettervorhersage von **wetter.com** in deinem ioBroker: bis zu 14 Tage, Stunde für Stunde, mit Wetterwarnungen, Sonnenauf- und -untergang. Du brauchst nur einen kostenlosen Schlüssel von wetter.com (Meteonomiqs).

English version: [README.md](https://github.com/Schimi1983/ioBroker.meteonomiqs/blob/main/README.md)

---

## Schnellstart

1. Kostenlosen API-Schlüssel bei [Meteonomiqs](https://www.meteonomiqs.com/de/wetter-api/) holen.
2. Prüfen, ob in ioBroker unter *Einstellungen → System → Standort* dein Standort eingetragen ist.
3. Adapter im Admin installieren (Reiter *Adapter*, nach „meteonomiqs“ suchen).
4. Instanzeinstellungen öffnen, den Schlüssel bei **API-Schlüssel** einfügen und *Speichern und schließen* klicken.

Fertig. Der Adapter holt die Vorhersage sofort und danach dreimal am Tag. Die Werte findest du im Reiter *Objekte* unter `meteonomiqs.0`. Sonst musst du nichts einstellen.

---

## Was du bekommst

- **Tagesvorhersage** für bis zu 14 Tage: Temperatur, Regen, Wind, Wolken, Sonnenstunden und mehr
- **Morgen, Mittag, Abend und Nacht** für jeden Tag
- **Stundenwerte** für die nächsten Tage
- **Die aktuelle Stunde** im eigenen Ordner `current`, jede Stunde aktualisiert
- **Wetterwarnungen** mit Text und Stufe 0–4
- **Sonne und Mond**: Sonnenauf- und -untergang, Tageslänge, Mondphase
- **Wettersymbole** von wetter.com, fertig für deine Visualisierung

---

## Die Werte nutzen

Die wichtigsten Datenpunkte:

| Was du wissen willst | Datenpunkt |
| --- | --- |
| Temperatur jetzt | `meteonomiqs.0.current.temp` |
| Wetter jetzt als Text und Symbol | `current.weather_text`, `current.weather_icon` |
| Tiefst- und Höchstwert heute | `day_0.temp_min`, `day_0.temp_max` |
| Regnet es morgen? | `day_1.prec_probability` (in %), `day_1.prec_sum` (in mm) |
| Windstärke | `current.wind_bft` (Beaufort 0–12), `current.wind_gusts` (km/h) |
| Gibt es eine Wetterwarnung? | `day_0.warn_active` (true/false), `day_0.warn_text` |
| Sonnenauf- und -untergang heute | `current.sunrise`, `current.sunset` |

`day_0` ist heute, `day_1` morgen, `day_2` übermorgen und so weiter.

Ein paar Ideen für Skripte oder Blockly:

- **Markise schützen:** einfahren, wenn `current.wind_bft` 6 oder mehr erreicht.
- **Gießen sparen:** den Garten nicht gießen, wenn `day_0.prec_probability` über 70 liegt.
- **Familie warnen:** eine Nachricht schicken, wenn `day_0.warn_active` auf true springt, mit `day_0.warn_text` als Text.

Für Widgets in VIS, Jarvis oder Material steht die ganze Vorhersage in einem Datenpunkt: `forecast_json` (Tage) und `hourly_json` (Stunden von heute).

Alle Werte sind eine **Vorhersage**, keine Messung.

---

## Einstellungen

Die Standardwerte passen zum kostenlosen Tarif. Eintragen musst du nur den API-Schlüssel, alles andere ist freiwillig.

### Reiter „Allgemein“

| Einstellung | Was sie bewirkt |
| --- | --- |
| API-Schlüssel | Dein Schlüssel von Meteonomiqs. **Pflicht.** |
| Standort aus den ioBroker-Systemeinstellungen verwenden | Standardmäßig an. Ausschalten, wenn du das Wetter für einen anderen Ort willst, dann Breiten- und Längengrad eintragen. |
| Sprache der Wettertexte | Sprache von Texten wie „leicht bewölkt“. Leer heißt: die Sprache deines ioBroker. |
| Vorhersage-Tage | 1 bis 14 (Standard 7). Mehr Tage kosten keine zusätzlichen Abrufe. |

### Reiter „Zeitplan“

Wann der Adapter die Vorhersage holt. Standard: **01:10, 11:40 und 18:40**. Jede Zeile kostet einen Abruf pro Tag.

Die **Priorität** sagt, wie wichtig ein Abruf ist. 1 ist der wichtigste. Werden die Abrufe des Monats knapp, fällt zuerst die Zeile mit der höchsten Zahl weg. Mit den Standardzeiten und dem kostenlosen Tarif passiert das in einem normalen Monat nicht.

### Reiter „Monatslimit“

Der kostenlose Tarif erlaubt **100 Abrufe im Monat**. Der Adapter teilt sie selbst über den Monat ein. Die Zahl nur ändern, wenn du einen anderen Tarif hast.

### Reiter „Daten“

Hier wählst du, welche Werte angelegt werden. Mehr einschalten kostet **keine zusätzlichen Abrufe**, nur mehr Datenpunkte. Standardmäßig ist alles an.

| Einstellung | Was sie bewirkt |
| --- | --- |
| Tagesabschnitte | Morgen, Mittag, Abend und Nacht je Tag |
| Stundenwerte | Ein Wert pro Stunde, standardmäßig für 2 Tage. Auf einem Raspberry Pi reicht 1 Tag. |
| Aktuelle Stunde | Der Ordner `current` mit den Werten der laufenden Stunde. Braucht Stundenwerte. |
| Vorhersage als JSON | `forecast_json` und `hourly_json` für Widgets |
| Wetterwarnungen, Sonne und Mond, Luftdruck / Taupunkt, Schnee | Zusätzliche Datenpunkte, abschalten, was du nicht brauchst |

**Ausschalten löscht Datenpunkte:** Schaltest du die Tagesabschnitte, die Stundenwerte, die aktuelle Stunde, die Vorhersage als JSON oder Sonne und Mond (Ordner `astro` jedes Tages) aus oder verringerst du die Zahl der Tage mit Stundenwerten, löscht der Adapter die nicht mehr benötigten Datenpunkte, samt ihren Einstellungen wie einer Aufzeichnung mit *history*. Ohne Stundenwerte gibt es auch den Ordner `current` nicht. Schaltest du etwas wieder ein, kommen die Datenpunkte mit dem nächsten Abruf zurück. Vorhandene Datenpunkte von Wetterwarnungen, Luftdruck / Taupunkt und Schnee bleiben erhalten, werden aber nicht mehr aktualisiert.

### Experteneinstellungen

Ein paar selten gebrauchte Einstellungen erscheinen nur, wenn im Admin der **Expertenmodus** eingeschaltet ist: der Mindestabstand zwischen zwei Abrufen (Standard 5 Stunden), die Wartezeit auf eine Antwort (20 Sekunden), Wiederholungen nach einem Fehler (1) und die Notreserve (5 Abrufe). Normalerweise brauchst du sie nicht.

---

## Fragen und Probleme

**Nach einem Neustart ändern sich die Werte nicht.**
Das ist so gewollt. Nach jedem Start holt der Adapter einmal sofort die Vorhersage. Käme der nächste geplante Abruf weniger als 5 Stunden später, wird er übersprungen, um Abrufe zu sparen. Im Log steht dann z. B. `Fetch "11:40" skipped …`.

**`info.status` zeigt „no API key“.**
Schlüssel im Reiter *Allgemein* eintragen und speichern.

**`info.status` zeigt „invalid key“.**
Der Schlüssel wurde abgelehnt. Im Meteonomiqs-Konto prüfen, neu eintragen und speichern.

**`info.status` zeigt „no location“.**
Den Standort unter *Einstellungen → System → Standort* eintragen, oder *Standort aus den ioBroker-Systemeinstellungen verwenden* ausschalten und die Koordinaten eingeben.

**Im Log steht „Saving mode“ oder „Emergency mode“.**
Die Abrufe dieses Monats werden knapp, deshalb pausieren weniger wichtige Abrufe. Ab dem 1. des nächsten Monats ist alles wieder normal.

**`info.requests_month` weicht von meinem Meteonomiqs-Konto ab.**
Der Adapter zählt seine Abrufe selbst. Dein Meteonomiqs-Konto hat immer recht.

**Der Ordner `current` fehlt.**
Er braucht Stundenwerte. Im Reiter *Daten* die *Stundenwerte* und die *Aktuelle Stunde* einschalten.

**Der Admin wird langsam.**
Stundenwerte erzeugen viele Datenpunkte. Im Reiter *Daten* auf einen Tag reduzieren oder ausschalten. Der Adapter löscht dann die nicht mehr benötigten Datenpunkte.

Weitere Fragen: [ioBroker-Forum](https://forum.iobroker.net/topic/85314) oder [GitHub-Issues](https://github.com/Schimi1983/ioBroker.meteonomiqs/issues).

Technische Details (alle Datenpunkte, wie das Monatslimit arbeitet) stehen in der [englischen README](https://github.com/Schimi1983/ioBroker.meteonomiqs/blob/main/README.md) unter „For advanced users“.

---

## Unterstützung

Der Adapter ist kostenlos und bleibt es. Wenn er dir nützt und du Danke sagen möchtest, kannst du die Entwicklung unterstützen:

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Fehlermeldungen und Ideen in den [Issues](https://github.com/Schimi1983/ioBroker.meteonomiqs/issues) helfen genauso.

---

Wetterdaten © [wetter.com GmbH / Meteonomiqs](https://www.meteonomiqs.com). Dieser Adapter steht in keiner Verbindung zu wetter.com.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.0 (2026-12-24)

- (Schimi1983) The adapter can no longer be installed directly from GitHub, only from the ioBroker repository or npm; updates in the admin work as before
- (Schimi1983) Data points of groups that are switched off in the settings are now deleted instead of keeping their last values: hourly values (also those of days above "Hourly values for … days"), day sections, the folder `astro`, the folder `current` and the JSON forecast. If you still use them in scripts, visualizations or a recording, switch the group on in the *Data* tab before the update
- (Schimi1983) The instance is no longer shown as connected after a start with a missing or rejected API key or without network. If the server of wetter.com does not deliver a forecast for more than a day, the instance is shown as disconnected
- (Schimi1983) "Retries on error" also work without a monthly limit, right after the installation and at the start of a new month
- (Schimi1983) `info.requests_left` is updated at the start of a new month, after the counter was reset and when the server reports that the calls are used up
- (Schimi1983) No more hourly warning about the folder `current` when the hourly values are switched off
- (Schimi1983) Hours that the forecast no longer contains are marked with `valid` = false after a restart as well

### 0.2.11 (2026-10-30)

- State roles follow the ioBroker role catalogue more closely. The day values carry the official forecast roles (`value.temperature.max.forecast.0` for today, `.forecast.1` for tomorrow, …), so the ioBroker type detector recognises `day_0` as a weather forecast (Material, iot, devices). In `current` the felt temperature is now recognised as well
- Corrected roles: sunrise/sunset as "HH:MM" are `text` (a `date` role needs a full date; the `_iso` states keep `date.sunrise`/`date.sunset`), felt temperature `value.temperature.windchill`, weekday `dayofweek`, snow line `value.snowline`, fresh snow and snow amount `value.snow`, warning level `value.severity`, location `location`, JSON states `weather.json`. The short wind direction is `text`, so it no longer competes with the long one
- Value ranges (`min`/`max`) for percentages, wind force (0–12), wind direction (0–360°) and warning level (0–4)
- Existing installations take over the new roles automatically on the next start. Values and history are kept

### 0.2.10 (2026-10-29)
- Easier to set up for beginners: the settings page starts with a short "Getting started" box, the help texts are written in plain words, and rarely needed options (minimum gap, waiting time, retries, reserve) only show in expert mode. The tab "API budget" is now called "Monthly limit". Nothing changes for an existing installation
- README and German guide rewritten in plain words, with examples for everyday use; technical details moved to a collapsed section
- Support links (GitHub Sponsors, PayPal) in the README, in `package.json` (`npm fund`) and as an optional section at the bottom of the *General* tab. Nothing changes for an installation

### 0.2.9 (2026-10-15)

- A fetch skipped because of the cooldown ("Minimum hours between updates") is now logged at info level, e.g. `Fetch "11:40" skipped: last fetch 3.0 h ago, minimum gap is 5 h`. The typical case is the first scheduled fetch after an adapter update or a host restart, because both trigger a startup fetch. Until now such a skip only showed as an `info.last_sync` that did not move
- One info line per fetch instead of two: `Forecast updated (11:40): 14 days.` The line announcing the request moved to debug
- README reworked for beginners: quick start, every setting with its default per admin tab, a troubleshooting table. New German guide in `docs/de/README.md`

### 0.2.8 (2026-09-30)

- New state `wind_bft` in the day, day-section and hourly values, and with that in `current`: the wind force on the Beaufort scale (0-12), derived from the average wind speed. Handy for scripts that react to wind strength without converting km/h themselves, e.g. retracting an awning from force 6
- Objects deleted in the object browser while the adapter is running are created again on the next fetch. Until now they only came back after a restart of the instance, and every write in between was logged as "has no existing object"

## License

The MIT License (MIT)

Copyright (c) 2026 Schimi <github@world-mg.de>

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