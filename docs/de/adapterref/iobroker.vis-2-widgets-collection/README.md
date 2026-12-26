---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vis-2-widgets-collection/README.md
title: Sammlung von Widgets für ioBroker.vis 2.0
hash: QT/YJjU3orQtSINKK6pJ+V2v/BZTeBku0mitJBfcKjo=
---
![Logo](../../../en/adapterref/iobroker.vis-2-widgets-collection/admin/vis-2-widgets-collection.png)

![Anzahl der Installationen](https://iobroker.live/badges/vis-2-widgets-collection-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.vis-2-widgets-collection.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-collection.svg)
![NPM](https://nodei.co/npm/iobroker.vis-2-widgets-collection.png?downloads=true)

# Sammlung von Widgets für ioBroker.vis 2.0

<h2 align="center">Widgets for ioBroker.vis 2.0</h2>

📖 **[Ausführliche Dokumentation im GitHub Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki)**

## Widgets

### Zustand

<img src="/img/collection-state.png" height="150">

### Schaltflächengruppe

<img src="/img/collection-button-group.png" height="150">

### Schieberegler

<img src="/img/collection-slider.png" height="150">

### Eingang

<img src="/img/collection-input.png" height="150">

### Schalten

<img src="/img/collection-switch.png" height="150">

### Kontrollkästchen

<img src="/img/collection-checkbox.png" height="150">

### Dialog

<img src="/img/collection-dialog.png" height="150">

### Wählen

<img src="/img/collection-select.png" height="150">

### RadioGroup

<img src="/img/collection-radio-group.png" height="150">

### Messgerät

<img src="/img/collection-gauge.png" height="150">

### Licht

<img src="/img/collection-light.png" height="150">

### JsonTable

<img src="/img/collection-json-table.png" height="150">

### ECharts

<img src="/img/collection-echarts.png" height="150">

### Heizung

<img src="/src-widgets/documentation/img/collection-heating-widgets.png" width="700">

Raumthermostat, Raumübersicht, Fußbodenheizung, Servicemeldungen, Gerätestatus, Boost und Urlaub sowie Verlauf: [Heizungs-Widgets im Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-Heating-Overview)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-Heating-Overview)).

### Datum & Uhrzeit

<img src="/src-widgets/documentation/img/collection-datetime-widgets.png" width="700">

Uhr- und Tagesansicht, Tagesring, Zeitpunkte, Weltuhr, Wecker, Zeitraum, Kalender sowie Sonne & Mond: [Datum- & Uhrzeit-Widgets im Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-DateTime-Overview)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-DateTime-Overview)).

### Haus

<img src="/src-widgets/documentation/img/collection-house-widgets.png" width="700">

Haus, Raum, Haustür, Gute Nacht, Lichtspur, Noch geöffnet und Garten: [Haus-Widgets im Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-House-Widgets)
([Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-House-Widgets)).

---

## Anmerkungen

### KI-Assistent

Der KI-Assistent des vis-2-Editors (und externer MCP-Clients wie Claude Desktop) kann Ansichten mit Sammlungs-Widgets erstellen und deren Design ändern; benennen Sie die Menge `vis-2-widgets-collection` in Ihrer Anfrage. Die Sammlung selbst enthält keine KI. Zugriff, Beispielaufforderungen, Vorlagen und Einschränkungen: [KI-Assistent im Wiki](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/En-AI-Assistant) ( [Deutsch](https://github.com/Steiger04/ioBroker.vis-2-widgets-collection/wiki/De-AI-Assistant) ).

### ECharts: Werte aus Zeichenketten

Diagramme mit Zuständen vom Typ Zeichenkette werden nun korrekt dargestellt: `'23.5'`, `'23.5 °C'`, `'23,5'` Und `'true'` /`'false'` Alle Werte werden bei der gemeinsamen Eingabe aller Datenquellen (Verlauf, JSON-Serien, Tabellenspalten, gebundene Markierungszeilen) als Zahlen gelesen. Text ohne Zahlenwert wird als Lücke anstelle einer simulierten Nullzeile dargestellt. Eine Besonderheit bei der Eingabe im deutschen Format: Sobald die Zeichenkette einen Punkt enthält, wird dieser als Punkt-Dezimal-Zeichen interpretiert – ein Tausendertrennzeichen wie in …`'1.234,5'` Es handelt sich nicht um eine Hin- und Rückreise.

**Verlaufsaggregation von Zeichenkettenzuständen** : die serverseitigen Aggregationen (`average`, `max`, …) behalten möglicherweise keine Zeichenkettenwerte bei. Bis dies empirisch auf einem Live-Server überprüft wurde, konfigurieren Sie Zeichenketten-OIDs mit der `none` oder `onchange` Die Aggregation erfolgt so, dass die Rohdaten in die Tabelle gelangen – die Eingabe liest sie von dort aus.

---

## Changelog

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

### 3.5.1 (2026-12-13)

- (steiger04) Same content as 3.5.0, whose release build failed before it reached npm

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