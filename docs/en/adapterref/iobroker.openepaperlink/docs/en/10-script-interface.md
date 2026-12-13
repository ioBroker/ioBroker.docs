---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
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

`cmd.send` renders the assigned layout and sends it, even without a change of the content. There are also `cmd.refresh`,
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