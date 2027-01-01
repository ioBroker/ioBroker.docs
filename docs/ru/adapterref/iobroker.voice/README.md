---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.voice.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.voice.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.voice/workflows/Test%20and%20Release/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.voice/README.md
title: ioBroker.voice
hash: keykhA5/KuYFvbbFBfDPx8OnEQgy5Td1N7zzDLnHtDQ=
---
![логотип](../../../de/admin/voice.svg)

# ioBroker.voice

Локальное офлайн-голосовое управление для ioBroker: распознавание речи с помощью [TinyASR](https://huggingface.co/TelegramMessenger/TinyASR), [NVIDIA Parakeet TDT 0.6B v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) или [NVIDIA Canary 1B v2](https://huggingface.co/nvidia/canary-1b-v2), синтез речи с помощью [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) или [Piper](https://github.com/rhasspy/piper) и микрофон с wake word для VIS-2. Всё работает на процессоре хоста ioBroker. Облако, видеокарта и Docker не нужны.

До версии 0.1.x этот адаптер назывался **ai-parakeet**, см. [Переход с ai-parakeet](#umstieg-von-ai-parakeet).

- **До 32 языков** (немецкий, английский, французский, итальянский, испанский, нидерландский, польский, русский, украинский, португальский, китайский и другие) с пунктуацией и учётом регистра. TinyASR и Canary получают язык от вызывающей стороны, Parakeet определяет его сам, см. [Модель распознавания речи](#modell-der-spracherkennung)
- **API, совместимый с OpenAI** `POST /v1/audio/transcriptions`: всё, что может использовать API Whisper от OpenAI, может использовать и этот адаптер, например [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant)
- **sendTo** для скриптов, например, чтобы расшифровывать голосовые сообщения
- **Живой тест** микрофона в настройках экземпляра и **тестовая страница** с распознаванием в реальном времени в браузере
- **Словарь исправлений** для слов, которые модель не знает
- **Синтез речи** с помощью Supertonic 3 (десять голосов, каждый говорит на 31 языке) или Piper, а также **микрофон с распознаванием ключевого слова** для VIS-2, который может отправлять текст в smart-text2command или ioBroker.assistant (подробности в [английском описании](https://github.com/ioBroker/ioBroker.voice/blob/main/README.md))

## Переход с ai-parakeet

Установите **voice** и создайте экземпляр с тем же номером, что и у старого (`voice.0` для `ai-parakeet.0`). При первом запуске

- однократно перенимает настройки из `ai-parakeet.0`, оставляет Parakeet в качестве модели распознавания речи, останавливает этот экземпляр (оба использовали бы один и тот же порт) и перезапускает его,
- перемещает загруженную модель из `iobroker-data/ai-parakeet/models` в `iobroker-data/voice/models`, поэтому 670 МБ не загружаются повторно (заданная в настройках папка модели остаётся как есть),
- перемещает среду выполнения Piper, голоса Piper и загруженный ffmpeg из `iobroker-data/ai-parakeet.0` в `iobroker-data/voice.0`,
- копирует загруженные модели wakeword и голоса Piper.

Вручную нужно изменить:

- Скрипты: `sendTo('ai-parakeet.0', …)` заменяется на `sendTo('voice.0', …)`,
- VIS-2: в виджете wakeword выберите экземпляр вместо `voice`,
- ioBroker.assistant: для распознавания речи выберите экземпляр `voice` (нужна версия Assistant, которая знает `voice`).

После этого удалите экземпляр `ai-parakeet.0` и адаптер ai-parakeet.

## Скорость и память

| Модель                 | Загрузка                           | Оперативная память |
| ---------------------- | ---------------------------------- | ------------------ |
| TinyASR (по умолчанию) | 3 МБ и 32-38 МБ на языковую группу | около 300 МБ       |
| Parakeet TDT 0.6B v3   | 670 МБ                             | около 1,1 ГБ       |
| Canary 1B v2           | 1 ГБ                               | около 1,7 ГБ       |

На Intel Core i9-14900HX с 4 потоками TinyASR распознал команду длительностью 5,7 секунды за 0,28 с, а Parakeet за 0,21 с; загрузка TinyASR заняла 0,4 с, Parakeet 2,8 с. На Raspberry Pi TinyASR пока не измерялся.

Измеренное время Parakeet для команды длительностью от 3 до 6 секунд:

| Хост                                        | Потоки ЦП | Время вычислений | Коэффициент реального времени |
| ------------------------------------------- | --------- | ---------------- | ----------------------------- |
| Raspberry Pi 5 (8 ГБ), с работающим Frigate | 3         | 0,5 - 1,1 с      | около 0,2                     |
| Intel Core i9-14900HX                       | 4         | 0,1 - 0,3 с      | около 0,03 - 0,05             |

Коэффициент реального времени - это время вычислений, делённое на длительность аудио: 0,2 означает, что 10 секунд речи распознаются за 2 секунды. Raspberry Pi 4, вероятно, тоже подойдёт, но не измерялась и заметно медленнее. 32-битные системы не поддерживаются.

## Модель распознавания речи

Настройка **Модель распознавания речи** на вкладке **Модель** выбирает модель:

- **TinyASR** (по умолчанию) компактен и получает язык от вызывающей стороны, поэтому речь с акцентом остаётся в своём языке. Он знает 32 языка: африкаанс, албанский, боснийский, болгарский, китайский, датский, немецкий, английский, эстонский, финский, французский, греческий, исландский, итальянский, хорватский, латышский, литовский, македонский, нидерландский, норвежский, польский, португальский, румынский, русский, шведский, сербский, словацкий, словенский, испанский, чешский, украинский и венгерский. Мальтийский могут только две другие модели.
- **Parakeet TDT 0.6B v3** определяет язык самостоятельно. При коротких командах с акцентом он иногда выбирает неверный язык и пишет английские или кириллические слова.
- **Canary 1B v2** получает язык заранее, поэтому речь с акцентом остаётся на своём языке. Ему нужно около 1 ГБ места на диске, около 1,7 ГБ оперативной памяти и примерно вдвое больше времени вычислений, чем у Parakeet (коэффициент реального времени 0,155 вместо 0,068 на Intel Core i9-9900K с 4 потоками).

Уже существующий экземпляр сохраняет свою модель; TinyASR - это только значение по умолчанию для новых экземпляров.

TinyASR и Canary получают язык от вызывающей стороны в виде кода ISO 639-1 (`de`, `en`, `ru`, …; `de-DE` тоже допустим): поле `language` в [API, совместимом с OpenAI](#openai-kompatible-api), `language` от [`sendTo('transcribe')`](#sendto), от `start` в [живом тесте](#live-test-im-admin) и от `hello` через WebSocket тестовой страницы. ioBroker.assistant передаёт язык своей активационной фразы. Запрос без языка или с языком, который модель не знает, распознаётся на системном языке. Живой тест в админке, тестовая страница и виджет wake word для VIS-2 язык не передают. TinyASR и Canary сами язык не определяют: речь на языке, отличном от указанного, распознаётся неверно. Parakeet игнорирует язык.

TinyASR имеет по одной модели на языковую группу, например, одну для немецкого и французского. Модель системного языка загружается при первом запуске. Первый запрос на языке из другой группы запускает загрузку её модели и получает ответ с ошибкой (`503`, "is being downloaded"); после загрузки язык работает. В оперативной памяти одновременно остаются не более трёх таких моделей.

TinyASR находится в подкаталоге `tinyasr` каталога моделей. Без доступа в интернет скопируйте файлы вручную туда: [`tinyasr-mt-relaxed.wasm`](https://github.com/dkaraush/tinyasr/blob/39021c5372df3d311c9968583c60331e03ab097b/web/tinyasr-mt-relaxed.wasm) и `silero_vad.onnx.gz` в `tinyasr`, а модель каждого нужного языка в подкаталог с её именем, например `tinyasr/fr-de/fr-de.tzf.gz`. Модели и `silero_vad.onnx.gz` лежат на [Hugging Face](https://huggingface.co/TelegramMessenger/TinyASR/tree/7a22af6ecb5b28aab96afb92be6b528b079a4d7d/models). Настройка **Адрес загрузки** не действует для движка `tinyasr-mt-relaxed.wasm`, он всегда загружается из `raw.githubusercontent.com`.

Canary загружается в подкаталог `canary-1b-v2` каталога моделей; Parakeet остаётся на месте. Невыбранная модель не удаляется: чтобы освободить место, удалите её файлы вручную. Записи длиннее 30 с Canary распознаёт окнами по 30 с, и он не выдаёт времена по каждому предложению: `segments`, `verbose_json`, `srt` и `vtt` получают один сегмент на окно.

Без доступа в интернет скачайте `encoder-model.int8.onnx`, `decoder-model.int8.onnx` и `vocab.txt` с [istupakov/canary-1b-v2-onnx](https://huggingface.co/istupakov/canary-1b-v2-onnx/tree/5ebc1520cef7b6b318b3526ad17adbfe00bc1bfc) и скопируйте их в подкаталог `canary-1b-v2` каталога моделей.

### Модель для каждого языка

Таблица **Модель для каждого языка** назначает языку модель, отличную от основной, например `de` → TinyASR, а Canary распознаёт всё остальное. Изначально она пуста, и тогда основная модель распознаёт все языки.

- Учитывается язык запроса, иначе язык системы. Он никогда не угадывается по аудио, даже при Parakeet в качестве основной модели: при строке `de` → TinyASR в немецкой системе каждый запрос без языка уходит в TinyASR.
- Это относится к `sendTo('transcribe')`, API, совместимому с OpenAI, и живому распознаванию. Ответ `sendTo('transcribe')` указывает в `model` использованную модель.
- Каждая модель из таблицы загружается рядом с основной моделью в собственном процессе и требует собственной памяти. Пока одна модель загружается или выходит из строя, остальные языки продолжают работать; на другую модель автоматического переключения нет.
- Статус на вкладке **Сервер** показывает по одной строке для каждой дополнительной модели. Состояния `info.*` относятся к основной модели.
- Тестовая страница предлагает также языки из таблицы. Если основная модель - Parakeet, там дополнительно появляется **определяется автоматически**, если только у системного языка нет строки в таблице.

Модели TinyASR для языков из таблицы загружаются при запуске, а не при первом запросе. Если одной из них нет или её загрузка не удалась, языки, чьи модели есть, продолжают работать; нужна только та модель, с которой запускается TinyASR: модель системного языка или модель первой строки, если TinyASR является дополнительной моделью, а у системного языка нет для неё строки. Если модель не может работать с языком своей строки, строка игнорируется; об этом написано в журнале.

## Требования

- 64-битный Linux, Windows или macOS (x64 или arm64), Node.js 22 или новее
- Для TinyASR нужно не менее 500 МБ свободной оперативной памяти, для Parakeet - 1,5 ГБ, для Canary - 2 ГБ.
- Примерно 40 МБ дискового пространства на языковую группу для TinyASR, примерно 700 МБ для Parakeet, примерно 1 ГБ для Canary. На Raspberry Pi рекомендуется SSD.
- Требуется доступ к `huggingface.co`, для TinyASR также к `raw.githubusercontent.com`, при первом запуске (или скопируйте файлы модели вручную, см. ниже).
- js-controller 6 или новее, admin 7.6.20 или новее

**Linux на x64:** при установке `onnxruntime-node` дополнительно загружает примерно 200 МБ библиотек CUDA с nuget.org. Адаптер их не использует. Чтобы этого избежать, задайте при установке переменную окружения `ONNXRUNTIME_NODE_INSTALL=skip`. На ARM (Raspberry Pi) и Windows ничего не загружается дополнительно.

## Обстановка

1. Установите адаптер и создайте экземпляр на хосте, на котором должно работать распознавание речи. В многохостовой системе это может быть другой хост, чем тот, на котором работает ioBroker.assistant.
2. При первом запуске адаптер загружает модель (TinyASR примерно 40 МБ, Parakeet примерно 670 МБ, Canary примерно 1 ГБ) и проверяет контрольные суммы SHA-256. Вкладка **Сервер** в настройках экземпляра показывает ход загрузки. Прерванная загрузка продолжается с места остановки.
3. Затем модель загружается (несколько секунд), статус становится `ready`.

Если у хоста нет доступа в интернет, файлы TinyASR и Canary находятся по ссылке [Модель распознавания речи](#modell-der-spracherkennung). Для Parakeet скачайте три файла `encoder-model.int8.onnx`, `decoder_joint-model.int8.onnx` и `vocab.txt` из [ysdede/parakeet-tdt-0.6b-v3-onnx](https://huggingface.co/ysdede/parakeet-tdt-0.6b-v3-onnx/tree/e5356bf6e24bdb7a269536b0e9e7869bc034b893) и скопируйте их в каталог модели. Адаптер проверит их при следующем запуске.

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
language=<de, en, ru, ...>                                (optional; wählt das Modell, für TinyASR und Canary)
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

Ответ содержит `text` (с исправлениями), `rawText` (как распознано моделью), `model` (модель, которая распознала речь), `audioSeconds`, `inferenceMs` и `queueMs`. С `segments: true` дополнительно возвращаются предложения с временем начала и конца. `language: 'de'` выбирает [модель языка](#modell-pro-sprache) и сообщает язык TinyASR и Canary; Parakeet его игнорирует.

`sendTo('voice.0', 'getEndpoint', {}, console.log)` возвращает адрес API.

## Тест в реальном времени в админке

Вкладка **Живой тест** в настройках экземпляра записывает звук с микрофона прямо здесь и показывает распознанный текст в реальном времени, с промежуточными результатами, текстом с исправлениями и без них, а также временем обработки. Аудио передаётся по соединению администратора (`sendTo`), а не на сервер адаптера: серверу для этого не нужны HTTPS и API-ключ, и это работает даже тогда, когда порт сервера занят. Браузер всё же разрешает микрофон только в том случае, если сам администратор открыт по HTTPS или на `localhost`; в противном случае вкладка сообщит об этом и предложит тестовую страницу, которая открывается по HTTPS.

Вкладка является веб-компонентом [`@iobroker/web-components`](https://github.com/ioBroker/web-components) (`admin/webcomponents/voice-live.json`) и требует админку, которая её отображает. Другие хосты веб-компонентов тоже могут её показывать; их настройка **Экземпляр** выбирает экземпляр.

Тест в реальном времени отправляет 16-битное аудио сообщениями примерно по 0,2 с (около 32 КБ/с) и с каждым ответом получает новые результаты:

```js
sendTo('voice.0', 'live', { action: 'start', language: 'de' });   // → { id, sampleRate, corrections }; language ist optional
sendTo('voice.0', 'live', { action: 'audio', id, seq: 1, pcm });  // pcm: 16 kHz mono 16 Bit LE als base64 → { events }
sendTo('voice.0', 'live', { action: 'stop', id, seq: 2 });        // → { events }
sendTo('voice.0', 'live', { action: 'poll', id });                // → { events }, bis ein Ereignis "done" oder "error" kommt
```

`{ action: 'info' }` возвращает языки (`languages`), которые можно указать модели (`default` и `list`; без `default` язык запроса без указания определяется автоматически; `null`, если ни одной модели не передан язык). Пока модель языка загружается, `start` возвращает `error` и ход загрузки в процентах как `preparing`: тогда запрос нужно повторить.

Сессия без сообщений в течение 15 с отбрасывается.

## Тестовая страница

С опцией **Включить тестовую страницу** сервер по адресу `https://<host>:9999/` показывает страницу, которая передаёт аудио с микрофона адаптеру и выводит распознанный текст в реальном времени, с промежуточными результатами. Браузеры разрешают микрофон только на страницах HTTPS или на `localhost`. Поэтому сервер принимает HTTPS на своём порту даже тогда, когда опция **HTTPS** выключена, с сертификатом из настроек или со стандартным сертификатом ioBroker; страница, открытая через `http://`, сама переходит на HTTPS. Стандартный сертификат самоподписанный: подтвердите предупреждение браузера один раз. API остаётся доступным по `http://`. С опцией **HTTPS** сервер принимает только HTTPS.

При использовании TinyASR и Canary на странице выбирается **произносимый язык**: модель ожидает именно этот язык и записывает всё остальное с ошибками. По умолчанию выбран системный язык, а браузер запоминает выбор. Если модель языка ещё не загружена, страница показывает ход загрузки и после неё запускает микрофон.

Кнопка **Открыть тестовую страницу** в настройках экземпляра использует имя хоста, по которому браузер обращается к администратору, если администратор работает на том же хосте и не находится за обратным прокси. Если администратор открыт как `http://localhost:8081`, тестовая страница открывается как `http://localhost:9999/`, и микрофон работает без HTTPS; в остальных случаях она открывается по HTTPS, даже если администратор использует HTTP. Имя хоста также лучше подходит к сертификату, чем IP-адрес. Статус в настройках экземпляра предупреждает, если браузер заблокирует микрофон по адресу тестовой страницы, и сама тестовая страница тоже об этом сообщает.

Страница определяет конец фразы по простому уровню сигнала (**Тишина, которая завершает фразу**). На Raspberry Pi для промежуточных результатов лучше интервал 2-3 с, потому что каждый промежуточный результат распознаёт всю фразу заново.

## Словарь исправлений

Слова, которые модель регулярно распознаёт неверно, можно заменить. Каждая строка содержит правильный текст и неправильные варианты, разделённые запятыми. Регистр букв, пробелы и дефисы не имеют значения (`io broker` заменяет также `IO-Broker`), и заменяются только целые слова.

## Настройки

| Отношение                    | стандарт                     | Значение                                                                                                                                                   |
| ---------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IP-адрес, порт               | 0.0.0.0, 9999                | Адрес сервера. 0.0.0.0 делает его доступным во всей сети                                                                                                   |
| Ключи API                    | пустой                       | Клиенты должны отправлять его как `Authorization: Bearer <key>`. Рекомендуется, если сеть не заслуживает доверия                                           |
| HTTPS                        | выкл.                        | Принимать только HTTPS. Если опция выключена, сервер принимает HTTP, а для микрофона тестовой страницы также принимает HTTPS на том же порту.              |
| Каталог моделей              | `iobroker-data/voice/models` | Например, каталог на SSD. Он не входит в резервную копию ioBroker                                                                                          |
| Потоки ЦП                    | 0 (автоматически)            | Ядра минус 1, но не более 4. На загруженном хосте меньше потоков может работать быстрее                                                                    |
| Выгрузка после минут простоя | 0                            | Освобождает память, когда модель не используется. Повторная загрузка занимает несколько секунд                                                             |
| Проверять свободную память   | вкл.                         | Модель не загружается, если свободной памяти меньше, чем ей нужно.                                                                                         |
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

Адаптер запускает модель в отдельном процессе Node.js. Падение движка не завершает адаптер, а при выгрузке модели память освобождается полностью. Одновременно выполняется только одно распознавание; полные записи (API, sendTo) выполняются раньше промежуточных результатов страницы тестирования. Если клиент прекращает ожидание, его запрос удаляется из очереди.

## Лицензия и модель

Адаптер распространяется под лицензией MIT. [TinyASR](https://github.com/dkaraush/tinyasr) распространяется вместе с движком и моделями под лицензией [GPL-3.0](https://github.com/dkaraush/tinyasr/blob/main/LICENSE). Он не входит в состав адаптера: при использовании он загружается от своих авторов и работает в отдельном процессе. Модель [nvidia/parakeet-tdt-0.6b-v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) публикуется NVIDIA под лицензией [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/); адаптер использует ONNX-конвертацию [ysdede/parakeet-tdt-0.6b-v3-onnx](https://huggingface.co/ysdede/parakeet-tdt-0.6b-v3-onnx) и [parakeet.js](https://github.com/ysdede/parakeet.js) (MIT). Модель [nvidia/canary-1b-v2](https://huggingface.co/nvidia/canary-1b-v2) также публикуется NVIDIA под лицензией [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/); адаптер использует ONNX-конвертацию [istupakov/canary-1b-v2-onnx](https://huggingface.co/istupakov/canary-1b-v2-onnx) и запускает её так же, как [onnx-asr](https://github.com/istupakov/onnx-asr).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.5.1 (2026-12-29)

- (@GermanBluefox) If admin is opened over HTTP, the tab "Live test" says that the microphone does not work there and offers the test page, which opens with HTTPS

### 0.5.0 (2026-12-29)

- (@sadam6752-tech) New table "Model per language": a language can have another speech recognition model than the main one, e.g. German TinyASR and everything else Canary. It is empty by default, then nothing changes

### 0.4.0 (2026-12-28)

- (@GermanBluefox) A third speech recognition model, TinyASR, is the default of new instances: 32 languages, about 35 MB per language group and about 300 MB of memory. It is told the language of the speech; a request without one is recognised in the language of the system. Existing instances keep their model
- (@GermanBluefox) The test page opens with HTTPS even if admin and the API use HTTP, so the browser allows the microphone: the port of the server accepts both
- (@GermanBluefox) The test page and the tab "Live test" show which language the model expects and let you choose another one; the status in the settings names the expected language, too

### 0.3.0 (2026-12-25)

- (@GermanBluefox) Speech synthesis with Supertonic 3: ten voices that speak 31 languages each and sound more natural than Piper (`synthesize` with `voice: 'supertonic:F1'` and `language`)
- (@GermanBluefox) The tab "Speech synthesis" of the settings can speak a text in the browser, with the voice and the quality steps of the form

### 0.2.0 (2026-11-18)

- (@sadam6752-tech) A second speech recognition model, NVIDIA Canary 1B v2 (setting "Speech recognition model"): it is told the language of the speech (`language` of `sendTo`, of the OpenAI API, of `start` of the live test and of `hello` of the WebSocket; ioBroker.assistant sends the language of the wake word), so accented speech stays in its language instead of turning into English or Cyrillic words; about twice the time of Parakeet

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