---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.assistant/README.md
title: ioBroker.assistant
hash: zBvfaD3eKntsdNEqTMidOz5tpqfnnaElT6hyChQwKL4=
---
<img src="admin/assistant.svg" alt="ioBroker.assistant" width="200"/>

# ioBroker.assistant

Ein LLM-basierter Assistent für ioBroker. Stellen Sie Fragen in natürlicher Sprache und lassen Sie den Assistenten **jeden ioBroker-Status** lesen oder steuern – er verwendet ein LLM mit **Tool-Aufrufen** über die native ioBroker-API, sodass es keine starre Regel-Engine und keinen virtuellen Gerätebaum gibt.

> Status: **Früher Machbarkeitsnachweis.** Texteingabe → Antwortausgabe. Audio (Satelliten, STT/TTS) und geräteinternes Aktivierungswort sind als Nächstes geplant (siehe Roadmap).

## Was heute funktioniert

- Anbieter: **OpenAI** (und OpenAI-kompatible Endpunkte über die Basis-URL) oder **Anthropic (Claude)** .
- Der LLM kann diese Tools aufrufen, die alle von der nativen Adapter-API unterstützt werden:
  - `list_rooms`, `list_functions` - lesen `enum.rooms` /`enum.functions`
  - `find_states({ room?, func?, query? })` — Zustände und aktuelle Werte ermitteln
  - `get_state({ id })` — einen Wert lesen
  - `set_state({ id, value })` — ein Gerät steuern (kann in den Einstellungen deaktiviert werden)
- Textschnittstelle über zwei Zustände:
  - Schreiben Sie Ihre Frage an `assistant.0.text.request`
  - Lesen Sie die Antwort von `assistant.0.text.response`
- Oder aus einem Drehbuch: `sendTo('assistant.0', 'ask', { text: 'Wie warm ist es im Wohnzimmer?' }, cb)`

## Konfiguration

In der Adapterverwaltung (Instanzen → Assistent → ⚙):

| Einstellung                             | Bedeutung                                                    |
| --------------------------------------- | ------------------------------------------------------------ |
| Anbieter                                | `openai` oder `anthropic`                                    |
| Modell                                  | z.B `gpt-4o-mini`, `gpt-4o`, `claude-sonnet-4-6`             |
| API-Schlüssel                           | Ihr Provider-API-Schlüssel                                   |
| Basis-URL                               | optionale Endpunktüberschreibung (z. B. Groq)                |
| Erlauben Sie die Kontrolle über Staaten | Wenn der Assistent deaktiviert ist, ist er schreibgeschützt. |
| Systemaufforderung                      | Persönlichkeit / Verhalten                                   |

## Sprachsatelliten (Hannah)

Der Adapter betreibt einen UDP-Sprachserver, der das **Hannah** -Satellitenprotokoll spricht (`0x01` Kontrolle /`0x02` Mikrofon-Audio /`0x03` TTS), sodass ein vorhandener Hannah Pi/ESP-Satellit direkt mit ihm kommunizieren kann. STT → LLM → TTS läuft im Adapter; der Satellit erfasst lediglich Audio, erkennt das Aktivierungswort und gibt die Antwort wieder.

**Auf der Adapterseite:** Öffnen Sie die Registerkarte **„Sprache“** , aktivieren Sie _„Sprachserver aktivieren“_ , wählen Sie die STT/TTS-Anbieter und deren Zugangsdaten aus und behalten Sie den Port (Standard) bei. `7775` Beim Start der Instanz wird im Protokoll Folgendes angezeigt:

```
Voice server listening on UDP 7775
```

Der erkannte Text und die Antwort erscheinen auch in `assistant.0.text.request` /`.text.response`, mit Ursprung in `assistant.0.text.querySource` (Satellitenname, `chat` (oder leer für einen direkten Zustandsschreibvorgang).

**Ankündigungen / TTS:** Schreiben Sie an `assistant.0.tts.text` auf **allen** Satelliten sprechen, oder `assistant.0.satellites.<id>.tts` Zum **Beispiel** wird der Wert als Text (über die konfigurierte TTS-Engine) vorgelesen, oder – falls es sich um eine URL/einen Pfad zu einer Audiodatei handelt (`.mp3` /`.wav` /…) — wiedergegeben.

> **Zum Abspielen von Audiodateien wird [ffmpeg](https://ffmpeg.org/) auf dem Host-System benötigt** (Windows und Linux): Linux →`sudo apt install ffmpeg` Windows → ffmpeg installieren und hinzufügen `PATH` Alternativ können Sie den vollständigen Pfad unter **„Pfad zu ffmpeg“** auf der Registerkarte „Sprache“ eingeben. Andernfalls lädt die Option **„ffmpeg herunterladen“** auf der Registerkarte „Sprache“ eine statische Version (ffmpeg-static, 20–30 MB) in das Datenverzeichnis der Instanz herunter. Für reine Text-Sprachausgabe (TTS) ist dies nicht erforderlich – nur für die Wiedergabe von Audiodateien (MP3/WAV/…).

### Starten Sie einen Hannah-Satelliten, der auf diesen Adapter ausgerichtet ist.

Passen Sie die Audioraten an Ihr Gerät an (`--sample-rate` = Mikrofon, `--tts-rate` = Lautsprecher); Geräte und unterstützte Raten auflisten mit `python3 -c "import pyaudio; p=pyaudio.PyAudio(); [print(i, p.get_device_info_by_index(i)) for i in range(p.get_device_count())]"` Die

Der Standard-Hannah-Satellit lokalisiert den Server über **MQTT-Discovery** , benötigt also einen erreichbaren Broker und eine gespeicherte Discovery-Nachricht. `--host` explizit auf dem ioBroker-Host:

```bash
 # 1. publish the adapter address once (retained) so the satellite finds it:
mosquitto_pub -h <broker-ip> -t hannah/server -r -m '{"host":"<iobroker-ip>","port":7775}'

 # 2. start the satellite (venv), --broker = MQTT broker, --host = this adapter:
/opt/Hannah/satellite-pi/venv/bin/python3 /opt/Hannah/satellite-pi/satellite.py \
  --device wohnzimmer --room Wohnzimmer \
  --broker <broker-ip> --host <iobroker-ip> --port 7775 \
  --mic 0 --speaker 0 --sample-rate 16000 --tts-rate 48000
```

Erfolg sieht so aus: Der Satellit protokolliert, dass seine Registrierung bestätigt wurde (ACK) und `Satellite registered: wohnzimmer` im Adapter-Log. Anschließend das Weckwort sagen -> sprechen -> die Antwort wird gesprochen zurückgegeben.

### Ohne einen MQTT-Broker

Der serienmäßige Hannah-Satellit verbindet sich immer mit MQTT (auch mit `--host`) und beendet sich, wenn kein Broker erreichbar ist. Um **vollständig brokerfrei** zu arbeiten, überspringen Sie diesen einen Aufruf — in `satellite.py`, `_resolve_hannah_address()`:

```python
if self.cfg.hannah_host:
    self._hannah_addr = (self.cfg.hannah_host, self.cfg.hannah_port)
    # self._mqtt.connect()   # ← comment out to run without a broker (disables MQTT status/LWT only)
else:
    self._hannah_addr = self._mqtt.connect()
```

Registrierung, Audio und TTS laufen alle über UDP, sodass nur die (optionale) MQTT-Statusmeldung verloren geht. Beginnen Sie dann einfach damit. `--host` (NEIN `--broker` benötigt):

```bash
/opt/Hannah/satellite-pi/venv/bin/python3 /opt/Hannah/satellite-pi/satellite.py \
  --device wohnzimmer --room Wohnzimmer --host <iobroker-ip> --port 7775 \
  --mic 0 --speaker 0 --sample-rate 16000 --tts-rate 48000
```

### Native Node.js satellite

Ein eigenständiger **Node.js-Satellit** ist verfügbar – kein ioBroker, kein MQTT-Broker erforderlich. Auf einem Raspberry Pi (oder einem beliebigen Linux-/Windows-/macOS-Rechner) mit Mikrofon und Lautsprecher:

```bash
npx @iobroker/assistant-satellite            # writes a default config, then edit "host"
npx @iobroker/assistant-satellite config.json
```

Es führt das Aktivierungswort (OpenWakeWord) auf dem Gerät aus und streamt es an den Sprachserver dieses Adapters. Siehe[`@iobroker/assistant-satellite`](https://github.com/ioBroker/assistant-satellite) für die Einrichtung, die `check` Diagnostik und `install` (systemd-Dienst).

### Wyoming-Endpunkt (experimentell)

[Wyoming](https://github.com/rhasspy/wyoming) ist das offene Sprachprotokoll des Home Assistant / Rhasspy-Projekts (JSONL-Ereignisse über **TCP** ), das von folgenden Programmen verwendet wird: `wyoming-satellite` und andere Dienstleistungen im Rhasspy-Stil.

> ESPHome-Sprachgeräte (einschließlich **Home Assistant Voice PE** ) sprechen **nicht** Wyoming, sondern die native ESPHome-API. Verwenden Sie für diese Geräte die unten beschriebene Transportmethode.

Aktivieren Sie im Reiter „Sprache **“ die Option „Wyoming-Clients (TCP) akzeptieren“** (Standardport). `10700` Der Adapter stellt dann einen Wyoming-Server bereit, der die Verbindung zur selben Pipeline herstellt: `audio-start` /`audio-chunk` /`audio-stop` → STT → Antwort → TTS wird zurückgesendet als `audio-*` (plus ein `transcript` Ereignis); `describe` →`info`; `synthesize` → TTS.

> Die Protokollstruktur ist unit-getestet, aber interoperabel mit einem realen `wyoming-satellite` Ist noch **experimentell** – bitte melden Sie, was funktioniert. Nutzt dieselben STT/TTS-Anbieter wie der UDP-Sprachserver.

### ESPHome-Sprachsatelliten

Geräte, auf denen der **Sprachassistent ESPHome** läuft – der [ThirdReality Voice & Music Assistant (Entwicklerversion)](https://www.thirdreality.com/products/voice-music-assistant-dev-edition) , **Home Assistant Voice PE** oder ein beliebiges Gerät mit [linux-voice-assistant](https://github.com/OHF-Voice/linux-voice-assistant) – verbinden sich nicht mit einem Server, sondern _sind_ selbst ein Server und warten auf **TCP-Port 6053.** Der Adapter fungiert hier als Client und wählt die Verbindung, genau wie Home Assistant. Aktivierungswort, Echounterdrückung und Wiedergabe erfolgen auf dem Gerät; Spracherkennung, Anrufannahme und Sprachausgabe übernimmt der Adapter.

Aktivieren Sie im Tab „Sprache“ die Option **„ESPHome-Sprachsatelliten ansteuern** “ und fügen Sie pro Gerät eine Zeile hinzu (Adresse, optionaler Port, Raum). Es muss nichts auf dem Gerät installiert oder geflasht werden, und es werden keine ESPHome-Tools benötigt – „ESPHome native API“ ist lediglich der Protokollname.

Zwei Dinge unterscheiden sie von den anderen Transportmitteln:

- **Der Adapter erkennt, wann Sie aufgehört haben zu sprechen.** Diese Geräte streamen, bis der Server die Übertragung stoppt. Daher findet hier eine Endeerkennung statt. Passen Sie diese mit **„Ende der Rede nach (ms Stille)“** an, falls Sie durch Antworten unterbrochen werden oder der Assistent zu lange wartet.
- **Die gesprochene Antwort wird abgerufen, nicht übertragen.** Das Gerät gibt eine URL wieder, daher betreibt der Adapter einen kleinen HTTP-Server ( **Medienserver-Port** , Standardwert). `8099`) das den Clip für ein paar Minuten bereitstellt. Es muss _vom Gerät aus_ erreichbar sein; die Adresse wird von jeder Geräteverbindung abgeleitet und muss nur hinter NAT/Docker/VLAN manuell konfiguriert werden.

Ankündigungen (`tts.text`, `satellites.<id>.tts` (Timer und Alarme) erreichen auch diese Satelliten, und jeder einzelne wird angezeigt unter `assistant.0.satellites.*` wie jeder andere.

> Entwickelt anhand der Firmware-Quellen des ThirdReality-Lautsprechers und abgedeckt durch einen Loopback-Test mit einem simulierten Gerät; Feedback von realer Hardware ist willkommen.

### Aktivierungswort: Welches Modell für welchen Satelliten?

Das Aktivierungswort wird immer **vom Satelliten** erkannt, daher hängt das Modellformat vom Satellitentyp ab. Es gibt zwei Modellfamilien, und beide können als `.tflite` Sie sind **nicht austauschbar** : Ein für den einen Satellitentyp trainiertes Modell funktioniert nicht auf dem anderen. Um denselben Ausdruck auf beiden Satellitentypen verwenden zu können, muss er zweimal trainiert werden.

| Satellit                                                                         | Motor                                                      | Kundenspezifisches Modell                                            | Wohin es geht                                                                                |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| ESPHome (ThirdReality-Lautsprecher)                                              | [microWakeWord](https://github.com/kahrendt/microWakeWord) | `.tflite` optional mit seinem `.json`                                | Dieser Adapter: Registerkarte **„Satelliten“** → ⚙ → _Eigenes Aktivierungswort hochladen_    |
| Native Satellit (`assistant-satellite` Adapter, `@iobroker/assistant-satellite`) | [openWakeWord](https://github.com/dscripka/openWakeWord)   | ein in sich geschlossenes `.onnx`                                    | Satelliteneinstellungen: Hochladen, dann auswählen. `wakewordModel` (oder eine URL/ein Pfad) |
| Hannah Pi Satellit (UDP)                                                         | openWakeWord                                               | `.onnx` (`.tflite` nur mit `inference_framework: tflite` auf armv7l) | `--wakeword-model <path>`                                                                    |
| Kunden aus Wyoming                                                               | was auch immer der Client ausführt                         | —                                                                    | auf Clientseite; wird nicht von diesem Adapter verwaltet                                     |

**microWakeWord (ESPHome)**

- Das Modell benötigt 40 Spektrogrammmerkmale pro Frame: Eingabe `[1, n, 40]`, **quantisiert** (int8 in, uint8 out) — wie die offiziellen Modelle in [esphome/micro-wake-word-models](https://github.com/esphome/micro-wake-word-models) .

- Bilden Sie Ihre eigenen mit microWakeWords aus. `notebooks/basic_training_notebook.ipynb` (Python 3.10, eine GPU ist sehr hilfreich). Das Ergebnis ist `trained_models/wakeword/tflite_stream_state_internal_quant/stream_state_internal_quant.tflite` — Benennen Sie es nach dem Ausdruck um, z. B. `vita_nova.tflite` wird zu "Vita Nova".

- Der `.json` ist optional. Ohne diese Angabe übernimmt der Adapter den Ausdruck aus dem Dateinamen und die Sprache aus dem Dateinamen. `voiceLanguage`, der Grenzwert `0.97` und ein Schiebefenster `5` Geben Sie eine an, um einen anderen Wert festzulegen. `micro.probability_cutoff`:

  ```json
  {
    "type": "micro",
    "wake_word": "Vita Nova",
    "model": "vita_nova.tflite",
    "trained_languages": ["de"],
    "version": 2,
    "micro": { "probability_cutoff": 0.97, "sliding_window_size": 5 }
  }
  ```

- Der Upload überprüft das Modell und lehnt alles ab, was das Gerät nicht ausführen kann, mit der Begründung: Ein openWakeWord-Modell ist so benannt.

- Das Gerät lädt beim **Aktivieren** des Chips das Aktivierungswort vom Medienserver herunter; maximal zwei Aktivierungswörter können gleichzeitig aktiv sein. Ein heruntergeladenes Aktivierungswort verbleibt auf dem Gerät (die API kann es nicht löschen). Geräte, deren Firmware keine externen Aktivierungswörter unterstützt, listen das hochgeladene Aktivierungswort nicht auf.

**openWakeWord (native und Hannah-Satelliten)**

- Das Modell verwendet Sprachvektoren mit 96 Werten, z. B. Eingabe `[1, 16, 96]`, float — weshalb es nicht auf ESPHome-Geräten läuft.
- Exporte des Trainingsnotizbuchs von openWakeWord `.onnx` Und `.tflite` Der einheimische Satellit benötigt den `.onnx` als **eine** Datei – ein Modell aufgeteilt in `.onnx` +`.onnx.data` wird nicht unterstützt.
- Im nativen Satelliten integriert: `hey_jarvis`, `alexa`, `hey_mycroft`, `hey_rhasspy`; bis zu drei Aktivierungswörter gleichzeitig.

## Roadmap

1. **Textassistent (fertig)** — LLM + Tool-Aufruf über ioBroker-Zustände.
2. **Schneller Pfad** für häufige Befehle (Ein/Aus/Timer) ohne LLM-Roundtrip.
3. **TTS-/STT-Engines** (Polly/Azure/OpenAI/AWS Transcribe) als Adaptermodule + Konfiguration.
4. **Satellitenendpunkt** – UDP-Audio + MQTT-Steuerung, sodass ESP/Pi-Satelliten direkt mit dem Adapter kommunizieren.
5. **Aktivierungswort** – trainiert/verwaltet über ioBroker, das auf dem Gerät ausgeführt wird.
6. **Wyoming-Server-Endpunkt** — akzeptieren `wyoming-satellite` und Kunden im Rhasspy-Stil.
7. **ESPHome-Satelliten (fertiggestellt)** – steuern ThirdReality / HA Voice PE / linux-voice-assistant-Geräte.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.16.2 (2026-12-02)
* (@GermanBluefox) Tab "Satellites": room on the right, so that the floating assistant button of Admin no longer covers the settings button of the last satellite

### 1.16.1 (2026-11-29)
* (@GermanBluefox) Gender of the voice: the cloud LLM and pi-agent also get a line right after the question in the language of the answer ("speak of yourself in the feminine form"); the hint in the instructions alone did not hold, and a female Russian voice still said «включил»

### 1.16.0 (2026-11-29)
* (@GermanBluefox) Gender of the voice: the table "Voice per answer language" has a column "Voice gender", and the assistant speaks of itself in the form of its voice (a female Russian voice says «я сделала», not «я сделал») — in the instructions of the cloud LLM and pi-agent and in the fixed Russian answers
* (@GermanBluefox) "Automatic" takes the gender from the voice list of Azure and AWS, or from the name of a known voice (OpenAI, Piper, Gemini, ElevenLabs, HeyGen and Kokoro on OpenRouter); the log tells at the start what was found

### 1.15.2 (2026-11-28)
* (@sadam6752-tech) Measurement and window questions are answered by the rules only when they ask nothing more: "how much does the temperature vary in deserts?" or a place that is no room of the house goes to the LLM instead of getting the values of every room. Common room words find a room named in another language (the Russian word for kitchen finds the room named in German), in their own forms only
* (@sadam6752-tech) A Russian answer with German device names is spoken by the Russian voice, an English sentence with a Russian name by the English one
* (@GermanBluefox) Announcements: `tts.text` and `satellites.<id>.tts` are acknowledged (`ack: true`) once a satellite got the text; an announcement nobody received stays unacknowledged
* MCP tools (`@iobroker/mcp-server` 1.10.1): `set_object` no longer deletes the protected settings of an instance (e.g. the login and password of cloud and iot) and stores a new password (`encryptedNative`) encrypted

### 1.15.1 (2026-11-26)
* Added detection of volume commands

## License

MIT License

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>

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