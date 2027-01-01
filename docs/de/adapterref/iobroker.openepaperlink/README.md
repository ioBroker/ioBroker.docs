---
BADGE-Test and Release: https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml/badge.svg
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
![Logo](../../admin/openepaperlink.png)

# ioBroker.openepaperlink

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Programmfehler automatisch an die Entwickler zu
melden.** Einzelheiten und das Abschalten der Fehlerberichte beschreibt die
[Dokumentation des Sentry-Plugins](https://github.com/ioBroker/plugin-sentry#plugin-sentry). Sentry-Berichte gibt es ab
js-controller 3.0. Dieser Adapter braucht js-controller ab 6.0.11. Was dieser Adapter sendet und wie du es abschaltest:
[Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md).

## OpenEPaperLink-Adapter für ioBroker

Der Adapter verbindet [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink)-Access-Points (AP) und ihre
elektronischen Preisschilder (E-Paper-Etiketten) mit ioBroker. Was ein Etikett zeigt, gestaltest du in den
Instanzeinstellungen; Texte und Werte bindest du an ioBroker-Datenpunkte, und der Adapter sendet den Inhalt, wenn sich
die Datenpunkte ändern, mit Rücksicht auf die Batterien der Etiketten.

[English description](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md)

![Vorlagen der Bibliothek, gezeichnet vom Adapter](../../docs/images/de/library-templates.png)

**Stand:** Beta. Der Adapter läuft im Alltag mit zwei Access Points und rund 15 Etiketten.

## Funktionen

- Ein oder mehrere Access Points, gefunden per UDP-Suche oder von Hand eingetragen; Verbindung per WebSocket oder
  Abfrage im Takt.
- Jedes Etikett und jeder Access Point als Objekte, Einstellungen in beide Richtungen.
- Layout-Editor in den Instanzeinstellungen: Texte, Werte, Datum, Formen, Bilder, Symbole, Kurven aus dem Verlauf,
  Sichtbarkeitsregeln, Vorschau mit Live-Werten.
- Zwei Wege zum Etikett: Firmware-JSON, das der Access Point zeichnet, oder ein Bild, das der Adapter selbst rendert.
- Auslöser je Etikett: bei Änderung, im Takt oder per Cron, oder nur per Befehl.
- Batterieschutz: Sammelpause, Mindestabstand, kein doppeltes Bild, Ruhezeit, Tagesgrenze.
- Tasten der Etiketten: quittieren, Datenpunkt schalten, Nachricht senden; LED auf Befehl oder nach einer Regel.
- Bibliothek mit 31 fertigen Layouts in allen 44 Größen der OpenEPaperLink-Etiketten, Beispiele mit Skripten, Vorlagen mit Parametern, Export und Import, Import von VIS-1-Ansichten.
- Pixelschriften für kleine Texte, Textsatz passend zur Firmware des Access Points.
- QR-Codes für Gäste-WLAN, Links und Texte; das WLAN-Passwort erscheint nicht in Vorschaubildern, Log und Export.
- KI-Bild von Google Gemini oder OpenAI (experimentell, nicht getestet), mit Tagesgrenze und Kostenschätzung.
- Überwachung der Access Points mit Benachrichtigungen, wahlweise Hinweis auf neue Firmware.
- Skript-Schnittstelle per `sendTo`, Blockly-Blöcke, Hinweise auf einem Etikett und das Bild, das ein Etikett zeigt.

## Handbuch

1. [Voraussetzungen](/#/docs/adapterref/iobroker.openepaperlink/01-requirements.md)
2. [Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)
3. [Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)
4. [Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)
5. [Layout-Editor und Bibliothek](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)
6. [Bilder](/#/docs/adapterref/iobroker.openepaperlink/06-images.md)
7. [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)
8. [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)
9. [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)
10. [Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)
11. [Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)
12. [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md)
13. [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md)
14. [Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md)
15. [Seiten](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md)
16. [Hinweis, Blockly und Etikettbild](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md)
17. [QR-Code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md)

## Schnellstart

1. Im Admin das Repository "Beta (latest)" einschalten und den Adapter installieren
   ([Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)).
2. In den Instanzeinstellungen im Reiter **Access Points** auf **Access Points suchen** drücken oder die Adresse jedes
   AP mit einem kurzen Schlüssel wie `ap1` eintragen, dann speichern
   ([Instanz und Access Points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)).
3. Im Reiter **Layouts** mit **Aus Bibliothek** eine Vorlage kopieren und die eigenen Datenpunkte wählen
   ([Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).
4. Im Reiter **Etiketten** das Etikett öffnen, als **Inhaltsart** "Layout aus ioBroker" wählen, Layout und Auslöser
   einstellen und **Zuweisung speichern** ([Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)).
5. **Probe senden** und zusehen, wie das Etikett den Inhalt holt.

## Hilfe

- Fragen und Rückmeldungen im Forum:
  [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Fehler und Wünsche: [Issues auf GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Erst die [Fehlerbehebung](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md) lesen; dort steht auch, was in eine Meldung gehört.

## Schriften und Symbole von Dritten

Der Adapter bringt Schriften mit, die auf Wunsch auf die Access Points geladen werden:

- Barlow und Signika: SIL Open Font License 1.1 (`fonts/barlow/OFL.txt`, `fonts/signika/OFL.txt`)
- Barlow Pixel (Bitmap-Schriften aus Barlow und die VLW-Dateien, die der Adapter daraus erzeugt): SIL Open Font License 1.1 (`fonts/barlow-pixel/`)
- Material Design Icons (Auszug): Apache License 2.0 (`fonts/mdi/LICENSE`, `fonts/mdi/NOTICE`)
- Weather Icons: SIL Open Font License 1.1, Namen MIT (`fonts/weathericons/`)

## Code von Dritten

Der Textsatz für Access Points mit Firmware ab 2.95 (`packages/render/src/tinyttf.ts`) ist aus TinyTTF übertragen,
MIT-Lizenz; der Vermerk steht in `THIRD-PARTY-NOTICES.md` und in den gebauten Dateien. Die Oberfläche bündelt React, MUI,
Emotion, clsx, opentype.js und die Module-Federation-Laufzeit (alle MIT-Lizenz), mit ihren Copyright-Vermerken in
`THIRD-PARTY-NOTICES.md`. Aus der OpenEPaperLink-Firmware ist kein Code übernommen.

Änderungen und Lizenz stehen in der [englischen README](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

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