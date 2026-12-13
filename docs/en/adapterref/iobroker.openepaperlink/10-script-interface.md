---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/10-script-interface.md
title: Script interface
hash: iudL0vnEGemIH3N0JkzHKLUQt1PhyIIDUjd32IQDMnU=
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

`cmd.send` renders the assigned layout and sends it, even without a change in content. In addition there are `cmd.refresh`,
`cmd.clear`, `cmd.reboot`, `cmd.scan` and `cmd.deepSleep` (see [States](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). You change the assignment itself
via `content.layout`, `content.params` and `content.trigger`. If a label still shows the content of the AP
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