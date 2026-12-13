---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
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
| `settings.sendAllowlist` | Send guard: tags that may be written (JSON list of MACs), see [Send guard](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard) | string, writable |
| `ai.requestsToday` | Requests to the image AI service today | number |
| `ai.costToday` | Estimated costs of the AI pictures today (USD) | number |
| `ai.lastImage` | Time of the last new AI picture | number |
| `ai.lastError` | Last error of the image AI service | string |
| `ai.blockedUntil` | Requests paused until (0: not paused, -1: until restart) | number |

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

### `tags.<MAC>.settings.*`

| State | Meaning | Type |
|---|---|---|
| `alias` | Name | string, writable |
| `contentMode` | Content type | number, writable |
| `modeConfig` | Content parameters | string, writable |
| `rotate` | Rotation | number, writable |
| `lut` | Refresh mode | number, writable |
| `invert` | Invert colours | boolean, writable |
| `drawingAp` | Drawing AP (setting) | string, writable |
| `drawingApWanted` | Wanted drawing AP (with the next send) | string, writable |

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
| `lastSent` | Last sent | number |
| `lastShown` | Last shown | number |
| `expectedAt` | Expected display | number |
| `lastError` | Last error | string |
| `warning` | Hint about the content | string |

### `tags.<MAC>.cmd.*`

| State | Meaning | Type |
|---|---|---|
| `send` | Render and send now | boolean, writable |
| `refresh` | Redraw | boolean, writable |
| `clear` | Clear queue | boolean, writable |
| `reboot` | Restart the tag | boolean, writable |
| `scan` | Scan channels | boolean, writable |
| `deepSleep` | Deep sleep | boolean, writable |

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
  `missing: <ids>; noValue: <ids>` (states without an object or without a value).
- `tags.<MAC>.cmd.send` sends even without a change of the content. Such a send counts against the daily limit and is
  dropped above it.
- `tags.<MAC>.settings.drawingApWanted`: the AP that should draw from the next send on. Only the AP that the tag is linked
  to is allowed.