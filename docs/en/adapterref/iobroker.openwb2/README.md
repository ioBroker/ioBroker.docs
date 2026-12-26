![Logo](admin/openwb2.png)

# ioBroker.openwb2

[![NPM version](https://img.shields.io/npm/v/iobroker.openwb2.svg)](https://www.npmjs.com/package/iobroker.openwb2)
[![Downloads](https://img.shields.io/npm/dm/iobroker.openwb2.svg)](https://www.npmjs.com/package/iobroker.openwb2)
![Number of Installations](https://iobroker.live/badges/openwb2-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/openwb2-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.openwb2.png?downloads=true)](https://nodei.co/npm/iobroker.openwb2/)

**Tests:** ![Test and Release](https://github.com/seaspotter/ioBroker.openwb2/workflows/Test%20and%20Release/badge.svg)

## openwb2 adapter for ioBroker

*Diese Anleitung ist auch [auf Deutsch](https://github.com/seaspotter/ioBroker.openwb2/blob/main/docs/de/README.md) verfügbar.*

Reads chargepoints, counters, battery, PV and consumers from an [openWB](https://openwb.de) 2 wallbox
controller live over MQTT, and lets you control charging via its `simpleAPI` HTTP interface, from ioBroker.

> **Disclaimer:** this is an independent, community-maintained adapter. It is not affiliated with, endorsed
> by, or supported by openWB GmbH & Co. KG. "openWB" is a trademark of its respective owner; the adapter
> icon is openWB's own official logo, used with permission from openWB.

### Reads via MQTT, writes via HTTP

This adapter reads live data from openWB's MQTT broker (`openWB/simpleAPI/#`) and sends control commands via
its `simpleAPI` HTTP interface (`simpleapi.php`). Both need to be reachable from your ioBroker host.

### Requirements

- openWB 2.3 or later - `simpleAPI` is always active on these versions, nothing to enable.
- Secure mode (HTTPS/MQTTS) and the fields/writes added below as "new in openWB/core#4182" need
  openWB running that PR's Python `simpleAPI` rewrite. Plain, anonymous HTTP/MQTT keeps working
  against the older PHP `simpleAPI` either way - this adapter speaks both without configuration.

### Configuration

The admin UI has two tabs:

- **Connection** - one shared **Host / IP address** field for both the HTTP and MQTT connection (the same
  device in a normal setup), plus a single **Secure (HTTPS/MQTTS)** switch - openWB always serves both
  protocols on their standard port for the chosen security level (`https`/443 + `mqtts`/8883, or `http`/80 +
  `mqtt`/1883), so there's no separate port to configure. openWB's self-signed certificate is accepted
  automatically and pinned on first connection - see "TLS certificate pinning" below.
  **Username**/**Password** is a normal openWB user account, used for both the HTTP and MQTT
  side - leave both empty for anonymous access (the default unless openWB's own user management is active).
  **Test connection** checks both halves and reports each separately. **Advanced** holds the request timeout.
- **Components** - the device discovery table. **Probe now** adds newly seen chargepoints, counters,
  batteries, PV modules and consumers as new rows, disabled by default - tick a row and Save to activate it
  and create its objects. Give a row a **Name** to label it in the object tree (openWB only reports a name
  over MQTT for chargepoints). Untick or remove a row you don't want; a row no longer observed is flagged,
  not deleted. You can also add an ID by hand. **New-device check interval** repeats discovery in the
  background (off by default). **Energy values shown as** switches every cumulative energy counter
  instance-wide between `Wh` (default) and `kWh`.

### openWB user management (roles)

If openWB's own user management is active, every MQTT read and HTTP write is checked against the
configured user's role. A denied MQTT topic simply stays silent (openWB's broker gives no error for
this), so the adapter logs a warning instead if nothing at all arrives within 15 seconds of connecting
while user management is active - most likely the configured user's role doesn't cover these topics, or
no user is configured at all (anonymous access sees nothing once user management is on). A denied HTTP
write comes back with an explicit error from openWB (`HTTP 403: Permission denied`), which is logged the
same way as any other failed write.

### TLS certificate pinning

openWB's HTTPS/MQTTS certificate is self-signed (there is no CA-signed alternative), so this adapter
pins it instead: the first certificate it ever sees in secure mode is remembered (`info.pinnedHttpsCertFingerprint` /
`info.pinnedMqttsCertFingerprint`), and every later connection must present that exact same certificate.
A mismatch is refused and logged loudly - expected after reinstalling or renaming openWB, but also
what a network attacker impersonating openWB would look like. To accept an intentionally changed
certificate, clear the relevant state above and restart the adapter instance.

### Object structure

```
openwb2.0.info.connection                  boolean, true while connected to the MQTT broker
openwb2.0.info.pinnedHttpsCertFingerprint  openWB's pinned HTTPS certificate fingerprint, see "TLS
                                             certificate pinning" above; empty until first secure connection
openwb2.0.info.pinnedMqttsCertFingerprint  same, for the MQTTS connection
openwb2.0.chargepoint.<id>.<field>          read-only: power, voltages/currents/powers per phase, soc,
                                             state_str, plug_state, charge_state, rfid, configName, ...
openwb2.0.chargepoint.<id>.control.<field>  writable: chargemode, chargepointLock, maxPriceEco,
                                             instantChargingCurrent/Limit/Amount/Soc,
                                             pvChargingLimit/Amount/Soc/MinCurrent/MinSoc, vehicle
openwb2.0.counter.<id>.<field>              read-only, including localPower (new in openWB/core#4182)
openwb2.0.battery.<id>.<field>              read-only, including stateStr, maxChargePower,
                                             maxDischargePower (new in openWB/core#4182)
openwb2.0.battery.<id>.control.batMode           writable enum: min_soc_bat_mode / ev_mode / bat_mode
openwb2.0.battery.<id>.control.batPowerReserve   writable number, W
openwb2.0.pv.<id>.<field>                   read-only
openwb2.0.consumer.<id>.<field>             read-only, including plugState, rfid, rfidTimestamp,
                                             setPower (new in openWB/core#4182)
openwb2.0.consumer.<id>.control.chargeMode  writable enum: instant / pv / eco / stop / target - new in
                                             openWB/core#4182, refused for consumers openWB doesn't
                                             control (usage type meter_only/self_controlled)
openwb2.0.pv.total.<field>                  read-only: power, exported, monthlyExported, yearlyExported -
                                             system-wide sum across all enabled PV modules
openwb2.0.chargepoint.total.<field>         read-only: power, imported, exported - system-wide sum across
                                             all enabled chargepoints
openwb2.0.battery.total.<field>             read-only: power, imported, exported, dailyImported,
                                             dailyExported - system-wide sum across all enabled batteries,
                                             new in openWB/core#4182
openwb2.0.consumer.total.<field>            read-only: power, imported, exported, dailyImported -
                                             system-wide sum across all enabled consumers, new in
                                             openWB/core#4182
openwb2.0.counter.homeConsumption.<field>   read-only: power, dailyConsumption, totalConsumption,
                                             excludedPower, disengageableSmarthomePower, invalidReadings -
                                             openWB's own estimated whole-house consumption (not a physical
                                             meter); always created, stays null if openWB isn't computing this
```

Fields and channels flagged "new in openWB/core#4182" above are implemented from that PR's own
documentation (its `COMPATIBILITY.md`) and source, not yet confirmed against a live, updated openWB
device - openWB/core#4182 was still open/unmerged at the time this was written.

Read-only values and writable controls live in separate channels (`chargepoint.<id>.*` vs.
`chargepoint.<id>.control.*`). `batMode`/`batPowerReserve` live under each battery's own `control` channel,
though the underlying setting is global across all batteries.

Energy counters (`imported`/`exported` and their `daily_`/`monthly_`/`yearly_` variants) are in **Wh** by
default; switch to `kWh` in the Components tab.

Most chargepoint control states also show the real, device-confirmed value, not just an echo of what was
last written.

### Known limitations

- Component discovery only adds rows, always disabled - it never activates or deletes anything on its own.
- `consumer.<id>.temperatures` (a variable-length list of sensors, new in openWB/core#4182) isn't
  implemented yet - its wire shape can't be guessed and needs a live device to verify first.

## Developer manual

This section is intended for the developer.

### Scripts in `package.json`

| Script name        | Description                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `build`            | Compile the TypeScript backend and the React admin UI.                                                                 |
| `watch`            | Same, but watching for changes.                                                                                        |
| `test:ts`          | Executes the unit tests in `src/**/*.test.ts`.                                                                         |
| `test:package`     | Ensures `package.json` and `io-package.json` are valid.                                                                |
| `test:integration` | Tests the adapter startup with an actual instance of ioBroker.                                                         |
| `test`             | Runs `test:ts` and `test:package`.                                                                                     |
| `check`            | Type-checks both the backend and the admin UI without compiling.                                                       |
| `lint`             | Runs ESLint.                                                                                                           |
| `translate`        | Translates admin UI texts, see [`@iobroker/adapter-dev`](https://github.com/ioBroker/adapter-dev#manage-translations). |

### Test the adapter manually with dev-server

```bash
dev-server watch
```

The ioBroker.admin interface will then be available at http://localhost:8083/. See the
[`dev-server` documentation](https://github.com/ioBroker/dev-server#command-line) for more details.

### Publishing the adapter

Releases publish to npm automatically via GitHub Actions when a `v<major>.<minor>.<patch>` tag is pushed -
see `.github/workflows/test-and-release.yml`. To get the adapter listed in the ioBroker repository, see
[ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories#requirements-for-adapter-to-get-added-to-the-latest-repository).

## Changelog
### 1.0.3 (2026-12-13)

- (SeaSpotter) Fixed `instantChargingCurrent` staying `null` forever on firmware 2.4.0 - the MQTT
  field mapping pointed at a nested `set/charge_template/...` path that never updates; it now reads
  from the flat top-level mirror like every other chargepoint field. Reported and verified live by
  a user, thank you!
- (SeaSpotter) Fixed the same class of bug for every `control.*` state's live-confirmed value
  (e.g. `control.instantChargingCurrent` never updating after being changed from openWB's own UI) -
  9 of 11 fields had the identical dead-topic problem, just without a user-visible symptom as sharp
  as the one above. Also fixed `control.chargemode` showing openWB's internal value
  (e.g. `pv_charging`) instead of the expected `pv`/`instant`/etc.
- (SeaSpotter) **Removed** `chargeTemplateName` - it never had a live MQTT source (the daemon
  never mirrors it), so it was always `null`/stale and gave no benefit over the existing
  `connectedVehicleName`/`configName` states. The object is auto-removed on upgrade.

### 1.0.2 (2026-12-12)

- (SeaSpotter) Build tooling only, no behavior change: build/check now use the native TypeScript
  7 compiler, while `typescript-eslint`/`ts-node` (which TypeScript 7 doesn't support yet) keep
  using TypeScript 6 - same split already used by other ioBroker adapters.

### 1.0.1 (2026-12-12)

- (SeaSpotter) Fixed a crash on startup (`UNCAUGHT_EXCEPTION`) affecting every v1.0.0 instance
  with at least one battery or consumer enabled - `'Total battery'`/`'Total consumer'` were
  missing from the name-translation table, and v1.0.0's new battery/consumer totals need exactly
  those on every startup.

### 1.0.0 (2026-12-11)

- (SeaSpotter) **BREAKING CHANGE:** adapter config was reshaped around openWB/core#4182 (simpleAPI's
  move from PHP to Python). `protocol`/`port`/`mqttPort` are replaced by a single **secure**
  on/off switch (openWB always serves HTTP+MQTT on their standard port for the chosen security
  level); `authMethod`/`token`/`mqttUsername`/`mqttPassword` are gone - one `username`/`password`
  pair (a normal openWB user account) now covers both the HTTP and MQTT side. API tokens and
  local adapter-only users are not carried forward - re-enter an openWB user in the Connection
  tab after updating if you used either.
- (SeaSpotter) Added HTTPS and MQTTS (TLS) support, accepting openWB's self-signed certificate
  automatically - previously the adapter could only speak plain HTTP/MQTT, which silently
  stopped working against any openWB with user management (and therefore forced HTTPS) active.
  The certificate is pinned on first connection (see "TLS certificate pinning" above) so a later
  MITM swap is refused and logged instead of silently trusted.
- (SeaSpotter) If openWB's user management is active, logs a clear warning when no openWB user is
  configured, or when nothing arrives over MQTT at all (likely a role without access to these
  topics - openWB's broker denies a topic silently, with no error). HTTP write failures caused by
  an insufficient role now surface their real reason (`HTTP 403: Permission denied`) instead of a
  bare status code - fixed a message-extraction bug that discarded it.
- (SeaSpotter) Added fields and totals introduced by openWB/core#4182: `counter.<id>.localPower`;
  `battery.<id>.stateStr`/`maxChargePower`/`maxDischargePower`; `battery.total.*` and
  `consumer.total.*` (new system-wide sums, like the existing PV/chargepoint totals);
  `consumer.<id>.plugState`/`rfid`/`rfidTimestamp`/`setPower`; and a new writable
  `consumer.<id>.control.chargeMode`. These are implemented from the PR's own documentation and
  source, not yet confirmed against a live, updated openWB device.
- (SeaSpotter) Connection tab: replaced the protocol/port/auth-method/token/separate-MQTT-credential
  fields with the single secure switch and username/password pair described above.
- (SeaSpotter) **BREAKING CHANGE:** dropped Node.js 22 support - this adapter now requires Node.js
  24 or later, matching ioBroker's current minimum. Also updated to `@iobroker/types` 8.0.0.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.4.0 (2026-11-16)

- (SeaSpotter) Code cleanup: removed duplicated logic (shared helpers for building an empty
  per-component-type collection, stripping an MQTT topic's `get/` prefix, and the one-shot
  MQTT-probe connection/timeout plumbing), an unused admin UI prop, and corrected a few stale
  code comments left over from earlier fixes.
- (SeaSpotter) Linked the existing German manual ([docs/de/README.md](https://github.com/seaspotter/ioBroker.openwb2/blob/main/docs/de/README.md)) from
  this README - it existed but wasn't discoverable from here.

### 0.3.10 (2026-11-09)

- (SeaSpotter) Bumped `axios` to 1.21.0 - reviewed the changelog; the only breaking change (custom
  class instances no longer treated as header defaults) doesn't affect this adapter, which only
  ever sets a plain `{ Authorization: ... }` header object.

Older versions are listed in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 SeaSpotter <seatowage@gmail.com>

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