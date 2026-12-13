---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/09-monitoring.md
title: Monitoring
hash: pd8YIqoiziD2OPOI52IquW5gJbFJzFv4bJfzoiPxe1c=
---
# surveillance

[Back to overview](/#/adapters/openepaperlink) | Back: [Data points](/#/docs/adapterref/iobroker.openepaperlink/08-states.md) | Next:
[Script interface](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)

The adapter monitors access points and labels. It issues a warning in the log and in the ioBroker notifications when

- an access point crashes,
- its radio module remains offline,
- no label reports to an access point any more, or
- a single label stays silent.

You do not need to set up anything. The switches are located in the **Monitoring** tab of the instance settings.

!["Monitoring" tab](../../../de/docs/images/de/monitoring.png)

| Field                                                                                        | Default | Meaning                                       |
| -------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- |
| Warn if no label reports to an AP (min after the expected check-in, 0 = automatic, -1 = off) | 0       | Buffer after the expected check-in, see below |
| Notice of new firmware (GitHub)                                                              | off     | Ask about new firmware once a day             |

## Notifications

These events are sent to the ioBroker notification system (bell in the admin), one message per event:

| Category                                 | When                                                                                |
| ---------------------------------------- | ----------------------------------------------------------------------------------- |
| No label reports (`apNoCheckin`)         | All observed labels of an AP are overdue.                                           |
| Access point crashed (`apCrash`)         | An AP has restarted after a crash.                                                  |
| Radio module not online (`apRadioDown`)  | The radio module of an AP has not been online for more than 10 min.                 |
| A label does not report (`tagNoCheckin`) | A label stays silent while others on the same AP are reporting.                     |
| AI image needs attention (`aiImage`)     | See [AI image](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md#fehler). |

The adapter `notification-manager` can forward them, for example to Telegram (scope `openepaperlink`). Note:
`notification-manager` removes a message from the admin after forwarding it, and `telegram` delivers it only to users
with system messages enabled; otherwise it is lost without an error.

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