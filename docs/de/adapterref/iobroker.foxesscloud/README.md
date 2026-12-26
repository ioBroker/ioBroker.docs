---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.foxesscloud/README.md
title: ioBroker-Adapter für FoxESS Cloud
hash: G3NNItEiSJqZdbc1/wvlknEUcd7q3sJdjcj8E5JnWq4=
---
![Logo](../../../en/adapterref/iobroker.foxesscloud/admin/foxesscloud-logo.png)

![Anzahl der Installationen](https://iobroker.live/badges/foxesscloud-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/foxesscloud-stable.svg)
![NPM-Version](https://nodei.co/npm/iobroker.foxesscloud.svg?style=shields&data=v,u,d&color=orange)
![Downloads](https://img.shields.io/npm/dm/iobroker.foxesscloud.svg)
![COMMUNITY](https://img.shields.io/badge/community%20-ioBroker%20|%20forum-blue.svg)
![MAINTAINER](https://img.shields.io/badge/maintainer-skvarel%20@%20inventwo-yellowgreen.svg)
![KI](https://img.shields.io/badge/ai%20assisted-cursor-blue.svg)
![PayPal-Spende](https://img.shields.io/badge/paypal-donate%20|%20spenden-green.svg)

# ioBroker-Adapter für FoxESS Cloud

---

## Was dieser Adapter bewirkt

Ruft Daten von der FoxESS Cloud API für Solarwechselrichter (z. B. für Enpal-Systeme) ab und stellt ioBroker-Zustände für die Hausautomation bereit:

- Überwachung der Solarstromproduktion
- Akkuladestand (SoC) verfolgen
- Netzverbrauch und Einspeiseleistung analysieren
- Automatisierung basierend auf der Stromerzeugung
- Visualisieren Sie Energieflüsse in ioBroker-Dashboards

## Merkmale

### Leistungswerte

- ** `pvPower` **: Aktuelle PV-Erzeugungsleistung (kW)
- ** `pv1Power` … `pv24Power` **: Einzelne PV-String-Leistungen (kW) - nur Strings, die am Gerät vorhanden sind, werden automatisch angelegt
- ** `generationPower` **: Gesamte Erzeugungs-/Ausgangsleistung (kW)
- ** `load` **: Aktuelle Last-/Verbrauchsleistung (kW)
- ** `gridConsumption` **: Aus dem Netz bezogene Leistung (kW)
- ** `feedinPower` **: In das Netz eingespeiste Leistung (kW)

### Batterie

- ** `soc` **: Ladezustand der Batterie (%)
- ** `batCharge` **: Ladeleistung der Batterie (kW)
- ** `batDischarge` **: Entladeleistung der Batterie (kW)
- ** `batTemperature` **: Batterietemperatur (°C) - wird automatisch angelegt, wenn das Gerät einen Wert meldet

### Temperatur & Status

- ** `invTemperature` **: Interne Temperatur des Wechselrichters (°C) - wird automatisch angelegt, wenn das Gerät einen Wert meldet; warnt im Log bei ≥ 65 °C und ≥ 80 °C
- ** `runningState` **: Aktueller Betriebszustand des Wechselrichters (String)

### Verbindungsstatus

- ** `info.connection` **: Verbindungsstatus

### Energieberichterstattung (optional)

Wenn diese Option im Tab _„Berichterstellung“_ aktiviert ist, leitet der Adapter die Periodensummen aus den von der API zurückgegebenen kumulierten Werten über die gesamte Lebensdauer ab:

- ** `report.day.*` **: Heutige Erzeugung, Einspeisung, Netzbezug, PV-Energie, Batterieladung/-entladung und Lastverbrauch (kWh)
- ** `report.week.*` **: Summen dieser Woche (kWh)
- ** `report.month.*` **: Summen dieses Monats (kWh)
- ** `report.year.*` **: Summen dieses Jahres (kWh)

### PV-Leistungs-JSON-Statistiken (optional)

Wenn diese Funktion auf der Registerkarte _„Statistiken“_ aktiviert ist, erfasst der Adapter die akkumulierte PV-Energie und veröffentlicht JSON-Tabellen zur Verwendung in VIS-Dashboards – siehe [PV Power JSON Statistics für VIS-Dashboards](#pv-power-json-statistics-for-vis-dashboards) weiter unten.

### API-Ratenbegrenzung (Open API)

Die [FoxESS Open API](https://www.foxesscloud.com/public/i18n/en/OpenApiDocument.html) erlaubt **1440 Aufrufe pro Tag und API-Schlüssel** (nicht pro Adapterinstanz). Die Nutzung in der FoxESS **-App** oder **im Webportal** wird nicht auf dieses Open-API-Kontingent angerechnet.

| Aufstellen                                         | API-Aufrufe pro Tag (24 Stunden)                            |
| -------------------------------------------------- | ----------------------------------------------------------- |
| 1 Instanz im 60-Sekunden-Intervall                 | 1440 (volle Quote)                                          |
| 2 Instanzen à 60 Sekunden (gleicher API-Schlüssel) | \~2880 → Grenzwert wird oft nach \~12 Stunden überschritten |
| 1 Instanz im Intervall von 120 Sekunden            | 720                                                         |

Bei dem empfohlenen Intervall **von 60 Sekunden** verbraucht eine einzelne Instanz das gesamte Tageskontingent (1440 Minuten = 24 Stunden).

**Wichtig:** Alle Open-API-Clients, die denselben API-Schlüssel verwenden, teilen sich ein Kontingent – beispielsweise mehrere ioBroker-Instanzen, Home-Assistant-Integrationen oder Skripte. Eine Überschreitung des Limits kann zu zeitweiligen API-Fehlern führen (z. B. …). `40400`, `40402` FoxCloud OpenPlatform erlaubt nur **einen aktiven API-Schlüssel pro Konto** , sodass mehrere Clients mit demselben Schlüssel dieses eine Kontingent teilen.

Für zusätzliche Wechselrichter erstellen Sie pro Gerät eine Adapterinstanz (eine Seriennummer pro Instanz) und planen Sie das Abfrageintervall entsprechend, damit das gemeinsame Kontingent nicht überschritten wird.

## Datenpunkte

Der Adapter erzeugt die folgenden Datenpunkte:

### Echtzeit-Stromversorgung (wird ständig neu erzeugt)

- `foxesscloud.0.pvPower` - PV-Leistung (kW)
- `foxesscloud.0.generationPower` - Erzeugungsleistung/Ausgangsleistung (kW)
- `foxesscloud.0.soc` - Ladezustand der Batterie (%)
- `foxesscloud.0.load` - Lastleistung (kW)
- `foxesscloud.0.gridConsumption` - Netzverbrauch/Netzimport (kW)
- `foxesscloud.0.feedinPower` - Einspeise-/Ausspeiseleistung (kW)
- `foxesscloud.0.batCharge` - Batterieladeleistung (kW)
- `foxesscloud.0.batDischarge` - Batterieentladeleistung (kW)
- `foxesscloud.0.runningState` - Wechselrichter-Betriebszustand
- `foxesscloud.0.info.connection` - Verbindungsstatus

### Dynamisch (wird beim ersten Wert ungleich null erstellt)

- `foxesscloud.0.pv1Power` …`foxesscloud.0.pv24Power` - PV-String 1–24 Leistung (kW)
- `foxesscloud.0.invTemperature` - Interne Temperatur des Wechselrichters (°C)
- `foxesscloud.0.batTemperature` - Batterietemperatur (°C)

### Energieberichterstattung (sofern im Reiter _„Berichterstattung_ “ aktiviert)

Für jede Periode `day`, `week`, `month` und `year` (angezeigt für `day`):

- `foxesscloud.0.report.day.generation` - Wechselrichterausgang (AC) heute (kWh)
- `foxesscloud.0.report.day.feedin` - Heutige Einspeiseenergie (kWh)
- `foxesscloud.0.report.day.gridConsumption` - Heutiger Netzbezug (kWh)
- `foxesscloud.0.report.day.pvEnergy` - PV-Energie heute inkl. Batterieladung (kWh, wird angelegt, wenn vom Gerät gemeldet)
- `foxesscloud.0.report.day.batCharge` - Batterieladeenergie heute (kWh, wird angelegt, wenn vom Gerät gemeldet)
- `foxesscloud.0.report.day.batDischarge` - Batterieentladeenergie heute (kWh, wird angelegt, wenn vom Gerät gemeldet)
- `foxesscloud.0.report.day.load` - Lastverbrauch heute (kWh, wird angelegt, wenn vom Gerät gemeldet)

Details finden Sie unter [Energy Reporting](#energy-reporting).

### PV-Leistungs-JSON-Statistiken (falls auf der Registerkarte _„Statistiken_ “ aktiviert)

- `foxesscloud.0.pvPowerJSON.daily` - Tägliche Energiestatistik (JSON-Format) - aktuelle Woche von Montag bis Sonntag
- `foxesscloud.0.pvPowerJSON.weekly` - Wöchentliche Energiestatistik (JSON-Format) - alle Wochen des aktuellen Monats
- `foxesscloud.0.pvPowerJSON.monthly` - Monatliche Energiestatistik (JSON-Format) - alle 12 Monate des laufenden Jahres

## Installation

1. Installieren Sie den Adapter über die ioBroker-Administrationsoberfläche.
2. Erstellen Sie eine neue Instanz
3. Konfigurieren Sie die Registerkarte **„Allgemein“** :
   - **API-Token** : Ihr API-Schlüssel von der [FoxCloud OpenPlatform](https://developer-eu.foxesscloud.com/)
   - **Seriennummer (SN)** : Die Seriennummer Ihres Wechselrichters
   - **Aktualisierungsintervall** : Datenaktualisierungsintervall in Sekunden (Standard: 60, Minimum: 60)
4. Optional können Sie die Registerkarte **„Statistiken“** konfigurieren:
   - **PV-Leistungs-JSON-Generierung aktivieren** : JSON-Tabellengenerierung für VIS-Widgets aktivieren
   - **Tagesstatistik** : Generiert tägliche Energiedaten für die laufende Woche (Montag-Sonntag)
   - **Wöchentliche Statistiken** : Generiert wöchentliche Energiedaten für alle Wochen des aktuellen Monats.
   - **Monatliche Statistiken** : Generiert monatliche Energiedaten für alle 12 Monate des laufenden Jahres
   - **Preis pro kWh** : Optional – Geben Sie Ihren Strompreis pro kWh für die Kostenberechnung in den JSON-Tabellen ein.
   - **Täglicher/wöchentlicher/monatlicher Startwert** : Optionale anfängliche kWh-Werte für die Betriebsperioden, falls der Adapter erst nach Produktionsbeginn aktiviert wird.
5. Optional können Sie die Registerkarte **„Berichterstellung“** konfigurieren:
   - **Energieberichterstattung aktivieren** : Periodenbasierte Energieberichterstattung aktivieren (Tag / Woche / Monat / Jahr)
6. Speichern und Instanz starten

### So erhalten Sie Ihre API-Zugangsdaten

Die Generierung von API-Schlüsseln wurde auf die **FoxCloud OpenPlatform** verlagert. Der alte Pfad im FoxESS Cloud-Portal ( **Profil → API-Verwaltung** ) leitet lediglich dorthin weiter und erstellt keine Schlüssel mehr.

1. Öffnen Sie die [FoxCloud OpenPlatform](https://developer-eu.foxesscloud.com/) und melden Sie sich mit Ihrem FoxESS-Konto an.
2. Öffnen Sie in der Seitenleiste **die API-Schlüssel.**
3. Klicken Sie auf **„+ Schlüssel generieren“** (falls Sie noch keinen aktiven Schlüssel besitzen) und verwenden Sie anschließend **die Funktion „Kopieren** “, um den Schlüssel zu kopieren.
4. Finden Sie die Seriennummer Ihres Wechselrichters in der FoxESS Cloud-Geräteliste (oder App).

Hinweis: FoxCloud OpenPlatform erlaubt nur **einen aktiven API-Schlüssel pro Konto** . Bestehende Schlüssel bleiben gültig.

## PV-Leistungs-JSON-Statistiken für VIS-Dashboards

Wenn diese Option in der Konfiguration aktiviert ist, generiert der Adapter JSON-Tabellen mit Energiestatistiken, die in ioBroker VIS mithilfe von Widgets wie dem **inventwo JSON Widget** angezeigt werden können.

### JSON-Format

Die JSON-Tabellen enthalten Energiedaten mit folgender Struktur:

```json
[
	{ "date": "Monday", "value": "1.904", "price": "0.58" },
	{ "date": "Tuesday", "value": "4.653", "price": "1.42" },
	{ "date": "Wednesday", "value": "0.417", "price": "0.13" },
	{ "date": "Thursday", "value": "0", "price": "0" },
	{ "date": "Friday", "value": "0", "price": "0" },
	{ "date": "Saturday", "value": "0", "price": "0" },
	{ "date": "Sunday", "value": "0", "price": "0" },
	{ "date": "Total", "value": "6.843", "price": "2.09" }
]
```

- **Datum** : Wochentag (lokalisiert), Kalenderwoche (KW XX) oder Monatsname
- **Wert** : Erzeugte Energie in kWh (3 Dezimalstellen)
- **Preis** : Kosten in € (nur wenn ein Preis pro kWh konfiguriert ist, 2 Dezimalstellen)

### Datenerfassung

- **Täglich** : Zeigt die aktuelle Kalenderwoche von Montag bis Sonntag an und aktualisiert den aktuellen Tag live.
- **Wöchentlich** : Sammelt wöchentliche Daten (Montag bis Sonntag), zeigt alle Wochen des aktuellen Monats an und beinhaltet die laufende Woche.
- **Monatlich** : Sammelt monatliche Daten (1. bis letzter Tag), zeigt alle 12 Monate des aktuellen Jahres an und schließt den laufenden Monat mit ein.

Wird der Adapter im laufenden Produktivbetrieb aktiviert, können optionale Startwerte für den aktuellen Tag, die aktuelle Woche und den aktuellen Monat konfiguriert werden. Diese Werte werden einmalig zu Beginn des jeweiligen Laufzeitraums hinzugefügt.

Die Sprache der Datumsbezeichnungen (Tag-/Wochen-/Monatsnamen) passt sich automatisch an die Sprache Ihres ioBroker-Systems an:

- **Deutsch** (de): Montag, Dienstag, Januar, Februar usw.
- **Englisch** (en): Montag, Dienstag, Januar, Februar usw.

### Verwendung mit VIS

1. PV-Leistungs-JSON-Generierung in der Adapterkonfiguration aktivieren
2. Fügen Sie Ihrem VIS-Dashboard ein JSON-Widget hinzu.
3. Binden Sie das Widget an einen dieser Zustände:
   - `foxesscloud.0.pvPowerJSON.daily` für tägliche Statistiken
   - `foxesscloud.0.pvPowerJSON.weekly` für wöchentliche Statistiken
   - `foxesscloud.0.pvPowerJSON.monthly` für monatliche Statistiken
4. Konfigurieren Sie das Widget so, dass die Energie-/Preisdaten tabellarisch angezeigt werden.

## Energieberichterstattung

Wenn _die Energieberichterstattung_ im Tab **„Berichterstattung“** aktiviert ist, ermittelt der Adapter die Periodensummen (Tag/Woche/Monat/Jahr) aus den kumulierten Werten über die gesamte Lebensdauer, die von der FoxESS Cloud API zurückgegeben werden. Es sind keine zusätzlichen API-Aufrufe erforderlich – die Werte werden in die reguläre Echtzeitabfrage integriert.

### So funktioniert es

Bei jeder Abfrage liest der Adapter die folgenden lebenslangen Werte aus der API:

| API-Variable           | Zustand melden    | Beschreibung                                                                                  |
| ---------------------- | ----------------- | --------------------------------------------------------------------------------------------- |
| `generation`           | `generation`      | Vom Wechselrichter abgegebene Energie (AC-Ausgang) seit der Installation                      |
| `feedin`               | `feedin`          | Seit der Installation in das Netz eingespeiste Energie                                        |
| `gridConsumption`      | `gridConsumption` | Seit der Installation aus dem Netz bezogene Energie                                           |
| `PVEnergyTotal`        | `pvEnergy`        | Gesamte erzeugte PV-Energie, **einschließlich der PV-Energie, die die Batterie über DC lädt** |
| `chargeEnergyToTal`    | `batCharge`       | In die Batterie geladene Energie                                                              |
| `dischargeEnergyToTal` | `batDischarge`    | Aus der Batterie entladene Energie                                                            |
| `loads`                | `load`            | Von den Verbrauchern (Hausverbrauch) aufgenommene Energie                                     |

Die letzten vier Zustände (`pvEnergy`, `batCharge`, `batDischarge`, `load`) werden nur angelegt, wenn Ihr Gerät den entsprechenden Wert meldet (zum Beispiel fehlen Batteriewerte bei Wechselrichtern ohne Batterie).

> **Hinweis:** Bei Hybrid-Wechselrichtern mit Batterie ist `generation` niedriger als die in der FoxESS-App angezeigte PV-Erzeugung, weil PV-Energie, die die Batterie direkt (DC) lädt, nicht Teil des AC-Ausgangs des Wechselrichters ist. Verwenden Sie `pvEnergy`, wenn Sie denselben Wert wie in der FoxESS-App erhalten möchten.

Zu Beginn jedes Zeitraums (neuer Tag / neue ISO-Woche / neuer Kalendermonat / neues Jahr) werden die aktuellen Lebensdauerwerte als Basiswert gespeichert. Der gemeldete Statuswert ist immer `current lifetime value − baseline` Die

Die Basiswerte werden in `report._baselines` gespeichert, damit sie Neustarts des Adapters überdauern. Bei einer Variable, die zum ersten Mal gemeldet wird (zum Beispiel nach einem Update des Adapters), beginnt der Basiswert mit dem ersten Messwert, sodass die Werte des aktuellen Tages / der aktuellen Woche / des aktuellen Monats / des aktuellen Jahres unvollständig sind, bis die nächste Periode beginnt.

### Bericht Staaten

Jeder Zustand existiert für die Perioden `day`, `week` (ISO-Woche), `month` und `year`. Beispiel für `day`:

| Zustand                                    | Beschreibung                                         |
| ------------------------------------------ | ---------------------------------------------------- |
| `foxesscloud.0.report.day.generation`      | Wechselrichterausgang heute (kWh)                    |
| `foxesscloud.0.report.day.feedin`          | Heute ins Netz eingespeiste Energie (kWh)            |
| `foxesscloud.0.report.day.gridConsumption` | Heute aus dem Netz verbrauchte Energie (kWh)         |
| `foxesscloud.0.report.day.pvEnergy`        | PV-Energie heute erzeugt, inkl. Batterieladung (kWh) |
| `foxesscloud.0.report.day.batCharge`       | Batterieladeenergie heute (kWh)                      |
| `foxesscloud.0.report.day.batDischarge`    | Batterieentladeenergie heute (kWh)                   |
| `foxesscloud.0.report.day.load`            | Lastverbrauch heute (kWh)                            |

Dieselben Zustände sind unter `report.week.*`, `report.month.*` und `report.year.*` verfügbar.

## Datenschutz und Datenverarbeitung

- Dieser Adapter liest Daten ausschließlich von **der FoxESS Cloud API** mithilfe Ihres persönlichen API-Tokens.
- Ihr API-Token wird verschlüsselt in der ioBroker-Datenbank gespeichert.

## Changelog

<!--
	### **WORK IN PROGRESS**
-->
### 0.8.1 (2026-12-21)

- (skvarel) Raised the minimum js-controller requirement to 7.0.7

### 0.8.0 (2026-12-21)

- (skvarel) Created missing parent channel objects for `report`, `report.day|week|month|year` and `pvPowerJSON` so the admin health check no longer reports missing folders

### 0.7.0 (2026-12-14)

- (skvarel) Added PV energy (including DC battery charging), battery charge/discharge energy and load consumption to the energy reporting (`report.<period>.pvEnergy|batCharge|batDischarge|load`)

### 0.6.7 (2026-10-09)

- (skvarel) Fixed repository checker warnings W5605 (outdated i18n keys) and updated @iobroker/testing to 6.3.0

### 0.6.6 (2026-10-08)

- (skvarel) Updated API key instructions to FoxCloud OpenPlatform (developer-eu.foxesscloud.com) in README and admin UI, including a help box and portal link

## License

MIT License

Copyright (c) 2026 skvarel <skvarel@inventwo.com>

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