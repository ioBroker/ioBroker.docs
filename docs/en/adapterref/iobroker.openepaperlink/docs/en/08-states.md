---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
---
# States

[Back to the overview](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Previous: [AI picture](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md) | Next: [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)

All objects are under `openepaperlink.0`. For every access point there is `aps.<key>.*` (key from the tab **Access
points**), and for every tag `tags.<MAC>.*` (the MAC of 16 hex digits, as the AP reports it).

![Object tree of a tag](../../docs/images/en/objects.png)

- **Writable** means: if you write the state (without acknowledgement, `ack=false`), the adapter carries it out. For
  settings, it writes the value to the AP and reads it back. If it differs, there is a warning in the log.
- Commands under `cmd.*` are buttons: write `true`.
- Times are time stamps in milliseconds.
- The admin shows "(null)" for a state without a value, for example `preview.pixelMatch` when the layout went as JSON, or
  `info.firmwareLatest` without a firmware check.

## Instance

| State | Meaning | Type |
|---|---|---|
| `info.connection` | All access points reachable | boolean |
| `info.libraryLanguage` | Language the template texts of the layouts were last in (empty before the first change) | string |
| `settings.sendAllowlist` | Send guard: tags that may be written (JSON list of MACs), see [Send guard](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard) | string, writable |
| `ai.requestsToday` | Requests to the image AI service today | number |
| `ai.costToday` | Estimated costs of the AI pictures today (USD) | number |
| `ai.lastImage` | Time of the last new AI picture | number |
| `ai.lastError` | Last error of the image AI service | string |
| `ai.blockedUntil` | Requests paused until (0: not paused, -1: until restart) | number |
| `info.monitorOpen` | Open incidents of the monitoring, see [Messages through a messaging adapter](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#messages-through-a-messaging-adapter) | number |
| `info.monitorSentToday` | Own messages of the monitoring today | number |
| `info.monitorLastMessage` | Time and text of the last own message, without recipient | string |

## Access points

The adapter fills `display.*` only for access points with their own screen. Otherwise the states stay empty. `update.*` is filled only by the firmware check (see
[Monitoring](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)).

### `aps.<key>.info.*`

| State | Meaning | Type |
|---|---|---|
| `host` | Address | string |
| `alias` | Name | string |
| `firmware` | Firmware | string |
| `sha` | Firmware commit | string |
| `env` | Build environment | string |
| `radioVersion` | Radio module firmware | number |
| `radioRead` | Radio module firmware last read | number |
| `online` | Reachable | boolean |
| `unreachable` | Unreachable (always the opposite of `online`, since 0.6.0) | boolean |
| `lastSeen` | Last report | number |
| `heap` | Free heap | number, B |
| `fsFree` | Free file storage | number, B |
| `psFree` | Free PSRAM | number, B |
| `uptime` | Uptime | number, s |
| `wifiRssi` | Wi-Fi signal | number, dBm |
| `tagCount` | Entries in the AP database (all APs, with AP displays) | number |
| `lowBatteryCount` | Tags with low battery | number |
| `timeoutCount` | Tags without a report | number |
| `apState` | Radio module state | number |
| `runState` | Operating state | number |
| `sleepWarning` | Tags are kept awake (battery) | boolean |
| `fonts` | Fonts on the AP | string |

### `aps.<key>.health.*`

| State | Meaning | Type |
|---|---|---|
| `bootTime` | Start of the AP | number |
| `lastRestart` | Last restart | number |
| `restartReason` | Reason of the last restart | string |
| `restartText` | Restart (AP log) | string |
| `logMark` | Last read start line | string |
| `crashed` | Running after a crash | boolean |
| `lastCrash` | Last crash | number |
| `lastCrashText` | Last crash (AP log) | string |
| `crashCount` | Crashes | number |
| `radioDown` | Radio module not online | boolean |
| `lastCheckin` | Last local check-in of a watched tag | number |
| `watchedTags` | Watched tags | number |
| `noCheckin` | No tag checks in | boolean |

### `aps.<key>.update.*`

| State | Meaning | Type |
|---|---|---|
| `firmware` | Newest firmware | string |
| `firmwareAvailable` | Newer firmware available | boolean |
| `radioVersion` | Radio module firmware of the release | number |
| `radioAvailable` | Newer radio module firmware available | boolean |
| `url` | Page of the release | string |
| `checked` | Last check | number |

### `aps.<key>.display.*`

| State | Meaning | Type |
|---|---|---|
| `mac` | MAC of the display | string |
| `alias` | Name of the display | string |
| `contentMode` | Content of the display | number |
| `lastSeen` | Display last seen | number |

### `aps.<key>.cmd.*`

| State | Meaning | Type |
|---|---|---|
| `reboot` | Restart the AP | boolean, writable |
| `discover` | Search for APs (result only in the log, enter them in the tab **Access points**) | boolean, writable |

### `aps.<key>.settings.*`

| State | Meaning | Type |
|---|---|---|
| `alias` | Name | string, writable |
| `channel` | IEEE 802.15.4 channel | number |
| `subghzchannel` | Sub-GHz channel | number |
| `led` | LED brightness | number, writable |
| `tft` | TFT brightness | number, writable |
| `language` | Content language | number, writable |
| `maxsleep` | Longest sleep time (min) | number, writable |
| `stopsleep` | Shorter wait during setup | boolean, writable |
| `preview` | Keep preview images | boolean, writable |
| `nightlyreboot` | Nightly reboot | boolean, writable |
| `lock` | Lock tag list | number, writable |
| `ble` | Bluetooth | boolean |
| `sleeptime1` | No updates from (hour) | number, writable |
| `sleeptime2` | No updates until (hour) | number, writable |
| `wifipower` | Wi-Fi transmit power | number |
| `timezone` | Time zone | string, writable |
| `discovery` | AP discovery | number |
| `showtimestamp` | Show time stamp | boolean, writable |
| `repo` | Update repository | string |
| `env` | Update environment | string |

## Tags

### `tags.<MAC>.info.*`

| State | Meaning | Type |
|---|---|---|
| `mac` | MAC | string |
| `hwType` | Hardware type | number |
| `model` | Model | string |
| `width` | Width | number, px |
| `height` | Height | number, px |
| `palette` | Colour palette | string |
| `hasLed` | Has LED | boolean |
| `hasButton` | Has button | boolean |
| `hasNfc` | Has NFC | boolean |
| `firmware` | Tag firmware | string |
| `firmwareLatest` | Offered tag firmware | number |
| `firmwareUpdate` | Newer tag firmware available | boolean |

### `tags.<MAC>.status.*`

| State | Meaning | Type |
|---|---|---|
| `available` | Reachable | boolean |
| `unreachable` | Unreachable (always the opposite of `available`, since 0.6.0) | boolean |
| `lastSeen` | Last check-in | number |
| `noCheckin` | No report for a long time after the expected check-in | boolean |
| `nextCheckin` | Next check-in | number |
| `nextUpdate` | Next update | number |
| `battery` | Battery | number, % |
| `batteryVoltage` | Battery voltage | number, V |
| `lowBat` | Battery low | boolean |
| `rssi` | Signal | number, dBm |
| `lqi` | Link quality | number |
| `temperature` | Temperature | number, °C |
| `pending` | Pending jobs | number |
| `updateCount` | Transfers | number |
| `wakeupReason` | Wake-up reason | number |
| `linkAp` | Linked AP | string |
| `drawingAp` | Drawing AP (reported) | string |
| `suggestedDrawingAp` | Suggested drawing AP (radio path changed) | string |
| `ledActive` | LED rule active (only with LED, from 0.9.0) | boolean |
| `ledMinutesToday` | Minutes the LED flashed today by the rule | number, min |
| `batteryForecast` | Battery lasts (months), no value without a number, see [Battery forecast](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#battery-forecast) (since 0.10.0) | number, months |
| `batteryForecastMin` | Battery lasts at least (months), lower end of the range | number, months |
| `batteryForecastMax` | Battery lasts at most (months), upper end of the range | number, months |
| `batteryForecastText` | Forecast as text in the system language, also step text or "no statement" with the reason | string |
| `batteryChanged` | Time of the last detected battery change | number |
| `signalCheck` | Radio check: `ok`, `weak` or `unknown`, see [Radio check](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#radio-check) | string |
| `weakSignal` | Weak radio (`signalCheck` is `weak`) | boolean |
| `rssiMedian` | Median of the signal over 7 days | number, dBm |

### `tags.<MAC>.settings.*`

| State | Meaning | Type |
|---|---|---|
| `alias` | Name | string, writable |
| `contentMode` | Content type | number, writable |
| `modeConfig` | Content parameters | string, writable |
| `rotate` | Rotation in quarter turns: 0 or 2 (180°), for square tags also 1 and 3. With a layout for [turned mounting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#mount-a-tag-turned) the mounting direction | number, writable |
| `lut` | Refresh mode | number, writable |
| `invert` | Invert colours | boolean, writable |
| `drawingAp` | Drawing AP (setting) | string, writable |
| `drawingApWanted` | Wanted drawing AP (with the next send) | string, writable |
| `buttons` | Actions of the buttons (JSON, only with a button, from 0.9.0) | string, writable |
| `led` | LED rule (JSON, only with LED, from 0.9.0) | string, writable |

### `tags.<MAC>.content.*`

| State | Meaning | Type |
|---|---|---|
| `source` | Origin of the content | string |
| `layout` | Layout | string, writable |
| `params` | Layout parameters | string, writable |
| `trigger` | Trigger | string, writable |
| `state` | State of the content | string |
| `path` | Transfer | string |
| `bytes` | Size of the content | number, B |
| `elements` | Elements | number |
| `renderEstimate` | Estimated render time | number, s |
| `sendsToday` | Sends today | number |
| `sendsTodayAuto` | Automatic sends today (part of `sendsToday`, the rest came by hand: probe, editor, command) | number |
| `sendsTodayPress` | Images after a button press above the daily limit today (only with a button) | number |
| `lastSent` | Last sent | number |
| `lastShown` | Last shown | number |
| `expectedAt` | Expected display | number |
| `lastError` | Last error | string |
| `warning` | Hint about the content | string |
| `turned` | The image on the tag is for mounting turned by 90° | boolean |
| `pages` | Pages 2 to 8 as JSON (from 0.10.0), see [Pages](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md) | string, writable |
| `page` | Page shown (0 = not known); writing changes the page | number, writable |
| `pageCount` | Number of pages | number |
| `pageName` | Name of the page shown | string |
| `notice` | Running notice as JSON (from 0.10.0), empty without a notice, see [Notice](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#states) | string |
| `noticesToday` | Notices today (from 0.10.0) | number |

### `tags.<MAC>.cmd.*`

| State | Meaning | Type |
|---|---|---|
| `send` | Render and send now | boolean, writable |
| `refresh` | Redraw | boolean, writable |
| `clear` | Clear queue | boolean, writable |
| `reboot` | Restart the tag | boolean, writable |
| `scan` | Scan channels | boolean, writable |
| `deepSleep` | Deep sleep | boolean, writable |
| `led` | Flash the LED (JSON, only with LED, from 0.9.0), see [LED from scripts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts) | string, writable |
| `ledStop` | Stop the LED (only with LED, from 0.9.0) | boolean, writable |
| `pageNext` | Next page (from 0.10.0) | boolean, writable |
| `pagePrev` | Previous page (from 0.10.0) | boolean, writable |
| `pageHome` | Page of the plan (from 0.10.0) | boolean, writable |
| `notice` | Show a notice (text or JSON, empty ends it, from 0.10.0) | string, writable |

### `tags.<MAC>.events.*`

Only for tags with a button (`nfc` with the first event), from 0.9.0, see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#buttons).

| State | Meaning | Type |
|---|---|---|
| `button1`, `button2` | Time of the last press of this button; `button3` to `button10` appear with their first press | number |
| `lastButton` | Last button | number |
| `buttonCount` | Button presses (counter over all buttons) | number |
| `acknowledged` | Last acknowledged | number, writable |
| `nfc` | Phone held to the tag | number |
| `imageDue` | Image after a press is still to come | boolean |
| `lastError` | Last error of an action, empty after a press without errors | string |

### `tags.<MAC>.preview.*`

| State | Meaning | Type |
|---|---|---|
| `url` | Own preview image | string |
| `apUrl` | Preview image of the AP | string |
| `apError` | Reason for a missing AP preview | string |
| `pixelMatch` | Own image equals AP preview | boolean |

## Notes on individual states

- `tags.<MAC>.content.trigger` and `content.params` are JSON texts. It is easier to set them in the
  [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog). Examples for a trigger:
  `{"mode":"change","debounceSec":10}`, `{"mode":"interval","cron":"0 5 * * *"}` or `{"mode":"command"}`.
  Further keys with their match in the dialog: `intervalMin` (Interval, 1 to 10080; for `interval` exactly one of
  `intervalMin` and `cron`), `minIntervalMin` (Minimum interval), `maxPerDay` (At most per day), `quiet` (Quiet time,
  `{"from":"22:00","to":"06:00"}`), `timeOnly` (Time alone triggers), `watch` (Triggering states, list of IDs, only for
  `change`). The adapter rejects unknown keys.
- `tags.<MAC>.content.state`: `waiting` (the adapter holds a new result back, for example because of an open transfer,
  the minimum interval or a quiet time, and sends it later), `sent` (sent to the AP, the tag has not fetched it yet),
  `shown` (shown), `error`.
- `tags.<MAC>.content.source`: `ap` (the tag shows content of the AP, triggers do not send) or `layout` (layout of the
  adapter). It switches to `layout` after the first send of the layout or with **Save assignment**.
- `aps.<key>.info.online` and `tags.<MAC>.status.available` (role `indicator.reachable`) each have a partner with the
  opposite value since 0.6.0: `info.unreachable` and `status.unreachable` (role `indicator.maintenance.unreach`).
  A tag counts as unreachable when its check-in is overdue by more than **Tag offline after overdue check-in (min)**.
  After the update to 0.6.0, the adapter creates the new states for all existing tags and access points at its start
  and sets them to the opposite of the old value; a tag without a value in `status.available` stays without a value in
  `status.unreachable` until the first sync with the access points.
- `tags.<MAC>.content.warning`: `layoutMissing: <id>` (the assigned layout no longer exists) and/or
  `missing: <ids>; noValue: <ids>` (states without an object or without a value) and/or `qr: <reasons>` (a
  [QR code](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#if-the-code-is-missing) is missing or hard to read).
- `tags.<MAC>.cmd.send` sends even without a change of the content. Such a send counts against the daily limit and is
  dropped above it.
- `tags.<MAC>.settings.buttons` and `settings.led` are JSON texts. It is easier to set them in the
  [tag dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md). Examples:
  `{"1":{"acknowledge":true,"set":{"id":"0_userdata.0.light","mode":"toggle"}},"2":{"set":{"id":"0_userdata.0.scene","mode":"value","value":3}}}`
  and `{"when":{"source":{"state":"0_userdata.0.alarm"},"op":"==","value":true},"color":"#ff0000","maxMinutesPerDay":240,"quiet":true}`.
  The adapter rejects invalid entries with a warning and restores the old value.
- `tags.<MAC>.settings.drawingApWanted`: the AP that should draw from the next send on. Only the AP that the tag is linked
  to is allowed.