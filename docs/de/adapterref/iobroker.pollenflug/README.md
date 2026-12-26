---
chapters: {"pages":{"en/adapterref/iobroker.pollenflug/README.md":{"title":{"en":"Pollen risk index"},"content":"en/adapterref/iobroker.pollenflug/README.md"},"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md":{"title":{"en":"Biowetter"},"content":"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.pollenflug/README.md
title: Pollenrisikoindex
hash: GQV/Ebx+3DlYtaxcvMBvGv90oWDKvzaVxz4YuGDB9+M=
---
![Logo](../../../en/adapterref/iobroker.pollenflug/admin/pollenflug.png)

![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/actions/workflows/test-and-release.yml/badge.svg)
![Anzahl der Installationen](https://iobroker.live/badges/pollenflug-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.pollenflug.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.pollenflug.svg)
![NPM](https://nodei.co/npm/iobroker.pollenflug.png?downloads=true)

# Pollenrisikoindex

![DWDLogo](../../../en/adapterref/iobroker.pollenflug/docs/dwdlogo.png)

Der Deutsche Wetterdienst (DWD) erstellt täglich Vorhersagen des Pollenflugrisikos. Die Pollenarten Hasel, Erle, Esche, Birke, Gräser, Roggen, Beifuß und Ambrosia werden für heute und morgen sowie am Freitag auch für übermorgen (Sonntag) vorhergesagt. Die Vorhersagen werden täglich morgens aktualisiert. Informationen zu den Pollenflugkreisen finden Sie unter: [https://www.dwd.de/pollenflug.](https://www.dwd.de/pollenflug) Copyright der verwendeten Pollendaten: © Deutscher Wetterdienst (Quelle: Deutscher Wetterdienst)

## Installation & Konfiguration

Wählen Sie den Landkreis in der ioBroker-Adapterkonfiguration aus. Sie erhalten dann den Pollenrisikoindex für diesen Landkreis. Der Index wird einmal täglich, gegen 11 Uhr, aktualisiert. In den Objekten „info.today“, „info.tomorrow“ und „info.dayaftertomorrow“ wird der Gültigkeitszeitraum angezeigt. Es kann beispielsweise vorkommen, dass heute Freitag ist, im Objekt „info.today“ aber Donnerstag angezeigt wird. Das ist korrekt, da die DWD-Daten noch vom Donnerstag stammen und bisher nicht aktualisiert wurden. Die Aktualisierung erfolgt normalerweise um 11 Uhr.

Bereitgestellte deutsche Landkreise:

- Schleswig-Holstein und Hamburg (Region 11 und 12)
  - Inseln und Marschen (Region 11)
  - Geest, Schleswig-Holstein und Hamburg (Region 12)
- Mecklenburg-Vorpommern (Region 20)
- Niedersachsen und Bremen (Region 31 und 32)
  - Westl. Niedersachsen/Bremen (Region 31)
  - Östl. Niedersachsen (Region 32)
- Nordrhein-Westfalen (Region 41, 42 und 43)
  - Rhein.-Westfäl. Tiefland (Region 41)
  - Ostwestfalen (Region 42)
  - Mittelgebirge NRW (Region 43)
- Brandenburg und Berlin (Region 50)
- Sachsen-Anhalt (Region 61 und 62)
  - Tiefland Sachsen-Anhalt (Region 61)
  - Harz (Region 62)
- Thüringen (Regionen 71 und 72)
  - Tiefland Thüringen (Region 71)
  - Mittelgebirge Thüringen (Region 72)
- Sachsen (Regionen 81 und 82)
  - Tiefland Sachsen (Region 81)
  - Mittelgebirge Sachsen (Region 82)
- Hessen (Region 91 und 92)
  - Nordhessen und Hess. Mittelgebirge (Region 91)
  - Rhein-Main (Region 92)
- Rheinland-Pfalz und Saarland (Region 101, 102 und 103)
  - Rhein, Pfalz, Nahe und Mosel (Region 101)
  - Mittelgebirgsbereich Rheinland-Pfalz (Region 102)
  - Saarland (Region 103)
- Baden-Württemberg (Region 111, 112 und 113)
  - Oberrhein und unteres Neckartal (Region 111)
  - Hohenlohe/mittlerer Neckar/Oberschwaben (Bezirk 112)
  - Mittelgebirge Baden-Württemberg (Region 113)
- Bayern (Regionen 121, 122, 123 und 124)
  - Allgäu/Oberbayern/Bay. Wald (Bezirk 121)
  - Donauniederungen (Region 122)
  - Bayern Nördl. der Donau, o. Bayr. Wald, o. Mainfranken (Bezirk 123)
  - Mainfranken (Region 124)

![ioBroker1](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-config.png)

Der ursprüngliche DWD-Risikoindex 0, 0-1, 1, 1-2, 2, 2-3 und 3 wird in 0, 1, 2, 3, 4, 5 und 6 geändert. Dieses Format lässt sich in ioBroker einfacher verwenden.

| Index | DWD-Index | Beschreibung                              |
| ----- | --------- | ----------------------------------------- |
| -1    | -1        | Keine Daten verfügbar                     |
| 0     | 0         | keine Pollenkonzentration                 |
| 1     | 0-1       | keine bis geringe Pollenkonzentration     |
| 2     | 1         | niedrige Pollenkonzentration              |
| 3     | 1-2       | niedrige bis mittlere Pollenkonzentration |
| 4     | 2         | durchschnittliche Pollenkonzentration     |
| 5     | 2-3       | mittlere bis hohe Pollenkonzentration     |
| 6     | 3         | hohe Pollenkonzentration                  |

**Beispiel für Pollenflug:**![ioBroker2](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug2.png)

![ioBroker3](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug3.png)

URL-Adresse der Pollenbilder von DWD

![ioBroker4](https://www.dwd.de/DWD/warnungen/medizin/pollen/pollen_1_0.png)

## Biowetter

Der Adapter kann außerdem die offizielle Biowetter-Vorhersage des DWD auslesen.
`https://opendata.dwd.de/climate_environment/health/alerts/biowetter.json`.
Diese Funktion ist standardmäßig aktiviert und kann in der Adapterkonfiguration deaktiviert werden.
Wird sie deaktiviert, werden die Biowetter-Objekte entfernt.

Der DWD veröffentlicht elf Zonen, unabhängig von der Pollenregion:

- A Schleswig-Holstein, Hamburg, Norden von Niedersachsen, Bremen
- B Mecklenburg-Vorpommern
- C Südwesten von Niedersachsen, Nordrhein-Westfalen
- D Osten und Süden von Niedersachsen
- E Berlin, Brandenburg und Norden von Sachsen-Anhalt
- F Hessen, Rheinland-Pfalz, Saarland
- G Süden von Sachsen-Anhalt, Thüringen, Sachsen
- H Baden
- I Württemberg, Franken ohne den östlichen Teil von Oberfranken
- J Niederbayern, Oberpfalz, östlicher Teil von Oberfranken
- K Schwaben, Oberbayern

Jede Zone hat fünf Zeiträume: `today_afternoon`, `tomorrow_morning`, `tomorrow_afternoon`,
`dayafter_to_morning` und `dayafter_to_afternoon`.

Objektbaum:

- `pollenflug.0.biowetter.last_update` Und `next_update`
- `pollenflug.0.biowetter#K.today_afternoon.asthma` DWD-Text
- `pollenflug.0.biowetter#K.today_afternoon.asthma_index` 0 keine oder positiv, 1 niedrig, 2 mäßig, 3 hoch, -1 unbekannt
- `pollenflug.0.biowetter#K.today_afternoon.general_sleep_quality` Text zu Teilwirkungen
- `pollenflug.0.biowetter#K.today_afternoon.recommendation_general` DWD-Empfehlung

![Biowetter-Objekte](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-biowetter.png)

Derselbe Adapter stellt zwei Web-Komponenten für AURA, vis, vis-2 und andere Hosts bereit:
`iob-pollenflug-overview` und `iob-biowetter-overview`.
Die Biowetter-Übersicht zeigt die sieben Hauptwirkungen und jede Empfehlung, die nicht `keine` ist.
Teilwirkungen bleiben als Datenpunkte verfügbar.
In vis und vis-2 behält der Widget-Rahmen eine feste Höhe; die Biowetter-Karte füllt nur ihren Inhalt aus (`:host` ist transparent).
Verwenden Sie etwa 420 px Widget-Höhe, wenn bis zu vier Empfehlungen angezeigt werden können, belassen Sie den Widget-Hintergrund transparent, oder verringern Sie die Höhe manuell, wenn weniger Empfehlungen angezeigt werden.
AURA kann die Widget-Höhe an den Inhalt anpassen (`size.autoHeight` im Manifest). Die Komponenten verwenden dann ihre natürliche Höhe und blenden den inneren Titel aus, da AURA den Widget-Titel bereits selbst darstellt.
Die Listen für Region und Zone sind statische `select`-Felder, da vis 1.6.2 `selectSendTo` und `autocompleteSendTo` als Textfeld darstellt.
Nach dem Start schränkt der Adapter die Liste der Pollenregionen auf die Regionen ein, die diese Instanz geladen hat.
Lädt der Adapter nur ein Bundesland, zeigt er bei einer fehlenden Region oder Zone einen Hinweis an.

![vis-2-Übersichts-Widgets](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-vis2.png)

![AURA-Übersichts-Widgets](../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-aura.png)

Details: [docs/en/biowetter.md](/#/docs/adapterref/iobroker.pollenflug/docs/en/biowetter.md), [docs/de/biowetter.md](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/blob/master/docs/de/biowetter.md).

Urheberrecht der verwendeten Biowetter-Daten: © Deutscher Wetterdienst (Quelle: Deutscher Wetterdienst)

## Beispiel

Wenn neue Daten von DWD eintreffen (das heutige Datum ändert sich), zeigt das Skript den Pollenrisikoindex für Hasel und Erle an.

```
on({id: "pollenflug.0.info.today"/*Today*/, change: "ne"}, (obj) => {
    let hasel = getState("pollenflug.0.region#12.Hasel.text_today"/*today*/).val;
    let erle  = getState("pollenflug.0.region#12.Erle.text_today"/*today*/).val;
    console.log("Haselnuss Belastung " + hasel);
    console.log("Erle Belastung " + erle);
});
```

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von schmupu ( <https://github.com/schmupu> ), der die Version 1.xx dieses Adapters erstellt hat, nicht möglich gewesen.

## Changelog

### **WORK IN PROGRESS**
- (crunchip77) Added screenshots of the adapter configuration, biowetter objects and overview widgets

### 2.2.0 (2026-12-26)
- (crunchip77) Added DWD biowetter states, numeric indexes, recommendations and overview web components for AURA, vis and vis-2

### 2.1.1 (2026-12-24)
- (crunchip77) Removed obsolete sentry_enable setting from admin configuration
- (crunchip77) Removed unused lib/tools.js leftover from the old translation helper
- (crunchip77) Replaced Travis and AppVeyor badges with the GitHub Actions badge
- (crunchip77) Removed unused pollInterval setting; updates follow the DWD next_update time

### 2.1.0 (2026-12-23)
- (crunchip77) Admin UI migrated to jsonConfig
- (crunchip77) Replaced deprecated request with native fetch
- (copilot) Adapter requires Node.js >= 22.19.0, js-controller >= 6.0.11 and admin >= 7.7.22 now

### 2.0.0 (2024-07-24)
* (mcm1957) This adapter hase been moved to iobroker-community-adapters organization
* (mcm1957) Adapter requires node.js >= 18 and js-controller >= 5 now.
* (mcm1957) Dependencies have been updated

### 1.0.6 (03.05.2019)
* (Stübi) User can enable/disable sentry logging

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020 Thorsten Stueben <thorsten@stueben.de> / <https://github.com/schmupu>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.