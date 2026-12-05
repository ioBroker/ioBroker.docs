---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/dev/adapterhelp.md
title: The message help for AI agents
lastChanged: "05.12.2026"
---

# The message `help` for AI agents

An AI agent such as ioBroker.pi-agent, the MCP server of ioBroker or ioBroker.assistant can talk to every adapter
through `sendTo`. But which commands does an adapter answer, with which parameters, and what comes back? Without a
description the agent knows that only from its training: it guesses the names and the parameters, and often it
guesses wrong. A script author who meets an adapter for the first time has the same problem.

The message `help` answers that question. The adapter answers `sendTo('<adapter>.0', 'help', {})` with a description
of itself, written for an agent, and declares in its `io-package.json` that it does. An agent asks every instance that
declares it and knows from then on what each one can do.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "help": true
    }
}
```

- `common.supportedMessages` exists already: add `"help": true`.
- It does not exist yet: add it with `"help": true`, plus `"custom": true` if `common.messagebox` is `true`, plus
  `"getHistory": true` if `common.getHistory` is `true`, plus `"stopInstance": <value>` if `common.supportStopInstance`
  is set. Keep `messagebox`, `getHistory` and `supportStopInstance` as they are: older controllers read them.

!> As soon as `common.supportedMessages` is an object, js-controller ignores `common.messagebox`. It creates the
message box of the instance if at least one entry of `supportedMessages` is not `false`, so `"help": true` alone is
enough to receive messages.

The schema of `io-package.json` and the typings know `supportedMessages.help` since js-controller 8.0
(`ioBroker.SupportedMessages`, the answer type `ioBroker.HelpAnswer`).

## The answer

```ts
{
    help: string; // English, plain text
    commands: { command: string; write: boolean; standard?: string }[];
}
```

### commands

Every command the adapter answers, each once: also `help` itself, and also the commands that only serve the admin
settings.

- `write: true` for every command that has an effect: it sends a message, switches or controls a device, writes states
  or objects, changes the configuration, deletes, starts, stops or restores something. `write: false` only for
  commands that just return information. When in doubt: `true`. With this flag an agent tells commands that only
  read from commands that act.
- `standard` (optional): the command follows the catalog of [shared commands](/docs/dev/sharedcommands.md), given as
  `"<family>.<command>"`, e.g. `{command: 'snapshot', write: false, standard: 'camera.snapshot'}`. A client finds every
  instance that can do something by asking `help` of all instances and filtering by `standard`. The type
  `ioBroker.HelpAnswer` of js-controller 8.0 does not have this field yet: declare the type of the list yourself, as in
  the example below.

### help

English plain text, lines of at most 120 characters, in this order:

1. One short paragraph: what the adapter does and what an agent can do with it.
2. `Commands (sendTo <adapter>.0):` one entry per command that is useful for an agent or a script:
   `- name {param, optional?}: what it does; answer {...}`. Name the parameters exactly as the code reads them, with
   their types, defaults and allowed values; name the fields of the answer. Commands that only serve the admin
   settings (discovery, tests, logins, lists for selects) go into ONE line at the end: "for the settings, not for
   agents".
3. `States (<adapter>.0.*):` only if an agent needs states to act or to understand the answers, e.g. a messenger that
   also sends when a state is written, or a player whose content is chosen by writing states. Skip it otherwise.
4. `How to talk to the user:` short rules: what to ask before acting (which chat, which recipient, which device),
   which commands need the user's explicit request or confirmation (deleting, restoring, unlocking, sending to other
   people), and how to present the answers (names instead of IDs, local times).

Everything must be true for **this** version of the code. Read the message handler and what it calls: the README
helps, but the code decides. Do not describe commands that do not exist, and do not invent parameters. An agent
trusts the text: a wrong parameter name costs a failed call, a missing "ask first" may send a message to the wrong
person.

## Example

The text and the list in a module of their own, `src/lib/help.ts` (or `lib/help.js`), for a messenger:

```ts
/** The commands `onMessage` answers; `write` = it changes something; `standard` = it follows the shared catalog */
export const COMMANDS: { command: string; write: boolean; standard?: string }[] = [
    { command: 'help', write: false },
    { command: 'send', write: true, standard: 'message.send' },
    { command: 'getRecipients', write: false, standard: 'message.getRecipients' },
    { command: 'testConnection', write: false },
];

export const HELP = `ioBroker.example: sends messages through the Example messenger. An agent can send a text or a
picture to a user or a group and list the possible recipients.

Commands (sendTo example.0):
- send {text, recipient?, file?}: sends text (string) to recipient (an id or a name from getRecipients, default the
  recipient of the settings); file = a picture as data URL or iobfile:// path; answer {ok: true, sent, id}
- getRecipients {}: the users and groups of the account; answer {recipients: [{id, name, kind: 'user' | 'group'}]}
- help {}: this text; answer {help, commands}
- testConnection: for the settings, not for agents

The commands send and getRecipients follow the shared catalog of sendTo commands (message.send, message.getRecipients).

How to talk to the user:
- Ask to whom before sending, unless the user named the recipient or there is only one.
- Send only on the user's request. Show names, not ids.`;
```

In the message handler `help` comes first, before anything that could fail or needs a connection: `help` must work
while the device or the service is offline.

```ts
import { COMMANDS, HELP } from './lib/help';

// ...

private onMessage(obj: ioBroker.Message): void {
    if (typeof obj !== 'object' || !obj.command) {
        return;
    }
    const respond = (answer: object): void => {
        if (obj.callback) {
            this.sendTo(obj.from, obj.command, answer, obj.callback);
        }
    };

    switch (obj.command) {
        case 'help':
            respond({ help: HELP, commands: COMMANDS });
            break;

        // ... the other commands

        default:
            respond({ error: `Unknown command: ${obj.command}` });
            break;
    }
}
```

An adapter without a message handler gets the minimal one that answers only `help`. Every message with a callback
gets an answer, also an unknown command: without one, the caller waits for its whole timeout (see
[Messages between instances](/docs/dev/messagebox.md)).

## Test

If the adapter has unit tests, a small test keeps the list and the code together: `COMMANDS` holds every command the
handler answers, and `HELP` names every one of them.

```js
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { COMMANDS, HELP } = require('../../build/lib/help');

/** The commands of the switch in `onMessage` of src/main.ts */
function commandsOfMain() {
    const source = fs.readFileSync(path.join(__dirname, '../../src/main.ts'), 'utf8');
    const start = source.indexOf('private onMessage(');
    const end = source.indexOf('\n    }', start);
    return [...source.slice(start, end).matchAll(/case '([^']+)':/g)].map(m => m[1]);
}

describe('help', () => {
    it('lists exactly the commands onMessage answers', () => {
        assert.deepStrictEqual(COMMANDS.map(c => c.command).sort(), commandsOfMain().sort());
    });

    it('names every command', () => {
        for (const { command } of COMMANDS) {
            assert.ok(HELP.includes(command), command);
        }
    });

    it('keeps the lines short', () => {
        for (const line of HELP.split('\n')) {
            assert.ok(line.length <= 120, line);
        }
    });
});
```

## README and changelog

- README: where the adapter documents its messages, add `help`. If it documents none, a short section "Messages for
  scripts and AI agents" with one sentence on `help`, and that the answer lists all commands with `write`.
- Changelog, e.g.: `Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and
  common.supportedMessages.help`.

## How a client uses it

A client reads the instance objects, takes those with `common.supportedMessages.help` and asks each running one. A
timeout keeps an instance that does not answer from blocking the rest.

```js
const view = await this.getObjectViewAsync('system', 'instance', {
    startkey: 'system.adapter.',
    endkey: 'system.adapter.香',
});
for (const row of view.rows) {
    if (row.value?.common?.supportedMessages?.help) {
        const instance = row.id.replace('system.adapter.', '');
        try {
            const answer = await this.sendToAsync(instance, 'help', {}, { timeout: 5000 });
            // answer.help: the text for the agent; answer.commands: [{command, write, standard?}]
        } catch {
            // not running or no answer in time
        }
    }
}
```

ioBroker.assistant does exactly that: it collects the commands marked with `standard` and calls them directly, for
example "show the door camera on the kitchen display" = `camera.snapshot` of one adapter and `screen.show` of another.
Which names, parameters and answers these commands have is described in [Shared commands](/docs/dev/sharedcommands.md).
