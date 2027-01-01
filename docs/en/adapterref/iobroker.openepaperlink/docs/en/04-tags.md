---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Tags

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md) | Next:
[Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)

## Tab "Tags"

![Tab "Tags" with tag cards](../../docs/images/en/tags.png)

Every card is one tag. At the top is the preview, below it alias, room, MAC and:

- **Battery** in percent and volts, **Last seen**, **Linked AP** (the tag talks to this AP) and **Drawing AP** (this AP
  draws the content), **Sends today** with the daily limit.
- Marks: **Shown** (the last sent content is on the tag), **Waiting** (the adapter holds new content back and sends it later, or the AP still holds jobs for the tag, then with a
  count), **Error** (see `content.lastError`), **AP content** (the tag shows a content type of the AP, not a layout of the adapter),
  **Offline**, **Daily limit reached**, **Radio path changed** (see [Drawing AP](#drawing-ap)), **Layout missing** (the assigned layout no longer exists),
  **Ghost** (see [Ghosts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#tab-ghosts)).

The preview is the image of the AP. If it is missing, the card shows the preview of the adapter with the mark **Adapter
preview**, but only while the layout of the adapter is the content of the tag. The reason for a missing AP preview is
named by the card ("AP preview not readable") and by the state `preview.apError`.

Above the cards you filter by text (**Alias, MAC or room**), **Room**, **Access point** and **State**, and you choose
the order under **Sort order**. **Reload** reads the list again.

The room comes from the ioBroker categories: if you assign the device `openepaperlink.0.tags.<MAC>` (or a state below
it) to a room, the room appears on the card.

## Tag dialog

A click on the card opens the dialog of the tag.

![Tag dialog with layout and trigger](../../docs/images/en/tag-dialog.png)

At the top are MAC, type and size, and below them:

- **Alias:** name of the tag. It is written to the AP and is visible there too.
- **Drawing AP:** which AP draws the content. A change needs a confirmation.
- **Content type:** the first entry **Layout from ioBroker** shows a layout of the adapter. Below it are the content
  types of the AP (**Content of the AP**, for example clock, weather or image from a URL). Then the AP draws by itself,
  and the adapter sends nothing.

### Assign a layout

1. **Content type:** "Layout from ioBroker".
2. **Layout:** a saved layout (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
3. **Parameters:** if the layout has parameters (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#parameters-and-templates)),
   their fields are here. A state parameter gets a state ID (with a select button), a text or number parameter gets a
   value. Empty fields take the default of the layout. The switch **JSON** shows all parameters as a JSON object.
4. Choose the **Trigger** (next section).
5. **Save assignment.**
6. **Send probe** sends the saved assignment at once if the content has changed, and shows the transfer (JSON or image),
   the size and the estimated render time. Then the dialog follows the tag until it shows the content (10 minutes at
   most). If nothing has changed, the probe sends nothing. The state `cmd.send` sends even without a change.

Every new tag starts with the content of the AP and the trigger "Only by command". So nothing is sent until you assign a
layout and then a trigger fires (change, interval) or you press **Send probe**.

### Triggers

| Trigger | When it sends |
|---|---|
| **On change** | When a state of the layout changes. With **Triggering states** (one ID per line), only these trigger. The **Collection pause (s)** (default 10 s) waits for further changes before drawing. |
| **In an interval** | **Schedule** "Every n minutes" with **Interval (min)**, or "Cron expression" (`minute hour day month weekday`, for example `*/15 6-22 * * *`). It sends only if the result has changed. |
| **Only by command** | Only through **Send probe**, the editor, the state `cmd.send` or a script. |

If the layout contains a chart, it is drawn with the current data at every send.

- **On change:** the adapter also redraws the chart at the pace of its time sections, so that it moves on without new
  values. A time section is the duration of the chart divided by its width in pixels, for 24 hours on 250 pixels about
  6 minutes, not more often than the minimum interval. It sends only if the image has changed.
- **In an interval:** the chart does not trigger sends of its own. It moves on with the interval.

For "On change" and "In an interval" there are also:

- **Minimum interval (min):** empty = value of the instance (tab **Protection limits**). Only longer values take effect.
  It also applies to the interval: interval 15 with minimum interval 20 sends at most every 20 minutes.
- **At most per day:** own daily limit of this tag. Only values below the instance value take effect.
- **Quiet time (no automatic sends, caught up afterwards):** from HH:MM to HH:MM.
- **Time alone triggers:** without this checkbox, the adapter does not send when only a time or a date in the layout has
  changed (saves battery). With the checkbox, that counts as a change too: if the layout shows a time, every send of the
  interval then goes out, even if nothing else has changed.

Below the fields, the dialog shows how often the tag sends automatically at most: the interval or the changes, raised
by the minimum interval that really applies (instance, sleep time of the AP or tag). For "On change" with a chart it
also shows how often the chart is redrawn. At **At most per day** it shows how many sends today were automatic and how
many by hand (probe, editor, command). Both count toward the daily limit. If `content.sendsTodayAuto` has no value of
today yet (for example right after the update to 0.8.0), it shows only the total with the note "not counted yet".

### Tag settings and commands

Below the assignment are the settings of the tag at the AP: **Rotation**, **Refresh mode** (Default, Always full
refresh, Fast without red, Fast) and **Invert**. **Save tag settings** writes them to the AP.

### Buttons and LED

If the tag has buttons or an LED, the dialog shows own sections for them, see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md). Each has its
own button to save.

### Pages

Below the layout, the section **Pages** sets up further layouts for the same tag that change by button, plan or condition (from
0.10.0), see [Pages](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md). Every page change is a send.

### Mount a tag turned

- **Upside down (180°):** set **Rotation** to 180°. The assigned layout stays the same.
- **Turned by 90° (upright instead of wide, or the other way round):** assign a layout with width and height swapped, for
  example 128x296 for a tag with 296x128. The [library](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#library) has templates for it with
  **Mounting: Turned by 90°**. The tag dialog then shows **Mounting direction** instead of **Rotation**:
  "Counterclockwise (right edge up)" or "Clockwise (left edge up)". This is the edge that points up when the tag hangs. If
  the image is upside down, choose the other direction.

A turned layout always goes to the tag as an image. After a change of the rotation or mounting direction the adapter sends
an image again once, at most three times a day. This send counts like a command: it is part of the number of the day, but also
goes out in the quiet time of the tag and above the daily limit. The same happens when another program sends an image with
another rotation to a tag with an assigned layout: the adapter replaces it with its own image. The adapter accepts 90° and
270° as rotation only for square tags; on all others the AP breaks the image with it.

**Commands** reach the tag at its next check-in: **Redraw**, **Clear queue**, **Deep sleep** and **Reset settings** (with
a confirmation question). **Reboot** and **Scan channel** exist only if the tag is linked to one of the entered APs.
**Flash LED**, **Flash LED long** and **LED off** exist only for tags with an LED. **Delete** removes the tag at all APs
and in ioBroker. It appears again as soon as it reports. States with settings of other adapters (`common.custom`) stay,
unless you set the checkbox **Delete them as well; their settings are lost**.

## Battery protection

Every transfer costs battery. So for automatic sends (triggers "On change" and "In an interval") this applies:

- No image is sent twice: same content, no send.
- **Collection pause:** several changes in a short time become one send.
- **Minimum interval:** at most one send per interval. Default 0 = the longest sleep time that is set at the AP; if it
  is 0 at the AP, it is 1 minute. A shorter interval does not help: the tag fetches at most once per check-in.
- **Quiet time** per tag and the time "No updates between" of the AP: no sends, caught up afterwards.
- **Daily limit:** at most 48 sends per tag and day (instance setting). Every send counts, also probe, editor and
  command (`content.sendsToday`, of these automatic: `content.sendsTodayAuto`). At the limit, automatic sends stop until midnight, and `cmd.send` then sends only new content.
  After a button press, up to 20 more images still go out above it (`content.sendsTodayPress`).

A [button press](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press) is not an automatic send: minimum interval and quiet time do not hold its
image back.

For all sends: while a transfer is open, the adapter does not send. It keeps the newest result and sends it afterwards.

## Tab "Protection limits"

![Tab "Protection limits"](../../docs/images/en/limits.png)

| Field | Default | Meaning |
|---|---|---|
| Minimum interval between automatic sends (min, 0 = longest sleep time set at the AP) | 0 | see above |
| Sends per tag and day | 48 | Daily limit |
| Images per tag and day after a button press, above the daily limit (0 = none) | 20 | see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#the-image-after-a-press) |
| Notices per tag and day (0 = none) | 10 | see [Notice](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#limits) (from 0.10.0) |
| Layout as JSON at most (bytes) | 32768 | Above it, the layout goes as an image. |
| Layout as JSON at most (elements) | 1200 | Above it, the layout goes as an image. |
| Estimated render time on the AP at most (s) | 4.8 | Above it, the layout goes as an image. |
| Draw TrueType text below this size in the adapter and send it as image (px, 0 = off) | 14 | Small TrueType text is sharper as an image. With firmware 2.95 or later, measured sizes apply to the shipped fonts. |
| Re-trigger transfers stuck at the drawing AP | on | see [Drawing AP](#drawing-ap) |
| Send guard | off | see [Send guard](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard) |

The table shortens the field names. The image comes from a test environment with other JSON limits.

## Drawing AP

If a tag is linked to another AP than the one that draws it, the drawing AP must notify the linked AP. If this message
gets lost, the transfer gets stuck.

- **Suggestion:** when you assign a layout, the dialog offers the switch "With the next send, ... draws the tag". Switch it on
  and **Save assignment**: from the next send on, the linked AP draws, and no message between the APs is needed.
- **Radio path changed:** if a tag switches to another AP, the card shows this mark, and the dialog offers **Switch
  drawing AP to ...**.
- **Stuck transfers:** the adapter detects a stuck transfer after the next report of the tag and triggers it again, at
  most once per report and three times per tag and day (tab **Protection limits**, can be switched off). It does not do
  this for images that the AP creates itself.

## Follow the content of a tag

The states under `tags.<MAC>.content.*` show what happens to the content (see [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)):
`content.state` (`waiting`, `sent`, `shown`, `error`), `content.path` (JSON or image), `content.lastSent`,
`content.expectedAt`, `content.lastShown`, `content.lastError` and `content.warning` (state without object or without
value, layout missing). What the messages mean is in [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md).