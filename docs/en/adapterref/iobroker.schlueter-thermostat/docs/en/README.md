---
chapters: {"pages":{"en/adapterref/iobroker.schlueter-thermostat/README.md":{"title":{"en":"ioBroker.schlueter-thermostat"},"content":"en/adapterref/iobroker.schlueter-thermostat/README.md"},"en/adapterref/iobroker.schlueter-thermostat/docs/en/README.md":{"title":{"en":"ioBroker.schlueter-thermostat"},"content":"en/adapterref/iobroker.schlueter-thermostat/docs/en/README.md"}}}
---
# ioBroker.schlueter-thermostat

Floor heating with **Schlüter DITRA-HEAT / OJ Microline WD5** (OWD5 / MWD5) in ioBroker – via the vendor cloud and
optionally **locally in your own network**.

---

## 🌍 Overview

- 🌡 Room and floor temperature, heating status
- 🎯 Setpoints and regulation modes (schedule, comfort, manual, boost, eco, vacation, frost protection)
- 📅 Weekly schedule, ⚡ energy consumption
- 🖥️ Device Manager with live view and compact controls
- 🔔 Notifications (Telegram, Pushover, WhatsApp, e-mail, Signal, Matrix, Synology Chat)
- 🏠 **Local control:** the adapter takes over the role of the vendor gateway – faster, and if wanted
  without any cloud

---

## 🧠 Architecture

```
                         ┌──────────────── Cloud (default) ─────────────────┐
ioBroker ── adapter ─────┤  OWD5 API (read) · OCD5 API (write)              ├── thermostat
            │            └──────────────────────────────────────────────────┘
            │
            └─ Local gateway (port 9513 / 9533) ◄──── thermostat (redirected by a DNS record)
                  │
                  └─ Relay: forwards to the vendor cloud (the app keeps working)
```

Cloud and local connection fill the **same** states. While a thermostat is connected locally, its values come from
there – immediately instead of by polling.

---

## 🚀 Quick start

1. Install the adapter and open the instance
2. Enter the credentials:

| Setting | Note |
| --- | --- |
| Username / Password | Login of your app |
| OWD5 Base URL / Customer ID | Depending on your app, see table below (default: customer ID **3**, Schlüter) |
| API Key | The default value works for all WD5 apps |
| Poll interval | Default: 60 s (at least 10 s) |

| App / region | OWD5 Base URL | Customer ID | Device gateway (local control) |
| --- | --- | --- | --- |
| Schlüter HEAT CONTROL, Europe (WD5) | `https://owd5-sl003-app.ojelectronics.com` | 3 | `owd5-sl003-thermostat.ojelectronics.com`, port 9513 |
| OJ Microline app (WD5, OWD5) | default URL | 1 | `owd5-oj001-thermostat.ojelectronics.com`, port 9513 |
| SWATT app (WD5) | default URL | 99 | `owd5-r1099-thermostat.ojelectronics.com`, port 9513 |
| Microtemp (WD5) | `https://owd5-mh015-app.ojelectronics.com` | 111 | – |
| OJ Microline mythermostat.info / Schlüter North America (WG4) | – | – | `na-thermos.ojelectronics.com`, port 9533 |

Default URL = the preset `https://owd5-mh015-app.ojelectronics.com`. All WD5 apps share one API key (the default
value).

3. Save – the thermostats appear under `groups.<group>.thermostats.<thermostat>` and in the Device Manager.

To set up local control see [Local control](#-local-control).

---

## 🖥️ Device Manager

Admin → **Device Manager** → instance `schlueter-thermostat.X`. Each thermostat is a small card with its indicators
and one icon per function; the details show a compact info list.

### Card

| Icon | Meaning |
| --- | --- |
| <img src="../images/cloud.svg" width="20"> Cloud · <img src="../images/relay.svg" width="20"> Relay · <img src="../images/home.svg" width="20"> Local | How the thermostat is connected right now |
| <img src="../images/fire.svg" width="20"> Heating · <img src="../images/fire-off.svg" width="20"> Off | Heating active |
| <img src="../images/thermometer.svg" width="20"> | Room temperature |
| <img src="../images/floor.svg" width="20"> | Floor temperature |
| <img src="../images/target.svg" width="20"> | Setpoint of the active mode (eco 20 °C, boost 35 °C, vacation/frost protection 5 °C, schedule: current event) |
| <img src="../images/mode.svg" width="20"> | Regulation mode, with the icon of the active mode in green |
| <img src="../images/flight.svg" width="20"> | Vacation planned or active |
| <img src="../images/bolt.svg" width="20"> | Energy (cloud; estimated in local-only mode) |

Each indicator can be shown or hidden in the toolbar.

### Functions

Every function is an icon of its own on the card and opens a small dialog with a coloured bar, or asks first. While the
thermostat is offline and not connected locally, only a message appears. The icon of the active mode is green ("active"
in the tooltip); after a mode change the card reloads as soon as the thermostat reports the new mode (at most 15 s).

| Icon | Function |
| --- | --- |
| <img src="../images/manual.svg" width="20"> | **Manual**: hold a setpoint (5–35 °C) → *Apply* |
| <img src="../images/comfort.svg" width="20"> | **Comfort**: setpoint (12–35 °C) and duration → *Start* |
| <img src="../images/rocket.svg" width="20"> | **Boost**: full heating (35 °C) for a duration → *Start* |
| <img src="../images/schedule.svg" width="20"> | **Schedule mode**: follow the weekly schedule, after a question |
| <img src="../images/eco.svg" width="20"> | **Eco**: eco mode (20 °C), after a question |
| <img src="../images/flight.svg" width="20"> | **Vacation**: active, begin and end (YYYY-MM-DD) → *Apply*; the temperature is the thermostat's |
| <img src="../images/calendar.svg" width="20"> | **Weekly schedule**: page of its own with a tab per day and the six events (time, temperature, active). "OK" sends the changes to the thermostat at once and reports whether it took them. Only with local control (WD5) |
| <img src="../images/edit.svg" width="20"> | **Rename** |

As in every UI, the values go to `apply.<mode>.*`, then `apply.<mode>.apply` is pressed.

### Instance toolbar

| Icon | Meaning |
| --- | --- |
| <img src="../images/cloud-ok.svg" width="20"> / <img src="../images/cloud-error.svg" width="20"> | Adapter connected / not connected to the cloud |
| <img src="../images/home.svg" width="20"> **1** | Local gateway: number of locally connected thermostats |
| <img src="../images/home-warning.svg" width="20"> No thermostat | Gateway running, but no thermostat connected → check the DNS record |
| <img src="../images/home-error.svg" width="20"> Off | Gateway not running (e.g. port in use) |
| <img src="../images/relay.svg" width="20"> / <img src="../images/relay-warning.svg" width="20"> / <img src="../images/relay-error.svg" width="20"> | Relay only: vendor gateway connected / unreachable / certificate not trusted |

### Details

Compact list as in the Shelly adapter, read when it opens; points without a value are left out. Bold: thermostat and
serial number (copyable), name, online, connection, software, regulation mode, setpoint, room and floor temperature,
heating, vacation, energy. Small below: comfort / boost until (in that mode), the manual / comfort / frost protection
setpoints, vacation begin and end, estimated energy today and heating load (local control).

---

## 🧩 Web component

The adapter brings the web component **Thermostat** (`<iob-schlueter-thermostat-card>`, [ioBroker web-components](https://github.com/ioBroker/web-components)).
Hosts such as vis-2, devices or admin offer it in their palette; it looks like the small Device Manager card.

| Part | Content |
|---|---|
| Header | name (thermostat no.), group (group no.), serial number; connection, heating, vacation as icons; red when offline; ⓘ opens the info list as in the Device Manager |
| Values | room, floor, setpoint, mode, energy as small rows |
| Functions | the same icons and dialogs as in the Device Manager (see [Functions](#functions)); the icon of the active mode is green. The **weekly schedule** shows a button per day and the six events; "Send" sends the changes (local control, WD5; otherwise read-only) |

| Setting | Meaning |
|---|---|
| Instance | adapter instance (empty: `schlueter-thermostat.0`) |
| Thermostat | thermostat of the instance (empty: the first one) |

Commands go through the same `apply.<mode>.*` states as all other UIs. While a thermostat is offline in the cloud
(and not connected locally) the controls are disabled; in the editor of a host the card writes nothing.

| Host | Note |
|---|---|
| Aura | set **Click on the component** to **Component** in the widget settings; by default Aura keeps clicks for the widget and the controls do not react |
| devices | the card appears in "Add widget" once the instance object carries the new `common.webComponents`: after an update, upload the adapter files again (`iobroker upload schlueter-thermostat`) and reload the page |

---

## 🧩 States

Per thermostat: `groups.<group>.thermostats.<thermostat>`

| Area | States |
| --- | --- |
| Status | `online`, `unreachable` (inverse of `online`), `heating`, `connection` (cloud / relay / local), `regulationMode`, `thermostatName`, `softwareVersion` |
| Temperatures | `temperature.room`, `temperature.floor` |
| Setpoints | `setpoint.active`, `setpoint.manual`, `setpoint.comfort`, `setpoint.frostProtection` |
| End times | `endTime.comfort`, `endTime.boost` (thermostat-local time) |
| Vacation | `vacation.enabled`, `.begin`, `.end`, `.temperature` |
| Schedule | `schedule.day1` (Monday) … `day7`, each `event0…5` |
| Energy | `energy.value0…` (cloud); with local control also `energy.estimatedToday` / `estimatedTotal` (heating time × load) and `energy.loadWatts` |

**Control** only through the apply folders: set the values under `apply.<mode>.*`, then set
`apply.<mode>.apply` to `true`.

| Mode | No. | Apply | Setpoint |
| --- | --- | --- | --- |
| Schedule | 1 | `apply.schedule` | current event |
| Comfort | 2 | `apply.comfort` | adjustable, with duration |
| Manual | 3 | `apply.manual` | adjustable |
| Vacation | 4 | `apply.vacation` | 5 °C (fixed in the device) |
| Frost protection | 6 | – (on the device) | 5 °C |
| Boost | 8 | `apply.boost` | 35 °C, with duration |
| Eco | 9 | `apply.eco` | 20 °C |
| Name | – | `apply.name` | – |
| Weekly schedule 🏠 | – | `apply.scheduleProgram` | per event: `dayN.eventM.time` (HH:MM), `.temperature`, `.active` |

🏠 **Weekly schedule** – only with local control (WD5, "Send commands locally" on). The states are filled with the
schedule the thermostat reports; change times / temperatures / active, then press `apply.scheduleProgram.apply`. The
whole week is sent. Active events of a day must be in ascending order. Accepted by a real OWD5 (relay); whether the app
shows the change is not confirmed yet.

---

## 🤖 Agent help (MCP)

The adapter answers the message `help` (`common.supportedMessages.help`) with a description of its states and apply
folders for AI agents (MCP). The command only reads.

```javascript
sendTo('schlueter-thermostat.0', 'help', {}, response => log(response.help));
```

| Answer | Content |
| --- | --- |
| `help` | text: finding a thermostat, read-only states, apply folders, current local mode, what to check before an apply |
| `commands` | `help`, `getHealth`, `getStateUsages`, `getThermostats`, `checkLocalDns`, all with `write: false` |

---

## 🩺 System health of admin

The adapter answers the message `getHealth` (`common.supportedMessages.health`). Admin shows the findings on the page
"System health" and reports an error as an ioBroker notification. Only what admin cannot see itself, without a request
to the cloud or a thermostat; a finding is gone as soon as the condition is over. A lost cloud connection and offline
thermostats are reported by admin.

| Check | Severity | When |
| --- | --- | --- |
| `credentialsMissing` | error | username, password, app key or customer ID is missing |
| `loginRejected` | error | the OJ cloud rejects the login |
| `localStartFailed` | error | local control is on, but the local gateway did not start (e.g. port in use) |
| `localNoUpstream` | error | mode "Relay" without hostname or IP of the vendor gateway |
| `localNoThermostat` | warning | no thermostat connected to the local gateway for 10 minutes |
| `localStaleDns` | warning | local control is off, but a thermostat (IP) still tries to connect here (within the last 2 hours) |

```javascript
sendTo('schlueter-thermostat.0', 'getHealth', { lang: 'en' }, findings => log(JSON.stringify(findings)));
```

## 🔗 Where states are used

The adapter answers the message `getStateUsages` (`common.supportedMessages.stateUsages`) for the objects tab of admin
("Used in"). The only foreign state of the settings is the `message` state of the Synology Chat instance of the
notifications (`<instance>.<channel>.message`, without a channel `<instance>.#.message`). While the instance is
stopped, js-controller ≥ 8.0.1 gives the same answer with `lib/stateUsagesCollector.js` (`common.stateUsagesCollector`).

---

## 🔁 Polling and fallback

| Situation | Cloud poll |
| --- | --- |
| Normal | at the configured interval (default 60 s) |
| All thermostats connected **locally** | less often, default every 300 s – the values come locally |
| Cloud unreachable or **all** thermostats offline | interval doubles up to 1 h, then only at 12:00 and 00:00 |
| A thermostat is reachable again | back to the normal interval at once |

A locally connected thermostat counts as online – so local-only mode does not fall back just because the cloud
does not see the device.

---

## 🔔 Notifications

Tab **Notifications**: enable the channels (Telegram, Pushover, WhatsApp, e-mail, Signal, Matrix, Synology Chat).
Without a selected instance a running one is used automatically.

| Message | When |
| --- | --- |
| ⚠️ / ✅ Thermostat offline / online | Reachability of the thermostat changes |
| ⚠️ / ✅ Cloud connection lost / restored | The adapter cannot reach the cloud any more / again |
| ⚠️ / ✅ Local connection lost / restored | **Relay and local only:** thermostat without local connection for 2 min, or none connected 10 min after the start |

**ioBroker notifications** (option *Show in the ioBroker notifications*, on by default): the same messages also appear in the ioBroker notification system (bell in the admin) – also without a channel; the adapter notification-manager can forward them. The event switches above apply to both.

| ioBroker category | Severity | Messages |
| --- | --- | --- |
| Thermostat offline/online | notify | Thermostat offline / online, local connection lost / restored |
| Cloud connection | notify | Cloud connection lost / restored |
| Local control warning | alert | No thermostat connected to the local gateway, thermostat redirected while local control is off |

---

## 🏠 Local control

> For users who know DNS and hostnames.
> Confirmed on an **OWD5** (firmware 1013W220) in all modes; heating status also checked on firmware 1013W213. The WG4 series (North America) is supported but not
> tested on real hardware. Feedback welcome.

The thermostat keeps its own connection to the vendor's **device gateway**. A DNS record redirects it to the ioBroker
host – nothing on the thermostat is changed. Delete the DNS record = everything as before.

### Modes

| Mode | App | Control from ioBroker | Without internet |
| --- | --- | --- | --- |
| **Off** | ✔ | via the cloud | ✘ |
| **Relay** ⭐ | ✔ (in sync) | local, immediate | ✔ the adapter takes over automatically, back to relay ≤ 1 min after the internet returns |
| **Local only** | ✘ (offline) | local, immediate | ✔ |

### Setup

1. Give the ioBroker host a **fixed IP**.
2. Find the device gateway of your app in the table under [Quick start](#-quick-start). Not sure? The DNS log of the
   thermostat (Pi-hole, AdGuard, router) shows the hostname it queries.
3. Redirect this hostname to the ioBroker host in your DNS (Pi-hole, AdGuard, router):
   - **Recommended – CNAME** to the name of the ioBroker host (e.g. `iobroker.lan`). The host keeps its name; a
     plain record (A record) makes Pi-hole show the ioBroker host under the thermostat name.
     Pi-hole: *Local DNS → CNAME Records*; Pi-hole must know the target itself (own DNS record or DHCP).
   - Alternatively: record with the hostname → **IP of the ioBroker host**.
4. Tab **Local**: mode **Relay**, enter hostname and port of the device gateway (listen port = the same port),
   "Send commands locally" on, save.
5. **Power-cycle** the thermostat.
6. Check the toolbar: <img src="../images/home.svg" width="20"> **1** = connected.
   <img src="../images/home-warning.svg" width="20"> "No thermostat" = the DNS record does not work.

The **"Check DNS"** button shows where the name points from ioBroker's point of view. If ioBroker runs in Docker with
its own DNS, it may say "cloud" although the redirect works for the thermostat.

### Good to know

- **Runs locally:** schedule, manual, comfort, boost, eco, vacation, weekly schedule (WD5). The name always goes via the
  cloud (refused in local-only mode).
- **A local command fails** → it is sent via the cloud automatically. Exception: the weekly schedule is local only.
- **Energy in local-only mode** does not come from the cloud; it is estimated from heating time × load.
- **Port 9513** (WG4: **9533**) must be free and reachable by the thermostat (Docker: publish the port, VLAN: firewall).
- **Several thermostats:** one DNS record for all (not yet tested with several real devices).
- **Back to the cloud:** mode "Off", delete the DNS record, power-cycle the thermostat. If the record stays active,
  the adapter warns.
- **Security:** any device on the network can reach the gateway port – only use it on a trusted network.

---

## 🐞 Troubleshooting

| Problem | Solution |
| --- | --- |
| Toolbar <img src="../images/home-warning.svg" width="20"> "No thermostat" | DNS record active? Thermostat power-cycled? Hostname and port of the right device gateway? Port 9513 / 9533 reachable? |
| Thermostat offline in mode "Off" | DNS record still active – delete it and power-cycle the thermostat |
| Card shows <img src="../images/cloud.svg" width="20"> Cloud although relay is set | The thermostat is not connected to the adapter (see above) |
| No cloud connection behind a proxy | Node.js uses `HTTPS_PROXY` only together with `NODE_USE_ENV_PROXY=1` (Node.js 22.21+ / 24+), e.g. in the environment of the ioBroker service |
| Need details | Log level **debug**: all cloud requests and – with local control – every message (`Thermostat (…)` / `Vendor gateway (…)`) |