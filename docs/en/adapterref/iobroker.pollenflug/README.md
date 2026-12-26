---
chapters: {"pages":{"en/adapterref/iobroker.pollenflug/README.md":{"title":{"en":"Pollen risk index"},"content":"en/adapterref/iobroker.pollenflug/README.md"},"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md":{"title":{"en":"Biowetter"},"content":"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md"}}}
---
![Logo](admin/pollenflug.png)
# Pollen risk index

[![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/actions/workflows/test-and-release.yml)
![Number of Installations](http://iobroker.live/badges/pollenflug-installed.svg) ![Number of Installations](http://iobroker.live/badges/pollenflug-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.pollenflug.svg)](https://www.npmjs.com/package/iobroker.pollenflug)
[![Downloads](https://img.shields.io/npm/dm/iobroker.pollenflug.svg)](https://www.npmjs.com/package/iobroker.pollenflug)

[![NPM](https://nodei.co/npm/iobroker.pollenflug.png?downloads=true)](https://nodei.co/npm/iobroker.pollenflug/)

![DWDLogo](docs/dwdlogo.png)

The German Weather Service DWD prepares daily forecasts of the pollen risk index.
The pollen species are predicted: hazel, alder, ash, birch, grass, rye, mugwort and
ambrosia for today and tomorrow, on Friday also for the day after tomorrow (Sunday).
Updated daily in the morning.
Information on the pollen counties can be found at: https://www.dwd.de/pollenflug
Copyright of used pollen data: © Deutscher Wetterdienst (Quelle: Deutscher Wetterdienst)

## Install & Configuration
Select the county in the ioBroker adapter
configuration. You will get the pollen risk index for this county. The index will be updated 
once the day, around 11 o'clock.
In the objects info.today, info.tomorrow and info.dayaftertomorrow the validity period will be shown.
It can possible that for example today is friday but in the object info.today the day ist thursday. 
That is correct, because the DWD data are still from thursday and not updated till now. The update will be
at 11 o'clock normaly.  

Provided German counties:

* Schleswig-Holstein und Hamburg (region 11 and 12)
    * Inseln und Marschen (region 11)
    * Geest,Schleswig-Holstein und Hamburg (region 12)
* Mecklenburg-Vorpommern  (region 20)
* Niedersachsen und Bremen  (region 31 and 32)
    * Westl. Niedersachsen/Bremen (region 31)
    * Östl. Niedersachsen (region 32)
* Nordrhein-Westfalen (region 41, 42 and 43)
    * Rhein.-Westfäl. Tiefland (region 41)
    * Ostwestfalen (region 42)
    * Mittelgebirge NRW (region 43)
* Brandenburg und Berlin (region 50)
* Sachsen-Anhalt  (region 61 and 62)
    * Tiefland Sachsen-Anhalt (region 61)
    * Harz (region 62)
* Thüringen (region 71 and 72)
    * Tiefland Thüringen (region 71)
    * Mittelgebirge Thüringen (region 72)
* Sachsen  (region 81 and 82)
    * Tiefland Sachsen (region 81)
    * Mittelgebirge Sachsen (region 82)
* Hessen  (region 91 and 92)
    * Nordhessen und hess. Mittelgebirge (region 91)
    * Rhein-Main (region 92)
* Rheinland-Pfalz und Saarland  (region 101, 102 and 103)
    * Rhein, Pfalz, Nahe und Mosel (region 101)
    * Mittelgebirgsbereich Rheinland-Pfalz (region 102)
    * Saarland (region 103)
* Baden-Württemberg  (region 111, 112 and 113)
    * Oberrhein und unteres Neckartal (region 111)
    * Hohenlohe/mittlerer Neckar/Oberschwaben (region 112)
    * Mittelgebirge Baden-Württemberg (region 113)
* Bayern (region 121, 122, 123 and 124)
    * Allgäu/Oberbayern/Bay. Wald (region 121)
    * Donauniederungen (region 122)
    * Bayern nördl. der Donau, o. Bayr. Wald, o. Mainfranken (region 123)
    * Mainfranken (region 124)

![ioBroker1](docs/iobroker-pollenflug-config.png)

The original DWD risk index 0, 0-1, 1, 1-2, 2, 2-3 and 3 are changed to 0, 1, 2, 3, 4, 5 and 6. 
This format can more simply used in ioBroker.  

| Index | DWD Index | description                      	  |
|-----	|---------- |------------------------------------ |
| -1   	| -1        | no data available                   |
| 0   	| 0         | none pollen concentration           | 
| 1 	| 0-1       | none to low pollen concentration    | 
| 2   	| 1         | low pollen concentration        	  | 
| 3 	| 1-2       | low to medium pollen concentration  | 
| 4   	| 2         | average pollen concentration        | 
| 5 	| 2-3       | medium to high pollen concentration | 
| 6   	| 3         | high pollen concentration           |

**Pollen flight example:**
![ioBroker2](docs/iobroker-pollenflug2.png)

![ioBroker3](docs/iobroker-pollenflug3.png)

URL addess of the pollen images from DWD

![ioBroker4](https://www.dwd.de/DWD/warnungen/medizin/pollen/pollen_1_0.png)

## Biowetter
The adapter can also read the official DWD biowetter forecast from
`https://opendata.dwd.de/climate_environment/health/alerts/biowetter.json`.
This is enabled by default and can be switched off in the adapter configuration.
Switching it off removes the biowetter objects.

DWD publishes eleven zones, independent of the pollen region:

* A Schleswig-Holstein, Hamburg, northern Lower Saxony, Bremen
* B Mecklenburg-Vorpommern
* C Southwestern Lower Saxony, North Rhine-Westphalia
* D Eastern and southern Lower Saxony
* E Berlin, Brandenburg and northern Saxony-Anhalt
* F Hesse, Rhineland-Palatinate, Saarland
* G Southern Saxony-Anhalt, Thuringia, Saxony
* H Baden
* I Württemberg, Franconia without eastern Upper Franconia
* J Lower Bavaria, Upper Palatinate, eastern Upper Franconia
* K Swabia, Upper Bavaria

Each zone has five periods: `today_afternoon`, `tomorrow_morning`, `tomorrow_afternoon`,
`dayafter_to_morning` and `dayafter_to_afternoon`.

Object tree:

* `pollenflug.0.biowetter.last_update` and `next_update`
* `pollenflug.0.biowetter#K.today_afternoon.asthma` DWD text
* `pollenflug.0.biowetter#K.today_afternoon.asthma_index` 0 none or positive, 1 low, 2 moderate, 3 high, -1 unknown
* `pollenflug.0.biowetter#K.today_afternoon.general_sleep_quality` sub-effect text
* `pollenflug.0.biowetter#K.today_afternoon.recommendation_general` DWD recommendation

![Biowetter objects](docs/iobroker-pollenflug-biowetter.png)

The same adapter provides two web components for AURA, vis, vis-2 and other hosts:
`iob-pollenflug-overview` and `iob-biowetter-overview`.
The biowetter overview shows the seven main effects and every recommendation that is not `keine`.
Sub-effects stay available as states.
In vis and vis-2 the widget box keeps a fixed height; the biowetter card only covers its content (`:host` is transparent).
Use about 420 px widget height when up to four recommendations can appear, keep the widget background transparent, or shrink the height manually when fewer recommendations are shown.
AURA can fit the widget height to the content (`size.autoHeight` in the manifest). The components then use their natural height and hide the inner title, because AURA already draws the widget title.
The region and zone lists are static `select` fields, because vis 1.6.2 renders `selectSendTo` and `autocompleteSendTo` as a text field.
After start, the adapter narrows the pollen region list to the regions this instance loaded.
If the adapter loads only one federal state, a missing region or zone shows a hint.

![vis-2 overview widgets](docs/iobroker-pollenflug-vis2.png)

![AURA overview widgets](docs/iobroker-pollenflug-aura.png)

Details: [docs/en/biowetter.md](/#/docs/adapterref/iobroker.pollenflug/docs/en/biowetter.md), [docs/de/biowetter.md](https://github.com/iobroker-community-adapters/ioBroker.pollenflug/blob/master/docs/de/biowetter.md).

Copyright of used biowetter data: © Deutscher Wetterdienst (Quelle: Deutscher Wetterdienst)

## Example
If new data from DWD arrived (the today date will change), the script will show the 
pollen risk index for Hasel and Erle. 

```
on({id: "pollenflug.0.info.today"/*Today*/, change: "ne"}, (obj) => {
    let hasel = getState("pollenflug.0.region#12.Hasel.text_today"/*today*/).val;
    let erle  = getState("pollenflug.0.region#12.Erle.text_today"/*today*/).val;
    console.log("Haselnuss Belastung " + hasel);
    console.log("Erle Belastung " + erle);
});
```

## Credits

This adapter would not have been possible without the great work of schmupu (https://github.com/schmupu), who created V1.x.x of this adapter.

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