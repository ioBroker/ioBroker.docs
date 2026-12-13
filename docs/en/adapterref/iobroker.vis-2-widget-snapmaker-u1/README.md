# Snapmaker U1 widgets for VIS 2

[Deutsch](https://github.com/Negalein/ioBroker.vis-2-widget-snapmaker-u1/blob/main/doc/de/README.md)

Beta 0.0.12 for VIS 2. Printer overview, cameras and Spoolman are included.

[Snapmaker U1 product information](https://www.snapmaker.com/en/snapmaker-u1)

## Requirements

VIS 2.20.8 or newer, js-controller 7.2.5 and Snapmaker U1 adapter 0.0.14; Spoolman must be configured in the main adapter. The widget reads native states and does not write data. A browser with ES modules and Web Components is required. Version 0.0.8 was tested with VIS 2.20.8 on an ioBroker test system.

## Test installation

When the adapter is available in the ioBroker latest repository, install it through ioBroker Admin. Create an instance of this widget adapter if one is not created automatically, then restart VIS 2. In the VIS 2 editor, add the widget from the adapter's set and select the Snapmaker U1 instance. Start with a test view and check multiple widget instances, view changes and restarts.

The widget warns that displayed values may be stale when the connection is unavailable. If nominal capacity is missing, it does not invent a fill level. The warning thresholds are below 300 g (yellow) and below 100 g (red). Optional rotation indicates a print in progress and the selected AFC lane; it does not measure actual filament movement. Lane selection still needs confirmation on the printer. The radius and 3D view are approximations using uniform spool geometry.

Filament colors accept six-digit RGB and eight-digit RGBA hex codes, with or without `#`. The widget displays the RGB part opaquely to match the AFC color; it does not visualize filament transparency.

## Printer overview and cameras

The overview shows the print job, progress (already supplied as percent), layers, Z position, four tool temperatures, bed and chamber temperatures, estimated remaining time and connectivity. Optionally select a battery state with the object picker. Missing estimates are shown as unknown. The widget is read-only.

The media widget shows the native print preview and up to two camera streams. Select the Snapmaker instance, then select each camera stream state with the object picker, for example `snapmaker-u1.0.cameras.<camera-id>.streamUrl`, and choose **WebRTC / HTML** or **MJPEG** for that camera. Leave a camera field blank if unused. Fullscreen depends on browser support. Cameras and preview URLs must be reachable by the display device; HTTPS mixed-content restrictions or stream server iframe policies may prevent display. Camera service compatibility and actual streams require testing. Automatic resolution switching is not implemented.

Camera stream states may come from any adapter; the selected state must contain an HTTP(S) URL.

## Appearance

Each widget has its own appearance settings: automatic, light or dark base theme; panel, card, text, secondary text, warning and alarm colors; font selection or a custom font family, size, weight, italic and underline. Empty color fields use the base theme. A custom font family overrides the selection; the font must be installed or otherwise available on the display device. Filament colors continue to come from Spoolman. Check contrast when choosing custom colors.

## Migration from the test adapter

The previous test package was `iobroker.vis-2-snapmaker-u1`; this package is `iobroker.vis-2-widget-snapmaker-u1`. Export all affected VIS projects before migration. Install the new package, then remove the old test adapter and reload the VIS editor. Both packages register the same component tags, so while both are installed VIS may load only the old widgets. After removing the old adapter, check existing views, settings and live data. The component tags remain unchanged; keep the project backups until verification is complete.

## Development

Run `npm ci`, `npm run lint`, and `npm test` in this repository. This package is independent and does not require the VIS 1 version. The source code is MIT licensed; see [LICENSE](https://github.com/Negalein/ioBroker.vis-2-widget-snapmaker-u1/blob/main/LICENSE).

For releases, add English changes under `WORK IN PROGRESS`, update the German README, then run `npm run release -- patch --dry` to preview. The release script prepares the version and tag locally; pushing the tag triggers the existing trusted npm publishing workflow. Older English release notes are archived in CHANGELOG_OLD.md.

## Changelog

### **WORK IN PROGRESS**

### 0.0.12

- Translate widget configuration labels into all ioBroker languages.

### 0.0.11

- Update release tooling and Dependabot configuration.

### 0.0.10

- Improve widget language fallback, documentation and Node.js requirements.
- Add code checks and maintenance automation.

### 0.0.9

- Complete translations of release notes.

### 0.0.8

- Support VIS 2.20.8 and newer.

### 0.0.7

- Prepare a verified public release.

### 0.0.6

- Prepare the first public beta with printer overview, camera and Spoolman widgets.

## License

Copyright (c) 2026 Negalein <negalein@gmail.com>. MIT; see [LICENSE](LICENSE).