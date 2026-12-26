---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/sharedcommands.md
title: Общие команды
lastChanged: 19.12.2026
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
hash: QMTw9o2gKUMKknJqzmXELWZEVH36CFPNVfjj8KGODJA=
---
# Общие команды для адаптеров ioBroker

Каталог из `sendTo` команд, которые могут использовать адаптеры одного типа: мессенджеры, колонки, медиаплееры, телевизоры, экраны, камеры, базы данных истории и так далее. Каждый адаптер выбирает подходящие ему команды, реализует их с именами, параметрами и ответами из этого документа и отмечает их в своём ответе `help`.

**Зачем.** Многие адаптеры уже отвечают на сообщение [`help`](/docs/dev/adapterhelp.md), поэтому агент (pi-agent, MCP-сервер) может узнать, что умеет каждый адаптер. Но ему всё равно приходится читать каждый текст справки и разбираться в именах команд каждого адаптера. Когда все плееры отвечают на `play {uri, device}`, а все камеры на `snapshot {camera}`:

- ioBroker.assistant может сам выполнять запросы вида "играть X на Y" или "показать камеру у двери на телевизоре" без облачной LLM и для каждого адаптера этого типа, без собственного парсера для каждого отдельного адаптера (как сейчас для Spotify, YouTube и home3d);
- pi-agent, который читает тексты справки, может обращаться со всеми адаптерами одного типа одинаково, а не по-своему для каждого адаптера;
- скрипты и агенты могут работать с новым адаптером, не изучая его;
- результат одного адаптера становится входными данными для другого: картинка из `camera.snapshot` или echarts сразу попадает в `message.send {file}` мессенджера или `screen.show {image}` дисплея.

**Статус:** предложение от ноября 2026 года. "Существующие" команды взяты из двух источников: тексты справки адаптеров (многие из них ещё не выпущены) и обработчики сообщений 103 адаптеров, прочитанные на GitHub (ветка по умолчанию) 21.11.2026. Эти 103 были выбраны после проверки всех 861 адаптера репозитория, из которых 387 принимают сообщения. "Кандидаты" - это адаптеры, которые могли бы реализовать команду, выбранные по их функциям; их код не проверялся, если только адаптер не указан в разделе "Существующие" где-либо ещё. Адаптеры меняются: что адаптер отвечает сейчас, указано в его собственном ответе `help`.

**Вашего адаптера нет или он указан неверно, либо команда должна выглядеть иначе?** Откройте issue или pull request для этой страницы. Каталог работает только тогда, когда он точно отражает то, что делают адаптеры.

**Условные обозначения**

- ✅ адаптер имеет команду с этим именем и этими параметрами (небольшие отличия указаны в скобках).
- ≈ адаптер делает то же самое под другим именем или с другими параметрами (названными в скобках). Простой шаг: добавить стандартное имя как алиас, который отображает параметры.
- 🔸 только через состояния, без ответа (состояние указано по имени).
- `[{value, label}]`: список, составленный для выбора в админке.

---

## Правила для всех команд

1. **Имена** точно такие, как здесь (camelCase). Адаптер, у которого уже есть такая команда под другим именем, сохраняет её и добавляет стандартное имя как алиас. Алиас принимает параметры и даёт ответ из этого каталога; старое имя сохраняет свой ответ для старых скриптов. Если короткое имя уже занято командой с другим ответом (`send` в telegram возвращает число), адаптер добавляет **полное имя** как алиас: `{command: 'message.send', standard: 'message.send'}`. Полное имя никогда не конфликтует со старой командой, и клиент отправляет то, что указано в ответе справки `command`.
2. **Отметьте это в `help`.** В списке `commands` ответа справки команда, которая соответствует этому каталогу, получает `standard: "<family>.<command>"`, например `{command: 'snapshot', write: false, standard: 'camera.snapshot'}`. Клиент находит каждый экземпляр, который может что-то делать, запрашивая `help` у всех экземпляров с `common.supportedMessages.help` и фильтруя по `standard`. Семейство нужно потому, что одно и то же имя означает разное: `getEvents` календаря - это не `getEvents` камеры. Всё остальное остаётся как описано в [сообщении `help`](/docs/dev/adapterhelp.md).
3. **Параметры**: имена, указанные здесь (`?` = необязательный). Дополнительные параметры адаптера допустимы; неизвестные игнорируются, а не отклоняются.
4. **Ответы**: успех = объект без `error` (не `error: null` и не `error: false`). Ошибка = `{error: "<text for a human>", reason?: "<CODE>"}` - не `err` и не `error_message`, и не объект `Error` (после JSON он приходит как `{}`). Распространённые коды: `NOT_CONNECTED` (устройство или сервис недоступны), `NOT_FOUND` (неизвестное устройство или элемент; добавьте `candidates: [names]`), `AMBIGUOUS` (имя подходит к нескольким; `candidates`), `NOT_SUPPORTED` (это устройство не может этого сделать или команда неизвестна), `NOT_ALLOWED` (настройки это запрещают), `BAD_REQUEST` (параметр отсутствует или неверен), `TIMEOUT`, а также коды самого адаптера. Каждое сообщение с callback получает ответ, в том числе при ошибках и для неизвестных команд - иначе вызывающая сторона ждёт весь свой таймаут. Команда с эффектом выполняется и тогда, когда вызывающая сторона не передала callback.
5. **Устройства и места**: `device` (или `camera`, `screen`, `lock` …) = ID, который использует адаптер, или имя, которое даёт пользователь, сравниваются без учёта регистра; точное имя важнее частичного; если подходит несколько, то `AMBIGUOUS`. `room` = комната ioBroker (`enum.rooms.kitchen`) или её имя. Списки отвечают `{<things>: [{id, name, room?, …}]}`.
6. **Время**: `start`, `end`, `at` как миллисекунды с 1970 года или текст в формате ISO 8601 (без часового пояса = локальное время хоста); длительности в `seconds`. Время в ответах: миллисекунды с 1970 года.
7. **Изображения и файлы**: ответ содержит `{data, contentType}`, `data` = base64 без префикса `data:` (как это делает frigate; echarts возвращает data URL). Не Node.js Buffer (он приходит как `{type: 'Buffer', data: [bytes]}`) и не путь к файлу на диске хоста (вызывающая сторона может работать на другом хосте). Опция `fileName` также сохраняет файл в файлы адаптера и отвечает `file: "<adapter>.<n>/<path>"`, что мессенджер отправляет как `iobfile://<file>`. Видео только как `file`, никогда как данные в шине сообщений. Параметр, который принимает изображение или файл (`image`, `file`), принимает data URL, base64 с `contentType`, путь `iobfile://` или URL http(s).
8. **Язык**: тексты, которые создаёт адаптер (описания, озвученные тексты), на языке `language?` (ISO 639-1), по умолчанию - системный язык.
9. **Ответ, когда действие выполнено или отклонено, а не когда оно отправлено**: `play` отвечает, когда устройство воспроизвело, `show` - когда экран показал. Если это занимает больше примерно 15 с, ответьте `{ok: true, pending: true}` и завершите в фоновом режиме.
10. **Состояний достаточно**, если у адаптера есть одно состояние на каждое значение с ролью, которую определяет детектор типа (`media.play`, `level.volume`, `switch.lock` …): ассистент и MCP-сервер находят и записывают их самостоятельно. Команда нужна для того, что состояние не умеет: поиск, списки, параметры, несколько значений сразу, ответ о том, сработало ли действие.
11. ** `write: true` ** для каждой команды с побочным эффектом. Команды, которые обращаются к другим людям (send, call), открывают двери или удаляют данные, выполняются только по явной просьбе пользователя: укажите это в разделе «How to talk to the user» текста справки.

---

## Обзор

| Семья                                                 | Команды                                                                                                              | Существующие (✅ / ≈)                                                                                                                                                                     | Кандидаты                                                                                                                         |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [message](#message--messengers)                       | send, ask, getRecipients, edit, delete                                                                               | telegram, email, pushover, gotify, signal-cmb, whatsapp-cmb, matrix-org, max, discord, ntfy-client, pushsafer, sevenio, gsmsms, pushbullet, telegrammenu2, notification-manager, lupusec | synochat, alexa2                                                                                                                  |
| [speech](#speech--speakers-and-voice-assistants)      | speak, playSound, ask, synthesize                                                                                    | sayit, hannah, assistant, sonos, alexa2, heos, mpd, awtrix-light, awtrix-ng, assistant-satellite, cloud                                                                                  | alexa2, sonos, chromecast, music-assistant, squeezeboxrpc, wallpanel                                                              |
| [media](#media--music-and-video)                      | getPlayers, search, getMedia, play, nowPlaying                                                                       | spotify-premium, music-assistant, sonos, squeezeboxrpc, plex                                                                                                                             | youtube-remote, chromecast, kodi, emby, jellyfin, heos, musiccast, mpd, synology                                                  |
| [tv](#tv--tvs-set-top-boxes-sticks)                   | getApps, launchApp, getChannels, setChannel, getInputs, setInput, remote, power                                      | samsung\_tizen, sony-bravia, panasonic-viera, samsung-mdc                                                                                                                                | lgtv, androidtv, firetv, philips-tv, enigma2, harmony, playstation, pjlink                                                        |
| [screen](#screen--dashboards-displays-tvs-as-screens) | getScreens, show, ask, hide, screenshot                                                                              | aura, vis-2 🔸, home3d 🔸, awtrix-light, awtrix-ng, lametric, satellite-display, iqontrol, nspanel-lovelace-ui, lovelace, kodi, emby, jellyfin, enigma2, puppeteer, phantomjs            | satellite-display, vis-2, home3d, chromecast, androidtv, firetv, lgtv, fullybrowser, lovelace, jarvis, webui, wallpanel           |
| [camera](#camera)                                     | getCameras, snapshot, getStreamUrl, getEvents, identify, getPresets, gotoPreset, pauseNotifications, record, getClip | cameras, frigate, onvif, synology, agent-dvr, cam-recorder, bosch-smart-home-camera, reolink, unifi-protect, eusec                                                                       | ring, tapo, netatmo, doorbird, motioneye, face                                                                                    |
| [history](#history--history-databases)                | aggregate, lastChange, getEvents (+ getHistory)                                                                      | sql, recorder, history, influxdb, victoriametrics, homee, echarts, eventlist                                                                                                             | history, influxdb, sql, recorder, victoriametrics, eventlist                                                                      |
| [calendar](#calendar--calendars-and-days)             | addEvent, getEvents, …, isHoliday, getPickups                                                                        | fullcalendar, webcal, icloud                                                                                                                                                             | ical, feiertage, trashschedule                                                                                                    |
| [энергия](#energy)                                    | getForecast, getPrices, cheapest, getEnergy, chargePlan, batteryMode                                                 | sourceanalytix                                                                                                                                                                           | pvforecast, solarwetter, tibberlink, awattar, corrently, evcc, easee, tesla-motors, sun2000, statistics                           |
| [vehicle](#vehicle--cars-and-wallboxes)               | getVehicles, getStatus, lock, climate, charge, setChargeLimit, setChargeCurrent, signal, refresh                     | volvo; tesla-motors 🔸, porsche 🔸, renault 🔸, easee 🔸                                                                                                                                 | tesla-motors, volvo, porsche, renault, easee, vw-connect                                                                          |
| [weather](#weather)                                   | getForecast, getWarnings                                                                                             | —                                                                                                                                                                                        | open-meteo-weather, brightsky, openweathermap, accuweather, daswetter, dwd, nina                                                  |
| [presence](#presence--people)                         | getPersons, getLocation                                                                                              | tr-064, teltonika, icloud                                                                                                                                                                | unifi-network, ping, residents, geofency, life360ng, traccar, fb-checkpresence, google-sharedlocations2, espresense, tractive-gps |
| [network](#network)                                   | getClients, guestWifi, wake, ping                                                                                    | tr-064, unifi-network, net-tools, ping, fb-checkpresence                                                                                                                                 | mikrotik, unifi-network, teltonika                                                                                                |
| [robot](#robot--vacuums-and-mowers)                   | getRobots, getRooms, clean, pause, stop, home, getStatus                                                             | mihome-vacuum, roborock, roomba                                                                                                                                                          | dreame, valetudo, ecovacs-deebot, worx, sunseeker                                                                                 |
| [access](#access--locks-and-codes)                    | createCode, getCodes, updateCode, deleteCode, getAccessLog                                                           | tedee, wiegand-tcpip                                                                                                                                                                     | nuki-extended, ekey                                                                                                               |
| [сигнализация](#alarm--alarm-panels)                  | getStatus, arm, disarm                                                                                               | lupusec 🔸                                                                                                                                                                               | lupusec                                                                                                                           |
| [список](#list--shopping-and-to-do-lists)             | getLists, getItems, addItem, updateItem, completeItem, removeItem                                                    | shoppingroute, icloud, kanban                                                                                                                                                            | bring, todoist2, alexa2, kitchenowl, alexa-shoppinglist                                                                           |
| [устройство](#device--pairing-and-maintenance)        | startPairing, renameDevice, identify, removeDevice, getGroups, getUpdates, installUpdate, startBackup, getBackups    | zigbee, tr-064, assistant, aura, backitup, deconz, homekit-controller, tradfri, growatt                                                                                                  | zigbee2mqtt, hue, hm-rpc, zwave2, matter, shelly, esphome                                                                         |
| [документы](#docs--documents-and-mail)                | searchDocuments, getDocument, getMails                                                                               | paperless-ngx, imap, icloud                                                                                                                                                              | paperless-ngx, imap                                                                                                               |
| [телефон](#phone--calls)                              | call, hangup, getCalls                                                                                               | asterisk-docker, telegram, sevenio                                                                                                                                                       | tr-064                                                                                                                            |

В конце: [дополнительные предложения по семейству](#more-family-proposals), [идеи для отдельных адаптеров](#ideas-for-single-adapters)
и [как ioBroker.assistant использует каталог](#how-iobrokerassistant-uses-the-catalog).

---

## message - мессенджеры

### `message.send {text, recipient?, title?, file?, files?, priority?}` — запись

Отправляет сообщение. `recipient`: id или имя из `getRecipients` (пользователь, чат или группа), по умолчанию - тот, что указан в настройках. `file`/`files`: изображения или файлы (правило 7), например, график из echarts или снимок с камеры.
Ответ `{ok: true, sent: <number of recipients>, id?}` - `id` сообщения, если у мессенджера он есть, для `edit` и `delete`.

Существующие (они отличаются в основном названиями текста и получателя - достаточно `text` и `recipient` в качестве псевдонимов):

- telegram `send {text, user?, chatId?, …}` ✅ (получатель = `user` / `chatId`; файлы как `iobfile://` текст)
- matrix-org `send` текст или `{text}` ✅
- max `send {userId? | chatId?, text?, image?, video?, audio?, file?}` ≈
- email `send {to?, subject?, text?, html?, attachments?}` ≈
- pushover `send {message, title?, priority?, device?, …}` ≈, gotify `send {message, title?, priority?}` ≈
- signal-cmb, whatsapp-cmb `send {text, phone?}` ≈
- discord `send {content, userId? | userTag? | userName? | serverId + channelId}` ≈ (получателя по умолчанию нет; файлы в `content.files` как путь или URL; отвечает `{result, messageId}`)
- ntfy-client `send {message, topic?, title?, priority?, attach?, attach_file?}` ≈ (`attach_file` = путь на хосте; отвечает на сообщение ntfy его `id`)
- pushsafer `send {message, title?, device?, priority?, picture?}` ≈ (отвечает `{}`)
- sevenio `send {to, text, from?}` ≈ (SMS; `to` = номер или имя контакта; отвечает необработанным результатом seven.io)
- gsmsms `send {recipient, text}` ≈ (SMS; никогда не отвечает), pushbullet любая команда `{message, title?, receiver?, file?}`
  ≈ (никогда не отвечает)
- lupusec `sms {number, text}`, `smsgw` ≈ (SMS через панель сигнализации; повторяет сообщение)
- telegrammenu2 `send {text, chatId? | user?}` ≈ (через telegram), `notify {area, type, text, file?}` ≈ (пользователям, которые подписались на зону)
- notification-manager `registerUserNotification {category, message}` ≈ (мессенджерам, назначенным для этой серьезности; без получателя)
- 🔸 discord `servers.<id>.channels.<id>.send` / `users.<id>.send` и `….sendFile`; synochat `<channel>.message` (его команда отправляет только в каналы, принимающие все сообщения, и никогда не отвечает); alexa2 `Contacts.<id>.textMessage`, `Commands.notification` (в приложение Alexa)

notification-manager находит мессенджеры по `common.supportedMessages.notifications` и отправляет им `sendNotification`: мессенджер с `message.send` должен отвечать и на это. Не являются мессенджерами: gotify-ws (пересылает сообщения Gotify одному мессенджеру) и telegram-menu (формирует меню и отправляет их через telegram); ни один из них не регистрирует обработчик сообщений.

Кандидаты: synochat (отправка в канал, с ответом), alexa2 (контакты).

### `message.ask {text, answers?, recipient?, timeoutSec?}` — запись

Отправляет вопрос и ждет ответа. `answers`: тексты для кнопок (если они есть у мессенджера); без них ответ - свободный текст. Ответ `{answer: "<text>", index?: <button, 0-based>, from?}` или `{timeout: true}`. `sendTo` вызывающей стороны должен ждать дольше, чем `timeoutSec` (по умолчанию 60).

Существующие:

- telegram `ask {text, user?, chatId?, reply_markup?}` ≈ (отвечает на сообщение Telegram или callback query, `"__timeout__"`)
- max `ask {userId | chatId, text, answers, timeout?}` ≈ (отвечает `{data: index as text, text, …}`, `{timeout: true}`)
- discord `awaitMessageReaction {messageId, timeout}` ≈ (эмодзи-реакции на ранее отправленное сообщение; мс, не более 60 с; по истечении времени - пустой `reactions`)
- telegrammenu2 `awaitReply {user, scriptId, cmd, text?}` ≈ (сразу отвечает `{ok}`; ответ передается скрипту)

Кандидаты: matrix-org, discord (текстовые ответы), ntfy-client (кнопки действий и тема для ответа), sevenio и gsmsms (входящие SMS), synochat. (signal-cmb и whatsapp-cmb отправляют через CallMeBot и не могут принимать сообщения; pushsafer позволяет пользователю ответить, но адаптер ответы не читает.)

### `message.getRecipients {}` — чтение

Ответ `{recipients: [{id, name, kind: 'user' | 'group' | 'chat', default?: true}]}`. С ним "напиши Anna, что я приду позже" находит чат Anna без угадывания.

Существующие:

- discord `getNotificationTargets` ≈ (`[{label, value}]` для администратора; канал - `serverId/channelId`)
- sevenio `get_contacts` ≈ (необработанные контакты seven.io; `send {to}` принимает их имена)

Кандидаты: telegram, max, matrix-org, pushover (устройства), email (адреса из настроек), signal-cmb и
whatsapp-cmb (номера из настроек), ntfy-client (темы из настроек), pushsafer (устройства и группы по ключу),
pushbullet (устройства аккаунта), telegrammenu2 (пользователи), synochat (каналы), alexa2 (контакты).

### `message.edit {id, text, recipient?}` / `message.delete {id, recipient?}` — запись

Изменяет или удаляет ранее отправленное сообщение; `id` берётся из ответа `send`. Подходит для сообщения, которое меняется позже («входная дверь открыта» → удаляется, когда дверь снова закрыта).

Существующие: discord `editMessage {messageId, content, …}` ≈ и `deleteMessage {messageId, …}` ≈ (`send` отвечает
`messageId`); ntfy-client `delete {sequence_id, topic?}` ≈, `clear` (помечает как прочитанное во всех клиентах) (`send` отвечает
`id`).
Кандидаты: telegram.

---

## speech - динамики и голосовые ассистенты

### `speech.speak {text, device?, room?, volume?, language?, priority?}` — запись

Произносит текст. `priority: true` = перед текстами в очереди, а также в режиме «не беспокоить» (будильники). Без `device`/`room`: везде, где адаптер умеет говорить. Ответ `{ok: true, devices: [names]}`, когда текст передан, или `{error}`.

Существующие:

- sayit `say {text, language?, volume?, <device>?, …}` ≈
- hannah `announce {text, room?, rooms?, person?}` ≈ (`person` = житель)
- assistant `notify {text, severity, target | room}` ≈ (`severity: 'alert'` = приоритет)
- alexa2 `sendSequenceCommand {deviceSerialNumber, sequenceNodes: [{command: 'speak' | 'announcement', value}]}` ≈
  (отвечает, когда Amazon принял последовательность; громкость как дополнительный узел); 🔸 `Commands.speak` (`[volume;]text`),
  `Commands.announcement`, `Commands.ssml`
- awtrix-ng `audio {speech}` ≈ (только устройства, которые умеют говорить)
- wallpanel 🔸 `<tablet>.command.speak`

Кандидаты: alexa2 (как команда с ответом, с громкостью и разбиением `Commands.speak`), sonos (сейчас текст
только через sayit), chromecast, music-assistant (на сервере есть объявления, в адаптере пока нет), squeezeboxrpc,
wallpanel.

### `speech.playSound {url | file, device?, room?, volume?}` — запись

Проигрывает короткий звук или речевой файл поверх текущего воспроизведения и затем позволяет ему продолжиться (звонок в дверь, гонг).
Ответ `{ok: true}`, когда воспроизведено.

Существующие:

- sonos `send "[volume;]<URL or file>"` ≈ (все динамики сразу)
- heos `send "[volume;]<URL>"` ≈ (все лидеры групп; отвечает сразу); 🔸 `players.<pid>.tts`
- mpd `say "[volume;]<file or URL>"` ≈ (никогда не отвечает); 🔸 `say`
- sayit `say` с именем .mp3/.wav/.ogg ≈
- awtrix-light `sound {sound}`, `rtttl` ≈ (мелодии устройства); awtrix-ng `audio {file | rtttl | song | station}`
  ≈ (`file` = сохранённое имя или URL)
- assistant `playSound` ≈ (на его satellite-устройствах); assistant-satellite `announce {audio, sampleRate?}` ≈ (сырой PCM, отправляется
  ассистентом)
- 🔸 chromecast `player.announcement` (подтверждается при воспроизведении); squeezeboxrpc `Players.<name>.Announce` (URL или
  файл, затем очередь продолжается); alexa2 `Commands.sound` (только идентификаторы звуков Amazon); vis-2 `control.command` `playSound`;
  webui `control.command` `uiPlaySound`; wallpanel `command.urlAudio`

sonos, heos и mpd принимают протокол sayit (`"[volume;]<url>"` как текст): алиас `playSound {url | file, volume?}`
\- небольшой шаг.

Кандидаты: alexa2, music-assistant, squeezeboxrpc (код Announce уже есть), sonos (для каждого динамика), assistant-satellite (url или файл), lametric (сейчас только `soundUrl` внутри уведомления), wallpanel.

### `speech.ask {text, device?, room?, timeoutSec?}` — запись

Произносит вопрос и слушает устный ответ: `{answer}` или `{timeout: true}`.

Существующие: assistant `askUser {question, room | target | source, timeoutMs}` ≈, hannah `ask {text, room?}` ≈.
Кандидаты: каждый голосовой адаптер, который может слушать после произнесения.

### `speech.synthesize {text, language?, voice?}` — чтение

Преобразует текст в аудио без воспроизведения: `{data, contentType}` (правило 7). Тогда динамик, который воспроизводит URL или файл (`speech.playSound`), может произнести текст любым движком, а мессенджер может отправить аудио.

Существующие: cloud `tts {text, textType?, voiceId?}` ≈ (Amazon Polly через облако ioBroker; отвечает `{base64}` с MP3; sayit использует его как движок «cloud»), assistant `tts {text, language?}` ≈ (отвечает
`{audio, mime: 'audio/wav', sampleRate}`).
Кандидаты: sayit (его движки).

---

## media - музыка и видео

Пауза, следующий трек, громкость и отключение звука не требуют команды: достаточно состояний с ролями `media.play`, `media.pause`, `media.next`,
`media.prev`, `level.volume`, `media.mute` (правило 10).

У kodi, heos и musiccast есть `send`, но ни один из них не является raw-командой: kodi показывает уведомление (`screen.show`), heos воспроизводит звук (`speech.playSound`), а в musiccast это заглушка без эффекта.

### `media.getPlayers {}` — чтение

Отвечает `{players: [{id, name, room?, active?, kinds?: ['audio', 'video']}]}`.

Существующие:

- spotify-premium `getDevices` ≈ (`{devices: [{id, name, type, isActive, …}]}`)
- music-assistant `getPlayers` ≈ (`[{value, label}]`; `value` = канал ioBroker, а не ID плеера)
- sonos `sonos:getRooms` ≈ (`[{value, label}]`)
- squeezeboxrpc `getPlayerNames` ≈ (`[names]`; без MAC-адреса плеера, который нужен `cmdGeneral`)
- plex `listKnownPlayers` ≈ (`{result, players: [{id, uuid, title, …}]}`, также плееры, которые давно не отображались)
- 🔸 chromecast, youtube-remote (один объект устройства на каждый плеер); synology `AudioStation.players.<id>`

Кандидаты: chromecast, youtube-remote, kodi, emby, jellyfin, alexa2, heos, musiccast, bose-soundtouch, synology.

### `media.search {query?, type?, title?, artist?, album?, limit?, offset?}` — чтение

Ищет по каталогу сервиса. `type`: `track` (по умолчанию), `album`, `artist`, `playlist`, `radio`, `podcast`,
`episode`, `audiobook`, `video`, `channel`, `movie`, `series` - несколько значений через запятую, насколько их поддерживает сервис. Ответ `{items: [{type, uri, name, artists?, album?, durationSec?, image?}]}`, лучшее совпадение первым; `uri` передаётся в `play`.

Существующие:

- spotify-premium `search` ✅ (также `track`, `year`, `genre`; `durationMs`)
- music-assistant `getMedia {list, search?}` ≈ (фильтрует один список библиотеки по имени); 🔸
  `players.<id>.playMedia` принимает текст для поиска (`artist:`, `album:` …) и воспроизводит лучшее совпадение
- squeezeboxrpc `cmdGeneral {playerid, cmdArray}` ≈ (сырой CLI LMS, `search …`)
- jellyfin 🔸 `<device>.command.playTitle` ищет на сервере и воспроизводит лучшее совпадение
- assistant: ищет на YouTube самостоятельно (InnerTube), а не как команда

Кандидаты: youtube-remote (поиск переехал бы туда из assistant), music-assistant (поиск через его состояние `playMedia` как команду), jellyfin (поиск за `playTitle`), plex, emby, kodi, squeezeboxrpc, heos,
synology (AudioStation), mpd (его состояние `search` не хранит результат), sonos (избранное, плейлисты), адаптер интернет-радио (radio-browser.info), подкасты (Podcast Index, iTunes).

### `media.getMedia {list, search?, limit?, offset?}` — чтение

Собственная коллекция пользователя. `list`: `favorites`, `playlists`, `albums`, `artists`, `tracks`, `radios`, `podcasts`,
`audiobooks`, `recent`, `continue` (запущенные фильмы и сериалы). Ответ в виде `search`.

Существующие: music-assistant `getMedia` ✅ (`subtitle` вместо `artists`/`album`; нет `recent`, `continue`);
spotify-premium `getPlaylists {search?}` ≈ (только плейлисты). 🔸 папка записывается в состояние, а список возвращается обратно: mpd `lsinfo`, kodi `Directory`, heos `sources.<sid>.browse`, synology `AudioStation.players.<id>.Browser`; списки как состояния:
squeezeboxrpc `Favorites.*`, musiccast `netusb.preset_info`, synology `favoriteRadio`, mpd `listplaylists`.
Кандидаты: sonos (избранное), squeezeboxrpc, plex, emby, jellyfin (`continue`), kodi, heos, musiccast, mpd, synology,
spotify-premium (алиас).

### `media.play {uri?, device?, offset?, positionSec?, shuffle?}` — запись

Воспроизводит `uri` (из `search`/`getMedia`, либо по ID или URL, известному сервису) на `device`; без `uri` воспроизведение возобновляется.
Ответ приходит, когда устройство начинает воспроизведение: `{ok: true, device: {id, name}}`, или `{error, reason}` с, например, `NO_ACTIVE_DEVICE`,
`DEVICE_NOT_FOUND` (с `devices`), `DEVICE_NOT_CONTROLLABLE`, `PREMIUM_REQUIRED`.

Существующие:

- spotify-premium `play {uri, offset, positionMs, device}` ✅ (`positionMs`)
- squeezeboxrpc `cmdGeneral` ≈ (сырая команда LMS); 🔸 `Players.<name>.cmdPlayUrl`, `cmdPlayFavorite`
- assistant `playMusic`, `playYouTube` ≈ (они направляются к адаптерам выше)
- 🔸 music-assistant `players.<player>.playMedia` (URI или текст для поиска); chromecast `player.url2play` (подтверждается
  после загрузки); youtube-remote `<device>.youtube` (подтверждается, когда телевизор его принял); jellyfin `command.playTitle` (название
  или id элемента); plex `_Controls.playback.playKey` (`{key, offset}`); kodi `open`, `add`, `youtube`; heos
  `players.<pid>.command` (`play_stream?url=…`); mpd `addplay`; musiccast `netusb.presetrecallnumber`; synology
  `AudioStation.players.<id>.play_track`, `play_folder`; dune-hd-remote `media.playUrl`; lgtv `states.youtube`

Кандидаты: music-assistant, chromecast, youtube-remote, sonos, squeezeboxrpc, kodi, plex, emby (пока ничего не может запустить
элемент), jellyfin, alexa2, heos, mpd.

### `media.nowPlaying {device?}` — чтение, необязательно

Ответ `{device, state: 'playing' | 'paused' | 'stopped', title?, artist?, album?, positionSec?, durationSec?, image?, volume?}`. Имеет смысл только там, где значения распределены по многим состояниям без ролей; в остальных случаях достаточно состояний.

Уже есть: все 🔸 (`player.*`, `metadata.*` …; androidtv `media.*` через ADB).
Кандидаты: plex, emby, jellyfin, kodi, squeezeboxrpc, music-assistant.

---

## tv — телевизоры, приставки, стики

Телевизор, который может показывать картинку или веб-страницу, также реализует `screen.show` (см.
[screen](#screen--dashboards-displays-tvs-as-screens)). sony-bravia, panasonic-viera и lgtv также имеют канал
`tv` детектора типа (`tv.power`, `tv.key`, `tv.app`, `tv.input`, volume): по правилу 10 этого достаточно, чтобы переключать
их и нажимать клавиши.

### `tv.getApps {}` / `tv.launchApp {app, device?}` — чтение / запись

`getApps` отвечает `{apps: [{id, name}]}`.

Существующие:

- samsung\_tizen `apps {refresh?}` ≈ (`{apps: [{key, name}]}`), `launchApp {app}` ✅
- sony-bravia `remoteInfo` ≈ (`{apps, inputs}`; `id` = id объекта ioBroker), `launchApp {id}` ≈ (id из
  `remoteInfo`)
- panasonic-viera `launchApp {app}` ✅ (`app` = ключ детектора типа `TV_APPS`, например `NETFLIX`)
- 🔸 androidtv `<device>.launchApp` (deep link или, через ADB, пакет); philips-tv `settings.launchApp` и lgtv
  `states.launch` (список приложений находится в `common.states`); firetv `<device>.startApp` (пакет); harmony
  `<hub>.activities.<activity>`; playstation `remote.startGame` (id игры)

Кандидаты: lgtv, androidtv, firetv (`pm list packages`), philips-tv, panasonic-viera (`getApps`), harmony
(активности), playstation (игры аккаунта PSN).

### `tv.getChannels {device?}` / `tv.setChannel {channel, device?}` — чтение / запись

`getChannels` отвечает `{channels: [{id, name, number?}]}`; `channel` = название, номер или id. Вместе с
tvprogram: «Что идет сегодня вечером? — переключи на это». Названия должны совпадать с каналами tvprogram, иначе адаптер
сравнивает их нестрого («ZDF HD» = «ZDF»).

Пока нет как команды. tvprogram `getServerData {dataname: 'channels'}` выводит список каналов программы передач и
`getServerBroadcastNow`/`getServerBroadcastFind` показывает, что идет сейчас, — это вторая половина сценария. 🔸 philips-tv
`settings.launchTvChannel` (название; список в `common.states`), lgtv `states.channel` (номер), kodi `SwitchPVR`
(начало названия; список в `pvr.playlist_tv`), enigma2 `command.ZAP` (service reference).
Кандидаты: enigma2 (он уже загружает список каналов для picons), lgtv (`getChannelList`), philips-tv (список
уже в памяти), samsung\_tizen (по номеру через цифровые клавиши), androidtv, firetv, harmony, kodi (PVR), sony-bravia.

### `tv.getInputs {device?}` / `tv.setInput {input, device?}` — чтение / запись

`getInputs` отвечает `{inputs: [{id, name}]}`; `input` = название или id. Предпочтительно использовать в качестве id ключи детектора типа
`TV_INPUTS` (`TV`, `HDMI1` …). «Переключи телевизор на PlayStation».

Уже есть: sony-bravia `remoteInfo` ≈ (входы рядом с приложениями), `input {id}` ≈; samsung-mdc
`input {device?, value}` ≈ (код источника MDC); 🔸 `tv.input` у sony-bravia, panasonic-viera и lgtv, philips-tv
`settings.hdmiInput`, lgtv `states.input` (список в `common.states`).
Кандидаты: pjlink (проекторы), lgtv, philips-tv, panasonic-viera, sony-bravia (псевдонимы).

### `tv.remote {key, device?}` / `tv.power {on, device?}` — запись

`key`: `up`, `down`, `left`, `right`, `ok`, `back`, `home`, `menu`, `play`, `pause`, `volumeUp`, `volumeDown`, `mute`,
`channelUp`, `channelDown`, `0`-`9`; адаптер сопоставляет их со своими кодами (и может принимать собственные коды).

Существующие:

- samsung\_tizen `remote {key}` ✅ (коды Samsung `KEY_…`), `wake {mac?}` ≈ (только on)
- sony-bravia `remote {key}` ≈ (только имена Sony IRCC), `power {on}` ✅ (отвечает `{result: 'ok'}`)
- panasonic-viera `remote {key}` ≈ (только коды Panasonic NRC)
- samsung-mdc `power {device?, value}` ≈ (информационные дисплеи)
- 🔸 ключи: androidtv `keys.<key>` (почти стандартные имена) и `sendKey`, philips-tv `keys.<name>`, lgtv
  `remote.<key>`, firetv `keys.<key>`, enigma2 `command.<KEY>`, harmony `<hub>.<device>.<command>`, playstation
  `remote.*`, lgtv11 - одно состояние на ключ, dune-hd-remote `navigation.*`, kodi `input.*`, plex
  `_Controls.navigation.*`, emby `command.goHome`...
- 🔸 питание: androidtv, philips-tv и lgtv `power` (включение по Wake-on-LAN), firetv `on`, enigma2 `main_command.STANDBY`...,
  playstation `remote.wakeup`/`standby`, harmony `activities.currentStatus` (только выключение), dune-hd-remote `control.power`
  (переключатель), lgtv11 `turnOff` (только выключение)

Кандидаты: lgtv, androidtv, firetv, enigma2, harmony, philips-tv, samsung-mdc (`remote`), pjlink (`power`),
sony-bravia и panasonic-viera (стандартные имена ключей: они уже сопоставлены для `tv.key`).

---

## screen - дашборды, дисплеи, телевизоры как экраны

### `screen.getScreens {}` — чтение

Ответьте `{screens: [{id, name, room?, kinds: ['image', 'url', 'camera', 'chart', 'text', 'view', 'place', 'qr'], views?: [names]}]}` - виды `show`, которые может выполнять этот экран, и значения для `show {kind: 'view'}`.

Существующие:

- satellite-display `getTiles` ≈ (перечисляет дисплеи и их страницы); vis-2: текст его справки перечисляет открытые браузеры ≈;
  home3d 🔸 `places` (куда может перелететь 3D-вид)
- nspanel-lovelace-ui `getPanels` ≈ (`{result: [{panelTopic, friendlyName}]}`), `getPagesForPanel {panelTopic}` ≈ (его
  виды)
- 🔸 один объект на браузер: lovelace `instances.<browserId>.*` (случайные id), jarvis `clients.<ns>.*`, webui
  `control.command` `uiConnected` (единственный способ узнать id клиентов)

Кандидаты: каждый адаптер, реализующий `show`.

### `screen.show {screen?, room?, kind, …, seconds?, title?}` — запись

Показывает что-то **некоторое время без сохранения** поверх того, что отображает экран, затем возвращается назад. `kind` и его поля:

| kind     | fields                                              | напр.                                             |
| -------- | --------------------------------------------------- | ------------------------------------------------- |
| `image`  | `image` (правило 7)                                 | график echarts, снимок с камеры                   |
| `url`    | `url`                                               | веб-страница, поток MJPEG или HLS                 |
| `camera` | `camera`, `instance?` (напр. `cameras.0`)           | живое изображение, которое получает экран         |
| `chart`  | `ids`, `start`, `end` или `preset` (echarts)        | "покажи температуру за вчера на кухонном дисплее" |
| `text`   | `text`, `icon?`, `severity?` (info, warning, alert) | сообщение                                         |
| `view`   | `view`                                              | вид vis, вид Aura, страница satellite-display     |
| `place`  | `place`                                             | этаж, комната или устройство в home3d             |
| `qr`     | `text`                                              | гостевая WLAN                                     |

`seconds`: длительность (по умолчанию около 30; 0 = до `hide`). Ответьте `{ok: true, id, screens: [names]}`, когда показано;
`NOT_SUPPORTED` для вида, который экран не может выполнить.

Существующие:

- aura `notify {title?, text?, html?, image?, view?, severity?, durationSec?, target?, …}` ≈ - ближе всего: оверлей
  с изображением, текстом или видом, `{ok, id}`
- vis-2 🔸 `control.command` с `changeView`, `alert`, `dialog`, `popup` (текст JSON с `instance` = browser)
- home3d 🔸 `show` = место (подтверждается, когда 3D-виды туда перелетели)
- awtrix-light `notification {text, icon?, duration?, …}` ≈; awtrix-ng `notification {text?, icon?, durationMs?, hold?, barChart?, lineChart?, …}` ≈ (текст и графики чисел); lametric `notification {text, icon?, …}` ≈ (текст
  и кадры графиков чисел; отвечает объекту устройства своим `id`)
- iqontrol `send {PopupMessage, PopupDuration?, PopupButtonNames?, …}` ≈ (текст или HTML на всех открытых клиентах; мс,
  по умолчанию до подтверждения; отвечает 'Message received')
- nspanel-lovelace-ui `setPopupNotification {headline, text, panel?, …}` ≈ (до закрытия; отвечает `[]`),
  `screensaverNotify {panel, heading?, text?, enabled}` ≈ (текст на заставке)
- emby `message {text, header?, timeoutMs?, device?}` ≈ (отвечает `{result, sent: [devices]}`); jellyfin `message` ≈
  (те же поля; отвечает `{sent, errors}`)
- kodi `send {message, title?, image?, delay?}` ≈ (уведомление Kodi; `delay` в мс; отвечает сразу)
- enigma2 `send {message, msgType, timeout}` ≈ (текст на экране ресивера; `timeout` в с; никогда не отвечает)
- lovelace `send {message, title?}` ≈ (постоянное уведомление в шторке интерфейса Home Assistant, не оверлей; ничего не отвечает)
- satellite-display `addTile` — сохраняет плитку и перезапускает адаптер: подходит для постоянной плитки, но не для короткого показа
- 🔸 lovelace `instances.<browserId>.toast` (текст), `.popup` (любая карточка: изображение, iframe, камера), `.path` (вид, постоянно); lgtv `states.openURL` (url), `states.popup` (текст); wallpanel `command.url` (url, постоянно); jarvis `addNotification` (текст), `clients.<ns>.setTabId` (вид); webui `control.command` `uiChangeView`, `uiAlert`; nspanel-lovelace-ui `cmd.goToNavigationPoint` (вид); lametric и awtrix-ng `apps.<app>.activate` (вид); dune-hd-remote `notify.send` (текст, с плагином на плеере)

Кандидаты: satellite-display (оверлей без сохранения: камера, изображение, график, текст, qr), vis-2 (как команда с ответом), aura (алиас `notify`), home3d (как команда и подсветка устройств по их состоянию: "где открыты окна?"), chromecast (изображение или URL потока на телевизоре), androidtv (URL через ADB; глубокая ссылка надежна не всегда), firetv (URL через `am start … VIEW`), samsung\_tizen, lgtv (url и текст как команда), sony-bravia (URL через среду веб-приложений), fullybrowser (загрузка URL), nspanel-lovelace-ui и iqontrol (алиасы), lovelace (тост, всплывающее окно с карточкой, путь), jarvis, webui, wallpanel, awtrix-light, awtrix-ng и lametric (только `text`).

### `screen.ask {text, answers, screen?, timeoutSec?}` — запись

Показывает вопрос с кнопками и ждет нажатия: `{answer, index?}` или `{timeout: true}`, как `message.ask` и `speech.ask`. "Выключить свет внизу? — Да / Нет".

Существующие:

- nspanel-lovelace-ui `setPopupNotification` с `buttonLeft`, `buttonMid`, `buttonRight` ≈ (нажатие попадает в состояния `cmd.NotificationCustom*`; отвечает `[]` сразу)
- enigma2 `send {msgType: 0}` ≈ (вопрос да/нет на ресивере; ответ попадает в `MESSAGE_ANSWER`; никогда не отвечает)
- 🔸 iqontrol `Popup.ButtonNames` с `Popup.BUTTON_CLICKED`; lovelace через browser\_mod `popup` с кнопками

Кандидаты: iqontrol, nspanel-lovelace-ui, lovelace, enigma2, vis-2 (`dialog`), aura, awtrix-ng (`hold` и кнопка устройства).

### `screen.hide {screen?, id?}` — запись

Завершает `show` до истечения времени.

Существующие: aura `notifyDismiss {id}` ≈, nspanel-lovelace-ui `screensaverNotify {enabled: false}` ≈; 🔸 vis-2 `dialogClose`, iqontrol `Popup.PERSISTENT_MESSAGES_DELETE_ID`, lovelace `instances.<id>.popup_close` и `notifications.clear`, awtrix-ng `notification.dismiss`, dune-hd-remote `notify.hide`. Кандидаты: lametric (по `id`, который несет его ответ), awtrix-ng (как команда), nspanel-lovelace-ui (всплывающее окно по его `id`), iqontrol.

### `screen.screenshot {url, width?, height?, fullPage?, waitMs?, waitForSelector?, type?, fileName?}` — чтение

Изображение веб-страницы (вид vis, панель управления): `{data, contentType, file?}` (правило 7). Источник изображения вроде echarts: "отправь вид кухни в Telegram" = `screenshot` → `message.send {file}`.

Существующие:

- puppeteer `screenshot {url, viewportOptions?, ioBrokerOptions?, waitOption?, type?, fullPage?, …}` ≈ (отвечает `{result: base64}` только с `ioBrokerOptions.encoding: 'base64'`, без `contentType`); его веб-расширение отдает `/puppeteer/?url=…` как URL изображения, который принимают `screen.show {image}` и мессенджеры
- phantomjs `send {url, output, width?, height?}` ≈ (записывает изображение в файл на хосте и отвечает его путем)

---

## камера

### `camera.getCameras {}` — чтение

Отвечает `{cameras: [{id, name, room?, online?}]}`.

Существующие: cameras `list` ≈ (`{list: [{name, desc, id}]}`), frigate `frigate:getCameras` ≈ (`[{value, label}]`), agent-dvr `getAgentDvrCameras` ≈ (`{cameras: [{key, name, oid}]}`) и `getCameras` ≈ (`[{value, label}]`), cam-recorder `listCameras` ≈ (`[{value, label}]`, только имена). Кандидаты: onvif, synology, reolink, ring, unifi-protect, eusec, bosch-smart-home-camera, motioneye, tapo, netatmo, doorbird, lupusec.

### `camera.snapshot {camera, width?, height?, fileName?}` — чтение

Текущая картина: `{data, contentType}` (правило 7). Укажите в тексте справки, если это пробуждает камеру с батареей.
В коде только frigate отвечает в таком формате (камеры по его тексту справки); остальные отвечают Buffer, путём на хосте или другими именами полей - псевдоним под стандартным именем является самым дешёвым шагом (правило 1).

Существующие:

- frigate `snapshot {camera, height?, quality?, bbox?, timestamp?}` ✅ (точное имя Frigate; без `width`, без
  `fileName`)
- cameras `image {name, width?, height?, …}` ≈ (`{data, contentType}` по его тексту справки; он пробуждает камеры Eufy)
- bosch-smart-home-camera `snapshot {camId?}` ≈ (`{data: <Buffer>, mimeType, base64, dataUrl}`; без `camId` единственная
  камера)
- reolink любая команда с `{action: 'snap'}` ≈ (`{type, base64}`; одна камера на экземпляр; без ответа при ошибках)
- onvif `getSnapshot {id, base64: true}` ≈ (`{img: {base64}}`), `snapshot "<id>"` ≈ (Buffer)
- cam-recorder `snapshot {camera, width?, live?}` ≈ (`{file: <path on the host>, …}`)
- synology `getSnapshot {camId}` ≈ (путь на хосте или `false`)
- unifi-protect `getSnapshot {cameraid, path}` ≈ (записывает JPEG в путь, который передаёт вызывающая сторона, и отвечает этим путём; без ответа при ошибках)
- 🔸 agent-dvr `snapshot_b64` (data URL), onvif `remote.snapshot` → `snapshot` (data URL), reolink `snapshot`
  (камеры с батареей), unifi-protect `manualSnapshot`, bosch-smart-home-camera `snapshot_trigger`, doorbird
  `TakeSnapshot` (файл адаптера), motioneye `<cam>.snapshot` (изображение не возвращается)

Кандидаты: ring, tapo, netatmo, doorbird, eusec, agent-dvr, motioneye, lupusec.
Для: "закрыты ли ворота гаража?" (агент передаёт изображение модели компьютерного зрения), "пришлите мне снимок входной двери", `screen.show {kind: 'image'}`.

### `camera.getStreamUrl {camera, format?: 'mjpeg' | 'hls' | 'rtsp' | 'webrtc'}` — чтение

Отвечает `{url, format}`, для `screen.show` на телевизоре или планшете. URL должен работать в локальной сети без пароля камеры (вместо него - токен адаптера).

Существующие: frigate `frigate:getWebUrl` ≈ (где ioBroker.web отдаёт камеры: `<url>/<route><camera>/stream.mjpeg`).
🔸 bosch-smart-home-camera `stream_url` (RTSP), agent-dvr `urls.mjpeg`, `urls.mp4`, synology `linkMjpegHttpPath`,
`linkRtspPath`, eusec `rtsp_stream_url`, `livestream`, onvif `infos.streamUris.*`, reolink `streams.*` (камеры с батареей),
motioneye `streamUrl`, lupusec `webcams.<n>.stream`, wallpanel `mjpegStream` (камера планшета).
Кандидаты: cameras, frigate (с `camera` и `format`), reolink, synology, unifi-protect, eusec, doorbird,
bosch-smart-home-camera.

### `camera.getEvents {camera?, label?, start?, end?, limit?}` / `camera.getEventImage {id}` — чтение

`getEvents` отвечает `{events: [{id, camera, label, start, end?, score?, name?}]}` — `label`, например `person`, `car`,
`ring`; `name` распознанное лицо. `getEventImage` отвечает `{data, contentType}`. Для "кто сегодня был у двери?".

Существующие: unifi-protect `getThumbnail {thumbnail, path}` ≈ `getEventImage` (записывает в путь и отвечает им). 🔸 события как состояния: frigate `events.history.*` (со ссылками на снимок и клип) и `<cam>.<label>_snapshot`, unifi-protect
`motions.<eventId>.*`, agent-dvr `events.last.*` и `alertPhotos.*`; только последнее событие: bosch-smart-home-camera,
eusec, doorbird, reolink (живые состояния).
Кандидаты: frigate (`/api/events`), reolink (его API поиска), ring (звонки), unifi-protect, synology (Surveillance
Station), doorbird (`history.cgi`), agent-dvr (уже читает `/q/getEvents`), motioneye (его список медиа),
bosch-smart-home-camera, eusec.

### `camera.identify {image | camera}` — чтение

Кто изображён на снимке: `{faces: [{name, score, box?}]}` (пустое `name` = неизвестное лицо).

Существующих нет как команды; frigate 🔸 `sub_labels.*` (называет лица, распознанные Frigate в текущих событиях).
Кандидаты: face, frigate (новые версии Frigate распознают лица).

### `camera.getPresets {camera}` / `camera.gotoPreset {camera, preset}` — чтение / запись

`getPresets` отвечает `{presets: [{id, name}]}`; `preset` = имя или идентификатор. "Поверни камеру сада на ворота."

Существующие: все 🔸 — onvif `remote.gotoPreset` с `infos.presets.*`, reolink `ptz.preset`, frigate `remote.ptz`
(`preset_<name>`), bosch-smart-home-camera `pan_preset`, eusec `preset_position`.
Кандидаты: те же адаптеры.

### `camera.pauseNotifications {camera?, seconds}` — запись

Нет сообщений с камеры какое-то время; `seconds: 0` возобновляется. Ответ `{ok: true, until}`. «Сообщений с камеры нет уже два часа, садовник пришёл.»

Существующие: eusec `snooze {station_sn, device_sn, snooze_time, …}` ≈ (секунды); 🔸 frigate `remote.pauseNotificationsForTime` (минуты), bosch-smart-home-camera `notifications_enabled`.

### `camera.record {camera, seconds?, preSeconds?}` / `camera.getClip {camera?, id?}` — запись / чтение

`record` записывает клип сейчас (`preSeconds` из буфера до текущего момента) и отвечает, когда он готов; `getClip` возвращает клип события (`id` из `getEvents`, без него - самый новый). Оба отвечают `{file, url?, contentType, seconds}` - файлом (правило 7), но не самим видео.

Существующие: cam-recorder `record {camera, duration?, pre?, format?}` ≈ (отвечает `{file: <path on the host>, …}`, когда готово); agent-dvr `getRecording {camera, recording?}` ≈ (`{ok, uri: 'iobfile://…', url, file, …}`); 🔸 agent-dvr `control.record`, `triggerRecord`, frigate `remote.createEvent`. Кандидаты: frigate (клипы событий), unifi-protect, synology, reolink.

---

## history - базы данных истории

`getHistory {id, options}` уже является стандартом ioBroker (`history`, `influxdb`, `sql`, `recorder`; также `victoriametrics` и `homee` для его собственных состояний). growatt имеет `getHistory` с другим контрактом (`{type, sn, startDate, endDate}`: журнал инвертора из облака Growatt), поэтому клиент, который запрашивает каждый экземпляр с `getHistory`, не должен на него рассчитывать. Сверх этого добавляются:

### `history.aggregate {id, start, end, fn, value?}` — чтение

Одно число за период вместо списка: `{value, ts?, unit?, count}`. `fn`: `min`, `max` (`ts` = когда), `avg`, `sum`, `count` (количество значений; с `value`: как часто состояние принимало это значение - «как часто сегодня открывалась входная дверь?»), `delta` (насколько вырос счётчик, включая сбросы - «сколько энергии за прошлую неделю?»), `first`, `last`, `integral` (например, W → Wh), `duration` (с `value`: как долго состояние имело это значение, в секундах - «как долго сегодня было включено отопление?»).

Существующие:

- `sql` `getCounter {id, options: {start?, end?}}` ≈ (= `delta`)
- `history`, `influxdb`, `sql`, `recorder` `getHistory` с `aggregate` и одним шагом по всему периоду ≈ - отвечает списком, который вызывающая сторона должна прочитать сама
- `recorder` `getTimeline` ≈ (количество изменений за интервал)
- 🔸 те же числа за фиксированные периоды (сегодня, вчера, эта неделя …), без свободных `start`/`end`: statistics `temp.*`/`save.*` (`sumDelta` = дельта, `minmax`, `avg`, `count`, `timeCount` = длительность), sourceanalytix `<device>.currentYear.*` (потребление и стоимость), janitza-gridvis `<device>.historic*`

Кандидаты: `history`, `influxdb`, `sql`, `recorder`, `victoriametrics` (VictoriaMetrics вычисляет их сам), `homee`.

### `history.lastChange {id, value?, before?}` — чтение

Когда состояние в последний раз изменилось (на `value`): `{ts, val}`. «Когда последний раз было открыто окно?»

Существующие: `recorder` `getEvents {ids, newest: true, limit: 1}` ≈; `history`, `influxdb`, `sql` `getRawEntries {id, sort: 'desc', limit: 1}` ≈ (без фильтра по значению). Кандидаты: `history`, `influxdb`, `sql`, `recorder`, `victoriametrics`, `homee`.

### `history.getEvents {start?, end?, room?, ids?, limit?}` — чтение

Что произошло за период: `{events: [{ts, id, name, room, val, text?}]}`. «Что происходило, пока меня не было?»

Существующие: `recorder` `getEvents` ✅ (также `getAnomalies`, `getProfile`); `eventlist` `list {id? | ids?, count?}` ≈ (необработанные события, сначала самые новые; без `start`/`end`; только состояния, включённые в `eventlist`). Кандидаты: `eventlist`. Запись записи: `eventlist` `insert {event, id?, ts?, val?}` - стоит `history.addEvent {text, id?, ts?, val?}`, когда у второго адаптера (регистратора) появится своя.

### Диаграммы

echarts `send {preset}` или `send {l: [{id}], range | start/end}` ✅ рисует диаграмму как изображение (PNG, SVG, PDF). Одного адаптера достаточно; он указан здесь, чтобы другие знали, что им не нужно рисовать диаграммы самостоятельно. Изображения целых страниц (вид vis, панель управления) создаются с помощью `screen.screenshot` (puppeteer, phantomjs).

---

## calendar - календари и дни

### `calendar.addEvent`, `getEvents`, `updateEvent`, `deleteEvent`, `getCalendars`

Существующие:

- fullcalendar ✅ (все эти; `addEvent` с `oid` и `value` переключает состояние в `start`, например, "свет выключится через 2 часа")
- webcal `addEvents {calendar?, events: [{summary, start, end?}]}`, `updateEvents`, `deleteEvents` ≈ (списки событий; время только в виде текста), `getCalendars` ≈ (`[{label, value}]`); нет команды для чтения событий (🔸 события по его ключевым фильтрам)
- icloud `getCalendars` ≈ (`{success, calendars: [{guid, title, …}]}`), `getCalendarEvents {from?, to?, calendarGuid?}` ≈, `createCalendarEvent {calendarGuid, title, startDate, endDate}` ≈, `updateCalendarEvent`, `deleteCalendarEvent {calendarGuid, eventGuid}` ≈ (время только в мс)

Кандидаты: ical (`getEvents {start, end, calendar?}`, только чтение), webcal (`getEvents`).

### `calendar.isHoliday {date?, region?}` — чтение

Ответ `{holiday: boolean, name?, kind?: 'public' | 'school'}`. Для "разбуди меня в 7 в рабочие дни" - будильники ioBroker.assistant могли бы пропускать государственные праздники. kanban вычисляет праздники самостоятельно, потому что feiertage дает только сегодня, завтра и ближайший праздник: это причина для `isHoliday {date}`.

Существующие: нет. Кандидаты: feiertage, адаптеры школьных каникул, ical (календари праздников).

### `calendar.getPickups {start?, end?, type?}` — чтение

Ответ `{pickups: [{name, date, color?, done?}]}` (`done`: бак уже выставлен). "Какой бак выставят завтра?" плюс оповещение накануне вечером.

Существующие: нет как команды; 🔸 trashschedule `type.json` (`[{name, daysLeft, nextDate, _color}]`), `next.*`, `type.<name>.completed`; webcal по его ключевым фильтрам (например, "Restmüll"). Кандидаты: trashschedule (тонкий слой поверх `type.json`), webcal, ical.

---

## энергия

### `energy.getForecast {start?, end?, resolution?: 'hour' | 'day'}` — чтение

Прогноз PV: `{unit: 'W', points: [{ts, value}]}` (`resolution: 'day'` → `unit: 'Wh'`). Существующие: нет (состояния). Кандидаты: pvforecast, solarwetter.

### `energy.getPrices {start?, end?}` / `energy.cheapest {hours, start?, end?}` — чтение

`getPrices` отвечает на `{currency, unit: 'kWh', points: [{ts, price}]}`; `cheapest` - самый дешевый блок из `hours` часов: `{start, end, avgPrice}`. corrently может дать тот же вид ответа по своему индексу зеленой энергии. "Когда мне запустить стиральную машину?" = `getForecast` + `getPrices` → `calendar.addEvent`.

Существующие: нет как команды; tibberlink 🔸 `Homes.<id>.PricesToday.json`, `PricesTomorrow.json`; его калькуляторные каналы (`Calculations.<n>.*`) делают то же, что `cheapest` и триггер, но для каналов, созданных в настройках. Кандидаты: tibberlink (есть сегодня и завтра, по часам или 15 минут), awattar, corrently, entsoe. Цены на топливо - это не то же самое (за литр и по заправкам): см. tankerkoenig в [идеях](#ideas-for-single-adapters).

### `energy.getEnergy {source?, period, previous?}` — чтение

Сколько энергии за период: `period` = `day`, `week`, `month`, `quarter`, `year` (текущий; `previous: true` = предыдущий); `source` = счетчик адаптера. Ответ `{quantity, unit, money?, currency?}`. "Сколько энергии я потребил в этом месяце и сколько это стоило?" Ряд вместо одного числа: `energy.getStatistics {period: 'hour' | 'day' | 'week' | 'month' | 'year', start?, end?}` → `{unit: 'kWh', points: [{from, to, yield?, consumption?, gridImport?, gridExport?, batteryCharge?, batteryDischarge?}]}`.

Существующие: sourceanalytix `getSources` ≈ (все источники за все периоды сразу, со стоимостью); 🔸 statistics `save.sumDelta.<id>.<period>`, janitza-gridvis `<device>.historic*`, sun2000 `statistics.json*` (его команда `statistics` возвращает опцию ECharts для flexcharts), tibberlink `Consumption.*`, `Production.*`. Кандидаты: sourceanalytix, statistics, janitza-gridvis, sun2000, tibberlink, growatt, lg-ess-home.

### `energy.chargePlan {device?, targetPercent, until, solar?}` — запись

Заряжает автомобиль до `targetPercent` до `until`, с `solar: true`, по возможности от излишков PV-генерации.
Ответ `{ok, start?, plannedKwh?}`.

Существующие: нет; tesla-motors 🔸 `remote.set_scheduled_charging`, `set_scheduled_departure` (расписание, а не "X % к тому времени"). Кандидаты: evcc, easee, tesla-motors, vw-connect. Зарядка прямо сейчас: см. [vehicle](#vehicle--cars-and-wallboxes).

### `energy.batteryMode {mode, reservePercent?, power?, until?}` — запись

Аккумулятор дома. `mode`: `self` (собственное потребление), `backup` (держать заряженным), `charge` (из сети), `discharge`;
`reservePercent`: что остаётся на случай отключения электроэнергии; `power` в Вт для `charge`/`discharge`. Ответьте `{ok: true, mode}`.
"Зарядить аккумулятор от сети сегодня ночью, цена низкая" (с `getPrices`).

Существующие: все 🔸 - tesla-motors (Powerwall) `remote.operation-self_consumption`, `operation-backup`,
`backup-backup_reserve_percent`; sun2000 `control.battery.forcibleChargeOrDischarge`, `forcibleChargePower`,
`targetSOC`, `chargeFromGridFunction`. Первый черновик из этих двух.
Кандидаты: tesla-motors, sun2000.

---

## vehicle - автомобили и настенные зарядные станции

Сегодня каждый адаптер автомобиля предоставляет свои команды в виде кнопок в разделе `<VIN>.remote.*`, каждая со своими названиями, и без
ответа о том, выполнил ли автомобиль команду. Такие значения, как заряд аккумулятора, запас хода и состояние блокировки, являются состояниями (правило 10); `getStatus` возвращает
их одним вызовом вместо многих состояний с разными названиями.

Спящий автомобиль просыпается не сразу (tesla-motors будит его перед каждой командой): команды записи отвечают
`{ok: true}`, когда автомобиль подтвердил выполнение, или `{ok: true, pending: true}`, пока команда ещё в пути (правило 9). `vehicle`:
VIN или название из `getVehicles`, по умолчанию единственный автомобиль. Настенная зарядная станция считается автомобилем для `charge` и
`setChargeCurrent`.

### `vehicle.getVehicles {}` / `vehicle.getStatus {vehicle?}` — чтение

`getVehicles` отвечает `{vehicles: [{id, name, model?, fuel?}]}` (`id` = VIN). `getStatus` отвечает
`{batteryPercent?, rangeKm?, fuelPercent?, charging?, plugged?, locked?, climate?, insideTemp?, odometerKm?, lat?, lon?, ts}`. "Автомобиль заряжен? Он заблокирован?"

Существующие: volvo `getVehicleInfo` ≈ (один текст для всех автомобилей). 🔸 статус: tesla-motors `charge_state.*`,
`vehicle_state.locked`, `climate_state.*`, `drive_state.*`; volvo `energy.*`, `status.*`, `location.*`; porsche
`status.*`; renault `battery-status.*`, `hvac-status.*`, `lock-status.*`, `location.*`.

### `vehicle.lock {vehicle?, locked}` — запись

Блокировка в любое время; разблокировка только по запросу пользователя и после подтверждения, как и с дверями (см.
[access](#access--locks-and-codes)).

Существующие: все 🔸 - tesla-motors `remote.door_lock`, `door_unlock`; volvo `remote.lock`, `unlock`; porsche
`remote.LOCK`, `UNLOCK`. renault не может (его состояние блокировки доступно только для чтения).

### `vehicle.climate {vehicle?, on, temp?}` — запись

"Прогреть автомобиль к 7:30."

Существующие: все 🔸 - tesla-motors `remote.auto_conditioning_start`/`stop` с `set_temps-driver_temp`; volvo
`remote.climatization-start`/`stop` (без температуры); porsche `remote.REMOTE_CLIMATIZER_START`/`STOP` с
`REMOTE_CLIMATIZER-temperature`; renault `remote.climateStart`/`climateStop` с `climateTemperature`.

### `vehicle.charge {vehicle?, on}` / `vehicle.setChargeLimit {vehicle?, percent}` / `vehicle.setChargeCurrent {vehicle?, amps}` - запись

"Зарядить до X % к определённому времени" - это `energy.chargePlan`; эти команды включают и настраивают зарядку сейчас.

Существующие: все 🔸

- charge: tesla-motors `remote.charge_start`/`charge_stop`; porsche `remote.CHARGING_START`/`STOP`; renault
  `remote.chargingStart`/`chargingStop`; easee `control.start`, `stop`, `pause`, `resume` (настенная зарядная станция); volvo только для
  своей настенной станции (`wallbox.<EVSE>.remote.start`, `pause`), у самого автомобиля её нет
- limit: tesla-motors `remote.set_charge_limit`; renault `remote.chargeLimitTarget` (55–100 %, шаг 5)
- current: tesla-motors `remote.set_charging_amps-charging_amps`; easee `config.dynamicChargerCurrent`,
  `maxChargerCurrent`; volvo `wallbox.<EVSE>.remote.chargingAmpLimit`

### `vehicle.signal {vehicle?, kind?: 'horn' | 'lights' | 'both'}` — запись

"Где мой автомобиль на парковке?"

Существующие: все 🔸 - tesla-motors `remote.honk_horn`, `flash_lights`; volvo `remote.honk`, `flash`, `honk-flash`;
porsche `remote.HONK_FLASH` с `HONK_FLASH-mode`; renault `remote.hornStart`, `lightsStart`.

### `vehicle.refresh {vehicle?, wake?}` — запись

Считывает значения непосредственно с автомобиля; `wake: true` будит спящий автомобиль (это расходует его 12 В аккумулятор).

Есть: все 🔸 — tesla-motors `remote.wake_up`, `force_update`; volvo `remote.refresh`; porsche `remote.Refresh`,
`Force_Refresh` (будит автомобиль); renault `remote.refreshAll`, `askForLocationRefresh` (будит автомобиль).

Кандидаты для семейства: tesla-motors, volvo, porsche, renault, easee (`charge`, `setChargeCurrent`), vw-connect.

---

## погода

### `weather.getForecast {days?, location?}` — чтение

Ответ `{current: {temp, code, text, wind, humidity?}, days: [{date, min, max, code, text, precipitation, precipitationProbability?, wind?}]}`, `code` = код погоды WMO, `text` в `language`.

Есть: нет. ioBroker.assistant читает состояния 8 адаптеров погоды, для каждого есть свой маппер;
с этой командой мапперы можно будет убрать.
Кандидаты: open-meteo-weather, brightsky, openweathermap, accuweather, daswetter, weatherunderground,
pirate-weather, yr.

### `weather.getWarnings {location?}` — чтение

Ответ `{warnings: [{level, event, headline, start, end}]}`.
Есть: нет (состояния). Кандидаты: dwd, nina.

---

## presence — люди

### `presence.getPersons {}` — чтение

Ответ `{persons: [{id, name, kind?, present, room?, lastArrival, lastDeparture}]}`. `kind`: `person` (по умолчанию),
`guest` или `pet` (таблица присутствия ioBroker.assistant содержит те же три значения); `room`, если адаптер его знает (местоположение в помещении).

Состояние, которое показывает, находится ли человек дома (`true`) или нет (`false`), имеет роль `sensor.presence`.

Существующие:

- tr-064 `presence` ≈ (тот же ответ плюс `groups`)
- teltonika `presence` ≈ (та же структура, что и у tr-064: `group` на человека, `groups`; `present` — `null`, пока неизвестно)
- 🔸 fb-checkpresence `<member>.presence` (его `triggerPresence` проверки на данный момент); life360ng `places.….isPresent` (для каждого места); google-sharedlocations2 `fences.<id>`; espresense `devices.<device>.<room>.presense` (для каждой комнаты)

Кандидаты: unifi-network, ping, net-tools, residents, geofency, life360, life360ng, traccar, fb-checkpresence, google-sharedlocations2, espresense (`room`), tractive-gps (`kind: 'pet'`).

### `presence.getLocation {person}` — чтение

Ответ `{lat, lon, accuracy?, ts, place?}`. «Где Анна?», «Как далеко Денис от дома?»

Есть: icloud `getDevices` ≈ (устройства «Найти iPhone» с `distanceKm` и `owner`, без координат; для каждого устройства, а не для каждого человека). 🔸 life360ng `people.<id>.latitude`, `longitude`, `locationName`; google-sharedlocations2 `users.<id>.lat`, `long`, `accuracy`, `address`; icloud `findme.<id>.*`; tractive-gps `trackers.<id>.location.*` (питомец).
Кандидаты: life360ng, traccar, geofency, google-sharedlocations2, icloud, tractive-gps.

---

## сеть

### `network.getClients {online?}` — чтение

Ответ `{clients: [{mac, name, ip?, online, wired?, accessPoint?}]}`.
Есть: tr-064 `discovery {onlyActive?}` ≈ (текст JSON), unifi-network `clientList` ≈ (`[{value, label}]` для выбора), fb-checkpresence `getDevices {onlyActive?, reread?}` ≈ (текст JSON с `[{name, ip, mac, active}]`).
Кандидаты: mikrotik, unifi-network, tr-064, teltonika (он уже читает клиентов Wi-Fi для определения присутствия).
Не это семейство: wireless-settings (сеть самого хоста ioBroker).

### `network.guestWifi {enabled?, minutes?}` — запись (чтение без `enabled`)

Ответ `{enabled, ssid, password, security, until?}`. С `screen.show {kind: 'qr'}`: «включи гостевую WLAN и покажи QR-код».
Есть: tr-064 `guestWlan {wlan?}` ≈ (только чтение; переключение — это состояние); fb-checkpresence 🔸 `guest.wlan` (и `guest.wlanQR`, QR-код в формате SVG). Кандидаты: unifi-network, mikrotik, fb-checkpresence.

### `network.wake {mac}` / `network.ping {host}` — запись / чтение

Есть: net-tools `wake` ✅ и `ping` ✅; ping `ping` ✅ и `wakeOnLan` ≈; samsung\_tizen `wake` ≈ (телевизор).

---

## robot — пылесосы и газонокосилки

### `robot.getRooms {}` / `robot.clean {rooms?, mode?}` / `robot.pause {}` / `robot.home {}` / `robot.getStatus {}`

`getRooms` отвечает `{rooms: [{id, name}]}` (названия так, как их говорит пользователь; комната ioBroker, если назначена). `clean` без `rooms` убирает всё; ответ `{ok, rooms: [names]}`. `getStatus` отвечает `{state: 'cleaning' | 'returning' | 'docked' | 'charging' | 'paused' | 'error', battery, error?, room?}`.
«Пропылесось кухню и прихожую».

Также `robot.stop {}`: останавливается на месте, не возвращаясь домой. При нескольких роботах каждая команда требует `device`, от `robot.getRobots {}` → `{robots: [{id, name, room?}]}`; без него — единственный робот.

Существующие:

- mihome-vacuum `cleanRooms {rooms: room enum ids}` ≈, `cleanSegments {rooms: segment ids}` ≈, `startVacuuming` ≈, `pause` ✅, `charge`/`home` ✅, `getStatus` ≈ (сырые значения робота)
- roborock `getDeviceList` ≈ `getRobots` (`[{duid, name}]`), `get_room_names {duid}` ≈ (идентификатор сегмента карты → имя),
  `app_start` ≈ (всё), `app_zoned_clean {duid, zones}` ≈ (прямоугольники карты), `app_pause` ≈, `app_charge` ≈ (=
  дом), `app_stop` ≈ — всё требует `duid`; 🔸 `commands.app_segment_clean` с одним логическим значением для каждой комнаты (комнаты только по имени таким образом), `deviceStatus.*`
- roomba `command {command: 'start' | 'pause' | 'resume' | 'stop' | 'dock'}` ≈ (никогда не отвечает); 🔸 `commands.*`,
  `states.*`
- sunseeker 🔸 (газонокосилка) `remote.start`, `startZones`, `pause`, `dock`, `stop`; `map.zones.*`

Кандидаты: dreame, roborock (`clean {rooms}` по имени, `getStatus`), valetudo, ecovacs-deebot, roomba (зоны уборки i7/s9),  worx (зоны для покоса), sunseeker, mihome-vacuum (`stop`).

---

## access — замки и коды

Сама блокировка - это состояние с ролью `switch.lock` (правило 10); разблокировка только по запросу пользователя и после подтверждения. Открыватели дверей также являются состояниями (doorbird `Relays.<n>`, wiegand-tcpip `remoteOpen`, tedee `remote.pull`), с тем же правилом.

### `access.createCode {lock?, name, code?, start?, end?, weekdays?, dayStart?, dayEnd?}` — запись

Код для клавиатуры, например: «впустить мастера завтра с 8 до 12». Без `code` адаптер создаёт его, если может (tedee не может: для него обязателен `pin`). Ответ: `{id, code}`. Также `access.getCodes {lock?}`, `access.updateCode {id, …the fields of createCode}`, `access.deleteCode {id}` и `access.getAccessLog {lock?, start?, end?}` → `{entries: [{ts, who, action}]}`. Команда, которая показывает код, считается `write` (у tedee `getPin {includeCode}`).

Существующие:

- tedee `createPin {lockId?, pin, alias, startDate?, endDate?, dayStartTime?, dayEndTime?, weekdays?}` ≈ (`pin` обязателен; отвечает `{lockId, pinId}`), `getPins {lockId?}` ≈ (без кодов), `getPin {pinId, includeCode?}`, `updatePin` ≈, `deletePin {pinId}` ≈, `refreshPins`; 🔸 `lastAction.*` (только последнее действие)
- wiegand-tcpip `userList` ≈ (пользователи с их картами и PIN-кодами), `userUpsert {id, displayName?, credentials: [{type: 'card' | 'pin', value}]}` ≈ (создание и обновление; без времени; доходит до контроллеров с `userSyncApply`), `userDelete {id}` ≈; 🔸 `lastSwipe`, `lastGranted` (только последнее событие)
- nuki-extended 🔸 `<lock>.users.*` (коды клавиатуры с их временем, только чтение) и `<lock>.logs` (оба только с Nuki Web API)

Кандидаты: nuki-extended (его Web API может создавать и удалять коды клавиатуры и читать журнал), ekey, tedee (журнал доступа), wiegand-tcpip (журнал доступа; с/по для каждой карты).

---

## alarm — охранные панели

### `alarm.getStatus {area?}` / `alarm.arm {mode, area?}` / `alarm.disarm {area?, code?}` — чтение / запись / запись

`getStatus` отвечает `{areas: [{id, name, mode: 'disarmed' | 'armed' | 'home' | 'night', alarm: boolean, open?: [zone names]}]}`. `arm` отвечает, какие зоны ещё открыты (`open`), чтобы пользователь мог сначала закрыть окно. Снятие с охраны только по явному запросу пользователя, как и разблокировка.

Существующие: lupusec 🔸 `status.mode_pc_a1`, `mode_pc_a2` (0 снять, 1 под охрану, 2–4 режим «дома» 1–3), `alarm_ex`. Кандидаты: lupusec и адаптеры других панелей (ajax, risco, paradox, jablotron, egardia; не проверялись).

---

## list — списки покупок и дел

### `list.getLists {}`, `list.getItems {list?}`, `list.addItem {list?, text}`, `list.updateItem {list?, id, text?, due?}`, `list.completeItem {list?, id | text}`, `list.removeItem {list?, id | text}`

`getLists` отвечает `{lists: [{id, name}]}`, `getItems` `{items: [{id, text, done?}]}`. «Добавь молоко в список покупок.» `updateItem`: «сделай два литра молока».

Существующие:

- shoppingroute `getLists` ≈ (`[{value, label}]`), `getShoppingList {listName}` ≈, `addShoppingItem {listName, text}` ≈, `deleteShoppingItem {listName, itemId}` ≈
- icloud `getReminderLists` ≈, `getReminders {listId?}` ≈, `createReminder {listId, title}` ≈, `updateReminder {reminderId, …}` ≈, `completeReminder {reminderId}` ≈, `deleteReminder {reminderId}` ≈ (отвечает `{success, …}`; только идентификаторы, `title` вместо `text`)
- kanban `listBoards` ≈, `getBoard {board}` ≈, `addCard {board, title}` ≈, `updateCard {board, cardId, …}` ≈, `doneCard {board, cardId}` ≈, `deleteCard {board, cardId}` ≈ (сначала в корзину)
- 🔸 kitchenowl `shoppingLists.<l>.addItemByName`, `items.<i>.remove` (= куплено), `items.<i>.description`, `json`; alexa-shoppinglist `add_position`, `list_activ`, `to_inactiv_list`; alexa2 (списки как состояния)

Кандидаты: bring, todoist2, alexa2, kitchenowl, alexa-shoppinglist, shoppingroute (псевдонимы).

---

## устройство — сопряжение и обслуживание

### `device.startPairing {seconds?, code?, device?}` — запись

Открывает сеть для новых устройств: `{ok, until}`. Затем «назови это светом в коридоре, он в коридоре» →
`device.renameDevice` плюс комната. `device` с `code`: сопрягает одно устройство, которое ждёт этого (HomeKit, Matter);
`device.getPairable {}` → `{devices: [{id, name, category}]}` показывает их список.

Существующие: zigbee `letsPairing {stop?, id?, code?}` ≈ (отвечает только ошибками); deconz `openNetwork` ≈ (без параметров;
никогда не отвечает), 🔸 `Gateway_info.network_open`; homekit-controller `pairDevice {deviceId, pin}` ≈ (`{success}`),
`getDiscoveredDevices` ≈ `getPairable`.
Кандидаты: zigbee2mqtt, hue, hm-rpc (режим установки; его `lite:pair` сопрягает адаптер с openccu-lite, а не
устройства), zwave2, matter (код сопряжения).

### `device.renameDevice {id, name}` — запись

Существующие: zigbee `renameDevice` ✅, tr-064 `setHostName {mac, name}` ≈, assistant `setDeviceName {stateId, name, language}` ≈ (записывает `common.smartName`); 🔸 deconz `Lights.<id>.name` (и датчиков и групп), easee
`<charger>.name` (переименовывает его в облаке Easee); tradfri переименовывает на шлюзе, когда `common.name` объекта
меняется.
Кандидаты: zigbee2mqtt, hue, deconz, shelly, homekit-controller, tradfri.

### `device.identify {id}` / `device.removeDevice {id}` — запись

`identify`: устройство мигает или подаёт сигнал — «какая из них лампа в коридоре?». `removeDevice` удаляет его со шлюза
вместе с его объектами (только по запросу пользователя).

Существующие: homekit-controller `identify {deviceId}` ≈, `unpairDevice {deviceId}` ≈; deconz `deleteLight`,
`deleteSensor` (id как текст) ≈ (никогда не отвечают).
Кандидаты: zigbee, hue, deconz (`identify` = alert), zigbee2mqtt.

### `device.getGroups {}` / `device.createGroup {name, devices?}` / `device.deleteGroup {id}` — чтение / запись / запись

`getGroups` отвечает `{groups: [{id, name, devices}]}`. «Объедини три лампы гостиной в одну группу.»

Существующие: tradfri `getGroups {type?}` ≈ (`{error: null, result: {<id>: {id, name, deviceIDs}}}`), `addVirtualGroup` ≈
(без имени; `editVirtualGroup {id, name?, deviceIDs?}` задаёт его), `deleteVirtualGroup {id}` ≈ (группы в ioBroker, а не на
шлюзе); deconz `createGroup "<name>"` ≈, `deleteGroup "<id>"` ≈ (никогда не отвечает).
Кандидаты: zigbee, hue, zigbee2mqtt.

### `device.getUpdates {}` / `device.installUpdate {device}` — чтение / запись

`getUpdates` отвечает `{updates: [{device, name, current, latest}]}`.
Существующие: zigbee `checkOtaAvail`/`startOta` ≈ (для каждого устройства), aura `adapterUpdates` ≈ (адаптеры), growatt
`checkLoggerFirmware {sn, type, version}` ≈ (один датагер; необработанный ответ Growatt); hm-rpc 🔸
`<device>.0.FIRMWARE_UPDATE_STATE` (HmIP).
Кандидаты: zigbee2mqtt, shelly, esphome (его API панели управления может компилировать и загружать; пока не использовался), hue,
unifi-network, hm-rpc, deconz.

### `device.startBackup {kind?}` / `device.getBackups {}` — запись / чтение

`getBackups` отвечает `{backups: [{name, ts, size, storage}]}`. «Когда была последняя резервная копия? Сделай её сейчас.»
Существующие: backitup `list` ≈ (резервное копирование запускается через состояния 🔸), zigbee `backup` ≈.
Кандидаты: backitup (запуск как команда с ответом), proxmox.

---

## docs — документы и почта

### `docs.searchDocuments {query, limit?}` / `docs.getDocument {id, fileName?}` — чтение

`searchDocuments` отвечает `{documents: [{id, title, date, correspondent?, tags?}]}`, `getDocument`
`{data, contentType}` или `{file}` (правило 7). «Найди счёт за холодильник и отправь его мне.»
Существующие: paperless-ngx `dashboardSearch {query?, tags?}` ≈, `dashboardGlobalSearch {query}` ≈; icloud
`driveListFolder {path?}` ≈ (просматривает папку iCloud Drive), `driveGetFile {path | fileId}` ≈
(`{success, name, size, base64}`, без `contentType`).
Кандидаты: paperless-ngx (`getDocument`).

### `docs.getMails {from?, unread?, since?, limit?}` — чтение

Ответ `{mails: [{id, from, subject, date, text?}]}`. «Было ли письмо из налоговой?»
Существующие: imap `getIMAPRequest {name, search, max, fetch, bodie, parse}` ≈ (необработанный поиск IMAP). Кандидаты: imap.

---

## phone — звонки

### `phone.call {to, from?, text?}` / `phone.hangup {call?}` / `phone.getCalls {}` — запись / запись / чтение

Существующие: asterisk-docker `call {from, to}`, `hangup {call?, extension?}`, `getCalls` ✅; telegram
`call {text, user?}` ≈ (голосовой вызов, который озвучивает текст); sevenio `voice {to, text, from?, ringtime?}` ≈ (телефонный
звонок, который озвучивает текст; `to` только как номер). Кандидаты: tr-064 (набор номера с FRITZ!Fon).

---

## Дополнительные предложения по семействам

Меньшие семейства, пока с одним или двумя адаптерами каждое. Не проработаны так подробно, как перечисленные выше.

- **дверной звонок** - `doorbell.getReplies {device?}` → `{replies: [{id, name}]}`, `doorbell.reply {device?, reply}` (записанный ответ, воспроизводимый у двери), `doorbell.chime {device?, sound?}`. eusec `getQuickResponseVoices` ≈, `quickResponse` ≈, `chime` ≈. Кандидаты: ring, unifi-protect (текст на дверном звонке).
- **transport** — `transport.getDepartures {station?, limit?}` → `{departures: [{line, direction, when, delay, platform, cancelled?}]}` ("когда следующий автобус?"), `transport.getJourneys {from, to, at?}`, `transport.findStation {query}`. public-transport 🔸 (отправления и пересадки из настроек как состояний).
- **parcel** — `parcel.getParcels {active?}` → `{parcels: [{id, description, carrier, status, eta, deliveryWindow, lastEvent}]}` ("когда придет моя посылка?"), `parcel.addParcel {trackingNumber, carrier, description}`. parcelapp `addDelivery {tracking_number, carrier_code, description}` ≈, 🔸 `deliveries.*`. Кандидаты: parcel.
- **schedule** (временные выключатели) — `schedule.getSchedules {}` → `{schedules: [{id, name, enabled, triggers: [{id, time | astro, offset, weekdays, value}]}]}`, `schedule.enable {schedule, enabled}`, `schedule.addTrigger {schedule, time | astro, offsetMinutes?, weekdays?, value}`, `schedule.removeTrigger {schedule, trigger}` ("выключить садовый свет на закате в будние дни"). time-switch `add-trigger`, `update-trigger`, `delete-trigger`, `enable-schedule`, `disable-schedule` ≈ (сделан для своего виджета; никогда не отвечает). Кандидаты: schedule-switcher, heatingcontrol.
- **timer** — `timer.setTimer {seconds, name?, device?}`, `timer.getTimers {}`, `timer.cancelTimer {id | name}`. ioBroker.assistant `setTimer`, `listTimers`, `cancelTimer` ≈; 🔸 mytime `Countdowns.<name>.cmd` (его `setCountdownConfig` задает продолжительность), lametric - приложение обратного отсчета. Кандидаты: alexa2.
- **contacts** — `contacts.findContact {query}` → `{contacts: [{id, name, phones, emails}]}`, для "позвонить Анне" или "написать Анне" с `phone.call` и `message.send`. icloud `getContacts {contactId? | groupName?}` ≈, sevenio `get_contacts` ≈. Кандидаты: tr-064 (телефонная книга), CardDAV.
- **files** (облачное хранилище) — `files.listFolder {path?}`, `files.getFile {path}` → `{data, contentType}`, `files.uploadFile {file, folder}` (что нужно резервным копиям и снимкам с камер). icloud `driveListFolder`, `driveGetFile`, `driveUploadFile` ≈. Кандидаты: адаптеры WebDAV/Nextcloud и Dropbox (не проверялись).

---

## Идеи для отдельных адаптеров

Эти команды не требуют стандарта: их может выполнить только один адаптер.

| Адаптер                                               | Команда или изменение                                                                                                                                    | Для                                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| nmea                                                  | `getAisTargets {radius?}` → поставляется с именем, расстоянием, пеленгом, CPA/TCPA; `setAnchorAlarm {radius}`, `clearAnchorAlarm`                        | "приближается ли судно?", "сигнализация якоря 40 м"                                           |
| victron-cerbo, mopeka, witmotion                      | `help` (адаптеры только состояний: достаточно текста вместе с `history.aggregate`)                                                                       | "сколько продержится батарея?", "сколько воды осталось?", "какой самый большой крен сегодня?" |
| satellite-display                                     | `screen.show` как наложение без сохранения; тип плитки `qr`                                                                                              | камера, карта, план, гостевая WLAN на дисплее                                                 |
| home3d                                                | `show` как команда с ответом; выделение устройств по их состоянию                                                                                        | "где открыты окна?"                                                                           |
| youtube-remote                                        | `media.search` (поиск InnerTube из ioBroker.assistant переносится туда)                                                                                  | "включить канал X" без ассистента                                                             |
| tvprogram                                             | названия каналов, совпадающие с `tv.getChannels`                                                                                                         | "переключись на криминальный сериал"                                                          |
| face                                                  | `camera.identify`                                                                                                                                        | "кто у двери?"                                                                                |
| eventlist, trashschedule, parcel, dwd, device-watcher | `help` (в основном это состояния)                                                                                                                        | "когда придет моя посылка?", "какие устройства не в сети?"                                    |
| eventlist                                             | его действующие тревоги с подтверждением (`message {id, text, level}`, `ack`, `messages`) в `help`                                                       | "какие тревоги еще не подтверждены?"                                                          |
| tankerkoenig                                          | `getPrices {fuel?, open?}` (`fuel`: e5, e10 или diesel) → `{currency, unit: 'l', stations: [{id, name, street, city, open, e5, e10, diesel}], cheapest}` | "где дизельное топливо дешевле всего?" без чтения 10 × N состояний                            |
| icloud                                                | `findDevice {device}` с ответом (сейчас состояние `findme.<id>.ping` воспроизводит звук)                                                                 | "где мой телефон?"                                                                            |
| awtrix-ng                                             | `getIcons` (значки, хранящиеся на устройстве)                                                                                                            | агент подбирает значок для `screen.show`                                                      |
| ioBroker.assistant                                    | `help`; триггеры, создаваемые во время выполнения (`createTrigger {when, say}`, хранятся в состояниях, а не в конфигурации)                              | "сообщи мне, когда стиральная машина закончит"                                                |

---

## Как ioBroker.assistant использует каталог

1. При запуске, а также когда экземпляр появляется или исчезает, он запрашивает `help` у каждого экземпляра с `common.supportedMessages.help` и хранит карту `standard → [instances]`.
2. Локальные парсеры, сейчас по одному на адаптер (`music.ts` для spotify-premium, `youtube.ts` для youtube-remote, `home3d.ts`), становятся по одному на семейство: "играть X на Y" работает для каждого `media.play`, "показать X на Y" для каждого `screen.show`, "снимок с камеры у двери" для каждого `camera.snapshot` - без облачной LLM.
3. Облачная LLM и pi-agent получают один инструмент на семейство (`play_media`, `show_on_screen`, `camera_snapshot` …) вместо чтения каждого текста справки.
4. Картинки передаются от одного адаптера к следующему без участия агента: `camera.snapshot` →
   `screen.show {kind: 'image'}` или `message.send {file}`.

Готово на данный момент: шаги 1 и 4, а также шаг 2 для `phone.call`, `screen.show`
(камера, view, text), `camera.snapshot` → `message.send` и музыка на плеерах `media.getPlayers` с
`media.search` и `media.play`. Сообщение `getStandards` перечисляет то, что нашёл ассистент. Шаг 3 открыт.