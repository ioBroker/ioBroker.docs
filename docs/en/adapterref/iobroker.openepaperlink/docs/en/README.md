---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# OpenEPaperLink adapter: user guide

The adapter connects [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) access points (AP) and their
electronic price tags (e-paper tags) to ioBroker. You design what a tag shows in the instance settings. You bind texts
and values to ioBroker states, and the adapter sends the content when the states change, with care for the batteries of
the tags. Status: beta. The adapter runs daily with two access points and about 15 tags.

[Deutsche Beschreibung](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/de/README.md)

![Templates of the library, drawn by the adapter](../../docs/images/library.png)

## Features

- One or more access points, found by UDP search or entered by hand; connection by WebSocket or polling at an interval.
- Every tag and every access point as objects, with settings in both directions.
- Layout editor in the instance settings: texts, values, dates, shapes, images, symbols, charts from the history,
  visibility rules, preview with live values.
- Two transfers to the tag: firmware JSON that the access point draws, or an image that the adapter renders itself.
- Triggers per tag: on change, at an interval or by cron, or only by command.
- Battery protection: collection pause, minimum interval, no duplicate image, quiet time, daily limit.
- Buttons of the tags: acknowledge, switch a state, send a message; LED on command or by a rule.
- Library with 31 ready-made layouts in all 44 sizes of the OpenEPaperLink tags, examples with scripts, templates with parameters, export and import, import of VIS 1 views.
- Pixel fonts for small texts, text layout that matches the firmware of the access point.
- QR codes for a guest Wi-Fi, links and texts; the Wi-Fi password does not appear in preview pictures, log and export.
- AI picture from Google Gemini or OpenAI (experimental, not tested), with daily limit and cost estimate.
- Monitoring of the access points with notifications, optionally a hint about new firmware.
- Script interface with `sendTo`, Blockly blocks, notices on a tag and the picture a tag shows.

## Contents

1. [Requirements](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md)
2. [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)
3. [Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)
4. [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)
5. [Layout editor and library](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)
6. [Images](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)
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

## Quick start

1. In the admin, switch on the repository "Beta (latest)" and install the adapter
   ([Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)).
2. In the instance settings, open the tab **Access points** and press **Search access points**, or enter the address of
   each AP with a short key such as `ap1`, then save
   ([Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)).
3. In the tab **Layouts**, copy a template with **From library** and choose your own states
   ([Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
4. In the tab **Tags**, open the tag, choose "Layout from ioBroker" as **Content type**, set the layout and the trigger,
   and press **Save assignment** ([Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)).
5. Press **Send probe** and watch the tag fetch the content.

## Help

- Questions and feedback in the forum:
  [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Bugs and wishes: [Issues on GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Read [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md) first. It also says what belongs in a report.

Changes: [Changelog](/#/adapters/openepaperlink#changelog).