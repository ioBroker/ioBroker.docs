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
### **WORK IN PROGRESS**

- (bluefox) Robot vacuum map: "Align automatically" also finds the map's size, within 8 % of the size set in the form. A robot's map is often a few per cent off (98 % on a Qrevo Curv); laid at the wrong size it lay some 10 cm off.

### 0.30.0 (2026-12-28)

- (ticaki) Style "Homely real": a sliding door of glass in an outer wall lets the daylight in, as a door of glass does, and a front door with glass through its panel. No shader warning on Windows (Direct3D) any more.
- (ticaki) A closed door of glass between two rooms lets the light through like an open door: the light of the lamps in every style, and the daylight in "Homely real".
- (ticaki) Sunlight: with "Sunlight on walls and doors too" the sun also shines through the glass of a front door with glass, and on through a door of glass behind it into the next room. The house's own shade on the windows is worked out faster in a large house.
- (ticaki) Furniture packs: 138 pieces no longer flicker when the camera moves (wall fireplace, painting with picture light, mats, glass wall, pellet boiler, dishwashers and others). Two parts of a different colour shared a face; they now lie 2 mm apart, less in a thin mat.
- (ticaki) Wall light: two more forms under "Form" in the editor. "Light panel": the whole face glows, in any size (a panel of 120 × 30 cm on the wall). "Indirect, up and down": a white housing with a strip of light on its top and one below; it lights the wall above and below it and hardly the room, and of the light itself nothing is seen from the front. Neither shows the point of light of the wall light with a shade.
- (ticaki) LED strip: "One line of light (COB)" in the editor. Such a strip glows as one line and shows no points of light in 3D, for accents on furniture and devices.
- (ticaki) Solar field on the ground: "Fill face" no longer makes a field of 69260 modules that hangs the browser. The ground has no edges to fill, so the button is off there, and a field never has more modules than the form takes (40 rows of 60). A plan saved with such a field opens again; set its rows and columns once to repair it.

### 0.29.0 (2026-12-27)

- (tt-tom17) District heating station: the pipes inside the house. A riser where the station stands, through every floor, and from it a branch to each radiator along the floor and up to its foot, flow red and return blue; shown while a floor is open. The new piece "Service shaft" (library "heating", 0.30 × 0.30 × 2.50 m, a clear duct whose media show inside) moves the riser: placed on the station's floor, the trunk runs from the station to it and the pipes go up there; placed on another floor, they come up at it. The shaft knows which media run through it (heating, electricity, water, data, as checks in the editor); today only the heating uses it, the plan keeps the others. Trunk and every branch can be laid by hand in the energy tool, like a cable, under "<station> → <radiator>". The pipes to a radiator that does not heat rest, and the riser runs only towards floors where one heats. A floor at the same height as the station's hangs on the station itself; the pipes belong to the first station of the house; a pack's radiators (towel radiator, tall design radiator) get a branch too; choosing a heating line in the energy tool takes the plan to its floor.
- (ticaki) Sunlight through windows: the house itself shades them. Under the eaves, below a balcony or behind another part of the house a window gets less sun or none, and its patch in the room is cut where the shade lies on the glass. With "Sunlight on walls and doors too", not on the tablet level.
- (ticaki) With the same switch the sun also shines through a door of glass in an outer wall, and a window that is no rectangle lets it in through its own shape: a gable window's triangle, glass up under the roof, a porthole.
- (ticaki) New style "Homely real" (⚙ → 🎨): nothing is brightened. Every room is only as light as the sky outside, its windows, blinds, open doors and lamps make it: warm in the morning and evening, cold under clouds, dark at night but for the lamps. The style follows the sun by itself.

### 0.28.0 (2026-12-27)

- (bluefox) 3D view: the contact or tilt sensor of a window or door shows "open"/"closed" in a room's list also without a device class; a contact with the role `sensor.contact` showed "free" like a motion sensor (#22)
- (ticaki) The soft shadow on the floor along the walls: a short piece of wall between a door and a corner no longer casts a dark bar into the room, and beside doors the shadow runs out softly. Corners at any other angle than a right one no longer show dark wedges.
- (ticaki) New furniture "Frame for sockets and switches (55 mm)": one to four fields, horizontal or vertical, in the wall or surface-mounted. Each field is a Schuko socket, a switch, a double switch, a dimmer, a blind switch, a double network socket, an aerial socket, a blank cover, a cavity wall box flush with the wall (for a relay behind it, without a frame) or a device of Homematic IP (HmIP-BSL with its two lights, HmIP-WRC6, HmIP-WTH and HmIP-STHD with the values on their display, HmIP-STH), and is linked to its own device.
- (ticaki) A light whose colour datapoint is a list of colour names (signal lamps of Homematic IP) shows the right colour; a colour picked freely becomes the nearest of them.
- (ticaki) Sunlight through windows and roof windows also falls on walls and doors and through open doors into the next room, and through the sidelights of a front door; a low sun, whose light meets a wall before it reaches the floor, showed nothing before. "Sunlight on walls and doors too" in the settings switches it off; on the tablet level it stays off, and on a boat with a compass it is off until switched on there.
- (ticaki) The patches of sunlight on the floor end in a straight line at the walls; before, their edges there were stepped.
- (ticaki) Editor, ⚙ Settings → Weather & warnings: a light sensor outside (lx, lux or W/m²), e.g. of a weather station, says how strongly the sun shines through the windows. Without one the clouds of the weather entity decide, as before.

### 0.27.0 (2026-12-26)

- (bluefox) Editor: every datapoint field of a glass card (start, pause, battery, the rooms of a robot vacuum …) and of the other modules has the button "ioBroker …", which chooses the datapoint in the object browser and connects it at once
- (bluefox) Robot vacuums: a Dreame cleans a single room from its glass card; its room's checkbox chosen at "Clean room" becomes a button that selects the map, ticks only this room and starts

### 0.26.0 (2026-12-26)

- (bluefox) Editor: "⚙ Settings → 📍 Find" lists all furniture and devices of every floor with their room and a search field; a click switches to the floor, selects the piece, brings it to the middle and lets an orange ring blink around it (a robot vacuum under a table is found again)
- (bluefox) Robot vacuums: the state of a Dreame (`status.state` or `status.status` of the adapter dreame) is read by its own numbers, no longer by those of a Roborock; "charging completed" now counts as docked, washing, drying and emptying let the station light blink

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>