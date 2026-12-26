---
chapters: {"pages":{"en/adapterref/iobroker.grohe-smarthome/README.md":{"title":{"en":"ioBroker.grohe-smarthome"},"content":"en/adapterref/iobroker.grohe-smarthome/README.md"},"en/adapterref/iobroker.grohe-smarthome/docs/en/README.md":{"title":{"en":"ioBroker Grohe Smarthome Adapter"},"content":"en/adapterref/iobroker.grohe-smarthome/docs/en/README.md"}}}
---
# ioBroker Grohe Smarthome Adapter

This adapter connects ioBroker to the **Grohe Smarthome / Ondus** cloud and exposes Grohe devices as states and controls inside ioBroker.

Supported devices:

| Device | Type |
|---|---|
| **Grohe Sense** | `101` |
| **Grohe Sense Guard** | `103` |
| **Grohe Blue Home** | `104` |
| **Grohe Blue Professional** | `105` |

The adapter logs in via Grohe's OIDC/Keycloak flow, stores a **refresh token encrypted** in a state, and polls the Grohe cloud API on a configurable interval.

Ideas and concept came from the Home Assistant integration **ha-grohe_smarthome**. Special thanks to **Flo-Schilli**.

---

## Configuration

The adapter configuration is split into two tabs.

### Settings tab

| Setting | Description |
|---|---|
| **Email** | Your Grohe / Ondus account email |
| **Password** | Your Grohe / Ondus account password |
| **Poll interval (seconds)** | Polling interval – minimum **60 s**, default **300 s** |
| **Raw states** | Dumps the complete API response structure to the log for diagnostics. Polling stops after 3 cycles. Disable and restart for normal operation. |

> The adapter stores the refresh token in the state `auth.refreshToken` (encrypted), **not** in the config. Writing the config would trigger a restart and break the token flow.

### Notifications tab

Enable push notifications to be informed about device events. Messages are sent in the language configured in your ioBroker system.

#### Notification categories

| # | Category | Examples |
|---|---|---|
| 1 | **Critical alarms** | Flooding detected, sensor errors, system errors |
| 2 | **Warnings** | Battery low, temperature / humidity out of range, WiFi lost, device online / offline, Blue filter / CO₂ low |
| 3 | **Valve & control events** | Valve opened / closed, water dispense |
| 4 | **Connection errors** | HTTP polling failures (e.g. HTTP 403), sent on every failure |

#### ioBroker notifications

With **Show in the ioBroker notifications** (on by default) all four categories also appear in the ioBroker notification system (bell in the admin), each with its severity: critical alarms, warnings (including appliances going offline / online and Grohe cloud connection errors) and information (valve and control events). The adapter [notification-manager](https://github.com/foxriver76/ioBroker.notification-manager) can forward them to a messenger. This works without the providers below; the categories above select which events are shown.

| ioBroker category | Severity | Raised for |
|---|---|---|
| Alarm | alert | Grohe alarm (category 30) |
| Warning | notify | Grohe warning (category 20) |
| Appliance offline/online | notify | An appliance goes offline or comes back online |
| Grohe cloud connection | notify | First failed poll of a series, and when polling recovers |
| Valve & control event | info | Valve opened / closed or water dispensed through the adapter (category 3, off by default) |

#### Notification icons

| Icon | Meaning |
|---|---|
| 🚨 | Critical alarm (Grohe category 30) |
| ⚠️ | Warning (Grohe category 20), device offline, polling error |
| ✅ | Device online, polling recovered |
| 🔓 | Valve opened |
| 🔒 | Valve closed |
| 💧 | Water dispensed |
| ℹ️ | Latest notification message changed |

#### Supported providers

| Provider | Notes |
|---|---|
| **Telegram** | Instance; optionally user or chat ID |
| **Pushover** | Instance; optionally title, device |
| **WhatsApp** (`whatsapp-cmb`) | Instance; optionally phone number |
| **Email** | Instance; optionally recipient, subject |
| **Signal** (`signal-cmb`) | Instance; optionally phone number |
| **Matrix** (`matrix-org`) | Instance |
| **Synology Chat** | Instance; channel name (required) |

---

## Device Manager

The adapter integrates with the ioBroker **Device Manager**: one small card per Grohe appliance, as in the Shelly adapter.

### Device card

The card shows live status indicators and the key measurements in small text. Below them, every function of the appliance has its own icon (see [Functions](#functions)).

| Device | Status indicators | Card values | Function icons |
|---|---|---|---|
| **Grohe Sense** | Online, WiFi quality, Battery | Temperature, Humidity (as text without a bar, value at loading the cards) | – |
| **Grohe Sense Guard** | Online, WiFi quality, Valve warning | Water temperature, Flow rate, Pressure, Daily consumption | Valve, Pipe check, Snooze, Water limit, Sprinkler mode |
| **Grohe Blue** | Online, WiFi quality | CO₂ remaining, Filter remaining (as text without a bar, value at loading the cards), Last measurement | Dispense, Reset CO₂, Reset filter |

### Detail view

Click the card to open the detail view: a compact list as in the Shelly adapter – every point in bold with its value when the view opens (✓ / ✗ for yes / no, points without a value are left out; the appliance ID can be copied), sub-points (notification time, CO₂ and filter in litres) small and dimmed below their point. It shows

- Appliance ID, device type, online status, update available, WiFi quality
- Latest notification message and timestamp
- Device-specific measurements (see per-device sections below)

### Functions

Each icon opens a small dialog for its function, with a coloured bar above every part, or asks for a confirmation. The functions write the same `controls.*` states as scripts do. While the appliance is offline, they only show a message.

**Grohe Sense Guard:**

| Icon | Dialog |
|---|---|
| **Valve** | Confirmation: closes the open valve or opens the closed one. While the valve is closed the icon is an orange block sign; after the command the cards are reloaded |
| **Pipe check** | Confirmation, then starts the pipe check – only with the valve closed *(see note below)* |
| **Snooze** | Duration (1–240 min) and **Start**; while snooze is active: **Stop** |
| **Water limit** | Withdrawal amount (0–2000 l) and **Save** |
| **Sprinkler mode** | Start and stop (hour + minute), days (Mon–Sun, four per row) and **Save** – all values in one API call |

> **Note on pressure measurement:** The pipe check (Leitungscheck) is performed automatically by the device – typically overnight when no water is flowing. Starting it sends the `measure_now` command, which the device will only execute when the **valve is closed** and no water is flowing. The results are always shown in the `pressureMeasurement.*` states regardless of whether the test was triggered manually or automatically.

> **Note on sprinkler settings (scripts):** Changes to individual sprinkler states (times, days) are acknowledged locally but **not** sent to the API immediately. Set `controls.sprinkler.save` to send all values in a single API call. This avoids triggering 7+ API calls when toggling weekdays one by one. The dialog of the card does this in one step.

> **Note on withdrawal amount limit and sprinkler settings:** These values are taken from the dashboard data on every poll (no extra API call). If the dashboard carries no config, it is read via `/details` every 10th poll. Changes made in the Grohe app therefore usually show up in ioBroker on the next poll. While `controls.sprinkler.pending` is `true` (unsaved changes), the sprinkler fields are **not** overwritten by the API.

**Grohe Blue Home / Professional:**

| Icon | Dialog |
|---|---|
| **Dispense** | Type (Still / Medium / Carbonated), amount (50–2000 ml) and **Dispense** |
| **Reset CO₂** | Confirmation – only after putting in a new CO₂ bottle |
| **Reset filter** | Confirmation – only after putting in a new filter |

---

## Web component

The adapter brings the web component **Grohe appliance** (`<iob-grohe-device-card>`, [ioBroker web-components](https://github.com/ioBroker/web-components)).
Hosts such as devices, vis-2 or admin offer it in their palette; it looks like the small Device Manager card.

| Part | Content |
|---|---|
| Header | appliance icon, name, type; status icons: connection / WiFi quality, battery (Sense), valve closed (Sense Guard), update available. Red when offline |
| ⓘ button | dialog with information the card does not show, points in bold, details (category and time of the notification) small: appliance ID, type, online, WiFi quality, update, last measurement, latest notification with category and time; Sense Guard: average daily / monthly consumption, last withdrawal, pressure measurement (time, drop, leakage), snooze duration; Blue: maintenance (filter in the app, last cleaning / CO₂ / filter replacement, counters) and operation (operating and pump times, tap cycles, water running times, idle time, power cuts). The points are laid out in two columns (narrow: one). The states are read once when the dialog opens; rows without a value are left out. Works while the appliance is offline |
| Values | the values of the Device Manager tile as small rows (Sense: temperature, humidity – the battery is shown by its status icon; Sense Guard: valve, water temperature, flow rate, pressure, daily / total consumption, pressure drop; Blue: CO₂ and filter in % and liters) |
| Icons (Sense Guard) | one icon per function, each with a small dialog with a coloured bar per part, as in the Device Manager: valve (open / close after a question; an orange block sign while the valve is closed), pipe check (only while the valve is closed), snooze (**Start** with duration / **Stop**), water limit, sprinkler mode (start, stop, days four per row; saved in one call) |
| Icons (Blue) | dispense (type and amount 50–2000 ml), reset CO₂ / filter after a question |

| Setting | Meaning |
|---|---|
| Instance | adapter instance (empty: `grohe-smarthome.0`) |
| Appliance | appliance of the instance (empty: the first one); the list comes from the adapter (`sendTo` command `getDevices`) |

Commands go through the same `controls.*` states as the Device Manager, so the adapter handles them as usual:
values first (e.g. `controls.snooze.duration`, `controls.tapType`, `controls.tapAmount`), the trigger last. The card
sends no extra requests to the Grohe cloud and does not change the polling strategy. While an appliance is offline
the icons are disabled; in the editor of a host the card writes nothing.

| Host | Note |
|---|---|
| devices (≥ 4.3) | edit mode → "Add widget" → "Grohe Smarthome" → "Grohe appliance"; the 2×2 size fits best. After an update, upload the adapter files again (`iobroker upload grohe-smarthome`) and reload the page |
| Aura | set **Click on the component** to **Component** in the widget settings, otherwise Aura keeps the clicks |

Source: `src-webcomponents/`; `npm run build` bundles it into `admin/webcomponents/device-card.js` (the built file is committed).
`common.webComponents` in `io-package.json` lists the plain manifest path, because devices 4.4 ignores the object short form.

---

## MCP and agent help

The adapter answers the message `help` (`common.supportedMessages.help`). Agents such as
[pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent#commands-to-other-adapters) read it with their tool
`adapter_help` and learn which states of the appliances they can read and write, how the controls work (values first,
trigger last) and what to be careful with (valve, dispensing, rate limits). The command only reads.

```javascript
sendTo('grohe-smarthome.0', 'help', {}, response => log(response.help));
```

The answer contains the text `help` and the list `commands` (`help`, `getHealth`, `getStateUsages` and `getDevices`,
all with `write: false`). The appliances are controlled through their writable `controls.*` states with `ack: false`.

## System health of admin

The adapter answers the message `getHealth` (`common.supportedMessages.health`). Admin asks it during its deep check and
shows the findings on the page "System health" (Mio); an error is also reported as an ioBroker notification. The answer
only contains what admin cannot see itself and is built from what the adapter already knows, without a request to
Grohe. A lost cloud connection (`info.connection`) and offline appliances (`status.online`) are reported by admin.

| Check | Severity | Area | When |
|---|---|---|---|
| `credentialsMissing` | error | configuration | Neither email / password nor a saved refresh token: the adapter reads nothing |
| `loginRejected` | error | operation | Grohe rejects the email address or the password |
| `rateLimited` | warning | operation | The last poll failed with HTTP 403 / 429; the adapter polls less often (see [backoff](#exponential-backoff)) |
| `rawStatesStopped` | warning | configuration | The raw states mode stopped polling after 3 polls |
| `updateAvailable` | note | devices | An appliance reports a firmware update (one finding per appliance) |

A finding disappears as soon as the condition is over, e.g. after the next successful poll.

```javascript
sendTo('grohe-smarthome.0', 'getHealth', { lang: 'en' }, findings => log(JSON.stringify(findings)));
```

## Where states are used

The adapter answers the message `getStateUsages` (`common.supportedMessages.stateUsages`). Admin shows the answer in the
objects tab ("Used in", warning before deleting). The only foreign state of the settings is the `message` state of
the Synology Chat instance that the notifications are written to (`<instance>.<channel>.message`, access `write`). While
the notifications are switched off, the usage is marked inactive.

While the instance does not run, js-controller (8.0.1 or newer) answers the same from the settings with the collector
`lib/stateUsagesCollector.js` (`common.stateUsagesCollector`).

---

## ioBroker State Structure

Devices are created under the adapter namespace:

```
grohe-smarthome.0.<applianceId>.*
```

### States common to all devices

```
<applianceId>.status.online                 boolean
<applianceId>.status.unreachable            boolean (inverse of online)
<applianceId>.status.updateAvailable        boolean
<applianceId>.status.wifiQuality            number (if available)

<applianceId>.notifications.latestMessage       string
<applianceId>.notifications.latestTimestamp     string (date)
<applianceId>.notifications.latestCategory      number
<applianceId>.notifications.latestCategoryName  string
<applianceId>.notifications.latestType          number
```

Grohe notification categories: `0` Advertisement · `10` Information · `20` Warning · `30` Alarm · `40` WebURL

---

## Grohe Sense (type 101)

### Measurements

```
<applianceId>.temperature           °C
<applianceId>.humidity              %
<applianceId>.battery               %
<applianceId>.lastMeasurement       date string
```

---

## Grohe Sense Guard (type 103)

### Measurements

```
<applianceId>.temperature           °C    water temperature
<applianceId>.flowRate              l/min
<applianceId>.pressure              bar
<applianceId>.lastMeasurement       date string
<applianceId>.valveOpen             boolean (indicator – read only)
```

### Consumption channel

```
<applianceId>.consumption.daily                  l
<applianceId>.consumption.averageDaily           l
<applianceId>.consumption.averageMonthly         l
<applianceId>.consumption.totalWaterConsumption  l   (calculated, see note)
<applianceId>.consumption.totalWaterConsumptionSync  (internal sync data, JSON)
<applianceId>.consumption.lastWaterConsumption   l
<applianceId>.consumption.lastMaxFlowRate        l/min
```

> **`totalWaterConsumption`:** The Grohe dashboard API does not provide a reliable total. The adapter calculates it from `/data/aggregated`:
>
> - The history since the installation date is fetched **only once**, in calendar-year chunks (a timeout only costs one chunk; the next attempt continues from there). The result is stored in `totalWaterConsumptionSync` and survives adapter restarts.
> - After that, only the current and the previous month are fetched, **once per day** (late uploads from the device are picked up this way).
> - Every 5th poll the current day's consumption is added on top.
> - If a request fails, the state keeps its last value – it is never set to 0.
>
> The first calculation after installing or updating the adapter can take a few polls for older devices. To recalculate the total from scratch, delete `totalWaterConsumptionSync`.

### Pressure measurement channel

Updated every 10th poll. Only present if the API provides data (may be missing initially).

```
<applianceId>.pressureMeasurement.dropOfPressure   bar
<applianceId>.pressureMeasurement.isLeakage        boolean
<applianceId>.pressureMeasurement.leakageLevel     string
<applianceId>.pressureMeasurement.startTime        date string
```

> The pipe check runs automatically (typically overnight). The `startPressureMeasurement` button can trigger it manually, but the **valve must be closed** and no water may be flowing for the device to accept and execute the command. The notification `20_333` (Pipe check completed) is sent when the test finishes.

### Controls

Controls are available as function icons on the Device Manager card and as writable ioBroker states.

**Valve:**

```
<applianceId>.controls.valveOpen       boolean button – opens the valve
<applianceId>.controls.valveClose      boolean button – closes the valve
```

**Pressure measurement:**

```
<applianceId>.controls.startPressureMeasurement   boolean button
```

> Valve must be closed before triggering. The device executes the check automatically when conditions are met.

**Snooze** – temporarily silences alarms:

```
<applianceId>.controls.snooze.active     boolean (read-only) – snooze currently active
<applianceId>.controls.snooze.duration   number  1–240 min
<applianceId>.controls.snooze.start      boolean button – activates snooze for the set duration
<applianceId>.controls.snooze.stop       boolean button – deactivates snooze immediately
```

The `active` state is read from the Grohe API every 3rd poll and updated immediately after start/stop actions.

**Water limits:**

```
<applianceId>.controls.withdrawalAmountLimit   number  0–2000 l
```

A changed value is sent to the Grohe API after **3 seconds** without further changes (only the last value counts, e.g. while typing). The state takes the value from the API response. The value is refreshed from the dashboard data on every poll. A value that was just written is not overwritten by older values from the API for up to 15 minutes (also applies to the sprinkler settings), until Grohe confirms the new value.

**Sprinkler mode** – watering/irrigation schedule:

```
<applianceId>.controls.sprinkler.startHour      number  0–23 h
<applianceId>.controls.sprinkler.startMinute    number  0–59 min
<applianceId>.controls.sprinkler.stopHour       number  0–23 h
<applianceId>.controls.sprinkler.stopMinute     number  0–59 min

<applianceId>.controls.sprinkler.activeMonday     boolean switch
<applianceId>.controls.sprinkler.activeTuesday    boolean switch
<applianceId>.controls.sprinkler.activeWednesday  boolean switch
<applianceId>.controls.sprinkler.activeThursday   boolean switch
<applianceId>.controls.sprinkler.activeFriday     boolean switch
<applianceId>.controls.sprinkler.activeSaturday   boolean switch
<applianceId>.controls.sprinkler.activeSunday     boolean switch

<applianceId>.controls.sprinkler.save     boolean button – sends all sprinkler values to the API
<applianceId>.controls.sprinkler.pending  boolean indicator (read-only) – true = unsaved changes
```

> Start and stop times are stored as separate hour (0–23) and minute (0–59) states. The adapter combines them into minutes-from-midnight internally when sending to the API. Changes to individual fields are acknowledged locally but **not** sent to the API until **Save** is pressed.

The sprinkler schedule is refreshed from the dashboard data on every poll – except while `pending` is `true`. After saving, the states are set from the API response and `pending` is reset. On adapter start the device config always wins.

---

## Grohe Blue Home / Professional (type 104 / 105)

### Measurements

```
<applianceId>.remainingCo2              %
<applianceId>.remainingFilter           %
<applianceId>.remainingFilterApp        %
<applianceId>.remainingCo2Liters        l
<applianceId>.remainingFilterLiters     l

<applianceId>.cyclesCarbonated
<applianceId>.cyclesStill

<applianceId>.operatingTime             min
<applianceId>.pumpRunningTime           min
<applianceId>.maxIdleTime               min
<applianceId>.timeSinceRestart          min

<applianceId>.waterRunningCarbonated    min
<applianceId>.waterRunningMedium        min
<applianceId>.waterRunningStill         min

<applianceId>.dateCleaning              date string
<applianceId>.dateCo2Replacement        date string
<applianceId>.dateFilterReplacement     date string
<applianceId>.lastMeasurement           date string

<applianceId>.cleaningCount
<applianceId>.filterChangeCount
<applianceId>.powerCutCount
<applianceId>.pumpCount
```

> **Measurement freshness:** Grohe Blue devices do **not** push measurements automatically. The adapter sends a `get_current_measurement` command every 3rd poll cycle. A background verify loop then re-polls `/details` every 10 s (up to 3 attempts / 30 s total) until a fresh timestamp appears. After adapter start it may take 1–2 poll cycles before current values are shown.

> **`remainingFilter` vs. `remainingFilterApp`:** The Grohe app does not show the raw, consumption-based API value (`remainingFilter`) for the filter. It additionally caps it based on a fixed 360-day lifetime since the last filter change (`dateFilterReplacement`), so users are prompted to replace the filter after roughly a year regardless of actual usage. `remainingFilterApp` mirrors this behavior (minimum of the consumption-based and time-based value) and matches what the Grohe app displays.

### Controls

```
<applianceId>.controls.tapType        number  1 = still · 2 = medium · 3 = carbonated
<applianceId>.controls.tapAmount      number  ml, 50–2000 in steps of 50
<applianceId>.controls.dispenseTrigger  boolean button

<applianceId>.controls.resetCo2       boolean button
<applianceId>.controls.resetFilter    boolean button
```

Setting `dispenseTrigger` to `true` reads `tapType` and `tapAmount`, executes the dispense, then resets `dispenseTrigger` to `false`. `tapType` and `tapAmount` keep their values for the next dispense.

---

## Polling Strategy

To minimize API calls and avoid rate-limiting (HTTP 403), different endpoints are polled at different frequencies:

| Endpoint | Frequency | Devices | Notes |
|---|---|---|---|
| `/dashboard` | every poll | All | Core sensor data |
| `/status` | every 5th poll | All | Online / WiFi / update status changes slowly |
| `/command` (read) | every 3rd poll | Sense Guard | Valve state; also read back immediately after commands |
| `/snooze` (read) | every 3rd poll | Sense Guard | Snooze status; HTTP 404 = no active snooze |
| `/command` (`get_current_measurement`) | every 3rd poll | Blue | Triggers fresh measurement on device |
| `/details` (verify) | up to 3× after refresh | Blue | Background poll for fresh data (10 s intervals, max 30 s) |
| `/details` (config) | every 10th poll | Sense Guard | Only if the dashboard has no `config`; sprinkler schedule, withdrawal limit |
| `/data/aggregated` (today) | every 5th poll | Sense Guard | Today's consumption for `totalWaterConsumption` |
| `/data/aggregated` (history) | once | Sense Guard | Complete history in calendar-year chunks, stored in `totalWaterConsumptionSync` |
| `/data/aggregated` (recent months) | once per day | Sense Guard | Current and previous month for `totalWaterConsumption` |
| `/pressuremeasurement` | every 10th poll | Sense Guard | Only changes after a pipe check |

> **Tip:** If HTTP 403 errors occur, increase the poll interval. The Grohe cloud API has rate limits.

### Exponential backoff

On polling errors the adapter automatically increases the interval:

1. Each consecutive failure **doubles** the interval (300 → 600 → 1200 → 2400 → 3600 s).
2. Maximum: **1 hour**.
3. After reaching 1 hour: pauses until **12:00** noon, or if already past noon until **00:00** midnight.
4. After a **successful** poll the interval resets to the configured value.

---

## Authentication

On startup:

1. The saved refresh token is read from `auth.refreshToken`.
2. If available, the adapter refreshes tokens automatically.
3. If the refresh token is rejected or no token exists, a full login is performed with email / password.
4. The new refresh token is stored **encrypted** (`enc:<...>`) in `auth.refreshToken`.

If login fails on startup (e.g. no network yet, Grohe temporarily denying requests), the adapter does **not** stop: it retries with the regular [exponential backoff](#exponential-backoff).

Unencrypted tokens from older versions are migrated automatically to encrypted storage.

During runtime:

- On **HTTP 401** (or an expired access token), the tokens are refreshed and the request is retried once.
- If Grohe rejects the refresh token itself, the adapter **logs in again** with email / password – no restart needed.
- Network errors, HTTP 429 and server errors (5xx) during the refresh do not trigger a new login; the next poll tries again.
- Renewed refresh tokens are stored in `auth.refreshToken`.

---

## Fallback Discovery

If `/dashboard` returns HTTP 404 (some older accounts), the adapter switches to fallback discovery:

1. Extracts the user ID from the JWT access token.
2. Calls `/users/{userId}` to get locations.
3. Fetches `/rooms` → `/appliances` + `/details` + `/notifications` per device.

Fallback mode is detected once on startup and maintained for the lifetime of the instance.

---

## Error Handling

| Situation | Behaviour |
|---|---|
| Polling failure | `info.connection` → `false`; exponential backoff |
| Login fails on startup | Retried with exponential backoff |
| HTTP 401 | Token refreshed, request retried once; if the refresh token is rejected, new login with email / password |
| HTTP 403 | Warning logged; suggests checking Grohe account / app |
| HTTP 404 on `/pressuremeasurement` | Debug log only (no measurement data yet is normal) |
| HTTP 404 on `/dashboard` | Switches to fallback discovery |
| HTTP 408 on a valve command | The appliance did not confirm in time. The adapter reads the valve state back: if it shows the requested state, only a warning is logged and the command counts as done; otherwise an error is logged and, with category 2, a warning notification is sent. The button is reset in both cases |
| Failed command (HTTP 408, 403/429, 5xx, timeout) | Logged with an explanation and what to do instead of the raw `Request failed with status code …` |
| No connection behind a proxy | Node.js `fetch` uses `HTTPS_PROXY` only together with `NODE_USE_ENV_PROXY=1` (Node.js 22.21+ / 24+), e.g. in the environment of the ioBroker service; otherwise requests go out directly |

---

## Module Overview

| File | Purpose |
|---|---|
| `main.js` | Adapter core: polling, state management, command handling, Device Manager messages |
| `lib/device-manager.js` | Device Manager integration: cards, detail view, per-device templates |
| `lib/dm-actions.js` | Functions of the Device Manager cards: one icon and dialog per function |
| `lib/web-components.js` | Backend of the web component: appliance list for its settings (`getDevices`) |
| `lib/help.js` | Answer to the message `help` for agents (MCP, pi-agent `adapter_help`) |
| `lib/health.js` | Answer to the message `getHealth` for the system health of admin |
| `lib/stateUsages.js`, `lib/stateUsagesCollector.js` | Answer to the message `getStateUsages` (running instance and collector) |
| `src-webcomponents/` | Web component source (browser ESM); bundled into `admin/webcomponents/` by `npm run build` |
| `admin/webcomponents/` | Web component manifest (hand-written), icon and built module |
| `lib/groheClient.js` | Grohe API client: authenticated requests, token renewal / re-login on 401 |
| `lib/waterConsumptionTracker.js` | Persistent total water consumption of the Sense Guard |
| `lib/auth.js` | OAuth / Keycloak login and token refresh |
| `lib/httpClient.js` | Small HTTP client on the built-in `fetch` of Node.js |
| `lib/notificationManager.js` | Dispatches push notifications to configured providers |
| `lib/systemNotification.js` | Raises the notifications of the ioBroker notification system |
| `lib/commandError.js` | Explains failed commands (e.g. HTTP 408) and decides whether a valve command worked after a timeout |
| `lib/notificationMessages.js` | Localized message templates and Grohe notification type texts (11 languages) |
| `lib/apiDump.js` | Full API structure dump for diagnostics (triggered by Raw states option) |