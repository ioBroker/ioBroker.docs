---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
---
# AGENTS.md - rules for contributors and their AI assistants

These rules apply to every change in this repository, whether a person or a tool writes it. They are
short on purpose: each one has cost a round of review at least once.

## What this adapter is

ioBroker.philips-air talks to Philips air purifiers, fans and humidifiers **locally** - encrypted CoAP for
the current devices, HTTP for the classic ones. No cloud. Layout:

- `main.js` - the adapter: state objects, control confirmation, the "wrong model?" hint
- `lib/mapping.js` - every device register the adapter knows, per model
- `lib/coap.js`, `lib/http.js`, `lib/httpClient.js` - transport
- `admin/jsonConfig.json` - instance settings, including the model list
- `docs/devices.md` + `docs/devices_de.md` - user documentation, same content in both languages
- `test/` - mocha, run with the commands at the end of this file

## 1. `lib/mapping.js` is the single source of truth

- Every device state is created at runtime from the mapping. **Never** add device states to
  `io-package.json`; only the adapter's own infrastructure (`info.*`, the channels) lives there.
- `STANDARD_MAPPING` holds read-only entries shared by all models. `MODEL_MAPPING[model]` holds the
  controls and everything model-specific. Only one model table is active at a time, which is why two
  models may read the same raw register differently.
- One friendly name means one thing on every model (`preFilterCleanInHours` is always the 720 h pre-filter
  pair). A register that means something else on another model gets its own name, never a reused one.
- Tables may build on each other (`...AC3221_CONTROLS`) when a device really shares the controls - say so
  in the comment and name the evidence.

## 2. Every register needs evidence

- Map a register only with **(a) a measurement on the device** - the value followed a change the user made
  in the app, or a write from ioBroker was followed by the device - **or (b) two independent sources**
  (for example this adapter's existing tables plus kongo09/philips-airpurifier-coap or
  tinkerologie/ha-philips-airpurifier). One reference table alone is not enough.
- Not confirmed? Leave the register in `unknownStates.*` and list it in the comment of the model table
  with the observed value and what is missing. Never invent semantics; a wrong name is worse than a raw code.
- A user's measurement beats a reference table when they disagree - say which one won and why.
- Write the evidence next to the entry: who measured what, the GitHub issue, the value seen. The comments
  are the documentation of the decision; a later reader must be able to check it without the issue.

## 3. State objects

- Put the specific role on the entry (`role: 'level.mode'` for a choice list, `level.temperature`,
  `value.humidity`, ...). Reference: `docs/en/dev/stateroles.md` in ioBroker.docs. A `level.*` role may
  only sit on a writable state.
- A control carries `control: true`, `rawType`, `options` (raw -> friendly) and, if the device needs a
  different raw value on write, `writeOptions`. Give numeric controls `min`, `max`, `step` and `unit` when
  the range is known.
- Buttons: `role: 'button'`, `type: 'boolean'`, `read: false`, `write: true`; acknowledge the state after
  the action ran.
- A written control is confirmed by the **next status frame** (`confirmPendingControl` in `main.js`),
  never by the device's `{"status":"success"}` - that reply only means "request parsed".

## 4. Code conventions

- Plain CommonJS JavaScript, type-checked through JSDoc with `npm run check`. Keep JSDoc complete.
- Timers only through `adapter.setTimeout` / `adapter.clearTimeout` (js-controller clears them on unload).
  `setImmediate` is fine.
- `npm run lint` clean, and `npx prettier --check` clean on every file you touched. Do not reformat files
  you did not change.
- Logging: an unknown register once at info, a failed control at warn, everything else at debug.

## 5. A new device model ships with all of this

1. The table in `MODEL_MAPPING`, with the evidence comments from rule 2.
2. The option in the model select of `admin/jsonConfig.json` (alphabetical).
3. Tests in `test/testMapping.js`: a status frame renamed end to end, the write payload of every control,
   and the two model lists (`bestMatchingModels`, `modelsOwningRawKey`) extended.
4. A table row **and** a short section in `docs/devices.md` and `docs/devices_de.md` - what works, what
   is confirmed on hardware, what stays in `unknownStates`.
5. A changelog line under `### **WORK IN PROGRESS**` in `README.md`: written for users (the effect, not
   the implementation), with `(your github name)` in front and `(GitHub #issue)` at the end.

## Commands

```
npm run check         # tsc over the JSDoc types
npm run lint          # eslint
npm run test:js       # unit tests
npm run test:package  # package / io-package consistency
npm test              # test:js + test:package
```