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

### 1.22.7 (2026-12-12)
- 🌟 **New feature:** Add device - the device list filters by adapter and device kind, can hide devices that are already on the dashboard (also via aliases) and remembers the filters when pinned ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Add device - Fully Kiosk Browser tablets are offered as screen switch and brightness (0-255) with battery and reachability, instead of a socket; volume, screensaver, motion detection and kiosk lock are offered unticked ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Add device - devices of many more adapters get fitting widgets: air conditioners with a manufacturer profile (Mitsubishi, Daikin) one air control widget, Open-Meteo one weather widget, evcc the evcc widget, Worx mowers a mow switch with status, Denon/Marantz receivers power, volume and input, eufy cameras motion with battery; values with named states become a choice instead of a slider, sliders take min/max of the datapoint; settings and diagnostics of Alexa, UniFi and BackItUp are no longer offered ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Add device - the feedback for can cover a whole adapter (one section per device kind) and, on request, current values (numbers and true/false only); serial numbers, MAC addresses and names in the datapoint paths are replaced by placeholders, and the text stays below the size of a GitHub comment ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))

### 1.22.6 (2026-12-12)
- 🌟 **New feature:** Status datapoints - battery can now be read as a voltage (`batteryMode` voltage with a threshold in V), and the lock widget picks up the HomeMatic `OPERATING_VOLTAGE` of an HmIP-DLD ([#1092](https://github.com/hdering/ioBroker.aura/issues/1092))

### 1.22.5 (2026-12-12)
- 🐛 **Bug fix:** Door lock - a lock widget that already has its datapoint (e.g. an HmIP-DLD) is detected when its editor opens, instead of staying on the default preset that neither shows the state nor locks ([#1092](https://github.com/hdering/ioBroker.aura/issues/1092))

### 1.22.4 (2026-12-12)
- 🌟 **New feature:** Door lock - new layout "Large" with a big state symbol in the middle; buttons can highlight the possible actions instead of the current state, and "Open" can get its own fixed colour ([#1092](https://github.com/hdering/ioBroker.aura/issues/1092))

### 1.22.3 (2026-12-12)
- 🐛 **Bug fix:** Editor - "Add device" assistant: classic Homematic dimmers (HM-LC-Dim1T) come out as one dimmer instead of three, and the HmIP-DLD door lock is recognised as a lock ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🐛 **Bug fix:** A new ioBroker or a re-created Aura instance on the same address no longer shows (and saves) the dashboard of the previous installation that the browser still had cached ([#1099](https://github.com/hdering/ioBroker.aura/issues/1099))
- 🌟 **New feature:** Editor - "Add device" assistant: several devices can be inserted at once - tick them in the list (or "Select all shown" with a room, function or search filter), each comes with its suggested widgets, or with the choice made for it when it was opened ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Editor - "Add device" assistant: "Suggestion wrong?" prepares a feedback text for issue to copy - adapter, model, channel types, roles and the current choice, without serial numbers or names; nothing is sent ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))

### 1.22.2 (2026-12-11)
- 🐛 **Bug fix:** Editor - "Add device" assistant: a Shelly relay with an add-on temperature/humidity sensor is one switch with both values in its header (was a climate tile with the switch in its status row); device profiles now refine single models - the Shelly add-on readings are ticked only when the sensor reports a current value, and the device's own temperature is left out ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098))
- 🌟 **New feature:** Door lock - nuki-extended: log of who operated the lock, when and how (app, Nuki Web, keypad code, fingerprint, keypad button, button on the lock, automatic), failed attempts in red; the "last action" line shows the newest entry and opens the log on click. "Detect device" sets the log datapoint ([#1092](https://github.com/hdering/ioBroker.aura/issues/1092))

### 1.22.1 (2026-12-11)
- 🌟 **New feature:** The ioBroker admin shows where the dashboards use a state - in the object browser and before it is deleted (message `getStateUsages`)

### 1.22.0 (2026-12-11)
- 🌟 **New feature:** Editor - new "Add device" assistant (beta, detection still in progress - feedback in ): pick a device from ioBroker (filter by room, function or name), Aura detects what it can do from the roles of its datapoints (ioBroker type-detector) and inserts it as one finished tile with all datapoints filled in - side values such as humidity go into the header, a window contact becomes the window badge; readings can also go into the header and further switches into the status row ("One widget"), or every part becomes a tile of its own ("Separate widgets"); devices with several equal functions (e.g. two relays) start as a group. The device list is cached for the session and reloaded with "Refresh". Homematic devices are recognised by their channel types: floor heating valves show as read-only sensors named after their channel, window handles and water sensors are found, the CCU virtual keys and service values are left out ([#1098](https://github.com/hdering/ioBroker.aura/issues/1098), [#1089](https://github.com/hdering/ioBroker.aura/issues/1089))
- 🐛 **Bug fix:** Overview - "widget references to missing DPs" no longer lists separator rows of a list (`divider:1`), and a URL typed into a datapoint field (e.g. a chip's write DP) is shown as "URL instead of a datapoint" rather than as a missing datapoint
- 🐛 **Bug fix:** Datapoint picker - when a search only matches states of inactive instances (adapter disabled or not marked enabled), the empty list now says how many matches are hidden and in which instances, with a button to show them, instead of just "No results"
- 🌟 **New feature:** Door lock - new preset "Nuki (nuki-extended)": "Detect device" fills in lock state, commands (`_ACTION`), battery level, last action and, if a Nuki door sensor is paired, the door contact; the "last action" line now shows the name of a numeric value (e.g. "Open" instead of "3"), and battery percentages found by the detection now warn when low ([#1092](https://github.com/hdering/ioBroker.aura/issues/1092))

### 1.21.0 (2026-12-10)
- 🌟 **New feature:** New door lock widget – shows locked / unlocked / open / moving / jammed and offers lock, unlock and open (with confirmation before opening); presets for Matter and ioBroker type-detector locks, Homematic IP HmIP-DLD, Homematic Keymatic, Nuki via nuki-local and NukiHub/MQTT, plus custom values; own icon and color per state; "Detect device" fills in all datapoints ([#1092](https://github.com/hdering/ioBroker.aura/issues/1092))

### 1.20.1 (2026-12-10)
- 🐛 **Bug fix:** Web components from the repository, adapter update offers and Aura's own update check work again with js-controller 8, which keeps the repository content in a file instead of system.repositories
- 🌟 **New feature:** Chart, Room climate - new option `showMinMaxAsValue` shows the lowest and highest value of the selected time range as numbers; the room climate custom layout gets a matching `minmax` field
- 🌟 **New feature:** List, Dynamic list - font size of the row name and the row value, list-wide (`labelFontSize`, `valueFontSize`) and per row (`fontSize`, `valueFontSize`); the row setting wins

### 1.20.0 (2026-12-10)
- 🌟 **New feature:** Editor - find & replace datapoints across all widgets: one id or a whole folder (`alias.0.livingroom` → `alias.0.living`), with a preview, per-match selection, a warning for ids that do not exist yet and a single undo step; also available from the overview's missing-datapoints card and as the MCP tool `aura_replace_datapoint` ([#681](https://github.com/hdering/ioBroker.aura/issues/681))
- 🐛 **Bug fix:** Overview - the check for widgets pointing to missing datapoints now also covers list rows, chart series and `dp` fields ([#681](https://github.com/hdering/ioBroker.aura/issues/681))

### 1.19.1 (2026-12-10)
- 🌟 **New feature:** Settings - new grid option "Every tab fills the width": with the fluid grid on design width Auto, each tab stretches to the full window width on its own, instead of narrower tabs keeping a gap on the right ([#1095](https://github.com/hdering/ioBroker.aura/issues/1095))

### 1.19.0 (2026-12-10)
- 🌟 **New feature:** Fill level - charge, discharge and connection status can match an exact value ("equals ..."), e.g. a status datapoint where 1 = charging and 2 = not charging
- 🐛 **Bug fix:** Admin login behind the web adapter with authentication (Basic, login page, OAuth/OIDC) no longer loops back to the PIN prompt - the session token now travels in its own `X-Aura-Token` header instead of `Authorization` ([#1082](https://github.com/hdering/ioBroker.aura/issues/1082))
- 🌟 **New feature:** Widgets - own CSS class names per widget (Edit → Advanced → "Own CSS classes"), several separated by spaces, to target one or several widgets from custom CSS ([#1083](https://github.com/hdering/ioBroker.aura/issues/1083))
- 🌟 **New feature:** CSS & JS - code editor with syntax highlighting, live syntax check (errors underlined in red), bracket matching, search & replace and suggestions for Aura CSS classes, theme variables, own widget classes and the window.aura API; "Format" button (Shift+Alt+F) tidies and indents the code ([#1084](https://github.com/hdering/ioBroker.aura/issues/1084))
- 🐛 **Bug fix:** Editor - resizing or moving the lowest widget at the bottom of the page no longer makes the page jump and the widget shrink further than the mouse moved ([#1085](https://github.com/hdering/ioBroker.aura/issues/1085))
- 🌟 **New feature:** Editor - widget size can be entered in grid cells (Edit → Advanced → width / height, with − / + buttons); widgets that would be covered move down, fields that a setting controls (content auto-height, mirror "Same size as source", folded widget) are greyed out with the reason ([#1086](https://github.com/hdering/ioBroker.aura/issues/1086))
- 🐛 **Bug fix:** Lists - name tokens like `{{parentname}}` no longer stay unresolved after the connection dropped (e.g. phone waking up); names that could not be read are fetched again on reconnect ([#1088](https://github.com/hdering/ioBroker.aura/issues/1088))
- 🌟 **New feature:** PIN protection for single widgets (widget menu "Access protection", using the named PINs from Access protection): "Protect the display" shows only a padlock until the PIN is entered - title, datapoints and settings stay in the adapter vault; "Protect the controls" keeps the widget visible but asks for the PIN before switching, pressing or adjusting it (also in its click popup), optionally only for chosen actions (e.g. only switching on, only opening a shutter, single enum values) or chosen datapoints (list rows by name), open for a few seconds / until the tab changes / until reload; covers every control of the widget, including camera buttons and intercom, scenes, status overview actions, script and adapter actions, announcements, timer schedules, group switching and writes from HTML widgets and web components
- 🌟 **New feature:** Admin - "Access protection" (named PINs and everything that uses them) is now a main menu entry of its own instead of a part of Layouts; old links still lead there; a new "Protected widgets" list shows every widget with a PIN of its own, popups included - display PIN, control PIN with the guarded actions or datapoints and how long it stays open, alarm keypad - with a jump to the widget in the editor
- 🐛 **Bug fix:** Calendar - events that have already ended disappear within a minute instead of staying until the next refresh (default every 30 minutes)
- 🌟 **New feature:** Admin - the "Load times" page is no longer in the Aura admin menu, and its "Performance diagnostics" settings are hidden in the instance configuration; measuring and the Load times widget are unchanged
- 🐛 **Bug fix:** Widgets - texts the widgets draw themselves (empty and loading notes, status lines, buttons, tooltips, fallback labels, relative times and dates) now follow the frontend language; many were always German, e.g. adapter status, script status, adapter logs, load times, shutter, camera, timer, status overview, bins, iFrame and list filters. The widget editor is translated as well: every settings panel of the edit dialog, the custom layout and condition editors, list, filter and sort editors, widget type names and hints
- 🐛 **Bug fix:** Web components - components now speak the language of the Aura frontend (`systemLang` is the frontend language, not the ioBroker system language), and switch along when it changes

### 1.18.3 (2026-12-06)
Release v1.18.3

### 1.18.2 (2026-12-06)
- 🌟 **New feature:** Timer - collapsed timers show the next switching and the target state in their header; existing collapsed timers get these header entries once, new ones on creation, and the header editor offers "Insert switching status" ([#1075](https://github.com/hdering/ioBroker.aura/issues/1075))
- 🌟 **New feature:** Calendar - the font size slider under Look shows the resulting size in px

### 1.18.1 (2026-12-05)
- 🐛 **Bug fix:** Energy flow (evcc) - the energy bar now shows every loadpoint of the evcc instance, also those beyond the configured loadpoint count (e.g. heating rods)
- 🌟 **New feature:** Energy flow (evcc) - energy bar: loadpoints are grouped under one bracket like in evcc (can be switched off)
- 🌟 **New feature:** Energy flow (evcc) - energy bar: metered consumers (e.g. smart plugs) get their own bracket and are taken out of the house consumption
- 🌟 **New feature:** Energy flow (evcc) - energy bar: consumers can be imported from the power datapoints ioBroker already has (smart plugs etc.), with name, room and a matching icon

### 1.18.0 (2026-12-05)
- 🌟 **New feature:** Status overview - firmware updates: HomeMatic IP FIRMWARE_UPDATE_STATE is recognised ("Update available", "Transferring", "Updating"), one row per device instead of two next to UPDATE_PENDING, and a new row button template "Shelly: start firmware update"; row buttons can be limited to datapoints matching a pattern ([#1070](https://github.com/hdering/ioBroker.aura/issues/1070))
- 🌟 **New feature:** Image widget - the fixed image URL now serves as default picture while the datapoint is empty or its picture fails to load; an empty datapoint without URL says "datapoint empty" instead of "not configured" ([#1071](https://github.com/hdering/ioBroker.aura/issues/1071))
- 🐛 **Bug fix:** Conditions - a widget hidden with "Reflow" keeps its state when it shows again on the desktop grid: HTML and iFrame widgets no longer reload their page with an empty card in between, charts and other widgets are not rebuilt ([#1072](https://github.com/hdering/ioBroker.aura/issues/1072))
- 🌟 **New feature:** Time switch - shows what it switches: the current value of the target datapoint in the header (On/Off, number with unit, "2/3 on" for several targets, a hand when it was changed manually after the last switching), the last and the next switching in the status line, and a marker on the event that switched last / switches next; new options `showTargetState`, `showLastRun`, `showNextRun`, adapter states `timers.<id>.lastRun` / `nextRun` ([#1073](https://github.com/hdering/ioBroker.aura/issues/1073))
- 🌟 **New feature:** Status symbols - an own status symbol can now be active by a condition over several datapoints (e.g. valve open AND pump on) instead of one datapoint value; AND/OR and brackets like in conditions, and a symbol may work without its own datapoint ([#1074](https://github.com/hdering/ioBroker.aura/issues/1074))

### 1.17.0 (2026-12-04)
- 🐛 **Bug fix:** Section menu - the open drawer sometimes showed the global theme instead of the layout's own light/dark design ([#1067](https://github.com/hdering/ioBroker.aura/issues/1067))
- 🐛 **Bug fix:** Announcements - output to a Sonos speaker (`sonos.N.root.<IP>.tts`) now plays: Sonos only plays audio files, so Aura sends it the URL of an MP3 of the online voice instead of the text ([#1068](https://github.com/hdering/ioBroker.aura/issues/1068))
- 🐛 **Bug fix:** Section bar - with a menu element (e.g. the clock) the sections only used half of the bar and were cut off although there was room up to the element; they now take all the free width ([#1069](https://github.com/hdering/ioBroker.aura/issues/1069))
- 🌟 **New feature:** Status overview - new category "Firmware updates" (off by default): lists devices with a pending firmware update (HomeMatic UPDATE_PENDING, zigbee2mqtt, Shelly, UniFi and similarly named datapoints, plus own patterns) ([#1070](https://github.com/hdering/ioBroker.aura/issues/1070))

### 1.16.0 (2026-12-03)
- 🐛 **Bug fix:** Editor - saving while another admin session saved changes in the meantime no longer overwrites them; both sessions' edits are merged (a value changed in both keeps the one being saved); a banner in the admin now tells you when another session saved

### 1.15.0 (2026-12-03)
- 🌟 **New feature:** Status overview - layout "Two lines" can mark entries put back with "Later" (chip with the date until when, grey dot), new option `markSnoozed`
- 🌟 **New feature:** Editor - "Copy / move …" in the widget menu opens a target picker: move or copy a widget into any group (in any tab or layout, nested ones included), out of a group or to another tab; a group child sent to another tab through the menu is now moved instead of copied ([#1066](https://github.com/hdering/ioBroker.aura/issues/1066))

## License

MIT License

Copyright (c) 2026 hdering <aura@dering-online.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.