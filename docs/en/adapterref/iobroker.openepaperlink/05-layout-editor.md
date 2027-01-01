---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/05-layout-editor.md
title: Layout Editor and Library
hash: RU0vW+z+LTbwa0n3GvzZ1mfFbgDRJIoOFw2WXPCpC3M=
---
# Layout Editor and Library

[Back to overview](/#/adapters/openepaperlink) | Back: [Labels](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md) | Next: [Images](/#/docs/adapterref/iobroker.openepaperlink/06-images.md)

A layout describes what a label displays: texts, values from data points, shapes, symbols, images and curves. You design it in the **Layouts** tab of the instance settings. Each layout is saved as a JSON file in the file storage `openepaperlink.0.layouts`. You can see the layout files in the admin under the **Files** tab. In the **Objects** tab, `openepaperlink.0.layouts` appears only as a folder without a value; this is not an error.

![Layout editor with a selected text element](../../../de/docs/images/de/editor.png)

The image comes from a test environment with different limits for the JSON path.

## Construction

- **Left, Layouts:** all saved layouts with ID and size. **New** creates an empty layout (name, ID, size of the label). Each layout has **Copy** and **Delete**. A layout that labels use can only be deleted after a confirmation prompt; these labels keep their image, but can no longer be re-rendered.
- Below that are **From library**, **Import from VIS**, **Export** and **Import**, followed by the **Tiles** and **Elements** for adding content.
- **Center:** the preview at original size, rendered by the adapter, with **Size and path** below it.
- **Right, Layers:** all elements from top to bottom, with buttons to move them (one layer or all the way to the top/bottom), center horizontally, duplicate, group and ungroup, lock and delete. The dot in front of each element shows whether it can be sent as JSON (green) or whether the layout is turned into an image (red). Below that are the properties of the selected element.
- **Top:** **Save**, Undo and Redo, **Zoom** (1x to 4x), **Snap** with **Grid**, **Test values**/**Live values**, **Target label**, **Send to label** and **Fullscreen**.

You move elements with the mouse or via X and Y in the properties; the handles at the edge change the size. Hold the Shift key to select multiple elements.

Unsaved changes are kept as a draft until the page is reloaded. If someone has saved the layout differently in the meantime, the editor does not save and reports the versions.

## Tiles and Elements

**Tiles** are ready-made groups: header, 1 field, 2 fields, 4 fields, value with trend, level indicator and curve.

**Elements:**

| Element               | For what                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Text                  | Fixed text or text from a state, with font, size, color, alignment, truncation with ellipsis                          |
| Value                 | Value of a state with decimal places, factor, prefix, unit, replacement text; date and time with date format          |
| Box                   | Rectangle with fill, border and corner radius                                                                         |
| Line, circle, polygon | Shapes                                                                                                                |
| symbol                | Symbol from Material Design Icons or Weather Icons, see [Icon selection](#symbolauswahl)                              |
| Trend                 | Arrow after comparison with the previous value or the history                                                         |
| Level indicator       | Bar between minimum and maximum                                                                                       |
| Image                 | PNG or JPEG from the file storage (see [Images](/#/docs/adapterref/iobroker.openepaperlink/06-images.md))             |
| AI image              | Image from an AI service (see [AI image](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md))                |
| QR code               | WLAN access, link or text as a code to scan (see [QR code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md)) |
| Curve                 | History of one or more states from `history`, `influxdb` or `sql`                                                     |

### Icon selection

!["Select icon" dialog with the group "Animals"](../../../de/docs/images/de/symbol-picker.png)

Clicking the icon in the properties opens the selection: 746 Material Design Icons (since 0.10.0, previously 173) and the Weather Icons, sorted by groups such as House and rooms, Household and waste, or Animals. The search finds German and English words ("Katze" and "cat" show the same icon, "Müll" also works as "muell").

The adapter itself determines which icon font is required and shows it below the icon. An icon and its variants share one font: therefore, only icons of the same type (Material Design Icons or Weather Icons) can be selected together with variants. If the name of an icon comes from a parameter, you set the icon font yourself: it determines which names the parameter may have.

### Binding states

For value and level indicator, select "State" as the **Source** and then the ID via the selection button. Trend has the state field directly, a curve one per row. In a text, **Insert state** sets the placeholder `{{state:<id>}}`. **Value** determines what is shown: the value, "Updated (ts)" or "Changed (lc)" (timestamp, with a **Date format**). If a state is missing or has no value, the element shows the replacement text and the adapter writes a note to `content.warning` of the label.

### Time since

If a value shows a point in time (timestamp in milliseconds, date text, "Updated" or "Changed"), the format **Time
since** turns it into text in the system language. From version 0.9.0:

| Selection                            | Advertisement                                     |
| ------------------------------------ | ------------------------------------------------- |
| **In days**                          | today, yesterday, 3 days ago; changes at midnight |
| **In hours**                         | 5 hours ago, under one hour the time of day       |
| **First day in hours, then in days** | both one after the other                          |

The languages are those of the [template texts](#sprache-der-vorlagentexte), otherwise English. With the trigger "On change" the adapter redraws the label as soon as the text changes, taking into account the minimum interval, quiet time and daily limit. Versions up to 0.8.0 show the date instead.

### Color by condition and visibility

- **Color by condition** and **Color by own value** color an element depending on its value, for example red above a threshold.
- **Visible if** shows an element only when conditions are met ("All (and)" or "One of them (or)").
- **Days since** compares the calendar days since a point in time, for example "Days since >= 7" for "not completed for a week". Versions up to 0.8.0 compare the timestamp itself there; the condition is then mostly true.

## Test values, live values and target label

The editor starts with **Live values**. Your choice is kept when switching between layouts; if you reopen the editor, it starts again with live values. For templates without reachable data points, for example freshly taken from the library, switch to **Test values**; otherwise the preview shows notes about missing data points.

- **Test values:** The preview takes the values you enter under the properties in the "Test values" section, or the test values of a template from the library. States then show 01.01.1970 as the timestamp.
- **Live values:** The preview reads the real data points. Parameters (`param.*`) continue to use their test values.
- **Target label:** The size, colors and firmware of the label and its rendering AP determine the preview and the traffic light. Without a target label, some limits cannot be checked.
- **Send to label** immediately sends the saved version of the layout to the target label, even if nothing has changed. Parameters then take their default values; the parameters from the label's assignment do not apply here. The transmission counts against the daily limit. The label's assignment remains: the next transmission of the assigned layout overwrites the test image. If a parameter has no default value, the transmission fails.

## Size and path

A layout reaches the label by one of two paths:

- **JSON:** The adapter sends a description that the AP draws itself. Small, fast, saves AP memory.
- **Image:** The adapter draws the label itself and sends a JPEG in the size of the label. Always works, but larger.

The **Size and path** section shows the path, the size as JSON, the number of elements, the estimated rendering time on the AP and the size of the JPEG. The traffic light in front of it:

- **Green:** goes as JSON.
- **Yellow:** goes as JSON, but a color is not a color of the label; the AP rasterizes it.
- **Red:** goes as an image. The reason is in the **Path** line, for example an image element, a symbol without a symbol font on the AP, or a limit exceeded from the **Protection limits** tab.

**Prefer JSON (small text stays JSON):** Otherwise the adapter draws small TrueType texts as an image, because they look sharper there. With this switch the layout stays JSON anyway.

After an image transfer, the adapter compares the preview of the AP with its own image (`preview.pixelMatch`).

## Writings

- **TrueType fonts on the AP:** Barlow and Signika are included. For the JSON route, the font must be present on all APs; upload it in the **AP settings** tab under **Fonts and space**. If the font is missing on an AP, the layout is rendered as an image until it is uploaded.
- **Pixel fonts** (Barlow SemiBold Pixel, Barlow Regular Pixel, from 16 px Barlow SemiBold Pixel bold): bitmap fonts derived from Barlow for small texts, drawn in whole pixels so that no strokes drop out. The font is selected per text and value under **Pixel fonts**. From firmware 3.01 they are sent as JSON: the adapter generates a VLW file for each size (10 to 40 px) and uploads it after confirmation. If these files are missing on an AP of the label, the layout is rendered as an image. Pixel fonts larger than that (up to 80 px) are always rendered as an image; below 10 px the TrueType font draws the text.
- **Icon fonts:** For the JSON route, icons need their icon font on the AP: `oepl-mdi.ttf`, `oepl-mdi-2.ttf` and `oepl-mdi-3.ttf` (Material Design Icons) or `weathericons.ttf` (Weather Icons). The third one (since 0.10.0, 103 kB) contains all icons of the first two and 573 additional ones; it is only required for layouts that use the new icons. Upload it in the editor or under **Fonts and space**. Without the font, the adapter draws simple icons as shapes, or the layout is passed as an image.
- Text setting follows the firmware of the AP doing the drawing (TinyTTF from firmware 2.95), both in the preview and on both routes.

## Parameters and templates

A layout can have **parameters**, for example a title or a data point. This way several labels can use the same layout with their own values.

- In the properties of an element, **As parameter** binds a data point or text to a parameter. The field then shows "Bound to parameter ..." and the placeholder `{{param.<schlüssel>}}`.
- Under **Parameters** you define the key, name, type and default value. Without a default value the parameter is mandatory.
- You set which values a label takes in the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#layout-zuweisen).

## Library

!["Template from library" dialog](../../../de/docs/images/de/library.png)

**From library** opens 31 ready-made layouts: general building blocks (date, value with trend, 2 and 4 fields, fill level, curve, note), complete examples (water level, plant care, greeting with reminder, quote of the day, doors and windows, device status, Gerade läuft), [Acknowledge](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#vorlage-quittieren) for labels with a button, [guest WLAN and link as QR code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md), the AI weather image with temperature, and templates for the [examples](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md) with scripts (meal plan, shopping list Bring and Alexa, notice board, bins and appointments, weather of the day, countdown, solar power, heating by room, ventilation reminder, battery watchdog, barbecue thermometer, server status). They are available in all 44 sizes of the OpenEPaperLink labels.

- **Size first:** If a target label is selected in the editor, its size is shown at the top with the note "Size of the selected label", and the list shows the templates in that size. Without a label you choose the size yourself ("Choose label size"): first the sizes of your own labels, then all OpenEPaperLink sizes with the number of types.
- **Mounting:** If the label is mounted rotated by 90°, choose "rotated by 90°". The list then shows templates with width and height swapped, and the copy fits this label. You set clockwise or counter-clockwise in the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-gedreht-montieren). For square labels the field is missing.
- Small labels show less (shorter captions, fewer parts), large ones use the space with larger text.
- If a template does not fit a size, it appears greyed out with "Not available in this size".
- **Sizes outside the list** (own or new label types) the dialog offers from 128x64: long side at least 128, short side at least 64 pixels, with the note "Size not in the tested list". Smaller labels get no template.
- **Copy to my layouts** creates a copy; afterwards you choose your own data points, in the editor or as parameters in the label dialog. A copy is an independent layout: an update of the adapter changes at most the language of the template texts, see below.

![Templates for a 296x128 label mounted rotated by 90°](../../../de/docs/images/de/library-turned.png)

### Language of the template texts

Headings, captions and sample texts of the templates come in the system language of ioBroker: German, English, Spanish, French, Italian, Dutch, Polish and Portuguese. For Russian, Ukrainian, Chinese and every other language they stay in English: the fonts of the templates lack these characters.

- **Existing copies** the adapter converts once to 0.9 at the first start after the update, and afterwards whenever the system language changes. It only changes texts that still read exactly as it inserted them. Texts you have changed yourself, size, position, font and data points remain. The log names every changed text.
- If a translated text does not fit its width, the adapter takes a shorter version or leaves the old text in place.
- The adapter does not change your own or imported layouts. Exception: a copy of a template imported before the update is recognised by the adapter at the first start as one of your own.
- **Keep English:** Checkbox **Leave template texts in English** in the [instance settings](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#reiter-verbindung). It also resets texts that were changed.

**Accent colour:** "Doors and windows" shows open contacts in the colour **Accent**: red on labels with red, yellow on labels with yellow, otherwise black. Accent is available in every colour field of the editor. Adapters up to 0.6.1 do not know Accent: they send such a layout as an image and draw Accent in black.

![Templates in several sizes, doors and windows with red and with yellow](../../../de/docs/images/de/library-sizes.png)

![Library templates in 296x128 with sample values](../../../de/docs/images/de/library-templates.png)

The images show the renderer of the adapter with the test values of the templates. Templates with symbols need the symbol font on the AP for the JSON route.

## Export and import

- **Export** downloads the saved version as a JSON file. Data point IDs and image paths are not contained in the file; they become parameters without a default. This lets you pass on a layout without revealing paths from your system. The password of a WLAN code is never stored in the file.
- **Import** reads an exported file. If the ID is already taken, the layout receives a new one.

## Import from VIS

**Import from VIS** takes over views of a VIS-1 project as starting layouts, with texts, values, shapes and images from the VIS file storage. With **Combine views with the same structure into templates**, several views with the same structure become one layout with parameters. Anything not taken over (widget type not supported, external image, outside the view) is listed by the import under "Import notes".