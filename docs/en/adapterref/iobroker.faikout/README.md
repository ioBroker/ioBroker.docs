---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/datapoints.md":{"title":{"en":"Data points"},"content":"en/adapterref/iobroker.faikout/docs/en/datapoints.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
---
![Logo](admin/faikout.png)

# ioBroker.faikout

Connect Daikin air conditioners equipped with a [faikout](https://codeberg.org/RevK/ESP32-Faikout)
module to ioBroker — purely over MQTT, entirely local, no cloud and no vendor API.

The adapter brings **its own MQTT broker**. You point the faikout modules at it and that is all;
no separate broker, no `mqtt` adapter instance, and no interference with any MQTT setup you
already run.

## Why a dedicated adapter

A faikout module also emulates the old local Daikin HTTP API, so it can be used with the
`daikin` adapter. Over MQTT, however, it exposes considerably more — in particular values the
HTTP API does not provide at all:

| Value | HTTP (`daikin` adapter) | MQTT (this adapter) |
|---|---|---|
| Indoor humidity | not reported | yes |
| Energy counters (total / heating / cooling) | not reported | yes |
| Current power draw | not reported | yes |
| Compressor speed | reported as 0 | yes |
| Fan speed | not reported | yes |
| Refrigerant temperature | not reported | yes |
| Demand limit, louvre angle, presets | not reported | yes |
| WiFi and device diagnostics | version only | yes |

## Data points are created dynamically

A faikout module only publishes a field when the attached air conditioner actually supports it,
and its own settings can hide further ones. There is therefore **no fixed list of fields**: the
adapter creates exactly the data points it receives and silently omits the rest. Two units of
different models will legitimately end up with different object trees.

Fields the adapter does not know yet are still created, with a type derived from the value, and
noted in the log.

Objects are grouped per device:

- `<device>.control.*` — writable: power, mode, target temperature, fan, swing, preset, demand,
  econo, powerful, comfort, streamer, sensor, LED, quiet, humidify. `selectedMode` is the operating mode
  without "off": while the unit runs it equals `mode`, while it is off it keeps the mode set last (taken
  from the module's native status). Writing it sends the mode and switches the unit on.
- `mode`, `fan`, `swing` and `preset` are text, as the module speaks them. Each has a numeric twin
  (`modeNum`, `fanNum`, `swingNum`, `presetNum`) with `common.states` such as
  `{0: "off", 1: "heat_cool", 2: "cool", 3: "heat", 4: "dry", 5: "fan_only"}` for Lovelace and other
  tools that expect numbers. Both are writable and mean the same: a command on either sends exactly one
  command to the module (as text); both are set with `ack=true` when the module confirms. The numbers
  are fixed; new values of a future firmware are appended.
- `<device>.status.*` — readings: temperatures, humidity, energy, power, compressor and fan speed
- `<device>.info.*` — device diagnostics: IP, WiFi signal, uptime, firmware. Reachability: `up` (module
  connected to the broker) and `online` (air conditioner answers the module) keep their role
  `indicator.reachable`. Next to them, for the type detector (vis, iot, Lovelace), there are two read-only data
  points with the role `indicator.maintenance.unreach`: `unreachable` = not `up` (module not reachable) and
  `acUnreachable` = not (`up` and `online`) (module or air conditioner not reachable). Both are `true` as soon
  as the module is gone, whichever of them a tool picks; `online` itself keeps its last value then. At adapter
  start and stop `up` is set to `false` (and both data points to `true`) until the module reports again.
- `<device>.defrost.*` — log of the defrost cycles: start, duration, outside temperature, heating time since
  the previous cycle, electricity, count and duration per day, the last 50 cycles as JSON. On a multi split
  once per outdoor unit (`outdoorUnits.<unit>.defrost.*`).
- `<device>.guard.*` — cold and heat guard (only when enabled): `cold`, `heat`, `state`, `message`,
  `lastTrigger`, `temperature`.
- `info.setupHint` (instance) — empty while the modules deliver data. Otherwise it says what is wrong and
  what to do: no module connected to the broker of the adapter, connected to an external broker without any
  message of a module, a module connected but silent, or a module reporting without values of the air
  conditioner. The text is written to the log once, not at every restart.

The complete list of all data points with meaning, unit and access: [English](/#/docs/adapterref/iobroker.faikout/docs/en/datapoints.md) ·
[Deutsch](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/datenpunkte.md).

## Setup

1. Install the adapter and open the instance configuration.
2. Choose the broker port (default `1888`). It must not collide with another MQTT broker.
   Optionally set a user name and password; leaving the user name empty accepts unauthenticated
   connections, which is the usual case inside a home network.
3. Open the web interface of each faikout module, go to **Settings → Basic** and set
   **MQTT host** to `<ioBroker IP>:<port>`. The module reconnects on its own.
   The tab **Find modules** shows the exact value to copy (see below).

### Internal or external broker

By default the adapter runs its **own MQTT broker** – nothing else has to be installed, the
modules only point to it. In the tab **MQTT broker** you can choose an **external broker** instead
(for example Mosquitto or the ioBroker MQTT adapter): the adapter then connects as a client with
address, port, optional TLS, user name, password, client ID and an optional topic prefix. "Test
connection" checks the values of the form before saving and says whether the broker is reachable,
rejects the sign-in or does not answer.

With an external broker the adapter's own broker does not run and its port becomes free. The
modules must point to the external broker themselves (module setting `mqtthost`); the adapter does
not change that automatically – the tab "Find modules" shows which modules still point elsewhere
and can switch one over. Switching between the two modes loses no data; the adapter restarts after
saving.

### Find modules

The tab **Find modules** in the instance settings helps with step 3:

- **Address for modules** is the address under which the modules reach this ioBroker. It is
  pre-filled from the network interfaces of the host. If only Docker addresses (172.16.0.0/12)
  are found, enter the address of the Docker host yourself. Below it the ready-to-copy value
  for **MQTT host** (`address:port`) is shown.
- **Search** asks once via mDNS for `_http._tcp` (every faikout module announces its web interface
  there) and reads the settings page `/revk-settings` of every candidate - read only, with a 2 s
  timeout and at most 4 requests at a time. Nothing is changed on the modules, and there is no
  background or scheduled search. Answers repeated by an mDNS reflector (e.g. a UniFi gateway)
  are attributed to the address in the A record, not to the reflector.
- **Check address** reads the settings page of one IP address or host name - useful in Docker
  (bridge network), where mDNS does not reach the modules. There is no range scan.
- The result lists name / host name, IP, firmware / hardware and the status: connected to this
  adapter, set to this adapter but not connected, no MQTT broker set, other MQTT broker, settings
  protected by password, or web login required.

- **Connect a module** sets the MQTT host of ONE module to this adapter: choose the module from
  the search, click **Check** (fresh read of the module, preview of host name, IP, firmware and
  MQTT host old → new), then **Connect** and confirm. If the module currently uses another MQTT
  broker, "Replace other broker" has to be ticked as well. Right before saving the module is read
  again; if anything changed since the check, nothing is saved. The module gets one POST with
  `mqtthost=<address>:<port>` (plus MQTT user/password if this adapter has a user) and restarts;
  it has to report to this adapter within 90 s. **Restore** writes the MQTT host read before
  back (an old MQTT password cannot be read back - you get a warning if it was changed). A
  settings password of the module is used for that one action only and never saved. Nothing else
  is changed: no second broker, no firmware update, no OTA settings, and never several modules
  at once.

Values from the modules' settings forms (broker, user, passwords) are neither logged nor saved.

### Running ioBroker in Docker

The broker port has to be published by the container, otherwise the modules cannot reach it.
Add a port mapping for the configured port.

### Module settings for the complete set of data points

What the adapter can show depends on the settings in the faikout module (web interface,
**Settings**; most of them sit under the **Advanced** settings; older firmware spells them without
the dot, e.g. `haenable`, `nohumidity`). These are the relevant ones:

| Setting | Required value | Effect |
|---|---|---|
| **MQTT host** (Basic) | `<ioBroker IP>:<port>` | Connects the module to the adapter's broker. |
| `ha.enable` ("Home Assistant") | on (recommended) | With it on, the module publishes its readings in clear text (`state/<name>`). With it off, `state/<name>` carries diagnostics only — the adapter then reads temperatures, mode and energy from the native status message (`state/<name>/status`) instead and logs a note. Off is usable, but the setpoint range and step (from the Home Assistant discovery) and the rpm unit for compressor and fan are missing then; on is recommended for the complete set of values. |
| `ha.fanrpm` | on (recommended) | Fan speed `status.fanfreq` in rpm instead of Hz (default: Hz, one decimal). The adapter detects the unit itself (from the module's Home Assistant discovery) and sets it on the state; rpm is just more precise. |
| `ha.comprpm` | on (recommended) | Compressor speed in rpm instead of Hz (default: Hz). Detected automatically as well. Newer module firmware reports it as `compfreq` instead of `comp`: `status.compfreq` shows the reported value, and the adapter keeps `status.comp` up to date from it – in the unit that data point already has, in Hz on new devices. |
| `ha.switches` | on | Adds `autoe` (main switch of the module's own automation) to the readings. |
| `no.hvacaction` | **off** (default is on) | Adds `action` — what the unit is actually doing (heating, cooling, idle …). |
| `no.humidity` | off (default) | Humidity `hum`. Only switch it on if the unit has no humidity sensor. |
| `no.demand` | off (default) | Demand limit `demand`. |
| `no.led` | **off** (default is on) | LED control — only if the unit's display LED can be switched. |
| `no.humidify` | off (default is on) | Humidifier control — only for units with a humidifier. |
| other `no.*` (`econo`, `powerful`, `comfort`, `streamer`, `quiet`, `sensor`, `swingv`, `swingh`, `flap`, `antifreeze`) | off (default) | Each one hides the matching function. Switch on only for functions your unit really lacks. |
| `livestatus` | on (recommended) | Reports immediately instead of every `reporting` seconds, see below. |
| `reporting` | 60 (default) | Interval of the periodic report in seconds. |

No setting is needed for energy counters, power draw, compressor and fan speed, refrigerant and
outside temperature: the module reads them from the unit on its own. Whether they appear depends
only on the model — a unit that does not report a value simply has no data point for it.

### Faster feedback

Out of the box a module reports its state every 60 seconds (`reporting` setting), so a command
is only confirmed with the next report — expect up to a minute. Enabling `livestatus` in the
module's **Extra** settings makes it report immediately.

### Settings the air conditioner does not accept

A module sends a setting to the air conditioner and reads it back. If the unit still reports its old
value after several rounds (`s21.tries`, 10 by default), the module drops the change, shows the value
of the unit again and publishes the rejected fields on `error/<name>/failed-set`. Until then the module
already shows the requested value, so it looks as if something had reset it.

The adapter logs this as a warning (`… the air conditioner did not accept demand=90 …`) and stores the
last rejection in `<device>.info.failedSet` as JSON with the requested values and the time:
`{"time":"2026-11-05T14:40:51.085Z","settings":{"demand":90}}`. The adapter itself does not send
anything in this situation.

Known case: **demand control** (`control.demand`). Some units acknowledge the command but keep
reporting 100 % — seen on units that still have Daikin's own WiFi adapter fitted. The module can only
pass on the percentage; the modes of Daikin's app (off / automatic / fixed) are not part of what is
known about the S21 interface. Econo is only taken over while the unit is running.

### Lovelace, type detector and other tools that expect numbers

The module speaks text (`mode` = `"cool"`), and the text states stay the main form for scripts, vis and
the device cards. Lovelace, however, converts the keys of `common.states` to numbers when it writes a
climate entity; with text keys this gives `NaN` and the command is lost. Use the numeric twins in
`<device>.control.*` for such tools:

| State       | Role                        | Values                                                                        |
| ----------- | --------------------------- | ----------------------------------------------------------------------------- |
| `modeNum`   | `level.mode.airconditioner` | 0 off, 1 heat_cool, 2 cool, 3 heat, 4 dry, 5 fan_only                         |
| `fanNum`    | `level.mode.fan`            | 0 auto, 1 night, 2 low, 3 lowMedium, 4 medium, 5 mediumHigh, 6 high           |
| `swingNum`  | `level.mode.swing`          | 0 off, 1 on, 2 vertical, 3 horizontal, 4 both, 5 comfort, 6 horizontalComfort |
| `presetNum` | `level.mode`                | 0 home, 1 eco, 2 boost                                                        |

The roles let the type detector find them as part of an air conditioner. Writing `2`, `"2"` or the label
`"cool"` to `modeNum` sends one command `cool` to the module; `modeNum` and `mode` are both set with
`ack=true` when the module confirms. A value outside the list is discarded with a warning in the log.
The twins are created with the first report of a module after the update.

## Climate control

The tabs **Schedules** (when which temperature applies) and **Climate control** (how the unit is
run) of the instance settings, the device cards (admin, device manager) and the vis widget
"Climate control" operate the built-in control. A step-by-step guide with pictures:
[English](/#/docs/adapterref/iobroker.faikout/docs/en/README.md) · [Deutsch](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md).

Nothing is sent until you switch a function on per unit. To try things out first there is a
**dry run** (tab "Climate control", "For advanced users"): the adapter then calculates and shows what
it would do, but sends nothing. Instances from older versions keep their dry run switched on.

- **Global template and per unit**: the template holds strategy, curves, limits (factory default
  40 % to 100 %), temperature levels and a template schedule and applies to all units. Each unit
  has an entry with who controls, sensor sources and frost protection. A unit follows the template
  until you change something for it: a curve, limit, strategy or temperature level you adjust becomes
  the unit's own value, "Reset to the template" takes it back (each part separately).
- **Visible calculation**: below each unit curve the line "How the value comes about right now" shows
  curve (or previous day) → room correction → result with the numbers of the control; the strength of
  the room correction and its dead band are dragged in a chart under "For advanced users".
- **Who controls**: *ioBroker adapter controls* (schedule, temperature levels, power limit, humidity – nothing is stored
  in the module) or *Faikout module controls itself* (the module controls to the target itself; the adapter supplies
  target, sensor value and schedule). While the module controls itself the power limit is only set with the
  strategy "Auto", and every change of the target is stored in the module's flash memory – the
  settings warn when a schedule changes the target six or more times a day.
- **Demand control** limits the power (`demand`) in 5 % steps, either by a curve over the outside
  temperature (drawn live, with the current operating point) or as "Auto" (yesterday's consumption
  plus a margin).
- **Temperature levels and weekly schedule** (tab "Schedules"): a temperature level is a complete
  state of the unit (on/off, mode, target, fan, maximum power). The weekly schedule is edited in the
  tab "Schedules" or on the device card (button "Weekly schedule") and takes effect at once: click into a block to
  add a switching time, drag a line to move it, click a line to change or delete it, copy and paste
  whole days, load the default schedule, set an absence.
- **Sensor sources**: automatic, sensor of the unit, BLE sensor on the module or any ioBroker data
  point. A room data point either adjusts the setpoint of the unit (recommended) or is sent to the
  module.
- **Humidity and dew point**, **manual override** (schedule and temperature levels wait after someone used the
  remote control; "End manual override" on the card ends the wait) and **public holidays** are set
  once for all units. After dehumidifying, an optional **fan run-on** dries the heat exchanger.
- **Cold and heat guard** (tab "Guards", off by default): reports when a room stays below or above a limit
  for too long and, if you choose so, switches this one air conditioner on. Independent of the climate
  control; it never changes the dry run or any other setting. Airing is recognised (window contact or fast
  temperature drop).
- **Powerful in a temperature level**: a level can switch Powerful on once when it starts (only for units
  that report `powerful`).
- **Copy, paste, reset**: below every chart of the settings (curve, temperature levels, humidity,
  weekly schedule) the content can be copied, pasted at another unit or in the template, and reset
  to the template or the factory default – with a short-lived "Undo".
- **Device card**: state and reason, power limit, temperature level and next switching time, three symbol
  buttons for demand control, humidity control and weekly schedule, sensors with a warning when a
  fallback sensor is used. The chart button explains the current decision (curve with operating
  point, steps of the calculation, last 24 hours).

### Power limit on Daikin units

For the power limit from the adapter to take effect, two things are needed:

1. **The Daikin Wi-Fi module must be switched on** (remote control, SP menu: hold "Powerful" until "SP 1" =
   Wi-Fi on appears; "SP oFF" = off; manual 3P649406).
2. **Demand control in the Daikin app (Onecta) must not be set to "Auto"** – with "Auto" the cloud keeps
   overwriting the value of the adapter.

A value rejected while the unit is switched off says nothing – the adapter keeps showing "not tested yet".

### Multi split: assigning indoor units to an outdoor unit

Several indoor units on one outdoor unit report the same outdoor unit meter. In the tab **Multi split**
every system is a tile (outdoor unit at the top, indoor units on the line below). The adapter never
assigns by itself:

1. A **suggestion** appears when the meters match (or press "Suggest assignment"); arrows and labels
   (A1, A2, B1 …) show what would move where, the level says how reliable it is (*certain* after 10 minutes
   of matching meters – the observation survives a restart).
2. Apply a suggested outdoor unit with the green **✓**; "Close suggestion" discards the rest.
3. Or **drag** an indoor unit onto an outdoor unit, a single system or "New outdoor unit"; drag it out to
   release it (with "Undo"). Then **Save**.

Every outdoor unit gets a device card and the data points `outdoorUnits.<id>.*` (power, energy today and
this month, rest, shares, **system COP**).

**Power limit per outdoor unit:** with demand control on, all assigned indoor units – including those
switched off – get the same power limit: the maximum of the requests of the running units. When none
runs, 100 % is sent once. **Indoor units without a Faikout module: do not set an own power limit for
them in the Daikin app**, otherwise their value takes part. Details: [docs/en](/#/docs/adapterref/iobroker.faikout/docs/en/README.md).

### Changing settings in the module

The tab **Module settings** reads a fixed list of settings from the module (HTTP GET only), shows
the difference to the form and writes after a confirmation: one MQTT message
`setting/<module name>` with only the changed values, then it reads back and reports the result
per setting. Before every write the state that was read is kept (the last five per module) and
can be loaded into the form again. Settings a module does not offer (this depends on firmware and
unit) are named and never written. Firmware/OTA, broker, Wi-Fi, passwords and the host name can
never be written from here. Every write wears the flash memory of the module and restarts it for
some settings.

## Visualisation (vis templates)

The folder [`vis-templates/`](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/vis-templates/) contains ready-made **vis 1** views for two units: overview,
one detail page per unit with controls, energy history and a phone view. They use only data points of
`faikout.0` and the widgets of this adapter – no scripts, no other adapters. Import instructions:
[vis-templates/README.md](/#/docs/adapterref/iobroker.faikout/vis-templates/README.md).

## Languages

The adapter, its settings page, device cards and data point names are available in English, German,
Russian, Portuguese, Dutch, French, Italian, Spanish, Polish, Ukrainian and Simplified Chinese. German
and English are maintained by the author; the other nine translations are machine-made and
machine-proofread (consistent terms, layout checked in every language), but have not been reviewed by
native speakers – corrections are welcome (issue or pull request). The vis widgets
show their texts in the same eleven languages (they follow the language of vis and fall back to English);
their attribute names are translated too. The step-by-step
guide exists in [English](/#/docs/adapterref/iobroker.faikout/docs/en/README.md) and [German](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.4.0 (2026-12-26)
- Fixed: while heating, **defrosting** was reported by mistake whenever the compressor started again after a pause
  (`efficiency.defrosting`, `defrost.*`). The estimate now needs a refrigerant temperature at the indoor unit
  (`liquid`) of −10 °C or below; start and duration count back to the moment it fell below 0 °C, and the cycle ends
  above 0 °C. A coil that is merely still cold is shown as the new state `preheating` in `efficiency.state` (no heat,
  no COP). Cooling and the reports of the module are unchanged. (#27)
- New: **ATXM-A** (20, 25, 35, 50) in the model list. For ATXM-A and FTXM-A the **fan speeds per level** come from
  the Daikin data book: the airflow – and with it the COP – is right from the start, on “auto” too, and no longer
  depends on learned speeds. (#28)
- New: **validity of your own sensor values** adjustable per room – temperature (default 15 min) and humidity (default
  30 min), 5 to 240 min, for sensors that rarely report. (#29)
- New: the interval **“Readjust at the earliest every … minutes”** can be changed without a restart via the writable
  data point `regulation.sensors.correctionInterval` and starts at 1 minute (default stays 30). Whatever was changed
  last applies, data point or setting. (#29)
- Changed: the **sensor correction** now also works when the unit permanently measures off its own setpoint: if the
  room stays off the target for 30 minutes and does not get closer by itself, the setpoint moves one step, then waits
  for the interval. Deviation and duration are adjustable, the limit of ±3 °C stays, and it pauses while a stove or the
  sun heats the room. Units that reach their own setpoint are corrected as before. (#29)
- New: a **status line** says in plain words what the sensor correction is doing and what comes next – on the unit card,
  in the tab “Rooms & schedules” and in `regulation.sensors.correctionStatus`. (#29)

### 1.3.1 (2026-12-22)
- Compressor speed with newer module firmware (#26): the module reports it as `compfreq` instead of
  `comp` (Hz by default, rpm with `ha.comprpm`). The adapter now recognises the unit, converts the value and continues
  `status.comp` with it; a usable `compfreq` takes precedence over `comp`, which may stay at 0. Learning the fan speeds
  for the efficiency, the estimated defrost cycles and the multi split assignment work again with this firmware.
  `status.comp` keeps its unit on existing devices, so history and scripts see no jump. Modules that only report
  `comp` behave exactly as before.

### 1.3.0 (2026-12-22)
- New: **cold guard and heat guard** (tab "Guards", off by default). Per air conditioner: room temperature data
  point (or the room temperature the unit reports), limit and duration; optional only during one temperature level,
  optional window contact. One message per cold or heat phase (log, ioBroker notification, data points
  `<device>.guard.cold`, `heat`, `state`, `message`, `lastTrigger`, `temperature`). With "Report and switch the air
  conditioner on" the adapter switches exactly this unit on and, if needed, to heating or cooling – target temperature
  and power limit stay untouched, and the guard never changes the dry run or any other setting. Airing is recognised by
  the window contact or by a fast temperature drop and delays the guard. Independent of the climate control.
- New: **defrost log**. Every defrost cycle is recorded under `<device>.defrost.*`: start, duration, outside
  temperature, heating time since the previous cycle, electricity, count and duration per day and the last 50 cycles as
  JSON. Source: the report of the module (`action` = `defrosting`, `antifreeze`), otherwise an estimate from the measured
  values. On a multi split once per outdoor unit (`outdoorUnits.<unit>.defrost.*`). No warning about frequent
  defrosting – with humid air around 0 to 5 °C it is normal.
- Tab "Rooms & schedules" with several units: an overview at the top (name, weekly schedule active or off, current
  level; a click jumps to the unit), every unit as a block of its own with its name in a header, and "Room sensor and
  protection" collapsible per unit (collapsed at first when there are several units). Nothing changes with one unit.
- Temperature levels: new option **"Powerful when the level starts"** (off by default, existing schedules are
  unchanged; only offered for units that report `powerful`). The adapter switches Powerful on once when the weekly
  schedule enters the level; the unit ends it by itself after about 20 minutes. During that time the power limit is
  100 %.
- Humidity control: optional **fan run-on after dehumidifying** (fine tuning, 0 = off by default, up to 60 min). The
  unit runs in fan mode to dry the heat exchanger and then returns to what applied before. It survives a restart and
  yields to manual override, frost protection, the schedule (off or heating), a running solar surplus and – on a multi
  split – another indoor unit that is heating.
- Schedule level "Off": the adapter no longer sends a power limit (demand 100) to a unit that is switched off – the
  unit rejected it (`failed-set`). The limit is sent again when the unit runs.
- History (#24): up to 1.2.0 the adapter registered its meters at the configured history instance (default
  `history.0`) without checking that it exists. Such entries (object shown as "used by history.0" although no history
  adapter is installed) are removed at start – only when the instance does not exist and the entry is still exactly
  the one the adapter wrote; entries of existing instances and anything you changed are untouched. If the list of
  instances cannot be read, nothing is registered in that run.
- New data point `info.setupHint`: says what to do when no data arrive after setup (no module connected to the broker
  of the adapter, external broker without any message of a module, module connected but silent, module without values
  of the air conditioner). Written to the log once, not at every restart; empty when everything is fine.
- New devices: the target temperature range and step from the module's discovery are applied at once. They were lost
  when the discovery arrived before the first status message, and only came with the next reconnect of the module.
- Documentation: complete list of all data points with meaning, unit and access in
  [English](/#/docs/adapterref/iobroker.faikout/docs/en/datapoints.md) and [German](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/datenpunkte.md), generated from the object definitions and
  checked by a test.
- Device IDs from module names are additionally cleaned with ioBroker's list of forbidden characters. Changelog
  entries before 1.2.0 moved to `CHANGELOG_OLD.md`.
- Type detector (#23): next to `<device>.info.up` (module online) and `<device>.info.online` (air conditioner
  online), which keep their role `indicator.reachable`, there are two new read-only data points with the role
  `indicator.maintenance.unreach`: `info.unreachable` (module not reachable, = not `up`) and `info.acUnreachable`
  (module or air conditioner not reachable, = not (`up` and `online`)). They follow every report of the module and
  its last will, and the loss of the connection to an external broker. For existing devices they are created at the
  first start after the update. Nothing is removed; scripts and vis views using `up`/`online` keep working.
- `<device>.info.up` is now set to `false` at adapter start and stop also with the own MQTT broker (before: only
  with an external broker). A module that was switched off while the adapter restarted no longer stays "online";
  it becomes `true` again with the next report of the module. Scripts reacting to `up = false` or
  `unreachable = true` therefore also fire at every adapter stop and restart.
- Efficiency (heat output, COP): the airflow now follows the real fan speed (`status.fanfreq`) also on a fixed fan
  level. The units adjust the fan themselves on a fixed level (measured on two Daikin units, heating on level 4:
  650 / 750 / 950 rpm and 300 / 450 / 550 / 650 rpm depending on compressor load). Until now the reference speed of a
  level was the median of only the last 30 samples, so it followed the speed currently driven and the airflow
  practically stayed at the value of the level. Now the reference is the typical speed of the level (median over many
  operating hours, at most one sample per minute, older samples fade out) and the airflow scales with the speed (fan
  affinity law, airflow ∝ speed). Learned speeds of earlier versions are taken over. The stated uncertainty of the
  airflow grows with the spread of the speed on that level (10 to 30 %).

### 1.2.9 (2026-12-04)
- js-controller 8 (#22): the TCP port of the own MQTT broker (setting `port`, default 1888) is reported to
  js-controller once the broker listens (`common.declareUsedResources`). js-controller lists it per host and warns when a
  port is used twice. Nothing is reported in the mode "external broker" (the adapter is only a client there); older
  js-controller versions are not affected. Contributed by GermanBluefox, thanks!
- Repository checker (#21): the timers in `lib/` now use the adapter's `setTimeout()`/`clearTimeout()` like `main.js`
  already did, so js-controller clears them when the instance stops (S5005). Only the 1.5 s emergency stop of the own
  broker's shutdown deliberately keeps Node's timer (`node:timers`), because the adapter refuses new timers while it is
  stopping. The news of 1.2.5 and 1.2.6, which were never published on npm, were removed from `io-package.json`
  (W2004); their changes are part of 1.2.7 and stay listed below.

### 1.2.8 (2026-12-04)
- New data point `surplus.enabled` (instance level, default `true`): switches the solar surplus on or off for all
  units at runtime – from a script, a VIS button or the object list, without restarting the instance and without
  touching the settings. Useful when another consumer (e.g. a wallbox) should get the PV surplus. `false` works like
  pausing every unit on its card: the regulation leaves the setpoint alone, `<device>.regulation.surplus.state` shows
  `off` with the reason, and with "faikout writes the inverter output" the resting value is written once. The
  per-unit switch `<device>.regulation.surplus.active` stays as it is. Suggested by FernetMenta in the forum, thanks!
### 1.2.7 (2026-12-03)
- Admin reorganised (presentation only, the settings and their keys are unchanged): **"Solar surplus"** has its own
  tab behind "Climate control". New section **Data sources**: everything the adapter reads and writes for the solar
  surplus in one place, grouped as sun / battery / inverter output, each with required/optional/written, its live
  value and what it is used for (and what happens without it). The fields can be filled in while the mode is still
  off. Values that come from the devices (room temperature, schedule window, outside temperature, consumption) are
  shown for checking. Three steps instead of four: sun, battery, room & schedule ("Also outside the schedule" only
  appears where it has an effect). Single packs, timestamp and inverter max. moved from fine tuning to the data sources.
- **"Rooms & schedules"** (formerly "Schedules"): per unit a card with target (weekly schedule) − actual (room sensor)
  → what the unit gets, the room sensor (source, data point with live value, way, interval, slow sensor) and frost
  protection. These fields moved there from the device card in "Climate control", which keeps a read-only line with
  the room temperature.
- More admin labels translated into all eleven languages.

### 1.2.6 (2026-12-03)
- Surplus mode reworked and renamed "Solar surplus" ("Solarüberschuss"): the settings section is a drawing of
  sun → battery → schedule → room with live values, and every threshold is a marker you drag (mouse/touch), move with
  the arrow keys or set exactly with a double-click/Enter — no number fields any more ("min" instead of ′). The data
  points (PV or feed-in, state of charge, optional battery power, timestamp) stay object-ID fields.
- Three effects as tiles: **shift setpoint** (schedule leads), **start by itself** (also switches on and picks
  heat/cool; the schedule keeps running on grid power too) and **solar power only** (like "start by itself", and
  without running surplus the schedule does not switch the unit on either; frost protection and manual override keep
  priority). "Also outside the schedule" only applies to the last two and now really uses the own setpoint
  ("heat to"/"cool to") outside the schedule window.
- Battery power is optional: without it, "full" means the charge (all packs) is ≥ 99 % for the hold time; before, the
  mode stayed in "balancing" forever without this data point.
- Optional "Control inverter output": faikout writes the output setpoint itself (sum of the AC consumption of the units
  on that data point, at most min(budget, inverter max.), only on change, never in dry run) and writes a resting value
  once when the mode rests. Replaces the former "report budget to" data point. Not together with another controller
  (script) on the same data point.
- Fixed full-charge weekdays are a setting now. The admin switch releases all devices (`regulation.surplus.active`
  defaults to on for new devices; existing data points keep their value); the device card pauses a single device with
  a fourth switch and shows a status line (sun heats/cools, waiting for sun/battery/schedule/pause, battery charges
  full first, battery too low, solar data stale).
- Fixed: the surplus mode never ran because the local day was computed from a number instead of a date.

### 1.2.5 (2026-12-03)
- New control mode "solarklimatisieren" (PV surplus): uses surplus PV power from a balcony power plant / battery
  efficiently to heat (winter) or cool (summer) — an efficiency add-on, never forced or grid heating. It only switches
  on when there is surplus, the battery is full enough **and** the active schedule window allows it (the schedule is a
  hard on-gate; running outside it is an opt-in, off by default). The main control is a setpoint shift (room as a heat
  store); the power limit only caps against grid draw (`demand = min(demand control, surplus budget)`). Battery
  thresholds (start/stop/hard-lock/release), hysteresis, cycle protection and cell-balancing priority are all
  configurable, and every data source (PV, SoC, pack SoCs, battery/output power, timestamp) is a freely assignable data
  point — nothing is hard-wired. Runs under the global dry-run like the rest of the control; priority is
  protection > manual override > surplus > schedule. New settings section "Überschuss (solarklimatisieren)" and data
  points `<device>.regulation.surplus.*` (state, reason, direction, available/budget W, SoC, setpoint shift, runtime/
  energy/starts today, balancing due, writable battery and power thresholds).
- Works without `ha.enable` now: when the module's "Home Assistant" setting is off, `state/<name>` carries diagnostics
  only, but the native status message `state/<name>/status` holds the same values. The adapter translates it (room
  temperature, setpoint, energy counters, mode, fan, swing, preset, compressor etc.) so temperatures, mode and energy
  appear even without `ha.enable`. Still only available with `ha.enable`: the setpoint range/step (Home Assistant
  discovery), the rpm unit for compressor/fan (factory default is Hz) and the HVAC `action`; `ha.enable` on stays
  recommended, and the previous warning is now a softer note.
- No data points are deleted automatically any more: during migrations (`consumption.*` from the old `verbrauch.*`,
  `regulation.*` from the old `regel.*`, a field that was in the wrong channel) and for an outdoor unit that is no
  longer configured, the old objects are now kept and only reported in the log once – delete them manually if no longer
  needed. Values are taken over as before; only objects the user removes are deleted. Nothing is lost on migration, a
  unit going offline never deletes anything.
- Device card: a short reason for the power limit (`regulation.demand.reason`, including the wait hint) now appears
  right under the "Power limit" line – on one line, cut off with an ellipsis so a long text never runs over the card
  edge. The full reason stays in the device details dialog as before.
- Less log spam (#15): repeated connect/disconnect of a module on the adapter's own MQTT broker – e.g. while the units
  are without power – no longer fills the log with one line per change. A single, clean change stays at `info` level; a
  flapping connection is announced once, then logged at `debug` level with a counter, summarised every 15 minutes and
  closed with a "connection stable again" line once it settles. Real errors are still reported (the `comms` flood was
  already throttled in 1.2.3).
- Repository checker W1095: `_bindPass` is now also listed under `native` (in addition to `protectedNative` and
  `encryptedNative`).
- Maintenance: `@iobroker/testing` raised to 6.3.4 (required for the CI, issue #18).

### 1.2.4 (2026-11-27)
- Security (repository checker W5057/W5058): the module password field in the "bind module" dialog (`_bindPass`) is
  listed under `protectedNative` and `encryptedNative`. Admin never stores fields starting with `_`, so there is no old
  plain-text value to migrate; existing installations need no action.
- Maintenance: news entry 1.0.0 removed (never published on npm, W2004), dependabot also covers `/src-admin` (W8905).

### 1.2.3 (2026-11-25)
- Daikin power limit: hints and guide shortened to two points (suggestion from a tester) – the Daikin Wi-Fi module must
  be switched on ("SP 1"), and demand control in the Daikin app (Onecta) must not be set to "Auto". The table with four
  cases is gone; up to 1.2.2 the texts distinguished by internet access, which was imprecise.
- Multi split (#14): `outdoorUnits.<id>.copToday` is cleared when there is no value for today yet – up to 1.2.2 the value
  of the previous day stayed after midnight. New data points per outdoor unit: `copYesterday`, `energyYesterday`,
  `energyLastMonth` and `otherYesterday`.
- Log (#15): repeated error messages of a module (e.g. `comms: {"protocol":"S21","timeout":true}` about every 0.5 s
  while the unit has no power) are summarised: the first one as a warning, further ones at debug level with a
  counter, an info line every 15 minutes while it lasts and one info line when the messages stop.
- Meters after a power cut: a tester's units reported lower meter readings at whole kWh afterwards (163800 → 163000 Wh).
  This is still handled as a step backwards (counted values kept, never as a wrap at 6553.5 kWh); the multi split
  comparison of the outdoor unit meters now pauses for a few minutes after such a step, because the modules report
  it one after another.
- Energy meters: the module counters `energy`, `energyheat` and `energycool` are 16 bit in steps of 100 Wh and wrap
  around at 6553.5 kWh ([RevK/ESP32-Faikout #682](https://codeberg.org/RevK/ESP32-Faikout/issues/682)). The consumption
  values now count on across the wrap (old value within 50 kWh of the maximum, new value below 50 kWh) instead of
  losing the consumption up to it; any other step backwards is still treated as a reset. The multi split comparison of
  the outdoor unit meters also tolerates the wrap.

### 1.2.2 (2026-11-23)
- History (InfluxDB, SQL, history): the manual measurement in the Efficiency tab now reads the newest value up to 30 days back
  instead of 24 h, so values that have not changed for a long time (e.g. `control.mode`, `control.fan` with "only changes")
  are found. Tested against history 5.5, InfluxDB 1.8/2.7/3 (influxdb 5.5) and SQL 4.7 with SQLite, MariaDB, PostgreSQL and MS-SQL.

### 1.2.1 (2026-11-23)
- Multi split: the reported power `status.consumption` (S21 "FX60") is that of **each indoor unit** – the
  modules of one system report different values while the compressor `status.comp` is the same (tester
  report, Faikout wiki: "Power consumption of indoor unit"). Up to 1.2.0 the adapter took it as the power of
  the shared outdoor unit. Now the power of the outdoor unit (tile, device card, `outdoorUnits.<id>.power`),
  the header "Power" in the consumption chart and the system COP use the **sum** of the indoor units; the
  device card of an indoor unit shows "Power" (its own) instead of "Power outdoor unit".
- COP per indoor unit on multi split: electricity again from the reported power, so the **current COP** is
  available again. A plausibility check compares it with the indoor unit's own heating/cooling meter (window
  1 kWh); if the power turns out to be that of the whole outdoor unit (more than 1.5 times), the adapter falls
  back to the meter and counts the power once per outdoor unit (log entry).
- Multi split suggestion: equal outdoor unit meters **and** compressors running alike make it *certain*
  right away (no waiting for the meter observation).
- Energy is not affected: `energy` stays the meter of the outdoor unit, `energyheat`/`energycool` per indoor unit.
- Multi split, check of a saved assignment: meters up to 200 Wh apart count as equal (the modules report at
  different times in 100 Wh steps). Meters that differ more are no longer a warning on their own – with the same
  compressor speed (`comp`) the tile says "Compressors run in step – the assignment fits". Only if the meters
  differ and the compressors ran mostly differently for at least 30 minutes, a neutral note appears (info in the
  log instead of a warning). No error colour for an assignment the user saved; the colour bar at each indoor unit
  has a tooltip and the tab a legend (tester report, forum).
- Climate control: after an adapter start, a broker change (internal ↔ external), a reconnect or when a module
  is back online (online after offline, also after a module restart), the first reported state no longer counts
  as a manual override. Up to 1.2.0 it was compared with the last state before (possibly another unit at the
  other broker) and could lock schedule and levels for hours ("manual change detected (target)"). The adapter
  now takes the state over and sends its set point again; real manual changes during operation are still detected.
  A lock from a real manual change before the restart is kept.
- History (issue #12): the instance selection offers every data source the admin knows (`common.getHistory`:
  history, influxdb, sql …) instead of only `history`; if the chosen instance does not exist, the system's
  default history applies. The counters are registered once with "only changes" (retention etc. from the
  instance – no more forced "keep forever"); settings changed in the admin are no longer overwritten at the next
  start. The manual measurement reads history, InfluxDB 1.x/2.x and SQL alike: newest raw value before the
  moment (`returnNewestEntries`, `count`/`limit`, border values dropped), only from recorded data points, in
  parallel. Guide: which data points are written how often and what is needed for daily values only.

### 1.2.0 (2026-11-22)
- New tab **Multi split**: every system as a tile (outdoor unit, line, indoor units). Assign indoor units to a
  common outdoor unit by dragging, or apply a suggestion from the data per outdoor unit with ✓ (levels certain /
  still being checked / uncertain, arrows and labels A1, B1 …); the adapter never assigns by itself. The meter
  observation behind the suggestion survives an adapter restart.
- Device card per outdoor unit and data points `outdoorUnits.<id>.*`: power, energy today/this month, rest,
  shares of the indoor units and **system COP**.
- Climate control: one power limit per outdoor unit – all assigned indoor units (also those switched off) get the
  same value, the maximum of the requests of the running units; 100 % once when none runs
  (`outdoorUnits.<id>.demand`, `.demandReason`, `.leader`).
- Note for indoor units without a Faikout module: do not set an own power limit for them in the Daikin app.
- Daikin power limit: README and guide separate the app setting (Onecta demand control) from the Daikin Wi-Fi
  module itself (SP 1 / SP oFF) in one table; recommendation: module on, with cloud app "off", without internet
  app "manual (fixed value)" (partly tester reports, not yet confirmed).

Older changes: CHANGELOG_OLD.md

## Trademark and relationship to the hardware project

*Faikout* is a registered trademark of Andrews & Arnold Ltd. This adapter is an independent
piece of software and is neither affiliated with nor endorsed by Andrews & Arnold Ltd or the
authors of [ESP32-Faikout](https://codeberg.org/RevK/ESP32-Faikout). The name is used solely to
state which hardware the adapter talks to.

No source code from the hardware project is included. The adapter was written from scratch
against the MQTT interface; field names and value lists necessarily match, because that is what
the protocol prescribes. The hardware project is licensed under the GPL, this adapter under MIT
— they are separate works that communicate over a network protocol.

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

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