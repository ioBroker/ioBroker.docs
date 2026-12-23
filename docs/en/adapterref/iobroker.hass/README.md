![Logo](admin/hass.svg)

# ioBroker.hass

![Number of Installations](http://iobroker.live/badges/hass-installed.svg)
![Number of Installations](http://iobroker.live/badges/hass-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.hass.svg)](https://www.npmjs.com/package/iobroker.hass)

![Test and Release](https://github.com/ioBroker/ioBroker.hass/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/hass/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.hass.svg)](https://www.npmjs.com/package/iobroker.hass)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information on how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

This adapter allows the connecting of Home Assistant to ioBroker.

## Usage

Create a long-term token in HASS and use it as PW (copy it also in the repeat field).

Then it should read out all attributes for all devices. Services might be controllable (e.g. "turn_on"). To control services, you have two options:

### Set a direct value

Set the state with an ack=false value which is not a string (e.g. Boolean true), then it will be triggered also in HASS without additional service data. This will only work if the service has one field to be sent - then the value is sent as this field! If the service has more than one field, you will find a warning in the log that provides more details about the fields that are possible to be sent, e.g.

```
Please make sure to provide a stringified JSON as value to set relevant fields! Please refer to the Readme for details!
Allowed field keys are: temperature, target_temp_high, target_temp_low, hvac_mode
```

### Set a stringified JSON to provide one or multiple fields

Set the state with an ack=false String value which is a stringified JSON object to call the service and use the JSON object as service data

For the last option on a light.turn_off with e.g. `{"transition":10,"flash":"short"}` these two service data details are sent with the call to HASS. The available fields with their exact data definition can be seen in the JSON definition of the ioBroker object in the `native` fields section and would look like the following in the above example:

```json5
{
    // ...
    native: {
        fields: {
            transition: {
                name: 'Transition',
                description: 'Duration it takes to get to next state.',
                selector: {
                    number: {
                        min: 0,
                        max: 300,
                        unit_of_measurement: 'seconds',
                    },
                },
            },
            flash: {
                name: 'Flash',
                description: 'If the light should flash.',
                advanced: true,
                selector: {
                    select: {
                        options: ['long', 'short'],
                    },
                },
            },
        },
        entity_id: 'light.mi_control_hub_light',
        attr: 'turn_off',
        type: 'light',
    },
    //...
}
```

For some services like set_speed it is required to call with a JSON object like `{speed: "high"}` in general to provide required values. In this case the field definition looks e.g. like:

```json5
{
    //...
    native: {
        fields: {
            speed: {
                name: 'Speed',
                description: 'Speed setting.',
                required: true,
                example: 'low',
                selector: {
                    text: null,
                },
            },
        },
        // ...
    },
    // ...
}
```

### Switch on/off with `state_boolean`

The object `state` shows the state as reported by Home Assistant and is read-only. Entities of a domain with the services `turn_on` and `turn_off` (e.g. `light`, `switch`, `fan`, `input_boolean`) additionally get the object `state_boolean`: writing `true` or `false` calls `turn_on` or `turn_off`. Entities whose state is on/off, but which cannot be switched (`binary_sensor`, `update`, `calendar`, `schedule`, `group`), get a read-only `state_boolean`. Other entities (e.g. `sensor`, `cover`) have no `state_boolean`.

The value of `state_boolean` is `true` if the entity is `on`, `null` if its state is `unavailable` or `unknown`, and `false` otherwise.

### Names

The objects get their names from the name of the entity in Home Assistant (`friendly_name`). If an entity is renamed in Home Assistant, its objects are renamed as well, except for names that were changed in ioBroker.

### Call any service (also of integrations)

The service objects of an entity only cover the services of its own domain, e.g. `vacuum.start` for `vacuum.*` entities. Many integrations register services under their own domain, e.g. `dreame_vacuum.vacuum_clean_segment`. Enable **Create objects for all services** to get an object for every service of Home Assistant under `services.<domain>.<service>`. Its `native` section shows the fields of the service (`fields`) and whether it is called for entities, devices or areas (`target`).

To call a service, write (ack=false) a stringified JSON object with the service data. The key `target` is the target of the call:

```json
{ "segments": "1", "repeats": "1", "suction_level": "2", "target": { "device_id": "5e8440f65355cab29dcced160630662e" } }
```

to `hass.0.services.dreame_vacuum.vacuum_clean_segment`. `entity_id`, `device_id` or `area_id` can also be given directly in the data. A value that is no JSON object (e.g. `true`) calls the service without data, or with this value as the field if the service has exactly one field.

Services that return data (e.g. `weather.get_forecasts`, `calendar.get_events`, `todo.get_items`) write the returned data as JSON into the same object (ack=true). For example, write `{"type": "daily", "target": {"entity_id": "weather.home"}}` to `hass.0.services.weather.get_forecasts` to read the daily forecast.

Services that Home Assistant does not report anymore are deleted, and all service objects are deleted when the option is disabled (except objects with custom settings, e.g. history). Single services or domains can be excluded with object path patterns, e.g. `services.notify.*` (see [Entity exclude filter](#entity-exclude-filter)).

### Group entities by device

By default, all entities are created under `entities.<entity_id>`, so the entities of one device are spread over several domains. Enable **Group entities by Home Assistant device** to put the entities of a device below a device object, named after the device in Home Assistant (the name given by the user, if set):

```
hass.0.entities.5e8440f65355cab29dcced160630662e                          (device "Coffee machine")
hass.0.entities.5e8440f65355cab29dcced160630662e.switch_coffee_machine    (channel, entity switch.coffee_machine)
hass.0.entities.5e8440f65355cab29dcced160630662e.switch_coffee_machine.state
hass.0.entities.5e8440f65355cab29dcced160630662e.sensor_coffee_machine_power
hass.0.entities.zone.home                                                 (entity without device: unchanged)
```

The key of the device is its `device_id` in Home Assistant, so it does not change when the device is renamed. The adapter reads the entity and device registry of Home Assistant for this. If they cannot be read, the synchronization is skipped (with a warning), so no objects are moved or deleted.

**Switching the option changes the object IDs.** After the next start, the objects in the old structure are deleted and created in the new one. Objects with custom settings (e.g. history, influxdb, sql) are kept in the old structure with an info in the log: set the custom settings again on the new objects and delete the old ones manually. With the option enabled, object path patterns of the [Entity exclude filter](#entity-exclude-filter) refer to the new path, e.g. `entities.*.sensor_*.device_class`.

## Configuration

There is a good article about the connection.

Please check it https://www.smarthomejetzt.de/mit-iobroker-auf-eine-home-assistant-hass-io-installation-und-die-geraete-zugreifen/

**Unfortunately only in German, but the [Google Translate works rather good](https://translate.google.com/translate?hl=en&sl=de&tl=en&u=https%3A%2F%2Fwww.smarthomejetzt.de%2Fmit-iobroker-auf-eine-home-assistant-hass-io-installation-und-die-geraete-zugreifen%2F)**

### Secure connection (wss)

Enable **Secure** if Home Assistant is reachable via HTTPS. If Home Assistant uses a self-signed certificate or a certificate of your own (private) CA, the connection fails with `self-signed certificate` or `self-signed certificate in certificate chain`. In this case you can either

- enable **Ignore certificate errors**. The certificate of Home Assistant is then not verified at all, so use this only in trusted networks, or
- keep the verification and let Node.js trust the CA store of your operating system (where your own CA is installed): `iobroker object extend system.adapter.hass.0 '{"common":{"nodeProcessParams":["--use-system-ca"]}}'`

## Entity exclude filter

Optionally, restrict which Home Assistant entities are synchronised into ioBroker.

Each non-empty, non-comment line in the **Exclude patterns** field is a glob
(only `*` is a wildcard and matches any sequence of characters, including `.`).
Matching is case-sensitive and anchored to the full id. There are two kinds of patterns:

- **Entity patterns** (all patterns not starting with `entities.` or `services.`) are matched
  against the full `entity_id` (e.g. `switch.living_room`) only.
- **Object path patterns** start with `entities.` or `services.` and are matched against the
  ioBroker object id without the instance prefix (e.g.
  `entities.sensor.living_room_temperature.device_class` or `services.notify.*`). The instance prefix
  may be included (e.g. `hass.0.entities.…`), so ids copied from the object
  browser work as well.

An entity that matches an entity pattern, or whose channel `entities.<entity_id>`
matches an object path pattern, is:

- skipped when objects are created or updated (initial sync and re-syncs)
- ignored when its state changes in HASS (no state writes triggered in ioBroker)

A single state, attribute or service object that matches an object path pattern
is skipped individually. This can be used to drop noisy attributes such as
`device_class` or `state_class` without dropping the sensor itself. Entity
patterns never match object paths: `*battery*` drops battery entities, but not
the `battery_level` attribute of other entities.

Lines starting with `#` are treated as comments.

Examples:

```
# Drop every entity whose name starts with `iob_`, regardless of domain:
*.iob_*

# Drop sensors only:
sensor.iob_*

# Drop a whole ioBroker object subtree:
entities.device_tracker.*

# Drop noisy attributes from all synced entities while keeping the main state:
entities.*.*.device_class
entities.*.*.state_class
```

Tick **Verbose filter logging** to log every excluded `entity_id` individually
during the first sync (requires adapter loglevel `info` or `debug`). Subsequent
re-syncs only emit the aggregate count to keep the log clean.

An empty pattern list leaves the adapter behaviour identical to previous versions.

## Large installations

js-controller warns when an adapter instance has more objects than its object
warning limit (5000 by default). A Home Assistant installation can easily exceed
this, so the adapter declares a default limit of 30000 (js-controller >= 7.1.2).
If the warning still appears for an existing instance, raise the value of
`system.adapter.hass.<instance>.objectsWarnLimit` or reduce the number of objects
with object path patterns (see above).

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 2.4.1 (2026-12-18)

- (GermanBluefox) New option "Group entities by Home Assistant device": the entities of a device are created below a device object `entities.<device_id>` (default off, the object IDs stay unchanged). Switching the option changes the object IDs (#245)

### 2.4.0 (2026-12-06)

- (@GermanBluefox) Objects are renamed when their entity is renamed in Home Assistant. Names changed in ioBroker are kept (#179)
- (@GermanBluefox) **Breaking change**: `state_boolean` is only created for entities that can be switched with `turn_on`/`turn_off`, and read-only for `binary_sensor`, `update`, `calendar`, `schedule` and `group`. The `state_boolean` objects of other entities (e.g. `sensor`, `cover`) are deleted; objects with custom settings (e.g. history) are kept (#128)
- (@GermanBluefox) **Breaking change**: `state_boolean` is `null` instead of `false` while the entity is `unavailable` or `unknown` (#128)
- (@GermanBluefox) New option "Create objects for all services": an object for every service of Home Assistant under `services.<domain>.<service>`, also for services of integrations (e.g. `dreame_vacuum.vacuum_clean_segment`). Services that return data (e.g. `weather.get_forecasts`) write it into the object (#115)
- (@GermanBluefox) Errors of service calls are logged with the message of Home Assistant

### 2.3.1 (2026-11-30)

- (@GermanBluefox) The port of Home Assistant (`native.port`) is no longer listed by js-controller 8 as a port used by the instance (`common.declareUsedResources: false`)

### 2.3.0 (2026-11-24)

- (GermanBluefox) Do not show the misleading 'Allowed field keys' hint for services without fields (#79)
- (GermanBluefox) Added the option "Ignore certificate errors" to connect to Home Assistant with a self-signed certificate (#88)
- (GermanBluefox) Fixed the issues reported by the repository checker (#217)

### 2.2.1 (2026-11-18)

- (GermanBluefox) Avoid unhandled promise rejections (DB closed) during shutdown (#184)

Older changes can be found in CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2018-2026 bluefox <dogafox@gmail.com>

See [LICENSE](https://github.com/ioBroker/ioBroker.hass/blob/master/LICENSE).