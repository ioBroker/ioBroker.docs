---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/12-troubleshooting.md
title: Troubleshooting
hash: KqI8FWmSLk7ryyerpHo0WnH6bNP4g/hhIIR6teUPUzk=
---
# Troubleshooting

[Back to overview](/#/adapters/openepaperlink) | Back: [Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)

The adapter's messages in the log are in English. They are quoted here verbatim, with placeholders in angle brackets
(`<mac>` is the MAC of the tag, `<key>` the key of the access point). Many warnings appear only once per run,
hour or day; repetitions are at level `debug`.

Where to look:

- **Log** of the instance (Admin, **Logs**).
- Data points of the tag: `content.lastError`, `content.warning`, `content.state`, `preview.apError`.
- Data points of the AP: `aps.<schlüssel>.info.*` and `health.*`; for the AI image `ai.lastError`.
- Reachability: `aps.<schlüssel>.info.online` and `tags.<MAC>.status.available`, the opposite in `info.unreachable`
  and `status.unreachable` (since 0.6.0, see [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md#hinweise-zu-einzelnen-datenpunkten)).
- Notifications (bell in Admin).

## Connection and access points

| Message                                                                                                                    | Meaning and remedy                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `No access point configured`                                                                                               | No AP is entered on the tab **Access Points**. Enter one and save.                                                                                                                              |
| `AP <key> (<address>) not reachable: <reason>; retrying`                                                                   | Appears at instance start when the AP does not respond after 30 s or two attempts. Check address, power and network; open the web interface of the AP in the browser. The adapter keeps trying. |
| `AP <key> (<address>) not reachable for 5 min: <reason>; retrying`                                                         | The connection to a running AP has been lost for 5 min. Once it is back, `AP <key> reachable again after <n> min` appears in the log (level info).                                              |
| `UDP search failed: <message>`                                                                                             | The network search failed (for example ioBroker in a container without broadcast). Enter the AP manually.                                                                                       |
| `AP key "<given>" is used as "<key>"`                                                                                      | The key contained characters other than a-z, 0-9 and `_`; the adapter uses the cleaned form. Adjust it on the tab **Access Points**.                                                            |
| `AP <key>: stopsleep=<n>, maxsleep=<n> keeps tags awake and drains their batteries; recommended: stopsleep 0, maxsleep 10` | A setting on the AP keeps the tags awake. On the tab **AP settings**, turn off the shorter wait time during setup and set the longest sleep time to 10 min.                                     |
| `AP <key>: read back differs for <settings>`                                                                               | The AP stored a setting differently from what was written. On the tab **AP settings**, click **Reread**.                                                                                        |
| `AP <key>: reboot blocked by the write guard`                                                                              | The [send lock](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) is on.                                                                                 |
| `Send guard active, allowed tags: <list>`                                                                                  | Notice at start: the send lock is on, only these tags are written to.                                                                                                                           |

## Tags and sending

| Message (log or `content.lastError`)                                                                                                                               | Meaning and remedy                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `daily limit of <n> sends reached, triggers send again tomorrow (commands still send)`                                                                             | The daily limit has been reached. Automatic sends stop until midnight. Check the triggers (too many changes?), set a batch pause or a minimum interval, or raise the limit on the tab **Protection limits**. For the form `daily limit of <n> sends of this tag reached, ...`, the tag's own limit from the tag dialog applies (**At most per day**). |
| `Tag <mac>: daily limit of <n> sends reached, sending anyway (command)`                                                                                            | A command (test, `cmd.send`, script) sends anyway above the daily limit. Once a day as a warning.                                                                                                                                                                                                                                                     |
| `Tag <mac>: command not sent, content unchanged and daily limit of <n> sends reached`                                                                              | Above the daily limit, a command does not send unchanged content.                                                                                                                                                                                                                                                                                     |
| `not shown in time (tag offline or transfer failed)`                                                                                                               | The tag did not fetch the content in time. Is it offline (battery, range)? Does the transfer depend on the drawing AP? See [Drawing AP](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#zeichnender-ap).                                                                                                                                        |
| `transfer timeout reported by the AP`                                                                                                                              | The AP reports that the transfer was aborted. Usually radio: move the tag closer to the AP or switch AP. The next send will try again.                                                                                                                                                                                                                |
| `AP <ap> does not render between <from>:00 and <to>:00 (sleeptime)`                                                                                                | The quiet time "No updates between" of the AP is running. This also applies to automatic sends in `content.lastError`; the adapter catches these up after the quiet time ends. Commands (test, `cmd.send`, script) fail with this message.                                                                                                            |
| `write to tag <mac> blocked by write guard`                                                                                                                        | The send lock is on, and the tag is not in `settings.sendAllowlist`.                                                                                                                                                                                                                                                                                  |
| `no AP available for this tag`                                                                                                                                     | No entered AP knows the tag. Check the pairing on the AP or enter the AP.                                                                                                                                                                                                                                                                             |
| `pending stuck at drawing AP <ap>, re-triggered 3 times today`                                                                                                     | The transfer depends on the drawing AP, and triggering again failed three times. In the tag dialog, select the connecting AP as the drawing AP.                                                                                                                                                                                                       |
| `image deleted at the AP again (<reason>), re-sent <n> times today`                                                                                                | Today the adapter has already resent the image three times, because the AP no longer had the image file (`Not found`) or the tag restarted; the reason is in the brackets. Watch the tag and AP (restarts, battery) and check the free memory of the AP.                                                                                              |
| `Tag <mac>: content mode changed to <mode> on the AP, switching content source to "ap" (no further sends)`                                                         | Someone selected a different content type on the AP. The adapter no longer sends in between. To take it back, select "Layout from ioBroker" again in the tag dialog.                                                                                                                                                                                  |
| `Tag <mac>: AP <apKey> kept the old image (same image)`                                                                                                            | After a send without change (for example `cmd.send`), the AP did not redraw the same image. The tag shows the correct content; for a real redraw, use the command **Redraw**.                                                                                                                                                                         |
| `Tag <mac>: AP <apKey> reports low memory while rendering (<text>)`                                                                                                | The AP ran out of memory while drawing. Simplify the layout or lower the JSON limits on the tab **Protection limits** so that it is sent as an image.                                                                                                                                                                                                 |
| `Tag <mac>: minimum interval <n> min is shorter than maxsleep <n> min of the drawing AP; the tag fetches at most once per check-in, shorter intervals do not help` | Note: a minimum interval shorter than the sleep time does nothing.                                                                                                                                                                                                                                                                                    |
| `Tag <mac>: cron "<expr>" never matches`                                                                                                                           | The cron expression of the trigger never matches. Correct it in the tag dialog.                                                                                                                                                                                                                                                                       |
| `Tag <mac>: content.trigger not accepted: <parse error>`                                                                                                           | There is no valid trigger in `content.trigger`. Save again in the tag dialog.                                                                                                                                                                                                                                                                         |
| `Tag <mac>: drawingApWanted not accepted: <error>`                                                                                                                 | Only the AP the tag is connected to is allowed as the desired drawing AP.                                                                                                                                                                                                                                                                             |

The tag dialog shows notes such as "Not displayed: the content is on the drawing AP ..., but the tag is connected to ... . Change the drawing AP in the tag settings." or "Not sent: the tag already shows this content. The data point cmd.send sends it again."

## Layouts and data points

| Message                                                                                                            | Meaning and remedy                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Tag <label>: assigned layout <id> does not exist` (`content.warning` `layoutMissing: <id>`)                       | The assigned layout was deleted or renamed. Select a different one in the tag dialog.                                                            |
| `Tag <label>: state <id> does not exist` / `... has no value yet` (`content.warning` `missing: ...; noValue: ...`) | A data point of the layout is missing or has no value yet. Check the ID in the layout or in the parameters. The element shows its fallback text. |
| `Tag <mac>: trigger not active, layout not usable: <message>`                                                      | The layout cannot be used (for example a required parameter without a value). Add the parameters in the tag dialog.                              |
| `layout <id> is assigned to <tags>`                                                                                | A layout that tags use can only be deleted after confirmation.                                                                                   |
| "The changes were not saved: the saved layout has version ..."                                                     | Someone has saved the layout in another window. Back up the draft, then load the saved version.                                                  |
| "Preview without valid value for: ... Enter test values or defaults."                                              | One parameter has neither a test value nor a default. Enter a value under **Test values**.                                                       |
| `Tag <scope>: history data of element <id> not readable: <message>`                                                | The curve receives no data. Is the data point being recorded? Is the history instance in the element correct?                                    |

## Images

| Message                                                                   | Meaning and remedy                                                                                                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Image <key> not allowed (only own files, 0_userdata.0 and vis projects)` | The image is in a disallowed location, or the path has a file extension other than `.png`, `.jpg` or `.jpeg`, or contains characters other than letters without umlauts, digits, `_`, `.`, `/`, `-` and spaces. Rename the file or add it again via **Upload image**; see [Images](/#/docs/adapterref/iobroker.openepaperlink/06-images.md). The warning appears on every rendering. |
| Image element stays empty, nothing in the log                             | The file is missing, larger than 2 MB or 2048 pixels per side, or not a PNG/JPEG. Set the log level of the instance to `debug` and search for `Image <key> not readable`; check the adapter and the path.                                                                                                                                                                            |

When uploading (button **Upload image** or `uploadImage`):

| Message                                                                               | Meaning and remedy                                                 |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| "The image is larger than 2 MB" (`picture is larger than <n> MB`)                     | The file is larger than 2 MB. Reduce its size.                     |
| "Only PNG and JPEG images are supported" (`only PNG and JPEG pictures are supported`) | Other formats are not supported. Save it as PNG.                   |
| `image is <w> x <h> pixels, at most 2048 per side`                                    | The image is too large. Reduce it to at most 2048 pixels per side. |

## Writings

| Message                                                                    | Meaning and remedy                                                                                                                   |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| "Font ... missing on at least one AP" / "Upload required"                  | The layout is sent as an image until the font is present on all APs. Upload it in the **AP settings** tab under **Fonts and space**. |
| "Pixel font: sent as image, firmware of AP ... unknown or older than 3.01" | Pixel fonts are only sent as JSON from firmware 3.01 onwards. Update the firmware of the AP or accept the image.                     |
| "Not enough free space"                                                    | There is no space on the AP for the font. Delete old files in the web interface of the AP.                                           |
| `Font upload of <apPath> to AP <ap> failed: <message>`                     | The upload was aborted. Is the AP reachable? Try again.                                                                              |

## AI image

`ai.lastError` has the form `<art>: <meldung>`:

| Art           | Meaning and remedy                                                                                                                                                                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`         | The provider rejects the key (text from the provider). Check and save the key in the **AI image** tab; the instance then restarts and the block ends. Without a key the adapter does not send a request at all; only the editor shows this ("No key for the provider ..."). |
| `quota`       | Credit or quota used up. Check your account with the provider (for Gemini: is billing set up?). Blocked until midnight.                                                                                                                                                     |
| `model`       | The model does not exist (`model name "<name>" is not valid` or response from the provider). Check the model in the **AI image** tab. This model is blocked until the next restart.                                                                                         |
| `rate`        | Too many requests. Pause for as long as the provider requires, otherwise 15 minutes.                                                                                                                                                                                        |
| `rejected`    | The provider has rejected the prompt (`Gemini refused the prompt: ...` or text from the provider). Change the rule text. This prompt is blocked until midnight; a new attempt answers `this prompt was refused by the provider today`.                                      |
| `request`     | The provider has rejected the request for another reason (text from the provider). This prompt is no longer requested until the next restart; check the rule text.                                                                                                          |
| `unreachable` | Provider not reachable (`<provider> not reachable: <why>`). Check the internet connection. 15 minutes pause.                                                                                                                                                                |
| `response`    | Unexpected response, for example without an image. Usually temporary; 15 minutes pause.                                                                                                                                                                                     |

Further messages: `daily limit of <n> AI picture requests reached` (daily request limit, until midnight) and
"No prompt: The source data point has no value or no rule matches." in the editor (check the source, create a rule without
words as the last rule).

## surveillance

| Message                                                                   | Meaning                                                                                                                               |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `AP "<key>": no tag checked in since <time> (<n> watched)`                | No observed tag reports in at this AP. Check the radio module, channel and power of the AP.                                           |
| `Tag <mac or "alias" (mac)>: no check-in since <time>[, expected <time>]` | A single tag does not report. Check battery, range, pairing.                                                                          |
| `AP <key>: radio not online for <n> min`                                  | The radio module of the AP is not online. Restart the AP; if that does not help, check the radio module and firmware.                 |
| `AP <key>: crashed and restarted at <time>: <text>`                       | The AP has crashed and restarted. If crashes accumulate, check firmware and power supply and report it to the OpenEPaperLink project. |

See [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md).

## Tag shows nothing new

1. In the **Tags** tab, look at the card: is the mark "Content from AP"? Then in the tag dialog choose "Layout from ioBroker" and save the assignment.
2. Trigger "Only on command"? Then only **Send test** or `cmd.send` sends.
3. **Send test** in the tag dialog: if "Not sent: The tag already shows this content" appears, the layout is unchanged. `cmd.send` sends anyway.
4. `content.state` stays `sent`? The tag has not checked in yet. A tag only fetches content at check-in, which, depending on the sleep time of the AP, can take up to several minutes.
5. Read `content.lastError` and the log (tables above).

## Report a problem

If none of this helps, report it in the forum or as an issue:

- Forum: [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- GitHub: [Issues](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)

The following information is helpful:

- Version of the adapter, of the js-controller and the firmware of the AP (`aps.<schlüssel>.info.firmware`).
- The lines from the log, ideally with log level `debug` of the instance (tab **Instances**, expert mode).
- For display errors, a picture of the preview in the editor and a photo of the tag.
- The layout as an export (contains no data point IDs).

Before publishing, replace MAC addresses, IP addresses and names from your home.