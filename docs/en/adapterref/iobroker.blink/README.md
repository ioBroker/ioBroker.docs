![Logo](admin/blink.png)
# ioBroker.blink

[![NPM version](https://img.shields.io/npm/v/iobroker.blink.svg)](https://www.npmjs.com/package/iobroker.blink)
[![Downloads](https://img.shields.io/npm/dm/iobroker.blink.svg)](https://www.npmjs.com/package/iobroker.blink)
![Number of Installations](https://iobroker.live/badges/blink-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/blink-stable.svg)

## blink adapter for ioBroker

ioBroker adapter for Blink cameras.

## Supported devices

This adapter is intended for Blink home security cameras and related Blink account devices.

Manufacturer website: [Blink](https://blinkforhome.com/)  
Device overview: [Blink products](https://blinkforhome.com/products)  
Support / device documentation: [Blink Support](https://support.blinkforhome.com/)

This adapter is not affiliated with, maintained by, or endorsed by Blink or Amazon.

## Getting started

Install the adapter using the standard ioBroker Admin interface.

1. Install the Blink adapter and create an instance.
2. Open the instance settings.
3. Enter your Blink account credentials and verification PIN when required.
4. Save the settings and start the instance.
5. Check the adapter log and connection status.
6. Optionally configure the camera dashboard under **Web access**.

![Blink instance in ioBroker Admin with the dashboard link.](docs/screenshots/01-admin-instance.png)

*Blink instance in ioBroker Admin with the dashboard link.*

### Authentication and two-factor verification

Starting with version 0.2.3, the adapter stores session tokens and
pending two-factor authentication contexts in separate encrypted
ioBroker database states.

The encryption is bound to the controller secret, adapter instance,
Blink account and configured password.

The adapter does not require changes to ioBroker-managed directory
permissions for its new database authentication cache.

If Blink requests a verification code:

1. Wait for the verification code.
2. Enter it in **PIN / 2FA code (optional)**.
3. Save the adapter configuration and restart the adapter if necessary.
4. Check the log and the `blink.0.info.connection` state.

#### Reset Blink authentication

Use this option only after changing credentials or when authentication
remains blocked.

1. Enter the correct Blink account credentials.
2. Enable **Reset Blink authentication** in the connection settings.
3. Save the configuration.
4. The adapter resets its authentication contexts and removes the old PIN.
5. The reset option is automatically disabled after successful completion.
6. Restart the adapter if it does not restart automatically.
7. Enter a newly requested verification code if required.

The reset operation itself does not initiate a Blink login. A subsequent
adapter start may require new verification.

Do not repeatedly reset an active authentication process. Cache errors
are handled conservatively to avoid uncontrolled login and SMS requests.

#### Migration and downgrade

Supported protected Linux cache files are imported automatically when
no database authentication destination already exists. Successfully
imported and verified files are then eligible for secure removal.

Unsafe, inaccessible or unverified files are not automatically removed
and their permissions are not modified. Rejected pending authentication
contexts may require an explicit authentication reset.

The old shared `/tmp/blink_session_cache` format is not automatically
imported by this database migration.

If you downgrade to a version that uses the previous file-based cache,
a new login may be necessary. Back up your ioBroker configuration and
protected authentication data before upgrading or downgrading.

Do not share authentication backups, database contents, session tokens,
controller secrets or verification codes.

## System requirements

- Node.js 22 or newer.
- ioBroker JS-Controller 6.0.11 or newer.
- ioBroker Admin 7.8.23 or newer.
- A valid Blink account and access to Blink cloud services.
- An ioBroker web instance on the same host for the integrated dashboard.

Installation and adapter startup are tested on Linux, Windows and macOS
with Node.js 22, 24 and 26. The integration-test matrix includes
JS-Controller 7.2.5 and 8.0.2 on Linux.
Platform-independent authentication storage does not imply that
all Linux-specific streaming backends are available on every platform.

The minimum versions are declared requirements. Not every compatible
controller or Admin version has been individually tested.

The ioBroker JavaScript adapter is no longer required for the native
Blink WebExtension.

## Features

- Connects to the Blink Cloud.
- Polls camera and sync module status.
- Supports fresh snapshots with JPEG verification.
- Stores snapshot images in ioBroker storage for VIS.
- Preserves confirmed snapshot capture timestamps.
- Extracts motion snapshots from MP4 recordings using FFmpeg.
- Supports optional Telegram motion photos.
- Downloads cloud and supported local-storage recordings.
- Supports Sync Module 2 USB and Sync Module XR microSD storage.
- Supports motion detection controls and battery warnings.
- Supports Smart Detection metadata when available.
- Maintains ten video history slots per camera.
- Supports optional video archiving and calendar navigation.

### New in version 0.2.5

- Correct motion detection status and on/off control for Dunlin cameras, including Blink Pan 2K (issue #85).
- Synchronize changes made in the Blink app with the existing ioBroker motion detection states.
- Confirm motion commands against the modern Blink API before acknowledging them.
- Fix false-negative LiveView system diagnostics when an adapter update has removed the previous working directory.
- No new runtime dependencies or configuration changes are required for an existing working installation.

### New in version 0.2.4

- Limit release news to the seven most recent versions.
- Improve IMMI and Dunlin LiveView worker environment isolation.
- Improve timer ownership and cleanup.
- Modernize Node.js imports.
- Allow WebSocket dependency patch updates.
- Improve IMMI startup error handling.
- Add seven automated regression tests.
- Address ioBroker repository checker findings.

### New in version 0.2.3

- Unified encrypted Blink authentication storage in the ioBroker database.
- Authentication caches no longer depend on private cache-directory permissions after successful migration.
- Secure migration of supported existing session and pending 2FA caches.
- Controlled retirement of successfully migrated cache files without changing directory permissions.
- Added an explicit authentication reset option for changed credentials or blocked authentication.
- Preserved protection against stale PINs and repeated verification requests.

### New in version 0.2.2

- Configurable maximum camera-grid height with vertical scrolling.
- Alphabetical camera-name sorting with natural numeric ordering, for example Camera 2 before Camera 10.
- Improved snapshot compatibility through an alternative same-origin file path when the default webfs path returns HTTP 404.
- Tested the grid with up to 64 simulated cameras in AURA, including scrolling and image retrieval.
- Existing widget configurations remain compatible.

### New in version 0.2.1

- Improved two-factor authentication (2FA) across adapter restarts.
- Fixed repeated SMS verification requests during the login process.
- Added encrypted storage for pending authentication contexts.
- Added protection against stale PINs and repeated verification attempts.
- Preserved compatibility with existing protected session caches.

### New in version 0.2.0

- Native single-camera and camera-grid web components for compatible ioBroker visualizations, tested in AURA 1.26.0.
- Automatically updated stored camera previews, camera names, battery information, image timestamps and fullscreen image viewing.
- Per-camera LiveView with explicit start and stop controls, video history playback and an archive calendar with pagination.
- Optional, separately configurable local media and LiveView read access; disabled by default.
- No iframe or additional Blink widget adapter is required for native integration. The standalone dashboard and its existing iframe option remain available.

### New in version 0.1.2

- Improved LiveView session continuity during concurrent polling.
- Coordinated IMMI process termination and camera restarts.
- Safe cleanup of generated HLS files after confirmed process termination.
- Improved adapter shutdown, including automatic restarts after 2FA login.

### New in version 0.1.1

- Optional iframe embedding in trusted local visualizations.
- Explicit configuration of the permitted visualization origin.
- Disabled by default; protected mode remains unchanged.

### New in version 0.1.0

- Native LiveView without an additional JavaScript helper.
- Integrated camera dashboard through the ioBroker web adapter.
- IMMI, RTSPS/HLS and Dunlin WebRTC streaming backends.
- Camera previews, LiveView controls, history and archive navigation.
- Protected HTTPS access and optional Trusted LAN access.
- Integrated system diagnostics.
- Improved multi-instance support.
- Instance-specific directories, sessions and streaming ports.
- Improved LiveView error handling and session cleanup.
- Updated npm dependencies and extended compatibility tests.

## Blink Adapter: Datapoints

Overview of all datapoints provided by the customized ioBroker adapter `blink.0`.
Documentation for version 0.1.2. Examples use `blink.0`; replace the instance number for additional instances.

## Conventions

- `<CamID>` — numeric camera ID (e.g. `1754227`). Also used in the MP4 filename.
- `<NetID>` — Network ID of the sync module / home network (e.g. `174553`).
- `<N>` — slot index of the video history, **0 = newest** clip, **9 = oldest**.

MP4 and snapshot files use the configured instance snapshot directory. The legacy default path is preserved for `blink.0`.

---

## Adapter globals

| Datapoint | Type | Description |
|---|---|---|
| `blink.0.info.connection` | boolean | `true` if the adapter has a valid session to the Blink cloud. |
| `blink.0.info.account_id` | string | Blink account ID. |

---

## Camera datapoints

Each camera gets its own channel `blink.0.cameras.<CamID>` with the following sub-structures.

### `info` – Master data

| Datapoint | Type | Description |
|---|---|---|
| `info.name` | string | Display name from the Blink app (e.g. "Driveway", "Patio"). |
| `info.network_id` | number | Network ID the camera belongs to. |
| `info.serial` | string | Camera serial number. |
| `info.type` | string | Camera model / Blink API type (`camera`, `owl`, `mini`, `doorbell`). |
| `info.account_id` | string | Associated Blink account ID. |
| `info.model` | string | Reported camera model. |
| `info.product_type` | string | Reported Blink product type. |
| `info.live_view_classification` | string | Adapter LiveView classification. |

### `status` – Current sensor state

| Datapoint | Type | Description |
|---|---|---|
| `status.armed` | boolean | Camera armed (follows the network mode). |
| `status.battery` | number | Battery voltage in Volts (unit `V`). `null` on models without a battery. |
| `status.battery_raw` | number | Raw sensor value before conversion. |
| `status.battery_text` | string | Human-readable note, e.g. `not available` on models without a battery. |
| `status.battery_volt` | number | Battery voltage in Volts (unit `V`). |
| `status.temperature` | number | Temperature at the camera sensor in °C (unit `°C`). |
| `status.temperature_f` | number | Temperature in °F (unit `°F`). |
| `status.temperature_text` | string | Temperature as formatted text, e.g. `not available` on models without a sensor. |
| `status.wifi_strength` | number | Wi-Fi signal strength in dBm (unit `dBm`). |
| `status.motion_detect_enabled` | boolean | Motion detection on the camera enabled/disabled (read-only reflection; use `commands.motion_detect` to change it). |
| `status.last_update` | string | Timestamp of the last status refresh (ISO format). |

#### Smart detection (only with active Blink subscription)

Extracted from the **newest cloud clip** of the camera:

| Datapoint | Type | Description |
|---|---|---|
| `status.smart_detection` | boolean | At least one smart-detect hit present in the last clip. |
| `status.smart_detection_raw` | string | Raw smart-detection payload (JSON, truncated). |
| `status.detection_type` | string | Comma-separated list of detected types. |
| `status.motion_source` | string | Trigger for the clip: `pir`, `cv_motion`, etc. |
| `status.person_detected` | boolean | Person detected. |
| `status.vehicle_detected` | boolean | Vehicle detected. |
| `status.animal_detected` | boolean | Animal detected. |
| `status.package_detected` | boolean | Package detected. |

### `battery` – Extended battery status

Used to avoid repeated notifications.

| Datapoint | Type | Description |
|---|---|---|
| `battery.low` | boolean | Battery is critically low. |
| `battery.warningSent` | boolean | A low-battery warning has already been issued for the current low-battery period (deduplication). |
| `battery.lastMessage` | string | Text of the last low-battery warning message sent (e.g. via Pushover/Telegram). |
| `battery.lastWarning` | string | Timestamp of the last low-battery warning (ISO). |

### `live` – Snapshot and live stream

| Datapoint | Type | Description |
|---|---|---|
| `live.file` | string | Absolute path of the latest snapshot on disk. |
| `live.image_base64` | string | Snapshot as Base64 string (for direct embedding in VIS without file access). |
| `live.image_url` | string | Cache-busted URL of the live JPEG stored in ioBroker storage for VIS. |
| `live.mime_type` | string | MIME type of the snapshot (e.g. `image/jpeg`). |
| `live.timestamp` | string | Confirmed capture time of the fresh Blink thumbnail, when available; otherwise empty. |
| `live.stream_active` | boolean | MJPEG snapshot stream is being polled. |
| `live.stream_url` | string | MJPEG snapshot stream URL. |
| `live.mode` | string | Current LiveView session mode. |
| `live.active` | boolean | `true` while a native LiveView session (`commands.start_live`) is running. |
| `live.url` | string | Current playback URL; native HLS may use a relative WebExtension URL. |
| `live.expires_at` | string | Expiry timestamp of the current native LiveView session (ISO). |
| `live.last_error` | string | Last error from the native LiveView session, if any. |
| `live.session_id` | string | ID of the current native LiveView session. |
| `live.backend` | string | Backend used to serve the native LiveView session. |
| `live.unsupported` | boolean | LiveView classified as unsupported for this camera. |

### `video` – Current video

The newest available video for the camera. Cloud and supported local-storage recordings are handled according to availability.

| Datapoint | Type | Description |
|---|---|---|
| `video.file` | string | Absolute path of the MP4 (`<CamID>_latest.mp4`). |
| `video.timestamp` | string | Timestamp of the video content (ISO). |
| `video.id` | string | Unique clip ID from the Blink API. |
| `video.size` | number | File size in bytes. |
| `video.ready` | boolean | File was downloaded successfully and is playable. |
| `video.lastError` | string | Last download error. `""` = ok, otherwise message such as `no video available`. |
| `video.snapshot_url` | string | VIS URL of a JPEG frame extracted from the downloaded motion recording. |
| `video.snapshot_timestamp` | string | Time when the motion JPEG was generated (ISO). |

### `video.history.0` … `video.history.9` – Ring gallery

Each camera has **10 slots** containing the 10 most recent clips.
**Slot 0 = newest clip**, slot 9 = oldest. On each new clip the slots rotate automatically (oldest drops out).

| Datapoint | Type | Description |
|---|---|---|
| `video.history.<N>.file` | string | Absolute path of the MP4 (`<CamID>_history_<N>.mp4`). Constant filename per slot ⇒ stable URLs in VIS. |
| `video.history.<N>.id` | string | Unique clip ID from the Blink API. |
| `video.history.<N>.timestamp` | string | Timestamp of the clip content (ISO). |
| `video.history.<N>.source` | string | Source of the clip: `cloud` or `local_storage`. Empty if slot unused. |

### `commands` – Trigger datapoints

Set to `true` → action is executed, adapter automatically resets to `false`. (`commands.motion_detect` is the one exception — it is a persistent on/off switch, not a self-resetting trigger.)

| Datapoint | Type | Action |
|---|---|---|
| `commands.snapshot` | boolean | Request a new snapshot (stored as Base64 state). |
| `commands.snapshot_file` | string | Read-only: absolute path of the last saved snapshot file, set automatically after each snapshot. |
| `commands.fetch_video` | boolean | Download the latest available cloud or local-storage recording. |
| `commands.live_request` | boolean | Request temporary MJPEG snapshot stream polling. |
| `commands.start_live` | boolean | Start native LiveView using an available backend. Streaming dependencies may be required. |
| `commands.stop_live` | boolean | Stop the native LiveView session started via `commands.start_live`. |
| `commands.motion_detect` | boolean | Toggle motion detection on the camera (persistent switch, not self-resetting). |
| `commands.clear_session` | boolean | Clear the auth session (in case of login problems). |

#### Motion detection on Dunlin cameras (v0.2.5)

For supported Dunlin cameras such as the Blink Pan 2K, write `true` or
`false` with `ack=false` to `blink.0.cameras.<CamID>.commands.motion_detect`.
The adapter acknowledges the command only after verifying the requested
setting using fresh data from the modern Blink API. The read-only
`status.motion_detect_enabled` state reflects the confirmed setting.
Changes made in the Blink app are synchronized during normal polling.
If the modern status is temporarily unavailable, the last confirmed state
is retained; an outdated legacy status is not used as a replacement.
This switch controls camera motion detection, not the arming state of the
entire Blink system.

---

## Sync module / network

Each sync module gets its own channel `blink.0.sync.<NetID>`. **Note:** The state path uses the `network_id`, not the actual sync-module device ID.

### `info` – Master data

| Datapoint | Type | Description |
|---|---|---|
| `info.name` | string | Network name (e.g. "Home"). |
| `info.serial` | string | Sync module serial number. |

### `status` – State

| Datapoint | Type | Description |
|---|---|---|
| `status.armed` | boolean | Network armed (enables motion detection on all cameras). |
| `status.last_update` | string | Timestamp of the last refresh (ISO). |

### `commands` – Trigger

| Datapoint | Type | Action |
|---|---|---|
| `commands.armed` | boolean | Sets the entire network armed (`true`) or disarmed (`false`). Affects all cameras in this network. |

---

## File layout in the snapshot directory

Typical Linux default for `blink.0`: `/opt/iobroker/iobroker-data/blink/`.

Additional instances use separate instance-specific directories.

| File | Description |
|---|---|
| `<CamID>_latest.mp4` | Most recent video of the camera (see `video.file`). |
| `<CamID>_history_<N>.mp4` | History slot `N` of the camera (`video.history.<N>.file`). |
| `<CamID>_snapshot.jpg` | Last snapshot, if saved via `commands.snapshot_file`. |

Filenames are **constant per slot**, contents change on rotation. For web embedding use a cache-buster in the query string (`?t={timestamp}`) so the browser actually reloads the new file.

---
### Optional video archive

The adapter can copy downloaded MP4 clips to a separate archive directory, for example a mounted NAS path. The archive is optional and disabled by default.

Archive settings are configured in the adapter admin UI:

* `Enable video archive`: enables copying downloaded MP4 clips to the archive directory.
* `Archive directory`: absolute path for archived MP4 files, for example `/opt/iobroker/iobroker-data/blink-archive`.
* `Create camera subfolders`: creates one archive subfolder per camera.
* `Maximum archive clips per camera in grid`: retained archive configuration setting. Calendar navigation is paginated.

When the archive is enabled, the adapter also backfills existing local MP4 files from the current video state and video history into the archive. The camera grid shows archived clips under the `Archive` navigation button, sorted by clip timestamp and deduplicated by clip ID.

### Archive calendar (v0.0.44)

The optional Blink web grid provides a calendar for browsing archived
recordings. Open the **Archive** view of a camera to access its recordings.

- Navigate between months to find recordings.
- Days containing archived videos are highlighted.
- Select a day to display its recordings.
- Browse recordings using the video navigation controls.
- Move between pages when a day contains many recordings.
- Return to the calendar or to the current camera view.

The native archive calendar supports paginated browsing of the available archive.

![Archive calendar dialog (cropped; camera name redacted).](docs/screenshots/10-archive-calendar.png)

*Archive calendar dialog (cropped; camera name redacted).*

Archived MP4 files use shorter names for newly stored recordings.
An example is:

`2026-11-28_20-36-35+0100_2091871_e0dca3cb_7713308626263669000.mp4`

The filename contains the local recording timestamp with UTC offset,
camera ID, abbreviated SHA-256 hash and video ID.

The adapter uses the full content hash internally for duplicate checks.
Existing long archive filenames remain supported and do not need to
be renamed.

Archive writes use exclusive file creation and reservation markers
to avoid overwriting existing videos or exposing incomplete copies.
If a write fails, an incomplete file and its reservation marker may
remain for diagnosis. Such files must not be deleted blindly.

The archive directory can be located on mounted network storage,
provided the ioBroker process has the necessary permissions.

### Legacy grid updates (up to v0.0.45)

Automatic installation and updates of the previous JavaScript-based
video grid were features of older adapter versions.

Version 0.1.0 uses the native WebExtension instead.
See the upgrade instructions below.

The following archive status states are created under `blink.0.archive`:

| State | Type | Description |
| --- | --- | --- |
| `archive.enabled` | boolean | Shows whether the archive is enabled in the adapter configuration. |
| `archive.available` | boolean | Shows whether the archive directory is currently writable. |
| `archive.directory` | string | Shows the configured archive directory. |
| `archive.lastFile` | string | Source MP4 file that was last processed for archiving. |
| `archive.lastTarget` | string | Archive target path of the last successfully copied MP4 file. |
| `archive.lastSuccess` | string | Timestamp of the last successful archive copy. |
| `archive.lastError` | string | Last archive error message, if any. |

The archive status states are read-only status indicators. Change archive settings in the adapter configuration instead of writing to these states.
---

## Tips for VIS integration

For a **live preview** in VIS:
```
{cameras.1754227.video.file}      → absolute path
{cameras.1754227.video.timestamp} → use for cache-busting
{cameras.1754227.video.ready}     → if false, show a "no video" hint
{cameras.1754227.video.lastError} → if non-empty, show as error status
```

For the **history gallery** query slots 0–9 individually:
```
{cameras.1754227.video.history.0.file}
{cameras.1754227.video.history.0.timestamp}
{cameras.1754227.video.history.0.source}
... through slot 9
```

`source = "cloud"` means the clip came directly from the Blink cloud (fast, no stick upload).
`source = "local_storage"` means the clip was uploaded from the Sync Module 2 USB stick through the cloud.

### Snapshots in VIS and Telegram (v0.0.40)

Live snapshots are stored as JPEG files in ioBroker storage.
Use `blink.0.cameras.<CamID>.live.image_url` in a VIS image widget.
The URL includes a cache-busting query parameter.

A snapshot is accepted as new only after the thumbnail URL and
JPEG content have changed. `live.timestamp` contains the confirmed
capture time when available, otherwise it remains empty.

For downloaded motion recordings, the adapter extracts a JPEG
frame using `ffmpeg` and publishes it through
`blink.0.cameras.<CamID>.video.snapshot_url`.

`video.snapshot_timestamp` records when the JPEG was generated,
not necessarily when the original video was recorded.

Motion notifications can optionally include the JPEG as a
Telegram photo. This option is configured in the adapter settings.
If frame extraction fails, notifications remain independent
of the photo.

### Local-storage polling (v0.0.40)

For Sync Module 2 USB sticks and Sync Module XR microSD cards,
manifest data is reused across cameras in the same polling cycle.

HTTP 409 responses indicating a manifest command is still
in progress are polled at five-second intervals, with a
60-second timeout. HTTP 409 "System is busy" responses are
handled separately using a cooldown.

Cloud video access remains available as a fallback.

Repeated live snapshot busy messages are limited to one INFO
message per camera within ten minutes. Subsequent messages
are logged at DEBUG level until a successful snapshot resets
the limit.

## Notes

- Battery warnings are handled through the `battery.*` states.
- Cameras without built-in batteries are excluded from battery warnings.
- MJPEG snapshot streams and native LiveView are separate mechanisms.
- Native HLS requires a correctly configured WebExtension.
- Smart Detection depends on the camera and Blink cloud service.
- Streaming and video processing depend on local system components.
- Resource requirements depend on camera count and concurrent streams.

## Linux streaming dependencies

Linux system packages are declared in `io-package.json` to support
dependency installation by ioBroker.

If required components remain missing, install them manually
on Debian or Ubuntu:

```bash
sudo apt update
sudo apt install ffmpeg \
  python3 \
  python3-gi \
  gir1.2-gstreamer-1.0 \
  gir1.2-gst-plugins-base-1.0 \
  gir1.2-gst-plugins-bad-1.0 \
  gstreamer1.0-tools \
  gstreamer1.0-plugins-base \
  gstreamer1.0-plugins-good \
  gstreamer1.0-plugins-bad \
  gstreamer1.0-nice
```

Automatic system package installation depends on the environment
and its permissions.

Missing streaming components may limit LiveView or video processing.
Basic camera functions are designed to operate independently of
optional streaming features.

For Docker installations, packages must be available inside
the environment running the adapter.

## System diagnostics

Open the Blink instance settings and select **System diagnostics**.
The adapter instance must be running.

Diagnostics include:

- Node.js and WebSocket support.
- Python and PyGObject.
- GStreamer and required streaming elements.
- WebRTC, ICE / Nice and HLS sink.
- FFmpeg and FFprobe.
- HLS directory permissions.
- Dunlin LiveView readiness.
- Missing components and required Linux packages.

Select **Check again** to refresh the diagnostics.

![System diagnostics example from a pre-release build. Dependency versions may differ from the final release.](docs/screenshots/07-system-diagnostics.png)

*System diagnostics example from a pre-release build. Dependency versions may differ from the final release.*

## Integrated Blink camera dashboard

Version 0.1.0 provides a native web interface through ioBroker web.

The dashboard includes camera previews, available LiveView streams,
video history, archive recordings and LiveView controls.

### Configuration

1. Install and configure the ioBroker web adapter.
2. Open the Blink instance settings.
3. Select **Web access**.
4. Select a web instance running on the same host.
5. Configure the security mode.
6. Save the settings.

Use the instance link in ioBroker Admin or open the dashboard
through the selected web instance.

Example for a correctly configured Trusted LAN connection:

`http://192.168.1.10:8082/blink.0/`

Additional instances use `/blink.1/`, `/blink.2/` and so on.

An empty web instance selection disables the WebExtension.
Wildcard assignments are not supported.

### Protected mode (recommended)

The default mode requires:

- HTTPS enabled in the selected web instance.
- Authentication enabled.
- An authenticated administrator session.

![Protected mode (German interface). The warning below refers to the alternative Trusted LAN mode.](docs/screenshots/05-protected-mode.png)

*Protected mode (German interface). The warning below refers to the alternative Trusted LAN mode.*

### Trusted LAN mode

Trusted LAN allows access from a configured private IPv4 network
without authentication.

| Setting | Example |
|---|---|
| Web instance | web.0 |
| Security mode | Trusted LAN |
| LAN web address | 192.168.1.10:8082 |
| Allowed IPv4 network | 192.168.1.0/24 |

The selected web instance must use HTTP without authentication.
The configured address and port must match that instance.

**Warning:** HTTP is unencrypted. Devices in the permitted network
can access recordings, live streams and controls without a login.

Never expose Trusted LAN access to the public Internet.

![Trusted LAN configuration (actual network settings redacted; see the example above).](docs/screenshots/06-trusted-lan-mode.png)

*Trusted LAN configuration (actual network settings redacted; see the example above).*

### Embedding in local visualizations (v0.1.1)

The integrated Blink dashboard can be embedded in local visualizations
using an iframe, including VIS1, VIS2 and AURA where iframe embedding
is supported.

Cross-origin embedding is available exclusively as an optional
extension of Trusted LAN mode and is disabled by default.

To enable it:

1. Configure and verify Trusted LAN mode.
2. Enable **Allow embedding in local visualizations (iframe)**.
3. Enter the exact HTTP origin of the trusted visualization.
4. Save the adapter configuration.

Example configuration:

| Setting | Example |
|---|---|
| Blink dashboard | http://192.168.1.10:8082/blink.0/ |
| Allowed IPv4 network | 192.168.1.0/24 |
| Allow iframe embedding | Enabled |
| Allowed visualization origin | http://192.168.1.20:8080 |

Example HTML integration:

```html
<iframe
    src="http://192.168.1.10:8082/blink.0/"
    style="width: 100%; height: 800px; border: 0;"
    title="Blink camera dashboard">
</iframe>
```

The allowed visualization origin must use HTTP and a private IPv4
address within the configured Trusted LAN network. Specify only the
origin, not the full visualization page path.

Wildcards, public IP addresses and hostnames are not supported.
An HTTPS visualization embedding an HTTP dashboard may be blocked
by browser mixed-content restrictions.

Only trusted visualizations should be permitted because the embedded
dashboard also provides camera controls.

All ancestor frames must satisfy the dashboard's embedding policy.
Visualizations should not suppress the referrer for cross-origin
navigation where browsers send Fetch Metadata headers.

The existing LAN restrictions, instance isolation, CORS restrictions
and authorization checks for camera APIs remain in effect.
Protected mode retains its original embedding restrictions.

The Trusted LAN screenshot above shows the configuration before
the optional iframe settings were introduced in version 0.1.1.

## Native Blink web components

Version 0.2.0 includes two native ioBroker web components directly in the
Blink adapter. They are tested with AURA 1.26.0 (web adapter 9.7.0 and
Admin 8.3.15). Other visualizations must support the ioBroker web-component
host interface, including its state and file access methods; compatibility
with other hosts has not been individually verified. No iframe or separate
Blink widget adapter is needed. The existing Blink dashboard remains available.

### Available widgets

| AURA widget | Component tag | Configuration |
|---|---|---|
| Blink camera / Blink Einzelkamera | `iob-blink-camera` | Select one camera device, e.g. `blink.0.cameras.<cameraId>` |
| Blink camera grid / Blink Kamera-Grid | `iob-blink-grid` | Select a Blink instance, e.g. `blink.0`; maximum columns 1–6 (default 3) |

Both widgets can show a stored camera image, the camera name, battery
voltage when available and an optional image timestamp. The grid adapts
to the available width. Use the symbol at the top right of a preview
for fullscreen viewing where the browser supports it.

The widgets subscribe to existing ioBroker states, select the newest
valid stored live thumbnail or motion image, and can use a stored Base64
JPEG as a fallback. They do not automatically request fresh snapshots,
download new clips or start a camera stream when opened. An empty preview
means no usable stored image is available or its read was unsuccessful.

### Setting up AURA

1. Install or update Blink to version 0.2.0 and select an existing Blink instance.
2. Open the AURA visualization editor and add a web-component widget.
   Select **Blink camera** or **Blink camera grid** from the available components.
3. For the single camera, select the camera device. For the grid, select the Blink instance and the desired maximum number of columns.
4. Optionally select **Show image timestamp**. Stored previews use the visualization's existing ioBroker state/file permissions.
5. For **Videos**, **Archive** and **LiveView**, configure the media access described below and enter the **Blink web adapter origin for videos** in each widget. Save the visualization and return to viewing mode.

If the components do not appear after an adapter update, reload the
visualization (a full browser reload may be required). Widget discovery
and loading are handled by the visualization host.

### Local media and LiveView access in AURA

The following example uses HTTP on one trusted local host, with separate
ports for Blink's selected web adapter and AURA:

| Setting | Example |
|---|---|
| AURA visualization origin | `http://192.168.1.10:8095` |
| Blink web adapter origin | `http://192.168.1.10:8082` |
| Existing Blink dashboard | `http://192.168.1.10:8082/blink.0/` |
| Trusted LAN network | `192.168.1.0/24` |

Use your actual addresses and ports. If the visualization runs on a
separate host, enter its own exact HTTP origin. The origin is the scheme,
address and port shown by the browser; it is not the full page URL,
`/#/view/...` route or the dashboard path.

1. In Blink instance settings under **Web access**, configure and verify the selected web instance and **Trusted LAN** mode as described above.
2. Enable **Native widgets: allow access to stored videos** (*Native Widgets: Zugriff auf gespeicherte Videos erlauben*).
3. Enter the exact **Allowed widget visualization origin** (*Zulässige Widget-Visualisierungsadresse*): in this example `http://192.168.1.10:8095`.
4. Only if LiveView is required, additionally enable **Native widgets: allow LiveView** (*Native Widgets: LiveView erlauben*).
5. Save the adapter settings. In each AURA widget, set **Blink web adapter origin for videos** (*Blink Web-Adapter-Adresse für Videos*) to `http://192.168.1.10:8082`. Do not append `/blink.0/`; the widget uses the selected camera or instance to construct its own path.
6. Reload the visualization and test the media buttons in viewing mode.

Native media access does not require the separate iframe setting. The two
widget media permissions are disabled by default and do not change the
existing protected mode. Cross-origin media access is restricted to the
configured HTTP origin within the configured private IPv4 LAN; hostnames,
public IP addresses, wildcard origins and arbitrary media paths are not
supported for this Trusted LAN setup. An HTTPS page may block an HTTP
media source because of browser mixed-content restrictions.

**Security:** enable these options only in a genuinely trusted local
network. Trusted LAN uses unencrypted HTTP without authentication;
any device permitted by the network policy may access the exposed
Blink dashboard and camera functions. The allowed widget origin restricts
browser cross-origin media requests, but is not a substitute for
network isolation or authentication. Never forward these ports to the
Internet or expose them through a public reverse proxy. The optional
widget access is read-only at the HTTP API; it does not grant additional
camera-control permissions. Start and stop are written through the
visualization's existing ioBroker socket and state permissions.

### Using the Blink camera grid in ioBroker.aura

When embedding the Blink camera grid as a web component in
ioBroker.aura, enable direct interaction with the component.

1. Open the Aura dashboard in edit mode.
2. Edit the Blink camera grid widget.
3. Set **Click on the component** to **Component** instead of **Off**.
4. Save the widget configuration and leave edit mode.
5. Reload the dashboard if necessary.

In the German user interface, select **Komponente** under
**Klick auf die Komponente**.

If interaction is disabled, Aura may prevent scrolling and mouse
clicks inside the camera grid, even when the camera images are
displayed correctly.

This option was introduced in Aura version 0.112.0.

### Camera grid settings (v0.2.2)

The camera grid supports a configurable maximum height in pixels.
A value of `0` retains the previous automatic height behavior.
For large installations, set a limit such as `600` or `800` pixels
to enable vertical scrolling within the available grid height.

Camera cards are automatically sorted by their displayed names,
including natural numeric ordering.

The grid displays up to 64 cameras. Stored previews can be loaded
through the visualization's socket file transport or supported
same-origin HTTP file paths.

### Using the widgets

- **LiveView:** open the live dialog, then explicitly press **LiveView starten** to start a supported camera. The player uses bundled HLS.js where supported and native HLS as a fallback. It can also show an already active stream. Allow time for the camera to establish the connection. Press **LiveView stoppen** to end the stream; closing the dialog only stops viewing. The adapter's existing session timeout still applies. No camera starts automatically and no start command is automatically repeated.
- **Videos:** browse and play the existing video-history recordings of the selected camera (up to ten slots). This does not fetch another clip from Blink Cloud.
- **Archive:** browse recorded days in the calendar, select a day and play archived MP4 clips. Large days are paginated. Enable the adapter's optional video archive and ensure its directory is readable by ioBroker first.
- **Fullscreen:** enlarge the currently visible stored image using the overlay symbol. The stored preview remains distinct from an active live stream.

LiveView depends on camera compatibility, the adapter's streaming
configuration, the existing Linux streaming dependencies where needed,
and browser HLS/Media Source support. It is not available for every camera.
See [LiveView and camera compatibility](#liveview-and-camera-compatibility).
Live playback starts muted to accommodate browser autoplay policies;
use the video's own controls to enable audio where available.

### Troubleshooting

- **No image:** check that the camera has a stored image and the visualization has permission to read the corresponding states and files. Wait for the first image and reload after updating the adapter.
- **Media access not available:** verify the widget's web adapter origin, the exact allowed visualization origin, the relevant Blink media permissions and the Trusted LAN network. Keep the optional archive enabled only if it is needed and configured.
- **LiveView not available:** confirm that LiveView works for this camera in the Blink dashboard, that the additional widget LiveView permission is enabled and that the visualization user can write the camera's `commands.start_live` and `commands.stop_live` states.
- **Connection interrupted or playback failure:** ensure the browser is online (including developer-tools network settings), allow the camera to finish starting, and check the displayed playback error code. Temporary status errors may be retried, but camera commands are not repeated. The original dashboard can be used to stop a running stream if the widget cannot do so.
- **Slow archive access:** large archives and mounted network storage can increase calendar and clip-list loading time; the widget permits a longer timeout for archive queries than for video history.

## LiveView and camera compatibility

Native streaming backends include IMMI, RTSPS/HLS and Dunlin WebRTC.

Backend selection depends on the available camera and session information.

LiveView availability depends on camera model, firmware, Blink cloud
responses and installed system components.

Not all camera generations provide a compatible stream.

Use `commands.start_live` and `commands.stop_live`.

For troubleshooting, check:

- `info.model`
- `info.product_type`
- `info.live_view_classification`
- `live.active`
- `live.backend`
- `live.mode`
- `live.unsupported`
- `live.last_error`
- `live.url`

`HLS_PLAYBACK_ROUTE_UNAVAILABLE` indicates an unavailable or invalid
HLS publication configuration.

`UNPUBLISHED_CLOUD_SESSION_CLEANUP_INCOMPLETE` indicates that cleanup
of an unpublished cloud session could not be confirmed.

Unsupported LiveView does not necessarily mean that snapshots,
camera status or video downloads are unavailable.

## Upgrading from version 0.0.45 or earlier

The native WebExtension replaces the previous JavaScript-based grid.

The legacy script `script.js.common.blink-video-url-server`
is no longer required for the new dashboard.

It is no longer automatically installed or updated by the adapter.

1. Back up your configuration and customized helper scripts.
2. Install version 0.1.0 or later using ioBroker Admin when available.
3. Configure the new WebExtension under **Web access**.
4. Check **System diagnostics**.
5. Verify the dashboard before disabling the old helper script.

Do not delete customized scripts or archive recordings blindly.

The legacy default snapshot and archive paths for `blink.0`
are preserved. Existing archive filenames remain supported.

Review existing VIS integrations and update legacy grid URLs
where necessary.

## Multiple Blink adapter instances

Each instance uses separate session management, streaming processes,
ports, data directory configuration and dashboard namespaces.

The original default paths are preserved for `blink.0`.
Additional instances use separate directories by default.

| Instance | Streaming port | Internal HLS port |
|---|---:|---:|
| blink.0 | 8089 | 8090 |
| blink.1 | 8091 | 8092 |
| blink.2 | 8093 | 8094 |

Set the corresponding port configuration to `0` for automatic assignment.

The adapter checks conflicting accounts, directories and ports.

Do not share writable data directories between instances.
Internal HLS ports are not intended for public access.

## DISCLAIMER

All product and company names or logos are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation with or endorsement by them or any associated subsidiaries! This personal project is maintained in spare time and has no business goal. Blink is a trademark of Amazon Technologies, Inc..

## Changelog

Older entries are available in CHANGELOG_OLD.md.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.2.5 (2026-12-28)

- Fixed motion detection status and control for Dunlin cameras, including Blink Pan 2K ([#85](https://github.com/Pischleuder1/ioBroker.blink/issues/85)).
- Verify motion commands against fresh modern API data before acknowledgement and serialize command/poll updates per camera.
- Preserve the last confirmed motion status when modern API data is unavailable; do not fall back to stale legacy values for Dunlin.
- Fixed false-negative runtime diagnostics caused by a removed adapter working directory after an update.
- Updated transitive dependency resolutions for Axios and node-forge in the development lockfile.
- Added regression tests for motion status, command coordination and runtime probe working directories.

### 0.2.4 (2026-12-25)

- Keep the seven latest news entries in io-package.json and preserve older notes here.
- Use explicit Node.js imports and allow patch updates for ws within 8.23.x.
- Limit the environment inherited by LiveView workers and improve timer cleanup.

### 0.2.3 (2026-12-21)

- Unified encrypted session and pending 2FA storage in ioBroker database states on Linux, Windows and macOS.
- Added secure migration from supported protected file-based authentication caches.
- Added controlled removal of successfully migrated cache files without changing directory permissions.
- Added restrictive database ACL validation for reading, writing and clearing authentication contexts.
- Prevented repeated migration or reactivation of consumed authentication contexts.
- Added an explicit authentication reset option with automatic PIN and reset-request cleanup.
- Prevented authentication and polling when secure cache initialization or reset fails.
- Decoupled authentication initialization from HLS directory initialization.
- Added 52 automated regression tests.
- Verified persistence across complete restarts of isolated ioBroker JSONL databases.
- Extended integration-test coverage for actual adapter reset operations and JS-Controller 8.0.2.

### 0.2.2 (2026-12-20)

- Added an optional maximum height for the native camera grid.
- Added natural camera-name sorting, including numeric names and name changes.
- Preserved existing camera cards and subscriptions during sorting.
- Added a direct same-origin snapshot path fallback after HTTP 404 from webfs.
- Retained JPEG validation, image size limits, redirect protection and authorization safeguards.
- Preserved the existing socket file transport and widget settings.
- Added 35 automated regression tests.
- Verified scrolling and sorting with 64 simulated cameras in AURA and snapshot fallback behavior in a simulated 35-camera installation.

### 0.2.1 (2026-12-19)

- Fixed two-factor authentication continuity across adapter restarts.
- Added encrypted storage for pending authentication contexts.
- Prevented repeated PIN verification and concurrent authentication requests within one API client.
- Added protection against stale PINs without a matching authentication context.
- Preserved compatibility with existing protected session caches.
- Updated semver dependencies in the development lockfile.

### 0.2.0 (2026-12-19)

- Added native single-camera and camera-grid web components for ioBroker visualizations, verified in AURA 1.26.0.
- Added responsive grid columns, automatic stored-image updates, timestamps, battery information and fullscreen image viewing.
- Added camera-specific LiveView with explicit start and stop, video-history playback, and archive calendar with paginated recordings.
- Added opt-in, exact-origin read-only access to local video history, archive and active LiveView media in Trusted LAN mode; widget media and LiveView access are disabled by default.
- Kept the visualization's existing ioBroker state permissions for LiveView commands and retained the protected dashboard, iframe option and existing streaming backends.
- Improved initial image loading and HLS player initialization, bounded read-only status polling after transient connection errors, and playback diagnostics.
- Extended automated widget, media-access and security regression coverage; verified native widget playback and archive access in AURA.
- Preserved existing camera polling, snapshot processing, video storage, archive formats and adapter dependencies.

### 0.1.2 (2026-12-17)

- Fixed false LiveView session invalidation during concurrent polling
  when authentication remains unchanged.
- Improved IMMI process termination by waiting for the worker and its
  process group to stop before allowing reuse.
- Coordinated concurrent IMMI stop requests.
- Added safe cleanup of generated HLS files in verified camera
  directories after confirmed process termination.
- Preserved unrelated files and existing video archives.
- Prevented late IMMI startup after a stop request or adapter shutdown.
- Prevented further scheduled polling, snapshot timers and camera
  synchronization after shutdown begins.
- Improved handling of automatic adapter restarts after 2FA login.
- Added 56 automated regression tests.
- Verified process-group termination and HLS cleanup using isolated
  Linux test workers.

### 0.1.1 (2026-12-16)

- Added optional iframe embedding for trusted local visualizations.
- Added explicit local visualization origin configuration.
- Preserved existing security defaults and API access restrictions.
- Added 31 automated iframe security regression tests.
- Verified iframe behavior with Firefox ESR using isolated test servers.

### 0.1.0 (2026-12-15)

- Added native IMMI, RTSPS/HLS and Dunlin WebRTC backends.
- Introduced the native ioBroker WebExtension.
- Replaced automatic installation of the legacy JavaScript grid helper.
- Added an integrated camera dashboard with history and archive navigation.
- Added protected HTTPS and configurable Trusted LAN access.
- Added runtime diagnostics and Linux system dependencies.
- Added an Admin instance link to the dashboard.
- Added model, product type and LiveView classification states.
- Improved multi-instance isolation, directory handling and port allocation.
- Improved session management, error handling and session cleanup.
- Updated WebSocket and transitive npm dependencies to address
  reported security vulnerabilities.
- Improved TypeScript, ESLint and JSDoc compatibility.
- Enabled JavaScript regression tests in GitHub CI.
- Validated installation and startup on Linux, Windows and macOS
  with Node.js 22, 24 and 26.
- Added successful integration testing with JS-Controller 7.2.5.
- Fixed timezone-dependent archive calendar tests.
- Updated installation, migration and troubleshooting documentation.

### 0.0.45 (2026-11-29)

- Fixed automatic updates of the Blink video grid when the
  adapter starts.
- Added SHA-256 verification before replacing existing scripts.
- Added compatibility checks for original grid scripts from
  versions 0.0.42, 0.0.43 and 0.0.44.
- Preserved manually modified scripts and existing settings.
- Added regression tests for safe grid installation and updates.

### 0.0.44 (2026-11-29)

- Added an archive calendar with month and day navigation.
- Added paginated browsing of archived recordings, including
  archives containing more than 50 videos.
- Introduced shorter archive filenames containing the local
  timestamp, UTC offset, camera ID, SHA-256 prefix and video ID.
- Improved duplicate handling and filename collision protection.
- Added reservation markers and safeguards against incomplete
  archive files and concurrent writes.
- Preserved compatibility with existing archived recordings.
- Added regression tests for calendar navigation, archive
  storage, filename parsing, duplicate detection and file safety.

### 0.0.43 (2026-11-28)

- Improved video archiving with local timestamps and UTC offsets,
  including daylight-saving transitions.
- Added SHA-256 duplicate detection and collision-safe filenames.
- Improved archive download security and temporary-file cleanup.
- Fixed counting of newly archived videos.

### 0.0.42 (2026-11-27)

- Fixed outdated Blink cloud video history and latest-video
  retrieval by switching to the v4 media API (issue #65).
- Updated cloud video retrieval for history synchronization
  and `fetch_video`.
- Preserved large pagination keys without JavaScript number
  precision loss and improved selection of the newest clips
  across API pages.
- Preserved additional cloud video metadata without assuming
  unsupported Smart Detection classifications.
- Restricted authenticated media downloads to trusted Blink
  HTTPS hosts and validated redirects.
- Retained local USB/microSD history fallback when cloud
  recordings are unavailable or cloud requests fail.
- Added regression tests for v4 responses, pagination,
  latest-video selection, download diagnostics and
  local-storage fallback.

### 0.0.41 (2026-11-26)

- Fixed video history updates when Blink returns HTTP 400/code 723
  (`Media corrupt`) for a cloud recording.
- Added a per-clip 24-hour retry cooldown while allowing valid
  recordings to continue synchronizing.
- Improved rollback of history MP4 files and ioBroker states.
- Added per-camera synchronization locking and persistent backup
  manifests. Leftover backups block further history changes until
  they are checked; automatic recovery is not included.
- Prevented snapshot cleanup from deleting active history files.
- Added automated regression tests for history handling and recovery
  safeguards.

### 0.0.40 (2026-11-01)
* Improved fresh snapshot verification and capture timestamps.
* Added live snapshot URLs for VIS through ioBroker storage.
* Added motion snapshots from MP4 recordings and optional Telegram photos.
* Reduced duplicate USB/microSD manifest requests.
* Improved HTTP 409 polling, cooldown handling and snapshot busy logging.
* Added regression tests for snapshots, manifest caching and HTTP 409 handling.

### 0.0.39 (2026-08-08)
* Automatically clears the cached Blink session once after HTTP 401/code 101 and retries the connection.
* Allows the clear session command even when the adapter is not connected.

### 0.0.38 (2026-07-13)
* Added units for temperature and battery voltage states.
* Removed duplicate detail roles for Fahrenheit temperature and secondary live URL states.

### 0.0.37 (2026-07-13)
* Fixed button command states to use `read: false` as required for `role: button`.
* Fixed object hierarchy by creating `cameras`, `sync`, `video.history` and video history slots as folders where they contain child objects.
* Fixed remaining English object names for smart detection and live URL states.
* Fixed device information roles for name, serial number and camera model states.
* Added dBm unit metadata for Wi-Fi signal strength states.

### 0.0.36 (2026-07-12)
* Fixed remaining admin checker warnings for archive translations.
* Normalized admin UI translation keys for streaming settings.
* Normalized English runtime labels and debug messages.
* Documented that the LiveView web grid helper requires Linux.

### 0.0.35 (2026-07-12)
* Fixed remaining admin checker warnings for archive translations.

## License

MIT License

Copyright (c) 2026 Pischleuder1 <pischleuder@gmx.de>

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