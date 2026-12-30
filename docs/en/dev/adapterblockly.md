---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/dev/adapterblockly.md
title: Blockly blocks of an adapter
lastChanged: "30.12.2026"
---

# Blockly blocks of an adapter

An adapter can bring its own blocks for the Blockly editor of the JavaScript adapter. Usually such a block creates a
`sendTo` call: the user picks an instance and fills in fields instead of looking up the name of a command and its
parameters.

This page shows how to write such blocks, with a complete example to copy. Which commands the blocks send is up to the
adapter, see [Messages between instances](/docs/dev/messagebox.md).

## What the adapter needs

`io-package.json`:

```json
"common": {
    "blockly": true,
    "messagebox": true
}
```

- `blockly: true` makes the editor load the file `admin/blockly.js` of the adapter. Without it the blocks do not appear.
- `messagebox: true` lets the instances receive messages. If the adapter already has `common.supportedMessages`, that
  object decides instead, see [The message help for AI agents](/docs/dev/adapterhelp.md).

`package.json`: the `files` list must cover `admin/blockly.js`, otherwise the file is missing in the npm package.
`npm pack --dry-run` lists what will be published.

The repository checker reports an error if `blockly` is `true` and the file is missing (E5014), and a warning if the
file exists and `blockly` is not set (W5054).

## How the editor loads the file

The editor loads `admin/blockly.js` of every adapter with `common.blockly` as a classic script, after its own blocks.
The file therefore finds a global `Blockly` object and registers its blocks there. A classic script means: no `import`
and no `export`. `const`, arrow functions and template strings are fine.

All adapters share one page. Always start block types and words with the name of the adapter. Prefix global functions
and variables too, or wrap the file in a function as in the example: a second `const` with the same name on the top
level of another file stops that whole file.

## Four parts of a block

| Part                                  | Purpose                                             |
|---------------------------------------|-----------------------------------------------------|
| `Blockly.Words['type']`               | the texts in all languages                          |
| `Blockly.Sendto.blocks['type']`       | the entry in the category "Sendto" of the toolbox   |
| `Blockly.Blocks['type']`              | how the block looks: fields, inputs, connections    |
| `Blockly.JavaScript.forBlock['type']` | the generator, creates the JavaScript of the block  |

## Complete example

Two blocks for an adapter `myadapter`: one sends a message, the other one asks for a value and returns the answer.

```js
'use strict';

(function () {
    // Blockly 10 and newer reads the generators from `forBlock`, older editors do not have it
    const generators = Blockly.JavaScript.forBlock || Blockly.JavaScript;
    const ORDER_ATOMIC = Blockly.JavaScript.ORDER_ATOMIC;

    function instanceOptions() {
        const instances = (main.instances || [])
            .filter(id => /^system\.adapter\.myadapter\.\d+$/.test(id))
            .map(id => id.substring('system.adapter.'.length));
        // a dropdown must not be empty
        return (instances.length ? instances : ['myadapter.0']).map(id => [id, id]);
    }

    // --- texts: en is the fallback, add all languages of ioBroker ---
    Blockly.Words['myadapter_send'] = { en: 'myadapter: send', de: 'myadapter: senden' };
    Blockly.Words['myadapter_get'] = { en: 'myadapter: get value', de: 'myadapter: Wert abfragen' };
    Blockly.Words['myadapter_text'] = { en: 'text', de: 'Text' };
    Blockly.Words['myadapter_priority'] = { en: 'priority', de: 'Priorität' };
    Blockly.Words['myadapter_name'] = { en: 'name', de: 'Name' };

    const HELP_URL = 'https://github.com/user/ioBroker.myadapter#blockly';

    // --- statement block: does something ---
    Blockly.Sendto.blocks['myadapter_send'] =
        '<block type="myadapter_send">' +
        '  <value name="TEXT">' +
        '    <shadow type="text"><field name="TEXT">Hello</field></shadow>' +
        '  </value>' +
        '</block>';

    Blockly.Blocks['myadapter_send'] = {
        init: function () {
            this.appendDummyInput()
                .appendField(Blockly.Translate('myadapter_send'))
                .appendField(new Blockly.FieldDropdown(instanceOptions()), 'INSTANCE');
            this.appendValueInput('TEXT').appendField(Blockly.Translate('myadapter_text'));
            this.appendDummyInput()
                .appendField(Blockly.Translate('myadapter_priority'))
                .appendField(new Blockly.FieldCheckbox('FALSE'), 'PRIORITY');
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(Blockly.Sendto.HUE);
            this.setTooltip(Blockly.Translate('myadapter_send'));
            this.setHelpUrl(HELP_URL);
        },
    };

    generators['myadapter_send'] = function (block) {
        const instance = JSON.stringify(block.getFieldValue('INSTANCE'));
        const text = Blockly.JavaScript.valueToCode(block, 'TEXT', ORDER_ATOMIC) || "''";
        const priority = block.getFieldValue('PRIORITY') === 'TRUE';

        return `sendTo(${instance}, 'send', { text: ${text}, priority: ${priority} });\n`;
    };

    // --- value block: returns the answer of the adapter ---
    Blockly.Sendto.blocks['myadapter_get'] = '<block type="myadapter_get"></block>';

    Blockly.Blocks['myadapter_get'] = {
        init: function () {
            this.appendDummyInput()
                .appendField(Blockly.Translate('myadapter_get'))
                .appendField(new Blockly.FieldDropdown(instanceOptions()), 'INSTANCE')
                .appendField(Blockly.Translate('myadapter_name'))
                .appendField(new Blockly.FieldTextInput('power'), 'NAME');
            this.setOutput(true, null);
            this.setColour(Blockly.Sendto.HUE);
            this.setTooltip(Blockly.Translate('myadapter_get'));
            this.setHelpUrl(HELP_URL);
        },
    };

    generators['myadapter_get'] = function (block) {
        const instance = JSON.stringify(block.getFieldValue('INSTANCE'));
        const name = JSON.stringify(block.getFieldValue('NAME'));
        const code = `(await new Promise(resolve => sendTo(${instance}, 'get', { name: ${name} }, resolve)))`;

        return [code, ORDER_ATOMIC];
    };
})();
```

The blocks create this code:

```js
sendTo("myadapter.0", 'send', { text: 'Hello', priority: false });

(await new Promise(resolve => sendTo("myadapter.0", 'get', { name: "power" }, resolve)))
```

## What to look out for

**Register the generator in `forBlock`.** Blockly 11 and newer reads generators only from there. Current editors still
move generators registered the old way, `Blockly.JavaScript['type'] = ...`, but only after all adapter files are loaded;
the notes of the JavaScript adapter describe older editors that failed with "generator does not know how to generate
code for block type". JavaScript adapter before 8.5.0 has Blockly 9 or older, without `forBlock`: there an assignment to
`Blockly.JavaScript.forBlock['type']` throws, and the rest of the file is not executed. The line with `||` in the
example works in both.

**A statement block returns a string, a value block returns an array** of code and order. A block with
`setPreviousStatement` and `setNextStatement` returns the code. A block with `setOutput` returns `[code, order]`.

**A value block must wait for the answer.** `sendTo` returns nothing, the answer comes later in the callback. A block
that stores the answer in a variable and returns this variable at once always returns `undefined`. Blockly scripts run
in an async function, so the generated code can use `await`.

**`await` does not work inside every block.** Some blocks put their inputs or statements into a normal function, e.g.
"toBoolean", "JSON to object", "Set attribute" or the callback of "file read". With `await` in there the script does
not compile. Tell the users in the readme: store the answer in a variable first and use the variable in these blocks.

**`sendToAsync` rejects on errors.** It throws if the answer is empty or has the field `error`, also on a timeout. In the
example the script gets every answer instead and can check `error` itself. Without an answer the callback gets
`{ error: 'timeout' }` after 20 seconds.

**Always answer.** The adapter must answer every message that has a `callback`, also with an error. Otherwise the script
waits until the timeout.

**Escape the text of fields.** `getFieldValue` returns what the user typed. Put it into the code with `JSON.stringify`,
otherwise a quotation mark breaks the script. The result of `valueToCode` is already code and must not be escaped.

**An empty input returns an empty string.** `valueToCode` returns `''` if nothing is connected, so always give a default.
If the input itself does not exist, it throws; ask `block.getInput('NAME')` first if a block changes its inputs.

**Do not use `variableDB_`.** It was removed with Blockly 10. The successor is `nameDB_`.

**Changes to a block do not reach existing scripts by themselves.** A script contains the code that was generated when
it was saved. Keep the type of a block and the names of its fields and inputs: saved scripts refer to them.

**A dropdown only accepts values from its list.** If the instance of a saved script does not exist, e.g. after an import
from another system, the block shows the first instance of the list instead.

What Blockly 13 removed, which helpers the editor offers (fields for object IDs and CRON, own categories in the toolbox)
and how to write the file in TypeScript is described in
[BLOCKLY_TS.md](https://github.com/ioBroker/ioBroker.javascript/blob/master/BLOCKLY_TS.md) of the JavaScript adapter.

## Try it out

1. Upload the changed file: `iobroker upload myadapter`. With the [dev-server](/docs/dev/devserver.md): `dev-server upload`.
2. Reload the page of the script editor in the browser. The blocks are loaded once, when the first Blockly script is
   opened.
3. The blocks are in the category "Sendto". If they are missing, look into the console of the browser: an error in the
   file stops everything after it.
4. Place each block, choose every option of its dropdowns once and look at the generated JavaScript.

## Checklist

- [ ] `common.blockly` is `true` and the adapter receives messages
- [ ] `admin/blockly.js` is part of the npm package
- [ ] every block has words, a toolbox entry, a definition and a generator
- [ ] the generators are registered in `forBlock`, with the fallback if older JavaScript adapters are to be supported
- [ ] value blocks wait for the answer, and the adapter always answers
- [ ] texts from fields are escaped with `JSON.stringify`
- [ ] the words are translated into all languages of ioBroker
- [ ] the blocks are described in the readme

## Examples

- [ioBroker.sayit](https://github.com/ioBroker/ioBroker.sayit/tree/master/src-blockly): one block, written in TypeScript
- [ioBroker.telegram](https://github.com/iobroker-community-adapters/ioBroker.telegram/tree/master/src-blockly): several blocks with
  a mutator, written in TypeScript
