---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
---
Enter your motion sensors here. Optionally add brightness (Lux) and linked triggers (e.g. a wall switch).

Column titles in the table and in this help are the same.

| Column | Required | Description |
|--------|:--------:|-------------|
| Active | Yes | Enables/disables the row. If off, the adapter ignores it. Under **Further options → Input validation** you can also validate inactive rows. |
| Name of motion sensor | Yes | Any name.<br><br>**Tip:** Use dots to group, e.g. by room: `Livingroom.PIR`, `Hallway.PIR`. In **4. Zones** triggers then appear grouped: “Livingroom” / “Hallway”. |
| Motion datapoint | Yes | Motion sensor state. Expected: `true` on motion, `false` when idle (almost all sensors). If yours differs, use an alias. See [forum](https://forum.iobroker.net/post/492267). |
| Sec | No | After this many seconds **without further motion**, targets switch off.<br>Disable: empty or `0`.<br><br>When the sensor goes `false`, a timer starts. Only after it elapses do zone targets go off. New motion (`true`) while the timer runs clears it; targets stay on.<br><br>Several sensors in the **same zone** share **one** off-timer: it starts only when **no** sensor of the zone still sees motion, and restarts on every later `false`. Lights go off only after the configured time since the **last** motion.<br>If sensors have different “Sec” values, the sensor that last went `false` wins. |
| Not if already on | No | If on, **no** off-timer is set for targets that were **already on**. Use case: [forum](https://forum.iobroker.net/post/433871). |

## Optional: Brightness (Lux)

Two columns in the same table, to the right of the sensor fields:

| Column | Required | Description |
|--------|:--------:|-------------|
| Brightness (Lux) | No | State with **current brightness** (lux). Empty = brightness is ignored. |
| Threshold | No | If current brightness is **greater** than this number, motion is **ignored** (no switch-on).<br><br>If the sensor turns lights on, brightness often rises above the threshold — then no further motion would be seen. That is why **Further options → Motion sensors** has **Do not verify brightness if zone is on**. |

## Optional: Linked triggers

A **wall switch** can drive the same zone as the motion sensor, including the off-timer.

Steps:

1. Create the switch under **Other triggers** (table below).
2. Tick that name under **Linked triggers** here.

The switch then fires the zone **the same way** as the sensor.

*Example:* Hallway with a smart wall switch and PIR. Light on via switch → off after x seconds **if there is no motion**. If there is motion, the switch timer is cleared and the **motion-sensor timer** takes over.

**Note:** A newly created “other trigger” may not show here immediately: switch tab and back (or save, close, reopen).

| Column | Required | Description |
|--------|:--------:|-------------|
| Linked triggers | No | “Other triggers” that start this zone with motion logic. |
| Sec (second Sec column, next to linked triggers) | No | Off time **when a linked trigger** switched on — **not** the sensor “Sec” above.<br><br>**≥ 1:** The switch starts the zone with this timer. If a motion sensor of the zone is still `true`, the switch timer is cleared and the sensor “Sec” applies.<br>**Empty or `0`:** no extra timer from the switch. Off only via the motion sensor. If the switch should still fire the zone in SmartControl, add it under **4. Zones** as a trigger (not only as linked).<br><br>Why extra? Sensor “Sec” only starts when the PIR goes `false`. On some devices (e.g. Xiaomi) that takes ~2 minutes. For the switch you often want a shorter time. |
| Ignore motion on | No | Switch **on** only via linked triggers (wall switch), **never** via the PIR. Motion does not turn lights on. If switched on by the switch and motion follows, it stays on until no motion — then the off-timer runs. See [issue #42](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues/42). |