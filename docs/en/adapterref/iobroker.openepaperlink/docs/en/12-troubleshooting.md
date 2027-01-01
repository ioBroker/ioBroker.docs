---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Troubleshooting

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md) | Next:
[Examples](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md)

The messages of the adapter in the log are in English. They are written here word for word, with placeholders in angle
brackets (`<mac>` is the MAC of the tag, `<key>` the key of the access point). Many warnings come only once per run, hour
or day. Repeats are at level `debug`.

Where to look:

- **Log** of the instance (admin, **Logs**).
- States of the tag: `content.lastError`, `content.warning`, `content.state`, `preview.apError`.
- States of the AP: `aps.<key>.info.*` and `health.*`. For the AI picture: `ai.lastError`.
- Reachability: `aps.<key>.info.online` and `tags.<MAC>.status.available`, the opposite in `info.unreachable` and
  `status.unreachable` (since 0.6.0, see [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md#notes-on-individual-states)).
- Notifications (bell in the admin).

## Connection and access points

| Message | Meaning and remedy |
|---|---|
| `No access point configured` | No AP is entered in the tab **Access points**. Enter one and save. |
| `AP <key> (<address>) not reachable: <reason>; retrying` | Appears when the instance starts and the AP does not answer after 30 s or two attempts. Check address, power and network. Open the web interface of the AP in the browser. The adapter keeps trying. |
| `AP <key> (<address>) not reachable for 5 min: <reason>; retrying` | The connection to a running AP has been gone for 5 min. When it is back, `AP <key> reachable again after <n> min` appears in the log (level info). |
| `UDP search failed: <message>` | The search in the network did not work (for example ioBroker in a container without broadcast). Enter the AP by hand. |
| `AP key "<given>" is used as "<key>"` | The key contained characters other than a-z, 0-9 and `_`. The adapter uses the cleaned form. Adjust it in the tab **Access points**. |
| `AP <key>: stopsleep=<n>, maxsleep=<n> keeps tags awake and drains their batteries; recommended: stopsleep 0, maxsleep 10` | A setting at the AP keeps the tags awake. In the tab **Access point settings**, switch off the shorter wait during setup and set the longest sleep to 10 min. |
| `AP <key>: read back differs for <settings>` | The AP stored a setting differently from what was written. In the tab **Access point settings**, press **Read again**. |
| `AP <key>: reboot blocked by the write guard` | The [send guard](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard) is on. |
| `Send guard active, allowed tags: <list>` | Hint at the start: the send guard is on, only these tags are written. |

## Tags and sending

| Message (log or `content.lastError`) | Meaning and remedy |
|---|---|
| `daily limit of <n> sends reached, triggers send again tomorrow (commands still send)` | The daily limit is reached. Automatic sends stop until midnight. Check the trigger (too many changes?), set a collection pause or a minimum interval, or raise the limit in the tab **Protection limits**. For the form `daily limit of <n> sends of this tag reached, ...`, the own limit from the tag dialog (**At most per day**) applies. |
| `Tag <mac>: daily limit of <n> sends reached, sending anyway (command)` | A command (probe, `cmd.send`, script) still sends above the daily limit. Once a day as a warning. |
| `Tag <mac>: command not sent, content unchanged and daily limit of <n> sends reached` | Above the daily limit, a command does not send unchanged content. |
| `not shown in time (tag offline or transfer failed)` | The tag did not fetch the content in time. Is it offline (battery, range)? Is the transfer stuck at the drawing AP? See [Drawing AP](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#drawing-ap). Since version 0.7.1 this message no longer appears when the AP dropped the content as an identical image, so the tag already shows it (before, after `cmd.send` with unchanged content, for image content and for changed content that is drawn the same). For this the adapter needs the log of the AP (connection over WebSocket). |
| `Tag <mac>: content unchanged, sending "refresh" to AP <ap> so that the tag draws it again` | Info after `cmd.send` (or a send with `force`) without a change of the content, since version 0.8.0 also for image content with `/current/<MAC>.raw` on the AP: the AP draws the content again, the tag fetches it at its next check-in. If the AP drew the content before this `refresh` and dropped it as an identical image, `drew the content before the "refresh" took effect, sending "refresh" again` follows after 5 seconds. |
| `transfer timeout reported by the AP` | The AP reports that the transfer broke off. Mostly radio: move the tag closer to the AP or change the AP. The next send tries again. |
| `AP <ap> does not render between <from>:00 and <to>:00 (sleeptime)` | The quiet time "No updates between" of the AP is running. Also appears in `content.lastError` for automatic sends. The adapter catches those up after the quiet time ends. Commands (probe, `cmd.send`, script) fail with this message. |
| `write to tag <mac> blocked by write guard` | The send guard is on, and the tag is not in `settings.sendAllowlist`. |
| `no AP available for this tag` | No entered AP knows the tag. Check the pairing at the AP or enter the AP. |
| `pending stuck at drawing AP <ap>, re-triggered 3 times today` | The transfer is stuck at the drawing AP, and re-triggering did not help three times. In the tag dialog, choose the linked AP as the drawing AP. |
| `image deleted at the AP again (<reason>), re-sent <n> times today` | The adapter has already re-sent the image three times today because the AP no longer had the image file (`Not found`) or the tag restarted. The reason is in the brackets. Watch tag and AP (restarts, battery) and check the free memory of the AP. |
| `Tag <mac>: content mode changed to <mode> on the AP, switching content source to "ap" (no further sends)` | Someone chose another content type at the AP. The adapter no longer sends in between. To get it back, choose "Layout from ioBroker" again in the tag dialog. |
| `Tag <mac>: AP <apKey> kept the old image (same image), ...` | Info: the AP dropped the drawn content as an identical image, the tag already shows it. After a command (`cmd.send`), `sending "refresh" so that the tag draws it again` follows and the tag draws it again; for image content only if the AP has `/current/<MAC>.raw` (otherwise `no /current/<MAC>.raw on the AP to draw it again`). After automatic sends and without this file, the line ends with `the tag shows this content` and `content.state` becomes `shown`. If the line ends with `but its hash differs from AP <ap>`, the drawing AP probably missed the last transfer; then the content does not count as shown. To redraw anyway, use the command **Redraw** (`cmd.refresh`). With AP firmware 3.01 or later the line counts only if the next tag message of this AP (right after the line) names this tag; otherwise the adapter drops it (debug log `not confirmed by a tag message`). |
| `Tag <mac>: AP <apKey> reports low memory while rendering (<text>)` | The AP runs out of memory while drawing. Simplify the layout or lower the JSON limits in the tab **Protection limits** so that it goes as an image. |
| `Tag <mac>: minimum interval <n> min is shorter than maxsleep <n> min of the drawing AP; the tag fetches at most once per check-in, shorter intervals do not help` | Hint: a minimum interval shorter than the sleep time does not help. |
| `Tag <mac>: rotate not written: only 0 and 2 (0° and 180°) work on a display that is not square; ...` | 90° and 270° break the image on tags that are not square. The state goes back. For a tag mounted turned, assign a layout with width and height swapped, see [Mount a tag turned](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#mount-a-tag-turned). |
| Image is upside down after turned mounting | Choose the other **Mounting direction** in the tag dialog. The adapter then sends the image again once. |
| Time at the edge of a tag mounted turned is sideways | The AP draws its timestamp itself, always in the orientation of the tag type. Switch off the timestamp at the AP. |
| After a step back to 0.8.0 a turned layout is cut off | Versions up to 0.8.0 do not know turned layouts. Assign a layout in the normal size or update again. Translated texts stay readable. |
| `Tag <mac>: cron "<expr>" never matches` | The cron expression of the trigger never matches. Correct it in the tag dialog. |
| `Tag <mac>: content.trigger not accepted: <parse error>` | `content.trigger` does not contain a valid trigger. Save it again in the tag dialog. |
| `Tag <mac>: drawingApWanted not accepted: <error>` | Only the AP that the tag is linked to is allowed as the wanted drawing AP. |

In the tag dialog you also see hints such as "Not shown: the content waits at the drawing AP ..., but the tag is
connected to .... Switch the drawing AP in the tag settings." or "Not sent: the tag already shows this content. The data
point cmd.send sends it again."

## Buttons and LED

| Message or observation | Meaning and remedy |
|---|---|
| A press does not arrive | Is the AP connected by WebSocket (tab **Connection**)? With polling, most presses are lost. Two presses within one second count as one. |
| A press counts twice | The tag did not receive the answer of the AP and reported again. Write a fixed value instead of "Toggle", see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#buttons). |
| `Tag <mac>: button <n>: <id> does not exist` (also in `events.lastError`) | The state of the button is missing, read-only or does not fit the value. Correct it in the tag dialog under **Buttons**. The other actions run. |
| `Tag <mac>: button <n>: message not sent: <reason>` | The messaging adapter rejected the message. Is the instance running, is the recipient right? Check with **Send test message**. |
| `<instance> did not confirm the message` | Info: the message is handed over, the messaging adapter did not answer within 10 s. |
| `Tag <mac>: button <n> was pressed more than 5 min ago, state and message left out` | The press fell into a connection gap. The adapter only writes the times and acknowledges. |
| `Tag <mac>: <n> images after a button press above the daily limit sent today, the next one comes tomorrow` | Info: the limit of images after a press is reached. Actions continue, the image comes on the next day. |
| `Tag <mac>: LED rule waits, no value in <ids>` | A state of the LED condition is missing or has no value. Nothing flashes until then. |
| `Tag <mac>: LED rule stopped for today after <n> minutes of flashing` | Info: **At most per day (min)** is reached. |
| `this tag has no LED` | The tag type names no LED. |
| The LED flashes only after a while | The tag fetches the command at its next check-in, and an open image goes first. |

## Layouts and states

| Message | Meaning and remedy |
|---|---|
| `Tag <label>: assigned layout <id> does not exist` (`content.warning` `layoutMissing: <id>`) | The assigned layout was deleted or renamed. Choose another one in the tag dialog. |
| `Tag <label>: state <id> does not exist` / `... has no value yet` (`content.warning` `missing: ...; noValue: ...`) | A state of the layout is missing or has no value yet. Check the ID in the layout or in the parameters. The element shows its fallback text. |
| `Tag <label>: QR code: <reason>` (`content.warning` `qr: <reason>`) | A QR code is missing or hard to read. Reasons and what to do: [If the code is missing](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#if-the-code-is-missing). |
| `not sent: the place of the Wi-Fi code could not be stored` (`content.lastError`) | Before every send the adapter notes where a Wi-Fi code is in the image, so that it can cover it in preview pictures. The data folder of the instance is not writable: check the free space and the rights, then send again. |
| `Tag <mac>: trigger not active, layout not usable: <message>` | The layout cannot be used. If a required parameter has no value, add it in the tag dialog. If `<message>` is `Not exists` (a send then writes `layout not usable: Not exists` to `content.lastError`), the assigned layout no longer exists (deleted or renamed): choose an existing layout in the tag dialog. |
| `layout <id> is assigned to <tags>` | A layout that tags use can be deleted only after a confirmation question. |
| "Your changes were not saved: the stored layout has version ..." | Someone saved the layout in another window. Keep your draft safe, then load the stored version. |
| `Layout <id>: unchanged template texts now in <language>: "..." to "..."` | Info: the adapter changed unedited texts of a copied template to the system language. Switch off and change back with the checkbox **Keep the texts of the library templates in English**, see [Language of the template texts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#language-of-the-template-texts). |
| `Layout <id>: no text in <language> fits for "...", it stays` | Info: the translated text does not fit the width of the element, the old one stays. Enter a text of your own in the editor. |
| `Layout <id> skipped, its texts stay as they are: <message>` | The layout file is not readable or not valid. The adapter changes nothing in it. |
| "Preview without a valid value for: ... Enter test values or defaults." | A parameter has neither a test value nor a default. Enter a value under **Test values**. |
| `Tag <scope>: history data of element <id> not readable: <message>` | The chart gets no data. Is the state recorded? Is the history instance in the element correct? |

## Images

| Message | Meaning and remedy |
|---|---|
| `Image <key> not allowed (only own files, 0_userdata.0 and vis projects)` | The image is in a storage that is not allowed, or the path has an ending other than `.png`, `.jpg` or `.jpeg`, or characters other than letters without umlauts, digits, `_`, `.`, `/`, `-` and spaces. Rename the file or store it again with **Upload picture**. See [Images](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md#insert-an-image). The warning appears on every render. |
| Image element stays empty, nothing in the log | The file is missing, larger than 2 MB or 2048 pixels per side, or not a PNG/JPEG. Set the log level of the instance to `debug` and look for `Image <key> not readable`. Check adapter and path. |

When uploading (button **Upload picture** or `uploadImage`):

| Message | Meaning and remedy |
|---|---|
| "The picture is larger than 2 MB" (`picture is larger than <n> MB`) | The file is larger than 2 MB. Make it smaller. |
| "Only PNG and JPEG pictures are supported" (`only PNG and JPEG pictures are supported`) | Other formats do not work. Save it as PNG. |
| `image is <w> x <h> pixels, at most 2048 per side` | The image is too big. Make it at most 2048 pixels per side. |

## Fonts

| Message | Meaning and remedy |
|---|---|
| "Font ... is missing on at least one AP" / "Upload needed" | The layout goes as an image until the font is on all APs. Upload it in the tab **Access point settings** under **Fonts and space**. |
| "Pixel font: drawn as image, firmware of AP ... unknown or below 3.01" | Pixel fonts go as JSON only from firmware 3.01. Update the firmware of the AP or accept the image. |
| "Aligning needs all APs online with their font list read" | The named AP is offline or has not reported its fonts yet. Switch the AP on, wait a moment, open the settings again. |
| "A different file with this name is on the AP, it is not overwritten" | The adapter only replaces its own earlier versions. Delete the file in the web interface of the AP, then upload the font. |
| "Not enough free space" | There is no room for the font on the AP. Delete old files in the web interface of the AP. |
| `Font upload of <apPath> to AP <ap> failed: <message>` | The upload broke off. Is the AP reachable? Try again. |

## AI picture

`ai.lastError` has the form `<kind>: <message>`:

| Kind | Meaning and remedy |
|---|---|
| `key` | The provider rejects the key (text of the provider). Check the key in the tab **AI picture** and save. The instance then restarts and the block ends. Without a key, the adapter does not request at all. Only the editor shows this ("No key for the provider: ..."). |
| `quota` | Credit or quota used up. Check the account with the provider (for Gemini: billing set up?). Blocked until midnight. |
| `model` | The model does not exist (`model name "<name>" is not valid` or an answer of the provider). Check the model in the tab **AI picture**. This model is blocked until the restart. |
| `rate` | Too many requests. Pause for as long as the provider demands, otherwise 15 minutes. |
| `rejected` | The provider refused the prompt (`Gemini refused the prompt: ...` or text of the provider). Change the rule text. This prompt is blocked until midnight. A new attempt answers `this prompt was refused by the provider today`. |
| `request` | The provider refused the request for another reason (text of the provider). This prompt is not requested again until the restart. Check the rule text. |
| `unreachable` | Provider not reachable (`<provider> not reachable: <why>`). Check the internet connection. 15 minutes pause. |
| `response` | Unexpected answer, for example without an image. Mostly temporary. 15 minutes pause. |

More messages: `daily limit of <n> AI picture requests reached` (daily limit of requests, until midnight) and "No prompt:
the source data point has no value or no rule matches." in the editor (check the source, add a rule without words as the
last rule).

## Monitoring

| Message | Meaning |
|---|---|
| `AP "<key>": no tag checked in since <time> (<n> watched)` | No watched tag reports at this AP. Check radio module, channel and power of the AP. |
| `Tag <mac or "alias" (mac)>: no check-in since <time>[, expected <time>]` | A single tag does not report. Check battery, range and pairing. |
| `AP <key>: radio not online for <n> min` | The radio module of the AP is not online. Restart the AP. If that does not help, check radio module and firmware. |
| `AP <key>: crashed and restarted at <time>: <text>` | The AP crashed and restarted. If crashes pile up, check firmware and power supply and report it to the OpenEPaperLink project. |

See [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md).

## Daily limit reached by noon

In the tag dialog, **At most per day** shows how many sends today were automatic and how many by hand.

- **Many automatic sends:** below the trigger fields, the dialog shows how often the tag sends at most.
  - The minimum interval is shorter than expected: if it is empty and 0 in the tab **Protection limits**, the sleep time
    of the AP applies, and if that is 0 at the AP, it is 1 minute.
  - A chart under "On change" is also redrawn at the pace of its time sections, for 24 hours on 250 pixels about every
    6 minutes. Up to version 0.7.0 this also applied under "In an interval", on top of the interval.
  - With **Time alone triggers** and a time in the layout, every send goes out, even if nothing else has changed.
  - Remedy: set a **Minimum interval (min)** at the tag, for example 15. Only tick **Time alone triggers** if the time in
    the layout should always be right.
- **Many sends by hand:** probe, editor and `cmd.send` count too. While building a layout, that adds up quickly; the
  limit starts again at midnight.

See the section "Triggers" in [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md) and [Battery protection](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#battery-protection).

## Tag shows nothing new

1. In the tab **Tags**, look at the card: mark "AP content"? Then choose "Layout from ioBroker" in the tag dialog and save
   the assignment.
2. Trigger "Only by command"? Then only **Send probe** or `cmd.send` sends.
3. **Send probe** in the tag dialog: if "Not sent: the tag already shows this content" appears, the layout is unchanged.
   `cmd.send` sends anyway.
4. `content.state` stays `sent`? The tag has not checked in yet. A tag fetches content only at check-in, which can take up
   to a few minutes depending on the sleep time of the AP.
5. Read `content.lastError` and the log (tables above).

## Report a problem

If none of this helps, report it in the forum or as an issue:

- Forum: [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- GitHub: [Issues](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)

Helpful details:

- Version of the adapter, of the js-controller and the firmware of the AP (`aps.<key>.info.firmware`).
- The lines from the log, best with log level `debug` of the instance (tab **Instances**, expert mode).
- For display errors, an image of the preview in the editor and a photo of the tag.
- The layout as an export (it contains no state IDs).

Before publishing, replace MAC addresses, IP addresses and names from your home.