![Logo](admin/monsieur-cuisine.png)

# ioBroker.monsieur-cuisine

[![NPM version](https://img.shields.io/npm/v/iobroker.monsieur-cuisine.svg)](https://www.npmjs.com/package/iobroker.monsieur-cuisine)
[![Downloads](https://img.shields.io/npm/dm/iobroker.monsieur-cuisine.svg)](https://www.npmjs.com/package/iobroker.monsieur-cuisine)
![Number of Installations](https://iobroker.live/badges/monsieur-cuisine-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/monsieur-cuisine-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.monsieur-cuisine.png?downloads=true)](https://nodei.co/npm/iobroker.monsieur-cuisine/)

**Tests:** ![Test and Release](https://github.com/ChangNoi79/ioBroker.monsieur-cuisine/workflows/Test%20and%20Release/badge.svg)

## monsieur-cuisine adapter for ioBroker

Reads the live status of a **Lidl Monsieur Cuisine Smart** (model MC3.0) and
**Monsieur Cuisine Compact** (MC0.5) from the manufacturer cloud (Tecpal) and
provides it as ioBroker states: state (running, paused, done …), remaining time,
temperature, speed and – when cooking a guided recipe – the current recipe step
including its text. Several appliances in one account get one folder each.

| Model           | Status                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Smart (MC3.0)   | tested by the author                                                                                                           |
| Compact (MC0.5) | **not tested by the author** – feedback welcome; guided recipes on the Compact are untested, "finished" is derived (see below) |

Appliance and manufacturer: [Monsieur Cuisine by Lidl](https://www.monsieur-cuisine.com)
(Smart: [product page](https://www.monsieur-cuisine.com/de/geraete/monsieur-cuisine-smart)).

Requirements: Node.js 22 or newer, js-controller 6.0.11 or newer, admin 7.6.20 or newer.

The adapter never controls the appliance. Besides reading the status it can only save
your own recipes to your Monsieur Cuisine account (see [Own recipes](#own-recipes)).

> **Disclaimer:** This is an unofficial project. It is not affiliated with,
> endorsed by or connected to Lidl, Tecpal or the Monsieur Cuisine brand. The
> cloud interface used here is undocumented and may change at any time.
> "Monsieur Cuisine" and "Lidl" are trademarks of their respective owners.

### Credits

The cloud protocol (login, encryption, live stream, status decoding, recipe
steps) was worked out by **MrVain74** in the Home Assistant integration
[ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine)
(MIT License, Copyright (c) 2026 MrVain74). This adapter is a TypeScript port of
that logic. Support for the Compact (MC0.5) and several appliances per account is
based on the proposal of **giuseppe-falco** in
[ha-monsieur-cuisine PR 7](https://github.com/MrVain74/ha-monsieur-cuisine/pull/7). Thank you!

### Login

The Lidl login uses a captcha and an SMS code, so it cannot (and must not) be
automated. You log in once yourself in your browser. After the login Lidl
redirects to an address only the phone app can open
(`lidl-com.monsieur-cuisine.Companion://login/prod?code=…`); browsers drop this
redirect silently. A small **bookmark helper** reads it for you.

Once:

1. Open the adapter settings and click **Open bookmark helper (once)**.
2. Drag the button **Get MC code** into your browser's bookmarks bar.

Login:

1. Click **1. Create Lidl login link**. The Lidl login page opens.
2. Log in with your Lidl account (password, SMS code). Ending up on the login
   page again afterwards is normal.
3. On the Lidl page click the bookmark **Get MC code**. It shows the redirect
   address and copies it to the clipboard ("✓ Copied"). The button
   **Copy address** copies it again if needed.
4. Paste it into **2. Paste redirect address** and click **3. Log in**.
   The address is valid for a few minutes only.

The helper only runs in your browser on the Lidl page; it repeats the login
request and reads the answer Lidl would have sent to the app. It sends nothing
anywhere else. Without the bookmark you can find the address in the browser's
developer tools (Network tab, "Preserve log", request `callback` with status
302, response header `location`).

After that the adapter keeps the session alive on its own. If this ever fails,
`info.loginRequired` becomes `true` and you repeat the login steps.

### States

Account:

| State                | Meaning                               |
| -------------------- | ------------------------------------- |
| `info.connection`    | Live stream to the cloud is connected |
| `info.loginRequired` | A new Lidl login is required          |

Per appliance below a device folder, e.g. `monsieur-cuisine.0.MC3_0_a1b2c3`
(model plus a short code derived from the device id; it never changes and does
not contain the serial number). The folder name shows the name you gave the
appliance in the app.

| State                                                         | Meaning                                                                            |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `<device>.info.online`                                        | The device reports itself online                                                   |
| `<device>.info.unreach`                                       | Inverse of `info.online` (for maintenance views)                                   |
| `<device>.info.model`, `<device>.info.name`                   | Model and name reported by the cloud                                               |
| `<device>.status.state`                                       | prepare / pause / running / done / stop / …                                        |
| `<device>.status.running`                                     | Device is cooking right now                                                        |
| `<device>.status.finished`                                    | Becomes `true` when the device reports _done_, `false` on the next start           |
| `<device>.status.stepFinished`                                | A recipe step is finished                                                          |
| `<device>.status.mode`                                        | Operating mode (incl. `clean` for the cleaning program)                            |
| `<device>.status.targetTemperature`                           | Target temperature in °C                                                           |
| `<device>.status.speed`, `<device>.status.direction`          | Speed and direction                                                                |
| `<device>.status.remainingTime`, `.elapsedTime`, `.totalTime` | Times in seconds                                                                   |
| `<device>.status.remainingTimeText`                           | Remaining time as mm:ss                                                            |
| `<device>.status.preheat`, `.scaleActive`, `.turbo`           | Flags                                                                              |
| `<device>.status.lastUpdate`                                  | Time of the last message                                                           |
| `<device>.recipe.*`                                           | Recipe id, name, image, serving size, step number, total steps, step text and name |

The device does **not** report the actual temperature, weight, lid state or
error codes (Smart).

**Compact:** it does not report "done". When it switches from running back to
prepare and the countdown was at most 15 s from zero, `finished` becomes `true`;
otherwise it is treated as stopped. What the Compact reports when stopped by hand
is not confirmed yet – feedback welcome.

### Own recipes

The adapter can create your own recipes in your Monsieur Cuisine account, with machine
settings per step (manual cooking with time, temperature, speed and reverse rotation, or
the scale). Send the recipe from a script:

```js
sendTo('monsieur-cuisine.0', 'createRecipe', { recipe: {/* see examples/kirschragout.json */} }, res =>
    log(res.result),
);
```

Commands: `previewRecipe` (readable check, uploads nothing), `createRecipe` (new draft, or
update with `recipeId`), `listRecipes`, `getRecipe` (`{ id, own }`).

New recipes are saved as **draft**. To see a recipe on the appliance, open it once on
[monsieur-cuisine.com](https://www.monsieur-cuisine.com) → My recipes, add a picture and a
category and save it as **private**. Later updates through the adapter keep picture,
category and status. Write format adopted from
[ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine).

### Help to support your model

The Smart (MC3.0) and – untested – the Compact (MC0.5) are decoded so far. Owners of other models can help
without any technical knowledge: in the adapter settings click **Start diagnosis**, do the
step shown on the appliance (water only, about 10 minutes) and click **Step done – next**
after each step. At the end **Download diagnosis** opens a page to save the file and to
report it on GitHub. The file contains only cooking values: user id, device id, serial
number, device name and tokens are removed. The adapter never sends anything on its own.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.3 (2026-12-07)

- (Christian Hofmann) fix: after an update new and changed states (e.g. `info.unreach`) are created at adapter start, not only when the appliance is switched on (warning "has no existing object")
- (Christian Hofmann) fix: names of `info.*` get the new languages in existing installations too
- (Christian Hofmann) fix: warning "setTimeout called, but adapter is shutting down" when stopping the adapter

### 0.2.2 (2026-12-07)

- (Christian Hofmann) the bookmark is now called **"Get MC code"** (an existing bookmark keeps working); the bookmark helper page is English first
- (Christian Hofmann) log messages are English only; `info.unreach` added (role `indicator.maintenance.unreach`), `info.online` now has role `indicator`; `debug.lastFrame` is of type string
- (Christian Hofmann) old states are only removed when no history or other custom settings are configured on them
- (Christian Hofmann) diagnosis page works for every instance, not only `.0`
- (Christian Hofmann) names of all states in 11 languages; `status.remainingTime` has role `value.timer`, `status.totalTime` has role `value`
- (Christian Hofmann) reconnects to the cloud wait longer (5, 10, 20 s …) when connections last less than a minute
- (Christian Hofmann) diagnosis files are now called `mc-diagnosis-…json` in the folder `diagnosis`
- (Christian Hofmann) new adapter icon
- (Christian Hofmann) admin 7.6.20 or newer required; releases are built with Node.js 24

### 0.2.1 (2026-12-07)

- (Christian Hofmann) all timers run through the adapter (cleared on unload), waits use `adapter.delay()`
- (Christian Hofmann) admin 7.6.17 or newer required, tests also with Node.js 26, CI and Dependabot updated for the ioBroker repository checker, releases are published by GitHub Actions (trusted publishing)
- (Christian Hofmann) fix: at adapter start the values of the last run (e.g. state "running", remaining time) stayed until the appliance sent something; they are now reset and `info.online` is false until the first message (#8)

### 0.2.0 (2026-12-06)

- (Christian Hofmann) **Breaking – changed states:** every appliance now has its own folder, e.g. `monsieur-cuisine.0.MC3_0_a1b2c3`. Old → new: `status.*` → `<device>.status.*`, `recipe.*` → `<device>.recipe.*`, `device.online/model/name` → `<device>.info.online/model/name`. The names below `status` and `recipe` are unchanged. `info.connection`, `info.loginRequired` and `debug.lastFrame` stay where they are. The old folders `device`, `status` and `recipe` are removed automatically. **Please adjust scripts, Blockly and visualisations.**
- (Christian Hofmann) **Bookmark helper:** new button "Copy address". Drag the bookmark from the adapter settings into the bookmarks bar **again** (replace the old one) to get it.
- (Christian Hofmann) Monsieur Cuisine Compact (MC0.5): live status (not tested by the author, based on ha-monsieur-cuisine PR 7 by giuseppe-falco)
- (Christian Hofmann) several appliances per account
- (Christian Hofmann) fix: `status.elapsedTime` showed the remaining time during a countdown
- (Christian Hofmann) fix: a late "running" message right after "done" could set the state back to running (`finished` false). Older messages are now dropped (device time in the message), messages are processed strictly in order, and when the appliance goes offline `state` and `remainingTime` are reset as well (covered by tests, not yet verified with a running appliance)
- (Christian Hofmann) the device name shows the model ("Monsieur Cuisine Smart") instead of the factory name with the serial number

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Christian Hofmann <nextgen.ai.advisory@gmail.com>

Parts of this software are ported from [ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine),
Copyright (c) 2026 MrVain74, MIT License. Compact (MC0.5) and multi-device support based on a
contribution by giuseppe-falco ([PR 7](https://github.com/MrVain74/ha-monsieur-cuisine/pull/7)), MIT License.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.