![Logo](admin/cam-recorder.png)

# ioBroker.cam-recorder

[![NPM version](https://img.shields.io/npm/v/iobroker.cam-recorder.svg)](https://www.npmjs.com/package/iobroker.cam-recorder)
[![Downloads](https://img.shields.io/npm/dm/iobroker.cam-recorder.svg)](https://www.npmjs.com/package/iobroker.cam-recorder)
[![License](https://img.shields.io/github/license/sadam6752-tech/ioBroker.cam-recorder.svg)](LICENSE)

[![NPM](https://nodei.co/npm/iobroker.cam-recorder.png?downloads=true)](https://nodei.co/npm/iobroker.cam-recorder/)

![Test and Release](https://github.com/sadam6752-tech/ioBroker.cam-recorder/workflows/Test%20and%20Release/badge.svg)

## Camera recorder adapter for ioBroker

Records short video clips (MP4 or GIF) and snapshots (JPEG) from RTSP cameras, for example a
[DoorBird](https://www.doorbird.com/) door station, when the doorbell rings or motion is detected, and can send the
result to Telegram, MAX, email and other messengers.

- **ffmpeg is included.** The adapter brings its own ffmpeg binary (package
  [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)), nothing has to be installed on the system.
- **No passwords in scripts.** Camera logins live in the adapter settings and are stored encrypted. Scripts only name
  the camera.
- **Works without scripts.** A trigger table connects any state (doorbell, motion, a button) to a camera.
- **Kind to small systems.** ffmpeg only runs while a clip is recorded, the number of parallel ffmpeg processes is
  limited, and the camera stream can be copied instead of re-encoded.

## Settings

### Cameras

One row per camera: a name, the RTSP URL, user and password. Examples of RTSP URLs:

| Camera             | URL                                                   |
| ------------------ | ----------------------------------------------------- |
| DoorBird           | `rtsp://192.168.1.20:554/mpeg/media.amp`              |
| Hikvision          | `rtsp://192.168.1.40:554/Streaming/Channels/101`      |
| Reolink            | `rtsp://192.168.1.41:554/h264Preview_01_main`         |
| UniFi Protect      | `rtsp://<console>:7447/<alias>` (see below)           |
| Most ONVIF cameras | see the manual of the camera or the ONVIF device tool |

A login typed into the URL (`rtsp://user:password@host/...`) is moved into the user and password fields at the next
start. Special characters in passwords are fine, the adapter encodes them for ffmpeg.

_Transport_ is TCP by default; it works reliably also from Docker containers. _Key frames only_ helps when snapshots
of an H.265 camera come out grey.

_↻_ turns the picture of a camera that is mounted upside down or on its side and cannot turn it itself: 90°, 180° or
270° clockwise, or mirrored (↔ left and right, ↕ top and bottom). Snapshots, GIFs, re-encoded clips, timelapse videos
and the pictures for the AI check are turned for real; widths count for the turned picture. A copied mp4 (_Copy the
camera stream_) cannot be turned without re-encoding: it gets a mark (display matrix) that Telegram, browsers, VLC and
most players apply when they show the video. With an ffmpeg of the system older than 6.0, which cannot write that mark,
the clips of a turned camera are re-encoded instead (the bundled ffmpeg is new enough).

_Sound_ takes the sound of the camera into the mp4 clips, also into those from the pre-recording, so they play with
sound in Telegram and elsewhere. The camera must send the sound in its RTSP stream; many cameras have it off by default
or only in one of their streams (look for audio in the video or stream settings of the camera). Cameras send G.711 or
AAC; the adapter always writes AAC, which mp4 and the messengers need, also when the picture is copied. GIFs, snapshots
and timelapse videos stay silent. A camera without sound still records, only without sound.

With sound, picture and sound keep their times. A clip recorded live starts at the connection: a camera with a key
frame only every few seconds shows its first picture a moment after the sound starts. Clips from the pre-recording do
not have this gap.

The camera name becomes the object id: `Front Door` → `cam-recorder.0.cameras.front_door`. Letters with
diacritics are transliterated (`ü` → `ue`, `é` → `e`), other special characters become `_`.

#### Online or offline

Every minute the adapter checks whether each camera is online and writes it into `cameras.<camera>.reachable` (the
status of the card in the Device Manager). Without further settings it opens a TCP connection to host and port of
the URL. With a camera behind an NVR (UniFi Protect, Frigate, go2rtc, Synology Surveillance Station) this only shows
the NVR: it accepts the connection while the camera behind it is off. Two ways out:

- **Online state** (column of the camera): any state that tells whether the camera is online, e.g. of the adapter of
  the NVR. `true`, a number other than 0, `connected`, `online`, `on`, `ok`, `yes`, `up` count as online, every other
  value as offline. The adapter follows its changes at once; a state that does not exist is reported at the start and
  the camera is checked as before.
- **UniFi Protect login** (below the table): cameras of UniFi Protect stream through the console (`rtsp://<console>:7447/<alias>`
  or `rtsps://<console>:7441/<alias>`, the URL from _Protect → camera → Settings → Advanced → RTSP_). With a local user
  of the console the adapter logs in to the console every minute, reads the camera list once for all cameras, and
  takes `isConnected` of the camera whose stream has the alias of the URL. No further adapter is needed. Create a
  local user (not a UI account with two-factor login) in _UniFi OS → Admins & Users_; the role _View Only_ for
  Protect is enough. The HTTPS port is 443 on UniFi OS consoles (UDM, UNVR, Cloud Key Gen2+ with UniFi OS).
  When the console does not answer or refuses the login, a warning is logged once and its cameras are checked by TCP
  meanwhile; after a refused login the adapter waits 15 minutes before it tries again, so a wrong password does not
  lock the user. A camera whose alias the console does not know (RTSP switched off for it, or the URL changed after a
  reset) shows as not reachable, with a warning.

### Triggers

| Column                     | Meaning                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------- |
| State                      | Any state, e.g. `doorbird.0.Doorbell.1.trigger` or `doorbird.0.Motion.trigger`                |
| When                       | _Value is true_ (default) or _Every write_                                                    |
| Cooldown                   | Seconds in which further writes start no new clip (a doorbell pressed three times = one clip) |
| Only if, Comparison, Value | Optional condition, see below                                                                 |
| Camera                     | Name of a camera of the first tab                                                             |
| Action                     | Video clip, snapshot, or both (both run at the same time, the photo arrives first)            |
| Duration                   | Seconds, 0 = value of the _Recording_ tab                                                     |
| Format                     | MP4 video, GIF animation, or _Default_                                                        |
| Message                    | Profiles of the _Send_ tab that get the result, several comma separated; empty = no message   |

**Conditions.** A trigger with _Only if_ fires only while that state compares as set: `=`, `≠`, `>` or `<`
against _Value_. Examples: `0_userdata.0.away` `=` `true` (only when nobody is home), `javascript.0.isNight` `=`
`true`, `hm-rpc.0.ABC.LUX` `<` `50`. A boolean state also matches `1`/`0`, `on`/`off`, `yes`/`no`; texts are compared
without case. The state is read at the moment of the event; a skipped event is logged and starts no cooldown.

Every write of the state counts, also when the value does not change. With pre-recording, a write inside the cooldown
**extends** the clip that is still being cut instead of being ignored: the clip then ends the trigger's duration after
the last ring, up to _Maximum clip length_ on the _Recording_ tab (default 30 s). The log shows it as `extended 2x`.

### Recording

Clip length and format, and how MP4 files are made:

- **Re-encode** (default): the clip is scaled (default width 640 px) and encoded with H.264, small files that Telegram
  plays everywhere. This uses CPU for the length of the clip.
- **Copy the camera stream**: almost no CPU, original resolution. The camera has to send H.264.
  A copied stream can only start at a key frame, while the clip length counts from the connection: with a camera
  that sends a key frame every few seconds, a copied clip is shorter by up to that interval. Re-encoded clips start
  their length at the first picture and keep the full length.

GIF animations are always re-encoded (width and frame rate on the same tab).

### Pre-recording

A doorbell clip that starts when the button is pressed misses the person walking up to the door. With pre-recording
the clip also contains the seconds **before** the event.

- **Off by default.** Switch it on with _Pre-recording_ on the _Recording_ tab, then set _Pre-recording (s)_ (1 to 30)
  for each camera that should use it. Cameras with 0 are not affected.
- **What it costs.** For each such camera one ffmpeg process runs all the time. It copies the camera stream into
  2-second pieces without re-encoding (little CPU, a few MB of disk in the temp folder) and deletes old pieces. The
  camera keeps one stream open permanently — check that it allows a second stream for snapshots and live views.
- **How a clip is made.** At the event the adapter waits until the seconds after the event are on disk, joins the
  pieces and cuts the window _pre-recording + clip length_. A clip is therefore ready about 2 to 4 seconds later than
  without pre-recording. The duration in the trigger table and in `sendTo` is the time **after** the event.
- **Snapshots** come from the buffer while it runs: the newest picture on disk, at most about a second old, without a
  second connection to the camera — instant, and it shows the moment of the event. `sendTo` with `live: true` asks the
  camera instead.
- **Live picture.** The column _Live (s)_ of the tab _Cameras_ (greyed out without pre-recording) turns the newest key
  frame of the buffer into `cam-recorder.0.storage/<camera>_live.jpg` every so many seconds, for an image widget of
  vis with the same refresh interval (through a web instance, e.g. `http://<host>:8082/cam-recorder.0.storage/door_live.jpg`).
  Only key frames are decoded, so it costs almost no CPU and no second connection; the picture is at most one key
  frame interval old. For real live video use go2rtc; cam-recorder can then take its RTSP stream as camera URL.
- **When something fails** (camera offline, stream stalled for 20 s), the process is restarted after 5 s, 10 s, 30 s,
  60 s, then every 5 minutes, with a warning in the log. While it restarts, a clip still takes the seconds before the
  event from the pieces already on disk (the part after the event may then jump over the seconds of the restart).
  Only when no piece reaches back to the event, the clip is recorded from the event on as without pre-recording,
  with a warning in the log. After a start of the adapter the buffer needs about
  10 seconds (ffmpeg analyses the stream, then waits for key frames) until `prebuffer` shows `running`.
- **Reading the warning.** It tells how long the stream ran and the last warnings of ffmpeg, e.g.
  `received no data for 20 s after 37 s of stream: [rtsp] RTP: missed 12 packets (5×)`. _before any data came_ means
  the camera never sent (wrong URL, login, port); _after … s of stream_ with the same time again and again means the
  camera stops sending after a while, e.g. because another client (the app of the camera, a video recorder) takes the
  stream or a session ends. Try the other transport (TCP/UDP) or switch the sound of the camera off and on.
- The pieces go to the system temp folder (`/tmp/iobroker-cam-recorder.0-prebuffer` on Linux) unless you enter a
  folder. A RAM disk (tmpfs) is a good choice on systems with an SD card.

### Send

A **profile** says where a result goes and what is sent. Triggers and timelapses choose profiles by name in their
column _Message_ (pick one from the list, or type several names separated by commas; empty or `—` = no message; the start names such
triggers in the log, unless they feed the states of the AI check),
scripts with `profiles: 'Name'`. The list of the column shows the profiles of the saved settings, so save once after
adding a profile.

| Column     | Meaning                                                                                                                              |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Name       | Unique name of the profile                                                                                                           |
| Instance   | Messaging instance, e.g. `telegram.0`, `max.0`, `email.0` (see the table below)                                                      |
| Recipient  | Optional, in the form the adapter expects; empty = the default of that adapter                                                       |
| Attachment | _Everything_ (snapshots, clips, timelapse videos), _Snapshot only_, _Clip only_, or _Text only_                                      |
| AI         | Only for a profile with criteria on the tab _AI check_: how it uses the check (see [AI check](#ai-check))                            |
| Text       | Caption: `{camera}`, `{date}`, `{time}`, `{description}` and `{matches}` are replaced, the date in the format of the system settings |
| Template   | Optional JSON message for adapters without a built-in format, or to replace the built-in one (see below)                             |

_Text only_ sends the text at once when the trigger fires, before the recording is finished, without a file — for
example a quick "Someone is at the door" while the clip with the file goes through a second profile. For a timelapse
or a script it is sent when the file is ready.

| Adapter        | What arrives                               | Recipient                                          |
| -------------- | ------------------------------------------ | -------------------------------------------------- |
| `telegram`     | the file (MP4 as video, GIF as animation)  | user, empty = all users of the bot                 |
| `max`          | the file (clip as video, picture as image) | user ID, negative group chat ID, empty = all users |
| `email`        | the file as attachment, caption as subject | address                                            |
| `pushover`     | pictures as attachment, a clip as text     | device                                             |
| `discord`      | the file                                   | `serverId/channelId`, a user id or a user tag      |
| `matrix-org`   | pictures, a clip as text                   | –                                                  |
| `signal-cmb`   | text with camera, kind and file name       | phone number                                       |
| `whatsapp-cmb` | text                                       | phone number                                       |
| `gotify`       | text                                       | –                                                  |
| `ntfy`         | text                                       | topic                                              |

All messaging adapters must run on the same host as this adapter, since they read the file from its path.

Example for a door station with two buttons for two flats:

| Name         | Instance   | Recipient | Attachment |
| ------------ | ---------- | --------- | ---------- |
| Me           | telegram.0 | Alex      | Everything |
| Father       | telegram.0 | Father    | Clip only  |
| Father (MAX) | max.0      | 123456    | Text only  |

Trigger `doorbird.0.Doorbell.1.trigger` → _Message_ `Me`; trigger `doorbird.0.Doorbell.2.trigger` → _Message_
`Father, Father (MAX)`. A name that matches no active profile is reported at the start.

**Update from 0.4.x.** The first start after the update turns the settings of the former _Notifications_ tab into
profiles, once: the Telegram instance becomes the profile `Telegram`, every further target a profile with its name
(identical targets only once, a target without a name is named after instance and recipient), all with the former
caption. Each trigger and timelapse gets the profiles it sent to before; an empty _Send to_ becomes the list of all
of them. The instance restarts once after this. Scripts with `telegram: true` keep working (see _Scripts_).

#### Template

The column _Template_ takes the JSON message that the adapter sends to the instance of the profile, as
`sendTo('<instance>', 'send', <template>)`. Leave it empty for the built-in format of the table above. Enter a
template for an adapter that is not in the table, or to replace the built-in format, e.g. to add options.

| Placeholder   | Replaced by                                                                   |
| ------------- | ----------------------------------------------------------------------------- |
| `{file}`      | full path of the file                                                         |
| `{fileName}`  | name of the file without folder                                               |
| `{fileUrl}`   | the path as `file:///…` URL                                                   |
| `{caption}`   | the _Text_ of the profile, with camera, date and time filled in               |
| `{camera}`    | name of the camera                                                            |
| `{format}`    | `mp4`, `gif` or `jpg`                                                         |
| `{duration}`  | length of the clip in seconds                                                 |
| `{recipient}` | the _Recipient_ of the profile                                                |
| `{text}`      | a ready text, e.g. `Door 09:00: mp4 clip 10 s (door_2026-11-11_09-00-00.mp4)` |

- Placeholders are replaced inside the strings of the JSON, so their values are always strings, also `{duration}`.
  Write numbers and `true`/`false` directly into the JSON.
- Quotes in the caption cannot break the template: it is parsed as JSON first, the values are filled in after.
- With _Text only_, `{file}`, `{fileName}`, `{fileUrl}`, `{format}` and `{duration}` are empty.
- A template that is no valid JSON is reported in the log at the start.

Telegram without notification sound:

```json
{ "text": "{file}", "caption": "{caption}", "user": "{recipient}", "disable_notification": true }
```

Pushover with high priority; Pushover attaches pictures only, so set the _Attachment_ of this profile to
_Snapshot only_:

```json
{ "message": "{text}", "file": "{file}", "priority": 1 }
```

Any other adapter:

```json
{ "to": "{recipient}", "title": "{camera}", "body": "{caption}", "attachment": "{file}" }
```

### AI check

With [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) and a model that understands pictures,
a profile of the _Send_ tab gets an extra message when the picture of an event shows what matters to its recipient.
The files of the event go out as before, whatever the check says, so a failed recognition never costs a message.

Choose the pi-agent instance on the tab _AI check_ and add one row per criterion, in your own words and language,
with the profiles that get the extra message when the picture meets it:

| Active | Criterion                  | Profiles   |
| ------ | -------------------------- | ---------- |
| ✓      | a person                   | Me, Father |
| ✓      | an animal in the garden    | Garden     |
| ✓      | a car in front of the gate | Me         |

When a trigger fires, the clip and the snapshot are made and sent as before. At the same time the adapter takes a
snapshot (from the pre-recording when it runs) and asks pi-agent once, with every criterion of the profiles of this
trigger. A profile whose criteria the picture meets gets one more message through its own instance and recipient:

```
🔍 Front door: a person — A man with a parcel at the door.
```

- The description comes in the language of the system settings; the state `description` of the camera keeps the
  newest one.
- _Wait for the answer of pi-agent_ (5–120 s, default 30). Without a match, when pi-agent does not answer in time, or
  when the check fails (pi-agent stopped, a model without image input) there is no extra message, and the log says
  why.
- pi-agent keeps one conversation per camera (`cam-recorder-<camera>`). It sends the picture to its model only with
  this question; later questions see a text of it. One check costs one request with one picture, and the daily token
  limit of pi-agent counts it.
- Scripts get the same check for `record` and `snapshot` with `profiles`. Timelapse videos are not checked.

**How a profile uses the check** — column _AI_ of the tab _Send_, for a profile with criteria:

| AI                              | What the profile gets                                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| _At once, extra message_        | the files at once, and the extra message above on a match (default, as described above)                         |
| _Only on an AI match_           | every file is saved, but sent only when pi-agent sees one of its criteria, with the description in the caption  |
| _Wait for AI, with description_ | one message after the check, the description in the caption; without an answer in time the file goes without it |

The description goes below the text of the profile, unless the text places `{description}` (what pi-agent saw) and
`{matches}` (the criteria met) itself, e.g. `🔍 {camera} {time}: {description}`. So one trigger can send the doorbell at
once to everybody and, through a second profile for the same recipient set to _Only on an AI match_, only the events
with a person to somebody else — a motion sensor in the garden with mostly cats and shadows is the typical case.

**States for scripts and scenes.** A row with _State_ gives each camera the state
`cam-recorder.0.cameras.<camera>.ai.<criterion>` (e.g. `…cameras.doorbird.ai.a_person`), so other adapters can act on
what the camera saw, without any message:

| Active | Criterion | Profiles | State | Hold (s) |
| ------ | --------- | -------- | ----- | -------- |
| ✓      | a person  |          | ✓     | 120      |

- The state turns `true` when pi-agent sees the criterion in the snapshot of a trigger and back to `false` after
  _Hold_ seconds (5–3600, default 60), like a motion sensor; a further match keeps it `true` and starts the time anew.
  At the start of the adapter all of them are `false`.
- A criterion with _State_ is checked at every trigger of every camera, also when the trigger has no profile. Scripts
  that ask for `record` or `snapshot` do not change the states.
- The id comes from the criterion: letters, digits and `_`; when nothing is left (e.g. Cyrillic text) it is
  `criterion_<row>`. Renaming a criterion makes a new state; the old one is removed at the next start.
- The answer comes some seconds after the trigger (snapshot plus model). For a light that must be on the moment someone
  walks up, a motion sensor is faster; the state is for decisions like "a person, not a cat".

Example with the javascript adapter:

```js
on({ id: 'cam-recorder.0.cameras.doorbird.ai.a_person', val: true }, () => {
    setState('hue.0.Entrance.on', true);
});
```

#### Report

Once a day pi-agent sums up what its checks saw since the last report, e.g.

> 📋 Report 15.11.2026
> Front door: 10:12 the postman, 14:40 a courier with a parcel, 18:05 two people rang (visitors).
> Yard: a car in the drive at 07:30 and 17:45, otherwise only cats.

| Setting                | Meaning                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| Send a daily report    | Main switch: collect the checks and send the report                      |
| Time (HH:MM)           | When it goes out, default `21:00`                                        |
| Profiles of the report | Profiles of the tab _Send_ (comma separated); empty = only `report.text` |
| Cameras                | Cameras in the report (comma separated), empty = all                     |
| Wishes for pi-agent    | Optional, e.g. "only people and vehicles, no animals"                    |

- Every AI check of a snapshot with a description adds a line (time, camera, description, criteria seen) to
  `report.json` in the data folder of the instance, which survives a restart. Only pictures that pi-agent checks
  count, so a criterion needs a profile or a _State_. No picture is kept for the report.
- At the set time pi-agent gets the lines as text (no pictures, conversation `cam-recorder-report`) and writes the
  report in the system language. The message is only this text, not the text, template attachment or file of the
  profile. When pi-agent does not answer, the plain list goes out instead; without lines nothing is sent.
- A sent report starts the next one: the lines up to then are removed.
- `report.send` sends it at once, `report.text` keeps the last one, `report.lastTime` tells when it went out. Scripts
  and agents can ask with `sendTo('cam-recorder.0', 'report', { send: false })`: the answer `{ text }` is the report
  so far, nothing is sent or removed.

### Timelapse

One row per camera: a picture every _Interval_ minutes, and once a day at _Video at_ (HH:MM, default 23:55) the
pictures become an MP4 video (_Frames per second_, width of the _Recording_ tab), named
`<camera>_timelapse_<YYYY-MM-DD>.mp4` after the day of its first picture. The pictures are deleted after the video
is made. While the pre-recording runs, the pictures come from the buffer, without a second connection to the camera.

- The button `cameras.<camera>.timelapse` (or `sendTo(…, 'timelapse', 'Front Door')`) makes the video at once.
- If the adapter was stopped at the time of the video, the missed video is made at the next start.
- _Message_ sends the video through the named profiles of the _Send_ tab.
- Disk space: one picture per minute at 640 px is about 50 MB a day until the video is made; at most 10 000 pictures
  wait per camera. Old timelapse videos are deleted after the maximum age of the _Storage_ tab.

### NAS (SFTP)

Every new clip, snapshot and timelapse video is copied to an SFTP server (a NAS such as Synology or QNAP, or any Linux
server with SSH), into `<folder>/<camera>/`. The adapter opens the SSH connection itself — no mount, no shell
command.

1. Create a user on the NAS that may only write into the target folder, and enable SFTP.
2. Enter host, port, user, password and folder, then press _Test connection_. It writes and deletes a small test
   file and shows the fingerprint of the server.
3. Enter that fingerprint: from then on a different server is refused before the password is sent. Without a
   fingerprint every copy warns in the log.

How it behaves:

- The copy runs in the background, one file after the other; notifications do not wait for it.
- A file appears on the server under its final name only when it is complete (upload as `.part`, size check, rename).
- A failed copy is logged and shown in `info.remoteError`; it is not retried, the next file is copied again.
  `info.lastRemoteCopy` holds the time of the last good copy.
- _Days kept on the server_ deletes older files of this adapter on the server (0 = keep everything); other files in
  the folders are never touched.
- _Month folders on the server_ sorts the files into `<folder>/<camera>/<yyyy-mm>/`, named by the date in the file
  name. It is meant for keeping everything: _Days kept on the server_ is then off and nothing is deleted on the
  server.
- The password is stored encrypted. The files are not encrypted on the server, only the transfer is.

### Storage

Files are written to `iobroker-data/cam-recorder.<instance>/media/` (or the folder you enter), named
`<camera>_<YYYY-MM-DD_HH-MM-SS>.<mp4|gif|jpg>`. Old files are deleted per camera and kind: the newest _n_ files are
kept (default 20) and nothing older than the maximum age (default 7 days). Other files in the folder are never
touched.

_Sort into month folders_ puts each file into `<folder>/<camera>/<yyyy-mm>/` (local time), timelapse videos too.
Whoever sorts into month folders keeps the files: the number of files and the maximum age are then off (greyed out),
and old folders are deleted by hand or by a job of your own. Files written before stay where they are.

The newest file of each camera and kind is also copied into the ioBroker file storage
(`cam-recorder.0.storage/<camera>.mp4`, `.gif`, `.jpg`), where it can be opened in the admin tab _Files_ or through a
`web` instance.

### Advanced

- **Path of ffmpeg**: empty uses the bundled binary. Enter a path to use an ffmpeg of the system instead.
- **ffmpeg processes at the same time** (default 2): further requests wait. Set 1 on weak systems or for cameras that
  allow only one stream at a time.
- **Camera timeout**: seconds until an unreachable camera counts as failed.

## Device Manager

With admin 7 or newer, the Device Manager shows one card per configured camera, in the tab _Devices_ of the
instance settings and under _Devices_ in the menu of the admin:

- **Status:** online or offline. The adapter opens a TCP connection to the host and port of the camera URL at the
  start and every minute (no login, no ffmpeg), or follows the online state or the UniFi Protect console (see
  _Online or offline_), and writes the result into `cameras.<camera>.reachable`. The last error appears as a warning
  on the card.
- **Recording now:** a red dot with _Recording_ or _Taking a snapshot_ while ffmpeg works for this camera.
- **Last clip** and **last snapshot** with date and time, and the pre-recording seconds if it is on.
- **Picture:** the last snapshot, when _Copy the newest file into the ioBroker file storage_ is on (tab _Storage_).
- **Record video** and **Snapshot:** the same as the buttons `cameras.<camera>.record` and `.snapshot` — a clip with
  the length and format of the _Recording_ tab, or a picture, without notifications. The dialog shows the file name
  or the error, then the card is updated. While the camera is offline both buttons are greyed out; the admin does
  not update the buttons by itself, so a card that was opened before shows them until the page is loaded again, and
  a click then only answers that the camera is offline.

The cameras, triggers and all other settings stay in the settings of the instance; the Device Manager only shows
them and starts recordings.

## Schedule

Besides triggers, a camera can take pictures or clips on its own: every few minutes, or at fixed times. The schedule
lives in the states `cam-recorder.0.cameras.<camera>.schedule.*`, not in the instance settings, so it changes without
a restart and scripts, Blockly, scenes and AI agents (ioBroker.pi-agent reads its description through `help`) can set
it like the card does. The states are kept in backups.

On the tab _Devices_ each camera card has two buttons:

- **Interval**: every _N_ minutes, counted from midnight (30 = at :00 and :30), optionally only between two times
  (22:00 to 06:00 works over midnight).
- **Schedule**: fixed times as a cron pattern with the cron dialog of the admin, e.g. `0 7,19 * * *` for 7:00 and
  19:00 or `*/15 * * * 1-5` for every 15 minutes on weekdays.

Both forms share _Active_, the action (snapshot, clip or both), the profiles to send to and two conditions. Each run
works like a trigger: the files are saved and sent, and the AI check runs for profiles with criteria. The card shows the
next run.

- **Send only on an AI match** (needs pi-agent on the tab _AI check_): the files are always saved, but sent only to the
  profiles whose criterion pi-agent sees in the snapshot, together with the match message. A snapshot of the yard every
  5 minutes at night then arrives only when there is "a person", not 96 times empty. Unlike a trigger, where a failed
  recognition must never cost the doorbell message, a schedule without this switch sends every run.
- **Only if**: a state and a condition, as in the trigger table, e.g. `0_userdata.0.away` `=` `true`. A run whose
  condition does not hold is skipped quietly (debug log).

| State         | Example             | Meaning                                         |
| ------------- | ------------------- | ----------------------------------------------- |
| `enabled`     | `true`              | main switch                                     |
| `interval`    | `30`                | every N minutes, 0 = off                        |
| `from`        | `22:00`             | the interval only from … (both empty = all day) |
| `to`          | `06:00`             | … until                                         |
| `cron`        | `0 7,19 * * *`      | fixed times, empty = off                        |
| `action`      | `snapshot`          | `snapshot`, `record` or `both`                  |
| `profiles`    | `Alex, Telegram`    | send profiles, empty = only saved               |
| `aiOnly`      | `true`              | send only to profiles with an AI match          |
| `onlyIfState` | `0_userdata.0.away` | run only while this state meets the condition   |
| `onlyIfOp`    | `eq`                | `eq`, `ne`, `gt`, `lt`                          |
| `onlyIfValue` | `true`              | value of the condition                          |
| `next`        | (read only)         | time of the next run, 0 = none                  |

A wrong value (a cron pattern with a typo, a time like `25:00`) is reported in the log and on the card, and that part
does not run.

## States

Per camera below `cam-recorder.0.cameras.<camera>`:

| State                | Meaning                                         |
| -------------------- | ----------------------------------------------- |
| `record`             | Button: record a clip with the default settings |
| `snapshot`           | Button: take a snapshot                         |
| `lastVideo`          | Path of the newest clip                         |
| `lastVideoTime`      | Time of the newest clip                         |
| `lastSnapshot`       | Path of the newest snapshot                     |
| `lastSnapshotTime`   | Time of the newest snapshot                     |
| `status`             | `idle`, `recording`, `snapshot` or `error`      |
| `lastError`          | Text of the last error, empty after a success   |
| `description`        | What the AI check saw in the newest snapshot    |
| `reachable`          | Online (see _Online or offline_)                |
| `unreachable`        | Inverse of `reachable` (type detector)          |
| `prebuffer`          | `off`, `starting`, `running` or `restarting`    |
| `timelapse`          | Button: make the timelapse video now            |
| `lastTimelapse`      | Path of the newest timelapse video              |
| `lastTimelapseTime`  | Time of the newest timelapse video              |
| `timelapseFrames`    | Pictures waiting for the next timelapse video   |
| `timelapseNextVideo` | Time of the next timelapse video                |

Below `cam-recorder.0.report` (see _Report_): `send` (button), `text` (the last report), `lastTime`.

`info.connection` is true when ffmpeg was found and works, `info.ffmpegVersion` shows its version.
`info.lastRemoteCopy` and `info.remoteError` report the copy to the SFTP server.

## Scripts

The answer comes when the file is complete, so there is no need to wait a fixed time:

```js
on({ id: 'doorbird.0.Doorbell.1.trigger', change: 'any' }, () => {
    sendTo('cam-recorder.0', 'record', { camera: 'Front Door', duration: 5, format: 'mp4' }, result => {
        if (result.error) {
            log(result.error, 'warn');
            return;
        }
        sendTo('telegram.0', 'send', { text: result.file, user: 'User1', caption: 'Doorbell' });
    });
});
```

| Command        | Message                                                                         | Answer                                                                                                   |
| -------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `record`       | `{ camera, duration?, pre?, format?: 'mp4' \| 'gif', width?, fps?, profiles? }` | `{ file, size, format, duration, pre, extended, fromBuffer, realDuration, camera, time }` or `{ error }` |
| `snapshot`     | `{ camera, width?, live?, profiles? }` or just the camera name                  | as above, `format: 'jpg'`                                                                                |
| `timelapse`    | `{ camera }` or just the camera name                                            | the video as above, or `{ error }` when fewer than two pictures wait                                     |
| `report`       | `{ send?: boolean }`, `send: false` only builds the text                        | `{ text }` (empty without checked events), or `{ error }` when the report is off                         |
| `listCameras`  | –                                                                               | `[{ value, label }]`                                                                                     |
| `listProfiles` | –                                                                               | `[{ value, label }]`                                                                                     |
| `help`         | –                                                                               | `{ help }`: the commands, states and rules as text for an AI agent                                       |

`profiles: 'Me, Father'` (or a list) sends the result through those profiles of the _Send_ tab. The way of 0.4.x
still works: `telegram: true` sends through every active profile, with `recipients: 'Father'` only through those.
When a profile of the message has a criterion of the tab _AI check_, the snapshot is checked as well (see _AI
check_), and the answer has `description`.
`pre` limits the seconds before the event (at most the value set for the camera, `0` = no pre-recording for this
clip); `duration` is always the time after the event, and the answer's `duration` is the whole clip.

### Shared camera commands

The adapter also answers the camera commands of the
[shared command catalog](https://github.com/ioBroker/ioBroker.assistant/blob/main/HELP.md) of ioBroker adapters, so
that ioBroker.assistant, AI agents and scripts can treat every camera adapter alike. They have full names, never send
anything through the profiles and are marked with `standard` in the answer of `help`. The commands above stay as
they are.

| Command             | Message                                  | Answer                                                                   |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------------ |
| `camera.getCameras` | –                                        | `{ cameras: [{ id, name, room?, online? }] }`                            |
| `camera.snapshot`   | `{ camera, width?, height?, fileName? }` | `{ data, contentType, time }`, `data` = the jpg as base64                |
| `camera.record`     | `{ camera, seconds?, preSeconds? }`      | `{ file, contentType, seconds, time, camera }` when the mp4 clip is done |
| `camera.getClip`    | `{ camera? }`                            | the newest clip (of the camera or of all) as with `camera.record`        |

- `camera` is the id or the name, case does not matter; an exact name wins over a part of one.
- With `fileName` the snapshot is stored as `cam-recorder.0.storage/<fileName>` and the answer is `{ file, contentType }`.
  A messenger sends it as `iobfile://cam-recorder.0.storage/<fileName>`. `height` is ignored, the picture keeps its
  proportions.
- Videos are never sent as data: the clip is put into `cam-recorder.0.storage/<camera>.mp4` and `file` names it. A clip
  of more than about 10 s answers `{ ok: true, pending: true }` at once; fetch it with `camera.getClip` when it is done.
- Errors: `{ error, reason }` with `NOT_FOUND` or `AMBIGUOUS` (and `candidates`, the camera names), `NOT_CONNECTED`
  (the camera is offline), `BAD_REQUEST`, `NOT_SUPPORTED` or `TOO_LARGE` (a clip above 25 MB).

```js
sendTo('cam-recorder.0', 'camera.snapshot', { camera: 'front door', fileName: 'door.jpg' }, result => {
    if (!result.error) {
        sendTo('telegram.0', 'send', { text: `iobfile://${result.file}` });
    }
});
```

## Security notes

- Camera passwords are stored encrypted in the instance object, and the camera list is not readable for other
  adapters (`protectedNative`).
- ffmpeg is started without a shell. Logins are removed from every log line, state and answer.
- While ffmpeg runs, its command line (with the camera login) can be seen by other users **of the same machine** in
  the process list (`ps`). ffmpeg cannot take an RTSP login from anywhere else. On a dedicated ioBroker host or in a
  container this is usually acceptable; give the camera a user that may only view the stream.
- Recorded files are not encrypted. Files copied into the ioBroker file storage can be opened by every admin user and,
  depending on its settings, through a `web` instance.
- The password of the UniFi Protect console is stored encrypted (`encryptedNative`). The console has a certificate
  of its own that nobody signed, so its certificate is not checked; use a user with the role _View Only_.
- The SFTP password is stored encrypted (`encryptedNative`). A connection test with an empty password field uses the
  saved password only for the saved server, so no script can send it to another host.

## ffmpeg license

The adapter is MIT licensed. The bundled ffmpeg binary comes from [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)
and is licensed under the GPL (it contains libx264). It is started as a separate program and not linked into the
adapter.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.9.1 (2026-12-10)

- (sadam6752-tech) New state `cameras.<camera>.unreachable` with the role `indicator.maintenance.unreach`
  (the inverse of `reachable`, whose role is deprecated) for the type detector of vis and iot

### 0.9.0 (2026-12-08)

- (sadam6752-tech) Shared camera commands of the ioBroker command catalog: `camera.getCameras`, `camera.snapshot`
  (picture as base64 or as a file of the adapter), `camera.record` and `camera.getClip` (videos as a file of the
  adapter), marked with `standard` in `help`; the old commands are unchanged
- (sadam6752-tech) Development: @iobroker/testing 6.3.4 for the tests with js-controller 8

### 0.8.6 (2026-11-23)

- (sadam6752-tech) Pre-recording: while the buffer restarts, a clip still takes the seconds before the event from the
  segments already on disk instead of starting at the event; a gif and an mp4 of the same event no longer share the
  hold of their segments and both grow on a further ring

### 0.8.5 (2026-11-19)

- (sadam6752-tech) The message `help` is declared (`supportedMessages.help`) and lists every command with `write`, so
  AI agents know which commands only read

### 0.8.4 (2026-11-16)

- (sadam6752-tech) Cameras: column _Online state_ and a login for UniFi Protect, so a camera behind an NVR shows
  offline when it is off (the TCP check only reached the NVR)
- (sadam6752-tech) Devices: _Record video_ and _Snapshot_ are greyed out on the card of an offline camera

Older changes are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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