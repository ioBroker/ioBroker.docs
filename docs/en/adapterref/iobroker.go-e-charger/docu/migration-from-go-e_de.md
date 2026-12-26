---
chapters: {"pages":{"en/adapterref/iobroker.go-e-charger/README.md":{"title":{"en":"ioBroker.go-eCharger"},"content":"en/adapterref/iobroker.go-e-charger/README.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md":{"title":{"en":"Migrating from the go-e adapter (ioBroker.go-e) to go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md":{"title":{"en":"Umstieg vom go-e-Adapter (ioBroker.go-e) auf go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md"}}}
---
# Umstieg vom go-e-Adapter (ioBroker.go-e) auf go-e-charger

[English version](/#/docs/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md)

Diese Anleitung hilft Nutzern des Adapters [ioBroker.go-e](https://github.com/MK-2001/ioBroker.go-e) (Instanz `go-e.0`) beim Umstieg auf **ioBroker.go-e-charger** (Instanz `go-e-charger.0`). Beide Adapter sprechen die lokale HTTP-API des Chargers an, verwenden aber unterschiedliche Objektstrukturen und Konfigurationskonzepte. Beim Umstieg müssen deshalb Skripte, Visualisierungen und History-Einstellungen auf die neuen Datenpunkte umgestellt werden.

## Warum umsteigen?

- **Mehrere Charger in einer Instanz**, PV-Überschuss wird in der Reihenfolge der Wallbox-Liste verteilt, optional mit Gesamtstrom-Budget (Absicherung).
- **ChargeManager**: PV-Überschussladen mit Hausakku-Modi (deaktiviert / Mindest-SoC / Akku-Priorität), SoC-Hysterese und Prüfung auf veraltete SoC-Werte.
- **Automatische 1-/3-Phasenumschaltung** (ab Gen 3) und `Settings.PhaseMode` (0 = automatisch, 1, 3) im laufenden Betrieb.
- **Nur-Lese-Modus** pro Charger, `info.chargeState` erklärt, warum ein Charger (nicht) lädt, Offline-Erkennung.
- Ladungen, die per go-e-App, Taster oder RFID gestartet wurden, werden nicht abgebrochen, wenn beide Adapter-Modi aus sind.
- Nutzt HTTP-API v1 und v2, getestet mit Firmware V033 bis V60.6, wird aktiv gepflegt.

Der go-e-Adapter bietet einige Funktionen, die go-e-charger (noch) nicht hat – siehe [(Noch) nicht unterstützt](#noch-nicht-unterstützt), bevor du umsteigst.

## Zuordnung der Datenpunkte

`X` ist die Wallbox-Nummer in go-e-charger (`Wallbox_0` für den ersten Eintrag der Wallbox-Liste). Werte, die in go-e-charger nur lesbar sind, werden über die `Settings`-Datenpunkte gesteuert.

| go-e (`go-e.0.`)                                                  | go-e-charger (`go-e-charger.0.`)                                                                                        | Hinweise                                                                                                |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `info.connection`                                                 | `Wallbox_X.info.connection`                                                                                             |                                                                                                         |
| `car`                                                             | `Wallbox_X.info.carState`                                                                                               | gleiche Werte (1 = bereit, 2 = lädt, 3 = warte auf Fahrzeug, 4 = fertig); Text in `info.carStateString` |
| `allow_charging` (schreibbar)                                     | `Wallbox_X.Power.ChargingAllowed` (boolean, nur lesbar)                                                                 | Steuerung über `Settings.ChargeNOW` / `Settings.ChargeManager`                                          |
| `ampere` (schreibbar)                                             | `Wallbox_X.Power.ChargeCurrent` (nur lesbar)                                                                            | Strom für ChargeNOW: `Settings.ChargeCurrent`                                                           |
| `amperePV` (schreibbar)                                           | `Wallbox_X.Power.ChargeCurrentVolatile` (nur lesbar)                                                                    | wird vom ChargeManager gesetzt                                                                          |
| `solarLoadOnly`                                                   | `Wallbox_X.Settings.ChargeManager`                                                                                      | PV-Überschussladen ein/aus                                                                              |
| `energy.power` (kW)                                               | `Wallbox_X.Power.Charge` (**W**)                                                                                        | andere Einheit                                                                                          |
| `energy.phase1..3.voltage`                                        | `Wallbox_X.Power.VoltageL1..L3`                                                                                         |                                                                                                         |
| `energy.phase1..3.ampere`                                         | `Wallbox_X.Power.CurrentL1..L3`                                                                                         | Maximum der drei Phasen: `Power.MeasuredMaxPhaseCurrent`                                                |
| `energy.neutral.voltage`                                          | `Wallbox_X.Power.VoltageN`                                                                                              |                                                                                                         |
| `energy.phase1..3.power` (kW)                                     | `Wallbox_X.Power.PowerL1..L3` (**W**)                                                                                   | andere Einheit                                                                                          |
| `energy.phase1..3.power_coefficient`                              | `Wallbox_X.Power.PowerFactorL1..L3` (%)                                                                                 | nur mit API v1 (API v2: keine dokumentierte Einheit)                                                    |
| `phases` (Rohwert `pha`), `energy.phaseN.pre/postContactorActive` | `Wallbox_X.Power.GridPhases`, `Wallbox_X.Power.EnabledPhases`                                                           | Anzahl Phasen statt Bit-Flags                                                                           |
| `phaseSwitchModeEnabled`, `phaseSwitchMode`                       | Wallbox-Option „automatische 1-/3-Phasenumschaltung“, `Wallbox_X.Settings.PhaseMode`, `Wallbox_X.Settings.Charge3Phase` | `PhaseMode`: 0 = automatisch, 1 = einphasig, 3 = dreiphasig                                             |
| `energy.total`                                                    | `Wallbox_X.statistics.chargedEnergy` (kWh)                                                                              | Summe aller Charger: `statisticsGlobal.chargedEnergy`                                                   |
| `reboot_counter`, `reboot_timer`                                  | `Wallbox_X.statistics.rebootCounter`, `Wallbox_X.statistics.rebootTimer` (h)                                            |                                                                                                         |
| `firmware_version`                                                | `Wallbox_X.info.firmwareVersion`                                                                                        | Hardware-Generation: `info.hardwareVersion`                                                             |
| `max_ampere` (`ama`), `cable_ampere_code` (`cbl`)                 | `Wallbox_X.info.hardwareMaxChargeCurrent`                                                                               | kombinierte wirksame Hardware-Grenze; Minimum: `info.hardwareMinChargeCurrent`                          |
| `cable_ampere_code` (`cbl`)                                       | `Wallbox_X.info.cableCurrentLimit`                                                                                      | reine Kabelcodierung (0 = kein Kabel)                                                                   |
| `temperatures.temperatureN`                                       | `Wallbox_X.info.temperature1…`                                                                                          | ein Datenpunkt je Sensor (`tma`), in °C                                                                 |
| `temperatures.maintemperature`                                    | `Wallbox_X.info.temperatureController`                                                                                  | Controller-Temperatur (`tmp`), nur mit API v1                                                           |
| `error`                                                           | `Wallbox_X.info.errorCode`, `Wallbox_X.info.errorCodeString`                                                            | Code und Text; API-v2-Codes, wenn verfügbar, sonst API v1                                               |
| `wifi.state`                                                      | `Wallbox_X.info.wifiState`, `Wallbox_X.info.wifiSignal`                                                                 | Signalstärke in dBm aus API v2                                                                          |
| `serial_number`                                                   | `Wallbox_X.info.serialNumber`                                                                                           |                                                                                                         |
| `access_state` (schreibbar)                                       | `Wallbox_X.info.accessControlState` (nur lesbar)                                                                        |                                                                                                         |
| `unlocked_by`                                                     | `Wallbox_X.info.unlockedByRFIDNo`, `Wallbox_X.info.unlockedByRFIDName`                                                  |                                                                                                         |
| `rfid.badges.N.id` / `.name` / `.consumption`                     | `Wallbox_X.statistics.RFIDN.cardId` / `.cardName` / `.chargedEnergy`                                                    | N = 1 … 10, Kanäle nur für angelernte Karten                                                            |
| –                                                                 | `Wallbox_X.info.chargeState`, `Wallbox_X.info.ipAddress`, `Wallbox_X.Power.GridFrequency`                               | neu in go-e-charger                                                                                     |
| –                                                                 | `Wallbox_X.info.modelStatus`, `Wallbox_X.info.modelStatusString`, `Wallbox_X.info.cableLockState`                       | neu; `modelStatus`: der eigene Grund des Chargers, warum er lädt oder nicht (API v2)                    |
| –                                                                 | `Settings.Setpoint_HomeBatSoC`                                                                                          | Mindest-SoC des Hausakkus für Überschussladen                                                           |

Hier nicht aufgeführte Datenpunkte des go-e-Adapters (MQTT, Lastmanagement, Zeitplan, LED- und Taster-Einstellungen, WLAN-SSID und -Schlüssel, …) haben noch keine Entsprechung – siehe unten. Die Diagnose-Datenpunkte sind in der [README](https://github.com/hombach/ioBroker.go-e-charger#diagnostic-datapoints) beschrieben (englisch).

## Zuordnung der Einstellungen

| go-e-Einstellung                                                   | go-e-charger-Einstellung                                                                                                    | Hinweise                                                                                                                           |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Servername / IP (`serverName`)                                     | Wallbox-Liste → IP-Adresse (`ipAddress`), optional Charger-Name                                                             | ein Eintrag pro Charger                                                                                                            |
| Aktualisierungsintervall [s] (`serverInterval`)                    | Abfragezyklus [ms] (`cycleTime`)                                                                                            | Standard 10 s, Minimum 3 s                                                                                                         |
| `ampUpdateInterval`                                                | –                                                                                                                           | der Strom ändert sich um höchstens 1 A pro Zyklus                                                                                  |
| API-Version (`apiVersion`), `selectedAttributes`                   | –                                                                                                                           | v1 wird immer genutzt, v2 zusätzlich für Funktionen ab Gen 3; feste Auswahl an Werten                                              |
| Max. Ampere (`maxAmp`)                                             | Maximaler Ladestrom je Wallbox (`maxChargeCurrent`), optional enger pro Wallbox über `maxAmp` / `minAmp`                                                   | dazu optional Gesamtbudget `maxAmpTotal`                                                                                           |
| Solar-Objekt (`solarPowerForeignObjectID`) + Negieren / nur Ack    | Objekt für PV-Leistung (`stateHomeSolarPower`) + Negieren (`solarPowerNegate`)                                              | für einen Netzwert den Netzzähler-Eingang nutzen (siehe FAQ) ([#919](https://github.com/hombach/ioBroker.go-e-charger/issues/919)) |
| Hausverbrauch-Objekt (`houseConsumptionForeignObjectID`)           | Objekt für Hausverbrauch (`stateHomePowerConsumption`) + „Verbrauch des Chargers ist enthalten“ (`subtractSelfConsumption`) | positive W                                                                                                                         |
| Hausakku-Objekt (`houseBatteryForeignObjectID`, Akkuleistung in W) | Objekt für Hausakku-SoC (`stateHomeBatSoc`, %) + Hausakku-Modus (`batteryMode`)                                             | anderes Konzept: SoC statt Akkuleistung                                                                                            |
| Puffer zur Solarleistung (`bufferToSolar`)                         | Netzreserve (`chargeManagerReservePower`)                                                                                   |                                                                                                                                    |
| Mindestens mit 6 A laden (`loadWith6AAtLeast`)                     | –                                                                                                                           | [#920](https://github.com/hombach/ioBroker.go-e-charger/issues/920)                                                                |
| Fahrzeug-SoC-Objekt (`carBatterySoCForeignObjectID`)               | –                                                                                                                           |                                                                                                                                    |
| `phaseSwitchWatts`, `timeToWait`, `defaultPSM`                     | Wallbox-Option „automatische 1-/3-Phasenumschaltung“, `Settings.PhaseMode`                                                  | Schwellen und Verzögerung sind fest ([#925](https://github.com/hombach/ioBroker.go-e-charger/issues/925))                          |
| Berechnungsmethode „go-e Hardware“ (`calcMethod`)                  | –                                                                                                                           | go-e-charger rechnet immer in ioBroker                                                                                             |
| `writeTemperatureArray`                                            | –                                                                                                                           | nicht nötig: die Temperaturen werden immer veröffentlicht, ein Datenpunkt je Sensor                                                |

## FAQ

**Welche HTTP-API muss ich in der go-e-App aktivieren?**
Für Hardware-Generation 3 und 4 „HTTP API v1“ aktivieren (erforderlich). Für Phasenumschaltung, Netzfrequenz und den Hardware-Mindeststrom zusätzlich „HTTP API v2“. Ältere Charger (Gen 2) stellen API v1 ohne diese Einstellung bereit. Charger ohne HTTP API v1 (z. B. go-e Charger CORE / PRO mit Firmware 60.x) werden automatisch erkannt und nur über „HTTP API v2“ angesprochen – dort „HTTP API v2“ aktivieren.

**Welchen Modus soll ich in der go-e-App wählen (Eco oder Basic)?**
go-e-charger steuert den Charger selbst (Ladefreigabe und flüchtiger Ladestrom). Funktionen im Charger, die ebenfalls Laden starten, stoppen oder begrenzen – PV-Überschuss (Eco-Modus mit der PV-Logik des Chargers), strompreisabhängiges Laden oder Lade-Timer – können dem ChargeManager entgegenwirken. Bei Nutzung des ChargeManagers diese Charger-Funktionen ausgeschaltet lassen und den Basis-/Standard-Lademodus verwenden; über das Laden entscheiden dann ChargeNOW und ChargeManager.

**Welches Vorzeichen brauchen PV- und Verbrauchswert?**
Beide sind positive Werte in W: PV-Erzeugung ≥ 0, Hausverbrauch ≥ 0. Werte in kW müssen in W umgerechnet werden. Bei umgekehrtem Vorzeichen **Solarleistung negieren** / **Hausverbrauch negieren** aktivieren. Steht nur ein einzelner Netzbezugs-/Einspeisewert zur Verfügung, stattdessen **Überschuss-Quelle** „Netzzähler“ wählen: Netzleistung in W, Bezug positiv, Einspeisung negativ ([#919](https://github.com/hombach/ioBroker.go-e-charger/issues/919)). War in der go-e-Konfiguration „Negieren“ aktiv (z. B. Fronius `P_Grid` als Solar-Objekt), dieses Objekt als Netzleistung wählen und **Netzleistung negieren** aktivieren, falls es Einspeisung positiv meldet; „Ack“ entspricht **Nur bestätigte Werte verwenden**.

**Kann ich beide Adapter parallel betreiben?**
Ja, zum Lesen. Während du Werte vergleichst, für den Charger in go-e-charger den **Nur-Lese-Modus** aktivieren: Dann werden Daten gelesen, aber keine Steuerbefehle gesendet. Beide Adapter dürfen nicht gleichzeitig denselben Charger steuern (PV-Steuerung des go-e-Adapters / Schreiben von `allow_charging` oder `amperePV` und ChargeManager / ChargeNOW von go-e-charger) – sie würden sich gegenseitig überschreiben. Wenn alles passt, die go-e-Instanz (oder deren PV-Steuerung) stoppen, den Nur-Lese-Modus abschalten und `Settings.ChargeManager` aktivieren.

**Verliere ich meine History?**
History-Daten werden pro Objekt-ID gespeichert. History für die neuen Datenpunkte aktivieren; vorhandene Daten bleiben unter den `go-e.0`-IDs gespeichert.

**Was ist mit dem Flash/EEPROM des Chargers?**
go-e-charger schreibt den Ladestrom über den flüchtigen Wert `amx` (nur Firmware 033 nutzt `amp`) und verwirft Befehle, deren Wert der Charger bereits meldet.

## (Noch) nicht unterstützt

Folgende Funktionen des go-e-Adapters gibt es in go-e-charger nicht. Ideen werden als Issues gesammelt – Feedback und Pull Requests sind willkommen:

- Min+PV-Modus (immer mindestens 6 A, plus Überschuss) – [#920](https://github.com/hombach/ioBroker.go-e-charger/issues/920)
- Energie der aktuellen Ladung und Energielimit in kWh – [#921](https://github.com/hombach/ioBroker.go-e-charger/issues/921)
- Timer: X Minuten laden / zu einer Uhrzeit stoppen – [#923](https://github.com/hombach/ioBroker.go-e-charger/issues/923)
- Skript-Schnittstelle in Watt (`energy.max_watts`, `adjustAmpLevelInWatts`) – [#924](https://github.com/hombach/ioBroker.go-e-charger/issues/924)
- einstellbare Schwellen, Puffer und Verzögerung der Phasenumschaltung – [#925](https://github.com/hombach/ioBroker.go-e-charger/issues/925)
- Geräte-Einstellungen schreiben (Kabelverriegelung, Zugangskontrolle, LED, Taster-Stromstufen) – [#926](https://github.com/hombach/ioBroker.go-e-charger/issues/926)
- Stopp bei Fahrzeug-SoC, PV-Berechnung im Charger (`ids`), MQTT-/Cloud-/Lastmanagement-Informationen und Strombörsen-Werte (aWATTar)