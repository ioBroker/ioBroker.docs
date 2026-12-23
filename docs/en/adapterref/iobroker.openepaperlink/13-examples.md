---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/13-examples.md
title: Examples
hash: H+ycfHq6hxHxAltEJnZzAHifvN8+R7j73UcU6Ibgo14=
---
# Examples

[Back to overview](/#/adapters/openepaperlink) | Back: [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md) | Next:
[Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md)

The examples combine a template from the library with data from other adapters: shopping lists, calendars, Telegram,
weather, solar power, heating and devices. Where the data is not available in a suitable form, a small script prepares it and writes it to its own folder under
`0_userdata.0`. The template reads this folder. Each script is provided as JavaScript and as Blockly with the same effect.

| Example                                                                                                     | Template                          | Data from                                    | Script                 |
| ----------------------------------------------------------------------------------------------------------- | --------------------------------- | -------------------------------------------- | ---------------------- |
| Meal plan                                                                                                   | Meal plan                         | Calendar (`ical`), Telegram                  | `oepl-meal-plan`       |
| Shopping list Bring                                                                                         | Shopping list Bring               | `bring`                                      | `oepl-shopping-bring`  |
| Shopping list Alexa                                                                                         | Shopping list Alexa               | `alexa2`                                     | `oepl-shopping-alexa`  |
| Notice board                                                                                                | Notice board                      | Telegram                                     | `oepl-pinboard`        |
| Waste collection and appointments                                                                           | Waste collection and appointments | Calendar (`ical`), `feiertage`, `schoolfree` | `oepl-waste-agenda`    |
| Weather of the day                                                                                          | Weather of the day                | Weather adapter, optionally `iceroad`        | no script              |
| Countdown                                                                                                   | Countdown                         | own appointments, optionally `schoolfree`    | `oepl-countdown`       |
| Solar power                                                                                                 | Solar power                       | Inverter, history                            | no script              |
| Heating by room                                                                                             | Heating by room                   | Thermostats, window contacts                 | no script              |
| Ventilation notice                                                                                          | Ventilation notice                | Humidity sensor                              | no script              |
| Battery monitor                                                                                             | Battery monitor                   | `device-watcher`                             | `oepl-battery-watch`   |
| Device status                                                                                               | Device status                     | `device-reminder`                            | `oepl-device-progress` |
| Grill thermometer                                                                                           | Grill thermometer                 | Probe, e.g. via `mqtt`                       | no script              |
| Server status                                                                                               | Server status                     | e.g. `proxmox`                               | no script              |
| [Notice on the door](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele)       | Notice (without template)         | Doorbell                                     | `oepl-notice-doorbell` |
| [Washing machine finished](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele) | Notice (without template)         | Socket with power measurement                | `oepl-notice-washer`   |
| [Label image via Telegram](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#beispiele) | none                              | Telegram                                     | `oepl-telegram-image`  |

The scripts are located in the repository under
[`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts):
`<name>.js` for JavaScript, `<name>.blockly.xml` for Blockly.

## Before the first example

1. **Upload symbol font.** The new templates use symbols from the second symbol font `oepl-mdi-2.ttf`
   (cutlery, shopping cart, pushpin and others). For the JSON route it must be present on all APs: upload it in the tab
   **AP settings** under **Fonts and space**, or in the editor via the notice "Symbol fonts not on
   all APs". If it is missing, the layout is sent as an image.
2. **Create script.** In the adapter `javascript` (from version 7) create a new script:
   - **JavaScript:** type "JavaScript", paste the content of `<name>.js`.
   - **Blockly:** type "Blockly", in the toolbar select **Import blocks** and paste the content of `<name>.blockly.xml`.
     The Blockly version reads states with the standard blocks; for this the option "Do not subscribe to all states at start" in the settings of the
     adapter `javascript` must be off (default).
3. **Adjust settings.** At the top of the script is `CONFIG` (in Blockly the first blocks "set ... to"). Each
   setting is explained in the header of the script. `folder` is the target folder and must be located under `0_userdata.0`.
4. **Start script.** The script creates its states in the target folder and fills them. Errors and notes appear in the
   log of the adapter `javascript`; the script never writes texts from lists and messages to the log.
5. **Copy template.** In the tab **Layouts** use **From library** to copy the template in the size of the label
   ([Layout editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#bibliothek)). The parameter **folder** names the folder the template reads
   (default as in the script). If you change `folder` in the script, enter the same folder as parameter in the label dialog.
6. **Assign label** with the recommended trigger ([Labels](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog), section Triggers), then **Send test**.

**Long lists are sent as an image.** Each TrueType line costs the AP time when drawing. From about eight lines the
adapter estimates the rendering time above the limit and sends the layout as an image. This is intended and looks the same.

**Maximum lines:** texts with line breaks have the field **Maximum lines** in the editor. If a text does not fit into this
number of lines, the last one ends with `...`. The templates use this for meals and notice board texts. Adapters up to 0.6.1
do not know the field and draw all lines.

**Export:** the templates read states such as `{{param.folder}}.item1`. When **exporting**, as with every
state, a parameter without default is created from it ([Export and import](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). If you import an
exported example, select the states again in the label dialog or copy the template from the library again.

## Telegram: who may write

Notice board and meal plan accept messages via the adapter `telegram`. This is how you protect the label from strangers:

- **In the script:** fill `allowedUserIds` with the Telegram user IDs, for example `['123456789']`. The ID of the last
  message is shown by the state `telegram.0.communicate.requestUserId`. Only these users may write.
- **Or in the adapter `telegram`:** turn on "Do not accept new users". Then, with an empty list, anyone
  the adapter already knows may write.

If the list is empty and "Do not accept new users" is off, the script accepts no message and warns at start.
A password in the adapter `telegram` alone is not enough for the script: scripts cannot see whether one is set.

Only private messages to the bot apply. The script never takes posts from groups and channels, not even from allowed users: for channel posts the `telegram` adapter reports no sender, so anyone with their own channel could otherwise write. `allowedUserIds` must be a list in square brackets, otherwise the script stops with a warning.

Every Telegram message is also passed on to `text2command`, if the `telegram` adapter is set up for it. A word from a rule can then trigger something, and for unknown text `text2command` may reply in the chat. Therefore choose keywords such as `Tafel:` and `Essen` so that no rule of your own reacts to them, and write the messages without words from the rules.

If the bot replies to `Tafel: ...` with "Ich verstehe ... nicht", that comes from `text2command`, not from the script. You can ignore the reply: the script has accepted the message anyway. If you do not want to see it, enable "Nicht mit „Ich verstehe nicht“ antworten, wenn keine Regeln gefunden wurden" in `text2command`. This then applies to all messages.

## Meal plan

![Meal plan in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/meal-plan.png)

**Purpose:** The dish for today and tomorrow, with a matching symbol.

**Adapter:** `ical` with its own calendar for the meal plan, optionally `telegram`.

**Steps:**

1. Create your own calendar (for example "Essensplan" in Google Calendar), one all-day event per day, title = dish.
2. Enter the iCal address of the calendar in the `ical` adapter as an additional calendar, name "Essensplan". The secret address is only shown there.
3. Create the `oepl-meal-plan` script. For German in `CONFIG`:
   - `calendarName: 'Essensplan'`
   - `keyword: 'Essen'`, `today: 'heute'`, `tomorrow: 'morgen'`
   - `weekdays: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']`
   - add German words to `icons`, for example `noodles: ['spaghetti', 'nudeln', 'lasagne']`
4. Copy the template "Essensplan"; change the title and the labels "Today"/"Tomorrow" to German in the editor.

**Telegram adds and takes precedence:** `Essen heute: Pizza`, `Essen morgen: Suppe`, `Essen Fr: Fisch` (a weekday means the next such day from today). `Essen Fr: -` reverts the addition. The script never writes to the calendar; additions are stored in the state `overrides` and drop out after their day.

**Trigger:** On change, **Triggering states** `0_userdata.0.oepl.meal_plan.today` and `0_userdata.0.oepl.meal_plan.tomorrow`, **At most per day** 10.

**Script:** [`oepl-meal-plan.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.js), [`oepl-meal-plan.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.blockly.xml)

## Shopping lists Bring and Alexa

![Shopping list in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/shopping-bring.png)

**Purpose:** The open entries of a shopping list with a count in the header. Small labels show fewer lines, large ones show them larger or in two columns.

**Adapter:** `bring` (log in with the e-mail address and password of the Bring! account in the instance settings; if you only log in to Bring! with Google or Apple, first set a password for the account) or `alexa2` with the option "Listen synchronisieren (z. B. Todo)".

**Steps:**

1. **Bring:** In the Objekte tab, under `bring.0`, search for the list (the folder is named after the internal ID of the list; its name is in the Name column) and enter the ID of its state `content` in `CONFIG.source` of `oepl-shopping-bring`.
   **Alexa:** In the `alexa2` adapter, enable "Listen synchronisieren (z. B. Todo)". Under `alexa2.0.Lists`, search for the list and enter the ID of its state `json` in `CONFIG.source` of `oepl-shopping-alexa`. The script does not show completed entries.
2. Start the script. It writes `item1` to `item12` and `count`.
3. Copy the template "Einkaufsliste Bring" or "Einkaufsliste Alexa"; change the title in the label dialog as the parameter **title**, for example to "EINKAUF".

**Trigger:** On change, **Collection pause** 120 s, **Minimum interval** 15 min, **Quiet time** 22:00 to 06:00, **At most per day** 20. This way not every single entry is sent while shopping.

**Script:** [`oepl-shopping-bring.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.js), [`oepl-shopping-bring.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.blockly.xml), [`oepl-shopping-alexa.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.js), [`oepl-shopping-alexa.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.blockly.xml)

## Bulletin board

![Bulletin board in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/pinboard.png)

**Purpose:** A short message for everyone in the house, written via Telegram, with sender and time.

**Adapter:** `telegram` (see [Telegram: who may write](#telegram-wer-schreiben-darf)).

**Steps:**

1. Create the `oepl-pinboard` script. For German `keyword: 'Tafel:'`. Enter the allowed users in `allowedUserIds`.
2. Copy the template "Pinnwand", change the title as the parameter **title**.
3. Write a message: `Tafel: Bin um 18 Uhr zurück, Essen steht im Kühlschrank.` `Tafel: -` clears the bulletin board. The script ignores other messages.

The script removes control and direction characters and shortens long texts (`textLength`, default 200 characters). If the text does not fit on the label, it ends with `...`.

**Trigger:** On change, **Collection pause** 10 s, **At most per day** 20.

**Script:** [`oepl-pinboard.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.js),
[`oepl-pinboard.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.blockly.xml)

## Waste and appointments

![Waste and appointments in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/waste-agenda.png)

**Purpose:** Which bin is collected tomorrow (in the accent colour), public holiday or school holidays, and the appointments for today and tomorrow.

**Adapter:** `ical` with waste and appointment calendars, optionally `feiertage` and `schoolfree`.

**Steps:**

1. Create the script `oepl-waste-agenda`. In `CONFIG`:
   - `calendars`: Names of the calendars from the `ical` settings, empty = all
   - `excludeCalendars`: Calendars that never appear, for example `['Essensplan']`
   - `wasteCalendars`: Calendars whose appointments all count as waste collection, for example `['Abfall']` for the municipality's waste calendar. This is the safe way.
   - `wasteWords`: Words of the waste appointments, for German for example `['restmüll', 'biotonne', 'papiertonne', 'gelber sack']`. Part of a word also matches: `'tonne'` finds "Biotonne", but also "Tonnenweise Laub", `'papier'` also "Papiere zum Steuerberater". Use words that do not occur in any other appointment.
   - `labels`: `{ tomorrow: 'Morgen', schoolHolidays: 'Ferien' }`
   - `holidays`, `schoolHolidays`: Instances of `feiertage` and `schoolfree`, `''` without
2. Start the script. It calculates on start, on every change of the calendars and every 15 minutes.
3. Copy the template "Waste and appointments", change the title as parameter **title**, for example to "TERMINE".

**Trigger:** On change, **Quiet time** 22:00 to 05:00, **At most per day** 10.

**Script:** [`oepl-waste-agenda.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.js),
[`oepl-waste-agenda.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.blockly.xml)

## Weather of the day

![Weather of the day in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/weather-day.png)

**Purpose:** Maximum and minimum temperature, description and probability of rain for the day. From the rain limit onward, the rain symbol is shown. If there is a risk of ice, "Ice" with a warning symbol appears at the bottom in the accent colour.

**Adapter:** a weather adapter with a daily forecast, for example `daswetter` (data points under `daswetter.0.location_1.ForecastDaily.Day_1`), optionally `iceroad` for ice. A script is not needed: the template reads the data points directly.

**Steps:**

1. Copy the template "Weather of the day".
2. Set the parameters in the label dialog:
   - **max**, **min**: Maximum and minimum temperature (for `daswetter` `Temperature_Max`, `Temperature_Min`)
   - **description**: Description (`symbol_description`)
   - **rain**: Probability of rain in percent (`Rain_Probability`), **rainLimit**: from this value the rain symbol (default 50)
   - **ice**: Data point with `true` for ice, for example `iceroad.0.<n>.forecastIsIce`
   - **unit**: Unit, default ` °C`
3. Without `iceroad`: in the editor, delete the symbol `ice-icon`, the text `ice-text` and the parameter **ice**. Every parameter is mandatory as long as the layout uses it.

The rain limit compares numbers. If the weather adapter delivers the probability as text, the comparison does not work reliably.

**Trigger:** At intervals, **Schedule** "Cron expression" `0 5,11,16 * * *`, **At most per day** 3.

## Countdown

![Countdown in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/countdown.png)

**Purpose:** Days until the next occasion, large in the middle, below it the occasion and date. Birthdays repeat every year; the next school holidays optionally come from `schoolfree`.

**Adapter:** none needed, optionally `schoolfree`.

**Steps:**

1. Create the script `oepl-countdown`. In `CONFIG`:
   - `events`: List of occasions, for example `[{ title: 'Sommerfest', date: '2027-07-18' }, { title: 'Geburtstag Alex', date: '03-21' }]`. `JJJJ-MM-TT` applies once, `MM-TT` every year (29 February falls on 1 March in other years). In Blockly each occasion is a list of title and date: `[['Sommerfest', '2027-07-18'], ['Geburtstag Alex', '03-21']]`.
   - `schoolHolidays`: Instance of `schoolfree`, `''` without
   - `labels`: `{ days: 'Tage bis', day: 'Tag bis', today: 'heute', schoolHolidays: 'Ferien' }`
2. Start the script. It calculates on start, every day at 00:01 and when `schoolfree` changes the next school holidays. An occasion without a valid date appears with its number as a warning in the log.
3. Copy the template "Countdown". Without an upcoming occasion, the script writes `days` -1; the template then shows only the title.

**Trigger:** On change, **At most per day** 2.

**Script:** [`oepl-countdown.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.js),
[`oepl-countdown.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.blockly.xml)

## Solar power

![Solar power in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/pv-board.png)

**Purpose:** Current output in large type, below it yield today and forecast for tomorrow, at the bottom the output of the last 24 hours as a curve.

**Adapter:** an adapter for the inverter, for example `opendtu`, optionally `pvforecast` for the forecast, plus a history adapter (`history`, `influxdb` or `sql`) for the curve. No script is needed.

**Steps:**

1. Log the power state in the history adapter (tab **Objects**, gear icon on the state). Without a history, the curve stays empty.
2. Copy the "Solarstrom" template.
3. In the label dialog, set the parameters:
   - **power**: power in W, for example `opendtu.0.<Seriennummer>.power` or `opendtu.0.total.power`
   - **yieldToday**: yield today in Wh, for example `opendtu.0.total.yieldday`
   - **forecastTomorrow**: forecast for tomorrow in Wh, for example `pvforecast.0.summary.energy.tomorrow`
   - **powerUnit**, **energyUnit**: units, default ` W` and ` kWh`

The template converts yield and forecast from Wh to kWh (factor 0.001). If an adapter already delivers kWh, set the **factor** to 1 for the values `yieldToday` and `forecastTomorrow` in the editor. Without a forecast, delete the value `forecastTomorrow` and the parameter **forecastTomorrow**.

**Trigger:** Periodic, **Schedule** "Every n minutes" with **Interval (min)** 30, **Quiet time** 21:00 to 06:00, **At most per day** 30.

## Heating by room

![Heating by room in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/heating-rooms.png)

**Purpose:** up to four rooms with actual and target temperature. If a window is open, the symbol shows an open window and the symbol and actual temperature appear in the accent color.

**Adapter:** the thermostats and window contacts, from whichever adapter they come. No script is needed.

**Steps:**

1. Copy the "Heizung nach Räumen" template in the size of the label. Small labels show fewer rooms, very small ones omit the target value; the template then only has the parameters of the rooms shown.
2. In the label dialog, set the parameters for each room:
   - **label1** to **label4**: name of the room
   - **actual1** to **actual4**: actual temperature
   - **target1** to **target4**: target temperature
   - **window1** to **window4**: window contact with `true` when the window is open
3. For fewer rooms in the editor, delete the rows of the remaining rooms (symbol, name, actual and target), then their parameters. A room without a window contact gets its own state with `false`, or you delete its symbol and the parameter **window**.

**Trigger:** On change, **Triggering states** the window contacts and target values, **Minimum interval** 15 min, **At most per day** 24. The actual temperature changes often and therefore does not trigger; it is included at the next update.

## Ventilation notice

![Ventilation notice in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/ventilate.png)

**Purpose:** humidity of a room. Above the threshold, "VENTILATE" and a droplet with an exclamation mark appear in the accent color.

**Adapter:** a humidity sensor, from whichever adapter it comes. No script is needed.

**Steps:**

1. Copy the "Lüftungshinweis" template.
2. In the label dialog, set the parameters:
   - **label**: name of the room
   - **humidity**: humidity in percent
   - **limit**: the value from which the notice appears (default 65)
3. Change the text "VENTILATE" in the editor as you like, for example to "LÜFTEN".

The threshold compares numbers. If the sensor delivers the humidity as text, the comparison does not work reliably.

**Trigger:** On change, **Triggering states** the humidity sensor, **Minimum interval** 30 min, **Quiet time** 22:00 to 06:00, **At most per day** 24.

## Battery watchdog

![Battery watchdog in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/battery-watch.png)

**Purpose:** devices with low battery and devices without connection, at the top the two counters (from 1 in the accent color), below them the devices.

**Adapter:** `device-watcher`. It collects the devices of many adapters in the lists `devices.lowBatteryList` and `devices.offlineList`.

**Steps:**

1. In the adapter `device-watcher`, select the adapters of the devices.
2. Create the script `oepl-battery-watch`. In `CONFIG`:
   - `instance`: instance of `device-watcher`
   - `labels`: `{ offline: 'offline' }`, text after a device without connection
   - `rows`: lines 1 to 12
3. Start the script. It reads both lists at startup and on every change. The column names of the lists differ depending on the language of `device-watcher`; the script takes the first text as the device name and the last value as the battery level.
4. Copy the "Batterie-Wächter" template.

**Trigger:** On change, **Triggering states** `0_userdata.0.oepl.battery_watch.lowCount` and `0_userdata.0.oepl.battery_watch.offlineCount`, **Minimum interval** 60 min, **At most per day** 12. If only one battery level changes, it is included at the next update.

**Script:** [`oepl-battery-watch.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.js), [`oepl-battery-watch.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.blockly.xml)

## Grill thermometer

![Grill thermometer in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/grill.png)

**Purpose:** up to two probes with temperature and target value. From the target value on, the temperature appears in the accent color.

**Adapter:** the grill thermometer, for example via `mqtt` or a dedicated adapter. No script is needed.

**Steps:**

1. Copy the "Grillthermometer" template. Small labels only show the first probe; the template then only has its parameters.
2. In the label dialog, set the parameters:
   - **name1**, **name2**: name of the probe, for example "Steak" and "Grill"
   - **temp1**, **temp2**: Temperature
   - **target1**, **target2**: Target value as a number (default 56 and 250)
   - **unit**: Unit, default ` °C`
3. Using a probe in the editor, delete the line of the second one (name, temperature, target value), then its parameters.

**Trigger:** On a tick, **Schedule** "Every n minutes" with **Tick (min)** 15, **At most per day** 40. After grilling, set it back to "Only by command".

## Server status

![Server status in 296x128, 400x300 and 640x384](../../../de/docs/images/de/examples/server-status.png)

**Purpose:** Utilization of CPU, memory and storage in percent with bars, below that the last backup. From 90 %, the value appears in the accent color.

**Adapter:** an adapter with values in percent, for example `proxmox` (`proxmox.0.node_<Name>.cpu`, `proxmox.0.node_<Name>.memory.used_lev`, `proxmox.0.storage.<Speicher>.used_lev`). A script is not needed.

**Steps:**

1. Copy the template "Server status".
2. In the label dialog, set the parameters:
   - **cpu**, **ram**, **disk**: Utilization in percent
   - **lastBackup**: Time of the last backup as a timestamp. If there is no matching state, create a new one without a value; the template then shows "Backup -".
   - **dateFormat**: Format of the time, default `DD.MM. hh:mm`

**Trigger:** On a tick, **Schedule** "Cron expression" `0 */2 * * *`, **At most per day** 12.

## Device status with device-reminder

![Device status in 384x168](../../../de/docs/images/de/examples/device-status-384x168.png)

**Purpose:** Washing machine, dryer or dishwasher: status, progress as a bar and remaining time. After the end, "Done" is shown until the next start, for at most 12 hours.

**Adapter:** `device-reminder`. It detects start and end from power consumption, but knows neither progress nor remaining time. The script estimates both from the duration of the last run: progress in steps of 25 %, remaining time rounded up to 10 minutes. This way the label does not send on every measurement.

**Steps:**

1. Create the device in `device-reminder` and let it run once. Only after that is there a last runtime; on the first run the remaining time stays `--`.
2. Create script `oepl-device-progress`. In `CONFIG`:
   - `device`: the device, for example `device-reminder.0.Washing machine`
   - `labels`: `{ running: 'Läuft', done: 'Fertig', off: 'Aus' }`
   - `doneHours`: how long "Done" stays displayed
3. Start the script. It reads the text for "running" from the settings of `device-reminder`, recalculates on every change and every 5 minutes.
4. Copy the template "Device status" and, in the label dialog, set **status**, **progress** and **remaining** to `0_userdata.0.oepl.device_progress.status`, `.progress` and `.remaining`. The editor changes the text " min left" at the value `remaining` (field **Unit**).

**Trigger:** On change, **Minimum interval** 10 min, **At most per day** 48. A run of 2.5 hours results in about 16 messages. Once the limit is reached, the adapter only sends changes again the next day, and until the next change the label shows the old remaining time instead of "Done". The limit must therefore be sufficient for all runs of a day.

**Script:** [`oepl-device-progress.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.js), [`oepl-device-progress.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.blockly.xml)

The images are drawn by the adapter's renderer with invented test values of the templates.