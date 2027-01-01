---
chapters: {"pages":{"en/adapterref/iobroker.sainlogic/README.md":{"title":{"en":"ioBroker.sainlogic"},"content":"en/adapterref/iobroker.sainlogic/README.md"},"en/adapterref/iobroker.sainlogic/docs/en/README.md":{"title":{"en":"Guide: Fields and Cleanup"},"content":"en/adapterref/iobroker.sainlogic/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sainlogic/README.md
title: ioBroker.sainlogic
hash: tBjk01u4ub7uw42hXGnrv36pIfmfjbMaVpN6fLz7VcU=
---
![Logo](../../../en/adapterref/iobroker.sainlogic/admin/sainlogic.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.sainlogic.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sainlogic.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/sainlogic-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/sainlogic-stable.svg)
![Bekannte Schwachstellen](https://snyk.io/test/github/phifogg/ioBroker.sainlogic/badge.svg)
![Testen und Veröffentlichen](https://github.com/phifogg/ioBroker.sainlogic/actions/workflows/test-and-release.yml/badge.svg)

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
- IP: Wählen Sie die IP-Adresse Ihrer Wetterstation. Sie sollten sicherstellen, dass die IP-Adresse fest vergeben ist und sich nicht ändert (oder verwenden Sie die Schaltfläche „Wetterstation suchen“, siehe unten).
- Port: Geben Sie den Port ein, mit dem verbunden werden soll (Standard ist 45000)
- Intervall: Geben Sie ein Intervall in Sekunden ein (empfohlen werden mindestens 10 Sekunden, um System und Netzwerk nicht zu überlasten)
- Get ... : Wählen Sie, welche Daten abgefragt werden sollen (Firmware, aktuelle Werte, Max-/Min-Werte, tägliche Max-/Min-Werte)

Speichern.

#### Wetterstation suchen

Die Schaltfläche „Wetterstation suchen“ (die Instanz muss laufen) sucht auf zwei Wegen gleichzeitig nach Stationen, beide nur lesend:

- **Broadcast**: Ein UDP-Broadcast an Port 46000 (`CMD_BROADCAST`). Stationen, die dies unterstützen, antworten mit IP, Port, MAC-Adresse und Name (getestet mit EasyWeather V1.7.6). Broadcasts erreichen nur das Netzwerk des ioBroker-Hosts, und nicht jede Firmware antwortet darauf.
- **Scan**: Eine TCP-Verbindung zu jeder Adresse des Subnetzes auf dem konfigurierten Port, bei der die Firmware abgefragt wird. Dies funktioniert auch über Router hinweg. Auf diese Weise gefundene Stationen werden anschließend direkt (UDP-Port 46000) nach MAC-Adresse und Name gefragt.

Die Schaltfläche öffnet einen Dialog mit kurzen Anweisungen; die Suche startet mit der Schaltfläche „Scan“. Lassen Sie „Zu scannendes Subnetz“ leer, um die Netzwerke des ioBroker-Hosts zu scannen. Befindet sich die Station in einem anderen Netzwerk, geben Sie dieses ein, z. B. `192.168.1.0/24`. Mehrere Einträge, durch Kommas getrennt, sowie einzelne Adressen sind möglich, maximal 1024 Adressen. Eine Firewall zwischen den Netzwerken muss TCP zum Stationsport (45000) sowie UDP-Port 46000 in beide Richtungen für MAC-Adresse und Name erlauben.

Die gefundenen Stationen werden in einem Dialog mit IP-Adresse, Port, Firmware, MAC-Adresse und Name angezeigt. Wählen Sie eine aus und klicken Sie auf „Übernehmen“ (oder führen Sie einen Doppelklick aus), um IP-Adresse und Port einzutragen. Speichern Sie anschließend, um sie zu behalten.

Der Scheduler startet und verbindet sich nach dem ersten Intervall mit der Wetterstation. Im Log sollten Sie eine Meldung wie 'Scheduler pulling for new data' sehen. Wenn Sie den Log-Modus auf debug setzen, sehen Sie außerdem die empfangenen Datenstrings.

Werte, die die Station als "kein Wert" meldet (alle Bits gesetzt, z. B. `0xffff`), werden verworfen (im Debug-Log sichtbar). Werte außerhalb eines plausiblen Bereichs werden verworfen und als Warnung protokolliert.

### Gateway (WFC01-Bewässerungstimer)

Wenn Sie ein Ecowitt-Gateway mit WFC01-Bewässerungstimern verwenden, geben Sie die IP-Adresse des Gateways als 'Gateway IP Address' im Tab 'Scheduler' ein. Das Gateway wird im Scheduler-Intervall abgefragt, daher muss der Scheduler aktiviert sein. Jedes Gerät wird als Kanal `gateway.<device id>` mit seinem Status sowie den Werten für Durchfluss und Wasserverbrauch angelegt. Die Datenpunkte sind schreibgeschützt.

### Überwachung

Der Zustand `info.connection` ist `true`, solange alle aktiven Quellen Daten liefern: der Listener, die Wetterstation und das Gateway, das vom Scheduler abgefragt wird. Die Instanz wird im Admin nur dann grün angezeigt. Wenn eine Quelle für die im Tab 'Monitoring' eingestellte Zeit (standardmäßig 15 Minuten) keine Daten liefert, wechselt `info.connection` zu `false`, und eine Warnung mit dem Namen der Quelle wird einmalig protokolliert. Sobald wieder Daten eintreffen, wird auch dies protokolliert.

Wählen Sie eine Zeit, die länger ist als das Upload-Intervall Ihrer Station. Beim Scheduler werden mindestens drei Scheduler-Intervalle abgewartet. Bei 0 wird die Überwachung ausgeschaltet: `info.connection` bleibt dann nach den ersten Daten auf `true` stehen.

### Einheiten

Im Tab 'Unit Settings' können Sie die Anzeigeeinheit für Regen (mm, in), Temperatur (°C, °F), Luftdruck (hPa, inHg, mmHg), Windgeschwindigkeit (km/h, mph, m/s, knots, fpm) und Sonnenstrahlung (lx, W/m²) auswählen. Bestehende Datenpunkte und ihre aktuellen Werte werden umgerechnet, wenn die Einheit geändert wird.

### Regenerkennung

`weather.current.raining` ist `true`, solange die aktuelle Regenrate (`weather.current.rain` oder `weather.current.rain_piezo`) über dem Wert 'Raining above (mm/h)' im Tab 'Unit Settings' liegt, andernfalls `false`. Standardmäßig (0) zählt jeder Regen. Der Zustand wird bei jeder Regenrate aktualisiert, die die Station sendet; sind die Felder beider Regenraten deaktiviert, wird er nicht aktualisiert. Da er von der von der Station gemeldeten Rate abhängt, kann es nach den ersten Tropfen und nach dem Ende des Regens einige Zeit dauern, bis sich der Zustand ändert.

### Empfangene Felder

Der Adapter erfasst jedes Feld, das die Station (Listener, Scheduler und Gateway) sendet, im Zustand `info.fields` als JSON: Quelle (`wunderground`, `ecowitt`, `scheduler`, `gateway`), roher Schlüssel (z. B. `tempf`, `soilmoisture12`), zugeordneter Datenpunkt (`null`, wenn der Adapter das Feld noch nicht kennt), Zielzustände, letzter Wert sowie Zeitpunkt des ersten und letzten Empfangs. Stationsdaten für die Anmeldung (`ID`, `PASSWORD`, `PASSKEY`) werden ohne ihren Wert gespeichert. Der Zustand wird höchstens einmal pro Minute geschrieben.

Parameter des Upload-Protokolls (Wunderground `ID`, `PASSWORD`, `action`, `realtime`, `rtfreq`, Ecowitt `PASSKEY`) sind mit `protocolKey: true` markiert und werden in der Übersicht des Reiters 'Felder' nicht angezeigt. Andere unbekannte Felder werden einmalig auf Info-Ebene protokolliert. Wenn Ihre Station ein Feld sendet, das der Adapter noch nicht unterstützt, hängen Sie bitte den passenden Eintrag aus `info.fields` an ein Issue an.

### Feldeinstellungen

Eine Schritt-für-Schritt-Anleitung für die Reiter 'Felder' und 'Bereinigung' mit häufigen Aufgaben ist auf [Englisch](/#/docs/adapterref/iobroker.sainlogic/docs/en/README.md) und [Deutsch](https://github.com/phifogg/ioBroker.sainlogic/blob/master/docs/de/README.md) verfügbar. Auch die Reiter verlinken darauf.

Im Reiter 'Felder' (erfordert Admin 8 oder neuer) wählen Sie aus, welche Felder in Datenpunkte geschrieben werden:

- **Feldmodus**: 'Alle bekannten Felder erstellen' (Standard, wie in früheren Versionen) oder 'Nur unten aktivierte Felder'.
- **Kanalgruppen**: Schalten Sie alle aktuellen Werte (`weather.current`), Tageswerte (`weather.daily`) oder Sensor-Batterie- und Signalwerte (`weather.info`) gleichzeitig aus. Eine ausgeschaltete Gruppe hat Vorrang vor den Schaltern der einzelnen Felder. Max- und Min-Werte wählen Sie im Reiter 'Scheduler' aus.
- **Empfangene Felder**: Eine Übersicht aller Felder in `info.fields` (die Station wird nicht abgefragt), gruppiert nach Kanal, mit Suche und Filter. Jede Zeile hat einen Schalter, den Status unter den aktuellen Einstellungen (auch vor dem Speichern), den Stationsschlüssel, den Zielzustand, den aktuellen Wert und den Zeitpunkt des letzten Empfangs. Felder mit einem gespeicherten Schalter, die nicht mehr empfangen werden, sind ebenfalls aufgelistet.
- **Benutzerdefinierte Felder**: Felder, die der Adapter noch nicht kennt, können als benutzerdefinierte Felder aktiviert werden. Ein Dialog legt die Art (Temperatur °F, Regen in, Luftdruck inHg, Wind mph, Solar W/m², Luftfeuchtigkeit, Zahl mit Einheit, Text) und den Zieldatenpunkt fest. Die Werte werden wie bei den integrierten Feldern umgerechnet und in den Anzeigeeinheiten dargestellt. Standardmäßig ist der Zieldatenpunkt `weather.custom.<key>`, alternativ können Sie einen beliebigen Datenpunkt innerhalb der Instanz wählen, außerhalb der Kanäle der integrierten Felder.

Das Ausschalten eines Feldes stoppt nur die Aktualisierung. Vorhandene Datenpunkte bleiben erhalten, bis sie im Reiter 'Bereinigung' gelöscht werden.

### Bereinigung

Der Reiter 'Bereinigung' findet Datenpunkte, die der Adapter nicht mehr schreibt, und löscht sie nach Bestätigung:

- **Ausgeschaltet**: Die Kanalgruppe, das Feld oder das benutzerdefinierte Feld ist im Reiter 'Felder' ausgeschaltet, oder die Max-/Min-Werte werden vom Scheduler nicht abgefragt (Scheduler oder die passende Option 'Get … Values' ist ausgeschaltet).
- **Nicht aktualisiert / nie aktualisiert**: Seit mehr als 'Tage ohne Aktualisierung' (Standard 30) gibt es keinen neuen Wert.
- **Keine Felddefinition**: Datenpunkte von Feldern, die der Adapter nicht mehr unterstützt, z. B. der alte Datenpunkt eines benutzerdefinierten Feldes, dessen Zieldatenpunkt geändert wurde.

Die Suche verwendet die gespeicherten Einstellungen der laufenden Instanz. Die eigenen Datenpunkte des Adapters in `info` (z. B. `info.fields`) werden nie aufgelistet. Datenpunkte mit Einstellungen anderer Adapter (z. B. History, angezeigt in der Spalte 'Verwendet von') werden nicht automatisch ausgewählt. 'Ausgewählte Datenpunkte löschen' sucht erneut und löscht nur ausgewählte Datenpunkte, die noch veraltet sind. Beim Löschen eines Datenpunkts werden sein Wert und seine Einstellungen entfernt. Aufgezeichnete History-Daten und Skripte bleiben an die alte ID gebunden.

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
### **WORK IN PROGRESS**
- New state `weather.current.raining`: `true` while the rain rate is above a configurable value (tab 'Unit Settings', by default any rain) (#92)
- New monitoring: `info.connection` shows whether the station delivers data, and a warning is logged if no data arrives for a configurable time (tab 'Monitoring', 15 minutes by default) (#7)
- (@dfuhfggf33-web) Solar radiation keeps 2 decimals when converting between lx and W/m²: small values at dawn and dusk are no longer shown as 0, values in lx now have decimals (#281)

### 2.3.0 (2026-12-28)
- Fixed: the 10 minute average of the wind direction (`winddir_avg10m`, sent by Ecowitt gateways) overwrote the current wind direction and falsified `windheading`; it is stored in its own state `weather.current.winddir_avg10m` now (#291)
- New sensor WN38 (black globe thermometer): `weather.current.bgt`, `weather.current.wbgt` and `weather.info.bgtbatt` (#291)
- Fixed: all channels of the leaf wetness sensor WN35 were written to `weather.current.leafwetness`; each channel has its own state `weather.current.<n>.leafwetness` now, the old state is no longer updated for these sensors and is offered in the tab 'Cleanup'. New: battery `weather.info.<n>.leaf_batt` (#291)
- Fixed: `weather.info.wh57batt` is a battery level from 0 to 5, not a voltage (#291)

### 2.2.0 (2026-12-24)
- Tab 'Scheduler Settings': new button 'Search weather station' finds stations by UDP broadcast and by scanning a subnet, also in another network than ioBroker; select one in a dialog to fill in IP address and port (#26)

### 2.1.0 (2026-12-09)
- Tab 'Fields': new overview of all received fields with a switch, status, target state and live value, grouped by channel, with search and filter; the status follows the settings of the tab before saving. It replaces the field table and the button 'Load received fields'; fields that are not received any more but have a switch setting are listed, too. Saved switches are kept
- Unknown keys are stored as custom fields directly in the overview: switch them on, kind and unit in a dialog; the tab 'Custom fields' and its button 'Load unknown fields' are removed, saved custom fields are kept. The link to report a new field is in the tab 'Fields' now
- Custom fields can be written to a target state of your choice inside the instance (not in the channels of the built-in fields); the old state stays and is offered in the tab 'Cleanup'
- Guide (`docs/`) updated for the overview and custom fields, new screenshots
- Requires admin 8 or newer (the overview is a React component)

### 2.0.1 (2026-12-09)
- Tab 'Cleanup': the buttons 'Select all' and 'Deselect all' take the full width on very small screens (repochecker W5508)

### 2.0.0 (2026-12-06)
- New tab 'Fields': choose which fields are written (all known fields or only fields enabled in a table), switch off whole channel groups and load the received fields into the table
- New tab 'Custom fields': fields the adapter does not know yet can be written to own states in `weather.custom`, with a kind (temperature °F, rain in, pressure inHg, wind mph, solar W/m², humidity, number with unit, text) that follows the display units like the built-in fields; units for numbers can be picked from the units of the built-in fields or entered freely
- New tab 'Cleanup': find and delete states that are switched off, outdated or no longer defined and were not updated for a given number of days; buttons to select or deselect all states of the list
- New state `info.fields` lists every field received from the station, including fields the adapter does not support yet, with a suggestion how to store them
- Guide for the tabs 'Fields', 'Custom fields' and 'Cleanup' in English and German (`docs/`), linked from the admin; issue form for reporting new fields, linked from the tab 'Custom fields'
- Admin settings are translated into all languages; unused translation keys of the old admin page removed
- Particulate matter states (`pm25_co2`, `pm10_co2`, `pm25_24h_co2`, `pm10_24h_co2`) use the unit `µg/m³` instead of `ug/m3`; existing states are updated with their next value
- Wunderground protocol: the station time (`dateutc`) is now written to `info.dateutc` like for Ecowitt
- Display unit mph now uses the exact factor 1.60934 like the listener conversion
- (@GermanBluefox) The used listener port is reported to js-controller 8, which warns when a port is used twice
- Removed the unmaintained `expr-eval` dependency (security alerts without a fix); unit conversions are plain functions now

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