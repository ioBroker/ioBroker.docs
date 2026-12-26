# ioBroker.sky-remote

![Logo](admin/sky-remote.png)

[![NPM version](https://img.shields.io/npm/v/iobroker.sky-remote.svg)](https://www.npmjs.com/package/iobroker.sky-remote)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sky-remote.svg)](https://www.npmjs.com/package/iobroker.sky-remote)
![Number of Installations](https://iobroker.live/badges/sky-remote-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/sky-remote-stable.svg)

**Tests:** ![Test and Release](https://github.com/AlanSRU/ioBroker.sky-remote/workflows/Test%20and%20Release/badge.svg)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and instructions on disabling error reporting, please refer to the [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Use of Sentry reporting starts with js-controller 3.0.

## Sky Remote Adapter for ioBroker

Control Sky Q boxes via network commands

This adapter allows you to send remote control commands to Sky Q boxes over your network. It provides states for all remote buttons and allows you to send command sequences.

[Sky Q](https://www.sky.com/tv/boxes) is a set-top box from [Sky](https://www.sky.com/).

## Prerequisites

- ioBroker installation with js-controller 6.0.11 or newer and Node.js 22 or newer
- Sky Q box connected to your network
- IP address of your Sky Q box

## Installation

1. Install the adapter via ioBroker Admin
2. Configure the IP address of your Sky Q box in the adapter settings
3. Start the adapter

## Configuration

In the adapter settings, you need to configure:
- IP address or hostname of your Sky Q box
- Port (usually 49160 for Sky Q boxes)
- Connection check frequency (in milliseconds) - how often the adapter checks if the Sky box is online

### Connection Monitoring

The adapter periodically checks the connection to your Sky Q box and updates the `sky-remote.X.info.connection` state. This state shows whether the adapter can successfully connect to your Sky Q box:
- `true`: The Sky Q box is online and reachable
- `false`: The Sky Q box is offline or unreachable

You can use this state in your visualizations or scripts to monitor the status of your Sky Q box.

### Button Behavior

The adapter provides buttons that work as momentary push buttons. They are write-only and carry
no readable value, so a button is triggered purely by writing `true` to it:
1. You write `true` to a `buttons.*` state
2. The command is sent to the Sky Q box

Writing `true` again always re-triggers the command, even if the state already holds `true`. This
allows you to press the same button multiple times in succession, which is essential for entering
channel numbers (e.g., pressing 1, 0, 2 for channel 102).

## Usage

### States

The adapter creates the following states:

- `sky-remote.X.buttons.*` - States for each remote control button (e.g., `sky-remote.0.buttons.power`, `sky-remote.0.buttons.play`)
- `sky-remote.X.sendSequence` - Send a sequence of commands separated by commas

### Examples

- To press the power button: Set `sky-remote.0.buttons.power` to `true`
- To navigate to a channel: Set `sky-remote.0.sendSequence` to `"1,0,6"` (for channel 106)
- To open the TV guide and navigate: Set `sky-remote.0.sendSequence` to `"tvguide,right,right,select"`

### Available Commands

| Command | Description |
|---------|-------------|
| power | Power button |
| select | Select/OK button |
| backup | Back button |
| channelup | Channel up |
| channeldown | Channel down |
| interactive | Interactive button |
| help | Help button |
| services | Services button |
| tvguide / home | TV Guide/Home button |
| i | Information button |
| text | Text button |
| up | Up arrow |
| down | Down arrow |
| left | Left arrow |
| right | Right arrow |
| red | Red button |
| green | Green button |
| yellow | Yellow button |
| blue | Blue button |
| 0-9 | Number buttons |
| play | Play |
| pause | Pause |
| stop | Stop |
| record | Record |
| fastforward | Fast forward |
| rewind | Rewind |
| boxoffice | Box Office button |
| sky | Sky button |

The following aliases are also accepted in `sendSequence` (they map to the same
commands as the buttons above, so no separate button state is created):
`dismiss` (= backup), `sidebar` (= interactive), `search` (= services).

## Integrating with Blockly

You can use the Blockly visual programming interface in ioBroker to create sequences of commands:

1. Create a new Blockly script
2. Use the "set state" block to set the `sendSequence` state
3. Add your comma-separated command sequence

## Integrating with JavaScript

Example to send a sequence of commands:

```javascript
// Press Guide, then right, then select
setState('sky-remote.0.sendSequence', 'tvguide,right,select');

// Turn on the TV and navigate to channel 101
setState('sky-remote.0.sendSequence', 'power,1,0,1');
```

## Messages for scripts and AI agents

The adapter answers the message `help` (`sendTo('sky-remote.0', 'help', {})`) with an English description of the
adapter and its states for AI agents (e.g. pi-agent) and script authors. The answer also lists all commands, each
with `write` showing whether it changes something. `help` is the only command: the Sky box is controlled through
the states above.

## Troubleshooting

- Ensure your Sky Q box is powered on and connected to your network
- Verify the IP address of your Sky Q box is correct
- Check that port 49160 is open and accessible
- Check the adapter logs for any connection errors

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->
### 1.0.8 (2026-12-24)
- (Alan Paris) Added error reporting via Sentry (can be switched off, see README)
- (Alan Paris) Updated @iobroker/adapter-core to 3.5.0, which is tested with js-controller 8
- (Alan Paris) Added the message "help": a description of the adapter and its states for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 1.0.7 (2026-11-09)
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
- (Alan Paris) Corrected admin and changelog translations that used the wrong sense of "box", translated the brand name Sky as "sky", or inverted the meaning of write-only
- (Alan Paris) README now states the minimum Node.js and js-controller versions

### 1.0.6 (2026-08-19)
- (Alan Paris) Button states are now write-only (`read: false`) as required for the `button` role; existing installations are migrated on start
- (Alan Paris) Fixed info.connection latching at a stale value after a failed or successful command; all writers now share one code path
- (Alan Paris) An unknown command name in sendSequence no longer marks a reachable box as offline
- (Alan Paris) Stopped writing states and dropped the in-flight connection check when the instance is unloaded
- (Alan Paris) Stopped shadowing the adapter base class `host` property, which misrouted js-controller crash notifications
- (Alan Paris) A command now fails with an error instead of hanging silently when the Sky box closes the connection mid-command
- (Alan Paris) Corrected the German, Dutch and Chinese admin translations of "Port", which used the harbour sense of the word

### 1.0.5 (2026-07-05)
- (Alan Paris) Reset own button states via setState instead of setForeignState
- (Alan Paris) Validate and clamp the port and connection-check-frequency config in code (not only in the admin UI)
- (Alan Paris) Add a default value to the sendSequence state and more descriptive button names
- (Alan Paris) Document the sendSequence command aliases and add a Sky product link to the README

### 1.0.4 (2026-07-04)
- (Alan Paris) Removed the abandoned `sky-remote` third-party dependency; the Sky Q / Sky+HD control protocol is now built in and modernized (node:net, Buffer.from, promise-based, no deprecated APIs)

## License

MIT License

Copyright (c) 2026 Alan Paris <alan.paris@scottish.rugby>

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