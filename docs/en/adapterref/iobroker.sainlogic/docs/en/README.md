---
chapters: {"pages":{"en/adapterref/iobroker.sainlogic/README.md":{"title":{"en":"ioBroker.sainlogic"},"content":"en/adapterref/iobroker.sainlogic/README.md"},"en/adapterref/iobroker.sainlogic/docs/en/README.md":{"title":{"en":"Guide: Fields and Cleanup"},"content":"en/adapterref/iobroker.sainlogic/docs/en/README.md"}}}
---
# Guide: Fields and Cleanup

This guide explains the tabs **Fields** and **Cleanup** in the instance settings of the adapter. Use them to choose which values of the weather station are created as states, to store values the adapter does not know yet as custom fields, and to remove states that are no longer needed.

The tab "Fields" needs **admin 8 or newer**.

[Deutsche Version](https://github.com/phifogg/ioBroker.sainlogic/blob/master/docs/de/README.md)

The screenshots show the admin in German; the English labels are quoted in the text.

- [Basics: where do the fields come from?](#basics)
- [Tab "Fields"](#fields)
- [Custom fields](#custom-fields)
- [Tab "Cleanup"](#cleanup)
- [Common tasks](#tasks)
- [Questions and problems](#faq)

<a id="basics"></a>

## Basics: where do the fields come from?

A **field** is a single value delivered by the station, e.g. the outdoor temperature. Every field has a **station key**, the name the station sends it with, and a **source**:

| Source         | How the data arrives                                                                                      | Example station keys                 |
| -------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `wunderground` | Listener: the station calls the adapter regularly and sends the values as URL parameters.                 | `tempf`, `humidity`, `soilmoisture2` |
| `ecowitt`      | Listener: as above, in Ecowitt format.                                                                    | `tempinf`, `soil_ec3`                |
| `scheduler`    | Scheduler: the adapter queries the station via TCP in the configured interval, only the selected queries. | `indoortemp`, `solarradiation`       |
| `gateway`      | The adapter queries the Ecowitt gateway (WFC01 water timer).                                              | `water_temp`, `flow_velocity`        |

The adapter keeps **every field it has ever received** in the state `info.fields`: source, station key, mapped datapoint, target states, last raw value and when the field was first and last received. The list is written at most once per minute, survives restarts and is not cleaned up automatically. In the object browser you can open it with the pencil button of `info.fields`:

![info.fields in the object browser](../img/info-fields.png)

Important:

- **The station is never asked for its fields.** A field only appears once the station has sent it. A new sensor therefore shows up with the next data packet.
- The scheduler only delivers fields of the selected queries. If e.g. "Get Max Values" is off, there are no max fields.
- A scheduler field can have several target states: `indoortemp` from the current values and from the max values is **one** field with the targets `weather.current.indoortemp` and `weather.maxvalues.absolut.indoortemp`.
- Sensors that are registered but not connected are sent with a placeholder (`-9999` or `0xffff`). Such fields are listed in `info.fields` but not written.
- Credentials and protocol parameters of the station (`ID`, `PASSWORD`, `PASSKEY`, `action`, `realtime`, `rtfreq`) are listed in `info.fields` without their value and do not appear in the overview of the fields.

<a id="fields"></a>

## Tab "Fields"

![Tab "Fields"](../img/fields-tab.png)

### Field mode

- **Create all known fields** (default): every field the adapter knows is created as a state, as in earlier versions. Switch off single fields in the overview.
- **Only fields switched on below**: only fields whose switch is on in the overview are written. Newly received fields stay off until you switch them on.

### Channel groups

The three switches turn off whole groups at once:

- **Current values (weather.current)**
- **Daily values (weather.daily)**
- **Sensor battery and signal (weather.info)**

A switched off group always wins, even over switched on fields. Max and min values (`weather.maxvalues`, `weather.minvalues`) come from the scheduler only; switch them in the tab **Scheduler Settings** with the queries "Get Max Values", "Get Min Values" and so on.

### Received fields

The overview lists every field of `info.fields`, grouped by channel. It fills by itself, no button is needed. The station is not queried for it: a field appears once the station has sent it.

| Column       | Meaning                                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| On           | Switch: is the field written?                                                                             |
| Status       | Result of all settings, see below. The tooltip explains the status.                                       |
| Station key  | Name the station sends the field with                                                                     |
| Source       | `wunderground`, `ecowitt`, `scheduler` or `gateway`. Only shown if fields come from more than one source. |
| Target state | Name of the state; the channel is the group row, the full ID is in the tooltip                            |
| Value        | Current value with unit, updated live. "(raw)": no state yet, value as sent by the station                |
| Received     | When the field came last, or "not received any more"                                                      |

The **status**:

- **Active**: the field is written.
- **Group off**: the channel group is switched off above, regardless of the switch of the field.
- **Off**: the switch of the field is off.
- **Not switched on**: field mode "Only fields switched on below" and the field was never switched on.
- **Custom field** / **Custom field off**: a field the adapter does not know, with a [custom field](#custom-fields).
- **Unknown**: the adapter does not know the field and there is no custom field for it.

The status follows the settings at once, also before saving. Use **Search** and the filters **All**, **Active**, **Switched off** and **Unknown keys** to find single fields. Switch the fields on or off and **save**. The instance restarts and uses the new settings.

Switching off only stops updates. The existing state keeps its last value until you delete it in the tab "Cleanup".

Fields with a switch that are not in `info.fields` any more (e.g. of a removed sensor) are listed with "not received any more", so their switch stays visible.

<a id="custom-fields"></a>

## Custom fields

If the station sends a field the adapter does not know yet (e.g. of a new sensor), the overview lists it as **Unknown**, with a switch and an edit button. You can have it written to a state yourself as a custom field:

![Custom fields in the overview](../img/custom-fields.png)

1. Click the **edit button** next to the target state. The dialog "Custom field …" opens.

    ![Dialog "Custom field"](../img/custom-field-dialog.png)

2. Check the **kind**. The suggestion is derived from the station key (e.g. `…tempf` → temperature, `…rain…` → rain) and the example value:
    - **Temperature (°F)**, **Rain (in)**, **Pressure (inHg)**, **Wind speed (mph)**, **Solar radiation (W/m²)**: the station sends these values in US units. The adapter converts them and shows them in the unit chosen in the tab "Unit Settings", exactly like built-in fields.
    - **Humidity (%)**: value in percent, not converted.
    - **Number**: value without conversion. Pick the **unit** from the list (the same units as for built-in fields) or type it, e.g. `µg/m³` for particulate matter.
    - **Text**: for values that are not numbers, e.g. model names.
3. Choose the **target state**. If you leave it empty, the adapter writes to `weather.custom.<key>`, e.g. `weather.custom.pm25_ch1`. You can also enter a state of your own inside the instance, e.g. `garden.soil.temperature`:
    - channel and name at least, separated by dots, only letters, digits, `_` and `-`
    - not in the channels of the built-in fields (`info`, `weather.current`, `weather.daily`, `weather.info`, `weather.maxvalues…`, `weather.minvalues…`), so nothing overlaps
    - not the same state as another custom field

    The dialog checks this while you type; on an error **OK** is disabled.

4. Click **OK**, switch the field on with its **switch** and **save**. The instance restarts. With the next data packet of the station the adapter creates the state.

Good to know:

- Custom fields exist for the listener only (Wunderground and Ecowitt). Scheduler and gateway deliver fixed data structures.
- **Changing the target state:** ioBroker cannot rename states. The adapter creates a new state, the old one keeps its values. History settings, scripts and visualizations still refer to the old ID. Delete the old state in the tab "Cleanup", where it is listed as "No field definition". The dialog warns you if the previous state already exists.
- If the station reports `-9999` (sensor not connected) or text for a number kind, the value is skipped.
- If you change the kind later, the adapter adapts the state with the next value (type and unit). Recorded history is not converted.
- If a later version of the adapter knows the field, it writes it to the regular state; the custom field has no effect any more. You find the old state in the tab "Cleanup".
- The link **Report a field so that it is built into the adapter** below the overview opens a prepared form on GitHub.

<a id="cleanup"></a>

## Tab "Cleanup"

The tab finds states the adapter no longer writes and deletes them after confirmation.

1. Enter in **Days without update** for how long a state must not have received a new value (default 30). This applies to every reason: recently updated states are never listed, not even as "Switched off". States you have just switched off therefore only show up after this number of days; enter e.g. 1 and search on the next day.
2. Click **Find obsolete states**. The instance must be running. The table lists all candidates with a reason:
    - **Switched off**: the channel group, the field or the custom field is switched off in the tab "Fields", or it is a max/min value whose scheduler query (or the whole scheduler) is off.
    - **Not updated**: no new value for more than the given number of days.
    - **Never updated**: the state has no value at all.
    - **No field definition**: the state belongs to a field the adapter does not know any more, e.g. the old state of a custom field after its target state was changed.

    ![Tab "Cleanup" with search result](../img/cleanup-tab.png)

3. Check the list. The column **Used by** shows other adapters with settings for the state, e.g. `sql.0` or `history.0` for history. Such states are **not** preselected.
4. Set or clear the checkboxes in the column **Delete**, or all at once with **Select all** / **Deselect all** (this applies to the whole list, including rows hidden by a table filter). Tip: save the list as CSV first with the export button of the table.
5. Click **Delete selected states** and confirm the warning.

    ![Confirmation before deleting](../img/cleanup-confirm.png)

What happens:

- The adapter searches **again** before deleting. Only states that are selected **and** still obsolete are deleted. A state that receives values again in the meantime is kept.
- The adapter's own states (`info.fields`, `info.last_update`, `info.last_listener_update`, `info.softwaretype`) and the channels are never listed.
- Deleting a state removes its value and its settings, e.g. the history setting. **Recorded history data, scripts and visualizations stay bound to the old ID** and no longer find the state.
- If the station sends the field again later, the adapter creates the state again (without the old settings).

The search uses the **saved** settings of the running instance. If you change something in the tab "Fields", save first and search afterwards.

<a id="tasks"></a>

## Common tasks

### Create only selected values

1. Tab "Fields": set the field mode to **Only fields switched on below**.
2. Switch on only the wanted fields in the overview, save.
3. Tab "Cleanup": **Find obsolete states**. The states you do not want any more are listed as "Switched off" once they have not received a value for longer than the given number of days (e.g. 1 day), and can be deleted then.

Note: in the mode "Only fields switched on below", scheduler fields like the firmware version (`softwaretype`) need their switch on, too. New sensors stay off until you switch them on.

### Switch off single values

Keep the field mode **Create all known fields**. Switch off the unwanted fields in the overview, save. Optionally delete them in the tab "Cleanup" afterwards.

Note: `weather.current.windheading` (compass direction) is calculated from `winddir`. Switching off `winddir` also stops the compass direction. In the same way, `weather.current.raining` is calculated from the rain rates `rain` and `rain_piezo`.

### Do not create battery and signal values

In the tab "Fields", switch off the channel group **Sensor battery and signal (weather.info)** and save.

### Get rid of old sensors and states

Tab "Cleanup": **Find obsolete states**, check the list, **Delete selected states**. States with history are not preselected; only select them if you do not need the history any more.

<a id="new-sensor"></a>

### A new sensor is not recognized

1. Check whether the station sends the values at all: the field must be listed in the overview of the tab "Fields" or in `info.fields`. On the first reception the log shows "New unmapped field received from …" once.
2. If it is listed as **Unknown** (in `info.fields`: `"datafield": null`), the adapter does not know the field yet. You can store it as a [custom field](#custom-fields) right away. To get it built in, please report it with the [form on GitHub](https://github.com/phifogg/ioBroker.sainlogic/issues/new?template=new_field.yml) and attach the entry from `info.fields`.
3. If the field is not listed at all, the station does not send it. Check the sensor in the app of the station. For the listener, the Ecowitt protocol often delivers more fields than Wunderground.

### After changing the protocol or the station

`info.fields` keeps the fields of the old source, and their switches stay saved. That does no harm: settings of a source that sends nothing any more have no effect. Old states that are not updated any more show up in the tab "Cleanup" after the given number of days.

<a id="faq"></a>

## Questions and problems

**A field is missing in the overview.**
The overview only contains fields that were received already. Wait for the next data packet of the station (or the next scheduler interval).

**The overview shows an error or stays empty.**
Check that admin 8 or newer is installed. Without received data the overview only shows the note that no fields were received yet.

**A button in the tab "Cleanup" reports an error.**
The buttons need a running instance. Start the instance and try again.

**I switched a field off, but the state is still there.**
That is intended: switching off only stops updates. Delete it in the tab "Cleanup".

**After an update the admin still shows the old overview or old labels.**
The admin keeps components and translations it has loaded until the page is reloaded. Reload the admin page in the browser (F5, if needed Ctrl+Shift+R).