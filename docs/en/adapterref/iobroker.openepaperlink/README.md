---
BADGE-Test and Release: https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml/badge.svg
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
---
![Logo](admin/openepaperlink.png)

# ioBroker.openepaperlink

[![Test and Release](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more
details and instructions on disabling error reporting, please refer to the
[Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Use of Sentry reporting starts
with js-controller 3.0. This adapter needs js-controller 6.0.11 or newer. What this adapter sends and how to switch it off: [Error reporting](#error-reporting-sentry).

## OpenEPaperLink adapter for ioBroker

This adapter connects [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) access points (AP) and their
electronic shelf labels (e-paper tags) to ioBroker. You design what a tag shows in the instance settings, bind texts and
values to ioBroker states, and the adapter sends the content when the states change, with care for the tag batteries.

[Deutsche Beschreibung](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/de/README.md)

**Status:** beta. The adapter runs in daily use with two access points and about 15 tags. Feedback is welcome in the
[issues](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues).

## Features

- One or more access points, found by UDP search or entered by hand; connection by WebSocket or polling.
- Every tag and access point as objects: battery, signal, last check-in, pending transfers, settings of both directions
  (alias, content mode, rotation, refresh mode, inversion, AP settings with read back).
- Layout editor in the instance settings: texts, values with format and unit, dates, boxes, lines, circles, polygons,
  images, symbols (Material Design Icons, Weather Icons), charts from history data, visibility rules, preview with live
  values.
- Two ways to the tag: firmware JSON drawn by the access point, or an image rendered by the adapter when JSON cannot draw
  the layout exactly (baseline JPEG, quality 100 without chroma subsampling, in the native size of the tag). After an image transfer the adapter compares
  the AP preview with its own image.
- Triggers per tag: on change of the states used by the layout (optionally only some of them), in an interval or by
  cron, or only by command.
- Battery protection for automatic sends: collect pause, minimum interval (by default the sleep time of the AP), no
  repeat of the same picture, quiet time, daily limit, no send while a transfer is pending.
- Pixel fonts made from Barlow for small texts: drawn in whole pixels in the image way, and as VLW files built by the
  adapter for the JSON way (firmware 3.01 or later).
- Text setting that follows the firmware of the drawing access point (TinyTTF text engine from firmware 2.95), in the
  preview and in both ways.
- Monitoring of the access points: versions, no check-in of tags, restarts and crashes, radio offline, with ioBroker
  notifications; optional hint on new firmware (off by default, the adapter never installs firmware).
- Error reporting of crashes and unexpected program errors through Sentry, without personal data and switchable off.
- AI picture: a picture from Google Gemini or OpenAI (experimental, not tested), chosen by rules from a state value
  and drawn in the colours of the tag, with daily limit, cost estimate and reuse of stored pictures.
- Templates with parameters and a library of 15 ready layouts for 296x128 and 384x168, export and import
  as JSON file without private state ids.
- Import of VIS 1 views as start layouts, including images and templates for views of the same structure.
- Script interface by `sendTo`.

## Documentation

The user guide explains every part step by step, with screenshots:
[docs/en/README.md](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) (German: [docs/de/README.md](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/de/README.md)).

1. [Requirements](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md)
2. [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)
3. [Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)
4. [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)
5. [Layout editor and library](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)
6. [Pictures](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)
7. [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)
8. [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)
9. [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)
10. [Script interface](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)
11. [Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md)
12. [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md)

![Library templates drawn by the adapter](docs/images/library.png)

## Quick start

1. In the admin, switch on the repository "Beta (latest)" and install the adapter
   ([Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)).
2. In the instance settings, tab "Access points", press "Search access points" or enter the address of each access point
   with a short key like `ap1`, then save ([Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)).
3. In the tab "Layouts", copy a template with "From library" and choose your own states
   ([Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
4. In the tab "Tags", open the tag, choose "Layout from ioBroker" as "Content type", set the layout and the trigger and
   press "Save assignment" ([Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)).
5. Press "Send probe" and watch the tag fetch its content.

Requirements: js-controller 6.0.11 or newer, admin 7.6.20 or newer, Node.js 22 or newer, an OpenEPaperLink access point
with firmware 2.85 or newer (tested with 2.85 and 3.01).

## Error reporting (Sentry)

From version 0.1.9 the adapter reports crashes and unexpected program errors to the developers through the Sentry plugin
of ioBroker. Expected conditions are never reported: an access point that is offline or restarts, radio silence,
network errors and time-outs, write guards, and errors in your layouts or input. They stay in the log, in `health.*` and
in the notifications.

- **Sent:** error type, the error message with values replaced by placeholders, the error lines in the adapter code,
  adapter, js-controller and Node.js version, operating system, how the adapter was installed (npm, GitHub, URL or file,
  without path), the anonymous installation ID of ioBroker, and, with an error report, whether the current run crashed
  (Sentry session).
- **Not sent:** IP and MAC addresses, host names, state IDs, file paths, tag names and contents, images, the log.
  The adapter removes them before sending; the Sentry project also drops IP addresses on its side.
- **Limit:** each instance sends the same error at most once a day and at most 3 reports per hour and 10 per day.
- **Switch off for this instance:** `iobroker plugin disable sentry --instance openepaperlink.0`, or the Sentry icon of the
  instance in the admin. **For the whole system:** set the diagnostic data (statistics) in the system settings to
  "none"; with "none" no adapter reports anything. After a change, restart the instance. If the plugin was off at a start,
  switch it on again with `iobroker plugin enable sentry --instance openepaperlink.0`.

More on privacy, also for the AI picture and the firmware check: [Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md).

## Help

- Questions and feedback in the forum:
  [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Bugs and wishes: [issues on GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Read [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md) first; it also says what a report should contain.

## Third-party fonts and symbols

The adapter ships fonts that are uploaded to the access points on request:

- Barlow and Signika: SIL Open Font License 1.1 (`fonts/barlow/OFL.txt`, `fonts/signika/OFL.txt`)
- Barlow Pixel (bitmap fonts made from Barlow, and the VLW files the adapter builds from them): SIL Open Font License 1.1 (`fonts/barlow-pixel/`)
- Material Design Icons (subset): Apache License 2.0 (`fonts/mdi/LICENSE`, `fonts/mdi/NOTICE`)
- Weather Icons: SIL Open Font License 1.1, names MIT (`fonts/weathericons/`)

## Third-party code

The text engine for access points with firmware 2.95 or later (`packages/render/src/tinyttf.ts`) is translated from
TinyTTF, MIT License; the notice is in `THIRD-PARTY-NOTICES.md` and in the built files. The admin interface bundles
React, MUI, Emotion, clsx, opentype.js and the Module Federation runtime (all MIT License), listed with their copyright
notices in `THIRD-PARTY-NOTICES.md`. No code is taken from the OpenEPaperLink firmware.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.0 (2026-12-12)
- (bimmi) new: states `aps.<key>.info.unreachable` and `tags.<MAC>.status.unreachable` with role `indicator.maintenance.unreach`, always the opposite of `info.online` and `status.available` (both unchanged); existing tags and access points get them at the start of the instance
- (bimmi) change: the link "Guide: AI picture" in the instance settings opens the chapter of the user guide; the short section in the README is gone
- (bimmi) fix: the sort field of the tag list shows its own label "Sort order" (in German "Sortierung"); before, the admin replaced it with its own text for "Sort by"

### 0.5.1 (2026-12-11)
- (bimmi) fix: image elements without a file path are skipped without a warning

### 0.5.0 (2026-12-11)
- (bimmi) change: removing the objects of a tag ("Delete" in the tag dialog, "Remove" under "Ghosts") keeps data points with settings of other adapters (`common.custom`, for example recording with InfluxDB or History); the dialogs name them and delete them only when ticked
- (bimmi) fix: PNG pictures with a second header or more image data than announced are refused; JPEG pictures are limited to 2048 pixels per side as well
- (bimmi) new: button "Upload picture" for image elements in the editor; PNG or JPEG up to 2 MB are stored below `openepaperlink.0.images/uploads/` and entered as adapter and path (`sendTo` command `uploadImage`)
- (bimmi) new: image elements: "Fit" (stretch, whole picture with proportions kept, fill the box and crop) and "Nearest colour of the tag, no dot pattern"

### 0.4.2 (2026-12-09)
- (bimmi) fix: tag MACs from the access point are checked (16 hex digits) before they are used as object IDs; tags with any other MAC are ignored with one warning per value

### 0.4.1 (2026-12-07)
- (bimmi) fix: plainer texts in the settings, the tag dialog, the tag card, the editor and the access point dialog; numbers in the format of the admin language
- (bimmi) fix: the tag card and "Send probe" say why nothing was sent and use the daily limit of the tag; the AP card names the entries of the AP database
- (bimmi) fix: "Generate picture now" is locked while the AI service is blocked and says why
- (bimmi) fix: no warning at start for tags without drawing AP; `status.noCheckin` is no longer orange after the start; wake-up reasons with names
- (bimmi) fix: one word per term in all eleven languages; release notes of 0.3.1 to 0.4.0 in plain words

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 bimmi <bimmi0815@googlemail.com>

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