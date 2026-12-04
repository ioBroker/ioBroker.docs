# ioBroker MG/SAIC

[![NPM version](https://img.shields.io/npm/v/iobroker.mg-saic.svg)](https://www.npmjs.com/package/iobroker.mg-saic)
![Number of Installations](http://iobroker.live/badges/mg-saic-stable.svg)
![Number of Installations](http://iobroker.live/badges/mg-saic-installed.svg)

<img src="admin/MG.png" alt="MG" width="314">

The adapter is intended for connecting MG and SAIC vehicles to ioBroker through the iSmart cloud service. It is not affiliated with or endorsed by MG, SAIC, or iSmart.

For manufacturer information, see [MG Motor](https://www.mgmotor.eu/) and [SAIC Motor](https://www.saicmotor.com/).

## Setup

### Before you start

- Node.js 22.22.2 or later is required.
- ioBroker js-controller 7.2.2 or later is required.
- ioBroker Admin 8.3.15 or later is required.
- Use an iSmart account that has access to the vehicle. A separate account shared with the vehicle is recommended to avoid interfering with the mobile app session.
- Create or select a custom Login/Password credential in ioBroker's credential store. Use the iSmart email address or phone number as its login.
- Select the region for the account. Available regions are European Union, China, Australia, Brazil, Israel, Turkey, Thailand, and Rest of World. India is not supported.

### Configure the adapter

1. Install the adapter and create an instance in ioBroker Admin.
2. Select the account region, login type (email or phone number), and the matching custom Login/Password credential from the credential store. The credential's login must be the iSmart email address or phone number; the password is stored centrally. For phone login, also enter the phone country calling code in the adapter settings.
3. Set the status polling interval to 60 seconds or more. The default is 1800 seconds.
4. Save the settings and start the instance. Vehicles available to the account appear under `vehicles.<VIN>`.
   Existing vehicle object IDs are reused if the cloud API changes the VIN casing. Device labels use the localized generic vehicle name; the VIN, brand, model, and other available vehicle metadata are provided as read-only states. The read-only text state `vehicles.<VIN>.commands.lastCommand` reports the SAIC API's response to the most recent command or action. The matching boolean state `vehicles.<VIN>.commands.lastCommandSucceeded` is `true` when the API accepts the request and returns a successful result; it is `false` while a request is in progress or after an API failure. The last result is retained across adapter restarts. This reflects SAIC's API response and does not independently verify that the vehicle physically completed the action. If the adapter stops before recording a response, startup marks the request as interrupted with an unknown outcome and sets `lastCommandSucceeded` to `false`.

The adapter does not import previously saved native login or password values. On startup it clears those deprecated fields; configure a central Login/Password credential before the adapter can connect.

## Features

- Connects ioBroker to the iSmart cloud service and retrieves vehicle status.
- Provides remote controls for supported vehicle functions.
- Reports whether the SAIC API accepted remote commands, settings actions, and seat-heating changes and returned a successful result. Each vehicle's read-only `commands.lastCommand` text state describes the API response, while `commands.lastCommandSucceeded` is `true` on API success and `false` while the request is pending or after failure, or when an interrupted request has an unknown outcome. This is confirmation from SAIC's API and does not independently verify physical completion by the vehicle.
- Supports climate, heating, and charging features where available for the vehicle.
- Omits unrecognized free-form charging text while retaining numeric measurements and validated charging-point identifiers.

### Battery capacity, state of charge, and available energy

The adapter resolves gross and usable/net battery capacity independently for each vehicle. In the Admin instance configuration, use **Battery capacity** to review detected vehicles and edit both values together. When the adapter finds possible local profile matches that lack enough evidence for automatic detection, Admin lets you select a match to fill the editable gross/net capacity fields. A capacity not provided by the candidate is set to `0` (automatic); review the values and save them with **Save both values** to update the vehicle's overrides. The selected profile ID is not stored, so the resulting values are shown as manual overrides. The candidate list is bundled with the adapter; it does not search EV Database online. The same persistent states are available under `vehicles.<vehicleId>.status.charging.statistics`; the per-vehicle states are the single source of truth. Saving settings does not log in, wake a vehicle, or send an extra API request. If the adapter is stopped, a submitted pair remains pending until it starts again. Direct state edits are also supported; for a coordinated change, use the Admin pair save or write `batteryCapacityOverridesCommit` with a JSON pair such as `{"gross":51,"net":48}`.

`0` means automatic detection for either override. Gross is the full pack capacity; net is the factory-usable capacity used for energy estimates. Advertised battery sizes are often gross. Check the exact model, model year, sales market, and battery variant, and prefer manufacturer specifications that identify the capacity type. The Admin help links to the [EV Database](https://ev-database.org/) and [ADAC](https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/).

#### Battery data points

- `batteryCapacityGrossOverride` and `batteryCapacityNetOverride` are writable kWh overrides. Each can be changed independently; values must be finite and positive or exactly `0`. If both are explicitly set, net must not exceed gross. The adapter rejects invalid writes without losing the previous values and reports conflicts instead of silently adjusting either value.
- `batteryCapacityGross` and `batteryCapacityNet` expose the effective values, with separate `batteryCapacityGrossSource` and `batteryCapacityNetSource` states. Unknown or conflicted values are `null`, not `0`.
- `batteryCapacityProfileCandidates` is a read-only JSON state containing local, selectable profile matches for Admin. Selecting a match fills the editable capacity fields but does not change saved overrides until the user saves those values with **Save both values**.
- `batteryCapacityOverridesCommit` is the atomic JSON-pair state used by the Admin UI. `batteryCapacityOverrideError` reports validation or consistency errors.
- The former `batteryCapacityOverride` is accepted only as a one-time migration input. On startup, its positive value is copied to `batteryCapacityNetOverride` only when there is no valid canonical net override and migration has not already been marked; canonical values, including `0`, take precedence. The old alias, `totalBatteryCapacity`, `batteryCapacitySource`, and the old `session.totalBatteryCapacity` mirror are deleted. Scripts should use the canonical states such as `batteryCapacityNet` and `batteryCapacityNetOverride`.
- `totalBatteryCapacityRaw` shows the raw SAIC capacity scaled by `0.1` (for example, raw `725` is shown as `72.5 kWh`) for diagnostics only. The API field's gross/net meaning is not verified, so it is not used as an effective capacity by itself.
- `vehicles.<vehicleId>.status.energy.stateOfCharge` is the canonical validated SoC used for energy calculations; `stateOfChargeSource` and `stateOfChargeUpdatedAt` describe its origin and update time. The existing charging `bmsPackSOCDsp` remains the BMS signal, while `bmsPackSOCDspRaw` preserves its raw value for diagnostics. Invalid or missing BMS SoC is `null`, not a stale value or an assumed `0`; a genuine `0%` is valid. `extendedData1` is not used as a fallback because it has different semantics in at least one regional backend.
- `batteryAvailableEnergy` is `batteryCapacityNet × stateOfCharge / 100`, rounded to two decimals. It is `null` if either input is unknown or invalid, and exactly `0` at a valid `0%`. It is an estimate based on nominal usable capacity and SoC, not a measured energy value or a battery-health/SoH correction. Battery aging is not automatically applied.

The SAIC API client exposes optional `bmsPackSOCDsp` as a raw numeric field, while community implementations scale it by `0.1`; there is no formal public SAIC field specification confirming a sentinel. This adapter accepts only scaled values from `0` through `100` and does not clamp invalid values: raw `1023` becomes `102.3%` and is rejected. No freshness-equivalent fallback is currently verified. Research references are pinned to [saic-python-client-ng 0.10.0, commit `cc83075`](https://github.com/SAIC-iSmart-API/saic-python-client-ng/tree/cc83075f8ff1c86a7c22e210b5c854144c18521c), the gateway's [`vehicle_info.py`, commit `444b370`](https://github.com/SAIC-iSmart-API/saic-python-mqtt-gateway/blob/444b370a6b0eba4ed578535ac789d1d06a6b0c88/src/vehicle_info.py), and the Home Assistant integration's [vehicle constants](https://github.com/townsmcp/mg-saic-ha/blob/ac4ac56c25a45cfb106f9df2d9d306f225a4cbbf/custom_components/mg_saic/const.py) and [model logic](https://github.com/townsmcp/mg-saic-ha/blob/ac4ac56c25a45cfb106f9df2d9d306f225a4cbbf/custom_components/mg_saic/logic.py), commit `ac4ac56`.

#### Automatically recognized profiles

Profiles require the matching series/variant and model-year evidence where a range is known. Listed source markets describe the cited catalog record; the adapter cannot independently infer a vehicle's sales market from the SAIC account region. If your model, year, market, or battery variant differs, use a verified manual override rather than assuming a match.

- MG4 Electric: `EH32` / model name `EH32 X3`, MY23–25 is 77 / 74.4 kWh; `EH32` with `BType` `1`, MY22–25 is 64 / 61.7 kWh; `BType` `0` is 51 / 50.8 kWh.
- MG4 Urban: `AH4EM L`, MY26 is 42.8 / 41.9 kWh; `AH4EM S`, MY26 is 53.9 / 52.8 kWh.
- MGS5 EV: `MZS3E` with `BType` `0`, MY25 onward is 49 / 47.1 kWh; `BType` `1` is 64 / 62.1 kWh.
- MG5 Electric: `EP2DP3`, MY22–25 is 61.1 / 57.4 kWh. `EP2CP3`, MY22–25, has a 50.3 kWh nominal figure, but its 46.0 kWh usable figure is marked estimated by the source and is not used for net capacity.
- MG ZS EV: `BType` `0`, MY22–25 is 51.1 / 49 kWh; `BType` `1`, MY22–25 is 72.6 / 68.3 kWh.
- MGS6 EV: series `MIS3E`, MY25 onward is 77 / 74.3 kWh for the cited RWD and Dual Motor variants.

For the Admin preview, the owner-confirmed `EH32MCE S` MY22–25 MG4 profile is available only as an explicit selection (64 kWh gross / 61.7 kWh usable); it is not applied automatically. The profile database also keeps unresolved evidence out of automatic resolution: `EC32` (Cyberster) has conflicting 72.5 kWh reports versus EV Database's 77 / 74.4 kWh figures with unverified SAIC field semantics; `EP21` and `AS33P` do not have an automatic capacity profile. Where the bundled profile data contains a possible match, Admin can offer it for explicit user selection; unsupported variants are not inferred automatically. Local profile values are source-linked; the adapter makes no external runtime lookup and copies no external vehicle database.

#### Charging power and other model-specific readings

`realtimePower` is the estimated **DC battery-pack power**, calculated from `bmsPackCrnt` and `bmsPackVol`; it is not AC wallbox power. The field scales and current-validity flag are implementation conventions found in the cited gateway and integrations, not a formal public protocol specification. A valid mathematical zero remains `0 kW`; missing or rejected signals produce `null`. No real-vehicle measurement has yet confirmed that this resolves the reported 0 kW while charging. To investigate, provide anonymized raw `bmsPackCrnt`, `bmsPackVol`, `bmsPackCrntV`, `bmsPackSOCDsp`, model series/year, and the corresponding normalized values; do not include a VIN or account data.

`bmsChrgOtptCrntReq` is the requested charging output current, not a measured pack current. Following community-observed handling rather than a formal SAIC specification, its `1023` sentinel, negative values, and readings marked invalid by a nonzero `bmsChrgOtptCrntReqV` flag are stored as `null`; valid values are converted only for profiles with a verified model-specific factor.

`vehicles.<vehicleId>.status.energy.batteryVoltage` is created when vehicle status is first processed and remains available if a status response omits the measurement. In that case it is reported as `null`; available readings are normalized to volts. For other model-specific readings, `AH4EM L` battery voltage uses the measured correction `reported voltage × 0.82 + 4.85` documented by the Home Assistant integration; it does not apply to `AH4EM S`. For `AS33P`, the displayed electric range uses `imcuVehElecRng` from the charging data already retrieved by the adapter, rather than the unreliable `fuelRangeElec` reading. The last valid IMCU range is retained if a later response omits it; until the first valid IMCU value arrives after startup, no range estimate is published for that model. These corrections add no API requests.

#### Reporting an incorrect or unsupported vehicle

Please [open a GitHub issue](https://github.com/Voodoo2man/ioBroker.mg-saic/issues/new), email [Voodoo2man@outlook.de](mailto:Voodoo2man@outlook.de), or send me a direct message through the [ioBroker forum](https://forum.iobroker.net). You are welcome to share the exact `series` state value (`vehicles.<vehicleId>.series`) and the verified gross and net battery capacities in kWh so they can be added as a vehicle profile to the adapter. Please also include the model/model year, market and battery variant if known, and the capacity source. If reporting a live-signal problem, include anonymized raw charging values. Do not include your VIN, account details, or login credentials.

## Polling modes

Polling controls how often the adapter asks the iSmart cloud for vehicle information. More frequent updates can make displayed values newer, but they also create more cloud requests and may wake the vehicle. No polling mode guarantees protection of the 12 V battery; other apps and integrations can wake the vehicle too.

### Standard mode

`Standard` keeps the regular polling behavior: the adapter requests status every `pollIntervalSeconds` (default: 1800 seconds, or 30 minutes). Use this mode if you want the familiar fixed interval and do not want the power-saving rules. The interval is configurable from 60 seconds to 2,147,483 seconds.

### How power-saving polling works

Power-saving modes first ask the cloud for cached status (`/vehicle/status/cache`). Cached status is information the cloud already has, so it may be delayed or incomplete. A live status request (`/vehicle/status`) asks for newer vehicle data and may wake the vehicle.

The adapter requests live status when fresh vehicle reports show activity and the selected active interval is due, when a configured parked check is due, when you request a manual refresh, or after SAIC accepts a command if after-command refresh is enabled. Activity is detected from fresh status updates that advance over time; the cloud's `online` flag alone is not treated as proof that the vehicle is active. A failed cache request does **not** automatically trigger a live request. If a vehicle status arrives with a timestamp that leaves less time in the after-shutdown grace window than the configured interval, the adapter shortens the wait so the final request can happen before the window expires.

### Five fixed power-saving profiles

Choose a level in Admin to apply the complete set of values at once. `s` means seconds and `min` means minutes. “After shutdown” shows the live-request interval during the grace period.

| Profile | Cache | Active live | After-shutdown interval / grace | Parked live check | Attempts per refresh | Refresh after command |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Level 1 - Maximum savings | 300 s | 300 s | 120 s / off | Off | 1 | No |
| Level 2 - Very sparing | 180 s | 180 s | 120 s / 120 s | Off | 1 | No |
| Level 3 - Balanced | 120 s | 120 s | 120 s / 300 s | Off | 1 | Yes |
| Level 4 - More current | 60 s | 60 s | 120 s / 300 s | Once per day (1440 min) | 1 | Yes |
| Level 5 - Frequent updates | 60 s | 60 s | 60 s / 600 s | Hourly (60 min) | 2 | Yes |

In everyday terms:

- **Level 1 - Maximum savings:** waits the longest between checks. It adds no after-shutdown checks, parked checks, or extra refresh after a command. Choose it when reducing automatic requests matters more than seeing changes quickly.
- **Level 2 - Very sparing:** checks about every three minutes while active and allows an after-shutdown window of up to two minutes, using a 120-second interval. It has no periodic parked check or automatic refresh after a command.
- **Level 3 - Balanced:** checks about every two minutes while active, allows a five-minute after-shutdown window with a 120-second interval, and refreshes once after an accepted command. It does not periodically wake a parked vehicle.
- **Level 4 - More current:** checks about once a minute while active and may make one parked live request per day. That parked request can wake the vehicle.
- **Level 5 - Frequent updates:** checks about once a minute while active, may check a parked vehicle hourly, and allows up to two live attempts per refresh. It provides the most frequent updates and has the highest potential for cloud requests and vehicle wake-ups.

All five profiles turn event polling off. They are ready-made choices: their interval and retry values cannot be edited individually. Choose `Advanced (manual settings)` to set those values yourself.

### Advanced mode: every setting explained

Advanced mode shows the individual settings. It is intended for users who want to tune the trade-off between update frequency and automatic vehicle requests. Existing configurations saved as `pollingMode: "powerSaving"` continue to use their manual values; no migration is needed.

- **Status polling interval (`pollIntervalSeconds`):** Used only in Standard mode. It is left available when a power-saving mode is selected, so it takes effect if you later switch back to Standard. The default is 1800 seconds (30 minutes); allowed values are 60–2,147,483 seconds.
- **Power-saving cache interval (`powerSavingCacheIntervalSeconds`):** How often to ask for cached status. This is separate from live status requests. Cached information may be old or incomplete. Allowed values are 60–2,147,483 seconds.
- **Active vehicle live interval (`powerSavingActiveIntervalSeconds`):** Minimum time between live requests while fresh status updates indicate that the vehicle is active. Shorter intervals can show changes sooner, but live requests may wake the vehicle. Allowed values are 60–2,147,483 seconds.
- **After-shutdown live interval (`powerSavingAfterShutdownIntervalSeconds`):** How often to make live requests during the after-shutdown grace period. It has no effect when the grace period below is 0. Allowed values are 60–2,147,483 seconds.
- **After-shutdown grace (`powerSavingAfterShutdownGraceSeconds`):** How long to continue after-shutdown live requests after the adapter detects a fresh change from active to inactive. Set this to 0 to turn that phase off. Allowed values are 0–3600 seconds.
- **Parked live interval (`powerSavingParkedIntervalMinutes`):** How often to make a live request when the vehicle is inactive or its state is unknown. Set it to 0 to disable these automatic requests. The smallest enabled interval is 60 minutes; 1440 minutes means once a day. Parked live requests may wake the vehicle. Allowed values are 0 or 60–35,791 minutes.
- **Maximum live attempts (`powerSavingMaxLiveAttempts`):** Maximum live requests for one vehicle during one refresh, including retries. Set it to 1 to allow only one attempt. Allowed values are 1–5.
- **Enable event polling (`powerSavingEventsEnabled`):** Event polling is not implemented because no event API has been verified for this adapter. Enabling this option sends no event requests; `polling.eventsStatus` reports `unsupported`. The fixed profiles turn this option off.
- **Event polling interval (`powerSavingEventIntervalSeconds`):** Reserved for a future supported event API. It currently has no effect because event polling is not implemented. Allowed values are 60–2,147,483 seconds.
- **Refresh live status after successful command (`powerSavingRefreshAfterCommand`):** When enabled, the adapter makes one live request after SAIC accepts a vehicle command. This adds a cloud request and may wake the vehicle. It does not independently confirm that the vehicle completed the command.

In summary, the cache interval controls how often the adapter checks already-cached information; the live intervals control requests for newer vehicle information. A grace value of 0 disables after-shutdown polling, while a parked interval of 0 disables periodic live requests for inactive or unknown vehicles. These are separate settings.

### Runtime controls and diagnostics

The `polling` channel also exposes runtime controls: `mode` selects Standard, Advanced (manual settings), or one of the five fixed power-saving levels; choosing a level applies all of its values to the polling settings below. Editing an individual setting while a fixed level is selected switches `mode` to Advanced. Other controls are `cacheInterval` (seconds), `activeInterval` (seconds), `parkedInterval` (minutes), `afterShutdownInterval` and `afterShutdownGrace` (seconds), `maxLiveAttempts`, `eventsEnabled`, `eventInterval` (seconds), `refreshAfterCommand`, and the `resetOverrides` button. Runtime writes must use the declared value types; invalid values are rejected and the effective values are restored. Accepted overrides persist across restarts. If an Admin value changes, its corresponding saved runtime override is discarded on the next start; other overrides remain. `resetOverrides` removes all runtime overrides and restores Admin settings.

`polling.mode` reports the selected effective mode, and `polling.lastError` contains the latest relevant polling or configuration error. `polling.eventsStatus` is `unsupported` when events are enabled in power-saving mode: no event endpoint or event-code mapping is verified, so this adapter does not poll vehicle events. It reports `disabled` when events are turned off or the standard mode is active. `polling.lastEventPoll` contains an ISO 8601 UTC date-time string after a successful event poll; it is currently empty because event polling is not implemented.

Each `vehicles.<vehicleId>.polling` channel reports `vehicleState`, `stateSource`, `stateSince`, `lastActivity`, `effectiveMode`, `effectiveLiveInterval`, `lastLiveAttempt`, `lastLiveUpdate`, `lastCacheUpdate`, `lastChargingUpdate`, `nextLiveUpdate`, `nextCacheUpdate`, `dataAge`, `lastLiveReason`, `liveRequestsToday`, `chargingRequestsToday`, `cacheRequestsToday`, `consecutiveFailures`, `backoffUntil`, `lastSkipReason`, and `counterDate`. Timestamp values use Unix epoch milliseconds. The `stateSince`, `lastActivity`, `lastCacheUpdate`, `nextLiveUpdate`, `nextCacheUpdate`, and `backoffUntil` states have no unit label; `dataAge` and intervals use seconds unless noted. `lastLiveUpdate` is the retrieval time, while `dataAge` is calculated from the vehicle's status timestamp. Request counters count logically initiated vehicle requests, including each new live retry, not HTTP event-id polling; they reset by UTC date and persist across restarts on the same date.

For diagnostics, check the effective mode and each vehicle's `vehicleState`, `lastLiveReason`, `lastSkipReason`, request counters, and `dataAge`. No independently verified charging-status mapping is available, so charging is not inferred as a separate activity state. Share only anonymized logs; never post credentials, VINs, location data, or account details. Activity mappings and charging behavior can vary by model and region; the adapter does not claim that its status classification proves the physical vehicle state.

## Installation

The adapter is published on npm and available from ioBroker's Stable adapter repository.

## Support

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog

### **WORK IN PROGRESS**

- (Voodoo2man) Added validated SoC and battery-pack DC reporting, clarified the realtime DC charging power label, and kept missing voltage and invalid charging current readings empty.
- (Voodoo2man) Added per-vehicle gross/net capacity settings and responsive Admin profile selection with a normal capacity-save flow.
- (Voodoo2man) Removed the legacy `batteryCapacityOverride`, `totalBatteryCapacity`, and `batteryCapacitySource` states; migrated eligible net overrides to `batteryCapacityNetOverride`, so scripts must use the canonical capacity IDs.

### 0.5.0 (2026-12-01)

- (Voodoo2man) Added per-vehicle battery-capacity resolution and overrides, logged API/profile capacity differences as informational messages, and corrected model-specific voltage and range values.

### 0.4.0 (2026-12-01)

- (Voodoo2man) Added five fixed power-saving profiles and a runtime selector that applies them, clarified polling timestamp displays, and documented polling behavior and diagnostics.

### 0.3.0 (2026-11-28)

- (Voodoo2man) Reported SAIC API acceptance and success results for commands through text and boolean feedback states.

### 0.2.0 (2026-11-28)

- (Voodoo2man) Moved iSmart credentials to ioBroker's credential store; existing users must create a new Login/Password credential and re-enter their login details.

### 0.1.4 (2026-11-11)

- (Voodoo2man) Corrected command-response validation, status values, charging-field handling, vehicle ID reuse, and cloud polling intervals; removed the non-informative vehicle name state.

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Voodoo2man Voodoo2man@outlook.de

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