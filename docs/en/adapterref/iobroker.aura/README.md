# ioBroker.aura

<img src="https://raw.githubusercontent.com/hdering/ioBroker.aura/main/admin/aura.png" width="80" align="right" alt="Aura logo">

[![Number of installations](https://iobroker.live/badges/aura-installed.svg)](https://www.iobroker.net/#en/adapters)
[![Stable version](https://iobroker.live/badges/aura-stable.svg)](https://www.iobroker.net/#en/adapters)
[![NPM version](https://img.shields.io/npm/v/iobroker.aura.svg)](https://www.npmjs.com/package/iobroker.aura)

**Aura** is a modern, touch-friendly visualization dashboard for [ioBroker](https://www.iobroker.net/).
Build dashboards in the browser with a drag-and-drop editor - no code, no separate VIS project -
and use them on wall tablets, phones and desktops.

![Aura dashboard: clock, weather, calendar, history, status overview, waste collection](https://raw.githubusercontent.com/hdering/ioBroker.aura/main/docs/public/readme/overview-dark.png)

|   |   |
|---|---|
| 📖 **[Documentation](https://hdering.github.io/ioBroker.aura/)** | All widgets, settings and how-tos with screenshots (German) |
| 🚀 **[First steps](https://hdering.github.io/ioBroker.aura/start/)** | Set up your first dashboard in the right order |
| 🧩 **[Widgets](https://hdering.github.io/ioBroker.aura/widgets/)** | Lights, shutters, thermostats, charts, cameras, lists, status overview and more |
| 💬 **[Forum (help & questions)](https://forum.iobroker.net/topic/84910/test-adapter-aura)** | Questions, tips and feedback in the ioBroker forum |
| 🐞 **[Bugs & feature requests](https://github.com/hdering/ioBroker.aura/issues)** | Report on GitHub |

**Highlights:** drag-and-drop grid editor · themes with light and dark mode · own
layouts for tablet and phone · charts from history adapters · device cards and popups · PIN
protection · screensaver · home screen app · AI access via a built-in MCP server.

![Aura energy tab: evcc energy flow, PV yield per day, production and consumption](https://raw.githubusercontent.com/hdering/ioBroker.aura/main/docs/public/readme/energy-dark.png)

> ⚠️ **Version 1.7.0 and newer (Latest repository): port 8095 is deprecated.** Aura now runs inside
> the web adapter at `http://<iobroker-ip>:<web-port>/aura/` (usually port 8082). Existing
> installations keep port 8095 for now - switch to the web adapter with the
> [moving guide](https://hdering.github.io/ioBroker.aura/anleitungen/umzug-web-adapter) (German).
> **Stable 1.0.x is not affected** and still opens at `http://<iobroker-ip>:8095/`.

---

## Installation

### Step 1 – Install adapter

Install Aura via ioBroker Admin:

1. Open ioBroker Admin
2. Go to **Adapters**
3. Search for **Aura** and install it

### Step 2 – Create instance

After installation, create a new **Aura** instance (if not done automatically).

### Step 3 – Choose the web instance

Aura is served by the **web adapter** (`iobroker.web`, 8.0.0 or newer, installed along with Aura) under
`/aura/`. Open the **Aura** instance settings:

| Setting | Default | Meaning |
|---------|---------|---------|
| **Web instance (/aura/)** | picked automatically on a new installation | The `iobroker.web` instance Aura runs in. Its port, HTTPS, certificate and login apply to Aura. For the Visu App and remote access through ioBroker.pro choose the instance set in `cloud.0` (usually `web.0`) |

One web instance serves one Aura instance. A second Aura instance needs a web instance of its own
(e.g. `web.1` on another port).

> **Coming from port 8095?** Existing installations keep their own port until **Own port (deprecated)**
> is switched off; the old port then forwards every device to `/aura/` and takes its settings along.
> Checklist (kiosks, bookmarks, home screen app, reverse proxy, MCP):
> [Moving to the web adapter](https://hdering.github.io/ioBroker.aura/anleitungen/umzug-web-adapter) (German).

**If anything does not work — a blank dashboard, widgets with a load error, images that stay
empty — press *Check backend* in the instance settings first.** It tests the instance, the
socket connection and the file delivery live and says in plain words what is wrong; the report
is meant to be pasted into a forum post or a GitHub issue. Aura runs the same check at every
start and writes the result to the log and to `aura.0.info.backendCheck`.

### Step 4 – Open dashboard

The dashboard is available at (port and protocol of the chosen web instance):

```
http://<iobroker-ip>:8082/aura/
```

The admin interface at:

```
http://<iobroker-ip>:8082/aura/#/admin
```

---

## HTTPS / Reverse Proxy

HTTPS comes from the web instance: enable **Secure (HTTPS)** there and choose the certificates. Aura is
then served as `https://<iobroker-ip>:8082/aura/`.

> The default self-signed certificate triggers a browser warning. For a clean setup use proper
> certificates (e.g. Let's Encrypt) or put the web instance behind a reverse proxy.

### Reverse proxy

Point a reverse proxy (e.g. **nginx**, **Nginx Proxy Manager**, **Caddy**) with a valid TLS
certificate at the **web instance** and forward the **whole host**, not only `/aura/`, with
WebSockets. The frontend under `/aura/` also uses the top level of the domain: the web instance's
socket on `/` (`wss://<host>/?sid=…`), `/socket.io/socket.io.js`, and `/adapter/…` and `/lib/…`
for web components. A plain `location /aura/` on a shared domain gives a page without live values -
use a (sub)domain of its own for the web instance instead.

#### Nginx Proxy Manager – example configuration

| Field | Value |
|-------|-------|
| Forward Scheme | `http` (or `https` if the web instance runs HTTPS) |
| Forward Hostname / IP | `<iobroker-ip>` |
| Forward Port | `8082` (port of the web instance) |
| Websockets Support | enabled |
| Cache Assets | off (recommended) |

Optional redirect from `/` to `/aura/` (tab **Advanced**):

```nginx
if ($request_uri = "/") {
    return 302 /aura/;
}
```

> **Not** `location = / { return 302 /aura/; }` - `location` only looks at the path, so it also
> catches the WebSocket `/?sid=…` (302 instead of 101) and the dashboard gets no values.
> `$request_uri` includes the query string, so `/?sid=…` passes.

Then open `https://your-domain.com/aura/`. Examples for plain nginx and Caddy, checks with `curl`
and a troubleshooting table: [Reverse proxy](https://hdering.github.io/ioBroker.aura/anleitungen/reverse-proxy) (German).

> **Moving from port 8095:** point the proxy at the web instance **before** switching the own port
> off. Behind a proxy the old port cannot forward (it would send devices to `<host>:8082`); it shows
> what to change instead.

---

## Messages for scripts and AI agents

`sendTo('aura.0', 'help', {})` answers with a description of the messages (`notify`, scenes, `staggeredWrite`, …) and the command states of Aura for AI agents (e.g. pi-agent) and script authors; the answer lists all commands with `write` (whether a command changes something).

---

## Bugs & Feature Requests

Please report directly as a GitHub issue:

**[github.com/hdering/ioBroker.aura/issues](https://github.com/hdering/ioBroker.aura/issues)**

---

## Versioning

Aura uses a simple scheme so you can tell stable releases from test builds at a glance:

| Version | Meaning |
|---------|---------|
| `0.10.2-next1`, `0.10.2-next2`, … | **Test builds** for the upcoming `0.10.2` release. Pre-releases, published for testing only. |
| `0.10.1` in the **Latest** repo | A published release in ioBroker's *Latest* repository. Available to everyone, but still on probation — not yet promoted to *Stable*. |
| `0.10.1` in the **Stable** repo | The same version after it has proven itself error-free in the field. This is the truly stable build. |

- A **`-nextN` suffix** marks a pre-release. The number counts the test builds leading up to the next plain version (`next1`, `next2`, …). Pre-releases are **not** offered automatically in ioBroker; you only get them if you explicitly install that version.
- A **plain number** (`0.10.1`, `0.10.2`, …) is first published to ioBroker's **Latest** repository. This makes it generally available, but *Latest* is the proving ground — one step before truly stable.
- Once a *Latest* release has run long enough with no errors reported, the **same version** is promoted to the **Stable** repository. Only then is it considered fully stable.

So the path of any release is: `-nextN` test build → **Latest** (published, on probation) → **Stable** (promoted once confirmed error-free).

---

## Changelog

_Older releases: see CHANGELOG_OLD.md._

### 1.28.3 (2026-12-27)
- 🐛 **Bug fix:** Install as app - Aura can also be installed as an app when the web adapter requires a login; the browser got the login page instead of the app manifest ([#1140](https://github.com/hdering/ioBroker.aura/issues/1140))
- 🌟 **New feature:** Tab bar and section menu bar - "Hide scroll bar" now also works on tablets, not only on phones ([#440](https://github.com/hdering/ioBroker.aura/issues/440))
- 🌟 **New feature:** Page assistant - new template "Rooms": one page per room from the rooms and functions in ioBroker, with a status band (temperature, humidity, windows, lights, motion, faults), lists for lights and shutters, thermostat, climate history and media player; the pages fill the screen from a 1280 x 800 tablet upwards and use two columns below that ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Page assistant - no longer marked as beta ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Page assistant - pages made with it can be updated when their template gets a newer version: the assistant lists them, builds them again with your datapoints and shows the old and the new page; pages you edited are only replaced if you say so, otherwise the new page becomes a tab of its own, and a version can be skipped. Works for pages created from this version on ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Weather - layout "Effects": the sky is brighter by day, above all in sunshine; night, fog and thunderstorm keep their dark sky

### 1.28.2 (2026-12-27)
- 🌟 **New feature:** Energy flow - nodes can hang behind another node ("Connected to"), e.g. appliances behind a sub-distribution or PV strings behind an inverter; a node without its own datapoint shows their sum, one with a datapoint can show the rest
- 🌟 **New feature:** Weather - new layout "Effects": an animated sky behind the widget that follows the current weather (rain, snow, sunshine, clouds, fog, thunderstorm, moon and stars at night); can be frozen for slow tablets and is also available behind the custom layout
- 🐛 **Bug fix:** Weather - a newly added widget no longer starts with a scrollbar: it is added larger, and the content shrinks to fit its tile
- 🐛 **Bug fix:** Weather - freezing rain, snow showers, snow grains and thunderstorms with hail are named instead of shown as "unknown"
- 🌟 **New feature:** Timer - each value to choose from per event can be opened to set an own value for every target datapoint, e.g. "Dimmed" = switch `true` + brightness `10` and "Bright" = `true` + `60` ([#1135](https://github.com/hdering/ioBroker.aura/issues/1135))
- 🐛 **Bug fix:** Popups - a fullscreen popup fills the screen on older tablets too (browser or WebView before version 108); it shrank to a narrow bar without content ([#1139](https://github.com/hdering/ioBroker.aura/issues/1139))
- 🌟 **New feature:** Popups - the close X can be hidden per click action or popup trigger, e.g. for a slideshow as screensaver ([#1139](https://github.com/hdering/ioBroker.aura/issues/1139))
- 🌟 **New feature:** Page assistant - in the Weather template the outlook in the middle uses the new layout "Effects": current weather and forecast on an animated sky ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))

### 1.28.1 (2026-12-27)
- 🌟 **New feature:** Timer - a period that follows its condition can be set to "Do not switch back": it then switches every time the condition becomes true, e.g. a forgotten light goes off whenever there was no motion for 2 minutes ([#1134](https://github.com/hdering/ioBroker.aura/issues/1134))
- 🐛 **Bug fix:** Timer - editing an event while it had switched the light on no longer leaves the light on ([#1134](https://github.com/hdering/ioBroker.aura/issues/1134))
- 🌟 **New feature:** Energy flow - every node and the house can have their own click action (open a popup, jump to a tab, open a link …)
- 🐛 **Bug fix:** Panels - slides with an embedded page (iFrame, HTML, camera, eCharts preset) can be swiped away on touch devices, using a narrow strip on the left and right edge ([#288](https://github.com/hdering/ioBroker.aura/issues/288))
- 🌟 **New feature:** Panels - return to a chosen panel after an adjustable time without interaction ([#288](https://github.com/hdering/ioBroker.aura/issues/288))
- 🌟 **New feature:** evcc - the charge level of the battery and the vehicles can be shown with up to 2 decimals, in every layout ([#1138](https://github.com/hdering/ioBroker.aura/issues/1138))

### 1.28.0 (2026-12-26)
- 🌟 **New feature:** Access protection - sections, tabs and widgets can be limited to ioBroker users and groups, kept server-side; choose "PIN only" (as before), "ioBroker users only" or "Both" on the page or in the start assistant. Needs AURA behind the web instance (`/aura/`) with authentication; the web instance has to restart once after the update ([#1091](https://github.com/hdering/ioBroker.aura/issues/1091))
- 🌟 **New feature:** Access protection - per user or group a start layout and read-only, an overview of everything restricted, locked items optionally shown with a padlock ([#1091](https://github.com/hdering/ioBroker.aura/issues/1091))
- 🌟 **New feature:** Access protection - trusted devices, ioBroker users and groups can be exempt from a named PIN; the alarm keypad always asks ([#1100](https://github.com/hdering/ioBroker.aura/issues/1100))
- 🌟 **New feature:** Timer - own "When on" / "When off" values per target datapoint, conditions "Unchanged for" / "Changed within", height that fits the content and a confirmation before deleting an event (, , ) ([#1132](https://github.com/hdering/ioBroker.aura/issues/1132), [#1134](https://github.com/hdering/ioBroker.aura/issues/1134), [#1135](https://github.com/hdering/ioBroker.aura/issues/1135))
- 🌟 **New feature:** Device assistant - more readings to tick: current, voltage, frequency, battery level and voltage, further virtual channels of Homematic IP relays ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🐛 **Bug fix:** Backup - the regular ioBroker backup (BackItUp) now includes PINs and protected content; older backups lack them, so create a new one after the update. On Windows hosts copy the folder `iobroker-data/aura.0` by hand
- 🐛 **Bug fix:** AURA behind the web instance with "Basic authentication" no longer stays offline without widgets
- 🐛 **Bug fix:** Client ID - `?client=` is now also accepted in links to a layout, section or tab ([#1136](https://github.com/hdering/ioBroker.aura/issues/1136))
- 🐛 **Bug fix:** Popups fit into the dialog on small screens; Advanced chart - no more numbers between the value texts of an axis ([#1137](https://github.com/hdering/ioBroker.aura/issues/1137))
- 🐛 **Bug fix:** Status overview - deleted widgets stop watching their batteries; Admin overview - list conditions are no longer reported as missing datapoints ([#1131](https://github.com/hdering/ioBroker.aura/issues/1131), [#1133](https://github.com/hdering/ioBroker.aura/issues/1133))
- 🐛 **Bug fix:** Smaller fixes for the first start in a new browser, Weather custom layouts, the timer dialog and the card layout of the status overview
- All 26 changes: https://github.com/hdering/ioBroker.aura/releases/tag/v1.28.0

### 1.27.4 (2026-12-23)
- 🌟 **New feature:** Chart - "Total" with a calendar period sums the logged values per day, week, month or year, so a datapoint that stores finished daily values (e.g. the day's yield written at 23:59) shows correct monthly and yearly bars
- 🌟 **New feature:** Energy flow - own colour per node, used while power flows; the grid gets one for import and one for feed-in
- 🌟 **New feature:** Energy flow - the standard layout is now called "Power flow"; new layout "Water flow" draws the nodes as pipes with flowing water, flow rates in l/min, l/h or m³/h, a cistern level fills its circle

### 1.27.3 (2026-12-23)
- 🐛 **Bug fix:** Amortisation - copying a tile together with the tiles that read its settings now links the copies to the copied tile instead of the original
- 🌟 **New feature:** Status overview - the widget settings now point out datapoints shown twice (as an alias and as the adapter's original), with one click to hide either side ([#1120](https://github.com/hdering/ioBroker.aura/issues/1120))
- 🐛 **Bug fix:** Widget settings - widgets with a text size of their own (calendar, JSON table, history table, adapter logs, adapter status, weather, feed ticker) no longer show a second "Font size (px)" that did the same; the mirror no longer offers one, it takes the size of the widget it shows ([#1130](https://github.com/hdering/ioBroker.aura/issues/1130))
- 🐛 **Bug fix:** Payback - widget settings no longer show the electricity price as missing when it comes from a datapoint ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))

### 1.27.2 (2026-12-22)
- 🐛 **Bug fix:** Settings - widgets with their own "Look" section no longer show it twice; the text size field now sits at the end of that section ([#1128](https://github.com/hdering/ioBroker.aura/issues/1128))

### 1.27.1 (2026-12-22)
- 🐛 **Bug fix:** Popups - the auto-close time no longer starts over whenever the widget that opened the popup gets a new value, so a popup of a frequently updated widget now closes on time
- 🐛 **Bug fix:** Dynamic list - with "Remove entries no longer found" the last entry is now removed as well once nothing matches any more; it used to stay in the list as a row with raw placeholders
- 🌟 **New feature:** eCharts - a chart on a hidden tab or section no longer keeps running in the background: its frame is unloaded and the chart reloads when you return; the new option "Keep alive (no reload)" keeps it loaded as before
- 🐛 **Bug fix:** Page assistant - the cameras template now finds eufy cameras of the eusec adapter (live stream, wake-up, battery) and the cameras configured in the cameras adapter; it used to find no camera at all ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Status overview - layout "Columns": the per-category counts ("5 lights on", "2 open") and the "All off" button (new header item kind "Button") are now ordinary header items you can move, restyle or delete in the header editor; they are added once when you choose the layout. The other layouts can show the counts as header items too
- 🌟 **New feature:** Status overview - layout "Columns": optional confirmation before switching lights off (single light and "All off"), like on other widgets
- 🐛 **Bug fix:** Status overview - layout "Columns" and "Big figure": the separate "Icon in front of the title" switch is gone; the icon follows the header settings (icon, size, on/off)
- 🐛 **Bug fix:** Header items - a widget whose header item only appears later (e.g. by a condition) no longer reloads its content when the item shows up
- 🌟 **New feature:** Header editor - the header items are now grouped by their place (row 1/2, left/centre/right) as compact cards that open for editing, with a colour per kind (datapoint, widget value, text, click action, button) that also marks them in the place overview; the arrows order the items within their place
- 🌟 **New feature:** Widgets - new setting "Text size (px)" in the "Look" section at the bottom of the widget settings: sets the normal text size of a single widget, all its other texts (title, values, rows) follow in proportion, on top of the layout's font size; controls keep their size
- 🌟 **New feature:** Payback - own font size in px for every element it shows (percentage, amount, total, date, detail rows, labels); the elements the current layout does not draw are greyed out, and in the dial layout the texts keep their size however large the widget is
- 🐛 **Bug fix:** Overview - timers created in the Schaltzentrale (automation widget) are no longer listed as orphaned datapoints, and "Clean up" no longer deletes their schedules ([#1127](https://github.com/hdering/ioBroker.aura/issues/1127))
- 🌟 **New feature:** Payback - in the editor the tile that holds the details is marked as "Data source for N tiles" and every tile reading from it says "Data from: …"; the whole set shares one frame colour (solid for the source, dashed for the others), and a tile whose source is gone is flagged

### 1.27.0 (2026-12-22)
- 🌟 **New feature:** Timer - daily period from a time or sun event to a time or sun event, e.g. sunset to sunrise; a period that follows its condition can keep the target on for an off delay (light on motion at night) ([#1117](https://github.com/hdering/ioBroker.aura/issues/1117))
- 🌟 **New feature:** Chart (advanced) - energy bars from a power value: with the consumption aggregation a series can read a datapoint in W and shows kWh per hour, day, week or month; works in formula series too, e.g. battery efficiency per month ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🐛 **Bug fix:** Automation hub - the dialogs of a timer or countdown edited in the hub (new event, special days, duration) opened behind the editor and could not be used ([#1118](https://github.com/hdering/ioBroker.aura/issues/1118))
- 🌟 **New feature:** Fill tab - new option "Keep edge margin": the widget keeps the margin the other tabs have around their widgets instead of running edge to edge up to the menu, adjustable in px; also in fullscreen popups ([#1119](https://github.com/hdering/ioBroker.aura/issues/1119))
- 🐛 **Bug fix:** Timer, countdown and announcement actions are now logged at debug level instead of info, so routine switching no longer fills the log
- 🐛 **Bug fix:** Batteries - X-Sense detectors (xsense adapter) are now recognised by their model, so their battery type is filled in automatically; each detector is its own device instead of all of them being grouped under the base station ([#1120](https://github.com/hdering/ioBroker.aura/issues/1120))
- 🌟 **New feature:** Map - a track from the history can now come from two separate datapoints for latitude and longitude (places, Life360, vehicle adapters), no helper script needed; values written within 2 s make one point, and a value that did not change keeps its last reading ([#1121](https://github.com/hdering/ioBroker.aura/issues/1121))
- 🌟 **New feature:** Energy flow (evcc) - works without evcc from any meter: with no house consumption datapoint the widget calculates it from PV, grid and battery minus the charging points, e.g. for a Shelly 3EM that only measures the grid ([#629](https://github.com/hdering/ioBroker.aura/issues/629))
- 🌟 **New feature:** Distribution chart (energiebilanz) - new entry option Sign: only the positive or only the negative part of a signed power value, so one grid or battery datapoint gives import and export or discharge and charge as separate segments
- 🌟 **New feature:** List - new option "Rows as boxes" for the standard layout: every row becomes a rounded box with its icon in a circle, and the boxes share the widget's height - a compact status panel like energy manager / optimiser / battery
- 🌟 **New feature:** Energy flow (evcc) - new layout "Flow with consumers": the house in the middle, PV, grid and battery around it, charging points and your own metered consumers below, with running dots and state-of-charge rings; the charging point cards below can be switched off. The "Flow only" layout stays as it was
- 🌟 **New feature:** New widget "Energy flow" - the house in the middle and any number of nodes around it (PV, grid, battery, consumers), each a power datapoint on a side of your choice, ordered by the list, with state-of-charge rings and optional daily values; works with any adapter and can take its nodes over from evcc (incl. charging points) or another detected energy adapter; the diagram can be placed at the top, centre or bottom of the tile and left, centre or right (or spread over the full width)
- 🌟 **New feature:** Status overview - new layout "Columns": compact rows side by side, one counter per category; tapping a light switches it off, "All off" switches off all of them
- 🌟 **New feature:** Status overview - new layout "Big figure": the number of hints as one large figure, e.g. for weak batteries
- 🌟 **New feature:** The evcc widget is now called "evcc - Charging & energy" in the widget catalog, so it no longer mixes up with the new "Energy flow" widget
- 🐛 **Bug fix:** Timer - times are now computed in a configurable time zone (instance settings "Time zone"); a server running in UTC (e.g. Docker) ended a range "until 23:00" at midnight local time. The event dialog warns when the adapter and the device use different time zones and adopts the device's zone with one click ([#1124](https://github.com/hdering/ioBroker.aura/issues/1124))
- 🌟 **New feature:** Control center - timer rows now show the last and the next switching with value and reason, plus the current state of the switched datapoint; every field (type icon, state, last/next switching, reason, place) can be switched on or off ([#1122](https://github.com/hdering/ioBroker.aura/issues/1122))
- 🐛 **Bug fix:** Timer - a range that follows its condition (e.g. sunset to sunrise) now takes effect at once when it is created, edited or switched on while it is running, instead of waiting for its next start ([#1122](https://github.com/hdering/ioBroker.aura/issues/1122))
- 🌟 **New feature:** Page assistant - new template "Energy flow" in the Energy group, laid out like the energy overview from the forum: on the left the power bar over current production/consumption and today's balance, the power curve below; on the right the energy flow around the house and - with evcc - a car card (picture, charge level, range) next to boxes for optimisation and home battery; it takes PV, grid, house and battery from any adapter (evcc, Shelly 3EM, inverter scripts), each asked only once ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Page assistant - every datapoint in step 2 now has a short line saying what it should be: a power value with its unit and signs (grid + import / - feed-in, battery + discharging / - charging), a meter reading that only counts up and what AURA computes from it, the kind of device or the adapter; templates can give their own text ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))

### 1.26.3 (2026-12-19)
- 🌟 **New feature:** Section menu - the sidebar width can now be set freely (previously at least 120 px)
- 🌟 **New feature:** Timer - an event skipped for its condition can catch up: it waits for a set time or until a given time and switches as soon as the condition is met; a period can follow its condition and switch off and on again with it ([#1107](https://github.com/hdering/ioBroker.aura/issues/1107))

### 1.26.2 (2026-12-19)
- 🐛 **Bug fix:** Widget fullscreen - the fullscreen view now always covers the header and tab bar, also when the layout, section or tab has a background image ([#1114](https://github.com/hdering/ioBroker.aura/issues/1114))
- 🌟 **New feature:** Payback - optional counter for the system's own draw (inverter or battery standby): valued at the electricity price and subtracted from the savings, also published as `systemUseKwh` / `systemUseCost`, and asked in the page assistant's Payback template ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))

### 1.26.1 (2026-12-19)
- 🌟 **New feature:** Start assistant - new "Detailed" path walks through every design setting (grid size and gaps, fixed or stretching width, tablet and phone columns, header, section menu, tab bar, swipe and idle return, number format), each explained in plain words next to a live drawn preview
- 🌟 **New feature:** Frontend design - "Design assistant" button runs the same design steps at any time
- 🌟 **New feature:** Section menu - the docked sidebar can now sit on the right edge as well as the left
- 🐛 **Bug fix:** Quick-access chips - active highlight now works with boolean "active status" datapoints; a chip without a value counts as active when the datapoint is true ([#1113](https://github.com/hdering/ioBroker.aura/issues/1113))

### 1.26.0 (2026-12-18)
- 🌟 **New feature:** Payback - new widget that works out from lifetime meter readings when a PV system, battery or heat pump has paid for itself: progress bar, savings so far (self consumption and feed-in), expected date and return per year. Several cost items (e.g. a replacement inverter) and corrections for counters that started later; until every required input is there the widget lists what is still missing, and implausible inputs (production below feed-in, a price entered in cent) are pointed out with what to do ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🐛 **Bug fix:** Groups inside PIN-protected tabs or sections no longer lose their content when the AI assistant (MCP) deletes or rewrites something elsewhere, or when the editor saves without the protected content loaded. The MCP answer now names every group definition it tidies away
- 🌟 **New feature:** Payback - feedback from testing: choose "paid feed-in", "feed-in without payment" or "no feed-in" (no more hints about a missing tariff or export counter); earlier electricity prices with the date until which they applied; extra values from any datapoint (e.g. CO₂ from the inverter's adapter) and an optional CO₂ factor; results as datapoints under aura.0.payback.<widget> for gauges, fill levels and scripts, computed by the adapter with no browser open; optional recording that values every new kWh at the price of its moment, for dynamic tariffs such as evcc ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Payback - "Take from evcc": when an evcc instance exists, one click fills in the electricity price and feed-in tariff (dynamic tariffs included), the grid export counter, the currency and, where evcc's PV meters report energy, the production; a dynamic tariff also switches on recording at the price of the moment. The dialog lists what was filled in and what is still missing ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Payback - new layout "Rundskala": the progress as a ring with the percentage and the amount in the middle, split into self consumption and feed-in ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Page assistant - templates can now ask step by step (wizard): one question per step, found datapoints preselected, any other one pickable, a summary of what is still open, the preview following every answer. Templates without steps stay as they are ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Page assistant - new template "Amortisation" (Energie) as a wizard: system and costs, production counters (only one adapter's counters preselected, so a sum is not counted twice), feed-in, prices (with "Take from evcc"), corrections. The page: investment, paid back, still open, daily average, the payback card, the progress ring, split and per year, production per month ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Payback - new layout "Einzelwert" for one figure as a tile (investment, paid back, open, per day, per year, progress, split); such tiles can read another Amortisation widget's details, so they are entered once ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Payback - new layout "Verlauf": the savings in € over the years as a curve, the investment as a line, the forecast dashed up to the break-even day, with a hover tooltip. The curve's shape comes from the counters' history (History, InfluxDB, SQL); counters without history are spread evenly and the chart says "partly estimated". Today's value is always the widget's number. The Amortisation template shows it above the monthly chart ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Page assistant - Amortisation template: when an evcc instance exists, "Data from evcc" is the first step. One click enters prices, feed-in tariff, currency and the export counter; the counters show ticked in their own steps, inverter counters already found are kept. Without evcc the step is not shown. Prices from a datapoint no longer count as open in the price step ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🐛 **Bug fix:** Page assistant - counter steps show each candidate's current value; found counters that read nothing or 0 (an adapter that does not run) are no longer preselected, a live candidate is taken instead, so the preview does not stay empty. The Payback "investment" tile shows the investment even while counter readings are missing ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🐛 **Bug fix:** Page assistant - widgets in rows below each other line up: widths are rounded at their edges, so a card as wide as two tiles above it ends exactly where they end (it was a column wider with an odd column count) ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- change: Page assistant - no template is preselected when it opens ("Start" was ticked); "Next" becomes available once a template is chosen
- 🌟 **New feature:** Page assistant - test channel (Settings → Editor): the assistant then loads the templates straight from the source on GitHub, unpublished ones included, for trying new templates before they are released ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Page assistant - now a wizard from the start for every template: 1. choose templates (with their descriptions), 2. datapoints page by page (what was found is preselected and can be changed, any datapoint can be picked, templates with their own questions ask them here), 3. preview of every page, back to change, then create ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🌟 **New feature:** Page assistant - new look for choosing templates (cards with symbol and description, grouped by where the pages go, rooms as chips) and for the datapoints (page header with what was found, sections as cards, a status per place, page list with symbols); both steps use the full dialog width, the datapoint sections sit side by side; the preview gets the same page header (widgets, grid, scroll warning) and sits in a card ([#1093](https://github.com/hdering/ioBroker.aura/issues/1093))
- 🐛 **Bug fix:** Adapter - own datapoints no longer stand unconfirmed (ack=false) for days, which the Admin health check reported as commands the adapter never took: theme mode, timer settings, calendar requests, speech volume/mute and the self-clearing navigate/popup/speech datapoints are now acknowledged
- 🐛 **Bug fix:** Timer - an astro time with an offset now reads "16:39 (☀↓ +15m)": the shown time already includes the offset, the bracket names the rule; hovering shows e.g. "Sunset 16:24 + 15 min = 16:39" ([#1109](https://github.com/hdering/ioBroker.aura/issues/1109))
- 🌟 **New feature:** Timer - the values an event may write can now be set per timer ("Values to choose from"): value, label, icon and colour, or taken from the datapoint's states; without free input only these values are offered and the adapter ignores others. Without a list the event dialog now follows the target: on/off for a switch, the states of a mode datapoint, a number field with unit for a thermostat; the event list shows the label or the unit ([#1110](https://github.com/hdering/ioBroker.aura/issues/1110))
- 🌟 **New feature:** Add device - same look as the page assistant: device list as a card with highlighted selection, a header with the device and how many widgets are chosen, settings and widgets as cards with segmented switches, the preview in its own card ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🐛 **Bug fix:** Editor - a link to a widget (e.g. from the "Usages" tab of the ioBroker admin) no longer jumps back to the last edited tab once the configuration has loaded, and the widget is highlighted ([#1112](https://github.com/hdering/ioBroker.aura/issues/1112))
- 🌟 **New feature:** Start assistant - a fresh installation is greeted by a short setup assistant after the first admin login: target device and screen size (guidelines), how pages wrap on tablets and phones, design with light/dark and font size, and the name of the first layout. Nothing changes before the last step; it then saves and opens the page assistant to create the first pages. It can be skipped and started again any time from the "Getting started" card in the overview

### 1.25.0 (2026-12-16)
- 🌟 **New feature:** Page assistant - templates that find nothing now say what they searched for: which adapter (and whether an instance is installed), which datapoint, device type, meter or power ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🐛 **Bug fix:** Datapoint check - no longer reports leftover options of another widget type (e.g. media player chips on a value widget after switching the type), and switching the type now removes them
- 🌟 **New feature:** Timer - an event can require conditions ("only if someone is home", "only if the terrace door is closed"); the adapter checks them at the moment of the event and skips the event otherwise, shown as "skipped – condition not met". Switch on with "Allow conditions per event" ([#1107](https://github.com/hdering/ioBroker.aura/issues/1107))

### 1.24.1 (2026-12-16)
- 🌟 **New feature:** Schaltzentrale - scripts are now selected per widget in its settings, and timers and countdowns without a widget can be created and edited right in the widget (option "Create & edit"); the admin page Schaltzentrale is gone - scripts released there must be selected again in the widget ([#1096](https://github.com/hdering/ioBroker.aura/issues/1096))
- 🐛 **Bug fix:** Light - the option "Switch size (max.)" is greyed out with a hint when the on/off switch is only a tab-bar button (light with brightness, colour or colour temperature); its limit is now 480 px in the widget as in the editor ([#1108](https://github.com/hdering/ioBroker.aura/issues/1108))

### 1.24.0 (2026-12-15)
- 🌟 **New feature:** Device assistant - a wall thermostat can be inserted as thermostat or as room climate with an adjustable setpoint; datapoints and preview follow the chosen widget type ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Custom layout - the chart cell can draw its own history of the widget's main datapoint (time span, line or area, colour, axes, helper lines); "Advanced" turns it into a full chart widget. The device assistant offers this history for recorded readings, e.g. a plug's power ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Page assistant - the editor button shows the number of new or changed templates as a badge ("3 new") instead of a small dot ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🐛 **Bug fix:** Group - with "keep grid on phone" the children keep their desktop height, only the width is scaled; the group no longer shows a scrollbar on the phone ([#1106](https://github.com/hdering/ioBroker.aura/issues/1106))
- 🌟 **New feature:** Grid - new option "Centre grid": on screens wider than the layout the widgets sit in the middle instead of on the left; the editor stays left-aligned ([#1104](https://github.com/hdering/ioBroker.aura/issues/1104))
- 🌟 **New feature:** Control centre - new widget lists every timer and countdown of the dashboard in one place, whatever tab, popup or device card it sits on: next switching, on/off switch, start/pause/stop and +5 min for countdowns, grouping by kind, room or place, tap to jump to the widget; skip a timer's next switching, pause one timer until a chosen time, or pause all timers (holiday, party, visitors) until a time or until resumed - countdowns keep running, paused timers resume by themselves and nothing missed is caught up. New page Admin > Control centre: release scripts to switch them there (pause all stops the running ones and starts them again), and create timers and countdowns without putting a widget on a tab ([#1096](https://github.com/hdering/ioBroker.aura/issues/1096))
- 🌟 **New feature:** Timer - announcements per event can also be written to datapoints ("Output to datapoints" as in Admin > Announcements), e.g. an Alexa `Commands.speak`, `sayit.0.tts.text` or a Sonos speaker, with volume and optionally only there ([#918](https://github.com/hdering/ioBroker.aura/issues/918))
- 🌟 **New feature:** Announcements - "Find speakers" next to "Output to datapoints" lists Alexa devices by name, Sonos speakers, SayIt and other `media.tts` datapoints to tick on and off; a free datapoint still works (Admin > Announcements and Timer, ) ([#918](https://github.com/hdering/ioBroker.aura/issues/918))

### 1.23.2 (2026-12-15)
- 🐛 **Bug fix:** Device assistant - only add-on sensors are ticked by their live value; diagnostics such as a zigbee chip temperature stay unticked. Zigbee wireless buttons offer single/double/triple/hold as momentary buttons (not ticked) and show when the last press happened; the HmIP-SLO light sensor also offers average, highest and lowest illuminance and its battery voltage (not ticked); Shelly 3EM phase voltages are named L1-L3 and no longer listed twice; a device whose main tile is unticked keeps its header values on one widget instead of becoming loose tiles, a group wraps after four tiles per row, and a zigbee light group is one light instead of a second one on its hue/saturation ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))

### 1.23.1 (2026-12-15)
- 🌟 **New feature:** Page assistant - a dot on the editor's "Page assistant" button shows templates published since it was last opened; the new and changed ones are marked in the dialog ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Page assistant - new templates: Windows & doors, Smoke and water detectors, Cameras (Security); Adapters & instances, Scripts, Logs, Messages, Network from UniFi or a FRITZ!Box (System); Batteries moves to System ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))

### 1.23.0 (2026-12-14)
- 🌟 **New feature:** HTML - the static HTML field is now the code editor of the CSS & JS tab: syntax highlighting, a Format button (placeholders like `{dp}` stay intact), a live syntax check and suggestions for `aura.` inside `<script>` and `onclick` ([#1103](https://github.com/hdering/ioBroker.aura/issues/1103))
- 🐛 **Bug fix:** Code editor - Escape closes the suggestion list or search panel instead of the whole edit dialog
- 🐛 **Bug fix:** Thermostat, Climate - quick +/- taps now add up and the setpoint is written once after the last tap; the new value stays shown until the device confirms it instead of jumping back
- 🐛 **Bug fix:** Faster refresh after a wake-up - a dead connection after a long absence is replaced after 1.5 s instead of 3 s
- 🌟 **New feature:** Page assistant (beta) - new tabs from templates filled with your own devices: a start page, an Energy section (overview, electricity, gas, water), a Security section (batteries) and one tab per room; shows what was found per slot, lets you pick where several match and previews each page at the size of the guidelines; the templates are fetched from GitHub when the assistant opens, so new pages arrive without an update (offline: the last fetched or the built-in ones) ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Page assistant - new template "Weather": weather now with the outside sensor, outlook text, key figures, hourly and daily charts of forecast next to measured ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Advanced chart - new series source "Weather": the Open-Meteo forecast of a place (temperature, rain probability, precipitation, wind, gusts, pressure, humidity, clouds hourly; high, low, rain, gusts, sunshine per day), 14 days back and 16 ahead, the past optionally as the forecast of the day before - forecast next to measured without a script ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Advanced chart - "Max"/"Min" of a history series per calendar day (week, month …): the measured daily high and low as one point per day ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🌟 **New feature:** Weather - new layouts "Outlook text" (now, next 24 h, rain in 48 h, wind, pressure trend, week in six lines) and "Key figures" (next rain, frost, high, low, gusts, pressure trend) ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🐛 **Bug fix:** Weather - without a place of its own the widget uses the one from the ioBroker system settings instead of Munich
- 🌟 **New feature:** Value - new "Show" setting: the current rate computed from the last 15 minutes ("now", per hour: m³/h, kW), consumption today, yesterday, this/last week, this/last month or this/last year, counted from the meter's history (needs a history adapter on the datapoint, the tile says so when there is none); the page assistant uses it for gas/water today and this month, and for "now" when a meter has no rate state of its own ([#1089](https://github.com/hdering/ioBroker.aura/issues/1089))

### 1.22.9 (2026-12-13)
- 🌟 **New feature:** Add device - each suggested part can be placed by hand: as its own tile, in the header, in the status row, as a badge on the corner or as the window badge of the first tile; a reading can now also go into the status row or onto a corner badge as a value ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Add device - live preview of the widget or group that will be inserted, with the device's current values; the dialog is wider for it ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Status symbols - two new click actions: "Enter a number" opens a number field with minus/plus (min, max and step from the entry or the datapoint), "Choice" opens the list of values (common.states or own); with display "value" a choice shows its text ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Add device - settings of a device that have no function of their own (a run time such as the zigbee `countdown`, values with fixed choices such as `power_outage_memory`) are offered unticked and go into the status row as number field or choice ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))

## License

MIT License

Copyright (c) 2026 hdering <aura@dering-online.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.