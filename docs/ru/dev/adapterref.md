---
title: Справочник по адаптерам
lastChanged: 17.12.2026
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/adapterref.md
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
hash: x6HP5uRcg7BzR/s6B266jrlLuDbVoKu5z0yhmK1iOKo=
---
# Справочник по адаптеру

Справочник по программному интерфейсу адаптера: класс из `@iobroker/adapter-core`, его свойства, события и вызовы, с помощью которых он читает и записывает объекты и состояния.

Эта страница предполагает, что каркас уже создан. Введение находится в разделе [Обзор](/docs/dev/adapterdev.md), файл `io-package.json` - в разделе [io-package.json](/docs/dev/iopackage.md), устройство самих объектов - в разделе [Основная концепция](/docs/dev/objectsschema.md).

## Объекты и состояния

Адаптер - это отдельный процесс. Он никогда не обращается к базе данных напрямую, а всегда через этот интерфейс; для кода не имеет значения, хранятся ли данные в файлах `jsonl` или в Redis.

Существует два вида данных:

- **Объекты** описывают, что представляет собой точка данных: имя, тип, единицу измерения, роль, права на чтение и запись. Они меняются редко.
- **Состояния** (states) - это значения для них, вместе с отметкой времени, флагом подтверждения и источником. Они меняются постоянно.

Каждому состоянию соответствует объект. Обратное неверно: объекты также описывают хосты, адаптеры, экземпляры, категории, пользователей и разбиение на устройства и каналы.

Каждый идентификатор состоит из частей, разделенных `.`. Объекты одного экземпляра всегда начинаются с `<adaptername>.<instanz>`:

```
hm-rpc.0.IEQ1234567              device
hm-rpc.0.IEQ1234567.0            channel
hm-rpc.0.IEQ1234567.0.STATE      state
```

Идентификатор состояния начинается с идентификатора его канала, а идентификатор канала - с идентификатора его устройства. Если адаптер устроен просто, устройства и каналы можно опустить.

?> Для каждого экземпляра js-controller самостоятельно создает `alive`, `connected`, `uptime` и три служебных состояния в `system.adapter.<name>.<instanz>`. В режимах работы `none` и `once` они не создаются.

## Базовый каркас

Адаптер подключает общую основу через `@iobroker/adapter-core` и наследует свой класс от `utils.Adapter`:

```js
'use strict';

const utils = require('@iobroker/adapter-core');

class MeinAdapter extends utils.Adapter {
    constructor(options) {
        super({ ...options, name: 'meinadapter' });

        this.on('ready', this.onReady.bind(this));
        this.on('stateChange', this.onStateChange.bind(this));
        this.on('message', this.onMessage.bind(this));
        this.on('unload', this.onUnload.bind(this));
    }

    async onReady() {
        await this.setState('info.connection', false, true);
        this.subscribeStates('*');
        // this.config.<feld> enthält die Konfiguration der Instanz
    }

    onStateChange(id, state) {
        if (!state || state.ack) {
            return; // nur Befehle interessieren
        }
        this.log.debug(`Befehl für ${id}: ${state.val}`);
    }

    onUnload(callback) {
        try {
            this.clearInterval(this.pollTimer);
            callback();
        } catch {
            callback();
        }
    }
}

if (require.main !== module) {
    module.exports = options => new MeinAdapter(options);
} else {
    new MeinAdapter();
}
```

Все вызовы теперь доступны как методы собственного класса: `this.setState(...)`, `this.getStateAsync(...)`, `this.log.info(...)`.

Имя в вызове `super` должно точно совпадать с именем каталога и полем `common.name` в `io-package.json`.

!> В адаптерах, созданных до 2019 года, вместо этого используются `require('./lib/utils')` и `utils.adapter('name')` с обработчиками в качестве параметров. Этот способ больше не поддерживается; файл `lib/utils.js` не должен входить в новый пакет.

## Свойства класса адаптера

| Свойство                    | Содержание                                                                    |
| --------------------------- | ----------------------------------------------------------------------------- |
| `this.name`                 | Имя адаптера, например `meinadapter`                                          |
| `this.instance`             | Номер этого экземпляра                                                        |
| `this.namespace`            | `<name>.<instanz>`, префикс всех собственных идентификаторов                  |
| `this.config`               | Часть конфигурации экземпляра `native`, то есть значения из диалога настройки |
| `this.common`               | Часть конфигурации экземпляра `common`                                        |
| `this.host`                 | Хост, на котором работает экземпляр                                           |
| `this.adapterDir`           | Каталог установленного адаптера                                               |
| `this.ioPack` / `this.pack` | Содержимое `io-package.json` или `package.json`                               |
| `this.log`                  | Логгер, см. ниже                                                              |
| `this.connected`            | Подключение к базе данных                                                     |
| `this.constants`            | Константы js-controller, например `STATE_QUALITY`                             |

Два свойства доступны только по запросу в конструкторе: `systemConfig: true` заполняет `this.systemConfig` содержимым `iobroker-data/iobroker.json`, `useFormatDate: true` заполняет `this.dateFormat`, `this.language`, `this.isFloatComma`, `this.longitude` и `this.latitude` из `system.config`.

?> `this.config` содержит ровно то, что указано в `native` в `io-package.json`, дополненное введенными пользователем данными. Все остальное читается с помощью `getForeignObjectAsync`.

## Протоколирование

```js
this.log.silly('sehr ausführlich');
this.log.debug('Details für die Fehlersuche');
this.log.info('normale Meldung');
this.log.warn('Warnung');
this.log.error('Fehler');
```

Источник и время js-controller добавляет самостоятельно. `console.log` виден только тогда, когда адаптер запущен вручную из консоли.

О том, насколько подробно нужно вести протокол, см. в разделе [Рекомендации](/docs/dev/bestpractices.md).

## События

| Событие                          | Срабатывает                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------- |
| `ready`                          | когда конфигурация загружена. **Инициализация допускается только здесь**          |
| `stateChange(id, state)`         | изменился подписанное состояние. `state` равен `null`, если оно было удалено      |
| `objectChange(id, obj)`          | изменился подписанный объект. `obj` равен `null`, если он был удален              |
| `fileChange(id, fileName, size)` | изменился подписанный файл                                                        |
| `message(obj)`                   | поступило сообщение, см. [Сообщения](/docs/dev/messagebox.md)                     |
| `unload(callback)`               | экземпляр завершается. Закройте таймеры, разорвите соединения, затем `callback()` |
| `install`                        | однократно при установке (запуск с `--install`)                                   |
| `log(message)`                   | сообщения протокола всех экземпляров, только с `logTransporter`                   |

## Подписка на состояния

События приходят только для подписанных шаблонов:

```js
this.subscribeStates('*');                       // alles der eigenen Instanz
this.subscribeStates('memory*');                 // nur passende eigene Zustände
this.subscribeForeignStates('yr.*.forecast.*');  // Zustände anderer Instanzen
```

Для этого есть `subscribeObjects`, `subscribeForeignObjects`, `subscribeForeignFiles`, и для каждого из них есть `unsubscribe…`.

?> Подписка не возвращает начального значения, только изменения. Исходное значение можно один раз прочитать самостоятельно через `onReady`.

## Чтение состояний

```js
const state = await this.getStateAsync('myState');
this.log.info(`${state.val}, bestätigt: ${state.ack}, Zeit: ${state.ts}`);

const fremd = await this.getForeignStateAsync('hm-rpc.0.IEQ123.1.STATE');
```

`getStatesAsync('muster*')` возвращает сразу несколько значений, `getForeignStatesAsync` делает то же самое через границы экземпляров. Подстановочные знаки поддерживаются только в формах со множественным числом.

## Запись состояний

Флаг `ack` различает команду и подтверждение, и на этом различии держится вся система:

- `ack: false` - это **команда**. Она приходит от пользователя, из VIS или из скрипта и означает: сделай это.
- `ack: true` - это **подтверждение**. Оно приходит от устройства или сервиса и означает: вот как обстоит дело сейчас.

```js
await this.setState('myState', { val: 21.5, ack: true });  // Rückmeldung
await this.setState('myState', 21.5, true);                // dasselbe, kurz
await this.setForeignState('hm-rpc.0.kitchen.light', true); // Befehl an andere
```

Без callback `setState` возвращает Promise; старая форма `setStateAsync` объявлена устаревшей. `setStateChanged` записывает значение только тогда, когда оно действительно изменилось.

Порядок действий на примере лампы: VIS записывает `{val: true, ack: false}`. Адаптер подписан на собственные состояния, по отсутствию `ack` распознаёт команду и переключает устройство. Устройство отправляет подтверждение, адаптер записывает `{val: true, ack: true}`. Это второе изменение адаптер повторно не выполняет.

Каждая команда подтверждается, в том числе та, которую устройство отклоняет или не может выполнить: тогда адаптер записывает фактическое значение устройства с помощью `ack: true`, в примере `{val: false, ack: true}`, если лампа так и не включилась. Если команда остаётся без `ack`, страница «System health» в Admin (пункт меню «Gesundheit») через 10 минут отмечает её как не подтверждённую. Это относится к состояниям устройства, которые можно записывать и читать (`write: true`, но не `read: false`), а не к кнопкам (роль `button*`), у которых нет значения для подтверждения. См. [описание проверок](https://github.com/ioBroker/ioBroker.admin/blob/master/docs/systemHealth.md).

!> Собственный обработчик `stateChange` также получает собственные записи. Без проверки на `state.ack` возникает бесконечный цикл.

## Структура состояния

| Поле     | Значение                                                                                                   |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| `val`    | значение                                                                                                   |
| `ack`    | `false` = команда, `true` = подтверждение                                                                  |
| `ts`     | Временная метка в миллисекундах с 1970 года                                                                |
| `lc`     | Временная метка последнего изменения _значения_. Не обновляется, если то же значение записывается повторно |
| `from`   | Экземпляр, который выполнил запись, например `system.adapter.web.0`                                        |
| `q`      | Качество, см. `this.constants.STATE_QUALITY`                                                               |
| `expire` | необязательно, количество секунд до того, как значение перейдёт в `null`                                   |
| `user`   | необязательно, пользователь, от имени которого была выполнена запись                                       |

`expire` js-controller использует сам для `alive`: если экземпляр не отвечает 30 секунд, он считается остановленным.

## Чтение и запись объектов

```js
const obj = await this.getObjectAsync('myState');
const fremd = await this.getForeignObjectAsync('system.adapter.web.0');

await this.setObjectNotExistsAsync('temperatur', {
    type: 'state',
    common: {
        name: 'Temperatur',
        type: 'number',
        role: 'value.temperature',
        unit: '°C',
        read: true,
        write: false
    },
    native: {}
});

await this.extendObject('temperatur', { common: { unit: 'K' } });
await this.delObject('temperatur');
```

- `setObject` записывает объект целиком и перезаписывает то, что там было.
- `setObjectNotExists` создаёт объект, только если ничего нет. Это обычный случай при запуске, так как собственные изменения пользователя при этом сохраняются.
- `extendObject` читает, объединяет и записывает обратно. Этот способ используется для последующих исправлений.
- Все формы без `Foreign` сами дополняют идентификатор с помощью `this.namespace`.

Для целых деревьев есть `getAdapterObjectsAsync`, `getForeignObjectsAsync`, `getDevicesAsync`, `getChannelsOfAsync` и `getStatesOfAsync`.

!> `createDevice`, `createChannel`, `createState` и соответствующие вызовы `delete…` объявлены устаревшими. Вместо них используются `extendObject` и `delObject` с полным идентификатором.

Какие поля должен иметь объект и какие роли существуют, см. в разделах [Основные понятия](/docs/dev/objectsschema.md) и [Роли состояний](/docs/dev/stateroles.md).

## Представления объектов

Для повторяющихся запросов адаптер может сохранить собственное представление в `io-package.json` и запрашивать его с помощью `getObjectView`:

```js
const doc = await this.getObjectViewAsync('hm-rpc', 'listDevices', {
    startkey: `hm-rpc.${this.instance}.`,
    endkey: `hm-rpc.${this.instance}.\u9999`
});
doc.rows.forEach(row => this.log.info(`${row.id}`));
```

?> Представления нужны редко. Для большинства адаптеров достаточно `getForeignObjectsAsync` с шаблоном.

## info.connection

Адаптер, который поддерживает соединение с устройством или сервисом, создаёт состояние `info.connection` и поддерживает его актуальность. Admin затем показывает на плитке экземпляра, установлено ли соединение.

```js
await this.setState('info.connection', true, true);
```

Проще всего создать состояние `instanceObjects` в `io-package.json`, тогда оно появляется автоматически с каждым новым экземпляром.

## Таймеры и завершение работы

Таймеры всегда создавайте через класс адаптера. Тогда при завершении работы они очищаются и не остаются в списке открытых дескрипторов:

```js
this.pollTimer = this.setInterval(() => this.poll(), 60_000);
this.retry = this.setTimeout(() => this.connect(), 5_000);
await this.delay(500);
```

К ним относятся `clearInterval` и `clearTimeout` того же класса. В обработчике `unload` выполните очистку, а затем вызовите `callback()`. Без этого js-controller через некоторое время завершит экземпляр принудительно.

`this.terminate('Grund')` корректно завершает экземпляр, `this.restart()` перезапускает его.

## Другие вызовы

**Сообщения**: `sendTo`, `sendToHost`, `sendToUI`; см. [Сообщения](/docs/dev/messagebox.md).

**Уведомления**: `registerNotification`; см. [Уведомления](/docs/dev/notifications.md).

**Файлы**: `readFileAsync`, `writeFileAsync`, `readDirAsync`, `mkdirAsync`,
`unlinkAsync`, `renameAsync`, `fileExistsAsync`, `chmodFileAsync`,
`chownFileAsync`; см. [Хранение файлов](/docs/dev/filestorage.md).

**Конфигурация и секреты**: `updateConfig`, `getEncryptedConfig`,
`encrypt`, `decrypt`, `getCertificatesAsync`, `getSuitableLicenses`; см.
[Безопасность](/docs/dev/adaptersecurity.md).

**Пользователи и права**: `checkPasswordAsync`, `setPasswordAsync`,
`checkGroupAsync`, `calculatePermissionsAsync`, `getUserID`.

**История**: `getHistoryAsync` считывает значения из настроенного
адаптера истории (History, SQL, InfluxDB).

**Категории**: `getEnumAsync`, `getEnumsAsync`, `addStateToEnumAsync`,
`deleteStateFromEnumAsync`.

**Система**: `getPortAsync` ищет свободный порт, `supportsFeature` запрашивает
возможности работающего js-controller, `getPluginInstance` и
`getPluginConfig` обращаются к плагинам, таким как Sentry, `formatDate` и `formatValue`
форматируют данные в соответствии с системными настройками.

?> Почти у каждого вызова с callback есть вариант с добавлением `Async`,
который возвращает Promise. У вызовов записи объектов и состояний все наоборот: базовая форма без callback уже возвращает Promise, а
форма с `Async` устарела.

## Флаги запуска

js-controller запускает адаптер как отдельный процесс и передает ему
номер экземпляра и уровень протоколирования. Этим занимается `adapter-core`. Вручную
полезны еще три флага:

- `--install`: запускает адаптер даже без конфигурации, для процесса установки.
- `--force`: запускает его, даже если экземпляр отключен.
- `--logs`: дополнительно выводит сообщения протокола в консоль.

## Дополнительная информация

- [Обзор](/docs/dev/adapterdev.md): путь от пустой папки до адаптера
- [io-package.json](/docs/dev/iopackage.md): режим работы, зависимости, значения конфигурации,
  `instanceObjects`
- [Основная концепция](/docs/dev/objectsschema.md): полная схема объектов
- [JSON-Config](/docs/dev/adapterjsonconfig.md): диалог конфигурации
- [dev-server](/docs/dev/devserver.md) и
  [Отладка](/docs/dev/adapterdebug.md): проверка работы и поиск ошибок
- [Рекомендации](/docs/dev/bestpractices.md): что делает адаптер хорошим
- [Публикация](/docs/dev/adapterpublish.md): путь в репозиторий