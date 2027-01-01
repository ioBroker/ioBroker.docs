---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md
title: Note, Blockly and label image
hash: PFmmIflug7+e5o1HSR48S4z9E3Gv1odEca7+VNjEtSs=
---
# Note, Blockly and label image

[Back to overview](/#/adapters/openepaperlink) | Back: [Pages](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md) | Next:
[QR code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md)

As of version 0.10.0, a script can show a short note on a label, use its own Blockly blocks, and query the image that a label displays.

## Note

A note is a page that the adapter shows for a while, for example "The doorbell rang" when the doorbell rings. Afterwards, the label returns to the page it would show without the note. The adapter builds the note to fit the size, colors and mounting of the label: a header with the title, an icon and the text. A text that does not fit even at the smallest font size ends with `...`.

![Notes in 296x128, 128x296 (rotated), 400x300 and 640x384](../../../de/docs/images/de/notice.png)

### Show note

```js
sendTo('openepaperlink.0', 'notice', { tag: 'Flur', text: 'Es hat an der Tür geklingelt', icon: 'doorbell', led: true }, answer => {
    log(JSON.stringify(answer));
});
```

| Field              | Meaning                                                                                                                                                                                 | Default                       |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `tag` or `mac`     | Name (alias) or MAC of the label                                                                                                                                                        | Required                      |
| `text`             | Text of the note, 1 to 200 characters                                                                                                                                                   | Required, except for `layout` |
| `title`            | Title in the header, at most 60 characters                                                                                                                                              | "Note" in the system language |
| `icon`             | Icon from the bundled MDI icons, for example `doorbell`, `washing-machine`, `alert` (list in the editor under **Icon**)                                                                 | no icon                       |
| `color`            | Color of the icon: `accent` (red or yellow, depending on the label) or `black`                                                                                                          | `accent`                      |
| `layout`, `params` | A custom layout with parameters instead of the text (as with `render`)                                                                                                                  |                               |
| `seconds`          | Minimum duration of the note: 10 to 86400, or 0 until a key press or `noticeEnd` (at most 24 hours)                                                                                     | 120                           |
| `led`              | `true` makes the LED blink in the accent color, or an LED pattern as with `led` ([LED from scripts](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten)) | no LED                        |
| `ignoreQuiet`      | Show the note also during the label's quiet time                                                                                                                                        | `false`                       |

The response is that of `render`, plus `notice` (`true`), `seconds`, `replaced` (an earlier note was visible and was replaced) and `truncated` (the text was shortened). Without a script, you write the text in `tags.<MAC>.cmd.notice`: plain text shows a note with the defaults, a text beginning with `{` is treated as JSON with the fields above, an empty text ends the note. Errors at this data point end up in `content.lastError` and as a warning in the log.

### How long a note stays

The label fetches the note at its next check-in. Only then does the time from `seconds` begin; the note therefore stays at least that long. If the label does not fetch the note within 10 minutes, it expires, and the label gets its page back. A note that would end during the AP's sleep time ends one minute before that begins.

While a note is visible:

- Triggers, the page plan and the return to the page of the plan wait. They are not lost: when the note ends, the label shows the page that is then due.
- A **key press** acknowledges the note. A key for pages then turns pages as usual.
- `render`, `send`, `cmd.send`, **Send test** and page commands end the note when they send their own content.
- A new assignment (`setAssignment`, `setLayout`, block "Assign layout", `content.layout`) does not end the note. The return then shows the new assignment.
- A second note replaces the first.

The return is a transmission like a command: it also crosses the label's day boundary. If it fails (AP offline, AP sleep time), the adapter retries as soon as the AP is back, at the end of the sleep time, or every 5 minutes, and writes a warning.

### borders

The adapter rejects a note (response `ok: false` with the reason) and does not make it up later:

- in the label's quiet time (`quiet time until 06:00`), except with `ignoreQuiet`;
- via **Notes per label and day** (instance settings, tab **Protection limits**, default 10, 0 disables notes): `notice limit of 10 reached today`;
- when the AP is offline, during the AP's sleep time, or when the label is unreachable;
- when the label is showing content from the AP (`notice needs content source "layout"`);
- when the label has no layout it can return to (`assigned layout <id> does not exist`, `notice needs an assigned layout to return to`).

Each note costs two transmissions: the note and the return. With the default of 10 notes, a script error therefore costs at most 20 transmissions per day.

**LED:** The label fetches the LED pattern after the image at check-in; the LED therefore blinks shortly after the note appears. While a pattern is waiting, the adapter holds back images for up to 2 minutes; the return of a short note may therefore come somewhat later.

### States

| State                             | Meaning                                                                                             |
| --------------------------------- | --------------------------------------------------------------------------------------------------- |
| `tags.<MAC>.cmd.notice`           | Show note (text or JSON), empty text ends it                                                        |
| `tags.<MAC>.content.notice`       | Running note as JSON (`state`, `since`, `until`, `title`, `text` or `layout`), empty without a note |
| `tags.<MAC>.content.noticesToday` | Notes today                                                                                         |

A running note survives a restart of the adapter. Going back to 0.9.0: first end the notes with `noticeEnd`; 0.9.0 does not know them, the new data points remain without function.

## Blockly

The adapter provides eight blocks for the Blockly editor of the adapter `javascript`. They are in the category **sendTo**:

![Adapter blocks in the category sendTo](../../../de/docs/images/de/blockly-blocks.png)

| block           | command                                                                                 |
| --------------- | --------------------------------------------------------------------------------------- |
| Show note       | `notice`                                                                                |
| End notice      | `noticeEnd`                                                                             |
| Switch page     | `page` (next, previous, page of the plan or a number)                                   |
| Send label      | `send`, with layout `render`                                                            |
| Assign layout   | `setAssignment`, the trigger remains                                                    |
| Blink LED       | `led`                                                                                   |
| Label command   | `tagCmd`                                                                                |
| Get label image | `getTagImage`, stores the file path in a variable and then runs the blocks under "then" |

Each block takes the label by name or MAC and selects the instance. Parameters are a JSON text such as `{"room":"Küche"}`; if it is
not valid JSON, the block writes a warning and sends nothing. Errors of the adapter (for example "unknown tag") appear as a
warning in the log of the script. The blocks appear after the adapter has been installed; reload the script editor once for this.
Scripts with these blocks show unknown blocks under versions before 0.10.0.

## Label image

`getTagImage` returns the image showing a label as a PNG file: the image that the adapter reads from the AP after the last transmission, not the adapter's preview. It therefore also shows content from the AP.
[QR codes](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wo-das-passwort-steht) are hidden in it.

```js
sendTo('openepaperlink.0', 'getTagImage', { tag: 'Küche', scale: 3 }, answer => {
    if (answer.ok) {
        sendTo('telegram.0', 'send', { text: answer.path, caption: answer.name });
    }
});
```

| Field          | Meaning                                                                                         | Default  |
| -------------- | ----------------------------------------------------------------------------------------------- | -------- |
| `tag` or `mac` | Name (alias) or MAC of the label                                                                | Required |
| `scale`        | 1 to 4 times the pixels of the label (without smoothing); the long side has at most 2048 pixels | 2        |
| `fresh`        | Read the image again from the AP beforehand                                                     | `false`  |
| `data`         | Additionally return the PNG as Base64 in `data`                                                 | `false`  |

The response contains `width`, `height`, `scale`, `readAt` (when the image was read from the AP), `state` (`content.state`; `sent` or
`waiting` means: a new image is on its way), `path` (file on the ioBroker host, for devices on the same host), `file`
(`iobfile://...`, for devices that read the file storage) and `url`. If there is no image yet, the response is
`no image of this tag yet`.

**Privacy:** An image that a device sends leaves the house and may show private things (calendar, names, who is at home).

## Examples

| Script                 | What it does                                                                                         |
| ---------------------- | ---------------------------------------------------------------------------------------------------- |
| `oepl-notice-doorbell` | Doorbell rings: notice with symbol and LED, at most one per minute                                   |
| `oepl-notice-washer`   | Power of the washing machine below 3 W for 3 minutes after a cycle: notice until a button is pressed |
| `oepl-telegram-image`  | Telegram question "/bild Küche" or "Was zeigt Küche?": the bot replies with the image                |

The scripts are located in [`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts),
each as JavaScript and as Blockly (import as described under [Examples](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md#vor-dem-ersten-beispiel)). The Telegram example
only replies to private messages from the user IDs in `allowedUserIds` (in Blockly the block "setze allowedUserIds"); with an empty list it
replies to nobody. Your ID is shown in `telegram.0.communicate.requestUserId` after a message to the bot, see
[Telegram: who may write](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md#telegram-wer-schreiben-darf).