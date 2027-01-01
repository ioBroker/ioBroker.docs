---
BADGE-Test and Release: https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml/badge.svg
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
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
- QR code: access to a guest Wi-Fi, a link or a text, drawn large enough to scan; the Wi-Fi password does not appear in
  preview pictures, log, error reports and exports.
- Buttons of the tags: acknowledge, switch a state, send a message through a messaging adapter; LED on command or as long
  as a condition holds.
- Templates with parameters and a library of 31 ready layouts in all 44 sizes of the OpenEPaperLink tags, examples with scripts, export and import
  as JSON file without private state ids.
- Import of VIS 1 views as start layouts, including images and templates for views of the same structure.
- Script interface by `sendTo`, Blockly blocks, notices on a tag and the picture a tag shows.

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
13. [Examples](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md)
14. [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md)
15. [Pages](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md)
16. [Notice, Blockly and tag image](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)
17. [QR code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)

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
React, MUI, Emotion, clsx, opentype.js, uqr and the Module Federation runtime (all MIT License), listed with their copyright
notices in `THIRD-PARTY-NOTICES.md`. No code is taken from the OpenEPaperLink firmware.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (bimmi) new: pages: a tag shows up to 8 layouts (`tags.<MAC>.content.pages`, section "Pages" in the tag dialog). Page 1 is the assigned layout, pages 2 to 8 have their own layout, parameters, trigger and an optional condition. Every page change is a send
- (bimmi) new: page plan with times of day and weekdays or a cycle of minutes per page; plan changes keep the quiet time, the minimum interval and the daily limit of page 1. The dialog shows how many sends a day the plan needs
- (bimmi) new: buttons can turn the pages (next, previous, page of the plan or a fixed page); after a press or a page command the tag returns to the plan page after 10 minutes (adjustable, 0 = stay). Commands `cmd.pageNext`, `cmd.pagePrev`, `cmd.pageHome`, `content.page` and the messages `page`, `setPages`, `getPagePlan`
- (bimmi) new: messages of the monitoring through a messaging adapter (telegram, pushover, signal-cmb, whatsapp-cmb, email, pushsafer, gotify), section "Messages" in the tab "Monitoring": one message per incident and one when it is over, bundled per minute, at most 6 an hour and 24 a day, battery messages held at night (22:00 to 07:00, adjustable). Default stays "Only ioBroker notifications"
- (bimmi) new: ioBroker notifications for a low tag battery (`tagLowBattery`) and for an access point that is not reachable for 10 minutes (`apUnreachable`), switchable like the other events
- (bimmi) new: battery forecast per tag from a daily recording in the data folder of the instance (months with range, step texts for tags with voltage steps), shown in the tag dialog ("Battery and radio"), on the tag card and in `tags.<MAC>.status.batteryForecast*`
- (bimmi) new: radio check per tag over 7 days (`status.signalCheck`, `status.weakSignal`, `status.rssiMedian`), chip "Weak radio" on the tag card
- (bimmi) new: notice page: `sendTo('notice')` or `tags.<MAC>.cmd.notice` shows a short notice (title, symbol, text) in the size of the tag for at least the given seconds, optionally with the LED; a button press acknowledges it, then the tag returns to its page. Not in the quiet time, at most 10 notices per tag and day (instance setting), `noticeEnd` ends it
- (bimmi) new: Blockly blocks in the category sendTo: show and end a notice, change the page, send a tag, assign a layout, flash the LED, tag command, get the tag image
- (bimmi) new: `sendTo('getTagImage')` returns the picture a tag shows (read from the AP) as a PNG file, for example to send it by Telegram; examples `oepl-notice-doorbell`, `oepl-notice-washer`, `oepl-telegram-image`
- (bimmi) new: all `sendTo` commands with `mac` also take `tag`, the name of the tag; new command `send` (like `cmd.send`)
- (bimmi) new: 573 more Material Design Icons (746 in total) in the new symbol font oepl-mdi-3.ttf; only layouts with the new symbols need it on the access points, otherwise they go as an image
- (bimmi) new: symbol selection with groups and search in German and English; the adapter chooses the symbol font, symbol and variants can mix all Material Design Icons
- (bimmi) new: AP settings, "Fonts and space": table of all fonts with a comparison of all access points and the layouts that use them; "Align fonts" uploads missing fonts to all access points after one confirmation
- (bimmi) new: QR code element in the layout editor: Wi-Fi access, link or text, always black on white with the required margin and never smaller than readable (3 pixels per module)
- (bimmi) new: library templates "Guest Wi-Fi" and "Link as QR code" in all sizes that can hold a readable code (31 templates in total); user guide chapter "QR code" with an example for the adapter unifi
- (bimmi) new: the password of a Wi-Fi code comes from a state or a parameter of the tag and works only in the code; preview pictures cover the code (in the picture read from the access point and in `getTagImage` every QR code), log, error reports and exports never contain the password
- (bimmi) new: command `checkQr` and `qr: <reason>` in `content.warning` say why a code is missing or hard to read
- (bimmi) fix: the state of notices and pages is kept in the private data folder of the instance instead of the public files; error messages for unreadable JSON no longer quote its text
- (bimmi) fix: the size estimate of the editor for the image way uses the test values of the parameters also with live values
- (bimmi) change: `help` lists all 59 commands with a short text; user guide chapter "Script interface" has the full list

### 0.9.0 (2026-12-18)
- (bimmi) new: library templates for tags mounted turned by 90 degrees (field "Mounting" in the dialog "From library"); a layout with the swapped size of the tag is drawn upright and sent as a turned image, the tag dialog sets the mounting direction
- (bimmi) new: the texts of the library templates come in the system language of ioBroker (de, en, es, fr, it, nl, pl, pt; other languages stay English). The first start also changes copied templates, but only texts you have not edited; the instance setting "Keep the texts of the library templates in English" switches this off and changes them back
- (bimmi) fix: a change of the rotation (180 degrees) now also reaches tags whose content is sent as an image: the adapter sends the image once more. `settings.rotate` no longer accepts 1 and 3 on displays that are not square, the AP breaks the image with them
- (bimmi) fix: when another AP takes over the drawing of a tag, rotation (180 degrees), look-up table and inversion go along, also for contents the AP draws itself (JSON)
- (bimmi) new: button presses of tags with buttons as states below `tags.<MAC>.events` (time per button, last button, counter, "last acknowledged"); each press counts once, also with several APs
- (bimmi) new: actions per button (`tags.<MAC>.settings.buttons`): acknowledge, write or toggle a state, send a message through an installed messaging adapter (telegram, pushover, signal-cmb, whatsapp-cmb, email, pushsafer, gotify)
- (bimmi) new: after a button press the adapter sends the assigned layout again when it changed, also in the quiet time and within the minimum interval; above the daily limit at most 20 such images per tag and day (instance setting), a held back one comes later (`events.imageDue`)
- (bimmi) new: value format "Time since" ("3 days ago", "5 hours ago") and "Days since" in conditions; with the trigger "On change" the tag is redrawn when such a text changes
- (bimmi) new: library template "Acknowledge": shows how long ago a button was last pressed, with a bar "due" after a number of days; the tag dialog fills in the state of the tag
- (bimmi) new: LED of the tags by `cmd.led`, `cmd.ledStop` and `sendTo` (`led`, `ledStop`), and by a rule (`tags.<MAC>.settings.led`) that flashes as long as a condition holds, stops after a button press and has a daily limit; LED commands and images go to the tag one after the other
- (bimmi) new: sections "Buttons" and "LED" in the tag dialog, user guide chapter "Buttons and LED"
- (bimmi) fix: both APs report each transfer, the second report about half a second later; when it came while the next content was being sent, that content was marked as shown before the tag had fetched it
- (bimmi) fix: when a value changed and changed back while a transfer was open, the value in between went out afterwards and stayed on the tag; a waiting command or press now goes out with the content of now

### 0.8.0 (2026-12-17)
- (bimmi) fix: `cmd.send` with unchanged content makes the tag draw it again (AP command "refresh" after the upload, for image content when the AP keeps `/current/<MAC>.raw`) and no longer ends in "not shown in time"
- (bimmi) fix: with the trigger "In an interval" a chart no longer sends on its own in the rhythm of its time sections (about every 6 min for 24 h on 250 px), on top of the interval; it is drawn with each scheduled send. "On change" keeps redrawing the chart. A scheduled time that falls on the catch-up after the quiet time no longer sends twice
- (bimmi) new: the tag dialog shows how often the tag sends automatically at most and how many sends today were automatic and by hand; new state `content.sendsTodayAuto` (automatic sends today); user guide entry "Daily limit reached by noon"
- (bimmi) fix: when the AP drops a content as identical to the image the tag shows (image content, or changed content drawn the same), the adapter no longer reports "not shown in time": after `cmd.send` the tag draws it again (image content only if the AP keeps `/current/<MAC>.raw`), after automatic sends the content counts as shown
- (bimmi) fix: with AP firmware 3.01 or later the AP message "same image" counts only when the next tag message of the AP names the same tag; a lost "Updating" line no longer marks another tag as shown
- (bimmi) fix: the tag dialog shows "not counted yet" instead of 0 automatic sends while `content.sendsTodayAuto` has no value of today, and no longer shows the sends of an earlier day
- (bimmi) fix: "refresh" after `cmd.send` is no longer undone when the AP finishes a draw of the same content at the same moment

### 0.7.0 (2026-12-13)
- (bimmi) new: the template library comes in all 44 sizes of the OpenEPaperLink tags; small tags show less, large tags use larger text
- (bimmi) new: the dialog "From library" starts with the size of the selected tag; sizes of your own tags first, then all sizes, sizes outside the list from 128x64 with a hint
- (bimmi) new: colour "Accent": red on tags with red, yellow on tags with yellow, black otherwise; "Doors and windows" uses it for open contacts
- (bimmi) change: layouts and tags may be up to 2048 pixels per side (before 1024), for the 1360x480 tags
- (bimmi) change: the templates are built when the library is opened; the folder lib/library is gone from the package
- (bimmi) new: examples with scripts in JavaScript and Blockly: meal plan (calendar and Telegram), shopping list Bring, shopping list Alexa, pinboard (Telegram), waste and appointments, countdown, battery watch (device-watcher), device progress (device-reminder); templates "Weather of the day", "Solar power", "Heating by room", "Ventilation hint", "Grill thermometer" and "Server status" without a script; new chapter "Examples" in the user guide
- (bimmi) new: wrapped texts have the field "Most lines"; a longer text ends with "..."
- (bimmi) new: second symbol font oepl-mdi-2.ttf for the new templates; upload it to your access points (AP settings, "Fonts and space"), otherwise these layouts go as an image
- (bimmi) new: user guide section "Backup": what the ioBroker backup contains and what not

### 0.6.1 (2026-12-13)
- (bimmi) fix: the layout editor opens with live values; test values stay one click away and still apply to parameters
- (bimmi) fix: user guide: start of the editor with live values, where the layout files are shown in the admin, and the message for an assigned layout that no longer exists
- (bimmi) fix: new contact address of the author

### 0.6.0 (2026-12-12)
- (bimmi) new: states `aps.<key>.info.unreachable` and `tags.<MAC>.status.unreachable` with role `indicator.maintenance.unreach`, always the opposite of `info.online` and `status.available` (both unchanged); existing tags and access points get them at the start of the instance
- (bimmi) change: the link "Guide: AI picture" in the instance settings opens the chapter of the user guide; the short section in the README is gone
- (bimmi) fix: the sort field of the tag list shows its own label "Sort order" (in German "Sortierung"); before, the admin replaced it with its own text for "Sort by"

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 bimmi <github@bsigned.de>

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