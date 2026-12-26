---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
---
![Logo](admin/home3d.svg)

# ioBroker.home3d

3D floor plan editor and live visualization for ioBroker. The interface runs entirely in the **web adapter**, like
vis-2: no server of its own, no port of its own, no access key of its own. A small process beside it counts open
windows and lights and tells which tasks are due, also while no browser is open; the interface works without it.

## Usage

After the installation:

|                                                  | Address                                            |
|--------------------------------------------------|----------------------------------------------------|
| Interface (3D view and editor)                   | `http://<server>:8082/home3d/index.html`           |
| Kiosk (wall tablet, without the bars at the top) | `http://<server>:8082/home3d/index.html?kiosk`     |
| Only the 3D card (as an iframe in vis)           | `http://<server>:8082/home3d/index.html?view=card` |
| Another project (see below)                      | `http://<server>:8082/home3d/index.html?project=<id>` |
| A fixed quality level (low, high or auto)        | `http://<server>:8082/home3d/index.html?kiosk&quality=low` |

The first two addresses are also linked in the **Instances** tab. The instance has no settings.

**Projects**: like vis-2, there can be several projects (a house and a boat, say), each with its own floor plans,
pictures, 3D models, restore points, devices and settings. In the editor, **Projects** opens, creates, renames,
duplicates, deletes, exports and imports them. `?project=<id>` combines with the other parameters
(`?kiosk&project=boat`, `?view=card&project=boat`); without it, the default project opens.

1. **Connect devices** opens the ioBroker object tree. Select datapoints and apply them.
2. In the **Editor**, create floors, rooms, doors and furniture and assign them to the ioBroker rooms
   (`enum.rooms.*`).
3. In the **3D view**, open rooms and control devices.

### How the data flows

- **Login and permissions** come from the web adapter. If authentication is enabled there, you log in on the login
  page of web.
- **Values** are subscribed with `subscribeState`, and only for the datapoints assigned to devices. Changes arrive
  at once as a push, not by polling.
- **Objects** are read only for the assigned datapoints. The complete object tree is loaded only when the dialog
  "Connect devices" is opened, and values there only for the visible rows.
- **Switching** writes with `ack: false` directly over the socket. Type, range (`min`/`max`) and write permission are
  checked first.
- **Saving**: floor plans, restore points, images and device assignments are stored as files in the ioBroker file
  storage of the instance `home3d.0`, each project in its folder `home3d.0/<id>/` (the default project in
  `home3d.0/default/`):
  - `data.json`: floor plans, assignments, order
  - `history/<plan>.json`: up to 30 restore points per floor plan
  - `images/<image>.<png|jpg|webp|gif>`: background images
  - `models/<model>.<glb|gltf|obj|stl>`: own 3D models
  - exported files (floor plans, projects) go to `home3d.0/exports/`
- Several browsers at the same time: changes to `data.json` are reported to all open pages with `subscribeFiles`.
  Saving over an outdated state is refused with "Saved elsewhere in the meantime".

### Checking the floor plan

**⚙ Settings → 🔍 Check the plan** in the editor lists, floor by floor, what is wrong in the plan or worth a look:

- rooms that overlap, have a narrow gap between them, no area or an outline that crosses itself
- doors and windows without a wall, wider than their piece of wall or over each other
- devices in the plan that are no longer connected, and connected ones whose datapoint no longer exists in ioBroker
- connected devices that are nowhere in the plan, and a contact used at two openings
- rooms without the ioBroker room of the same name, or with one that no longer exists
- furniture standing twice in the same place or far outside the plan, floors that reach into each other

**Show** goes to the place in the plan, and where there is only one sensible repair, a button carries it out (**Undo**
takes it back). **Leave it** hides a finding that is meant to be like this. The check changes nothing by itself.

### Plan versions

In **⚙ Settings → 💾 Backup** the editor saves the plan as it is under a name ("Before the renovation", "Open kitchen").
Such a plan version stays until it is deleted, at most 50 per plan. Beside them a restore point is kept while editing, at
most every 10 minutes, and before every restore and import; the last 30 stay, and 📌 keeps one as a plan version.

**Compare** lists, floor by floor, what differs from the plan as it is now: rooms, doors and windows, outdoor areas,
free-standing walls, furniture and devices that are new, gone, renamed, changed in shape or size, moved or turned, and
the living area before and now. **Show in the plan** draws the old state over the floor plan: what is gone in red, what
is new in green, what changed in violet, dashed where it was. **Restore** brings the version back; the plan as it was
stays as a restore point.

### Living area and the plan on paper

**⚙ Settings → 📐 Living area** lists the living area room by room and floor by floor, counted as the German
Wohnflächenverordnung does: a room's net area counts in full where it is at least 2 m high, half between 1 m and 2 m
under a roof slope, not below that. Stairs of more than three steps do not count, nor does the opening a stair comes up
through; balconies and terraces count a quarter. Cellars, garages, boiler rooms and the like are left out by their name.
In the room's form **Counts as living area** sets it by hand (in full, half for an unheated conservatory, not at all), in
the form of a balcony or terrace a quarter, half or not at all. The floor's page shows the sum of the floor and of the
house.

**Print the plan / PDF** shows every floor on a sheet of its own at 1:100 (or 1:50, 1:200; A4 or A3): walls, doors
and windows as the editor draws them, stairs, furniture, the outer dimensions, the 1 m and 2 m lines under a roof slope,
the rooms with their areas and the table of the living areas. A floor too big for the sheet gets the next scale that
fits, and the sheet says so. The browser prints it or saves it as a PDF; keep its scale at 100 %.

### Notes and tasks in the house

A note is a pin in the 3D view, exactly where it belongs: at the ventilation filter, at the fuse box, above the
heating. In the editor, right-click (or press long) and choose **Note here**, or take **Note** from the furniture
library. It has a text, and if you like a photo, a due day and a repetition ("every 6 months").

A tap on the pin shows the text and the photo. From the due day on the pin is orange, stands over the whole house too
and is listed under "Today in the household" and in "What's up?". **Done** sets the next date, counted from today;
without a repetition the task is finished. Only users who may change the floor plan see **Done**.

The process writes the due tasks to datapoints, for scripts and notifications:

| Datapoint | Content |
|-----------|---------|
| `home3d.0.notes.<project>.due` | number of tasks that are due |
| `home3d.0.notes.<project>.dueNames` | their titles, e.g. `Change the filter (Basement)`, the longest overdue first |
| `home3d.0.notes.<project>.nextDate` | day of the next task that is not due yet, e.g. `2027-06-21` |
| `home3d.0.notes.<project>.nextName` | its title |

### Open windows and lights as datapoints

The process of the instance writes how many windows, doors and gates are open and how many lights are on, for each
project and for each floor of its plans. Scripts, notifications and other visualizations can use them without an open
browser:

| Datapoint | Content |
|-----------|---------|
| `home3d.0.counts.<project>.open` | number of open (or tilted) windows, doors and gates |
| `home3d.0.counts.<project>.openNames` | their names, e.g. `Kitchen window, Bathroom window` |
| `home3d.0.counts.<project>.lightsOn` | number of lights that are on |
| `home3d.0.counts.<project>.lightsOnNames` | their names |
| `home3d.0.counts.<project>.<plan>.<floor>.*` | the same four for one floor |

They are counted like in "What's up?" of the 3D view: the sensors chosen at a window or found by its room, inverted ones
too, and connected window and door contacts that are in no plan. A lamp in the plan counts as a light also when a plain
switch drives it. `<project>` is `default` for the default project. Floors and projects that are deleted lose their
datapoints.

**After an update from 0.19.0 or older**, an administrator has to open the interface once: ioBroker keeps the start mode
of an existing instance, and the interface changes it then. New installations start the process by themselves.

### The real position of a robot vacuum

Without further data the robot vacuum in the 3D view drives simulated lanes through the room it cleans. If an adapter
writes its real position to a datapoint, the robot drives there instead:

1. In the editor, select the robot vacuum and choose the datapoint under **Position (datapoint)**. It holds JSON such as
   `{"x":3.42,"y":0,"z":1.85,"reference":"home3d.0/default/main"}` (role `value.coordinates`): `x` and `z` in metres in
   the floor plan, `y` the height of the storey's floor, `reference` the instance, project and plan the position belongs
   to. `y` and `reference` may be missing.
2. **Direction in degrees (datapoint)** is optional (0 = along x, 90 = along z); without it the robot faces the way it
   drives.
3. While the robot stands in its dock, **Put the dock at the robot's current position** moves the dock in the plan so
   that both match, and turns it if there is a direction. It can be undone like any other change.

The other way round, the form of every robot vacuum shows the **parking position of the robot** in the plan (X and Z of
its middle in metres). An adapter that asks for it can align its map with the floor plan.

While the linked robot vacuum reports `docked`, the robot always stands exactly in its dock, even if the reported
position is a little off.

A position that names another plan is ignored. Without a valid position the robot moves as it does without the datapoint.

### The station of a robot vacuum

A robot vacuum is a flat charging dock or a tall station that empties the robot and washes its mop. In the editor,
**Model** at the placed robot vacuum switches between them. The light bar over the niche of the station shows its
state:

| Light bar | State |
|-----------|-------|
| white | the robot cleans or drives back (`cleaning`, `returning`) |
| slowly blinking white | the station works: the robot reports `emptying`, `washing` or `drying`, or **Station works (datapoint)** tells so |
| red | the robot reports `error`, or **Fault or maintenance of the station (datapoint)** tells a problem; red comes before white |
| off | charging, charged, idle, paused, unavailable, or no datapoint is linked |

Both datapoints are optional, for states the robot does not report itself (some only say `docked` while the mop dries).
They count when they hold a number other than 0 (such as an error code), `true` or a text; empty texts and words such as
`ok`, `none` and `off` do not. A problem told in words (`Refill the water`) is also shown as a warning at the top of the
3D view and under "What's up?". With reduced motion set in the system, the bar stays white instead of blinking.

### Acknowledging a warning

Every warning at the top of the 3D view (water, smoke, gas, an alarm, an open window in the rain, a power outage …)
has a ✓ beside it, and so has the banner of a warning on another plan. A tap on ✓ acknowledges it: it disappears on
every screen, the room stops pulsing, and it is left out of "What's up?", the voice and the count at the plan picker.
It shows again only once it was OK and reports an alarm again:

- a datapoint that switches (a water, smoke or gas sensor, a contact, an alarm system): as soon as it changes again,
  i.e. went to OK and back to alarm, even if no screen was open in between;
- a measured value (a pool's pH, a level): when an open 3D view sees the warning end.

The acknowledgements are kept in `home3d.0.acknowledged` (JSON, written by the 3D views); write `{}` to show all
warnings again. A user who may not write this state acknowledges only on the screen in use. The time travel shows the
warnings of the past as they were.

### Permissions

The logged-in user needs read permission on the objects and states of the assigned datapoints, write permission on
the states to switch them, and write permission on files to save floor plans.

## Computer monitor with WinCtrl

In the furniture editor, select the WinCtrl connection datapoint and a writable Wake-on-LAN datapoint.
For **shutdown**, **restart** and **three custom buttons**, enter the trigger exactly as it is set up in WinCtrl.
The three custom buttons get a label of your choice. Only action names are passed to `winctrl.N.command`, never
arbitrary shell commands. Restart and shutdown ask for confirmation before they run.
The Windows permission to shut down is not changed.

For the picture on the 3D monitor, either assign a **screenshot datapoint** with an image URL or Base64, or use a
screenshot action that returns a PNG/JPEG/WebP data URL through `winctrl.N.response`.
For returned values, `status=2` and the matching `lastCommand` are checked; responses of other buttons do not replace
the picture.
**Request screenshot every 60 seconds** and its trigger are optional and switched off at first.
The request runs only in an open, visible and writable 3D view, while the PC is reachable and WinCtrl is idle.
The last successful capture stays visible while other commands run. This is not a background service.
For monitors linked before, add the datapoints `status`, `response` and `lastCommand`; when WinCtrl is selected anew,
they are offered automatically.

**Requirement for real screenshots:** the tested official WinCtrl companion version has no native screenshot block.
A suitable action or another image source has to be set up separately. For this, the update brings a separate
[TypeScript helper for Windows](/#/docs/adapterref/iobroker.home3d/tools/winctrl-capture/README.md) with visible screen sharing and a tray menu. Without
a running helper or another screenshot source, no new captures are made.

## Bambu Lab X1C with AMS

The X1C shows an AMS with four reels above the printer. In its device fields, **Show AMS on the printer** hides or
shows the unit, and **Choose filament colours** selects a colour for each reel or returns it to its datapoint.
Manual colours affect the visualization only. Select each AMS colour datapoint separately when using another AMS
unit; the automatic assignment uses `ams.ams.0.tray.0..3.tray_color` of the selected printer.
Selecting the Bambulab `gcode_state` also connects these four colours and `ipcam.rtsp_url`. For an existing printer,
select these datapoints in its fields or select the status datapoint again.

The camera button opens the selected **Livestream datapoint**. RTSP/RTSPS needs an external player such as VLC and a
registered protocol handler on that device. For viewing inside the page, supply a browser-compatible camera-server
URL and select Browser player (for example a go2rtc player page), Browser video, or MJPEG. Video codec support,
HTTPS mixed-content rules and the camera server's embedding permissions still apply. Streaming starts on click and
stops when the dialog closes. No camera server is installed by this feature.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.25.0 (2026-12-26)

- (bluefox) Robot vacuums: the map of a Dreame (adapter dreame with "Get Map" switched on, `map.mergedCloud`) can be aligned with the floor plan at its dock like that of a Roborock; the instance converts its positions into the plan, on the floor the robot was on while aligning (#20)

### 0.24.0 (2026-12-25)

- (bluefox) Robot vacuums: the map of a Roborock can be aligned with the floor plan at its dock (by the shape of the rooms, or moved, turned, sized and mirrored by hand); the adapter's instance then converts every position from the map into the plan and writes it to `home3d.0.robots`, so the robot drives where it really is (#20)

### 0.23.0 (2026-12-25)

- (bluefox) Boats: a lamp or a light strip over a berth with a tank under it switches again; before, a tap within a metre of the tank opened the tank
- (bluefox) Warnings can be acknowledged with ✓: an acknowledged warning disappears on every screen and shows again only once it was OK and reports an alarm again (new state `home3d.0.acknowledged`)
- (bluefox) `?quality=low` (or `high`, `auto`) in the address fixes the quality level of the 3D view, also in a kiosk browser that forgets its settings on a restart
- (bluefox) Floors at the same height (e.g. a floor of its own for the garden) stay together when the house view pulls the floors apart
- (bluefox) Own 3D objects: the shadow on the floor can be square, round or none
- (ticaki) Furniture builder: kitchen units. A base, wall or tall unit to the millimetre, its front row by row from top to bottom (drawers, doors, flaps, panels, open compartments, an oven, a dishwasher) with their heights, plinth, worktop with overhang and colour, a sink with a draining board or a hob, filler panels. The worktop and the plinth of one unit can go on over and under its neighbours, which then have none of their own, and into a corner. The help describes it step by step. A unit with an oven or a dishwasher shows its running time and "Done!" like the appliances.

### 0.22.0 (2026-12-25)

- (ticaki) Wall panel with display (NSPanel): "reachable" can also be linked with a datapoint that is on while the panel is not reachable (`info.unreachable`, role `indicator.maintenance.unreach`). The room's list of sensors then marks the panel only while it is offline, not all the time.
- (ticaki) The wall-hung toilets of the furniture library look like real ones: a bowl that hangs free of the floor, round at the front and narrowing downwards, with seat and lid at the usual height and a flush plate with two buttons. Placed ones change by themselves.
- (ticaki) Robot vacuum: with a position datapoint (JSON with `x`, `z`, `y` and `reference`, role `value.coordinates`) and optionally its direction, the robot in the 3D view drives where it really is, on the right floor, instead of in simulated lanes. While it reports `docked` it stands exactly in its dock. A button in the editor puts the dock where the robot stands, and the robot's parking position (X and Z) is shown there.
- (ticaki) Robot vacuum with station: besides the charging dock, a robot vacuum can have a tall station that empties it and washes its mop, with water tanks, a dust bag and a niche the robot parks in. A light bar shows its state: white while the robot is on its way, slowly blinking white while the station empties, washes or dries, red for a fault or maintenance, otherwise off; two optional datapoints tell that the station works or has a problem. It is in the furniture library, and "Model" changes a placed charging dock into it. The robot drives in and out at the front and cleans around the station.
- (ticaki) A robot vacuum without a position datapoint drives home in the 3D view when it is reported docked before it is drawn there, e.g. when it was carried back or "returning" was missed; before, it stopped where it was.
- (tt-tom17) New piece of furniture "District heating station": the cabinet where the heat network meets the house, with a glass card for flow and return temperature, the flow rate, the heat taken now, the meter reading and the house side (#3)
- (tt-tom17) The pipes of a district heating station can be laid by hand in the energy tool, like a cable (#3)
- (tt-tom17) New piece of furniture "District heating shaft": the cover outside where the pipes meet the network; the pipes end at it, so moving it moves their end (#3)
- (tt-tom17) The station and its shaft stand in the energy tool beside the meter and the grid point, where their pipes are laid (#3)

### 0.21.0 (2026-12-24)

- (bluefox) Technik: a Shelly battery device that sleeps between its reports (smoke, flood, H&T) no longer shows as unreachable right after each report. The Shelly adapter now writes "unreachable" together with "online" when such a device goes to sleep; both count only after 48 hours without a sign of life, as "online" did before.
- (bluefox) A deck hatch stands at its height ("Height" in the editor), e.g. on the coachroof or on the deck of an own 3D model, and opens there; before, it always stood on the floor and stayed hidden under such a deck.
- (bluefox) A boat's anchor is a Rocna now: a concave fluke with roll-bar, in true size, lying on the bow roller with its shank, hanging on the chain or dug into the seabed. The mounting height of the anchor in the editor sets the height of the roller.
- (bluefox) Anchor type in the editor: a Rocna (roll-bar), a Delta (plough) or the classic stock anchor, each lying in the roller, hanging and dug in as it does, with its own symbol in the plan.
- (bluefox) Flexible solar modules: a plan file can lay the modules of a field on a curved surface such as a boat's coachroof (`drape`: the heights of their corners), without frame and posts.
- (bluefox) Display for all devices: "For all devices" under ⚙ of the 3D view saves the display of this browser (room bar, walls, look, symbols, glass cards …) as the project's default. Every device takes it over once the next time it opens the page, a new tablet right away, and can change it on its own afterwards; "House default" brings it back at once (#12).
- (bluefox) Windows, doors and roof windows can have a name ("Kitchen window left"): their sensors, also those assigned by room, are named so in the room's list, under "What's up?", in the house check and in the counts, instead of the datapoint's name (#13).
- (bluefox) Furniture builder: "🛠 Build your own piece" at the top of the furniture library builds a cabinet (doors, drawers, plinth or feet, handles), a shelf, a table (square or round, on legs or a column), a lamp (floor, table, pendant or wall light) or a device with a screen, to your own measures in centimetres and in colours of your own, with a picture that follows every change. The pieces are kept in the pack "Own furniture" of the project, go along with its backup and floor plan files, and "Change in the builder" at a placed piece changes it everywhere it stands.
- (bluefox) More furniture: the library of the editor has some 600 more pieces in 24 packs (kitchen, bathroom, bedroom, kids' room, living room, office, home cinema, music, pets, building services, stairs, garden, workshop, vehicles, seasonal decoration and more), sorted by kind and found by room or search. They come with the adapter and need no internet.
- (bluefox) Sun hours: ⚙ Settings → ☀ Sun hours in the editor shows for a day (today, 21 March, 21 June, 21 December or any date) how long the sun shines straight through the windows of each room and onto the terrace, balcony and garden, with a strip of the day. The house shades itself with its walls, balconies and the eaves of its roof, and the houses and trees of the surroundings count when they are loaded. On a boat the heading of the compass counts, an open deck is lit like an area outside and a deck hatch lets the sun into the cabin below.
- (bluefox) 3D print: ⚙ Settings → 🧊 3D print (STL) in the editor saves the house as an STL file for a 3D printer, at 1:50, 1:87 (H0), 1:100, 1:160 (N) or 1:200: the walls with their doors and windows as openings, the floors, the stairs and the roof, in one piece or every floor on its own to lift off, furniture and outdoor areas on request. It shows the size and warns when a piece gets too big for most printers or the inner walls too thin to print.
- (bluefox) The plan on paper: a room's name and area no longer lie on the opening of a stair or on the stair itself.
- (ticaki) New window style "Gable window" for walls under the roof: a triangular or trapezoid window with a frame, from its sill up to the roof slope. Fixed glass, or a sash hung at its tall side (turn and tilt) or at the bottom (tilt) that follows the window contact and the tilt sensor.
- (ticaki) New furniture "Wall panel with display (NSPanel)": it hangs on the wall like a light switch, with a white or black housing. The display is bright while the panel is used, dim with the screensaver and dark while it is offline; a tap opens a menu with its two keys, which press a button or toggle a switch.

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>