---
chapters: {"pages":{"en/adapterref/iobroker.miele-local/README.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README.md"},"en/adapterref/iobroker.miele-local/README_de.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README_de.md"},"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md":{"title":{"en":"Ein unbekanntes Miele-Gerät erkunden"},"content":"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md"}}}
---
![Logo](admin/miele-local.png)

# ioBroker.miele-local

[![NPM version](https://img.shields.io/npm/v/iobroker.miele-local.svg)](https://www.npmjs.com/package/iobroker.miele-local)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

*Read this in another language: [Deutsche Dokumentation](/#/docs/adapterref/iobroker.miele-local/README_de.md).*

This adapter connects modern **Miele@Home** appliances **locally, without the internet**.
It speaks the local Miele protocol (`MieleH256` / DOP2) directly over the LAN — no cloud
account during operation, no detour through the Miele 3rd-party API.

> The one-time **login** with your Miele account only serves to obtain the household-wide
> local key (GroupID/GroupKey). After that the adapter runs offline, and the Miele app
> keeps working unchanged.

**What it does:** reads the live state of every appliance in plain text, records each completed
programme with its consumption, and — if you allow it — starts, stops and pauses them.
**What it needs:** one login, and either mDNS on your network or the appliance IP addresses.

## Quick start

1. Install the adapter and create an instance.
2. On the **Login** tab pick your country and follow the three steps below - on a computer in a
   desktop browser, no phone needed.
3. Paste the captured `miele://…` address and click **Fetch GroupKey**.
4. Save. The adapter finds your appliances and creates their states.

If the adapter runs in a Docker container with bridge networking, discovery will find nothing —
enter the IP addresses by hand on the **Appliances** tab. See [Network](#network-ports-docker-push).

### The login, step by step

**The whole login is done on a computer, in a desktop browser** (Chrome, Edge, Brave or Firefox).
You do not need a phone or the Miele app, only the email address and password of your Miele account.

The final address of the login starts with `miele://` - a form meant for the mobile app, but the
app itself is not needed. Desktop browsers cannot open such addresses, so the page stops at a
spinning wheel and you read the address out of the browser yourself.

1. **Prepare DevTools.** Click **Open login page** — a new tab opens. Press **F12** there, switch
   to the **Network** tab and keep the log:
   - **Chrome / Edge / Brave:** tick **Preserve log**.
   - **Firefox:** gear icon ⚙️ → **Persist Logs**.
2. **Sign in.** Enter the email and password of your Miele app account. The page will then hang on
   a spinning wheel or report a failed load — that is what success looks like here.
3. **Copy the address.** In the Network tab scroll to the last (usually red) entry, starting with
   `redirect?redirect_uri=miele…` or `miele://oauth2-code/…`. Right-click → **Copy URL**, paste it
   into the **miele:// redirect URL** field and click **Fetch GroupKey**.

GroupID and GroupKey are then stored in the instance configuration, the key encrypted. Normally
you do not need this procedure again.

**US accounts.** Log in with country `us`; there is no US REST host, so the adapter reads the
GroupKey from region **EU**. After that everything runs locally as usual.

**Login fails with `invalid_request … unknown contextId`?** Miele's login service switches between
two domains during sign-in and loses its session when an ad blocker or strict third-party cookie
protection interferes. Open the login page in a private window without extensions.

**Moving to another system.** GroupID and GroupKey normally stay the same. They can change
when appliances are set up again in the Miele app; then repeat the login. A backup of the ioBroker
configuration (e.g. BackItUp) carries them over; on a fresh system repeating the login takes two
minutes. The admin page shows the key only as a placeholder.

**Appliances are found but refused?** The log names the HTTP status for each address. **404** usually means that
the appliance does not know the household from the settings – it belongs to another Miele account or household.
**403** means that the household is right but the key is not. In both cases check in the Miele app which account
the appliance belongs to and sign in again with that account. A request without a signature, for instance with
`curl`, is always answered with 404 by the modules; that says nothing about the error.

**The login says that no household matches?** The adapter asks both Miele servers for all households of your account
and compares them with what the appliances announce in your network. If none matches, Miele does not hand out the
key of your appliances for this account. Sign in with your other Miele account if you have one; otherwise set up the
appliances again in the Miele app and repeat the login.

**403 although you signed in again?** The internal clock of the Wi-Fi module may be wrong (reported in another
project, not measured by us). Disconnect the appliance from the power supply for a minute, then wait a few minutes.

## What you get

Every appliance becomes one device with its serial number as the ID. Below it:

### `state` — what the appliance is doing right now

| State | Meaning |
|---|---|
| `status` | operating state. The number carries the plain text as a value list, so the object browser and VIS show "In use" instead of `5`. |
| `statusText` | the same as text. Kept for setups that already read it. |
| `programId` / `programText` | running programme |
| `programPhase` / `programPhaseText` | phase within the programme |
| `remainingMinutes`, `elapsedMinutes`, `startInMinutes` | times in minutes |
| `remainingSeconds`, `elapsedSeconds` | to the second, if enabled |
| `estimatedEndTime` / `estimatedEndTimeText` | projected finish (timestamp in ms / `HH:MM`) |
| `progress` | programme progress in % (elapsed / (elapsed + remaining)), 0 while nothing runs |
| `remainingEstimated` | `true` while remaining time, elapsed time, end time and progress are estimated by the adapter (see below) |
| `temperature`, `targetTemperature` (plus zones 2 and 3) | temperatures |
| `signalDoor`, `signalInfo`, `signalFailure` | door and signal flags |
| `mobileStart` | MobileStart enabled on the appliance (third element of `RemoteEnable`) |
| `fullRemoteControl` | remote control enabled in the appliance settings (first element) |
| `smartGrid` | SmartGrid enabled, washing machines and dryers only (second element) |
| `light`, `spinningSpeed`, `dryingStepText` | appliance-specific |

The raw numbers and their `…Text` counterparts exist side by side on purpose: the raw value is
what you compare and chart, the text is what you display. Since 0.3.37 the raw value itself
carries the plain-text list, so in most places the text state is no longer needed.

**Language of the texts.** The `…Text` states are written in German, or in English when the
option "State names in German" is off - that has not changed, scripts compare against them.
The device manager cards do not use them: since 0.5.1 a card shows the raw value together with a
value table in the **system language** of ioBroker (all eleven admin languages). Status,
programme type, drying step and phase are complete in every language. Programme names come from
the community translations of Home Assistant; for Polish, the washing machine and tumble dryer
programmes come from Miele's Polish operating instructions (`lib/werte_eigen.js`, only names that
appear there word for word). Where neither source has a name (Ukrainian entirely, Polish for the
other appliances and for programmes missing from the instructions, Russian and Dutch in part) the
card shows the English name - nothing is guessed. An unknown raw value appears as its number.

**Text states in another language (optional).** *Polling & values → Language of the text states*
writes `statusText`, `programText`, `programPhaseText`, `programTypeText` and `dryingStepText` - and
the value lists of the raw states - in any of the eleven admin languages instead of German or
English. Where a language has no translation the English text is written. Programme names come
from Home Assistant and, for Polish washing machines and tumble dryers, from Miele's Polish
operating instructions, as on the cards. The default leaves everything as it was.

With "State names in German" switched off, state names and descriptions stay plain English text
on purpose: a multilingual name would bring the German name back in a German admin and make the
option pointless.

### `control` — commands (only with device control enabled)

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`: write `true` to send the
command; the adapter acknowledges every command, the reason for a failure is in the state comment.
`canStart`, `canStop`, `canPause`, `canPowerOn`, `canPowerOff` (read only) tell whether the
command makes sense in the current state and is supported by the appliance - the device cards show
their buttons with them, VIS can do the same.

**Remaining time that stands still.** Some appliances report the remaining time only once, when
the programme starts, and never update it in `/State` while display and app count down (seen on
the tumble dryer TE100CWP). If the first values of a running programme (status 5, remaining time
> 0, elapsed time 0) stay unchanged for at least 3 minutes and at least two further polls, the
adapter counts down by itself: initial remaining time minus the running time by the clock, never
below 0 (at 0 the device card shows "almost finished", the progress bar stays at 99 % and the end
time is "now"). Elapsed time, end time and progress follow. Appliances that count by themselves are
never estimated, even if they hold a remaining time for a while later in the programme. After an
adapter restart during an estimate it continues seamlessly. `state.remainingEstimated` is `true` meanwhile, and the device card
marks the remaining time with "≈". During a pause the estimate stands still; at the end of the
programme, when switched off or as soon as the appliance reports new values itself, the appliance
values apply again.

### `info` — what the appliance is

`connected`, `techType`, `fabNumber`, `matNumber`, `deviceType`, `xkmType`, `xkmVersion`,
`localControl`, `protocolVersion`, `operatingHours`, and the poll counters `pollTotal`,
`pollErrors`, `pollRetries`, `pollErrorRate`. `lastError` holds the reason the last request failed.

`connected` is true while the Wi-Fi module of the appliance answers. On the appliances known so far
the module stays reachable when the appliance is switched off, so `connected` stays true; whether the
appliance is on or off is shown by `state.status`, as far as the appliance reports it.
`unreachable` is always the inverse of `connected` (role `indicator.maintenance.unreach`, used by
the type detector of vis and iot).

`localControl` is derived from `xkmType` and tells you at a glance whether the appliance can be
controlled locally: `no` for the read-only EK057 class (every DOP2 write answers 404), `yes` for
the EK057S class (DOP2 and commands accepted), `unknown` for other or missing module types. If the
module type says nothing, a completed leaf scan in which not a single address answered (and at
least one was rejected with 404) also sets `no`: such a module does not speak DOP2 at all.

### `eco` — energy and water

`eco.energy` (kWh), `eco.energyWh` (Wh), `eco.water` (l) where the appliance provides them, plus
`eco.source` naming which source a value came from. Read over DOP2; so far washing machines
deliver it. **The energy is not a measurement:** a washing machine reports the heating energy it
*plans* for the main wash — planned heating time × the rated heater power at 230 V (WCR860: 2020 W).
It is set once when heating starts and never updated; it contains neither motor, pumps and
electronics nor the heating of other phases, and cold or short programmes report 0. Measured at a
WCR860 it hits the real heating of normal warm programmes within a few per cent, but not the total
consumption. For a real figure, enter a metering plug's counter state on the **Polling & values**
tab — the adapter then records what each programme actually drew.

The adapter also queries the device context `2/1585` (and `2/391`), independently of the
washing-machine leaf `2/6195`. Its values appear under `detail.ecoFeedback` (only if the appliance
actually keeps them): energy and water of the last programme (6.3/6.4), lifetime counters (6.5/6.6)
and TwinDos/AutoDos containers (6.7). The "last programme" values do **not** replace `eco.*` — during
a run they still show the previous programme. Appliances without `2/6195` (e.g. a dishwasher) get
their consumption per programme from the **difference of the lifetime counters** between start and
end; then `eco.*` carries that value and `eco.source` says `Appliance (lifetime counters 2/1585)`.

### `history` and `stats` — what has run

Every completed programme is recorded with duration, programme, energy and water. The appliances
themselves keep nothing, so the history starts when you switch the feature on and cannot be
filled retroactively. `history.cyclesJson` holds the last programmes, `stats.week`, `stats.month`,
`stats.year` and `stats.total` the sums beside it.

### `control` — only if you allow it

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`. Writing `true` triggers
the command; the state resets itself. Commands only work while **MobileStart / remote control**
is enabled on the appliance, and some firmwares reject DOP2 writes outright.

`powerOn` and `powerOff` switch like the Miele app (since 0.4.3): they write the appliance state
into the DOP2 leaf `2/1586` (4 = on, 1 = off). If the appliance is asleep and answers HTTP 500, it is
woken with `{"DeviceAction":2}` and the write is repeated, at most twice. Only then the older
UserRequest `2/1583` is tried. Coffee machines with protocol version 2 are switched via Dop1. Afterwards
the status is read again; the comment `c` of the state says which way worked and whether the status
changed. If it fails, `c` explains the HTTP status: **404** = the communication module offers no DOP2
control (e.g. XKM EK057), **403** = remote control is switched off on the appliance, **500** = the
appliance does not accept the command in its current state. With the instance log level **debug**,
every step is logged with resource, HTTP status and the answer as hex (no keys).

## Settings

| Tab | What it holds |
|---|---|
| **Login** | country, the guided login, the captured address |
| **Appliances** | mDNS discovery, the fallback IP scan, manual IP addresses |
| **Polling & values** | poll intervals, German state names, second-precise times, EcoFeedback, energy meter, device internals |
| **Push & ports** | the optional real-time channel and its inbound port, the optional time server |
| **Control** | the switch that creates the writable states |
| **History** | recording of completed programmes, ring buffer, retention, History adapter (history, influxdb or sql) |
| **Diagnostics** | everything for fault finding and field mapping — off by default |
| **Advanced** | GroupID and GroupKey by hand |

Every field carries its explanation underneath it in the admin; this page does not repeat them.

## Network: ports, Docker, push

| Direction | Port | Purpose | Required |
|---|---|---|---|
| inbound | TCP *push port* (default 18082) | appliances send updates to ioBroker | only with push |
| in/out | UDP 5353 (mDNS) | discovery and push registration | for discovery |
| outbound | TCP 80 → appliances | read states, send commands | yes |
| outbound | TCP 443 → miele-iot.com | fetch the GroupKey | login only |
| inbound | TCP *time server port* (default 8780) | appliances fetch their clock time | only with the time server |

Without push **no inbound port** is needed. For mDNS, ioBroker and the appliances must sit in the
same broadcast segment. Separate IoT WLANs or VLANs, firewalls (including the Windows firewall on
a test machine) and routers that filter multicast stop discovery just as well. In all these cases
the manual IP list is the reliable way.

**Docker.** In a container with bridge networking multicast is not forwarded, so discovery finds
nothing — enter the IP addresses by hand, polling then works normally. Push does not work there at
all, because the appliances cannot reach the container: the callback address sits behind NAT.
Reliable push needs `network_mode: host`.

**How push works.** The adapter registers itself per appliance as a household peer
(`PUT /Devices/<series>/SuperVision/<own-fab>`) and subscribes with a callback URL. The appliance
then sends changes unsolicited, within a second. Not every module can do this: the older XKM
EK037 and EK057 accept the subscription and send nothing. Polling remains the reliable path.

## Time server for the appliances (optional)

Miele appliances keep their clock with **their own HTTP request, not NTP**. The communication
module resolves `ntp.mcs2.miele.com` and asks, every 30 seconds until it gets an answer:

```
GET http://ntp.mcs2.miele.com/V2/NTP/ HTTP/1.1
Host: ntp.mcs2.miele.com
Accept: application/vnd.miele.v1+json
```

Miele answers `{"time":<Unix seconds>}`. An appliance **without internet access** (IoT network
without an exit) never gets this answer: its clock drifts, and it may stay on summer time after
the change. A DHCP NTP option or an NTP server in your network does not help — the appliance
does not use NTP.

The adapter can give the same answer from your network. Turn on **Push & ports → Answer the
appliances' time request** (off by default) and pick a port (default 8780). **On its own this
does nothing**: the destination is fixed in the module, so you must redirect the appliances —
one of:

1. **Router: destination NAT / port forwarding.** Source = the Miele appliances, destination
   `ntp.mcs2.miele.com` (currently `52.136.223.17`; check with `nslookup`) TCP 80, translated to
   the ioBroker IP and the port set here. On UniFi: *Settings → Routing → NAT → Destination NAT*.
   The service can stay on a high port; the router does the 80 → port translation.
   **If ioBroker is in the same subnet as the appliances**, add a source NAT (masquerade, e.g. to
   the router's own address) for this flow too — otherwise ioBroker answers the appliance
   directly, the answer does not come from the address the appliance asked, and it is dropped.
   Also allow the flow in the router's firewall if it filters traffic inside that network or zone.
2. **DNS rewrite** (AdGuard Home, Pi-hole, dnsmasq): `ntp.mcs2.miele.com` → ioBroker IP. The
   appliance then connects to **port 80** of that IP, so the service must be reachable there:
   in Docker map host port 80 to the configured port (`-p 80:8780`); without Docker either set
   port 80 (needs root or `CAP_NET_BIND_SERVICE`) or forward 80 with the host firewall. Port 80
   must not be taken by another web server on that host.

**Docker:** with bridge networking the port must be in the container's port mapping — adding
one means re-creating the container. If one of the mapped ports is unused, use that one.
**Firewall:** a firewall on the host (e.g. Synology DSM) must allow TCP to that port from the
appliances.

**Check:** `info.timeServer.running` is `true`; `info.timeServer.requests`, `lastRequest`,
`lastClient` and `info.timeServer.clients.<ip>.*` count every answered request. Depending on the
Docker setup and source NAT the sender may appear as the Docker gateway (e.g. `172.17.0.1`) or
the router instead of the appliance. If nothing arrives, the redirect or the firewall is the problem, not the adapter.

**Limits:** the service delivers **UTC only**. The time zone and daylight saving time are
applied by the appliance itself (set on the appliance or in the Miele app). Everything except
`GET /V2/NTP/` gets a 404. Requests are logged at debug level only.

### Keeping the appliance clock on local time (optional)

Some appliances get UTC right but apply daylight saving time on their own schedule - an oven
H2469BP was still on summer time hours after the change on 25.10.2026. **Push & ports → Keep the
appliance clock on local time** (off by default) checks every appliance at start and every hour
via `Settings/TimeSync` and, if its clock differs from the local time of ioBroker (time zone of
the ioBroker host/container) by more than 2 minutes, sets it with a signed request that contains
only `DateTime` (`NTPEnabled`, `UTCOffset` and `TimeMaster` stay untouched). Each correction is
logged at info level; `<appliance>.info.timeSync.lastDeviation` (seconds, positive = appliance
ahead) and `lastSet` show the result. Appliances that do not report `TimeSync` (e.g. G5840,
WCR860 answer 503) are left alone. Works without the time server above and without
"Allow control".

## Privacy

The adapter stores **no personal data**. GroupID, GroupKey and refresh token live only in the
encrypted instance configuration or in ioBroker objects. Nothing is transmitted to third parties;
in normal operation there is no cloud connection at all.

One exception worth knowing: the diagnostic data collection records the **start and end time of
every programme**. That stays in your instance — but if you pass the collection or its CSV export
on to someone, you pass those times along with it.

## Compatibility and limits

- Tested against a washing machine (WCR860/EK037), a dishwasher (G5840/EK037) and an oven
  (H2469BP/EK057).
- Refrigeration appliances are usually read-only locally; the firmware rejects writes.
- Control needs MobileStart on the appliance; some firmwares answer DOP2 writes with 404 or 500.
- EcoFeedback is not available everywhere. The dishwasher tested here provides no energy or water
  counter over any readable leaf — for that appliance the values have to come from the cloud.
- Push is a best-effort addition, polling the default.

## Diagnostics

Everything in this section is **off by default** and is not needed for day-to-day operation. It
exists for one question: which raw field of *your* appliance holds energy and water. The field
numbers differ per series, and the defaults in the adapter come from a WCR860.

**Raw fields.** Writes all fields of the eco leaf to `eco.fieldsJson` instead of only the two
evaluated ones.

**Data collection.** Records one dataset per completed programme — model, programme, all raw
fields, and at the end the final state of every answering leaf. To turn that into a mapping the
adapter needs a reference value: either from a cloud adapter, or entered by hand into
`collection.inputEnergy` and `collection.inputWater` after a programme. `collection.progress`
says what is still missing, `collection.finding` holds the result: which field fits, with which
divisor, and how closely.

**Leaf scan.** DOP2 addresses data as `unit/attribute`, and only a handful of those addresses are
documented anywhere. The scan works through the address space gently enough not to overwhelm the
module; `collection.scanJson` collects what answered — including serial number, MAC, IP and Wi-Fi
name. **For sharing, use `collection.scanJsonAnonym`**: the same data with those masked. Addresses
whose answer the adapter cannot decode yet are kept as answered with the error text and the raw
bytes, so the scan always completes. `collection.trendLeaf` records a
single leaf closely while a programme runs — the field whose value grows with consumption is the
one you are looking for.

**CSV export.** The button on the Diagnostics tab writes two tables into the instance's file area
and opens the first:

- `collection-<date>.csv` — one row per programme: times, programme, the reference values, every raw
  field in its own column, and for each leaf field the reading at start, at end and the difference
  between them. For lifetime counters only that difference means anything.
- `finding-<date>.csv` — one row per field: how well it matches the reference, the best divisor,
  the average and the largest deviation. This is the answer the collection exists for.

Semicolon separated, decimal comma, BOM — a double click opens them in a spreadsheet.

**Exploring an unknown appliance.** [docs/geraet-erkunden.md](/#/docs/adapterref/iobroker.miele-local/docs/geraet-erkunden.md) (German)
describes the whole procedure in order: when to scan, how to tell a refusal from a busy signal,
how to read a series of numbers once you have one, and what a newly understood field needs before
it becomes a state. It also records what did *not* work, so nobody repeats it.

## Legal / disclaimer

This is an **unofficial, privately developed** project and is **not affiliated with
[Miele & Cie. KG](https://www.miele.com/)**, nor endorsed or reviewed by them. "Miele",
"Miele@home" and related names are trademarks of
[Miele & Cie. KG](https://www.miele.com/) and are used here only descriptively to indicate
compatibility. Information about the appliances themselves is available from the
manufacturer at <https://www.miele.com/>.

The adapter uses a local protocol that has been publicly documented through **reverse
engineering**. Use is **at your own risk**; depending on device/firmware it may affect
warranty claims. The software is provided under the MIT license **without any warranty**
(see LICENSE). The author is not liable for damage to devices, data or any other
consequences of use.

## Acknowledgements

Special thanks to **[meistermopper](https://github.com/meistermopper)**, an experienced
ioBroker adapter developer, who reviewed this adapter unprompted and contributed substantial
improvements: periodic background discovery for appliances waking from standby, a per-device
connectivity state, corrected state roles and units, explicit defaults for all states, and
German documentation. His work went into release 0.3.0.

The local protocol (`MieleH256`, DOP2, provisioning) is based on the public reverse
engineering work of the projects `MieleRESTServer` (akappner),
`home-assistant-miele-mobile` and `ha-miele-at-lan`.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.7.7 (2026-12-26)
- (SmarthomeElektroniker) Login: the log now shows one line per household Miele returns: which server, how many devices, with or without GroupKey, and whether your appliances announce it. Households without a GroupKey used to be skipped silently (issue #36). Thanks to woupi

### 0.7.6 (2026-12-24)
- (SmarthomeElektroniker) When an appliance refuses the request, the log now names the cause and what to do instead of just "No Miele devices found": **HTTP 404** usually means that the appliance does not know the GroupID from the settings, **HTTP 403** that the GroupKey does not match (issue #36). Thanks to woupi
- (SmarthomeElektroniker) Login: the adapter asks both Miele servers for all households of the account and takes the one your appliances announce in the network. Until now it was always the first one. If none matches, the result says so and what to do; a stored key that fits is not overwritten then (issue #36). Thanks to woupi
- (SmarthomeElektroniker) History: energy, water and duration per programme can also be written to **influxdb** or **sql**. If the chosen instance does not exist, the default history of the system is used; if it is not running or rejects the value, the log says so. An existing setting stays as it is. Thanks to deta
- (SmarthomeElektroniker) Washing machine: programme 123 is now "Dark jeans" (was "Denim"), as in the Miele cloud. Thanks to deta and KPIotr89
- (SmarthomeElektroniker) History: if the next programme started shortly after the end of the previous one, the first one was missing from the history. Thanks to Merlin123 for the log
- (SmarthomeElektroniker) History: energy and water of the previous programme are no longer attributed to the next one. If the flow field reports 0 although the counter of the appliance has moved on, the counter is used
- (SmarthomeElektroniker) More robust: an error in one poll no longer stops the polling loop, eco queries never run twice at the same time, and empty eco states with settings of your own (e.g. recording) are no longer deleted

### 0.7.5 (2026-12-19)
- (SmarthomeElektroniker) Appliance type names fixed: the table behind the object name was shifted from type 16 on. Type 27 is the induction hob (it was named "microwave", e.g. KMDA7876), 18 the cooker hood, 19-21 the fridges/freezers, 23 the robot vacuum, 25 the warming drawer, 67 the dialog oven; types 3-9, 14, 31-34, 45, 68, 73 and 74 now have a name too. Hobs (14, 27, 74) no longer get power, start/stop or light buttons on the device card, and commands written to `control.*` of a hob are refused (issue #35). Thanks to LeideX

### 0.7.4 (2026-12-18)
- (SmarthomeElektroniker) New state `info.unreachable` per appliance (role `indicator.maintenance.unreach`), always the inverse of `info.connected`. The type detector used by vis and iot no longer evaluates the role `indicator.reachable`; `info.connected` stays unchanged for existing scripts (issue #34)
- (SmarthomeElektroniker) Login help (Login tab and README): it now says up front that the login is done on a computer in a desktop browser and that neither a phone nor the Miele app is needed. Thanks to deta

### 0.7.3 (2026-12-06)
- (SmarthomeElektroniker) Programme phases that are in no known table are now reported once per appliance and value in the log (info), e.g. 11000, which the tumble dryer TE100CWP reports from switching on until the end of the programme. The raw value stays in `state.programPhase`, the text reads „Phase 11000“ - the adapter does not invent a name. If you know what your appliance shows in such a phase, please report it. Thanks to Merlin123
- (SmarthomeElektroniker) Phase tables updated from Home Assistant: tumble dryer 525 (hygiene drying), washing machine 11052 (paused) and 11053 (cancelled), including German names and the translations for the device cards
- (SmarthomeElektroniker) Privacy: info, warning and error lines in the log no longer contain the full serial number - only the model and the last four digits („TE100CWP …1746“), like the debug lines since 0.7.0. This also covers serial numbers inside error messages and object IDs and the long fabrication number some appliances append to TechType. The object IDs keep the full serial number. Thanks to Merlin123

### 0.7.2 (2026-12-04)
- (GermanBluefox) The TCP ports of the push listener (`pushPort`, only with push enabled) and of the Miele time server (`timeServerPort`/`timeServerBind`, only when it is enabled) are reported to js-controller 8 once they listen (`common.declareUsedResources`). js-controller lists them per host and warns when a port is used twice; older js-controller versions are not affected

## Credits

The program and phase tables in `lib/enums.js` and the mapping of device types to tables come
from [Home Assistant](https://github.com/home-assistant/core) (Apache License 2.0, © Home Assistant
Authors), taken over via [ha-miele-at-lan](https://github.com/tiehfood/ha-miele-at-lan) (MIT, ©
tiehfood) and cross-checked against
[ioBroker.miele-unbound](https://github.com/meistermopper/ioBroker.miele-unbound) (MIT, ©
meistermopper). Thanks to all three projects.

The translations of status, phase and programme names in `lib/werte_ha.js` (shown on the device
manager cards) are the community translations of the Home Assistant Miele integration (Apache
License 2.0, © Home Assistant Authors), extracted with `tools/werte-uebersetzungen.js`; gaps and
a few corrections are in `lib/werte_eigen.js`.

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

Permission is hereby granted, free of charge, to any person obtaining a copy of this
software and associated documentation files (the "Software"), to deal in the Software
without restriction. See the [LICENSE](https://github.com/SmarthomeElektroniker/ioBroker.miele-local/blob/main/LICENSE) file for the full text.