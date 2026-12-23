# ioBroker.anycubic-cloud

[![NPM version](https://img.shields.io/npm/v/iobroker.anycubic-cloud.svg)](https://www.npmjs.com/package/iobroker.anycubic-cloud)
[![Downloads](https://img.shields.io/npm/dm/iobroker.anycubic-cloud.svg)](https://www.npmjs.com/package/iobroker.anycubic-cloud)
[![Test and Release](https://github.com/hwiedermann/ioBroker.anycubic-cloud/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/hwiedermann/ioBroker.anycubic-cloud/actions/workflows/test-and-release.yml)

[Deutsche Anleitung](docs/de/README.md)

## Description

Reads the status of Anycubic 3D printers and the ACE Pro / ACE 2 Pro filament box from the Anycubic cloud:
print job, temperatures, fans, ACE slots and the filament used per slot; on a Kobra X also the channels built
into the print head. The adapter is read-only and sends no commands to the printer.

In addition it can

- send **Telegram notifications** (print finished, aborted, error, paused, token problems, token expires soon,
  connection lost during a print),
- warn in time before the **slicer token expires** (log, `info.tokenExpiring`, Telegram) and show the remaining
  days in the settings,
- record the **raw cloud messages** for troubleshooting and download them as an anonymized ZIP.

Tested with a [Kobra S1](https://www.anycubic.com/products/kobra-s1-combo) and ACE 2 Pro, manufacturer: [Anycubic](https://www.anycubic.com). Other models that work with the Anycubic app should work as well;
feedback is welcome.

> [!WARNING]
> Unofficial. Anycubic has no public API. The adapter uses the same cloud requests as Anycubic Slicer Next
> and loads the app credentials and certificates from the open source project
> [anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) at runtime. If Anycubic changes its
> cloud, the adapter may stop working.

The printer must be connected to the Anycubic cloud. In LAN-only mode it is not reachable.

## Installation

The adapter is in the ioBroker **latest** repository. In the admin, open "Adapters", search for
"anycubic" and install it (the latest repository must be selected in the system settings; the adapter is not in
the stable repository yet).

Requirements: Node.js 22.19 or newer, js-controller 6.0.11 or newer, Admin 7.6.20 or newer.

## Configuration

The instance settings have three tabs: **General** (token and intervals), **Notifications** (Telegram) and
**Raw data** (recording for troubleshooting). Layout and texts work on desktop and phone.

### General

The tab starts with short notes (read-only, cloud connection needed, token needed) and a button to the token
guide below.

| Setting | Description |
| --- | --- |
| Slicer token | Access token of Anycubic Slicer Next, see below |
| REST resync | Interval of the full resync via REST in minutes (default 10) |
| Token warning | Days before expiry (1–90, default 14) when `info.tokenExpiring` is set, a warning is logged and, if enabled, a Telegram message is sent; checked hourly while running. Outside the warning window the remaining validity is logged as info at start. Below it the remaining validity of the token is shown in days (`info.tokenDaysLeft`) |

### Notifications

The tab "Notifications" sends messages via a Telegram instance. Nothing is sent until a Telegram instance
is selected; until then the switches are greyed out, but already show their defaults. Each event has its own
switch and is reported once; the texts follow the ioBroker system language.

| Event | Default |
| --- | --- |
| Print finished (file, duration, filament used) | on |
| Print aborted (file, progress) | on |
| Print error (file, message of the printer) | on |
| Print paused, not by the user (file, reason) | off |
| Token problem (no connection to the cloud), with all-clear when the connection is back | on |
| Token expires soon: once on entering the warning window (see "Token warning") and again 3 days before, with the expiry date | on |
| Printer connection lost during a print, with all-clear when it is reachable again; switching the printer off while idle reports nothing | off |

### Raw recording

The tab "Raw data" can record every message of the Anycubic cloud unchanged. This helps to analyse
errors and to support printer models the adapter does not know well yet (for example the Kobra X or a second
ACE).

- One file per day in the data folder of the instance (`iobroker-data/anycubic-cloud.0/raw/`); the newest 7 days
  are kept, older ones are deleted. A day file is limited to 5 MB.
- The recording switches itself off exactly 7 days after it was switched on; what was recorded stays. With
  "Record continuously" it keeps running and the 7 days keep rotating.
- Messages are collected in memory and written once a minute, so the recording causes few write accesses, also
  on a Raspberry Pi with an SD card.
- **What is recorded:** printer status and error codes, temperatures, fans, light, ACE slots (material, colour,
  remaining amount), print progress, layers and times, firmware and slicer versions, Wi-Fi signal strength; in
  addition the serial number, the printer key, network addresses and the names of your print files and models.
- **Download raw data, anonymized** packs the days into a ZIP (date and time in the file name) and removes
  everything personal: serial number, printer key, printer name, network addresses, account data and links are
  deleted, file and model names become neutral placeholders (`file1.gcode`, `model1`), preview pictures are left
  out, printers are numbered (`printer1` …). What the printer does stays, that is what the analysis needs.
- **Download raw data, complete** is only meant for viewing your own data. It contains the serial number, the
  printer key, network addresses and the names of your files and models: please never post it.

To help: switch the recording on, let the error happen or let a print run, then download the anonymized file
and upload it in the [ioBroker forum test thread](https://forum.iobroker.net/topic/85723/) or attach it to a
[GitHub issue](https://github.com/hwiedermann/ioBroker.anycubic-cloud/issues/new) with a short description.

### Obtaining the token

Anycubic offers no API login with username and password. The adapter uses the access token that Anycubic
Slicer Next stores after you log in. It is valid for about 90 days.

> [!TIP]
> **Much easier since December 2026:** current slicer versions (checked with 2.0.0.7) write the token to their
> debug logs. The current `get-token.ps1` reads it from there, so **no dump file is needed anymore** in most
> cases: start the slicer, log in, run the script, paste the token. The dump file is only the fallback.

On Windows the script [`tools/get-token.ps1`](https://github.com/hwiedermann/ioBroker.anycubic-cloud/blob/main/tools/get-token.ps1)
does the work. It is not part of the npm package, download it from GitHub. It talks German on a German
Windows and English otherwise.

1. Start Anycubic Slicer Next and log in (the printer must show up there).
2. Run `powershell -ExecutionPolicy Bypass -File .\get-token.ps1` (or right-click, "Run with PowerShell").
3. The script guides you through three steps and asks when it needs you:
   - **Find the token:** It reads the slicer configuration first, then the slicer debug logs
     (`%APPDATA%\AnycubicSlicerNext\log\debug_*.log`): current slicer versions (checked with 2.0.0.7)
     write the token there in plain text, and the script takes the newest token that is still valid.
     Only if neither has one, the script explains how to create a dump file (Task Manager, tab
     "Details", right-click `AnycubicSlicerNext.exe`, "Create dump file") and waits for it. It finds the
     file in `%TEMP%` and shows its age: use only a dump file created after your last login in the slicer.
   - **Check online (optional, Enter = yes):** The script logs in to the Anycubic cloud once, like the
     adapter does at every start, so you know right away whether the token will work. For this it loads
     the slicer app credentials from the PyPI package `anycubic-cloud-api`, exactly like the adapter. The
     token is only sent to Anycubic. If PyPI or the cloud cannot be reached, the script says so clearly
     and asks whether to copy the token unchecked.
   - **Copy:** The token is copied to the clipboard. Paste it into the instance settings.
4. If you created a dump file, delete it afterwards, it contains your slicer login.

The script is not signed, so Windows may ask for confirmation (`Unblock-File .\get-token.ps1` or
"More info, Run anyway"). It reads large dump files (several GB) block by block.

Without the script: older slicer versions keep the token in plain text in
`%APPDATA%\AnycubicSlicerNext\AnycubicSlicerNext.conf` (`anycubic_cloud.access_token`). In a dump file
the token is a long string starting with `eyJ` and containing two dots. A dump file often holds the token
several times, partly cut off or followed by other characters; only a copy whose last part (the signature)
is exactly 342, 512 or 683 characters long is complete.

### Token rejected

The log then shows `token exchange rejected` and `info.status` is `token rejected`; `info.tokenExpiring` is
set as well. Get a fresh token as described above and use the online check of the script.

In December 2026 this was reported with Slicer 2.0.0.7 although the token had not expired (#49). The
cause was the token script up to then: from a dump file of this slicer version it could pick a copy with
extra characters at the end. Download the current `tools/get-token.ps1` and run it again.

The cloud can also reject a token that has not expired yet (seen in December 2026); a fresh token helps
here too. `info.tokenCertificate` shows the certificate the token is signed with. As long as the token
is rejected or the connection stays lost, the adapter repeats the warning in the log once an hour.

## States

One device per printer, named by its cloud ID.

| State | Description |
| --- | --- |
| `status` | idle, downloading, checking, leveling, heating, printing, paused, resuming, finished, stopping, stopped, error |
| `online`, `busy`, `model`, `firmware`, `firmwareUpdate` | Printer info |
| `unreachable` | Inverse of `online` (role `indicator.maintenance.unreach`), so vis and iot detect the online state |
| `light`, `lightBrightness` | Chamber light (the main light; a second light of type 3, the camera LED of the Kobra 3 V2, is ignored) |
| `job.*` | File, progress, remaining and elapsed time, layers, filament (mm, g, planned), start, end, pause reason |
| `temperature.*` | Nozzle and bed, current and target |
| `fan.*` | Part cooling, auxiliary and ACE fan |
| `ace.*` | Temperature, humidity, active slot, drying |
| `ace.slotN.*` | Color, material, SKU, remaining amount in %. `manual` is true for spools entered by hand without RFID; they have no remaining value. The same applies to printers that report 0 % for every RFID spool (Kobra 3 V2). |
| `head.*`, `head.slotN.*` | Kobra X only: the four channels built into the print head, with active slot and the same slot values as the ACE. With an ACE attached, channel 4 is the ACE feed. Created only if the printer reports them. |
| `usage.last`, `usage.history` | Filament used per slot for the last print and the last 30 prints (JSON) |
| `event.finished` | true when a print has finished, false when the next one starts |
| `message.*` | Last error or notice from the printer |
| `ai.*` | AI monitoring of the printer (enabled, sensitivity), if the printer has it |
| `statistics.*`, `storage.usedPercent` | Totals of the printer (prints, print time, material) and used storage |
| `info.connection`, `info.status`, `info.lastMessage` | Connection to the cloud, adapter status (e.g. `connected`, `token rejected`), time of the last MQTT message |
| `info.messageCounts` | Number of MQTT messages per type since the start (JSON), helps with troubleshooting |
| `info.tokenExpiry`, `info.tokenDaysLeft`, `info.tokenExpiring` | Token expiry |
| `info.rawRecording`, `info.rawSince` | State of the raw recording (off / until … / continuous) and its start |
| `info.tokenCertificate` | Certificate (kid) the token is signed with |

The printer sends temperatures often only while the app or slicer is open; otherwise the values are
updated by the REST resync.
If a print ends while the adapter is offline or restarting, the end is taken from the cloud's project list
at the next resync, so `status`, `event.finished` and the usage catch up.
The ACE temperature and humidity are taken from MQTT only: the REST response reports fixed values for them.
On a Kobra X the active slot follows the filament changes the printer reports during a print; the cloud's own
value goes stale during a print and is only used until the printer has reported one. Further ACE units beyond
the first are not read yet.

### Not supported

- Controlling the printer (pause, stop, light, drying). Possible via the cloud, but not implemented yet.
- Camera images. The cloud offers only a live stream, no snapshots.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.2 (2026-12-20)

- (hwiedermann) Light: some printers report a second light (Kobra 3 V2: type 3, which switches with the camera, most likely its LED). `light` and `lightBrightness` now follow only the main light; before they switched with the camera. Kobra S1 unchanged
- (hwiedermann) Fans: `fan.auxiliary` and `fan.ace` are also taken from the printer's report about once a minute, because the Kobra 3 V2 sends them only there. A fan message without these values no longer empties them
- (hwiedermann) ACE slots: a printer that reports 0 % for every RFID spool (Kobra 3 V2) has no real measurement, so `remaining` stays empty instead of showing 0 %. As soon as a unit reports a value above 0 (Kobra S1), 0 % is shown as it comes
- (hwiedermann) Raw data: the day file gets a marker line when the recording starts and stops (adapter start or stop, end of the 7 days), so a gap can be told from a quiet time
- (hwiedermann) Dependencies: mqtt 5.17.0

### 0.4.1 (2026-12-15)

- (hwiedermann) Settings page tidied up: the sections of each tab sit in frames, the notifications are split into two columns ("Print" and "Connection and token"), the three notes on the first tab are one info box
- (hwiedermann) The token field is a password field now, so the token no longer shows in plain text (for example on screenshots)
- (hwiedermann) Raw data: the note about the automatic switch-off after 7 days only shows when continuous recording is off
- (hwiedermann) The description in the adapter list names Anycubic printers in general, with ACE Pro and ACE 2 Pro, instead of only the Kobra S1
- (hwiedermann) The news in the update dialog are listed one change per line, also for 0.3.6 to 0.4.0

### 0.4.0 (2026-12-13)

- (hwiedermann) Telegram notifications: new tab "Notifications" with the Telegram instance and one switch per event (print finished, aborted, error, paused not by the user, token problem with all-clear, token expires soon, connection lost during a print with all-clear); texts in all ioBroker languages; nothing is sent without a selected instance
- (hwiedermann) Raw recording: new tab "Raw data" records the cloud messages, one file per day, the newest 7 days kept; switches itself off after 7 days unless "continuous" is set; download as ZIP, anonymized for sharing in the forum or on GitHub (no serial number, keys, network data, file or model names), or complete for your own use; the tab lists what the data contains
- (hwiedermann) Kobra X: the channels built into the print head are read as `head.*` (slots, active slot), also without an ACE; the active slot follows the filament changes reported during a print instead of the value that freezes after the first changes; progress updates without task ID are applied to the running job
- (hwiedermann) The log message for a rejected token now asks for the current `tools/get-token.ps1` from GitHub, since older versions could pick a damaged copy of the token
- (hwiedermann) The token expiry is now checked hourly, not only at start: `info.tokenDaysLeft` and `info.tokenExpiring` stay current and the warning comes even if the adapter runs for weeks; a token that expires while running stops the connection like an expired token at start; outside the warning window the remaining validity is logged once at start as info
- (hwiedermann) Admin: tabs with icons, notes as short lines in normal font size, a prominent button to the token guide, layout for phone and desktop; the remaining validity of the token in days is shown below the token warning, which now goes up to 90 days
- (hwiedermann) New state `<printer>.unreachable` (role `indicator.maintenance.unreach`), the inverse of `online`, so vis and iot detect the printer's online/offline status; the deprecated `online` (role `indicator.reachable`) stays for compatibility (#48)
- (hwiedermann) A print that ends while the adapter is offline or restarting (missed MQTT messages) is now closed on the next poll: the final result is read from the project list, so `status`, `event.finished` and the filament usage catch up instead of the job staying stuck on "printing"
- (hwiedermann) New state `info.tokenCertificate` shows the certificate (kid) the slicer token is signed with; this helps tell a certificate change on the cloud side apart from an expired token
- (hwiedermann) While a rejected/expired token or a long connection loss lasts, the warning with the fix hint is repeated once an hour instead of only once, so it is not missed in the log
- (hwiedermann) `tools/get-token.ps1`: reads the token from the slicer debug logs (`%APPDATA%\AnycubicSlicerNext\log\debug_*.log`), where newer slicer versions write it in clear text, so a dump file is only needed as a fallback; takes the newest still-valid token across all logs
- (hwiedermann) `tools/get-token.ps1`: picks only a complete token (exact signature length); with Slicer 2.0.0.7 it could take a copy with extra characters, which the cloud rejected (#49)
- (hwiedermann) `tools/get-token.ps1`: optional online check of the token, guided steps, German or English by system language, no longer fails on dump files over 2 GB

### 0.3.8 (2026-12-06)

- (hwiedermann) Kobra X: the ACE 2 Pro is read instead of the channels built into the print head (#43)
- (hwiedermann) Target temperatures are no longer cleared by messages that do not contain them (reported for Kobra 3 V2)
- (hwiedermann) A token rejected by the cloud is reported clearly (log error, `info.status` = `token rejected`, `info.tokenExpiring`), also while running: after 15 min without MQTT connection the login is checked
- (hwiedermann) `tools/get-token.ps1` reads large dump files block by block instead of running out of memory, and picks the complete token if a dump holds cut-off copies

### 0.3.7 (2026-10-31)

- (hwiedermann) Printer IDs from the cloud are restricted to letters, digits, `-` and `_`, every other character becomes `_`
- (hwiedermann) Adapter requires Node.js >= 22.19.0 now

### 0.3.6 (2026-10-27)

- (hwiedermann) Requests to the Anycubic cloud and to PyPI time out after 30 s instead of waiting indefinitely
- (hwiedermann) Printer IDs from the cloud are cleaned of forbidden characters before they are used as object IDs

### 0.3.5 (2026-10-08)

- (hwiedermann) ACE humidity no longer jumps to a fixed cloud value (e.g. 22 %) with every REST resync, only MQTT reports the real value

## License

GPL-3.0-or-later, see [LICENSE](LICENSE) and [COPYING](COPYING). Based on findings of the
[anycubic-cloud-api](https://pypi.org/project/anycubic-cloud-api/) project (GPL-3.0).

Copyright (c) 2026 Hendrik <iobroker@hwiedermann.de>