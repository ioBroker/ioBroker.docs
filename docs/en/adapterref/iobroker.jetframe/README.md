![Logo](admin/jetframe.png)

# ioBroker.jetframe

[![NPM version](https://img.shields.io/npm/v/iobroker.jetframe.svg)](https://www.npmjs.com/package/iobroker.jetframe)
[![Downloads](https://img.shields.io/npm/dm/iobroker.jetframe.svg)](https://www.npmjs.com/package/iobroker.jetframe)
[![NPM](https://nodei.co/npm/iobroker.jetframe.png?downloads=true)](https://www.npmjs.com/package/iobroker.jetframe)

## JetFrame

**JetFrame** is an ioBroker adapter for live flight tracking based on ADS-B data. It detects aircraft flying past your window and shows them in a web app: the aircraft is drawn as a side-view model in the airline's livery, in front of a sky that follows the sun and the real weather at your home. Flight data, route and statistics are shown next to it.

## Features

- **Live flight tracking** via public ADS-B APIs (adsb.fi, adsb.lol as backup, airplanes.live)
- **Window detection** – only aircraft that pass through your field of view are shown
- **Rendered aircraft** – 120 aircraft types as side-view models, painted live in the airline's livery (about 545 airlines, special liveries, helicopter operators), starboard and port side
- **Sky and weather** – the sky follows the sun and the real weather at home (day, dusk, night, clouds, rain, snow, fog, thunderstorm); wing vapour on humid approaches
- **Details** – landing gear that follows the flight phase, position lights, beacons and strobes, turning propellers and rotors
- **Gallery** – all models, liveries and tail fins with search, filters, gear and mirror toggle
- **Heatmap** – daily statistics with spotter-time analysis and best spotting time
- **Statistics** – record days, heavy-aircraft tracking, special-livery detection, rankings
- **Runway detection** – shows the probable departure/arrival runway
- **Speech output** – optional, via browser TTS or external ioBroker objects
- **Overflight mode** – optional detection of aircraft passing directly overhead
- **Emergency detection** – squawk 7500/7600/7700 are highlighted
- **Responsive web UI** – optimized for iPhone, iPad and desktop (portrait and landscape)

## Requirements

- ioBroker js-controller ≥ 6.0.11
- Node.js ≥ 22
- ADS-B coverage near you (public APIs are used, no own receiver required)

## Configuration

After installation, configure the adapter under **Admin → JetFrame → Instance → Settings**. A map under *Location* previews home, airport and the window:

| Setting | Description |
|---|---|
| **Home coordinates** | Latitude and longitude of your location (also used for the sun position and the weather); an address search fills them in |
| **Airport** | IATA code, name and coordinates of the nearest airport; pick it from the list and apply its data |
| **Search radius (nm)** | Radius around the airport used for ADS-B queries |
| **Window direction / field of view** | Compass bearing your window faces (0° = north) and its field of view in degrees |
| **Altitude limits** | Minimum/maximum altitude (ft) at which aircraft are shown |
| **Poll intervals** | How often new aircraft are searched for and how often a tracked aircraft is updated |
| **Priorities** | Which flights win when several are in view (special liveries, heavy aircraft, military/government, emergencies) |
| **Overflights** | Detection of aircraft passing directly overhead, with distance and altitude limits |
| **Speech output** | Browser TTS, external ioBroker object, both, or off; the spoken text can be edited |
| **Web server** | Port, language of the web pages and default display source |
| **Tail liveries and logos** | Airline tails on the aircraft (on by default), optional airline logos from Soaring Symbols or logo.dev (own key), see *Aircraft display* |

## Web Interface

JetFrame runs its own built-in web server - no Simple-API or other adapter is required. The web app is reachable directly at:

```
http://<iobroker-ip>:<webPort>/index.html
```

The port (`webPort`, default `8189`) is configurable in the adapter settings.

### Pages

| Page | URL | Description |
|---|---|---|
| **Home** | `index.html` | Overview, system status, navigation |
| **Live Frame** | `frame.html` | Real-time aircraft display with route, values and info panel |
| **Heatmap** | `heatmap.html` | Daily statistics and best spotting time |
| **Statistics** | `stats.html` | Records, all-time rankings, daily history |
| **Gallery** | `gallery.html` | All aircraft models, liveries and tail fins; tap a card for a large preview with gear, mirror and tilt |

All pages share one sky background that follows the sun and the weather at your home.

### URL Parameters

| Parameter | Example | Description |
|---|---|---|
| `instance` | `?instance=1` | Adapter instance (default: `0`) |
| `source` | `?source=overflight` | Display mode of the live frame: `current`, `airport`, `overflight` |
| `sky` | `?sky=night` | Preview a sky: `clear`, `dusk`, `night`, `overcast`, `rain`, `snow`, `fog`, `nightrain`, `storm` (all pages) |
| `wingfx` | `?wingfx=1` | Force (`1`) or hide (`off`) the wing vapour on the live frame |

### Language

The web pages follow the ioBroker system language (English or German) or the language chosen in the settings. The admin page is translated into all 11 supported ioBroker languages. The optional spoken announcements (`speechText`, configurable via `speechTemplate`) are German by default; the template can be edited to any language.

## ioBroker States

The adapter creates the following states under `jetframe.0.*`.

### Status

| State | Type | Description |
|---|---|---|
| `enabled` | boolean | Enable/disable the adapter |
| `status` | string | Current status text |
| `lastUpdate` | string | Time of the last update |
| `allCount` / `matchCount` | number | Aircraft in range / aircraft matching the window and altitude filter |
| `airportjson`, `airportjsonLastUpdate` | string | Aircraft list of the airport area (JSON) and its time |
| `specialLiveries`, `specialLiveriesLastUpdate` | string | Special liveries currently seen (JSON) and their time |
| `speechEnabled` | boolean | Master switch for speech output |
| `speechMode`, `speechTemplate` | string | Speech mode and text template |

### Flights (`current.*`, `airport.*`, `overflight.*`)

The same states exist for the flight in the window (`current`), the departure/landing flight at the airport (`airport`) and the overflight (`overflight`). The most important ones:

| State | Description |
|---|---|
| `callsign`, `operationalCallsign`, `routeCallsign`, `hex` | Callsign (IATA), operational callsign, callsign used for the route, ICAO hex code |
| `airlineName`, `airlineIata`, `airlineIcao`, `ownerName` | Airline and owner |
| `registration`, `aircraftType`, `aircraftModel`, `aircraftTypeText`, `manufacturer` | Aircraft (e.g. `A21N`, `Airbus A321`) |
| `aircraftSize` | Size class (`Narrowbody`, `Widebody`, `Jumbo`, …) |
| `routeDisplayText`, `routeCodesText`, `routeText`, `routeTextLong` | Route as text (`Frankfurt → Munich`) and as IATA codes (`FRA → MUC`) |
| `originIata`, `destIata`, `originName`, `destName` | Origin and destination |
| `routeSource`, `routeReliable`, `routeWarning` | Where the route came from, whether it is reliable and a warning if not |
| `altitudeFt`, `speedKt`, `verticalRate`, `trackDeg` | Altitude (ft), speed (kt), climb/descent rate (ft/min), track |
| `distHomeNm`, `distanceKm`, `distAirportNm` | Distances to your home and to the airport |
| `mode`, `modeVisText`, `flightPhase` | Takeoff, landing or overflight and the flight phase |
| `probableRunway`, `probableRunwayText`, `probableRunwayHeading`, `runwayConfidence` | Probable runway (e.g. `RWY 25L`) and how sure the guess is |
| `windowPositionText`, `windowPositionClass`, `windowDiffDeg`, `bearingHomeDeg` | Position relative to the window (e.g. `left of window · 12°`) |
| `isSpecial`, `specialLiveryVisText`, `specialLiveryTitle`, `specialLiveryDescription` | Special livery (e.g. `100th Anniversary`) |
| `squawk`, `isEmergency`, `emergencyType`, `emergencyText` | Squawk and emergency info (7500/7600/7700) |
| `speechText`, `speechTrigger` | Speech-output text and a button to speak it again |

### Statistics (`statistics.*`)

| Channel | Content |
|---|---|
| `today.*`, `yesterday.*` | Date, flights, landings, departures, overflights, first/last seen, last flight, top airline and route, best spotter hour, hourly flights, rush hour (today), A380/B747/heavy-aircraft and special-livery counters, rankings |
| `alltime.*` | Best day, best hour, best airline and route, best aircraft type, heavy-aircraft and special-livery counters, rankings |
| `history.*` | Daily history (JSON and text) |
| `flightLogHistory`, `flightLogHistoryText` | Log of the last flights |
| Rankings (`airlineRanking`, `routeRanking`, `aircraftTypeRanking`, `registrationRanking`, `runwayUsageRanking`, …) | JSON and `…Text` variants for each |

## Aircraft display

The live page draws the aircraft from neutral aircraft models shipped with the adapter and paints the airline's livery on them. JetFrame does not download aircraft photos or airline/manufacturer logos.

All aircraft models, all liveries (paint schemes, lettering, tail artwork) and the masks that go with them are AI-generated. They are artistic approximations and not official or true-to-scale depictions of the real aircraft, airlines or their liveries. The only exception are the airline tail drawings from abbyfour (see below).

The airline tail drawings come from [abbyfour/airline-tails](https://github.com/abbyfour/airline-tails) (Apache License 2.0). I ship them with the adapter, adjusted to the fin frame and mirrored for the port side; the licence text and the list of changes are in `admin/aircraft/tails` (`LICENSEabbyfour`, `NOTICE.md`). Airlines that are not covered there use simplified fins that I also created with AI.

Optionally, real airline logos can be set into the tails and onto the fuselage. They are never shipped: the browser loads them at run time from [Soaring Symbols](https://www.npmjs.com/package/soaring-symbols) or from [logo.dev](https://logo.dev) (own free key in the settings) and caches them. A source line is shown wherever they appear. Without this option the drawn fins are used.

The sky, the landing gear, the lights and the wing vapour are visual simulations: ADS-B carries no gear or light status, so the state is estimated from altitude, speed and flight phase. The weather comes from [Open-Meteo](https://open-meteo.com) for your home coordinates.

## Privacy & Legal Notice

JetFrame queries public APIs:

- **[adsb.fi](https://adsb.fi)** – primary ADS-B data source
- **[adsb.lol](https://adsb.lol)** – ADS-B backup
- **[airplanes.live](https://airplanes.live)** – last ADS-B fallback
- **[HexDB.io](https://hexdb.io)** – route and airline information
- **[adsbdb](https://www.adsbdb.com)** – route fallback
- **[adsb.lol route API](https://api.adsb.lol/docs)** (ODbL) – last route fallback, checked against the aircraft position
- **[Open-Meteo](https://open-meteo.com)** – weather for the sky; only your home coordinates (rounded) are sent

Only if you switch them on: airline logos are loaded by your browser from Soaring Symbols (via jsDelivr) or logo.dev.

All data is stored exclusively locally within ioBroker. No user data is shared with third parties.

ADS-B data consists of publicly broadcast signals transmitted by aircraft. Its use is legal in most countries and is tolerated by aviation authorities. Responsibility for lawful use lies with the operator.

All trademarks, logos and airline names remain the property of their respective rights holders. JetFrame is not affiliated with, endorsed by, or officially connected to any airline, airport, aircraft manufacturer, ADS-B provider, or flight-tracking service.

This adapter is intended exclusively for private, informational, non-commercial local visualization. Users are responsible for complying with the licenses and API terms of the configured external services.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (@GermanBluefox) The port of the web server is reported to js-controller 8, which warns when a port is used twice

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