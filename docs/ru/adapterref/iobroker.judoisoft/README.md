---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.judoisoft/README.md
title: ioBroker.judoisoft
hash: XWsTcRnFR1PwuWjD1bhHWzrE4jvK7XH79kj3gVe/3Y0=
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

### Настройка устройств

При первом запуске после обновления адаптер импортирует существующие настройки в Device Manager как **Default device**. Отредактируйте это устройство в Device Manager. Его состояния используют свои существующие ID, например `judoisoft.0.Date` в режиме REST API.

Когда экземпляр запущен, откройте настройки адаптера, чтобы получить доступ к Device Manager. Выберите **Add device** и задайте стабильный ID устройства, например `workshop`, чтобы создать объекты вроде `judoisoft.0.workshop.Date`. Device Manager требует ioBroker Admin версии 7.8.20 или новее.

У каждого устройства свой интервал опроса и свои учетные данные. Для локального устройства введите его IP-адрес или имя хоста. Включите **REST API** для нового модуля подключения JUDO, который использует Basic Auth по адресу `http://<ip>/api/rest/...` и по умолчанию `admin` / `Connectivity`. Для облачных устройств включите **Cloud login** и введите индекс устройства в вашем облачном аккаунте, начиная с нуля. Если включены оба варианта, приоритет имеет Cloud login.

`judoisoft.0.info.connection` следует за устройством по умолчанию, если оно настроено. В противном случае он показывает, подключено ли какое-либо устройство. Каждое дополнительное устройство сообщает о своем подключении по адресу `judoisoft.0.<device>.info.connection`.

### Расширенное чтение (экспериментально)

В Device Manager включите **Advanced Read (experimental)** для устройства в режиме REST API, чтобы опрашивать дополнительную телеметрию. Опция по умолчанию выключена и использует недокументированный интерфейс модуля подключения. Доступные значения зависят от типа устройства:

- **Положение клапана** (`WaterStopStatus` и `WaterStop`) и **емкость батареи** в процентах (`Battery`) доступны для i-soft safe / SAFE+ (`0x33`, `0x56`, `0x57`) и i-soft K SAFE+ (`0x42`, `0x51`, `0x67`).
- **Статус регенерации и общее количество** (`RegenerationActive` и `RegenerationCount`) доступны для этих шести типов, а также для SOFTwell KP (`0x62`) и типов `0x32`, `0x53`, `0x6C`, `0x43`, `0x50`, `0x54`, `0x37`, `0x55`, `0x4E` и `0x4F`.
- **Часы до обслуживания** (`MaintenanceHours`) доступны для всех перечисленных выше типов и для i-dos eco (`0x41`).

Канал `AdvancedRead` содержит экспертные состояния для необработанных данных, которые поддерживает устройство.

Форматы ответов экспериментальны. Неудачное чтение или ответ неожиданной длины оставляет соответствующие значения без изменений. Ответ HTTP 401, 403 или 404 приостанавливает расширенное чтение для всего экземпляра адаптера до его перезапуска.

### Помощь по MCP и агентам

Адаптер объявляет `common.supportedMessages.help`. Агенты, такие как pi-agent, могут использовать `adapter_help`, чтобы обнаружить пути состояний, телеметрию и элементы управления для каждого настроенного устройства. Скрипты могут запрашивать ту же справку через шину сообщений ioBroker. Замените `judoisoft.0` на экземпляр, который вы хотите запросить.

```javascript
sendTo('judoisoft.0', 'help', {}, response => log(response.help));
```

Ответ только для чтения содержит строку `help` и массив `commands` с `{ command: 'help', write: false }`. Элементы управления устройствами используют записи состояний с `ack: false`.

## Changelog
### 1.2.0 (2026-12-11)

- Add opt-in experimental REST polling of valve position, regeneration, maintenance hours and battery for i-soft safe / SAFE+ and i-soft K SAFE+, regeneration and maintenance hours for SOFTwell KP (`0x62`) and other supported types, and maintenance hours for i-dos eco (`0x41`). (#217)
- Manage multiple JUDO devices in one instance through ioBroker Device Manager. Each device has its own cloud, local, or REST API connection settings and polling interval.
- Import existing settings automatically as an editable default device. It keeps root-level IDs such as `judoisoft.0.Date`. Additional devices use IDs such as `judoisoft.0.workshop.Date`.
- Require ioBroker Admin 7.8.20 or newer.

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