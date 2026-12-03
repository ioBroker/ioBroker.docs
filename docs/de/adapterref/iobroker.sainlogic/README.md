---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sainlogic/README.md
title: ioBroker.sainlogic
hash: v61r9Vy25WFPOpx/CyWdHviNcp68vPrM4/vFn3eFH2I=
---
![Logo](../../../en/adapterref/iobroker.sainlogic/admin/sainlogic.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.sainlogic.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sainlogic.svg)
![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/sainlogic-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/sainlogic-stable.svg)
![Bekannte Sicherheitslücken](https://snyk.io/test/github/phifogg/ioBroker.sainlogic/badge.svg)
![Testen und Release](https://github.com/phifogg/ioBroker.sainlogic/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.sainlogic

## sainlogic-Adapter für ioBroker

Liest Daten von einer Wetterstation auf Basis von sainlogic aus

## Unterstützte Geräte

Grundsätzlich funktioniert jedes Gerät mit sainlogic-Hardware, dessen Firmware sich üblicherweise als 'EasyWeather Vx.x.x' meldet.

Bekannte funktionierende Geräte:

1. ELV WS980Wifi
2. Eurochron EFWS2900 (nur Listener-Modus)
3. Froggit WH400SE
4. Froggit DP1500 (nur Ecowitt-Protokoll)
5. Sainlogic WS3500 (nur Listener-Modus)
6. WH51 Feuchtigkeitssensor
7. Ecowitt GW1000
8. Froggit WH3000SE (nur Listener-Modus)
9. Ecowitt WS3900A (Listener-Modus, Ecowitt-Protokoll)

## Verwendung

Der Adapter unterstützt zwei Modi, um die Daten Ihrer Wetterstation anzuzeigen:

- **Listener-Modus**: Die Wetterstation sendet ihre Daten an den Adapter (WeatherUnderground- oder Ecowitt-Protokoll).
- **Scheduler-Modus**: Der Adapter fragt die Daten in einem festen Intervall von der Wetterstation ab (binäres WS980-Protokoll).

Beide Modi können gleichzeitig aktiv sein.

Im Listener-Modus unterstützt der Adapter zusätzlich Sensoren, die Ihre Wetterstation liefert, z. B. zusätzliche Temperatur-/Feuchtigkeitskanäle, Bodenfeuchte und Boden-EC (WH51, WH52), Leckageerkennung, Blitzsensoren, PM2.5/CO2-Sensoren und Regenmesser. Nummerierte Kanäle (z. B. `temp1` - `temp8`) werden als separate Kanäle angelegt. Falls Sie einen weiteren Zusatzsensor besitzen, erstellen Sie bitte ein GitHub-Issue und posten Sie Ihren Datenstring, da dies hilft, die Funktionalität zu erweitern.

### Listener-Modus:

Mit den neuesten Firmware-Versionen unterstützt die Wetterstation das Senden von Daten an einen benutzerdefinierten Server. Der Adapter agiert als solcher Server. Die Einrichtung erfolgt in zwei Schritten:

#### Wetterstation konfigurieren

Verwenden Sie die App 'WS View' auf Ihrem Mobilgerät, um die Wetterstation zu konfigurieren. Nehmen Sie folgende Einstellungen für die benutzerdefinierten Server-Einstellungen vor:

- Server: IP-Adresse/Host Ihres ioBroker-Servers
- Pfad: beliebig, merken Sie sich ihn nur für die Adapter-Konfiguration _Hinweis:_ Bei einigen Stationen hat sich bewährt, am Ende des Pfads ein Fragezeichen anzufügen. Andere funktionieren ohne. Am besten probieren Sie beides aus.
- Port: beliebige Zahl zwischen 1024 und 65000 (Standard ist 45000), muss auf Ihrem ioBroker-System eindeutig und frei sein
- Station-ID: wird nicht verwendet _Hinweis:_ Manche Stationen erfordern dennoch einen beliebigen Wert.
- Station-Schlüssel: wird nicht verwendet _Hinweis:_ Manche Stationen erfordern dennoch einen beliebigen Wert.
- Protokolltyp: WeatherUnderground oder Ecowitt (muss mit dem im Adapter ausgewählten Protokoll übereinstimmen)
- Upload-Intervall: beliebiger Wert, den Ihre Wetterstation unterstützt

Das Ecowitt-Protokoll liefert in der Regel mehr Felder (z. B. Batteriezustände, zusätzliche Sensoren) als WeatherUnderground. Manche Stationen senden Daten nur mit einem der beiden Protokolle, siehe [Stationsspezifische Informationen](#station-specific-infos).

#### Listener konfigurieren

Wählen Sie in der Instanzkonfiguration den Tab 'Listener' und nehmen Sie folgende Einstellungen vor:

- Aktiv: true
- IP: Wählen Sie die IP-Adresse Ihres ioBroker-Systems, mit der sich die Wetterstation verbinden kann (Standard ist 0.0.0.0, um alle IPs zuzulassen). Dies ist vor allem relevant, wenn Sie mehrere Netzwerke haben; ansonsten genügt der Standard.
- Port: Geben Sie denselben Port ein wie in der App WS View
- Pfad: Geben Sie denselben Pfad ein wie in der App WS View
- Protokoll: Wunderground oder Ecowitt, wie in der App WS View
- Weiterleitungs-URL: Wenn Sie die empfangenen Daten an einen anderen Empfänger weiterleiten möchten, können Sie eine zusätzliche Adresse angeben. Z. B. können Sie Daten im WU-Format empfangen und diese dennoch an WeatherUnderground weiterleiten wollen.

_Hinweis_: Die Weiterleitungs-URL muss mit einem abschließenden Fragezeichen (?) enden. Beispiel: <https://weatherstation.wunderground.com/weatherstation/updateweatherstation.php>?

Speichern. Der Listener wird gestartet und wartet auf eingehende Verbindungen. Je nach Intervall sollten Sie im Log eine Meldung ' Listener received update: ...' mit den Daten sehen.

### Scheduler-Modus:

Wenn Ihre Wetterstation das Abrufen von Daten unterstützt, können Sie den Scheduler entsprechend konfigurieren. Das verwendete Protokoll basiert auf der [WS980-Dokumentation](https://github.com/RrPt/WS980).

#### Scheduler konfigurieren

Wählen Sie in der Instanzkonfiguration den Tab 'Scheduler' und nehmen Sie folgende Einstellungen vor:

- Aktiv: true
- IP: Wählen Sie die IP-Adresse Ihrer Wetterstation. Stellen Sie sicher, dass die IP-Adresse fest vergeben ist und sich nicht ändert.
- Port: Geben Sie den Port ein, mit dem verbunden werden soll (Standard ist 45000)
- Intervall: Geben Sie ein Intervall in Sekunden ein (empfohlen werden mindestens 10 Sekunden, um System und Netzwerk nicht zu überlasten)
- Get ... : Wählen Sie, welche Daten abgefragt werden sollen (Firmware, aktuelle Werte, Max-/Min-Werte, tägliche Max-/Min-Werte)

Speichern.

Der Scheduler startet und verbindet sich nach dem ersten Intervall mit der Wetterstation. Im Log sollten Sie eine Meldung wie 'Scheduler pulling for new data' sehen. Wenn Sie den Log-Modus auf debug setzen, sehen Sie außerdem die empfangenen Datenstrings.

Werte, die die Station als "kein Wert" meldet (alle Bits gesetzt, z. B. `0xffff`), werden verworfen (im Debug-Log sichtbar). Werte außerhalb eines plausiblen Bereichs werden verworfen und als Warnung protokolliert.

### Gateway (WFC01-Bewässerungstimer)

Wenn Sie ein Ecowitt-Gateway mit WFC01-Bewässerungstimern verwenden, geben Sie die IP-Adresse des Gateways als 'Gateway IP Address' im Tab 'Scheduler' ein. Das Gateway wird im Scheduler-Intervall abgefragt, daher muss der Scheduler aktiviert sein. Jedes Gerät wird als Kanal `gateway.<device id>` mit seinem Status sowie den Werten für Durchfluss und Wasserverbrauch angelegt. Die Datenpunkte sind schreibgeschützt.

### Einheiten

Im Tab 'Unit Settings' können Sie die Anzeigeeinheit für Regen (mm, in), Temperatur (°C, °F), Luftdruck (hPa, inHg, mmHg), Windgeschwindigkeit (km/h, mph, m/s, knots, fpm) und Sonnenstrahlung (lx, W/m²) auswählen. Bestehende Datenpunkte und ihre aktuellen Werte werden umgerechnet, wenn die Einheit geändert wird.

## Stationsspezifische Informationen

### Froggit DP1500

Offenbar sendet diese Station keine Daten, wenn WeatherUnderground als Protokoll gewählt ist. Mit Ecowitt funktioniert sie korrekt.

### Eurochron EFWS2900

Die Station antwortet nicht auf Scheduler-Befehle, daher wird nur der Listener-Modus unterstützt.

### Sainlogic WS3500

Die Station antwortet nicht auf Scheduler-Befehle, daher wird nur der Listener-Modus unterstützt.

## Credits

Danksagung geht an: lemuba, StrathCole, Glasfaser, Latzi: für das unermüdliche Testen meiner Fehler :) Lisa für den [Code zur Umrechnung von Windgraden in eine Himmelsrichtung](https://www.programmieraufgaben.ch/aufgabe/windrichtung-bestimmen/ibbn2e7d)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.6.0 (2026-11-30)
- Updated binary-parser to 3.0.0; Node.js 22.12 or newer is required now
- Listener: values the station reports as -9999 for sensors that are not connected are discarded instead of producing warnings on every update (#171)

### 1.5.0 (2026-11-28)
- Fixed values being rejected as out of range when a non-default display unit is used (e.g. temperatures above 80 °F, wind speeds above 1000 fpm). Limits are now converted to the display unit and updated on existing datapoints, also when the unit setting is changed
- Scheduler: values the station reports as "no value" (e.g. UV raw 0xffff) are discarded
- Tightened plausibility limits for UV raw and solar radiation, added limits for 24h rain, yearly piezo rain, total rain and VPD
- New datapoints are created with the configured display unit right away
- mmHg can now be selected as pressure unit; inHg is shown with 2 decimals
- Fixed names of event and hourly rain datapoints
- Removed the unused UV unit setting
- Type checking (tsc) is now part of CI

### 1.4.0 (2026-11-28)
- #379 Added WS3900A Ecowitt listener fields: rain of the last 24h (last24hrain), VPD, console battery voltage, heap and interval
- Added heat index (heatindex) to current and max values in scheduler mode
- Fixed missing scheduler values: time of daily max UV index (uvi_time) and daily min relative pressure
- Fixed rain display in inches: values are now shown with 2 decimals; small amounts were previously rounded to 0
- Fixed swapped units of the water leak distance (depth_ch, now mm) and the leak sensor battery (ldsbatt, now V). Existing datapoints are corrected automatically
- water_action (WFC01 gateway) is now read-only: writing was never implemented and had no effect. Existing datapoints are switched to read-only automatically
- Temperature unit changes are now also applied to numbered channels (e.g. temp1 - temp8)
- Listener: ignores invalid forward URLs instead of failing, no longer forwards internal fields, limits request size to 1 MB and shuts down cleanly
- Scheduler: handles responses split over several TCP packets, adds a 10 s connection timeout and no longer queries a gateway when no gateway address is set
- Improved stability: fewer database lookups per update, no more errors for unknown fields, failed gateway requests are logged instead of crashing
- Updated dependencies

### 1.3.0 (2026-11-10)
- #331 Added WH51 raw soil moisture AD values (soilad1 - soilad16)
- #319 Added WH52 / DP110 soil sensor (moisture, temperature, EC, AD values, battery)
- Added WN20 rain gauge battery voltage (wn20batt)
- Fixed channel numbers 10 and higher being mapped to the wrong channel (e.g. soilmoisture12 overwrote channel 2)
- Restored automated npm deploy via trusted publishing
- Updated @iobroker/testing to 6.3.1

### 1.2.12 (2026-11-02)
- #374 Change type if info
- Dependabot updates

## License

MIT License

Copyright (c) 2025-2026 Fogg <foggch@gmail.com>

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