---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/dev/adapterstateusages.md
title: The message getStateUsages - where states are used
lastChanged: "17.12.2026"
---

# The message `getStateUsages`: where states are used

Before a user deletes or renames a state, they want to know what still uses it. admin knows part of it from the
objects: aliases, enums and the custom settings of history, sql and the like. But scripts, views, scenes and flows keep
their IDs in their own way, in the source of a script, in the files of a project, in the objects of a scene. Only the
adapter knows how to read them.

For that the adapter declares `common.supportedMessages.stateUsages` and answers the message `getStateUsages` with the
places where it uses states and objects. admin shows them in the objects tab: markers and a filter for used objects,
the tab "Usage" of an object, and a warning before something used is deleted. The deep check of the system health uses
the same answers to find states that nothing uses anymore.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "stateUsages": true
    },
    "stateUsagesCollector": "lib/stateUsages.js"
}
```

- `supportedMessages.stateUsages`: a running instance answers the message `getStateUsages`. If `supportedMessages`
  does not exist yet, add the entries of `messagebox`, `getHistory` and `supportStopInstance` to it as described for
  [the message help](/docs/dev/adapterhelp.md).
- `stateUsagesCollector` (optional): a file of the package that tells the same without a running instance, see the
  chapter "Without a running instance" below. An adapter without a process (`onlyWWW`, `mode: none`) sets only this
  one.

Both are known to the schema and the typings since js-controller 8.0.1 (`ioBroker.StateUsagesRequest`,
`ioBroker.StateUsagesAnswer`, `ioBroker.StateUsage`); js-controller 8.0.1 also starts the collector. admin asks the
instances since 8.3.28, the collectors since 8.3.30.

## When admin asks

- When the objects tab opens: **all** usages, without `ids`, to mark the used objects. That happens often, so answer it
  from a cache and do not read all scripts or projects anew for every request.
- For the tab "Usage" of an object and before deleting: the usages of the IDs in `ids` (all usages, when a whole
  branch with its children is concerned).
- Every instance with `supportedMessages.stateUsages` that runs gets the message. One that does not run is asked
  through the js-controller of its host if the adapter has a `stateUsagesCollector`, otherwise admin shows it as "not
  running".
- The answer has to come within **10 seconds**.
- Only administrators see the usages in admin. The message is sent on behalf of the user who opened the objects tab
  (`obj.user`).

## The request

```ts
interface StateUsagesRequest {
    ids?: string[];             // only the usages of these IDs, including the patterns that match one of them
    lang?: ioBroker.Languages;  // the language of the texts in `where`
}
```

## The answer

```ts
interface StateUsagesAnswer {
    version: 1;
    usages: StateUsage[];
    error?: string;             // set if the adapter could not determine (all of) its usages
}

interface StateUsage {
    id: string;
    pattern?: boolean;
    access?: ('read' | 'write' | 'trigger')[];
    expectedTypes?: ioBroker.ObjectType[];
    where: string[];
    objectId?: string;
    link?: string;
    active?: boolean;
    runtime?: boolean;
}
```

| Field      | Meaning                                                                                                                                                                                                          |
|------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `id`       | The ID of the state or object. With `pattern` a pattern.                                                                                                                                                         |
| `pattern`  | `id` is a pattern: with `*` as wildcard (like `subscribeForeignStates`) or a regular expression written as `/.../flags`.                                                                                         |
| `access`   | How the ID is used: `read` - its value is read or shown, `write` - it is written or controlled, `trigger` - its change starts something. Several at once are possible.                                          |
| `expectedTypes` | Optional list of accepted ioBroker object types (alternatives), e.g. `["state"]` for a literal state API call. Omit if unknown or unrestricted. Health can check existing objects against this list for exact, active, non-runtime references; it never infers types from `access`. |
| `where`    | The place, from coarse to fine, in the language of the request, e.g. `['Script "Heating"', 'Line 12']` or `['Project main', 'View Kitchen', 'Widget w00012']`.                                                  |
| `objectId` | The object that holds the usage, e.g. `script.js.Heating` or `scene.0.Evening`. None if it is in a file, like the projects of vis.                                                                                |
| `link`     | Opens the place: starting with `#` a route inside admin (e.g. `#tab-javascript/script.js.Heating`), otherwise a URL. It may contain the placeholders of `common.localLinks` (`%ip%`, `%web_port%`, ...).        |
| `active`   | `false` if the usage does not work right now, e.g. the script or the scene is disabled.                                                                                                                         |
| `runtime`  | The ID was only seen at runtime (e.g. built from parts in a script), it is not in the configuration.                                                                                                             |

- One entry per place: an ID used at three places gives three entries.
- If not everything could be read (a damaged project, a script that does not parse), answer with what was found and
  set `error`.
- Do not report what admin finds in the objects itself: aliases, enums and custom settings (`common.custom`).
- Report what the user configured: the IDs in scripts, views, scenes, rules and settings. The states the adapter
  creates for itself and only uses itself are of no interest here.
- admin checks every entry: one without `id` is left out, unknown values of `access` too.

## Example

An adapter keeps rules as channel objects `example.0.rules.*`, each with a trigger state and a target state in
`native`. The usages are computed by a function of their own, so that the running instance and the collector share it
(`src/lib/usages.ts`):

```ts
/** The word for a rule in `where`, by language */
const RULE: Partial<Record<ioBroker.Languages, string>> = { en: 'Rule', de: 'Regel', ru: 'Правило' };

/** Where the rules use states: the rows of the view `system/channel` below `<instance>.rules.` */
export function usagesOfRules(
    instance: string,
    rows: { id: string; value: ioBroker.ChannelObject }[],
    request: ioBroker.StateUsagesRequest,
): ioBroker.StateUsagesAnswer {
    const lang = request.lang || 'en';
    const wanted = request.ids ? new Set(request.ids) : null;
    const usages: ioBroker.StateUsage[] = [];
    for (const { id, value } of rows) {
        const { trigger, target, enabled } = value.native as { trigger?: string; target?: string; enabled?: boolean };
        const name = typeof value.common.name === 'string' ? value.common.name : value.common.name[lang] || value.common.name.en;
        const place = {
            where: [`${RULE[lang] || RULE.en} "${name}"`],
            objectId: id,
            link: `#tab-instances/config/system.adapter.${instance}`,
            active: enabled !== false,
        };
        if (trigger && (!wanted || wanted.has(trigger))) {
            usages.push({ id: trigger, access: ['trigger'], ...place });
        }
        if (target && (!wanted || wanted.has(target))) {
            usages.push({ id: target, access: ['write'], ...place });
        }
    }
    return { version: 1, usages };
}
```

The running instance keeps the rules in a cache and forgets it when a rule changes:

```ts
import { usagesOfRules } from './lib/usages';

/** The rules, `null` if they have to be read again */
private rules: { id: string; value: ioBroker.ChannelObject }[] | null = null;

// in onReady
await this.subscribeObjectsAsync('rules.*');

// in onObjectChange
this.rules = null;

private async getStateUsages(request: ioBroker.StateUsagesRequest): Promise<ioBroker.StateUsagesAnswer> {
    this.rules ||= (
        await this.getObjectViewAsync('system', 'channel', {
            startkey: `${this.namespace}.rules.`,
            endkey: `${this.namespace}.rules.\u9999`,
        })
    ).rows;
    return usagesOfRules(this.namespace, this.rules, request);
}
```

In the message handler (see [the message help](/docs/dev/adapterhelp.md) for the whole handler):

```ts
case 'getStateUsages':
    this.getStateUsages((obj.message || {}) as ioBroker.StateUsagesRequest).then(respond, (e: Error) =>
        respond({ version: 1, usages: [], error: e.message }),
    );
    break;
```

## Without a running instance: `stateUsagesCollector`

An instance that does not run cannot answer: an adapter without a process (`onlyWWW`, `mode: none`), one that runs
only now and then (`once`, `schedule`), or a stopped one. For them `common.stateUsagesCollector` names a file of the
package, relative to its directory. admin then sends the host message `getStateUsages` with `{ instance, ids?, lang? }`
to the js-controller of the host of the instance, and the js-controller starts the file:

- as its own Node.js process, in the directory of the adapter, with at most 256 MB of memory;
- without a connection to the databases and without credentials: it reads through the IPC channel only, and only
  reads;
- it is stopped after its result or after **10 seconds**; at most two collectors run at the same time, equal requests
  that come in meanwhile get the same result.

The file must be in the npm package (`files` in `package.json`), not hidden and not below `node_modules`.

It talks to the js-controller with `process.send` and `process.on('message')`:

| Message                                        | Direction                  | Meaning                                       |
|------------------------------------------------|----------------------------|-----------------------------------------------|
| `{ type: 'call', id, method, args }`           | collector to js-controller | calls a method, `id` is a number of its own  |
| `{ type: 'reply', id, result?, error? }`       | js-controller to collector | the result of the call with this `id`         |
| `{ type: 'result', result }`                   | collector to js-controller | the end: `result` is the `StateUsagesAnswer`  |

The methods (`ioBroker.StateUsagesCollectorMethods`):

- `getRequest()` - what is wanted: `{ instance, ids?, lang? }`
- `getObject(id)` - an object, `null` if it does not exist
- `getObjectView(design, search, params?)` - the rows of a view, e.g. `('system', 'channel', { startkey, endkey })`
- `readDir(id, name)`, `readFile(id, name)`, `fileExists(id, name)` - the files DB; a file read as Buffer arrives as
  `Uint8Array`

The collector of the example, `lib/stateUsages.js`, uses the same function as the running instance:

```js
// Started by js-controller on the host message getStateUsages; talks to it only through the IPC channel
const { usagesOfRules } = require('../build/lib/usages');

let lastId = 0;
const waiting = new Map();

process.on('message', msg => {
    if (msg?.type === 'reply' && waiting.has(msg.id)) {
        const { resolve, reject } = waiting.get(msg.id);
        waiting.delete(msg.id);
        msg.error ? reject(new Error(msg.error)) : resolve(msg.result);
    }
});

function call(method, ...args) {
    return new Promise((resolve, reject) => {
        const id = ++lastId;
        waiting.set(id, { resolve, reject });
        process.send({ type: 'call', id, method, args });
    });
}

async function collect() {
    const request = await call('getRequest');
    const { rows } = await call('getObjectView', 'system', 'channel', {
        startkey: `${request.instance}.rules.`,
        endkey: `${request.instance}.rules.\u9999`,
    });
    return usagesOfRules(request.instance, rows, request);
}

collect().then(
    result => process.send({ type: 'result', result }),
    error => process.send({ type: 'result', result: { version: 1, usages: [], error: error.message } }),
);
```

A running instance knows more than the collector, e.g. the IDs a script builds at runtime: admin asks the instance
when it runs, and the collector only when it does not.

## Try it

- From a script: `sendTo('example.0', 'getStateUsages', { ids: ['hm-rpc.0.ABC.1.STATE'], lang: 'en' }, answer => log(JSON.stringify(answer)));`
- The collector, also with the instance stopped:
  `sendToHost('<host>', 'getStateUsages', { instance: 'example.0' }, answer => log(JSON.stringify(answer)));`
  Errors of the collector are in the log of the host at the level `debug`.
- In admin: the objects tab, the tab "Usage" of a used state.

## README and changelog

- If the adapter answers [`help`](/docs/dev/adapterhelp.md), add `getStateUsages` to its list of commands, with
  `write: false`.
- Changelog, e.g.: `admin shows where the rules use states (message "getStateUsages", common.supportedMessages.stateUsages and common.stateUsagesCollector)`.
