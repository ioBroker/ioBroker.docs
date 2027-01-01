---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/datapoints.md":{"title":{"en":"Data points"},"content":"en/adapterref/iobroker.faikout/docs/en/datapoints.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
---
# Data points

All data points the adapter can create. `<device>` is the name of the module (as it reports to the broker), `<unit>` the identifier of an outdoor unit from the tab “Multi split”. Access: R = read only, RW = writable. A data point only exists once the condition in “Present when” is met; nothing is created for values a module never reports. This list is generated from the object definitions of the adapter (`node werkzeuge/datenpunkte.js`) and checked by a test.

## Instance

Present when: always

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `info.connection` | At least one faikout module connected | boolean |  | R |
| `info.setupHint` | Setup hint (empty = modules deliver data) | string |  | R |
| `surplus.enabled` | Solar surplus: enabled for all devices | boolean |  | RW |
| `info.outdoorUnitsObservation` | Observation for the multi split suggestion (JSON) | string |  | R |

## Operation (`control`)

Present when: the module reports this value at least once. Which ones a unit has depends on the model and on the module settings (“no…” switches). The number twins (`…Num`) exist together with their text data point.

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.control.power` | Power | boolean |  | RW |
| `<device>.control.mode` | Operating mode | string |  | RW |
| `<device>.control.selectedMode` | Selected operating mode | string |  | RW |
| `<device>.control.target` | Target temperature | number | °C | RW |
| `<device>.control.fan` | Fan speed | string |  | RW |
| `<device>.control.swing` | Swing | string |  | RW |
| `<device>.control.swingv` | Swing vertical | boolean |  | RW |
| `<device>.control.swingh` | Swing horizontal | boolean |  | RW |
| `<device>.control.preset` | Preset | string |  | RW |
| `<device>.control.demand` | Demand control | number | % | RW |
| `<device>.control.econo` | Econo mode | boolean |  | RW |
| `<device>.control.powerful` | Powerful | boolean |  | RW |
| `<device>.control.comfort` | Comfort mode | boolean |  | RW |
| `<device>.control.streamer` | Streamer | boolean |  | RW |
| `<device>.control.sensor` | Sensor mode | boolean |  | RW |
| `<device>.control.led` | LED | boolean |  | RW |
| `<device>.control.quiet` | Quiet outdoor | boolean |  | RW |
| `<device>.control.humidify` | Humidify | string |  | RW |
| `<device>.control.modeNum` | Operating mode (number) | number |  | RW |
| `<device>.control.fanNum` | Fan speed (number) | number |  | RW |
| `<device>.control.swingNum` | Swing (number) | number |  | RW |
| `<device>.control.presetNum` | Preset (number) | number |  | RW |

## Measured values (`status`)

Present when: the module reports this value at least once. `comp` and `fanfreq` are in Hz by default and in rpm with the module settings `ha.comprpm` / `ha.fanrpm`; the unit of the object follows. Newer firmware reports `compfreq` instead of `comp`; the adapter then keeps `comp` up to date from it (in Hz on new devices).

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.status.temp` | Room temperature (external sensor if present) | number | °C | R |
| `<device>.status.achome` | Room temperature (unit's own sensor) | number | °C | R |
| `<device>.status.inlet` | Inlet temperature | number | °C | R |
| `<device>.status.outside` | Outside temperature | number | °C | R |
| `<device>.status.liquid` | Refrigerant temperature | number | °C | R |
| `<device>.status.env` | External reference temperature | number | °C | R |
| `<device>.status.hum` | Indoor humidity | number | % | R |
| `<device>.status.actarget` | Unit setpoint | number | °C | R |
| `<device>.status.comp` | Compressor speed | number | Hz | R |
| `<device>.status.compfreq` | Compressor speed (as reported) | number | Hz | R |
| `<device>.status.fanfreq` | Fan speed | number | Hz | R |
| `<device>.status.fanrpm` | Fan speed | number | rpm | R |
| `<device>.status.anglev` | Louvre angle | number | ° | R |
| `<device>.status.consumption` | Power consumption | number | W | R |
| `<device>.status.energy` | Lifetime energy outdoor unit (module meter) | number | kWh | R |
| `<device>.status.energyheat` | Lifetime heating energy | number | kWh | R |
| `<device>.status.energycool` | Lifetime cooling energy | number | kWh | R |
| `<device>.status.heat` | Heating | boolean |  | R |
| `<device>.status.slave` | Controlled by other unit | boolean |  | R |
| `<device>.status.antifreeze` | Anti-freeze active | boolean |  | R |
| `<device>.status.flap` | Flap | boolean |  | R |
| `<device>.status.control` | Automatic control | boolean |  | R |
| `<device>.status.model` | Model | string |  | R |
| `<device>.status.protocol` | Protocol | string |  | R |
| `<device>.status.action` | Current action | string |  | R |
| `<device>.status.loopback` | Loopback test mode | boolean |  | R |
| `<device>.status.bletemp` | BLE sensor temperature | number | °C | R |
| `<device>.status.blehum` | BLE sensor humidity | number | % | R |
| `<device>.status.blebat` | BLE sensor battery | number | % | R |
| `<device>.status.autoe` | Faikout automation (timed and temperature switching) | boolean |  | RW |
| `<device>.status.autop` | Automation: switch by temperature | boolean |  | R |
| `<device>.status.autor` | Automation: tolerance around target (0 = module does not control) | number | °C | R |
| `<device>.status.autot` | Automation: target temperature | number | °C | R |
| `<device>.status.auto0` | Automation: switch-off time (HHMM) | string |  | R |
| `<device>.status.auto1` | Automation: switch-on time (HHMM) | string |  | R |
| `<device>.status.reason` | Disconnect or restart reason | string |  | R |

## Module (`info`)

Present when: the module reports this value at least once. `unreachable` and `acUnreachable` exist as soon as `up` or `online` exist.

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.info.online` | Air conditioner online | boolean |  | R |
| `<device>.info.acUnreachable` | Module or air conditioner not reachable | boolean |  | R |
| `<device>.info.ipv4` | IP address | string |  | R |
| `<device>.info.rssi` | WiFi signal | number | dBm | R |
| `<device>.info.ssid` | WiFi network | string |  | R |
| `<device>.info.bssid` | WiFi BSSID | string |  | R |
| `<device>.info.chan` | WiFi channel | number |  | R |
| `<device>.info.uptime` | Uptime | number | s | R |
| `<device>.info.mqttUp` | MQTT uptime | number | s | R |
| `<device>.info.version` | Firmware version | string |  | R |
| `<device>.info.build` | Firmware build | string |  | R |
| `<device>.info.buildSuffix` | Hardware variant | string |  | R |
| `<device>.info.app` | Application | string |  | R |
| `<device>.info.id` | Device ID | string |  | R |
| `<device>.info.mem` | Free memory | number | B | R |
| `<device>.info.spi` | Free SPI RAM | number | B | R |
| `<device>.info.flash` | Flash size | number | B | R |
| `<device>.info.rst` | Reset reason | number |  | R |
| `<device>.info.dma` | Free DMA memory | number | B | R |
| `<device>.info.restart` | Restart in | number | s | R |
| `<device>.info.ipv6` | IPv6 address | string |  | R |
| `<device>.info.secureboot` | Secure boot | boolean |  | R |
| `<device>.info.nvsecryption` | Settings memory encrypted | boolean |  | R |
| `<device>.info.up` | Module online | boolean |  | R |
| `<device>.info.unreachable` | Module not reachable | boolean |  | R |
| `<device>.info.ts` | Last message | string |  | R |
| `<device>.info.failedSet` | Last setting rejected by the air conditioner | string |  | R |
| `<device>.info.demandCapable` | Demand control supported | string |  | R |

## Consumption (`consumption`)

Present when: the module reports the matching energy meter (`energy`, `energyheat`, `energycool`).

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.consumption.total.currentHour` | Outdoor unit (module meter): Current hour | number | kWh | R |
| `<device>.consumption.total.lastHour` | Outdoor unit (module meter): Last full hour | number | kWh | R |
| `<device>.consumption.total.today` | Outdoor unit (module meter): Today | number | kWh | R |
| `<device>.consumption.total.yesterday` | Outdoor unit (module meter): Yesterday | number | kWh | R |
| `<device>.consumption.total.thisMonth` | Outdoor unit (module meter): This month | number | kWh | R |
| `<device>.consumption.total.lastMonth` | Outdoor unit (module meter): Last month | number | kWh | R |
| `<device>.consumption.total.hoursJson` | Outdoor unit (module meter): Last 48 hours (JSON) | string |  | R |
| `<device>.consumption.total.daysJson` | Outdoor unit (module meter): Last 62 days (JSON) | string |  | R |
| `<device>.consumption.total.monthsJson` | Outdoor unit (module meter): Last 24 months (JSON) | string |  | R |
| `<device>.consumption.heating.currentHour` | Heating: Current hour | number | kWh | R |
| `<device>.consumption.heating.lastHour` | Heating: Last full hour | number | kWh | R |
| `<device>.consumption.heating.today` | Heating: Today | number | kWh | R |
| `<device>.consumption.heating.yesterday` | Heating: Yesterday | number | kWh | R |
| `<device>.consumption.heating.thisMonth` | Heating: This month | number | kWh | R |
| `<device>.consumption.heating.lastMonth` | Heating: Last month | number | kWh | R |
| `<device>.consumption.heating.hoursJson` | Heating: Last 48 hours (JSON) | string |  | R |
| `<device>.consumption.heating.daysJson` | Heating: Last 62 days (JSON) | string |  | R |
| `<device>.consumption.heating.monthsJson` | Heating: Last 24 months (JSON) | string |  | R |
| `<device>.consumption.cooling.currentHour` | Cooling: Current hour | number | kWh | R |
| `<device>.consumption.cooling.lastHour` | Cooling: Last full hour | number | kWh | R |
| `<device>.consumption.cooling.today` | Cooling: Today | number | kWh | R |
| `<device>.consumption.cooling.yesterday` | Cooling: Yesterday | number | kWh | R |
| `<device>.consumption.cooling.thisMonth` | Cooling: This month | number | kWh | R |
| `<device>.consumption.cooling.lastMonth` | Cooling: Last month | number | kWh | R |
| `<device>.consumption.cooling.hoursJson` | Cooling: Last 48 hours (JSON) | string |  | R |
| `<device>.consumption.cooling.daysJson` | Cooling: Last 62 days (JSON) | string |  | R |
| `<device>.consumption.cooling.monthsJson` | Cooling: Last 24 months (JSON) | string |  | R |

## Efficiency (`efficiency`)

Present when: the module reports the values needed for the estimate (`liquid`, room temperature, fan). If they are missing, only `quality` and `missing` exist. `heatPrice` needs an electricity price in the settings.

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.efficiency.heatOutput` | Heat output (estimated) | number | kW | R |
| `<device>.efficiency.coolingOutput` | Cooling output (estimated) | number | kW | R |
| `<device>.efficiency.cop` | COP/EER now (smoothed) | number |  | R |
| `<device>.efficiency.airflow` | Airflow | number | m³/h | R |
| `<device>.efficiency.outletTemperature` | Outlet air temperature (estimated) | number | °C | R |
| `<device>.efficiency.defrosting` | Defrosting | boolean |  | R |
| `<device>.efficiency.state` | What the unit is doing | string |  | R |
| `<device>.efficiency.quality` | Quality of the values | string |  | R |
| `<device>.efficiency.uncertainty` | Uncertainty of the output | number | % | R |
| `<device>.efficiency.missing` | Missing values of the unit | string |  | R |
| `<device>.efficiency.sharedOutdoorUnit` | Shared outdoor unit (multi split) | boolean |  | R |
| `<device>.efficiency.copToday` | COP today | number |  | R |
| `<device>.efficiency.copYesterday` | COP yesterday | number |  | R |
| `<device>.efficiency.copThisMonth` | COP this month | number |  | R |
| `<device>.efficiency.copLastMonth` | COP last month | number |  | R |
| `<device>.efficiency.eerToday` | EER today | number |  | R |
| `<device>.efficiency.eerYesterday` | EER yesterday | number |  | R |
| `<device>.efficiency.eerThisMonth` | EER this month | number |  | R |
| `<device>.efficiency.eerLastMonth` | EER last month | number |  | R |
| `<device>.efficiency.hoursJson` | Heat, cooling and electricity, last 48 hours (JSON) | string |  | R |
| `<device>.efficiency.daysJson` | Heat, cooling and electricity, last 62 days (JSON) | string |  | R |
| `<device>.efficiency.monthsJson` | Heat, cooling and electricity, last 24 months (JSON) | string |  | R |
| `<device>.efficiency.heat.today` | Heat: Today | number | kWh | R |
| `<device>.efficiency.heat.yesterday` | Heat: Yesterday | number | kWh | R |
| `<device>.efficiency.heat.thisMonth` | Heat: This month | number | kWh | R |
| `<device>.efficiency.heat.lastMonth` | Heat: Last month | number | kWh | R |
| `<device>.efficiency.cold.today` | Cooling energy: Today | number | kWh | R |
| `<device>.efficiency.cold.yesterday` | Cooling energy: Yesterday | number | kWh | R |
| `<device>.efficiency.cold.thisMonth` | Cooling energy: This month | number | kWh | R |
| `<device>.efficiency.cold.lastMonth` | Cooling energy: Last month | number | kWh | R |
| `<device>.efficiency.heatPrice` | Cost per kWh of heat today | number | €/kWh | R |

## Defrost log (`defrost`)

Present when: the module reports measured values. For indoor units assigned to an outdoor unit (tab “Multi split”) the data points are under `outdoorUnits.<unit>.defrost` instead, once per outdoor unit.

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.defrost.active` | Defrosting now | boolean |  | R |
| `<device>.defrost.lastStart` | Last defrost: start | number |  | R |
| `<device>.defrost.lastDuration` | Last defrost: duration | number | min | R |
| `<device>.defrost.lastOutsideTemperature` | Last defrost: outside temperature | number | °C | R |
| `<device>.defrost.lastInterval` | Last defrost: heating time since the one before | number | min | R |
| `<device>.defrost.lastEnergy` | Last defrost: electricity | number | kWh | R |
| `<device>.defrost.countToday` | Defrost cycles today | number |  | R |
| `<device>.defrost.countYesterday` | Defrost cycles yesterday | number |  | R |
| `<device>.defrost.durationToday` | Defrost time today | number | min | R |
| `<device>.defrost.durationYesterday` | Defrost time yesterday | number | min | R |
| `<device>.defrost.source` | Defrost detection (firmware or estimated) | string |  | R |
| `<device>.defrost.listJson` | Last defrost cycles (JSON) | string |  | R |

## Cold and heat guard (`guard`)

Present when: the guards are enabled (tab “Guards”) and a row with cold or heat guard exists for this air conditioner.

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.guard.cold` | Room too cold | boolean |  | R |
| `<device>.guard.heat` | Room too warm | boolean |  | R |
| `<device>.guard.state` | Guard state | string |  | R |
| `<device>.guard.message` | Last guard message | string |  | R |
| `<device>.guard.lastTrigger` | Guard last triggered | number |  | R |
| `<device>.guard.temperature` | Temperature watched by the guard | number | °C | R |

## Climate control (`regulation`)

Present when: the module has reported once (created for every device; the control itself stays off until it is enabled).

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `<device>.regulation.demand.active` | Demand control active | boolean |  | RW |
| `<device>.regulation.demand.capableReason` | Demand capability: reason | string |  | R |
| `<device>.regulation.demand.commandsPerHour` | Commands in the last hour | number |  | R |
| `<device>.regulation.demand.curveJson` | Curve and limits of this device | string |  | R |
| `<device>.regulation.demand.dryRun` | Dry run in effect (calculate only, never send) - set in the instance settings | boolean |  | R |
| `<device>.regulation.demand.outsideMean` | Outside temperature (30 min mean) | number | °C | R |
| `<device>.regulation.demand.rawValue` | Raw value before limits | number | % | R |
| `<device>.regulation.demand.reason` | Demand limit: reason | string |  | R |
| `<device>.regulation.demand.setpoint` | Calculated demand | number | % | R |
| `<device>.regulation.demand.state` | Demand limit: state | string |  | R |
| `<device>.regulation.demand.stateJson` | Internal state (restart-safe) | string |  | R |
| `<device>.regulation.demand.strategy` | Strategy | string |  | R |
| `<device>.regulation.demand.wouldSend` | Last command (or would-send in dry run) | string |  | R |
| `<device>.regulation.historyJson` | Demand limit, last 24 hours | string |  | R |
| `<device>.regulation.humidity.active` | Humidity control active | boolean |  | RW |
| `<device>.regulation.humidity.dewPoint` | Dew point | number | °C | R |
| `<device>.regulation.humidity.intervention` | Humidity intervention running | boolean |  | R |
| `<device>.regulation.humidity.margin` | Dew point spread | number | K | R |
| `<device>.regulation.humidity.reason` | Reason | string |  | R |
| `<device>.regulation.lastCommand` | Last command (or would-send in dry run) | string |  | R |
| `<device>.regulation.manual.locked` | Manual override (automation waits) | boolean |  | R |
| `<device>.regulation.manual.resume` | Resume automation now | boolean |  | RW |
| `<device>.regulation.manual.until` | Automation waits until | number |  | R |
| `<device>.regulation.mode` | Who controls | string |  | R |
| `<device>.regulation.reason` | Control: reason (overall) | string |  | R |
| `<device>.regulation.schedule.absenceJson` | Absence | string |  | RW |
| `<device>.regulation.schedule.active` | Weekly schedule active | boolean |  | RW |
| `<device>.regulation.schedule.level` | Current temperature level | string |  | R |
| `<device>.regulation.schedule.missing` | Weekly schedule switched on, but none stored yet | boolean |  | R |
| `<device>.regulation.schedule.next` | Next switching time | number |  | R |
| `<device>.regulation.schedule.nextLevel` | Next temperature level | string |  | R |
| `<device>.regulation.schedule.weekJson` | Weekly schedule | string |  | RW |
| `<device>.regulation.sensors.correction` | Sensor correction of the unit setpoint | number | K | R |
| `<device>.regulation.sensors.correctionInterval` | Readjust at the earliest every … minutes (applies at once) | number | min | RW |
| `<device>.regulation.sensors.correctionStatus` | Sensor correction: what is happening and what comes next | string |  | R |
| `<device>.regulation.sensors.humidity` | Humidity used | number | % | R |
| `<device>.regulation.sensors.humidityKind` | Humidity sensor: kind of source | string |  | R |
| `<device>.regulation.sensors.humiditySource` | Humidity sensor | string |  | R |
| `<device>.regulation.sensors.humidityStatus` | Humidity sensor state | string |  | R |
| `<device>.regulation.sensors.note` | Sensors: note on a missing data point | string |  | R |
| `<device>.regulation.sensors.outside` | Outside temperature used | number | °C | R |
| `<device>.regulation.sensors.outsideKind` | Outside sensor: kind of source | string |  | R |
| `<device>.regulation.sensors.outsideSource` | Outside sensor | string |  | R |
| `<device>.regulation.sensors.outsideStatus` | Outside sensor state | string |  | R |
| `<device>.regulation.sensors.room` | Room temperature used | number | °C | R |
| `<device>.regulation.sensors.roomKind` | Room sensor: kind of source | string |  | R |
| `<device>.regulation.sensors.roomSource` | Room sensor | string |  | R |
| `<device>.regulation.sensors.roomStatus` | Room sensor state | string |  | R |
| `<device>.regulation.sensors.target` | Target at the room sensor | number | °C | R |
| `<device>.regulation.state` | Control: state (overall) | string |  | R |
| `<device>.regulation.surplus.active` | Solar surplus active (off = paused) | boolean |  | RW |
| `<device>.regulation.surplus.availableW` | Available surplus (smoothed) | number | W | R |
| `<device>.regulation.surplus.balancingDue` | Battery balancing due | boolean |  | R |
| `<device>.regulation.surplus.budgetW` | Allowed power (budget) | number | W | R |
| `<device>.regulation.surplus.direction` | Direction | string |  | R |
| `<device>.regulation.surplus.energyToday` | Energy today | number | kWh | R |
| `<device>.regulation.surplus.lastFull` | Last full charge | number |  | R |
| `<device>.regulation.surplus.powerOff` | Switch off at power | number | W | RW |
| `<device>.regulation.surplus.powerOn` | Switch on at power | number | W | RW |
| `<device>.regulation.surplus.reason` | Reason | string |  | R |
| `<device>.regulation.surplus.runtimeToday` | Runtime today | number | min | R |
| `<device>.regulation.surplus.soc` | Battery SoC used | number | % | R |
| `<device>.regulation.surplus.socLock` | Battery: hard lock below | number | % | RW |
| `<device>.regulation.surplus.socRelease` | Battery: release at | number | % | RW |
| `<device>.regulation.surplus.socStart` | Battery: start above | number | % | RW |
| `<device>.regulation.surplus.socStop` | Battery: stop below | number | % | RW |
| `<device>.regulation.surplus.startsToday` | Starts today | number |  | R |
| `<device>.regulation.surplus.state` | Solar surplus state | string |  | R |
| `<device>.regulation.surplus.targetShift` | Setpoint shift | number | K | R |
| `<device>.regulation.surplus.waitingFor` | Solar surplus waits for | string |  | R |
| `<device>.regulation.target.down` | Target temperature one step cooler | boolean |  | RW |
| `<device>.regulation.target.up` | Target temperature one step warmer | boolean |  | RW |

## Outdoor units (`outdoorUnits`)

Present when: an outdoor unit with its indoor units is confirmed in the tab “Multi split”.

| Data point | Meaning | Type | Unit | Access |
| --- | --- | --- | --- | --- |
| `outdoorUnits.<unit>.power` | Power of the outdoor unit | number | W | R |
| `outdoorUnits.<unit>.energyToday` | Energy today | number | kWh | R |
| `outdoorUnits.<unit>.energyThisMonth` | Energy this month | number | kWh | R |
| `outdoorUnits.<unit>.otherToday` | Today not counted by an indoor unit (standby, defrosting) | number | kWh | R |
| `outdoorUnits.<unit>.copToday` | System COP today (estimated) | number |  | R |
| `outdoorUnits.<unit>.energyYesterday` | Energy yesterday | number | kWh | R |
| `outdoorUnits.<unit>.energyLastMonth` | Energy last month | number | kWh | R |
| `outdoorUnits.<unit>.otherYesterday` | Yesterday not counted by an indoor unit (standby, defrosting) | number | kWh | R |
| `outdoorUnits.<unit>.copYesterday` | System COP yesterday (estimated) | number |  | R |
| `outdoorUnits.<unit>.indoorUnits` | Indoor units | string |  | R |
| `outdoorUnits.<unit>.sharesJson` | Shares of the indoor units today (JSON) | string |  | R |
| `outdoorUnits.<unit>.demand` | Demand limit of the group (same value for all indoor units) | number | % | R |
| `outdoorUnits.<unit>.demandReason` | Demand limit of the group: how the value comes about | string |  | R |
| `outdoorUnits.<unit>.leader` | Indoor unit that determines the group value | string |  | R |
| `outdoorUnits.<unit>.defrost.active` | Defrosting now | boolean |  | R |
| `outdoorUnits.<unit>.defrost.lastStart` | Last defrost: start | number |  | R |
| `outdoorUnits.<unit>.defrost.lastDuration` | Last defrost: duration | number | min | R |
| `outdoorUnits.<unit>.defrost.lastOutsideTemperature` | Last defrost: outside temperature | number | °C | R |
| `outdoorUnits.<unit>.defrost.lastInterval` | Last defrost: heating time since the one before | number | min | R |
| `outdoorUnits.<unit>.defrost.lastEnergy` | Last defrost: electricity | number | kWh | R |
| `outdoorUnits.<unit>.defrost.countToday` | Defrost cycles today | number |  | R |
| `outdoorUnits.<unit>.defrost.countYesterday` | Defrost cycles yesterday | number |  | R |
| `outdoorUnits.<unit>.defrost.durationToday` | Defrost time today | number | min | R |
| `outdoorUnits.<unit>.defrost.durationYesterday` | Defrost time yesterday | number | min | R |
| `outdoorUnits.<unit>.defrost.source` | Defrost detection (firmware or estimated) | string |  | R |
| `outdoorUnits.<unit>.defrost.listJson` | Last defrost cycles (JSON) | string |  | R |