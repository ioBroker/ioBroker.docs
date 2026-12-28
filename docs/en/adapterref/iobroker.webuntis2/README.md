![WebUntis2](docs/webuntis2-readme-banner.png)

# ioBroker.webuntis2

[![NPM version](http://img.shields.io/npm/v/iobroker.webuntis2.svg)](https://www.npmjs.com/package/iobroker.webuntis2)
![Number of Installations](http://iobroker.live/badges/webuntis2-stable.svg)
![Number of Installations](http://iobroker.live/badges/webuntis2-installed.svg)

WebUntis2 connects ioBroker with WebUntis. It retrieves timetables for a
student or family account and makes them available in ioBroker for
visualizations, notifications, and automations.

## What the adapter provides

- School search by school name, city, or address
- Simple school selection during setup
- Central ioBroker login credential selection, with legacy credential fallback until validation
- A connection test before saving
- Timetables for today, tomorrow, and the current week
- Lesson details such as subject, teacher, room, class, time, and status, with available long names in additional states
- Information about changes, substitutions, and cancelled lessons
- Daily summaries with lesson counts, school times, subjects, and changes
- Current and next lesson information, including the remaining time
- Current and upcoming school holidays
- Upcoming exams, including subject, date, and start and end times
- Homework for reliably identified students, with due dates, completion status, and attachments
- Student absences and excuse status, including unknown status values
- Messages of the day, including subject, text, and attachment indicators
- Timetables, holidays, inbox messages, messages of the day, homework, absences, and exams refresh every five minutes by default; the interval is
  configurable in Admin.
- Current and next lesson values refresh every minute by default; the interval is configurable in Admin.

## Installation and setup

1. Install **WebUntis2** from the ioBroker adapter list.
2. Create a new `webuntis2` instance.
3. Enter part of the school name or a city in the school search field, then select the matching result.
4. In the account settings, create or select a custom login/password credential from **Settings → Credentials**.
5. Use **Test connection** and save the settings.

Existing WebUntis usernames and passwords are not copied automatically. They
remain available as a backward-compatible fallback until the selected central
login credential successfully authenticates with WebUntis using the saved school
and credential settings and is re-read unchanged. A successful test with an
unsaved school or credential selection does not clear them; after saving, the
adapter verifies the saved settings at startup and clears the legacy fields
through the instance configuration API. If that update fails, it retains them
as a fallback.
The adapter stores the selected school and central credential ID. No server
address needs to be entered manually when it is provided by the school search. Credentials are sent only to HTTPS endpoints. Older HTTP school-directory entries and saved selections remain selectable; their address is upgraded to HTTPS locally before authentication. The selected school's label remains available in Admin if the directory search is temporarily unavailable.

## Admin configuration interface

The adapter uses ioBroker's native JSON configuration. The `selectSendTo`
control searches WebUntis schools using the entered name or city and stores the
selected school's connection details. The `credential` control selects a custom
login/password credential from the central credential store and supports adding
one inline. **Test connection** checks the selected school and credential; the
adapter resolves credentials through `@iobroker/adapter-core` and never sends
passwords through the Admin form. Testing an unsaved school or credential returns its own result without changing the running instance's connection indicator. The configuration also provides
`timetableRefreshIntervalMinutes` for the
full timetable and data refresh, and `currentNextRefreshIntervalMinutes` for
current/next lesson states. Both accept whole minutes; the full refresh is
limited to 5–8,640 minutes (6 days), and current/next updates have a 1-minute
minimum. Their defaults are 5 and 1 minute respectively. Missing legacy
settings and invalid or out-of-range values safely fall back to the defaults.
If no successful timetable snapshot exists, full refreshes retry after five
minutes regardless of the configured interval. If a timetable refresh fails
after partially writing groups, the adapter promptly attempts to restore
`today` and Current/Next from the retained successful snapshot without another
WebUntis request. Automatic current/next updates
follow their own configured interval even when full refreshes are more frequent;
startup and `info.refresh` update them immediately and restart their timer.
Current/next calculations select the actual date from the cached weekly timetable.
At each local date boundary, the adapter also refreshes the `today` date, lessons,
and summary from that cache and recalculates Current/Next immediately, even when
the configured interval is longer than a day; this requires no additional
WebUntis request. The six-day maximum keeps that date within the loaded rolling
week between full refreshes.

## Data in ioBroker

The instance tree has four top-level channels: `students`, `holidays`, `inbox`,
and `info`. The adapter reads the account type from WebUntis automatically and
reports it in the `info.accountType` state as `Student`, `Parent`, or `Other`.

Each student has a channel below `students.<name>`. The channel ID is
based on the student's name, normalized for ioBroker IDs; duplicate normalized
names are disambiguated with the WebUntis student ID. If WebUntis provides no
student name, the ID is used as a fallback. Timetables are available at
`students.<name>.timetable.today`,
`students.<name>.timetable.tomorrow`, and
`students.<name>.timetable.week`. Each lesson contains readable values
for the subject, teacher, room, class, start and end time, and lesson status.
Lesson `startTime` and `endTime` are strings with the `time` role.

Daily summaries show whether there is school, the number and duration of
lessons, the first and last lesson, the subjects in timetable order, and
changes or cancellations. Each day channel also contains a `lessonComparison`
JSON array with the lesson number, original and actual subject, teacher, room,
and status. The lesson number reflects the position in the daily list. Original
and actual start/end times are currently identical. The `info` section contains
connection status, account type, and update information. Holiday information
is available below `holidays`.

For a WebUntis parent account, WebUntis supplies each linked student's ID and
name; the adapter creates the same `students.<name>` structure
automatically. Each student's timetable includes lesson details, daily
summaries, and current/next lesson values. Exams are available under
`students.<name>.exams`, including a JSON array and numbered entry
channels. Holidays and messages remain account-level data because WebUntis does
not associate those responses with an individual student.

Messages are available directly below `inbox.unread` and `inbox.read`. Each
message has a numbered channel ordered by its arrival time. `inbox.unread.count`
gives the number of unread message channels. `inbox.read.count` gives the number
of read message channels. Message channels include the date/time, sender,
subject, content, and an attachment indicator. The adapter retrieves full content when the WebUntis
endpoint permits it and otherwise uses the available preview; the
`contentIsPreview` property distinguishes the two.

The `Read (local or WebUntis)` state is the effective status and is `true` when
a message was marked read locally or WebUntis reports it as read.
`readInWebUntis` contains only the status reported by WebUntis.

Press `markAsUnread` on a message in `inbox.read` to move it back to
`inbox.unread` when WebUntis still reports it as unread. Messages already read
in WebUntis remain in `inbox.read`.

The `info.refresh` button runs the complete startup refresh immediately:
timetable, inbox messages, messages of the day, homework, absences, exams,
holidays, cleanup, and derived current/next lesson states.

Messages of the day are available under `newsOfDay.today`. The `date` and
`count` states identify the date and number of messages. The `json` state at
`newsOfDay.today.json` contains the complete message list as a JSON array. Each
message also has a numbered channel (`01`, `02`, ...) with `id`, `subject`,
`text`, and `hasAttachments` states. The list follows the configured full-refresh
interval (five minutes by default) and is also refreshed through `info.refresh`.
A failed request preserves the last successful data, while a
successful empty response sets the count to zero and removes obsolete message
channels.

Upcoming exams are available below each student's `exams` channel.
`students.<name>.exams.count` gives the number of exams announced in the
requested date window, `students.<name>.exams.upcoming` contains a JSON
array, and `students.<name>.exams.upcomingText` joins the display text
for that student's exams with newlines. Each exam also has a sequentially
numbered channel such as `students.<name>.exams.entries.01` or
`students.<name>.exams.entries.02`. Exams are ordered by date, start time,
then WebUntis ID, so multiple exams on the same date or in the same subject
remain separate. The channel numbers can change when the ordered exam list
changes; use the `id` field to identify an exam across updates. The array
contains the following fields:

```json
[
	{
		"id": 4102,
		"displayText": "05.11.2026 · 08:00–09:30 · Mathematik · Kapitel 4, Aufgaben 1–6"
	},
	{
		"subject": "Englisch",
		"date": "2026-11-05",
		"startTime": "10:00",
		"text": "Unit 3",
		"displayText": "05.11.2026 · 10:00–10:45 · Englisch · Unit 3"
	}
]
```

The individual `entries.<NN>` channels expose `id` as a number.
Availability depends on the WebUntis account's school permissions and API
scope. A failed or forbidden request leaves the last successful exam data in
place; a successful response with no exams clears stale entries. Exam data
does not include grades or student personal details. If the cookie-authenticated
exam request is forbidden, the adapter retries it once with its REST token.
For parent accounts, the adapter loads the linked students from WebUntis app
data and reads each student's timetable, so identical exams remain separate
and are attributed to the correct child. School permissions can still deny
access to one or more child timetables; a failed refresh preserves the last
successful data.

## Homework and absences

Homework and absences are refreshed at startup and with the regular refresh cycle.
They are also included when `info.refresh` is triggered. Their data is kept under
`students.<student>` so linked students in parent accounts remain separate. The
adapter uses the account's own student ID for student accounts and the linked
student IDs returned by WebUntis for parent accounts.

- `students.<student>.homework` contains `count`, `openCount`,
  `completedCount` and `unknownCount`, followed by numbered entries with the
  homework ID, linked lesson ID, subject and teacher when available, date, due
  date, text, remark, completion status and attachment indicator.
- `homework.unassigned` contains account-level homework that cannot be linked to
  a student. Homework without an explicit student reference is assigned only when
  exactly one student identity is known; with none or multiple known students, it
  remains unassigned. The adapter does not guess by matching subject or teacher
  names; the channel has the same count fields as student homework channels.
- `students.<student>.absences` is a channel containing numbered absence
  channels (`01`, `02`, and so on). Each record has exactly these nine read-only
  states: `startDate`, `endDate`, `startTime`, `endTime`, `reason`,
  `excuseStatus`, `excuseStatusKnown`, `excuseText`, and `isExcused`.
- `students.<student>.absences.json` contains the same records as a JSON array.
  Every record object has exactly the nine keys listed above. An unclear excuse
  status is represented as `unknown` and is never inferred as unexcused.

These areas are read-only. Access depends on the school's WebUntis permissions.
A failed or forbidden request preserves the last successful data, while a valid
empty result clears stale entries. The homework endpoint may be scoped to the
school year bound to the current WebUntis session; the adapter does not change
that shared session's school year.

## Requirements and notes

- Node.js 22.19 or newer, js-controller 7.2.2 or newer, and Admin 8.3.15 or newer are required.
- A WebUntis account with access to the selected school is required.
- Username-and-password login is supported.
- QR-code, Microsoft 365, SAML, and OAuth login are not supported.
- Homework is read from WebUntis for the active session school year. The adapter does not switch the shared session to another school year; if that context cannot be validated, it preserves the previous homework data.
- [WebUntis](https://webuntis.com/) is an external service. This project is
  independent and is not affiliated with Untis GmbH.

## Privacy and security

WebUntis login credentials are stored in ioBroker's central credential store,
with secret fields encrypted using the installation secret. The adapter
references the selected credential by ID. Existing legacy username/password
values are not copied; they remain as a fallback until the central credential
successfully authenticates with WebUntis using the saved school and credential
settings and is re-read unchanged. Testing an unsaved school or credential
selection does not clear them. The adapter then clears legacy values through
the instance configuration API; if that update fails, they remain as a
fallback. Credentials, cookies, and session information are not shown in logs
or published as states. Authenticated requests never follow redirects automatically. HTTP diagnostic URLs and raw provider error text are withheld to avoid leaking sensitive data. After an explicit invalid-credential or account-blocked response, automatic sign-in attempts for the same configuration pause for five minutes. A deliberate connection test is still available, and a credential change clears the delay.
Do not share login
details or personal student information
in issues or support requests.

## Admin System Health

With a compatible ioBroker Admin, the adapter reports the `loginRejected` error when the same configured WebUntis login is explicitly rejected at least twice, with at least one minute between the actual responses. A single rejection, a temporary network outage, missing optional data, and a successful login do not create this finding. The system health query does not initiate a network request. A successful login or a change to the credentials clears the finding. Verify the selected school and login in WebUntis and the selected ioBroker credential; contact your school if WebUntis reports that the account is blocked.

## Support

If the connection does not work, check the selected school and WebUntis login
in a browser first. Then run the connection test in the adapter configuration
and include only relevant, non-sensitive log messages when asking for help.

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog

### **WORK IN PROGRESS**

- (@Voodoo2man) Migrated development tooling to the shared ioBroker Oxlint/Oxfmt configuration and TypeScript 7.

### 0.5.0 (2026-12-22)

- (@Voodoo2man) Added responsive layouts to all WebUntis admin configuration fields.
- (@Voodoo2man) Prevented duplicated or stale inbox commands from affecting unrelated messages and kept unsaved connection tests separate from the active connection state.
- (@Voodoo2man) Hardened authentication transport and diagnostic logging, limited repeated rejected logins, and added Admin System Health reporting.
- (@Voodoo2man) Updated build and development tooling and resolved known dependency security advisories.

### 0.4.2 (2026-12-01)

- (@Voodoo2man) Retried transient absence refresh failures before warning and retained previous data after repeated failures.

### 0.4.1 (2026-11-28)

- (@Voodoo2man) Reduced warnings for optional WebUntis permission failures and moved routine school-search logs to debug.

### 0.4.0 (2026-11-28)

- (@Voodoo2man) Moved WebUntis credentials to ioBroker's central credential store and retained legacy values until successful authentication.
- (@Voodoo2man) Improved school search and Admin diagnostics, fixed valid absence handling, and added configurable refresh intervals.
- (@Voodoo2man) Raised the minimum Admin version to stable 8.3.15.

### 0.3.0 (2026-11-02)

- (@Voodoo2man) Added messages of the day
- (@Voodoo2man) Added homework data
- (@Voodoo2man) Added absence records

For earlier releases, see CHANGELOG_OLD.md.

## License

Copyright (c) 2026 Voodoo2man <Voodoo2man@outlook.de>

MIT License. See [LICENSE](https://github.com/Voodoo2man/ioBroker.webuntis2/blob/main/LICENSE).