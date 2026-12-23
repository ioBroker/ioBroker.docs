---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.openwa.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.openwa.svg
BADGE-GitHub license: https://img.shields.io/github/license/ThorstenBoettler/ioBroker.openwa?color=green
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/ThorstenBoettler/ioBroker.openwa
BADGE-Number of Installations: https://iobroker.live/badges/openwa-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/openwa-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.openwa.png?downloads=true
BADGE-Test and Release: https://github.com/ThorstenBoettler/ioBroker.openwa/workflows/Test%20and%20Release/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openwa/README.md
title: ioBroker.openwa
hash: f9qnYEU1RqhA3UT74/OabqKRNsLmAe9DrSebA7ni0qU=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.openwa.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.openwa.svg)
![Лицензия GitHub](https://img.shields.io/github/license/ThorstenBoettler/ioBroker.openwa?color=green)
![GitHub last commit](https://img.shields.io/github/last-commit/ThorstenBoettler/ioBroker.openwa)
![Количество установок](https://iobroker.live/badges/openwa-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/openwa-stable.svg)
![NPM](https://nodei.co/npm/iobroker.openwa.png?downloads=true)
![Тестирование и выпуск](https://github.com/ThorstenBoettler/ioBroker.openwa/workflows/Test%20and%20Release/badge.svg)

<p align="center">
  <img src="../../admin/openwa.png" alt="OpenWA Logo" width="200"/>
</p>

# ioBroker.openwa

---

## Адаптер ioBroker для Open-WA (WhatsApp)

Этот адаптер соединяет **ioBroker** с работающим экземпляром [Open-WA](https://github.com/rmyndharis/OpenWA) и позволяет отправлять сообщения WhatsApp непосредственно из скриптов Blockly, JavaScript-скриптов и автоматизаций.

> **Отказ от ответственности:** Этот адаптер не является официальным продуктом WhatsApp или Meta. Использование осуществляется на ваш собственный риск и должно соответствовать [Условиям использования WhatsApp](https://www.whatsapp.com/legal/terms-of-service). „WhatsApp" является зарегистрированным товарным знаком Meta Platforms, Inc.

---

## Оглавление

- [Требования](#voraussetzungen)
- [Установка](#installation)
- [Конфигурация](#konfiguration)
  - [Open-WA в Docker](#open-wa-in-docker)
  - [Привязка WhatsApp (QR-код)](#whatsapp-verknüpfen-qr-code)
  - [Вкладка Test](#tab-test)
- [Использование](#verwendung)
  - [Blockly](#blockly)
  - [JavaScript / Скрипт-адаптер](#javascript--skript-adapter)
- [Получение сообщений](#nachrichten-empfangen)
- [Типы сообщений](#nachrichtentypen)
- [Точки данных](#datenpunkte)
- [Журнал изменений](#changelog)
- [Лицензия](#lizenz)

---

## Требования

- **ioBroker** с `js-controller >= 6.0.11` и `admin >= 7.7.2`
- **Node.js >= 22**
- Сервер **Open-WA**, либо
  - уже существующий, доступный по HTTP (например, `http://192.168.1.x:2785`), с API-токеном, либо
  - сервер, который адаптер запускает в **Docker** (см. [Open-WA в Docker](#open-wa-in-docker))

---

## установка

Установите адаптер через **административный интерфейс ioBroker**:

1. Admin → Адаптеры → Поиск `openwa`
2. Нажмите „Установить"
3. Создайте новый экземпляр

---

## конфигурация

После установки откройте экземпляр адаптера. Нужно заполнить три поля:

| Поле                   | Описание                                                                    | Пример                      |
| ---------------------- | --------------------------------------------------------------------------- | --------------------------- |
| **Open-WA Server URL** | Полный URL с портом к REST API Open-WA                                      | `http://192.168.1.100:2785` |
| **API Token**          | API-ключ экземпляра Open-WA (хранится в зашифрованном виде)                 | `mein-geheimer-token`       |
| **Session ID**         | ID или имя сеанса WhatsApp в Open-WA (имя автоматически преобразуется в ID) | `my-bot`                    |

После сохранения адаптер автоматически пытается установить соединение с API Open-WA. Соединение проверяется повторно каждые 60 секунд. `openwa.0.info.connection` получает статус `true` только тогда, когда Open-WA доступен, API-ключ принимается и сеанса WhatsApp выполнил вход (статус `ready`). Если сеанс ожидает сканирования QR-кода или отключен, экземпляр считается не подключенным, а в журнале написано, что нужно сделать. Текущий статус сеанса отображается в `openwa.0.info.sessionStatus`.

### Open-WA в Docker

Вместо самостоятельной эксплуатации Open-WA адаптер может взять это на себя: в настройках экземпляра включите **Запускать Open-WA в Docker**. Эта опция предлагается только тогда, когда на хосте экземпляра доступен Docker.

- Адаптер запускает официальный образ `ghcr.io/rmyndharis/openwa` с помощью `@iobroker/plugin-docker`. Версия фиксирована: новая версия Open-WA поставляется вместе с новой версией адаптера.
- Для Docker требуется **64-битная** система (amd64 или arm64). При первом запуске загружается образ (около 550 МБ, на диске требуется больше места), это занимает несколько минут. При использовании движка `whatsapp-web.js` Open-WA требует примерно 300–500 МБ оперативной памяти на сеанс.
- **Движок WhatsApp:** `whatsapp-web.js` (рекомендуется) запускает браузер в контейнере: больше оперативной памяти, но меньше риск блокировки. `Baileys` требует мало оперативной памяти, но WhatsApp легче его распознает.
- **IP и порт:** По умолчанию контейнер доступен по адресу `127.0.0.1:2785`, то есть только с этого компьютера. Выберите другой адрес, чтобы открыть панель Open-WA с других устройств. В этом режиме поле Server URL не используется.
- **API-токен:** Адаптер создает его перед первым запуском контейнера и сохраняет в зашифрованном виде. Open-WA сохраняет токен, полученный при первом запуске, поэтому после этого его менять нельзя. Он также нужен для входа в панель Open-WA.
- Данные Open-WA, включая привязанный сеанс WhatsApp, хранятся в томе Docker `iob_openwa_0_openwa_data`, который входит в резервную копию ioBroker.
- Контейнер продолжает работать после остановки экземпляра, если не включена опция **Останавливать контейнер при остановке экземпляра**. Если опция Docker отключается, контейнер останавливается (но не удаляется).

### Привязка WhatsApp (QR-код)

Сеанс можно привязать непосредственно в настройках экземпляра, как при использовании Open-WA в Docker, так и с существующим сервером:

1. Введите имя сеанса (или оставьте поле пустым, тогда будет использовано `iobroker`).
2. Нажмите **Запустить сеанс и показать QR-код**. Если сеанса еще не существует, адаптер создаст его и запустит.
3. Отсканируйте QR-код под кнопкой с помощью WhatsApp на телефоне: Настройки → Связанные устройства → Привязка устройства.
4. Если имя сеанса было заполнено автоматически, сохраните настройки.

QR-код обновляется каждые несколько секунд и исчезает, как только сеанс привязан (статус `ready`). Он также доступен в состоянии `openwa.0.info.qrCode` (HTML), например, чтобы отобразить его в VIS.

### Вкладка Test

Вкладка **Test** в настройках экземпляра отправляет сообщение с сохраненными настройками: выберите личный чат или групповой чат, укажите получателя и тип сообщения (текст, или изображение, видео, аудио, документ через публичный URL) и нажмите **Отправить тестовое сообщение**. На вкладке также показано, готов ли экземпляр к отправке, и статус сеанса.

---

## использовать

### Blockly

Адаптер предоставляет собственный **блок Blockly**. Его можно найти в редакторе Blockly в разделе **„Sendeto"** → **„WhatsApp (Open-WA)"**.

Блок предлагает следующие настройки:

| Поле              | Описание                                                       |
| ----------------- | -------------------------------------------------------------- |
| **Пример**        | Экземпляр адаптера (например, `openwa.0`)                      |
| **Тип чата**      | `Privater Chat` или `Gruppen Chat`                             |
| **Тип сообщения** | Текст, изображение, видео, аудио/голос, документ               |
| **Сообщение**     | Текст сообщения (для текстовых сообщений)                      |
| **ChatID**        | Номер телефона или ID группы получателя                        |
| **URL**           | Публичный URL медиафайла (необязательно, для медиасообщений)   |
| **Строка Base64** | Медиафайл в кодировке Base64 (необязательно, альтернатива URL) |
| **MIME-тип**      | Тип медиа файла (или `auto` для автоматического определения)   |
| **Подпись**       | Подпись к изображению или видео (необязательно)                |
| **Результат в**   | Переменная, в которой сохраняется результат отправки           |

**Примечание к ChatID:**

- Для личных чатов: номер телефона в международном формате с кодом страны, например `4915112345678`. `+`, ведущий `00`, пробелы и `-` удаляются автоматически (`+49 151 123-45678` работает). Номера без кода страны (`0151…`) отклоняются.
- Для групп: внутренний идентификатор группы WhatsApp, например `123456789-1620000000`
- `@c.us` или `@g.us` добавляются автоматически. Идентификатор, который уже содержит `@` (например, `…@lid`), используется без изменений.

---

### JavaScript / адаптер для скриптов

Сообщения также можно отправлять напрямую из JavaScript-скриптов с помощью `sendTo`:

**Текстовое сообщение:**

```javascript
sendTo('openwa.0', 'send', {
    to: '4915112345678',
    text: 'Hallo aus ioBroker!',
    type: 'private'   // 'private' oder 'group'
}, result => {
    if (result.success) {
        console.log('Nachricht gesendet, ID: ' + result.id);
    } else {
        console.error('Fehler: ' + JSON.stringify(result.error));
    }
});
```

**Сообщение с изображением по URL:**

```javascript
sendTo('openwa.0', 'send', {
    to: '4915112345678',
    type: 'private',
    msgType: 'image',
    url: 'https://example.com/bild.jpg',
    caption: 'Das ist ein Bild'
}, result => {
    console.log(result);
});
```

**Сообщение с изображением в Base64:**

```javascript
sendTo('openwa.0', 'send', {
    to: '4915112345678',
    type: 'private',
    msgType: 'image',
    base64: '<BASE64_STRING>',
    mimeType: 'image/jpeg',
    caption: 'Kamerabild'
}, result => {
    console.log(result);
});
```

---

## Получение сообщений

Начиная с версии 0.3.0, адаптер может получать сообщения WhatsApp, например чтобы `Status Aquarium?` спрашивать и отвечать через скрипт. Включается в настройках экземпляра, на вкладке **Получение**:

| Поле                              | Описание                                                                                                                                                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Получение сообщений**           | Устанавливает живое соединение с потоком событий Open-WA (Socket.IO, `/events`). На стороне ioBroker порт не требуется.                                                                                                       |
| **Чат с самим собой**             | Для сеанса на вашем **собственном** номере: сообщения, которые вы пишете в чате «Сообщение себе», передаются дальше. Ответы, которые адаптер отправляет туда, распознаются и игнорируются, чтобы скрипт не запускал сам себя. |
| **Разрешенные отправители**       | Номера телефонов с кодом страны (разделенные запятой или переводом строки), сообщения которых передаются дальше. `*` разрешает всех. Пусто: сообщения других пользователей игнорируются.                                      |
| **Принимать групповые сообщения** | По умолчанию выключено. Если включено, сообщения разрешенных отправителей из групп также передаются дальше.                                                                                                                   |

WhatsApp иногда указывает отправителя только с помощью Privacy-ID (`…@lid`). Чтобы allowlist все же срабатывал по номеру телефона, `RESOLVE_LID_TO_PHONE=true` в `.env` сервера Open-WA и перезапустите его. Либо можно внести в allowlist `…@lid`-ID.

Последнее принятое сообщение находится в состояниях по пути `openwa.0.received.*` (см. [Состояния](#datenpunkte)). `received.text` записывается последним и при каждом сообщении (даже с тем же текстом), поэтому для запуска используйте `change: 'any'`:

```javascript
on({ id: 'openwa.0.received.text', change: 'any' }, obj => {
    if (/^status aquarium\??$/i.test(String(obj.state.val).trim())) {
        const chatId = getState('openwa.0.received.chatId').val;
        const temp = getState('0_userdata.0.aquarium.temperatur').val;
        sendTo('openwa.0', 'send', { to: chatId, text: `Aquarium: ${temp} °C` });
    }
});
```

Медиа не загружаются: `received.type` содержит тип (например, `image`), подпись находится в `received.text`.

---

## Типы сообщений

| `msgType`  | Описание                                   | Обязательные поля                            |
| ---------- | ------------------------------------------ | -------------------------------------------- |
| `text`     | Простое текстовое сообщение                | `text`                                       |
| `image`    | Изображение (JPEG, PNG, WebP)              | `url` или `base64`, необязательно `caption`  |
| `video`    | Видеофайл (MP4)                            | `url` или `base64`, необязательно `caption`  |
| `audio`    | Аудиофайл / голосовое сообщение (MP3, OGG) | `url` или `base64`                           |
| `document` | Любой файл как документ (например, PDF)    | `url` или `base64`, необязательно `filename` |

Для медиасообщений можно необязательно указать `filename` (например, `bericht.csv`). Если не указано, имя файла формируется из типа сообщения и MIME-типа (например, `image.jpg`).

**Возвращаемое значение (`result`):** всегда объект (до версии 0.0.4 иногда строка JSON).

```json
{
  "success": true,
  "status": 200,
  "id": "ABCDEF1234567890",
  "timestamp": 1716000000
}
```

В случае ошибки:

```json
{
  "success": false,
  "status": 401,
  "error": { ... }
}
```

`status` есть только тогда, когда Open-WA ответил. При ошибках проверки или сети (например, пустой получатель) `error` является текстом.

---

## Точки данных

| Точка данных                    | тип       | Описание                                                                                                            |
| ------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `openwa.0.info.connection`      | `boolean` | `true`, если Open-WA доступен и сеанс WhatsApp готов                                                                |
| `openwa.0.info.sessionStatus`   | `string`  | Статус сеанса WhatsApp в Open-WA: `ready`, `qr_ready`, `disconnected`, … (`unknown`, если его не удалось прочитать) |
| `openwa.0.info.qrCode`          | `string`  | QR-код для привязки сеанса в виде HTML (`<img>`), пусто, если QR-код не нужен                                       |
| `openwa.0.info.eventsConnected` | `boolean` | Только при включенном приеме: `true`, пока поток событий Open-WA подключен                                          |
| `openwa.0.received.text`        | `string`  | Текст (или подпись) последнего полученного сообщения, записывается последним                                        |
| `openwa.0.received.from`        | `string`  | Номер телефона отправителя (или ID, если номер неизвестен); в группах - автор сообщения                             |
| `openwa.0.received.fromName`    | `string`  | Имя отправителя, как его передает WhatsApp                                                                          |
| `openwa.0.received.chatId`      | `string`  | Чат сообщения, использовать как `to` для ответа                                                                     |
| `openwa.0.received.timestamp`   | `number`  | Время сообщения (мс)                                                                                                |
| `openwa.0.received.type`        | `string`  | Тип сообщения, например `text`, `image`, `audio`                                                                    |
| `openwa.0.received.isGroup`     | `boolean` | Сообщение из группы                                                                                                 |
| `openwa.0.received.fromMe`      | `boolean` | Написано вами самими в чате с самим собой                                                                           |
| `openwa.0.received.messageId`   | `string`  | Идентификатор сообщения WhatsApp                                                                                    |
| `openwa.0.received.json`        | `string`  | Полное сообщение в формате JSON (без медиаданных)                                                                   |

---

## Лицензия

Лицензия MIT

Copyright (c) 2026 Thorsten Böttler <thorsten.boettler@freenet.de>

Настоящим предоставляется бесплатное разрешение любому лицу, получившему копию
данного программного обеспечения и сопутствующих файлов документации (далее - "Программное обеспечение"), на использование Программного обеспечения без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного обеспечения, а также на предоставление такого права лицам, которым предоставляется Программное обеспечение, при соблюдении следующих условий:

Вышеуказанное уведомление об авторском праве и настоящее уведомление о разрешении должны быть включены во все копии или значимые части Программного обеспечения.

ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ "КАК ЕСТЬ", БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ, ВКЛЮЧАЯ, НО НЕ ОГРАНИЧИВАЯСЬ, ГАРАНТИИ ТОВАРНОЙ ПРИГОДНОСТИ, ПРИГОДНОСТИ ДЛЯ КОНКРЕТНОЙ ЦЕЛИ И ОТСУТСТВИЯ НАРУШЕНИЙ ПРАВ. НИ В КАКОМ СЛУЧАЕ АВТОРЫ ИЛИ ДЕРЖАТЕЛИ АВТОРСКИХ ПРАВ НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ПО КАКИМ-ЛИБО ИСКАМ, УБЫТКАМ ИЛИ ИНЫМ ОБЯЗАТЕЛЬСТВАМ, БУДЬ ТО В РАМКАХ ДОГОВОРА, ДЕЛИКТА ИЛИ ИНЫМ ОБРАЗОМ, ВОЗНИКШИМ ИЗ, В СВЯЗИ С ИЛИ ВСЛЕДСТВИЕ ПРОГРАММНОГО ОБЕСПЕЧЕНИЯ ИЛИ ЕГО ИСПОЛЬЗОВАНИЯ ЛИБО ИНЫХ ОПЕРАЦИЙ С ПРОГРАММНЫМ ОБЕСПЕЧЕНИЕМ.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.4.3 (2026-12-16)
* (Thorsten Böttler) Node.js 22.19.0 or newer is required (needed by `@iobroker/plugin-docker`)
* (Thorsten Böttler) Fixed the field widths in the "Test" tab of the instance settings (repository checker E5509)

### 0.4.2 (2026-12-15)
* (Thorsten Böttler) A session name entered in the settings is resolved again when the session was recreated in Open-WA
* (Thorsten Böttler) info.sessionStatus no longer stays on an old value after a status event
* (Thorsten Böttler) Docker mode: the host port is registered as used resource only once the container runs

### 0.4.1 (2026-12-12)
* (Thorsten Böttler) Docker mode: the host port of the Open-WA container is registered as used resource (js-controller 8 or newer), so admin can show a port conflict
* (Thorsten Böttler) Docker mode: an invalid port is reported in the log instead of starting the container
* (Thorsten Böttler) Docker mode: a generated API token that cannot be saved no longer restarts the instance
* (Thorsten Böttler) Fixed possible unhandled promise rejections while showing the QR code and during shutdown

### 0.4.0 (2026-12-12)
* (@GermanBluefox) Optionally runs Open-WA in Docker (image 0.36.0, managed with `@iobroker/plugin-docker`), the API token for the container is generated automatically
* (@GermanBluefox) The WhatsApp session can be created, started and linked with a QR code in the new tab "WhatsApp session" of the instance settings; new data point `info.qrCode`
* (@GermanBluefox) New tab "Test" in the instance settings to send a test message
* (@GermanBluefox) A missing session is logged as a warning with a hint to the settings instead of an error
* (@GermanBluefox) Admin 7.7.2 or newer is required

### 0.3.1 (2026-12-12)
* (Thorsten Böttler) German documentation moved to `doc/de/README.md` and declared in `common.docs`
* (Thorsten Böttler) Author name is the same in all files
* (Thorsten Böttler) `info.eventsConnected` is set to `false` when the adapter stops or receiving is disabled
* (Thorsten Böttler) Unknown `sendTo` commands are answered with `{ success: false, error: 'Unknown command' }`
* (Thorsten Böttler) Phone numbers are masked and message texts shortened in the debug log
* (Thorsten Böttler) Blockly: the instance option "all instances" is now called "default instance (0)", which is what it does
* (Thorsten Böttler) Fixed a possible unhandled promise rejection when the event connection changes during shutdown

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Thorsten Böttler <thorsten.boettler@freenet.de>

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