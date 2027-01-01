---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.maro.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.maro.svg
BADGE-Number of Installations: https://iobroker.live/badges/maro-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/maro-stable.svg
BADGE-Test and Release: https://github.com/brewtalist/ioBroker.maro/workflows/Test%20and%20Release/badge.svg
---
![Logo](../../admin/maro.png)

# ioBroker.maro

## MARO Model 1 adapter for ioBroker

**See also:** [Overview and changelog](https://github.com/brewtalist/ioBroker.maro/blob/main/README.md) | [Deutsche Dokumentation](https://github.com/brewtalist/ioBroker.maro/blob/main/doc/de/README.md)

> This is my very first ioBroker adapter. Feedback and bug reports are very welcome.

Connects a [**MARO Model 1**](https://maro.coffee/en/products/maro-model-1) espresso machine via its **local REST API** (firmware 2.2.0 or newer) to ioBroker.

**Communication is local only.** The adapter talks to the machine directly in your network; no MARO cloud
account and no internet connection are used (for now).

> **Disclaimer:** This is an unofficial community project. It is not affiliated with, endorsed by or
> supported by MARO Coffee Engineering GmbH. "MARO" and "Model 1" are names of their respective owner and are
> used only to describe which device this adapter works with.
>
> Use at your own risk. The adapter was developed carefully to the best of the author's knowledge, tested, and uses only
> the documented local API of the machine. It is, however, provided without any warranty (see [License](https://github.com/brewtalist/ioBroker.maro/blob/main/README.md#license)). To
> the extent permitted by law, the author accepts no liability for damage to the machine, other devices or data, or for
> any other consequences of its use.

### What the adapter can do

- Read the status of the machine: from firmware 2.2.1 on, the machine reports every change itself (live updates);
  with firmware 2.2.0 the adapter polls it, faster during a brew
- Wake the machine up (preheat) and put it to sleep
- Select the brew profile for the next brew
- Switch the cup tray heating on and off and set its temperature, show the preheating progress (firmware 2.2.2 or
  newer)
- Detect brews: running indicator, start, duration and a counter
- Report an empty water tank and a fault of the machine
- Wake-up schedule: preheats the machine from standby at set times, optionally switches the cup tray heating on, keeps
  it warm for 10–60 min and puts it back to sleep afterwards
- Detect "switched off", "error" and "not configured"
- Send no commands while the machine downloads or installs a firmware update
- Switch the machine on via its power switch, using a device of your choice (see ["Switching on via the power switch"](#switching-on-via-the-power-switch))
- Check the TLS certificate of the machine against the MARO Root CA **before** the API token (your access key) is
  sent

What the local API does **not** offer: switching the machine on (the adapter can only do this with an extra device
at the power switch), starting a brew, changing recipes or
brew temperatures, or reading shot data.

### Requirements

- MARO Model 1 with firmware 2.2.0 or newer (live updates from 2.2.1 on, cup tray heating and preheating progress from
  2.2.2 on)
- ioBroker Admin 8.3.15 or newer
- The API token of the machine. The machine shows its host name or IPv4 address and your personal API token under
  "System Settings/System Info/API Token".
- The machine must be **switched on at the device**. The adapter can wake it up from sleep, but its API cannot switch
  it on (see "Switching on via the power switch").
- One adapter instance per machine. With [ioBroker.discovery](https://github.com/ioBroker/ioBroker.discovery) 5.10.1 or
  newer the machine is found automatically in your network and an instance with its address is proposed; you only
  enter the API token.
- A fixed IP address for the machine in your router is recommended.
  To do so, read the host name of the MARO under "Settings/WIFI/Details/Hostname"; it starts with "MM1-EG…". Look it
  up in your router, e.g. in a FRITZ!Box under "Netzwerk/Netzwerkverbindungen", and edit the entry (pencil). In
  "Details zum Gerät" under "Heimnetz/IPv4-Adresse" activate the option "IPv4-Adresse dauerhaft zuweisen" (menu names
  of the German FRITZ!OS 8.51; they may differ in other versions and languages).

### Tested with

| Component | Version |
|---|---|
| MARO Model 1 firmware | 2.2.0, 2.2.1, 2.2.2 |
| js-controller | 7.2.5 |
| Admin | 8.3.27 |
| Node.js | 24.24.0 |

### Configuration

| Tab | Setting | Default |
|---|---|---|
| Connection | Address (IP or host name), required | – |
| Connection | Port (HTTPS) | 443 |
| Connection | API token, required (stored encrypted) | – |
| Connection | Button "Test connection" (reads status and profiles) | |
| Connection | Display of the API in use (live updates or polling) | |
| Certificate | Custom certificate fingerprint (SHA-256), optional | empty |
| Certificate | Buttons "Show certificate of the machine", "Adopt fingerprint" (only for a certificate not issued by the MARO Root CA, after explicit confirmation), "Remove custom fingerprint" | |
| Polling and brews | Polling interval during a brew | 1 s (1–5) |
| Polling and brews | Polling interval while awake | 2 s (2–20) |
| Polling and brews | Polling interval while asleep (heating off) | 30 s (10–300) |
| Polling and brews | Retry interval on faults (switched off or error) | 30 s (10–60) |
| Polling and brews | Minimum duration of a counted brew | 5 s (3–60) |
| Cup tray heating | Temperature when activated by the adapter | 42 °C (31–55) |
| Cup tray heating | When the cup tray heating is switched on manually while the MARO is asleep: apply the request at the next wake-up, or wake the MARO now | next wake-up |
| Power switch | Power switch data point, value to switch on | empty |
| Power switch | Switch the MARO on before each scheduled wake-up time; before a manual wake-up (`status.awake`) | off |

The polling intervals are only used with firmware 2.2.0 or if the machine does not deliver live updates. While live
updates are in use, they are greyed out in the settings. The minimum duration of a counted brew always applies.

The longer the polling interval while awake, the later a brew is detected and the shorter its measured duration.

Notes on the behaviour of the machine:

| Status | Heating | Screen |
|---|---|---|
| `sleeping` | off (energy-saving mode, leaf symbol on the machine) | on or off, locked or unlocked |
| `idle` | on | unlocked |
| `preheating` | on, still heating up | locked |
| `preheated` | on, at temperature | locked |

- Some time after the last use the machine locks its screen (`idle` → `preheated`), and later it switches to its
  energy-saving mode (`sleeping`). Both times are set on the MARO in its energy options, in whole minutes (German menu:
  "Zeit bis Bildschirmsperre" and "Zeit bis Eco-Modus"). Observed with firmware 2.2.2: the screen locks about one
  minute after the set time; the energy-saving mode starts about the set time after the last use, directly from
  `idle` if the screen is still unlocked. Putting the machine to sleep automatically is therefore set on the MARO,
  not in the adapter.
- Unlocking the screen in the energy-saving mode is not reported; only switching the heating on is (`idle`).
- The preheating progress (`status.preheatProgress`, firmware 2.2.2) is reported in every status with heating, also
  with an unlocked screen (`idle`): about once per percent, from cold about 2 min, from a warm machine a few seconds.
  At temperature it becomes empty again; with an unlocked screen the status stays `idle`, so "at temperature" is
  only visible by the empty progress.
- Water tank: the API only reports `water_empty` (tank empty) and `water_full` (refilled, waiting for the confirmation
  at the machine). Removing the tank and the message "water tank almost empty" are not reported (tested with firmware
  2.2.2, in the energy-saving mode and awake).
- Flushing the brew group is reported as `cleaning` (observed with firmware 2.2.1).
- "Standby" in the dialog of the power switch switches the display off, but the API reports `preheated`, not
  `sleeping` (observed with firmware 2.2.2 on a machine that was still warm). Only the API action "sleep" and the
  energy-saving mode lead to `sleeping`.
- Without a connection the machine repeats its status every 60 s by its own clock, for all connections at the same
  second; changes are reported at once.

If the WLAN connection of the machine is weak, single requests may time out. The adapter tolerates up to two failed
requests in a row and slows its polling down while the machine answers slowly. Request times are written to the debug
log.

### Live updates (firmware 2.2.1 or newer)

At every start the adapter determines the API of the machine (`info.api`):

| `info.api` | Meaning |
|---|---|
| `events` | API v1 with live updates: the machine sends status and profiles at every change, nothing is polled |
| `v1-polling` | API v1, but the machine refuses the live updates: status and profiles are polled, live updates are tried again every 5 min |
| `legacy` | API without version (firmware 2.2.0): status and profiles are polled |

After a firmware update from 2.2.0 to 2.2.1 the adapter switches to live updates by itself. The timings follow the
official MARO python library [maro-api](https://github.com/MARO-COFFEE/maro-python-api): a connection without any
data for 150 s counts as broken (the machine repeats its status every 60 s), and a broken connection is reopened after
1 s, then 2, 4 ... up to 60 s, each multiplied by a random factor between 0.5 and 1. If the connection cannot be
reopened three times in a row, the machine counts as switched off.

With the log level "debug" the adapter logs every change of the status and, from firmware 2.2.2, the changes of the
cup tray heating, the active profile and the firmware update phase; the preheating progress only at its start, every
quarter and its end. With the log level "silly" it also logs the raw data of every event that differs from the last
one.

### Firmware updates of the machine

While the machine downloads (`status.update` = `downloading`) or installs (`installing`) a firmware update, the adapter
sends no command to it. It checks this when a command is triggered and once more right before it is sent. "ready" (the
update waits for the confirmation at the machine) blocks nothing, because the machine works normally until then.

| Trigger | During `downloading` / `installing` |
|---|---|
| wake-up time | waits at most 10 min after the start time and wakes the machine when the update has finished; otherwise the entry is skipped, including "keep warm" |
| "keep warm" | paused, continues after the update while the window is still open |
| "sleep afterwards" | sent after the update if the machine is still idle or preheated (at most 60 min) |
| cup tray heating (manual, schedule, restore) | kept (`cupTray.request` = 1) and sent after the update |
| `status.awake`, `profile.active` | rejected with a warning, the state is set back |
| power switch | not used (see "Switching on via the power switch") |

The waits and the end of the update are logged as info. During the installation the machine restarts; the adapter
keeps the last known phase until the machine reports again.

### Wake-up schedule

**Intended use:** activate the energy-saving mode on your MARO and leave the machine switched on permanently. It then
switches the heating of the brew group off by itself after a while when it is not used (you find the settings for this
on your MARO). The wake-up schedule of this adapter makes sure it is preheated at the times you want. Optionally the
adapter keeps it warm for a while afterwards (that is, it wakes it again when the energy-saving mode set on the MARO
takes effect) and puts it back to sleep at the end.

In the tab "Wake-up schedule" you can switch the schedule on and add entries with "+":

| Column | Meaning |
|---|---|
| active | entry on/off |
| Days | daily, Mon–Fri, Sat+Sun or a single weekday |
| Start time | time of the wake-up |
| Cup tray | "MARO setting" leaves the cup tray heating unchanged; "Activate" switches it on for this entry (firmware 2.2.2 or newer, see "Cup tray heating") |
| keep warm | if the machine falls asleep during this time, it is woken again shortly afterwards |
| Duration | 10–60 min (only with "keep warm") |
| sleep afterwards | deliberately put the machine to sleep at the end (only with "keep warm") |

Rules:

- The machine is only woken if it is reachable and asleep (heating off). If it is switched off at the start time,
  this wake-up is skipped, unless it is switched on via its power switch (see below). Other entries and the following
  days are not affected.
- A failed wake-up (e.g. machine busy) is repeated after 1 min, at most 3 times.
- "keep warm" wakes the machine at most every 30 s. If you put the machine to sleep via `status.awake` during the
  window, keeping warm is paused until the end of the window. The adapter cannot tell whether the machine was put to
  sleep at the device or by its power management.
- "sleep afterwards" waits until a running activity (brewing, steam ...) has finished, at most 15 min.
- The time of the ioBroker host applies. The day refers to the start time, so an entry may run past midnight.
- A start that is noticed more than 5 min late (e.g. after a jump of the system clock or a paused system) is skipped.
  A "keep warm" window that is still running at that moment is joined.
- During a firmware update nothing is sent; see "Firmware updates of the machine".
- **Every wake-up via the API locks the screen of the machine** (by design of MARO's API). It has to be unlocked at the
  device. With "keep warm" this can happen several times.

### Cup tray heating (firmware 2.2.2 or newer)

The target temperature of the cup tray heating is a setting of the MARO that stays until it is changed (31–55 °C,
switched off below). The adapter reads it from every status and can change it:

- `cupTray.enabled` switches it on (with the temperature of the tab "Cup tray heating") or off.
- `cupTray.targetTemperature` sets the temperature and so switches it on.
- A value sent while the MARO sleeps is used as soon as it is woken up (observed with firmware 2.2.2). Asleep, the MARO
  cannot heat the cup tray, and waking it always heats up the whole machine; the API offers no cup tray heating
  without the brew group.
- In the energy-saving mode the cup tray heating can be set at the machine, but it is inactive (shown darker), and
  the API reports no value. A change made at the machine during this time only shows up in `cupTray.*` once the
  heating is on again; until then the adapter shows the last known setting.
- If the MARO is not reachable, the request waits (`cupTray.request` = 1) and is sent as soon as it is reachable again,
  also after a restart of the adapter.
- Option "Wake the MARO now": after `cupTray.enabled` = `true` the adapter wakes a sleeping MARO right away. If it was
  switched off at its power switch, it is switched on first, if this is set up for manual wake-ups (see "Switching on
  via the power switch").

**Schedule:** with "Cup tray: Activate" the adapter reads the current setting of the MARO after the wake-up and
switches the cup tray heating on with the temperature of the tab "Cup tray heating". At the end of the entry it
restores the previous setting: at the end of "keep warm", without "keep warm" when the MARO falls asleep or becomes
unreachable. If the cup tray heating was changed meanwhile (at the machine or via `cupTray.*`), nothing is restored.
A restart of the adapter during an entry ends it without restoring.

With older firmware the cup tray settings are greyed out and `cupTray.*` stays empty; writing to it is rejected with a
warning. The adapter recognises the firmware by the status of the machine (`info.cupTraySupported`).

The state `schedule.enabled` (see below) can be switched by your own script (e.g. holidays, presence) without
restarting the adapter. The switch in the settings only sets its initial value; changing the switch in the settings
overrides the state.

### Switching on via the power switch

If the MARO is switched off at its power switch, its API is off as well. The adapter can then neither wake nor reach
it, and a wake-up time is missed. The API cannot switch the machine on; only its power switch can.

For this, the adapter can switch any data point in ioBroker before waking the machine. Behind it there is, for example,
a device which presses the power switch of the machine mechanically, such as a SwitchBot Bot.

**Sequence**
1. At a wake-up time (or for a manual wake-up via `status.awake` or the cup tray heating, if switched on) the adapter
   checks whether the machine is **certainly switched off** (see below).
2. If so, it writes the configured value to the power switch data point.
3. It waits 50 s until the machine has started. Then it tries to reach it every 5 s, for at most 3 minutes.
4. As soon as it is reachable, it wakes it as usual.

If it is not reachable after 3 minutes, the adapter writes a warning to the log.

**When the power switch is used**

Pressing the power switch of a *switched-on* MARO opens a dialog ("switch off", "standby", "cancel") with a 14 s
countdown; without an input it switches off. This also happens in standby. Therefore the adapter only uses the power
switch if all three conditions are met:
- **The machine was switched off at its power switch.** The adapter recognises this by how the connection ends: the
  API stops (the machine answers HTTP 503) while the machine is still in the network for a moment, and only then it
  disappears. The machine sends no last status before (no `shutting_down`, observed with firmware 2.2.1 and 2.2.2).
  During a WLAN dropout it disappears without this trace. The power switch is then **never** used.
- **Before it was switched off, the machine was at rest:** asleep, ready, preheating or preheated.
- **No firmware update was running.** According to the manufacturer, you switch the MARO on yourself after an update.

If a condition is not met, e.g. after a power failure, the machine stays off. The adapter reports the reason in the log
and in `info.powerSwitch`.

**Further notes**
- The adapter only switches on, never off. There is deliberately no value to reset the data point, because depending
  on the device this could mean switching off.
- The adapter cannot check whether the device really pressed the power switch. It only notices whether the machine
  becomes reachable afterwards.
- After a recognised switch-off the adapter tries to reach the machine every 10 s instead of up to 60 s, so it is also
  noticed quickly after switching it on by hand. During WLAN dropouts the timings of the MARO library stay unchanged.

The settings are in the tab "Power switch". The value to switch on can be chosen from the values of the data point
(boolean, or a value list); otherwise it is entered and checked against the type of the data point. The options can
only be chosen once data point and value are set.

### States

| State | Type | Access | Description |
|---|---|---|---|
| `info.connection` | boolean | R | machine reachable and requests successful |
| `info.lastError` | string | R | last error message |
| `info.api` | string | R | API in use: `events`, `v1-polling` or `legacy` (see "Live updates") |
| `info.certificate` | string | R | `standard` (MARO Root CA) or `custom` fingerprint |
| `info.machineId` | string | R | ID of the machine (firmware 2.2.1 or newer) |
| `info.appVersion` | string | R | version of the app of the machine (firmware 2.2.1 or newer) |
| `info.osVersion` | string | R | version of the operating system of the machine (firmware 2.2.1 or newer) |
| `info.switchedOff` | boolean | R | the machine was switched off at its power switch (recognised by the adapter) |
| `info.cupTraySupported` | boolean | R | the firmware supports the cup tray heating (2.2.2 or newer), empty until the machine was reached once |
| `info.powerSwitch` | string | R | switching on via the power switch: `ready`, `blockedStatus`, `blockedUpdate`, `notSwitchedOff`, `triggered`, `failed`, empty if the machine is on (see "Switching on via the power switch") |
| `status.state` | string | R | status of the machine, plus `offline`, `error`, `unconfigured` set by the adapter |
| `status.update` | string | R | firmware update of the machine: `downloading`, `ready` (installed once confirmed at the machine), `installing`, empty if none (firmware 2.2.1 or newer) |
| `status.awake` | boolean | R/W | `true` = wake up/preheat, `false` = sleep (also `false` while the heating is off) |
| `status.screenLocked` | boolean | R | screen locked (`preheating`/`preheated`): after a remote wake-up, and by the machine itself after the time set in its energy options; unlock at the machine |
| `status.waterEmpty` | boolean | R | the machine reports an empty water tank (`water_empty`); a removed tank or "almost empty" is not reported; empty while the machine is unreachable |
| `status.fault` | boolean | R | the machine reports a fault (`panic`) and needs a restart; empty while the machine is unreachable |
| `status.preheatProgress` | number | R | preheating progress of the machine in %, also with an unlocked screen; empty while it does not heat up (firmware 2.2.2 or newer) |
| `cupTray.enabled` | boolean | R/W | cup tray heating on/off; on uses the temperature of the settings |
| `cupTray.targetTemperature` | number | R/W | target temperature of the cup tray heating in °C (31–55); writing sets it and switches it on; keeps its value while switched off |
| `cupTray.heatingPossible` | boolean | R | the machine can heat the cup tray now (`false` while asleep, brewing, steaming ...) |
| `cupTray.request` | number | R | request waiting for the machine: `0` none, `1` waits until it is reachable, `2` it is switched on via its power switch, `3` it is woken up |
| `profile.active` | string | R/W | active profile id, with a list of all profiles (from firmware 2.2.2 also updated with every status) |
| `profile.activeName` | string | R | name of the active profile |
| `profile.list` | string | R | all profiles as JSON |
| `brew.running` | boolean | R | a brew is running |
| `brew.lastStart` | number | R | start of the last counted brew (timestamp) |
| `brew.lastDuration` | number | R | duration of the last counted brew in seconds |
| `brew.count` | number | R | number of counted brews (kept across restarts) |
| `brew.countReset` | boolean | W | write `true` to reset `brew.count` (other values are ignored) |
| `schedule.enabled` | boolean | R/W | wake-up schedule on/off (no restart needed) |
| `schedule.skipNext` | boolean | R/W | skip the next wake-up once; resets itself |
| `schedule.active` | boolean | R | a keep-warm window is running |
| `schedule.current` | string | R | running entry as text, e.g. `Mon–Fri 06:30, keep warm 30 min`, otherwise `(none)`; language of the system. Use `schedule.active` in scripts. |
| `schedule.next` | number | R | start of the next wake-up (timestamp), 0 if none |

### Connection indicator

| Situation | Connected to device | `status.state` |
|---|---|---|
| everything fine | yes (green) | e.g. `idle` |
| address or token missing | no (yellow) | `unconfigured` |
| machine switched off or not reachable in the network | no (yellow) | `offline` |
| token rejected, unexpected answer, certificate not trusted | no (yellow) | `error` |

A certificate that is not trusted additionally creates an ioBroker notification. The API token is never sent in this
case.

### Security notes

- The machine only offers HTTPS (TLS 1.3) with a certificate of the non-public "MARO Root CA" for the name
  `maro-api`. As MARO recommends, the adapter trusts this root CA (included in the adapter, SHA-256 fingerprint
  `51:0F:C8:5E:B6:AB:CD:26:D7:13:EA:D3:83:91:06:65:BA:75:8B:8C:43:C5:C1:28:BC:6F:A8:D5:2E:2A:58:C6`), checks the
  certificate of the machine against it and only then sends the API token. According to MARO, the certificate of the
  machine may change without notice; this needs no action on your side.
- With firmware 2.2.0 all machines use the same certificate (the tested machine with 2.2.1 still uses it). The check
  protects against other devices in your network pretending to be the machine; it does not protect against someone who
  has extracted the key of a machine.
- Up to version 0.3 the adapter pinned the certificate of firmware 2.2.0 by its fingerprint. At the first start of a
  newer version this value is removed from the settings once (the instance restarts). A custom fingerprint adopted by
  you is kept and is trusted in addition to the root CA.
- Recommendation: put the machine into a separate IoT/guest network and only allow ioBroker to reach port 443.

### Known issues

**Network reachability of the machine in standby (firmware 2.2.0):** in standby the machine regularly loses its
network connection. In an overnight test **without the adapter** (ping every second) the machine was not reachable
8 times for 20–27 minutes each, from 03:00 on almost exactly every 56 minutes, plus short phases with 1–3 s delay
about every 5 minutes. The adapter has no influence on this. During such a phase:

- `status.state` changes to `offline` and the connection indicator turns yellow,
- wake-up times cannot be carried out (they are skipped and logged),
- commands are not sent.

The adapter recognizes the return of the machine automatically. If you see the same behaviour, please check the
events of your router for the machine; the cause is probably on the side of the machine.

Captures at the access points of a FRITZ! mesh (firmware 2.2.1, December 2026) showed: during these long outages
(25–48 min) the machine stays connected to the WLAN and even answers the regular key renewals of the access point,
but ping, ARP and TCP do not get through; the outages begin and end without any WLAN event. The access points behaved
correctly. The findings have been passed on to MARO. In a mesh the machine also changes the access point quite often by
itself, each time with a short interruption of a few seconds.

### Requests to the machine

Besides the connection for the live updates, all requests of an instance run strictly one after another, never in
parallel, with at least 0.5 s between two
requests and a pause of 5 s after a request that failed because the machine was not reachable. Commands of the same
kind (wake-up/sleep, profile, cup tray) replace each other while waiting: only the newest one is sent, and a command that waited
longer than 30 s is dropped with a warning. Connections are closed properly after each request.

According to MARO, wake-up, sleep and profile changes are only accepted while the machine is idle; asleep, screen
locked and preheating count as idle. Otherwise, e.g. while brewing, steaming or cleaning, it answers "busy"
(HTTP 409). The adapter then logs a warning, writes it to `info.lastError` and sets the state back to the real value.
The command is not repeated, except a wake-up of the schedule (see above). During a firmware update no command is sent
(see "Firmware updates of the machine").

### Credits

This adapter was written for ioBroker. Knowledge about the local API comes from the OpenAPI description that the
machine itself provides. Many thanks to:

- MARO Coffee Engineering GmbH for the official python library
  [MARO-COFFEE/maro-python-api](https://github.com/MARO-COFFEE/maro-python-api) (MIT license): the timings of the live
  updates and the certificate check follow it, the root CA is taken from it, and the parser for the live updates
  (`lib/sseParser.js`) is a port of its `sse.py`, with the license notice in the file.

and to the authors of two Home Assistant integrations, whose work helped a lot:

- [ressl/maro-model-1](https://github.com/ressl/maro-model-1): the certificate of firmware 2.2.0 that was pinned
  up to version 0.3, experience with retrying requests after short connection resets, and ideas for brew
  detection and morning preheating that led to the brew counter and the wake-up schedule.
- [Zaunei/hass_integration_maro_community](https://github.com/Zaunei/hass_integration_maro_community): the
  local-only approach and the idea of letting the user confirm an unknown certificate.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.1 (2026-12-28)
* (brewtalist) firmware update: while the machine downloads or installs an update, no command is sent; wake-up times wait at most 10 min, keeping warm pauses, cup tray requests are sent afterwards, manual commands are rejected with a warning
* (brewtalist) new states status.waterEmpty (water tank empty) and status.fault (fault, restart needed), with a line in the log
* (brewtalist) log level debug: changes of the cup tray heating, the active profile, the update phase and the preheating progress (in steps); log level silly: raw data of the machine
* (brewtalist) documentation: status and screen of the machine, its energy options (screen lock, energy-saving mode), preheating progress and water tank as measured with firmware 2.2.2

### 0.6.0 (2026-12-27)
* (brewtalist) firmware 2.2.2: cup tray heating (new channel cupTray: switch on/off, temperature, request waiting for the machine), preheating progress (status.preheatProgress), active profile with every status
* (brewtalist) wake-up schedule: new column "Cup tray" switches the cup tray heating on for an entry and restores the previous setting afterwards
* (brewtalist) new tab "Cup tray heating": temperature for switching it on, optionally wake the MARO at once; greyed out before firmware 2.2.2 (info.cupTraySupported)
* (brewtalist) power switch: clearer option texts, also used before waking the machine for the cup tray heating
* (brewtalist) documentation split: short overview with changelog in the README, the full documentation in English (doc/en) and German (doc/de)
* (brewtalist) documentation: notes on the network outages of the machine, the dialog of its power switch and ioBroker.discovery

### 0.5.0 (2026-12-19)
* (brewtalist) switching on via the power switch: a data point of your choice (e.g. a device that presses the power switch) is used before a wake-up, only if the machine was certainly switched off at its power switch while at rest
* (brewtalist) the adapter recognises when the machine is switched off at its power switch (new states info.switchedOff and info.powerSwitch) and then notices faster when it is switched on again
* (brewtalist) the debug log no longer reports "event stream opened" for a rejected event stream
* (brewtalist) README: link to the German documentation
* (brewtalist) Admin 8.3.15 or newer is required

### 0.4.0 (2026-12-18)
* (brewtalist) firmware 2.2.1: API v1 is used, with automatic fallback to the API of firmware 2.2.0
* (brewtalist) firmware 2.2.1: live updates (server-sent events) instead of polling, timings as in the official MARO python library
* (brewtalist) the certificate is verified via the MARO Root CA; a custom fingerprint is optional, the pinned standard fingerprint is removed from the settings
* (brewtalist) new states info.api, info.machineId, info.appVersion, info.osVersion and status.update
* (brewtalist) the settings show the API in use and grey out the polling intervals while live updates are in use
* (brewtalist) Admin 8.0.9 or newer is required
* (brewtalist) status texts as in the OpenAPI description of the machine
* (brewtalist) README: use at own risk, commands only while the machine is idle, firmware 2.2.1 tested

### 0.3.5 (2026-12-16)
* (brewtalist) German documentation added (doc/de/README.md)
* (brewtalist) README updated: tested versions, how to set a fixed IP address, purpose of the wake-up schedule

### 0.3.4 (2026-12-15)
* (brewtalist) `brew.countReset` only resets the counter when `true` is written
* (brewtalist) status is polled with the interval of the new status right after a command
* (brewtalist) wake-ups that are noticed more than 5 min late (clock jump, paused system) are skipped
* (brewtalist) `info.connection` and `brew.running` are set to false when the adapter stops
* (brewtalist) port of the machine can be set in the settings
* (brewtalist) names of objects changed by the user are kept
* (brewtalist) durations of the wake-up schedule are translated

### 0.3.3 (2026-12-14)
* (brewtalist) names of all channels and states translated into all languages of ioBroker
* (brewtalist) tab bar of the settings dialog readable on small screens

### 0.3.2 (2026-12-14)
* (brewtalist) messages of the settings dialog (connection test, certificate) are shown in all languages of ioBroker
* (brewtalist) unexpected database errors during polling are logged instead of stopping the adapter

### 0.3.1 (2026-12-13)
* (brewtalist) releases are published automatically from GitHub with npm provenance (trusted publishing)
* (brewtalist) older changelog entries moved to CHANGELOG_OLD.md
* (brewtalist) no functional changes

### 0.3.0 (2026-12-13)
* (brewtalist) adapter renamed from maro-community to maro, new npm package iobroker.maro. Existing installations: install maro, enter the settings again, then remove maro-community. Versions up to 0.2.6 were published as iobroker.maro-community.

Older changes (published as iobroker.maro-community) are listed in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 brewtalist <brewtalist@hiddessen.de>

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