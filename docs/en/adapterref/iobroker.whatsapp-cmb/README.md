![Logo](admin/whatsapp-cmb.png)
# ioBroker.whatsapp-cmb

![Number of Installations](http://iobroker.live/badges/whatsapp-cmb-installed.svg)
![Number of Installations](http://iobroker.live/badges/whatsapp-cmb-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.whatsapp-cmb.svg)](https://www.npmjs.com/package/iobroker.whatsapp-cmb)

![Test and Release](https://github.com/ioBroker/ioBroker.whatsapp-cmb/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/whatsapp-cmb/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.whatsapp-cmb.svg)](https://www.npmjs.com/package/iobroker.node-red)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## whatsapp-cmb adapter for ioBroker
Big thanks to free [CallMeBot](https://www.callmebot.com/blog/free-api-whatsapp-messages/) service, this adapter allows you to send WhatsApp messages to yourself or other number.

**Note** : *The Free API is only for personal use!*

### Configuration
*Following documentation was copied from [callmebot](https://www.callmebot.com/blog/free-api-whatsapp-messages/) page.*

You need to get the API key from the bot before using the API:

- Add the phone number XXXX (get the current one from the CallMeBot page) into your Phone Contacts. (Name it as you wish.)
- Send this message `I allow callmebot to send me messages` (in English) to the new contact created (using WhatsApp of course).
- Wait until you receive the message `API Activated for your phone number. Your APIKEY is 123123` from the bot. As this is still in beta testing, the activation can take up to 2 minutes.
- The WhatsApp message from the bot will contain the API key needed to send messages using the API.
- You can now use the API KEY in the ioBroker configuration.

Example:
![Example](img/whatsapp.jpg)

### Usage
There are two possibilities to send a messages:
- via `whatsapp-cmb.0.sendMessage`. Just write some text into this state and the message will be sent to default number, that was configured in settings dialog.
- via message from javascript adapter:
```
sendTo('whatsapp-cmb.0', 'send', {
    text: 'My message', 
    phone: '+491234567890' // optional, if empty the message will be sent to the default configured number
});
``` 

`sendTo('whatsapp-cmb.0', 'help', {})` answers `{ help, commands }`: a description of all messages with their
parameters for AI agents (e.g. ioBroker.pi-agent) and script authors, and the list of all commands with `write`
(whether the command has an effect, e.g. sends a message).

![Blockly](img/blockly.png)

If you want to send emojis please refer to https://www.callmebot.com/uncategorized/how-to-use-emoticos-with-the-api/

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.2.2 (2026-12-13)
- (@GermanBluefox) The API key is stored encrypted and hidden from other adapters (`encryptedNative`, `protectedNative`); a key stored in plain text by an older version is encrypted at the first start. It is no longer written into the debug log, and the settings show it as a password field
- (@GermanBluefox) Corrected and completed the translations of the Blockly block (the recipient was called "user name" in several languages; Ukrainian and Chinese were missing)
- (@GermanBluefox) Updated admin dependency to >= 7.6.20

### 1.2.1 (2026-12-11)
- (bluefox) Updated admin dependency to >= 7.6.17 (#290)
- (bluefox) Added an update notice for users coming from 0.x (#290)

### 1.2.0 (2026-11-23)
- (bluefox) Added the standard commands of the shared catalog: message.send (`send` also takes `recipient` and answers `ok` and `sent` besides `result`), message.getRecipients (`getRecipients`: the phone number of the settings); `send` without API key and unknown commands are answered with an error, a network error as text

### 1.1.0 (2026-11-19)
- (bluefox) Added the message `help`: a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`

### 1.0.0 (2026-10-13)
- (ioBroker-Bot) Adapter requires js-controller >= 6.0.11 now.
- (bluefox) The adapter was refactored to TypeScript and JsonConfig
- (bluefox) Breaking: Node.js >= 22.19, js-controller >= 6.0.11 and admin >= 7.0.0 are required now
- (bluefox) Replaced the deprecated `request` package with `axios`
- (bluefox) The Blockly block was migrated to TypeScript and works again with the current Blockly editor
- (bluefox) Blockly: an empty message no longer breaks the script, the log shows the phone number value

## License
MIT License

Copyright (c) 2020-2026 Bluefox <dogafox@gmail.com>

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