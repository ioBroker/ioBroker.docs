---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.max/README.md
title: ioBroker.max
hash: kfQi2pKH8kE0gJXC+hU2GALyDPiRGyDIJ3zHFOe248k=
---
![Логотип](../../../en/adapterref/iobroker.max/admin/max.png)

![Стабильный](https://iobroker.live/badges/max-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.max.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.max.svg)
![Лицензия](https://img.shields.io/github/license/sadam6752-tech/ioBroker.max.svg)
![NPM](https://nodei.co/npm/iobroker.max.png?downloads=true)
![Тестирование и выпуск](https://github.com/sadam6752-tech/ioBroker.max/actions/workflows/test-and-release.yml/badge.svg)
![Количество установок](https://iobroker.live/badges/max-installed.svg)

# ioBroker.max

**Адаптер ioBroker для интеграции с ботом мессенджера MAX**

Отправка и получение сообщений через бота [мессенджера MAX](https://max.ru) из ioBroker.\
По аналогии с ioBroker.telegram - отправка уведомлений, приём команд, управление устройствами.

## Функции

- Отправка сообщений конкретным пользователям или всем известным пользователям
- Приём сообщений и команд от пользователей
- Объекты пользователей создаются динамически при первом контакте
- Контроль доступа через список разрешённых ID пользователей
- Отправка изображений, видео, аудио и файлов (локальный путь или URL http(s), например снимок с камеры)
- Кнопки под сообщением (меню, как в адаптере Telegram)
- Ответ на команды только пользователю (или групповому чату), который их отправил - `communicate.request` / `communicate.response`, как в адаптере Telegram
- Групповые чаты: отправка в группу, участником которой является бот, и приём её сообщений
- Форматирование текста (Markdown или HTML), ID сообщений, редактирование и удаление отправленных сообщений
- Вопросы с кнопками ответов, которые ожидают ответа (`ask`)
- Уведомления ioBroker (notification-manager) и блоки Blockly для адаптера JavaScript
- Голосовые сообщения сохраняются как файлы и объявляются в `communicate.pathFile`, как и в адаптере Telegram (например, для распознавания речи другим адаптером)
- Полученные фотографии также сохраняются как файлы и объявляются в `communicate.pathFile` (например, для ИИ-агента)
- Поддержка `sendTo()` для использования в скриптах

## Установка

Установите адаптер через интерфейс ioBroker **Admin**: откройте _Adapters_, найдите `max` и установите адаптер из репозитория _Latest_ или _Stable_. Ручная установка через npm не требуется.

## Конфигурация

1. Создайте бота в мессенджере MAX через **MasterBot** и получите токен
2. Откройте настройки адаптера в ioBroker Admin
3. Введите **Bot Token**
4. При необходимости укажите **Allowed User IDs** (через запятую), чтобы ограничить доступ

Токен бота хранится **в зашифрованном виде** (`encryptedNative`) и **защищён** (`protectedNative`): js-controller шифрует его системным секретом, и другие адаптеры не могут его прочитать. Версии до 0.1.11 хранили токен в открытом виде; при первом запуске версии 0.1.12 адаптер сам переносит такой токен в зашифрованное хранилище (запись в журнале `The MAX bot token is now stored encrypted`, после чего требуется один перезапуск). Если токен не удаётся прочитать после обновления (запись в журнале `token was rejected` или `token is unreadable`), введите его заново в настройках.

### Сертификат API MAX

API MAX (`platform-api2.max.ru`) использует сертификат, выпущенный **Доверенным корневым центром сертификации России** Министерства цифрового развития России. Node.js не включает этот корневой сертификат и игнорирует хранилище доверенных сертификатов операционной системы, поэтому соединения завершались бы ошибкой `fetch failed (UNABLE_TO_GET_ISSUER_CERT_LOCALLY)`. Поэтому адаптер включает этот корневой сертификат (`lib/certs/russian-trusted-root-ca.pem`, действителен до 2032 года, SHA-256 `D2:6D:2D:02:31:B7:C3:9F:92:CC:73:85:12:BA:54:10:35:19:E4:40:5D:68:B5:BD:70:3E:97:88:CA:8E:CF:31`) и доверяет ему **только для собственных запросов к API MAX**. На хост ничего устанавливать не нужно, а глобальное хранилище доверия Node.js и все остальные адаптеры остаются без изменений.

## Использование

Во всех примерах `123456` обозначает ID пользователя MAX, а `-987654321` - ID группового чата (ID групповых чатов отрицательные). Пользователь получает ID, как только пишет боту или нажимает **Start**: он появляется как канал `max.0.users.<userId>` и в `max.0.message.userId`.

### Отправка через состояние

Запишите в `max.0.message.send`:

- `"123456|Hello World"` - отправка пользователю 123456 (только числовой префикс считается ID пользователя)
- `"Hello everyone"` - отправка всем известным пользователям (если включено `sendToAllUsers`); текст вида `"Status|ok"` без числового префикса также отправляется как рассылка
- JSON-объект, например `{"userId": 123456, "text": "Door", "image": "/opt/iobroker/snapshot.jpg"}` - те же поля, что и для `sendTo()` ниже; без `userId` это рассылка

`max.0.users.<userId>.send` принимает обычный текст (отправляется как есть, включая `|`) или тот же JSON-объект без `userId`.

Примеры значений состояния:

| Состояние                 | Значение                                                                                | Эффект                                         |
| ------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `max.0.message.send`      | `123456\|Washing machine is done`                                                       | текст пользователю 123456                      |
| `max.0.message.send`      | `Alarm armed`                                                                           | текст всем известным пользователям             |
| `max.0.message.send`      | `{"userId": 123456, "text": "Front door", "image": "http://192.168.1.20/snapshot.jpg"}` | снимок с камеры с подписью пользователю 123456 |
| `max.0.message.send`      | `{"text": "Monthly report", "file": "/opt/iobroker/report.pdf"}`                        | файл всем известным пользователям              |
| `max.0.users.123456.send` | `Hello`                                                                                 | текст этому пользователю                       |
| `max.0.users.123456.send` | `{"image": ["/tmp/a.jpg", "/tmp/b.jpg"]}`                                               | два изображения этому пользователю             |
| `max.0.users.123456.send` | `{"video": "/tmp/clip.mp4", "text": "Motion in the garden"}`                            | видео с подписью этому пользователю            |

### Отправка через скрипт

```javascript
sendTo('max.0', 'send', { userId: '123456', text: 'Hello!' });
// or to all:
sendTo('max.0', 'send', 'Hello everyone!');

// with an answer
sendTo('max.0', 'send', { userId: '123456', text: 'Hello!' }, res => {
    if (res.error) {
        log(`MAX: ${res.error}`, 'warn');
    } else {
        log(`MAX: sent as ${res.messageId}`);
    }
});
```

### Форматирование текста

`format: 'markdown'` или `format: 'html'` форматирует текст с разметкой MAX. Для скриптов, написанных для адаптера Telegram, также принимается `parse_mode`: `'HTML'` преобразуется в `html`, а `'Markdown'` и `'MarkdownV2'` - в `markdown`. Без обоих параметров текст отправляется как обычный, как и раньше. Форматирование работает вместе с вложениями и кнопками, в `sendTo()`, в JSON-значениях состояний (`message.send`, `users.<userId>.send`, `chats.<chatId>.send`) и в `editMessage`.

```javascript
sendTo('max.0', 'send', { userId: 123456, text: '<b>Alarm</b> in the <i>garage</i>', format: 'html' });
sendTo('max.0', 'send', { userId: 123456, text: '**Alarm** in the garage', format: 'markdown' });
sendTo('max.0', 'send', { userId: 123456, text: '<b>Alarm</b>', parse_mode: 'HTML' }); // Telegram style
```

Разметка - это разметка MAX, а не Telegram: текст, экранированный для Telegram MarkdownV2 (`\.`, `\!`), в MAX может выглядеть иначе - при переносе такого скрипта уберите экранирование. Какие теги и элементы Markdown отображает MAX, описано в документации по MAX Bot API (<https://dev.max.ru/docs-api>).

### ID сообщений, редактирование и удаление

Каждый `send` отвечает идентификатором отправленного сообщения (`messageId`, например, `returnMessageIds: true` адаптера Telegram):

| Получатель                             | Отвечать                                                                                                      |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| один пользователь / один групповой чат | `{ result: 'sent', messageId: 'mid.…' }`                                                                      |
| рассылка                               | `{ result: 'sent', sent, failed, skipped, messages: [{ userId, messageId }], failures: [{ userId, error }] }` |

По идентификатору сообщение можно позднее изменить или удалить:

```javascript
sendTo('max.0', 'send', { userId: 123456, text: 'Washing machine: 10 min left' }, res => {
    if (res.messageId) {
        // later: change the text (and the buttons)
        sendTo('max.0', 'editMessage', { messageId: res.messageId, text: 'Washing machine: <b>done</b>', format: 'html' });
        // or remove the message
        // sendTo('max.0', 'deleteMessage', { messageId: res.messageId });
    }
});
```

- `editMessage` `{ messageId, text?, format?, keyboard? }` отвечает `{ result: 'edited', messageId }`. Без `keyboard` кнопки остаются без изменений, `keyboard: null` удаляет их, а новый `keyboard` заменяет их.
- `deleteMessage` `{ messageId }` отвечает `{ result: 'deleted', messageId }`.
- Ошибки возвращаются как `{ error }` (см. [Устранение неполадок](#answers-of-sendto)).

### Вопросы с кнопками ответов (ask)

`ask` отправляет вопрос с одной кнопкой на каждый вариант ответа и ожидает ответа от запрошенного пользователя (или от любого участника запрошенного группового чата). Обратный вызов получает ответ:

```javascript
sendTo('max.0', 'ask', {
    userId: 123456,                        // or chatId: -987654321
    text: 'Open the gate?',
    answers: ['Yes', 'No'],
    timeout: 60,                           // seconds, default 60, at most 3600
}, answer => {
    if (answer.data === '0') {             // index of the pressed answer
        setState('0_userdata.0.gate', true);
    }
    // answer = { data: '0', text: 'Yes', userId, chatId, messageId }, or { timeout: true } without an answer
});
```

Нажатая кнопка подтверждается в MAX текстом ответа. Ответы не записываются в `communicate.request`. Незавершенные вопросы завершаются с `{ error: 'Adapter stopped' }` при остановке экземпляра.

### Уведомления ioBroker

Адаптер получает уведомления ioBroker (`supportedMessages.notifications`), как и адаптер Telegram: выберите `max.0` в настройках адаптера **notification-manager**. Уведомление отправляется в виде HTML без звука, с его категорией, хостом и последним сообщением каждого экземпляра:

- каждому пользователю из **Allowed User IDs** - также тем пользователям, которые еще не известны (они должны были нажать **Start** в боте, иначе MAX отклонит сообщение);
- без этого списка - каждому известному пользователю.

Настройка **Send to all known users** к уведомлениям **не** применяется. Адаптер отвечает `{ sent: true }`, если хотя бы один пользователь получил уведомление, иначе `{ sent: false }`, чтобы notification-manager мог попробовать следующий мессенджер.

### Сообщения для скриптов и ИИ-агентов (help)

`sendTo('max.0', 'help', {})` отвечает `{ help, commands }`: `help` описывает все команды с их параметрами и отвечает на английском языке, для ИИ-агентов (например, ioBroker.pi-agent) и авторов скриптов; `commands` перечисляет каждую команду с `write` (`true`, если она что-либо отправляет, изменяет или удаляет). Работает также тогда, когда бот не запущен.

### Общие команды для сообщений (каталог ioBroker.assistant)

Помимо собственных команд, адаптер отвечает на общие команды семейства `message` из [каталога ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant/blob/main/HELP.md), чтобы агенты, скрипты и ассистент одинаково обрабатывали все мессенджеры. Они перечислены в ответе на `help` с `standard: 'message.<command>'`. Старые команды (`send`, `ask`, `editMessage`, `deleteMessage`) сохраняют свои ответы.

| Командование            | Сообщение                                                         | Отвечать                                                            |
| ----------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| `message.getRecipients` | `{}`                                                              | `{ recipients: [{ id, name, kind: 'user' \| 'group', default? }] }` |
| `message.send`          | `{ text, recipient?, title?, file?, files?, priority?, format? }` | `{ ok: true, sent: 1, id }`                                         |
| `message.ask`           | `{ text, answers?, recipient?, timeoutSec? }`                     | `{ answer, index?, from, id }` или `{ timeout: true }`              |
| `message.edit`          | `{ id, text }`                                                    | `{ ok: true, id }`                                                  |
| `message.delete`        | `{ id }`                                                          | `{ ok: true, id }`                                                  |

- `recipient`: идентификатор или имя известного пользователя или группового чата (без учета регистра, точное имя важнее частичного совпадения). Если параметр не указан, используется получатель по умолчанию: единственный пользователь в **Allowed User IDs** или единственный известный получатель.
- `file` / `files`: data URL, `{ data: '<base64>', contentType, fileName? }`, `iobfile://<adapter>.<n>/<path>` или URL вида http(s). Путь на хосте ioBroker здесь не принимается (`send` принимает его).
- `title` выделяется жирным шрифтом над текстом; `priority: 'low'` отправляет без звука.
- `message.ask` без `answers` ожидает следующее текстовое сообщение от получателя.
- При ошибках `{ error, reason }` отвечает `reason` `NOT_CONNECTED`, `NOT_FOUND` / `AMBIGUOUS` (с `candidates`), `BAD_REQUEST` или `NOT_SUPPORTED`.

```js
const res = await sendToAsync('max.0', 'message.send', { recipient: 'Anna', text: 'Dinner is ready' });
```

### Blockly

Адаптер добавляет два блока в категорию **sendTo** адаптера JavaScript:

| Блок                                                                                                                                                                                      | Генерирует                                                                                         |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **MAX** - экземпляр, сообщение, идентификатор пользователя или группового чата, формат, без уведомления, вложение (изображение, файл, видео, аудио: путь или URL), уровень логирования    | `sendTo('max.0', 'send', { ... })`                                                                 |
| **ask via MAX** - экземпляр, вопрос, идентификатор пользователя или группового чата, формат, уровень логирования, ответы (значок шестеренки: добавить ответы), одна ветка на каждый ответ | `sendTo('max.0', 'ask', { ..., answers: [...] }, async (msg) => { if (msg.data == '0') { ... } })` |

При **all instances** вызов уходит каждому экземпляру адаптера (`sendTo('max', ...)`).

### Сообщения без уведомления

`notify: false` отправляет сообщение без звука (без звукового сигнала или всплывающего окна на телефоне). `disable_notification: true` адаптера Telegram также принимается, поэтому существующие скрипты продолжают работать. Работает в `sendTo()` и в значениях состояний JSON.

```javascript
sendTo('max.0', 'send', {
    chatId: -987654321,
    text: 'Radiation: ' + getState('0_userdata.0.radiation').val + ' µSv/h',
    notify: false,
});
```

### Отправка изображений, видео, аудио и файлов

```javascript
// a picture with a caption
sendTo('max.0', 'send', { userId: 123456, text: 'Front door', image: '/opt/iobroker/iobroker-data/snapshot.jpg' });

// straight from a camera in the local network (credentials in the URL are sent as basic auth)
sendTo('max.0', 'send', { userId: 123456, image: 'http://user:password@192.168.1.20/snapshot.jpg' });

// several attachments in one message
sendTo('max.0', 'send', { userId: 123456, image: ['/tmp/a.jpg', '/tmp/b.jpg'], file: '/opt/iobroker/report.pdf' });

// video and audio
sendTo('max.0', 'send', { userId: 123456, video: '/tmp/clip.mp4' });
sendTo('max.0', 'send', { userId: 123456, audio: '/tmp/doorbell.mp3' });
```

- `image`, `video`, `audio`, `file`: путь к локальному файлу или URL `http(s)`, одна строка или список; `text` необязателен, если указано вложение.
- Адаптер сам загружает файл (в том числе с устройств локальной сети, до которых MAX не может добраться) и выгружает его в MAX; файлы размером более 100 МБ отклоняются.
- При рассылке каждое вложение загружается только один раз и отправляется всем пользователям.

Обратный вызов получает `{ result: 'sent', messageId }` для одного пользователя, `{ result: 'sent', sent, failed, skipped,
messages, failures }` для рассылки или `{ error: '...' }`, если ничего не было доставлено (нет текста или вложения, бот не запущен, ` sendToAllUsers` отключён, нет известных пользователей, вложение не читается или загрузка не удалась, доставка не удалась).

Рассылки доходят только до пользователей, которые ранее писали боту и которые разрешены в **Allowed User IDs**.

### Ответы на команды пользователя (как в адаптере Telegram)

Каждое сообщение (и каждое нажатие кнопки) публикуется как `telegram.0.communicate.request`:

| Состояние                            | Содержание                                                                                                                       |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `max.0.communicate.request`          | `[Name]text` — записывается **последним**, срабатывание по этому состоянию                                                       |
| `max.0.communicate.requestUserId`    | ID пользователя-отправителя                                                                                                      |
| `max.0.communicate.requestChatId`    | ID групповой беседы, `0` для личного диалога                                                                                     |
| `max.0.communicate.requestMessageId` | ID сообщения MAX                                                                                                                 |
| `max.0.communicate.response`         | Здесь можно записать текст или JSON-объект: он уйдёт в ту же групповую беседу или лично отправителю                              |
| `max.0.communicate.pathFile`         | Полный путь к последнему полученному голосовому сообщению или фото (см. [Голосовые сообщения](#voice-messages), [Фото](#photos)) |

Идентификаторы записываются до запроса, поэтому скрипт, запущенный по `communicate.request`, читает соответствующие значения. Скрипт, написанный для адаптера Telegram, требует лишь небольших изменений:

```javascript
on({ id: 'max.0.communicate.request', ack: true, change: 'any' }, obj => {
    const value = String(obj.state.val);
    const user = value.substring(value.indexOf('[') + 1, value.indexOf(']'));
    const command = value.substring(value.indexOf(']') + 1).trim().toLowerCase();

    if (command === '/start' || command === 'menu') {
        setState('max.0.communicate.response', JSON.stringify({
            text: `Hello ${user}, what do you need?`,
            keyboard: [['Pool', 'Temperature'], ['Lights off']],
        }));
    } else if (command === 'pool') {
        const level = getState('0_userdata.0.pool.level').val;
        const volume = getState('0_userdata.0.pool.volume').val;
        setState('max.0.communicate.response', `Pool level: ${level} m, ${volume} m³`);
    }
});
```

То же самое с `sendTo()` и состоянием для каждого пользователя — ответ уходит только отправителю:

```javascript
on({ id: /^max\.0\.users\.\d+\.last_message$/, ack: true, change: 'any' }, obj => {
    const userId = obj.id.split('.')[3];
    if (String(obj.state.val).trim().toLowerCase() === 'pool') {
        sendTo('max.0', 'send', { userId, text: `Pool level: ${getState('0_userdata.0.pool.level').val} m` });
    }
});
```

### Кнопки (меню)

`keyboard` добавляет кнопки под сообщением: список строк, каждая строка — список кнопок (не более 7 в строке, 30 строк, 210 кнопок).

| Кнопка                                         | Действие при нажатии                                                                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `'Pool'`                                       | отправляет `Pool` как сообщение пользователя — обрабатывается как введённая вручную команда                          |
| `{ text: 'Open gate', callback: 'gate_open' }` | полезная нагрузка `gate_open` поступает в `communicate.request` (`[Name]gate_open`) и `users.<userId>.callback_data` |
| `{ text: 'Website', url: 'https://…' }`        | открывает ссылку                                                                                                     |

```javascript
sendTo('max.0', 'send', {
    userId: 123456,
    text: 'Garden',
    keyboard: [
        ['Pool', 'Temperature'],
        [{ text: 'Open gate', callback: 'gate_open' }, { text: 'Camera', url: 'http://192.168.1.20/' }],
    ],
});

// confirm a callback button with a short notification
on({ id: 'max.0.communicate.request', ack: true, change: 'any' }, obj => {
    if (String(obj.state.val).endsWith(']gate_open')) {
        const userId = getState('max.0.communicate.requestUserId').val;
        setState('0_userdata.0.gate', true);
        sendTo('max.0', 'answerCallback', { userId, text: 'Gate opens' });
    }
});
```

Клавиатура также работает в значениях состояний JSON, например `max.0.users.123456.send` = `{"text": "Menu", "keyboard": [["Pool", "Temperature"]]}`.

### Групповые беседы

Добавьте бота в групповую беседу в MAX. Адаптер создаёт канал `max.0.chats.<chatId>` (название берётся по имени беседы) при добавлении бота или при первом сообщении. В зависимости от настроек группы боту может потребоваться статус администратора, чтобы получать все сообщения.

| Состояние                                             | Содержание                                                  |
| ----------------------------------------------------- | ----------------------------------------------------------- |
| `max.0.chats.<chatId>.last_message`                   | последнее сообщение в беседе                                |
| `max.0.chats.<chatId>.last_user_id` / `last_username` | отправитель последнего сообщения                            |
| `max.0.chats.<chatId>.callback_data`                  | последний нажатый payload кнопки в беседе                   |
| `max.0.chats.<chatId>.send`                           | текст или JSON (вложения, клавиатура) для отправки в беседу |

Сообщения в группе также задают `max.0.message.chatId` и `max.0.communicate.requestChatId`, поэтому `max.0.communicate.response` отвечает в группе. Участники группы не становятся записями ниже `max.0.users` и не получают рассылки.

```javascript
// to a group chat
sendTo('max.0', 'send', { chatId: -987654321, text: 'Washing machine is done' });
sendTo('max.0', 'send', { chatId: -987654321, image: 'http://192.168.1.20/snapshot.jpg', text: 'Doorbell' });
```

Через состояние: `max.0.message.send` = `-987654321|Washing machine is done` (отрицательный ID перед `|` всегда означает групповую беседу, а не рассылку), или `max.0.chats.-987654321.send` = `Washing machine is done`. Отрицательное `userId` в `sendTo()` также принимается как `chatId`.

### Голосовые сообщения

Голосовое сообщение от разрешённого пользователя (см. **Allowed User IDs**) загружается и сохраняется в папке данных ioBroker:

```
<iobroker-data>/max_<instance>/voice/<message id>.<ext>
```

например `/opt/iobroker/iobroker-data/max_0/voice/mid.0000abc.ogg`. Расширение берётся из content type загрузки (или из URL), по умолчанию `.ogg`. Хранятся 20 самых новых файлов, более старые удаляются.

Затем адаптер записывает в следующем порядке:

1. `max.0.communicate.requestChatId`, `max.0.communicate.requestUserId`, `max.0.communicate.requestMessageId` — отправитель голосового сообщения;
2. `max.0.communicate.pathFile` — полный путь к файлу (всегда с `/` в качестве разделителя).

Это тот же контракт, что и `telegram.0.communicate.pathFile` у адаптера Telegram, поэтому адаптер или скрипт, который расшифровывает голосовые сообщения Telegram, можно так же направить на `max.0`. Сообщение, содержащее только голосовое сообщение, не записывает `communicate.request`, `message.received` или `users.<userId>.last_message` с пустым текстом; голосовое сообщение с подписью записывает и текст, и файл.

```javascript
on({ id: 'max.0.communicate.pathFile', ack: true, change: 'any' }, obj => {
    const file = String(obj.state.val);
    if (!file.includes('/voice/')) {
        return;
    }
    const userId = getState('max.0.communicate.requestUserId').val;
    const chatId = getState('max.0.communicate.requestChatId').val;   // 0 = private dialog
    log(`Voice message from ${userId}${chatId ? ` in chat ${chatId}` : ''}: ${file}`);
    // e.g. hand the file to a speech recognition, then answer with
    // sendTo('max.0', 'send', chatId ? { chatId, text } : { userId, text });
});
```

Файл находится на хосте ioBroker экземпляра `max`; потребитель на другом хосте многохостовой системы не может его прочитать. При уровне логирования `debug` адаптер записывает в лог типы вложений каждого входящего сообщения (`Attachments of message …: audio{payload:url,token}`) и путь к каждому сохранённому голосовому сообщению.

### Фото

Фото от разрешённого пользователя (вложения типа `image`) загружаются и сохраняются так же, как голосовые сообщения, всегда и без отдельной настройки:

```
<iobroker-data>/max_<instance>/photo/<message id>.<ext>          one photo in the message
<iobroker-data>/max_<instance>/photo/<message id>_<n>.<ext>      several photos: _1, _2, ...
```

например `/opt/iobroker/iobroker-data/max_0/photo/mid.0000abc.jpg`. Расширение (`.jpg`, `.png`, `.webp`,
`.gif`) берётся из типа содержимого загрузки, иначе из первых байтов файла, иначе из URL; `.jpg`
по умолчанию. Файлы больше 20 МБ не загружаются. Самые новые **50 файлов** папки с фотографиями сохраняются, а более старые удаляются при сохранении новой фотографии (папка с голосовыми записями хранит собственные 20 самых новых файлов).

Адаптер записывает в следующем порядке:

1. `max.0.communicate.requestChatId`, `max.0.communicate.requestUserId`, `max.0.communicate.requestMessageId` — отправитель сообщения;
2. `max.0.communicate.pathFile` — по одному разу для каждого фото, с полным путём к файлу (всегда с `/` в качестве разделителя);
3. только если у сообщения есть подпись: `max.0.communicate.request` (`[Name]caption`), как и для текстового сообщения.

Фото и подпись одного сообщения несут один и тот же `communicate.requestMessageId`, поэтому потребитель может объединить их вместе.
Фото без подписи записывает только `communicate.pathFile`; `communicate.request`, `message.received` и
`users.<userId>.last_message` остаются без изменений. Фото пользователей, которые не разрешены, не загружаются. Фото, загрузка которого не удалась, регистрируется как предупреждение (`Photo 1 of 2 from … could not be saved: …`); остальные фото и подпись всё равно публикуются.

```javascript
const photos = {};   // message id -> list of files

on({ id: 'max.0.communicate.pathFile', ack: true, change: 'any' }, obj => {
    const file = String(obj.state.val);
    if (!file.includes('/photo/')) {
        return;                                  // a voice message
    }
    const messageId = getState('max.0.communicate.requestMessageId').val;
    (photos[messageId] = photos[messageId] || []).push(file);
    log(`Photo ${file} from ${getState('max.0.communicate.requestUserId').val}`);
});

on({ id: 'max.0.communicate.request', ack: true, change: 'any' }, obj => {
    const messageId = getState('max.0.communicate.requestMessageId').val;
    const files = photos[messageId];
    if (files) {
        delete photos[messageId];
        log(`Caption ${obj.state.val} belongs to ${files.join(', ')}`);
    }
});
```

MAX предоставляет один URL для загрузки на каждое фото; выбора размеров нет, поэтому адаптер сохраняет фото так, как его предлагает MAX.
Как и в случае голосовых сообщений, файл находится на хосте ioBroker экземпляра `max`.

### Состояние соединения

`max.0.info.connection` находится в состоянии `true`, пока адаптер получает обновления от API MAX. Потеря соединения регистрируется как предупреждение и повторяется автоматически; токен, который API MAX отклоняет, сообщается как ошибка и не повторяется.

### Получение сообщений

Подпишитесь на `max.0.message.received`; `max.0.message.userId` (отправитель) и `max.0.message.chatId` (групповой чат, `0`
для личного диалога) записываются до него. Чтобы ответить отправителю, предпочтительно используйте `max.0.communicate.request` или
`max.0.users.<userId>.last_message` (см. выше).

### Состояния для каждого пользователя

Каждый пользователь получает собственный канал в `max.0.users.<userId>`:

- `last_message` — последнее полученное сообщение
- `send` — запись сюда отправляет сообщение непосредственно этому пользователю
- `callback_data` — последнее значение callback-кнопки
- `username` — отображаемое имя
- `started` — `true`, как только пользователь нажал «Start» в боте

Известные пользователи восстанавливаются из дерева объектов после перезапуска адаптера, поэтому рассылки продолжают работать, не дожидаясь, пока каждый пользователь напишет снова.

## Поиск неисправностей

### Поиск причины ошибки

`sendTo()` отвечает на каждый вызов. Записывайте ответ в журнал - в нём указана причина:

```javascript
sendTo('max.0', 'send', { chatId: -987654321, text: 'Test' }, res => {
    log('MAX: ' + JSON.stringify(res), res && res.error ? 'warn' : 'info');
});
```

`{"result":"sent"}` означает, что MAX принял сообщение. Для более подробной информации установите уровень журнала экземпляра `max.0` в
`debug` (Экземпляры → `max.0` → уровень журнала): каждое входящее сообщение записывается в журнал с отправителем и чатом.

### Ответы `sendTo()`

| Отвечать                                                                                                           | Причина                                                                                                                                                                                | Решение                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| вообще нет ответа                                                                                                  | версия адаптера ниже 0.1.6 (нет `messagebox`), либо экземпляр не запущен                                                                                                               | обновите адаптер, проверьте, что `max.0` запущен                                                                                     |
| `No text or attachment given`                                                                                      | не указаны ни `text`, ни `image` / `video` / `audio` / `file` (одного `keyboard` недостаточно)                                                                                         | добавьте текст                                                                                                                       |
| `Unknown command: …`                                                                                               | `sendTo('max.0', '<command>', …)` с командой, отличной от `send`, `editMessage`, `deleteMessage`, `ask`, `answerCallback`, `sendNotification`, `help`, или одной из команд `message.*` | используйте одну из этих команд                                                                                                      |
| `Bot not initialized`                                                                                              | бот не запущен: нет токена или токен был отклонён при старте                                                                                                                           | проверьте журнал `max.0` при запуске                                                                                                 |
| `sendToAllUsers is disabled`                                                                                       | рассылка (без `userId` / `chatId` или простой текст в `message.send`), пока опция **Send to all known users** выключена                                                                | включите опцию или укажите `userId` / `chatId`. Версии адаптера ниже 0.1.9 не знают `chatId` и воспринимают такой вызов как рассылку |
| `No known users`                                                                                                   | рассылка, но ни один пользователь ещё не написал боту (или никто не указан в **Allowed User IDs**)                                                                                     | попросите пользователей нажать **Start** в боте                                                                                      |
| `Delivery failed for all users`                                                                                    | рассылка, все отправки завершились с ошибкой                                                                                                                                           | см. предупреждения `Failed to send to <userId>` в журнале                                                                            |
| `Invalid userId: …` / `Invalid chatId: …`                                                                          | ID не является целым числом                                                                                                                                                            | используйте число из `max.0.users` / `max.0.chats`                                                                                   |
| `Use either userId or chatId`                                                                                      | указаны оба параметра                                                                                                                                                                  | укажите только один из них                                                                                                           |
| `Invalid keyboard: …`                                                                                              | неверный `keyboard` (в сообщении указано ряд/кнопка, например `button 1/2 has no text`)                                                                                                | см. [Buttons](#buttons-menu)                                                                                                         |
| `Invalid image: expected a file path or an http(s) URL`                                                            | вложение не является строкой (то же самое для `video`, `audio`, `file`)                                                                                                                | передайте путь или URL как текст                                                                                                     |
| `Cannot attach image …: Cannot read …: ENOENT`                                                                     | файл не существует на хосте ioBroker (`EACCES`: нет прав доступа)                                                                                                                      | проверьте путь и права пользователя `iobroker`                                                                                       |
| `Cannot attach …: … is too large`                                                                                  | файл больше 100 МБ                                                                                                                                                                     | отправьте файл меньшего размера                                                                                                      |
| `Cannot attach …: Download of … failed: HTTP 401` / `404`                                                          | для URL требуются учётные данные или он не существует                                                                                                                                  | `http://user:password@host/…`, проверьте URL в браузере                                                                              |
| `Cannot attach …: Upload of … failed: HTTP …`                                                                      | MAX отклонил загрузку (например, из-за типа или размера файла)                                                                                                                         | попробуйте другой формат                                                                                                             |
| `answerCallback needs userId and text` / `No button press of user … to answer`                                     | `answerCallback` без данных, либо на нажатие кнопки уже ответили                                                                                                                       | отвечайте на каждое нажатие кнопки один раз                                                                                          |
| `Invalid format: …` / `Invalid parse_mode: …`                                                                      | `format` не равен `markdown` / `html`, `parse_mode` не равен `HTML` / `Markdown` / `MarkdownV2`                                                                                        | используйте одно из этих значений или не указывайте параметр                                                                         |
| `editMessage needs messageId` / `deleteMessage needs messageId`                                                    | не указан `messageId`                                                                                                                                                                  | возьмите его из ответа `send`                                                                                                        |
| `editMessage needs text or keyboard`                                                                               | `editMessage` без изменений                                                                                                                                                            | укажите `text` и/или `keyboard`                                                                                                      |
| `Edit failed: …` / `Delete failed: …`                                                                              | MAX отклонил изменение (причина указана далее, например, сообщение слишком старое или отправлено не этим ботом)                                                                        | проверьте `messageId`                                                                                                                |
| `404: …` в `editMessage` / `deleteMessage`                                                                         | сообщение не существует (уже удалено, неверный id)                                                                                                                                     | проверьте `messageId`                                                                                                                |
| `ask needs userId or chatId` / `ask needs a text` / `ask needs 1 to 30 answers` / `ask: every answer needs a text` | неполный `ask`                                                                                                                                                                         | укажите одного получателя, вопрос и от 1 до 30 вариантов ответа                                                                      |
| `{ timeout: true }` (ответ на `ask`)                                                                               | никто не ответил вовремя                                                                                                                                                               | увеличьте `timeout` (в секундах, не более 3600)                                                                                      |
| `Adapter stopped` (ответ на `ask`)                                                                                 | экземпляр остановился, пока вопрос был открыт                                                                                                                                          | задайте вопрос снова                                                                                                                 |

### Ошибки API MAX

Ошибки, возвращаемые MAX, имеют вид `<HTTP status>: <text>`.

| Ошибка                      | Причина                                                                                                                                                   | Решение                                                                                                                   |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `401: Invalid access_token` | токен неверный или был отозван; при запуске в журнале появляется `the token was rejected`, и адаптер не повторяет попытку                                 | скопируйте токен заново из MasterBot в настройки                                                                          |
| `404: Chat not found`       | бот этого адаптера **не является участником** группы, или ID чата неверный. Типичная ситуация, когда ID взят из скрипта, который использовал другого бота | добавьте бота этого адаптера (токен из настроек) в группу, напишите там сообщение и возьмите ID из `max.0.chats.<chatId>` |
| `403: …`                    | боту не разрешено писать в этот чат, например, у него нет прав в группе или пользователь заблокировал бота                                                | выдайте боту права в группе или попросите пользователя снова нажать **Start**                                             |
| `429: …`                    | слишком много запросов                                                                                                                                    | отправляйте реже или объединяйте сообщения                                                                                |
| `400: …`                    | MAX отклонил содержимое (например, текст слишком длинный - до 4000 символов)                                                                              | сократите текст, проверьте вложения                                                                                       |

### Проблемы с соединением (журнал `max.0`)

| Запись в журнале                                                 | Причина                                                                | Решение                                                                                         |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `fetch failed (UNABLE_TO_GET_ISSUER_CERT_LOCALLY …)`             | адаптер версии ниже 0.1.7: Node.js не доверяет сертификату API MAX     | обновите адаптер (см. [Сертификат API MAX](#certificate-of-the-max-api))                        |
| `Voice message from <userId> could not be saved: …`              | не удалось загрузить голосовое сообщение (причина указана в сообщении) | проверьте соединение; следующее голосовое сообщение будет загружено повторно                    |
| `fetch failed (ENOTFOUND …)` / `(EAI_AGAIN …)`                   | DNS: хост не может разрешить `platform-api2.max.ru`                    | проверьте DNS / доступ хоста ioBroker в интернет                                                |
| `fetch failed (ECONNREFUSED …)` / `(ETIMEDOUT …)`                | нет соединения (брандмауэр, прокси, нет интернета)                     | разрешите исходящие HTTPS-соединения к `platform-api2.max.ru`                                   |
| `Connection to the MAX API lost: …`                              | кратковременный сбой; `info.connection` принимает значение false       | ничего не требуется - адаптер переподключается и записывает в журнал `Connected to the MAX API` |
| `Failed to start MAX bot: … Retrying in 60 s`                    | нет соединения при запуске                                             | адаптер повторяет попытку каждые 60 с                                                           |
| `No MAX bot token configured!`                                   | поле токена пустое                                                     | введите токен                                                                                   |
| `The stored MAX bot token is unreadable …`                       | токен был повреждён (например, версией 0.1.3)                          | введите токен заново в настройках                                                               |
| `The MAX bot token is now stored encrypted (one-time migration)` | обновление с версии до 0.1.11 - информационное сообщение, а не ошибка  | ничего не нужно делать, адаптер перезапустится один раз                                         |

### Сообщения из группы не приходят

Если `max.0.chats.<chatId>` не появляется после того, как бот был добавлен и кто-то написал в группе, бот не получает сообщения группы: сделайте его администратором группы. При уровне журнала `debug` каждое полученное сообщение записывается в журнал как `Message from <userId> in chat <chatId>: …`.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

### 0.3.0 (2026-12-08)
- (sadam6752-tech) Shared commands of the ioBroker.assistant catalog (family `message`): `message.send`,
  `message.ask`, `message.edit`, `message.delete` and `message.getRecipients`, marked with `standard` in `help`;
  the old commands keep their answers. Unknown commands answer with `reason: 'NOT_SUPPORTED'`
- (sadam6752-tech) `@iobroker/testing` 6.3.4 (repository checker W0037)

### 0.2.2 (2026-11-20)
- (@GermanBluefox) Added the message `help`: a description of all messages for AI agents (e.g. pi-agent), and
  `common.supportedMessages.help`

### 0.2.1 (2026-11-04)
- (sadam6752-tech) Received photos are saved in `<iobroker-data>/max_<instance>/photo/` (several photos of one message
  as `<mid>_1`, `<mid>_2`, ...) and announced in `communicate.pathFile`: request ids first, then one path per photo,
  then the caption in `communicate.request` — all with the same `requestMessageId`; the newest 50 photos are kept

### 0.2.0 (2026-11-04)
- (sadam6752-tech) Text formatting: `format: 'markdown' | 'html'` in `sendTo()`, JSON state values and `editMessage`;
  `parse_mode` of the Telegram adapter is accepted (`HTML` → html, `Markdown` / `MarkdownV2` → markdown)
- (sadam6752-tech) `send` answers with the message id (`messageId`), a broadcast with `messages` and `failures`;
  new commands `editMessage` and `deleteMessage`
- (sadam6752-tech) New command `ask`: question with answer buttons, the callback receives the pressed answer or
  `{ timeout: true }`
- (sadam6752-tech) ioBroker notifications (notification-manager, `supportedMessages.notifications`): sent to the
  allowed users, or to all known users; answered with `{ sent: true | false }`
- (sadam6752-tech) Blockly blocks "MAX" and "ask via MAX" for the JavaScript adapter, in eleven languages

### 0.1.13 (2026-11-03)
- (sadam6752-tech) Voice messages: a voice message from an allowed user is saved in
  `<iobroker-data>/max_<instance>/voice/` (newest 20 files) and its path is written to the new state
  `communicate.pathFile`, after `communicate.requestChatId` / `requestUserId` / `requestMessageId` — the contract of
  the Telegram adapter
- (sadam6752-tech) A message without text (e.g. a pure voice message) no longer writes empty text into
  `communicate.request`, `message.received` and `users.<userId>.last_message`
- (sadam6752-tech) Debug log of the attachment types of incoming messages

## License

MIT License

Copyright (c) 2026 sadam6752-tech sadam6752@gmail.com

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