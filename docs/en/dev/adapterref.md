---
title: Adapter reference
lastChanged: 17.12.2026
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/dev/adapterref.md
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
hash: x6HP5uRcg7BzR/s6B266jrlLuDbVoKu5z0yhmK1iOKo=
---
# Adapter reference

Reference for the programming interface of an adapter: the class from `@iobroker/adapter-core`, its properties, its events and the calls it uses to read and write objects and states.

This page assumes that a scaffold already exists. The introduction is under [Overview](/docs/dev/adapterdev.md), the file `io-package.json` is under [io-package.json](/docs/dev/iopackage.md), and the structure of the objects themselves is under [Core concept](/docs/dev/objectsschema.md).

## Objects and states

An adapter is a separate process. It never talks directly to the database, but always through this interface; whether the data is stored in `jsonl` files or in Redis makes no difference to the code.

There are two kinds of data:

- **Objects** describe what a data point is: name, type, unit, role, read and write permissions. They change rarely.
- **States** are the values belonging to them, together with timestamp, acknowledgement flag and origin. They change constantly.

Every state belongs to an object. The reverse is not true: objects also describe hosts, adapters, instances, categories, users and the grouping into devices and channels.

Every ID consists of parts separated by `.`. Objects of an instance always begin with `<adaptername>.<instanz>`:

```
hm-rpc.0.IEQ1234567              device
hm-rpc.0.IEQ1234567.0            channel
hm-rpc.0.IEQ1234567.0.STATE      state
```

The ID of a state begins with the ID of its channel, and the ID of the channel with that of the device. If the adapter is simply built, devices and channels may be omitted.

?> For each instance, the js-controller creates `alive`, `connected`, `uptime` and the three memory states under `system.adapter.<name>.<instanz>` itself. For the operating modes `none` and `once` they are omitted.

## Basic scaffold

An adapter includes the shared foundation via `@iobroker/adapter-core` and derives its own class from `utils.Adapter`:

```js
'use strict';

const utils = require('@iobroker/adapter-core');

class MeinAdapter extends utils.Adapter {
    constructor(options) {
        super({ ...options, name: 'meinadapter' });

        this.on('ready', this.onReady.bind(this));
        this.on('stateChange', this.onStateChange.bind(this));
        this.on('message', this.onMessage.bind(this));
        this.on('unload', this.onUnload.bind(this));
    }

    async onReady() {
        await this.setState('info.connection', false, true);
        this.subscribeStates('*');
        // this.config.<feld> enthält die Konfiguration der Instanz
    }

    onStateChange(id, state) {
        if (!state || state.ack) {
            return; // nur Befehle interessieren
        }
        this.log.debug(`Befehl für ${id}: ${state.val}`);
    }

    onUnload(callback) {
        try {
            this.clearInterval(this.pollTimer);
            callback();
        } catch {
            callback();
        }
    }
}

if (require.main !== module) {
    module.exports = options => new MeinAdapter(options);
} else {
    new MeinAdapter();
}
```

All calls are thus available as methods of your own class: `this.setState(...)`, `this.getStateAsync(...)`, `this.log.info(...)`.

The name in the `super` call must match exactly the directory name and the field `common.name` in the `io-package.json`.

!> In adapters from before 2019, `require('./lib/utils')` and `utils.adapter('name')` are used instead, with handlers as options. This approach is no longer maintained; the file `lib/utils.js` no longer belongs in a new package.

## Properties of the adapter class

| Property                    | Contents                                                                                       |
| --------------------------- | ---------------------------------------------------------------------------------------------- |
| `this.name`                 | Name of the adapter, e.g. `meinadapter`                                                        |
| `this.instance`             | Number of this instance                                                                        |
| `this.namespace`            | `<name>.<instanz>`, the prefix of all its own IDs                                              |
| `this.config`               | the `native` part of the instance configuration, i.e. the values from the configuration dialog |
| `this.common`               | the `common` part of the instance configuration                                                |
| `this.host`                 | host on which the instance runs                                                                |
| `this.adapterDir`           | directory of the installed adapter                                                             |
| `this.ioPack` / `this.pack` | content of `io-package.json` or `package.json`                                                 |
| `this.log`                  | logger, see below                                                                              |
| `this.connected`            | connection to the database                                                                     |
| `this.constants`            | constants of the js-controller, e.g. `STATE_QUALITY`                                           |

Two properties exist only on request in the constructor: `systemConfig: true` fills `this.systemConfig` with the content of `iobroker-data/iobroker.json`, `useFormatDate: true` fills `this.dateFormat`, `this.language`, `this.isFloatComma`, `this.longitude` and `this.latitude` from `system.config`.

?> `this.config` contains exactly what is stated under `native` in `io-package.json`, supplemented by the user's entries. Everything else is read with `getForeignObjectAsync`.

## Logging

```js
this.log.silly('sehr ausführlich');
this.log.debug('Details für die Fehlersuche');
this.log.info('normale Meldung');
this.log.warn('Warnung');
this.log.error('Fehler');
```

Origin and time are added by the js-controller itself. `console.log` is only visible if the adapter was started by hand in the console.

How detailed the logging should be is described under [Recommendations](/docs/dev/bestpractices.md).

## Events

| Event                            | Triggered                                                                              |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| `ready`                          | when the configuration has been loaded. Initialization may **only** happen here        |
| `stateChange(id, state)`         | a subscribed state has changed. `state` is `null` if it was deleted                    |
| `objectChange(id, obj)`          | a subscribed object has changed. `obj` is `null` if it was deleted                     |
| `fileChange(id, fileName, size)` | a subscribed file has changed                                                          |
| `message(obj)`                   | a message has arrived, see [Messages](/docs/dev/messagebox.md)                         |
| `unload(callback)`               | the instance is shutting down. Close timers, disconnect connections, then `callback()` |
| `install`                        | once at installation (start with `--install`)                                          |
| `log(message)`                   | log messages of all instances, only with `logTransporter`                              |

## Subscribing to states

Events only arrive for subscribed patterns:

```js
this.subscribeStates('*');                       // alles der eigenen Instanz
this.subscribeStates('memory*');                 // nur passende eigene Zustände
this.subscribeForeignStates('yr.*.forecast.*');  // Zustände anderer Instanzen
```

For this there are `subscribeObjects`, `subscribeForeignObjects`, `subscribeForeignFiles` and in each case a `unsubscribe…`.

?> A subscription does not deliver an initial value, only changes. The starting value must be read once yourself with `onReady`.

## Reading states

```js
const state = await this.getStateAsync('myState');
this.log.info(`${state.val}, bestätigt: ${state.ack}, Zeit: ${state.ts}`);

const fremd = await this.getForeignStateAsync('hm-rpc.0.IEQ123.1.STATE');
```

`getStatesAsync('muster*')` returns several at once, `getForeignStatesAsync` the same across instance boundaries. Wildcards are only available in the plural forms.

## Writing states

The flag `ack` distinguishes command and feedback, and this distinction
underpins the whole system:

- `ack: false` is a **command**. It comes from the user, from VIS, from a
  script, and means: do this.
- `ack: true` is a **feedback**. It comes from the device or from the service and
  means: this is how it is now.

```js
await this.setState('myState', { val: 21.5, ack: true });  // Rückmeldung
await this.setState('myState', 21.5, true);                // dasselbe, kurz
await this.setForeignState('hm-rpc.0.kitchen.light', true); // Befehl an andere
```

Without a callback, `setState` returns a promise; the old form `setStateAsync` is
deprecated. `setStateChanged` only writes if the value has actually
changed.

Here is the sequence using a lamp as an example: VIS writes `{val: true, ack: false}`.
The adapter has subscribed to its own states, recognizes a command from the missing `ack`,
and switches the device. The device reports back, and the adapter
writes `{val: true, ack: true}`. It does not execute this second change
again.

Every command is acknowledged, including one that the device rejects or cannot
carry out: the adapter then writes the value the device actually has,
with `ack: true`, in the example `{val: false, ack: true}`, if the lamp stayed off.
If a command remains without `ack`, the "System health" page
of Admin (menu item "Gesundheit") reports it as unconfirmed after 10 minutes.
This applies to states of a device that can be written and read
(`write: true`, not `read: false`), but not to buttons (role `button*`), which
have no value to confirm. See the
[description of the checks](https://github.com/ioBroker/ioBroker.admin/blob/master/docs/systemHealth.md).

!> Your own `stateChange` handler also sees your own write operations.
Without the check on `state.ack`, an endless loop arises.

## Structure of a state

| Field    | Meaning                                                                                    |
| -------- | ------------------------------------------------------------------------------------------ |
| `val`    | the value                                                                                  |
| `ack`    | `false` = command, `true` = feedback                                                       |
| `ts`     | Timestamp in milliseconds since 1970                                                       |
| `lc`     | Timestamp of the last _value_ change. Remains unchanged if the same value is written again |
| `from`   | Instance that wrote it, e.g. `system.adapter.web.0`                                        |
| `q`      | Quality, see `this.constants.STATE_QUALITY`                                                |
| `expire` | optional, seconds until the value drops to `null`                                          |
| `user`   | optional, user on whose behalf the write was made                                          |

`expire` is used by the js-controller itself for `alive`: if an instance
does not report for 30 seconds, it is considered stopped.

## Reading and writing objects

```js
const obj = await this.getObjectAsync('myState');
const fremd = await this.getForeignObjectAsync('system.adapter.web.0');

await this.setObjectNotExistsAsync('temperatur', {
    type: 'state',
    common: {
        name: 'Temperatur',
        type: 'number',
        role: 'value.temperature',
        unit: '°C',
        read: true,
        write: false
    },
    native: {}
});

await this.extendObject('temperatur', { common: { unit: 'K' } });
await this.delObject('temperatur');
```

- `setObject` writes completely and overwrites whatever was there.
- `setObjectNotExists` only creates if nothing is there yet. This is the
  normal case at startup, because the user's own changes are preserved.
- `extendObject` reads, merges and writes back. The way for
  subsequent corrections.
- All forms without `Foreign` add the identifier themselves `this.namespace`.

For entire trees there are `getAdapterObjectsAsync`, `getForeignObjectsAsync`,
`getDevicesAsync`, `getChannelsOfAsync` and `getStatesOfAsync`.

!> `createDevice`, `createChannel`, `createState` and the corresponding
`delete…` calls are deprecated. They are replaced by `extendObject` and
`delObject` with the full identifier.

Which fields an object must have and which roles exist is described under
[Core concept](/docs/dev/objectsschema.md) and
[State roles](/docs/dev/stateroles.md).

## Object views

For recurring queries, an adapter can store its own view in
`io-package.json` and query it with `getObjectView`:

```js
const doc = await this.getObjectViewAsync('hm-rpc', 'listDevices', {
    startkey: `hm-rpc.${this.instance}.`,
    endkey: `hm-rpc.${this.instance}.\u9999`
});
doc.rows.forEach(row => this.log.info(`${row.id}`));
```

?> Views are rarely necessary. For most adapters, `getForeignObjectsAsync` with a pattern is sufficient.

## info.connection

An adapter that maintains a connection to a device or service creates and maintains
the state `info.connection`. The admin then shows on the
instance's tile whether the connection is established.

```js
await this.setState('info.connection', true, true);
```

The simplest way is to create the state in `instanceObjects` of the `io-package.json`,
then it is created automatically with each new instance.

## Timers and stopping

Always create timers through the adapter class. They are then cleaned up on
stop and do not appear as open handles:

```js
this.pollTimer = this.setInterval(() => this.poll(), 60_000);
this.retry = this.setTimeout(() => this.connect(), 5_000);
await this.delay(500);
```

This includes `clearInterval` and `clearTimeout` of the same class. In the
`unload` handler, clean up and then call `callback()`. Without this,
the js-controller hard-kills the instance after a waiting period.

`this.terminate('Grund')` stops the instance in an orderly fashion, `this.restart()`
restarts it.

## Further calls

**Messages**: `sendTo`, `sendToHost`, `sendToUI`; see
[Messages](/docs/dev/messagebox.md).

**Notifications**: `registerNotification`; see
[Notifications](/docs/dev/notifications.md).

**Files**: `readFileAsync`, `writeFileAsync`, `readDirAsync`, `mkdirAsync`,
`unlinkAsync`, `renameAsync`, `fileExistsAsync`, `chmodFileAsync`,
`chownFileAsync`; see [File storage](/docs/dev/filestorage.md).

**Configuration and secrets**: `updateConfig`, `getEncryptedConfig`,
`encrypt`, `decrypt`, `getCertificatesAsync`, `getSuitableLicenses`; see
[Security](/docs/dev/adaptersecurity.md).

**Users and rights**: `checkPasswordAsync`, `setPasswordAsync`,
`checkGroupAsync`, `calculatePermissionsAsync`, `getUserID`.

**History**: `getHistoryAsync` reads values from the configured
history adapter (History, SQL, InfluxDB).

**Categories**: `getEnumAsync`, `getEnumsAsync`, `addStateToEnumAsync`,
`deleteStateFromEnumAsync`.

**System**: `getPortAsync` finds a free port, `supportsFeature` queries the
capabilities of the running js-controller, `getPluginInstance` and
`getPluginConfig` reach plugins such as Sentry, `formatDate` and `formatValue`
format according to the system settings.

?> For almost every call with a callback there is a form with the suffix `Async`
that returns a promise. For the write calls for objects and states it is the other way round: there the basic form without a callback already returns a promise, and
the `Async` form is deprecated.

## Startup flags

The js-controller starts the adapter as its own process and passes it
the instance number and the log level. `adapter-core` takes care of this. Three further flags are
useful when starting manually:

- `--install`: starts the adapter even without configuration, for the
  installation process.
- `--force`: starts it even if the instance is disabled.
- `--logs`: additionally writes the log messages to the console.

## Further information

- [Overview](/docs/dev/adapterdev.md): the path from an empty folder to the adapter
- [io-package.json](/docs/dev/iopackage.md): operating mode, dependencies,
  configuration values, `instanceObjects`
- [Core concept](/docs/dev/objectsschema.md): complete schema of the objects
- [JSON-Config](/docs/dev/adapterjsonconfig.md): configuration dialog
- [dev-server](/docs/dev/devserver.md) and
  [Debugging](/docs/dev/adapterdebug.md): trying things out and finding errors
- [Recommendations](/docs/dev/bestpractices.md): what makes an adapter good
- [Publishing](/docs/dev/adapterpublish.md): the path into the repository