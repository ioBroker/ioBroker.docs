---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/adapterref/iobroker.openepaperlink/08-states.md
title: Data points
hash: GsAmwOV8Ds3Y9Nk/ucfEMVRXMm5NPPF6MRLp/w9FMcE=
---
# States

[Back to overview](/#/adapters/openepaperlink) | Back: [AI image](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md) | Next: [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)

All objects are located under `openepaperlink.0`. For each access point there is `aps.<schlüssel>.*` (key from the **Access Points** tab), for each tag `tags.<MAC>.*` (the MAC consisting of 16 hex digits, as reported by the AP).

![Object tree of a tag](../../../de/docs/images/de/objects.png)

- **Writable** means: if you write the datapoint (without confirmation, `ack=false`), the adapter carries it out. For settings, it writes the value to the AP and reads it back; if it differs, a warning appears in the log.
- Commands under `cmd.*` are buttons: write `true` to them.
- Times are timestamps in milliseconds.
- The admin shows "(null)" for a datapoint without a value, for example `preview.pixelMatch` if the layout was sent as JSON, or `info.firmwareLatest` without firmware check.

## Instance

| State                     | Meaning                                                                                                                                                              | type             |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `info.connection`         | All access points reachable                                                                                                                                          | boolean          |
| `info.libraryLanguage`    | Language in which the template texts of the layouts were last set (empty before the first change)                                                                    | string           |
| `settings.sendAllowlist`  | Send lock: tags that may be written to (JSON list of MACs), see [Send lock](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) | string, writable |
| `ai.requestsToday`        | Requests to the image AI service today                                                                                                                               | number           |
| `ai.costToday`            | Estimated cost of AI images today (USD)                                                                                                                              | number           |
| `ai.lastImage`            | Time of the last new AI image                                                                                                                                        | number           |
| `ai.lastError`            | Last error of the image AI service                                                                                                                                   | string           |
| `ai.blockedUntil`         | Requests paused until (0: not paused, -1: until restart)                                                                                                             | number           |
| `info.monitorOpen`        | Ongoing incidents of the monitoring, see [Own messages](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#eigene-nachrichten)                              | number           |
| `info.monitorSentToday`   | Own messages of the monitoring today                                                                                                                                 | number           |
| `info.monitorLastMessage` | Time and text of the last own message, without recipient                                                                                                             | string           |

## Access Points

`display.*` is only filled by the adapter for access points with their own display; otherwise the datapoints remain empty. `update.*` is only filled by the firmware check (see [Monitoring](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)).

### `aps.<schlüssel>.info.*`

| State             | Meaning                                                      | type        |
| ----------------- | ------------------------------------------------------------ | ----------- |
| `host`            | address                                                      | string      |
| `alias`           | name                                                         | string      |
| `firmware`        | Firmware                                                     | string      |
| `sha`             | Firmware commit                                              | string      |
| `env`             | Build environment                                            | string      |
| `radioVersion`    | Radio module firmware                                        | number      |
| `radioRead`       | Radio module firmware last read                              | number      |
| `online`          | Reachable                                                    | boolean     |
| `unreachable`     | Not reachable (always the opposite of `online`, since 0.6.0) | boolean     |
| `lastSeen`        | Last message                                                 | number      |
| `heap`            | Free heap                                                    | number, B   |
| `fsFree`          | Free file storage                                            | number, B   |
| `psFree`          | Free PSRAM                                                   | number, B   |
| `uptime`          | Uptime                                                       | number, s   |
| `wifiRssi`        | WLAN signal                                                  | number, dBm |
| `tagCount`        | Entries in the AP database (all APs, with AP displays)       | number      |
| `lowBatteryCount` | Tags with low battery                                        | number      |
| `timeoutCount`    | Tags without message                                         | number      |
| `apState`         | Radio module state                                           | number      |
| `runState`        | Operating state                                              | number      |
| `sleepWarning`    | Tags are kept awake (battery)                                | boolean     |
| `fonts`           | Fonts on the AP                                              | string      |

### `aps.<schlüssel>.health.*`

| State           | Meaning                                | type    |
| --------------- | -------------------------------------- | ------- |
| `bootTime`      | Start of the AP                        | number  |
| `lastRestart`   | Last restart                           | number  |
| `restartReason` | Reason for the last restart            | string  |
| `restartText`   | Restart (AP log)                       | string  |
| `logMark`       | Last read start line                   | string  |
| `crashed`       | Running after a crash                  | boolean |
| `lastCrash`     | Last crash                             | number  |
| `lastCrashText` | Last crash (AP log)                    | string  |
| `crashCount`    | Crashes                                | number  |
| `radioDown`     | Radio module not online                | boolean |
| `lastCheckin`   | Last local check-in of an observed tag | number  |
| `watchedTags`   | Observed tags                          | number  |
| `noCheckin`     | No tag reports in                      | boolean |

### `aps.<schlüssel>.update.*`

| State               | Meaning                               | type    |
| ------------------- | ------------------------------------- | ------- |
| `firmware`          | Latest firmware                       | string  |
| `firmwareAvailable` | Newer firmware available              | boolean |
| `radioVersion`      | Radio module firmware of the release  | number  |
| `radioAvailable`    | Newer radio module firmware available | boolean |
| `url`               | Page of the release                   | string  |
| `checked`           | Last check                            | number  |

### `aps.<schlüssel>.display.*`

| State         | Meaning                | type   |
| ------------- | ---------------------- | ------ |
| `mac`         | MAC of the display     | string |
| `alias`       | Name of the display    | string |
| `contentMode` | Content of the display | number |
| `lastSeen`    | Display last seen      | number |

### `aps.<schlüssel>.cmd.*`

| State      | Meaning                                                                           | type              |
| ---------- | --------------------------------------------------------------------------------- | ----------------- |
| `reboot`   | Restart AP                                                                        | boolean, writable |
| `discover` | Search for APs (result only in the log, adding them in the **Access Points** tab) | boolean, writable |

### `aps.<schlüssel>.settings.*`

| State           | Meaning                           | type              |
| --------------- | --------------------------------- | ----------------- |
| `alias`         | name                              | string, writable  |
| `channel`       | IEEE 802.15.4 channel             | number            |
| `subghzchannel` | Sub-GHz channel                   | number            |
| `led`           | LED brightness                    | number, writable  |
| `tft`           | TFT brightness                    | number, writable  |
| `language`      | Language of the content           | number, writable  |
| `maxsleep`      | Longest sleep time (min)          | number, writable  |
| `stopsleep`     | Shorter waiting time during setup | boolean, writable |
| `preview`       | Keep preview images               | boolean, writable |
| `nightlyreboot` | Nightly restart                   | boolean, writable |
| `lock`          | Lock tag list                     | number, writable  |
| `ble`           | Bluetooth                         | boolean           |
| `sleeptime1`    | No updates from (hour)            | number, writable  |
| `sleeptime2`    | No updates until (hour)           | number, writable  |
| `wifipower`     | WLAN transmit power               | number            |
| `timezone`      | Time zone                         | string, writable  |
| `discovery`     | AP detection                      | number            |
| `showtimestamp` | Show timestamp                    | boolean, writable |
| `repo`          | Update repository                 | string            |
| `env`           | Update environment                | string            |

## Labels

### `tags.<MAC>.info.*`

| State            | Meaning                      | type       |
| ---------------- | ---------------------------- | ---------- |
| `mac`            | MAC                          | string     |
| `hwType`         | Hardware type                | number     |
| `model`          | Model                        | string     |
| `width`          | Width                        | number, px |
| `height`         | Height                       | number, px |
| `palette`        | Color palette                | string     |
| `hasLed`         | Has LED                      | boolean    |
| `hasButton`      | Has button                   | boolean    |
| `hasNfc`         | Has NFC                      | boolean    |
| `firmware`       | Tag firmware                 | string     |
| `firmwareLatest` | Offered tag firmware         | number     |
| `firmwareUpdate` | Newer tag firmware available | boolean    |

### `tags.<MAC>.status.*`

| State                 | Meaning                                                                                                                                                                    | type           |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `available`           | Reachable                                                                                                                                                                  | boolean        |
| `unreachable`         | Not reachable (always the opposite of `available`, since 0.6.0)                                                                                                            | boolean        |
| `lastSeen`            | Last check-in                                                                                                                                                              | number         |
| `noCheckin`           | No message long after the expected check-in                                                                                                                                | boolean        |
| `nextCheckin`         | Next check-in                                                                                                                                                              | number         |
| `nextUpdate`          | Next update                                                                                                                                                                | number         |
| `battery`             | Battery                                                                                                                                                                    | number, %      |
| `batteryVoltage`      | Battery voltage                                                                                                                                                            | number, V      |
| `lowBat`              | Battery low                                                                                                                                                                | boolean        |
| `rssi`                | signal                                                                                                                                                                     | number, dBm    |
| `lqi`                 | Connection quality                                                                                                                                                         | number         |
| `temperature`         | Temperature                                                                                                                                                                | number, °C     |
| `pending`             | Pending jobs                                                                                                                                                               | number         |
| `updateCount`         | Transmissions                                                                                                                                                              | number         |
| `wakeupReason`        | Wake-up reason                                                                                                                                                             | number         |
| `linkAp`              | Connecting AP                                                                                                                                                              | string         |
| `drawingAp`           | Drawing AP (reported)                                                                                                                                                      | string         |
| `suggestedDrawingAp`  | Suggested drawing AP (radio path changed)                                                                                                                                  | string         |
| `ledActive`           | LED rule active (only with LED, from 0.9.0)                                                                                                                                | boolean        |
| `ledMinutesToday`     | Minutes the LED blinked today according to the rule                                                                                                                        | number, min    |
| `batteryForecast`     | Battery lasts still (months), without value no number, see [Battery forecast](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#batterie-prognose) (from 0.10.0) | number, months |
| `batteryForecastMin`  | Battery lasts at least (months), lower limit of the range                                                                                                                  | number, months |
| `batteryForecastMax`  | Battery lasts at most (months), upper limit of the range                                                                                                                   | number, months |
| `batteryForecastText` | Forecast as text in the system language, also level text or "no statement" with reason                                                                                     | string         |
| `batteryChanged`      | Time of the most recently detected battery change                                                                                                                          | number         |
| `signalCheck`         | Radio check: `ok`, `weak` or `unknown`, see [Radio check](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#funk-check)                                          | string         |
| `weakSignal`          | Radio weak (`signalCheck` is `weak`)                                                                                                                                       | boolean        |
| `rssiMedian`          | Median of the signal over 7 days                                                                                                                                           | number, dBm    |

### `tags.<MAC>.settings.*`

| State             | Meaning                                                                                                                                                                                                               | type              |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `alias`           | name                                                                                                                                                                                                                  | string, writable  |
| `contentMode`     | Content type                                                                                                                                                                                                          | number, writable  |
| `modeConfig`      | Content parameters                                                                                                                                                                                                    | string, writable  |
| `rotate`          | Rotation in quarter turns: 0 or 2 (180°), for square labels also 1 and 3. For a layout for [rotated mounting](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-gedreht-montieren) the mounting direction | number, writable  |
| `lut`             | Update type                                                                                                                                                                                                           | number, writable  |
| `invert`          | Invert colors                                                                                                                                                                                                         | boolean, writable |
| `drawingAp`       | Drawing AP (setting)                                                                                                                                                                                                  | string, writable  |
| `drawingApWanted` | Desired drawing AP (with the next transmission)                                                                                                                                                                       | string, writable  |
| `buttons`         | Actions of the buttons (JSON, only with button, from 0.9.0)                                                                                                                                                           | string, writable  |
| `led`             | LED rule (JSON, only with LED, from 0.9.0)                                                                                                                                                                            | string, writable  |

### `tags.<MAC>.content.*`

| State             | Meaning                                                                                                                                                     | type             |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `source`          | Origin of the content                                                                                                                                       | string           |
| `layout`          | layout                                                                                                                                                      | string, writable |
| `params`          | Layout parameters                                                                                                                                           | string, writable |
| `trigger`         | Triggers                                                                                                                                                    | string, writable |
| `state`           | State of the content                                                                                                                                        | string           |
| `path`            | Transmission path                                                                                                                                           | string           |
| `bytes`           | Size of the content                                                                                                                                         | number, B        |
| `elements`        | Elements                                                                                                                                                    | number           |
| `renderEstimate`  | Estimated render time                                                                                                                                       | number, s        |
| `sendsToday`      | Transmissions today                                                                                                                                         | number           |
| `sendsTodayAuto`  | Automatic transmissions today (part of `sendsToday`, the rest was sent manually: test, editor, command)                                                     | number           |
| `sendsTodayPress` | Images after a button press above the day limit today (only with button)                                                                                    | number           |
| `lastSent`        | Last sent                                                                                                                                                   | number           |
| `lastShown`       | Last shown                                                                                                                                                  | number           |
| `expectedAt`      | Expected display                                                                                                                                            | number           |
| `lastError`       | Last error                                                                                                                                                  | string           |
| `warning`         | Note on the content                                                                                                                                         | string           |
| `turned`          | The image on the label is for a mounting rotated by 90°                                                                                                     | boolean          |
| `pages`           | Pages 2 to 8 as JSON (from 0.10.0), see [Pages](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md)                                                     | string, writable |
| `page`            | Page shown (0 = not known); writing switches the page                                                                                                       | number, writable |
| `pageCount`       | Number of pages                                                                                                                                             | number           |
| `pageName`        | Name of the page shown                                                                                                                                      | string           |
| `notice`          | Current notice as JSON (from 0.10.0), empty without notice, see [Notice](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#datenpunkte) | string           |
| `noticesToday`    | Notices today (from 0.10.0)                                                                                                                                 | number           |

### `tags.<MAC>.cmd.*`

| State       | Meaning                                                                                                                                                | type              |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------- |
| `send`      | Render and send now                                                                                                                                    | boolean, writable |
| `refresh`   | Redraw                                                                                                                                                 | boolean, writable |
| `clear`     | Empty queue                                                                                                                                            | boolean, writable |
| `reboot`    | Restart tag                                                                                                                                            | boolean, writable |
| `scan`      | Search channels                                                                                                                                        | boolean, writable |
| `deepSleep` | Deep sleep                                                                                                                                             | boolean, writable |
| `led`       | LED blink (JSON, only with LED, from 0.9.0), see [LED from scripts](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten) | string, writable  |
| `ledStop`   | LED stop (only with LED, from 0.9.0)                                                                                                                   | boolean, writable |
| `pageNext`  | Next page (from 0.10.0)                                                                                                                                | boolean, writable |
| `pagePrev`  | Previous page (from 0.10.0)                                                                                                                            | boolean, writable |
| `pageHome`  | Page of the plan (from 0.10.0)                                                                                                                         | boolean, writable |
| `notice`    | Show notice (text or JSON, empty ends it, from 0.10.0)                                                                                                 | string, writable  |

### `tags.<MAC>.events.*`

Only with labels that have a button (`nfc` at the first event), from 0.9.0, see [Buttons and LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#tasten).

| State                | Meaning                                                                                 | type             |
| -------------------- | --------------------------------------------------------------------------------------- | ---------------- |
| `button1`, `button2` | Time of the last press of this button; `button3` to `button10` arise at the first press | number           |
| `lastButton`         | Last pressed button                                                                     | number           |
| `buttonCount`        | Button presses (counter across all buttons)                                             | number           |
| `acknowledged`       | Last acknowledged                                                                       | number, writable |
| `nfc`                | Phone held against the label                                                            | number           |
| `imageDue`           | Image after a press is still pending                                                    | boolean          |
| `lastError`          | Last error of an action, empty after an error-free press                                | string           |

### `tags.<MAC>.preview.*`

| State        | Meaning                       | type    |
| ------------ | ----------------------------- | ------- |
| `url`        | Own preview image             | string  |
| `apUrl`      | Preview image of the AP       | string  |
| `apError`    | Reason for missing AP preview | string  |
| `pixelMatch` | Own image equals AP preview   | boolean |

## Notes on individual datapoints

- `tags.<MAC>.content.trigger` and `content.params` are JSON texts. It is easier to set them in the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog). Example of a trigger: `{"mode":"change","debounceSec":10}`, `{"mode":"interval","cron":"0 5 * * *"}` or `{"mode":"command"}`. Further keys with their counterpart in the dialog: `intervalMin` (cycle, 1 to 10080; with `interval` exactly one of `intervalMin` and `cron`), `minIntervalMin` (minimum interval), `maxPerDay` (at most per day), `quiet` (quiet time, `{"from":"22:00","to":"06:00"}`), `timeOnly` (time alone triggers), `watch` (triggering data points, list of IDs, only with `change`). The adapter rejects unknown keys.
- `tags.<MAC>.content.state`: `waiting` (the adapter holds back a new result, for example because of an open transfer, the minimum interval or a quiet time, and sends it later), `sent` (sent to the AP, the label has not yet fetched it), `shown` (displayed), `error`.
- `tags.<MAC>.content.source`: `ap` (the label shows content of the AP; triggers do not send) or `layout` (layout of the adapter). It switches to `layout` after the first transmission of the layout or with **Save assignment**.
- `aps.<schlüssel>.info.online` and `tags.<MAC>.status.available` (role `indicator.reachable`) have each had a partner with the opposite since 0.6.0: `info.unreachable` and `status.unreachable` (role `indicator.maintenance.unreach`). A label is considered unreachable if its check-in is overdue for longer than **Label offline after overdue check-in (min)**. After updating to 0.6.0, the adapter creates the new data points for all existing labels and access points on start and sets them to the opposite of the old value; a label without a value in `status.available` remains without a value in `status.unreachable` until the first comparison with the access points.
- `tags.<MAC>.content.warning`: `layoutMissing: <id>` (the assigned layout no longer exists) and/or
  `missing: <ids>; noValue: <ids>` (states without an object or without a value) and/or `qr: <gründe>` ([QR code](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wenn-der-code-fehlt) is missing or hard to read).
- `tags.<MAC>.cmd.send` also sends without a change of content. Such a transmission counts against the daily limit and is dropped above it.
- `tags.<MAC>.settings.buttons` and `settings.led` are JSON texts. It is easier to set them in the [label dialog](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md). Examples: `{"1":{"acknowledge":true,"set":{"id":"0_userdata.0.licht","mode":"toggle"}},"2":{"set":{"id":"0_userdata.0.szene","mode":"value","value":3}}}` and `{"when":{"source":{"state":"0_userdata.0.alarm"},"op":"==","value":true},"color":"#ff0000","maxMinutesPerDay":240,"quiet":true}`. Invalid entries are rejected by the adapter with a warning, and the old value is restored.
- `tags.<MAC>.settings.drawingApWanted`: the AP that should draw from the next transmission on. Only the AP to which the label is connected is allowed.