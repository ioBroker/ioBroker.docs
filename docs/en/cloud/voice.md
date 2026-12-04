---
title: Voice assistant
lastChanged: 04.12.2026
translatedFrom: de
translatedWarning: If you want to edit this document please delete "translatedFrom" field, elsewise this document will be translated automatically again
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/en/cloud/voice.md
hash: AsvzF43zO6zFCChVPNKHlKA9In/4Jjn2mgF75wmYLiY=
---
# Voice assistant with ioBroker

"ioBroker, turn off the living room light." With the adapter
[assistant](/adapters/assistant) (Smart Assistant), ioBroker becomes its own
voice assistant, with ready-made speakers, with the browser, and, if you wish,
entirely without a cloud. Unlike [Alexa](/docs/cloud/alexasmart.md), processing runs on
your own installation.

Three parts work together:

- **assistant** is the brain. It understands the request, switches devices
  and formulates the answer. Requests come in by voice, from the chat, from
  Telegram or from a script.
- A **satellite** is the device with microphone and speaker in the room. It
  recognizes the wake word, records the question and plays back the answer.
- **[voice](/adapters/voice)** is optional. It recognizes speech locally on the
  ioBroker host and provides the microphone for the browser.

!> This page describes assistant **1.16**. As long as the `stable` still shows an
older version, change the repository to `latest` in the
[system settings](/docs/admin/settings.md).

## What the assistant can do

- **Switching and querying devices**: "Turn on the kitchen light",
  "Set the bedroom shutter to 30 percent", "How warm is it in the
  child's room?". Multiple commands in one sentence also work.
- **Timers, alarms, time and weather** are answered immediately, without a language model.
- **Open questions** go to a language model, which itself reads the matching
  states, for example photovoltaics, the home battery and the weather.
- **Conversations**: follow-up questions such as "and in the kitchen too" work. In
  dialog mode, the satellite keeps listening after each answer.
- **Becoming active on its own**: announcements on individual or all
  speakers, notices such as "The fryer has been on for five hours", and a
  do-not-disturb mode.
- **Music and media**: internet radio on the satellite, Spotify Connect via
  the spotify-premium adapter.
- **Multilingual**: the assistant answers in the language of the question, with
  its own voice for each language.

## How a request flows

The first tab of the instance settings, **Flow**, shows the path of a
request. Each stage answers what it understands, and the rest moves on:

1. **Speech recognition**: the recording is turned into text, locally or in the cloud.
2. **Local rules**: device commands, timers, alarms, time, weather and your own
   routines such as "Good night". This stage needs no internet and answers in a fraction of a second.
3. **Cloud language model**: whatever the rules don't understand goes to the
   language model. It can find devices, read values and switch them.
4. **Local language model**: steps in when the cloud fails, or handles general
   questions entirely without the cloud.
5. **Speech output**: the answer is read aloud, locally or with a
   cloud voice.

<img src="media/sprachassistent_ablauf.webp" width="900" alt="Der Reiter Ablauf zeigt die Stufen einer Anfrage" />

This is why everyday commands stay fast: "Light on" never reaches the
language model at all.

## Hardware for voice

|            | Voice Preview Edition             | ThirdReality Voice                  | Browser                  | Raspberry Pi                |
| ---------- | --------------------------------- | ----------------------------------- | ------------------------ | --------------------------- |
| What       | Speakers from Nabu Casa, ESPHome  | Speakers from ThirdReality, ESPHome | Tablet, smartphone or PC | Pi with USB speakerphone    |
| Price      | just under 60 €                   | around 80 €                         | already available        | Pi plus speakerphone        |
| Expense    | small amount                      | small amount                        | low, HTTPS required      | medium                      |
| Microphone | very good, with echo cancellation | good                                | depends on the device    | depends on the speakerphone |
| Sound      | simple, with jack output          | good for music                      | depends on the device    | depends on the speaker      |

- The two **ESPHome speakers** don't need Home Assistant. assistant
  speaks the same protocol and connects directly to the device; nothing needs to be flashed.
- In the **browser**, a tablet, smartphone or PC becomes a satellite via the
  _Wake word microphone_ widget of the voice adapter for vis-2.
- On the **Raspberry Pi**, the satellite `@iobroker/assistant-satellite` runs
  either as the assistant-satellite adapter or without ioBroker via
  `npx @iobroker/assistant-satellite`.

!> Browsers only grant microphone access on HTTPS pages or under `localhost`.
So for the widget on a smartphone or a wall tablet, the web adapter must
run on HTTPS. This also applies to the microphone button in the admin.

## Furnish

### 1. Install and choose the AI

Install the **assistant** adapter in the admin. In the **AI** tab, choose the
language model. The easiest option is **System-wide AI settings (admin)**: then the
assistant takes the provider, model and key from the AI tab of the
[system settings](/docs/admin/settings.md). Alternatively you can choose
OpenAI, Anthropic (Claude), Google Gemini, DeepSeek, OpenRouter, an
OpenAI-compatible server such as Ollama or LM Studio, the pi-agent adapter, or
**None (local only)**.

**Remember conversation** makes follow-up questions work. The
**long-term memory** stores what you explicitly tell the assistant
("Remember that the key is in the drawer"). Before the first speaker, it is worth a test
in the **Chat** tab.

### 2. Set devices and permissions

The assistant knows the devices from **rooms** and **functions**, see
[categories](/docs/basics/enums.md). It only finds "living room light" if the light is
assigned to the living room room.

The **Devices** tab shows the list as the assistant understands it. Devices
can be renamed, their names can be translated, and for each device you set whether
the assistant may read it and switch it. A door lock or the alarm system can
thus stay read-only. Above that is what the assistant may do in general: switch devices, read logs and files, query system information, change objects.

The **Commands** tab contains a **synonym dictionary** ("TV" means
"television") and the **routines**: a phrase such as "Good night" runs a
list of actions. If you want to teach your own phrasings, let the
smart-text2command adapter understand the device commands.

### 3. Speech: local or in the cloud

In the **Speech** tab, choose a service for speech recognition and one for
speech output:

- **Speech recognition**: OpenAI (Whisper), OpenRouter, Azure Speech, AWS Transcribe, Vosk (local) or **ioBroker.voice** (local).
- **Speech output**: OpenAI, OpenRouter (including ElevenLabs via it), Azure Speech, AWS Polly or **Piper** (local).

For the local route, voice together with Piper is recommended. If voice is not yet installed, a click on **Install ioBroker.voice** installs the adapter, creates an instance and selects it.

<img src="media/sprachassistent_voice_install.webp" width="900" alt="Der Reiter Sprache mit der Schaltfläche ioBroker.voice installieren" />

?> voice recognizes 25 European languages with the NVIDIA Parakeet model directly on the CPU, without a graphics card and without Docker. On first start it downloads the model (about 670 MB) and then needs about 1.1 GB of RAM. A short command takes 0.5 to 1.1 seconds on a Raspberry Pi 5. A 64-bit system is required. The instance may also run on another, more powerful host.

For both directions a **fallback** can be entered: If the cloud fails or the balance is empty, the local service takes over. At the bottom of the tab you can listen to voices and test recognition before a speaker is connected.

### 4. Connecting the speaker

Connect the speaker to Wi-Fi following the manufacturer's instructions and preferably give it a fixed IP address in your router. Then in the tab **Satellites**:

1. Enable **Also control ESPHome voice satellites**.
2. Create a row with **+** and enter the IP address. Leave the port empty (default 6053).
3. Select the **room** where the device is located. This is how the assistant recognizes which "light" is meant if no room is named.
4. Save.

<img src="media/sprachassistent_satelliten.webp" width="900" alt="Der Reiter Satelliten mit einem eingetragenen Lautsprecher" />

?> The assistant establishes the connection to the speaker, not the other way round. However, the speaker fetches the spoken response as an audio file from a small media server of the assistant. Its port must be reachable from the speaker. If ioBroker runs in Docker, behind NAT or in a different VLAN, the address of the media server must be entered manually.

### 5. Choosing the wake word

The gear icon of a satellite opens its settings. The assistant comes with its own wake words: **"ioBroker"**, **"Hey Bro"** and **"Alisa"**. One click transfers the model to the speaker. Two words can be active at the same time, each with its own language. With **Only free questions**, a request after this word goes directly to the language model. A self-trained microWakeWord model can be uploaded.

<img src="media/sprachassistent_aktivierungswort.webp" width="900" alt="Auswahl der Aktivierungswörter eines Satelliten" />

The wake word is always recognized on the device. Only then is something recorded and sent. The model "ioBroker" keeps improving with voices contributed by the community; anyone can take part at [wake.iobroker.in](https://wake.iobroker.in).

### 6. Browser and smartphone as microphone

For this the adapter voice is required, even if speech recognition runs in the cloud. In vis-2, the palette under _Voice_ contains the widget **Wake word microphone**. Settings include the voice instance, the mode (wake word, push-to-talk or both), as target `assistant.0`, and whether the response is read aloud.

<img src="media/sprachassistent_mikrofon.webp" width="900" alt="Das Widget Aktivierungswort-Mikrofon in vis-2" />

By default the widget listens for "ioBroker". In the voice instance you can set up to three words and the sensitivity. Recognition runs in the browser; only after the wake word is audio sent to ioBroker. Locked screens, background tabs and energy-saving features can pause listening; for a wall tablet the widget belongs on a page that always stays open.

## Local or cloud?

Speech recognition, language model and speech output can be chosen independently of each other.

|                    | Fully local                                   | Mixed (recommended)                                            | Cloud                                 |
| ------------------ | --------------------------------------------- | -------------------------------------------------------------- | ------------------------------------- |
| Speech recognition | voice                                         | voice                                                          | e.g. OpenAI, Azure                    |
| Language model     | local model or none                           | cloud model                                                    | cloud model                           |
| Speech output      | Piper                                         | Piper                                                          | e.g. OpenAI, ElevenLabs               |
| Data protection    | nothing leaves the house                      | only requests that were not understood go to the cloud as text | audio and text go to the cloud        |
| Without internet   | everything except weather and online services | device commands, timers, alarms                                | nothing, except with a local fallback |
| Costs              | no ongoing costs                              | small amount                                                   | depending on usage                    |
| Hardware           | at least Raspberry Pi 5 with 8 GB             | Raspberry Pi 5 is sufficient                                   | any                                   |

For free questions without the cloud there is the tab **Local models**: small language models are loaded, tested and switched there. However, a small model on a Raspberry Pi does not answer questions that require querying and weighing a lot of data. As soon as a large model is needed, an answer takes several seconds.

## Troubleshooting

The tab **Chat** shows every request live, with the level that answered, the duration and the data points read or switched.

<img src="media/sprachassistent_chat.webp" width="900" alt="Der Reiter Chat mit Anfragen, Stufe und Dauer" />

- **The wake word is recognized, but the command is not**: The microphone is set too quietly. In the row of the satellite, lower the **speech threshold**, for example from 250 to 100. The log suggests a value.
- **The word is cut off, or it waits too long**: Under _Speech end and diagnostics_ set after how many milliseconds of silence the request ends.
- **The response arrives but is not played**: Can the speaker reach the port of the media server? Check firewall, Docker and VLAN.
- **Radio or audio files do not play**: The assistant needs ffmpeg for this; download it with one click in the tab Speech, in the section **ffmpeg**.

## More than answers: pi-agent

If you want the assistant to take on tasks that run over days and to remember things across all rooms, choose the **adapter pi-agent** in the tab **AI**. The local rules stay in front; only what they do not understand goes to pi-agent.

!> pi-agent starts in **simulation mode**: It only says what it would switch. It may only write to states that are explicitly released in the tab **Write permissions** of pi-agent. Only switch off the simulation after a few days of observation in the log.

The detailed guide with all the possibilities of pi-agent is in the [blog post on the voice assistant](https://www.iobroker.com/blog/2026_12_02).