---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.gotify/README.md
title: ioBroker.gotify
hash: BfAeVBmYHRfnXXEeglEcEt9WZGtqeFWg5ILiXpPnScw=
---
![Логотип](../../../en/adapterref/iobroker.gotify/admin/gotify.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.gotify.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.gotify.svg)
![Количество установок (последнее)](https://iobroker.live/badges/gotify-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/gotify-stable.svg)
![NPM](https://nodei.co/npm/iobroker.gotify.png?downloads=true)
![Тестирование и выпуск](https://github.com/ThomasPohl/ioBroker.gotify/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.gotify

## Адаптер Gotify для ioBroker

Отправляйте push-уведомления из [ioBroker](https://iobroker.net/) в [Gotify](https://gotify.net/)

## Требования

- Node.js >= 22
- js-controller >= 6.0.11
- Администратор >= 7.6.20
- Работающий [сервер Gotify](https://gotify.net/docs/install)

## Установка

### Подготовка в Gotify

- Войдите в веб-интерфейс Gotify под своим пользователем
- Создайте приложение для ioBroker.
- Запомните токен нового приложения
  ![новое приложение](../../../en/adapterref/iobroker.gotify/img/newApplication.png)

### В ioBroker

- Откройте список адаптеров в административной панели ioBroker и установите адаптер **gotify**
- Создайте новый экземпляр адаптера.
- Введите URL вашего сервера Gotify, например `http://gotify.example.com:8080`
- Введите токен ранее созданного приложения

Токен сохраняется в зашифрованном виде.

## Использование

### Blockly

Чтобы отправлять сообщения с помощью Blockly, добавьте блок gotify в ваш скрипт:
![Blockly](../../../en/adapterref/iobroker.gotify/img/gotify.blockly.png)

Блок позволяет выбрать экземпляр, формат, приоритет и необязательный заголовок.
Если в качестве формата выбрать Markdown, вы можете использовать [Markdown](https://guides.github.com/features/mastering-markdown/) для форматирования сообщений.

### JavaScript

Отправьте простое сообщение, используя токен по умолчанию:

```javascript
sendTo('gotify.0', 'send', {
    title: 'DG lüften',
    message: 'Luftfeuchtigkeit im DG zu hoch!',
});
```

Отправка сообщения с произвольным токеном (переопределяет настроенный токен по умолчанию, только для JavaScript):

```javascript
sendTo('gotify.0', 'send', {
    title: 'Custom notification',
    message: 'This message uses a different token',
    priority: 8,
    contentType: 'text/markdown',
    token: 'AaBbCcDdEeFfGg123456',
});
```

Параметры команды `send`:

| Параметр      | Необходимый | Описание                                                                        |
| ------------- | ----------- | ------------------------------------------------------------------------------- |
| `message`     | да          | Текст уведомления                                                               |
| `title`       | нет         | Заголовок уведомления. Если не указан, Gotify использует имя приложения         |
| `priority`    | нет         | От 0 до 10. Если не указан, Gotify использует приоритет приложения по умолчанию |
| `contentType` | нет         | `text/plain` (по умолчанию) или `text/markdown`                                 |
| `token`       | нет         | Токен другого приложения Gotify. Переопределяет токен из настроек экземпляра    |

Blockly предлагает приоритеты: minimum (0), low (1), default (4), high (8) и critical (10).
То, как отображается приоритет, зависит от клиента. В приложении для Android значение 0 не создает уведомления, 1-3 создают беззвучное уведомление,
4-7 - уведомление со звуком, а 8-10 - уведомление, которое также всплывает на экране.

Если передать callback, адаптер ответит `{ sent: true }` или `{ sent: false }`:

```javascript
sendTo('gotify.0', 'send', { message: 'Hello' }, result => {
    if (!result.sent) {
        log(`Gotify failed: ${getState('gotify.0.info.lastError').val}`, 'warn');
    }
});
```

### Менеджер уведомлений

Адаптер поддерживает менеджер уведомлений ioBroker. Выберите экземпляр gotify в менеджере уведомлений, чтобы
получать системные уведомления (например, о нехватке места на диске) на свой телефон. Уровень важности сопоставляется с приоритетом Gotify:
`notify` = 1, `info` = 4, `alert` = 10.

### Сообщения для скриптов и агентов искусственного интеллекта.

`sendTo('gotify.0', 'help', {})` отвечает `{ help, commands }`: `help` описывает команды с их параметрами
на английском языке для ИИ-агентов (например, ioBroker.pi-agent) и авторов скриптов; `commands` перечисляет каждую команду с `write`
(`true`, если она что-то отправляет).

## Штаты

| Состояние          | Описание                                                                                                         |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `info.connection`  | `true` был ли сервер Gotify доступен при запуске или во время отправки последнего сообщения                      |
| `info.lastSuccess` | Временная метка последнего успешно отправленного сообщения                                                       |
| `info.lastError`   | Причина последней ошибки, например `HTTP 401` (неверный токен) или `ECONNREFUSED`; пусто после успешной отправки |

## Коммуникация

На следующей схеме показано, как ioBroker отправляет push-уведомления на ваш смартфон.
![Схема связи](../../../en/adapterref/iobroker.gotify/img/iobroker.gotify-communication.png)

И ioBroker, и мобильное приложение подключаются к серверу gotify по REST. Мобильное приложение поддерживает открытое websocket-соединение с сервером gotify, чтобы получать новые уведомления.

Когда адаптер ioBroker хочет отправить уведомление, он выполняет POST-запрос к серверу Gotify. Сервер Gotify отвечает за доставку уведомления клиенту.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Thomas Pohl) The token is no longer encrypted again on every start on systems with an old system secret
- (Thomas Pohl) Notification-manager messages use the priority of their severity instead of always 4
- (Thomas Pohl) A message only counts as sent if Gotify confirms it, and the token is not sent to other hosts by redirects
- (Thomas Pohl) Numbers and booleans are accepted as message and title

### 0.7.0 (2026-12-19)

- (Thomas Pohl) Blockly now sends the priority "minimum" (0) instead of falling back to the application default
- (Thomas Pohl) Notification-manager messages no longer contain leading whitespace
- (Thomas Pohl) The token is shown as a password field in the instance settings
- (Thomas Pohl) Documentation updated
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 0.6.1 (2026-10-25)

- (Thomas Pohl) Fix Blockly generator registration for compatibility with current Blockly versions

### 0.6.0 (2026-09-29)

- (Thomas Pohl) Adapter requires node.js >= 22 now
- (Thomas Pohl) Check the Gotify health endpoint on startup before marking the adapter connected
- (Thomas Pohl) Send tokens through the authentication header instead of exposing them in request URLs
- (Thomas Pohl) Report actual send results and expose the last successful send and sanitized error

### 0.5.0 (2025-12-28)

- (Thomas Pohl) Allow to overwrite token when sending messages (javascript only not for blockly)
- (Thomas Pohl) Update dependencies

### 0.4.0

- (Thomas Pohl) Support for notification-manager was added
- (Thomas Pohl) Blockly can now send messages with priority 10

## License

Licensed under the [Apache License, Version 2.0 (the "License")](https://github.com/ThomasPohl/ioBroker.gotify/blob/main/LICENSE);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

Copyright (c) 2024-2026 Thomas Pohl <post@thomaspohl.net>