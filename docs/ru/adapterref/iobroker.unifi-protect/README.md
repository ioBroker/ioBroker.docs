---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.unifi-protect/README.md
title: ioBroker.unifi-protect
hash: j/TxjLDg/8LQj4GF4qJ2Ki1uO/6+rPA7PcznWTztvJk=
---
![Логотип](../../../en/adapterref/iobroker.unifi-protect/admin/unifi-protect.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.unifi-protect.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.unifi-protect.svg)
![Количество установок (последнее)](https://iobroker.live/badges/unifi-protect-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/unifi-protect-stable.svg)
![Статус зависимостей](https://img.shields.io/david/iobroker-community-adapters/iobroker.unifi-protect.svg)
![Известные уязвимости](https://snyk.io/test/github/peterbaumert/ioBroker.unifi-protect/badge.svg)
![NPM](https://nodei.co/npm/iobroker.unifi-protect.png?downloads=true)

# ioBroker.unifi-protect

## адаптер unifi-protect для ioBroker

Подключается к контроллеру Unifi Protect и получает все данные с добавленных камер.

Стандартные порты, если вы их не меняли самостоятельно:

- Cloud Key Plus Gen2: 7443
- UDM Pro: 443

## Сохранённые изображения

Изображения последнего срабатывания движения и ручные снимки сохраняются в хранилище экземпляра. Их можно найти на вкладке "Files" в админке, а при использовании веб-адаптера - по пути `/unifi-protect.0/...`. Они не входят в резервную копию ioBroker.

Если установлен vis (не vis-2), адаптер дополнительно сохраняет изображения в `vis.0` в папке `/vis.0/unifi-protect/...`, чтобы существующие виды и скрипты продолжали работать.

Состояния `lastMotionEvent.thumbnailUrl`, `lastMotionEvent.snapshotUrl` и `manualSnapshotUrl` камеры содержат соответствующий URL. Ручные снимки никогда не удаляются автоматически.

## Примеры использования функций getThumbnail и getSnapshot

```
// Settings
const path = '/opt/iobroker/tmp/temp.jpg';
const threshold = 50;

// Send to Telegram ( or what you prefer )
function sendImage(path) {
    sendTo('telegram.0', path);
}

//Trigger Script
on({ id: 'unifi-protect.0.motions.lastMotion.thumbnail', change: "ne" }, function () {
    const thumb = getState('unifi-protect.0.motions.lastMotion.thumbnail'/*thumbnail*/).val;
    const end = getState('unifi-protect.0.motions.lastMotion.end'/*thumbnail*/).val;
    const cameraid = getState('unifi-protect.0.motions.lastMotion.camera'/*thumbnail*/).val;
    const score = getState('unifi-protect.0.motions.lastMotion.score'/*thumbnail*/).val;
    if (score < threshold) { return; }
    // if Event has ended send the Thumbnail otherwise get current Snapshot
    if (end != null) {
        sendTo('unifi-protect.0', 'getThumbnail', { "thumbnail": thumb, "path": path }, function (res) {
            sendImage(path);
        });
    } else {
        sendTo('unifi-protect.0', 'getSnapshot', { "cameraid": cameraid, "path": path }, function (res) {
            sendImage(path);
        });
    }
});
```

```
sendTo('unifi-protect.0', 'getSnapshot', { "cameraid": "5e4a861c01d12503870003f9", "path": path }, function (res) {
    sendImage(path);
});
```

## Кредиты

Создание этого адаптера было бы невозможно без огромной работы Питера Баумерта [(ioBroker.unifi-protect@outlook.com)](mailto:ioBroker.unifi-protect@outlook.com) , который разработал и реализовал первоначальную версию этого адаптера.

## Использование кода

Код в [protect\_api](https://github.com/iobroker-community-adapters/ioBroker.unifi-protect/blob/master/src/protect_api) в основном скопирован из [homebridge-unifi-protect от hjdhjd](https://github.com/hjdhjd/homebridge-unifi-protect) . Большое спасибо за предоставленный код. С лицензией на его код можно ознакомиться [здесь](https://github.com/hjdhjd/homebridge-unifi-protect/blob/master/LICENSE.md) .

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.3.0 (2026-12-27)
* (GermanBluefox) The adapter was ported to TypeScript and split into modules. Objects, states and settings stay the same
* (GermanBluefox) If the controller is not reachable at the start of the adapter, the objects and the realtime connection are created as soon as it is reachable
* (GermanBluefox) The objects of new cameras are created without a restart of the adapter
* (GermanBluefox) Settings of the cameras that were read from the controller are no longer sent back to it. Changed settings must be written with `ack = false` and are acknowledged when the controller has accepted them

### 2.2.0 (2026-12-27)
* (GermanBluefox) The images are stored in the instance's own storage, so vis is not required anymore. If vis is installed, they are still stored in `vis.0` too, and the URLs stay the same

### 2.1.2 (2026-12-26)
* (GermanBluefox) `isMotionDetected` of the cameras is updated immediately by the realtime events and not only by polling
* (GermanBluefox) Wrong types of states created by older versions are corrected at the start, so the message "has to be stringified" no longer appears

### 2.1.1 (2026-12-26)
* (GermanBluefox) The realtime connection uses the configured port now. Before, it always used port 443

### 2.1.0 (2026-12-26)
* (GermanBluefox) The configuration dialog was migrated to jsonConfig. All settings are kept
* (GermanBluefox) Show a hint if the image of the last motion cannot be downloaded, because its state is not selected
* (GermanBluefox) New instances create the states of the last motion event again. The default selection used old names

## License
MIT License

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 Peter Baumert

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