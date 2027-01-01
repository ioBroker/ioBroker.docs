---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/10-script-interface.md
title: Script interface
hash: Pj52pmj5rvDMOxCndHNRxm1XKZh0nhcgKJVnlOxB380=
---
# Script interface

[Back to overview](/#/adapters/openepaperlink) | Back: [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md) | Next:
[Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)

Scripts (for example in the adapter `javascript`) control the adapter in two ways: through states and through `sendTo`.

## States

The simplest are the buttons under `openepaperlink.0.tags.<MAC>.cmd.*`:

```js
setState('openepaperlink.0.tags.<MAC>.cmd.send', true);
```

`cmd.send` renders the assigned layout and sends it, even without a change in content. If the content is unchanged,
the adapter additionally sends the AP command `refresh` after the upload, so that the label redraws it. Since version
0.8.0 this also applies to image content (image path) if the AP lifts `/current/<MAC>.raw`; without it the AP discards an identical image. If the AP draws changed content exactly like the image the label shows (for example a hidden element), the adapter sends `refresh` 5 seconds after the AP reports this. For image content (image path) this only works if the AP lifts the displayed image under `/current/<MAC>.raw` (preview on the AP enabled); otherwise the content counts as
displayed, because the label already shows exactly this image. Above the
daily limit, `cmd.send` does not send unchanged content. In addition there are `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` and `cmd.deepSleep` (see [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). You change the assignment itself via `content.layout`, `content.params` and `content.trigger`. If a label still shows the content of the AP
(`content.source` = `ap`), the triggers only send after the first transmission of the layout: after writing the
assignment, set `cmd.send` to `true` once, or click **Save assignment** in the label dialog.

## sendTo

All commands respond with `{ok, error?, ...}`. `help` lists all commands; most of them serve the user interface. The
following are intended for scripts.

### Finding the MAC of a label

The commands require the MAC of the label. `getTags` returns all labels with alias and MAC:

```js
sendTo('openepaperlink.0', 'getTags', {}, answer => {
    const tag = answer.tags.find(t => t.alias === 'Küche');
    log(tag ? tag.mac : 'nicht gefunden');
});
```

For each label, the response contains among others `mac`, `alias`, `width`, `height`, `available`, `linkAp`, `drawingAp`,
`contentState`, `sendsToday` and `lastError`, plus the access points under `aps`.

### Sending a layout

```js
const mac = '<MAC des Etiketts>';
sendTo('openepaperlink.0', 'render', { mac, layout: 'mein-layout', params: { raum: 'Küche' } }, answer => {
    log(JSON.stringify(answer));
});
```

- `layout`: ID of a saved layout.
- `params`: values of the layout's parameters (optional).
- `force: true` sends even without a change.

The response includes, among others, the path (`path`: `json` or `image`), the size (`bytes`) and the estimated
render time. `skipped: 'unchanged'` means: the label already shows this content. `queued: true` means: a transfer
is still pending, and the result will be sent afterwards. Every transmission counts against the daily limit. Above the daily limit,
`render` still sends changed content (with a warning in the log); identical content with `force` is then skipped
(`skipped: 'dailyLimit'`). `render` does not change the assignment: if the label has triggers, the next one sends the
assigned layout again.

### Commands to a label

```js
sendTo('openepaperlink.0', 'tagCmd', { mac, cmd: 'refresh' });
```

`cmd`: `refresh`, `clear`, `reboot`, `scan` or `deepsleep`. `reboot` and `scan` only work for labels that are
connected to one of the registered APs. Commands reach the label at its next check-in.

### Pages

`page` switches the page of a label (`{ mac, page }`, number, `"next"`, `"prev"` or `"home"`), `setPages` saves
`content.pages`, `getPagePlan` counts the transmissions of a plan. Details: [Pages](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md#aus-skripten).

### LED

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#00ff00', count: 2 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Makes the LED blink and stops the blinking (from 0.9.0). Fields and limits are listed under
[LED from scripts](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten). To react to button presses, a script uses the data points under
[`events`](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#ereignisse-in-skripten).

### AI image

```js
sendTo('openepaperlink.0', 'aiStatus', {}, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'aiPrompt', { layout: 'wetter', element: 'picture', mac }, answer => log(answer.prompt));
sendTo('openepaperlink.0', 'aiGenerate', { layout: 'wetter', element: 'picture', mac, fresh: true }, answer => {
    log(JSON.stringify(answer));
});
```

- `aiStatus`: provider, model, whether a key is set (never the key itself), requests today, blocks.
- `aiPrompt`: the finished prompt for an element and a label.
- `aiGenerate`: requests an image now. Costs money and counts against the daily request limit.
- `element`: ID of the AI image element (in the library template `picture`). `layout`: ID of a saved layout.
- `mac` (optional) selects the colors of the label; without `mac`, black, white and red apply. The command takes the parameters from
  the test values of the layout, not from the assignment.
- `fresh: true` always requests anew (costs money); without `fresh`, an existing image can be returned without a request
  (`requested: false`). For errors, `errorKind` names the type (as in `ai.lastError`).

### Saving an image

```js
const base64 = require('fs').readFileSync('/pfad/zum/bild.png').toString('base64');
sendTo('openepaperlink.0', 'uploadImage', { name: 'hintergrund.png', data: base64 }, answer => {
    log(JSON.stringify(answer));
});
```

Saves a PNG or JPEG (as Base64, at most 2 MB and 2048 pixels per side) under
`openepaperlink.0.images/uploads/`. The response contains `adapter`, `path`, `width`, `height` and `bytes`; use them to enter
the image into an image element: `adapter` in **Adapter (file storage)**, `path` in **Path**. The adapter sanitizes the file name
(umlauts are replaced, only letters, digits, `-` and `_` are kept, at most 60 characters). An existing file is
never replaced. Reading a file with `fs` requires the script adapter to allow it.

### Label by name

From version 0.10.0, every command with `mac` also accepts `tag`: the name (alias) or the MAC of the label, regardless of
upper or lower case. The search with `getTags` is then no longer needed:

```js
sendTo('openepaperlink.0', 'send', { tag: 'Küche' });
```

If two labels have the same name, the reply is `tag name is not unique: 2 tags`; an unknown name gives
`unknown tag Küche`. If both are given, `mac` applies.

### Notice, label image and Blockly

`notice` shows a notice on a label for a while, `noticeEnd` ends it, `getTagImage` returns the image that a
label shows as a PNG file, and the Blockly blocks call these commands. All three are explained in
[Notice, Blockly and label image](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md).

## All commands

"Writes" means: the command changes something (a label, a layout, an AP, a file). `mac` can always be replaced by `tag`.
The list is the same as the reply of `help`. `preview` appeared in older versions of the specification, but never existed:
`renderPreview` renders a layout for the editor, `getTagImage` shows what a label displays.

| command               | Data                                                                                  | Writes | Effect                                                                                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `help`                | -                                                                                     | no     | List of all commands `{ok, help, commands: [{command, write, summary}]}` (`supportedMessages.help`), same as this table                                    |
| `render`              | `{mac, layout, params?, force?, forceImage?}`                                         | Yes    | render and send (origin "command"); does not change the assignment                                                                                         |
| `send`                | `{mac}`                                                                               | Yes    | send the assignment like `cmd.send` (from 0.10.0)                                                                                                          |
| `notice`              | `{mac, text \| layout, title?, icon?, color?, params?, seconds?, led?, ignoreQuiet?}` | Yes    | Notice page (3.13), reply of `render` plus `{notice, seconds, replaced, truncated?, ledError?}` (from 0.10.0)                                              |
| `noticeEnd`           | `{mac}`                                                                               | Yes    | end the notice immediately and return, `{ok, ended}` (from 0.10.0)                                                                                         |
| `getTagImage`         | `{mac, scale?, fresh?, data?}`                                                        | no     | Image that the label shows after the last transfer (read by the AP), as PNG: `{file, path, url, width, height, scale, readAt, state, data?}` (from 0.10.0) |
| `page`                | `{mac, page}`                                                                         | Yes    | Switch page (number, `next`, `prev`, `home`)                                                                                                               |
| `setPages`            | `{mac, pages}`                                                                        | Yes    | check and write `content.pages`                                                                                                                            |
| `getPagePlan`         | `{mac, pages?}`                                                                       | no     | Page plan and transmissions of a day                                                                                                                       |
| `setLayout`           | `{mac, layout, params?, trigger?}`                                                    | Yes    | Change assignment (layout ID or object)                                                                                                                    |
| `setAssignment`       | `{mac, source, layout?, params?, trigger?, drawingApWanted?}`                         | Yes    | Assignment from the user interface                                                                                                                         |
| `tagCmd`              | `{mac, cmd}`                                                                          | Yes    | `refresh`, `clear`, `reboot`, `scan`, `deepsleep`                                                                                                          |
| `tagCommand`          | `{mac, cmd, confirm, deleteCustom?}`                                                  | Yes    | Label command of the dialog, with confirmation                                                                                                             |
| `led`                 | `{mac, color, count?, speed?, pause?, repeats?, flash?}`                              | Yes    | Make LED blink (fields directly in the message)                                                                                                            |
| `ledStop`             | `{mac}`                                                                               | Yes    | Stop LED                                                                                                                                                   |
| `setTagConfig`        | `{mac, alias?, contentMode?, modeConfig?, rotate?, lut?, invert?, drawingAp?}`        | Yes    | Settings of the label                                                                                                                                      |
| `setTagActions`       | `{mac, ...}`                                                                          | Yes    | Button actions of the label                                                                                                                                |
| `sendTestMessage`     | `{mac, button, message}`                                                              | Yes    | Test message of a button action                                                                                                                            |
| `sendProbe`           | `{mac, forceImage?}`                                                                  | Yes    | Test transmission of the label dialog                                                                                                                      |
| `getTags`             | -                                                                                     | no     | Labels and APs for scripts and the user interface                                                                                                          |
| `getTag`              | `{mac}`                                                                               | no     | Details of a label                                                                                                                                         |
| `getContentCards`     | `{mac}`                                                                               | no     | Content types of the label                                                                                                                                 |
| `getAps`              | -                                                                                     | no     | List of APs                                                                                                                                                |
| `getApConfig`         | `{ap, live?}`                                                                         | no     | Settings of an AP                                                                                                                                          |
| `setApConfig`         | `{ap, values, confirm}`                                                               | Yes    | Change settings of an AP, with confirmation                                                                                                                |
| `rebootAp`            | `{ap, confirm}`                                                                       | Yes    | Restart AP, with confirmation                                                                                                                              |
| `discover`            | `{aps?}`                                                                              | no     | AP search                                                                                                                                                  |
| `getLayouts`          | -                                                                                     | no     | List of layouts                                                                                                                                            |
| `listLayouts`         | -                                                                                     | no     | like `getLayouts` (old name)                                                                                                                               |
| `getLayout`           | `{id}`                                                                                | no     | Read layout                                                                                                                                                |
| `saveLayout`          | `{layout, expectedVersion, create?}`                                                  | Yes    | Save layout (version counter)                                                                                                                              |
| `copyLayout`          | `{id, newId, name?}`                                                                  | Yes    | Copy layout                                                                                                                                                |
| `deleteLayout`        | `{id, confirmed}`                                                                     | Yes    | Delete layout, only when confirmed                                                                                                                         |
| `exportLayout`        | `{id}`                                                                                | no     | Layout as file (3.13)                                                                                                                                      |
| `importLayout`        | `{file}`                                                                              | Yes    | Import layout file                                                                                                                                         |
| `getLibrary`          | `{size?}`                                                                             | no     | Templates of the library                                                                                                                                   |
| `copyFromLibrary`     | `{id, newId, size, name}`                                                             | Yes    | Copy library template                                                                                                                                      |
| `getChartData`        | `{layout, params?}`                                                                   | no     | History data of the editor preview                                                                                                                         |
| `checkQr`             | `{tag, layout, params?}`                                                              | no     | Readability of the QR codes of a layout on the label: modules, pixels per module, reason                                                                   |
| `renderPreview`       | `{layout, mac?, size?, params?}`                                                      | no     | Preview of the editor (render only, returns image and status)                                                                                              |
| `previewSetup`        | `{layout, mac?, size?, params?}`                                                      | no     | Render settings of the editor preview                                                                                                                      |
| `getFonts`            | -                                                                                     | no     | Fonts on the APs and in the package, with comparison of all APs and the layouts per font (`overview`)                                                      |
| `getFont`             | `{name, ap?}`                                                                         | no     | Read font file                                                                                                                                             |
| `getSymbols`          | -                                                                                     | no     | List of symbols with groups (`groups`) and search words (`terms`)                                                                                          |
| `planFontUpload`      | `{name}`                                                                              | no     | Schedule font upload                                                                                                                                       |
| `uploadFont`          | `{name, token}`                                                                       | Yes    | Load font onto the APs, only when confirmed                                                                                                                |
| `uploadImage`         | `{name, data}`                                                                        | Yes    | Store image (PNG, JPEG as Base64) in the adapter                                                                                                           |
| `getGhosts`           | -                                                                                     | no     | Ghost entries                                                                                                                                              |
| `removeGhosts`        | `{confirm, objects, apEntries}`                                                       | Yes    | Remove ghost entries, confirmed only                                                                                                                       |
| `getVisProjects`      | `{instance?}`                                                                         | no     | List VIS-1 projects (3.16)                                                                                                                                 |
| `importVis`           | `{instance?, project, views?, templates?, dryRun?}`                                   | Yes    | Import VIS views as start layouts (3.16)                                                                                                                   |
| `getNotifyInstances`  | -                                                                                     | no     | Messenger instances for key actions                                                                                                                        |
| `getMonitorInstances` | -                                                                                     | no     | Messenger instances as list `{label, value}` (section "Messages", 3.14.8)                                                                                  |
| `sendMonitorTest`     | `{instance?, recipient?}`                                                             | Yes    | Test message of the monitoring, without details with the saved values; response `{result}` or `{error}`                                                    |
| `monitorSummary`      | -                                                                                     | no     | Text "Ongoing incidents"                                                                                                                                   |
| `monitorHint`         | -                                                                                     | no     | Note on `notification-manager` (empty without its instance)                                                                                                |
| `aiStatus`            | -                                                                                     | no     | State of the AI image                                                                                                                                      |
| `aiPrompt`            | `{mac?, layout, element, values?}`                                                    | no     | Prompt of an AI image                                                                                                                                      |
| `aiGenerate`          | `{mac?, layout, element, values?, fresh?}`                                            | Yes    | Request AI image now                                                                                                                                       |

## Mistake

For `ok: false`, the reason is given in `error`, sometimes with a `code`:

| code         | Meaning                                          |
| ------------ | ------------------------------------------------ |
| `invalid`    | Invalid input (for layouts with list `problems`) |
| `unknown`    | Label or AP unknown                              |
| `notFound`   | Layout, font or template not found               |
| `exists`     | Name or ID already assigned                      |
| `inUse`      | Layout is assigned to labels                     |
| `confirm`    | Confirmation required                            |
| `blocked`    | Writing blocked (send lock)                      |
| `failed`     | other error                                      |
| `params`     | Parameter not usable (with list `problems`)      |
| `conflict`   | Layout has meanwhile been changed elsewhere      |
| `deleted`    | Layout has meanwhile been deleted                |
| `unreadable` | saved layout not readable                        |

`render`, `tagCmd`, `uploadImage`, `aiStatus`, `aiPrompt` and `aiGenerate` respond without `code`, only with `error`;
`aiGenerate` names the type of error in `errorKind`.