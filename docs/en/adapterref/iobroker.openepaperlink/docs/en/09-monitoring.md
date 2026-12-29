---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# Monitoring

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md) | Next:
[Script interface](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)

The adapter watches access points and tags. It warns in the log and in the ioBroker notifications when

- an access point crashes,
- its radio module stays offline,
- an access point is not reachable,
- no tag checks in at an access point any more,
- a single tag stays silent, or
- the battery of a tag is low.

You do not have to set anything up. The switches are in the tab **Monitoring** of the instance settings. If you like, the
adapter sends the messages itself through a messaging adapter such as Telegram
([Messages through a messaging adapter](#messages-through-a-messaging-adapter)). For every tag it estimates how long the
battery lasts ([Battery forecast](#battery-forecast)) and checks the radio ([Radio check](#radio-check)).

![Tab "Monitoring"](../../docs/images/en/monitoring.png)

| Field | Default | Meaning |
|---|---|---|
| Warn when no tag checks in at an AP (min after the expected check-in, 0 = automatic, -1 = off) | 0 | Buffer after the expected check-in, see below |
| Hint on new firmware (GitHub) | off | ask once a day for new firmware |

## Notifications

These events go to the notification system of ioBroker (bell in the admin), one message per event:

| Category | When |
|---|---|
| No tag checks in (`apNoCheckin`) | All watched tags of an AP are overdue. |
| Access point crashed (`apCrash`) | An AP has restarted after a crash. |
| Radio not online (`apRadioDown`) | The radio module of an AP has been offline for more than 10 min. |
| A tag does not check in (`tagNoCheckin`) | A tag stays silent while other tags at the same AP report. |
| Battery low (`tagLowBattery`) | The voltage of a tag is below the threshold from the tab **Connection** (once per incident). |
| Access point not reachable (`apUnreachable`) | The adapter cannot reach an AP for longer than the set time limit (default 10 min). |
| AI picture needs attention (`aiImage`) | See [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md#errors). |

The adapter `notification-manager` can forward them, for example to Telegram (scope `openepaperlink`). Note:
`notification-manager` removes a message from the admin after forwarding it, and `telegram` delivers it only to users with
system messages switched on. Otherwise it is lost without an error. The adapter's own messages are simpler (next section).

## Messages through a messaging adapter

In the section **Messages** of the tab **Monitoring** you choose the **Way of the messages**:

- **Only ioBroker notifications** (default): as above, the adapter sends nothing outside.
- **Own messages through a messaging adapter**: the adapter sends the messages itself through an instance of `telegram`,
  `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` or `gotify`.

![Section "Messages"](../../docs/images/en/monitoring-messages.png)

| Field | Default | Meaning |
|---|---|---|
| Messaging instance | empty | Instance of the messaging adapter |
| Recipient | empty | Format of the messaging adapter; for Telegram the first name, the user name only when the telegram instance uses user names; empty: all recipients of the messaging adapter |
| Also ioBroker notifications | on | The bell keeps getting the messages |
| Battery low, Tag does not check in, Access point problems | on | Events can be switched off one by one, also for the bell |
| Back to normal (own messages only) | on | One message when an incident is over |
| AP not reachable after (min) | 10 | Time limit for "AP not reachable", 3 to 120 |
| At most messages per hour | 6 | 1 to 30 |
| Hold battery messages at night | on, 22:00 to 07:00 | Battery messages from the night window come at its end |

**Send test message** checks instance and recipient, also before saving. Below it you see the number of open incidents.

Rules:

- **One message per incident** and, with **Back to normal**, one when it is over. A restart of the adapter repeats
  nothing. When you switch the own messages on and for a new recipient, one summary of the open incidents goes out once.
- Events of one minute go out together in one message, at most 1000 characters. Above the limit per hour they wait for the
  next hour; after 24 messages a day nothing goes out until midnight.
- A tag or AP that comes and goes more than three times in a day reports only to the bell until the next day.
- **AP not reachable** comes after the time limit, not at the nightly restart of the AP (about 1 min). While an AP is not
  reachable, there are no single messages of its tags.
- **Battery low** is over when the voltage stays at least 0.1 V above the threshold for 48 h, or at once after a battery
  change. Tags that report their voltage in steps (M2) measure at most "at least 2.6 V"; for them the monitoring takes at
  most 2.55 V as threshold.
- Messages name the tag by its name, only without a name by its MAC. IP addresses and host names are never in them. An
  AP without its own key (key from the address) is named there by its row in the list of APs, for example "AP 1".
- If the messaging adapter is not running, a message waits up to 15 min. If it refuses the message, the adapter warns once
  an hour in the log and does not try again.

Examples:

```
Tag Pinboard (AP north): battery low, 2.35 V (threshold 2.4 V). Replace soon.
AP north: not reachable since 14:02.
Back: AP north reachable again (after 12 min).
```

With `notification-manager` and **Also ioBroker notifications**, messages arrive twice. The section then shows a hint:
switch the bell off or unsubscribe `notification-manager` from the scope `openepaperlink`.

The numbers are also in states: `info.monitorOpen` (open incidents), `info.monitorSentToday` (messages today),
`info.monitorLastMessage` (time and text of the last message, without recipient).

## No tag checks in at an AP

A tag is overdue at an access point when its clock is past the expected check-in plus buffer. Automatically, the buffer is
the longest sleep time of the AP + 5 min, at least 10 min. The expected check-in is the one that the AP named with the
last report.

If all watched tags are overdue, `aps.<key>.health.noCheckin` becomes true, with a warning. Only a newer report takes it
back. Watched are the tags that have reported at that AP in the last 24 h, and the tags that have not reported anywhere since their last report at this AP. Tags that have moved to another AP still count
here for 24 h with their last report. This way a dead radio module is noticed.

## A single silent tag

If a tag does not report 60 min after its expected check-in (or after its usual interval if that is longer, 24 h at most)
while other tags of its AP keep reporting, `tags.<MAC>.status.noCheckin` becomes true, with a warning, once per tag until
the next report. Common reasons: battery empty, tag out of range, tag paired at another AP.

The value -1 in the field "Warn when no tag checks in at an AP" switches off both warnings (AP and single tag). A value in
minutes replaces only the automatic buffer of the AP warning. The single warning stays at 60 min.

## Battery forecast

The adapter records one value a day per tag: voltage at the end of the day, lowest and highest voltage, temperature and
signal. It counts only reports the tag gave directly to an AP. The recording is in the data folder of the instance
(`iobroker-data/openepaperlink.0/monitor/`, per tag at most 400 days and 64 KiB) and disappears with the tag.

The result is shown in the tag dialog under **Battery and radio**, on the card in the row **Forecast** ("about 5 mo." or
"replace") and in `tags.<MAC>.status.batteryForecast*`.

![Section "Battery and radio"](../../docs/images/en/battery-radio.png)

How the adapter calculates:

- A line through the daily values of the last 90 days (Theil-Sen, median of all pairwise slopes), with a range that
  contains the true slope with 80 %. The time until 2.2 V is the forecast, for example "Lasts about 5 months (3 to 9)".
- Days whose lowest temperature is more than 5 °C below the median do not count: cold lowers the voltage for a while.
- A number comes only after 28 days with at least 14 daily values, so at the earliest four weeks after the update. Before,
  it says "no statement, too little history".
- A **battery change** is a restart of the tag with at least 0.1 V more. Then the forecast starts again. If the voltage
  rises without a restart (recovery after cold), the dialog only shows "possible change".
- The line underestimates the steep end of the cells. The lower number of the range is the more important one.

By kind of tag:

| Kind | What the tag reports | Shown |
|---|---|---|
| M3 (nRF) and BLE | voltage in mV, measured without load | number with range and the note "measured without load, the end often comes suddenly" |
| Chroma | voltage in mV, below about 2.65 V the value under load | number with range above 2.65 V, below "Battery in the border range" |
| M2 with voltage steps | only six steps from 2.15 to 2.6 V | step text, no number |
| M2 with UC8151 | only "good" (3.0 V) or "weak" (2.1 V) | "Battery good" or "Battery weak" |

**Why no number for M2:** these tags report only steps, almost the whole time "at least 2.6 V". Between the first step
below and the failure there are often only a few days, because the voltage of the cell drops steeply at the end. A line
through the steps tells nothing. The texts: 2.6 V "at least 2.6 V, no sign of an early end", 2.55 and 2.45 V "last phase,
have a replacement ready", 2.35 and 2.25 V "replace soon", 2.15 V "replace now".

The end voltage of 2.2 V comes from the OpenEPaperLink wiki for Chroma; for M3 and BLE it is an assumption (same cell).

**Backup:** the ioBroker backup (`iobroker backup`, as well as the ioBroker backup of `backitup`) does not contain the data
folder of the instance. After a restore the forecast starts again, and the monitoring reports the open battery incidents
once more to the bell.

## Radio check

The value `RSSI` is measured by the tag itself when it hears the AP. The radio check takes the median of the reports of
each day (only days with at least 12 reports):

- **poorly reachable** when the median is below -85 dBm on at least 3 of the last 7 days,
- **good** again when at most 1 day is below and the median of the 7 days is at least -82 dBm,
- **no statement** with fewer than 3 usable days.

The limit of -85 dBm is the same as the hint "weak signal" in the web interface of the AP, not a measured relation to
failures; for Chroma (Sub-GHz) the scale is not checked. Result: `tags.<MAC>.status.signalCheck`, `weakSignal`,
`rssiMedian`, in the dialog and on the card as "Weak radio". There is no message for it. Help: another AP or another
place; you change the AP in the tag dialog under **Drawing AP**.

## Restarts and crashes

The adapter detects a restart by the start time of the AP, even across a silent connection loss and a restart of the
adapter. `/sysinfo` and the log of the AP give the reason (read at most twice per hour).

- A **crash** (panic, watchdog, brownout) sets `health.crashed`, `lastCrash`, `lastCrashText` and `crashCount`, with a
  warning and a notification.
- Nightly restarts, restarts on request and updates appear only in the log.
- Crashes from the time before the adapter knew the AP are not reported.
- If the **radio module** is offline for more than 10 min, `health.radioDown` becomes true.

In the mode "Polling" (tab **Connection**), only a new crash mark is noticed.

## Versions

The adapter reads firmware, commit and radio module version of every AP from `/sysinfo`: when connecting, after a restart,
when the radio module reports online again, and once per hour. The values are in `aps.<key>.info.*`.

## Hint on new firmware

With the switch **Hint on new firmware (GitHub)** (default off), the adapter asks GitHub once a day, without credentials,
for the newest release (without drafts and pre-releases) of the repository set in the AP and for the list of tag firmware,
three requests in total. GitHub sees the address of your host. Results are in `aps.<key>.update.*` and
`tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**The adapter never downloads or installs firmware.** You do the update yourself in the web interface of the AP.