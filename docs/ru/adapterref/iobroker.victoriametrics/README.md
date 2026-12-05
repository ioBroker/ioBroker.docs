---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.victoriametrics/README.md
title: ioBroker.victoriametrics
hash: ULVe97bJkIluJkA6hw0WxctglDtyAbR3Z9ybNdCQJSI=
---
![Логотип](../../../en/adapterref/iobroker.victoriametrics/admin/victoriametrics.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.victoriametrics.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.victoriametrics.svg)
![Количество установок](https://iobroker.live/badges/victoriametrics-stable.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/victoriametrics/svg-badge.svg)
![Тестирование и выпуск](https://github.com/seaspotter/ioBroker.victoriametrics/workflows/Test%20and%20Release/badge.svg)

# ioBroker.victoriametrics

<!-- These badges need acceptance into the official ioBroker repository resp. Weblate and
     therefore don't work yet - uncomment once either of these steps has happened:
-->

Записывает историю datapoint-ов ioBroker напрямую в [VictoriaMetrics](https://victoriametrics.com/) через
её [API импорта JSON-lines](https://docs.victoriametrics.com/#how-to-import-data-in-json-line-format), используя настоящие метки Prometheus вместо суффиксов в именах полей
(как это происходит, например, при записи через слой совместимости с InfluxDB, такой как `Living_Room_Temperature_value`).

Буферизует изменения datapoint-ов, записывает их в VictoriaMetrics и отвечает на запросы `getHistory()`
(чтобы виджеты графиков vis могли обращаться к этому адаптеру напрямую). Подробности и известные ограничения - см. раздел [Read path](#read-path) ниже.
Для визуализации вне vis (например, в Grafana) запрашивайте VictoriaMetrics напрямую через PromQL. Адаптер доступен в репозитории ioBroker _latest_
(beta).

Документация на других языках: [Deutsch](https://github.com/seaspotter/ioBroker.victoriametrics/blob/main/docs/de/victoriametrics.md)

## Требования

- Работающий экземпляр VictoriaMetrics (single-node), доступный по HTTP(S) - см. раздел
  [Installing VictoriaMetrics](#installing-victoriametrics) ниже
- ioBroker js-controller >= 6.0.11, Admin >= 7.7.2, Node.js >= 22.19.0

## Установка VictoriaMetrics

VictoriaMetrics работает как один самодостаточный бинарный файл или Docker-образ - отдельный сервер базы данных,
как в случае с InfluxDB, не нужен. Официальные руководства по установке для всех платформ
(Linux-бинарник, Docker, Helm-чарт для Kubernetes и др.) см. в
[документации VictoriaMetrics](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/).

### Через Docker

```bash
docker run -d --name victoriametrics \
  -p 8428:8428 \
  -v victoria-metrics-data:/victoria-metrics-data \
  victoriametrics/victoria-metrics:latest \
  --storageDataPath=/victoria-metrics-data \
  --retentionPeriod=100y
```

После этого VictoriaMetrics будет доступна по адресу `http://<docker-host>:8428` (проверка работоспособности:
`http://<docker-host>:8428/health`, VMUI: `http://<docker-host>:8428/vmui/`). Официальный
Docker-образ: [victoriametrics/victoria-metrics на Docker Hub](https://hub.docker.com/r/victoriametrics/victoria-metrics/).
Для постоянной работы используйте volume или bind mount для `-storageDataPath` (см. выше), а также,
в зависимости от окружения, `docker-compose.yml` с `restart: unless-stopped`.

### Docker, управляемый адаптером

Адаптер может запускать и поддерживать собственный контейнер VictoriaMetrics, как это делают адаптеры InfluxDB и SQL. На хосте ioBroker должен быть установлен Docker, а пользователь `iobroker` должен
иметь право его использовать (если нет, выполните `iob fix`).

1. Откройте настройки экземпляра и включите **Use self-hosted VictoriaMetrics in Docker** на
   вкладке "Connection". Поля подключения (протокол, хост, порт, аутентификация) при этом скрываются,
   так как подключение настраивает сам адаптер.
2. При необходимости измените панель **VictoriaMetrics Docker**, затем сохраните настройки. Адаптер создаст и запустит контейнер.

| Параметр                                      | По умолчанию | Описание                                                                                                                                                                                                                                                                    |
| --------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Запуск контейнера на IP                       | `127.0.0.1`  | Контейнер доступен только с этого хоста. Укажите `0.0.0.0` или IP-адрес хоста, чтобы получить доступ к VictoriaMetrics (VMUI, другим инструментам) с другого компьютера - **только в доверенной сети**, так как VictoriaMetrics здесь не имеет никаких ограничений доступа. |
| Порт                                          | `8428`       | Порт, на котором контейнер публикуется на хосте                                                                                                                                                                                                                             |
| Период хранения                               | `100y`       | Передаётся как `-retentionPeriod`. Простое число означает месяцы, иначе добавьте единицу измерения: `h`, `d`, `w` или `y` (например, `12`, `90d`, `100y`). При изменении контейнер пересоздаётся; данные сохраняются.                                                       |
| Остановка контейнера при остановке экземпляра | выключенный  | Оставьте выключенным, если другие инструменты используют ту же VictoriaMetrics                                                                                                                                                                                              |
| Автообновление Docker-образа                  | на           | Загружает последний образ `victoriametrics/victoria-metrics` при запуске адаптера                                                                                                                                                                                           |

- Данные хранятся в Docker-томе `victoriametrics_data` (с префиксом экземпляра, например
  `iob_victoriametrics_0_victoriametrics_data`) и сохраняются при обновлениях и пересоздании контейнера.
  Том включается в резервные копии ioBroker.
- Docker **по умолчанию выключен**; для существующих установок ничего не создаётся.
- Отключение опции не удаляет контейнер и данные.
- Кнопка "Test connection" скрыта, пока включён Docker, так как контейнер не существует до первого запуска. Состояние `info.connection` показывает, доступна ли VictoriaMetrics.
- Ссылка VMUI в боковой панели Admin работает и с опцией Docker: пока она включена, адаптер синхронизирует (скрытые) настройки подключения с контейнером, чтобы Admin мог построить ссылку на их основе. При **Start container on IP** `0.0.0.0` используется имя хоста машины ioBroker. Изменение однократно перезапускает экземпляр. Если вы позже отключите опцию Docker, эти значения останутся в настройках подключения - тогда укажите там свой сервер.

### Без Docker

Загрузите статически скомпонованный бинарный файл для вашей платформы со
[страницы релизов на GitHub](https://github.com/VictoriaMetrics/VictoriaMetrics/releases), распакуйте
и запустите:

```bash
./victoria-metrics-prod --storageDataPath=/path/to/data --retentionPeriod=100y
```

Подробные руководства по установке (включая службу systemd, Kubernetes и конфигурацию кластера) см. в
[официальной документации](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#how-to-start-victoriametrics).

## Конфигурация

### Вкладка "Connection"

| Поле                    | Описание                                                         |
| ----------------------- | ---------------------------------------------------------------- |
| Протокол                | `http` или `https`                                               |
| Хост / IP-адрес         | Имя хоста или IP-адрес экземпляра VictoriaMetrics, без протокола |
| Порт                    | По умолчанию: `8428`                                              |
| Использовать basic auth | Включает логин и пароль (VictoriaMetrics `-httpAuth.*`)          |
| Таймаут (мс)            | Таймаут HTTP-запроса                                             |

Кнопка **"Test connection"** проверяет эндпоинт `/health` VictoriaMetrics, используя
введённые в данный момент (ещё не сохранённые) значения; при успехе сообщение также показывает текущий настроенный период хранения.

При запуске адаптера текущий период хранения на сервере VM также записывается в лог (`VictoriaMetrics reachable at ... (Retention: 100y)`) - это только отображение, без возможности изменения; почему изменить его через адаптер нельзя, см. раздел
[Retention](#retention) ниже.

В левом боковом меню ioBroker.admin также появляется пункт **«VictoriaMetrics»** (аналогично
Node-RED и Zigbee2MQTT), который встраивает VMUI (собственный веб-интерфейс VictoriaMetrics для выполнения
запросов PromQL, построения графиков и т. д.) непосредственно по адресу `http://<host>:<port>/vmui/`. **Примечание:** если ioBroker.admin
работает по HTTPS, а VictoriaMetrics только по HTTP, браузер блокирует встраивание (защита от смешанного контента),
и вместо страницы открывается пустой экран. Единственное решение - сделать VictoriaMetrics доступной и по HTTPS.
Обходного пути внутри адаптера не существует.

![Вкладка VictoriaMetrics в боковом меню со встроенным VMUI](../../../en/adapterref/iobroker.victoriametrics/admin/victoriametrics_AdminTab.png)

### Вкладка «Поведение записи»

| Поле                               | Описание                                                    |
| ---------------------------------- | ----------------------------------------------------------- |
| Интервал записи (секунды)          | Как часто буферизованные значения записываются пакетом      |
| Максимальный размер буфера (точки) | При достижении этого значения запись выполняется немедленно |

### Включение истории для точки данных

В дереве объектов откройте вкладку **«История»** нужной точки данных, выберите этот
адаптер и включите его переключателем **«Включено»**.

| Поле                                               | Описание                                                                                                                                                                                     |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Время задержки (мс, необязательно)                 | Записывает значение только после того, как оно оставалось неизменным в течение указанного времени (ожидает «устоявшегося» значения перед записью)                                            |
| Время блокировки (мс, необязательно)               | Игнорирует новые значения в течение указанного времени после последнего записанного значения (ограничение частоты)                                                                           |
| Игнорировать значения ниже/выше (необязательно)    | Фильтр по порогу, например, для отбрасывания явных выбросов датчиков                                                                                                                         |
| Игнорировать нулевые значения (0)                  | Пропускает значения, равные точно 0                                                                                                                                                          |
| Имя метрики (необязательно)                        | Переопределяет метрику (`__name__`), которая автоматически формируется из ID объекта, см. ниже                                                                                               |
| Округление до знаков после запятой (необязательно) | Округляет значение перед записью; оставьте поле пустым, если округление не нужно                                                                                                             |
| Минимальное изменение (необязательно)              | Значения, которые отличаются от последнего записанного значения меньше чем на эту величину, не записываются; оставьте поле пустым, если фильтрация не нужна                                  |
| Записывать только изменения                        | Записывает значение только в том случае, если оно отличается от последнего записанного значения                                                                                              |
| Интервал повторной записи (мс, необязательно)      | Действует только при включенной опции «Записывать только изменения»: неизменившееся значение записывается повторно не позднее, чем через указанное время, чтобы на графиках не было разрывов |

Время задержки и время блокировки можно комбинировать с другими фильтрами: время задержки откладывает запись до тех пор, пока значение не останется стабильным в течение некоторого времени; время блокировки ограничивает максимальную частоту записи точки данных независимо от того, изменилась она или нет. «Записывать только изменения» можно использовать независимо от «Минимального изменения»: первая опция записывает значение только при _точном_ изменении (с возможной периодической повторной записью), вторая фильтрует изменения, которые меньше заданного _порога_.

### Вкладка «Значения по умолчанию»

Те же поля (кроме имени метрики) можно задать для **всего экземпляра** на вкладке конфигурации экземпляра «Значения по умолчанию». Они применяются ко всем точкам данных, которые не задают собственное значение поля на вкладке «История», поэтому настраивать каждую точку данных отдельно не обязательно. Собственное значение точки данных всегда имеет приоритет над значением по умолчанию для экземпляра.

## Формирование имени метрики

Имя метрики Prometheus (`__name__`) определяется следующим образом:

1. Если **имя метрики** (`aliasId`) задано на вкладке «История», используется оно.
2. В противном случае используется **ID объекта ioBroker** (а не имя объекта, так как оно может измениться незаметно и тихо разделить временной ряд на части).

Выбранное имя затем нормализуется: переводится в нижний регистр, `.` заменяется на `_`, любая последовательность недопустимых символов сворачивается в один `_`, начальные и конечные `_` удаляются, а если результат начинается с цифры, в начало добавляется `_`.

Пример: `javascript.0.Room Temperature` → `javascript_0_room_temperature`. Для короткого и понятного имени, например `room_temperature`, используйте поле **имя метрики**.

## Обработка типов данных

Метрики VictoriaMetrics по своей природе числовые:

- **Числа** записываются без изменений.
- **Логические значения** преобразуются в `0.0`/`1.0`.
- **Строки** разбираются как числа (например, `"21.5"` → `21.5`); строки, которые не удается разобрать, пропускаются с предупреждением в журнале (строковая метка не записывается, чтобы избежать взрывного роста кардинальности).

Метка `unit` также устанавливается автоматически, если в объекте ioBroker задана единица измерения (`common.unit`).

## Потеря соединения и защита от потери данных

Значения сначала собираются в буфер и записываются в VictoriaMetrics пакетами с заданным интервалом записи (или когда достигнут максимальный размер буфера).

Если запись не удалась, значения остаются в буфере и повторяются при каждом интервале записи:

- Пока VictoriaMetrics недоступна или сама выдает ошибку (сетевая ошибка, тайм-аут, HTTP 5xx, 408, 429), **все** значения сохраняются до ее восстановления, сколько бы это ни заняло. Только если в буфере накапливается более `200000` точек, самые старые отбрасываются (с предупреждением), чтобы память не росла безгранично. Сбой один раз фиксируется в журнале как предупреждение, повторные попытки - как отладочные сообщения, а информационная строка сообщает, когда запись снова работает.
- Если VictoriaMetrics **отклоняет** данные (HTTP 4xx), ожидание не поможет: точка, которая не была записана `10` раз, отбрасывается, чтобы одно некорректное значение не блокировало остальные.
- Настройка размера буфера приводит к немедленной записи только тогда, когда запись работает; во время сбоя повторные попытки выполняются только с интервалом записи.

Буфер также сохраняется при штатном завершении работы адаптера и (не чаще одного раза в минуту) после неудачных попыток записи, поэтому при аварийной остановке (например, перезапуске контейнера) в обычных условиях данные не теряются.

## Путь чтения

Адаптер отвечает на запросы `getHistory()` (то, что вызывают виджеты графиков vis) чтением точек данных запрошенной метрики из VictoriaMetrics и передаёт их общей библиотеке [`@iobroker/aggregate`](https://github.com/ioBroker/aggregate) - той же библиотеке, которую используют `iobroker.influxdb`, `iobroker.sql` и `iobroker.history` для агрегации по интервалам (average/min/max/total/count/percentile и др.), обработки пропусков и интерполяции на границах. Благодаря этому все стандартные типы агрегации работают без того, чтобы адаптер сам реализовывал логику интервалов.

**Серверная предобработка (pushdown):** для методов агрегации `average`, `min`, `max`, `total` и `count` с известным временным `step` VictoriaMetrics вычисляет результат сама через PromQL (`avg_over_time`, `min_over_time`, `max_over_time`, `sum_over_time`, `count_over_time`). Адаптер тогда передаёт только готовые значения интервалов, а не каждую исходную точку. Для `onchange`/`none`/`minmax`, а также `percentile`/`quantile`/`integral` (прямого аналога в PromQL нет), а также всякий раз, когда предобработка не удаётся, адаптер прозрачно переключается на путь с сырыми данными (`/api/v1/export` + агрегация на стороне JS).

**Пользовательские интервалы:** поддерживается опция `intervalBorders` у `@iobroker/aggregate` (например, календарные дни, длящиеся 23 или 25 часов при переходе на летнее/зимнее время). Диапазон чтения определяется по границам, и используется путь с сырыми данными, поскольку предобработка работает только с фиксированным шагом.

** `id: '*'`:** возвращает последние сырые значения по всем точкам данных, которые _в данный момент включены в админке_ (а не «осиротевшие» метрики от точек данных, отключённых в промежутке), каждое с полем `id`. Агрегация в этом случае не поддерживается (она не имеет смысла для разных метрик) - всегда возвращаются сырые значения.

**Дальнейшие известные ограничения:**

- Ответы не содержат `ack`/`q`/`from` - адаптер вообще не сохраняет эти поля в VictoriaMetrics
- Нет предварительной записи (flush) ещё не сохранённых буферизованных значений перед запросом (в отличие от `iobroker.influxdb`) - вызов `getHistory()` сразу после изменения состояния может не увидеть самое новое значение до следующего интервала записи

### Доступ из JavaScript-адаптера

```javascript
// Last 50 raw values
sendTo('victoriametrics.0', 'getHistory', {
    id: 'javascript.0.exampleValue',
    options: {
        end: Date.now(),
        count: 50,
        aggregate: 'onchange',
    }
}, function (result) {
    for (var i = 0; i < result.result.length; i++) {
        console.log(result.result[i].ts + ' ' + result.result[i].val);
    }
});

// Hourly average of the last 24h
var end = Date.now();
sendTo('victoriametrics.0', 'getHistory', {
    id: 'javascript.0.exampleValue',
    options: {
        start: end - 24 * 3600000,
        end: end,
        aggregate: 'average',
        step: 3600000,
    }
}, function (result) {
    console.log(JSON.stringify(result.result));
});

// Last 20 raw values across all enabled datapoints
sendTo('victoriametrics.0', 'getHistory', {
    id: '*',
    options: {
        end: Date.now(),
        count: 20,
        addId: true,
    }
}, function (result) {
    for (var i = 0; i < result.result.length; i++) {
        console.log(result.result[i].id + ' ' + result.result[i].val);
    }
});
```

Поддерживаемые поля `options` и значения `aggregate` соответствуют стандарту ioBroker (полный справочник см. в [`iobroker.history`-документации](https://github.com/ioBroker/ioBroker.history#access-values-from-javascript-adapter)) - с учётом перечисленных выше ограничений.

## Управление данными / интерфейсы для скриптов

Адаптер также отвечает на три дополнительные команды сообщений ioBroker (`sendTo`), например, для скриптов или инструментов миграции:

### features

Обнаружение возможностей:

```javascript
sendTo('victoriametrics.0', 'features', {}, function (result) {
    console.log(JSON.stringify(result.supportedFeatures)); // ['storeState', 'deleteAll']
});
```

### aggregate

Одно число за период вместо списка (стандартная команда `history.aggregate` из общего каталога, одинаковая в адаптерах history, sql и influxdb). `fn` - один из: `min`, `max`, `avg`, `sum`, `count`, `delta`, `first`, `last`, `integral`, `duration`.

```js
// How many Wh did the power state use in the last 24 h?
sendTo('victoriametrics.0', 'aggregate', {
    id: 'javascript.0.power', start: Date.now() - 24 * 3600 * 1000, fn: 'integral',
}, result => console.log(JSON.stringify(result))); // {value: 1234.5, unit: 'Wh', count: 4310}

// How long was the heating on (state = 1) today, in seconds?
sendTo('victoriametrics.0', 'aggregate', {
    id: 'javascript.0.heating', start: new Date().setHours(0, 0, 0, 0), fn: 'duration', value: 1,
}, result => console.log(result.value));
```

`end` по умолчанию равен текущему времени. `count` - это количество сохранённых значений за период (не более 50000, иначе ответ `{error, reason: 'TOO_MANY_VALUES'}`). С `value` `count` возвращает, сколько раз состояние принимало это значение. `integral` - это значение × часы (W → Wh), `duration` задаётся в секундах, `delta` считает сбросы счётчика.

### lastChange

Когда состояние последний раз изменилось (на `value`)? Ответ: `{ts, val}` или `{error, reason: 'NOT_FOUND'}`.

```js
sendTo('victoriametrics.0', 'lastChange', { id: 'javascript.0.window', value: true },
    result => console.log(new Date(result.ts).toString()));
```

`before` ограничивает поиск значениями до этого времени. Просматриваются только 10000 последних сохранённых значений; если состояние имело это значение дольше, в ответе содержится `limited: true`.

### помощь

`sendTo('victoriametrics.0', 'help', {}, result => …)` отвечает `{help, commands}`: описание всех сообщений, написанное для ИИ-агентов и авторов скриптов.

### storeState

Записывает одну или несколько исторических точек, например, для импорта старой истории из другого источника (например, InfluxDB):

```javascript
sendTo('victoriametrics.0', 'storeState', {
    id: 'javascript.0.exampleValue',
    state: { ts: 1690000000000, val: 512.3 },
    rules: true, // apply rounding + threshold/zero filters (see below)
}, result => console.log(JSON.stringify(result)));

// also as a batch for the same id:
sendTo('victoriametrics.0', 'storeState', {
    id: 'javascript.0.exampleValue',
    state: [
        { ts: 1690000000000, val: 512.3 },
        { ts: 1690000060000, val: 498.1 },
    ],
}, result => console.log(JSON.stringify(result)));

// or as an array of multiple ids:
sendTo('victoriametrics.0', 'storeState', [
    { id: 'javascript.0.a', state: { ts: 1690000000000, val: 1 } },
    { id: 'javascript.0.b', state: { ts: 1690000000000, val: 2 } },
], result => console.log(JSON.stringify(result)));
```

`rules: true` применяет округление и фильтры порогов/нуля (проверку допустимости значений, что полезно и при импорте); время debounce, время блокировки и минимальное изменение **всегда** игнорируются, поскольку они предназначены для живых изменений состояний и не имеют смысла при пакетном импорте с обратной датой. Не требует, чтобы точка данных в данный момент была включена для живой истории. При частичном сбое ответ `{error, errors: [...], successCount}`, при полном успехе - `{success: true,
successCount}`.

### удалитьВсе

Удаляет всю историю точки данных, сохранённую в VictoriaMetrics:

```javascript
sendTo('victoriametrics.0', 'deleteAll', { id: 'javascript.0.exampleValue' },
    result => console.log(JSON.stringify(result)));

// also as an array of multiple ids:
sendTo('victoriametrics.0', 'deleteAll', [
    { id: 'javascript.0.a' },
    { id: 'javascript.0.b' },
], result => console.log(JSON.stringify(result)));
```

**Намеренно не реализовано:** `delete`/`deleteRange`/`update` (удаление и редактирование отдельных точек, как предлагает Admin UI influxdb при клике по точке графика).
VictoriaMetrics технически не может удалять или редактировать отдельные точки данных - только целые временные ряды по совпадению меток, поскольку хранение основано на неизменяемых, отсортированных по времени блоках (как и в Prometheus). «Удаление одной точки» на деле удалило бы весь временной ряд - это было бы неожиданно и опасно, поэтому такая функция намеренно не добавлена.

## Хранение данных (retention)

Период хранения в VictoriaMetrics задаётся **серверным флагом запуска** (`-retentionPeriod`) самого процесса VM и не может быть изменён во время работы через HTTP API (в отличие, например, от InfluxDB, где адаптер может сам установить значение через `ALTER RETENTION POLICY`). Поэтому этот адаптер только отображает текущий период хранения в режиме чтения - чтобы его изменить, VM необходимо перезапустить с другим значением `-retentionPeriod` (собственный Docker: измените параметр `--retentionPeriod=...` в `docker run`/`docker-compose.yml` и пересоздайте контейнер; при использовании [Docker-варианта адаптера](#docker-managed-by-the-adapter): измените поле **Retention period**).

Текущий период хранения виден в трёх местах (все только для чтения, считываются один раз из эндпоинта `/flags` при запуске адаптера):

- Точка данных ** `<instance>.info.retention` ** (строка, например `"100y"`) - для скриптов и визуализации
- Запись в журнале при запуске (`VictoriaMetrics reachable at ... (Retention: 100y)`)
- Сообщение об успехе кнопки **«Test connection»** на вкладке «Connection»

**Подробности:**

- **Период хранения по умолчанию**, если `-retentionPeriod` не задан: **1 месяц (31 день)**.
- **Минимум**: 24 ч / 1 день. VictoriaMetrics в строгом смысле не поддерживает «неограниченное» хранение, но возможны произвольно большие значения, например `-retentionPeriod=100y`.
- Данные удаляются **по месячным разделам** в первый день каждого нового месяца - а не сразу после достижения лимита. Поэтому максимальный объём занимаемого диска равен `retentionPeriod + 1 month`.
- Существующий период хранения можно **увеличить** в любое время без потери данных. При **уменьшении** данные, выходящие за новый лимит, будут удалены при следующей смене месяца.
- Полная информация: [документация VictoriaMetrics, раздел «Retention»](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#retention).

## Прочие известные ограничения

- Нет поддержки мультикластерной схемы (vminsert/vmselect) - только одноузловая цель.
- Произвольные дополнительные метки для каждой точки данных (помимо `unit`) не реализованы.

## Разработка

| Сценарий                   | Описание                                                                                                                                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run build`            | Компилирует TypeScript-исходники из `src/` в `build/` (обязательно перед запуском адаптера)                                                                |
| `npm run lint`             | ESLint                                                                                                                                                     |
| `npm run check`            | Проверка типов (`tsc --noEmit`)                                                                                                                            |
| `npm test`                 | Модульные тесты (`npm run test:js`) и проверки пакета (`npm run test:package`)                                                                             |
| `npm run test:integration` | Запускает собранный адаптер в тестовом js-controller против мок-сервера VictoriaMetrics                                                                    |
| `npm run dev-server`       | Запускает [`dev-server`](https://github.com/ioBroker/dev-server) для локального тестового прогона, включая Admin UI                                        |
| `npm run release`          | Выпускает релиз (повышение версии, синхронизация changelog/news, git-тег) через [`@alcalzone/release-script`](https://github.com/AlCalzone/release-script) |

### Структура кода

| Файл                         | Цель                                                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `src/main.ts`                | Класс адаптера: жизненный цикл, подписки, буферизация, сброс данных (flush), диспетчеризация сообщений                    |
| `src/lib/filters.ts`         | Фильтры значений для каждой точки данных (пороги, округление, минимальное изменение, только при изменении, блочное время) |
| `src/lib/vmClient.ts`        | HTTP-клиент для API VictoriaMetrics                                                                                       |
| `src/lib/history.ts`         | `getHistory`, включая PromQL pushdown                                                                                     |
| `src/lib/dataManagement.ts`  | `storeState`, `deleteAll`, `features`                                                                                     |
| `src/lib/standardHistory.ts` | `aggregate` и `lastChange` (общие и идентичные для history, sql, influxdb)                                                |
| `src/lib/standardValues.ts`  | Считывает из VictoriaMetrics сохранённые для них значения                                                                 |
| `src/lib/help.ts`            | Ответ на `help`                                                                                                           |
| `src/lib/buffer.ts`          | Буфер записи и полезная нагрузка импорта                                                                                  |
| `src/lib/metricName.ts`      | Формирование имени метрики и меток                                                                                        |
| `src/lib/config.ts`          | Константы и валидация таймеров                                                                                            |

## Changelog
### 0.8.0 (2026-12-04)
* (@GermanBluefox) With the Docker container enabled, the port it publishes is reported to js-controller 8, which warns when a port is used twice
* (SeaSpotter) Added the standard commands of the shared catalog: `aggregate` (one number for a period: min, max, avg, sum, count, delta, first, last, integral, duration) and `lastChange`; `getHistory` is marked as `history.getHistory`
* (SeaSpotter) Fixed: `getHistory` with a date text as `start` or `end` (e.g. "2026-11-19T08:00") sent `NaN` to VictoriaMetrics; date texts and numeric texts are accepted now, an unparsable one is refused with "is not a valid date"
* (SeaSpotter) Fixed: values are no longer lost when VictoriaMetrics is unreachable or answers with a server error for longer than 10 write intervals; they stay buffered (at most 200000 points) until writing works again. Only data that VictoriaMetrics refuses (HTTP 4xx) is dropped after 10 attempts
* (SeaSpotter) Dev dependencies: `@iobroker/dev-server` is started with `npx` instead of being installed (it pulled in 20+ vulnerable packages with no fix); `minimatch` and `glob` of the dev tooling are pinned to patched versions; `npm audit` reports 0 vulnerabilities
* (SeaSpotter) Added the message `help`: a description of all messages for AI agents, and `common.supportedMessages`

### 0.7.0 (2026-11-16)
* (SeaSpotter) Code review and cleanup: removed unused code, merged duplicated logic (value filters in `lib/filters.ts`, HTTP error handling, datapoint lookups, timer validation), shortened and translated code comments; no functional changes except the two items below
* (SeaSpotter) `getHistory`: supports the `intervalBorders` option of `@iobroker/aggregate`; an aggregate name like `constructor` no longer selects a non-existent PromQL pushdown
* (SeaSpotter) Added unit tests for filters, buffer, HTTP client and `getHistory`, and an integration test that writes a state change to a mock VictoriaMetrics
* (SeaSpotter) Dependency updates (axios 1.21.1, `@iobroker/aggregate` 1.1.0, `@iobroker/testing` 6.3.2, TypeScript 6.0, others); README and German manual updated

### 0.6.1 (2026-11-08)
* (SeaSpotter) Raised the minimum Node.js version to 22.19.0, as required by `@iobroker/plugin-docker` (flagged by the repository checker, W0069)

### 0.6.0 (2026-11-05)
* (SeaSpotter) New: optional self-hosted VictoriaMetrics in Docker, managed by the adapter like in the InfluxDB and SQL adapters (retention period configurable, default `100y`); Admin >= 7.7.2 required (feature request #26)
* (SeaSpotter) Set `common.nogit` in `io-package.json`: the compiled `build/` directory is not committed, so the adapter is installable from npm only (flagged by the repository checker, E5019)

### 0.5.0 (2026-11-04)
* (SeaSpotter) Rewrote the adapter in TypeScript (sources in `src/`, compiled to `build/`); no functional changes

Older changelog entries can be found in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 SeaSpotter <seatowage@gmail.com>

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