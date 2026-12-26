---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/04-tags.md
title: Labels
hash: GbWLxyttWJVSgM+CpPSlhaKmr1ZA6JRehv5JHCNOqn0=
---
# Labels

[Back to overview](/#/adapters/openepaperlink) | Back: [Instance and access points](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md) | Next:
[Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)

## "Labels" tab

!["Labels" tab with label cards](../../../de/docs/images/de/tags.png)

Each card is one label. The preview is shown at the top, below it come alias, room, MAC and:

- **Battery** in percent and volts, **Last seen**, **Connecting AP** (the label communicates through this AP) and
  **Drawing AP** (this AP draws the content), **Transmissions today** with the daily limit.
- Badges: **Displayed** (the most recently sent content is on the label), **Waiting** (the adapter holds back new content
  and sends it later, or the AP still holds jobs for the label, then with a count), **Error** (see `content.lastError`), **Content from AP** (the label shows a content type of the AP,
  not a layout of the adapter), **Offline**, **Daily limit reached**, **Radio path changed** (see
  [Drawing AP](#zeichnender-ap)), **Layout missing** (the assigned layout no longer exists), **Ghost** (see
  [Ghosts](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#reiter-geister)).

The preview is the image of the AP. If it is missing, the card shows the preview of the adapter with the badge **Adapter preview**,
but only as long as the adapter's layout is the content of the label. The reason for a missing AP preview is given
on the card ("AP preview not readable") and by the state `preview.apError`.

Above the cards you filter by text (**alias, MAC or room**), **room**, **access point** and **status** and choose
the order under **sorting**. **Reload** reads the list again.

The room comes from the categories of ioBroker: if you assign the device `openepaperlink.0.tags.<MAC>` (or a state below it) to a room,
the room appears on the card.

## Label dialog

A click on the card opens the dialog of the label.

![Label dialog with layout and trigger](../../../de/docs/images/de/tag-dialog.png)

At the top are MAC, type and size, below:

- **Alias:** name of the label. It is written to the AP and is also visible there.
- **Drawing AP:** which AP draws the content. A change requires a confirmation prompt.
- **Content type:** The first entry **Layout from ioBroker** shows a layout of the adapter. Below are the
  content types of the AP (**Content of the AP**, for example clock, weather or image from a URL); then the AP draws by itself,
  and the adapter sends nothing.

### Assign layout

1. **Content type:** "Layout from ioBroker".
2. **Layout:** a saved layout (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).
3. **Parameters:** If the layout has parameters (see [Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#parameter-und-vorlagen)), their fields
   appear here. A state parameter gets a state ID (with selection button), a text or number parameter a value. Empty fields take the default of the layout. The **JSON** switch shows all parameters
   as a JSON object.
4. **Select trigger** (next section).
5. **Save assignment.**
6. **Send test** sends the saved assignment immediately if the content has changed, and shows the path (JSON or image), the size and the estimated rendering time. Afterwards the dialog follows the label until it shows the content
   (at most 10 minutes). If nothing has changed, the test sends nothing; the state `cmd.send` sends
   even without a change.

Every new label starts with the content of the AP and the trigger "Only on command". So nothing is sent until
you assign a layout and then a trigger follows (change, interval) or you press **Send test**.

### Triggers

| Triggers            | When sending happens                                                                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **On change**       | When a state of the layout changes. With **Triggering states** (one ID per line) only these trigger. The **Batch pause (s)** (default 10 s) waits for further changes before drawing.             |
| **At interval**     | **Schedule** "Every n minutes" with **Interval (min)** or "Cron expression" (`Minute Stunde Tag Monat Wochentag`, for example `*/15 6-22 * * *`). Sending happens only if the result has changed. |
| **Only on command** | Only via **Send test**, the editor, the state `cmd.send` or a script.                                                                                                                             |

If the layout contains a curve, it is drawn with the current data on every transmission.

- **On change:** The adapter additionally redraws the curve at the rhythm of its time segments, so that it keeps running even without new values. A time segment is the duration of the curve divided by its width in pixels, so at 24 hours on 250 pixels it is about 6 minutes, but never more often than the minimum interval. A transmission is only sent if the image has changed.
- **On cycle:** The curve does not trigger any transmissions of its own. It keeps running along with the cycle.

For "On change" and "At interval" there is additionally:

- **Minimum interval (min):** empty = value of the instance (tab **Protection limits**); only longer values take effect. It also applies to the cycle: cycle 15 with minimum interval 20 sends at most every 20 minutes.
- **At most per day:** own daily limit of this label; only values below the instance value take effect.
- **Quiet time (no automatic sending, afterwards caught up):** from HH:MM to HH:MM.
- **Time alone triggers:** Without this checkbox, the adapter does not send if only a time or a date has changed in the layout (saves battery). With the checkbox, this also counts as a change: if a time is shown in the layout, every transmission of the cycle goes out, even if nothing else has changed.

Below the fields it shows how often the label automatically sends at most: the cycle or the changes, raised by the minimum interval that actually applies (instance, sleep time of the AP or label). For "On change" with a curve, it also shows how often the curve is redrawn. For **Maximum per day** it shows how many transmissions were automatic today and how many were manual (test, editor, command). Both count toward the daily limit. If `content.sendsTodayAuto` does not yet have a value from today (for example directly after updating to 0.8.0), only the total is shown there with the note "not yet counted".

### Label settings and commands

Below the assignment are the settings of the label at the AP: **Rotation**, **Update mode** (Standard, Always full, Fast without red, Fast) and **Invert**. **Save label settings** writes them to the AP.

### Buttons and LED

If the label has buttons or an LED, the dialog shows separate sections for them, see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md). Each has its own button for saving.

### Pages

Below the layout, the section **Pages** sets up further layouts for the same label that switch by button, schedule or condition (from 0.10.0), see [Pages](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md). Each page change is one transmission.

### Mounting the label rotated

- **Upside down (180°):** Set **Rotation** to 180°. The assigned layout stays the same.
- **Rotated by 90° (portrait instead of landscape or vice versa):** assign a layout where width and height are swapped, for example 128x296 for a label with 296x128. Templates for this are available in the [Library](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#bibliothek) under **Mounting: rotated by 90°**. Instead of **Rotation**, the label dialog then shows **Mounting direction**: "Counterclockwise (right edge up)" or "Clockwise (left edge up)". This refers to the edge that is at the top when the label is hanging. If the image is upside down, choose the other direction.

A rotated layout always goes to the label as an image. After a change of rotation or mounting direction, the adapter sends an image once again, at most three times a day. This transmission counts like a command: it appears in the count for the day, but it also goes out during the label's quiet time and beyond the daily limit. This also applies if another program sends an image with a different rotation to a label that has a layout assigned: the adapter replaces it with its own image. The AP destroys the image if 90° and 270° are used as rotation on labels that are not square, so the adapter only accepts these on square labels.

**Commands** reach the label at the next check-in: **Redraw**, **Clear queue**, **Deep sleep** and
**Reset settings** (with confirmation prompt). **Restart** and **Search channel** are only available if the label is connected to one
of the registered APs, **Blink LED**, **Blink LED long** and **LED off** only for labels with an LED. **Delete** removes the label at all APs and in ioBroker; it appears again as soon as
it reports in. States with settings of other adapters (`common.custom`) remain in that case, unless you set
the checkbox **Also delete these, their settings will be lost**.

## Battery protection

Every transmission costs battery. For automatic transmissions (the triggers "On change" and "At interval") the following applies:

- No image is sent twice: same content, no transmission.
- **Batch pause:** several changes in quick succession are combined into one transmission.
- **Minimum interval:** at most one transmission per interval. Default 0 = the longest sleep time set on the AP; if it is set to 0 on the AP, it is 1 minute. Shorter values do not help: the label fetches at most once per check-in.
- **Quiet time** per label and the AP's "No updates between" time: no transmissions, the missed ones are sent afterwards.
- **Daily limit:** at most 48 transmissions per label and day (instance setting). Every transmission counts, including test, editor and command (`content.sendsToday`, of which automatic: `content.sendsTodayAuto`). At the limit, automatic transmissions stop until midnight; `cmd.send` then only sends new content. After a button press, up to 20 further images may still go out beyond it (`content.sendsTodayPress`).

A [button press](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#das-bild-nach-dem-druck) does not count as an automatic transmission: the minimum interval and quiet time do not slow down its image.

For all transmissions: as long as a transmission is pending, the adapter does not send; it holds the latest result and sends it afterwards.

## Tab "Protection limits"

![Tab "Protection limits"](../../../de/docs/images/de/limits.png)

| Field                                                                                    | Default | Meaning                                                                                                          |
| ---------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------- |
| Minimum interval for automatic transmissions (min, 0 = longest sleep time per AP)        | 0       | see above                                                                                                        |
| Transmissions per label and day                                                          | 48      | Daily limit                                                                                                      |
| Images per label and day after a button press, beyond the daily limit (0 = none)         | 20      | see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#das-bild-nach-dem-druck)  |
| Notices per label and day (0 = none)                                                     | 10      | see [Notice](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#grenzen) (from 0.10.0)        |
| Layout as JSON at most (bytes)                                                           | 32768   | Above this, the layout is sent as an image.                                                                      |
| Layout as JSON at most (elements)                                                        | 1200    | Above this, the layout is sent as an image.                                                                      |
| Estimated render time on the AP at most (s)                                              | 4,8     | Above this, the layout is sent as an image.                                                                      |
| TrueType text below this size is drawn in the adapter and sent as an image (px, 0 = off) | 14      | Small TrueType text is sharper as an image. From firmware 2.95, measured sizes apply for the bundled fonts.      |
| Retrigger hanging transmissions on the drawing AP                                        | on      | see [Drawing AP](#zeichnender-ap)                                                                                |
| Transmission lock                                                                        | off     | see [Transmission lock](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) |

The table abbreviates the field names. The image comes from a test environment with different JSON limits.

## Drawing AP

If a label is connected to an AP other than the one that draws it, the drawing AP must notify the connecting AP. If this message is lost, the transmission hangs.

- **Suggestion:** When assigning a layout, the dialog offers the switch "With the next transmission ... draws the label". Turn it on and click **Save assignment**: from the next transmission on, the connecting AP draws, and no message between the APs is needed.
- **Radio path changed:** If a label switches to another AP, the card shows this mark, and the dialog offers **Switch drawing AP to ...**.
- **Hanging transmissions:** The adapter detects a hanging transmission after the label's next message and triggers it again, at most once per message and three times per label and day (tab **Protection limits**, can be switched off). For images that the AP generates itself, it does not do this.

## Track the content of a label

The data points under `tags.<MAC>.content.*` show what happens to the content (see [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)): `content.state` (`waiting`, `sent`, `shown`, `error`), `content.path` (JSON or image), `content.lastSent`, `content.expectedAt`, `content.lastShown`, `content.lastError` and `content.warning` (data point without object or without value, layout missing). What the messages mean is described in [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md).