---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sip-phone/README.md
title: ioBroker.sip-phone
hash: xvp2DssMIbDG1I7dWnnX4r7jHrDdqMXNzoQCsyqEAjE=
---
![Логотип](../../../en/adapterref/iobroker.sip-phone/admin/sip-phone.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.sip-phone.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sip-phone.svg)
![Лицензия](https://img.shields.io/github/license/sadam6752-tech/ioBroker.sip-phone.svg)
![NPM](https://nodei.co/npm/iobroker.sip-phone.png?downloads=true)
![Тестирование и выпуск](https://github.com/sadam6752-tech/ioBroker.sip-phone/workflows/Test%20and%20Release/badge.svg)

# ioBroker.sip-phone

## SIP-телефон для ioBroker

Легкий телефон для ioBroker - без Asterisk, без Docker, ничего не нужно устанавливать в системе (ffmpeg поставляется вместе с адаптером). Адаптер регистрируется как IP-телефон в [AVM FRITZ!Box](https://fritz.com/) (или в любом SIP-регистраторе, который поддерживает UDP и аутентификацию Digest) и:

- звонит на номер и произносит текст (синтез речи [ioBroker.voice](https://github.com/ioBroker/ioBroker.voice)) или воспроизводит аудиофайл;
- запрашивает цифру подтверждения ("вода в подвале, нажмите 1") и звонит на следующий номер из списка, если никто не подтвердил, - голосовая тревога с эскалацией;
- принимает также голосовой ответ ("да" вместо нажатия 1);
- принимает входящие звонки по правилам для каждого номера звонящего: звонящий разговаривает с ИИ-агентом [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) ("Какая температура в гостиной?"), либо звонок передается другим телефонам;
- передает цифры в ходе звонка (например, чтобы открыть дверь с помощью домофона);
- описывает себя ИИ-агентам (`help`) и участвует в общих командах `phone.*` ioBroker.assistant.

## Настройка в FRITZ!Box

1. **Телефония › Телефонные устройства › Настроить новое устройство › Телефон › LAN/WLAN (IP-телефон)**.
2. Задайте имя (например, "ioBroker"), имя пользователя и пароль.
3. Выберите исходящий номер. Для входящих звонков выберите номера, на которые устройство должно звонить. Внутренний телефон обращается к нему по внутреннему номеру (он показан в списке телефонных устройств, например `**621`).
4. Рекомендуется: установить для этого устройства **блокировку вызовов** на платные и зарубежные номера.
5. Оставьте параметр "Разрешить вход из Интернета" **выключенным**.

## Настройки

| Вкладка          | Параметр                                                                                     | Значение                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Связь            | Регистратор                                                                                  | Адрес FRITZ!Box (IP-адрес надежнее, чем `fritz.box`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                  | Имя пользователя, пароль                                                                     | IP-телефон FRITZ!Box; пароль хранится в зашифрованном виде                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                  | Собственный SIP-порт                                                                         | UDP-порт адаптера, по умолчанию 5062 (порт 5060 часто занят)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|                  | RTP-порты                                                                                    | UDP-порты для голоса, по одному четному порту на каждый звонок (по умолчанию 40000-40019)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                  | За маршрутизатором (NAT)                                                                     | Автоматически: адаптер регистрируется с адресом, который видит FRITZ!Box. Нужно, если между ioBroker и FRITZ!Box стоит другой маршрутизатор; проброс портов не требуется                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                  | Проверить соединение                                                                         | Показывает регистрацию работающего экземпляра                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Аудио            | Кодеки                                                                                       | G.711 A-law (PCMA) и µ-law (PCMU)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|                  | Передавать цифры как                                                                         | SIP INFO (что использует FRITZ!Box) или события RFC 2833; принимаемые цифры распознаются в обоих вариантах                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                  | Вывод речи                                                                                   | **ioBroker.voice** (локальный, Piper; его голос), **OpenRouter** (например, `heygen/heygen-voice-1-turbo`, по умолчанию, или `elevenlabs/eleven-flash-v2.5`) или **OpenAI или совместимый сервер** (`/v1/audio/speech`), с выбором модели и голоса. API-ключ хранится в адаптере в зашифрованном виде либо берется из центрального хранилища учетных данных admin 8, либо из общесистемных настроек ИИ admin (Системные настройки, вкладка ИИ), если в них используется тот же провайдер. Кнопка **Проверить вывод речи** произносит короткий текст с текущими значениями формы и показывает, работают ли сервер и ключ. Модели и голоса предлагает провайдер. Если сервер не отвечает, речь произносит экземпляр ioBroker.voice (настройка Резервный вывод речи, либо отсутствие резерва). При использовании сервера текст каждого озвученного ответа передается этому сервису |
|                  | Путь к ffmpeg                                                                                | Только для MP3, OGG и аналогичных файлов; пусто = ffmpeg, поставляемый с адаптером ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)); речь и WAV не требуют ffmpeg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|                  | Тестовый звонок                                                                              | Звонит на номер и произносит текст                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Исходящие звонки | Разрешенные номера                                                                           | Один шаблон на строку, `*` = любые цифры (`**6*`, `0171*`). Пусто = только внутренние номера `**…`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|                  | Контакты                                                                                     | Имя, номер, язык и "Подтверждать перед агентом" для каждого человека: `to` берет имя, номера разрешены; `call` с `agent: true` при установленной галочке сначала спрашивает "1 - поговорить, 2 - отказаться"                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|                  | Время вызова, Максимальная длительность звонка, Звонков в час                                | Пределы                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Входящие звонки  | Правила                                                                                      | Для каждого номера звонящего (шаблон как в списке разрешенных, `*` само по себе = любой звонящий): **говорить с агентом**, **передать другим телефонам** (адаптер отвечает "не сейчас", а другие телефоны продолжают звонить) или **отклонить**; язык и приветствие разговора. Побеждает первая подходящая строка                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|                  | PIN агента                                                                                   | От 4 до 12 цифр, которые звонящий набирает на клавиатуре (завершить клавишей `#` или подождать 4 с; `*` начинает ввод заново) до того, как агент ответит, поскольку номер звонящего можно подделать. Каждое правило запрашивает PIN, если только его столбец **PIN** не отключен. Три попытки на звонок; 5 неверных PIN с одного номера или 10 со всех номеров в течение часа блокируют дальнейшие звонки с PIN на этот час. Пусто = PIN не используется (при запуске в журнале появится предупреждение)                                                                                                                                                                                                                                                                                                                                                                        |
|                  | Номер без правила                                                                            | Передать другим телефонам (по умолчанию) или отклонить                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Разговор         | ИИ-агент                                                                                     | Экземпляр pi-agent; у каждого номера звонящего свой разговор (`phone:<number>`, с полом голоса `phone:<number>-female`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|                  | Инструкции для агента                                                                        | Добавляются к каждому телефонному разговору; пусто = отвечать короткими фразами для произнесения; агенту всегда велено не произносить ID объектов и другие технические названия                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
|                  | Распознавание речи, Резервное распознавание речи                                             | Один из вариантов: **ioBroker.voice** (локальный), **OpenRouter** (модель по умолчанию `openai/whisper-large-v3-turbo`, с ключом из вкладки Аудио) или **OpenAI или совместимый сервер** (`/v1/audio/transcriptions`, например speaches) со своим адресом, ключом и моделью. Резервный вариант используется, если первый не отвечает или сообщает об ошибке                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|                  | Пауза, завершающая фразу, Завершить звонок после тишины, Максимальная длительность разговора | По умолчанию 700 мс, 20 с и 900 с (максимальная длительность звонка из вкладки Исходящие звонки применяется только к звонкам, которые совершает адаптер)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                  | Голоса по языкам                                                                             | Голос для каждого языка для ответов (агент отвечает на языке звонящего); на сервере также модель для каждого языка и пол голоса, чтобы агент говорил о себе в правильной форме (русское «выключила» для женского голоса). Русский голос для ioBroker.voice загружается туда как пользовательский голос Piper (`custom:<name>`). Резервный голос ioBroker.voice для каждого языка (например, загруженный `custom:ru_RU-irina-medium`) звучит, когда сервер синтеза речи не работает. Его столбец **Распознавание речи** выбирает распознавание речи, которое лучше всего понимает этот язык, например ioBroker.voice с Canary для русского и сервер Whisper для немецкого, с экземпляром, сервером или моделью, заданными выше; пустое значение = распознавание речи выше, и резервный голос выше тоже используется.                                                             |

**Экстренные номера (110, 112, 911 …) никогда не набираются**, independently of what the allow list says.

## Команды (`sendTo`)

| Командование  | Сообщение                                                                                                                                  | Отвечать                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `call`        | `{to, text?, file?, voice?, repeat?, ringSec?, wait?, agent?, confirm?, agentPin?, agentGreeting?}`                                        | `{ok, call, number, result, seconds, agent?}`; через 15 с `{ok, pending: true, call}`, если только `wait: true` |
| `ask`         | `{to, text, answers?, repeat?, timeoutSec?, confirmText?, speech?, language?, agent?, agentPin?, agentGreeting?}`; `to` может быть списком | `{answer, label, text?, number, call, attempts, agent?}` или `{error, reason: 'NO_ANSWER', attempts}`           |
| `say`         | `{text \| file, call?}`                                                                                                                    | `{ok}` при произнесении                                                                                         |
| `sendDtmf`    | `{digits, call?}`                                                                                                                          | `{ok}`                                                                                                          |
| `hangup`      | `{call?}`                                                                                                                                  | `{ok}`                                                                                                          |
| `getCalls`    | `{}`                                                                                                                                       | `{calls: [...]}`                                                                                                |
| `getStatus`   | `{}`                                                                                                                                       | `{registered, status, …}`                                                                                       |
| `getContacts` | `{}`                                                                                                                                       | `{contacts: [{name, language?}]}` (без номеров)                                                                 |
| `help`        | `{}`                                                                                                                                       | `{help, commands}`                                                                                              |

`result` - один из `answered`, `confirmed`, `busy`, `no-answer`, `rejected`, `cancelled`, `missed` (входящий абонент повесил трубку раньше), `failed`. Ошибки: `{error, reason}` с `NOT_CONNECTED`, `NOT_ALLOWED`, `BAD_REQUEST`, `BUSY`, `NOT_FOUND`, `NO_ANSWER`. Автоответчик, который принял звонок, считается `answered`, используйте `ask`, когда подтверждение должен дать человек.

`file` - это URL http(s), `iobfile://<instance>/<path>`, data URL или base64. Пути на хосте не принимаются.

С `speech: true` `ask` также слушает в паузах сообщения и принимает устный ответ на `language`: слова подписи (`answers: {1: 'ja', 2: 'nein'}`, и человек говорит «ja, bitte» → `answer: '1'`) или да/нет для подписей, которые в другом языке означают да или нет. Без `answers` устное «да» подтверждает с `answer: 'yes'`. `text` - это то, что услышало распознавание речи.

С `agent: '9'` клавиша 9 не завершает звонок: человек разговаривает с ИИ-агентом о сообщении (см. беседу ниже). Сначала запрашивается PIN агента (`agentPin: false` пропускает его - кто-то другой мог взять трубку), затем приветствие (`agentGreeting` или встроенное). Агент знает сообщение, с которым был совершён звонок. `ask` сразу отвечает `{answer: '9', label: 'agent', agent: true, …}`; результат звонка появляется в `call.result`, когда беседа заканчивается, что может длиться до максимального времени беседы.

### Звонки для разговора с агентом, контакты

Таблица **Контакты** (вкладка Исходящие звонки) даёт людям имя: `to: 'Alex'` вместо номера (сначала точное имя, затем его часть; `NOT_FOUND` / `AMBIGUOUS` с `candidates`). Их номера можно вызывать даже без строки в списке разрешённых, экстренные номера - никогда. Язык строки - это язык звонков этому человеку.

`call` с `agent: true` звонит кому-то, чтобы поговорить с ИИ-агентом: «позвони мне» или ежедневный отчёт как задание pi-agent («позвони Alex в 18:00 и дай отчёт о системе»):

- **Подтвердить перед агентом** (флажок контакта, `confirm` в сообщении, по умолчанию включён): человек слышит текст, затем «нажмите 1, чтобы поговорить с ассистентом, или 2, чтобы отказаться от звонка». 1 начинает беседу, 2 прощается и сразу вешает трубку; ответ - это один из `ask` (`{answer: '1', agent: true}`, `{answer: '2', label:
  'declined'}` или ` NO_ANSWER`).
- Без этого беседа начинается сразу после текста (`{ok, agent: true, …}`).
- Сначала запрашивается PIN агента (`agentPin: false` пропускает его в скрипте; если его отправляет сам ИИ-агент, он игнорируется с предупреждением - агент не может отключить PIN); агент знает текст и имя контакта.
- Известного человека приветствуют по имени и времени суток («Добрый вечер, Alex, это ioBroker»), агент здоровается по имени («Alex, чем я могу помочь?») и время от времени обращается к человеку по имени. Звонящий, чей номер есть в контактах, тоже известен по имени - после PIN, поскольку один только номер можно подделать.

```js
sendTo('sip-phone.0', 'call', {
    to: 'Alex',
    agent: true,
    text: 'Good evening, here is the daily report of ioBroker.',
});
```

## Беседа с ИИ-агентом

Звонящий по правилу агента слышит приветствие и говорит: адаптер ждёт паузы, преобразует фразу в текст, спрашивает pi-agent (`sendTo('pi-agent.0', 'ask', {text, conversation: 'phone:<number>', language, instructions})`) и озвучивает ответ. Пока агент работает, мягкий двойной сигнал каждые 2 секунды сообщает звонящему, что линия всё ещё открыта. Телефон не слушает, пока говорит, поэтому его собственный голос никогда не принимается за голос звонящего - дождитесь, пока ответ будет озвучен.

- «Tschüss», «auf Wiederhören», «bye», «пока» … или 20 секунд тишины завершают звонок.
- Когда агент запрашивает подтверждение (pi-agent: "Confirmation by text in sendTo conversations"), скажите "ja" или "nein" либо нажмите 1 (да) или 2 (нет).
- Действия, которые может выполнять агент, определяются правами записи pi-agent для разговоров этого адаптера. Настройте их так же строго, как для мессенджера: звонящий идентифицируется только по номеру, который показывает FRITZ!Box.
- Второй вызов во время разговора получает ответ "busy".

### Пример: сигнал тревоги о протечке воды с подтверждением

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

### Пример: просто скажите что-нибудь

```js
sendTo('sip-phone.0', 'call', { to: '**9', text: 'Dinner is ready!' }); // **9 rings all phones
```

## Штаты

| Состояние                                                                               | Значение                                                                                                  |
| --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `info.connection`                                                                       | `true` во время регистрации                                                                               |
| `info.status`, `info.lastError`                                                         | Статус регистрации и последняя ошибка                                                                     |
| `call.state`                                                                            | `idle`, `dialing`, `ringing`, `connected`, `ended`                                                        |
| `call.direction`                                                                        | `out` или `in`                                                                                            |
| `call.number`, `call.name`, `call.id`, `call.startedAt`, `call.duration`, `call.result` | Текущий или последний вызов                                                                               |
| `call.dtmf`                                                                             | Цифры, полученные в текущем вызове                                                                        |
| `call.heard`, `call.answer`                                                             | В разговоре: последние слова звонящего и последний ответ агента                                           |
| `call.dial` (доступно для записи)                                                       | Запишите номер, чтобы позвонить по нему; текст, записанный в `call.say` незадолго до этого, будет озвучен |
| `call.say`, `call.play` (доступно для записи)                                           | Текст или URL аудио: озвучивается в текущем вызове или запоминается для следующего `call.dial`            |
| `call.sendDtmf` (доступно для записи)                                                   | Цифры для отправки                                                                                        |
| `call.hangup` (доступно для записи)                                                     | Завершает вызов                                                                                           |
| `history.lastCalls`                                                                     | Последние 20 вызовов в формате JSON                                                                       |

## Сеть

Адаптер использует один UDP-порт для SIP (по умолчанию 5062) и по одному UDP-порту на каждый вызов из диапазона RTP. За вторым роутером (например, шлюзом UniFi перед FRITZ!Box) он работает без проброса портов: регистрируется по адресу, который видит FRITZ!Box, поддерживает это сопоставление открытым каждые 15 секунд и отправляет голос в первую очередь. SIP-пакеты с адресов, отличных от адреса регистратора, игнорируются.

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