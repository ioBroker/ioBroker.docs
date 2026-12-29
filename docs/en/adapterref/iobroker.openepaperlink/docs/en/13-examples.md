---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Examples

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md) | Next:
[Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md)

The examples connect a library template with data from other adapters: shopping lists, calendars, Telegram, weather,
solar power, heating and devices. Where the
data does not come in a suitable form, a small script prepares it and writes it into its own folder below
`0_userdata.0`. The template reads this folder. Every script comes as JavaScript and as Blockly with the same effect.

| Example | Template | Data from | Script |
|---|---|---|---|
| [Meal plan](#meal-plan) | Meal plan | calendar (`ical`), Telegram | `oepl-meal-plan` |
| [Shopping list Bring](#shopping-lists-bring-and-alexa) | Shopping list Bring | `bring` | `oepl-shopping-bring` |
| [Shopping list Alexa](#shopping-lists-bring-and-alexa) | Shopping list Alexa | `alexa2` | `oepl-shopping-alexa` |
| [Pinboard](#pinboard) | Pinboard | Telegram | `oepl-pinboard` |
| [Waste and appointments](#waste-and-appointments) | Waste and appointments | calendar (`ical`), `feiertage`, `schoolfree` | `oepl-waste-agenda` |
| [Weather of the day](#weather-of-the-day) | Weather of the day | weather adapter, optionally `iceroad` | no script |
| [Countdown](#countdown) | Countdown | own events, optionally `schoolfree` | `oepl-countdown` |
| [Solar power](#solar-power) | Solar power | inverter, history | no script |
| [Heating by room](#heating-by-room) | Heating by room | thermostats, window contacts | no script |
| [Ventilation hint](#ventilation-hint) | Ventilation hint | humidity sensor | no script |
| [Battery watch](#battery-watch) | Battery watch | `device-watcher` | `oepl-battery-watch` |
| [Device status](#device-status-with-device-reminder) | Device status | `device-reminder` | `oepl-device-progress` |
| [Grill thermometer](#grill-thermometer) | Grill thermometer | probes, for example through `mqtt` | no script |
| [Server status](#server-status) | Server status | for example `proxmox` | no script |
| [Notice at the door](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples) | notice (no template) | doorbell | `oepl-notice-doorbell` |
| [Washing machine done](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples) | notice (no template) | plug with power metering | `oepl-notice-washer` |
| [Tag image by Telegram](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#examples) | none | Telegram | `oepl-telegram-image` |

The scripts are in the repository under
[`docs/examples/scripts/`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/tree/main/docs/examples/scripts):
`<name>.js` for JavaScript, `<name>.blockly.xml` for Blockly.

## Before the first example

1. **Upload the symbol font.** The new templates use symbols from the second symbol font `oepl-mdi-2.ttf` (cutlery,
   shopping cart, pin and others). For the JSON transfer it must be on all APs: upload it in the tab **AP settings**
   under **Fonts and space**, or in the editor from the hint "Symbol fonts not on all APs". Without it, the layout goes
   as an image.
2. **Create the script.** Create a new script in the adapter `javascript` (version 7 or newer):
   - **JavaScript:** type "JavaScript", paste the content of `<name>.js`.
   - **Blockly:** type "Blockly", choose **Import blocks** in the toolbar and paste the content of `<name>.blockly.xml`.
     The Blockly version reads states with the standard blocks; for this the option "Do not subscribe all states on
     start" in the settings of the adapter `javascript` must be off (default).
3. **Adjust the settings.** At the top of the script is `CONFIG` (in Blockly the first "set ... to" blocks). The head of
   the script explains every setting. `folder` is the target folder and must be below `0_userdata.0`.
4. **Start the script.** The script creates its states in the target folder and fills them. Errors and hints are in the
   log of the adapter `javascript`; the script never writes texts from lists and messages into the log.
5. **Copy the template.** In the tab **Layouts**, copy the template in the size of the tag with **From library**
   ([Layout editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#library)). The parameter **folder** names the folder the template reads
   (default as in the script). If you change `folder` in the script, enter the same folder as parameter in the tag
   dialog.
6. **Assign the tag** with the recommended trigger ([Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#triggers)), then **Send probe**.

**Long lists go as an image.** Every TrueType line costs the AP time to draw. From about eight lines on, the adapter
estimates the render time above the limit and sends the layout as an image. This is intended and looks the same.

**Most lines:** Wrapped texts have the field **Most lines** in the editor. If a text does not fit into this number of
lines, the last one ends with `...`. The templates use it for meals and pinboard texts. Adapters up to 0.6.1 do not know
the field and draw all lines.

**Export:** The templates read states like `{{param.folder}}.item1`. **Export** turns them into a parameter without
default, as it does with every state ([Export and import](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). If you import an
exported example, choose the states again in the tag dialog or copy the template from the library again.

## Telegram: who may write

Pinboard and meal plan take messages from the adapter `telegram`. This keeps strangers from writing on the tag:

- **In the script:** fill `allowedUserIds` with the Telegram user ids, for example `['123456789']`. The state
  `telegram.0.communicate.requestUserId` shows the id of the last message. Only these users may write.
- **Or in the adapter `telegram`:** switch on "Do not accept new users". Then, with an empty list, every user the
  adapter already knows may write.

With an empty list and "Do not accept new users" off, the script takes no message and warns at the start. A password
in the adapter `telegram` alone is not enough for the script: scripts cannot see whether one is set.

Only private messages to the bot count. The script never takes posts in groups and channels, not even from allowed users:
for channel posts the adapter `telegram` reports no sender, so anybody with an own channel could write otherwise.
`allowedUserIds` must be a list in square brackets, otherwise the script stops with a warning.

Every Telegram message also goes to `text2command` if the adapter `telegram` is set up so. A word of a rule can then
switch something, and for unknown text `text2command` may answer in the chat. So choose keywords like `Board:` and
`Meal` that none of your rules reacts to, and write the messages without words from the rules.

If the bot answers `Board: ...` with "I don't understand ...", the answer comes from `text2command`, not from the
script. You can ignore it: the script has taken the message anyway. To hide it, switch on "Do not answer "I don't
understand" if no rules found" in `text2command`. This then applies to all messages.

## Meal plan

![Meal plan in 296x128, 400x300 and 640x384](../../docs/images/examples/meal-plan.png)

**What for:** Today's and tomorrow's meal, with a matching symbol.

**Adapters:** `ical` with an own calendar for the meal plan, optionally `telegram`.

**Steps:**

1. Create an own calendar (for example "Meal plan" in Google Calendar), one all-day appointment per day, title = meal.
2. Enter the iCal address of the calendar as another calendar in the adapter `ical`, name "Meal plan". The secret
   address is only stored there.
3. Create the script `oepl-meal-plan`. The defaults in `CONFIG` are English (`keyword: 'Meal'`, `today`, `tomorrow`,
   `Sun` to `Sat`); `calendarName` must match the name in the `ical` settings. Add your own words to `icons`.
4. Copy the template "Meal plan".

**Telegram adds and wins:** `Meal today: Pizza`, `Meal tomorrow: Soup`, `Meal Fri: Fish` (a weekday means the next such
day from today on). `Meal Fri: -` takes the addition back. The script never writes into the calendar; additions are kept
in the state `overrides` and are dropped after their day.

**Trigger:** On change, **Triggering states** `0_userdata.0.oepl.meal_plan.today` and
`0_userdata.0.oepl.meal_plan.tomorrow`, **At most per day** 10.

**Script:** [`oepl-meal-plan.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.js),
[`oepl-meal-plan.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-meal-plan.blockly.xml)

## Shopping lists Bring and Alexa

![Shopping list in 296x128, 400x300 and 640x384](../../docs/images/examples/shopping-bring.png)

**What for:** The open entries of a shopping list with their number in the header. Small tags show fewer rows, large
ones show them larger or in two columns.

**Adapters:** `bring` (log in with e-mail and password of the Bring! account in the instance settings; if you sign in
to Bring! only with Google or Apple, set a password for the account first) or `alexa2` with the option
"Synchronize Lists (e.g. Todo)".

**Steps:**

1. **Bring:** In the tab Objects, find the list below `bring.0` (the folder is named after the internal id of the
   list, its name is in the column Name) and enter the id of its state `content` in `CONFIG.source` of
   `oepl-shopping-bring`.
   **Alexa:** Switch on "Synchronize Lists (e.g. Todo)" in the adapter `alexa2`. Find the list below `alexa2.0.Lists`
   and enter the id of its state `json` in `CONFIG.source` of `oepl-shopping-alexa`. The script does not show completed
   entries.
2. Start the script. It writes `item1` to `item12` and `count`.
3. Copy the template "Shopping list Bring" or "Shopping list Alexa"; change the title in the tag dialog as parameter
   **title**.

**Trigger:** On change, **Collection pause** 120 s, **Minimum interval** 15 min, **Quiet time** 22:00 to 06:00,
**At most per day** 20. So not every single entry is sent while shopping.

**Script:** [`oepl-shopping-bring.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.js),
[`oepl-shopping-bring.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-bring.blockly.xml),
[`oepl-shopping-alexa.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.js),
[`oepl-shopping-alexa.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-shopping-alexa.blockly.xml)

## Pinboard

![Pinboard in 296x128, 400x300 and 640x384](../../docs/images/examples/pinboard.png)

**What for:** A short message for everybody at home, written by Telegram, with sender and time.

**Adapters:** `telegram` (see [Telegram: who may write](#telegram-who-may-write)).

**Steps:**

1. Create the script `oepl-pinboard`. Enter the allowed users in `allowedUserIds`. `keyword` is `Board:` by default.
2. Copy the template "Pinboard", change the title as parameter **title**.
3. Write a message: `Board: Back at 6 pm, dinner is in the fridge.` `Board: -` clears the board. The script ignores
   other messages.

The script removes control and direction characters and shortens long texts (`textLength`, default 200 characters). If
the text does not fit the tag, it ends with `...`.

**Trigger:** On change, **Collection pause** 10 s, **At most per day** 20.

**Script:** [`oepl-pinboard.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.js),
[`oepl-pinboard.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-pinboard.blockly.xml)

## Waste and appointments

![Waste and appointments in 296x128, 400x300 and 640x384](../../docs/images/examples/waste-agenda.png)

**What for:** Which bin is collected tomorrow (in the colour accent), public or school holidays and today's and
tomorrow's appointments.

**Adapters:** `ical` with waste and appointment calendars, optionally `feiertage` and `schoolfree`.

**Steps:**

1. Create the script `oepl-waste-agenda`. In `CONFIG`:
   - `calendars`: names of the calendars from the `ical` settings, empty = all
   - `excludeCalendars`: calendars never shown, for example `['Meal plan']`
   - `wasteCalendars`: calendars whose appointments all count as waste collection, for example `['Waste']` for the waste
     calendar of your town. This is the safe way.
   - `wasteWords`: words of the waste appointments, for example `['waste', 'recycling', 'trash']`. A part of a word counts
     too: `'bin'` would also find "Robin" and "Cabinet". Choose words that are in no other appointment.
   - `labels`: texts on the tag
   - `holidays`, `schoolHolidays`: instances of `feiertage` and `schoolfree`, `''` without
2. Start the script. It calculates at the start, on every change of the calendars and every 15 minutes.
3. Copy the template "Waste and appointments", change the title as parameter **title**.

**Trigger:** On change, **Quiet time** 22:00 to 05:00, **At most per day** 10.

**Script:** [`oepl-waste-agenda.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.js),
[`oepl-waste-agenda.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-waste-agenda.blockly.xml)

## Weather of the day

![Weather of the day in 296x128, 400x300 and 640x384](../../docs/images/examples/weather-day.png)

**What for:** Highest and lowest value, description and chance of rain of the day. From the rain limit on the symbol
shows rain. If there is a risk of ice, "Ice" with a warning symbol appears at the bottom in the colour accent.

**Adapters:** a weather adapter with a daily forecast, for example `daswetter` (states below
`daswetter.0.location_1.ForecastDaily.Day_1`), optionally `iceroad` for ice. No script is needed: the template reads
the states directly.

**Steps:**

1. Copy the template "Weather of the day".
2. Set the parameters in the tag dialog:
   - **max**, **min**: highest and lowest value (with `daswetter` `Temperature_Max`, `Temperature_Min`)
   - **description**: description (`symbol_description`)
   - **rain**: chance of rain in percent (`Rain_Probability`), **rainLimit**: from this value on the rain symbol
     (default 50)
   - **ice**: state that is `true` with ice, for example `iceroad.0.<n>.forecastIsIce`
   - **unit**: unit, default ` °C`
3. Without `iceroad`: delete the symbol `ice-icon`, the text `ice-text` and the parameter **ice** in the editor. Every
   parameter is required as long as the layout uses it.

The rain limit compares numbers. If the weather adapter gives the chance as text, it does not work reliably.

**Trigger:** In an interval, **Schedule** "Cron expression" `0 5,11,16 * * *`, **At most per day** 3.

## Countdown

![Countdown in 296x128, 400x300 and 640x384](../../docs/images/examples/countdown.png)

**What for:** Days until the next event, large in the middle, below the event and the date. Birthdays repeat every
year; the next school holidays come from `schoolfree` if wanted.

**Adapters:** none needed, optionally `schoolfree`.

**Steps:**

1. Create the script `oepl-countdown`. In `CONFIG`:
   - `events`: list of events, for example `[{ title: 'Summer party', date: '2027-07-18' }, { title: 'Birthday Alex', date: '03-21' }]`.
     `YYYY-MM-DD` counts once, `MM-DD` every year (29 February on 1 March in other years). In Blockly each event is a
     list of title and date: `[['Summer party', '2027-07-18'], ['Birthday Alex', '03-21']]`.
   - `schoolHolidays`: instance of `schoolfree`, `''` without
   - `labels`: texts on the tag
2. Start the script. It calculates at the start, every day at 00:01 and when `schoolfree` changes the next holidays. An
   event without a valid date is named by its number in a warning in the log.
3. Copy the template "Countdown". Without an upcoming event the script writes `days` -1; the template then shows only
   the title.

**Trigger:** On change, **At most per day** 2.

**Script:** [`oepl-countdown.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.js),
[`oepl-countdown.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-countdown.blockly.xml)

## Solar power

![Solar power in 296x128, 400x300 and 640x384](../../docs/images/examples/pv-board.png)

**What for:** current power in large, below it the yield of today and the forecast for tomorrow, at the bottom the
power of the last 24 hours as a chart.

**Adapters:** an adapter of the inverter, for example `opendtu`, optionally `pvforecast` for the forecast, and a history
adapter (`history`, `influxdb` or `sql`) for the chart. No script is needed.

**Steps:**

1. Log the state of the power in the history adapter (tab **Objects**, gear at the state). Without a history the
   chart stays empty.
2. Copy the template "Solar power".
3. Set the parameters in the tag dialog:
   - **power**: power in W, for example `opendtu.0.<serial number>.power` or `opendtu.0.total.power`
   - **yieldToday**: yield of today in Wh, for example `opendtu.0.total.yieldday`
   - **forecastTomorrow**: forecast for tomorrow in Wh, for example `pvforecast.0.summary.energy.tomorrow`
   - **powerUnit**, **energyUnit**: units, default ` W` and ` kWh`

The template converts yield and forecast from Wh to kWh (factor 0.001). If an adapter already gives kWh, set the
**Factor** of the values `yieldToday` and `forecastTomorrow` to 1 in the editor. Without a forecast delete the value
`forecastTomorrow` and the parameter **forecastTomorrow**.

**Trigger:** In an interval, **Schedule** "Every n minutes" with **Interval (min)** 30, **Quiet time** 21:00 to 06:00,
**At most per day** 30.

## Heating by room

![Heating by room in 296x128, 400x300 and 640x384](../../docs/images/examples/heating-rooms.png)

**What for:** up to four rooms with actual and target temperature. If a window is open, the symbol shows an open window
and the symbol and the actual temperature appear in the accent colour.

**Adapters:** the thermostats and window contacts, from any adapter. No script is needed.

**Steps:**

1. Copy the template "Heating by room" in the size of the tag. Small tags show fewer rooms, very small ones leave out
   the target value; the template then has only the parameters of the rooms shown.
2. Set the parameters of each room in the tag dialog:
   - **label1** to **label4**: name of the room
   - **actual1** to **actual4**: actual temperature
   - **target1** to **target4**: target temperature
   - **window1** to **window4**: window contact that is `true` when the window is open
3. For fewer rooms delete the rows of the other rooms in the editor (symbol, name, actual and target), then their
   parameters. For a room without a window contact create an own state with `false`, or delete its symbol and the
   parameter **window**.

**Trigger:** On change, **Triggering states** the window contacts and target values, **Minimum interval** 15 min,
**At most per day** 24. The actual temperature changes often and therefore does not trigger; it comes along with the
next sending.

## Ventilation hint

![Ventilation hint in 296x128, 400x300 and 640x384](../../docs/images/examples/ventilate.png)

**What for:** humidity of a room. From the limit on, "VENTILATE" and a drop with an exclamation mark appear in the
accent colour.

**Adapters:** a humidity sensor, from any adapter. No script is needed.

**Steps:**

1. Copy the template "Ventilation hint".
2. Set the parameters in the tag dialog:
   - **label**: name of the room
   - **humidity**: humidity in percent
   - **limit**: from this value on the hint (default 65)
3. Change the text "VENTILATE" in the editor if you like.

The limit compares numbers. If the sensor gives the humidity as text, it does not work reliably.

**Trigger:** On change, **Triggering states** the humidity sensor, **Minimum interval** 30 min, **Quiet time** 22:00
to 06:00, **At most per day** 24.

## Battery watch

![Battery watch in 296x128, 400x300 and 640x384](../../docs/images/examples/battery-watch.png)

**What for:** devices with a low battery and devices without a connection, at the top the two counters (from 1 in the
accent colour), below them the devices.

**Adapters:** `device-watcher`. It collects the devices of many adapters in the lists `devices.lowBatteryList` and
`devices.offlineList`.

**Steps:**

1. Select the adapters of the devices in the adapter `device-watcher`.
2. Create the script `oepl-battery-watch`. In `CONFIG`:
   - `instance`: instance of `device-watcher`
   - `labels`: `{ offline: 'offline' }`, text after a device without a connection
   - `rows`: rows 1 to 12
3. Start the script. It reads both lists at the start and on every change. The columns of the lists have different names
   depending on the language of `device-watcher`; the script takes the first text as the device name and the last value
   as the battery level.
4. Copy the template "Battery watch".

**Trigger:** On change, **Triggering states** `0_userdata.0.oepl.battery_watch.lowCount` and
`0_userdata.0.oepl.battery_watch.offlineCount`, **Minimum interval** 60 min, **At most per day** 12. If only a battery
level changes, it comes along with the next sending.

**Script:** [`oepl-battery-watch.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.js),
[`oepl-battery-watch.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-battery-watch.blockly.xml)

## Grill thermometer

![Grill thermometer in 296x128, 400x300 and 640x384](../../docs/images/examples/grill.png)

**What for:** up to two probes with temperature and target. From the target on, the temperature appears in the accent
colour.

**Adapters:** the grill thermometer, for example through `mqtt` or an own adapter. No script is needed.

**Steps:**

1. Copy the template "Grill thermometer". Small tags show only the first probe; the template then has only its
   parameters.
2. Set the parameters in the tag dialog:
   - **name1**, **name2**: name of the probe, for example "Steak" and "Grill"
   - **temp1**, **temp2**: temperature
   - **target1**, **target2**: target as a number (default 56 and 250)
   - **unit**: unit, default ` °C`
3. With one probe delete the row of the second in the editor (name, temperature, target), then its parameters.

**Trigger:** In an interval, **Schedule** "Every n minutes" with **Interval (min)** 15, **At most per day** 40. After
grilling back to "Only by command".

## Server status

![Server status in 296x128, 400x300 and 640x384](../../docs/images/examples/server-status.png)

**What for:** load of CPU, memory and storage in percent with bars, below them the last backup. From 90 % on, the value
appears in the accent colour.

**Adapters:** an adapter with values in percent, for example `proxmox` (`proxmox.0.node_<name>.cpu`,
`proxmox.0.node_<name>.memory.used_lev`, `proxmox.0.storage.<storage>.used_lev`). No script is needed.

**Steps:**

1. Copy the template "Server status".
2. Set the parameters in the tag dialog:
   - **cpu**, **ram**, **disk**: load in percent
   - **lastBackup**: time of the last backup as a timestamp. Without a suitable state create an own one without a
     value; the template then shows "Backup -".
   - **dateFormat**: format of the time, default `DD.MM. hh:mm`

**Trigger:** In an interval, **Schedule** "Cron expression" `0 */2 * * *`, **At most per day** 12.

## Device status with device-reminder

![Device status in 384x168](../../docs/images/examples/device-status-384x168.png)

**What for:** washing machine, dryer or dishwasher: status, progress as a bar and time left. After the end "Done"
stays until the next start, at most 12 hours.

**Adapters:** `device-reminder`. It detects start and end from the power consumption, but knows neither progress nor
time left. The script estimates both from the length of the last run: progress in steps of 25 %, time left rounded up
to 10 minutes. So the tag does not send on every reading.

**Steps:**

1. Create the device in `device-reminder` and let it run once. Only then is there a last run time; during the first run
   the time left stays `--`.
2. Create the script `oepl-device-progress`. In `CONFIG`:
   - `device`: the device, for example `device-reminder.0.Washing machine`
   - `labels`: `{ running: 'Running', done: 'Done', off: 'Off' }`
   - `doneHours`: how long "Done" stays
3. Start the script. It reads the text for "running" from the settings of `device-reminder` and calculates on every
   change and every 5 minutes.
4. Copy the template "Device status" and set **status**, **progress** and **remaining** in the tag dialog to
   `0_userdata.0.oepl.device_progress.status`, `.progress` and `.remaining`. The text " min left" is changed in the
   editor at the value `remaining` (field **Unit**).

**Trigger:** On change, **Minimum interval** 10 min, **At most per day** 48. A run of 2.5 hours gives about 16 sends.
Once the limit is reached, the adapter sends changes again only the next day, and until the next change the tag shows the
old time left instead of "Done". So the limit has to be enough for all runs of a day.

**Script:** [`oepl-device-progress.js`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.js),
[`oepl-device-progress.blockly.xml`](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/examples/scripts/oepl-device-progress.blockly.xml)

The pictures are drawn by the renderer of the adapter with invented test values of the templates.