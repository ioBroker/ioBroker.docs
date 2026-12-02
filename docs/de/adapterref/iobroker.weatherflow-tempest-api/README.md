---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.weatherflow-tempest-api/README.md
title: ioBroker.weatherflow-tempest-api
hash: mZyytPGIesqLsY8wM9xQnUvYwVwJ1FkrXmmzqf6IQCM=
---
![Logo](../../../en/adapterref/iobroker.weatherflow-tempest-api/admin/weatherflow-tempest-api.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.weatherflow-tempest-api.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.weatherflow-tempest-api.svg)
![Anzahl der Installationen](https://iobroker.live/badges/weatherflow-tempest-api-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/weatherflow-tempest-api-stable.svg)
![NPM](https://nodei.co/npm/iobroker.weatherflow-tempest-api.png?downloads=true)
![Testen und Release](https://github.com/Scrounger/ioBroker.weatherflow-tempest-api/workflows/Test%20and%20Release/badge.svg)
![Abdeckung](https://img.shields.io/badge/coverage-99%25-brightgreen)

# ioBroker.weatherflow-tempest-api

## weatherflow-tempest-api-Adapter für ioBroker

Rufen Sie Daten für Ihre [Tempest-Wetterstation](https://tempest.earth/tempest-home-weather-system/) über die [WeatherFlow Tempest-API](https://weatherflow.github.io/Tempest/api/) ab.

### Integrierte Endpunkte

| Endpunkt      |    Typ   | Erfolg |
| ------------- | :------: | :----: |
| Beobachtungen | Ausruhen |   tbd  |
| Stationen     | Ausruhen |   tbd  |
| Vorhersage    | Ausruhen |    ✔   |

## Entwicklung

Tests gegen die echte WeatherFlow-API und aufgezeichnete Fixtures:

1. Erstelle ein git-ignoriertes `.env` im Projektverzeichnis:

   ```env
   WFT_STATION_ID=your-station-id
   WFT_ACCESS_TOKEN=your-access-token    
   ```

   - `WFT_ACCESS_TOKEN`: erforderlich, Zugriffstoken Ihres WeatherFlow-Kontos
   - `WFT_STATION_ID`: erforderlich, ID Ihrer Tempest-Station

2. API-Antworten aufzeichnen (nur lesend, schreibt `api/better_forecast.json`):

   ```bash
   npm run record:api
   ```

   - `-- --dry-run` Zeigt nur an, welche Dateien geschrieben würden.
   - `-- --no-anonymize`: speichert die Rohdaten ohne Anonymisierung (nur für lokales Debugging, niemals committen)

3. Führe die Tests aus:

   ```bash
   npm run test:ts        # offline, uses recorded fixtures
   npm run test:package   # validates the package files
   npm run test:live      # against the WeatherFlow API
   npm run test:all       # test:ts, test:package and test:live
   npm run test:coverage  # runs test:ts with coverage report in coverage/ and updates the coverage badge
   ```

4. Die Prüfungen ausführen:

   ```bash
   npm run check          # TypeScript type check (adapter and tools)
   npm run lint           # ESLint
   ```

Fixtures werden in `test/fixtures/local/api/` gespeichert und sind von Git ignoriert, da sie Stationsdaten enthalten. Die Live-Tests benötigen die Zugangsdaten in der von Git ignorierten Datei `.env`. Der Coverage-Bericht wird nach `coverage/` geschrieben (von Git ignoriert).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.2.0 (2026-11-24)

- (Scrounger) momment replaced with day.js
- (Scrounger) bug fixes found by adapter checker
- (Scrounger) bug fixes
- (Scrounger) dependencies updated
- (iobroker-bot) Adapter requires node.js >= 22 now.

### 1.1.4 (2026-03-17)

- (Scrounger) dependencies updated
- (Scrounger) downgrade @iobroker/adapter-core to v3.3.1 to prevent conflicts with js-controller < v7.1.0 in rare cases

### 1.1.3 (2025-10-19)

- (Scrounger) dependencies updated

### 1.1.2 (2025-10-08)

- (Scrounger) weather specific roles added #21
- (Scrounger) auto translation bug fix
- (Scrounger) dependencies updated

### 1.1.1 (2025-09-30)

- (Scrounger) bug fixes

## License

MIT License

Copyright (c) 2025-2026 Scrounger <scrounger@gmx.net>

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