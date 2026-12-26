![Logo](/admin/vis-2-widgets-collection.png)

# Collection of widgets for ioBroker.vis 2.0

![Number of Installations](http://iobroker.live/badges/vis-2-widgets-collection-installed.svg) ![Number of Installations](http://iobroker.live/badges/vis-2-widgets-collection-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.vis-2-widgets-collection.svg)](https://www.npmjs.com/package/iobroker.vis-2-widgets-collection)
[![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-collection.svg)](https://www.npmjs.com/package/iobroker.vis-2-widgets-collection)

[![NPM](https://nodei.co/npm/iobroker.vis-2-widgets-collection.png?downloads=true)](https://nodei.co/npm/iobroker.vis-2-widgets-collection/)

<h2 align="center">Widgets for ioBroker.vis 2.0</h2>

📖 **[Ausführliche Dokumentation im GitHub Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki)**

## Widgets

### State

<img src="/img/collection-state.png" height="150">

### ButtonGroup

<img src="/img/collection-button-group.png" height="150">

### Slider

<img src="/img/collection-slider.png" height="150">

### Input

<img src="/img/collection-input.png" height="150">

### Switch

<img src="/img/collection-switch.png" height="150">

### Checkbox

<img src="/img/collection-checkbox.png" height="150">

### Dialog

<img src="/img/collection-dialog.png" height="150">

### Select

<img src="/img/collection-select.png" height="150">

### RadioGroup

<img src="/img/collection-radio-group.png" height="150">

### Gauge

<img src="/img/collection-gauge.png" height="150">

### Light

<img src="/img/collection-light.png" height="150">

### JsonTable

<img src="/img/collection-json-table.png" height="150">

### ECharts

<img src="/img/collection-echarts.png" height="150">

### Heating

<img src="/src-widgets/documentation/img/collection-heating-widgets.png" width="700">

Room thermostat, Room overview, Floor heating, Service messages, Device status, Boost and holiday and History: [Heating widgets in the wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-Heating-Overview)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-Heating-Overview)).

### Date & time

<img src="/src-widgets/documentation/img/collection-datetime-widgets.png" width="700">

Clock and day view, Day ring, Points in time, World clock, Alarm clock, Period, Calendar and Sun & moon: [Date & time widgets in the wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-DateTime-Overview)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-DateTime-Overview)).

### House

<img src="/src-widgets/documentation/img/collection-house-widgets.png" width="700">

House, Room, Front door, Good night, Light trace, Still open and Garden: [House widgets in the wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-House-Widgets)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-House-Widgets)).

---

## Notes

### AI assistant

The AI assistant of the vis-2 editor (and external MCP clients such as Claude Desktop) can build views with
collection widgets and change their theme; name the set `vis-2-widgets-collection` in your request. The collection itself brings no AI.
Access, example prompts, templates and limits: [AI assistant in the wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-AI-Assistant)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-AI-Assistant)).

### ECharts: values from strings

Charts with string-valued states now correctly plot: `'23.5'`, `'23.5 °C'`, `'23,5'` and
`'true'`/`'false'` all read as numbers at the ONE intake every value source shares (Verlauf,
JSON series, table columns, bound marking lines). Text that carries no number shows as a gap
instead of a faked 0 line. One caveat for German-style input: once the string contains a dot,
it is read as dot-decimal — a thousands separator like in `'1.234,5'` will not round-trip.

**History aggregation on string states**: the server-side aggregates (`average`, `max`, …) may
not preserve string values. Until empirically verified against a live server, configure string
OIDs with the `none` or `onchange` aggregation so the raw strings reach the chart — the intake
reads them from there.

---

## Changelog

### 3.6.3 (2026-12-22)

- (steiger04) The house widgets show their pictures in 3D, with soft shadows and the light of your lamps
- (steiger04) The 3D pictures are on by default; the switch "3D pictures" under "Building" in the house setup turns them off for all devices
- (steiger04) A device that cannot manage 3D pictures keeps the drawn ones, and the house setup says why

### 3.6.2 (2026-12-17)

- (steiger04) A long smoke alarm message can be read to its end in the house widgets
- (steiger04) The house setup names everything that is still missing for a device

### 3.6.1 (2026-12-17)

- (steiger04) The house widgets say that everything is off only after every garden valve has answered
- (steiger04) The house widgets notice a stuck valve on every screen, even after a second stop
- (steiger04) Small fixes in the house widgets

### 3.6.0 (2026-12-17)

- (steiger04) Seven new house widgets: house, room, front door, good night, light trace, still open and garden
- (steiger04) One window sets up the rooms and devices for all house widgets and searches for devices
- (steiger04) The vis-2 AI assistant can build the house widgets if you name the set `vis-2-widgets-collection-house`
- (steiger04) The configurators keep unsaved changes if vis-2 closes their window
- (steiger04) Small fixes in the heating and the time and date widgets

### 3.5.2 (2026-12-14)

- (steiger04) The colon of the clocks now sits in the middle of the digits
- (steiger04) The colon of the day view, the day ring and the world clock can blink at three speeds

## License

The MIT License (MIT)

Copyright (c) 2026 Steiger04 <steiger04@posteo.de>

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