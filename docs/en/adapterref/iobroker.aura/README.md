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

### 1.14.1 (2026-12-03)
- 🐛 **Bug fix:** Status overview - the published `count` now matches the widget's chip: snoozed ("Later") and excluded entries no longer count, a snooze running out counts again, closed entries are reset to `active: false`, and entries every widget excludes are dropped from the list

### 1.14.0 (2026-12-03)
- 🌟 **New feature:** Icon picker - upload your own icons (SVG, PNG, GIF, WebP) under "Own icons", sorted into folders, and use them in any icon field; they are kept in the instance storage and included in the downloaded backup ([#1064](https://github.com/hdering/ioBroker.aura/issues/1064))
- 🌟 **New feature:** Conditions - new effects "Glow" (steady halo, no blinking), "Spin" (clockwise or counter-clockwise, e.g. for a fan icon), "Flip" and "Shake", plus a speed setting (slow / normal / fast, or taken from a datapoint - e.g. the fan level sets how fast its icon turns, 0 stops it) for every moving effect; available on widgets, their title / icon / value, list rows and grid cells ([#1065](https://github.com/hdering/ioBroker.aura/issues/1065))
- 🌟 **New feature:** Conditions - six more effects for a widget's title / value, list rows and grid cells: "Colour change" (alternates with a second colour and stays readable), "Heartbeat", "Highlight" (marker behind the text), "Flash on change" (lights up once whenever the value changes), "Alternating text" (shows a second text in turn, e.g. "fertig!") and "Ticker" (scrolls a text too long for its space); the last two on texts only ([#1065](https://github.com/hdering/ioBroker.aura/issues/1065))
- 🌟 **New feature:** Conditions of tabs and sections - "Glow" and "Shake" for the whole entry, plus an effect of its own for the label and the icon (every element effect, e.g. a spinning fan icon or an alternating text on the tab) ([#1065](https://github.com/hdering/ioBroker.aura/issues/1065))

### 1.13.0 (2026-12-02)
- 🌟 **New feature:** Waste collection, waste schedule and calendar now match the static list (bold title, divider line under the header, list-sized row text); the header divider of these widgets and both lists can be switched off in the header dialog
- 🐛 **Bug fix:** Appearance - a newly added widget no longer shows "Reset" right away, and resetting keeps the widget type's default icon instead of switching to a different one
- 🌟 **New feature:** Waste schedule - the compact layout can now place its entries at the top, middle or bottom of the widget (Appearance > Vertical position)
- 🌟 **New feature:** Typography - the font size now also scales icons and controls (shutter up/stop/down buttons, toggles, checkboxes, +/− and player buttons, circle menus, custom-layout cells, list rows, status symbols, chips, tables, slider thumbs, countdown, timer, alarm and waste bins), not just the text; a separate "Icons & controls" size lets buttons and icons be scaled independently of the text (empty = follows the font size)
- 🐛 **Bug fix:** Binary sensor - the icon of the card and minimal layouts is no longer squeezed flat when the tile is too short for a larger font size
- 🌟 **New feature:** Web component - new option "Fit height to content": the tile grows and shrinks with components that support it (manifest size.autoHeight), e.g. when a section of the component is expanded ([#1061](https://github.com/hdering/ioBroker.aura/issues/1061))
- 🐛 **Bug fix:** Thermostat / Climate - the + and − of the step buttons sit in the middle of the button again instead of near its bottom edge, also in the dial and custom layouts
- 🐛 **Bug fix:** Weather - the compact and minimal layouts fill their tile again instead of shrinking to a tiny size (they were sized as if they drew the title row and the forecast)
- 🌟 **New feature:** Design - each layout or section can now have its own light/dark switching (Design > Theme); set a layout to "Fixed" to keep it dark while the other layouts follow the datapoint or the browser ([#1063](https://github.com/hdering/ioBroker.aura/issues/1063))
- 🌟 **New feature:** Appearance - new switch "Fit to content on phone/tablet" for lists and other content widgets: on the desktop they keep the height drawn to match their neighbours, in the stacked phone/tablet view they shrink to their content instead of leaving empty space ([#1053](https://github.com/hdering/ioBroker.aura/issues/1053))

### 1.12.1 (2026-12-01)
- 🌟 **New feature:** Theme - CSS variables tuned for a layout or section can be saved as an own theme ("Save as own theme" in the CSS variables card) ([#1048](https://github.com/hdering/ioBroker.aura/issues/1048))

### 1.12.0 (2026-12-01)
- 🐛 **Bug fix:** Theme editor - long CSS variable values (e.g. gradients) now wrap and stay fully readable, and a pencil button takes the preset value over for editing ([#1055](https://github.com/hdering/ioBroker.aura/issues/1055))
- 🌟 **New feature:** Announcements - a rule can also write its text to datapoints, e.g. a Sonos speaker or SayIt, each with its own volume (`80;Text`), and optionally skip the Aura devices ([#1049](https://github.com/hdering/ioBroker.aura/issues/1049))
- 🌟 **New feature:** AI/MCP - the dashboard overview and the create answers now name the layout, section and tab ids a "jump to tab" click action needs, and a rename can change the slug on request ([#1056](https://github.com/hdering/ioBroker.aura/issues/1056))

### 1.11.0 (2026-11-30)
- 🐛 **Bug fix:** Faster start after a long pause on phones - Aura reconnects within about 3 s instead of up to 20 s when the old connection died in the background, and the weather widget shows the last forecast right away until fresh data arrives ([#1039](https://github.com/hdering/ioBroker.aura/issues/1039))
- 🌟 **New feature:** Slideshow - the viewer bar has a refresh button that re-reads the folder at once, independent of the rescan interval ([#1044](https://github.com/hdering/ioBroker.aura/issues/1044))
- 🐛 **Bug fix:** iFrame - single-page apps like Paperless-ngx work through the proxy under `/aura/` again: Safari no longer ends on a 404 page after the login, and pages load when the web instance requires a login ([#1047](https://github.com/hdering/ioBroker.aura/issues/1047))
- 🌟 **New feature:** Theme - designs and CSS variables can be set separately for light and dark per layout and section, without switching "follow the browser" on and off; a new light/dark switching setting picks fixed, datapoint or browser ("fixed" hides the sun/moon button). Layout designs now also apply while the theme follows the browser ([#1048](https://github.com/hdering/ioBroker.aura/issues/1048))
- 🌟 **New feature:** HTML widget - new "Fill tab" switch under "Look", as with the iFrame: the widget covers the whole tab area ([#1050](https://github.com/hdering/ioBroker.aura/issues/1050))
- 🐛 **Bug fix:** Popup designer - custom CSS (e.g. a custom font) now also applies to the popup canvas in the admin when "also apply in the editor" is on, as in the dashboard editor ([#1052](https://github.com/hdering/ioBroker.aura/issues/1052))
- 🐛 **Bug fix:** Less load on large installations, especially with the jsonl database - the idle-state summary and the idle-return countdown no longer scan the whole object database several times a minute
- 🐛 **Bug fix:** Selection - the security prompt now also applies to "Selection" cells in the custom layout: a cell that writes the widget's datapoint asks with the widget's prompt, and every selection cell has its own "Security prompt" switch ([#1054](https://github.com/hdering/ioBroker.aura/issues/1054))

## License

MIT License

Copyright (c) 2026 hdering <aura@dering-online.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.