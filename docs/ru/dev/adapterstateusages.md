---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/dev/adapterstateusages.md
title: Сообщение getStateUsages: где используются состояния
lastChanged: 17.12.2026
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
hash: HKZ45kEUJI+vTGUoYrrMCo8vGHz59+4h4WtS7/XvES4=
---
# Сообщение `getStateUsages`: где используются состояния

Перед тем как пользователь удаляет или переименовывает состояние, он хочет знать, что его ещё использует. Admin знает часть этого по объектам: алиасы, перечисления и пользовательские настройки history, sql и подобных. Но скрипты, виды, сцены и потоки хранят свои ID по-своему: в исходном коде скрипта, в файлах проекта, в объектах сцены. Только адаптер знает, как их прочитать.

Для этого адаптер объявляет `common.supportedMessages.stateUsages` и отвечает на сообщение `getStateUsages` списком мест, где он использует состояния и объекты. Admin показывает их во вкладке объектов: маркеры и фильтр по используемым объектам, вкладка «Usage» объекта и предупреждение перед удалением используемого объекта. Глубокая проверка состояния системы использует те же ответы, чтобы найти состояния, которые больше ни что не использует.

## io-package.json

```json
"common": {
    "supportedMessages": {
        "stateUsages": true
    },
    "stateUsagesCollector": "lib/stateUsages.js"
}
```

- `supportedMessages.stateUsages`: работающий экземпляр отвечает на сообщение `getStateUsages`. Если `supportedMessages` ещё не существует, добавьте в него записи `messagebox`, `getHistory` и `supportStopInstance`, как описано для [справки по сообщениям](/docs/dev/adapterhelp.md).
- `stateUsagesCollector` (необязательно): файл пакета, который сообщает то же самое без работающего экземпляра, см. главу «Без работающего экземпляра» ниже. Адаптер без процесса (`onlyWWW`, `mode: none`) задаёт только этот файл.

Оба известны схеме и типам начиная с js-controller 8.0.1 (`ioBroker.StateUsagesRequest`, `ioBroker.StateUsagesAnswer`, `ioBroker.StateUsage`); js-controller 8.0.1 также запускает коллектор. Admin запрашивает экземпляры начиная с 8.3.28, коллекторы - начиная с 8.3.30.

## Когда admin запрашивает

- При открытии вкладки объектов: **все** использования, без `ids`, чтобы отметить используемые объекты. Это происходит часто, поэтому отвечайте на такой запрос из кэша и не перечитывайте все скрипты или проекты заново для каждого запроса.
- Для вкладки «Usage» объекта и перед удалением: использования ID из `ids` (все использования, когда речь идёт о всей ветке вместе с её дочерними элементами).
- Каждый экземпляр с `supportedMessages.stateUsages`, который запущен, получает сообщение. Если экземпляр не запущен, у его хоста через js-controller спрашивается, есть ли у адаптера `stateUsagesCollector`; иначе admin показывает его как «не запущен».
- Ответ должен прийти в течение **10 секунд**.
- Использования в admin видят только администраторы. Сообщение отправляется от имени пользователя, который открыл вкладку объектов (`obj.user`).

## Запрос

```ts
interface StateUsagesRequest {
    ids?: string[];             // only the usages of these IDs, including the patterns that match one of them
    lang?: ioBroker.Languages;  // the language of the texts in `where`
}
```

## Ответ

```ts
interface StateUsagesAnswer {
    version: 1;
    usages: StateUsage[];
    error?: string;             // set if the adapter could not determine (all of) its usages
}

interface StateUsage {
    id: string;
    pattern?: boolean;
    access?: ('read' | 'write' | 'trigger')[];
    expectedTypes?: ioBroker.ObjectType[];
    where: string[];
    objectId?: string;
    link?: string;
    active?: boolean;
    runtime?: boolean;
}
```

| Поле       | Значение                                                                                                                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`       | ID состояния или объекта. С `pattern` - шаблон.                                                                                                                                                           |
| `pattern`  | `id` - это шаблон: `*` как подстановочный знак (например, `subscribeForeignStates`) или регулярное выражение, записанное как `/.../flags`.                                                                |
| `access`   | Как используется ID: `read` - его значение читается или показывается, `write` - в него пишут или им управляют, `trigger` - его изменение что-то запускает. Возможно несколько одновременно.               |
| `expectedTypes` | Необязательный список допустимых типов объектов ioBroker (альтернатив), например `["state"]` для вызова API состояния с фиксированным ID. Не указывать, если тип неизвестен или не ограничен. Health может проверять существующие объекты по этому списку для точных активных ссылок, известных не только во время выполнения; типы не выводятся из `access`. |
| `where`    | Место от общего к частному, на языке запроса, например `['Script "Heating"', 'Line 12']` или `['Project main', 'View Kitchen', 'Widget w00012']`.                                                         |
| `objectId` | Объект, в котором находится использование, например `script.js.Heating` или `scene.0.Evening`. None, если оно находится в файле, как проекты vis.                                                         |
| `link`     | Открывает место: если начинается с `#`, это маршрут внутри admin (например, `#tab-javascript/script.js.Heating`), иначе URL. Может содержать заполнители `common.localLinks` (`%ip%`, `%web_port%`, ...). |
| `active`   | `false`, если использование сейчас не работает, например, скрипт или сцена отключены.                                                                                                                     |
| `runtime`  | ID был замечен только во время выполнения (например, собран из частей в скрипте), в конфигурации его нет.                                                                                                 |

- Одна запись на место: ID, используемый в трёх местах, даёт три записи.
- Если прочитать удалось не всё (повреждённый проект, скрипт, который не разбирается), ответьте тем, что нашли, и установите `error`.
- Не сообщайте то, что admin сам находит в объектах: алиасы, перечисления и пользовательские настройки (`common.custom`).
- Сообщайте то, что настроил пользователь: ID в скриптах, видах, сценах, правилах и настройках. Состояния, которые адаптер создаёт для себя и использует только сам, здесь не интересны.
- Admin проверяет каждую запись: запись без `id` пропускается, как и неизвестные значения `access`.

## Пример

Адаптер хранит правила как объекты каналов `example.0.rules.*`, каждый с триггерным состоянием и целевым состоянием в `native`. Использования вычисляются отдельной функцией, чтобы работающий экземпляр и коллектор использовали её совместно (`src/lib/usages.ts`):

```ts
/** The word for a rule in `where`, by language */
const RULE: Partial<Record<ioBroker.Languages, string>> = { en: 'Rule', de: 'Regel', ru: 'Правило' };

/** Where the rules use states: the rows of the view `system/channel` below `<instance>.rules.` */
export function usagesOfRules(
    instance: string,
    rows: { id: string; value: ioBroker.ChannelObject }[],
    request: ioBroker.StateUsagesRequest,
): ioBroker.StateUsagesAnswer {
    const lang = request.lang || 'en';
    const wanted = request.ids ? new Set(request.ids) : null;
    const usages: ioBroker.StateUsage[] = [];
    for (const { id, value } of rows) {
        const { trigger, target, enabled } = value.native as { trigger?: string; target?: string; enabled?: boolean };
        const name = typeof value.common.name === 'string' ? value.common.name : value.common.name[lang] || value.common.name.en;
        const place = {
            where: [`${RULE[lang] || RULE.en} "${name}"`],
            objectId: id,
            link: `#tab-instances/config/system.adapter.${instance}`,
            active: enabled !== false,
        };
        if (trigger && (!wanted || wanted.has(trigger))) {
            usages.push({ id: trigger, access: ['trigger'], ...place });
        }
        if (target && (!wanted || wanted.has(target))) {
            usages.push({ id: target, access: ['write'], ...place });
        }
    }
    return { version: 1, usages };
}
```

Работающий экземпляр хранит правила в кэше и сбрасывает его при изменении правила:

```ts
import { usagesOfRules } from './lib/usages';

/** The rules, `null` if they have to be read again */
private rules: { id: string; value: ioBroker.ChannelObject }[] | null = null;

// in onReady
await this.subscribeObjectsAsync('rules.*');

// in onObjectChange
this.rules = null;

private async getStateUsages(request: ioBroker.StateUsagesRequest): Promise<ioBroker.StateUsagesAnswer> {
    this.rules ||= (
        await this.getObjectViewAsync('system', 'channel', {
            startkey: `${this.namespace}.rules.`,
            endkey: `${this.namespace}.rules.\u9999`,
        })
    ).rows;
    return usagesOfRules(this.namespace, this.rules, request);
}
```

В обработчике сообщений (весь обработчик см. в [справке по сообщениям](/docs/dev/adapterhelp.md)):

```ts
case 'getStateUsages':
    this.getStateUsages((obj.message || {}) as ioBroker.StateUsagesRequest).then(respond, (e: Error) =>
        respond({ version: 1, usages: [], error: e.message }),
    );
    break;
```

## Без работающего экземпляра: `stateUsagesCollector`

Экземпляр, который не запущен, не может ответить: адаптер без процесса (`onlyWWW`, `mode: none`), адаптер, который работает только время от времени (`once`, `schedule`), или остановленный экземпляр. Для них `common.stateUsagesCollector` указывает на файл пакета, относительно его каталога. Затем admin отправляет хостовое сообщение `getStateUsages` с `{ instance, ids?, lang? }` js-контроллеру хоста экземпляра, и js-контроллер запускает файл:

- как собственный процесс Node.js, в каталоге адаптера, с памятью не более 256 МБ;
- без подключения к базам данных и без учетных данных: он читает только через канал IPC и только читает;
- он останавливается после получения результата или через **10 секунд**; одновременно работают не более двух коллекторов, одинаковые запросы, поступившие в это время, получают тот же результат.

Файл должен находиться в npm-пакете (`files` в `package.json`), не быть скрытым и не находиться ниже `node_modules`.

Он взаимодействует с js-контроллером через `process.send` и `process.on('message')`:

| Сообщение                                | Направление                | Значение                                       |
| ---------------------------------------- | -------------------------- | ---------------------------------------------- |
| `{ type: 'call', id, method, args }`     | коллектор - js-контроллеру | вызывает метод, `id` - это собственное число   |
| `{ type: 'reply', id, result?, error? }` | js-контроллер - коллектору | результат вызова с этим `id`                   |
| `{ type: 'result', result }`             | коллектор - js-контроллеру | завершение: `result` - это `StateUsagesAnswer` |

Методы (`ioBroker.StateUsagesCollectorMethods`):

- `getRequest()` - что требуется: `{ instance, ids?, lang? }`
- `getObject(id)` - объект, `null`, если он не существует
- `getObjectView(design, search, params?)` - строки представления, например `('system', 'channel', { startkey, endkey })`
- `readDir(id, name)`, `readFile(id, name)`, `fileExists(id, name)` - база данных файлов; файл, прочитанный как Buffer, поступает как `Uint8Array`

Коллектор из примера, `lib/stateUsages.js`, использует ту же функцию, что и работающий экземпляр:

```js
// Started by js-controller on the host message getStateUsages; talks to it only through the IPC channel
const { usagesOfRules } = require('../build/lib/usages');

let lastId = 0;
const waiting = new Map();

process.on('message', msg => {
    if (msg?.type === 'reply' && waiting.has(msg.id)) {
        const { resolve, reject } = waiting.get(msg.id);
        waiting.delete(msg.id);
        msg.error ? reject(new Error(msg.error)) : resolve(msg.result);
    }
});

function call(method, ...args) {
    return new Promise((resolve, reject) => {
        const id = ++lastId;
        waiting.set(id, { resolve, reject });
        process.send({ type: 'call', id, method, args });
    });
}

async function collect() {
    const request = await call('getRequest');
    const { rows } = await call('getObjectView', 'system', 'channel', {
        startkey: `${request.instance}.rules.`,
        endkey: `${request.instance}.rules.\u9999`,
    });
    return usagesOfRules(request.instance, rows, request);
}

collect().then(
    result => process.send({ type: 'result', result }),
    error => process.send({ type: 'result', result: { version: 1, usages: [], error: error.message } }),
);
```

Работающий экземпляр знает больше, чем коллектор, например, идентификаторы, которые скрипт формирует во время выполнения: admin спрашивает экземпляр, когда он работает, а коллектор - только когда он не работает.

## Попробуйте

- Из скрипта: `sendTo('example.0', 'getStateUsages', { ids: ['hm-rpc.0.ABC.1.STATE'], lang: 'en' }, answer => log(JSON.stringify(answer)));`
- Коллектор, в том числе при остановленном экземпляре:
  `sendToHost('<host>', 'getStateUsages', { instance: 'example.0' }, answer => log(JSON.stringify(answer)));`
  Ошибки коллектора записываются в журнал хоста на уровне `debug`.
- В admin: вкладка объектов, вкладка "Usage" используемого состояния.

## README и changelog

- Если адаптер отвечает на [`help`](/docs/dev/adapterhelp.md), добавьте `getStateUsages` в его список команд, с `write: false`.
- Changelog, например: `admin shows where the rules use states (message "getStateUsages", common.supportedMessages.stateUsages and common.stateUsagesCollector)`.