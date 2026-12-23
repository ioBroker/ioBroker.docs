---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.openwa.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.openwa.svg
BADGE-GitHub license: https://img.shields.io/github/license/ThorstenBoettler/ioBroker.openwa?color=green
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/ThorstenBoettler/ioBroker.openwa
BADGE-Number of Installations: https://iobroker.live/badges/openwa-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/openwa-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.openwa.png?downloads=true
BADGE-Test and Release: https://github.com/ThorstenBoettler/ioBroker.openwa/workflows/Test%20and%20Release/badge.svg
---
<p align="center">
  <img src="admin/openwa.png" alt="OpenWA Logo" width="200"/>
</p>

# ioBroker.openwa

[![NPM version](https://img.shields.io/npm/v/iobroker.openwa.svg)](https://www.npmjs.com/package/iobroker.openwa)
[![Downloads](https://img.shields.io/npm/dm/iobroker.openwa.svg)](https://www.npmjs.com/package/iobroker.openwa)
![GitHub license](https://img.shields.io/github/license/ThorstenBoettler/ioBroker.openwa?color=green)
![GitHub last commit](https://img.shields.io/github/last-commit/ThorstenBoettler/ioBroker.openwa)

<!-- [![NPM version](https://img.shields.io/npm/v/iobroker.openwa.svg)](https://www.npmjs.com/package/iobroker.openwa)-->
<!-- [![Downloads](https://img.shields.io/npm/dm/iobroker.openwa.svg)](https://www.npmjs.com/package/iobroker.openwa) -->
<!-- ![Number of Installations](https://iobroker.live/badges/openwa-installed.svg) -->
<!-- ![Current version in stable repository](https://iobroker.live/badges/openwa-stable.svg) -->
<!-- [![NPM](https://nodei.co/npm/iobroker.openwa.png?downloads=true)](https://nodei.co/npm/iobroker.openwa/) -->

**Tests:** ![Test and Release](https://github.com/ThorstenBoettler/ioBroker.openwa/workflows/Test%20and%20Release/badge.svg)

---

## ioBroker Adapter for Open-WA (WhatsApp)

This adapter connects **ioBroker** to a running [Open-WA](https://github.com/rmyndharis/OpenWA) instance, enabling you to send WhatsApp messages directly from Blockly scripts, JavaScript scripts, and automations.

German documentation: [doc/de/README.md](https://github.com/ThorstenBoettler/ioBroker.openwa/blob/main/doc/de/README.md)

> **Disclaimer:** This adapter is not an official product of WhatsApp or Meta. Use it at your own risk and in compliance with the [WhatsApp Terms of Service](https://www.whatsapp.com/legal/terms-of-service). "WhatsApp" is a registered trademark of Meta Platforms, Inc.

---

## Table of Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Configuration](#configuration)
  - [Open-WA in Docker](#open-wa-in-docker)
  - [Linking WhatsApp (QR code)](#linking-whatsapp-qr-code)
  - [Test tab](#test-tab)
- [Usage](#usage)
  - [Blockly](#blockly)
  - [JavaScript / Script Adapter](#javascript--script-adapter)
- [Receiving Messages](#receiving-messages)
- [Message Types](#message-types)
- [Data Points](#data-points)
- [Changelog](#changelog)
- [License](#license)

---

## Requirements

- **ioBroker** with `js-controller >= 6.0.11` and `admin >= 7.7.2`
- **Node.js >= 22**
- An **Open-WA** server, either
  - an existing one, reachable via HTTP (e.g. `http://192.168.1.x:2785`) with an API token, or
  - one that the adapter runs in **Docker** (see [Open-WA in Docker](#open-wa-in-docker))

---

## Installation

Install the adapter via the **ioBroker Admin UI**:

1. Admin → Adapters → Search for `openwa`
2. Click "Install"
3. Create a new instance

---

## Configuration

Open the adapter instance after installation. Three fields need to be filled in:

| Field | Description | Example |
|---|---|---|
| **Open-WA Server URL** | Full URL including port to the Open-WA REST API | `http://192.168.1.100:2785` |
| **API Token** | The API key of the Open-WA instance (stored encrypted) | `my-secret-token` |
| **Session ID** | ID or name of the WhatsApp session in Open-WA (a name is resolved to the ID automatically) | `my-bot` |

After saving, the adapter will automatically attempt to connect to the Open-WA API. The connection is re-checked every 60 seconds. `openwa.0.info.connection` is only `true` when Open-WA is reachable, the API key is accepted and the WhatsApp session is logged in (status `ready`). If the session waits for a QR code scan or is disconnected, the instance shows as not connected and the log says what to do. The current session status is in `openwa.0.info.sessionStatus`.

### Open-WA in Docker

Instead of running Open-WA yourself, you can let the adapter run it: enable **Run Open-WA in Docker** in the instance settings. The option is only offered when Docker is available on the host of the instance.

- The adapter starts the official image `ghcr.io/rmyndharis/openwa` with the help of `@iobroker/plugin-docker`. The version is fixed: a new Open-WA version comes with a new adapter version.
- Docker is needed on a **64-bit** system (amd64 or arm64). The first start downloads the image (about 550 MB, more on disk) and takes a few minutes. With the `whatsapp-web.js` engine Open-WA needs about 300–500 MB of RAM per session.
- **WhatsApp engine:** `whatsapp-web.js` (recommended) runs a browser in the container: more RAM, lower risk of a ban. `Baileys` needs little RAM, but WhatsApp detects it more easily.
- **IP and port:** by default the container is published on `127.0.0.1:2785`, only reachable from this computer. Choose another address to open the Open-WA dashboard from other devices. The server URL field is not used in this mode.
- **API token:** the adapter generates it before the first start of the container and stores it encrypted. Open-WA keeps the token of its first start: do not change it afterwards. You also need it to log in to the Open-WA dashboard.
- The data of Open-WA, including the linked WhatsApp session, is in the Docker volume `iob_openwa_0_openwa_data`, which is included in ioBroker backups.
- The container keeps running when the instance stops, unless **Stop the container when the instance stops** is enabled. Disabling the Docker option stops the container (it is not deleted).

### Linking WhatsApp (QR code)

The session can be linked directly in the instance settings, with an Open-WA in Docker as well as with an existing server:

1. Enter a session name (or leave the field empty to use `iobroker`).
2. Click **Start session and show QR code**. The adapter creates the session if it does not exist yet and starts it.
3. Scan the QR code shown below the button with WhatsApp on your phone: Settings → Linked devices → Link a device.
4. If the session name was filled in automatically, save the settings.

The QR code is refreshed every few seconds and disappears as soon as the session is linked (status `ready`). It is also in the data point `openwa.0.info.qrCode` (HTML), e.g. to show it in a VIS.

### Test tab

The tab **Test** of the instance settings sends a message with the saved settings: choose private or group chat, enter the recipient and the message type (text, or image, video, audio, document from a public URL) and click **Send test message**. The tab also shows whether the instance is ready to send and the session status.

---

## Usage

### Blockly

The adapter provides a dedicated **Blockly block**, available in the Blockly editor under **"Sendeto"** → **"WhatsApp (Open-WA)"**.

The block offers the following options:

| Field | Description |
|---|---|
| **Instance** | Adapter instance (e.g. `openwa.0`) |
| **Chat Type** | `Private Chat` or `Group Chat` |
| **Message Type** | Text, Image, Video, Audio/Voice, Document |
| **Message** | The message text (for text messages) |
| **ChatID** | Phone number or group ID of the recipient |
| **URL** | Public URL of a media file (optional, for media messages) |
| **Base64 String** | Base64-encoded media file (optional, alternative to URL) |
| **MIME-Type** | Media type of the file (or `auto` for automatic detection) |
| **Caption** | Caption for image/video messages (optional) |
| **Result in** | Variable in which the send result will be stored |

**Note on ChatID:**
- For private chats: phone number in international format with country code, e.g. `4915112345678`. `+`, a leading `00`, spaces and `-` are removed automatically (`+49 151 123-45678` works). Numbers without country code (`0151…`) are rejected.
- For groups: the internal WhatsApp group ID, e.g. `123456789-1620000000`
- `@c.us` and `@g.us` are appended automatically. An ID that already contains `@` (e.g. `…@lid`) is used as it is.

---

### JavaScript / Script Adapter

Messages can also be sent directly via `sendTo` from JavaScript scripts:

**Text message:**

```javascript
sendTo('openwa.0', 'send', {
    to: '4915112345678',
    text: 'Hello from ioBroker!',
    type: 'private'   // 'private' or 'group'
}, result => {
    if (result.success) {
        console.log('Message sent, ID: ' + result.id);
    } else {
        console.error('Error: ' + JSON.stringify(result.error));
    }
});
```

**Image message via URL:**

```javascript
sendTo('openwa.0', 'send', {
    to: '4915112345678',
    type: 'private',
    msgType: 'image',
    url: 'https://example.com/image.jpg',
    caption: 'This is an image'
}, result => {
    console.log(result);
});
```

**Image message via Base64:**

```javascript
sendTo('openwa.0', 'send', {
    to: '4915112345678',
    type: 'private',
    msgType: 'image',
    base64: '<BASE64_STRING>',
    mimeType: 'image/jpeg',
    caption: 'Camera snapshot'
}, result => {
    console.log(result);
});
```

---

## Receiving Messages

Since 0.3.0 the adapter can receive WhatsApp messages, e.g. to ask `Status aquarium?` and answer from a script. Enable it in the instance settings, tab **Receive**:

| Field | Description |
|---|---|
| **Receive messages** | Opens a live connection to the Open-WA event stream (Socket.IO, `/events`). No port on the ioBroker side is needed. |
| **Chat with yourself** | For a session on your **own** number: messages you write in the chat "Message yourself" are passed on. Replies the adapter sends there are recognised and ignored, so a script cannot trigger itself. |
| **Allowed senders** | Phone numbers with country code (comma or line separated) whose messages are passed on. `*` allows everyone. Empty: messages from other people are ignored. |
| **Accept group messages** | Off by default. When on, messages of allowed senders in groups are passed on too. |

WhatsApp sometimes identifies senders only by a privacy id (`…@lid`). For the allowlist to match their phone number, set `RESOLVE_LID_TO_PHONE=true` in the `.env` of the Open-WA server and restart it. Alternatively the `…@lid` id can be entered in the allowlist.

The last accepted message is written to the states under `openwa.0.received.*` (see [Data Points](#data-points)). `received.text` is written last and on every message (also when the text is the same), so trigger on it with `change: 'any'`:

```javascript
on({ id: 'openwa.0.received.text', change: 'any' }, obj => {
    if (/^status aquarium\??$/i.test(String(obj.state.val).trim())) {
        const chatId = getState('openwa.0.received.chatId').val;
        const temp = getState('0_userdata.0.aquarium.temperature').val;
        sendTo('openwa.0', 'send', { to: chatId, text: `Aquarium: ${temp} °C` });
    }
});
```

Media are not downloaded: `received.type` tells the type (e.g. `image`), the caption is in `received.text`.

---

## Message Types

| `msgType` | Description | Required fields |
|---|---|---|
| `text` | Plain text message | `text` |
| `image` | Image (JPEG, PNG, WebP) | `url` or `base64`, optional `caption` |
| `video` | Video file (MP4) | `url` or `base64`, optional `caption` |
| `audio` | Audio file / voice message (MP3, OGG) | `url` or `base64` |
| `document` | Any file as a document (e.g. PDF) | `url` or `base64`, optional `filename` |

For media messages an optional `filename` can be given (e.g. `report.csv`). Without it, the file name is derived from the message type and MIME type (e.g. `image.jpg`).

**Return value (`result`):** always an object (up to 0.0.4 it was partly a JSON string).

```json
{
  "success": true,
  "status": 200,
  "id": "ABCDEF1234567890",
  "timestamp": 1716000000
}
```

On error:

```json
{
  "success": false,
  "status": 401,
  "error": { ... }
}
```

`status` is only present when Open-WA answered. For validation errors (e.g. empty recipient) or network errors, `error` is a text.

---

## Data Points

| Data point | Type | Description |
|---|---|---|
| `openwa.0.info.connection` | `boolean` | `true` when Open-WA is reachable and the WhatsApp session is ready |
| `openwa.0.info.sessionStatus` | `string` | WhatsApp session status from Open-WA: `ready`, `qr_ready`, `disconnected`, … (`unknown` if it cannot be read) |
| `openwa.0.info.qrCode` | `string` | QR code to link the session as HTML (`<img>`), empty when no QR code is needed |
| `openwa.0.info.eventsConnected` | `boolean` | Only with receiving enabled: `true` while the event stream from Open-WA is connected |
| `openwa.0.received.text` | `string` | Text (or caption) of the last received message, written last |
| `openwa.0.received.from` | `string` | Sender phone number (or id if no number is known); in groups the author |
| `openwa.0.received.fromName` | `string` | Sender name as WhatsApp reports it |
| `openwa.0.received.chatId` | `string` | Chat of the message, use it as `to` for the reply |
| `openwa.0.received.timestamp` | `number` | Time of the message (ms) |
| `openwa.0.received.type` | `string` | Message type, e.g. `text`, `image`, `audio` |
| `openwa.0.received.isGroup` | `boolean` | Message from a group |
| `openwa.0.received.fromMe` | `boolean` | Written by yourself in the chat with yourself |
| `openwa.0.received.messageId` | `string` | WhatsApp message id |
| `openwa.0.received.json` | `string` | Complete message as JSON (without media data) |

---

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.4.3 (2026-12-16)
* (Thorsten Böttler) Node.js 22.19.0 or newer is required (needed by `@iobroker/plugin-docker`)
* (Thorsten Böttler) Fixed the field widths in the "Test" tab of the instance settings (repository checker E5509)

### 0.4.2 (2026-12-15)
* (Thorsten Böttler) A session name entered in the settings is resolved again when the session was recreated in Open-WA
* (Thorsten Böttler) info.sessionStatus no longer stays on an old value after a status event
* (Thorsten Böttler) Docker mode: the host port is registered as used resource only once the container runs

### 0.4.1 (2026-12-12)
* (Thorsten Böttler) Docker mode: the host port of the Open-WA container is registered as used resource (js-controller 8 or newer), so admin can show a port conflict
* (Thorsten Böttler) Docker mode: an invalid port is reported in the log instead of starting the container
* (Thorsten Böttler) Docker mode: a generated API token that cannot be saved no longer restarts the instance
* (Thorsten Böttler) Fixed possible unhandled promise rejections while showing the QR code and during shutdown

### 0.4.0 (2026-12-12)
* (@GermanBluefox) Optionally runs Open-WA in Docker (image 0.36.0, managed with `@iobroker/plugin-docker`), the API token for the container is generated automatically
* (@GermanBluefox) The WhatsApp session can be created, started and linked with a QR code in the new tab "WhatsApp session" of the instance settings; new data point `info.qrCode`
* (@GermanBluefox) New tab "Test" in the instance settings to send a test message
* (@GermanBluefox) A missing session is logged as a warning with a hint to the settings instead of an error
* (@GermanBluefox) Admin 7.7.2 or newer is required

### 0.3.1 (2026-12-12)
* (Thorsten Böttler) German documentation moved to `doc/de/README.md` and declared in `common.docs`
* (Thorsten Böttler) Author name is the same in all files
* (Thorsten Böttler) `info.eventsConnected` is set to `false` when the adapter stops or receiving is disabled
* (Thorsten Böttler) Unknown `sendTo` commands are answered with `{ success: false, error: 'Unknown command' }`
* (Thorsten Böttler) Phone numbers are masked and message texts shortened in the debug log
* (Thorsten Böttler) Blockly: the instance option "all instances" is now called "default instance (0)", which is what it does
* (Thorsten Böttler) Fixed a possible unhandled promise rejection when the event connection changes during shutdown

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Thorsten Böttler <thorsten.boettler@freenet.de>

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