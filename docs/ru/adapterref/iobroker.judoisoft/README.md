---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.judoisoft/README.md
title: ioBroker.judoisoft
hash: Pr1zFOwZycPiKx7Q5lHvjEASQQOGmFpgDw0rAjRtGY0=
---
![Логотип](../../../en/adapterref/iobroker.judoisoft/admin/judo.png)

![Количество установок](https://iobroker.live/badges/judoisoft-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.judoisoft.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.judoisoft.svg)
![NPM](https://nodei.co/npm/iobroker.judoisoft.png?downloads=true)

# ioBroker.judoisoft

\=================

## Адаптер judoisoft для ioBroker

Небольшой фрагмент, содержащий только параметры команды:

![möglichkeiten](https://github.com/arteck/iobroker.judoisoft/blob/master/doku/datenpunkte.png)

Доступные настройки:

![möglichkeiten](https://github.com/arteck/iobroker.judoisoft/blob/master/doku/settings.png)

Для устройств с новым модулем подключения JUDO включите эту функцию. `REST API (connectivity module)` в настройках экземпляра. Это использует локальный интерфейс. `http://<ip>/api/rest/...` (Базовая аутентификация). (Имя пользователя/пароль по умолчанию: 'admin' / 'Connectivity')

Приоритет отдается входу в облако: если он включен, опция REST API скрывается и игнорируется.

### Помощь по MCP и агентам

Адаптер анонсирует `common.supportedMessages.help`. Агенты, такие как pi-agent, могут использовать `adapter_help`, чтобы обнаружить телеметрию и элементы управления экземпляра для его настроенного режима подключения. Скрипты могут запросить ту же справку через шину сообщений ioBroker. Замените `judoisoft.0` на экземпляр, который вы хотите запросить.

```javascript
sendTo('judoisoft.0', 'help', {}, response => log(response.help));
```

Ответ только для чтения содержит строку `help` и массив `commands` с `{ command: 'help', write: false }`. Элементы управления устройствами используют записи состояний с `ack: false`.

## Changelog
### 1.1.7 (2026-09-09)
- try fix release
- Add Node.js 26 to CI test matrix - #218

### 1.1.6 (2026-09-09)
- fix #216

### 1.1.5 (2026-09-04)
- fix release

### 1.1.4 (2026-09-04)

- Add device selection for cloud connection - #194
- Fix issues detected by repository checker
- Derive `info.connection` from the active mode (local REST vs cloud) - #212
- Cloud login takes precedence over REST API when both are enabled

### 1.1.3 (2026-07-18)

- (copilot) Adapter requires node.js >= 22 now
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (@SimonFischer04) support rest-api (#143). closes #32, closes #82
- (@arteck, @SimonFischer04) (dependency) bump / cleanups
- (@SimonFischer04) Migration to ESLint 9 and @iobroker/eslint-config. #114
- (@SimonFischer04) Migrate admin config to ioBroker jsonConfig. Closes #55

### Older entries
See CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2018-2026 Arthur Rupp arteck@outlook.com

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.