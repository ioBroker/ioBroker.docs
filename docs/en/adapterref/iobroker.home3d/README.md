---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
---
![Logo](admin/home3d.svg)

# ioBroker.home3d

3D floor plan editor and live visualization for ioBroker. The interface runs entirely in the **web adapter**, like
vis-2: no server of its own, no port of its own, no access key of its own.

## Usage

After the installation:

|                                                  | Address                                            |
|--------------------------------------------------|----------------------------------------------------|
| Interface (3D view and editor)                   | `http://<server>:8082/home3d/index.html`           |
| Kiosk (wall tablet, without the bars at the top) | `http://<server>:8082/home3d/index.html?kiosk`     |
| Only the 3D card (as an iframe in vis)           | `http://<server>:8082/home3d/index.html?view=card` |
| Another project (see below)                      | `http://<server>:8082/home3d/index.html?project=<id>` |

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

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.14.0 (2026-12-11)

- (bluefox) New lamps: ceiling spots and floor spots. One item stands for a whole row or grid of spots that one light switches together; the spots per row, the rows and the spacing are set in the editor, the light colour comes from the light or is chosen (warm, neutral or cool white, colours, any colour). Ceiling spots shine down and can be lowered under wall cabinets; floor spots sit flush in the floor or the terrace and shine up.

### 0.13.0 (2026-12-11)

- (bluefox) Surroundings from map data: the editor (⚙ → Surroundings) fetches the neighbouring houses, roads, paths, meadows, woods, water and trees around the house from OpenStreetMap once (address search, a radius of 50–400 m, or a file with map data) and stores them in the plan; the 3D view draws them in the colours of every style, the editor under the floor plan. "Lay onto the house" and "North from the map" place them on the house.

### 0.12.0 (2026-12-10)

- (bluefox) Names of devices and rooms are taken in the system's language (before: German, else English).
- (bluefox) Device names are shown as they were given: no longer cut by the name of the ioBroker room in front ("Schlafzimmer Licht" showed as "Licht", which looked like the channel's name), and a name given to the device in the plan counts everywhere (room panel, quick menu …), not only on its label in 3D.
- (bluefox) Announcements on selected screens: `home3d.0.announce` takes words, or JSON with `message` and `screens`; a screen is named in the editor (voice control) or with `?screen=` in the address, the named ones are listed in `home3d.0.screens`.

### 0.11.0 (2026-12-10)

- (bluefox) Camera cockpit: camera wall, motion trail, detection pins at the cameras and the live director that flies to the door when the doorbell rings (switched on per browser, on a tablet with `?director`).
- (bluefox) A camera's motion and detection sensors and a car's datapoints are found on the same ioBroker device.
- (bluefox) Car card over the parked car with charge, range, charging and buttons for climate, charging and lock.
- (bluefox) Phone view: a bar at the bottom with 3D, rooms as cards, "What's up?" (warnings, open windows and doors, unlocked locks, lights and music on, device health, each settled with one tap) and the house check (`?phone` forces it).
- (bluefox) House check before leaving or going to bed: goes through what is open, unlocked or on one by one and flies the view to each; on larger screens from the chip beside "Time travel".
- (bluefox) The room bar is available on every screen (menu "Show").
- (bluefox) On a phone the header takes two rows: ⚙ beside the logo, the version is left out.
- (bluefox) Colour and material per piece of furniture: cover or front, wood, light parts (mattress, worktop) and metal, from materials such as linen, oak, walnut, concrete or brass or in a colour of one's own; shown by the homely styles, the neon styles keep their look.
- (bluefox) Furniture that moves with a datapoint: the standing desk's top, the TV lift, the adjustable bed's head section, wardrobe and cabinet doors and drawers on a contact.
- (bluefox) The plain fridge opens its doors in 3D on two door sensors, the fridge above and the freezer below; the warning "Fridge open" counts both.

### 0.10.0 (2026-12-03)

- WinCtrl monitor: restart, three named action buttons, picture on the screen and a configurable screenshot request.
- A running WinCtrl command blocks further commands and the automatic screenshot request.
- Separate Windows helper with screen sharing, a local request connection and JPEG upload to ioBroker.
- Bambu Lab X1C as 3D furniture with a live card and the datapoints of the Bambu Lab adapter.
- Fun extras: Kuzya the little house spirit with walking, climbing and broom animations.
- (bluefox) `home3d.0.show` reacts again after its description changed (the socket of web has no `extendObject`); names and descriptions of `show` and `places` in all 11 languages.
- (bluefox) The detail dialog of a camera takes the whole width of the screen.
- (bluefox) The texts of the page are there in all 11 languages of ioBroker (before: German, English and Russian).
- (bluefox) An exported floor plan without a name is called `floor-plan` instead of `grundriss`.

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>