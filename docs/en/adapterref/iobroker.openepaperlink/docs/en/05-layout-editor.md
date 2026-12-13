---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
---
# Layout editor and library

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md) | Next: [Images](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)

A layout describes what a tag shows: texts, values from states, shapes, symbols, images and charts. You design it in the
tab **Layouts** of the instance settings. Every layout is saved as a JSON file in the file storage
`openepaperlink.0.layouts`. You find the layout files in the admin in the tab **Files**. In the tab **Objects**,
`openepaperlink.0.layouts` only appears as a folder without a value; this is not an error.

![Layout editor with a text element selected](../../docs/images/en/editor.png)

The image comes from a test environment with other limits for the JSON transfer.

## Structure

- **Left, Layouts:** all saved layouts with ID and size. **New** creates an empty layout (name, ID, size of the tag).
  Every layout has **Copy** and **Delete**. A layout that tags use can be deleted only after a confirmation question.
  Those tags keep their image but cannot be rendered again.
- Below that are **From library**, **Import from VIS**, **Export** and **Import**, then the **Tiles** and **Elements** to
  add.
- **Middle:** the preview in original size, rendered by the adapter, and below it **Size and transfer**.
- **Right, Layers:** all elements from top to bottom, with buttons to move (one layer or all the way to the top/bottom), centre horizontally, duplicate, group and ungroup, lock and delete. The dot before
  each element shows whether it can go as JSON (green) or turns the layout into an image (red). Below are the properties
  of the selected element.
- **Top:** **Save**, Undo and Redo, **Zoom** (1x to 4x), **Snap** with **Grid**, **Test values**/**Live values**,
  **Target tag**, **Send to the tag** and **Full screen**.

You move elements with the mouse or with X and Y in the properties. The handles at the edge change the size. Hold the
Shift key to select several elements.

Unsaved changes stay as a draft until the page is reloaded. If someone has saved the layout differently in the meantime,
the editor does not save and reports the versions.

## Tiles and elements

**Tiles** are ready-made groups: Header, 1 field, 2 fields, 4 fields, Value with trend, Fill level and Chart.

**Elements:**

| Element | Use |
|---|---|
| Text | Fixed text or text from a state, with font, size, colour, alignment, shortening with ellipsis |
| Value | Value of a state with decimals, factor, prefix, unit, fallback text; date and time with date format |
| Box | Rectangle with fill, border and corner radius |
| Line, Circle, Polygon | Shapes |
| Symbol | Symbol from Material Design Icons or Weather Icons |
| Trend | Arrow after comparison with the previous value or the history |
| Fill level | Bar between minimum and maximum |
| Image | PNG or JPEG from the file storage (see [Images](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)) |
| AI picture | Image from an AI service (see [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)) |
| Chart | History of one or more states from `history`, `influxdb` or `sql` |

### Bind states

For Value and Fill level, you choose "Data point" as **Source** and then the ID with the select button. Trend has the
state field directly, and a Chart has one per series. In a Text, **Insert data point** inserts the placeholder
`{{state:<id>}}`.
**Use** decides what is shown: "Value", "Updated" (ts) or "Changed" (lc) (time stamps, with **Date format**). If a
state is missing or has no value, the element shows the fallback text and the adapter writes a hint into `content.warning`
of the tag.

### Colour by condition and visibility

- **Colour by condition** and **Colour by own value** colour an element depending on the value, for example red above a
  threshold.
- **Visible if** shows an element only when the conditions are met ("All of (and)" or "Any of (or)").

## Test values, live values and target tag

The editor starts with **live values**. Your choice stays when you switch between layouts; when you open the editor
again, it starts with live values again. For templates without reachable states, for example fresh from the library,
switch to **test values**; otherwise the preview shows notes about missing states.

- **Test values:** the preview uses the values that you enter under the properties in the area "Test values", or the test
  values of a template from the library. States then show 01.01.1970 as the time stamp.
- **Live values:** the preview reads the real states. Parameters (`param.*`) keep using their test values.
- **Target tag:** size, colours and firmware of the tag and of its drawing AP decide the preview and the traffic light.
  Without a target tag, some limits cannot be checked.
- **Send to the tag** sends the saved version of the layout to the target tag at once, even if nothing has changed.
  Parameters take their defaults here. The parameters from the assignment of the tag do not apply. The send counts against
  the daily limit. The assignment of the tag stays: the next send of the assigned layout overwrites the probe image. If a
  parameter has no default, the send fails.

## Size and transfer

A layout reaches the tag in one of two ways:

- **JSON:** the adapter sends a description that the AP draws itself. Small, fast, easy on the AP memory.
- **Image:** the adapter draws the tag itself and sends a JPEG in the size of the tag. Always works, but is bigger.

The area **Size and transfer** shows the transfer, the size as JSON, the number of elements, the estimated render time on
the AP and the size of the JPEG. The traffic light in front of it:

- **Green:** goes as JSON.
- **Yellow:** goes as JSON, but a colour is not a colour of the tag. The AP dithers it.
- **Red:** goes as an image. The reason is in the line **Transfer**, for example an Image element, a symbol without a
  symbol font on the AP, or an exceeded limit from the tab **Protection limits**.

**Prefer JSON (small text stays JSON):** otherwise the adapter draws small TrueType texts as an image, because they are
sharper there. With the switch, the layout stays JSON anyway.

After an image transfer, the adapter compares the preview of the AP with its own image (`preview.pixelMatch`).

## Fonts

- **TrueType fonts on the AP:** Barlow and Signika are shipped. For the JSON transfer, the font must be on all APs. Upload
  it in the tab **Access point settings** under **Fonts and space**. If it is missing on an AP, the layout goes as an
  image until it is uploaded.
- **Pixel fonts** (Barlow SemiBold pixel, Barlow Regular pixel, from 16 px Barlow SemiBold pixel strong): bitmap fonts
  made from Barlow for small texts, drawn in whole pixels without losing strokes. You choose them per text and value under
  **Pixel fonts**. With firmware 3.01 or later they go as JSON: the adapter creates a VLW file for every size (10 to
  40 px) and uploads it after a confirmation question. If these files are missing on an AP of the tag, the layout goes as
  an image. Larger pixel fonts (up to 80 px) always go as an image. Below 10 px, the TrueType font draws the text.
- **Symbol fonts:** symbols need their symbol font on the AP for the JSON transfer: `oepl-mdi.ttf` (Material Design
  Icons) or `weathericons.ttf` (Weather Icons) (upload in the editor or under **Fonts and space**). Without it, the adapter draws simple symbols as shapes, or the
  layout goes as an image.
- The text layout follows the firmware of the drawing AP (TinyTTF from firmware 2.95), in the preview and on both
  transfers.

## Parameters and templates

A layout can have **Parameters**, for example a title or a state. This way, several tags use the same layout with their
own values.

- In the properties of an element, **Bind to parameter** binds a state or text to a parameter. The field then shows
  "Bound to parameter ..." and the placeholder `{{param.<key>}}`.
- Under **Parameters** you set key, name, type and default. Without a default, the parameter is required.
- Which values a tag takes, you set in the [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#assign-a-layout).

## Library

![Dialog "Template from the library"](../../docs/images/en/library.png)

**From library** opens 15 ready-made layouts, each in 296x128 and 384x168: general building blocks (date, value with
trend, 2 and 4 fields, fill level, chart, notice), complete examples (Water level, Plant care, Greeting with reminder,
Quote of the day, Doors and windows, Device status, Now playing) and the AI weather picture with temperature. **Copy to my
layouts** creates a copy. Then you choose your own states, in the editor or as parameters in the tag dialog.

![Templates of the library in 296x128 with example values](../../docs/images/library.png)

The images show the renderer of the adapter with the test values of the templates. Templates with symbols need the symbol
font on the AP for the JSON transfer.

## Export and import

- **Export** downloads the saved version as a JSON file. State IDs and image paths are not in the file. They become
  parameters without a default. This way you can pass on a layout without giving away paths from your system.
- **Import** reads an exported file. If the ID is already taken, the layout gets a new one.

## Import from VIS

**Import from VIS** takes views of a VIS 1 project as start layouts, with texts, values, shapes and images from the file
storage of VIS. With **Combine views of the same structure into templates**, several views with the same structure become
one layout with parameters. What was not taken over (widget kind not supported, external image, outside the view) is
listed by the import under "Notes of the import".