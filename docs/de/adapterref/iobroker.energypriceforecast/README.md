---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.energypriceforecast/README.md
title: ioBroker.energypriceforecast
hash: 34WMf1k+PG849tWXMESgojGKMpzmgYNj++nInN279O4=
---
![Logo](../../../en/adapterref/iobroker.energypriceforecast/admin/energypriceforecast.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.energypriceforecast.svg)
![Testen und Release](https://github.com/BackupBaTTerY/ioBroker.energypriceforecast/workflows/Test%20and%20Release/badge.svg)

# ioBroker.energypriceforecast

## Energiepreisprognose EU-Adapter für ioBroker

Strompreis- und CO2-Prognose für 37 europäische Gebotszonen von [energypriceforecast.eu](https://energypriceforecast.eu/) .

Die Tagespreise werden nur für den Folgetag veröffentlicht. Dieser Adapter setzt die Reihe mit einer Prognose von bis zu 120 Stunden fort, sodass ein Fahrzeugautomat bereits heute entscheiden kann, ob es heute Nacht geladen oder auf die günstigeren Stunden von morgen gewartet wird. Für jeden Markt wird außerdem die CO₂-Intensität des Stromnetzes angezeigt.

Was Sie erhalten:

- der aktuelle Preis und die CO2-Intensität, aktualisiert zu jeder Viertelstunde
- das günstigste und umweltfreundlichste Zeitfenster einer von Ihnen gewählten Länge (z. B. die 3 Stunden, die Ihr Geschirrspüler läuft), mit einer Flagge, die `true` während das Fenster läuft
- ein Plan der N günstigsten Stunden jedes Tages, für Geräte, die täglich laufen müssen, aber nicht an einem Stück, etwa eine Wärmepumpe oder ein Warmwasserspeicher
- eine kombinierte Punktzahl, die die aktuelle Stunde mit den kommenden 24 Stunden vergleicht.
- die gesamte Preisreihe in 15-Minuten-Intervallen und die CO2-Reihe als JSON, für Diagramme und Ihre eigene Logik
- ein Hinweis, wenn der veröffentlichte Preis für den aktuellen Zeitpunkt fehlt, und ein Hinweis, wenn an einem der kommenden Abende ein Preisspitze möglich ist
- Wie gut die Vorhersage in den letzten 30 Tagen war, damit Sie entscheiden können, wie sehr Sie ihr vertrauen können.

Preise, Zeitfenster und Qualitätskennzahlen werden auf dem Server berechnet. Der Adapter fragt ab, wandelt um und schreibt Datenpunkte; zwischen zwei Abfragen hält er die uhrzeitabhängigen Datenpunkte selbstständig aktuell.

### Märkte

AT, BE, BG, CH, CZ, DE, DK1, DK2, ES, FI, FR, GB, GR, HR, HU, die sieben italienischen Zonen (NORD, CNOR, CSUD, SUD, CALA, SICI, SARD), NL, NO1–NO5, PL, PT, RO, SE1–SE4, SI, SK.

Kroatien (HR) verfügt noch über keine veröffentlichte Day-Ahead-Quelle, daher basieren die Preise – wie in der Slowakei – stets auf Prognosen. In neu hinzugekommenen Märkten bleiben die Statuswerte für CO₂ und Prognosequalität leer, bis die API diese liefert; ein leerer Statuswert entspricht nicht null.

Die Preise werden in der jeweiligen Marktwährung pro kWh angegeben, wie sie von der API gemeldet werden (EUR, DKK, NOK, SEK, GBP usw.). Standardmäßig handelt es sich um Großhandelspreise; den tatsächlichen [Preis für Sie finden Sie unter „Haushaltspreis“](#household-price) .

### Großbritannien (GB, Beta)

Wählen Sie GB in den Instanzeinstellungen. Die Preisangaben verwenden `GBP/kWh` 0,10 bedeutet 10 Pence/kWh, nicht 0,10 Pence/kWh. GB sind stündliche Großhandelsdaten, nicht der exakte halbstündliche Agile-Tarif. Die Viertelstundenausgabe wiederholt den Stundenpreis und berücksichtigt keine gemessenen Halbstundendaten. Es gibt keine GB-Haushaltspreisschätzung. Eigene Tarifformeln verwenden Zuschläge in GBP/kWh. Die Qualität ist erst verfügbar, wenn genügend historische Daten gesammelt wurden; ein leerer Qualitätsstatus bedeutet keinen Fehler von null.

## Konfiguration

| Einstellung                             | Bedeutung                                                                                                                                                                                                                         |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Markt                                   | Gebotszone. Deutschland und Luxemburg teilen sich eine Zone.                                                                                                                                                                      |
| Prognosehorizont                        | 24, 48, 72 oder 120 Stunden. Der öffentliche Zugang ist bis zu 48 Stunden möglich.                                                                                                                                                |
| Fensterlänge                            | Stunden, die das günstigste und umweltfreundlichste Zeitfenster abdecken sollte: 1–24.                                                                                                                                            |
| Leerzeichen aus der Status-ID entfernen | 15 bis 120 Minuten, Standard 30. Dies ist das Intervall, in dem die API abgefragt wird; der aktuelle Preis und die Fensterkennzeichen folgen der Uhr dazwischen, siehe [Aktualität der Datenpunkte](#how-current-the-states-are). |
| Ihr Tarif rechnet pro                   | Viertelstunde (Standard) oder Stunde. Wählen Sie Stunde, wenn Ihr Anbieter den Durchschnittspreis jeder Stunde berechnet; der aktuelle Preis und die Preisreihe kommen dann in vollen Stunden.                                    |
| Preise anzeigen                         | Großhandelspreis, geschätzter Haushaltspreis oder eigener Tarif siehe unten.                                                                                                                                                      |
| Postleitzahl                            | Für die Kostenschätzung in Deutschland (erforderlich) und den Niederlanden (optional).                                                                                                                                            |
| Faktor, Zuschlag                        | Für den eigenen Tarif.                                                                                                                                                                                                            |
| Anzahl der günstigsten Stunden          | 0 = aus. Siehe [Plan der günstigsten Stunden](#cheapest-hours-plan).                                                                                                                                                              |
| Blocklänge, Blockbeginn                 | Der sich wiederholende Block, innerhalb dessen die Stunden ausgewählt werden. 24 Stunden ab 0 Uhr = jeder Kalendertag.                                                                                                            |
| API-Schlüssel                           | Optional. Nur für einen Zeithorizont von mehr als 48 Stunden erforderlich. Verschlüsselt speichern.                                                                                                                               |

## Haushaltspreis

Der Wechselkurs ist nur ein Teil der Rechnung. Drei Einstellungen bestimmen, was in den Preisangaben angezeigt wird:

| Einstellung                   | Was die Preisangaben beinhalten                                                                                                                                                | Märkte                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------- |
| Großhandelspreis              | Tagespreis und Prognose, ohne Gebühren oder Steuern                                                                                                                            | alle                          |
| Schätzung der Haushaltspreise | Großhandelspreis + Lieferantenaufschlag + Netzentgelt + Abgaben, dann Mehrwertsteuer. In Deutschland wird das Netzentgelt vom Netzbetreiber anhand Ihrer Postleitzahl erhoben. | DE, AT, NL, DK1, DK2, NO1–NO5 |
| Eigener Tarif                 | Großhandelspreis × Faktor + Zuschlag, mit Ihren eigenen Zahlen                                                                                                                 | alle                          |

Für Ihren eigenen Tarif nehmen Sie Ihren Vertrag zur Hand: Der Faktor beträgt üblicherweise 1 + MwSt. (1,19 in Deutschland). Der Aufschlag umfasst alle Kosten, die Ihr Anbieter pro kWh zusätzlich zum Börsenpreis berechnet, inklusive MwSt. – Netzentgelt, Abgaben und Marge. Beispiel für einen dynamischen Tarif in Deutschland mit einem Aufschlag von 20 ct/kWh: Faktor `1.19` Zuschlag `0.20` Die

In beiden Fällen bleibt das günstigste Zeitfenster gleich, da jede Stunde denselben Aufschlag erhält; lediglich die Beträge ändern sich. Feste monatliche Gebühren werden nie berücksichtigt, und die Prognosequalität basiert stets auf dem Großhandelspreis. Eine Einstellung, die nicht funktioniert (z. B. die deutsche Schätzung ohne Postleitzahl), greift auf den Großhandelspreis zurück und vermerkt dies im Protokoll.

## Plan der günstigsten Stunden

Das günstigste Zeitfenster ist ein zusammenhängender Zeitraum - passend für eine Spülmaschine. Eine Wärmepumpe oder ein Warmwasserspeicher braucht etwas anderes: eine Anzahl von Stunden pro Tag, unabhängig davon, ob diese nebeneinanderliegen. Dafür ist der Plan da. Setzen Sie **Anzahl der günstigsten Stunden** beispielsweise auf 6, und der Adapter wählt jeden Tag die 6 günstigsten Uhrzeitstunden aus; `plan.cheapestHours.active` ist `true`, solange eine davon läuft.

- **Block.** Die Stunden werden innerhalb eines festen, sich wiederholenden Blocks ausgewählt: standardmäßig 24 Stunden ab 0 Uhr, sodass jeder Kalendertag seinen eigenen Plan erhält. Ein Block von 12 Stunden ab 6 ergibt einen Plan für 06:00-18:00 und einen für 18:00-06:00. Die Blockzeiten sind die Ortszeit des Marktes, auch wenn der ioBroker-Host auf UTC läuft.
- **Ein Plan bleibt bestehen.** Er wird einmal pro Block ausgewählt und beibehalten, auch über Neustarts des Adapters hinweg. Eine neue Prognose ordnet die Stunden mitten am Tag nicht neu an - ein Gerät, das bereits drei seiner sechs Stunden gelaufen ist, darf für den Rest nicht woanders hingeschickt werden.
- **Außer einmal.** Wenn ein Teil des Blocks bei der Planerstellung noch eine Prognose war, werden die noch nicht begonnenen Stunden erneut ausgewählt, sobald veröffentlichte Preise den Rest des Blocks abdecken. `plan.cheapestHours.settled` ist von da an `true`, und danach verändert sich nichts mehr.
- **Keine unvollständigen Pläne.** Ein Plan benötigt einen Preis für jede Stunde, die in seinem Block noch bevorsteht. Ein Block, der länger ist als Ihr Vorausschauzeitraum, erhält nie einen Plan; der Adapter vermerkt dies im Protokoll.
- Wird der Plan mitten in einem Block eingeschaltet, wählt er aus den verbleibenden Stunden. Am späten Abend können das weniger Stunden sein, als Sie angefordert haben.

Der Plan verwendet die Preise, die die Instanz anzeigt; mit einem Haushaltspreis wird er also anhand des Haushaltspreises gewählt.

## Aktualität der Datenpunkte

Die API wird alle 15 bis 120 Minuten abgefragt. Preise ändern sich jede Viertelstunde, und ein Fenster beginnt oder endet dazwischen. Deshalb berechnet der Adapter diese Datenpunkte direkt nach jeder Viertelstunde aus der letzten Antwort neu, ohne eine weitere Anfrage:

- `price.current`, `price.currentSource` Und `price.publishedMissing`
- `co2.current` (CO2-Werte sind stündlich)
- `active`, `remainingMinutes` und `status` der Fenster
- alle `plan.cheapestHours`-Datenpunkte und der Preisspitzen-Hinweis

Alles Übrige - die Fenster selbst, `combined.scoreNow`, die Reihen und die Qualitätskennzahlen - ändert sich mit der nächsten Abfrage. Kann die API nicht erreicht werden, laufen die uhrzeitabhängigen Datenpunkte anhand der letzten Reihe weiter, solange diese reicht.

## Staaten

| Zustand                                                                                                    | Bedeutung                                                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `price.current`                                                                                            | Preis der laufenden Viertelstunde (oder Stunde, siehe Einstellung zur Abrechnung)                                                                                                         |
| `price.currentSource`                                                                                      | `day_ahead` (veröffentlicht) oder `forecast`                                                                                                                                              |
| `price.publishedMissing`                                                                                   | `true`, solange der Preis für den aktuellen Zeitpunkt nur eine Prognose ist, d. h. der veröffentlichte Preis nicht eingetroffen ist. In Märkten ohne veröffentlichte Preise immer `true`. |
| `price.spikePossible`                                                                                      | `true`, solange die Reihe eine mögliche Preisspitze an einem kommenden Abend kennzeichnet, `false`, wenn sie keine kennzeichnet. Siehe [Hinweis auf Preisspitzen](#price-spike-hint).     |
| `price.spikePeriods`                                                                                       | Die markierten Zeiträume als `[{start, end}]`, der nächste zuerst; `[]`, wenn es keine gibt                                                                                               |
| `price.bestWindow.start` / `.end`                                                                          | Günstigstes Zeitfenster am Horizont (ISO 8601, UTC)                                                                                                                                       |
| `price.bestWindow.average`                                                                                 | Durchschnittspreis in diesem Zeitraum                                                                                                                                                     |
| `price.bestWindow.active`                                                                                  | `true` während das günstigste Fenster läuft                                                                                                                                               |
| `price.bestWindow.remainingMinutes`                                                                        | Noch wenige Minuten bis zum Ablauf, ansonsten `0`                                                                                                                                         |
| `price.bestWindow.status`                                                                                  | `upcoming`, `active` oder `passed`                                                                                                                                                        |
| `co2.current`, `co2.bestWindow.*`                                                                          | Gleiches gilt für die CO2-Intensität (gCO2/kWh).                                                                                                                                          |
| `co2.json`                                                                                                 | CO2-Reihe als `[{start, end, value}]`, ein Eintrag pro Stunde                                                                                                                             |
| `combined.scoreNow`                                                                                        | Anteil der kommenden 24 Stunden, die hinsichtlich Preis und CO2-Emissionen schlechter sind als jetzt; 100 = jetzt ist der beste Zeitpunkt                                                 |
| `combined.bestWindow.start` / `.end`                                                                       | Der beste Kompromiss zwischen günstig und sauber                                                                                                                                          |
| `combined.bestWindow.active`                                                                               | `true`, solange dieses Fenster läuft                                                                                                                                                      |
| `plan.cheapestHours.active`                                                                                | `true`, solange eine der geplanten Stunden läuft                                                                                                                                          |
| `plan.cheapestHours.nextStart`                                                                             | Beginn der nächsten geplanten Stunde, die noch nicht begonnen hat                                                                                                                         |
| `plan.cheapestHours.average`                                                                               | Durchschnittspreis der geplanten Stunden                                                                                                                                                  |
| `plan.cheapestHours.savingPercent`                                                                         | Wie weit dieser unter dem Durchschnitt des gesamten Blocks liegt                                                                                                                          |
| `plan.cheapestHours.settled`                                                                               | `true`, sobald der Plan auf veröffentlichten Preisen beruht und sich nicht mehr ändert                                                                                                    |
| `plan.cheapestHours.json`                                                                                  | Der Plan als `{blockStart, blockEnd, settled, blockAverage, hours: [{start, end, value}]}`                                                                                                |
| `forecast.json`                                                                                            | Preisreihe als `[{start, end, value, source}]` in 15-Minuten-Intervallen; ein Intervall mit möglicher Preisspitze hat zusätzlich `spike_possible: true`                                   |
| `forecast.lastDayAheadSlot`                                                                                | Wo die veröffentlichten Preise enden und die Prognose beginnt                                                                                                                             |
| `forecast.end`                                                                                             | Ende der Serie                                                                                                                                                                            |
| `quality.windowExactHitDays` / `.windowEvaluatedDays`                                                      | Tage der letzten 30 Tage, an denen die Prognose genau das günstigste Fenster ermittelt hat                                                                                                |
| `quality.windowWithinOneHourDays`                                                                          | An Tagen, an denen es höchstens eine Stunde ausfiel                                                                                                                                       |
| `quality.windowMeanExtraCost`                                                                              | Was kostete nach Ablauf des Prognosezeitraums im Durchschnitt im Vergleich zum tatsächlich günstigsten Angebot?                                                                           |
| `quality.hourlyMeanAbsError`, `quality.hourlyCorrelation`                                                  | Stündliche Genauigkeit über 30 Tage                                                                                                                                                       |
| `retail.basis`                                                                                             | `base`, `estimate` oder `formula` - was die Preisangaben beinhalten                                                                                                                       |
| `retail.gridArea`, `retail.gridFee`, `retail.supplierMarkup`, `retail.leviesAndTaxes`, `retail.vatPercent` | Woraus die Schätzung basiert (ct/kWh, øre/kWh in DK und NO); nur mit der Schätzung                                                                                                        |
| `retail.factor`, `retail.surcharge`                                                                        | Ihr eigener Tarif; nur mit dem eigenen Tarif                                                                                                                                              |
| `info.connection`                                                                                          | Letzte Aktualisierung erfolgreich                                                                                                                                                         |
| `info.apiKeyState`                                                                                         | `missing` für die Öffentlichkeit zugänglich, `valid` mit einem Schlüssel, sonst warum wurde der Schlüssel verweigert?                                                                     |

Veröffentlichte Preise kommen in ihren eigenen 15-Minuten-Intervallen und werden nie verändert. Die Prognose wird für volle Stunden erstellt. Jenseits der veröffentlichten Preise zieht die API eine gerade Linie von der Mitte einer Prognosestunde zur Mitte der nächsten und meldet den Wert jeder Viertelstunde auf dieser Linie, sodass die Reihe bei jeder vollen Stunde keinen künstlichen Sprung aufweist. Die vier Viertelstunden einer Prognosestunde ergeben daher nicht unbedingt exakt den stündlichen Prognosewert im Mittel. Bei einem stündlich abgerechneten Tarif enthält die Reihe stattdessen volle Stunden.

Die Plan-Datenpunkte existieren nur, solange der Plan eingeschaltet ist, die Preisspitzen-Datenpunkte nur in den Märkten, die den Hinweis anbieten.

## Hinweis auf Preisspitzen

An manchen Abenden springt der Preis weit über die Prognose. Die API markiert Prognosestunden zwischen 16:00 und 22:59 Ortszeit, in denen ein solcher Ausschlag möglich ist, und zwar für DE, AT, BE, NL, FR, CZ, DK1 und DK2. Die Markierung ist ein Hinweis, kein Preis: Sie verändert nie einen Wert, und eine Stunde, deren Preis bereits veröffentlicht ist, wird nie markiert.

Wie oft der Hinweis zutrifft: Vom 18. Oktober bis 13. November 2026 waren 106 von 192 markierten Stunden tatsächliche Ausschläge - in einem November mit deutlich mehr Abend-Ausschlägen als üblich. Über ein ganzes Jahr ist etwa jede siebte Markierung zu erwarten. Nutzen Sie ihn, um vorsichtig zu sein (Akku vor dem Abend laden, Trockner nicht um 18:00 starten), nicht um fest mit einem Ausschlag zu rechnen.

Wenn die Quelle des Hinweises länger als sechs Stunden ausfällt, ist `price.spikePossible` stattdessen leer statt `false`: Eine fehlende Markierung bedeutet dann nicht, dass kein Ausschlag auftritt.

## Beispiele für den JavaScript-Adapter

Ersetzen Sie die Geräte-IDs durch Ihre eigenen.

### Geschirrspüler im günstigsten Zeitfenster starten

```js
on({ id: 'energypriceforecast.0.price.bestWindow.active', val: true }, () => {
    setState('shelly.0.dishwasher.Relay0.Switch', true);
});
```

### Wärmepumpe in den günstigsten Stunden des Tages betreiben

Benötigt den Plan mit den günstigsten Stunden. Das Gerät folgt dem Flag in beide Richtungen.

```js
on({ id: 'energypriceforecast.0.plan.cheapestHours.active', change: 'ne' }, obj => {
    setState('shelly.0.heatpump.Relay0.Switch', obj.state.val === true);
});
```

### 3 Stunden vor 7 Uhr laden, in den günstigsten Viertelstunden

Wählt die günstigsten Viertelstunden zwischen jetzt und der Frist aus der Preisreihe, und zwar bei jeder Viertelstunde neu, sodass ein besserer Preis, der später auftaucht, ebenfalls genutzt wird. Die Viertelstunden müssen nicht direkt aufeinanderfolgen.

```js
const NEEDED_QUARTERS = 12; // 3 hours
const DEADLINE_HOUR = 7; // local time
const CHARGER = 'go-e.0.allow_charging';
let chargedQuarters = 0;

schedule('1 */15 * * * *', () => {
    const now = Date.now();
    const deadline = new Date();
    deadline.setHours(DEADLINE_HOUR, 0, 0, 0);
    if (deadline.getTime() <= now) {
        deadline.setDate(deadline.getDate() + 1);
    }
    const slots = JSON.parse(getState('energypriceforecast.0.forecast.json').val)
        .filter(slot => Date.parse(slot.end) > now && Date.parse(slot.end) <= deadline.getTime())
        .sort((a, b) => a.value - b.value)
        .slice(0, Math.max(0, NEEDED_QUARTERS - chargedQuarters));
    const chargeNow = slots.some(slot => Date.parse(slot.start) <= now);
    if (chargeNow) {
        chargedQuarters++;
    }
    setState(CHARGER, chargeNow);
});

// A new charge starts when the car is plugged in again.
on({ id: 'go-e.0.car', val: true }, () => (chargedQuarters = 0));
```

Bei einem stündlichen Tarif enthält die Reihe stündliche Zeitfenster; zählen Sie dann Stunden statt Viertelstunden und führen Sie den Zeitplan einmal pro Stunde aus.

## Rückmeldung

Der Adapter befindet sich in der Testphase. Feedback wird im [offiziellen ioBroker-Tester-Thread](https://forum.iobroker.net/topic/85729/test-adapter-energypriceforecast.eu-v0.1.x) (deutsch) gesammelt; Fehler sollten am besten als [GitHub-Issue](https://github.com/BackupBaTTerY/ioBroker.energypriceforecast/issues) gemeldet werden.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.0 (2026-12-08)

- Cheapest hours plan: the N cheapest hours of every day or other block, need not be contiguous
- The current price, the window flags and the plan follow the clock at every quarter hour, without waiting for the next poll
- New states: `co2.json` (CO2 series), `price.publishedMissing`, `combined.bestWindow.active` and the price spike hint
- Forecast quarter hours in `forecast.json` lie on a straight line between the hourly forecast values instead of repeating them
- `price.current` is now the price of the running quarter hour instead of the average of the hour; a new setting keeps whole hours for tariffs that bill by the hour
- Example scripts for the JavaScript adapter in the README

### 0.1.4 (2026-11-20)

- Hungary (HU), Slovenia (SI) and Croatia (HR) as new markets

### 0.1.3 (2026-10-31)

- Great Britain (GB, beta): hourly wholesale prices in GBP/kWh, own tariff with surcharges in GBP/kWh
- README in English only
- Updated test tooling (`@iobroker/testing` 6.3)

### 0.1.2 (2026-10-05)

- State and channel names in all eleven admin languages
- The retail component states only exist for the price basis in use; switching the basis removes the others
- `remainingMinutes` is 0 outside a window and `active` is `false` when there is no window, instead of empty values

Older releases are documented in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 BackupBaTTerY <StrompreisVorhersage@proton.me>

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