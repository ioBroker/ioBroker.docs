# Snapmaker U1 widgets for VIS 1

[Deutsch](https://github.com/Negalein/ioBroker.vis-snapmaker-u1/blob/main/doc/de/README.md)

Beta 0.0.24 for VIS 1. Printer overview, cameras and Spoolman are included.

[Snapmaker U1 product information](https://www.snapmaker.com/en/snapmaker-u1)

> **Safety notice:** Manual X/Y/Z movement and homing (including Home All) have been removed. During testing, a manual Z move could bring the print bed into contact with the toolhead. Reported coordinates and travel limits do not guarantee physical clearance. Use main adapter v0.0.16 or newer to also disable old ioBroker axis commands. Print preview, Pause and Resume remain available.

## Print history

**Snapmaker U1 Druckhistorie** shows up to ten recent jobs, with filenames, results, reported print durations, and thumbnails where available. Requires Snapmaker U1 adapter 0.0.17 or newer and its `printer.history.jobs` state. Moonraker must have history available, and preview URLs must be reachable by the display. The card does not store history, issue any commands, or show old jobs while the chosen printer is offline.

## Print preview

**Snapmaker U1 Print Preview** shows the current G-code thumbnail from the selected Snapmaker U1 instance, without a camera or a printer dashboard. Enable print preview in the main adapter; the file needs an embedded thumbnail and the display must be able to reach the image URL. The preview is read-only and can be enlarged to fullscreen.

## Pause and resume

**Snapmaker U1 Print Controls** sends Pause or Resume after an explicit confirmation through the main adapter. Requires Snapmaker U1 adapter 0.0.15 or newer, explicit PAXX12 mode and permission to write the corresponding job states. Only the matching action for the current job is available. The widget shows success only after the printer state changes; if there is no confirmation, verify the printer before retrying. No commands are sent in edit mode.

## Chamber light

The Print Controls widget offers a light button when the main adapter supports chamber lighting and the selected PAXX12 printer reports `led cavity_led`. The button is disabled if the printer or status is unavailable and in edit mode. It displays the printer-reported state; a request is confirmed only when that state changes. Chamber light control requires main adapter v0.0.19 or newer.

## Temperature history

**Snapmaker U1 Temperature History** shows live curves for four nozzles, the print bed and the enclosure, if available. Select a display range of 5–60 minutes. With main adapter 0.0.22 or newer, when it supplies Moonraker's existing temperature cache, the widget loads it on opening and continues with live readings. Moonraker normally keeps about 20 minutes in memory; the cache is lost on printer restart and its actual length depends on the printer. No History, SQL or InfluxDB adapter is required. If the cache is unavailable, the graph starts when opened. Missing readings remain gaps. Each curve and its legend marker share a configurable color under Appearance.

The control widget’s **Hide title** and **Hide status text** options work independently. Confirmation prompts and errors remain visible. The editor previews the runtime layout with controls disabled. The printer overview shows unavailable values while the printer connection is offline or unknown.

## Single camera

**Snapmaker U1 Single Camera** displays one stream without a print preview. Add it twice to position and resize two cameras independently. In each widget, choose a state containing an HTTP(S) stream URL and the matching mode (**WebRTC / HTML** for an embedded camera page, or **MJPEG** for a direct image stream). The fullscreen button expands the selected camera when the browser permits fullscreen. The existing combined widget is still available.

Select the Snapmaker U1 instance in the single-camera widget. Existing widgets without an instance selection use `snapmaker-u1.0`. When the selected adapter reports that the printer is offline, camera streams are replaced with a message and reloaded when it reconnects. An unknown connection state does not block the stream. This check monitors the printer connection, not the availability of an unrelated camera server; browsers do not reliably report cross-origin iframe failures.

## Compact status tile

**Snapmaker U1 Compact Status** shows the print status, filename, progress and remaining time in a compact, read-only tile. It updates live and hides stale print values when the connection is unavailable. Place it independently of the preview and cameras.

## Requirements

VIS 1.5.6 or newer, js-controller 7.2.5 and Snapmaker U1 adapter 0.0.14; Spoolman must be configured in the main adapter. Display widgets read native states. The separate Print Controls widget can send Pause or Resume and can control a detected chamber light. A browser with ES modules and Web Components is required; the VIS 1 Cordova app is not supported by its host. Version 0.0.10 was tested with VIS 1.5.6 on an ioBroker test system.

## Test installation

When the adapter is available in the ioBroker latest repository, install it through ioBroker Admin. Create an instance of this widget adapter if one is not created automatically, then restart VIS. In the VIS 1 editor, add the widget from the **snapmaker-u1** set and select the Snapmaker U1 instance. Start with a test view and check multiple widget instances, view changes and restarts. A browser refresh or cache clear may be needed after updating.

The instance field suggests discovered Snapmaker U1 instances and also accepts manual input, such as `snapmaker-u1.0`, if the list is unavailable. Re-select the widget after the connection is established to refresh its suggestions.

When updating an existing VIS 1 widget set, restart the VIS 1 instance and wait until it is running; then run `iobroker upload vis widgets` on the ioBroker host and hard-refresh the editor. VIS 1.6.1 copies installed widget files on startup but may not upload changed widget files when its widget-set configuration has not changed. This command uploads the synchronized VIS widget files; it does not install the new adapter version, so update the adapter first.

Existing VIS 1 views that use the former VIS 1 web-component widget have a compatibility template intended to preserve their settings; this path must be tested on the actual server. Export the VIS projects before updating. A VIS 2 view that used the VIS 1 adapter's web-component widget must be changed to use the VIS 2 adapter's widget; the two widgets have different saved types. The VIS 2 adapter's web component may still be listed under Web components in VIS 1.

The widget warns that displayed values may be stale when the printer connection is unavailable. If nominal capacity is missing, it does not invent a fill level. The warning thresholds are below 300 g (yellow) and below 100 g (red). Optional rotation indicates a print in progress and the selected AFC lane; it does not measure actual filament movement. The radius and 3D view are approximations using uniform spool geometry.

Filament colors accept six-digit RGB and eight-digit RGBA hex codes, with or without `#`. The widget displays the RGB part opaquely to match the AFC color; it does not visualize filament transparency.

## Printer overview and cameras

The overview shows the print job, progress (already supplied as percent), layers, Z position, four tool temperatures, bed and chamber temperatures, estimated remaining time and connectivity. Optionally select a battery state with the object picker. Missing estimates are shown as unknown. The widget is read-only.

The media widget shows the native print preview and up to two camera streams. Select the Snapmaker instance, then select each camera stream state with the object picker, for example `snapmaker-u1.0.cameras.<camera-id>.streamUrl`, and choose **WebRTC / HTML** or **MJPEG** for that camera. Leave a camera field blank if unused. Fullscreen depends on browser support. Cameras and preview URLs must be reachable by the display device; HTTPS mixed-content restrictions or stream server iframe policies may prevent display. Camera service compatibility and actual streams require testing. Automatic resolution switching is not implemented.

Camera stream states may come from any adapter; the selected state must contain an HTTP(S) URL.

The spool image size is adjustable from 40 to 240 pixels (default 120). In Print Controls, hide the title and job details for a compact layout; confirmations and important status messages remain visible.

## Appearance

Each widget has its own appearance settings: automatic, light or dark base theme; panel, card, text, secondary text, warning and alarm colors; font selection or a custom font family, size, weight, italic and underline. Empty color fields use the base theme. A custom font family overrides the selection; the font must be installed or otherwise available on the display device. Filament colors continue to come from Spoolman. Check contrast when choosing custom colors.

## Development

Run `npm ci`, `npm run lint` and `npm test` in this repository. This package is independent and does not require the VIS 2 version. The source code is MIT licensed; see [LICENSE](https://github.com/Negalein/ioBroker.vis-snapmaker-u1/blob/main/LICENSE).

For releases, add English changes under `WORK IN PROGRESS` and run `npm run release -- patch --dry` to preview. The release script prepares the version and tag locally; pushing the tag triggers the existing trusted npm publishing workflow. Older release notes are archived in CHANGELOG_OLD.md.

## Changelog

### **WORK IN PROGRESS**

### 0.0.25 (2026-12-28)

- Restore the temperature chart from the printer’s existing memory after reopening.

### 0.0.24 (2026-12-25)

- Keep only the seven most recent release notes in adapter metadata.

### 0.0.23 (2026-12-22)

- Match the control widget's editor preview to the runtime layout and center the buttons.

### 0.0.22 (2026-12-21)

- Hide stale printer readings while offline and add an option to hide the print control title.

### 0.0.21 (2026-12-20)

- Show a camera placeholder when the selected printer is offline and reload the stream after reconnection.

- Add optional chamber light control using the main adapter’s detected, confirmed light state.

- Add adjustable spool size, improve the low-fill spool shape and allow hiding ordinary control status text.

### 0.0.20 (2026-12-18)

- Update repository metadata and the jsdom development dependency.

### 0.0.19 (2026-12-16)

- Add read-only history for up to ten recent Moonraker print jobs, with results, duration and optional previews.

### 0.0.18 (2026-12-16)

- Safety: Remove manual X/Y/Z movement and homing (Home All).
- Add a dedicated print preview and confirmed Pause/Resume controls without manual axis movement.

### 0.0.17

- Add live temperature history for four nozzles, the print bed and the enclosure with configurable colors.

### 0.0.16

- Add a standalone camera widget with MJPEG, WebRTC / HTML and fullscreen.

### 0.0.15

- Add a compact, read-only Snapmaker U1 status tile.

### 0.0.14

- Add lint checks, release tooling and dependency maintenance.

### 0.0.13

- Translate widget configuration labels into all ioBroker languages.

### 0.0.12

- Improve widget language fallback, documentation and Node.js requirements.

### 0.0.11

- Complete translations of release notes.

### 0.0.10

- Support VIS 1.5.6 with a compatible data connection and editor settings.
- Remove the unnecessary VIS 2 restart and unused configuration value.

## License

Copyright (c) 2026 Negalein <negalein@gmail.com>. MIT; see [LICENSE](LICENSE).