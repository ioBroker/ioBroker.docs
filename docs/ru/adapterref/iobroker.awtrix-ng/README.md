---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.awtrix-ng?style=flat-square
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.awtrix-ng?label=npm%20downloads&style=flat-square
BADGE-node-lts: https://img.shields.io/node/v-lts/iobroker.awtrix-ng?style=flat-square
BADGE-Libraries.io dependency status for latest release: https://img.shields.io/librariesio/release/npm/iobroker.awtrix-ng?label=npm%20dependencies&style=flat-square
BADGE-GitHub: https://img.shields.io/github/license/klein0r/iobroker.awtrix-ng?style=flat-square
BADGE-GitHub repo size: https://img.shields.io/github/repo-size/klein0r/iobroker.awtrix-ng?logo=github&style=flat-square
BADGE-GitHub commit activity: https://img.shields.io/github/commit-activity/m/klein0r/iobroker.awtrix-ng?logo=github&style=flat-square
BADGE-GitHub last commit: https://img.shields.io/github/last-commit/klein0r/iobroker.awtrix-ng?logo=github&style=flat-square
BADGE-GitHub issues: https://img.shields.io/github/issues/klein0r/iobroker.awtrix-ng?logo=github&style=flat-square
BADGE-GitHub Workflow Status: https://img.shields.io/github/actions/workflow/status/klein0r/iobroker.awtrix-ng/test-and-release.yml?branch=main&logo=github&style=flat-square
BADGE-Beta: https://img.shields.io/npm/v/iobroker.awtrix-ng.svg?color=red&label=beta
BADGE-Stable: https://iobroker.live/badges/awtrix-ng-stable.svg
BADGE-Installed: https://iobroker.live/badges/awtrix-ng-installed.svg
chapters: {"pages":{"de/adapterref/iobroker.awtrix-ng/README.md":{"title":{"de":"ioBroker.awtrix-ng"},"content":"de/adapterref/iobroker.awtrix-ng/README.md"},"de/adapterref/iobroker.awtrix-ng/weather-app.md":{"title":{"de":"ioBroker.awtrix-ng"},"content":"de/adapterref/iobroker.awtrix-ng/weather-app.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.awtrix-ng/README.md
title: ioBroker.awtrix-ng
hash: pYH0zfwD5nCwuEbLfIY7ct6XFmunEHPlWWLYmLKWUJY=
---
![логотип](../../../de/admin/awtrix-ng.png)

# ioBroker.awtrix-ng

## Требования

- Node.js 22 (или более новая версия)

- js-controller 6.0.11 (или более новая версия)

- Admin Adapter 7.8.23 (или новее)

- Устройство _Awtrix NG_ с версией прошивки _1.3.0_ (или новее) - например, Ulanzi TC001, Ulanzi TC002

- Купить TC001: [Aliexpress.com](https://haus-auto.com/p/ali/UlanziTC001) , [Amazon.de](https://haus-auto.com/p/amz/UlanziTC001) или [ulanzi.de](https://haus-auto.com/p/ula/UlanziTC001) _(партнерские ссылки)_

- Купить TC002: [Amazon.de](https://haus-auto.com/p/amz/UlanziTC002) или [ulanzi.de](https://haus-auto.com/p/ula/UlanziTC002) _(партнерские ссылки)_

## Первые шаги

1. Прошейте микропрограмму на устройство и добавьте его в локальную сеть через Wi-Fi — см. [документацию.](https://blueforcer.github.io/awtrix-ng/getting-started/flashing/)
2. Установите адаптер awtrix-ng в ioBroker (и создайте новый экземпляр).
3. Откройте конфигурацию экземпляра и введите IP-адрес устройства в локальной сети (и порт, если он был изменен на устройстве — по умолчанию 80).

При запуске адаптера автоматически выполняется поиск обновлений прошивки. Ручную проверку можно запустить с помощью `device.firmware.checkUpdate`. Результат отображается в `device.firmware.available`, а последняя версия - в `device.firmware.latestVersion`. `device.firmware.status` показывает статус проверки или установки, а также возможные ошибки. С помощью `device.firmware.install` доступное обновление загружается, проверяется и устанавливается на устройство. После этого устройство перезагружается.

## Часто задаваемые вопросы (FAQ)

**Можно ли заменить логические значения (истина/ложь) другим текстом?**

Просто создайте псевдоним в `alias.0` типа `string` (строка) и преобразуйте логическое значение в любое другое значение, используя функцию чтения (например) `val ? 'offen' : 'geschlossen'` _Это стандартная функция ioBroker и не имеет прямого отношения к данному адаптеру._

**Можно ли указать другой формат чисел?**

Все состояния типа «число» (common.type `number`) в пользовательских приложениях форматируются так, как это настроено в ioBroker. Стандартный формат системы можно переопределить в настройках экземпляра (вкладка Apps). Числа могут отображаться в следующих форматах:

- Системный стандарт
- `xx.xxx,xx`
- `xx,xxx.xx` (Формат США)
- `xxxxx,xx`
- `xxxxx.xx` (Формат США)

**Можно ли ограничить доступ к веб-интерфейсу awtrix-ng?**

Да, доступ к устройству можно защитить именем пользователя и паролем. В таком случае эти учетные данные также необходимо указать в настройках экземпляра.

**Как работает функция удержания уведомлений?**

Если уведомление содержит опцию `hold: true` После отправки текст остается на экране до тех пор, пока уведомление не будет подтверждено. Это можно сделать либо с помощью средней кнопки на устройстве, либо изменив статус. `notification.dismiss` на `true` установлено.

**Некоторые изменения состояний отображаются не сразу.**

Если состояние изменяется очень часто (например, каждую секунду), некоторые изменения игнорируются и не передаются, чтобы минимизировать нагрузку на устройство. Для этой цели каждое приложение использует собственное «время блокировки», которое можно настроить глобально в параметрах экземпляра. Время по умолчанию составляет 3 секунды. Установка значения меньше 3 не рекомендуется.

## Идентичные приложения на нескольких устройствах

Если необходимо управлять несколькими устройствами awtrix-ng с помощью одних и тех же приложений, **для каждого устройства следует создать отдельный экземпляр.** Однако в настройках экземпляра дополнительных устройств можно указать, что приложения должны наследоваться от другого экземпляра.

Пример

1. Настройте все необходимые приложения в экземпляре. `awtrix-ng.0`
2. Создайте еще один экземпляр для второго устройства (`awtrix-ng.1`)
3. Выбирать `awtrix-ng.0` в настройках экземпляра `awtrix-ng.1` чтобы отобразить те же приложения на втором устройстве

Видимость пользовательских приложений и все содержимое экспертных приложений также передается на другие устройства, которые копируют настройки приложений. Например, в примере выше приложения экземпляра `awtrix-ng.1` также будут скрыты, как только видимость приложения в главном экземпляре `awtrix-ng.0` будет изменена. То же самое относится ко всему содержимому экспертных приложений.

## Blockly и JavaScript

`sendTo` / messagebox можно использовать для

- Отобразить одноразовое уведомление (с текстом, звуком, символом и т. д.).
- воспроизводить звук

### Уведомления

Отправить одноразовое уведомление на устройство:

```javascript
sendTo(
    'awtrix-ng.0',
    'notification',
    {
        text: 'haus:automation',
        textColor: '#E2671F', // optional
        icon: '37620', // optional
        durationMs: 5000, // optional
        repeat: 1, // optional
        stack: true, // optional
        wakeup: true, // optional
        hold: false // optional
    },
    (res) => {
        if (res && res.error) {
            console.error(res.error);
        }
    }
);
```

Объект сообщения поддерживает все параметры, доступные в микропрограмме. Подробности см. в [документации](https://blueforcer.github.io/awtrix-ng/reference/payload/) .

_Кроме того, для создания уведомления можно использовать блок Blockly (не все доступные там опции)._

### тона

Звуковые файлы представляют собой MP3-файлы или мелодии (RTTTL), хранящиеся на устройстве и управляемые через веб-интерфейс устройства. Воспроизведение происходит по их именам — без расширения файла.

Для создания (ранее созданного) тона, называемого `beispiel` играть:

```javascript
sendTo('awtrix-ng.0', 'audio', { file: 'beispiel' }, (res) => {
    if (res && res.error) {
        console.error(res.error);
    }
});
```

Объект сообщения поддерживает все параметры, доступные в микропрограмме. Подробности см. в [документации](https://blueforcer.github.io/awtrix-ng/reference/payload/) .

_Для упрощения этого вызова можно использовать блок Blockly._

Чтобы воспроизвести свой собственный рингтон:

```javascript
sendTo('awtrix-ng.0', 'audio', { rtttl: 'beep:d=4,o=5,b=120:c,e,g' }, (res) => {
    if (res && res.error) {
        console.error(res.error);
    }
});
```

### Справка для скриптов и ИИ-агентов

`sendTo('awtrix-ng.0', 'help', {})` отвечает `{ help, commands }`: описание всех сообщений и состояний для ИИ-агентов (например, pi-agent) и авторов скриптов, а также список всех команд с `write` (`true`, если команда что-то изменяет на устройстве). Это работает и тогда, когда устройство не в сети.

## радио

Устройства с интернет-радио (например, Ulanzi TC002) принимают этот канал. `audio.radio` Функция определяется автоматически (в соответствии с возможностями устройства) — на устройствах без радиомодуля (например, TC001) эти объекты не создаются.

- `audio.radio.<Sender>.playing` -`true` играет на станции, `false` Останавливает воспроизведение (если данная станция в данный момент воспроизводится). Статус также указывает, воспроизводится ли станция в данный момент.
- `audio.radio.<Sender>.url` - URL-адрес трансляции вещателя (только для чтения)
- `audio.radio.playing` /`audio.radio.station` /`audio.radio.title` - Текущий статус воспроизведения (только для чтения)
- `audio.radio.stop` - выключает радио

Управление передатчиками осуществляется через веб-интерфейс устройства. При добавлении или удалении передатчиков через этот интерфейс объекты создаются или удаляются автоматически (проверка производится каждые 60 секунд). В ioBroker добавление или удаление передатчиков невозможно.

## MP3-файлы

Устройства, способные воспроизводить MP3-файлы (например, Ulanzi TC002), принимают этот канал. `audio.mp3` Функция определяется автоматически (в соответствии с возможностями устройства).

- `audio.mp3.<Datei>.playing` -`true` воспроизводит файл, `false` Это останавливает воспроизведение (если файл в данный момент воспроизводится). Статус также указывает, воспроизводится ли файл в данный момент.
- `audio.mp3.<Datei>.size` - Размер файла в байтах (только для чтения)
- `audio.mp3.playing` /`audio.mp3.file` - Текущий статус воспроизведения (только для чтения)
- `audio.mp3.stop` - останавливает воспроизведение

Файлы загружаются и удаляются через веб-интерфейс устройства. Объекты создаются и удаляются автоматически (проверка каждые 60 секунд). Звуки из скриптов не отображаются.

## Мелодии

Устройства со звуковым сигналом принимают этот канал. `audio.melody` со всеми мелодиями, хранящимися на устройстве (RTTTL).

- `audio.melody.<Melodie>.play` - исполняет мелодию
- `audio.melody.<Melodie>.rtttl` /`audio.melody.<Melodie>.duration` - Время жизни (RTTTL) и длительность в мс (только для чтения)
- `audio.melody.stop` - останавливает воспроизведение

Устройство не показывает, воспроизводится ли в данный момент мелодия, поэтому для этого есть кнопка. `play` вместо выключателя `playing` Мелодии управляются через веб-интерфейс устройства (недействительные мелодии не отображаются в списке). Объекты создаются и удаляются автоматически (проверка каждые 60 секунд).

**Примечание:** Остановка воспроизведения мелодии или MP3-файла приводит к остановке всех звуков (мелодий и MP3-файлов).

## Приложения

**Названия приложений должны быть уникальными и могут содержать буквы (AZ, az), цифры (0-9). `_` и `-` Содержит (максимум 32 символа). Без пробелов и других специальных символов.**

Следующие имена зарезервированы внутренними приложениями или устройством и не могут быть использованы: `Time`, `Date`, `Temperature`, `Humidity`, `Battery`, `Status`, `active`, `next`, `prev`, `previous`, `order`.

Каждое приложение имеет следующие состояния:

- `apps.<name>.enabled` - если это условие возникнет `false` Если этот параметр установлен неправильно, приложение будет деактивировано на устройстве и больше не будет отображаться. Это полезно для отображения определенных приложений только в течение дня или в определенные периоды времени.
- `apps.<name>.slot` - Позиция приложения в цикле (0 = первое приложение). Чтобы изменить порядок, просто установите новую позицию приложения — все остальные приложения будут перемещены автоматически (как при перетаскивании). Позиции всех приложений всегда нумеруются последовательно.
- `apps.<name>.activate` - выводит приложение на передний план. Это состояние выполняет следующую роль: `button` и допускает только логическое значение. `true` (Другие значения приведут к предупреждению в журнале)
- `apps.<name>.present` -`true` если приложение установлено на устройстве (только для чтения)
- `apps.<name>.lastError` - Последнее сообщение об ошибке с устройства при передаче или удалении приложения (только для чтения)

Порядок и статус активации приложений управляются ioBroker. Изменения, внесенные в устройство (например, через веб-интерфейс), перезаписываются при следующей синхронизации. Порядок устройств используется только для новых приложений. Экземпляры, использующие настройки другого экземпляра, принимают порядок этого экземпляра.

Если включена опция "Удалять приложения при остановке экземпляра", пользовательские и специализированные приложения с заданным сроком жизни переносятся и повторно отправляются каждые 5 минут. Это гарантирует, что эти приложения исчезнут с устройства даже после завершения работы экземпляра (например, после сбоя).

### Пользовательские приложения

- `%s` является заполнителем для значения состояния.
- `%u` является заполнителем для обозначения единицы измерения государства (например, `°C`)

Эти заполнители можно использовать в тексте пользовательских приложений (например, `Außentemperatur: %s %u`).

**Пользовательские приложения отображают только проверенные значения! Управляйте значениями с помощью `ack: false` Эти запросы будут проигнорированы (во избежание повторных запросов к устройству и для обеспечения корректности отображаемых значений)!**

Выбранное состояние должно иметь строковый тип данных. `string` или число `number` быть. Другие типы (например) `boolean` Они также поддерживаются, но генерируют предупреждения. Рекомендуется использовать псевдоним с функцией преобразования для замены логических значений текстом (например, `val ? 'an' : 'aus'` или `val ? 'offen' : 'geschlossen'` Подробности см. в документации ioBroker. _Эта стандартная функция не связана с адаптером._

Следующие комбинации приведут к появлению предупреждения в журнале:

- Пользовательское приложение с выбранным ID объекта не содержит плейсхолдер `%s` в тексте (в этом случае изменения состояний игнорируются)
- Создается пользовательское приложение с выбранным идентификатором объекта без указания модуля. `common.unit` создан, но `%u` содержится в тексте

### Исторические приложения / Графики

ЧТО СДЕЛАТЬ

**На графиках отображаются только подтвержденные значения. Контрольные значения с `ack: false` Эти сообщения будут отфильтрованы и проигнорированы!**

### Экспертные приложения

Экспертные приложения позволяют задавать все значения вручную через состояния и управлять ими с помощью собственной логики. Чтобы создать новое экспертное приложение:

- Откройте вкладку «Экспертные параметры» в настройках экземпляра.
- Создайте новое приложение для экспертов с именем на ваш выбор (например, `test`)
- Сохраните настройки экземпляра.

После этого отобразятся все управляемые состояния приложения. `test` под `awtrix-ng.0.apps.test` создано. Чтобы изменить соответствующие значения приложения, просто измените значение состояний. `icon`, `text`, и т. д. можно установить с помощью пользовательских скриптов (например, JavaScript или Blockly).

Пример: [Приложение «Погода»](/#/docs/adapterref/iobroker.awtrix-ng/weather-app.md) (текущая погода из ioBroker.openweathermap)

#### Основные объекты

Базовый объект представляет собой фундаментальное определение для приложения Awtrix, позволяющее устанавливать все существующие параметры. _Базовый объект расширяется всеми остальными атрибутами экспертного приложения._

См. [документацию](https://blueforcer.github.io/awtrix-ng/reference/payload/) для получения информации обо всех доступных атрибутах.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.7.0 (2026-12-02)

* (@klein0r) Added the message "help": a description of all messages and states for AI agents (e.g. pi-agent) and script authors, and common.supportedMessages.help
* (@klein0r) Updated recommended Awtrix NG firmware version to 1.3.0

### 0.6.0 (2026-11-26)

* (@Voodoo2man) Added states to check for and install Awtrix NG firmware updates.
* (@klein0r) Added state `display.overlay` to set a global weather overlay for all apps
* (@klein0r) Updated recommended Awtrix NG firmware version to 1.2.3

### 0.5.0 (2026-10-12)

* (@klein0r) Icons of custom and history apps can be selected from the icons of the device in the instance configuration
* (@klein0r) Added volume settings (`settings.audio.volume`, `.alertVolume`, `.appVolume`, `.radioVolume`)
* (@klein0r) Custom apps: thresholds "less than" and "greater than" may now have the same value

### 0.4.0 (2026-10-08)

* (@klein0r) `apps.<name>.enabled` switches just this app on or off (firmware 1.1.3)
* (@klein0r) Updated recommended Awtrix NG firmware version to 1.2.2
* (@klein0r) Added state `device.usbPower` (device is connected to USB power, e.g. TC002)
* (@klein0r) **Breaking change:** `sendTo` uses the sound format of firmware 1.2.0: `audio` takes `file` (instead of `sound`, `mp3`, `melody`, ...), notifications take `sound` as name or sound object (`soundRtttl` / `soundLoop` were removed), `textCenter` was replaced by `textAlign`
* (@klein0r) **Breaking change:** Renamed settings states to the names of the device settings (e.g. `settings.brightness.value` -> `settings.brightness.brightness`, `settings.apps.transitionSpeed` -> `settings.apps.transitionDurationMs`) - old objects are deleted automatically
* (@klein0r) Sleep mode (`device.sleep`) is blocked on devices without timed sleep (e.g. TC002 would not wake up again)
* (@klein0r) Scroll speed setting (`settings.text.scroll.speed`) allows up to 500 % now

### 0.3.0 (2026-09-30)

* (@klein0r) Added playback of MP3 files (`audio.mp3.*`) for devices which support it (e.g. TC002)
* (@klein0r) Added playback of melodies (`audio.melody.*`)
* (@klein0r) Screen content (`display.content`) is a much smaller SVG now (about 95 % less data) and just written when it has changed

## License

MIT License

Copyright (c) 2026 Matthias Kleine <info@haus-automatisierung.com>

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