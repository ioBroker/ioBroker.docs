---
BADGE-Number of Installations: https://iobroker.live/badges/ical-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ical.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.ical/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/ical/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ical.svg
---
![Logo](ical.png)
# ioBroker iCal adapter

This adapter reads your calendars (for example from Google, Apple, Outlook or Nextcloud) and does two things with them:

- **Show events:** lists of the next events for the visualization and for scripts
- **Switch with events:** states that are `true` as long as a certain event is running, for example "Vacation"

The adapter only reads. It cannot create or change events.

## Quick start

1. Copy the address of your calendar, see [Find the address of your calendar](#find-the-address-of-your-calendar).
2. Open the settings of the adapter, add a row in the tab **Calendars** and enter the address in "Calendar URL or file name". User name and password are only required if the calendar needs a login. Delete the example calendar `http://11111.ics`.
3. Save. After a short time you find the events in `ical.0.data`, and `ical.0.info.connection` is `true`.

## Find the address of your calendar

The adapter needs a link to a calendar file in the "iCal" format (`.ics`). The link to the normal calendar view in the browser does not work.

> **These addresses are secret:** Everyone who knows the link can read your events. The link can also be part of the ioBroker log. Remove it before you share a log.

### Google Calendar
1. Open [Google Calendar](https://calendar.google.com) on a computer and open the **Settings** with the gear icon.
2. Select the calendar on the left under "Settings for my calendars" and click **Integrate calendar**.
3. Copy the link below **Secret address in iCal format**. User name and password stay empty in the adapter.

If the secret address is missing for a work or school account, the administrator has disabled sharing.

### Apple iCloud
1. Open [icloud.com/calendar](https://www.icloud.com/calendar) and open the calendar information of the calendar in the sidebar.
2. Turn on **Public Calendar** and copy the link.

The link starts with `webcal://` and can be used as it is. It is best to create a separate calendar for ioBroker, because everyone with the link can read all events of this calendar.

### Outlook.com and Microsoft 365
1. Open Outlook in the browser and select **Calendar** and then **Shared calendars** in the **Settings**.
2. Select the calendar and the visible details below **Publish a calendar** and click **Publish**.
3. Copy the **ICS** link, not the HTML link.

In companies the administrator may have disabled this function.

### Nextcloud
1. Click the pencil (**Edit calendar**) next to the calendar in the app "Calendar".
2. Right-click **Export** and copy the link. It looks like this: `https://<DOMAIN>/remote.php/dav/calendars/<USER>/<CALENDAR>/?export`. The `?export` at the end is important.
3. Also enter the user name and the password in the adapter. It is best to create a separate app password in Nextcloud in "Settings" → "Security". This is required if two-factor authentication is active.

### ownCloud
The link has the same structure as in Nextcloud: `https://<DOMAIN>/remote.php/dav/calendars/<USER>/<CALENDAR>?export`. User name and password are required, too.

### Baïkal
Add `?export&accept=ical` to the address of the calendar, for example `https://<SERVER>/baikal/cal.php/calendars/<USER>/<CALENDAR>?export&accept=ical`. If the login does not work, change the "WebDAV authentication type" from `DIGEST` to `BASIC` in the "Settings" of Baïkal.

### Local file
Instead of an address you can enter the full path of an `.ics` file, for example `/opt/iobroker/calendar.ics`. The file must be on the computer that runs the adapter (with Docker inside of the container). Alternatively upload the file to the folder `ical.0` in the tab **Files** of the admin and only enter the file name, for example `calendar.ics`.

## Settings

### Options
| Setting | Meaning |
|---|---|
| Poll interval | How often the calendars are downloaded, see [When are the calendars read?](#when-are-the-calendars-read) |
| Preview days | Events are shown and evaluated this number of days in advance. `0` = only today |
| Past days | Past events stay visible for this number of days. `0` = an event disappears as soon as it is over |
| Ignore case for event-search | "vacation" also finds "Vacation" |
| Exact Match for event-search | The title of the calendar event must be exactly the configured name. Otherwise it is sufficient if the title contains the name |

### HTML settings
These settings define how the events look like in `data.html`, `data.text` and in the field `date` of `data.table`.

| Setting | Meaning |
|---|---|
| Language | Language of texts like "Today" or "Tomorrow" |
| Replace 00:00 with | Text that is shown instead of the time for all-day events, for example "all day". With a space the time is omitted |
| Default color for HTML | Color of all events that do not have another color |
| Padding date with '0' | `03.01.` instead of `3.1.` |
| Replace dates with words | "Today" or "Tomorrow" instead of the date. Running events show the remaining time |
| Colorize HTML | Events of today are red, of tomorrow orange and of the day after tomorrow yellow |
| Every calendar has own color | The title has the color of the calendar. Only works together with "Colorize HTML" |
| Hide Start-End of events | All events are treated as all-day events. **Note:** This also affects the configured events, so `now` is `true` for the whole day |
| Hide Year | `03.01.` instead of `03.01.2027` |
| Add arrow for started events | Running events show an arrow and their end. Only works without "Replace dates with words" |
| Use event color for box if available | A colored box in front of every event in the color of the event or of the calendar |

### Calendars
| Column | Meaning |
|---|---|
| Name | Any name, it is used in `data.table` and in the CSS classes |
| Calendar URL or file name | See [Find the address of your calendar](#find-the-address-of-your-calendar) |
| User name, Password | Only if the calendar needs a login |
| Ignore SSL errors | Only for your own server with a self-signed certificate |
| Color | See "Every calendar has own color" |
| Filter | Hide events, see [Filter](#filter) |

"Use custom user agent" is only required if a server rejects the adapter but not a browser.

### Events
See [Switch with events](#switch-with-events).

## States

| State | Content |
|---|---|
| `data.html` | List of the events for the visualization. Use the widget "String (unescaped)" in VIS |
| `data.text` | List of the events as plain text, one line for every event with its location |
| `data.table` | List of the events as JSON for table widgets and scripts |
| `data.count`, `data.countTomorrow`, `data.countYesterday` | Number of events today, tomorrow and yesterday |
| `events.*` | State of the configured events |
| `info.connection` | `true` if all calendars could be read |
| `control.refresh` | Button to read the calendars immediately |

The most important fields in `data.table`:

| Field | Content |
|---|---|
| `date` | Date and time as configured in the settings |
| `event` | Title |
| `location` | Location |
| `_section` | Description |
| `_date`, `_end` | Start and end (UTC) |
| `_allDay` | `true` for all-day events |
| `_calName`, `_calColor` | Name and color of the calendar |

Example for the JavaScript adapter that logs the next event:

```javascript
const events = JSON.parse(getState('ical.0.data.table').val);
const next = events.find(event => new Date(event._date) > new Date());
if (next) {
    log(`${next.event}, ${formatDate(new Date(next._date), 'DD.MM. hh:mm')}, location: ${next.location}`);
}
```

## Switch with events

In the tab **Events** you define which calendar events are important for ioBroker. The adapter searches for the name in the titles of all calendar events. So "Vacation" also finds "Vacation parents". If you do not want this, enable "Exact Match for event-search".

These states exist for every configured event:

| State | `true` if |
|---|---|
| `events.0.now.Vacation` | the event is running now |
| `events.0.later.Vacation` | the event starts later today |
| `events.0.today.Vacation` | the event takes place today and is not over yet. If "Past days" is greater than 0, it stays `true` until midnight |
| `events.1.Vacation` | the event takes place tomorrow |
| `events.2.Vacation` and more | the event takes place in 2 days, up to the last preview day |

Spaces and some special characters of the name are omitted in the state.

| Column | Meaning |
|---|---|
| Name | Text to search for in the title |
| Active | Only active events are evaluated |
| Set ID | Optional: one of your own states that is written when the event starts and ends |
| ON, OFF | Values that are written to this state at the start and at the end, for example `true` and `false` or `21` and `18`. Please fill in both |
| Set Ack | Off: the value is a command and switches a lamp, for example. On: the value is only stored as status |
| Display | Off: the event is only evaluated and not part of the lists |

**Example:** The heating should be set to 17 °C during the vacation and to 21 °C afterwards. Name `Vacation`, Active on, select the target temperature in "Set ID", ON `17`, OFF `21`, Set Ack off.

## When are the calendars read?
The adapter runs permanently. It downloads the calendars after its start and then in the configured **poll interval** (5 to 1440 minutes, 30 by default). There are no fixed times, and a small random delay is added. So not all installations ask the calendar servers at the same time. If a calendar cannot be read, the adapter uses the last known events and tries again after about 30 minutes at the latest.

The events do not depend on this interval: `events.*` and `data.*` change exactly when an event starts or ends and at midnight. A short interval is only required if changes in the calendar should be noticed quickly.

**Update from version 1.23 or older:** The former schedule of the instance is converted into a poll interval with the same number of downloads per day (at least every 24 hours, at most every 5 minutes). Please check the value in the settings. If you go back to an older version, you must set the mode of the instance back to `schedule` in the object `system.adapter.ical.0`.

## Filter
The filter of a calendar hides events. They are missing in the lists and do not switch anything.

Separate several words with a semicolon. An event is hidden if its title, description or location contains one of them. The filter is case-sensitive.

| Filter | Hides |
|---|---|
| `Garbage;Training` | all events that contain "Garbage" or "Training" |
| `SUMMARY:Garbage` | events with a title that starts with "Garbage" |
| `LOCATION:Office` | events with a location that starts with "Office" |
| `DESCRIPTION:private` | events with a description that starts with "private" |

Do not use a space behind the colon. Characters like `.` `?` `*` `+` `(` `)` have a special meaning, `/` is not allowed.

**For advanced users:** Enable "Filter as regular expression" to enter a complete expression like `/garbage|training/i`. It is compared with this text:

```
SUMMARY:Title
DESCRIPTION:Description
LOCATION:Location
```

To only keep the events at a certain location, use `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!MyLocation).*)$/`. For two locations: `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!((Home)|(Office))).*)$/`.

## Change the look with CSS
You can add your own CSS rules in VIS to change the look of the list in `data.html`. Every event has two parts. The class without `2` belongs to date and time, the class with `2` belongs to the title.

| Class | Event |
|---|---|
| `icalWarn`, `icalWarn2` | starts today, is running or is over |
| `icalPreWarn`, `icalPreWarn2` | starts tomorrow |
| `icalPrePreWarn`, `icalPrePreWarn2` | starts the day after tomorrow |
| `icalNormal`, `icalNormal2` | starts later |
| `iCal-<calendar name>`, `iCal-<calendar name>2` | belongs to this calendar. The first space of the name is replaced with `_` |

The first three rows only apply if "Colorize HTML" is enabled. Otherwise the date of all events has the class `icalNormal`, and the title does not have its own class.

Example: the date of the events of today in blue instead of red, the titles of the calendar "Google" in white:

```css
.icalWarn {
    color: blue;
}
.iCal-Google2 {
    color: white;
}
```

## Troubleshooting

- **`info.connection` is `false` or all events are missing:** You find the reason in the ioBroker log. Open the address in your browser for a test. It must download a file that starts with `BEGIN:VCALENDAR`.
- **Error 401 in the log:** The user name or the password is wrong.
- **Error 404 in the log:** The address is not valid anymore, for example because it was reset.
- **All times are wrong by one or two hours:** Check the time zone of the computer that runs ioBroker. With Docker, set the variable `TZ`, for example to `Europe/Berlin`.
- **An event is missing:** Is it within the preview days? Does the filter hide it? Does it belong to a configured event with "Display" disabled?
- **A changed event does not appear:** Use `control.refresh` to read the calendars again. Some providers deliver changes with a delay.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.24.2 (2026-12-26)
* (Schimi1983) Rewrote the documentation, it still described options that no longer exist (#753)
* (Schimi1983) A single date of a series is also shown if it was moved from a day outside of the displayed period (#987)

### 1.24.1 (2026-12-26)
* (GermanBluefox) `control.refresh` is no longer ignored if the calendars are being read at this moment

### 1.24.0 (2026-12-26)
* (Schimi1983) The first date of a recurring series is always shown, even if the recurrence rule does not return it
* (Schimi1983) The adapter runs permanently now (mode `daemon` instead of `schedule`): event states and `data.*` change exactly when an event starts or ends and at midnight
* (Schimi1983) The calendars are downloaded in a configurable interval instead of at fixed times. The schedule of existing instances is converted automatically during the first start
* (Schimi1983) Added `control.refresh` to read the calendars immediately and `info.connection`
* (Schimi1983) States are only written if their value has changed

### 1.23.0 (2026-12-26)
* (GermanBluefox) The adapter was converted to TypeScript. It must be built before it runs, so it can only be installed from npm and no longer directly from GitHub
* (GermanBluefox) Events that last several days show the number of days (e.g. "+2") on the last days of a month too
* (GermanBluefox) Locations from Outlook are shown in data.text as text and no longer as "[object Object]"
* (GermanBluefox) A changed date of a recurring event is no longer mixed up with another changed date of the same series
* (GermanBluefox) User events with "ical" in the name (e.g. "Medical check") are no longer created again with every start

### 1.22.1 (2026-12-26)
* (Schimi1983) The start of a recurring series is available again in data.table (`_object.rrule.origOptions.dtstart`), it was missing since the update of node-ical (#869)
* (Schimi1983) Fixed translations of the remaining time of running events: correct Russian plural forms, Italian/French/Spanish no longer use "left" as a direction, Portuguese texts added
* (Schimi1983) Fixed Russian texts for "in 3-6 days" (were one day off) and "four weeks left"
* (Schimi1983) Polish can be selected as language for the HTML output

## License

The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2014-2025, bluefox <dogafox@gmail.com>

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