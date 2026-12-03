---
chapters: {"pages":{"de/adapterref/iobroker.statechart/README.md":{"title":{"de":"ioBroker.statechart"},"content":"de/adapterref/iobroker.statechart/README.md"},"de/adapterref/iobroker.statechart/reference.md":{"title":{"de":"ioBroker.statechart: Referenz"},"content":"de/adapterref/iobroker.statechart/reference.md"},"de/adapterref/iobroker.statechart/development.md":{"title":{"de":"ioBroker.statechart: Entwicklung"},"content":"de/adapterref/iobroker.statechart/development.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.statechart/reference.md
title: ioBroker.statechart: Reference
hash: RQ40ME1NEhxRwwbsl/Fq35JCggTl088Ql3mXHNggH/4=
---
# ioBroker.statechart: Reference

[Overview](/#/adapters/statechart) | [English](https://github.com/IggePop/ioBroker.statechart/blob/main/docs/en/reference.md)

## The editor

On the left is the list of charts, in the middle the chart, and on the right the tabs **Properties**, **Variables** and **History**. Both side columns can be resized by dragging their edge (double-click: default width) and collapsed with the arrow on their edge, for more space for the chart. A double-click on a state or transition expands the right column again. The browser remembers the widths and which columns are collapsed.

The toolbar above the chart is grouped by task. The tooltip of each icon shows its name and keyboard shortcut:

| group          | Icons                                                                                                                                                                                                                                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Save           | **Save** (Ctrl+S, also while typing in a field; blue when there are unsaved changes)                                                                                                                                                                                                                                                                         |
| History        | **Undo** (Ctrl+Z), **Redo** (Ctrl+Y)                                                                                                                                                                                                                                                                                                                         |
| Clipboard      | **Cut** (Ctrl+X), **Copy** (Ctrl+C), **Paste** (Ctrl+V), also between charts, and **Delete** (Del; a parent state with its substates, Ctrl+Z restores them)                                                                                                                                                                                                  |
| Add            | **Add state**, **Add function**, **Add note**, in the color of the element they create                                                                                                                                                                                                                                                                       |
| Arrange        | **Align** selected elements or give them the same **width** or **height** as the first selected element (menu; after a selection with the frame, like the largest one), **Snap to grid** on and off, **View** (menu: show grid, i.e. the dots in the background, minimap and zoom buttons), **Show all** (zooms and pans so that the whole chart is visible) |
| Output (right) | **Show code**, **Export chart** (JSON), **Export as image** (PNG), see [Import and export](#import-und-export)                                                                                                                                                                                                                                               |
| Run (right)    | **Stop** or **start** the chart (as in the list of charts), **live values** on and off, start and stop the **simulation**, see [Watching a running chart](#ein-laufendes-chart-beobachten) and [Simulation](#simulation)                                                                                                                                     |

With **Snap to grid**, states, function blocks and notes snap to the points of the background. The browser remembers this setting, as well as that of the **View** menu.

## Labeling transitions

```
event[bedingung]{aktion}
```

All parts are optional and may span multiple lines.

| Part                | Meaning                                                                  | Example                      |
| ------------------- | ------------------------------------------------------------------------ | ---------------------------- |
| `event`             | Name of an input: the transition is only checked when this input changes | `motion`                     |
| `after(n, einheit)` | Instead of an event: a time expression, see below                        | `after(30, sec)`             |
| `[bedingung]`       | JavaScript expression: the transition is only taken if it is true        | `[temp > 21 && !fenster]`    |
| `{aktion}`          | JavaScript: executed when the transition is taken                        | `{zaehler++; licht = true;}` |

Example: `motion[motion && brightness < 50]{light = true;}` is checked when the input `motion` changes, and taken when a movement is detected and the variable `brightness` is below 50. Then it switches the output `light` on.

Without an event, a transition is checked on every change of any input. If a state has several outgoing transitions, they are checked in the order of their **priority** (shown on the arrow).

**Branches** (if / else if / else) arise from several transitions from the same state with the same event and different conditions. The first one by priority whose condition holds is taken. The last one without a condition is the "else":

```
motion[temp > 25]   → Kühlen   Priorität 1
motion[temp < 18]   → Heizen   Priorität 2
motion              → Lüften   Priorität 3, „sonst“
```

In Stateflow, such branches are often drawn with a connective junction, a branching point on an arrow. The chart behaves the same way, except that the event is on each transition. Connective junctions are not supported, see [Limitations](#einschränkungen).

### Time logic

Instead of an event, a transition can have a time expression, as in Stateflow. The time is measured from entering the source state, in the units `msec`, `sec` and `min`:

| Expression                     | Valid                                                                                                           | Example                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `after(n, einheit)`            | from _n_ units on. A timer wakes the chart, after which the condition is checked again on every further wake-up | `after(30, sec)[!motion]`    |
| `before(n, einheit)`           | during the first _n_ units, without a timer                                                                     | `before(5, sec)[taster]`     |
| `at(n, einheit)`               | exactly once: when woken by its timer after _n_ units, not later                                                | `at(10, min)`                |
| `every(n, einheit)`            | every _n_ units, when woken by its timer                                                                        | `every(15, min){zaehler++;}` |
| `after(n, einheit, bedingung)` | as soon as the condition has been continuously true for _n_ units. A timer wakes the chart exactly then         | `after(5, min, !motion)`     |
| `at("ereignis", minuten)`      | every day at an astro event, optionally shifted by minutes (negative: earlier), when woken by its timer         | `at("sunset", -30)`          |
| `at("HH:mm")`                  | every day at this time                                                                                          | `at("22:30")[!fenster]`      |

The same operators can count wake-ups by an input instead of time: `after(3, taster)` applies at the third and every further wake-up by `taster` since entering the state, `at(3, taster)` only at the third, `every(2, taster)` at every second, and `before(3, taster)` at the first two. These transitions are only checked when woken by this input. The wake-up that entered the state does not count.

`at("sunset")` and `at("22:30")` are not measured from the moment the state is entered: as long as the state is active, they apply once a day at that time. Astro events: `sunrise`, `sunriseEnd`, `goldenHourEnd`, `solarNoon`,
`goldenHour`, `sunsetStart`, `sunset`, `dusk`, `nauticalDusk`, `night`, `nadir`, `nightEnd`, `nauticalDawn`, `dawn`,
calculated for the location from the ioBroker system settings. If an event does not occur on a day (polar regions), the transition does not apply on that day.

The condition of `after(n, einheit, bedingung)` is checked on every wake-up. It should therefore depend on inputs and variables, not on functions such as `isTimeBetween()` that change without a wake-up. In conditions and actions, `elapsed(einheit)` and `duration(bedingung, einheit)` return the times as a number (see helper functions).
The counters and the times of `after(n, einheit, bedingung)` continue running after the adapter restarts.

## Where a variable is used

If you expand a variable in the **Variables** tab, **Used in** (one click expands it) shows the states, transitions and function blocks that use it, with the location (e.g. `entry`, condition, action) and whether the variable is read or written there. Clicking an entry selects the element and moves the view there. Only real uses count: not the name in a text or comment, and not a local variable of the same name that is declared in the code.

## When inputs wake up the chart

Each input has three settings in the **Variables** tab under **Wake-up options** (one click expands them; the button shows "angepasst" if one of them deviates from the default):

| Attitude               | Values                                                                                                | Default      |
| ---------------------- | ----------------------------------------------------------------------------------------------------- | ------------ |
| **Wake up on**         | every update / only on value change                                                                   | every update |
| **Acknowledged (ack)** | any / only acknowledged values (`ack=true`) / only commands (`ack=false`)                             | any          |
| **Debounce (ms)**      | the chart is only woken when the input has not received an update for this long, using the last value | 0 (off)      |

Updates that are filtered out due to ack do not change the variable. It then contains, for example, only acknowledged values.

## Actions

Actions and conditions are JavaScript. All variables of the chart are directly available by their name, along with `Math`, `Date`, `JSON`, etc., as well as `log("Text")` for writing to the ioBroker log.

| Action   | Executed                                                                                                    |
| -------- | ----------------------------------------------------------------------------------------------------------- |
| `entry`  | when entering the state                                                                                     |
| `during` | on every wake-up of the chart, as long as the state is active and none of its outgoing transitions is taken |
| `exit`   | when leaving the state                                                                                      |

## Nested states

Drop a state onto another to make it a **substate**, and drag it out again to undo this. While dragging, the state that it would be moved into is highlighted. Each level has its own start state (dot with arrow).

- When entering a superstate, its start substate is also entered (or the substate that the transition points to). When leaving, the active substate is left first.
- On every wake-up, each active state is processed in this order, starting with the outermost:
  1. Transitions that leave the state, 2. its `during` action, 3. its **internal transitions**,
  2. its active substate. The transitions of a superstate thus take precedence over those of its substates.
- A transition from a state to one of its own substates is an **internal transition** (dot at the start): the state remains active, only its active substate is left; its own `entry`/`exit` do not run. With the option **Leave and re-enter parent state**, it is instead left and re-entered.

### History junction

With the option **Return to the most recently active substate (history)** of a state with substates, upon entering it returns to the substate that was active when it was last left, instead of its start state. As in Stateflow, the state shows a circle with an **H**. Example: a state „Auto“ with the substates „Eco“ and „Komfort“, and a state „Manuell“. After „Manuell“, the chart returns to „Komfort“ if that was active before.

- The start state only applies when the state is entered for the first time and after a start without a saved state (e.g. after `reset` or a changed chart).
- It applies to all transitions that end at the state, including its self-transitions and those from its substates. A transition to one of its substates enters that substate as usual.
- Only the direct substate is remembered (shallow history): its own substates start in their start state, unless it has a history junction itself.
- The history is preserved when the adapter restarts, as are the active states.

## Parallel states

With the option **Substates are parallel (AND)** of a state, all its substates are active at the same time instead of exactly one, e.g. "Heating" and "Window" in a state "At home". The option **Top-level states are parallel (AND)** of the chart does the same for the top level. As in Stateflow, parallel states have a dashed frame and show their position in the execution order at the top right. They have no start state.

- When entering the parent state, all parallel states are entered (each with its start substate), in their execution order. When leaving, they are exited in reverse order.
- On every wake-up, after the parent state (its transitions and its `during`-action), each parallel state is processed in its execution order, see above. A transition in one of them does not stop the others, so each can take a transition in the same wake-up. A transition that leaves the parent state ends the processing of the remaining ones.
- The execution order is set in the properties of the parallel states: smaller numbers first, states without a number after the others.
- Transitions between parallel states or between their substates are not possible, since both are active anyway.
- `activeState` contains all active states, separated by commas, e.g. `Zuhause.Heizung.An, Zuhause.Fenster.Zu`.

## Helper functions

In conditions, actions and function blocks:

| function                             | Purpose                                                                                                                                                                                                                                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `log(text, stufe)`                   | writes to the ioBroker log, level `"debug"`, `"info"` (default), `"warn"` or `"error"`                                                                                                                                                                                                   |
| `setState(id, wert, ack)`            | writes any state, `ack` defaults to `false`                                                                                                                                                                                                                                              |
| `setStateDelayed(id, wert, ms, ack)` | writes with a delay, the write is discarded when the chart is stopped                                                                                                                                                                                                                    |
| `sendTo(instanz, befehl, nachricht)` | sends a message to an adapter, e.g. `sendTo("telegram.0", "send", { text: "Fenster offen" })`                                                                                                                                                                                            |
| `isTimeBetween("22:00", "06:00")`    | true if the current time is within the range, also across midnight                                                                                                                                                                                                                       |
| `isDaytime()`                        | true between sunrise and sunset                                                                                                                                                                                                                                                          |
| `astroTime("sunset", minuten)`       | time of an astro event today as `Date`: `sunrise`, `sunset`, `dawn`, `dusk`, `solarNoon`, ...                                                                                                                                                                                            |
| `hasChanged(variable)`               | true if the variable has changed, see below                                                                                                                                                                                                                                              |
| `hasChangedFrom(variable, wert)`     | true if the variable has changed and was `wert` before                                                                                                                                                                                                                                   |
| `hasChangedTo(variable, wert)`       | true if the variable has changed to `wert`, e.g. `hasChangedTo(taster, true)` for a rising edge                                                                                                                                                                                          |
| `getState("id")`                     | reads any ioBroker state: `{ val, ack, ts, lc }`, `null` if it does not exist, e.g. `[getState("0_userdata.0.lux").val < 50]`. The ID must be written as text: the adapter reads these states when the chart starts and keeps them up to date. Unlike inputs, they do not wake the chart |
| `elapsed(einheit)`                   | Time since entering the state (in transition conditions: of the source state), unit `sec` (default), `msec` or `min`, e.g. `[elapsed(min) > 10]`                                                                                                                                         |
| `duration(bedingung, einheit)`       | Time the condition has been continuously true, measured at wake-up, unit `sec` (default), `msec` or `min`. Does not wake the chart; for that there is `after(n, einheit, bedingung)`                                                                                                     |

`isDaytime()` and `astroTime()` use the location from the ioBroker system settings. States whose changes should wake the chart are created as inputs, `getState()` is for states that are only needed in a condition or action. Time-dependent functions do not wake the chart by themselves; they are evaluated when the chart wakes up. For a specific time, there is `at("22:30")`.

The **change detection** works as in Stateflow: it compares the value of the variable at the start of the current wake-up with its value at the start of the previous one. Inputs, outputs and local variables can be checked. An update with the same value is not a change, nor is a wake-up caused by another input or a timer. `[hasChangedTo(taster, true)]` is therefore true only once per key press. At the wake-up after the start, nothing has changed yet. If an action changes a local variable, this is only seen at the next wake-up, also in the super step. Objects and arrays are compared by their content.

## Function blocks

**Add function** creates a block for your own JavaScript. It is executed once when the chart starts. All functions and constants declared in it can be used in every condition and action of the chart:

```js
const LIMIT = 22;

function zuWarm(temp) {
    return temp > LIMIT;
}
```

Label of a transition: `[zuWarm(temperatur)]{heizung = false;}`

## Comments and notes

- **Comment:** States, transitions, function blocks and the chart itself have a **Comment** field in their properties. A speech bubble on the canvas shows that a comment exists; the comment appears as a tooltip (when hovering over it or tapping it).
- **Notes** (the **Add note** icon in the toolbar) are free text on the canvas, like sticky notes. If you drop a note over a state, it moves with that state.
- **Color:** States are light yellow. Under **Color** in their properties you can choose a different color, e.g. to highlight related states or error states. Every second level of nested states (substates, their sub-substates, and so on) is slightly darker so it stands out from its parent state. Function blocks always have a light gray background. In the dark theme, the colors are darkened.
- **Rectangular transitions:** With this option in the chart's properties, the arrows consist of horizontal and vertical lines instead of curves. States next to each other or above each other are connected by a straight line in the middle of the area where they overlap.

Comments, notes and colors have no effect on execution. They are part of the generated code and exported files, and if they change, the state is still restored after a restart.

## Disabling states and transitions

The **Disabled** option in the properties of a state or transition switches it off, like commenting it out in code. It stays in the chart and can be enabled again at any time.

- A disabled **transition** is never taken.
- A disabled **state** is never entered. Its substates and all transitions from and to it are also disabled.
- Disabled states and transitions are shown in light gray and are not checked, so they may contain unfinished code. **Show code** leaves them out and lists them at the beginning.
- If the initial state of a level is disabled, the chart starts in the first active state of that level instead, and the check reports a warning.
- Disabling or enabling changes the logic: after saving, a running chart restarts in the initial state.

## Checking the chart

While you edit, the editor checks the chart. Errors appear in red and warnings in orange, both on the state, transition, function block or variable. The message appears in the tooltip of the symbol (when hovering or tapping). Hints are only shown by a blue symbol. When a chart starts, the adapter writes errors and warnings to the log, and hints only with log level debug.

- **Code:** syntax errors, unknown variables and events, invalid timing logic, writing to an input (warning). They are also underlined in the code editors.
- **Data points of inputs and outputs** (warning): No data point is selected, or it does not exist in ioBroker, e.g. because of a typo. Then the chart is never woken up by the input, or it writes into the void. When the chart starts, the adapter also writes a warning to the log.
- **States that never become active** (warning): No transition leads to them, and they are not entered as the initial state either. Only the topmost one is reported; its substates also never become active.
- **Transitions that are never taken** (warning): A transition before it (with higher priority) always applies, i.e. it has no condition (or one that is always fulfilled) and no timing logic, and no event or the same event. Or an earlier one has the same event, the same timing logic and the same condition. The transitions leaving a state are checked before its inner transitions, as when the chart runs.
- **Conditions that are never fulfilled** (warning, e.g. `[1 > 2]`) or always fulfilled (hint, e.g. `[true]`). Only conditions that do not depend on variables or functions are evaluated.
- **States that are never left** (hint): Neither the state nor a state containing it has an outgoing transition. This is often intended, e.g. for an "Error" state. States with a `during` action are not reported; they work as long as they are active.
- **Variables:** an output that is never written (warning), an input that is not used and only wakes the chart (hint), a local variable that is not used or only written (hint).

The check cannot know which values the data points will have. Whether a condition involving variables is ever fulfilled is shown by the [Simulation](#simulation).

## Observing a running chart

While a chart is running, the editor shows what it is doing:

- The **active states** have a wide green border with a light green glow.
- **Live values** (panel at the top left of the drawing area, switched on and off with the **Live values** symbol in the toolbar, green while they are shown): the current values of all variables. They are also shown in the row of each variable in the **Variables** tab.
- A **transition lights up briefly** when the chart takes it.
- **Paused chart:** The editor keeps showing the state at the time of pausing, frozen: the last active states have a gray instead of green border, and the live values are gray and labeled with the time they date from. This helps find out what happened, e.g. after the adapter paused a chart because of an error. They are replaced when the chart starts.
- The **History** tab lists the starts of the chart and the transitions it took, newest first: when, from which state to which, triggered by which input or a timer (`after`), and which states were active afterwards. Clicking a transition selects it in the chart. The adapter keeps the last 200 events, even when the editor is closed and across restarts. **Clear history** deletes them.

Live values and history come from the running chart. They therefore refer to the saved chart, not to unsaved changes in the editor.

## Simulation

The button with the plunger in the toolbar starts a **simulation**: the chart runs as it appears in the editor, including unsaved changes, but nothing is switched in the house.

- The real chart is paused while the simulation is running.
- The inputs start with their current values. After that, they only change when you set them in the panel at the top left: boolean values with a switch, other values in the text field followed by Enter (a number, `true`/`false` or text). The lightning bolt next to an input wakes the chart with its event without changing its value. Real changes to the inputs are ignored.
- Outputs, `setState()`, `setStateDelayed()` and `sendTo()` are not executed. The history shows them as **Not executed: …**, the live values show the simulated values of the outputs. `getState()` reads the real states.
- Timers and time logic run in real time, unless you fast-forward the time (see below).
- Active states, live values and history work the same as with the real chart; the simulation's events are marked in the history. The saved state of the real chart is not changed.
- **Stop simulation** ends it; afterwards the real chart continues where it was before. The simulation also ends when the chart is saved, when the adapter is restarted, when another chart is selected, and after two minutes if the editor has been closed.

The bar at the top of the drawing area shows the simulated time, the next timer and the status of the simulation:

- **Fast-forward time:** The fast-forward button jumps to the next timer, e.g. to the end of `after(2, min)`; the buttons **+1 min**, **+10 min** and **+1 h** let time pass. Timers that are due by then fire in their order, `every(...)` as often as it is due. Everything that depends on time uses the simulated time: `elapsed()`, `isTimeBetween()`, `at("22:30")`, astro events and the times in the history.
- **Pause:** The following events (inputs set by hand, events, timers) wait instead of being processed. **Single step** processes the next waiting event, **Resume** processes all of them and keeps running.
- **Breakpoints:** In the properties of a state or transition, **Breakpoint** pauses the simulation when the state is entered or the transition is taken. It is shown as a red dot and also applies to the start states directly after the start. The simulation pauses after the step in which the breakpoint was reached; the history shows where. With Super-Step it pauses after the transition; the rest of the chain is the next step. Breakpoints are not saved in the chart; they are lost when the editor is reloaded.

## Import and export

- **Export chart** (icon in the editor's toolbar) saves the chart as a JSON file, including unsaved changes.
- **Export as image** (icon in the editor's toolbar) saves the entire chart as a PNG image, including the parts outside the visible area, e.g. for a question in the forum. It looks like in the editor, without selection, minimap and panels.
- **Export all charts** (icon above the chart list) saves all saved charts in one file.
- **Import charts** (icon above the chart list) adds the charts of such a file as new charts; existing charts are not changed. The file is checked beforehand (structure, IDs, references between states and transitions).

Imported charts are **paused**: their variables may refer to states of another system. Check them in the **Variables** tab and then start the chart with the button in the chart list.

## Previous versions

When a chart is saved, the version before it is kept, the last 10 of them. They are listed under **Previous versions** in the properties of the chart (click on an empty spot of the drawing area), with the time at which they were replaced. **Restore** loads a version into the editor as unsaved changes: view it, undo it with Ctrl+Z, or save it. Whether the chart is running or paused does not change through this. The previous versions are stored in the chart's object and are not part of exported files.

## States created by the adapter

For each chart, the adapter creates the following under `statechart.<instanz>.charts.<chart>`:

| State              | Contents                                                                                                                                                                                                                                                                                         |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `activeState`      | Name of the active state; nested states as `Eltern.Kind`, parallel ones separated by commas. Empty while the chart is paused                                                                                                                                                                     |
| `activeStateIds`   | IDs of all active states as JSON. A paused chart keeps the last                                                                                                                                                                                                                                  |
| `snapshot`         | Saved state of the chart (active states, when they were entered, local variables), see below                                                                                                                                                                                                     |
| `values`           | Current values of all variables as JSON. A paused chart keeps the last                                                                                                                                                                                                                           |
| `history`          | The last 200 events (starts and transitions taken) as JSON. Writing without ack clears it                                                                                                                                                                                                        |
| `simulation`       | `true` while the chart is running as a simulation from the editor                                                                                                                                                                                                                                |
| `simulationStatus` | Status of the simulation as JSON: paused, time offset, waiting events, next timer, breakpoint                                                                                                                                                                                                    |
| `error`            | Last error or last warning of the chart, e.g. `On/entry: boom` or `Stopped: …`, see [Errors in code](#fehler-im-code). It is cleared when the chart starts and is kept if the chart is paused due to an error. Messages from `log()` do not appear here, and neither do problems of a simulation |

The chart itself is stored in the object `statechart.<instanz>.charts.<chart>`.

### Controlling a chart from vis or scripts

Three states control a chart. They respond to commands (written without ack), and the adapter confirms them with ack:

| State     | Write            | Effect                                                                                                                                                                                                                                     |
| --------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `enabled` | `false` / `true` | Stops the chart or starts it in its initial state, like ▶ and ⏸ in the chart list or in the toolbar. The state always shows whether the chart is running, even if it was started or stopped in the editor                                  |
| `reset`   | `true`           | Restarts a running chart in its initial state, and the entry actions of the initial states run. A stopped chart stays stopped                                                                                                              |
| `event`   | Name of an input | Wakes the chart with the event of this input without changing its value: transitions such as `taster[...]` and counting expressions such as `after(3, taster)` react as if the input had been updated. Other names are logged as a warning |

Example for a script in the JavaScript adapter: `setState("statechart.0.charts.licht.reset", true);`

## Adapter restart

After a restart of the adapter or of ioBroker, each chart continues in the states that were active before, with its local variables. The entry actions do not run again, and timers continue with their remaining time. A timer that expired while the adapter was stopped fires right after the start. As after every start, the chart then wakes up once, so changes to the inputs during the stop are noticed.

This also applies after saving in the editor if only positions, sizes, comments, notes or colors were changed. In the initial state, the chart instead starts again if its logic was changed (states, transitions, variables, function blocks), after stopping, and if the option **Restore state after restart** is disabled in the chart properties. Variables declared in function blocks are not restored.

## Execution and differences from other statechart tools

- The adapter runs the charts with [XState](https://stately.ai/docs/xstate).
- Each change of an input wakes the chart once, as does an expiring `after(...)` and the start of the chart (also after restoring). Transitions without an event, e.g. without a label, are checked on every wake-up and therefore fire right after the start if their condition is true.
- By default, only one transition is taken per wake-up, and a following one waits for the next wake-up. With the chart option **Continue switching until no transition applies (super step)**, the chart is checked again immediately after a transition until no transition applies, like the super step semantics of Stateflow. The event of an input only counts for the first transition of a wake-up, while during actions can run multiple times. To protect against loops, at most 100 transitions are taken per wake-up, after which a warning is logged.
- `{aktion}` is executed during the transition, i.e. after `exit` of the old state and before `entry` of the new state. A custom condition action and `/aktion` are (not yet) supported.
- Transitions are selected as in Stateflow (outside before inside, see above), XState only executes them. Pure XState would check the transitions of substates first.
- Time logic is measured in real time, not in time steps: conditions are only checked when the chart wakes up. `after(n, einheit, bedingung)` replaces the `[duration(bedingung) > n]` that is usual in Stateflow, which would require a wake-up at the right moment.
- Conditions and actions are JavaScript, not MATLAB or C syntax.

## Errors in code

Conditions, actions and function blocks run in the adapter's process, with each chart in its own JavaScript context. All charts share the process, which is why the adapter protects them from each other:

- **Exception:** It is logged as a warning with the chart and location, and the rest of this condition or action is skipped. The chart continues to run.
- **Time limit:** Each condition and action must finish within 1 second. A chart that exceeds this, e.g. due to an endless loop, is stopped immediately, as with ⏸, and the reason is logged as an error. Fix the error and start it again. A simulation is terminated instead.
- **Promises:** Promise callbacks (`.then()`, `async` functions) run right after the code that creates them, within its time limit. An exception in them is logged like any other and does not restart the adapter.
- **Write accesses:** A chart may write at most 1000 times per minute (outputs, `setState()`, `setStateDelayed()`, `sendTo()`), which is far more than a chart needs. A chart that writes more, e.g. due to feedback via its own inputs, is stopped as after a time limit violation.

The last error or warning of a chart is also stored in its state `error`, e.g. to display it in vis or to be notified about it.

## Limitations

- Connective junctions (branches of transitions) are not supported. Instead, branching is created through multiple transitions with priorities, see [Labeling of transitions](#beschriftung-von-übergängen).
- Conditions and actions run in their own JavaScript context with a time limit (see [Errors in code](#fehler-im-code)), but this is **not a security sandbox**: anyone who is allowed to edit charts can run arbitrary code in the adapter, just like with the JavaScript adapter.