---
title: Recipes
lastChanged: 05.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/logic/recipes.md
hash: MOfLFbMomb5En3XRbblpBAlf965xxmVZWeJdAjfn67w=
---
# Recipes: ready-made automations

Light on motion, heating turned down when a window is open, a message when the washing machine is finished: almost everyone needs automations like these. A **recipe** is such an automation, already written, but without fixed object IDs. When you create one, you select your own devices, and the script editor of the [javascript adapter](/adapters/javascript) turns this into a finished script. No programming is required.

!> Recipes are available from **javascript 10.6.1**, and recipes in JavaScript and TypeScript from **10.7.0**. Older versions hide the recipes they cannot run. As long as these versions are not yet in the `stable`, change the repository to `latest` in the [system settings](/docs/admin/settings.md) and update the javascript adapter.

## What a recipe is

A recipe consists of an automation with placeholders and a list of inputs: which devices, which times, which thresholds. When you create the recipe, the editor inserts the selected devices and values into the placeholders.

A recipe can be written in [Blockly](/docs/logic/blockly.md), [JavaScript](/docs/logic/javascript.md) or [TypeScript](/docs/logic/typescript.md). The result is a regular script in the same language, in the **Recipes** folder (`script.js.Rezepte.*`). It can be viewed, changed, renamed and moved like any other script. There is no separate runtime: the javascript adapter runs it just like all other scripts.

The recipes come from the [ioBroker.recipes](https://github.com/ioBroker/ioBroker.recipes) catalog on GitHub. Next to each recipe in the list, you can see the language it is written in. So far, the recipes in the catalog are written in Blockly, apart from a first example in TypeScript. For a Blockly recipe, you can also see the JavaScript generated from the blocks before you create it.

## Using a recipe

You start as with any new script, with the **Plus** button in the script editor. Above the tiles for Rules, Blockly, JavaScript and TypeScript is the line _Or start with a ready-made automation and choose your own devices_, and to its right the button **View recipes**.

<img src="media/rezepte_neu.webp" width="900" alt="Der Dialog für ein neues Skript mit der Schaltfläche Rezepte ansehen" />

### 1. Choose a recipe

On the left is the list of recipes with a search field and tags such as _light_, _window_ or _energy_. On the right, for the selected recipe, you see the description, the inputs you will need right away, and a preview of the blocks or, for a recipe in JavaScript or TypeScript, of the code.

<img src="media/rezepte_waehlen.webp" width="900" alt="Die Liste der Rezepte mit Beschreibung und Vorschau" />

When you create a recipe in JavaScript or TypeScript, the preview still shows the name of the input where your own device will be later.

<img src="media/rezepte_code.webp" width="900" alt="Ein Rezept in TypeScript mit dem Code in der Vorschau" />

### 2. Assign devices

For a device input, the list only offers matching devices, sorted by room. They are recognized by the roles of their states, just as in the other device lists in ioBroker. For the recipe _Light on motion_, the lamps list therefore only shows lamps and dimmers, and the motion sensor list only shows motion sensors. Each device is shown with its type next to it.

<img src="media/rezepte_geraete.webp" width="900" alt="Zuordnung der Geräte, nach Räumen sortiert und mit Gerätetyp" />

Some inputs are not a device but a single state, such as the power of a washing machine. For these, the object selection dialog opens, already filtered by matching role and type. Times, thresholds and texts come with default values that you can accept or change. At the bottom left, you can see what is still missing before you can continue.

?> For the matching devices to appear, their states need meaningful [roles](/docs/basics/roles.md). The sorting by room comes from the [categories](/docs/basics/enums.md).

### 3. Check and create

The last step shows the script with the selected devices: for Blockly, the finished blocks, and below them, expandable, the generated JavaScript; for JavaScript and TypeScript, the finished code. **Create** saves the script in the `Rezepte` folder and, if you wish, starts it immediately.

<img src="media/rezepte_pruefen.webp" width="900" alt="Vorschau der fertigen Blöcke vor dem Anlegen" />

The recipe takes the type of device into account: a dimmer gets, for example, a brightness of 100 percent, and a switchable lamp gets _true_.

### The finished script

The script looks like any other script of its language. A note above it shows which recipe and which version it comes from.

<img src="media/rezepte_skript.webp" width="900" alt="Ein aus einem Rezept angelegtes Blockly-Skript mit Hinweis auf das Rezept" />

In the script's object, the editor keeps track of where it came from under `common.recipe`: the name and version of the recipe, the IDs of the selected devices, the values that were set, and a checksum (SHA-256) of the generated code. For Blockly, the checksum is of the JavaScript generated from the blocks; for JavaScript and TypeScript, it is of the entire script. Later, the checksum lets the editor detect whether the script has been changed by hand.

## Updates

If the catalog has a newer version of a recipe, a note with the **Update** button appears above the script.

<img src="media/rezepte_update_hinweis.webp" width="900" alt="Hinweis auf eine neuere Version des Rezepts über dem Skript" />

The update regenerates the script with the saved settings. The devices therefore do not have to be selected again; only inputs that the new version additionally needs are asked for. Before saving, a comparison shows what changes.

<img src="media/rezepte_update.webp" width="900" alt="Vergleich vor dem Update mit Warnung vor verlorenen eigenen Änderungen" />

!> If the script was changed by hand after it was created, those changes are lost during the update. The dialog warns about this. If you want to keep your changes, choose **Detach** instead: the script then stays as it is, but no longer receives updates from the catalog.

## What the catalog contains

So far, the catalog contains these recipes; the first eight are in Blockly:

| Recipe                                | What it does                                                                                                                                                                                                                                                                       |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Light on motion                       | Switches lamps on when motion is detected and off again after a waiting time without motion, optionally only in darkness. Only what the recipe itself switched on is switched off.                                                                                                 |
| Stairwell light                       | A push button switches the lamps on for a set time; pressing it again restarts the time.                                                                                                                                                                                           |
| Roller shutters by sun                | Opens in the morning with the sun, but not before a set time, and closes in the evening at sunset.                                                                                                                                                                                 |
| Heating reduced when a window is open | Lowers the target temperature when a window or door has been open for too long, and then restores the previous temperature.                                                                                                                                                        |
| Window open too long                  | Reports every window and door that has been open longer than the set time. A tilted window counts as open.                                                                                                                                                                         |
| Washing machine is finished           | Notifies when the performance stays below a threshold for a while after washing.                                                                                                                                                                                                   |
| Switch on with PV surplus             | Switches a socket on when the photovoltaic system feeds in enough power, and off again when the surplus is missing. It only switches off what it has switched on itself, and notices when someone turns the socket off by hand.                                                    |
| Water detector                        | Warns about water and, if desired, switches off sockets, for example of a washing machine or pump.                                                                                                                                                                                 |
| Average temperature                   | It writes the average of several temperature sensors to a state, for example under `0_userdata.0`, whenever one of them changes. Thermostats count with their measured temperature; sensors without a value are not counted. Written in TypeScript, it requires javascript 10.7.0. |

Messages write the recipes to the log and, if a state is specified, also there, for example to `telegram.0.communicate.response`. This way the message goes straight to the phone.

## Share your own automation as a recipe

A Blockly, JavaScript or TypeScript script can be exported as a recipe. For this there is the **Export as recipe** icon in the script's toolbar.

<img src="media/rezepte_export.webp" width="900" alt="Der Dialog Als Rezept exportieren" />

The dialog lists all states that the script uses. For each one it is decided whether it becomes an input. If a state belongs to a recognized device, the dialog suggests the device with its type, otherwise it becomes a simple state input. In addition there are title and description in English and German, and your own GitHub username. **Download** saves the recipe as a JSON file.

For JavaScript and TypeScript, the export searches for IDs in text in quotation marks (`'...'` or `"..."`), not in comments. A selected ID is replaced by a placeholder, including its quotation marks. When the recipe is created, each placeholder in the code becomes a complete value again: an ID becomes a text with quotation marks (`"hm-rpc.0.ABC.1.STATE"`), a number becomes a number, a switch becomes `true` or `false`. Such a recipe consists of two files, which are downloaded individually: `<id>.json` with texts and inputs, and `<id>.js` or `<id>.ts` with the code.

<img src="media/rezepte_export_code.webp" width="900" alt="Ein TypeScript-Skript als Rezept exportieren, mit zwei Dateien zum Herunterladen" />

Therefore, anyone who adjusts the code by hand afterwards should write a placeholder without quotation marks:

```js
const motion = {{motion.ACTUAL}};   // wird zu: const motion = "hm-rpc.0.ABC.1.STATE";
const delay = {{delay}} * 1000;     // wird zu: const delay = 120 * 1000;
```

`'{{motion.ACTUAL}}'` or a placeholder inside a template string would produce text with quotation marks in it, which the catalog check rejects. The [README of the catalog](https://github.com/ioBroker/ioBroker.recipes#platzhalter) describes all placeholders.

The recipe gets into the catalog via a pull request with this file; for JavaScript and TypeScript, with both files. How this works is described in the [CONTRIBUTING.md of the catalog](https://github.com/ioBroker/ioBroker.recipes/blob/main/CONTRIBUTING.md#deutsch). A GitHub account is required for this. The recipes in the catalog are under the MIT license.

For a recipe to also work for others, a few rules apply:

- Every object ID comes from an input; none is fixed in the script.
- Started timers are stopped again or replaced so that they do not accumulate.
- The script depends neither on states that it creates itself nor on other scripts.
- Texts that the user sees come from a text input so that they can be translated.
- Values are read with _Take state value_, not with _Value of object ID_. The latter fails if the javascript instance does not subscribe to all states at startup. In code this corresponds to `await getStateAsync(id)` or `getState(id, callback)`, not `getState(id).val`.
- In a Blockly recipe, blocks with free code, i.e. `exec` and functions with their own JavaScript, are not allowed. Anyone who needs code writes the recipe in JavaScript or TypeScript.

The catalog checks much of this automatically after the pull request is opened, and for JavaScript and TypeScript also the syntax of the completed code. It does not check the types of a TypeScript recipe; that only becomes visible in the test in ioBroker.
A maintainer reviews the rest: whether the recipe works with all permitted device types, whether it only does what the description says, whether it contains no endless loops or accumulating timers, and whether it is general enough for everyone. The pull request should state which devices were used for testing.

JavaScript and TypeScript may use every function of the script API; none is forbidden. Therefore the maintainer reads the code: it must be readable, i.e. not minified and not loaded or assembled only at runtime. Commands with `exec`, file access and requests to other servers belong in it only if the description says why.

Anyone who improves an existing recipe increases its version. Everyone who uses it is then offered the update as described above.

## Good to know

- **Catalog:** The address is in the settings of the javascript instance under **Recipe catalog**. Empty means the official catalog. The address of another catalog can also be entered here.
- **Without internet:** The adapter keeps the catalog in memory for one hour and saves the last loaded version. If the catalog cannot be reached, the editor shows this version.
- **Versions:** Recipes that require a newer version of the javascript adapter are hidden. Before 10.7.0, this applies to all recipes in JavaScript and TypeScript.

The detailed description is in the adapter's documentation: [Recipes: ready-made automations](https://github.com/ioBroker/ioBroker.javascript/blob/master/docs/de/recipes.md).