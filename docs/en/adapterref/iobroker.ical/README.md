---
BADGE-Number of Installations: https://iobroker.live/badges/ical-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ical.svg
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.ical/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/ical/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ical.svg
---
![Logo](ical.png)
# ioBroker.ical
ioBroker.ical is an adapter for the ioBroker automation platform focusing on iCalendar files, widely used for storing and sharing calendar data. It allows users to read and parse iCalendar files locally or from a specified URL.  

With ioBroker.ical, you can perform various actions based on calendar events, such as triggering smart home devices, sending notifications, or executing specific scripts or routines. For example, you could create automation rules that turn on the lights when a particular event is about to start or send a reminder notification for an upcoming appointment.  

Sentry reporting, starting with js-controller 3.0, means that this adapter can use Sentry libraries to report exceptions and code errors to developers automatically. For more details and how to disable error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry). 

## Usage
ioBroker.ical reads calendar files in `.ics` format and writes events, in a predefined time interval, into the ioBroker variable. Alternatively, using a local .ics file by using the absolute path to the file instead of the URL is possible. They may be displayed in VIS using `basic html - String (unescaped)`.

The most important states are:
- `data.table`, `data.html` and `data.text`: the events of the next days as a list, as HTML and as text
- `data.count`, `data.countTomorrow` and `data.countYesterday`: number of events
- `events.*`: one state for every configured event, see below
- `info.connection`: `true` if all calendars could be read
- `control.refresh`: press this button to read the calendars immediately

### When are the calendars read?
The adapter runs permanently. It downloads the calendars after its start and then in the configured **poll interval** (5 to 1440 minutes, 30 by default). There are no fixed times, and a small random delay is added. So not all installations ask the calendar servers at the same time. If a calendar cannot be read, the adapter uses the last known events and tries again after about 30 minutes at the latest.

The events do not depend on this interval: `events.*` and `data.*` change exactly when an event starts or ends and at midnight. A short interval is only required if changes in the calendar should be noticed quickly.

**Update from version 1.23 or older:** The former schedule of the instance is converted into a poll interval with the same number of downloads per day (at least every 24 hours, at most every 5 minutes). Please check the value in the settings. If you go back to an older version, you must set the mode of the instance back to `schedule` in the object `system.adapter.ical.0`.

## Config file options

- `preview`: 7 # means that appointments will display 7 days in advance
- `colorize`: true # Today's appointments and appointments  currently running will be colored red, with tomorrow's appointments  orange. This option overrides the option everyCalOneColor
- `debug`: false # if true, extended output writes to the ioBroker log
- `defColor`:` white` # sets the default color of the calendar entries
- `fulltime`: ` ` # determines which string will replace 00:00 for all-day appointments. For spaces (between the quotes), the time will omit for all-day appointments.
- `replaceDates`: true # If true, today's date is replaced by the string todayString (for example, today). Tomorrow's appointments through the string tomorrowString
- `everyCalOneColor`: false # If true, multiple calendars will have each calendar colored in a color to be specified. This will not work with the colorize option set!
- `Calendar1`:
    - "calURL": "http: //11111.ics", URL of the calendar
    - "calColor": "white" color of the calendar, if the option "everyCalOneColor" is set.
     
  Users may enter any number of calendars. The standard config file contains two calendars.
- `Events`:
  - `name`:" vacation ":
  - `enabled`: true # determines if the event will be edited
  - `Set ID`: Can enter an additional state, which is updated when the event is active
  - `On / Off`: Can write an alternative value to the state stored under 'Set ID'
  - `display`: false # determines whether the event is also displayed in the iCalEvents, or only evaluated
  - `Set Ack`: false # Ack "off" controls the state, e.g. to switch something. #true Ack "on" updates the value.
  
  By setting an event (in this example, "vacation"), the calendars search for the string "vacation".
  If an appointment with the keyword "vacation" is in a calendar, then a state with the Name holiday is automatically set to True. If the appointment is over, the state will reset to false.
  A status will create for each day of the preview period. Danger!
  It will search for a substring, i. an entry in the calendar "vacation" is recognized as well as an
  Entry "holiday parents". This must be taken into account when setting the events.  
- Explanation of the states under ical.0.events.0:
  - The event in the path ical.0.events.0.later sets to true if it is still happening today but has not started yet
  - The event in path ical.0.events.0.now sets to true if it is currently active
  - The event in the path ical.0.events.0.today sets to true if the event is active today
  - Note: events from previous days are not displayed


By adjusting the CSS in the VIS, the styles of today's (standard red) and tomorrow's dates (standard orange) can be set:
- `iCalWarn` - Newline calendar entry today
- `iCalPreWarn` - beginning of line calendar entry tomorrow
- `iCalNormal` - end of line from today
- `iCalNormal2` - tomorrow's end of line

### Calendars
#### Apple iCloud Calendar
Apple iCloud calendars are viewable if previously shared. It's best to create your own calendar for Homematic, as the calendar will share with everyone.
To do this, right-click on the calendar in the Calendar app and select Share Settings. Now check "Public Calendar" and copy the displayed URL. IMPORTANT: the URL starts with webcal: // p0X-cale .....
` http` must replace `webcal`. Then enter this URL either in the settings at defaultURL, or specify it in `read URL`, eg. `readURL http: // p-03-calendarws.icloud.com / xxxxxxxxx`

#### Google Calendar
To include a Google Calendar, go to the Google Calendar calendar setting (mouse click on the "down arrow" next to the calendar). Find the calendar URL  by clicking the `ICAL` symbol next to the " Private address " field. Then enter this URL either in the settings at defaultURL or specify it in `read URL`, eg. `readURL https: // www.google.com / calendar / ical / xxxxxxxx / basic.ics`.

#### OwnCloud Calendar
To include a hardcooked calendar of an OwnCloud, you have to approve this calendar in the calendar view in OwnCloud as a hardcourt calendar and share the link. Add URL (https://&lt;DOMAIN&gt;/remote.php/dav/calendars/USER/xxxxxxx_shared_by_xxxxxx?export) in the ioBroker.ical adapter with username and password.

#### NextCloud Calendar
To include a NextCloud calendar, copy the download link of the  desired user calendar in the calendar view in NextCloud.
To do this, log in to NextCloud as a user and go to 'Calendar'. In the left column, click on the desired calendar by the circle with three dots.
In the menu that appears, hover with the mouse over 'Download' and right-click to copy the link.
Example: https://&lt;DOMAN&gt;/remote.php/dav/calendars/MYCALENDAR/personal/?export (the link must contain "?export").

Enter this URL into the ioBroker.ical adapter with the username and password, mandatory for all individual desired calendars of all users.

#### Baikal lightweight CalDAV+CardDAV Server
The Baikal server offers the "ics-export" plugin that allows exporting calendar as a single ICal file. This export plugin is selected with the URL and allows seamless integration with this ioBroker adaptor. Please add the export filter to the URL of your calendar (`https://SERVER/baikal/cal.php/calendars/path/to/calendar?export&accept=ical`). If you encounter authentication issues, please change the `WebDAV authentication type` from `DIGEST` to `BASIC` in the admin settings of the WebUI of the Baikal server.

### CSS
The generated HTML includes two kinds of CSS classes to allow design freedom.

#### Timebased CSS classes
* _iCalNormal_/_iCalNormal2_: The Event started before today (and is still running) or later as in 3 days, default color without CSS and without a calender color is the configured adapter color
* _iCalWarn_/_iCalWarn2_: The Event starts today, default color without CSS and without a calendercolor is `red`
* _iCalPreWarn_/_iCalPreWarn2_: The Event starts tomorrow, default color without CSS and  a calendercolor is `orange`
* _iCalPrePreWarn_/_iCalPrePreWarn2_: The Event starts day after tomorrow, default color without CSS and without a calendercolor is `yellow`
Uses the first CSS class (e.g. iCalNormal) for the date and time part of the HTML and the second CSS class (e.g. iCalNormal2) is used for the Event name.

CSS example for those CSS classes to format the output a bit different (e.g. date/time left+bold and Eventname right ...):

```
.icalWarn{
    color:red;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalWarn2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
.icalPreWarn{
    color:yellow;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalPreWarn2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
.icalPrePreWarn{
    color:white;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalPrePreWarn2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
.icalNormal{
    color:green;
    float:left;
    font-size:12px;
    font-weight:bold;
}
.icalNormal2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
```

#### Calender-based CSS classes
Each span also has a CSS class assigned based on the calendar's name. The event is in the "calendar name" defined in the adapter configuration for this (underscores replace spaces).

* _iCal-<calendername>_: The date and time part of the HTML uses this class.
* _iCal->calendername2>_: The Event name uses this class.

To set these CSS classes, you need to use the time-based CSS class too, e.g. _.icalNormal2.iCal-<calendername>2_:

```
.icalNormal2.iCal-Google2{
    color:white;
    float:right;
    font-size:12px;
    font-weight:normal;
}
```

#### Example of generated html

```
<span style="font-weight: bold; color:white"><span class="icalNormal iCal-calendar-today">&#8594; 3.1.2018 2:00</span></span><span style="font-weight: normal; color:white"><span class='icalNormal2 iCal-calendar-today2'> TestEvent</span></span><br/>
<span style="font-weight: bold; color: red"><span class="icalWarn iCal-calendar-today">1.1.2018  ganzer Tag</span></span><span style="font-weight:normal;color:red"><span class='icalWarn2 iCal-calendar-today2'> Today Event</span></span><br/>
```

## Filter
In instance options, it is possible to maintain a filter per calendar, which must be a semicolon-separated list. Enabling the option `Filter as regular expression`, will interpret the filter as a regular expression. A calendar refresh will exclude all events that match by description, location or summary.

The search pattern is:
```
SUMMARY:MySummary
DESCRIPTION:MyDescription
LOCATION:MyLocation
```

Blacklist: If you want to exclude all events of a specific location use `LOCATION:MyLocation` or simple `MyLocation` or 2 locations `LOCATION:MyLocation;LOCATION:SomewhereElse`.
Whitelist: If you only want to include events of a specific location, use regular expression like `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!MyLocation).*)$/` or for 2 locations `/^(SUMMARY:.*)\s*(DESCRIPTION:.*)\s*(LOCATION:(?!((MyHomeLocation)|(MyWorkLocation))).*)$/`

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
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

### 1.22.0 (2026-12-19)
* (Schimi1983) Calendar links starting with webcal:// (e.g. Apple iCloud) are supported now (#604)
* (Schimi1983) Events later on the last preview day are recognized now, "later" also works with 0 preview days (#754)
* (Schimi1983) An HTML page (e.g. a login page) is no longer read as an empty calendar, the cached calendar is used instead and the event states keep their values
* (Schimi1983) Unreadable calendars and failed writes to configured target states are logged now
* (Schimi1983) Event titles in data.html are escaped now, so calendar texts cannot inject HTML or scripts into visualizations
* (Schimi1983) Calendar passwords are no longer readable by other adapters (protectedNative)
* (GermanBluefox) Fixed 'get state error: Connection is closed' warning on scheduled runs (#630)
* (copilot) Adapter requires node.js >= 22.19.0 now
* (GermanBluefox) Updated node-ical from 0.27.3 to 0.27.7 and @iobroker/adapter-core to 3.5.0

### 1.21.2 (2026-10-03)
* (jens-maus) Change common.role to value for count data points
* (jens-maus) Remove obsolete json-schema dependency
* (jens-maus) Convert translations to short i18n format
* (jens-maus) Bump iobroker/testing to 6.3.0
* (jens-maus) Update node-ical from 0.27.2 to 0.27.3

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