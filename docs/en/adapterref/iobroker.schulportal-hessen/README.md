<img src="admin/Banner.png" alt="Banner" width="50%">

# ioBroker.schulportal-hessen

[![NPM version](https://img.shields.io/npm/v/iobroker.schulportal-hessen.svg)](https://www.npmjs.com/package/iobroker.schulportal-hessen)
![Stable](http://iobroker.live/badges/schulportal-hessen-stable.svg)
![Number of Installations](http://iobroker.live/badges/schulportal-hessen-installed.svg)

## Overview

This adapter reads data from [Schulportal Hessen](https://schulportal.hessen.de/) into ioBroker. Each instance connects to one school and one account; use another instance for an additional account. Available data depends on the school's enabled modules and your account permissions.

## Requirements

- Node.js 22 or newer, js-controller 7.2.2 or newer, and ioBroker Admin 8.3.5 or newer.
- An active Schulportal Hessen account and a school listed in the public school directory.

## Setup

1. In **Admin → Settings → Credentials**, create a **Custom** credential with your portal username in `login` and your password in `password`.
2. Keep the adapter instance running while configuring it. Under **Search schools by name, town, or ID**, enter at least two characters, then choose the school under **Select a matching school**. For a login link ending in `i=5202`, search for `5202`.
3. Select the credential and save. Optionally set a display name and a **Refresh interval** (5–1440 minutes; default: 60). A previously selected school remains available in the selector if the search changes or the directory is temporarily unavailable; its ID is shown if the label cannot be retrieved.

## Using the adapter

Look under `schulportal-hessen.<instance>` in the ioBroker object tree:

| Objects | Data |
| --- | --- |
| `profile` | Profile information, including name and school when available |
| `students.timetable`, `students.lessons` | Timetable and lesson data; for parent accounts, personal timetables and lessons appear under `students.<student>` when supported |
| `students.<student>.timetable.today`, `students.<student>.timetable.tomorrow`, `students.<student>.timetable.week.<weekday>` | Each day channel includes read-only `schoolStart` and `schoolEnd` states for the earliest valid lesson start and latest valid lesson end; values are empty when no valid time is available |
| `substitutions.today.json`, `substitutions.tomorrow.json` | Substitutions for today and tomorrow; only other available dates use date-named channels under `substitutions` |
| `calendar.portal`, `calendar.school` | Ongoing and upcoming portal and school-calendar events |
| `learningGroups` | Learning groups and assessments |
| `inbox` | Inbox messages and replies |
| `files` | File and folder information; files are not downloaded |

Write `true` to `info.refresh` to refresh immediately. For troubleshooting, check `info.connection`, `info.status`, `info.lastError`, and the affected data area's `status` and `lastUpdate`. Failed or incomplete reads keep the last successfully retrieved data for the same verified account. If authentication is no longer valid during a refresh, the remaining requests are stopped and the connection indicator becomes false. Repeated confirmed login rejections trigger a bounded delay before further attempts; correct the credential or wait for the next refresh.

## Privacy and limitations

The adapter does not send or edit portal content. Retrieving a conversation **may mark it as read** in the portal. The adapter stores personal data, including inbox messages, in ioBroker. Restrict access to these states and take care when sharing exports or backups. Login credentials stay in ioBroker's central credential store.

Use a separate adapter instance for a different account whenever possible. When the configured school or credential changes, the resolved login changes, or an account is removed, the adapter invalidates its previous current data before retrieving new account data. On the first upgrade, previously stored current data without verified ownership is also invalidated. Objects and user-configured history are retained; old object names, history databases and backups may still contain prior account information. Generated record IDs are kept where possible, and unrelated objects with colliding IDs are not adopted or overwritten.

## Admin system health

On compatible ioBroker Admin versions, the adapter provides `loginRejected` (repeated confirmed login rejection lasting at least 60 seconds) and `credentialUnavailable` (a confirmed missing or invalid configured credential lasting at least 60 seconds). Check the configured school and central credential; ordinary missing modules and temporary network errors do not produce these findings. The active finding clears when the relevant problem is resolved.

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (@Voodoo2man) Migrated development tooling to the shared ioBroker Oxlint/Oxfmt configuration and TypeScript 7.1.

### 0.3.0 (2026-12-23)

- (@Voodoo2man) Hardened authentication, account isolation, and generated state ownership; preserved school selection and improved shutdown handling.
- (@Voodoo2man) Added Admin system-health reporting for sustained configuration or authentication failures and updated compatible dependencies.

### 0.2.1 (2026-11-29)

- (@Voodoo2man) Kept today's and tomorrow's substitutions in their relative channels without duplicate date-named channels.

## License

[MIT License](https://github.com/Voodoo2man/ioBroker.schulportal-hessen/blob/main/LICENSE)

Copyright (c) 2026 Voodoo2man <Voodoo2man@outlook.de>