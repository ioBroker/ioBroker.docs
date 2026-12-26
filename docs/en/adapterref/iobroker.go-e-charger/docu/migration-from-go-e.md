---
chapters: {"pages":{"en/adapterref/iobroker.go-e-charger/README.md":{"title":{"en":"ioBroker.go-eCharger"},"content":"en/adapterref/iobroker.go-e-charger/README.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md":{"title":{"en":"Migrating from the go-e adapter (ioBroker.go-e) to go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e.md"},"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md":{"title":{"en":"Umstieg vom go-e-Adapter (ioBroker.go-e) auf go-e-charger"},"content":"en/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md"}}}
---
# Migrating from the go-e adapter (ioBroker.go-e) to go-e-charger

[Deutsche Version](/#/docs/adapterref/iobroker.go-e-charger/docu/migration-from-go-e_de.md)

This guide helps users of the adapter [ioBroker.go-e](https://github.com/MK-2001/ioBroker.go-e) (instance `go-e.0`) to switch to **ioBroker.go-e-charger** (instance `go-e-charger.0`). Both adapters talk to the charger via its local HTTP API, but they use different object structures and configuration concepts, so a migration means re-pointing scripts, visualisations and history settings.

## Why switch?

- **Several chargers in one instance**, with a shared PV surplus in wallbox-list order and an optional total current budget (fuse protection).
- **ChargeManager**: PV surplus charging with home-battery modes (disabled / minimum SoC / battery priority), SoC hysteresis and SoC age check.
- **Automatic 1-/3-phase switching** (gen 3+) and `Settings.PhaseMode` (0 = auto, 1, 3) at runtime.
- **Read-only mode** per charger, `info.chargeState` explaining why a charger is (not) charging, offline detection.
- Charges started from the go-e app, the button or RFID are not aborted when both adapter modes are off.
- Uses HTTP API v1 and v2, tested with firmware V033 up to V60.6, actively maintained.

The go-e adapter offers some features that go-e-charger does not have (yet) – see [Not (yet) supported](#not-yet-supported) before you switch.

## Datapoint mapping

`X` is the wallbox number in go-e-charger (`Wallbox_0` for the first entry of the wallbox list). Values marked "read-only" in go-e-charger are controlled via the `Settings` states instead.

| go-e (`go-e.0.`)                                              | go-e-charger (`go-e-charger.0.`)                                                                                   | Notes                                                                                                      |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `info.connection`                                             | `Wallbox_X.info.connection`                                                                                        |                                                                                                            |
| `car`                                                         | `Wallbox_X.info.carState`                                                                                          | same values (1 = ready, 2 = charging, 3 = waiting for car, 4 = finished); text in `info.carStateString`    |
| `allow_charging` (writable)                                   | `Wallbox_X.Power.ChargingAllowed` (boolean, read-only)                                                             | control via `Settings.ChargeNOW` / `Settings.ChargeManager`                                                |
| `ampere` (writable)                                           | `Wallbox_X.Power.ChargeCurrent` (read-only)                                                                        | ChargeNOW current: `Settings.ChargeCurrent`                                                                |
| `amperePV` (writable)                                         | `Wallbox_X.Power.ChargeCurrentVolatile` (read-only)                                                                | set automatically by ChargeManager                                                                         |
| `solarLoadOnly`                                               | `Wallbox_X.Settings.ChargeManager`                                                                                 | PV surplus charging on/off                                                                                 |
| `energy.power` (kW)                                           | `Wallbox_X.Power.Charge` (**W**)                                                                                   | unit changed                                                                                               |
| `energy.phase1..3.voltage`                                    | `Wallbox_X.Power.VoltageL1..L3`                                                                                    |                                                                                                            |
| `energy.phase1..3.ampere`                                     | `Wallbox_X.Power.CurrentL1..L3`                                                                                    | maximum of the three phases: `Power.MeasuredMaxPhaseCurrent`                                               |
| `energy.neutral.voltage`                                      | `Wallbox_X.Power.VoltageN`                                                                                         |                                                                                                            |
| `energy.phase1..3.power` (kW)                                 | `Wallbox_X.Power.PowerL1..L3` (**W**)                                                                              | unit changed                                                                                               |
| `energy.phase1..3.power_coefficient`                          | `Wallbox_X.Power.PowerFactorL1..L3` (%)                                                                            | only with API v1 (API v2 power factor: no documented unit)                                                 |
| `phases` (raw `pha`), `energy.phaseN.pre/postContactorActive` | `Wallbox_X.Power.GridPhases`, `Wallbox_X.Power.EnabledPhases`                                                      | number of phases instead of bit flags                                                                      |
| `phaseSwitchModeEnabled`, `phaseSwitchMode`                   | wallbox option "automatic 1-/3-phase switching", `Wallbox_X.Settings.PhaseMode`, `Wallbox_X.Settings.Charge3Phase` | `PhaseMode`: 0 = auto, 1 = one phase, 3 = three phases                                                     |
| `energy.total`                                                | `Wallbox_X.statistics.chargedEnergy` (kWh)                                                                         | sum of all chargers: `statisticsGlobal.chargedEnergy`                                                      |
| `reboot_counter`, `reboot_timer`                              | `Wallbox_X.statistics.rebootCounter`, `Wallbox_X.statistics.rebootTimer` (h)                                       |                                                                                                            |
| `firmware_version`                                            | `Wallbox_X.info.firmwareVersion`                                                                                   | hardware generation: `info.hardwareVersion`                                                                |
| `max_ampere` (`ama`), `cable_ampere_code` (`cbl`)             | `Wallbox_X.info.hardwareMaxChargeCurrent`                                                                          | combined effective hardware limit; minimum: `info.hardwareMinChargeCurrent`                                |
| `cable_ampere_code` (`cbl`)                                   | `Wallbox_X.info.cableCurrentLimit`                                                                                 | plain cable coding (0 = no cable)                                                                          |
| `temperatures.temperatureN`                                   | `Wallbox_X.info.temperature1…`                                                                                     | one state per sensor (`tma`), in °C                                                                        |
| `temperatures.maintemperature`                                | `Wallbox_X.info.temperatureController`                                                                             | controller temperature (`tmp`), only with API v1                                                           |
| `error`                                                       | `Wallbox_X.info.errorCode`, `Wallbox_X.info.errorCodeString`                                                       | code and text; API v2 codes where available, else API v1                                                   |
| `wifi.state`                                                  | `Wallbox_X.info.wifiState`, `Wallbox_X.info.wifiSignal`                                                            | signal strength in dBm from API v2                                                                         |
| `serial_number`                                               | `Wallbox_X.info.serialNumber`                                                                                      |                                                                                                            |
| `access_state` (writable)                                     | `Wallbox_X.info.accessControlState` (read-only)                                                                    |                                                                                                            |
| `unlocked_by`                                                 | `Wallbox_X.info.unlockedByRFIDNo`, `Wallbox_X.info.unlockedByRFIDName`                                             |                                                                                                            |
| `rfid.badges.N.id` / `.name` / `.consumption`                 | `Wallbox_X.statistics.RFIDN.cardId` / `.cardName` / `.chargedEnergy`                                               | N = 1 … 10, channels only for configured cards                                                             |
| –                                                             | `Wallbox_X.info.chargeState`, `Wallbox_X.info.ipAddress`, `Wallbox_X.Power.GridFrequency`                          | new in go-e-charger                                                                                        |
| –                                                             | `Wallbox_X.info.modelStatus`, `Wallbox_X.info.modelStatusString`, `Wallbox_X.info.cableLockState`                  | new; `modelStatus`: the charger's own reason why it charges or not (API v2)                                |
| –                                                             | `Settings.Setpoint_HomeBatSoC`                                                                                     | minimum home-battery SoC for surplus charging                                                              |

Datapoints of the go-e adapter not listed here (MQTT, load-management, schedule, LED and button settings, WiFi SSID and key, …) have no equivalent yet – see below. The diagnostic datapoints are described in the [README](https://github.com/hombach/ioBroker.go-e-charger#diagnostic-datapoints).

## Configuration mapping

| go-e setting                                                             | go-e-charger setting                                                                                                        | Notes                                                                                                                            |
| ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Server name / IP (`serverName`)                                          | Wallbox list → IP address (`ipAddress`), optional charger name                                                              | one entry per charger                                                                                                            |
| Update interval [s] (`serverInterval`)                                   | Poll cycle time [ms] (`cycleTime`)                                                                                          | default 10 s, minimum 3 s                                                                                                        |
| `ampUpdateInterval`                                                      | –                                                                                                                           | the current changes by at most 1 A per cycle                                                                                     |
| API version (`apiVersion`), `selectedAttributes`                         | –                                                                                                                           | v1 is always used, v2 additionally for gen 3+ features; fixed set of keys                                                        |
| Max. ampere (`maxAmp`)                                                   | Maximum charging current per wallbox (`maxChargeCurrent`), optional tighter per-box `maxAmp` / `minAmp`                                              | plus optional total budget `maxAmpTotal`                                                                                         |
| Solar power object (`solarPowerForeignObjectID`) + Negate / Ack          | Solar power object (`stateHomeSolarPower`) + Negate (`solarPowerNegate`)                                                    | for a signed grid value use the grid meter input (see FAQ) ([#919](https://github.com/hombach/ioBroker.go-e-charger/issues/919)) |
| House consumption object (`houseConsumptionForeignObjectID`)             | Home power consumption object (`stateHomePowerConsumption`) + "charger consumption is included" (`subtractSelfConsumption`) | positive W                                                                                                                       |
| House battery object (`houseBatteryForeignObjectID`, battery power in W) | Home battery SoC object (`stateHomeBatSoc`, %) + Home battery mode (`batteryMode`)                                          | different concept: SoC-based instead of battery power                                                                            |
| Buffer to solar (`bufferToSolar`)                                        | Grid reserve power (`chargeManagerReservePower`)                                                                            |                                                                                                                                  |
| Load with 6 A at least (`loadWith6AAtLeast`)                             | –                                                                                                                           | [#920](https://github.com/hombach/ioBroker.go-e-charger/issues/920)                                                              |
| Car SoC object (`carBatterySoCForeignObjectID`)                          | –                                                                                                                           |                                                                                                                                  |
| `phaseSwitchWatts`, `timeToWait`, `defaultPSM`                           | wallbox option "automatic 1-/3-phase switching", `Settings.PhaseMode`                                                       | thresholds and delay are fixed ([#925](https://github.com/hombach/ioBroker.go-e-charger/issues/925))                             |
| Calculation method "go-e hardware" (`calcMethod`)                        | –                                                                                                                           | go-e-charger always calculates in ioBroker                                                                                       |
| `writeTemperatureArray`                                                  | –                                                                                                                           | not needed: the temperatures are always published, one state per sensor                                                          |

## FAQ

**Which HTTP API do I have to enable in the go-e app?**
For hardware generation 3 and 4 enable "HTTP API v1" (required). For phase switching, grid frequency and the hardware minimum current also enable "HTTP API v2". Older chargers (gen 2) provide API v1 without this setting. Chargers without HTTP API v1 (e.g. go-e Charger CORE / PRO with firmware 60.x) are detected automatically and used over "HTTP API v2" only - enable "HTTP API v2" on them.

**Which go-e app mode should I use (Eco vs. Basic)?**
go-e-charger controls the charger itself (charge release and volatile current). Charger-side functions that also start, stop or limit charging – PV surplus (Eco mode with the charger's own PV logic), electricity-price based charging or charging timers – can work against ChargeManager. When ChargeManager is used, keep these charger functions switched off and use the basic/standard charging mode; ChargeNOW and ChargeManager then decide about charging.

**Which sign do the PV and consumption values need?**
Both are positive values in W: PV generation ≥ 0, household consumption ≥ 0. A value in kW must be converted to W. For a value with the opposite sign enable **Negate solar power** / **Negate home power consumption**. If you only have a single grid import/export value, set **Surplus source** to "Grid meter" instead: grid power in W, import positive, export negative ([#919](https://github.com/hombach/ioBroker.go-e-charger/issues/919)). If your go-e adapter configuration used "Negate" (e.g. Fronius `P_Grid` as solar object), select that object as grid power and enable **Negate grid power** if it reports export as positive; "Ack" corresponds to **Only use acknowledged values**.

**Can I run both adapters in parallel?**
Yes, for reading. Enable **read-only mode** for the charger in go-e-charger while you compare values: it then reads data but sends no control commands. Do not let both adapters control the same charger at the same time (go-e PV control / writes to `allow_charging` or `amperePV` and go-e-charger ChargeManager / ChargeNOW) – they would overwrite each other. When you are satisfied, stop the go-e instance (or its PV control), disable read-only mode and enable `Settings.ChargeManager`.

**Do I lose my history?**
History data is stored per object ID. Enable history for the new datapoints; existing data stays stored under the `go-e.0` IDs.

**What about the flash/EEPROM of the charger?**
go-e-charger writes the charging current via the volatile key `amx` (only firmware 033 uses `amp`) and drops commands whose value the charger already reports.

## Not (yet) supported

The following functions of the go-e adapter are not available in go-e-charger. Ideas are tracked as issues – feedback and pull requests are welcome:

- Min+PV mode (always at least 6 A, plus surplus) – [#920](https://github.com/hombach/ioBroker.go-e-charger/issues/920)
- energy of the current session and energy limit in kWh – [#921](https://github.com/hombach/ioBroker.go-e-charger/issues/921)
- timer: charge for X minutes / stop at a given time – [#923](https://github.com/hombach/ioBroker.go-e-charger/issues/923)
- script interface in watts (`energy.max_watts`, `adjustAmpLevelInWatts`) – [#924](https://github.com/hombach/ioBroker.go-e-charger/issues/924)
- configurable phase-switch thresholds, buffer and delay – [#925](https://github.com/hombach/ioBroker.go-e-charger/issues/925)
- writing device settings (cable lock, access control, LED, button current levels) – [#926](https://github.com/hombach/ioBroker.go-e-charger/issues/926)
- stop at a car SoC, the charger's own PV calculation (`ids`), MQTT/cloud/load-management information and the electricity exchange (aWATTar) values