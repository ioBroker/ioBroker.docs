---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
---
# Monitoring

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md) | Next:
[Script interface](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)

The adapter watches access points and tags. It warns in the log and in the ioBroker notifications when

- an access point crashes,
- its radio module stays offline,
- no tag checks in at an access point any more, or
- a single tag stays silent.

You do not have to set anything up. The switches are in the tab **Monitoring** of the instance settings.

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
| AI picture needs attention (`aiImage`) | See [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md#errors). |

The adapter `notification-manager` can forward them, for example to Telegram (scope `openepaperlink`). Note:
`notification-manager` removes a message from the admin after forwarding it, and `telegram` delivers it only to users with
system messages switched on. Otherwise it is lost without an error.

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