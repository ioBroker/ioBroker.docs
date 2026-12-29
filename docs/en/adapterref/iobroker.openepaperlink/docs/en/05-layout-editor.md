---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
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
| Symbol | Symbol from Material Design Icons or Weather Icons, see [Choose symbols](#choose-symbols) |
| Trend | Arrow after comparison with the previous value or the history |
| Fill level | Bar between minimum and maximum |
| Image | PNG or JPEG from the file storage (see [Images](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)) |
| AI picture | Image from an AI service (see [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)) |
| QR code | Wi-Fi access, link or text as a code to scan (see [QR code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)) |
| Chart | History of one or more states from `history`, `influxdb` or `sql` |

### Choose symbols

![Dialog "Choose symbol" with the group "Animals and insects"](../../docs/images/en/symbol-picker.png)

A click on the symbol in the properties opens the selection: 746 Material Design Icons (since 0.10.0, 173 before) and the
Weather Icons, sorted into groups such as House and rooms, Household and waste or Animals and insects. The search finds
German and English words ("Katze" and "cat" show the same symbol).

The adapter chooses the symbol font that is needed and shows it below the symbol. A symbol and its variants share one
font: with variants, you can only choose symbols of the same kind (Material Design Icons or Weather Icons). If the name of
a symbol comes from a parameter, you choose the symbol font yourself: it decides which names the parameter may have.

### Bind states

For Value and Fill level, you choose "Data point" as **Source** and then the ID with the select button. Trend has the
state field directly, and a Chart has one per series. In a Text, **Insert data point** inserts the placeholder
`{{state:<id>}}`.
**Use** decides what is shown: "Value", "Updated" (ts) or "Changed" (lc) (time stamps, with **Date format**). If a
state is missing or has no value, the element shows the fallback text and the adapter writes a hint into `content.warning`
of the tag.

### Time since

If a value shows a point in time (time stamp in milliseconds, date text, "Updated" or "Changed"), the format **Time since** turns it
into a text in the system language. From version 0.9.0:

| Choice | Display |
|---|---|
| **In days** | today, yesterday, 3 days ago; changes at midnight |
| **In hours** | 5 hours ago, below one hour the time of day |
| **In hours on the first day, then in days** | both, one after the other |

The languages are those of the [template texts](#language-of-the-template-texts), otherwise English. With the trigger "On change" the
adapter draws the tag again as soon as the text changes, respecting minimum interval, quiet time and daily limit. Versions up to
0.8.0 show the date instead.

### Colour by condition and visibility

- **Colour by condition** and **Colour by own value** colour an element depending on the value, for example red above a
  threshold.
- **Visible if** shows an element only when the conditions are met ("All of (and)" or "Any of (or)").
- **Days since** compares the calendar days since a point in time, for example "Days since >= 7" for "not done for a week".
  Versions up to 0.8.0 compare the time stamp itself there; the condition is then mostly true.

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
- **Symbol fonts:** symbols need their symbol font on the AP for the JSON transfer: `oepl-mdi.ttf`,
  `oepl-mdi-2.ttf` and `oepl-mdi-3.ttf` (Material Design Icons) or `weathericons.ttf` (Weather Icons). The third one (since
  0.10.0, 103 kB) contains all symbols of the first two and 573 more; only layouts with the new symbols need it. Upload in
  the editor or under **Fonts and space**. Without the font, the adapter draws simple symbols as shapes, or the layout goes
  as an image.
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

**From library** opens 31 ready-made layouts: general building blocks (date, value with trend, 2 and 4 fields, fill
level, chart, notice), complete examples (Water level, Plant care, Greeting with reminder, Quote of the day, Doors and
windows, Device status, Now playing), [Acknowledge](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#template-acknowledge) for tags with a button, [Guest Wi-Fi and Link as QR code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md), the AI weather picture with temperature and templates for the
[examples](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md) with scripts (Meal plan, Shopping list Bring and Alexa, Pinboard, Waste and appointments,
Weather of the day, Countdown, Solar power, Heating by room, Ventilation hint, Battery watch, Grill thermometer,
Server status). They come in all 44 sizes of the OpenEPaperLink tags.

- **Size first:** When a target tag is selected in the editor, its size is shown at the top with the hint "Size of the
  selected tag", and the list shows the templates in this size. Without a tag you choose the size yourself ("Choose the
  size of your tag"): first the sizes of your own tags, then all OpenEPaperLink sizes with the number of tag types.
- **Mounting:** If the tag hangs turned by 90°, choose "Turned by 90°". The list then shows templates with width and height
  swapped, and the copy fits this tag. Whether it is turned clockwise or counterclockwise, you set in the
  [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#mount-a-tag-turned). Square tags do not have this field.
- Small tags show less (shorter labels, fewer parts), large tags use the space with larger text.
- A template that does not fit a size is greyed out with "Not available in this size".
- **Sizes outside the list** (own or new tag types) are offered from 128x64: long side at least 128, short side at least
  64 pixels, with the hint "Size not in the tested list". Smaller tags get no template.
- **Copy to my layouts** creates a copy. Then you choose your own states, in the editor or as parameters in the tag
  dialog. A copy is a layout of its own: an update of the adapter changes at most the language of the template texts, see
  below.

![Templates for a 296x128 tag mounted turned by 90°](../../docs/images/en/library-turned.png)

### Language of the template texts

Titles, labels and example texts of the templates come in the system language of ioBroker: English, German, Spanish, French,
Italian, Dutch, Polish and Portuguese. With Russian, Ukrainian, Chinese and any other language they stay English: the fonts
of the templates lack these characters.

- **Existing copies** are changed once at the first start after the update to 0.9, and later when the system language
  changes. The adapter changes only texts that are still exactly as it set them. Texts you edited, size, position, font and
  states stay. The log names every changed text.
- If a translated text does not fit its width, the adapter takes a shorter wording or leaves the old text.
- The adapter does not change your own and imported layouts. Exception: a copy of a template that was imported before the
  update is recognized at the first start like your own copy.
- **Keep English:** checkbox **Keep the texts of the library templates in English** in the
  [instance settings](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#tab-connection). It also changes translated texts back.

**Colour Accent:** "Doors and windows" shows open contacts in the colour **Accent**: red on tags with red, yellow on tags
with yellow, black otherwise. Accent can be chosen in every colour field of the editor. Adapter versions up to 0.6.1 do not know Accent:
they send such a layout as an image and draw Accent black.

![Templates in several sizes, Doors and windows with red and with yellow](../../docs/images/library-sizes.png)

![Templates of the library in 296x128 with example values](../../docs/images/library.png)

The images show the renderer of the adapter with the test values of the templates. Templates with symbols need the symbol
font on the AP for the JSON transfer.

## Export and import

- **Export** downloads the saved version as a JSON file. State IDs and image paths are not in the file. They become
  parameters without a default. This way you can pass on a layout without giving away paths from your system. The password of a
  Wi-Fi code is never in the file.
- **Import** reads an exported file. If the ID is already taken, the layout gets a new one.

## Import from VIS

**Import from VIS** takes views of a VIS 1 project as start layouts, with texts, values, shapes and images from the file
storage of VIS. With **Combine views of the same structure into templates**, several views with the same structure become
one layout with parameters. What was not taken over (widget kind not supported, external image, outside the view) is
listed by the import under "Notes of the import".