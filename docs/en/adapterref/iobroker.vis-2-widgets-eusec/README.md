![Logo](admin/vis-2-widgets-eusec.png)

# ioBroker.vis-2-widgets-eusec

Widgets for vis-2 that show the cameras of the [eusec](https://github.com/iobroker-community-adapters/ioBroker.eusec)
adapter ([eufy Security](https://us.eufylife.com/collections/security)). Requires eusec 3.0.2 or
later. The widgets load in vis-2 with React 18 as well as in vis-2 with React 19.

**This project is not affiliated with Anker or eufy. eufy and eufy Security are trademarks of their
respective owners and are used here only to name the cameras the widgets work with.**

## Widgets

- **Live camera**: plays the livestream while the widget is visible and stops it when it is not.
  Shows the last snapshot until the first picture arrives, or a loading animation if "While the
  stream loads" says so. Pan and tilt controls appear for cameras
  that have them, preset buttons from eusec 3.2.0 on.
- **Event popup**: invisible until one of its triggers turns true (by default `ringing` and
  `person_detected` of the camera, where they exist), then opens the livestream in a dialog and
  closes it after a set time. A trigger that turned true shortly before the view was shown (less
  than the close time ago) still opens it, so a script may switch to the view after the event. The
  same holds after the page lost its connection, for example on a tablet whose kiosk app pauses
  the page under its screensaver: a trigger that turned true meanwhile and is still true opens
  it. It opens only on the view it is placed on; place it on every view where it should appear,
  or in a view that all other views include.
- **Snapshot**: the last picture of the camera and its age. A tap opens the livestream.

The dialog of the event popup and the snapshot takes its title, size, colours and font from the
"Dialog" attribute group.

eusec offers all four preset slots of a camera, also the empty ones, and does not report which
slot holds a position. Every widget therefore shows four preset buttons; switch off the unused
ones with the attributes Show "Preset 1" to Show "Preset 4".

In every widget, pick the camera (`eusec.0.<station>.cameras.<camera>`) as "Camera"; all
states are found from there.

## What depends on the eusec version

| eusec | Behaviour |
| --- | --- |
| 3.0.2 to 3.3.x | The widget writes `start_stream`, waits for `livestream`, and writes `stop_stream` when it closes. |
| 3.2.0 and later | Preset buttons for cameras with presets. |
| 3.4.0 and later | With "livestreams on demand" switched on, opening the player starts the stream. The player reports when the picture plays, when the station is busy with another camera and when a camera does not answer. |

## Known limits

- **HTTPS:** go2rtc serves the livestream over http only. A vis-2 page opened over https cannot
  show it; the widget says so.
- **Several displays before eusec 3.4:** a widget that closes writes `stop_stream` for a stream it
  started, which also ends the picture on another display showing the same camera. With eusec 3.4
  and livestreams on demand this does not happen.
- **Two popups at once** for two cameras stack, the newest on top.

## Moving from vis2-eusec

Up to 0.1.1 this adapter was called `vis2-eusec`. ioBroker names widget adapters for vis-2
`vis-2-widgets-<name>`, so it continues as `vis-2-widgets-eusec`. vis-2 stores the name of the
widget set in every widget of a project, and the runtime only loads the sets named there. Views
built with `vis2-eusec` therefore need the new name once:

1. Install `vis-2-widgets-eusec` and delete the instance of `vis2-eusec`.
2. In the admin, tab "Files", open `vis-2.0/<project>/` and download `vis-views.json`.
3. Replace every `vis2-eusec` in the file with `vis-2-widgets-eusec` and upload it to the same
   folder.
4. Reload vis-2.

All widgets and their settings stay as they are.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 1.2.0 (2026-12-16)

- (typhosj) New attributes Show "Preset 1" to Show "Preset 4": switch off the button of a preset slot. The widgets showed a button for each of the four slots eusec offers, also for empty ones, because nobody reports which slot holds a position (reported in the forum)
- (typhosj) The three widgets show an icon in the widget palette of the editor. They had none
- (typhosj) The tooltip in the widget palette describes what each widget does
- (typhosj) A newly placed live or snapshot widget starts at 320 × 180 px, the 16:9 of a camera picture

### 1.1.0 (2026-12-10)

- (typhosj) The object dialog of the "Camera" attribute lists the cameras. It offered only channels, but eusec creates each camera as a device, so no camera could be picked (reported in the forum)
- (typhosj) New attribute "While the stream loads": shows a loading animation instead of the last event picture until the livestream plays; it stands still when the system asks for reduced motion
- (typhosj) The event popup also opens for a trigger that turned true while the page had lost its connection, for example under the screensaver of a kiosk tablet
- (typhosj) After a lost connection, the live view and the snapshot pick up what changed meanwhile (a new event picture, a stream that ended, eusec stopping or starting) instead of waiting for the next change

### 1.0.0 (2026-11-12)

- (typhosj) The live view no longer opens with a focus ring around the close button; the dialog itself takes the focus, and Tab still reaches the button
- (typhosj) The live view shows the last event picture uncropped while the stream loads, in the same framing as the video, instead of cutting it to fill the widget
- (typhosj) A widget no longer stops a livestream that another display had started (eusec before 3.4, or with on-demand streaming switched off)
- (typhosj) Devices with a compatibility stream are recognised however their serial numbers are written in the eusec settings
- (typhosj) When the camera of a widget changes at runtime, the new camera starts instead of the widget reporting an ended stream
- (typhosj) A live widget outside the visible area no longer starts a stream for a moment
- (typhosj) The 360° button sits in the middle of the direction pad instead of the top left corner
- (typhosj) A change of the pan and tilt display setting takes effect without reloading the view
- (typhosj) Pressing a control in a dialog and releasing the mouse outside it no longer closes the dialog
- (typhosj) Escape closes only the dialog in front when several are open
- (typhosj) Choosing another camera for the event popup in the editor replaces the triggers that were filled in for the previous camera
- (typhosj) The age of a snapshot reads "1 minute ago" instead of "60 seconds ago"

### 0.2.0 (2026-10-18)

- (typhosj) Renamed from vis2-eusec to vis-2-widgets-eusec; views built with vis2-eusec need the new name once, see "Moving from vis2-eusec"

### 0.1.1 (2026-10-13)

- (typhosj) The widgets are translated into all eleven languages of ioBroker
- (typhosj) The keyboard focus stays inside the livestream dialog while it is open

## License

MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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