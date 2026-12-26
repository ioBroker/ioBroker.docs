---
chapters: {"pages":{"en/adapterref/iobroker.appliance-monitor/README.md":{"title":{"en":"ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/README.md"},"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md":{"title":{"en":"Development of ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md"}}}
---
# ioBroker.appliance-monitor

**Deutsche Anleitung: [doc/de/README.md](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/doc/de/README.md)**

> [!NOTE]
> **Parts of the code were written with AI assistance.** Every change is reviewed, tested and run in everyday use by the
> maintainer before it is released.

The adapter watches washing machines, tumble dryers, dishwashers and other household appliances through the power of
a smart plug (e.g. Homematic IP HmIP-PSM-CH, Shelly Plug, Tasmota) or through the appliance's status datapoint (e.g.
HomeConnect). It detects start, pause, end and abort and reports them by speech (Alexa, SayIt, Fully Kiosk) and by
message (WhatsApp, Telegram, Pushover, Signal, e-mail, Matrix, Discord, Pushsafer, ntfy). It can also show the message
as scrolling text on an Awtrix pixel clock.

The adapter controls no other devices. It writes datapoints only for its own functions (liveness query to the plug,
optional switch-off to save power). To switch on a lamp when the laundry is done, use the adapter's datapoints in a
script or scene (see [Connect scripts and scenes](#connect-scripts-and-scenes)).

For each run the adapter calculates runtime, consumption and cost. After two runs it knows the typical runtime and
tells you when the appliance will be finished.

## Contents

- [Supported devices](#supported-devices)
- [Installation](#installation)
- [Languages](#languages)
- [Set up the first appliance](#set-up-the-first-appliance)
- [How the adapter detects a run](#how-the-adapter-detects-a-run)
- [Learning run and threshold suggestions](#learning-run-and-threshold-suggestions)
- [Notifications](#notifications)
- [Texts and placeholders](#texts-and-placeholders)
- [Pause, power outage, abort, reminder](#pause-power-outage-abort-reminder)
- [Appliances without a smart plug](#appliances-without-a-smart-plug)
- [Datapoints](#datapoints)
- [History list for vis](#history-list-for-vis)
- [Connect scripts and scenes](#connect-scripts-and-scenes)
- [Apple Home and Google Home](#apple-home-and-google-home)
- [Development](#development)
- [Changelog](#changelog)
- [License](#license)

## Supported devices

The adapter works with any datapoint that reports the power in watts, or with a status datapoint of the appliance.
Tested and common examples:

| Device | Manufacturer | ioBroker adapter |
| --- | --- | --- |
| Homematic IP switch and measurement plug HmIP-PSM(-CH), tested | [eQ-3 Homematic IP](https://homematic-ip.com) | [hm-rpc](https://github.com/ioBroker/ioBroker.hm-rpc) |
| Shelly Plug S and other Shelly devices with power metering | [Shelly](https://www.shelly.com) | [shelly](https://github.com/iobroker-community-adapters/ioBroker.shelly) |
| Plugs with Tasmota firmware | [Tasmota](https://tasmota.github.io/docs/) | [sonoff](https://github.com/ioBroker/ioBroker.sonoff) |
| Appliances with Home Connect (status instead of power) | [Home Connect](https://www.home-connect.com) | [homeconnect](https://github.com/iobroker-community-adapters/ioBroker.homeconnect) |

## Installation

Install the adapter in the ioBroker admin under **Adapters** (search for "appliance-monitor"). Then add an instance.
Better not update while an appliance is running: the run continues after the restart, but the minutes of the restart
are missing from the runtime.

## Languages

The admin pages are available in English, German, Russian, Portuguese, Dutch, French, Italian, Spanish, Polish,
Ukrainian and Chinese.

Texts the adapter creates itself follow the ioBroker system language: German if the system language is German,
English otherwise. This covers the default notification texts, the words for durations, energy and money, status and
summary texts and the history list. Every one of these texts can be overwritten in the settings, in any
language. Datapoint names are available in all 11 languages. Log messages are always in English.

## Set up the first appliance

The settings have six tabs. Two of them are enough to start.

**Appliances tab**, add an appliance with "+":

1. **Name**: the adapter speaks and writes the appliance under this name, e.g. "Washing machine".
2. **Appliance type**: washing machine, tumble dryer, dishwasher or other appliance. The type sets matching defaults
   for the detection (table below). You can change every field later; an empty field takes the default.
3. **Power (W)**: select the power datapoint of the plug, e.g. `hm-rpc.1.<serial>.6.POWER`.
4. Save. Below the empty fields **Energy meter**, **Switch datapoint** and **Reachability** the adapter then shows
   matching datapoints of the same plug ("💡 found: …"). **Insert** applies one, **💡 Apply all suggestions** applies
   all of them. The adapter looks only next to the power datapoint: in its folder, then one folder up (there only
   datapoints whose name contains the device name, e.g. `Schalter-Trockner`; if the power lies in a channel such as
   `hm-rpc.1.<serial>.6` or `shelly.0.<id>.Relay0`, the whole device counts). An alias is also followed to its target
   device. If nothing fits, the field stays empty: choose by hand.
5. Under **Notifications**, tick which events the adapter speaks (🔊) and which it writes (💬).

**General tab**: enter the **electricity price per kWh**, otherwise the cost is always 0. If the currency field stays
empty, the adapter takes the currency from the ioBroker system settings.

Then set up an output: an Echo or SayIt in the **Speech output** tab, or a service with a recipient in the
**Messages** tab. The first notifications arrive with the next program.

What the other tabs contain:

| Tab | Content |
|---|---|
| Appliances | datapoints, detection, reminder, notifications and own texts per appliance |
| Texts | default texts for all appliances, status and summary texts |
| Speech output | Alexa, SayIt, Fully Kiosk, quiet hours and presence |
| Messages | layout, the services with their recipients, quiet hours, own datapoint |
| Words & units | how durations, energy, money, time and date are written |
| General | global settings (electricity price, currency, reminder, "almost done", power outage, automatic suggestions) and the HTML list for vis |

You can expand and collapse the sections in General, Texts, Speech output, Messages and Words & units. The admin
remembers in the browser which ones are open.

## How the adapter detects a run

The adapter reacts to every new power value and works with time windows. This suits plugs that send a value only
when the power changes.

In the admin, the section "Detection" groups the fields by the status they lead to: off and standby, running,
pause, finished, after "finished" and aborted.

- Start: the power stays above **Start above** for **Confirm start after** seconds. The adapter dates the start back
  to the first value above the threshold.
- End: the power stays below **End below** for **Confirm end after** seconds. This window must be longer than the
  longest pause in the program (soaking, pumping). The adapter dates the end back too, so the runtime is exact to the
  minute.
- False start: the adapter discards runs shorter than the **Minimum runtime**, e.g. short spikes when switching on.
- Restart: in status "finished", **Confirm restart after** replaces "Confirm start after". The anti-crease turns of a
  tumble dryer move the drum for a moment and do not start a new run.
- Off or standby: below **Off below** the appliance counts as switched off. This ends the status "finished" (if
  **End "finished" state** is set to automatic) and stops the reminders.

Defaults per appliance type:

| Type | Start above | confirmed after | End below | confirmed after | Off below | Minimum runtime | Restart in status "finished" |
|---|---|---|---|---|---|---|---|
| Washing machine | 10 W | 30 s | 4 W | 7 min | 0.8 W | 5 min | 30 s |
| Tumble dryer | 60 W | 60 s | 15 W | 5 min | 0.8 W | 10 min | 150 s |
| Dishwasher | 15 W | 60 s | 3 W | 15 min | 0.5 W | 15 min | 60 s |
| Other appliance | 20 W | 30 s | 5 W | 2 min | 0.5 W | 1 min | 30 s |

Homematic IP: the HmIP-PSM reports the power only when it changes by the transmit threshold (factory setting 10 W).
Set channel 6 "power change by … W" to 0.3 W in the CCU, otherwise the adapter does not see the switch-off.

The adapter saves its state continuously. After a restart of the adapter a running program continues.

## Learning run and threshold suggestions

The defaults fit many appliances. The adapter itself shows whether they fit yours.

### Learning run

In the appliance under "Detection", click **Start / stop learning run** (or set `<appliance>.control.learn` to true):

1. Switch the appliance off, start the learning run.
2. Switch the appliance on and start a program.
3. After the end, switch the appliance off or acknowledge. The learning run then stops by itself, after 12 hours at
   the latest.

After reloading the page, the fields show "💡 Learning run: …" with a suggestion or "✅ Learning run: matches the set
value". If a step is missing, e.g. switching off, only the matching suggestion is missing. Notifications work as usual
during the learning run.

### Suggestions from everyday use

Without a learning run the adapter still records the power while idle and after the end, short spikes without a
program start, the longest pause per run and the runtimes. If a set value does not match, a 💡 suggestion appears
below the field, and `<appliance>.suggestions.*` holds text, count, JSON and one number per value. This needs at least
3 runs, about 20 minutes idle and 10 minutes in status "finished".

Fields without a suggestion show how the value fits the collected data:

- "✅ fits (3 runs, sensible 9–59 W)": the value lies in the sensible range. The range starts above the measured
  level with a margin on purpose – a value just above the measurement would delay the end
- "ℹ️ sensible 9–59 W (3 runs)": outside the range, but not wrong enough for a suggestion
- "⏳ not enough data yet (1 of 3 runs)": the adapter is still collecting

The check uses the value in the field, also before saving.

The adapter never changes anything by itself. **💡 Apply all suggestions** fills in all suggestions and saves.
**Discard suggestions** hides them until a different value results and deletes the learning run result. **Automatic
suggestions** in the General tab switches the suggestions off completely; the learning run still works.
`control.resetStats` deletes statistics and collected run data.

The buttons **Insert** and **Apply all suggestions** save at once, together with all other changes on the page, and
reload the page. The adapter restarts for a moment, as after "Save". The reason: the admin page does not reliably take
values from buttons inside the appliance list into the fields.

## Notifications

### Events

Per appliance and event you choose whether the adapter speaks and whether it writes:

| Event | When |
|---|---|
| Start | program detected |
| End | program finished |
| Reminder | not emptied yet, every *x* minutes, at most *n* times (General tab, per appliance adjustable) |
| Abort | switched off after less than half the typical runtime, or paused too long |
| Almost done | this many minutes before the estimated end, as set in the General tab (0 = off) |
| Pause, resumed | plug or `control.pause` during the run |
| Power outage, power restored | plug unreachable or back again |
| Plug off | plug switched off to save power (only with "Switch off via", default: no notification) |

### Speech output

**Alexa** (adapter alexa2): select an Echo or a group per row, with volume and an optional time window "Active from …
to". **As announcement with chime** uses `Commands.announcement` instead of `speak`.

With a group (e.g. "Home", a multiroom device in alexa2) the adapter speaks on each Echo of the group separately, at
the volume of the group row. Through the group itself, alexa2 would set the volume only on the first Echo. If an Echo
also has its own row, its own volume and time apply, and each Echo speaks only once.

**SayIt**: SayIt turns the text into an audio file and plays it on many devices, among them Sonos, Google Home,
Chromecast, HEOS, Kodi and the browser. Sonos works only through SayIt: the datapoint `sonos.X.root.<ip>.tts` plays
audio files, not text, and Sonos speakers do not speak through alexa2 (tested with an Arc). The Sonos adapter needs
the web adapter entered, without authentication.

Google speakers (Nest Mini, Nest Audio, Nest Hub) also speak through SayIt, with the chromecast adapter behind it. A
short tone plays before the announcement, and music stops. For Apple's HomePod there is no usable way to speak from
ioBroker (see [Apple Home and Google Home](#apple-home-and-google-home)).

**Fully Kiosk Browser** (adapter fullybrowser, Plus license): speaks on wall tablets. Enter one tablet per row, e.g.
`fullybrowser.0.Tablet-Hall`, optionally with a time window. The adapter writes the text to `Commands.textToSpeech`.
Set the volume on the tablet or via `Commands.setAudioVolume`.

**Quiet hours and presence**: during quiet hours the adapter does not speak; messages still arrive. A presence
datapoint allows speech only when it is true or a number above 0 (e.g. number of people at home). **Send speech later**
repeats the announcement as soon as the quiet hours are over.

### Messages and recipients

Every service needs the matching ioBroker adapter with a working instance: `whatsapp-cmb` for WhatsApp, `signal-cmb`
for Signal, `telegram`, `email`, `pushover`, `discord`, `matrix-org`, `pushsafer`, `ntfy-client`. The instance
list in the admin stays at "none" until that adapter is installed. Every service has a **Recipients** table. Each row gets its own message. **Only for appliances** limits a row to some
appliances ("All" = every appliance); if you rename an appliance, the log shows a warning at start. The name of a row
appears only in the log and in the `outputs.*` switches.

| Service | Recipient | Several people |
|---|---|---|
| WhatsApp, Signal (CallMeBot) | phone number (empty = number of the instance); Signal needs the UUID | the CallMeBot key works for one number, so one instance per person (`whatsapp-cmb.1` …) |
| Telegram | user names separated by commas or group chat ID (`-100…`); empty = everyone registered with the bot | users must be registered with the bot |
| E-mail | address (empty = default of the instance); several separated by commas = one shared mail | one row per person = one mail per person |
| Pushover | device names separated by commas (empty = all) | |
| Discord | user ID or `server ID/channel ID` | users must share a server with the bot |
| Matrix | none, the room of the instance applies | more rooms = more instances |
| Pushsafer | device ID, group ID `gs…` or `a` = all (empty = instance) | via a device group |
| ntfy (ntfy-client) | topic (empty = default topic of the instance) | everyone who subscribes to the topic gets the message |

**Pushover**: priority, sound and expiry apply to all events. Priority −2 appears only in the list, −1 is quiet,
0 normal, 1 high (also during the phone's quiet hours), 2 emergency: Pushover repeats the message every *x* seconds
(at least 30) until you acknowledge it in the app or the maximum duration (up to 3 h) runs out. "Aborted" gets at
least priority 1. After the expiry (30 min to 3 days) Pushover deletes the message from the devices, so that e.g.
"started" does not stay around; with priority 2 it does not apply.

**Pushsafer**: sound and priority (empty = setting of the instance). **ntfy**: priority 1–5, text with Markdown.

For Pushover, Pushsafer and ntfy, **Advanced settings** shows own values per event; "as general" takes the value from
above.

**Quiet hours for messages**: own times, independent of speech. With **Send message later** you get only the latest
notification per appliance after the quiet hours, with the suffix "(at 23:40)". Anything already done is dropped: if
you emptied the machine already, "is finished" no longer arrives. The adapter never sends reminders later. Waiting
notifications survive a restart.

**Awtrix** (adapter awtrix-light for Awtrix 3, e.g. Ulanzi TC001, or awtrix-ng for Awtrix NG): shows the text message
as scrolling text. Emojis and highlighting are dropped, several lines become one. You set the instance, how often the
text scrolls through, an icon and **Keep showing**: the message then stays until someone presses the middle button.
The "💬 Text message" checkboxes of the appliances and the quiet hours for messages apply.

**Own datapoint**: the adapter also writes the message text to a datapoint of your choice, e.g. for vis.

### Layout

Under **Layout** in the Messages tab, valid for all services:

- a header, e.g. `🏠 Home`, optionally with a divider below;
- an emoji before every notification, selectable per event (if a text already starts with an emoji, the adapter adds
  none);
- `*bold*` with asterisks as in WhatsApp, in all texts. The adapter converts it per service.

| Service | Header | `*bold*` |
|---|---|---|
| WhatsApp | own line, divider | stays `*bold*` |
| Telegram | bold, divider | bold (HTML) |
| Pushover | in the title: `Header – appliance` | bold (HTML) |
| E-mail | heading, line; subject `Emoji Header – appliance` | bold, plus a table with start, end, runtime, consumption, cost (can be switched off) |
| Discord | heading (`##`) | `**bold**` |
| Pushsafer | in the title: `Header – appliance` | without asterisks |
| ntfy | in the title: `Header – appliance` | bold (Markdown) |
| Signal, Matrix | own line, divider | without asterisks |

Speech gets neither asterisks nor emojis, the own datapoint gets the text without asterisks.

A notification in WhatsApp looks like this:

```
🏠 Home
---------------
✅ *Washing machine* is finished: 1:19 h, 0.88 kWh, 0.26 EUR
```

## Texts and placeholders

### Where a text comes from

Every event has two texts: 🔊 for speech and 💬 for messages. If 💬 stays empty, the adapter writes the 🔊 text too.
Separate texts make sense when the message should contain more than the announcement, e.g. consumption and cost, or
when you format it with `*bold*`.

The adapter takes the first text that is not empty:

1. the text in the appliance (Appliances tab, section "Texts"),
2. the text in the **Texts** tab (applies to all appliances),
3. the built-in default text.

To change the wording for all appliances, do it once in the Texts tab. A text in the appliance is for exceptions, e.g.
when the tumble dryer should not mention cost.

The built-in default texts (English; with German system language the German ones):

| Event | Default text |
|---|---|
| Start | `{name} has started.` |
| End | `{name} is finished. Runtime {duration}, consumption {energy}, cost {cost}.` |
| Reminder | `Reminder: {name} has been finished for {sinceEnd} and is not emptied yet.` |
| Abort | `{name} was aborted after {duration}.` |
| Almost done | `{name} will be finished in about {remaining}.` |
| Pause | `{name} is paused.` |
| Resumed | `{name} is running again.` |
| Power outage | `{name}: power outage, the program is interrupted.` |
| Power restored | `{name} has power again and continues.` |
| Plug off | `{name}: plug switched off to save power.` |

### The placeholders

A placeholder stands in curly braces; the adapter replaces it with the current value when sending. The examples show
the English default spelling; the Words & units tab sets how durations, energy, money and time are written.

| Placeholder | Content | Example |
|---|---|---|
| `{name}` | name of the appliance | Washing machine |
| `{start}` | start time | 14:05 |
| `{end}` | end time | 15:24 |
| `{time}` | time of sending | 15:24 |
| `{date}` | date of the run (end, else start, else today) | 06/12 |
| `{duration}` | runtime in words, without pauses | 1 hour 19 minutes |
| `{durationShort}` | runtime short | 1:19 h |
| `{runtime}` | runtime so far of a running program | 45 minutes |
| `{paused}` | duration of the pause or power outage | 12 minutes |
| `{remaining}` | estimated remaining time | 25 minutes |
| `{estimatedEnd}` | estimated end time | 15:30 |
| `{typical}` | typical runtime (median of the last 10 runs) | 1 hour 20 minutes |
| `{sinceEnd}` | how long the appliance has been finished | 30 minutes |
| `{energy}` | consumption in words | 0.88 kilowatt-hours |
| `{kwh}` | consumption as a number in kWh | 0.88 |
| `{cost}` | cost in words | 26 cents |

`{remaining}`, `{estimatedEnd}` and `{typical}` exist only after two complete runs. For appliances with a status
datapoint, the remaining time comes from the appliance if you entered a remaining time datapoint.

### Which placeholders each event fills

`{name}`, `{time}`, `{date}` and `{typical}` are always there. The others depend on the event:

| Event | Also filled |
|---|---|
| Start | `{start}`, `{remaining}`, `{estimatedEnd}` |
| End, abort | `{start}`, `{end}`, `{duration}`, `{durationShort}`, `{energy}`, `{kwh}`, `{cost}` |
| Reminder | `{end}`, `{sinceEnd}` |
| Almost done | `{start}`, `{runtime}`, `{remaining}`, `{estimatedEnd}` |
| Pause, power outage | `{start}`, `{runtime}`, `{remaining}`, `{estimatedEnd}` |
| Resumed, power restored | `{start}`, `{paused}`, `{runtime}`, `{remaining}`, `{estimatedEnd}` |

A placeholder without a value becomes empty. The adapter removes double spaces and spaces before punctuation.
`{name} started, remaining {remaining}.` becomes "Washing machine started, remaining 1 hour 20 minutes." after two
runs, but "Washing machine started, remaining." on the first run. So use a placeholder only in events that fill
it, and add remaining-time details only after two runs.

### Raw values for your own wording

The placeholders in words bring their own units ("25 minutes"). To write the unit yourself, use the raw values. They
contain only the number:

| Raw value | Content | Example |
|---|---|---|
| `{durationMin}` | runtime in minutes | 79 |
| `{durationH}`, `{durationM}` | hours and remaining minutes of the runtime | 1 and 19 |
| `{remainingMin}` | remaining time in minutes | 25 |
| `{sinceEndMin}` | minutes since the end | 30 |
| `{typicalMin}` | typical runtime in minutes | 80 |
| `{whValue}` | consumption in Wh | 880 |
| `{kwhValue}` | consumption in kWh | 0.88 |
| `{costValue}` | cost as a number | 0.26 |
| `{currency}` | currency | EUR |

The raw values are filled for the same events as their counterparts in words.

### Examples

Short announcement, detailed message:

```
🔊 {name} is finished.
💬 *{name}* is finished: {durationShort}, {kwhValue} kWh, {costValue} {currency}
```

speaks "Washing machine is finished." and writes "*Washing machine* is finished: 1:19 h, 0.88 kWh, 0.26 EUR".

Start with estimated end (useful once the typical runtime is known):

```
{name} running since {start}, finished at about {estimatedEnd}.
```

Reminder with time:

```
{name} has been finished since {end}, that is {sinceEnd} already.
```

Tumble dryer without cost, as a text in the appliance:

```
{name} is finished after {duration}.
```

An announcement in Italian with raw values:

```
{name} ha finito dopo {durationMin} minuti.
```

### Words & units

The adapter builds the placeholders in words from the words in this tab. `{n}` stands for the number. Empty fields
take the default of the system language (German or English).

| Field | English default | Affects |
|---|---|---|
| 1 hour, several hours | `{n} hour`, `{n} hours` | `{duration}`, `{remaining}`, `{typical}`, `{sinceEnd}`, `{paused}`, `{runtime}` |
| 1 minute, several minutes | `{n} minute`, `{n} minutes` | as above |
| Joiner hours ↔ minutes | a space | "1 hour 5 minutes"; with ` and ` it becomes "1 hour and 5 minutes" |
| Less than 1 minute | `less than 1 minute` | durations below one minute |
| Short form below 1 h | `{m} min` | `{durationShort}`, datapoints `runtimeText`, `remainingText` |
| Short form from 1 h | `{h}:{mm} h` | as above; `{mm}` has two digits |
| Below 100 Wh, from 100 Wh | `{n} watt-hours`, `{n} kilowatt-hours` | `{energy}` |
| Decimal separator | `.` | all numbers with decimals |
| Amount, amount below 1 | depends on the currency, e.g. `{n} euros`, `{n} cents` | `{cost}`; `-` in "amount below 1" writes small amounts in the main currency too |
| Time | 24h | `{start}`, `{end}`, `{time}`, `{estimatedEnd}`; 12h gives "3:24 PM" |
| Date | `DD/MM` | `{date}`; tokens `DD`, `MM`, `YYYY`, `YY` |
| Suffix when sent later | `(at {time})` | appended to notifications sent later; a single space switches it off |

The adapter knows the words for francs, euros, pounds and dollars (francs/centimes, euros/cents, pounds/pence,
dollars/cents). For other currencies the currency sign follows the amount.

Example Italian: `{n} ora`, `{n} ore`, `{n} minuto`, `{n} minuti`, joiner ` e `. 65 minutes become "1 ora e 5 minuti".

### Status and summary texts

The status texts fill the datapoint `<appliance>.statusText`. The datapoint `status` always keeps the English values
(`running`, `finished` …), so scripts can rely on them.

The summary texts build `summary.text`, e.g. "Washing machine running, about 25 min left, Tumble dryer is finished".
Only `{name}` is available here, plus `{remaining}` in the short form in the text "Running, remaining time known".

Column names and look of the history list are in the General tab, see [History list for vis](#history-list-for-vis).

## Pause, power outage, abort, reminder

**Pause**: if the plug is switched off during the run (enter the **Switch datapoint** for this) or `control.pause` is
set to true, the status changes to "paused". When switched on again, the same run continues; the pause does not count
as runtime. If it lasts longer than **Max. pause**, the run ends as aborted.

**Power outage**: without protection, a power outage during a program pause would trigger a false "finished" after
"Confirm end after", and washing on would start a new run. The **Reachability** datapoint of the plug prevents this,
e.g. `hm-rpc.1.<serial>.0.UNREACH` (Homematic), `shelly.0.<device>.online` (Shelly) or `sonoff.0.<device>.alive`
(Tasmota). **Unreachable when** "automatic" reads UNREACH = true and online/alive = false as unreachable.

During the interruption the status is "interrupted", no "finished" arrives, and the time does not count as runtime.
When the plug comes back, the same run continues. After **Power outage: max. interruption of a run** (General tab,
default 720 minutes, adjustable per appliance) the run ends as aborted; 0 switches the detection off.

**Liveness query (Homematic IP)**: a HmIP hub does not notice by itself that a plug has lost power. In a test UNREACH
stayed false for more than 30 minutes after unplugging, even with a few missed status reports. Only when the hub sends
something to the plug and gets no answer does it set UNREACH, after about 40 seconds. The **liveness query** uses
exactly this: if the plug stays silent for 5 minutes during a run, the adapter writes the **Query value** to the
selected datapoint, then every 5 minutes while the silence lasts. While reports arrive and during pauses it does not
query.

The datapoint must not switch anything. On the HmIP-PSM(-CH) a virtual channel works, e.g.
`hm-rpc.1.<serial>.5.STATE` with the value `false`: the three virtual channels 3–5 are linked with OR by default,
channel 3 holds the relay, and a `false` on channel 5 changes nothing. To be completely safe, set the logic link of
channel 5 to "inactive" in the CCU. The adapter suggests such a channel below the field (Insert), but does not apply
it with "Apply all suggestions". It refuses the switch datapoint as query datapoint. The query works only together with
the **Reachability** datapoint.

If the whole ioBroker was off, the adapter subtracts the time it was off after the start (from 3 minutes). If the
machine kept running during that time, the runtime ends up a bit short. The consumption is correct if you entered an
energy meter.

**Lost reports (weak radio)**: radio plugs like the HmIP-PSM send power and energy meter in one report. With weak
reception and interference from motor or heating element, such reports get lost, often in the phases with high power
(heating, spinning). Without a remedy, the adapter then sees only the quiet values and reports "finished" too early.
With an **Energy meter** entered and the checkbox **Use the energy meter to confirm the end** (default: on):

- When a report arrives after a gap, the adapter calculates the average power in the gap from the meter reading. If
  it is above "End below" and the meter rose by at least 1 Wh, the appliance was still running. The adapter postpones
  the end, and the log shows "Still running: energy meter +… Wh …".
- If "Confirm end after" has expired, but the last report is older than 3 minutes and the appliance is still on (power
  at least "Off below"), the adapter waits for the next report. Its meter reading decides. After 30 minutes at the
  latest the adapter reports "finished" anyway.
- The consumption in the gaps counts towards the run.

A rule of thumb for reception (RSSI in the CCU, no official values): −20 to −60 dBm excellent, −61 to −75 good,
−76 to −85 fair, −86 to −95 critical. A mains-powered HmIP device as router in between ("device acts as router") or
the hub closer to the appliance improves it.

**Save power (optional)**: with **Switch off via** and **Switch off after (min)**, the adapter switches the plug off
when the appliance has been in status "off" (below "Off below") for that long. It never switches during a run, a
pause, in standby, while "finished" or during a learning run. Shortly before switching it reads the power once more;
if it has risen, the time starts again. It switches once per off phase. With a switch datapoint entered, it notices
when the plug is switched on again and counts anew. The switch-off does not trigger a pause, because no run is active.

You switch the plug back on yourself, via app, the button on the plug or a script. Without power the machine cannot
report a run. On the HmIP-PSM(-CH) channel 3 is the usual switch channel (`hm-rpc.1.<serial>.3.STATE`, value
`false`); the adapter suggests it, but does not apply it with "Apply all suggestions". It refuses the same datapoint as
the liveness query. A notification comes only if speech or message is ticked for **Plug off**; the log always shows
it.

**Abort**: with **Detect abort**, a run counts as aborted when the appliance is switched off after less than half the
typical runtime.

**Reminder and acknowledge**: after "finished" the adapter reminds you until the appliance is switched off or
`control.confirm` is set, e.g. with a vis button or an Alexa routine. If **End "finished" state** is set to
"manually", only `control.confirm` counts, and switching off is ignored.

### Power outages and plug problems

The following points come from tests with the HmIP-PSM-CH (firmware 2.22.8) on a washing machine. Other smart plugs and
actuators (Shelly, Tasmota, other HmIP devices) may behave similarly; this is not tested.

**After plugging back in, the relay is off.** On the HmIP-PSM the "action on power supply" is "off" by default. If
the power came back during a run, the adapter then sees a pause until someone switches the plug on. With the action
set to "on" in the CCU, the run continues at once.

**The energy meter starts at 0 after a power loss.** The adapter notices this (meter lower than at the start) and
calculates the consumption of this run from the reported power values. It is then only as accurate as these values.

**The plug measures but sends no power anymore.** After a hard power outage under load, the HmIP-PSM-CH kept measuring
in a test (the meter rose), but sent no more power changes, only when switching. Restarting the plug and new settings
did not help at once; relay off and on again helped after about 15 minutes. During this time the run is invisible to
the adapter, or it reports "finished" because the last value was below "End below". With an energy meter entered, the
end check (see "Lost reports") catches part of this.

**The power measurement can break.** Unplugging and plugging in under inductive load (motor) can produce voltage
spikes that destroy the measuring part of the plug. It then shows 0 mA and 0 W although the voltage (about 230 V) is
correct.

**How to tell the two cases apart:** switch the plug off and on again; on the HmIP-PSM the energy meter comes with
the switch report.

- Meter rose while the appliance was running: the measurement is fine, only sending hangs.
- Meter stands still although the appliance was running: the measurement is broken.

A reading of 0 W right after plugging in often comes from the start report with the relay off and says nothing about
the measurement.

## Appliances without a smart plug

In the appliance, set **Detect via** to "Appliance status datapoint", e.g. for HomeConnect (Bosch, Siemens, Neff,
Gaggenau) `…BSH_Common_Status_OperationState`. Each state has a list of values separated by commas. The adapter
compares the whole value or the last part after the dot, not case-sensitive:

| State | Default (HomeConnect) | Effect |
|---|---|---|
| running | Run | start or resume after pause |
| paused | Pause, ActionRequired | pause |
| finished | Finished | end |
| aborted | Aborting, Error | abort |
| off / emptied | Inactive, Ready, Off | after "finished": done; during the run: abort |

With **Remaining time from the appliance** (e.g. `…BSH_Common_Option_RemainingProgramTime`, in seconds or minutes),
remaining time, progress and "almost done" come from the appliance. Without a smart plug there are no thresholds and
no learning run, and only an energy meter you entered delivers the consumption. Notifications, reminders, pauses and
statistics work the same as with a plug.

## Datapoints

Per appliance under `appliance-monitor.0.<appliance>.`:

| Datapoint | Content |
|---|---|
| `status` | off, standby, running, paused, interrupted, finished, aborted |
| `statusText` | the same status as text (Texts tab) |
| `running`, `paused`, `finished`, `unreachable` | true/false |
| `lastEvent`, `lastEventAt` | last event (start, pause, resume, outage, outageEnd, end, abort, soon, reminder, plugOff, done) and time |
| `lastMessage` | last sent text |
| `power` | current power |
| `runtime`, `runtimeText` | runtime in minutes or as text |
| `remaining`, `remainingText`, `progress`, `estimatedEnd` | remaining time, progress in %, estimated end |
| `startedAt`, `endedAt` | times of the last run |
| `energyRun`, `costRun` | consumption and cost of the last run |
| `stats.*` | number of runs, total consumption and cost, typical runtime, history as JSON, HTML and table for vis |
| `suggestions.*` | threshold suggestions and learning run result |
| `control.confirm` | acknowledge (emptied) |
| `control.pause` | manual pause |
| `control.mute` | mute the notifications of this appliance |
| `control.learn` | start or stop a learning run |
| `control.resetStats` | delete statistics |

For all appliances together:

| Datapoint | Meaning |
|---|---|
| `summary.text` | summary as text, e.g. "Washing machine running, about 25 min left, Tumble dryer is finished" |
| `summary.anyRunning` | true while any appliance is running |
| `summary.anyFinished`, `summary.finishedNames` | true if an appliance is finished and not emptied yet; names separated by commas |
| `summary.anyAborted`, `summary.abortedNames` | true if an appliance aborted and is not switched off or acknowledged yet; names |
| `summary.anyPaused`, `summary.pausedNames` | true if an appliance is paused or interrupted (power outage); names |

With these, a script for several appliances needs only one trigger, e.g. hall lamp red on `summary.anyAborted` = true.

### Switch outputs on and off

For each output you set up, the adapter creates a switch (true = used):

- `outputs.alexa`, `outputs.sayit`, `outputs.fully`, `outputs.awtrix`, `outputs.whatsapp`, `outputs.pushover` … for
  a whole service,
- `outputs.<service>_<name>`, e.g. `outputs.whatsapp_anna`, for a recipient row with a name.

This way you can, e.g. from vis or an Alexa routine, switch off WhatsApp for one person while they are on holiday. The
settings still decide what is set up. The adapter deletes switches of outputs that no longer exist at start.

## History list for vis

`stats.historyHtml` contains the last runs of an appliance as a ready-made list. In vis-2 a widget "basic – HTML"
with the content `{appliance-monitor.0.washing_machine.stats.historyHtml}` is enough. The list brings its own
styling; you need no CSS block in vis.

Above the table are the filter buttons All, Completed and Abort, each with the number of runs, and a search field. It
shows only rows that contain the typed text, e.g. `05/12` or `14:`. Aborted runs are marked red. A click on a column
title sorts descending (▼), the second ascending (▲), the third by date again, newest first.

You set everything in the **General** tab, section **Customize HTML list**:

| Area | Content |
|---|---|
| Content | number of runs, text for an empty list, currency for costs |
| Columns | name of each column and whether it is shown. Default: Date, Start, End, Duration, kWh, Cost. The Abort column (✖) is off. |
| Controls | switch filter buttons, search field and sorting on and off one by one, button labels |
| Appearance | colors, font size and style, padding, row height, divider, alignment per column |
| Custom CSS | own rules that the adapter appends to the list |

Empty fields take the default. After saving, the adapter rewrites the lists.

Two checkboxes decide which CSS comes along:

| Include style | Include custom style | Result |
|---|---|---|
| on | off | built-in look |
| on | on | built-in look; the custom CSS adds to or overrides single rules |
| off | on | only the custom CSS |
| off | off | only the table, the look comes from vis |

This way you keep a completely own look in the adapter, without CSS in the vis editor. The adapter always delivers the
rules that the filter buttons and the search field need to work. Without the built-in look the buttons get a simple
border, the selected one is bold and underlined.

The classes for custom CSS: `.apm-list` (everything), `.apm-bar` (buttons, selected button: `input:checked+label`),
`.apm-search`, `.apm-tbl` (table), `tr.apm-done` and `tr.apm-abort`, for the columns `.apm-c-date`, `.apm-c-start`,
`.apm-c-end`, `.apm-c-duration`, `.apm-c-energy`, `.apm-c-cost` and `.apm-c-aborted`, for an empty list
`td.apm-empty`.

Example of a light, completely own look ("Include style" off, "Include custom style" on):

```css
/* frame of the list */
.apm-list { font-family: Arial, sans-serif; color: #1f2d3d; background: #f4f7fa; padding: 10px; border-radius: 10px; height: 100%; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box; }

/* filter buttons and search field */
.apm-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0; }
.apm-bar label { padding: 6px 14px; border: 1px solid #2b7bb9; border-radius: 20px; color: #2b7bb9; background: #fff; font-size: 15px; text-decoration: none; font-weight: 400; }
.apm-bar input:checked + label { background: #2b7bb9; color: #fff; text-decoration: none; }
.apm-bar label.apm-l-abort b { color: #d64545; }
.apm-bar input:checked + label b { color: #fff; }
.apm-search { margin-left: auto; padding: 6px 12px; border: 1px solid #b8c4d0; border-radius: 20px; font-size: 15px; }

/* table with a fixed header while scrolling */
.apm-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; }
.apm-tbl { width: 100%; border-collapse: collapse; font-size: 15px; font-variant-numeric: tabular-nums; }
.apm-tbl th { position: sticky; top: 0; background: #2b7bb9; color: #fff; text-align: left; padding: 8px 12px; font-weight: 600; }
.apm-tbl td { padding: 8px 12px; border-bottom: 1px solid #dde4ea; background: #fff; }

/* stripes (the js classes stay correct after filtering) */
.apm-tbl tbody tr:nth-child(even) td, .apm-js .apm-tbl tbody tr.apm-even td { background: #eef3f7; }
.apm-js .apm-tbl tbody tr.apm-odd td { background: #fff; }

/* columns */
.apm-tbl .apm-c-energy, .apm-tbl .apm-c-cost { text-align: right; }
.apm-tbl .apm-c-aborted { text-align: center; }
.apm-tbl td.apm-c-date { color: #6b7b8c; }

/* aborted runs, sort arrow, empty list */
.apm-tbl tr.apm-abort td { color: #d64545; }
.apm-tbl tr.apm-abort td:first-child { box-shadow: inset 4px 0 0 #d64545; }
.apm-tbl th .apm-arrow { margin-left: 4px; font-size: .8em; }
.apm-tbl td.apm-empty { text-align: center; font-style: italic; color: #6b7b8c; }
```

Every rule starts with `.apm-…`, because the style applies to the whole vis page. The adapter removes any `<` in the
CSS.

The filter buttons work with CSS alone. The search field and sorting need a small script inside the list; vis-2 runs
it. If it does not run, the search field stays hidden and the list is sorted by date.

`stats.historyTable` delivers the same runs as JSON for table widgets, always with all columns.

## Connect scripts and scenes

Anything beyond a notification belongs in a script, a scene or Blockly. The adapter's datapoints are made for this.

Hall lamp green while an appliance is finished (JavaScript adapter; the lamp datapoints are an example):

```js
on({ id: 'appliance-monitor.0.summary.anyFinished', change: 'ne' }, obj => {
    setState('hue.0.Hall.on', obj.state.val);
    if (obj.state.val) {
        setState('hue.0.Hall.hue', 120);
    }
});
```

The same in Blockly: the block "Event: if object" (category Trigger) reacts to
`appliance-monitor.0.summary.anyFinished`, "was changed". Inside, "control" (category System) sets `hue.0.Hall.on` to
the block "value" from the category Trigger. Below, "if" (category Logic) checks the same value and sets
`hue.0.Hall.hue` to 120 with a second "control".

To take it over: in the Blockly editor, paste this text via the import icon in the toolbar, then select the
datapoints of your own lamp.

```xml
<xml xmlns="https://developers.google.com/blockly/xml">
  <block type="on_ext" x="20" y="20">
    <mutation xmlns="http://www.w3.org/1999/xhtml" items="1"></mutation>
    <field name="CONDITION">ne</field>
    <field name="ACK_CONDITION"></field>
    <value name="OID0">
      <shadow type="field_oid">
        <field name="oid">appliance-monitor.0.summary.anyFinished</field>
      </shadow>
    </value>
    <statement name="STATEMENT">
      <block type="control">
        <mutation xmlns="http://www.w3.org/1999/xhtml" delay_input="false"></mutation>
        <field name="OID">hue.0.Hall.on</field>
        <field name="WITH_DELAY">FALSE</field>
        <value name="VALUE">
          <block type="on_source">
            <field name="ATTR">state.val</field>
          </block>
        </value>
        <next>
          <block type="controls_if">
            <value name="IF0">
              <block type="on_source">
                <field name="ATTR">state.val</field>
              </block>
            </value>
            <statement name="DO0">
              <block type="control">
                <mutation xmlns="http://www.w3.org/1999/xhtml" delay_input="false"></mutation>
                <field name="OID">hue.0.Hall.hue</field>
                <field name="WITH_DELAY">FALSE</field>
                <value name="VALUE">
                  <block type="math_number">
                    <field name="NUM">120</field>
                  </block>
                </value>
              </block>
            </statement>
          </block>
        </next>
      </block>
    </statement>
  </block>
</xml>
```

The same without a script with the scenes adapter: a scene "Hall green" with the trigger
`appliance-monitor.0.summary.anyFinished` = true and a scene "Hall off" with the same trigger = false.

To make a lamp blink, use its own effect (Hue "alert", Tasmota "Scheme", Shelly effects) instead of fast on and off
switching from a script.

More triggers:

| Purpose | Datapoint |
|---|---|
| do something when a specific appliance is finished | `<appliance>.lastEvent` = end |
| hint in vis while the machine needs emptying | `<appliance>.finished` |
| display "running, 25 min left" | `summary.text` or `<appliance>.remainingText` |
| progress bar | `<appliance>.progress` |
| emptied via button or Alexa routine | `<appliance>.control.confirm` = true |

Conditions like presence, time of day or darkness, resetting after "emptied" and restoring the previous lamp state
belong in the script or scene.

## Apple Home and Google Home

The adapter does not talk to Apple Home or Google Home directly. Through the `summary` datapoints and the appliance
datapoints you can still show the notifications there.

**Apple Home** (adapter yahka): create a device in yahka, e.g. "Laundry done", as a **contact sensor** with
`appliance-monitor.0.summary.anyFinished` as value for "ContactSensorState" (true = 1 = open, with conversion
depending on the yahka version). In the Home app, switch on the notifications for this sensor. iPhone and Apple Watch
then notify as soon as the sensor is "open". Not tested. The same works with `summary.anyAborted` or
`<appliance>.running`. Speech on the HomePod is not possible this way: Apple offers no way to have a free text
announced from outside.

**Google Home**: the Nest speakers speak through SayIt (see [Speech output](#speech-output)). For the Google Home app,
share the datapoints through the iot adapter (ioBroker.pro), e.g. `summary.anyFinished` as a sensor. Whether and how
the app notifies depends on Google and is not tested.

On the phone, notifications arrive more reliably through the messaging services, on the iPhone e.g. Pushover
(priority 1 also comes through during the phone's quiet hours), Telegram, WhatsApp or Signal.

## Development

Building, tests and the release process are described in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.11

- Fields "Off below" and "End below" no longer wait forever for readings when the appliance drops to 0 W right after
  the end (nothing to measure, any value fits); they now show ✅ with that reason
- Learning-run hint reads "measured after the end: 0.7 W" so the measurement is not mistaken for a value to enter
- README: every message service needs its ioBroker adapter installed (`email`, `whatsapp-cmb` …)
- Decimal values can be typed into the power fields (W), the electricity price and the maximum pause: the admin's number
  field deleted the decimal point while typing (0.7 became 7), these fields are now plain text fields; comma or point
  both work

### 0.3.10

- Compact mode allowed (the adapter can run inside the js-controller process)
- Type checking of the JavaScript sources with TypeScript (`npm run check`, also in GitHub Actions); typed adapter settings
- Datapoint suggestions (energy meter, switch, reachability) search only next to the power datapoint: its folder, then one
  folder up with the device name in the datapoint name; aliases are followed to their target device. Deeply nested
  structures (e.g. `alias.0.House.Floor.Room.Dryer.Power`) no longer get datapoints of other devices suggested; if nothing
  fits, the hint says so

### 0.3.9

- Log messages are always in English (before: German with German system language)
- Objects that are no longer used but have custom settings (history, InfluxDB, SQL …) are kept, with a warning in the log
- Values of other adapters are only used when confirmed (`ack`); values from `0_userdata.0` and `javascript` are
  taken as they are
- Time values from the settings are limited to what a timer can hold (about 24.8 days)
- Names of `info` and `info.connection` are updated on start
- German guide moved to `doc/de`, development notes to `DEVELOPMENT.md`; note on AI assistance in the README

### 0.3.8

- Datapoint names in all 11 languages (before only English and German)
- Suggestion datapoints start with 0 instead of null, `progress` has the role `value` instead of `level` (it is
  read-only); existing installations are updated on start

### 0.3.7

- Datapoint `status` now has the role `text` instead of `state` (every state needs a valid role); existing
  installations are updated on start

### 0.3.6

- Releases are now published from GitHub with provenance (npm trusted publishing)
- The news list in io-package.json only contains versions available on npm

### 0.3.5

- "Off below": the sensible range also fits appliances that draw a little power while switched off (e.g. 0.2 W)

### 0.3.4

- Admin: times under the threshold fields (ranges, suggestions, reasons) are shown in seconds like the fields themselves,
  so you can compare them directly
- "Off below" no longer calls a correct value too high because of single readings while the appliance switches off

### 0.3.3

- Admin: fields without a threshold suggestion now show whether the value fits the collected data – ✅ with the
  sensible range, ℹ️ outside of it, ⏳ while there are not enough runs yet. The range never starts at the raw
  measurement, so it does not tempt you to set a too tight value

### 0.3.2

- Admin: input fields share a row evenly – one field takes the full width, two take half each, three a third, four a
  quarter; on narrow screens they wrap to two per row or one. Buttons and the per-event rows keep their layout
- Hidden fields no longer leave an empty gap
- Labels and hints of the emoji, status value, sound and priority fields are now translated

### 0.3.1

- Admin: the section "Detection" is sorted by status with subheadings (off and standby, running, pause, finished,
  after "finished", aborted); **Max. pause**, **End “finished” state** and **Detect abort** moved there, the section
  "Reminder" keeps the reminder fields
- Power saving hint names the field "Off below (W)" instead of a "standby power" that does not exist

### 0.3.0

- First public release
- Detects start, pause, end and abort of appliances from the power of a smart plug (or from a status datapoint)
- Voice output (Alexa, SayIt, Fully Kiosk Browser, Awtrix) and messages (WhatsApp, Telegram, Signal, Pushover,
  Pushsafer, ntfy, e-mail, Matrix, Discord) with quiet times and recipient tables
- Learning run and threshold suggestions, energy and cost per run, history as JSON, table and HTML list for vis
- Power outage detection, liveness check and optional power saving at the plug
- Admin in 11 languages; texts the adapter creates follow the system language (German or English)

## License

MIT License

Copyright (c) 2026 Kespri <kespri@protonmail.com>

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