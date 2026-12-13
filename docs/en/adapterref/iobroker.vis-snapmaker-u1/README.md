# Snapmaker U1 widgets for VIS 1

[Deutsch](https://github.com/Negalein/ioBroker.vis-snapmaker-u1/blob/main/doc/de/README.md)

Beta 0.0.14 for VIS 1. Printer overview, cameras and Spoolman are included.

[Snapmaker U1 product information](https://www.snapmaker.com/en/snapmaker-u1)

## Requirements

VIS 1.5.6 or newer, js-controller 7.2.5 and Snapmaker U1 adapter 0.0.14; Spoolman must be configured in the main adapter. The widget reads native states and does not write data. A browser with ES modules and Web Components is required; the VIS 1 Cordova app is not supported by its host. Version 0.0.10 was tested with VIS 1.5.6 on an ioBroker test system.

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

## Appearance

Each widget has its own appearance settings: automatic, light or dark base theme; panel, card, text, secondary text, warning and alarm colors; font selection or a custom font family, size, weight, italic and underline. Empty color fields use the base theme. A custom font family overrides the selection; the font must be installed or otherwise available on the display device. Filament colors continue to come from Spoolman. Check contrast when choosing custom colors.

## Development

Run `npm ci`, `npm run lint` and `npm test` in this repository. This package is independent and does not require the VIS 2 version. The source code is MIT licensed; see [LICENSE](https://github.com/Negalein/ioBroker.vis-snapmaker-u1/blob/main/LICENSE).

For releases, add English changes under `WORK IN PROGRESS` and run `npm run release -- patch --dry` to preview. The release script prepares the version and tag locally; pushing the tag triggers the existing trusted npm publishing workflow. Older release notes are archived in CHANGELOG_OLD.md.

## Changelog

### **WORK IN PROGRESS**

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