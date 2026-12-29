---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Notice, Blockly and tag image

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Pages](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md) | Next:
[QR code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)

From version 0.10.0, a script can show a short notice on a tag, use own Blockly blocks and ask for the picture a tag shows.

## Notice

A notice is a page the adapter shows for a while, for example "Someone is at the door" when the doorbell rings. After
that, the tag returns to the page it would show without the notice. The adapter builds the notice in the size, colours and
mounting of the tag: a header with the title, a symbol and the text. A text that does not fit even in the smallest font
size ends with `...`.

![Notices in 296x128, 128x296 (turned), 400x300 and 640x384](../../docs/images/en/notice.png)

### Show a notice

```js
sendTo('openepaperlink.0', 'notice', { tag: 'Hall', text: 'Someone is at the door', icon: 'doorbell', led: true }, answer => {
    log(JSON.stringify(answer));
});
```

| Field | Meaning | Default |
|---|---|---|
| `tag` or `mac` | Name (alias) or MAC of the tag | required |
| `text` | Text of the notice, 1 to 200 characters | required, unless `layout` |
| `title` | Title in the header, at most 60 characters | "Notice" in the language of the system |
| `icon` | Symbol of the bundled MDI symbols, for example `doorbell`, `washing-machine`, `alert` (list in the editor under **Symbol**) | no symbol |
| `color` | Colour of the symbol: `accent` (red or yellow, depending on the tag) or `black` | `accent` |
| `layout`, `params` | An own layout with parameters instead of the text (like `render`) | |
| `seconds` | Shortest time the notice stays: 10 to 86400, or 0 until a button press or `noticeEnd` (at most 24 hours) | 120 |
| `led` | `true` flashes the LED in the accent colour, or an LED pattern like `led` ([LED from scripts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts)) | no LED |
| `ignoreQuiet` | Show the notice also in the quiet time of the tag | `false` |

The answer is the answer of `render` plus `notice` (`true`), `seconds`, `replaced` (an older notice was
visible and was replaced) and `truncated` (the text was shortened). Without a script, write the text into `tags.<MAC>.cmd.notice`: plain text
shows a notice with the defaults, a text starting with `{` is read as JSON like the fields above, an empty text ends the
notice. Errors of this state go to `content.lastError` and as a warning into the log.

### How long a notice stays

The tag fetches the notice at its next check-in. The time in `seconds` starts then, so the notice stays at least this long.
If the tag does not fetch the notice within 10 minutes, it is dropped and the tag gets its page again. A notice that would end
in the sleep time of the AP ends one minute before it.

While a notice is shown:

- Triggers, the plan of the pages and the return to the page of the plan wait. They do not get lost: when the notice ends,
  the tag shows the page that is due then.
- A **button press** acknowledges the notice. A button for pages then changes the page as always.
- `render`, `send`, `cmd.send`, **Send probe** and page commands end the notice when they send their own content.
- A new assignment (`setAssignment`, `setLayout`, block "assign layout", `content.layout`) does not end the notice. The
  return then shows the new assignment.
- A second notice replaces the first.

The return is a send like a command: it also goes above the daily limit of the tag. If it fails (AP offline, sleep time of the
AP), the adapter tries again when the AP is back, at the end of the sleep time or every 5 minutes, and writes one warning.

### Limits

The adapter refuses a notice (answer `ok: false` with the reason) and does not catch it up:

- in the quiet time of the tag (`quiet time until 06:00`), unless `ignoreQuiet`;
- above **Notices per tag and day** (instance settings, tab **Protection limits**, default 10, 0 switches notices off): `notice limit of 10 reached today`;
- when the AP is offline, in the sleep time of the AP or when the tag is not reachable;
- when the tag shows content of the AP (`notice needs content source "layout"`);
- when the tag has no layout to return to (`assigned layout <id> does not exist`, `notice needs an assigned layout to return to`).

Every notice costs two sends: the notice and the return. With the default of 10 notices, a script error can therefore cost at
most 20 sends a day.

**LED:** the tag takes the LED pattern at the check-in after the picture, so the LED flashes shortly after the notice appears.
While a pattern waits, the adapter holds pictures back for up to 2 minutes, so the return of a short notice can come a bit later.

### States

| State | Meaning |
|---|---|
| `tags.<MAC>.cmd.notice` | Show a notice (text or JSON), empty text ends it |
| `tags.<MAC>.content.notice` | Running notice as JSON (`state`, `since`, `until`, `title`, `text` or `layout`), empty without a notice |
| `tags.<MAC>.content.noticesToday` | Notices today |

The adapter keeps a running notice over a restart. Going back to 0.9.0: end the notices first with `noticeEnd`; 0.9.0 does not
know them, the new states stay without function.

## Blockly

The adapter brings eight blocks for the Blockly editor of the adapter `javascript`. They are in the category **sendTo**:

![Blocks of the adapter in the category sendTo](../../docs/images/en/blockly-blocks.png)

| Block | Command |
|---|---|
| show notice | `notice` |
| end notice | `noticeEnd` |
| change page | `page` (next, previous, page of the plan or a number) |
| send tag | `send`, with a layout `render` |
| assign layout | `setAssignment`, the trigger stays |
| flash LED | `led` |
| tag command | `tagCmd` |
| get tag image | `getTagImage`, stores the file path in a variable and then runs the blocks under "then" |

Every block takes the tag by name or MAC and chooses the instance. Parameters are a JSON text such as `{"room":"Kitchen"}`; if
it is not valid JSON, the block writes a warning and sends nothing. Errors of the adapter (for example "unknown tag") appear as
a warning in the log of the script. The blocks appear after the installation of the adapter; reload the script editor once.
Scripts with these blocks show unknown blocks under versions before 0.10.0.

## Tag image

`getTagImage` returns the picture a tag shows as a PNG file: the picture the adapter reads from the AP after the last
transfer, not the preview of the adapter. So it also shows content of the AP.
[QR codes](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#where-the-password-is) are covered in it.

```js
sendTo('openepaperlink.0', 'getTagImage', { tag: 'Kitchen', scale: 3 }, answer => {
    if (answer.ok) {
        sendTo('telegram.0', 'send', { text: answer.path, caption: answer.name });
    }
});
```

| Field | Meaning | Default |
|---|---|---|
| `tag` or `mac` | Name (alias) or MAC of the tag | required |
| `scale` | 1 to 4 times the pixels of the tag (no smoothing); the long side has at most 2048 pixels | 2 |
| `fresh` | Read the picture from the AP again first | `false` |
| `data` | Also return the PNG as Base64 in `data` | `false` |

The answer contains `width`, `height`, `scale`, `readAt` (when the picture was read from the AP), `state` (`content.state`;
`sent` or `waiting` means: a new picture is on the way), `path` (file on the ioBroker host, for messaging adapters on the same
host), `file` (`iobfile://...`, for messaging adapters that read the file storage) and `url`. Without a picture so far, the
answer is `no image of this tag yet`.

**Privacy:** a picture sent by a messaging adapter leaves the house and can show private things (calendar, names, who is at home).

## Examples

| Script | What it does |
|---|---|
| `oepl-notice-doorbell` | Doorbell rings: notice with symbol and LED, at most one a minute |
| `oepl-notice-washer` | Power of the washing machine below 3 W for 3 minutes after a run: notice until a button press |
| `oepl-telegram-image` | Telegram question "/image Kitchen" or "What does Kitchen show?": the bot answers with the picture |

The scripts are in [`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts),
each as JavaScript and as Blockly (import as in [Examples](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md#before-the-first-example)). The Telegram example only
answers private messages from the user ids in `allowedUserIds` (in Blockly the block "set allowedUserIds"); with an empty list it answers
nobody. Find your id in `telegram.0.communicate.requestUserId` after a message to the bot, see
[Telegram: who may write](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md#telegram-who-may-write).