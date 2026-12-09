---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
---
## About this adapter

Home automation has **triggers**, for example:

- a motion sensor in the hallway
- a wall switch
- a time of day (30 minutes after sunset, Mon–Fri 07:00)

Often extra **conditions** should (not) apply: nobody home, holiday, brightness above 100 lux.

When something triggers and conditions match, **target devices** switch. After motion, a timer runs: if there is no more motion, targets turn off after the configured seconds.

Smart Control bundles this (IFTTT-style) so you need less JavaScript/Blockly.

## Tab order

Use **Check configuration** at the top before saving. Save stays locked until the check is green. The adapter instance must be running.

| Tab | What to do |
|-----|------------|
| **1. Target devices** | Lights, radio, etc. Single devices, optional enums and URLs. [Enumerations](https://www.iobroker.com/docs/admin/enums.md) |
| **2. Conditions** | *Optional:* e.g. nobody home, holiday. |
| **3. Triggers** | Motion sensors, wall switches, time (cron/astro). |
| **4. Zones** | Connect everything: triggers + targets + time windows. |
| **Further options** | Adapter settings. |

More detail is in the **Help** boxes on each tab (expand them).

Names with **dots** (`Hallway.WallSwitch`) show as group **Hallway** in zone lists. Cloning a row appends `_1` or `_Copy` so the name stays unique.

**SC user state** (Other triggers): enter only the **short name**. After save the adapter creates `smartcontrol.x.userstates.<shortname>`.

## Adapter states

### smartcontrol.x.info.astroTimes

Current astro times for the geo coordinates in the ioBroker system settings.

![Astro times](img/start_states-astro.png)

### smartcontrol.x.info.log.zoneActivations.json

JSON log of successful zones (newest on top). Count under **Further options → Logging**.

### smartcontrol.x.options

Switch table rows via `active`, and for motion sensors `duration` and `briThreshold`.

![Motion options](img/start_states-options-motion.png)

Changing these restarts the instance.

### smartcontrol.x.targetDevices

For each row in **1. Target devices** the adapter adds mirror states. Changing them changes the real target and vice versa.

![Target devices](img/start_states-target-devices.png)

### smartcontrol.x.Test

For trying the adapter only. After first install, sample rows use these. Set e.g. `smartcontrol.0.Test.trigger.Bathroom_motion` to `true` and check the log / **4. Zones**. For debugging set the instance log level to `debug`.

![Test states](img/start_states-test.png)

## Questions / bugs

Usage: [ioBroker forum Smart Control](https://forum.iobroker.net/topic/36728/).

Bugs: check the log first. If it is an adapter bug: [GitHub Issues](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues) — steps, debug log (Download log, not the truncated view), screenshots. Instance config is `system.adapter.smartcontrol.x` (`native`).