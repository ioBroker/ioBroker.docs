---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vis-2-widgets-weather-and-heating/README.md
title: ioBroker.vis-2-Widgets-Wetter-und-Heizung
hash: wNIUApsdGRJtByCyTDHHFXYU6uon/e4zbg4rC7HlT/I=
---
![Anzahl der Installationen](https://iobroker.live/badges/vis-2-widgets-weather-and-heating-stable.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.vis-2-widgets-weather-and-heating.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.vis-2-widgets-weather-and-heating.svg)
![Bekannte Schwachstellen](https://snyk.io/test/github/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating/badge.svg)
![GitHub Actions](https://github.com/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.vis-2-widgets-weather-and-heating.png?downloads=true)
![node-lts](https://img.shields.io/node/v-lts/iobroker.vis-2-widgets-weather-and-heating?style=flat-square)
![Libraries.io-Abhängigkeitsstatus für die neueste Version](https://img.shields.io/librariesio/release/npm/iobroker.vis-2-widgets-weather-and-heating?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)
![GitHub-Issues](https://img.shields.io/github/issues/rg-engineering/ioBroker.vis-2-widgets-weather-and-heating?logo=github&style=flat-square)

<img src="admin/vis-2-widgets-weather-and-heating.png" alt="logo" width="200"/>

# ioBroker.vis-2-Widgets-Wetter-und-Heizung

**Wenn es Ihnen gefällt, erwägen Sie bitte eine Spende:**

[![PayPal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/donate/?hosted_button_id=34ESBMJ932QZC)

## Wetter-Widgets

### Wetter

![Wetter-Widget](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-weather.png)

Zeigt eine Wettervorhersage als Diagramm für DasWetter.com, Weatherunderground oder Brightsky an. Wählen Sie die passende Adapter-Instanz in den Widget-Einstellungen aus. Der stündliche Niederschlag wird in mm/h angezeigt, der tägliche Niederschlag in mm.

### Wettertag

![Wettertag-Widget](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-weatherday.png)

Zeigt die verfügbaren täglichen Wettervorhersagefelder für den ausgewählten Wetter-Adapter an. Die Symbole und angezeigten Werte können in den Widget-Einstellungen konfiguriert werden.

### Meteored Wetter

![Meteored Wetter-Widget](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-WeatherMeteored.png)

Bettet ein auf [METEORED](https://www.daswetter.com/users/widget) erstelltes Wetter-Widget ein. Geben Sie die Widget-ID in den Einstellungen ein und setzen Sie die VIS-Domain in den METEORED-Einstellungen auf die Whitelist.

## Diagramm-Widgets

### Allgemeines EChart

![Allgemeines EChart-Widget](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-echart.png)

Zeigt benutzerdefinierte Diagrammdaten aus ioBroker-Datenpunkten an. Das konfigurierte Objekt kann Schlüssel/Wert-Paare bereitstellen, zum Beispiel:

```json
[{"year":"2008","value":7000},{"year":"2009","value":2309000},{"year":"2010","value":4445000}]
```

Das Widget kann außerdem Wertdifferenzen berechnen und anzeigen. Es enthält automatische Datenanpassungen für die `sbfspot` und `ebus` Adapter.

### Source Analytics Balkendiagramm für zwei Wochen

![Source Analytics Balkendiagramm für zwei Wochen](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-SourceAnalytics2WeeksBarGraph.png)

Vergleicht die Tageswerte der aktuellen Woche mit denen der Vorwoche. Unterstützt konfigurierbare Überschriften, Farben, Einheiten, Legenden, Nachkommastellen und Y-Achsen-Einstellungen.

## Heizungs-Widgets

Diese Widgets basieren auf [Pittinis HeatingControl VIS-Projekt](https://github.com/Pittini/iobroker-heatingcontrol-vis) und bieten ähnliche Steuerelemente für VIS-2.

### Raumübersicht

![Heizungs-Raumübersicht](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingRoomsOverview.png)

Zeigt eine Übersicht der konfigurierten Heizungsräume und ihrer aktuellen Werte an.

### Heizzeitplan

![Heizungs-Zeitplan](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-heatingtimeschedule.png)

Stellt einen visuellen Wochenplan zum Konfigurieren von Heizperioden und Aktivzeiten bereit.

### Allgemeine Parameter

![Allgemeine Heizungsparameter](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingGeneralParams.png)

Zeigt die allgemeinen HeatingControl-Parameter an und steuert sie, zum Beispiel Anwesenheit, Urlaub, Gäste, Feiertagsmodus und Kaminmodus.

### Zimmer

![Heizungsraum](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingRoom.png)

Zeigt die Solltemperatur und den Heizstatus eines Raums an. Das Widget kann außerdem die Ventilposition und den Batteriestatus anzeigen.

### Raumprofil-Parameter

![Heizungs-Raumprofil-Parameter](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingRoomProfileParams.png)

Zeigt die Profilparameter für einen einzelnen Heizungsraum an und ermöglicht deren Bearbeitung.

### Fensterstatusübersicht

![Übersicht des Fensterstatus der Heizung](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-HeatingWindowStatusOverview.png)

Bietet eine Übersicht über geöffnete und geschlossene Fenster, die zum konfigurierten Heizungssystem gehören.

### Raumauswahl

![Raumauswahl](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-RoomSelector.png)

Stellt eine kompakte Raumauswahl für HeatingControl bereit. Die verfügbaren Räume und der ausgewählte Raum werden aus konfigurierten Datenpunkten gelesen und in diese geschrieben.

## Benachrichtigungs-Widget

### Informiere meinen Vermieter

![Widget "Informiere meinen Vermieter"](../../../en/adapterref/iobroker.vis-2-widgets-weather-and-heating/src-widgets/public/img/vis-widget-InformMyLandlord.png)

Sendet eine priorisierte Nachricht über E-Mail, Telegram, WhatsApp CallMeBot, Signal CallMeBot oder Pushbullet. Konfigurieren Sie die passende Adapter-Instanz und den Empfänger in den Adapter-Einstellungen. Pushbullet bestätigt nur die Übermittlung an den Adapter, nicht die Zustellung an den Empfänger.

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 1.7.0 (2026-12-25)
* (copilot) #298: Y-axis lines and gridlines are configurable, zero-precipitation values remain visible, and the legend can be hidden.
* (copilot) #299: Added Brightsky support to the weather chart and day widget with automatic forecast OID mapping.

### 1.6.1 (2026-12-23)
* (@GermanBluefox) Migrated to React 19 and vis-2@2.20.x (vis-2 >= 2.20.0 is required now)
* (@GermanBluefox) Adapted MUI Grid of WeatherDay and HeatingTimeSchedule widgets to MUI v9 (`size`, `sx`)
* (René) new widget Room Selector added
* (René) dependencies updated
* (René) bug fix testing

### 1.5.0 (2026-09-13)
* (René) new widget "inform landloard" added, to send messages to landlord
* (René) dependencies updated

### 1.4.3 (2026-07-05)
* (René) dependencies updated

### 1.4.2 (2026-06-05)
* (René) see #264: decimal places for temperature values can now be configured in weather day widget 
* (René) decimal places for Y axis can now be configured in SourceAnalytics bar graph widget 
* (René) #263: bug fix to switch color for datepicker in dark mode

## License
The MIT License (MIT)

Copyright (c) 2024-2026  rg-engineering <info@rg-engineering.eu>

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