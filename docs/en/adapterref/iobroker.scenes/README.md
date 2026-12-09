![Logo](admin/scenes.png)
# ioBroker scenes adapter

![Number of Installations](http://iobroker.live/badges/scenes-installed.svg)
![Number of Installations](http://iobroker.live/badges/scenes-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.scenes.svg)](https://www.npmjs.com/package/iobroker.scenes)

![Test and Release](https://github.com/ioBroker/ioBroker.scenes/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/scenes/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.scenes.svg)](https://www.npmjs.com/package/iobroker.scenes)

_scenes Adapter_ can create scenes and execute them in ioBroker environment.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

This adapter can create three types of scenes: 
- **scenes**
- **groups**
- **virtual groups**

## Scenes
**Scenes** will be created if setting "set on false" are not used. 
Every scene can be configured individually, so you can have **scenes** and **groups** in one instance of adapter.
The **scene** is just a list of states id and values, that these states must have by activation of the scene. E.g., we have created on the scene `scene.allLightInBath`:

```
  scene.allLightInBath
  |- hm-rpc.0.BOTTOM_LIGHT.STATE  - true
  +- hm-rpc.0.TOP_LIGHT.STATE     - true
```

To activate the scene, we must set `scene.allLightInBath` to true (e.g., over a script or vis). Then both states will be set to desired values, to `true`. 
The value of `scene.allLightInBath` will be `true` too. If we manually switch to the top light, the value of the `scene.allLightInBath` will go to `false`.
And again to `true` if we will manually switch the light on.

Let's add to the **scene** the fan:

```
  scene.allLightInBath
  |- hm-rpc.0.BOTTOM_LIGHT.STATE  - true
  |- hm-rpc.0.TOP_LIGHT.STATE     - true
  |- hm-rpc.0.FAN.STATE          - true
  |- hm-rpc.0.FAN.STATE          - false (delay 60000ms)
```

In this case, the fan will be switched on ba activation of the **scene** and will be switched off in one minute. 
After the fan will be switched off the value of `scene.allLightInBath` will go to `false`, because not all states are equal to desired values. 
States with delay are not participated in calculations.

You can test the scene with a "play" button.
Additionally, you can link this **scene** direct with other scene ID. E.g., if you have a sensor on the door, you can select it as a trigger:

```
  trigger
    id:        hm-rpc.0.DOOR_SENSOR.STATE
    condition: ==
    value:     true
```

And every time you open the door in the bath, all lights with fan will be switched on.

## Groups
**Groups** are like virtual channels. You can create with the help of **groups** virtual device from several actuators and control them together, like one device.
Let's modify our sample with the bath's lights.  

```
  scene.allLightInBath             "set on true"    "set on false" 
  |- hm-rpc.0.BOTTOM_LIGHT.STATE  - true             false
  +- hm-rpc.0.TOP_LIGHT.STATE     - true             false
```

If you link this **group** with the door sensor like:

```
  trigger on true
    id:        hm-rpc.0.DOOR_SENSOR.STATE
    condition: ==
    value:     true

  trigger on false
    id:        hm-rpc.0.DOOR_SENSOR.STATE
    condition: ==
    value:     false
```

Every time you open the door, all lights in a bath will be switched on. The value of the `scene.allLightInBath` will go to **true**.
If you close the door, the lights will be switched off, and the value of `scene.allLightInBath` will go to **false**. 

It is useless, but it is good as an example.

If you manually switch on one light, the value of the `scene.allLightInBath` will go to **uncertain**.

Delays can be used in the **group** too, but the states with delay are not participated in calculations of the current value of **group**.

With the option "Reverse order on FALSE" (visible only if "Set value if false" is enabled), the members are switched off in the reverse order: the delays are mirrored, so the member with the largest delay is set first and the members without a delay are set last, with the same gaps between them.
E.g., members with the delays 0, 1500, 3000 and 5500 ms are set on FALSE after 5500, 4000, 2500 and 0 ms.

With the option "Toggle TRUE/FALSE" of the trigger for TRUE, every trigger switches the **group** to the opposite value: to **true** if it is **false** or **uncertain**, otherwise to **false**.
So one button that sends only one value (e.g. `1`) can switch the lights on and off. Do not use the same condition in the trigger for FALSE, or the group goes to **true** and directly back to **false**.

## Tolerance
For number states, a member can have a tolerance (an absolute value, not percent): the member has its desired value if the actual value differs from the setpoint by at most the tolerance.
The direction of the tolerance can be selected in front of the field:
- `±` (default) - above and below the setpoint
- `↑` - only above the setpoint, e.g. setpoint 80 with tolerance 20 accepts 80…100
- `↓` - only below the setpoint, e.g. setpoint 50 with tolerance 30 accepts 20…50

The tolerance is used for the value of the scene and for the option "Do not overwrite state if it has the required value".
E.g., a scene "Darken" sets a blind to 80 %, tolerance 20 only above, with "Do not overwrite": a blind at 100 % stays where it is, a blind at 50 % goes to 80 %.

## Virtual groups
**Virtual groups** are like virtual channels and like groups, but can have any kind of values: numbers, strings, and so on. 
You can create a virtual group to control all shutters in the living room. 
By writing 40% into a virtual group, all shutters will be set to 40%.

Additionally, you can define the behavior for which value should be taken for the group if not all states of the group have the same value.

You can provide the following aggregations (available only in advanced mode):
- `uncertain` - (default) - the value of the group will have text `uncertain`.
- `any` - first non-zero value of all states in a group.
- `min` - minimal value of all states in a group.
- `max` - maximal value of all states in a group.
- `avg` - average value of all states in a group.

## Members from categories (rooms and functions)
Instead of single states, you can add all devices of a room and/or a function as one member of a scene.
The list of devices is calculated at the start of the adapter, so new devices in this room or function are taken automatically.

With the "Name filter (RegEx)" you can take only some devices of the category. 
The filter is a case-insensitive regular expression, that is checked against the ID and the names (in all languages) of the devices.
E.g., the filter `left` takes from the room "Kitchen" only the bulbs `CL left 01` ... `CL left 05`, and the filter `^CL (left|right) 0[1-3]$` only the first three bulbs of both lamps.

## Save actual states as a scene
To save actual states in some scene, you can send a message to the adapter:
```js
sendTo(
    'scenes.0', 
    'save', 
    {sceneId: 
        'scene.0.SCENE_ID', // scene ID 
        isForTrue: true     // true if actual values must be saved for `true` state and `false` if for false 
    }, 
    result => result.err && console.error(result.error) // optional
);
```
The adapter will read all actual values for IDs defined in this scene and save it as configured ones.
## Disable or enable a scene via a message
To disable or enable some scene, you can send a message to the adapter:
```js
// enable
sendTo(
    'scenes.0', 
    'enable', 
    'scene.0.SCENE_ID', 
    result => result.err && console.error(result.error) // optional
);
// disable
sendTo(
    'scenes.0', 
    'disable', 
    'scene.0.SCENE_ID', 
    result => result.err && console.error(result.error) // optional
);
// or
sendTo(
    'scenes.0', 
    'disable', // 'enable' to enable
    {sceneId: 'scene.0.SCENE_ID'}, 
    result => result.err && console.error(result.error) // optional
);
```

## Stop a running scene
If a scene has members with a delay or a burst interval, it runs for some time. To stop it, write `stop` into the scene state (e.g., from vis or a script):
```js
setState('scene.0.SCENE_ID', 'stop');
```
or send a message to the adapter:
```js
sendTo(
    'scenes.0', 
    'stop', 
    'scene.0.SCENE_ID', 
    result => result.error ? console.error(result.error) : console.log(result.result) // optional
);
```
All delayed commands of this scene, which are not yet executed, will be cancelled. The values, that were already written, stay unchanged and the scene keeps its value.
Virtual groups are not stopped by writing `stop`, they forward this value to their members as usual.

## Messages for scripts and AI agents
The message `help` returns a description of the adapter, its messages and how to activate scenes, written for AI agents (e.g., pi-agent) and script authors.
The answer `{help, commands}` also lists all commands, each with `write: true` if it changes something:
```js
sendTo('scenes.0', 'help', {}, result => console.log(result.help));
```

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 5.6.0 (2026-12-05)
* (@GermanBluefox) The option "Do not overwrite state if it has the required value" uses the tolerance of the member now, like the value of the scene (#334)
* (@GermanBluefox) Added the direction of the tolerance: above and below (default), only above or only below the setpoint (#334)
* (@GermanBluefox) Added the option "Toggle TRUE/FALSE" for the trigger of TRUE: every trigger switches the scene to the opposite value, e.g. for a button that sends only one value (#388)

### 5.5.0 (2026-12-05)
* (@GermanBluefox) Added the option to reverse the order and the delays of the members, when the scene is set to FALSE (#446)
* (@lizardking) A failed write to a scene member (e.g. an alias without a target) is logged as a warning and does not crash the adapter anymore (#387)
* (@GermanBluefox) Updated packages (`@iobroker/testing` 6.3.4, `@iobroker/legacy-testing` 4.0.2, `@iobroker/type-detector` 6.2.0, MUI 9.6, vite 8.4, `@iobroker/web-components` 0.8 in the web component)
* (@GermanBluefox) Dependabot also watches `src-webcomponents`

### 5.4.0 (2026-11-19)
* (@GermanBluefox) Added the message "help": a description of all messages and of the scene states for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 5.3.0 (2026-11-09)
* (@GermanBluefox) Added the web component `iob-scenes-scene` - the devices widget "Scene Button" for Aura and other hosts (`common.webComponents`); the name and the description of the devices widget are translated into all languages now
* (copilot) Adapter requires node.js >= 22.19.0 now

### 5.2.0 (2026-10-24)
* (reloxx13) Recognize uppercase and mixed-case boolean scene commands, so nested scenes receive FALSE correctly (#475)
* (@GermanBluefox) The state of a scene, that controls other scenes with "TRUE"/"FALSE", is now detected correctly and is not "uncertain" anymore (#475)
* (@GermanBluefox) Scenes as members of another scene now get the TRUE/FALSE selector, so the desired values are stored as booleans (#475)
* (@GermanBluefox) A scene, whose members match TRUE and FALSE at the same time, does not jump from FALSE to TRUE anymore (#267)
* (@GermanBluefox) The search in the scene list is now case-insensitive (#364)
* (@GermanBluefox) Updated "@iobroker/testing" to 6.3.1 and removed the direct "mocha" dependency
* (@GermanBluefox) A running scene can be stopped by writing "stop" into the scene state or with the message "stop". All delayed commands of the scene are cancelled (#42)
* (@GermanBluefox) Added the name filter (regular expression) for members from categories, e.g., to take only some lamps of a room (#457)

## License
The MIT License (MIT)

Copyright (c) 2015-2026, Bluefox (dogafox@gmail.com)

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