---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/dev/adapterhealth.md
title: The message getHealth for the system health
lastChanged: "17.12.2026"
---

# The message `getHealth`: what only the adapter knows

The page "System health" of admin (menu item "Health", the cat Mio) checks the whole system: hosts that do not run,
instances that stopped, devices that are not connected, objects that point to nothing, backups that are too old. All
that admin can see from outside, in the objects and states.

Some things only the adapter knows: that its license expires in a week, that the cloud no longer accepts its login,
that a script was stopped because of errors, that a device needs a firmware update. For that the adapter declares
`common.supportedMessages.health` and answers the message `getHealth` with a list of findings. admin shows them on the
page "System health", counts them in the score and reports an error as an ioBroker notification, like its own
findings.

## What belongs in the system health

The system health answers one question: does ioBroker work as it should, and if not, what does the user have to do?
It is not a second way to tell what happens in the house. What a device measures or reports about the house goes into
states, and the user decides with scripts, scenes and notification adapters who is told about it, and how.

A finding belongs in the system health if all of this is true:

1. **It is about the installation:** the adapter, its configuration, its account or license, its connection to a
   service or a device, or a device as a part of the installation (it cannot be reached, it is not supported, its
   firmware). Not what the device reports about the house.
2. **Somebody has to act,** in ioBroker, at the device or at the provider, and the message says what to do. What the
   adapter repairs itself within minutes, e.g. a new connection, is no finding. If it still does not work after that,
   it is one.
3. **It lasts:** a condition, not an event (see the rules below).
4. **An hour later is soon enough.** admin asks once an hour by default. What needs a reaction within minutes (water,
   smoke, a burglar) is an alarm: a state that the automation of the user reacts to, never only a finding.
5. **admin does not see it itself** in the states (see the rules below).

Rule of thumb: if the user would build a notification for it in a script, it is about the house and does not belong
here. If the user would otherwise ask in the forum why something does not work, it does.

| Situation                                                                                                | In the system health?                                                                                                                      |
|----------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| The printer (adapter ipp) runs out of paper or toner                                                     | No: states of the device, e.g. the level of the toner, for scripts and notifications.                                                     |
| A water sensor detects water                                                                             | No: an alarm. The adapter sets the state at once (e.g. role `sensor.alarm.flood`), the automation of the user reacts to it.               |
| The water sensor has an empty battery or has not reported for a day                                      | Yes, but admin finds that itself when the adapter writes the battery and reachability states with their roles. No finding of its own then. |
| The washing machine is done and the laundry has been in it for too long                                  | No: what happens in the house, for scripts and notifications.                                                                              |
| The adapter (e.g. shelly) found a new device                                                             | No: it appears in the objects or in the device manager.                                                                                    |
| A device reports to the adapter, but the adapter cannot use it (unknown model, firmware it does not know) | Yes: `info` or `warning` in `devices`, with what to do (update the adapter or the firmware, report the model).                            |
| The cloud no longer accepts the login                                                                    | Yes: `error` in `running`.                                                                                                                 |
| The license or the subscription ends in two weeks                                                        | Yes: `warning`, an `error` once it has ended.                                                                                              |
| The provider refuses requests until tomorrow because the daily limit is used up                          | Yes: `warning` in `running`, e.g. with the advice to poll less often.                                                                      |
| A request failed once and worked on the next try                                                         | No: the log.                                                                                                                               |
| A firmware update for a device is available                                                              | `info` in `devices`; `warning` in `security` if it closes a known security hole.                                                          |
| The configuration cannot work: a required field is empty, a configured device does not exist             | Yes: `error` or `warning` in `config`.                                                                                                     |
| Objects of devices that the adapter no longer knows                                                      | Yes: `info` in `tidy`, with a link to where they are deleted.                                                                              |
| A device that the user switched off in the settings of the adapter                                       | No: the user knows it.                                                                                                                     |

## io-package.json

```json
"common": {
    "supportedMessages": {
        "health": true
    }
}
```

If `common.supportedMessages` does not exist yet, keep `messagebox`, `getHistory` and `supportStopInstance` and add
their entries to it, as described for [the message help](/docs/dev/adapterhelp.md).

!> As soon as `common.supportedMessages` is an object, js-controller ignores `common.messagebox`. It creates the
message box of the instance if at least one entry of `supportedMessages` is not `false`.

The message goes from admin straight to the instance, js-controller does nothing with it. The schema of
`io-package.json` and the typings (`ioBroker.HealthRequest`, `ioBroker.HealthFinding`, `ioBroker.HealthAnswer`) know
`supportedMessages.health` from the js-controller release after 8.0.2 on, admin asks from the release after 8.3.30 on.
With older `@iobroker/types` declare the types yourself, from the description below.

## When admin asks

admin asks during its deep check: every hour (by default), when the page "System health" opens and the last check is
older than 5 minutes, on "Check again" and after a repair.

- Only instances that are enabled and run (`system.adapter.<instance>.alive` is `true`). An instance that does not run
  is not asked: the system health reports it itself.
- The message is `{ lang }`, the language of the system (`ioBroker.HealthRequest`).
- The answer has to come within **10 seconds**. Without it the instance is listed as "no answer", without findings.
- In "What Mio checks" every adapter that reports findings gets a switch, and one switch per kind of finding it
  reported. An adapter that is switched off there is not asked anymore.

## The answer

A list of findings, or `{ findings: [...] }`. Everything is fine: an empty list.

```ts
interface HealthFinding {
    check: string;
    severity: 'error' | 'warning' | 'info';
    lens?: 'running' | 'config' | 'devices' | 'security' | 'recovery' | 'tidy';
    subject?: string;
    title: ioBroker.StringOrTranslated;
    message: ioBroker.StringOrTranslated;
    link?: string;
}
```

| Field      | Meaning                                                                                                                                                                                                                                               |
|------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `check`    | The kind of finding, e.g. `licenseExpires`: letters, digits, `_` and `-`, at most 64 characters. The findings of one kind are shown together under one `title`, also those of two instances of the same adapter.                                    |
| `severity` | `error`: something does not work. `warning`: it will not work soon, or works badly. `info`: good to know. Anything else counts as `warning`.                                                                                                        |
| `lens`     | The area of the score: `running` (Operation), `config` (Configuration), `devices` (Devices), `security` (Security), `recovery` (Backup), `tidy` (Tidiness). `config` if not set or unknown.                                                          |
| `subject`  | What it is about, e.g. `script.js.Heating` or the name of a device; the instance if not set. Two findings of one kind need different subjects, otherwise only the first one is shown. At most 200 characters.                                       |
| `title`    | The heading of all findings of this kind, e.g. "Licenses that expire soon". At most 120 characters.                                                                                                                                                  |
| `message`  | What is wrong, e.g. "The license expires on 3 January". At most 500 characters.                                                                                                                                                                      |
| `link`     | Where it is repaired: starting with `#` a route inside admin (e.g. `#tab-javascript/script.js.Heating`), otherwise an `http://` or `https://` URL. Without it, or with anything else, the settings of the instance (`#tab-instances/config/system.adapter.<instance>`). |

admin takes at most **20** findings of an instance and cuts texts that are too long: the score must not depend on how
much an adapter reports. A finding without `check`, `title` or `message` is left out. An answer `{ error: '...' }`
lists the instance with this error and without findings.

### Rules

- **A finding is a condition, not an event.** It is reported as long as it is true, and it is gone as soon as the
  adapter no longer reports it. The adapter does not have to remember what it reported, and does not clear anything.
  "The login failed at 3:12" is an event and belongs into the log; "the cloud rejects the login" is a condition.
- **Answer from what the adapter already knows.** `getHealth` does not ask a server or a device. A check that takes
  long is done by the adapter on its own schedule (e.g. the license once a day), and `getHealth` answers from what
  it found then.
- **Do not report what admin sees itself:** an instance that does not run, a lost connection to js-controller,
  `info.connection` = `false`. For devices: not reachable (`indicator.unreach`, `indicator.reachable`), a low battery
  (`indicator.lowbat`, or a level below 15 %), a sensor that has not reported for more than 25 hours, a command
  without `ack` after 10 minutes, a weak radio signal (`value.rssi`). Those are already in the system health; a second
  finding only counts twice. Write these states with their roles instead: then admin checks them, and scripts and
  views can use them too.
- **Few findings, with the severity they deserve.** `error` only when something the user set up does not work now:
  it becomes an ioBroker notification and keeps the score below 80. `warning` when it will soon stop working or works
  badly, `info` for the rest. One finding per kind and object, not one per state. When many objects have the same
  cause, e.g. all devices after a change at the provider, one finding that names the number says more than 20 single
  ones.
- **Texts in the language of the user.** Give `title` and `message` in all languages (`{ en, de, ... }`, `en` at
  least), or as a plain string in the language `lang` of the request. admin shows the language of the user if it is
  there, otherwise English.
- **No secrets in the texts.** Every user of admin sees the same report: no passwords, tokens or keys, also not in a
  quoted error message of a server.
- Keep `check` stable between versions: the user switches off kinds of findings by it (see below).

## Switching findings off

The user switches findings off in admin, not in each adapter. In "What Mio checks" on the page "System health", an
administrator switches off:

- an adapter with all its findings: it is not asked anymore,
- one kind of findings of an adapter, by its `check`,
- one finding with "Don't report again", by instance, `check` and `subject`: it is listed under "Not reported" and can
  be reported again from there,
- objects under "Exceptions": a finding whose `subject` is such an object ID, or matches a pattern like `shelly.0.*`,
  is left out.

That is one place for all adapters, and it shows what was switched off. So an adapter does not need a setting of its
own to switch off its findings, and should not get one only for that: the user would have to search two places for why
something is not reported, and a finding switched off in the adapter cannot be switched on again on the page "System
health". The adapter makes the switches of admin work instead:

- **One `check` per kind that the user may want to switch off on its own:** `firmwareUpdate` and `deviceUnsupported`,
  not one `problems` for everything. Who does not care about firmware updates switches off that kind and keeps the
  others.
- **`check` and `subject` stay the same as long as the problem is the same.** A `subject` with a value in it
  ("battery at 12 %") is a new finding at every change, and "Don't report again" does not hold. The value goes into
  `message`.
- **The object ID as `subject`** where there is one, e.g. the ID of the device (`shelly.0.SHSW-1#1234#1`) or of the
  script: then the user can put it under "Exceptions", also by a pattern. The name of the device for people goes into
  `message`.
- **What the user set in the adapter counts:** a device that is disabled in the settings of the adapter, or that the
  user marked as switched off for the winter, is not reported.

A setting in the adapter is right when it changes what the adapter checks, not whether it reports: e.g. how many days
before the end of the license it warns.

## Example

The adapter remembers during its normal work what is wrong, `getHealth` only puts it into findings:

```ts
/** Set when the cloud rejects the login, reset after a successful one */
private loginRejected = false;
/** End of the license in ms, read once a day from the license server */
private licenseEnd = 0;

private getHealth(lang: ioBroker.Languages): ioBroker.HealthFinding[] {
    const findings: ioBroker.HealthFinding[] = [];
    if (this.loginRejected) {
        findings.push({
            check: 'loginRejected',
            severity: 'error',
            lens: 'running',
            title: { en: 'Login rejected', de: 'Anmeldung abgelehnt' },
            message: {
                en: 'The cloud no longer accepts the login. Enter the password again in the settings.',
                de: 'Die Cloud akzeptiert die Anmeldung nicht mehr. Bitte das Passwort in den Einstellungen neu eingeben.',
            },
            // no link: the settings of the instance
        });
    }
    const days = Math.floor((this.licenseEnd - Date.now()) / 86_400_000);
    if (this.licenseEnd && days < 14) {
        const date = new Date(this.licenseEnd).toLocaleDateString(lang);
        findings.push({
            check: 'licenseExpires',
            severity: days < 0 ? 'error' : 'warning',
            title: { en: 'Licenses that expire soon', de: 'Lizenzen, die bald ablaufen' },
            message:
                days < 0
                    ? { en: `The license expired on ${date}.`, de: `Die Lizenz ist am ${date} abgelaufen.` }
                    : { en: `The license expires on ${date}.`, de: `Die Lizenz läuft am ${date} ab.` },
            link: 'https://example.com/account/licenses',
        });
    }
    return findings;
}
```

In the message handler (see [the message help](/docs/dev/adapterhelp.md) for the whole handler):

```ts
case 'getHealth':
    respond(this.getHealth((obj.message as ioBroker.HealthRequest | undefined)?.lang || 'en'));
    break;
```

A finding per object needs a `subject`. A script engine, for example, reports every stopped script on its own:
`{ check: 'scriptStopped', subject: 'script.js.Heating', link: '#tab-javascript/script.js.Heating', ... }`. With the
same `check` they are shown together under one title, one line per script.

## Try it

- From a script: `sendTo('example.0', 'getHealth', { lang: 'en' }, answer => log(JSON.stringify(answer)));`
- In admin: page "System health", "Check again". The findings appear in their area, the adapter with its icon in
  "What Mio checks".

## README and changelog

- If the adapter answers [`help`](/docs/dev/adapterhelp.md), add `getHealth` to its list of commands, with
  `write: false`.
- List the kinds of findings in the README, each with what it means and what to do about it: the user decides by
  that which kinds to switch off.
- Changelog, e.g.: `Added the message "getHealth": the system health of admin shows when the login is rejected or the license expires (common.supportedMessages.health)`.

How admin itself checks the system, and what the user can switch off, is described in the documentation of admin:
[System status in ioBroker Admin](https://github.com/ioBroker/ioBroker.admin/blob/master/docs/systemHealth.md).
