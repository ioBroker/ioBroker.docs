---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.jetframe/README.md
title: ioBroker.jetframe
hash: keoEJr60YLWCiF8i+jxS8RV1YkWMaAbgjXpaBZJPTkY=
---
![Logo](../../../en/adapterref/iobroker.jetframe/admin/jetframe.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.jetframe.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.jetframe.svg)
![NPM](https://nodei.co/npm/iobroker.jetframe.png?downloads=true)

# IoBroker.jetframe

## JetFrame

**JetFrame** ist ein ioBroker-Adapter für die Live-Flugverfolgung auf Basis von ADS-B-Daten. Er erkennt Flugzeuge, die an Ihrem Fenster vorbeifliegen, und zeigt sie in einer Web-App an: Das Flugzeug wird als Seitenansichts-Modell im Design der jeweiligen Airline dargestellt, vor einem Himmel, der der Sonne und dem echten Wetter an Ihrem Wohnort folgt. Flugdaten, Route und Statistiken werden daneben angezeigt.

## Merkmale

- **Live-Flugverfolgung** über öffentliche ADS-B-APIs (adsb.fi, adsb.lol als Backup, airplanes.live)
- **Fenstererkennung** - nur Flugzeuge, die Ihr Sichtfeld durchqueren, werden angezeigt
- **Dargestellte Flugzeuge** - 120 Flugzeugtypen als Seitenansichts-Modelle, live im Design der jeweiligen Airline lackiert (rund 545 Airlines, Sonderlackierungen, Helikopterbetreiber), Steuerbord- und Backbordseite
- **Himmel und Wetter** - der Himmel folgt der Sonne und dem echten Wetter an Ihrem Wohnort (Tag, Dämmerung, Nacht, Wolken, Regen, Schnee, Nebel, Gewitter); Tragflächenkondensation bei feuchten Anflügen
- **Details** - Fahrwerk, das der Flugphase folgt, Positionslichter, Rundumkennleuchten und Stroboskope, sich drehende Propeller und Rotoren
- **Galerie** - alle Modelle, Lackierungen und Seitenleitwerke mit Suche, Filtern und Umschaltung von Fahrwerk und Spiegelung
- **Heatmap** – tägliche Statistiken mit Analyse der Beobachtungszeit und optimaler Beobachtungszeit
- **Statistik** - Rekordtage, Verfolgung schwerer Flugzeuge, Erkennung von Sonderlackierungen, Ranglisten
- **Startbahnerkennung** – zeigt die wahrscheinliche Start-/Landebahn an
- **Sprachausgabe** – optional, über Browser-TTS oder externe ioBroker-Objekte
- **Überflugmodus** – optionale Erkennung von Flugzeugen, die direkt über uns hinwegfliegen
- **Notfallerkennung** – Transpondercodes 7500/7600/7700 werden hervorgehoben
- **Responsive Web-Benutzeroberfläche** – optimiert für iPhone, iPad und Desktop (Hoch- und Querformat)

## Anforderungen

- ioBroker js-controller ≥ 6.0.11
- Node.js ≥ 22
- ADS-B-Abdeckung in Ihrer Nähe (es werden öffentliche APIs verwendet, kein eigener Empfänger erforderlich)

## Konfiguration

Konfigurieren Sie den Adapter nach der Installation unter **Admin → JetFrame → Instanz → Einstellungen**. Eine Karte unter _Standort_ zeigt eine Vorschau von Wohnort, Flughafen und Fenster:

| Einstellung                         | Beschreibung                                                                                                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Heimatkoordinaten**               | Breiten- und Längengrad Ihres Standorts (auch für die Sonnenposition und das Wetter verwendet); eine Adresssuche füllt sie automatisch aus                        |
| **Flughafen**                       | IATA-Code, Name und Koordinaten des nächstgelegenen Flughafens; wählen Sie ihn aus der Liste aus und übernehmen Sie dessen Daten                                  |
| **Suchradius (nm)**                 | Radius um den Flughafen, der für ADS-B-Abfragen verwendet wird                                                                                                    |
| **Fensterausrichtung / Sichtfeld**  | Kompasskurs, in den Ihr Fenster zeigt (0° = Norden), und dessen Sichtfeld in Grad                                                                                 |
| **Höhenbegrenzungen**               | Minimale/maximale Flughöhe (ft), in der Flugzeuge angezeigt werden                                                                                                |
| **Abfrageintervalle**               | Wie oft nach neuen Flugzeugen gesucht wird und wie oft ein verfolgtes Flugzeug aktualisiert wird                                                                  |
| **Prioritäten**                     | Welche Flüge Vorrang haben, wenn mehrere im Sichtfeld sind (Sonderlackierungen, schwere Flugzeuge, Militär/Behörden, Notfälle)                                    |
| **Überflüge**                       | Erkennung von Flugzeugen, die direkt überfliegen, mit Grenzwerten für Entfernung und Höhe                                                                         |
| **Sprachausgabe**                   | Browser-TTS, externes ioBroker-Objekt, beides oder aus; der gesprochene Text kann bearbeitet werden                                                               |
| **Webserver**                       | Port, Sprache der Webseiten und Standard-Anzeigequelle                                                                                                            |
| **Leitwerkslackierungen und Logos** | Airline-Leitwerke an den Flugzeugen (standardmäßig aktiv), optionale Airline-Logos von Soaring Symbols oder logo.dev (eigener Schlüssel), siehe _Flugzeuganzeige_ |

## Web-Oberfläche

JetFrame verwendet einen eigenen, integrierten Webserver – es wird kein Simple-API- oder anderer Adapter benötigt. Die Webanwendung ist direkt erreichbar unter:

```
http://<iobroker-ip>:<webPort>/index.html
```

Der Port (`webPort`, Standard `8189`) ist in den Adaptereinstellungen konfigurierbar.

### Seiten

| Seite           | URL            | Beschreibung                                                                                                                                   |
| --------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Startseite**  | `index.html`   | Übersicht, Systemstatus, Navigation                                                                                                            |
| **Heatmap**     | `frame.html`   | Echtzeit-Flugzeuganzeige mit Route, Werten und Infopanel                                                                                       |
| **Statistiken** | `heatmap.html` | Rekorde, Gesamtrangliste, Tagesverlauf                                                                                                         |
| **Statistiken** | `stats.html`   | Rekorde, Gesamtrangliste, Tagesverlauf                                                                                                         |
| **Galerie**     | `gallery.html` | Alle Flugzeugmodelle, Lackierungen und Seitenleitwerke; tippen Sie auf eine Karte für eine große Vorschau mit Fahrwerk, Spiegelung und Neigung |

Alle Seiten teilen sich einen gemeinsamen Himmelshintergrund, der der Sonne und dem Wetter an Ihrem Wohnort folgt.

### URL-Parameter

| Parameter  | Beispiel             | Beschreibung                                                                                                       |
| ---------- | -------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `instance` | `?instance=1`        | Adapterinstanz (Standard: `0`)                                                                                     |
| `source`   | `?source=overflight` | Anzeigemodus des Live-Bildes: `current`, `airport`, `overflight`                                                   |
| `sky`      | `?sky=night`         | Himmel vorschauen: `clear`, `dusk`, `night`, `overcast`, `rain`, `snow`, `fog`, `nightrain`, `storm` (alle Seiten) |
| `wingfx`   | `?wingfx=1`          | Tragflächenkondensation im Live-Bild erzwingen (`1`) oder ausblenden (`off`)                                       |

### Sprache

Die Webseiten folgen der Systemsprache von ioBroker (Englisch oder Deutsch) oder der in den Einstellungen gewählten Sprache. Die Admin-Seite ist in alle 11 unterstützten ioBroker-Sprachen übersetzt. Die optionalen Sprachansagen (`speechText`, konfigurierbar über `speechTemplate`) sind standardmäßig auf Deutsch; die Vorlage kann in jede beliebige Sprache geändert werden.

## IoBroker-Zustände

Der Adapter legt unter `jetframe.0.*` folgende Datenpunkte an.

### Status

| Zustand                                        | Typ             | Beschreibung                                                                        |
| ---------------------------------------------- | --------------- | ----------------------------------------------------------------------------------- |
| `enabled`                                      | boolescher Wert | Adapter aktivieren/deaktivieren                                                     |
| `status`                                       | Zeichenkette    | Auslöser: Bildcache leeren                                                          |
| `lastUpdate`                                   | Zeichenkette    | Zeitpunkt der letzten Aktualisierung                                                |
| `allCount` / `matchCount`                      | Nummer          | Flugzeuge in Reichweite / Flugzeuge, die dem Sichtfeld- und Höhenfilter entsprechen |
| `airportjson`, `airportjsonLastUpdate`         | Zeichenkette    | Flugzeugliste des Flughafenbereichs (JSON) und deren Zeitpunkt                      |
| `specialLiveries`, `specialLiveriesLastUpdate` | Zeichenkette    | Aktuell gesehene Sonderlackierungen (JSON) und deren Zeitpunkt                      |
| `speechEnabled`                                | boolescher Wert | Hauptschalter für die Sprachausgabe                                                 |
| `speechMode`, `speechTemplate`                 | Zeichenkette    | Sprachmodus und Textvorlage                                                         |

### Flüge (`current.*`, `airport.*`, `overflight.*`)

Dieselben Datenpunkte existieren für den Flug im Fenster (`current`), den Abflug- bzw. Landeflug am Flughafen (`airport`) und den Überflug (`overflight`). Die wichtigsten sind:

| Zustand                                                                               | Beschreibung                                                                                    |
| ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `callsign`, `operationalCallsign`, `routeCallsign`, `hex`                             | Rufzeichen (IATA), betriebliches Rufzeichen, für die Route verwendetes Rufzeichen, ICAO-Hexcode |
| `airlineName`, `airlineIata`, `airlineIcao`, `ownerName`                              | Airline und Halter                                                                              |
| `registration`, `aircraftType`, `aircraftModel`, `aircraftTypeText`, `manufacturer`   | Flugzeugtyp (z. B. `A21N`, `Airbus A321`)                                                       |
| `aircraftSize`                                                                        | Größenklasse (`Narrowbody`, `Widebody`, `Jumbo`, …)                                             |
| `routeDisplayText`, `routeCodesText`, `routeText`, `routeTextLong`                    | Route als Text (`Frankfurt → Munich`) und als IATA-Codes (`FRA → MUC`)                          |
| `originIata`, `destIata`, `originName`, `destName`                                    | Abflug- und Zielflughafen                                                                       |
| `routeSource`, `routeReliable`, `routeWarning`                                        | Woher die Route stammt, ob sie zuverlässig ist, und eine Warnung, falls nicht                   |
| `altitudeFt`, `speedKt`, `verticalRate`, `trackDeg`                                   | Höhe (ft), Geschwindigkeit (kt), Steig- bzw. Sinkrate (ft/min), Kurs                            |
| `distHomeNm`, `distanceKm`, `distAirportNm`                                           | Entfernungen zu Ihrem Wohnort und zum Flughafen                                                 |
| `mode`, `modeVisText`, `flightPhase`                                                  | Start, Landung oder Überflug und die Flugphase                                                  |
| `probableRunway`, `probableRunwayText`, `probableRunwayHeading`, `runwayConfidence`   | Wahrscheinliche Landebahn (z. B. `RWY 25L`) und wie sicher die Vermutung ist                    |
| `windowPositionText`, `windowPositionClass`, `windowDiffDeg`, `bearingHomeDeg`        | Position relativ zum Fenster (z. B. `left of window · 12°`)                                     |
| `isSpecial`, `specialLiveryVisText`, `specialLiveryTitle`, `specialLiveryDescription` | Sonderlackierung (z. B. `100th Anniversary`)                                                    |
| `squawk`, `isEmergency`, `emergencyType`, `emergencyText`                             | Squawk und Notfallinformationen (7500/7600/7700)                                                |
| `speechText`, `speechTrigger`                                                         | Text der Sprachausgabe und eine Schaltfläche, um ihn erneut zu sprechen                         |

### Statistik (`statistics.*`)

| Kanal                                                                                                               | Inhalt                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `today.*`, `yesterday.*`                                                                                            | Datum, Flüge, Landungen, Abflüge, Überflüge, erste und letzte Sichtung, letzter Flug, führende Airline und Route, beste Spotter-Stunde, stündliche Flüge, Hauptverkehrszeit (heute), Zähler für A380/B747, schwere Flugzeuge und Sonderlackierungen, Ranglisten |
| `alltime.*`                                                                                                         | Bester Tag, beste Stunde, beste Airline und Route, bester Flugzeugtyp, Zähler für schwere Flugzeuge und Sonderlackierungen, Ranglisten                                                                                                                          |
| `history.*`                                                                                                         | Tagesverlauf (JSON und Text)                                                                                                                                                                                                                                    |
| `flightLogHistory`, `flightLogHistoryText`                                                                          | Protokoll der letzten Flüge                                                                                                                                                                                                                                     |
| Rangliste (`airlineRanking`, `routeRanking`, `aircraftTypeRanking`, `registrationRanking`, `runwayUsageRanking`, …) | JSON- und `…Text`-Varianten für jede                                                                                                                                                                                                                            |

## Flugzeugdarstellung

Die Live-Seite zeichnet die Flugzeuge anhand neutraler Flugzeugmodelle, die mit dem Adapter ausgeliefert werden, und bemalt sie mit der Lackierung der jeweiligen Fluggesellschaft. JetFrame lädt keine Flugzeugfotos und keine Logos von Fluggesellschaften oder Herstellern herunter.

Alle Flugzeugmodelle, alle Lackierungen (Farbgebung, Beschriftung, Leitwerksgrafik) und die dazugehörigen Masken sind KI-generiert. Sie sind künstlerische Annäherungen und keine offiziellen oder maßstabsgetreuen Darstellungen der realen Flugzeuge, Fluggesellschaften oder ihrer Lackierungen. Einzige Ausnahme sind die Leitwerkszeichnungen von abbyfour (siehe unten).

Die Leitwerkszeichnungen der Fluggesellschaften stammen von [abbyfour/airline-tails](https://github.com/abbyfour/airline-tails) (Apache License 2.0). Ich liefere sie mit dem Adapter aus, an den Leitwerksrahmen angepasst und für die Backbordseite gespiegelt; der Lizenztext und die Liste der Änderungen stehen in `admin/aircraft/tails` (`LICENSEabbyfour`, `NOTICE.md`). Fluggesellschaften, die dort nicht abgedeckt sind, verwenden vereinfachte Leitwerke, die ich ebenfalls mit KI erstellt habe.

Optional können echte Logos der Fluggesellschaften in die Leitwerke und auf den Rumpf gesetzt werden. Sie werden nie mitgeliefert: Der Browser lädt sie zur Laufzeit von [Soaring Symbols](https://www.npmjs.com/package/soaring-symbols) oder von [logo.dev](https://logo.dev) (eigener kostenloser Schlüssel in den Einstellungen) und speichert sie zwischen. Überall, wo sie erscheinen, wird eine Quellenangabe angezeigt. Ohne diese Option werden die gezeichneten Leitwerke verwendet.

Der Himmel, das Fahrwerk, die Lichter und der Dampf an den Flügeln sind visuelle Simulationen: ADS-B enthält keine Informationen über den Status von Fahrwerk oder Lichtern, daher wird der Zustand aus Höhe, Geschwindigkeit und Flugphase geschätzt. Das Wetter stammt von [Open-Meteo](https://open-meteo.com) für Ihre Heimatkoordinaten.

## Datenschutz- und Rechtshinweise

JetFrame fragt folgende öffentliche APIs ab:

- **[adsb.fi](https://adsb.fi)** - primäre ADS-B-Datenquelle
- **[adsb.lol](https://adsb.lol)** - ADS-B-Backup
- **[airplanes.live](https://airplanes.live)** - letzter ADS-B-Fallback
- **[HexDB.io](https://hexdb.io)** – Strecken- und Airline-Informationen
- **[adsbdb](https://www.adsbdb.com)** - Fallback für Routen
- **[adsb.lol Route API](https://api.adsb.lol/docs)** (ODbL) - letzter Routen-Fallback, geprüft anhand der Flugzeugposition
- **[Open-Meteo](https://open-meteo.com)** - Wetter für den Himmel; es werden nur Ihre Heimatkoordinaten (gerundet) übermittelt

Nur wenn Sie sie aktivieren: Logos der Fluggesellschaften werden von Ihrem Browser über Soaring Symbols (via jsDelivr) oder logo.dev geladen.

Alle Daten werden ausschließlich lokal innerhalb von ioBroker gespeichert. Es werden keine Benutzerdaten an Dritte weitergegeben.

ADS-B-Daten bestehen aus öffentlich ausgestrahlten Signalen, die von Flugzeugen gesendet werden. Ihre Nutzung ist in den meisten Ländern legal und wird von den Luftfahrtbehörden toleriert. Die Verantwortung für die rechtmäßige Nutzung liegt beim Betreiber.

Alle Marken, Logos und Namen von Fluggesellschaften bleiben Eigentum ihrer jeweiligen Rechteinhaber. JetFrame ist nicht mit einer Fluggesellschaft, einem Flughafen, einem Flugzeughersteller, einem ADS-B-Anbieter oder einem Flugverfolgungsdienst verbunden, von diesen weder unterstützt noch offiziell autorisiert.

Dieser Adapter ist ausschließlich für die private, informative und nichtkommerzielle lokale Visualisierung bestimmt. Die Nutzer sind für die Einhaltung der Lizenz- und API-Bedingungen der konfigurierten externen Dienste verantwortlich.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.0.4 (2026-12-01)

- (backfisch88) Fixed: overflight is no longer shown as takeoff or landing.
- (backfisch88) Fixed: wing vapour only at the wing tip.
- (backfisch88) Fixed: Virgin tails.

### 2.0.3 (2026-11-30)

- (backfisch88) Changed: new settings page (Admin UI) with airport and address search and a map preview.
- (backfisch88) Changed: speaker button is hidden when speech output is off.
- (backfisch88) Changed: overflight and scan radius are on the first settings page, above the map.

### 2.0.2 (2026-11-29)

- (backfisch88) Removed: PDF export of the gallery.

### 2.0.1 (2026-11-29)

- (backfisch88) Fixed: airline tails, liveries and gear images were missing in the package (2.0.0 shows no liveries).

### 2.0.0 (2026-11-29)

- (backfisch88) New: complete redesign. The aircraft is drawn as a side-view model (120 types) in the airline's livery (about 545 airlines) instead of a photo. All models and liveries are AI-generated approximations.
- (backfisch88) New: sky on all pages follows the sun and the real weather at home (clouds, rain, snow, fog, thunderstorm).
- (backfisch88) New: landing gear, lights, turning propellers and rotors, wing vapour on approach.
- (backfisch88) New: gallery of all models, liveries and fins with search, gear and mirror toggle.
- (backfisch88) New: window arrow turns live to the aircraft; adsb.lol as route fallback.
- (backfisch88) Changed: tail fins from abbyfour/airline-tails (Apache-2.0); logos only load at run time (Soaring Symbols / logo.dev).
- (backfisch88) Removed: classic view, photo and logo downloads, Flightradar24 and Flightera scraping and the obsolete states `logoUrl`, `jetphotosUrl`, `jetphotosImageUrl`, `localLogoUrl`, `localImageUrl`, `finalImageUrl`, `manufacturerLogoText`, `manufacturerLogoUrl`, `clearImageCache` (deleted on start).

Older entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Henrik Schönhofen <henrik.schoenhofen@icloud.com>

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