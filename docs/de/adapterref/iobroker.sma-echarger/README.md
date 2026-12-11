---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.sma-echarger.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.sma-echarger.svg
BADGE-Number of Installations: https://iobroker.live/badges/sma-echarger-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/sma-echarger-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.sma-echarger.png?downloads=true
BADGE-Test and Release: https://github.com/SpongeTroN86/ioBroker.sma-echarger/workflows/Test%20and%20Release/badge.svg
---
![Logo](../../admin/sma-echarger.png)

# ioBroker.sma-echarger

[English documentation](https://github.com/SpongeTroN86/ioBroker.sma-echarger/blob/master/README.md)

## SMA eCharger Adapter für ioBroker

Dieser Adapter bindet deinen **SMA eCharger** (z. B. EVC22-3AC-20) lokal über die HTTPS-JSON-Schnittstelle an ioBroker an. Damit lassen sich Live-Messwerte auslesen, Geräteparameter überwachen sowie Lademodus und Leistungsbegrenzungen direkt steuern.

### Funktionen
* **Live-Messwerte (`Live.*`):** Aktuelle Ladeleistung (`chargingPower`), Gesamt- und Sitzungsenergie (`totalEnergy`, `sessionEnergy`), berechnete geladene Reichweite (`sessionRange` in km anhand des hinterlegten Fahrzeugverbrauchs), Fahrzeug-/Ladestatus (`vehicleStatus`), Gerätestatus (`deviceStatus`) sowie Phasenströme (`currentL1`–`currentL3`) und Spannungen (`voltageL1`–`voltageL3`).
* **Automatische Rechteerkennung & Bereinigung:** Beim Start prüft der Adapter automatisch, welche Parameter für das hinterlegte Benutzerkonto (*Betreiber* vs. *Installateur*) schreibbar sind. Es werden nur freigegebene `Control.*`-Datenpunkte angelegt und bereits vorhandene Objekte automatisch aus dem Objektbaum entfernt, falls die Berechtigungen herabgestuft werden.
* **Geräteparameter (`Parameter.*` / Expertenmodus):** Um den Objektbaum übersichtlich zu halten, werden die SMA-Rohparameter standardmäßig nur als JSON in `Debug.All_Parameters` abgelegt. Über die Option **Expertenmodus** in den Instanz-Einstellungen lassen sich bei Bedarf alle `Parameter.*`-Datenpunkte im Objektbaum anlegen (und werden beim Deaktivieren oder beim Wechsel von Installateur auf Betreiber ebenfalls automatisch wieder bereinigt).

* **Steuerung (`Control.*`):**
  * Umschalten des Lademodus (`Control.chargingMode`: Schnellladen, PV-Überschuss, Laden mit Zielvorgabe, Stopp).
  * Einstellen der maximalen Wirkleistung (`Control.inverterMaxPower` / `Control.inverterMaxPowerIn`) und des maximalen Ladestroms (`Control.chargingCurrentLimit`, 6–32 A).
  * Schalten der Ladefreigabe (`Control.chargingRelease`) und Ladesperre (`Control.chargingLock`).
  * **Laden mit Zielvorgabe (`Control.plan*`):**
    1. Gewünschte Energiemenge in kWh über `Control.planTargetEnergy` (`Parameter.Chrg.Plan.En`) festlegen – alternativ kannst du einfach die gewünschte Zielreichweite in km über `Control.planTargetRange` eingeben, um die benötigten kWh automatisch anhand deines hinterlegten Fahrzeugverbrauchs berechnen und setzen zu lassen. **Hinweis:** Die Ziel-Energiemenge (`> 0`) darf nicht kleiner sein als die in der aktuellen Sitzung bereits geladene Energie (`Live.sessionEnergy` / 1000), da die Wallbox den Ladevorgang sonst beendet und auf das Fallback *PV-Überschuss* zurückschaltet (wird vom Adapter automatisch abgefangen).
    2. **Entweder** die verbleibende Zeit in Minuten über `Control.planDuration` (`DurTmm`) **oder** den festen Zielzeitpunkt über `Control.planStopTime` (`StopTm`, Unix-Zeitstempel in Sekunden) vorgeben – alternativ kannst du einfach ein lesbares Datum (`DD.MM.YYYY HH:MM` oder `YYYY-MM-DD HH:MM`) in `Control.planTargetTimeInput` eintragen, um den Zeitstempel automatisch berechnen und setzen zu lassen.
    3. `Control.chargingMode` (`Parameter.Chrg.ActChaMod`) auf `4720` (*Laden mit Zielvorgabe*) setzen, um den Ladeplan zu starten.
  * Integrierter 5-Sekunden-Schutz (Rate-Limit) pro Parameter, Duplikat-Filter sowie automatischer Reset auf den aktuellen Wallbox-Wert bei blockierten Befehlen.

### Konfiguration
1. Öffne die Instanz-Einstellungen des Adapters im ioBroker Admin-Panel.
2. Trage die lokale **IP-Adresse** deines SMA eChargers ein.
3. Hinterlege **Benutzername** (`user` zum reinen Auslesen, oder `admin` bzw. ein Installateur-Konto, wenn Leistungsparameter wie `WMax` geschrieben werden sollen) und **Passwort**.
4. Lege das gewünschte **Abfrageintervall** in Sekunden fest (Standard: `15` Sekunden).
5. Optional den **Expertenmodus** aktivieren, falls alle Rohparameter (`Parameter.*`) im Objektbaum angelegt werden sollen.
6. Optional den **Fahrzeugverbrauch (kWh/100 km)** hinterlegen (Standard: `18`, `0` deaktiviert die Reichweitenberechnung), um die geladene Reichweite (`Live.sessionRange`) automatisch zu berechnen und Ladepläne über `Control.planTargetRange` direkt in Kilometern vorzugeben.

### Haftungsausschluss
*SMA* und *eCharger* sind eingetragene Marken der SMA Solar Technology AG. Dieses Projekt ist ein unabhängiger Open-Source-Adapter und steht in keiner Verbindung zur SMA Solar Technology AG.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.5.3 (2026-12-10)
* (SpongeTroN86) Updated `Control.inverterMaxPower` (`Parameter.Inverter.WMax`) value range to support negative values (down to `-11000` W / `-1380` W) required since SMA eCharger firmware `2.7.33.R`

### 0.5.2 (2026-11-29)
* (SpongeTroN86) Fixed integration test setup by updating `@iobroker/testing` / setting `JS_CONTROLLER_VERSION`
* (SpongeTroN86) Sanitized parameter object IDs strictly to `[a-zA-Z0-9_-]` per segment while preserving channel hierarchy
* (SpongeTroN86) Linked `CHANGELOG_OLD.md` in `README.md`

### 0.5.0 (2026-11-29)
* (SpongeTroN86) Added admin button to manually clean up orphaned `Parameter.*` and `Control.*` states while protecting states with active `common.custom` settings (e.g., History, InfluxDB, SQL)
* (SpongeTroN86) Revoked write permissions (`write: false`) for unauthorized or inactive states on startup instead of automatically deleting them
* (SpongeTroN86) Filtered out sensitive `Parameter.Acs.*` credentials completely from state creation and `Debug.All_Parameters`
* (SpongeTroN86) Sanitized dynamic `Parameter.*` object IDs against `FORBIDDEN_CHARS` and enabled direct writes via `native.channelId`
* (SpongeTroN86) Assigned specific ioBroker state roles (`value.power`, `value.energy`, `value.current`, `value.voltage`, `value.distance`) to `Live.*` states
* (SpongeTroN86) Standardized all log messages, state names, and `jsonConfig` base keys to English

### 0.4.0 (2026-11-22)       
* (SpongeTroN86) Added live session range calculation (`Live.sessionRange`) and target range input (`Control.planTargetRange`) based on vehicle energy consumption
* (SpongeTroN86) Changed `Control.chargingRelease` and `Control.chargingLock` to native `boolean` switches (`role: "switch"`) for better compatibility with visualization adapters like `vis-2`
* (SpongeTroN86) Automatically reset `Control.planTargetRange` to `0` when the charging cable is disconnected (`vehicleStatus === 200111`)

### 0.3.2 (2026-11-21)
* (SpongeTroN86) fix: create missing parent channels (`Debug`, `Control`, and `Parameter.*` sub-channels) in object tree
* (SpongeTroN86) fix: use standard ioBroker state roles (`level`) for writable control states

## License

MIT License

Copyright (c) 2026 SpongeTroN86 <rolf@bunter-waeschekorb.de>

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