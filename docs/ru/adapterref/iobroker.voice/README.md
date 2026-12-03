---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.voice.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.voice.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.voice/workflows/Test%20and%20Release/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.voice/README.md
title: ioBroker.voice
hash: 1PeG+IXiBlqikt25SYr9fq9Y6YG5GqiGxMSruIIWN4g=
---
![логотип](../../../de/admin/voice.svg)

# ioBroker.voice

Локальное офлайн-голосовое управление для ioBroker: распознавание речи с [NVIDIA Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) или [NVIDIA Canary 1B v2](https://huggingface.co/nvidia/canary-1b-v2), синтез речи с [Piper](https://github.com/rhasspy/piper) и микрофон с ключевым словом (wakeword) для VIS-2. Всё работает на процессоре хоста ioBroker. Не нужны ни облако, ни видеокарта, ни Docker.

До версии 0.1.x этот адаптер назывался **ai-parakeet**, см. [Переход с ai-parakeet](#umstieg-von-ai-parakeet).

- **25 европейских языков** (немецкий, английский, французский, итальянский, испанский, нидерландский, польский, русский, украинский, португальский и другие) со знаками препинания и регистром букв: Parakeet сам определяет язык, Canary получает его от вызывающей стороны, см. [Модель распознавания речи](#modell-der-spracherkennung)
- **API, совместимый с OpenAI** `POST /v1/audio/transcriptions`: всё, что может использовать API Whisper от OpenAI, может использовать и этот адаптер, например [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant)
- **sendTo** для скриптов, например, чтобы расшифровывать голосовые сообщения
- **Живой тест** микрофона в настройках экземпляра и **тестовая страница** с распознаванием в реальном времени в браузере
- **Словарь исправлений** для слов, которые модель не знает
- **Синтез речи** с Piper и **микрофон с ключевым словом** для VIS-2, который может передавать текст в smart-text2command или ioBroker.assistant (подробности в [английском описании](https://github.com/ioBroker/ioBroker.voice/blob/main/README.md))

## Переход с ai-parakeet

Установите **voice** и создайте экземпляр с тем же номером, что и у старого (`voice.0` для `ai-parakeet.0`). При первом запуске

- он один раз берёт настройки из `ai-parakeet.0`, останавливает этот экземпляр (оба использовали бы один и тот же порт) и перезапускается,
- перемещает загруженную модель из `iobroker-data/ai-parakeet/models` в `iobroker-data/voice/models`, поэтому 670 МБ не загружаются повторно (заданная в настройках папка модели остаётся как есть),
- перемещает среду выполнения Piper, голоса Piper и загруженный ffmpeg из `iobroker-data/ai-parakeet.0` в `iobroker-data/voice.0`,
- копирует загруженные модели wakeword и голоса Piper.

Вручную нужно изменить:

- Скрипты: `sendTo('ai-parakeet.0', …)` заменяется на `sendTo('voice.0', …)`,
- VIS-2: в виджете wakeword выберите экземпляр вместо `voice`,
- ioBroker.assistant: для распознавания речи выберите экземпляр `voice` (нужна версия Assistant, которая знает `voice`).

После этого удалите экземпляр `ai-parakeet.0` и адаптер ai-parakeet.

## Скорость и память

Модель квантована в INT8 (около 670 МБ) и требует около **1,1 ГБ оперативной памяти**. Измеренное время для команды длительностью от 3 до 6 секунд:

| Хост                                        | Потоки CPU | Время вычислений | Коэффициент реального времени |
| ------------------------------------------- | ---------- | ---------------- | ----------------------------- |
| Raspberry Pi 5 (8 ГБ), с работающим Frigate | 3          | 0,5 - 1,1 с      | около 0,2                     |
| Intel Core i9-14900HX                       | 4          | 0,1 - 0,3 с      | около 0,03 - 0,05             |

Коэффициент реального времени - это время вычислений, делённое на длительность аудио: 0,2 означает, что 10 секунд речи распознаются за 2 секунды. Raspberry Pi 4, вероятно, тоже подойдёт, но не измерялась и заметно медленнее. 32-битные системы не поддерживаются.

## Модель распознавания речи

Настройка **Модель распознавания речи** на вкладке **Модель** выбирает модель:

- **Parakeet TDT 0.6B v3** (по умолчанию) определяет язык сам. При коротких командах с акцентом он иногда выбирает неверный язык и пишет английские или кириллические слова.
- **Canary 1B v2** получает язык заранее, поэтому речь с акцентом остаётся на своём языке. Ему нужно около 1 ГБ места на диске, около 1,7 ГБ оперативной памяти и примерно вдвое больше времени вычислений, чем у Parakeet (коэффициент реального времени 0,155 вместо 0,068 на Intel Core i9-9900K с 4 потоками).

Canary получает язык от вызывающей стороны в виде кода ISO 639-1 (`de`, `en`, `ru`, …; `de-DE` тоже работает): поле `language` в [API, совместимом с OpenAI](#openai-kompatible-api), `language` из [`sendTo('transcribe')`](#sendto), из `start` в [живом тесте](#live-test-im-admin) и из `hello` по WebSocket тестовой страницы. ioBroker.assistant передаёт язык своего активационного слова. Запрос без языка или с языком, которого нет среди 25, распознаётся на системном языке. Живой тест в админке, тестовая страница и виджет wakeword для VIS-2 язык не передают. Canary сам язык не определяет: речь на языке, отличном от указанного, распознаётся неверно. Parakeet язык игнорирует.

Canary загружается в подкаталог `canary-1b-v2` каталога моделей; Parakeet остаётся на месте. Невыбранная модель не удаляется: чтобы освободить место, удалите её файлы вручную. Записи длиннее 30 с Canary распознаёт окнами по 30 с, и он не выдаёт времена по каждому предложению: `segments`, `verbose_json`, `srt` и `vtt` получают один сегмент на окно.

Без доступа в интернет скачайте `encoder-model.int8.onnx`, `decoder-model.int8.onnx` и `vocab.txt` с [istupakov/canary-1b-v2-onnx](https://huggingface.co/istupakov/canary-1b-v2-onnx/tree/5ebc1520cef7b6b318b3526ad17adbfe00bc1bfc) и скопируйте их в подкаталог `canary-1b-v2` каталога моделей.

## Требования

- 64-битный Linux, Windows или macOS (x64 или arm64), Node.js 22 или новее
- Минимум 1,5 ГБ свободной оперативной памяти, с Canary 2 ГБ (лучше всего 4 ГБ или больше в сумме)
- Примерно 700 МБ дискового пространства для модели, примерно 1 ГБ для Canary. На Raspberry Pi рекомендуется SSD
- Доступ к `huggingface.co` при первом запуске (или скопируйте файлы модели вручную, см. ниже)
- js-controller 6 или новее, admin 7.6.20 или новее

**Linux на x64:** при установке `onnxruntime-node` дополнительно загружает примерно 200 МБ библиотек CUDA с nuget.org. Адаптер их не использует. Чтобы этого избежать, задайте при установке переменную окружения `ONNXRUNTIME_NODE_INSTALL=skip`. На ARM (Raspberry Pi) и Windows ничего не загружается дополнительно.

## Обстановка

1. Установите адаптер и создайте экземпляр на хосте, на котором должно работать распознавание речи. В многохостовой системе это может быть другой хост, чем тот, на котором работает ioBroker.assistant.
2. При первом запуске адаптер загружает модель (примерно 670 МБ, Canary примерно 1 ГБ) и проверяет контрольные суммы SHA-256. Вкладка **Сервер** в настройках экземпляра показывает ход загрузки. Прерванная загрузка продолжается с места остановки.
3. Затем модель загружается (несколько секунд), статус становится `ready`.

Если у хоста нет доступа в интернет, загрузите три файла `encoder-model.int8.onnx`, `decoder_joint-model.int8.onnx` и `vocab.txt` из [ysdede/parakeet-tdt-0.6b-v3-onnx](https://huggingface.co/ysdede/parakeet-tdt-0.6b-v3-onnx/tree/e5356bf6e24bdb7a269536b0e9e7869bc034b893) и скопируйте их в каталог модели. Адаптер проверит их при следующем запуске.

## Использование в ioBroker.assistant

1. В настройках ioBroker.assistant выберите распознавание речи **OpenAI (Whisper)**.
2. В поле **Сервер распознавания речи** укажите адрес этого адаптера, например `http://192.168.1.10:9999` (без `/v1`, его добавит Assistant). Правильный адрес указан на вкладке **Сервер** в настройках экземпляра.
3. Если в этом адаптере задан API-ключ, укажите его в поле **Ключ сервера**.

Assistant передает названия устройств, комнат и сцен в поле `prompt`. С опцией **Использовать слова из промпта** эти названия записываются так же, как в промпте: из `io broker` получается `ioBroker`, из `wohnzimmer` получается `Wohnzimmer`. При этом меняются только пробелы, дефисы и регистр букв, но никогда не буквы.

## API, совместимый с OpenAI

```
POST http://<host>:9999/v1/audio/transcriptions
Authorization: Bearer <API-Schlüssel>     (nur wenn ein Schlüssel gesetzt ist)
Content-Type: multipart/form-data

file=<Audiodatei>
response_format=json | text | verbose_json | srt | vtt   (optional, Standard json)
prompt=<Namen, durch Kommas getrennt>                     (optional)
language=<de, en, ru, ...>                                (optional, für Canary; Parakeet erkennt die Sprache selbst)
model=<wird ignoriert>
```

Ответ на `json`: `{"text": "Schalte das Licht im Wohnzimmer ein."}`

Аудио также можно отправить напрямую как тело запроса с `Content-Type: audio/wav`, тогда поля передаются в строке запроса (`?response_format=text`).

- **WAV** (PCM 8/16/24/32 бита или float, любая частота дискретизации, моно или стерео) читается напрямую.
- **MP3, OGG/Opus, M4A, WebM, FLAC** требуют [ffmpeg](https://ffmpeg.org/). Установите его на хост (`sudo apt install ffmpeg`) или нажмите на вкладке **Распознавание** кнопку **Скачать ffmpeg**: тогда статический ffmpeg с [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) (20-30 МБ, после распаковки около 80 МБ, проверка по фиксированной SHA-256) загружается в `iobroker-data/voice.0/ffmpeg`, так же как это делает ioBroker.assistant. Он сразу используется без перезапуска, пока не указан путь. ioBroker.assistant отправляет WAV, поэтому ffmpeg ему не нужен.
- Записи длиннее **максимальной длительности аудио** (по умолчанию 300 с) отклоняются. Записи длиннее 90 с распознаются окнами по 60 с (Canary: длиннее 30 с, окнами по 30 с).
- `GET /v1/models` выводит список моделей, `GET /health` показывает статус (без ключа).
- `/v1/audio/translations` не поддерживается: адаптер только транскрибирует.

Пример с curl:

```bash
curl http://192.168.1.10:9999/v1/audio/transcriptions -F file=@befehl.wav -F response_format=text
```

## sendTo

```js
// eine Datei auf dem Host der Instanz (WAV, mit ffmpeg jedes Format)
sendTo('voice.0', 'transcribe', { file: '/opt/iobroker/sprachnachricht.ogg' }, result => {
    if (result.error) {
        log(result.error, 'warn');
    } else {
        log(`${result.text} (${result.audioSeconds} s in ${result.inferenceMs} ms)`);
    }
});

// eine Audiodatei als Buffer oder base64-Text
sendTo('voice.0', 'transcribe', { audio: fs.readFileSync('/tmp/a.wav'), prompt: 'ioBroker, Wohnzimmer' }, console.log);

// rohes 16-Bit-Mono-PCM
sendTo('voice.0', 'transcribe', { pcm: buffer, sampleRate: 16000 }, console.log);
```

Ответ содержит `text` (с исправлениями), `rawText` (как распознано моделью), `audioSeconds`, `inferenceMs` и `queueMs`. С `segments: true` дополнительно возвращаются предложения с временем начала и окончания. `language: 'de'` передает язык для [Canary](#modell-der-spracherkennung); Parakeet его игнорирует.

`sendTo('voice.0', 'getEndpoint', {}, console.log)` возвращает адрес API.

## Тест в реальном времени в админке

Вкладка **Тест в реальном времени** в настройках экземпляра сама записывает звук с микрофона и показывает распознанный текст в реальном времени: промежуточные результаты, текст с корректирующим словарем и без него, а также время обработки. Аудио передается через соединение админки (`sendTo`), а не на сервер адаптера. Поэтому серверу не нужны ни HTTPS, ни API-ключ, и это работает даже тогда, когда порт сервера занят. Однако браузер все равно разрешает доступ к микрофону только если сама админка открыта по HTTPS или на `localhost`; в противном случае вкладка сообщит об этом.

Вкладка является веб-компонентом [`@iobroker/web-components`](https://github.com/ioBroker/web-components) (`admin/webcomponents/voice-live.json`) и требует админку, которая её отображает. Другие хосты веб-компонентов тоже могут её показывать; их настройка **Экземпляр** выбирает экземпляр.

Тест в реальном времени отправляет 16-битное аудио сообщениями примерно по 0,2 с (около 32 КБ/с) и с каждым ответом получает новые результаты:

```js
sendTo('voice.0', 'live', { action: 'start', language: 'de' });   // → { id, sampleRate, corrections }; language nur für Canary, optional
sendTo('voice.0', 'live', { action: 'audio', id, seq: 1, pcm });  // pcm: 16 kHz mono 16 Bit LE als base64 → { events }
sendTo('voice.0', 'live', { action: 'stop', id, seq: 2 });        // → { events }
sendTo('voice.0', 'live', { action: 'poll', id });                // → { events }, bis ein Ereignis "done" oder "error" kommt
```

Сессия без сообщений в течение 15 с отбрасывается.

## Тестовая страница

С опцией **Включить тестовую страницу** сервер по адресу `http://<host>:9999/` показывает страницу, которая передаёт звук с микрофона адаптеру и выводит распознанный текст в реальном времени, включая промежуточные результаты. Браузеры разрешают доступ к микрофону только на страницах HTTPS или на `localhost`: в настройках экземпляра включите **HTTPS** и выберите сертификат, либо откройте страницу через обратный прокси-сервер с HTTPS.

Кнопка **Открыть тестовую страницу** в настройках экземпляра использует имя хоста, по которому браузер обращается к Admin, если Admin работает на том же хосте и не находится за обратным прокси-сервером. Если Admin открыт как `http://localhost:8081`, тестовая страница откроется как `http://localhost:9999/`, и микрофон работает без HTTPS. Кроме того, имя хоста лучше подходит к сертификату, чем IP-адрес. Статус в настройках экземпляра предупреждает, если браузер заблокирует микрофон по адресу тестовой страницы, и сама тестовая страница тоже об этом сообщает.

Страница определяет конец фразы по простому уровню сигнала (**Тишина, которая завершает фразу**). На Raspberry Pi для промежуточных результатов лучше интервал 2-3 с, потому что каждый промежуточный результат распознаёт всю фразу заново.

## Словарь исправлений

Слова, которые модель регулярно распознаёт неверно, можно заменить. Каждая строка содержит правильный текст и неправильные варианты, разделённые запятыми. Регистр букв, пробелы и дефисы не имеют значения (`io broker` заменяет также `IO-Broker`), и заменяются только целые слова.

## Настройки

| Отношение                    | стандарт                     | Значение                                                                                                                                                   |
| ---------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IP-адрес, порт               | 0.0.0.0, 9999                | Адрес сервера. 0.0.0.0 делает его доступным во всей сети                                                                                                   |
| Ключи API                    | пустой                       | Клиенты должны отправлять его как `Authorization: Bearer <key>`. Рекомендуется, если сеть не заслуживает доверия                                           |
| HTTPS                        | выкл.                        | Необходимо для работы микрофона тестовой страницы на других компьютерах                                                                                    |
| Каталог моделей              | `iobroker-data/voice/models` | Например, каталог на SSD. Он не входит в резервную копию ioBroker                                                                                          |
| Потоки ЦП                    | 0 (автоматически)            | Ядра минус 1, но не более 4. На загруженном хосте меньше потоков может работать быстрее                                                                    |
| Выгрузка после минут простоя | 0                            | Освобождает память, когда модель не используется. Повторная загрузка занимает несколько секунд                                                             |
| Проверять свободную память   | вкл.                         | Не загружает модель при свободной памяти менее 1,1 ГБ                                                                                                      |
| Максимальная длина аудио     | 300 с                        |                                                                                                                                                            |
| Путь к ffmpeg                | пустой                       | Для форматов, кроме WAV. Если поле пусто, используется загруженный ffmpeg, иначе `ffmpeg` из пути поиска. Кнопки **Проверить ffmpeg** и **Скачать ffmpeg** |

## Точки данных

| Точка данных                                                       | Значение                                                                                   |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `info.connection`                                                  | Распознавание речи доступно                                                                |
| `info.status`                                                      | `starting`, `downloading`, `verifying`, `loading`, `ready`, `idle` (выгружена) или `error` |
| `info.lastError`                                                   | Последняя ошибка                                                                           |
| `info.modelProgress`                                               | Прогресс загрузки в %                                                                      |
| `info.endpoint`                                                    | Адрес API                                                                                  |
| `stats.lastText`                                                   | Последний распознанный текст (можно отключить)                                             |
| `stats.lastAudioSeconds`, `stats.lastInferenceMs`, `stats.lastRtf` | Длительность, время вычислений и коэффициент реального времени последнего распознавания    |
| `stats.requests`                                                   | Количество распознаваний                                                                   |
| `stats.queue`                                                      | Ожидающие запросы                                                                          |

## Принцип работы

Адаптер запускает модель в отдельном процессе Node.js. Сбой ONNX Runtime не завершает адаптер, а при выгрузке память освобождается полностью. Одновременно выполняется только одно распознавание. Полные записи (API, sendTo) обрабатываются раньше промежуточных результатов тестовой страницы. Если клиент перестаёт ждать, его запрос удаляется из очереди.

## Лицензия и модель

Адаптер распространяется под лицензией MIT. Модель [nvidia/parakeet-tdt-0.6b-v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) публикует NVIDIA под лицензией [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/). Адаптер использует ONNX-конвертацию [ysdede/parakeet-tdt-0.6b-v3-onnx](https://huggingface.co/ysdede/parakeet-tdt-0.6b-v3-onnx) и [parakeet.js](https://github.com/ysdede/parakeet.js) (MIT). Модель [nvidia/canary-1b-v2](https://huggingface.co/nvidia/canary-1b-v2) также публикует NVIDIA под лицензией [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/). Адаптер использует ONNX-конвертацию [istupakov/canary-1b-v2-onnx](https://huggingface.co/istupakov/canary-1b-v2-onnx) и запускает её так же, как [onnx-asr](https://github.com/istupakov/onnx-asr).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.2.0 (2026-11-18)

- (@sadam6752-tech) A second speech recognition model, NVIDIA Canary 1B v2 (setting "Speech recognition model"): it is told the language of the speech (`language` of `sendTo`, of the OpenAI API, of `start` of the live test and of `hello` of the WebSocket; ioBroker.assistant sends the language of the wake word), so accented speech stays in its language instead of turning into English or Cyrillic words; about twice the time of Parakeet

### 0.1.8 (2026-11-17)

- (@GermanBluefox) Fixed the findings of the repository checker: responsive sizes in the admin, missing translations, Dependabot auto-merge workflow and old news entries (#7)
- (@GermanBluefox) `common.webComponents` carries the short form of the wake word manifest (tag, name, icon, size), so that VIS-2, Aura and other hosts can list the widget before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 0.1.7 (2026-11-16)

- (@GermanBluefox) **Renamed from ai-parakeet to voice.** A new instance takes over the settings, the downloaded model, the Piper files and the uploads of `ai-parakeet.<n>` with the same number, see Moving from ai-parakeet

### 0.1.6 (2026-11-16)

- (@GermanBluefox) The wake word widget can send recognized text to ioBroker.assistant (`ask`) as an alternative to smart-text2command
- (@GermanBluefox) Removed the npm workspace, so the release script works again

### 0.1.5 (2026-11-16)

- A "wakeword" widget has been added as a web component capable of communicating with "smart-text2command." It is designed to be extensible for communication with the assistant adapter or other adapters.
- An ioBroker "wakeword" function with improved detection performance has been integrated.
- A chat display has been added.
- Speech synthesis for audio output via the browser has been implemented.
- An option to select the voice used for speech synthesis has been added.
- "Piper TTS" has been integrated on the server side; audio data can be requested using the "sendTo" command.
- Speech synthesis options (browser/server) have been added for clients that do not support native speech synthesis.
- (GermanBluefox) Removed the prepublishOnly script and added CHANGELOG_OLD.md and the dependabot automerge workflow (#5)

## License

MIT License

Copyright (c) 2026 oweitman <oweitman@gmx.de>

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