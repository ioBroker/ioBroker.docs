![Logo](admin/gotify.png)

# ioBroker.gotify

[![NPM version](https://img.shields.io/npm/v/iobroker.gotify.svg)](https://www.npmjs.com/package/iobroker.gotify)
[![Downloads](https://img.shields.io/npm/dm/iobroker.gotify.svg)](https://www.npmjs.com/package/iobroker.gotify)
![Number of Installations (latest)](https://iobroker.live/badges/gotify-installed.svg)
![Number of Installations (stable)](https://iobroker.live/badges/gotify-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.gotify.png?downloads=true)](https://nodei.co/npm/iobroker.gotify/)

**Tests:** [![Test and Release](https://github.com/ThomasPohl/ioBroker.gotify/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/ThomasPohl/ioBroker.gotify/actions/workflows/test-and-release.yml)

## gotify adapter for ioBroker

Send push notifications from [ioBroker](https://iobroker.net/) to [Gotify](https://gotify.net/)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Thomas Pohl) The token is no longer encrypted again on every start on systems with an old system secret
- (Thomas Pohl) Notification-manager messages use the priority of their severity instead of always 4
- (Thomas Pohl) A message only counts as sent if Gotify confirms it, and the token is not sent to other hosts by redirects
- (Thomas Pohl) Numbers and booleans are accepted as message and title

### 0.7.0 (2026-12-19)

- (Thomas Pohl) Blockly now sends the priority "minimum" (0) instead of falling back to the application default
- (Thomas Pohl) Notification-manager messages no longer contain leading whitespace
- (Thomas Pohl) The token is shown as a password field in the instance settings
- (Thomas Pohl) Documentation updated
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 0.6.1 (2026-10-25)

- (Thomas Pohl) Fix Blockly generator registration for compatibility with current Blockly versions

### 0.6.0 (2026-09-29)

- (Thomas Pohl) Adapter requires node.js >= 22 now
- (Thomas Pohl) Check the Gotify health endpoint on startup before marking the adapter connected
- (Thomas Pohl) Send tokens through the authentication header instead of exposing them in request URLs
- (Thomas Pohl) Report actual send results and expose the last successful send and sanitized error

### 0.5.0 (2025-12-28)

- (Thomas Pohl) Allow to overwrite token when sending messages (javascript only not for blockly)
- (Thomas Pohl) Update dependencies

### 0.4.0

- (Thomas Pohl) Support for notification-manager was added
- (Thomas Pohl) Blockly can now send messages with priority 10

## Requirements

- Node.js >= 22
- js-controller >= 6.0.11
- Admin >= 7.6.20
- A running [Gotify server](https://gotify.net/docs/install)

## Installation

### Preparation in Gotify

- Log in to the Gotify web interface with your user
- Create an application for ioBroker
- Note the token of the new application
  ![new application](img/newApplication.png)

### In ioBroker

- Open the adapter list in the ioBroker admin and install the **gotify** adapter
- Create a new instance of the adapter
- Enter the URL of your Gotify server, e.g. `http://gotify.example.com:8080`
- Enter the token of the previously created application

The token is stored encrypted.

## Usage

### Blockly

To send messages using Blockly, add the gotify block to your script:
![Blockly](img/gotify.blockly.png)

The block lets you choose the instance, the format, the priority and an optional title.
If you choose Markdown as format, you can use [Markdown](https://guides.github.com/features/mastering-markdown/) to format your messages.

### JavaScript

Send a simple message using the default token:

```javascript
sendTo('gotify.0', 'send', {
    title: 'DG lüften',
    message: 'Luftfeuchtigkeit im DG zu hoch!',
});
```

Send a message with a custom token (overrides the configured default token, JavaScript only):

```javascript
sendTo('gotify.0', 'send', {
    title: 'Custom notification',
    message: 'This message uses a different token',
    priority: 8,
    contentType: 'text/markdown',
    token: 'AaBbCcDdEeFfGg123456',
});
```

Parameters of the `send` command:

| Parameter     | Required | Description                                                                       |
| ------------- | -------- | --------------------------------------------------------------------------------- |
| `message`     | yes      | Text of the notification                                                          |
| `title`       | no       | Title of the notification. Gotify uses the application name if omitted            |
| `priority`    | no       | 0 to 10. Gotify uses the default priority of the application if omitted           |
| `contentType` | no       | `text/plain` (default) or `text/markdown`                                         |
| `token`       | no       | Token of another Gotify application. Overrides the token of the instance settings |

Blockly offers the priorities minimum (0), low (1), default (4), high (8) and critical (10).
How a priority is shown depends on the client. In the Android app, 0 creates no notification, 1-3 a silent one,
4-7 one with sound and 8-10 one that also pops up.

If you pass a callback, the adapter answers with `{ sent: true }` or `{ sent: false }`:

```javascript
sendTo('gotify.0', 'send', { message: 'Hello' }, result => {
    if (!result.sent) {
        log(`Gotify failed: ${getState('gotify.0.info.lastError').val}`, 'warn');
    }
});
```

### Notification manager

The adapter supports the ioBroker notification manager. Select a gotify instance in the notification manager to
receive system notifications (e.g. low disk space) on your phone. The severity is mapped to a Gotify priority:
`notify` = 1, `info` = 4, `alert` = 10.

### Messages for scripts and AI agents

`sendTo('gotify.0', 'help', {})` answers `{ help, commands }`: `help` describes the commands with their parameters
in English, for AI agents (e.g. ioBroker.pi-agent) and script authors; `commands` lists every command with `write`
(`true` when it sends something).

## States

| State              | Description                                                                                                |
| ------------------ | ---------------------------------------------------------------------------------------------------------- |
| `info.connection`  | `true` if the Gotify server was reachable on startup or when the last message was sent                     |
| `info.lastSuccess` | Timestamp of the last successfully sent message                                                            |
| `info.lastError`   | Reason of the last failure, e.g. `HTTP 401` (wrong token) or `ECONNREFUSED`; empty after a successful send |

## Communication

The following diagram illustrates how ioBroker sends push notifications to your smartphone.
![Communication diagram](img/iobroker.gotify-communication.png)

Both the ioBroker and the smartphone app connect to the gotify server using REST. The mobile app keeps an open websocket to the gotify server to be able to receive new notifications.

When the ioBroker-adapter wants to push a notification it sends a POST request to the Gotify server. The gotify server takes care of pushing the notification to the client.

## License

Licensed under the [Apache License, Version 2.0 (the "License")](https://github.com/ThomasPohl/ioBroker.gotify/blob/main/LICENSE);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

Copyright (c) 2024-2026 Thomas Pohl <post@thomaspohl.net>