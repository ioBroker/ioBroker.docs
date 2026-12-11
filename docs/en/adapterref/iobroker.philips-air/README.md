---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"}}}
---
![Logo](admin/philips-air.png)
# ioBroker.philips-air

![Number of Installations](http://iobroker.live/badges/philips-air-installed.svg)
![Number of Installations](http://iobroker.live/badges/philips-air-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.philips-air.svg)](https://www.npmjs.com/package/iobroker.philips-air)

![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.philips-air/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/philips-air/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.philips-air.svg)](https://www.npmjs.com/package/iobroker.philips-air)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Philips air purifier adapter for ioBroker
Connects Philips air purifiers and selected Philips/Versuni fans with ioBroker.
**Tested with AC2729 and the Philips/Versuni fans CX3550/01 and CX7550/01**, but should work with newer purifiers that communicate via local CoAP with encryption.
![AC2729](img/device.png)

[Link to philips website](https://www.philips.de/c-m-ho/luftreiniger-und-luftbefeuchter/kombi)

## Usage
Enter the IP address or the hostname of your device. You can find it in your router, where the device often shows up as `MiCO`.
Most devices are reached over CoAP, which is the default. Some older ones, such as the AC2729 and the AC3829, only answer over HTTP - if the connection does not come up, switch the protocol in the instance settings.
Then pick your device model, so that the adapter creates the controls that match your device. A new instance starts with `Generic`: you get every read-only value, but no controls until you select a model. `Generic` is also the right choice if your model is not in the list.
It can happen that a device does not report all variables; those stay unfilled in the object tree. Raw values the adapter does not recognise are collected under `unknownStates`.

### The two timing settings

Both are in milliseconds and rarely need changing.

| Setting | Default | What it does |
| --- | --- | --- |
| Alive timeout | 30000 | How long a single request to the device may take before it is given up. Over HTTP it is also the polling interval. |
| Reconnect interval | 30000 | How long to wait before the first retry after a failed connection. Further failures double the wait, up to five minutes, so an unreachable device is not hammered. It must not be shorter than the alive timeout. |

Over CoAP the device pushes its status on its own, so there is no polling. Some devices - the CX7550/01 for example - can stay silent for hours; the adapter then checks the connection by asking the device directly instead of rebuilding it.

### Which device model should I select?

| Your device | Model to select |
| --- | --- |
| AC2889 and the other classic purifiers, for example AC1214, AC2729, AC2939, AC3059, AC3829 or AC4236 | `AC2889` |
| AC3221 | `AC3221` |
| AC3421/13 2-in-1 purifier/humidifier | `AC3421` |
| AC3737/10 2-in-1 purifier/humidifier | `AC3737` |
| CX3550/01 pedestal fan | `CX3550` |
| CX7550/01 tower fan | `CX7550` |
| Anything else, or if you are unsure | `Generic` |

The classic purifiers all report the same plain keys (`pwr`, `om`, `mode` and so on), which is why one entry covers the whole family. Confirmed on real hardware so far: AC2729, AC2889, AC3221, AC3421/13, AC3829, AC4236/14, CX3550/01 and CX7550/01. The `AC3737` entry was built from a complete status frame of an AC3737/10 (GitHub #407) and then confirmed on that device: the readings match the app, and writing the mode and the humidity target from ioBroker were both followed by the device. Two notes specific to this 2-in-1: all three filter pairs are assigned, but not the way the other new-gen models spell them - the 4800 h pair is the humidifier (wick) filter here and the 2400 h pair is the air filter (`hepaFilter*`), both confirmed against the percentages the app shows. And `status.waterTankPresent` really means "tank seated": with the tank in but empty it stays `true`, while `device.error` switches to `no water`.

The `AC3421` entry came the same way from an AC3421/13 (GitHub #423) and was confirmed on that device: it reports the same registers as the AC3221, and on top of them a writable humidity target (40 - 70 %) and the third filter pair. Mind the filter runtimes if you compare the two 2-in-1 models - they report the *same* register pairs with swapped meanings. `D05212/D05213` is the humidification element on the AC3421/13 (2400 h) but the HEPA filter on the AC3737/10 (2400 h), and `D05408/D0540E` is the HEPA filter on the AC3421/13 (9600 h) but the humidification element on the AC3737/10 (4800 h). Both assignments were matched against the percentages the app shows for each device, which is why the filter names belong to the per-model table and not to the shared one.

One naming question comes up with these devices: `preFilterCleanInHours` counts down the 720 h (30 days) to the next pre-filter cleaning, but the app does not show a separate pre-filter at all - on the AC3421/13 it lists the cleaning under the air filter, next to that filter's remaining life. That is because the pre-filter is a *layer* of the FY3400 filter rather than a part of its own. Philips keeps the two apart the same way the adapter does: the pre-filter layer is the part you clean (under the tap or with a vacuum cleaner), while the filter itself is not washable and gets replaced. So `preFilter*` is the cleaning reminder and `hepaFilter*` the service life, even where the app shows both under one heading.

The model number on its own tells you nothing about the register set: the AC4236/14 carries a higher number than the AC3221, yet it is a classic device and needs `AC2889`. Pick the entry that matches the keys your device reports, not the one that looks closest to its name.

If you are unsure, connect with `Generic` first and look at the raw keys under `unknownStates`: plain names such as `pwr` or `pm25` mean a classic device, keys such as `D03102` mean a next-generation device. If your device turns out to be a next-generation model that is not in the list, please open an issue with a debug log - that is how the CX7550/01 and the AC3221 were added.

![Objects](img/objects.png)

## Philips/Versuni CX3550/01 fan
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

More details are documented in [docs/CX3550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX3550.md).

## Philips/Versuni CX7550/01 tower fan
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

More details are documented in [docs/CX7550.md](/#/docs/adapterref/iobroker.philips-air/docs/CX7550.md).

## Changelog
### 2.5.0 (2026-12-10)
- (tt-tom17) AC3221/AC3737: the device error register is now decoded bit by bit, so combined warnings such as "no water + pre-filter must be cleaned" are shown in plain text instead of as an unknown code. On the AC3221 the error state appears at all for the first time - it used to sit under unknownStates (GitHub #423)
- (tt-tom17) New device model "AC3421" for the AC3421/13 (purifier with humidifier): same controls as the AC3221 - including all five fan speeds and the medium step - plus the humidity target as a writable data point and all three filter pairs (pre-filter, HEPA, humidification element) (GitHub #423)

### 2.4.2 (2026-12-01)
- (GermanBluefox) Warn when the device accepts a control command but does not apply it (#414)

### 2.4.1 (2026-11-17)
- (tt-tom17) AC2889 family: the child lock is now written as a boolean, the format the classic devices expect - an AC4236/14 ignored the command before (GitHub #411)

### 2.4.0 (2026-11-06)
- (tt-tom17) New device model "AC3737" for the AC3737/10 2-in-1 purifier/humidifier: readings, all three filter pairs, the humidity target, the water tank state, the "no water" error and the preferred index are now named instead of appearing as raw values; writing the mode and the humidity target is confirmed on the device
- (copilot) Adapter requires node.js >= 22.19.0 now
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 2.3.0 (2026-10-26)

- (tt-tom17) A new instance now starts with the device model "Generic" (read-only values, no controls) instead of silently using the AC2889 controls; instances that already have a model keep it
- (tt-tom17) With the device model "Generic" the log now names the model your device looks like, so you know which one to select
- (tt-tom17) Dependencies updated

### 2.2.0 (2026-09-08)

- (tt-tom17) Added the combined allergen/sleep preset ("Allergie-/Ruhemodus") reported by the AC4236/14 (VMI1)
- (tt-tom17) Classic devices now show the total filter life next to the remaining hours, plus the device language and version (VMI1)
- (tt-tom17) The "wrong device model" warning is no longer silenced by a single register that both models use (VMI1)
- (tt-tom17) Fixed a device attribute spelled like one of the adapter's own state names being treated as a mapped value (VMI1)

### 2.1.0 (2026-08-29)

- (tt-tom17) Fixed error messages ("DB closed", "setTimeout called, but adapter is shutting down") that appeared in the log every time the adapter was stopped or restarted (MatthiasBosch)
- (tt-tom17) New setting "Log unknown device attributes as debug": moves the "Unknown raw device attribute" messages from the info log to the debug log (off by default)
- (tt-tom17) Fixed devices connected via CoAP reconnecting every few minutes, and the log filling with "connection lost / connected" pairs, although the connection was fine - this affected quiet devices such as the CX7550/01 (DrBakterius)
- (tt-tom17) A device that stays unreachable is now retried at growing intervals instead of every 30 seconds, and stops repeating the same error line in the log
- (tt-tom17) No longer suggests switching to CoAP when an HTTP device that was working loses its connection - the hint now only appears while HTTP has never worked (tukey42)

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker <dogafox@gmail.com>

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