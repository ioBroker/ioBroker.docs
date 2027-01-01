---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Script interface

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md) | Next:
[Sentry and privacy](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md)

Scripts (for example in the adapter `javascript`) control the adapter in two ways: through states and through `sendTo`.

## States

The easiest way is the buttons under `openepaperlink.0.tags.<MAC>.cmd.*`:

```js
setState('openepaperlink.0.tags.<MAC>.cmd.send', true);
```

`cmd.send` renders the assigned layout and sends it, even without a change of the content. If the content is unchanged,
the adapter also sends the AP command `refresh` after the upload, so that the tag draws it again, since version 0.8.0 also
for image content (image way) if the AP keeps `/current/<MAC>.raw`; without it, the AP drops an identical image. If the AP draws changed content exactly like the image the tag shows (for example a covered
element), the adapter sends `refresh` 5 seconds after the AP reports it. For image content (image way) this works only if the
AP keeps the shown image as `/current/<MAC>.raw` (preview on at the AP); otherwise the content counts as shown, because
the tag already shows exactly this image. Above the daily limit,
`cmd.send` does not send unchanged content. There are also `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` and `cmd.deepSleep` (see [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). You change the assignment itself
through `content.layout`, `content.params` and `content.trigger`. If a tag still shows the content of the AP
(`content.source` = `ap`), triggers send only after the first send of the layout: after writing the assignment, set
`cmd.send` to `true` once, or press **Save assignment** in the tag dialog.

## sendTo

All commands answer with `{ok, error?, ...}`. `help` lists all commands. Most of them serve the interface. The following
ones are meant for scripts.

### Find the MAC of a tag

The commands need the MAC of the tag. `getTags` returns all tags with alias and MAC:

```js
sendTo('openepaperlink.0', 'getTags', {}, answer => {
    const tag = answer.tags.find(t => t.alias === 'Küche');
    log(tag ? tag.mac : 'nicht gefunden');
});
```

For every tag, the answer contains among other things `mac`, `alias`, `width`, `height`, `available`, `linkAp`,
`drawingAp`, `contentState`, `sendsToday` and `lastError`, and the access points under `aps`.

### Send a layout

```js
const mac = '<MAC of the tag>';
sendTo('openepaperlink.0', 'render', { mac, layout: 'mein-layout', params: { raum: 'Küche' } }, answer => {
    log(JSON.stringify(answer));
});
```

- `layout`: ID of a saved layout.
- `params`: values of the parameters of the layout (optional).
- `force: true` sends even without a change.

The answer names among other things the transfer (`path`: `json` or `image`), the size (`bytes`) and the estimated render
time. `skipped: 'unchanged'` means: the tag already shows this content. `queued: true` means: a transfer is still open,
and the result is sent afterwards. Every send counts against the daily limit. Above the daily limit, `render` still sends changed content (with a warning in
the log). Identical content with `force` is dropped then (`skipped: 'dailyLimit'`). `render` does not change the
assignment: if the tag has triggers, the next one sends the assigned layout again.

### Commands to a tag

```js
sendTo('openepaperlink.0', 'tagCmd', { mac, cmd: 'refresh' });
```

`cmd`: `refresh`, `clear`, `reboot`, `scan` or `deepsleep`. `reboot` and `scan` work only for tags that are linked to one
of the entered APs. Commands reach the tag at its next check-in.

### Pages

`page` changes the page of a tag (`{ mac, page }`, a number, `"next"`, `"prev"` or `"home"`), `setPages` stores
`content.pages`, `getPagePlan` counts the sends of a plan. Details: [Pages](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md#from-scripts).

### LED

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#00ff00', count: 2 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Flashes the LED and ends the flashing (from 0.9.0). Fields and limits are in [LED from scripts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts).
A script reacts to button presses through the states below [`events`](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#events-for-scripts).

### AI picture

```js
sendTo('openepaperlink.0', 'aiStatus', {}, answer => log(JSON.stringify(answer)));
sendTo('openepaperlink.0', 'aiPrompt', { layout: 'weather', element: 'picture', mac }, answer => log(answer.prompt));
sendTo('openepaperlink.0', 'aiGenerate', { layout: 'weather', element: 'picture', mac, fresh: true }, answer => {
    log(JSON.stringify(answer));
});
```

- `aiStatus`: provider, model, whether a key is set (never the key itself), requests today, blocks.
- `aiPrompt`: the finished prompt for an element and a tag.
- `aiGenerate`: requests a picture now. It costs money and counts against the daily limit of requests.
- `element`: ID of the AI picture element (`picture` in the library template). `layout`: ID of a saved layout.
- `mac` (optional) chooses the colours of the tag. Without `mac`, black, white and red apply. The command takes
  parameters from the test values of the layout, not from the assignment.
- `fresh: true` always requests anew (costs money). Without `fresh`, an existing picture can come back without a request
  (`requested: false`). For errors, `errorKind` names the kind (as in `ai.lastError`).

### Save an image

```js
const base64 = require('fs').readFileSync('/path/to/picture.png').toString('base64');
sendTo('openepaperlink.0', 'uploadImage', { name: 'background.png', data: base64 }, answer => {
    log(JSON.stringify(answer));
});
```

Saves a PNG or JPEG (as Base64, at most 2 MB and 2048 pixels per side) under `openepaperlink.0.images/uploads/`. The
answer contains `adapter`, `path`, `width`, `height` and `bytes`. You use them to fill in an Image element: `adapter` in **Adapter (file storage)**, `path` in **Path**. The adapter cleans
the file name (umlauts replaced, only letters, digits, `-` and `_`, at most 60 characters). An existing file is never
replaced. The script adapter must allow reading a file with `fs`.

### Tag by name

From version 0.10.0, every command with `mac` also takes `tag`: the name (alias) or the MAC of the tag, without regard to
upper and lower case. So the search with `getTags` is not needed:

```js
sendTo('openepaperlink.0', 'send', { tag: 'Kitchen' });
```

If two tags have the same name, the answer is `tag name is not unique: 2 tags`; an unknown name gives `unknown tag Kitchen`.
`mac` wins if both are given.

### Notice, tag image and Blockly

`notice` shows a notice on a tag for a while, `noticeEnd` ends it, `getTagImage` returns the picture a tag shows as a PNG
file, and the Blockly blocks call these commands. All three are explained in [Notice, Blockly and tag image](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md).

## All commands

"Writes" means: the command changes something (a tag, a layout, an AP, a file). `mac` can always be replaced by `tag`.
The list is the same as the answer of `help`. `preview` was in older versions of the specification, but never existed:
`renderPreview` renders a layout for the editor, `getTagImage` shows what a tag displays.

| Command | Data | Writes | Purpose |
|---|---|---|---|
| `help` | - | no | list of all commands |
| `render` | `{mac, layout, params?, force?, forceImage?}` | yes | render a layout and send it to a tag |
| `send` | `{mac}` | yes | send the assigned layout of a tag (like cmd.send) |
| `notice` | `{mac, text \| layout, title?, icon?, color?, params?, seconds?, led?, ignoreQuiet?}` | yes | show a notice on a tag for a while, then return to the page |
| `noticeEnd` | `{mac}` | yes | end the notice of a tag now |
| `getTagImage` | `{mac, scale?, fresh?, data?}` | no | picture the tag shows, as PNG file |
| `page` | `{mac, page}` | yes | go to a page of a tag |
| `setPages` | `{mac, pages}` | yes | check and write the pages of a tag |
| `getPagePlan` | `{mac, pages?}` | no | page plan and sends a day of a tag |
| `setLayout` | `{mac, layout, params?, trigger?}` | yes | assign a layout to a tag |
| `setAssignment` | `{mac, source, layout?, params?, trigger?, drawingApWanted?}` | yes | assignment of a tag (source, layout, parameters, trigger) |
| `tagCmd` | `{mac, cmd}` | yes | tag command: refresh, clear, reboot, scan, deepsleep |
| `tagCommand` | `{mac, cmd, confirm, deleteCustom?}` | yes | tag command of the dialog, with confirmation |
| `led` | `{mac, color, count?, speed?, pause?, repeats?, flash?}` | yes | flash the LED of a tag |
| `ledStop` | `{mac}` | yes | stop the LED of a tag |
| `setTagConfig` | `{mac, alias?, contentMode?, modeConfig?, rotate?, lut?, invert?, drawingAp?}` | yes | settings of a tag |
| `setTagActions` | `{mac, ...}` | yes | button actions of a tag |
| `sendTestMessage` | `{mac, button, message}` | yes | test message of a button action |
| `sendProbe` | `{mac, forceImage?}` | yes | probe send of the tag dialog |
| `getTags` | - | no | list of tags and APs |
| `getTag` | `{mac}` | no | details of a tag |
| `getContentCards` | `{mac}` | no | content cards of a tag |
| `getAps` | - | no | list of APs |
| `getApConfig` | `{ap, live?}` | no | settings of an AP |
| `setApConfig` | `{ap, values, confirm}` | yes | change settings of an AP, with confirmation |
| `rebootAp` | `{ap, confirm}` | yes | restart an AP, with confirmation |
| `discover` | `{aps?}` | no | search for APs |
| `getLayouts` | - | no | list of layouts |
| `listLayouts` | - | no | list of layouts (old name of getLayouts) |
| `getLayout` | `{id}` | no | read a layout |
| `saveLayout` | `{layout, expectedVersion, create?}` | yes | save a layout |
| `copyLayout` | `{id, newId, name?}` | yes | copy a layout |
| `deleteLayout` | `{id, confirmed}` | yes | delete a layout, with confirmation |
| `exportLayout` | `{id}` | no | export a layout as file |
| `importLayout` | `{file}` | yes | import a layout file |
| `getLibrary` | `{size?}` | no | templates of the library |
| `copyFromLibrary` | `{id, newId, size, name}` | yes | copy a template of the library |
| `getChartData` | `{layout, params?}` | no | history data for the editor preview |
| `checkQr` | `{tag, layout, params?}` | no | how readable the QR codes of a layout are on the tag: modules, pixels per module, reason |
| `renderPreview` | `{layout, mac?, size?, params?}` | no | preview of the editor |
| `previewSetup` | `{layout, mac?, size?, params?}` | no | render setup of the editor preview |
| `getFonts` | - | no | fonts on the APs and bundled fonts, with a comparison of all APs and the layouts per font (`overview`) |
| `getFont` | `{name, ap?}` | no | read a font file |
| `getSymbols` | - | no | list of symbols with groups (`groups`) and search terms (`terms`) |
| `planFontUpload` | `{name}` | no | plan a font upload to the APs |
| `uploadFont` | `{name, token}` | yes | upload a font to the APs, with confirmation |
| `uploadImage` | `{name, data}` | yes | store a picture in the adapter |
| `getGhosts` | - | no | list of ghost entries |
| `removeGhosts` | `{confirm, objects, apEntries}` | yes | remove ghost entries, with confirmation |
| `getVisProjects` | `{instance?}` | no | list of VIS projects |
| `importVis` | `{instance?, project, views?, templates?, dryRun?}` | yes | import VIS views as layouts |
| `getNotifyInstances` | - | no | messaging instances for button actions |
| `getMonitorInstances` | - | no | messaging instances for monitoring messages |
| `sendMonitorTest` | `{instance?, recipient?}` | yes | test message of the monitoring |
| `monitorSummary` | - | no | text of the running incidents |
| `monitorHint` | - | no | hint on notification-manager |
| `aiStatus` | - | no | state of the AI picture |
| `aiPrompt` | `{mac?, layout, element, values?}` | no | prompt of an AI picture |
| `aiGenerate` | `{mac?, layout, element, values?, fresh?}` | yes | generate an AI picture |

## Errors

With `ok: false`, the reason is in `error`, sometimes with a `code`:

| code | Meaning |
|---|---|
| `invalid` | Invalid input (for layouts with a list `problems`) |
| `unknown` | Tag or AP unknown |
| `notFound` | Layout, font or template not found |
| `exists` | Name or ID already taken |
| `inUse` | Layout is assigned to tags |
| `confirm` | Confirmation needed |
| `blocked` | Writing blocked (send guard) |
| `failed` | other error |
| `params` | Parameters not usable (with a list `problems`) |
| `conflict` | Layout was changed elsewhere in the meantime |
| `deleted` | Layout was deleted in the meantime |
| `unreadable` | Saved layout not readable |

`render`, `tagCmd`, `uploadImage`, `aiStatus`, `aiPrompt` and `aiGenerate` answer without a `code`, only with `error`.
`aiGenerate` names the kind of error in `errorKind`.