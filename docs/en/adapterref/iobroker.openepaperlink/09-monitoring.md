---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/09-monitoring.md
title: Monitoring
hash: HN2ou1rSlSq7Ilx7LF02wzJvaeiGKJP1lBQesvJo6uk=
---
# surveillance

[Back to overview](/#/adapters/openepaperlink) | Back: [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md) | Next:
[Script interface](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)

The adapter monitors access points and labels. It issues a warning in the log and in the ioBroker notifications when

- an access point crashes,
- its radio module remains offline,
- an access point is unreachable,
- an access point no longer reports any tag,
- a single tag stays silent, or
- the battery of a tag is low.

You don't need to set anything up. The switches are in the **Monitoring** tab of the instance settings. If you wish, the adapter can send the notifications itself via a messenger adapter such as Telegram ([Own messages](#eigene-nachrichten)). For each tag it estimates how long the battery will last ([Battery forecast](#batterie-prognose)) and checks the radio link ([Radio check](#funk-check)).

!["Monitoring" tab](../../../de/docs/images/de/monitoring.png)

| Field                                                                                        | Default | Meaning                                       |
| -------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- |
| Warn if no label reports to an AP (min after the expected check-in, 0 = automatic, -1 = off) | 0       | Buffer after the expected check-in, see below |
| Notice of new firmware (GitHub)                                                              | off     | Ask about new firmware once a day             |

## Notifications

These events are sent to the ioBroker notification system (bell in the admin), one message per event:

| Category                                   | When                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------- |
| No label reports (`apNoCheckin`)           | All observed labels of an AP are overdue.                                                 |
| Access point crashed (`apCrash`)           | An AP has restarted after a crash.                                                        |
| Radio module not online (`apRadioDown`)    | The radio module of an AP has not been online for more than 10 min.                       |
| A label does not report (`tagNoCheckin`)   | A label stays silent while others on the same AP are reporting.                           |
| Battery low (`tagLowBattery`)              | The voltage of a tag is below the limit from the **Connection** tab (once per incident).  |
| Access point unreachable (`apUnreachable`) | The adapter has not reached an AP for longer than the configured period (default 10 min). |
| AI image needs attention (`aiImage`)       | See [AI image](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md#fehler).       |

The adapter `notification-manager` can forward them, for example to Telegram (scope `openepaperlink`). Note: `notification-manager` removes a message from the admin after forwarding it, and `telegram` only delivers it to users who have system messages enabled; otherwise it is lost without any error. Simpler is the adapter's own sending (next section).

## Own messages

In the **Messages** section of the **Monitoring** tab, you choose the **messaging route**:

- **Only ioBroker notifications** (default): as above, the adapter sends nothing to the outside.
- **Own messages via a messenger adapter**: The adapter sends the messages itself via an instance of `telegram`, `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` or `gotify`.

![Section "Messages"](../../../de/docs/images/de/monitoring-messages.png)

| Field                                                 | Default            | Meaning                                                                                                                                                                 |
| ----------------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Messenger instance                                    | empty              | Instance of the messenger adapter                                                                                                                                       |
| Recipient                                             | empty              | Format of the messenger adapter; for Telegram the first name, the username only if the Telegram instance uses usernames; empty: all recipients of the messenger adapter |
| Additionally ioBroker notifications                   | on                 | The bell receives the messages as well                                                                                                                                  |
| Battery low, tag not reporting, access point problems | on                 | Events can be disabled individually, also for the bell                                                                                                                  |
| Back again (own messages only)                        | on                 | One message when an incident is over                                                                                                                                    |
| AP unreachable after (min)                            | 10                 | Period for "AP unreachable", 3 to 120                                                                                                                                   |
| At most messages per hour                             | 6                  | 1 to 30                                                                                                                                                                 |
| Hold back battery messages at night                   | on, 22:00 to 07:00 | Battery messages held back during the night are sent at its end                                                                                                         |

Use **Send test message** to check the instance and recipient, also before saving. Below it is the number of ongoing incidents.

Rules:

- **One message per incident** and, with **Back again**, one when it is over. A restart of the adapter does not repeat anything. When own sending is switched on and when a new recipient is added, a combined message with the ongoing incidents is sent once.
- Events within one minute are combined into one message, at most 1000 characters. Above the hourly limit they wait for the next hour; after 24 messages per day nothing more is sent until midnight.
- A tag or AP that comes and goes more than three times in one day only reports to the bell until the next day.
- **AP unreachable** is reported after the configured period, not during the AP's nightly restart (about 1 min). While an AP is unreachable, no individual messages from its tags are sent.
- **Battery low** is considered over when the voltage is at least 0.1 V above the limit for 48 h, or immediately after a battery change. Tags that report their voltage in steps (M2) measure at most "at least 2.6 V"; for them the monitoring uses at most 2.55 V as the limit.
- Messages name the tag by its name, or by MAC only if it has no name. IP addresses and hostnames never appear in them. An AP without its own key (key taken from the address) is named after its line in the list of APs, for example "AP 1".
- If the messenger adapter is not running, a message waits up to 15 min. If it rejects the message, the adapter warns once per hour in the log and does not retry.

Examples:

```
Etikett Pinnwand (AP nord): Batterie schwach, 2,35 V (Grenze 2,4 V). Bald wechseln.
AP nord: nicht erreichbar seit 14:02.
Wieder da: AP nord wieder erreichbar (nach 12 min).
```

With `notification-manager` and **Additionally ioBroker notifications**, messages arrive twice. The section then shows a hint: switch off the bell or unsubscribe `notification-manager` for the scope `openepaperlink`.

The figures are also available in states: `info.monitorOpen` (ongoing incidents), `info.monitorSentToday` (messages today), `info.monitorLastMessage` (time and text of the last message, without recipient).

## No label reports to an AP

A label at an access point is overdue when that AP's clock is past the expected check-in plus the buffer.
Automatically, the buffer is the longest sleep time reported by the AP + 5 min, but at least 10 min. The expected check-in is the one
the AP stated with its last message.

If all observed labels are overdue, `aps.<schlüssel>.health.noCheckin` becomes true, with a warning. Only a
newer message clears it. Observed labels are those that reported to the AP in the last 24 h,
and those that have not reported anywhere since their last message to this AP.
Labels that have moved to another AP still count here for 24 h with their last message; this is how a dead
radio module is detected.

## A single silent label

If a label does not report 60 min after its expected check-in (or after its usual interval, if that is longer,
at most 24 h) while other labels of its AP keep reporting, `tags.<MAC>.status.noCheckin` becomes true,
with a warning, once per label until its next message. Common causes: empty battery, label out of range,
label paired to a different AP.

The value -1 in the field "Warn if no label reports to an AP" switches off both warnings (AP and single
label). A value in minutes only replaces the automatic buffer of the AP warning; the single-label warning remains at 60 min.

## Battery forecast

The adapter records one value per day for each tag: voltage at the end of the day, lowest and highest voltage, temperature and signal. It only counts messages that the tag sent directly to an AP. The recording is stored in the data folder of the instance (`iobroker-data/openepaperlink.0/monitor/`, at most 400 days and 64 KiB per tag) and is deleted together with the tag.

The result appears in the tag dialog under **Battery and radio**, on the card in the row **Forecast** ("about 5 mo." or "replace"), and in `tags.<MAC>.status.batteryForecast*`.

![Section "Battery and radio"](../../../de/docs/images/de/battery-radio.png)

How the adapter calculates:

- Based on the daily values of the last 90 days (Theil-Sen, median of all pairwise slopes), with a range that contains the true slope with 80 % probability. The time until 2.2 V is the forecast, for example "Lasts about 5 months (3 to 9)".
- Days whose lowest temperature is more than 5 °C below the median are not counted: cold lowers the voltage temporarily.
- A figure only appears after 28 days with at least 14 daily values, so at the earliest four weeks after the update. Until then it shows "no statement, too little history".
- A **battery change** is a restart of the label with at least 0.1 V more. The forecast then starts again. If the voltage rises without a restart (recovery after cold), the dialog only shows "possible change".
- The straight line underestimates the steep end of the cells. The lower figure of the range is the more important one.

By type:

| Type                   | What the label reports                                 | Advertisement                                                                        |
| ---------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| M3 (nRF) and BLE       | Voltage in mV, measured without load                   | Figure with range and the note "measured without load, the end often comes suddenly" |
| Chroma                 | Voltage in mV, below about 2.65 V the value under load | Figure with range above 2.65 V, below that "battery in the critical range"           |
| M2 with voltage levels | only six levels from 2.15 to 2.6 V                     | Level text, no figure                                                                |
| M2 with UC8151         | only "good" (3.0 V) or "weak" (2.1 V)                  | "Battery good" or "Battery weak"                                                     |

**Why there is no figure for M2:** these labels only report levels, and almost the entire runtime is "at least 2.6 V". Between the first level below that and failure there are often only a few days, because the cell's voltage falls steeply at the end. A straight line through the levels therefore says nothing. The texts: 2.6 V "at least 2.6 V, no sign of an imminent end", 2.55 and 2.45 V "final phase, have a replacement ready", 2.35 and 2.25 V "change soon", 2.15 V "change now".

The end voltage of 2.2 V comes from the OpenEPaperLink wiki for Chroma; for M3 and BLE it is an assumption (same cell).

**Backup:** The ioBroker backup (`iobroker backup`, likewise the ioBroker backup of `backitup`) does not contain the data folder of the instance. After a restore the forecast starts again from the beginning, and the monitoring reports the ongoing battery incidents once more to the bell.

## Radio check

The value `RSSI` measures the label itself when it hears the AP. The radio check takes the median of the reports per day (only days with at least 12 reports):

- **poorly reachable** if the median on at least 3 of the last 7 days is below -85 dBm,
- back to **good** if at most 1 day is below that and the median of the 7 days is at least -82 dBm,
- **no statement** with fewer than 3 usable days.

The limit of -85 dBm is the same as the "weak signal" note in the web interface of the AP, not a measured link to failures; for Chroma (sub-GHz) the scale has not been checked. Result: `tags.<MAC>.status.signalCheck`, `weakSignal`, `rssiMedian`, shown in the dialog and on the map as "radio weak". There is no message for it. Help: another AP or another location; you change the AP in the label dialog under **Drawing AP**.

## Restarts and crashes

The adapter detects a restart from the AP's start time, even across a silent connection loss and a restart of the adapter. The cause is provided by `/sysinfo` and the AP's log (read at most twice per hour).

- A **crash** (panic, watchdog, brownout) sets `health.crashed`, `lastCrash`, `lastCrashText` and `crashCount`, with
  a warning and a notification.
- Nightly restarts, restarts on request and updates are only recorded in the log.
- The adapter does not report crashes that occurred before it knew the AP.
- If the **radio module** has not been online for more than 10 min, `health.radioDown` becomes true.

In "Polling" mode (tab **Connection**), only a new crash marker is noticed.

## Versions

The adapter reads the firmware, commit and radio module version of each AP from `/sysinfo`: when connecting, after a restart,
when the radio module reports online again, and once per hour. The values are shown in `aps.<schlüssel>.info.*`.

## Notice of new firmware

With the switch **Notice of new firmware (GitHub)** (default off), the adapter asks GitHub once a day, without
credentials, for the latest release (excluding drafts and pre-releases) of the repository set in the AP, and for
the list of label firmware, three requests in total. GitHub can see the address of your host in the process. The results are stored
in `aps.<schlüssel>.update.*` and `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**The adapter never downloads or installs firmware.** You perform the update yourself in the web interface of the AP.