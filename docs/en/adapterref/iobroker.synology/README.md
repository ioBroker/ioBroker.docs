---
chapters: {"pages":{"en/adapterref/iobroker.synology/README.md":{"title":{"en":"ioBroker Synology adapter"},"content":"en/adapterref/iobroker.synology/README.md"},"en/adapterref/iobroker.synology/docs/en/template.md":{"title":{"en":"2FA"},"content":"en/adapterref/iobroker.synology/docs/en/template.md"}}}
---
![Logo](admin/synology.png)
# ioBroker Synology adapter

![Number of Installations](http://iobroker.live/badges/synology-installed.svg)
![Number of Installations](http://iobroker.live/badges/synology-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.synology.svg)](https://www.npmjs.com/package/iobroker.synology)

![Test and Release](https://github.com/iobroker-community-adapters/ioBroker.synology/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/synology/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.synology.svg)](https://www.npmjs.com/package/iobroker.synology)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## Description
The driver allows you to receive data and manage your Synology NAS server.

### 2FA Settings

If you use 2FA in DSM6/7 see instructions [here](/#/docs/adapterref/iobroker.synology/docs/en/template.md). After the first rejected TOTP code, the adapter retries login once with a fresh code; if the retry is also rejected, it reports the authentication error and stops polling.

### Compatibility

This adapter requires Node.js 24 or newer. DSM 5 is no longer supported because the current Synology API definitions include DSM 6 and DSM 7 only. Existing DSM 5 settings are not changed automatically; configure a supported DSM version before starting the adapter.

### Reboot and Shutdown
The adapter will do this via SSH since v2.1.4, so please set the SSH port in the adapter setttings. You can see it in the Synology settings:
![grafik](https://user-images.githubusercontent.com/6681528/161436776-bd04b0c6-cfb2-47ab-9bee-7ea700575bbb.png)
![grafik](https://user-images.githubusercontent.com/6681528/161436897-174f3396-c2bb-4248-b91c-707005f7d2a8.png)

### sendMethod

You can send any command (method) by setting the sendMethod object, for example:
Get the SurveillanceStation info is a getInfo method with no additional parameters.

```{"method": "getInfo", "params": {}}```

### Device Manager camera previews
Surveillance Station cameras appear as read-only cards in ioBroker Device Manager. Admin 8.3.30 or newer (Device Manager GUI components 10.2.0+) displays periodically refreshed snapshots and an enlarged camera view. Older Admin versions do not support the camera-specific card and viewer; the adapter otherwise retains its existing Admin version requirement. Images are requested through the authenticated Surveillance Station client and returned in memory, without exposing NAS links or session IDs. If an H.265 camera cannot supply a native JPEG, the adapter uses an on-demand FFmpeg reader to supply scaled JPEGs in memory (FFmpeg must be installed on the ioBroker host). The enlarged view reuses the same stream while it requests frames, for both H.264 and H.265. H.264 cards still use native snapshots; frequent enlarged-view requests activate the optional RTSP reader, falling back to native snapshots when unavailable. The adapter limits simultaneous decoding: at most two preview readers run simultaneously, each outputs up to four JPEGs per second at up to 1280 pixels wide. The stream is stopped after 1.5 seconds without requests. H.265 cards refresh every four seconds; native H.264 keeps its existing interval. The existing `getSnapshot` command continues to save snapshots as before. This is snapshot preview, not live audio/video streaming. For H.265 conversion only, the adapter first tries a NAS-provided live fragmented-MP4 WebSocket compatibility transport to avoid RTSP reassembly artifacts. It uses the same authenticated NAS origin, normalizes zero/repeated MP4 timing fields, and automatically falls back to the existing RTSP path when the DSM or stream does not support this optional format. Failed probes are retried only after five minutes. H.264 and saved snapshots are unchanged. H.265 previews discard packets marked corrupt, request strict decoding and skip frame duplication across missing timestamps. The last decoded JPEG is reused only while fresh.

### Installing FFmpeg

FFmpeg is needed on the **ioBroker host that runs this adapter**, not on the Synology NAS or the browser device. It is necessary for H.265 conversion when the native snapshot API cannot supply a JPEG, and speeds up the optional H.264 enlarged preview. Native H.264 snapshots still work without it.

- **Linux (including Raspberry Pi):** The adapter declares the Linux OS dependency `ffmpeg` so [ioBroker's controller](https://github.com/ioBroker/ioBroker.js-controller#operating-system-package-management) can install it during a normal adapter install/update when the supported package manager and permissions allow it. On hardened or manually managed Debian/Ubuntu systems, if the dependency was not installed, an administrator can use `sudo apt update && sudo apt install ffmpeg`. On other Linux distributions, use their supported package manager and the appropriate FFmpeg package from the [FFmpeg download page](https://ffmpeg.org/download.html). Do not grant the adapter extra privileges.
- **Official ioBroker Docker image:** In your container manager's environment settings, add `PACKAGES=ffmpeg` (append `ffmpeg` to an existing space-separated `PACKAGES` value). In Compose, add `PACKAGES: "ffmpeg"` under the ioBroker service's `environment` section. Recreate the container using your existing persistent volume and configuration. See the [official Docker image environment variables](https://docs.buanet.de/iobroker-docker-image/docs/). Installing FFmpeg only on the Docker host is not sufficient.
- **macOS:** Use a macOS build linked from the [FFmpeg download page](https://ffmpeg.org/download.html), suitable for your CPU architecture, or your preferred package manager. Ensure its executable directory is on the ioBroker service's PATH, not just the interactive terminal's PATH.
- **Windows:** Download a Windows build linked from the [FFmpeg download page](https://ffmpeg.org/download.html), extract it to a permanent folder, and add its `bin` directory to the PATH used by the ioBroker service (Windows System Properties → Environment Variables). Restart the ioBroker service to apply the updated PATH.

For manual installations, verify that `ffmpeg -version` works under the account/environment used by ioBroker, then restart ioBroker if its PATH changed. The adapter does not download binaries or run privileged install commands itself.

**System Health:** `ffmpegMissing` is a warning when a requested H.265 snapshot requires FFmpeg and the executable cannot be found. Install FFmpeg as described above; a refreshed health check automatically clears the warning once the executable is found. A missing executable does not generate a Health finding if only native snapshots are used or if a H.264 preview falls back successfully to its native JPEG.

### Control
**commands.reboot** - reboot NAS

**commands.wake** - send Wake On Lan to NAS

**commands.shutdown** - shutdown NAS

***SurveillanceStation.cameras.{NAMECAM}***:
* enabled - Current status and enable/disable camera
* linkSnapshot - URL for snapshot

***SurveillanceStation.HomeMode.status_on*** - Current status and enable/disable homemode

***SurveillanceStation.getSnapshotCamera*** - Get snapshot by camera number, the file is saved in a directory ``...iobroker-data\synology_0\snapshotCam_2.jpg``

***AudioStation.players.{PLAYERID}***:
* play, pause, stop, next, prev - Controlling playback (button, only true)
* repeat - Repeat control (Off, All, One)
* shuffle - Shuffle control (true/false)
* volume - Volume remote player (0-100) 
* seek - Controlling playback seek (0-100)
* play_folder - Add tracks from the folder to the playlist (id folder e.g. ``dir_5816``)
* play_track - Play track by its id (e.g. ``music_120847``)
* current_play - Control and status of the current track by its number in the playlist (e.g. ``14``)

***HyperBackup***:
* taskCount - number of configured Hyper Backup tasks
* listTasks - JSON array containing each task's ID, name, current status/state and progress, plus last/next backup times, last result, and error details when available
* tasks.{DSM ID} - read-only channel per task, named after the task on the NAS, with its ID and separate states for the available task values. Numeric IDs are used directly (for example, `tasks.3`); non-numeric IDs map to safe `id_<hex>` channel segments, while the original ID remains in the `id` state. State display names are `Task ID`, `Task name`, `Backup status`, `Task state`, `Current backup progress`, `Last backup time`, `Next scheduled backup`, `Last backup result`, `Last backup error`, `Last backup error code`, and `Last backup progress details`; `last_bkp_time` and `next_bkp_time` use the `date` role for date-aware ioBroker display.

Hyper Backup status is read-only. The adapter queries the DSM `SYNO.Backup.Task` API; the summary states are maintained alongside the dynamic task channels. Channels synchronize after each valid task-list response, including an empty list; malformed lists do not trigger cleanup. Temporary per-task status failures preserve existing status values. The last-progress field is decoded from DSM's JSON-encoded value when possible.

***DownloadStation***:
* activeTask - number of incomplete downloads
* listTasks - an array with incomplete downloads
* shedule_enabled, shedule_emule_enabled - Status and control of scheduled or immediate downloads
* add_hash_download - add to Hash Downloads (e.g. ``8BD3CAD02FC9ECB661A12378414FA310D3F3FE03``)
* add_url_download - add download URL or magnet link
* folder - The folder to download, set before adding the download, otherwise it is loaded into the default folder
* pause_task, resume_task - Pause the download and resume. (e.g. ``dbid_170`` or ``170`` or ``all``)

### Messagebox
```
sendTo('synology.0', 'getSnapshot', {camId: 2}, (res) => {
    if(res) sendTo('telegram.0', {text: res, caption: 'caption for image'});
});
```

`sendTo('synology.0', 'help', {}, (res) => ...)` answers `{ help, commands }`: a description of all messages and states for AI agents (e.g. ioBroker.pi-agent) and script authors, and the list of all commands, each with `write: true` if it has an effect beyond returning information.

`sendTo('synology.0', 'getHealth', {lang: 'en'}, (res) => ...)` returns current installation health findings, or an empty array when none apply.

## Development

Use Node.js 24 or newer. After `npm ci`, run `npm run lint` to check the shared ioBroker Oxlint/Oxfmt rules, `npm run format` to apply formatting, and `npm test` to type-check, build and test. Run `npm run test:integration` for the isolated ioBroker integration test. The compiler is provided by the shared Ox configuration (TypeScript 7.1).

## Changelog
### **WORK IN PROGRESS**
- (@Voodoo2man) Migrated development linting and formatting to the shared ioBroker Ox configuration and TypeScript 7.1.

### 4.3.0 (2026-12-23)
- (@Voodoo2man) Added read-only Surveillance Station camera previews to Device Manager.
- (@Voodoo2man) Declared the Linux FFmpeg dependency, documented installation on other platforms and added a Health finding for missing FFmpeg.

### 4.2.1 (2026-11-28)
- (@Voodoo2man) Removed invalid defaults from object-valued command states.
- (@Voodoo2man) Automatically requested a fresh TOTP code after the first authentication rejection and reported a subsequent rejection.

### 4.2.0 (2026-11-22)
- (@Voodoo2man) Updated syno to 3.2.0 with native per-login OTP, preserved session-safe 2FA handling, and corrected object defaults and startup delays.
- (GermanBluefox) Added a help message describing supported adapter messages and commands.
- (GermanBluefox) Fixed VideoStation DTV routing and invalid getSnapshot request handling.

### 4.1.0 (2026-10-31)
- (@Voodoo2man) Reduced 2FA first-start delays by reusing station sessions and skipping disabled or unavailable optional APIs.
- (@Voodoo2man) Added Hyper Backup
- (@Voodoo2man) Corrected object state defaults and sendMethod input handling.

### 4.0.0 (2026-10-24)
- (@Voodoo2man) Added remaining free capacity for each storage volume.
- (@Voodoo2man) Corrected Surveillance Station camera status mapping.
- (GermanBluefox) Fixed crash when polling interval is stored as string (#559)
- (@Voodoo2man) Corrected adapter state defaults and polling interval handling.
- (@Voodoo2man) Migrated Synology API access to the published syno library, retained automatic 2FA and adapter APIs, and required Node.js 24; DSM 5 support was removed.
- (@Voodoo2man) Raised the minimum Admin and js-controller versions.

[Older changelogs can be found there](https://github.com/iobroker-community-adapters/ioBroker.synology/blob/master/CHANGELOG_OLD.md)

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2021-2023 instalator <vvvalt@mail.ru>, ioBroker Community-Developers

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