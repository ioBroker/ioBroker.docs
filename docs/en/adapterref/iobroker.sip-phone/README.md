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
- works without AI too: [ioBroker.smart-text2command](https://github.com/oweitman/ioBroker.smart-text2command) can
  take the commands of the caller instead ("Schalte die Lampe im Wohnzimmer ein"), in German and English;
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

| Tab            | Setting                                                               | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Connection     | Registrar                                                             | Address of the FRITZ!Box (an IP address is safer than `fritz.box`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|                | User name, Password                                                   | The IP phone of the FRITZ!Box; the password is stored encrypted                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                | SIP domain, Authentication name                                       | Only for an online SIP provider instead of the FRITZ!Box (see [below](#online-sip-providers)): the domain of the account, and the name for the authentication when the provider gives one; empty = user name                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                | Transport, Encrypt the audio (SRTP)                                   | UDP (default) or TLS: SIP and the login over an encrypted connection (see [below](#encryption-tls-and-srtp)). SRTP "On" encrypts the audio and refuses calls without it; "Off" still accepts SRTP when the caller offers it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                | Own SIP port                                                          | UDP port of the adapter, default 5062 (5060 is often taken)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                | RTP ports                                                             | UDP ports for the voice, one even port per call (default 40000–40019)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|                | Behind a router (NAT)                                                 | Automatic: the adapter registers with the address the FRITZ!Box sees. Needed when another router sits between ioBroker and the FRITZ!Box; no port forwarding is needed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                | Test connection                                                       | Shows the registration of the running instance                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Audio          | Codecs                                                                | G.711 A-law (PCMA) and µ-law (PCMU)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                | Send digits as                                                        | SIP INFO (what the FRITZ!Box uses) or RFC 2833 events; received digits are understood both ways                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                | Recognize key tones in the audio                                      | On (default): keys that a line sends only as tones in the voice are recognized too (some lines send the keys of a mobile phone this way). A key that also comes as SIP INFO or RTP event counts once                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|                | Speech output                                                         | **ioBroker.voice** (local, Piper; its voice), **ioBroker.sayit** (5.10 or newer; instance and one of its voices — Google, Amazon Polly, Yandex …, listed from the settings of sayit; voices with a key need it there, most of them are online services), **OpenRouter** (e.g. `heygen/heygen-voice-1-turbo`, the default, or `elevenlabs/eleven-flash-v2.5`) or **OpenAI or a compatible server** (`/v1/audio/speech`), with model and voice. The API key is stored encrypted in the adapter, or taken from the central credential store of admin 8, or from the system-wide AI settings of admin (System settings, tab AI) when they use the same provider. The button **Test speech output** speaks a short text with the values of the form and shows whether server and key work. Models and voices are offered from the provider. If the server or sayit fails, the ioBroker.voice instance speaks (setting Fallback speech output, or none). With a server the text of every spoken answer goes to that service |
|                | Path of ffmpeg                                                        | Only for MP3, OGG and similar files; empty = the ffmpeg that comes with the adapter ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)); speech and WAV need no ffmpeg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|                | Pause after answering, Pause before the confirmation                  | Milliseconds before the first words of an outgoing call (default 600) and between the key press and the confirmation of `ask` (default 0), so that the phone is at the ear                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                | Test call                                                             | Calls a number and speaks a text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Outgoing calls | Allowed numbers                                                       | One pattern per line, `*` = any digits (`**6*`, `0171*`). Empty = only internal numbers `**…`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|                | Contacts                                                              | Name, number, language and "Confirm before the agent" per person: `to` takes the name, the numbers are allowed, `call` with `agent: true` asks "1 to talk, 2 to decline" first when the box is ticked. **Active** switches a row off: the name is unknown then and the number needs the allow list; **Language** Automatic = the language of the system                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|                | Ring time, Longest call, Calls per hour                               | Limits                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Incoming calls | Rules                                                                 | Per caller number (pattern as in the allow list, `*` alone = every caller): **talk with the agent**, **leave to the other phones** (the adapter answers "not now", the other phones keep ringing) or **reject**; language and greeting of the conversation. The first matching row wins. **Active** switches a row off without deleting it; **Language** Automatic = the language of the contact, else of the system                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|                | Agent PIN                                                             | 4 to 12 digits the caller types on the keypad (end with `#` or wait 4 s, `*` starts again) before the agent answers or a script gets the call, because a caller number can be faked. Every rule asks for it unless its column **PIN** is off. Three tries per call; 5 wrong PINs of one number or 10 of all callers within an hour lock further PIN calls for that hour. Empty = no PIN (the log warns at start): the agent answers without it, a rule with a script and **PIN** refuses the call                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|                | Number without a rule                                                 | Leave to the other phones (default) or reject                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Conversation   | Conversation partner                                                  | **AI agent** (ioBroker.pi-agent, default) or **device commands without AI** (ioBroker.smart-text2command, German and English), see [below](#commands-without-ai-smart-text2command)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                | AI agent                                                              | The pi-agent instance; each caller number has its own conversation (`phone:<number>`, with the gender of the voice `phone:<number>-female`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                | Instructions for the agent                                            | Added to every phone conversation; empty = answer in short spoken sentences; the agent is always told not to read out object IDs or other technical names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                | Speech recognition, Fallback speech recognition                       | Each one of **ioBroker.voice** (local), **OpenRouter** (default model `openai/whisper-large-v3-turbo`, with the key of the tab Audio) or **OpenAI or a compatible server** (`/v1/audio/transcriptions`, e.g. speaches) with its own address, key and model. The fallback is used when the first does not answer or reports an error                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                | Pause that ends a phrase, Hang up after silence, Longest conversation | 700 ms, 20 s and 900 s by default (the longest call of the tab Outgoing calls applies only to calls the adapter makes)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                | Voices per language                                                   | The voice for each language of the answers (the agent answers in the language of the caller); with a server also a model per language, and the gender of the voice, so that the agent speaks about itself in the matching form (Russian “выключила” for a female voice). A Russian voice for ioBroker.voice is uploaded there as custom Piper voice (`custom:<name>`) A fallback voice of ioBroker.voice per language (e.g. an uploaded `custom:ru_RU-irina-medium`) speaks when the speech server fails. Its column **Speech recognition** chooses the speech recognition that understands this language best — e.g. ioBroker.voice with Canary for Russian and the Whisper server for German — with the instance, server or model set above; empty = the speech recognition above, the fallback above is used as well.                                                                                                                                                                                              |

**Emergency numbers (110, 112, 911 …) are never called**, whatever the allow list says.

## Commands (`sendTo`)

| Command       | Message                                                                                                                                                                                                                       | Answer                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `call`        | `{to, text?, file?, voice?, repeat?, ringSec?, startDelayMs?, wait?, agent?, confirm?, agentPin?, agentGreeting?}`                                                                                                            | `{ok, call, number, result, seconds, agent?}`; after 15 s `{ok, pending: true, call}` unless `wait: true` |
| `ask`         | `{to, text \| file, answers?, repeat?, timeoutSec?, ringSec?, startDelayMs?, confirmText?, confirmDelayMs?, speech?, language?, agent?, agentPin?, agentGreeting?}`; `to` may be a list                                       | `{answer, label, text?, number, call, attempts, agent?}` or `{error, reason: 'NO_ANSWER', attempts}`      |
| `say`         | `{text \| file, call?}`                                                                                                                                                                                                       | `{ok}` when spoken                                                                                        |
| `sendDtmf`    | `{digits, call?}`                                                                                                                                                                                                             | `{ok}`                                                                                                    |
| `route`       | `{call?, action: 'answer' \| 'play' \| 'digit' \| 'transfer' \| 'agent' \| 'voicemail' \| 'mailbox' \| 'end', text?, file?, stopOnDigit?, timeoutSec?, to?, ringSec?, pin?, callBack?, how?}` — for a call of `call.incoming` | `{ok}`; `digit`: `{ok, digit}`; `transfer`: `{ok, answered, result}`                                      |
| `hangup`      | `{call?}`                                                                                                                                                                                                                     | `{ok}`                                                                                                    |
| `getCalls`    | `{}`                                                                                                                                                                                                                          | `{calls: [...]}`                                                                                          |
| `getStatus`   | `{}`                                                                                                                                                                                                                          | `{registered, status, …}`                                                                                 |
| `getContacts` | `{}`                                                                                                                                                                                                                          | `{contacts: [{name, language?}]}` (without the numbers)                                                   |
| `help`        | `{}`                                                                                                                                                                                                                          | `{help, commands}`                                                                                        |

`result` is one of `answered`, `confirmed`, `busy`, `no-answer`, `rejected`, `cancelled`, `missed` (an incoming
caller hung up before), `failed`. Errors are
`{error, reason}` with `NOT_CONNECTED`, `NOT_ALLOWED`, `BAD_REQUEST`, `BUSY`, `NOT_FOUND`, `NO_ANSWER`. A
voicemail that takes the call counts as `answered` — use `ask` when a person must confirm.

`file` is an http(s) URL, `iobfile://<instance>/<path>`, a data URL or base64. Paths on the host are not accepted.

`ask` takes a `file` instead of the `text` as well; `confirmText` is always a text.

`startDelayMs` is the pause after the person answered, once per call and not before repeats; `confirmDelayMs` is the
pause between the key press and the confirmation of `ask` (a spoken answer is confirmed at once). Both are in
milliseconds, 0 to 10000, and replace the settings of the tab Audio for this call. The pause does not count for
`timeoutSec`, and a key pressed during the first pause is accepted.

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

### Commands without AI: smart-text2command

With **Conversation partner** = "Device commands without AI" the phrases of the caller go to
[ioBroker.smart-text2command](https://github.com/oweitman/ioBroker.smart-text2command) (0.0.17 or newer) instead of
pi-agent. It runs locally and needs no language model; speech recognition and speech output are still needed.

1. Install it and wait until its state `info.modelStatus` is `ready`.
2. Release the devices and their actions in its tab **Devices**, and try the sentences in its **Test lab**.
3. Choose it in the tab **Conversation** of sip-phone.

- It switches, sets and reads the released devices: "Schalte die Lampe im Wohnzimmer ein", "Wie warm ist es im
  Schlafzimmer?". It holds no conversation, and it does not know the message of an alarm call.
- When it asks back ("Welchen Raum meinst du?"), a short answer is enough. "Nein" or "Abbrechen" ends the question.
- It understands German and English only. In a call in another language the phone says so and hangs up.
- The agent PIN, the rules and `agent` of `call` and `ask` work the same way. Whoever gets through may use every
  action released there: keep the PIN on.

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

## Answering machine

A rule with the action **Answering machine** (or "Number without a rule" = answering machine) lets the call ring for
the time of the tab **Answering machine** (default 20 s). If another phone answers first, the FRITZ!Box cancels the
call here and nothing happens. Otherwise the adapter answers:

- **Greeting, beep and recording** (default): the greeting is spoken with the voice of the tab Audio (own text, the
  greeting of the rule, or the built-in one), or played from an audio file (`0_userdata.0/greeting.mp3` or a URL). The
  message ends when the caller hangs up, presses `#`, is silent for 8 s, or after 120 s.
- **AI agent takes the message**: a pi-agent asks for the name, the concern and a number to call back, says goodbye
  and hangs up (`[[HANGUP]]` at the end of its answer). Afterwards it writes a short summary. Strangers talk to this
  agent without a PIN, so it needs a **second pi-agent instance without any write permissions**; without one the
  message is recorded as above, the agent of the household is never used. It is told to look nothing up and to tell
  nothing about the household, but it can still read states. The built-in greeting says that an AI answers and that
  the call is recorded: say so in your own greeting too.

While the call only rings, the line stays free for calls of the adapter: an alarm goes out at once and the ringing
call is left to the other phones.

Every message is kept as WAV file of the instance (`sip-phone.0/voicemail/<date>_<time>_<number>.wav`, Files in
admin), turned into text with the speech recognition of the tab Conversation, listed in `voicemail.messages` and,
when set, sent to Telegram with the text and the recording (MP3). Older messages beyond "Keep messages" (default 50)
are deleted with their files. A caller who says nothing leaves no message.

**Listening by phone:** call the adapter from a number whose rule has the action **Talk with the agent** (above a `*` rule
of the answering machine: the first matching rule wins). After the PIN the greeting says how many new messages there are;
key **3** plays them at any time during the conversation, oldest first, with caller, date and time; key **9** skips the
rest of the greeting and leads straight to the agent (speaking after the greeting works without a key, too).

| Key | During or after a message | At the end            |
| --- | ------------------------- | --------------------- |
| `1` | repeat                    | play the old messages |
| `2` | next message              |                       |
| `5` | delete                    |                       |
| `9` | back to the agent         | back to the agent     |

A message played to its end or skipped with `2` counts as heard; after hanging up in the middle it stays new. Without a
key at the end the phone says goodbye. The messages are never played without the agent PIN, also when the rule itself
asks for none; without an agent PIN in the settings key 3 is not offered.

## Blockly

The blocks of the phone have their own category **Phone** in the Blockly editor (scripts made with the older blocks
from the category SendTo keep working):

- **call** — number or contact, text, how often it is spoken. Blocks under "when done" run after the end of the call.
- **call and ask for a key** — numbers or contacts one after the other (separated by commas), text, answers like
  `1=confirmed, 2=later`, how often the text is spoken, how long to wait for a key, also a spoken answer. Blocks under
  "when done" run with the result.
- **send keys** and **hang up** for the running call.
- **call result** — inside "when done": the pressed key, its answer, the result (`answered`, `busy` …), number,
  duration, heard text, attempts, or the error and its reason (`NO_ANSWER` when nobody confirmed).

### Voice menus: incoming calls routed by a script

A rule of the incoming calls with the action **A script decides (Blockly)** hands the call to the scripts: it rings,
the state `call.incoming` names it (`{id, number, name, time, script, adapter}`), and a script decides with the
command `route`. When no script takes it within 3 s, the default action of the settings applies, so no call is lost
while the scripts are stopped. A connected call without commands for 60 s is hung up.

The column **Script** of the rule chooses the script that gets the call (object browser, folder `script.js`): only the
trigger of that script reacts, so the settings show which script answers which callers, and several scripts can use
the same instance for different callers. When the chosen script is deleted or stopped, a warning is logged and the
default action applies at once. Without a script, every script with the trigger of the instance reacts.

The column **PIN** of the rule (on by default) protects the whole menu: when the script answers, the caller first types the
agent PIN, and the first block goes on only after it. A wrong PIN ends the call; the agent and the answering machine do
not ask again in the same call. Taking a message (**answering machine**) as the first block and ending the call need no
PIN. For a menu that everybody may use, switch it off — then ask for the PIN in the blocks **hand over to the agent**
and **listen to the answering machine**.

The blocks of the part "Incoming calls" of the category Phone:

- **when a call comes in at** — the trigger, with the instance.
- **answer the call**, **say** a text or a file, **key pressed, wait at most … s** (the key, or an empty text).
  Each message is followed by a short pause (0.8 s). A key pressed during a message ends it, and the remaining
  messages of the menu are skipped until the next **key pressed** reads the key (switch off "a key interrupts" to say a
  message in any case). Write numbers as words ("press two"): a text to speech engine reads "the 3." as "the third".
- **put through to** — the phone calls the number (it must be in the allow list or the contacts), the caller hears the ringing
  tone, and when it is answered both calls are joined until one side hangs up. True when it was answered. Such a call
  counts for the calls per hour of the settings.
- **hand over to the agent** (with or without the PIN), **answering machine** with an own greeting. With the PIN
  the call is refused while no agent PIN is set on the tab Incoming calls.
- **listen to the answering machine** (with or without the PIN): the new messages with caller and time, 1 repeats,
  2 the next one, 3 calls the caller back, 5 deletes, at the end 1 for the old messages; the star key goes back to the
  script, which goes on after the block. With the PIN nothing is played while no agent PIN is set (the command answers
  `NO_PIN`).
- **Call back** (key 3) puts the caller through to the number of the message, like **put through to**; when that side
  hangs up, the messages go on. It calls the allowed numbers and the contacts, **all numbers** (never emergency
  numbers) only together with the PIN, or **off**.
- **end the call**: hang up, reject, busy, or leave to the other phones.
- **caller** — number or name.

Menus are functions of Blockly: a submenu returns to the main menu when its function ends, so "press 1 for the main
menu" needs no extra blocks. Example of a main menu as a function that repeats until the caller hangs up:

```
when a call comes in at sip-phone.0
    answer the call
    say "Welcome"
    call main menu
    end the call: hang up

to main menu
    repeat while true
        say "For the time press 1, for the weather 2, to hang up the star key"
        set key to (key pressed, wait at most 10 s)
        if key = 1:  say "It is " + time
        else if key = 2:  call weather menu        ← returns here at its end
        else:  break out of the loop
```

A complete menu in Blockly (German, by ipod86): the trigger, the main menu, and the submenus for the weather, the
house and the answering machine:

![Voice menu in Blockly: main menu with submenus for weather, house and answering machine](docs/img/blockly-voice-menu.jpg)

The script that Blockly makes of it, to copy: [docs/examples/voice-menu.js](https://github.com/sadam6752-tech/ioBroker.sip-phone/blob/main/docs/examples/voice-menu.js).

#### Example: voice menu as a JavaScript script

A shorter menu, written by hand with `sendTo` and the command `route`. Create the script, then choose it in the column
**Script** of a rule with the action **A script decides (Blockly)**; this rule must stand above a rule `*`. Adapt the
numbers and the states.

```js
const PHONE = 'sip-phone.0';

// one step of the call; the answer has `error` when the caller hung up or did not pass the PIN
const route = msg => new Promise(resolve => sendTo(PHONE, 'route', msg, { timeout: 3600000 }, resolve));

on({ id: `${PHONE}.call.incoming`, change: 'any', ack: true }, async obj => {
    const incoming = JSON.parse(obj.state.val || '{}');
    // empty, or a call for another script
    if (!incoming.id || (incoming.script && incoming.script !== scriptName)) {
        return;
    }
    const call = incoming.id;
    const say = text => route({ call, action: 'play', language: 'en', text });

    // asks for the PIN first when it is on in the rule
    if ((await route({ call, action: 'answer' })).error) {
        return;
    }
    await say('Welcome to ioBroker.');

    for (let round = 0; round < 5; round++) {
        await say('For the time press one. For the temperature outside press two.');
        await say('To be put through press three. For the assistant press nine. To hang up press the star key.');
        const { digit, error } = await route({ call, action: 'digit', timeoutSec: 10 });
        if (error) {
            return; // the caller hung up
        }
        if (digit === '1') {
            await say(`It is ${formatDate(new Date(), 'hh:mm')}.`);
        } else if (digit === '2') {
            const state = await getStateAsync('0_userdata.0.outside.temperature');
            await say(`It is ${Math.round(state.val)} degrees outside.`);
        } else if (digit === '3') {
            // the number must be in the allow list or the contacts
            const { answered } = await route({ call, action: 'transfer', to: '**611', ringSec: 20 });
            if (answered) {
                return; // both calls end together
            }
            await say('Nobody answered.');
        } else if (digit === '9') {
            await route({ call, action: 'agent' }); // asks for the PIN, unless it was typed in this call already
            return;
        } else if (digit === '*') {
            break;
        }
    }
    await say('Goodbye.');
    await route({ call, action: 'end' });
});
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
| `call.incoming`                                                                         | A call handed to the scripts (rule action "A script decides"), JSON                     |
| `call.heard`, `call.answer`                                                             | In a conversation: the last words of the caller and the last answer of the agent        |
| `call.dial` (writable)                                                                  | Write a number to call it; a text written to `call.say` shortly before is spoken        |
| `call.say`, `call.play` (writable)                                                      | Text or audio URL: spoken into the running call, or remembered for the next `call.dial` |
| `call.sendDtmf` (writable)                                                              | Digits to send                                                                          |
| `call.hangup` (writable)                                                                | Ends the call                                                                           |
| `history.lastCalls`                                                                     | The last 20 calls as JSON                                                               |
| `voicemail.messages`                                                                    | Messages of the answering machine as JSON, newest first: time, number, text, file …     |
| `voicemail.last`, `voicemail.unread`                                                    | Notice and text of the last message, number of new messages                             |
| `voicemail.markRead` (button), `voicemail.delete` (writable)                            | Marks all messages as heard; deletes one message (its `id`) or `all`                    |

## Network

The adapter uses one UDP port for SIP (default 5062) and one UDP port per call from the RTP range. Behind a second
router (e.g. a UniFi gateway in front of the FRITZ!Box) it works without port forwarding: it registers with the
address the FRITZ!Box sees, keeps that mapping open every 15 seconds and sends voice first. SIP from any address
other than the registrar is ignored.

## Online SIP providers

Instead of the FRITZ!Box the adapter can register directly at an online SIP provider: enter the **SIP domain** of the
account. The registrar may then stay empty: the servers are found through DNS SRV (`_sip._udp.<domain>`), and SIP from
each of them is accepted, as well as from the servers of the SIP domain when a registrar (proxy) is entered. The
route set of the provider (Record-Route) is kept for ACK, BYE and INFO. The shortest registration time the provider asks for (423 Interval Too Brief) is used.
When the registration fails, the servers are looked up again, so a new address of the provider is found without a
restart. At the start and the stop only this phone signs off; the other devices of the account stay registered.

| Provider                    | Registrar       | SIP domain         | User name               | Password                            |
| --------------------------- | --------------- | ------------------ | ----------------------- | ----------------------------------- |
| Deutsche Telekom (own line) | empty           | `tel.t-online.de`  | the number, `+49…`      | empty: the line itself is the login |
| Linphone (free, SIP only)   | empty           | `sip.linphone.org` | the name of the account | the password of the account         |
| dus.net                     | `proxy.dus.net` | `dus.net`          | the account, `000…`     | the password of the account         |

With the Telekom the adapter registers in addition to the FRITZ!Box, and incoming
calls may be offered to both. Let the rule for unknown numbers stay at "leave to the other phones", so that the FRITZ!Box keeps
ringing. The Telekom may offer one call to the same account more than once (one INVITE per registration, e.g. after
a restart while an older registration is still valid): the adapter takes the first one and refuses the others with 482,
so that the call is not ended as "accepted elsewhere". Keys are taken on the payload type of either side's SDP.

## Encryption (TLS and SRTP)

With the transport **TLS** the adapter keeps one encrypted connection to the server (SIP over TLS, port 5061): the
login, the numbers and the call setup are encrypted, and the certificate of the server is checked. The server is found
through DNS SRV (`_sips._tcp.<domain>`) or entered as the registrar. **SRTP** encrypts the audio (AES-128 counter mode,
HMAC-SHA1, keys in the SDP as in RFC 4568); use it only together with TLS, otherwise its keys travel readable.

| Provider | Registrar        | Port | Transport | SRTP |
| -------- | ---------------- | ---- | --------- | ---- |
| dus.net  | `secure.dus.net` | 5061 | TLS       | On   |

The FRITZ!Box speaks only UDP to its IP phones: leave it at UDP without SRTP.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.2 (2026-12-26)

- (@Brainbug01) Keys of a mobile phone that arrive only as tones in the voice are recognized, e.g. for a PIN; can be switched off on the tab Audio

### 0.2.1 (2026-12-26)

- (@sadam6752-tech) Voice menus: the column PIN of a rule with a script is no longer ignored, the PIN is asked before the menu; for a menu that everybody may use, switch it off in the rule
- (@ipod86, @sadam6752-tech) README: a complete voice menu in Blockly and as a script

### 0.2.0 (2026-12-26)

- (@ipod86) Online SIP providers: SIP domain and authentication name, servers from DNS SRV, registration time of the provider; Record-Route; a call offered twice to the same account and keys of the Telekom; tested with the Telekom, Linphone and dus.net
- (@ipod86) Encryption: SIP over TLS and the audio over SRTP; tested with dus.net
- (@ipod86) Voice menus: incoming calls routed by a script, putting through, listening to the answering machine; own Blockly category Phone; a call rings at least 1 s before a script answers it (Telekom)
- (@sadam6752-tech) Rules for incoming calls and contacts can be switched off with a checkbox, the language is chosen from a list

### 0.1.9 (2026-12-24)

- (@ipod86) Answering machine: answers after a ring time, greeting or AI agent, recording with text, list in states, notice to Telegram
- (@sadam6752-tech) Answering machine: listen to the messages by phone with key 3 after the PIN

### 0.1.8 (2026-12-23)

- (@sadam6752-tech) Phone conversations without AI: commands for devices through ioBroker.smart-text2command (German and English)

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