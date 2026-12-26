---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ortsnetz-auslastung.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ortsnetz-auslastung.svg
BADGE-Number of Installations: https://iobroker.live/badges/ortsnetz-auslastung-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/ortsnetz-auslastung-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.ortsnetz-auslastung/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
---
<img src="admin/ortsnetz-auslastung.png" alt="Logo" width="100">

# ioBroker.ortsnetz-auslastung

[![NPM version](https://img.shields.io/npm/v/iobroker.ortsnetz-auslastung.svg)](https://www.npmjs.com/package/iobroker.ortsnetz-auslastung)
[![Downloads](https://img.shields.io/npm/dm/iobroker.ortsnetz-auslastung.svg)](https://www.npmjs.com/package/iobroker.ortsnetz-auslastung)
![Number of Installations](https://iobroker.live/badges/ortsnetz-auslastung-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/ortsnetz-auslastung-stable.svg)

**Tests:** ![Test and Release](https://github.com/Schimi1983/ioBroker.ortsnetz-auslastung/workflows/Test%20and%20Release/badge.svg)

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

**🇩🇪 German manual: [doc/de/README.md](https://github.com/Schimi1983/ioBroker.ortsnetz-auslastung/blob/main/doc/de/README.md)**

[ortsnetz-auslastung.de](https://www.ortsnetz-auslastung.de/) collects voltage readings that people share voluntarily from their house connections (Germany, Austria, Switzerland) and shows on a map how loaded the local grids are. This adapter takes the voltage your meter already measures in ioBroker and sends it there every 5 minutes. In return you get:

- a **traffic light** per phase and overall (green = normal, yellow = warning, red = critical),
- a **storage recommendation**: charge a battery when the voltage is too high, discharge it when it is too low,
- **redispatch** information: whether grid operators curtailed PV or wind plants within 50 km in the last hour.

> ℹ️ ortsnetz-auslastung.de is an independent community project. This adapter is not affiliated with it and is not the script from its repository.

> ⚠️ **Use at your own risk.** There is no warranty and no liability for any consequences of using the adapter or the information it shows.

## What you need

- A meter in ioBroker that shows the **voltage at your house connection**, e.g. a **Tibber Pulse** (tibberlink adapter), a **reading head** on the electricity meter (smartmeter adapter), a **Shelly 3EM / Pro 3EM** in the distribution board or the energy meter of your inverter or wallbox.
- The location of your house in the ioBroker system settings (usually already set).

One phase is enough; three phases are better.

## Setup in two steps

Open the settings of the instance. Everything needed is on the first tab **Setup**:

1. **Select the voltage:** press **Find meter** - it fills in a Tibber Pulse, reading head or Shelly 3EM by itself. Otherwise select the voltage of L1, L2 and L3 with the symbol next to each field. Leave phases you don't measure empty - a single phase is intended and evaluated the same way, three are better.
2. **Save and check:** save, then press **Show values** to see what is sent.

That's all. The first measurement goes out about 1 minute after the start, then every 5 minutes. Meter model, PV size and battery capacity below are voluntary.

## What you see in ioBroker

| Data point | Meaning |
| --- | --- |
| `status.overall` | traffic light for your local grid: `green` = normal, `yellow` = warning, `red` = critical |
| `status.l1` … `status.l3` | the same per phase (`unavailable` = not measured) |
| `status.storageRecommendation` | `charge` = voltage too high, charging a battery helps; `discharge` = too low, discharging helps; `none` = nothing to do |
| `redispatch.active` | `true` = grid operators curtailed several PV or wind plants within 50 km in the last hour (at least 3 plants and 2 measures), `false` = not, empty = unknown |
| `info.connection` | the last measurement was accepted |
| `info.lastError` | the last problem in plain words, empty when all is fine |

The traffic light, the storage recommendation and redispatch keep the last answer of the server. If `info.connection` is `false`, they may be outdated - check it in your automations, too.

## Questions and answers

**My meter is not in the list of meter models / I don't know it.**
Just type the make and model as printed on your electricity meter, e.g. "Iskra MT 691". If you don't know it, leave the field empty - the measurements are sent and evaluated the same way. The field only helps the operator to classify readings.

**"Find meter" finds nothing or the wrong meter.**
It knows the Tibber Pulse, reading heads of the smartmeter adapter and Shelly 3EM. For other meters select the voltage yourself. A Shelly 3EM only fits if it measures the whole house connection, not a single circuit.

**What is sent? (privacy)**
The location, the measured values and - once after each start - meter model, PV size and battery capacity if you entered them. No meter numbers, device IDs, energy counters or IP addresses. The public map shows locations rounded to about 100 m. If you empty one of these fields later, the adapter deletes the value on the server, too.
Battery capacity, state of charge and grid power are only shown publicly at your point on the map if you switch on **Show battery and grid data publicly** (tab **Advanced**, off by default). Switching it off hides the previous history, too.

**My voltage comes from a script or an alias.**
The adapter only uses confirmed values (`ack: true`), as adapters write them. In a script write the value with `setState(id, value, true)`.

**The instance stays yellow / `info.lastError` shows a message.**
The text says what is missing, e.g. "No current voltage" when the meter has not delivered values for 10 minutes. The button **Show values** shows which value is missing.

## Advanced

Everything on the tab **Advanced** is optional:

- **Location:** another location than the system settings (e.g. a second house with a second instance) and how exactly it is sent (default about 10 m, the public map always shows only about 100 m).
- **More values** - only select what your meter really measures at the house connection:

| Value | Note |
| --- | --- |
| Grid frequency | only with two decimals (e.g. 50.01 Hz); many electricity meters report only 49.9 / 50.0 Hz, that is too coarse |
| Current L1–L3 | in A |
| Grid power | all phases together, **positive = drawing, negative = feeding in** ("Reverse sign" if your meter does it the other way round); not the inverter power |
| Apparent power, power factor | at the house connection |
| Battery state of charge | in % |
| PV forecast for today | total kWh of the day, e.g. `pvforecast.0.summary.energy.today`; needs the PV size |
| Emergency power active | `true` while your system runs on backup power – sent immediately when it changes |

Common units are converted automatically (kW → W, mA → A, % → power factor, Wh → kWh). The value `-1`, which e.g. the Tibber Pulse reports for a phase it does not get, counts as "not measured".

- **Sending:** minimum/maximum/average of voltage and frequency between two transmissions (shows short drops and peaks), whether battery and grid data are shown publicly at your point on the map (off by default), maximum age of values (default 10 minutes; state of charge and PV forecast may be 24 hours old) and a test mode that only writes to the log.

Further data points: `status`/`redispatch` details (`redispatch.affectedUnits`, `redispatch.activeMeasures`, `redispatch.dataUpdated`), `info.lastUpload` (time of the last accepted measurement), `info.lastPayload` (data sent last), `info.sentSiteData` (site data stored on the server).

## Support

The adapter is free and stays free. If it is useful to you and you want to say thanks, you can support the development:

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Bug reports and ideas in the [issues](https://github.com/Schimi1983/ioBroker.ortsnetz-auslastung/issues) help just as much.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.0 (2026-12-14)

- (Schimi1983) New option (Advanced, off by default): show battery and grid data publicly at your measuring point on the map (`publish_energy_data`, sent with every measurement)

### 0.3.8 (2026-12-10)

- (Schimi1983) Measurements keep the 5-minute rhythm when a timer fires a little late (no 10-minute gaps)
- (Schimi1983) After emergency power ends, only meter values measured on the grid again are sent; the adapter waits up to 1 minute for them
- (Schimi1983) "Show values" uses the unit of the data point selected in the form, unsaved changes included
- (Schimi1983) Uploads of all users are spread over the whole 5 minutes
- (Schimi1983) Test mode no longer writes the location to the log

### 0.3.7 (2026-12-10)

- (Schimi1983) Only confirmed values (`ack: true`) are used as measurements; values from scripts must be written with `ack: true`
- (Schimi1983) Emergency power: voltages measured on backup power no longer reach the statistics, a missing voltage without emergency power is reported as a problem instead of being sent
- (Schimi1983) An emergency-power change during a running upload is sent right afterwards; stopping the adapter cancels a running upload
- (Schimi1983) At least 5 minutes between the first and the second measurement after a start
- (Schimi1983) "Show values" uses the settings shown in the form, unsaved changes included
- (Schimi1983) The compiled code is no longer stored in git (`common.nogit`)

### 0.3.6 (2026-12-09)

- (Schimi1983) Errors that escape the regular error handling of the upload timers are logged instead of being left unhandled
- (Schimi1983) The German manual is registered in io-package.json (`common.docs`) so it also appears on iobroker.net
- (Schimi1983) Configuration page: the tab bar keeps room for the buttons on small screens (responsive design)

### 0.3.5 (2026-12-09)

- (Schimi1983) Descriptions of the traffic light, storage recommendation, redispatch and site data states are translated into all admin languages

### 0.3.4 (2026-12-09)

- (Schimi1983) Request time limit uses AbortSignal instead of a plain timer (adapter checker E5005)

### 0.3.3 (2026-12-09)

- (Schimi1983) The instance turns green about one second after the start (quick check whether ortsnetz-auslastung.de answers); the first measurement follows after one minute again, with min/max/avg

### 0.3.2 (2026-12-09)

- (Schimi1983) Donation button in the settings shows the PayPal icon again
- (Schimi1983) Object names are now available in all admin languages
- (Schimi1983) First measurement is sent 10 seconds after the start (was 60), so the instance turns green sooner
- (Schimi1983) Lower memory use: the request is sent without the fetch library, answers are limited in size
- (Schimi1983) CI: macOS only tested with the minimum Node.js version, so a hanging runner no longer blocks the release

### 0.3.1 (2026-12-09)

- (Schimi1983) Settings: all texts of the new setup page translated into every admin language; note that a single phase is enough.

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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