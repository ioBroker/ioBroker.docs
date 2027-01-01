---
chapters: {"pages":{"en/adapterref/iobroker.smartvis/README.md":{"title":{"en":"ioBroker.smartvis"},"content":"en/adapterref/iobroker.smartvis/README.md"},"en/adapterref/iobroker.smartvis/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.smartvis/DEVELOPMENT.md"}}}
---
![Logo](admin/smartvis.svg)

# ioBroker.smartvis

[![Test and Release](https://github.com/Exc3pt10n/ioBroker.SmartVis/actions/workflows/test-and-release.yml/badge.svg?branch=main)](https://github.com/Exc3pt10n/ioBroker.SmartVis/actions/workflows/test-and-release.yml)

Self-configuring, **mobile-first** visualization for ioBroker.
SmartVis detects devices and rooms automatically and shows them as an installable web app (PWA) – on the phone as well as in the browser – without building widgets by hand.

> **Status:** version 0.x – in daily use and fully usable. Until 1.0, settings and the storage format may still change; such changes are marked **Breaking** in the [changelog](#changelog) and are migrated automatically where possible.
> Detection is tuned on an installation with Homematic (IP), Philips Hue (`hue`, `hue-v2` and `philips-hue`), QCells Q.HOME, KEBA, Toshiba air conditioners and Echo. Shelly, Sonoff (Tasmota), Tuya, FRITZ!DECT, Zigbee, zigbee2mqtt and deCONZ have their own rules, developed and tested against the object structures from the source code of these adapters (no feedback from real installations yet). On other systems devices may be missing or superfluous – they can be hidden in edit mode. **More → Detection** shows which channels got no tile and saves an anonymous report (adapter, data point keys and roles only); attached to an issue it helps to improve detection.
>
> The user interface is available in **English and German** and follows the ioBroker system language (can be changed in the instance settings). A detailed German description is in [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/docs/de/README.md).

> **Development note:** SmartVis was built with the help of **Claude** (AI by Anthropic, via Claude Code). Most of the code was written by Claude; requirements, testing on a real installation and review of every change are done by the maintainer. Every change runs through automated tests (unit, integration and installation tests on Node 22/24) before a release is created.

## Features

- **Automatic device detection** via [`@iobroker/type-detector`](https://github.com/ioBroker/ioBroker.type-detector), plus adapter-specific rules against tile noise (maintenance channels, buttons, helper data points …)
- **Rooms** from several sources, rooms with the same name are merged: `enum.rooms` (e.g. synchronized from the Homematic CCU), Hue rooms (`hue` / `hue-v2` / `philips-hue`) and device names ("Wohnzimmer Deckenlicht" → room *Wohnzimmer*, device *Deckenlicht*); rediscovery after object changes
- **Home page**: key figures (PV, battery, consumption, lights on, open windows, security mode …, warnings first), weather with forecast and official DWD warnings, favourites, and status cards per topic (lights on per room with "off", climate, open windows & doors, playing media, faults, weak batteries); on the desktop a dashboard with columns
- **Rooms** with live status (temperature, lights, open windows …) and devices grouped by type; Hue zones
- **Detail view** per device: light (on/off, brightness, colour temperature, colour with "white | colour", swatches, hue and saturation), blind (position, up/stop/down, shuttercontrol automation), thermostat, air conditioner, media, sensors with their current value, all other values; Hue scenes and smart scenes; undo restores an active Hue scene
- **History** from `sql`, `history` or `influxdb` for all recorded values (6 h / 24 h / 7 days, min/avg/max, table)
- **Energy**: energy flow (PV, house, battery, grid, car), daily values and energy counters via adapter profiles – [qhome-ess-hyb-g2](https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2) (QCells Q.HOME+ ESS HYB-G2), `victron-cerbo` (Victron GX devices in DC systems such as boats and vans), `kecontact` (KEBA wallbox with PV surplus charging), PV forecast from `pvforecast`
- **Climate**: `toshiba-ac` air conditioners; fans from the function "ventilation"
- **Shading** via [shuttercontrol](https://github.com/simatec/ioBroker.shuttercontrol): all blinds, areas, automation, sun protection, holiday
- **Weather**: local weather station (HmIP-SWO-*, HM-WDS100, HmIP-SLO light sensors) or `openweathermap`, `weatherunderground`, `daswetter`; official warnings from `dwd`
- **Security**: security mode of all stations, alarm, smoke/water/CO detectors, windows & doors, motion sensors; eufy cameras via [`eufy-next`](https://github.com/Exc3pt10n/ioBroker.eufy-next) (recommended) or `eusec` with event picture, detection (person, motion, pet, sound, crying, vehicle, doorbell), **livestream with sound** (go2rtc), light, pan/tilt, signal strength of battery cameras and camera settings; Frigate cameras (`frigate`) with the current and the live picture (web extension of frigate ≥ 3.4.0) or the last event picture, and detection; the alarm system of the adapter `alarm`
- **More**: ioBroker status (hosts with CPU, memory, disk; adapter instances with problems first), battery overview with battery type from the device model (e.g. "2× AAA", "CR2450"; table from the [Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes) library, MIT), detection diagnosis with anonymous report
- **Further device adapters** with corrected roles and readable names: `shelly`, `sonoff` (Tasmota), `tuya`, `fritzdect`, `zigbee`, `zigbee2mqtt`, `deconz`, `alexa2`, `hue`, `hue-v2`, `philips-hue` (lights, rooms, zones, scenes, smart scenes and motion sensors)
- **Edit mode** (✎): rename, move to another or a new room, hide, mark as favourite, arrange tiles, rooms and sections by drag & drop; customisations **per end device** (phone and tablet can look different), stored in the ioBroker file storage (`smartvis.0/overrides.json`, part of backups); can be disabled in the instance settings
- **Tiles in any size** (up to 4 × 4): wide tiles operate dimmers, blinds, thermostats and media players directly; **web components** of other adapters (`common.webComponents`, as in vis-2 and devices) can be added as tiles in rooms and on the home page (optional, off by default)
- Runs in the ioBroker **web adapter** (`/smartvis/`): login and HTTPS come from the web instance; the app only receives detected states and may only write to released states
- Responsive: bottom navigation on phones, sidebar from tablet size, light/dark mode automatically

## Installation

Install SmartVis like any other adapter from the ioBroker Admin interface (*Adapters*) and create an instance. SmartVis has no web server of its own: it runs in the **web adapter**, so a web instance is needed (with its integrated socket, the default, or a `ws`/`socketio` instance – not "none"). Open `http://<iobroker>:<web port>/smartvis/` (web's default port is `8082`, e.g. `http://192.168.1.10:8082/smartvis/`); the tile on the start page of web and the link in the instance list lead there as well. On the phone, use "Add to home screen" to install the app.

With more than one SmartVis instance, choose it with `?instance=`: `/smartvis/?instance=1` opens `smartvis.1` (without the parameter: `smartvis.0`).

Requirements: js-controller ≥ 6.0.11, Admin ≥ 7.6.20, web ≥ 7.0.3, Node.js ≥ 22.

**Login and rights** are those of the web instance: enable authentication (and HTTPS) there if SmartVis is reachable from outside the home network. The user needs the right to send messages to instances (`sendto`). With web ≥ 9.1.13 and js-controller ≥ 7.2.5, switching uses the rights of the logged-in user; with older versions SmartVis writes with its own rights and says so in its log at start. Every end device changes only its own customizations; resetting those of all devices or removing another device needs an administrator. Without login in web, anyone in the network can use SmartVis – use it only in your home network or via VPN. Edit mode can be disabled in the instance settings.

### Tiles from other adapters (web components)

Adapters can bring their own tiles as web components (listed in `common.webComponents` of their `io-package.json`, e.g. `echarts`). After enabling *Allow web components of other adapters* in the instance settings, choose *Edit* → *Add tile* in a room or among the favourites on the home page, pick a component (search for it or choose its adapter), its size (up to 4 × 4) and fill in its settings. Components with React need web ≥ 9.2.0.

The code of such a tile comes from the other adapter and runs in the app. It gets the socket of web and with it the rights of the logged-in web user – SmartVis does not check its requests. Keep the option off if you do not need it, and enable authentication in web if others can open SmartVis.

## Configuration

| Setting | Default | Description |
|---|---|---|
| Language | system language | User interface and generated device names (German or English; also used for multilingual object names) |
| Rediscovery after object change | `10` s | Delay after object changes; at the latest 5 minutes after the first change, even if objects keep changing |
| Ignored adapters | `system,admin,…,iot` | Skipped during discovery |
| Allow edit mode | on | Save customisations from the app |
| Allow web components of other adapters | off | Tiles with web components of other adapters in rooms and on the home page (see above) |

## Development

See [DEVELOPMENT.md](/#/docs/adapterref/iobroker.smartvis/DEVELOPMENT.md).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.22.0 (2026-12-28)

- (Exc3pt10n) CO₂ sensors without AQI: standalone numbers with role `value.co2` are shown as "Air quality" tiles with their ppm value; ESPHome sensors with the generic role `state`, unit `ppm` and CO₂ in the name are recognised too
- (Exc3pt10n) Zigbee adapters: `available` is passed on as `indicator.maintenance.unreach` (true = not reachable), so devices that are gone show "not reachable"
- (Exc3pt10n) Room climate per room: in the room settings (edit mode) the source for temperature and humidity can be chosen separately; without a choice, and when the chosen source has no value, the automatic order applies (thermostat, then sensor)
- (Exc3pt10n) Manual energy sources in the instance settings ("Energy (manual)"): state IDs for PV, grid import/export, battery charge/discharge, state of charge and consumption – also covers adapters without a profile; history is attached automatically
- (Exc3pt10n) More → Customizations: "Set as default for new devices" saves the customizations of the current device as the baseline for newly registered devices (administrators only; existing devices keep their own customizations)

### 0.21.0 (2026-12-28)

- (@GermanBluefox) type-detector updated to 6.4.0: presence sensors (role `sensor.presence`) are shown as devices of their own, next to the motion sensors; energy meters reporting active power with `value.power.active` are detected as electricity

### 0.20.3 (2026-12-24)

- (Exc3pt10n) eufy-next ≥ 0.10.0: readable (and German) labels for the new choices of the camera settings (night vision, notification type, livestream and recording quality); the power mode of battery cameras is offered where eufy-next lists its choices. Older versions work as before
- (Exc3pt10n) Security: dependency `axios` updated (npm audit)

### 0.20.2 (2026-12-09)

- (Exc3pt10n) Battery cameras of eufy-next show their signal strength also from `camera.wifiRssi` (the Wi-Fi signal cameras report; `link.rssi` is only reported by sensors, keypads and locks); negative values as dBm with strong/medium/weak, others as reported
- (Exc3pt10n) Customizations follow devices whose adapter rewrites their object ids to ASCII (e.g. philips-hue 0.2.0: `Küche` → `Kueche`): name, room, favourite, hidden and order are moved to the new id after the next detection, for every end device

### 0.20.1 (2026-12-03)

- (Exc3pt10n) eufy-next ≥ 0.7.0: the camera light is switched with `light.spotlightEnabled` again (`light.isOn` became read-only, so the light switch had disappeared); older versions keep using `light.isOn`
- (Exc3pt10n) eufy-next ≥ 0.7.0: battery cameras show their signal strength (`link.rssi`, dBm with "strong/medium/weak") next to the battery level in the camera view, where the camera reports it
- (Exc3pt10n) Updated the dependencies `cross-spawn` and `node-forge` (npm audit)

### 0.20.0 (2026-11-28)

- (Exc3pt10n) **Breaking:** SmartVis now runs in the ioBroker web adapter at `http://<iobroker>:<web port>/smartvis/` instead of its own web server on port 8099; the settings "IP address" and "Port" are gone. Login and HTTPS come from the web instance, the app connects through the socket of web (requires web ≥ 7.0.3). Bookmarks and apps on the home screen must be created again with the new address
- (Exc3pt10n) **Breaking:** end devices register anew with the new address (the browser stores the device ID per address); take over previous customisations under *More → Customizations → Copy from*
- (Exc3pt10n) With web ≥ 9.1.13 and js-controller ≥ 7.2.5, switching is done with the rights of the logged-in web user; with older versions SmartVis writes with its own rights as before and says so in its log at start
- (Exc3pt10n) Customizations: every end device changes only its own (bound to its connection, not to the device ID in the request); resetting the customizations of all devices or removing another device needs an administrator
- (Exc3pt10n) If the first detection of the devices fails, the app shows an error instead of waiting forever; SmartVis tries again after a minute
- (Exc3pt10n) Cards from other adapters get the socket of web and with it the rights of the logged-in web user; their files come from web (`/adapter/<name>/`, `/lib/esm/`; components built with React need web ≥ 9.2.0)
- (Exc3pt10n) Camera pictures are loaded directly from the file storage via web; several SmartVis instances can be opened with `/smartvis/?instance=N`
- (Exc3pt10n) SmartVis appears as a tile on the start page of web
- (Exc3pt10n) Instance settings: the ignored adapters are entered as chips (one adapter per chip) instead of a comma-separated text; existing settings are kept
- (Exc3pt10n) Tile grid with sizes: tiles can span several columns and rows (up to 4 × 4). Dimmers, blinds, thermostats and media players can be made wide (2 × 1) in edit mode and are then operated directly on the tile (brightness, up/stop/down, setpoint, playback)
- (Exc3pt10n) Web components of other adapters (`common.webComponents`, contract of `@iobroker/web-components`, as in vis-2 and devices) can be added as tiles in edit mode: in a room (section "Tiles") or as favourites on the home page, with any size and the settings the component describes. React components need web ≥ 9.2.0
- (Exc3pt10n) `tile.html` shows a single web component for the WebView of native apps (only if the instance allows web components; it accepts messages only from an embedding page of the same origin); the placement of the tiles is a shared algorithm with test vectors (`src/shared/tileGrid.vectors.json`)
- (Exc3pt10n) Cards from other adapters of 0.19.0 are taken over as favourite tiles on the home page (size from their width and height, in their previous order at the end of the favourites); the components get the socket of web instead of the request gateway of SmartVis, with the rights of the logged-in web user. The instance setting *Allow web components of other adapters* stays and is off by default
- (Exc3pt10n) *Add tile*: the selection lists the web components by adapter with a search, as in devices
- (Exc3pt10n) Energy page for Victron GX devices (adapter `victron-cerbo`) in DC systems such as boats and vans: PV, shore power through a DC charger (labelled as such instead of "grid"), battery with state of charge and remaining time, and the consumption on the DC bus; without a recorded state of charge the battery history shows charging and discharging as two curves. Systems with a VE.Bus Multi are not shown yet
- (Exc3pt10n) Security page for [Frigate](https://frigate.video) cameras (adapter `frigate`): the current picture on the tile (every 10 s) and the live picture in the camera view through the web extension of frigate 3.4.0 (frigate must be installed on the host of the web instance, and that web instance must be selected in the settings of frigate), otherwise the picture of the last detected person; person/vehicle/pet detection, camera on/off and reachability. Frigate's raw motion is not shown as an event
- (Exc3pt10n) Alarm system of the adapter `alarm` as a security station: security mode At home (sharp inside), Away, Disarmed (also night rest and arming with delay as status) and burglary alarm
- (Exc3pt10n) Security: detections and alarms also count when the state is a number above 0 (e.g. the number of persons a camera sees, an alarm type), not only `true`
- (Exc3pt10n) Security: with a single security station, the mode line shows its name instead of "All cameras"
- (Exc3pt10n) ioBroker card on the page More: instances that run as a web extension and end their own process for it (`native.webInstance`, e.g. `mcp`) no longer show "not running" but the state of their web instance; `info.extension` decides where an adapter has it (e.g. `rest-api`), and adapters that keep running next to their web extension (e.g. `frigate`) keep their own state and connection
- (Exc3pt10n) Remaining battery time and sunshine duration in the language of the app (e.g. "3 h 5 min"); from one day on in whole hours, and at the limit of Victron (240 h) "lasts more than 10 days"
- (Exc3pt10n) Energy flow: a label wider than its circle (e.g. "discharging 43 W") gets a smaller font
- (Exc3pt10n) Detection (More): the headline counts all channels without a tile, the list shows the first 300

### 0.19.2 (2026-11-29)

- (GermanBluefox) Water, smoke and CO detectors show "Alarm"/"OK" and motion sensors "Motion"/"No motion" instead of "open"/"closed"; windows, doors and other sensors are unchanged
- (GermanBluefox) Rediscovery after object changes runs at the latest 5 minutes after the first change: on systems whose objects change every few seconds it never ran, so e.g. a newly enabled history only reached the app after a restart

### 0.19.1 (2026-11-29)

- (Exc3pt10n) Security fix: customizations sent by the app are only applied to own entries; IDs such as `__proto__`, `constructor` or `prototype` are rejected. Before, such an ID changed internal objects of the adapter (e.g. all devices were hidden until the adapter was restarted). Found while reviewing the tile PRs

### 0.19.0 (2026-11-28)

- (Exc3pt10n) Cards from other adapters: web components (`@iobroker/web-components`, e.g. echarts charts, openweathermap weather, dwd warnings, calendars) can be added to the home page in edit mode, with settings from the component's manifest, heading, height and width. Off by default (new instance setting *Allow web components of other adapters*); each card may only access the states chosen in its settings and its own adapter (#51)
- (Exc3pt10n) Edit mode: the label "hidden" of a hidden section is translated

### 0.18.3 (2026-11-27)

- (Exc3pt10n) eufy-next livestream stayed black since 0.18.1: SmartVis waits for `livestream.active` but did not subscribe to it (nor to `livestream.error`), so the app never learned that the stream was running and did not open the player

### 0.18.2 (2026-11-27)

- (Exc3pt10n) Camera view opened from "Just detected" on the home page stays open when the card disappears (event picture older than 10 minutes); before, the view closed with the card and stopped a running livestream

### 0.18.1 (2026-11-27)

- (Exc3pt10n) eufy-next livestream: the player page opens only when `livestream.active` reports a running stream (battery cameras need some seconds to wake up); if no stream arrives within 45 s, a clear hint with "Try again" is shown instead of the player's bare "Error" (an error text in `livestream.error` is shown if the adapter provides one)
- (Exc3pt10n) Air conditioner view: missing space between the first card (on/off, operating mode) and the temperature card

### 0.18.0 (2026-11-26)

- (Exc3pt10n) Support for the `philips-hue` adapter (Hue Bridge API v2): lights, rooms and zones from the bridge, "All lights" per room, scenes and smart scenes with the active scene, and motion sensors as one device with brightness and battery; dimmer switches, automations and the group "all" are hidden

### 0.17.1 (2026-11-25)

- (Exc3pt10n) Toshiba air conditioners: operating mode, its icons, the fireplace mode and the climate icons on the home page and room cards also work with toshiba-ac 0.2.0 and later, which reports the mode as a number (`1`–`5`, `FAN_ONLY`); older versions keep working
- (Exc3pt10n) Missing translation of the heading "Functions" in the climate view

### 0.17.0 (2026-11-24)

- (Exc3pt10n) User interface in English and German: texts in the app, generated device names, camera, wallbox and climate settings follow the ioBroker system language (setting "Language" in the instance, German or otherwise English); numbers and dates are formatted accordingly
- (Exc3pt10n) Log messages, object names (`info.*`) and the package description in English; the anonymous detection report is saved as `smartvis-diagnosis-<date>.json`
- (Exc3pt10n) Security: the WebSocket only accepts connections from pages served by SmartVis itself (`Origin` check), so other web pages cannot switch devices
- (Exc3pt10n) The delay for rediscovery is checked in the adapter as well (1–3600 s); a failed update of `info.clients` no longer causes an unhandled rejection
- (Exc3pt10n) Documentation: developer notes moved to `DEVELOPMENT.md`, outdated concept document removed

### 0.16.1 (2026-11-24)

- (Exc3pt10n) Release notes in the instance only list versions that are available on npm
- (Exc3pt10n) Version tags now start their own workflow run, as required by the ioBroker repository checker

### 0.16.0 (2026-11-24)

- (Exc3pt10n) Prepared for distribution via npm and the ioBroker repository: the adapter is now shipped pre-built (no build on the ioBroker host anymore). **Breaking** for testers who installed from GitHub source: installing from `…/tarball/main` or `…/tarball/release` is no longer possible; use the `.tgz` attached to each GitHub release until SmartVis is available in the repository
- (Exc3pt10n) Instance settings translated into all ioBroker languages
- (Exc3pt10n) Timers use the adapter's timer functions, so nothing keeps running after the instance stops
- (Exc3pt10n) README in English; German description moved to `docs/de/README.md`, older changelog entries to `CHANGELOG_OLD.md`

### 0.15.1 (2026-11-23)

- (Exc3pt10n) Lights counted correctly: a Hue room group with a smart scene (hue-v2, e.g. "Natural light") was split into "All lights" and an extra switch; "All lights" lost the link to its lamps and counted as one more lamp. Scene buttons and switches of a group are no longer detected as separate devices
- (Exc3pt10n) Room list: "All lights" no longer counts as an extra lamp when lamps of the group are in another room (e.g. after moving them in the app)
- (Exc3pt10n) eufy-next, checked against a real object tree: settings only when the camera reports their value (no write-only "set…" commands, no working mode as a bare number); missing German labels added; vehicle detection; all cameras uniformly "fixed battery"; battery health (`battery.health`) is no longer taken as battery level

### 0.15.0 (2026-11-15)

- (Exc3pt10n) eufy-next: livestream with sound in the camera view (from eufy-next 0.2.0, go2rtc page from `livestream.url`, start/stop via `livestream.start/stop`); the stream is stopped when the view is closed, after the adapter's maximum duration "continue watching" is offered. SmartVis only takes its own stills from the livestream for eusec – eufy-next stores them as event picture itself

### 0.14.0 (2026-11-15)

- (Exc3pt10n) Support for [`eufy-next`](https://github.com/Exc3pt10n/ioBroker.eufy-next) (eufy v6 cloud): cameras with event picture, detection (motion, person, pet, sound, crying, doorbell), reachability, battery, light, pan/tilt and settings; stations (HomeBase, indoor cameras with their own station) with security mode and alarm; battery overview with "fixed battery" for the cameras
- (Exc3pt10n) Camera view: "current picture" button for cameras that can take a fresh picture (eufy-next), with a hint for battery cameras

### 0.13.0 (2026-11-15)

- (Exc3pt10n) Battery type in the battery overview (e.g. "2× AAA", "CR2450"), determined from the device model using the device library of [Battery Notes](https://github.com/andrew-codechimp/HA-Battery-Notes) (MIT)
- (Exc3pt10n) Fans: switch channels in the function "ventilation" (or with "Lüfter"/"Ventilator" in the name) appear as fans under "heating & climate" instead of switches
- (Exc3pt10n) Camera tiles show a still from the last livestream instead of the striped eufy event picture (eusec)
- (Exc3pt10n) Home page: status cards per topic instead of rows of tiles (lights on per room, climate, open windows & doors, playing media, faults, weak batteries) with quick actions such as "off" and "pause"; undo after switching lights off restores an active Hue scene
- (Exc3pt10n) Camera event log removed; stored event pictures under `smartvis.0/events` are deleted on start
- (Exc3pt10n) Smaller fixes: energy cards collapsible again on phones, sensors show their current value in the detail view, yes/no values shown as state, aligned reset buttons

Older changes: CHANGELOG_OLD.md (in German).

## License

MIT License – see [LICENSE](https://github.com/Exc3pt10n/ioBroker.smartvis/blob/main/LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>