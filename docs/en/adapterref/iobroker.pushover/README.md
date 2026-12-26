---
BADGE-Number of Installations: https://iobroker.live/badges/pushover-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.pushover.svg
BADGE-Test and Release: https://github.com/ioBroker/iobroker.pushover/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/pushover/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.pushover.svg
---
![Logo](../../admin/pushover.png)

# ioBroker.pushover

## Configuration

1. Create a new account on [pushover.net](https://pushover.net/)
2. Create a new application
3. Configure the application token and user token in your pushover instance

![Pushover configuration](./img/pushover-applications.png)

![API Token](./img/pushover-appkey.png)

![Group or User Token](./img/pushover-userkey.png)

Instead of entering them in the instance, the group or user key and the token can also come from the central credential storage of the admin (`Settings` -> `Credentials`): create a credential with a key (not login and password) for each of them and select it in "Credential for the group or user key" and "Credential for the token". Each one is optional - a key without credential is taken from the field of the instance. A user key which is used by several pushover instances has to be stored only once. When a selected credential is changed, deleted or created later, the instance restarts.

## Usage

Send notification by using the JavaScript adapter:

```javascript
// send notification to all instances of pushover adapter
sendTo('pushover', 'message body');

// send notification to specific instance of pushover adapter
sendTo('pushover.1', 'message body');

// To specify subject or other options
sendTo('pushover', {
    message:  'Test text', // mandatory - your text message
    title:    'SweetHome', // optional  - your message's title, otherwise your app's name is used
    sound:    'magic',     // optional  - the name of one of the sounds supported by device clients to override the user's default sound choice
                           //    pushover, bike, bugle, cashregister, classical, cosmic, falling,
                           //    gamelan, incoming, intermission, magic, mechanical, pianobar, siren,
                           //    spacealarm, tugboat, alien, climb, persistent, echo, updown, none
    priority: -1,          // optional
                           //    -1 to always send as a quiet notification,
                           //    1 to display as high-priority and bypass the user's quiet hours, or
                           //    2 to also require confirmation from the user
    token: 'API/KEY token' // optional
                           // add other than configured token to the call  
    url,                   // optional  - a supplementary URL to show with your message
    url_title,             // optional  - a title for your supplementary URL, otherwise just the URL is shown
    device,                // optional  - your user's device name to send the message directly to that device, rather than all of the user's devices
    timestamp,             // optional  - a Unix timestamp of your message's date and time to display to the user, rather than the time your message is received by our API
    html,                  // optional  - 1 to enable parsing of HTML formatting for bold, italic, underlined and font color
    monospace,             // optional  - 1 to display the message in monospace font
                           //    either html or monospace is allowed
    file:                  '/opt/picture.png', // optional - attachment 
    file:                  { name: '/opt/picture.png', data: fs.readFileSync('/opt/picture.png') }, // optional - attachment 
});

// Example for HTML format in the message
sendTo('pushover', {
    message: 'This message includes <b>bold</b>, <i>italic</i> and <u>underlined</u> text <font color=green>in</font> <font color=#ffa500>different</font> <font color=red>colors</font>.',
    html: 1
});

// Example for monospace font in the message
sendTo('pushover', {
    message: 'This message is in monospace font.',
    monospace: 1
});
```

## End-to-end encryption (E2EE)

Pushover can encrypt the messages end-to-end ([pushover.net/api#e2ee](https://pushover.net/api#e2ee)): the text is
encrypted in ioBroker, and only the Pushover apps (iOS and Android) with the same key can read it - not the servers of
Pushover. Enter the key of your Pushover apps (64 hex characters) in "Key for end-to-end encryption (E2EE)" of the
instance. From then on the text, the title and the link (`message`, `title`, `url`, `url_title`) of every message
to the user or group of the instance are encrypted; the "Test" button uses the key of the form. If the key in the
settings is invalid, no message is sent (not even unencrypted).

Not encrypted are: the picture (`file`), the other fields (`sound`, `priority`, `device`, ...) and Glances. A message
to another user (`user` in the message) is not encrypted with the key of the instance, because the apps of this user
have another key - give its key with `e2eeKey`:

```javascript
// with its own key, e.g. for another user
sendTo('pushover', { message: 'Secret', user: 'OTHER_USER_KEY', token: 'TOKEN', e2eeKey: '64 hex characters' });

// this message unencrypted, although a key is in the settings
sendTo('pushover', { message: 'Not secret', encrypted: 0 });
```

`encrypted: 1` means that the script encrypted the fields itself: the message is passed on unchanged.

## System notifications

The adapter can receive the system notifications of ioBroker (e.g. "adapter was restarted too often"
or "disk is running full") via the notification-manager. Select the pushover instance in the configuration
of the notification-manager adapter. The message contains the name and description of the category,
the host and the newest message of each affected instance.

## Glances

With Pushover's Glances, you can push small bits of data directly to a constantly-updated screen, 
referred to as a widget, such as a complication on your smartwatch or a widget on your phone's lock screen.

```javascript
sendTo('pushover', 'glances', {
    message:  'Test text',    // mandatory - (100 characters) - the main line of data, used on most screens
    title:    'SweetHome',    // optional  - (100 characters) - a description of the data being shown, such as "Widgets Sold"
    token:    'API/KEY token' // optional  - add other than configured token to the call  
    subtext:  'Second line',  // optional  - (100 characters) - a second line of data
    count:    3,              // optional  - (integer, may be negative) - shown on smaller screens; useful for simple counts
    percent:  90,             // optional  - (integer 0 through 100, inclusive) - shown on some screens as a progress bar/circle
    device:   'DEVICE_NAME',  // optional  - a user's device name to restrict messages to the widget on that device, otherwise leave blank to send messages to all available widgets of that user
});
```

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@GermanBluefox) Reports to the system health of admin 8.4: an E2EE key in the settings that is not valid and a message that could not be sent

### 6.4.0 (2026-12-15)
* (@GermanBluefox) Added the end-to-end encryption of Pushover (E2EE): with a key in the settings (or `e2eeKey` in the message) text, title and link are encrypted, so that only the Pushover apps can read them (#610)
* (@Brainbug01) Added: the group or user key and the token can be selected from the central credential storage of the admin (`Settings` -> `Credentials`) (#665)
* (@Brainbug01) Adapter requires admin >= 7.9.0 now (the first version with the credential storage)
* (@GermanBluefox) Updated packages
* (@GermanBluefox) Added the missing translations of the Blockly blocks and of the settings (incl. Ukrainian)
* (@GermanBluefox) Fixed: a picture from the ioBroker files without content is answered with a clear error

### 6.3.0 (2026-11-23)
* (@GermanBluefox) Added the full-name standard command of the shared catalog `message.send` (`{text, recipient?, title?, file?, priority?}`, one picture as `{data, contentType}`, data URL, `iobfile://` or URL; answers `{ok, sent}` or `{error, reason}`); `send` keeps its answer
* (@GermanBluefox) The message `send` also takes `text` and `recipient` (= `device`), the names of the shared catalog of message commands, and answers a double message with `{error, reason: "DUPLICATE"}`
* (@GermanBluefox) Fixed: the message `send` with `user` and `token` answers the error in `error` like the other messages (`err` is kept)
* (@GermanBluefox) Fixed: the message `send` answers the text of a network error instead of an empty `error` object

### 6.2.0 (2026-11-19)
* (@GermanBluefox) Added the message `help`: a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`

### 6.1.0 (2026-09-23)
* (BenAhrdt) Added support for the system notifications (notification-manager)
* (BenAhrdt) `user` and `token` can be overwritten per message
* (BenAhrdt) Unsupported commands are answered with the command name instead of `send`
* (@GermanBluefox) Invalid notifications are rejected instead of crashing the message handler
* (@GermanBluefox) Fixed: empty `title`/`sound`/`priority` (e.g. from Blockly) fall back to the instance settings again, an explicit priority 0 is kept
* (@GermanBluefox) Added documentation and tests for the system notifications

### 6.0.1 (2026-08-18)
* (@GermanBluefox) Blockly migrated to TypeScript
* (@GermanBluefox) Dropped support for Node.js lower than 22

Older changes: CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.