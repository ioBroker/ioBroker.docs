![Logo](admin/sip-phone.png)

# ioBroker.sip-phone

[![NPM version](https://img.shields.io/npm/v/iobroker.sip-phone.svg)](https://www.npmjs.com/package/iobroker.sip-phone)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sip-phone.svg)](https://www.npmjs.com/package/iobroker.sip-phone)
[![License](https://img.shields.io/github/license/sadam6752-tech/ioBroker.sip-phone.svg)](LICENSE)

[![NPM](https://nodei.co/npm/iobroker.sip-phone.png?downloads=true)](https://nodei.co/npm/iobroker.sip-phone/)

![Test and Release](https://github.com/sadam6752-tech/ioBroker.sip-phone/workflows/Test%20and%20Release/badge.svg)

## SIP phone adapter for ioBroker

A lightweight telephone for ioBroker — no Asterisk, no Docker, nothing to install on the system (ffmpeg comes with
the adapter). The adapter registers as an
IP phone at an [AVM FRITZ!Box](https://fritz.com/) (or any SIP registrar that speaks UDP and Digest
authentication) and:

- calls a number and speaks a text (text to speech of [ioBroker.voice](https://github.com/ioBroker/ioBroker.voice))
  or plays an audio file;
- asks for a confirmation digit ("water in the cellar, press 1") and calls the next number of a list when nobody
  confirms — a voice alarm with escalation;
- accepts a spoken answer as well ("ja" instead of pressing 1);
- takes incoming calls by rules per caller number: the caller talks with the AI agent
  [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) ("How warm is it in the living room?"), or
  the call is left to the other phones;
- sends digits into a call (e.g. to open a door at an intercom);
- describes itself to AI agents (`help`) and takes part in the shared `phone.*` commands of ioBroker.assistant.

## Setup in the FRITZ!Box

1. **Telephony › Telephone Devices › Set Up New Device › Telephone › LAN/WLAN (IP phone)**.
2. Give it a name (e.g. "ioBroker"), a user name and a password.
3. Choose the outgoing number. For incoming calls choose the numbers it should ring for; an internal phone reaches
   it at its internal number (shown in the list of telephone devices, e.g. `**621`).
4. Recommended: set a **call barring** for paid and foreign numbers for this device.
5. Keep "Allow login from the Internet" switched **off**.

## Settings

| Tab            | Setting                                                               | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------- | --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Connection     | Registrar                                                             | Address of the FRITZ!Box (an IP address is safer than `fritz.box`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                | User name, Password                                                   | The IP phone of the FRITZ!Box; the password is stored encrypted                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                | Own SIP port                                                          | UDP port of the adapter, default 5062 (5060 is often taken)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|                | RTP ports                                                             | UDP ports for the voice, one even port per call (default 40000–40019)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|                | Behind a router (NAT)                                                 | Automatic: the adapter registers with the address the FRITZ!Box sees. Needed when another router sits between ioBroker and the FRITZ!Box; no port forwarding is needed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                | Test connection                                                       | Shows the registration of the running instance                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Audio          | Codecs                                                                | G.711 A-law (PCMA) and µ-law (PCMU)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                | Send digits as                                                        | SIP INFO (what the FRITZ!Box uses) or RFC 2833 events; received digits are understood both ways                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                | Speech output                                                         | **ioBroker.voice** (local, Piper; its voice), **OpenRouter** (e.g. `heygen/heygen-voice-1-turbo`, the default, or `elevenlabs/eleven-flash-v2.5`) or **OpenAI or a compatible server** (`/v1/audio/speech`), with model and voice. The API key is stored encrypted in the adapter, or taken from the central credential store of admin 8, or from the system-wide AI settings of admin (System settings, tab AI) when they use the same provider. The button **Test speech output** speaks a short text with the values of the form and shows whether server and key work. Models and voices are offered from the provider. If the server fails, the ioBroker.voice instance speaks (setting Fallback speech output, or none). With a server the text of every spoken answer goes to that service                        |
|                | Path of ffmpeg                                                        | Only for MP3, OGG and similar files; empty = the ffmpeg that comes with the adapter ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)); speech and WAV need no ffmpeg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                | Test call                                                             | Calls a number and speaks a text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Outgoing calls | Allowed numbers                                                       | One pattern per line, `*` = any digits (`**6*`, `0171*`). Empty = only internal numbers `**…`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                | Contacts                                                              | Name, number, language and "Confirm before the agent" per person: `to` takes the name, the numbers are allowed, `call` with `agent: true` asks "1 to talk, 2 to decline" first when the box is ticked                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|                | Ring time, Longest call, Calls per hour                               | Limits                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Incoming calls | Rules                                                                 | Per caller number (pattern as in the allow list, `*` alone = every caller): **talk with the agent**, **leave to the other phones** (the adapter answers "not now", the other phones keep ringing) or **reject**; language and greeting of the conversation. The first matching row wins                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|                | Agent PIN                                                             | 4 to 12 digits the caller types on the keypad (end with `#` or wait 4 s, `*` starts again) before the agent answers, because a caller number can be faked. Every rule asks for it unless its column **PIN** is off. Three tries per call; 5 wrong PINs of one number or 10 of all callers within an hour lock further PIN calls for that hour. Empty = no PIN (the log warns at start)                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                | Number without a rule                                                 | Leave to the other phones (default) or reject                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Conversation   | AI agent                                                              | The pi-agent instance; each caller number has its own conversation (`phone:<number>`, with the gender of the voice `phone:<number>-female`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|                | Instructions for the agent                                            | Added to every phone conversation; empty = answer in short spoken sentences; the agent is always told not to read out object IDs or other technical names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                | Speech recognition, Fallback speech recognition                       | Each one of **ioBroker.voice** (local), **OpenRouter** (default model `openai/whisper-large-v3-turbo`, with the key of the tab Audio) or **OpenAI or a compatible server** (`/v1/audio/transcriptions`, e.g. speaches) with its own address, key and model. The fallback is used when the first does not answer or reports an error                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                | Pause that ends a phrase, Hang up after silence, Longest conversation | 700 ms, 20 s and 900 s by default (the longest call of the tab Outgoing calls applies only to calls the adapter makes)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                | Voices per language                                                   | The voice for each language of the answers (the agent answers in the language of the caller); with a server also a model per language, and the gender of the voice, so that the agent speaks about itself in the matching form (Russian “выключила” for a female voice). A Russian voice for ioBroker.voice is uploaded there as custom Piper voice (`custom:<name>`) A fallback voice of ioBroker.voice per language (e.g. an uploaded `custom:ru_RU-irina-medium`) speaks when the speech server fails. Its column **Speech recognition** chooses the speech recognition that understands this language best — e.g. ioBroker.voice with Canary for Russian and the Whisper server for German — with the instance, server or model set above; empty = the speech recognition above, the fallback above is used as well. |

**Emergency numbers (110, 112, 911 …) are never called**, whatever the allow list says.

## Commands (`sendTo`)

| Command       | Message                                                                                                                               | Answer                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `call`        | `{to, text?, file?, voice?, repeat?, ringSec?, wait?, agent?, confirm?, agentPin?, agentGreeting?}`                                   | `{ok, call, number, result, seconds, agent?}`; after 15 s `{ok, pending: true, call}` unless `wait: true` |
| `ask`         | `{to, text, answers?, repeat?, timeoutSec?, confirmText?, speech?, language?, agent?, agentPin?, agentGreeting?}`; `to` may be a list | `{answer, label, text?, number, call, attempts, agent?}` or `{error, reason: 'NO_ANSWER', attempts}`      |
| `say`         | `{text \| file, call?}`                                                                                                               | `{ok}` when spoken                                                                                        |
| `sendDtmf`    | `{digits, call?}`                                                                                                                     | `{ok}`                                                                                                    |
| `hangup`      | `{call?}`                                                                                                                             | `{ok}`                                                                                                    |
| `getCalls`    | `{}`                                                                                                                                  | `{calls: [...]}`                                                                                          |
| `getStatus`   | `{}`                                                                                                                                  | `{registered, status, …}`                                                                                 |
| `getContacts` | `{}`                                                                                                                                  | `{contacts: [{name, language?}]}` (without the numbers)                                                   |
| `help`        | `{}`                                                                                                                                  | `{help, commands}`                                                                                        |

`result` is one of `answered`, `confirmed`, `busy`, `no-answer`, `rejected`, `cancelled`, `missed` (an incoming
caller hung up before), `failed`. Errors are
`{error, reason}` with `NOT_CONNECTED`, `NOT_ALLOWED`, `BAD_REQUEST`, `BUSY`, `NOT_FOUND`, `NO_ANSWER`. A
voicemail that takes the call counts as `answered` — use `ask` when a person must confirm.

`file` is an http(s) URL, `iobfile://<instance>/<path>`, a data URL or base64. Paths on the host are not accepted.

With `speech: true`, `ask` also listens in the pauses of the message and accepts a spoken answer in `language`: the
words of a label (`answers: {1: 'ja', 2: 'nein'}` and the person says "ja, bitte" → `answer: '1'`), or yes/no for
labels that mean yes or no in another language. Without `answers` a spoken yes confirms with `answer: 'yes'`. `text`
is what the speech recognition heard.

With `agent: '9'` the key 9 does not end the call: the person talks to the AI agent about the message (see the
conversation below). The agent PIN is asked first (`agentPin: false` skips it — someone else may have taken the
call), then the greeting (`agentGreeting` or the built-in one). The agent knows the message the person was called
with. `ask` answers right away with `{answer: '9', label: 'agent', agent: true, …}`; the result of the call follows
in `call.result` when the conversation ends, which may last up to the longest conversation time.

### Calls to talk with the agent, contacts

The table **Contacts** (tab Outgoing calls) gives people a name: `to: 'Alex'` instead of the number (exact name first,
then a part of it; `NOT_FOUND` / `AMBIGUOUS` with `candidates`). Their numbers may be called even without a line in the
allow list, emergency numbers never. The language of the row is the language of the calls to this person.

`call` with `agent: true` calls someone to talk with the AI agent — "call me", or a daily report as a job of pi-agent
("call Alex at 18:00 and give a report of the system"):

- **Confirm before the agent** (checkbox of the contact, `confirm` in the message, default on): the person hears the
  text, then "press 1 to talk to the assistant, or 2 to decline the call". 1 starts the conversation, 2 says goodbye
  and hangs up at once; the answer is the one of `ask` (`{answer: '1', agent: true}`, `{answer: '2', label:
'declined'}` or `NO_ANSWER`).
- Without it the conversation starts right after the text (`{ok, agent: true, …}`).
- The agent PIN is asked first (`agentPin: false` skips it in a script; sent by the AI agent itself it is ignored
  with a warning — the agent cannot switch off the PIN); the agent knows the text and the name of the contact.
- A known person is greeted by name and the time of day ("Good evening, Alex, this is ioBroker."), the agent greets
  with the name ("Alex, what can I do for you?") and addresses the person by name now and then. A caller whose
  number is in the contacts is known by name too — after the PIN, the number alone can be faked.

```js
sendTo('sip-phone.0', 'call', {
    to: 'Alex',
    agent: true,
    text: 'Good evening, here is the daily report of ioBroker.',
});
```

## Conversation with the AI agent

A caller of an agent rule hears a greeting and talks: the adapter waits for a pause, turns the phrase into text,
asks pi-agent (`sendTo('pi-agent.0', 'ask', {text, conversation: 'phone:<number>', language, instructions})`) and
speaks the answer. While the agent works, a soft double tone every 2 seconds tells the caller the line is still
there. The phone does not listen while it speaks, so its own voice is never taken for the caller — wait until the
answer has been spoken.

- "Tschüss", "auf Wiederhören", "bye", "пока" … or 20 seconds of silence end the call.
- When the agent asks for a confirmation (pi-agent: "Confirmation by text in sendTo conversations"), say "ja"/"nein"
  or press 1 (yes) or 2 (no).
- What the agent may do follows the write permissions of pi-agent for this adapter's conversations — keep them as
  strict as for a messenger, the caller is identified only by the number the FRITZ!Box shows.
- A second call during a conversation gets "busy".

### Example: water alarm with confirmation

```js
on({ id: 'zigbee.0.cellar_leak.detected', val: true, change: 'ne' }, async () => {
    const r = await sendToAsync(
        'sip-phone.0',
        'ask',
        {
            to: ['0171…', '**610'], // one after another until someone confirms
            text: 'Attention! Water alarm in the cellar. Press 1 to confirm the alarm, or 9 for the assistant.',
            answers: { 1: 'confirmed', 9: 'agent' },
            agent: '9', // 9: talk to pi-agent about the alarm (after the agent PIN)
            language: 'en',
            repeat: 3,
            timeoutSec: 45,
        },
        { timeout: 5 * 60_000 },
    );
    if (r.error) {
        sendTo('telegram.0', 'send', { text: `Water alarm: nobody reached (${r.reason})` });
    }
});
```

### Example: just say something

```js
sendTo('sip-phone.0', 'call', { to: '**9', text: 'Dinner is ready!' }); // **9 rings all phones
```

## States

| State                                                                                   | Meaning                                                                                 |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `info.connection`                                                                       | `true` while registered                                                                 |
| `info.status`, `info.lastError`                                                         | Registration status and last error                                                      |
| `call.state`                                                                            | `idle`, `dialing`, `ringing`, `connected`, `ended`                                      |
| `call.direction`                                                                        | `out` or `in`                                                                           |
| `call.number`, `call.name`, `call.id`, `call.startedAt`, `call.duration`, `call.result` | The current or last call                                                                |
| `call.dtmf`                                                                             | Digits received in the current call                                                     |
| `call.heard`, `call.answer`                                                             | In a conversation: the last words of the caller and the last answer of the agent        |
| `call.dial` (writable)                                                                  | Write a number to call it; a text written to `call.say` shortly before is spoken        |
| `call.say`, `call.play` (writable)                                                      | Text or audio URL: spoken into the running call, or remembered for the next `call.dial` |
| `call.sendDtmf` (writable)                                                              | Digits to send                                                                          |
| `call.hangup` (writable)                                                                | Ends the call                                                                           |
| `history.lastCalls`                                                                     | The last 20 calls as JSON                                                               |

## Network

The adapter uses one UDP port for SIP (default 5062) and one UDP port per call from the RTP range. Behind a second
router (e.g. a UniFi gateway in front of the FRITZ!Box) it works without port forwarding: it registers with the
address the FRITZ!Box sees, keeps that mapping open every 15 seconds and sends voice first. SIP from any address
other than the registrar is ignored.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.1.5 (2026-12-19)

- (@sadam6752-tech) Speech recognition per language in the table "Voices per language": e.g. Canary of ioBroker.voice for Russian, Whisper for German; the language of the call chooses

### 0.1.4 (2026-12-16)

- (@sadam6752-tech) The digits of the agent PIN stay out of `call.dtmf` also right before the prompt and after the last try
- (@sadam6752-tech) Every audio source is limited to 20 MB: also `iobfile://`, data URL and base64; a download stops at the limit
- (@sadam6752-tech) Needs admin 8 (the central credential store of the settings)
- (@sadam6752-tech) README and the help for AI agents in English only

### 0.1.3 (2026-12-15)

- (@sadam6752-tech) The digits of the agent PIN (wrong tries too) no longer appear in `call.dtmf`
- (@sadam6752-tech) Connection type `cloud`: speech output and recognition can use OpenRouter or OpenAI (optional)
- (@sadam6752-tech) A second call can no longer start while the speech of the first one is made
- (@sadam6752-tech) A failed start (registrar name not found, no route at boot, port in use) is tried again every minute
- (@sadam6752-tech) Stop time 4 s, so hang-up and de-registration finish; `info.connection` is set to false on stop
- (@sadam6752-tech) The speech test of the settings answers only admin and sends a stored key only to the saved server address
- (@sadam6752-tech) README examples in English

### 0.1.2 (2026-12-13)

- (@sadam6752-tech) The last labels that were still in English are translated
- (@sadam6752-tech) Background tasks (hang up, registration retry) log their errors

### 0.1.1 (2026-12-12)

- (@sadam6752-tech) `ask` can hand the call over to the AI agent: with `agent: '9'` the key 9 starts a conversation about the message (after the agent PIN)
- (@sadam6752-tech) `call` with `agent: true` calls someone to talk with the agent, with "1 to talk, 2 to decline" first or at once
- (@sadam6752-tech) Contacts: people are called by name (`to: 'Alex'`), their numbers are allowed; new command `getContacts`
- (@sadam6752-tech) The agent greets and addresses a person of the contacts by name, also in incoming calls

Older changes: CHANGELOG_OLD.md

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