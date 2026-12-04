---
title: Function Plans (FBD)
lastChanged: 04.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/logic/fbd.md
hash: qZJqqVDw4+IGNxszHzDV+HW1mGiKFNvPlOojWLjNMNY=
---
# Function plans (FBD)

A function plan is logic made of blocks, just like programming a PLC in CFC: timers, flip-flops, comparisons and arithmetic, connected with lines and linked to ioBroker states. Anyone coming from automation technology will recognize it immediately. The names and behavior of the blocks follow the IEC 61131-3 standard.

Function plans belong to the [javascript adapter](/adapters/javascript), starting with version **10.4.0**. When the plan is saved, it is translated into JavaScript and runs like any other script of this adapter.

<img src="media/fbd_editor.webp" width="900" alt="Ein Funktionsplan im Editor mit Palette, Fläche und Eigenschaften" />

## What a plan is suited for

A function plan is meant for logic that runs continuously: delays, latching, thresholds, control. If you only want to react to a single event, [Blockly](/docs/logic/blockly.md) or rules are usually faster to reach your goal. An overview of all options is given in [Logic & Automation](/docs/logic/README.md).

!> A plan runs inside an ioBroker script, without real-time guarantees. It is not suitable for safety-related functions. The state of the blocks, such as a counter value, is not preserved across a restart of the script.

## Creating a plan

In the _Scripts_ tab, create a new script and select **Function plan**. The editor has three areas:

- **Palette** (left): the blocks by category, with search. A block is dragged onto the canvas or clicked. Next to it are the tabs **Variables** (the states the plan reads and writes) and **Favorites**.
- **Canvas** (middle): An output on the right side of a block is connected to an input on the left side of another block. Only matching types can be connected; the color of a connector shows its type.
- **Properties** (right): the settings of the selected block. For timers, flip-flops and control blocks, a preview shows a timing diagram. The **Documentation** tab describes each block and its connectors.

Unconnected inputs can be changed directly in the block. Problems are listed at the bottom of the canvas. A plan with errors can be saved, but its script will not run and will report the errors in the log. The **FBD → JS** button shows the generated code.

Above the canvas are zoom, **Arrange automatically** (arranges the blocks along the data flow), **Search in plan** (`Strg+F`), the grid, and the choice between curved and right-angled lines. Undo, copy and paste work as usual, including between two plans.

## The blocks

| Category      | Blocks                                                           |
| ------------- | ---------------------------------------------------------------- |
| ioBroker      | `STATE_IN`, `STATE_OUT`, `CONST`                                 |
| Logic         | `AND`, `OR`, `XOR`, `NOT`                                        |
| Memory        | `RS`, `SR`, `R_TRIG`, `F_TRIG`                                   |
| Time          | `TON`, `TOF`, `TP`, `BLINK`                                      |
| Counter       | `CTU`, `CTD`, `CTUD`                                             |
| Comparison    | `GT`, `GE`, `LT`, `LE`, `EQ`, `NE`                               |
| Selection     | `SEL`, `MUX`, `LIMIT`                                            |
| Arithmetic    | `ADD`, `SUB`, `MUL`, `DIV`, `MIN`, `MAX`, `ROUND`                |
| Conversion    | `TO_BOOL`, `TO_INT`, `TO_REAL`, `TO_TIME`, `TO_STRING`, `CONCAT` |
| Control       | `HYST`, `RAMP`, `PT1`, `PID`, `CHARCURVE`                        |
| calendar      | `CLOCK`, `TIMEWINDOW`, `SCHEDULE`, `ASTRO`                       |
| Notifications | `LOG`, `NOTIFY`, `SENDTO`                                        |
| Expert        | `JS`                                                             |

A few notes on the most important ones:

- ** `STATE_IN` ** reads a state and converts it to the selected type. ** `STATE_OUT` ** writes a state, but only when the value changes. If someone else changes the state, for example manually or from vis, it stays that way until the value changes in the plan. If you want it to be corrected like in a PLC, enable **Write value back**.
- **Times** are entered like `500ms`, `2s`, `1m30s` or `T#2s`, clock times like `08:30`.
- ** `SCHEDULE` ** takes a cron pattern, for example `0 8 * * 1-5` for 8:00 a.m. on weekdays. ** `ASTRO` ** works with sun events and needs the position from the settings of the javascript adapter for this.
- ** `PID` **, ** `HYST` ** and ** `CHARCURVE` ** cover the common controls, for example a heating curve with `CHARCURVE`.
- ** `LOG` **, ** `NOTIFY` ** and ** `SENDTO` ** write to the log, send an ioBroker notification or send a text to an adapter such as `telegram.0`. They are rate-limited so that a fast-running plan does not flood the log or the phone.
- ** `JS` ** runs your own JavaScript code, in case a block is ever missing.

The signal types are `BOOL`, `INT`, `REAL`, `TIME` and `STRING`. A `INT` may be connected to a `REAL` input; other conversions are only possible via the conversion blocks.

## Custom blocks

A plan can itself become a block that other plans use as often as needed, like a function block in a PLC. To do this, enable **This plan is a block** in the plan's settings. The connectors are created from the `FB_IN` and `FB_OUT` blocks.

- A custom block does not access states; `STATE_IN` and `STATE_OUT` are not allowed inside it.
- Each instance has its own state: two instances with a timer run independently of each other.
- The plan that uses a block stores a copy of it. If a newer version exists, the instance shows a notice, and **Update** adopts it.

## How a plan runs

The blocks run in the order of the data flow. The number in the corner of each block is its position.

- **Event-driven**: If the plan contains nothing that depends on time, it runs as soon as an input changes.
- **Cyclic**: As soon as a timer block, a control block or a calendar block is part of the plan, the plan runs regularly, by default every 200 ms. The cycle time can be set in the plan settings between 50 ms and 10 s.

A feedback loop is only permitted via a storing block, such as a timer, a counter or a flip-flop. It is drawn as a double line.

## Online view and troubleshooting

The **Online** button at the top right of the canvas shows the values of the running plan at each output. BOOL lines are green at `TRUE` and grey at `FALSE`. A double-click on one of your own blocks shows its content with the values of exactly that instance.

While the online view is open, the plan can be controlled:

- **Force** holds an output at a fixed value, regardless of what the block calculates.
- **Breakpoints** (`F9`) stop the plan in front of a block.
- **Pause / Resume** (`F8`), **One cycle** and **One block** (`F10`) run the plan step by step.

!> A forced value affects real devices: the plan writes its states with it. If the online view is closed, the adapter releases all forced values, removes the breakpoints and continues running normally.

The detailed description of all blocks and settings can be found in the documentation of the adapter:
[Function block diagrams (FBD)](https://github.com/ioBroker/ioBroker.javascript/blob/master/docs/de/fbd.md).