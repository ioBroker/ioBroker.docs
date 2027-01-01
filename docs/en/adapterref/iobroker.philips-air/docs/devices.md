---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
---
# Devices and settings

This page explains how to set up an instance of [ioBroker.philips-air](/#/adapters/philips-air), which device
model to select for your device, and what is worth knowing about the individual models.

_Deutsche Fassung: [Geräte und Einstellungen](/#/docs/adapterref/iobroker.philips-air/docs/devices_de.md)._

## Setting up an instance

Enter the IP address or the hostname of your device. You can find it in your router, where the device often shows up as `MiCO`.

Most devices are reached over CoAP, which is the default. Some older ones, such as the AC2729 and the AC3829, only answer over HTTP - if the connection does not come up, switch the protocol in the instance settings.

Then pick your device model, so that the adapter creates the controls that match your device. A new instance starts with `Generic`: you get every read-only value, but no controls until you select a model. `Generic` is also the right choice if your model is not in the list.

It can happen that a device does not report all variables; those stay unfilled in the object tree. Raw values the adapter does not recognise are collected under `unknownStates`.

![Objects](../img/objects.png)

## The two timing settings

Both are in milliseconds and rarely need changing.

| Setting            | Default | What it does                                                                                                                                                                                                      |
| ------------------ | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alive timeout      | 30000   | How long a single request to the device may take before it is given up. Over HTTP it is also the polling interval.                                                                                                |
| Reconnect interval | 30000   | How long to wait before the first retry after a failed connection. Further failures double the wait, up to five minutes, so an unreachable device is not hammered. It must not be shorter than the alive timeout. |

Over CoAP the device pushes its status on its own, so there is no polling. Some devices - the CX7550/01 for example - can stay silent for hours; the adapter then checks the connection by asking the device directly instead of rebuilding it.

## Which device model should I select?

| Your device                                                                                          | Model to select |
| ---------------------------------------------------------------------------------------------------- | --------------- |
| AC2889 and the other classic purifiers, for example AC1214, AC2729, AC2939, AC3059, AC3829 or AC4236 | `AC2889`        |
| AC0950/10 purifier                                                                                   | `AC0950`        |
| AC3221                                                                                               | `AC3221`        |
| AC3421/13 2-in-1 purifier/humidifier                                                                 | `AC3421`        |
| AC3737/10 2-in-1 purifier/humidifier                                                                 | `AC3737`        |
| CX3550/01 pedestal fan                                                                               | `CX3550`        |
| CX7550/01 tower fan                                                                                  | `CX7550`        |
| Anything else, or if you are unsure                                                                  | `Generic`       |

The classic purifiers all report the same plain keys (`pwr`, `om`, `mode` and so on), which is why one entry covers the whole family. Confirmed on real hardware so far: AC0950/10, AC2729, AC2889, AC3221, AC3421/13, AC3829, AC4236/14, CX3550/01 and CX7550/01.

The model number on its own tells you nothing about the register set: the AC4236/14 carries a higher number than the AC3221, yet it is a classic device and needs `AC2889`. Pick the entry that matches the keys your device reports, not the one that looks closest to its name.

If you are unsure, connect with `Generic` first and look at the raw keys under `unknownStates`: plain names such as `pwr` or `pm25` mean a classic device, keys such as `D03102` mean a next-generation device. If your device turns out to be a next-generation model that is not in the list, please open an issue with a debug log - that is how the CX7550/01 and the AC3221 were added.

## Notes on the individual models

### The `AC0950` and its filter reset buttons

The AC0950/10 is a next-generation purifier and is reached over CoAP. Tested on the device: mode, timer, the filter readings (they match the app) and resetting the cleaning counter.

It has a single filter with two counters, and the adapter creates a reset button for each of them under `control`:

| Button                | When to press it               | Counter it sets back              | Shown in the app as | Status                       |
| --------------------- | ------------------------------ | --------------------------------- | ------------------- | ---------------------------- |
| `resetFilterCleaning` | after cleaning the filter      | `filter.preFilterCleanInHours`    | Filter cleaning     | confirmed on the device      |
| `resetFilterLife`     | after fitting a **new** filter | `filter.hepaFilterReplaceInHours` | Filter life         | not tested on the device yet |

Write `true` to press a button. The adapter then sets the counter back to the total runtime the device itself reports (`preFilterTotalHours` or `hepaFilterTotalHours`). The buttons appear once the device has reported that total. A reset cannot be undone, so only use `resetFilterLife` when the filter has really been replaced.

### The 2-in-1 models `AC3421` and `AC3737`

The `AC3737` entry was built from a complete status frame of an AC3737/10 (GitHub #407) and then confirmed on that device: the readings match the app, and writing the mode and the humidity target from ioBroker were both followed by the device. Two notes specific to this 2-in-1: all three filter pairs are assigned, but not the way the other new-gen models spell them - the 4800 h pair is the humidifier (wick) filter here and the 2400 h pair is the air filter (`hepaFilter*`), both confirmed against the percentages the app shows. And `status.waterTankPresent` really means "tank seated": with the tank in but empty it stays `true`, while `device.error` switches to `no water`.

The `AC3421` entry came the same way from an AC3421/13 (GitHub #423) and was confirmed on that device: it reports the same registers as the AC3221, and on top of them a writable humidity target (40 - 70 %) and the third filter pair.

Mind the filter runtimes if you compare the two 2-in-1 models - they report the _same_ register pairs with swapped meanings. `D05212/D05213` is the humidification element on the AC3421/13 (2400 h) but the HEPA filter on the AC3737/10 (2400 h), and `D05408/D0540E` is the HEPA filter on the AC3421/13 (9600 h) but the humidification element on the AC3737/10 (4800 h). Both assignments were matched against the percentages the app shows for each device, which is why the filter names belong to the per-model mapping and not to the shared one.

One naming question comes up with these devices: `preFilterCleanInHours` counts down the 720 h (30 days) to the next pre-filter cleaning, but the app does not show a separate pre-filter at all - on the AC3421/13 it lists the cleaning under the air filter, next to that filter's remaining life. That is because the pre-filter is a _layer_ of the FY3400 filter rather than a part of its own. Philips keeps the two apart the same way the adapter does: the pre-filter layer is the part you clean (under the tap or with a vacuum cleaner), while the filter itself is not washable and gets replaced. So `preFilter*` is the cleaning reminder and `hepaFilter*` the service life, even where the app shows both under one heading.

### Philips/Versuni CX3550/01 fan

The CX3550/01 is supported through the local encrypted CoAP connection. No Philips, Versuni or HomeID cloud API is used.

Tested CX3550/01 functions:

- Power on/off
- Fan speed 1, 2 and 3
- Sleep mode
- Natural breeze
- Oscillation on/off
- Beep on/off
- Status reading via local CoAP
- Timer status reading

Timer control is intentionally not supported for the CX3550/01. Local timer write payloads can make the firmware set `D03102` to `0`, which switches the fan off. The adapter therefore exposes CX3550/01 timer information only as read-only status.

The raw values of this model are documented in [CX3550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX3550.md).

### Philips/Versuni CX7550/01 tower fan

The CX7550/01 ("Smart Tower Fan 7000 series") uses the same local encrypted CoAP connection, but different raw values than the CX3550/01 - select `CX7550` as the device model.

Tested CX7550/01 functions:

- Power on/off
- Fan speeds 1 to 12 and AutoAdapt
- Sleep mode
- Natural breeze
- Oscillation on/off
- Timer (off, 1 to 12 hours) - writable on this model
- Beep on/off
- Display brightness, temperature colour display and what the display shows permanently
- Room temperature

The raw values of this model are documented in [CX7550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX7550.md).