---
chapters: {"pages":{"en/adapterref/iobroker.freekiosk/README.md":{"title":{"en":"ioBroker.freekiosk"},"content":"en/adapterref/iobroker.freekiosk/README.md"},"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md":{"title":{"en":"Third-party notices"},"content":"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md"}}}
---
![Logo](admin/freekiosk.png)
# ioBroker.freekiosk

[![NPM version](https://img.shields.io/npm/v/iobroker.freekiosk.svg)](https://www.npmjs.com/package/iobroker.freekiosk)
[![Downloads](https://img.shields.io/npm/dm/iobroker.freekiosk.svg)](https://www.npmjs.com/package/iobroker.freekiosk)
![Number of Installations](https://iobroker.live/badges/freekiosk-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/freekiosk-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.freekiosk.png?downloads=true)](https://nodei.co/npm/iobroker.freekiosk/)

**Tests:** ![Test and Release](https://github.com/typhosj/ioBroker.freekiosk/workflows/Test%20and%20Release/badge.svg)

## FreeKiosk adapter for ioBroker

[FreeKiosk](https://freekiosk.app) ([RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk)) is an open-source kiosk app for Android tablets, an alternative to Fully Kiosk Browser. This adapter reads the status of your FreeKiosk tablets into ioBroker states and lets scripts, Blockly and vis control them: screen, brightness, volume, URL, screensaver, text-to-speech, screenshots, camera photos, motion detection, remote keys and display mode.

Each tablet talks to the adapter over either REST (the adapter polls the tablet) or MQTT (the tablet pushes to a broker built into the adapter).

## Requirements

* FreeKiosk 2.0.0 or newer, 2.1.1 or newer recommended: older versions lose the MQTT status after a reconnect and ignore some MQTT commands, and switching auto-brightness and opening the settings need 2.1.0 (see Known limits).
* Node.js 22.19 or newer (required by the MQTT broker library aedes 2)
* ioBroker admin 7.8.21 or newer (the tablet list is the Device Manager of the admin adapter)

## Setup over REST

1. In FreeKiosk open Settings > Advanced > REST API, enable it, and note the port (default 8080). Optionally set an API key.
1. Turn on "Allow remote control" in FreeKiosk, otherwise the tablet refuses all commands.
1. Add the tablet as described under "Tablets" below: transport `REST`, the tablet's host and port. If you set an API key, enter it on the REST tab.
1. The REST tab also holds the poll interval in seconds (default 30, allowed 5 to 3600; values outside that range are clamped). A new poll starts only after the previous one has finished.

## Setup over MQTT

1. In the adapter settings open the MQTT tab and set the port (default 1886), a user and a password. The base topic (default `freekiosk`) must be the same as the base topic in FreeKiosk's MQTT settings.
1. In FreeKiosk open Settings > Advanced > MQTT and enter the ioBroker host as broker, the port, the same user and password, the same base topic, and a device name.
1. Turn on "Allow remote control" in FreeKiosk.
1. Add the tablet as described under "Tablets" below, with transport `MQTT` and FreeKiosk's device name as topic ID. The broker starts with the first MQTT tablet; until then FreeKiosk reports "connection refused". A tablet that connects under a topic ID that no tablet uses is logged with the topic ID to add.
1. The user and password on the MQTT tab are optional in the form, but MQTT tablets need them: without them the card of every MQTT tablet shows the problem and the tablet does not start.

Only over MQTT: motion detection, always-on motion detection, periodic screenshots and camera photos, and their intervals. Screenshots and camera photos work over both transports: over REST the adapter downloads them directly when you press the button (screenshot as PNG, camera photo as JPEG); over MQTT the tablet publishes them (JPEG) to the broker, but only for the image streams turned on in FreeKiosk's MQTT settings. `images.screenshotEnabled` and `images.cameraEnabled` show which are on; a capture of a stream that is off is refused with a warning.

## Tablets

Tablets are managed in the ioBroker Device Manager, which is the tab "Tablets" of the instance settings and also the Device Manager entry in the admin sidebar. Every tablet is a card with its name, transport, host or topic ID and status. Use "Add tablet" to create one (up to 50), and the buttons on a card to edit, enable or disable and delete it. The REST and MQTT tabs keep their Save button, and saving them restarts the adapter.

* Changes on the cards apply at once and need no restart: an added or enabled tablet starts, a disabled or deleted one stops.
* The controls of a card (screen, screensaver, brightness, volume, reload) work only while the tablet is reachable. Admin 8.3.30 and later disables them while the tablet is offline; enable, edit and delete stay available.
* The tablet list needs a running instance. While the instance is stopped, the tab shows "instance is not active". The adapter runs fine without tablets and without a broker, so this only matters after a crash.
* Delete removes the tablet's objects and stored images. If one of its states has custom settings such as history, the adapter deletes nothing and tells you which states block it (the first 10 and the number of further ones); remove the custom settings, then delete the tablet again. The same protection applies to the MQTT-only states that the adapter removes when a tablet is switched to REST.
* A tablet whose stored settings are missing or invalid (for example an object kept after a failed deletion, or one created by a script) is shown with its error on the card. Edit and delete still work; it does not run.
* A REST tablet that answers 401 (API key missing or wrong) stops polling and shows this on its card. Correcting the key on the REST tab restarts the instance; after correcting it in FreeKiosk instead, disable and enable the tablet.
* The page "Health" of admin 8.4.0 and later lists every enabled tablet that does not work, with the same reason as its card: invalid settings, a failed start, an MQTT broker that does not run, or a rejected API key. It also warns about every online tablet with less than 10 % free storage, from the last status. A tablet that is only offline is not listed there; admin reports offline devices itself.

The fields of a tablet:

* **Name**: shown on the card, at most 64 characters. Empty uses the object ID.
* **Object ID**: ASCII letters, digits, `_` and `-`, at most 32 characters, unique regardless of case, and not `info`. It cannot be changed after the tablet was created, because the objects and their history hang on it. To use another ID, create a new tablet and delete the old one.
* **Transport**: `REST` or `MQTT`. All fields are kept when you switch, so switching back restores the host or topic ID.
* **Host and port** (REST only): a hostname or IP address without `http://`, path or IPv6 zone (`%wlan0`); the port defaults to 8080.
* **Topic ID** (MQTT only): FreeKiosk's device name from its MQTT settings, at most 64 characters; empty uses the object ID. FreeKiosk sends the name unchanged (for example the model name `KFTRPWI`); the adapter compares it in lowercase with every character other than `a-z`, `0-9`, `_` and `-` as `_`, so `KFTRPWI` and `kftrpwi`, or `Wall Display` and `wall_display`, are the same tablet. Topic IDs must be unique in that form.

While the MQTT tab is incomplete (port, base topic, user or password), an MQTT tablet cannot be added or enabled, and an enabled tablet cannot be saved with MQTT, whether you switch it to MQTT or it already uses MQTT; the message tells you to fill in the MQTT tab first. A disabled tablet can be edited and switched to MQTT, and enabled once the MQTT tab is complete.

### Updating from 0.1.x

The first start of this version converts the device table of the instance settings into device objects, one per row, and keeps the table's settings. Nothing is deleted. Rows without a usable object ID, rows whose object ID is used twice (regardless of case) and rows beyond the 50th are not converted: the log lists each of them as a warning with its name, transport, host, port and topic ID, so you can add them again in the Device Manager. A tablet that 0.1.x had removed from the table but kept because of custom settings such as history appears disabled, with the missing settings as its error; edit it to use it again, or delete it. After that the table no longer exists in the settings, and the JSON export of the instance settings no longer contains the tablets (an object backup does).

If you go back to 0.1.x afterwards, that version finds no tablets and deletes nothing. But saving the 0.1.x instance settings stores an empty table, and the next 0.1.x start then deletes every tablet whose states have no custom settings. Re-enter the tablets with their old object IDs in the 0.1.x settings before you save them.

## Security

The built-in broker and FreeKiosk's REST API are not encrypted. Keep both inside your LAN, never forward their ports to the internet, and use a broker password that you use nowhere else.

Whoever may send messages to the adapter instance can add, change and delete tablets, and the REST API key is sent to the host entered for a tablet. ioBroker allows this only for the administrator group by default; keep the `sendto` permission with administrators. The same applies to whoever may change the adapter's objects, because a tablet's host is stored in its device object.

## States

Each tablet is a device object named after its object ID.

| Channel | Content |
|---|---|
| `info` | `unreachable` (true while the tablet is offline), last update, transport, FreeKiosk version, model, manufacturer, Android version, IP, device owner and kiosk mode |
| `battery` | level, charging, temperature |
| `screen` | screen on/off, brightness, screensaver (active, and a switch that shows the last acknowledged command because FreeKiosk does not report the setting), auto-brightness switch |
| `webview` | current URL (writable to navigate), loading, can go back, URL rotation |
| `wifi` | SSID, signal strength (dBm and %) |
| `sensors` | light, proximity; over MQTT also motion and motion always on |
| `audio` | volume |
| `system` | memory used, free storage |
| `images` | paths of the latest screenshot and camera photos with their time; over MQTT also auto-capture switches and intervals |
| `commands` | reload, wake, reboot, clear cache, lock, restart UI, open the settings PIN screen, audio stop and beep, screenshot, camera photos, URL rotation start and stop, text-to-speech, toast, launch app, execute JavaScript, audio play, mode |
| `remote` | D-pad and navigation buttons, key, key combo and text input |

* Buttons: write `true`.
* `screen.autoBrightness` lets FreeKiosk set the brightness from the light sensor. Switching it off returns to the brightness set by hand, and writing `screen.brightness` switches it off as well. FreeKiosk ignores both when its brightness management is turned off.
* `commands.openSettings` opens the PIN screen to FreeKiosk's settings; the PIN still has to be entered on the tablet.
* `webview.url` takes an http(s) URL.
* `commands.audioPlay` takes a URL or JSON such as `{"url":"http://...","loop":false,"volume":50}`.
* `commands.mode` takes `{"mode":"webview","url":"http://..."}`, `{"mode":"external_app","package":"com.example.app"}` or `{"mode":"media_player"}`. A `url` must be http(s).
* Images are stored in the instance file storage. To show one in vis, use the path from `images.*`; the web adapter serves it as `/freekiosk.0/<id>/<file>`.
* If nothing happens when you send a command, check "Allow remote control" in FreeKiosk first. With it off, REST refuses commands and an MQTT tablet does not subscribe to them; in both cases the adapter logs a warning and does not acknowledge the command.
* A command is acknowledged only after it was delivered: over REST when the tablet answered with success, over MQTT when the broker handed it to the tablet's command subscription. If the tablet is offline, the command is dropped with a warning and not queued.

## Known limits

* Switching auto-brightness and opening the settings PIN screen need FreeKiosk 2.1.0 or newer. Over REST, older versions refuse both and the adapter logs a warning; over MQTT they ignore them, and `screen.autoBrightness` returns to the reported value with the next status.
* FreeKiosk before 2.1.0 stops sending its status over MQTT after a reconnect to the broker ([RushB-fr/freekiosk#328](https://github.com/RushB-fr/freekiosk/issues/328)): the tablet stays online in ioBroker and still takes commands, but its states can stop updating. Update FreeKiosk to 2.1.0 or newer. REST tablets are not affected.
* Over MQTT, FreeKiosk before 2.1.1 ignores the commands restart UI, lock, key, key combination and text input ([RushB-fr/freekiosk#438](https://github.com/RushB-fr/freekiosk/pull/438)). Update FreeKiosk to 2.1.1 or newer. REST tablets are not affected.
* The adapter restores the names, roles and units of its states and channels on every start, so a name changed there in the object browser does not last. The name of the tablet itself (its device object) is yours and stays. Custom settings such as history stay.
* One API key and one broker login are shared by all tablets.
* No encryption: FreeKiosk's REST API speaks plain HTTP and the broker has no TLS, so the API key, the broker login and the commands cross the network unencrypted. Keep the tablets in a trusted network.
* The adapter reads a tablet's configuration at start and when you use the Device Manager. If you change or delete a tablet's device object in the object tree or with a script, the change takes effect at the next start of the instance; until then the tablet keeps running with the old values while its card shows the stored ones.
* The MQTT broker stays open after the last MQTT tablet was deleted or disabled and keeps its port until the instance is restarted.

## Logo

The adapter icon is derived from the FreeKiosk logo of [RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk) (redrawn, with added signal waves), used under the MIT License of that project. The licence notice ships with the adapter in [THIRD-PARTY-NOTICES.md](/#/docs/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.0.1 (2026-12-21)
* (typhosj) Requires Node.js 22.19 or newer: the MQTT broker library needs it since 1.0.0

### 1.0.0 (2026-12-21)
* (typhosj) First stable version, without breaking changes against 0.3.0
* (typhosj) On the "Health" page of admin 8.4.0 and later, the adapter lists every enabled tablet that does not work and why: invalid settings, a failed start, an MQTT broker that does not run, or a rejected REST API key. It also warns about online tablets with less than 10 % free storage
* (typhosj) While a tablet is offline, the Device Manager disables the controls of its card (admin 8.3.30 and later)
* (typhosj) Requirements: FreeKiosk 2.1.1 or newer is recommended
* (typhosj) Dependencies updated: @iobroker/dm-utils 3.3.0
* (typhosj) REST: a tablet that answers 401 shows "API key rejected" or "API key required" on its Device Manager card

### 0.3.0 (2026-12-11)
* (typhosj) (breaking) `info.online` is replaced by `info.unreachable` (role `indicator.maintenance.unreach`), so vis and iot recognize offline tablets (issue #10). The value is inverted: `true` means the tablet is offline. Adjust scripts and vis views that read `info.online`. A tablet deletes its `info.online` when it starts; a state with custom settings such as history is kept until the custom settings are removed.
* (typhosj) `screen.autoBrightness` is now a switch, also on the Device Manager card (FreeKiosk 2.1.0 or newer)
* (typhosj) New button `commands.openSettings` opens the settings PIN screen on the tablet (FreeKiosk 2.1.0 or newer)
* (typhosj) Known limits updated: the MQTT status after a reconnect is fixed in FreeKiosk 2.1.0; over MQTT, FreeKiosk before 2.1.1 ignores restart UI, lock and the keyboard commands; the REST API key and the broker login travel unencrypted

### 0.2.0 (2026-12-06)
* (typhosj) (breaking) Tablets are now added, edited and deleted in the Device Manager (tab "Tablets" and admin sidebar) instead of the table in the instance settings; changes apply at once without a restart (issue #5). The first start migrates the table to device objects. Requires admin 7.8.21 or newer. After a downgrade to 0.1.x, re-enter the tablets before saving the settings.
* (typhosj) `info.connection` is true only while at least one tablet is enabled, every enabled tablet runs and every running tablet is online.
* (typhosj) The MQTT broker starts with the first MQTT tablet and is tried again when an MQTT tablet is added, edited or enabled.
* (typhosj) The Device Manager cards have controls for screen, screensaver, brightness, volume and page reload, and a details dialog with FreeKiosk version, Android version, IP address and battery level
* (typhosj) Objects with custom settings such as history are no longer deleted: deleting such a tablet is refused with a list of these states, and a tablet switched to REST keeps its MQTT-only states until the custom settings are removed
* (typhosj) MQTT: the broker closes a connection that sends no login within 10 s and accepts at most 4 connections without login from one address, so idle connections from one host can no longer lock the tablets out
* (typhosj) MQTT: a subscription with a wildcard in place of the topic ID is refused
* (@GermanBluefox) The port of the MQTT broker is reported to js-controller 8, which warns when a port is used twice

### 0.1.0 (2026-11-05)
* (typhosj) MQTT: an empty image from the tablet no longer replaces the last stored image
* (typhosj) MQTT: commands are refused with a warning while "Allow remote control" is off in FreeKiosk, instead of being acknowledged
* (typhosj) MQTT: new states `images.screenshotEnabled` and `images.cameraEnabled`; a screenshot or camera capture of a stream that is off in FreeKiosk is refused with a warning instead of being acknowledged
* (typhosj) MQTT: the broker closes a client that publishes to a `$SYS/` topic
* (typhosj) MQTT: topic IDs match regardless of case and of characters other than a-z, 0-9, _ and -, because FreeKiosk sends its device name unchanged (such as `KFTRPWI`); commands go out in the spelling the tablet uses
* (typhosj) MQTT: the log says when the broker does not start because no MQTT tablet is configured, and names the topic ID to enter for a tablet that is not in the device table
* (typhosj) Screenshots and camera photos are stored one at a time per tablet and kind, so an older image can no longer overwrite a newer one; over REST, presses during a download lead to one more download
* (typhosj) The adapter now stops at once even while a connection to the broker is still being set up
* (typhosj) Names, roles and units of the adapter's objects are restored on every start
* (typhosj) The time states `info.lastUpdate` and `images.*Time` have the unit ms
* (typhosj) The web view URL and the display mode URL must start with http:// or https://; spaces around the web view URL are removed before it is sent
* (typhosj) The settings check object IDs, hosts, topic IDs, the base topic and the MQTT login before saving; object IDs and topic IDs must be unique
* (typhosj) REST: a host with an IPv6 zone (such as `%wlan0`) is rejected, because no URL can be built from it
* (typhosj) The objects and images of a tablet whose row was deleted from the device table are deleted at the next start
* (typhosj) REST: a tablet that answers 401 while no API key is set is logged as "requires an API key"; error messages keep the HTTP status even when the tablet's error answer is too large

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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