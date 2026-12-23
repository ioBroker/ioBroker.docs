---
chapters: {"pages":{"en/adapterref/iobroker.enigma2/README.md":{"title":{"en":"ioBroker enigma2"},"content":"en/adapterref/iobroker.enigma2/README.md"},"en/adapterref/iobroker.enigma2/admin/Blockly_Import.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.enigma2/admin/Blockly_Import.md"}}}
---
![Logo](admin/enigma2.png)

[![NPM version](http://img.shields.io/npm/v/iobroker.enigma2.svg)](https://www.npmjs.com/package/iobroker.enigma2) [![Downloads](https://img.shields.io/npm/dm/iobroker.enigma2.svg)](https://www.npmjs.com/package/iobroker.enigma2) [![NPM](https://nodei.co/npm/iobroker.enigma2.png?downloads=true)](https://nodei.co/npm/iobroker.enigma2/)

----
# ioBroker enigma2
- Adapter for ioBroker to retrieve information from an enigma2 receiver and send commands
- (Adapter only runs on one host! with a client installation there's currently still problems.)

----
### Remote control (web component)
The adapter brings the web component `iob-enigma2-remote`: a remote control with the current channel, its picon and
programme, power and the power menu (standby, restart of the GUI, reboot, deep standby), volume and mute, the
navigation, number, colour and media keys, a message on the TV, the information of the receiver and the lists of the
channels (by bouquet, with the current event), the timers (delete them) and the recordings (play them).

- In admin it is a tab of each instance (admin >= 8.3.10), in the menu on the left.
- vis-2, devices, aura and every other host of [web components](https://github.com/ioBroker/web-components) offer it
  in their palette. Its settings choose the instance, the parts it shows (programme, number, colour and media keys,
  lists), the bouquet of the channel list and whether the power menu asks before a reboot.

It takes the width it gets: one column on a phone, the remote beside the programme from 640 px, and the lists as a
third column from 1000 px.

----
### Functions
- BOX_IP
- NETWORK
- CHANNEL_SERVICEREFERENCE
- CHANNEL_SERVICEREFERENCE_NAME
- CHANNEL
- EVENTDESCRIPTION
- EVENTDURATION
- EVENTDURATION_MIN
- EVENTREMAINING
- EVENTREMAINING_MIN
- EVENT_PROGRESS_PERCENT
- EVENT_TIME_START
- EVENT_TIME_END
- EVENT_TIME_PASSED
- HDD_CAPACITY
- HDD_FREE
- MESSAGE_ANSWER
- MODEL
- MUTED
- PROGRAMM
- PROGRAMM_INFO
- PROGRAMM_AFTER
- PROGRAMM_AFTER_INFO
- STANDBY
- VOLUME
- WEB_IF_VERSION
- isRecording
- Timer_is_set
- MOVIE_LIST (only openwebif, and only while it is switched on in the settings)
- TIMER_LIST
- CHANNEL_PICON (Picon path - only openwebif)

----
### main
- enigma2-CONNECTION

----
### Command
The buttons send their key when they are set to `true`; setting them back to `false` sends nothing.

- command.CHANNEL_DOWN
- command.CHANNEL_UP
- command.DOWN
- command.UP
- command.EPG
- command.EXIT
- command.LEFT
- command.MENU
- command.MUTE_TOGGLE
- command.OK
- command.PLAY_PAUSE
- command.RADIO
- command.REC
- command.REMOTE-CONTROL
- command.RIGHT
- command.SET_VOLUME
- command.STANDBY_TOGGLE
- command.STOP
- command.TV
- command.UP
- command.VOLUME_DOWN
- command.VOLUME_UP
- command.ZAP = zap to a service reference, e.g. the value of enigma2.CHANNEL_SERVICEREFERENCE or the path of a recording

----
### Main Command
- main_command.DEEP_STANDBY         = Deepstandby
- main_command.REBOOT               = Reboot
- main_command.RESTART_GUI          = Restart Enigma2 (GUI)
- main_command.STANDBY              = Standby
- main_command.WAKEUP_FROM_STANDBY  = Wakeup form Standby

----
### Message
 - Message.Text           = Text of Message (Enter -> Send)
 - Message.Type           = Number from 0 to 3 (0= Yes/No ; 1= Info ; 2=Message ; 3=Attention)
 - Message.Timeout        = timeout of Message in sec. Can be empty or the Number of seconds the Message should disappear after.

----
### Alexa_Command
 - Alexa_Command.Mute     = Alexa Command
 - Alexa_Command.Standby  = Alexa Command
 
----
### sendTo 

#### in Blockly
 - message   = Text of Message
 - msgType   = Number from 0 to 3 (0= Yes/No ; 1= Info ; 2=Message ; 3=Attention)
 - timeout   = timeout of Message in sec. Can be empty or the Number of seconds the Message should disappear after.
 
![Picture Text](admin/enigma2_message2.png)
### or
![Picture Text](admin/enigma2_message.png)

[> Blockly Import <](/#/docs/adapterref/iobroker.enigma2/admin/Blockly_Import.md)

If `timeout` or `msgType` is missing, the values of `Message.Timeout` and `Message.Type` are used.

#### in JavaScript

```js
sendTo('enigma2.0', 'send', {
    message: 'Test Messaget', /* Text of Message */
    timeout: 26,               /* timeout of Message in sec. (Can be empty or the Number of seconds the Message should disappear after.) */
    msgType: 1,                /* Number from 0 to 3 (0= Yes/No ; 1= Info ; 2=Message ; 3=Attention) */
});
```

#### Lists of the receiver
The web component reads the lists with these commands; scripts can use them as well. The answer is the list, or
`{ error }` when the receiver does not answer.

| Command       | Message                         | Answer                                                                                   |
|---------------|---------------------------------|------------------------------------------------------------------------------------------|
| `getBouquets` | -                               | `[{ value, label }]`: service reference and name of each bouquet                        |
| `getChannels` | `{ bouquet }` (empty: the first) | `[{ value, label, event, start, duration, picon }]`; `picon` only with OpenWebif        |
| `getTimers`   | -                               | `[{ serviceRef, channel, name, description, begin, end, state, disabled }]`, times in s |
| `getMovies`   | `{ dirname }` (optional)        | `[{ serviceRef, title, description, channel, time, length }]`, the newest first        |
| `deleteTimer` | `{ serviceRef, begin, end }`    | `{ result: true }`                                                                       |

```js
const channels = await sendToAsync('enigma2.0', 'getChannels', { bouquet: '' });
setState('enigma2.0.command.ZAP', channels[1].value);
```

----
### Expert mode
These states are shown in the object browser only in the expert mode, because they are dangerous, raw or technical:
`main_command.DEEP_STANDBY`, `main_command.REBOOT`, `main_command.RESTART_GUI`, `command.REMOTE-CONTROL`,
`Message.Type`, `Message.Timeout`, `enigma2.CHANNEL_SERVICEREFERENCE`, `enigma2.WEB_IF_VERSION` and
`enigma2.NETWORK`. They work as before.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.5.0 (2026-12-20)
- (GermanBluefox) Added: web component `iob-enigma2-remote`, a remote control with channel, programme, power menu, volume, all keys, messages and the lists of channels, timers and recordings; also shown as a tab of the instance in admin
- (GermanBluefox) Added: `sendTo` commands `getBouquets`, `getChannels`, `getTimers`, `getMovies` and `deleteTimer`
- (GermanBluefox) Fixed: no more warnings "has no existing object" for `enigma2.MOVIE_LIST` while the movie list is switched off, and for `enigma2.CHANNEL_PICON` with the Dream web interface; values left without object are deleted at the start (#449)
- (GermanBluefox) The movie list is read only while it is switched on, and only with OpenWebif
- (GermanBluefox) Dangerous, raw and technical states are shown only in the expert mode
- (GermanBluefox) The volume is read at once after mute and the volume keys, the channel at once after `command.ZAP`
- (GermanBluefox) Adapter requires admin >= 8.3.10 now

### 2.4.0 (2026-12-20)
- (GermanBluefox) Fixed: `command.ZAP` with the path of a recording no longer crashes the adapter; an empty value is ignored (#447)
- (GermanBluefox) Fixed: buttons send their key only when set to `true`, so a client that resets them to `false` no longer presses them twice (#447)
- (GermanBluefox) Fixed: `Alexa_Command.Mute` only toggles mute when the sound has to change (#447)
- (GermanBluefox) Fixed: the movie list of OpenWebif (`enigma2.MOVIE_LIST`) is filled again
- (GermanBluefox) Fixed: stopping the adapter no longer waits for the stop timeout of js-controller
- (GermanBluefox) Fixed: a request that the receiver does not answer is given up after 30 s, polling does not pile up
- (GermanBluefox) Fixed: a message of the Blockly block without timeout or type no longer crashes the adapter
- (GermanBluefox) The password is stored encrypted and no longer written into the debug log; a stored password is converted at the first start
- (GermanBluefox) `Message.Type` shows its values, `Message.Timeout` has the unit s
- (GermanBluefox) Adapter rewritten in TypeScript; it can no longer be installed from GitHub, only from npm
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now

### 2.3.0 (2026-03-05)
- (mcm1957) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (mcm1957) Dependencies have been updated.

### 2.2.3 (2024-12-22)
* (mcm1957) Adapter has been moigrated to @iobroker/eslint-config. [#266]

### 2.2.2 (2024-12-22)
* (mcm1957) States 'message.*' are writeable again now. [#273]
* (mcm1957) Dependencies have been updated.

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>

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