---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.vacuula/README.md
title: ioBroker.vacuula
hash: Ge948KEuELJKASIErlLPYRWy7iwhyjjYrWeyI5h9seQ=
---
![Логотип](../../../en/adapterref/iobroker.vacuula/admin/vacuula.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.vacuula.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.vacuula.svg)
![Количество установок](https://iobroker.live/badges/vacuula-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/vacuula-stable.svg)
![Тестирование и выпуск](https://github.com/muffin142/ioBroker.vacuula/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.vacuula.png?downloads=true)

# ioBroker.vacuula

## Адаптер Vacuula для ioBroker

Адаптер подключается к [серверу Vacuula](https://github.com/vacuula/vacuula) через его HTTP API, находит все роботы Neato, зарегистрированные на нём, и предоставляет их статус и элементы управления в виде состояний ioBroker. Требуется работающий и доступный сервер Vacuula; к самим роботам адаптер никогда не обращается напрямую.

### Конфигурация

| Параметр            | Описание                                                                                                                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Протокол**        | `HTTP` или `HTTPS`, в зависимости от того, как открыт ваш сервер Vacuula. При использовании HTTPS сертификат сервера должен быть действительным и доверенным для Node.js - самоподписанные сертификаты не принимаются.                |
| **Адрес сервера**   | Имя хоста, IPv4- или IPv6-адрес сервера Vacuula, при необходимости с портом. Не указывайте протокол или путь. Примеры: `192.168.1.10`, `vacuula.local:8080`, `[fd00::10]:8080`. Адреса IPv6 необходимо заключать в квадратные скобки. |
| **Интервал опроса** | Интервал в секундах (5-3600, по умолчанию 30), с которым запрашиваются список роботов и состояние каждого робота.                                                                                                                     |

### Объекты

`vacuula.0.info.connection` показывает, может ли адаптер подключиться к серверу Vacuula. Оно обновляется при каждом запросе, а не только во время опроса.

Для каждого робота, о котором сообщает сервер, создаётся устройство `vacuula.0.<robotId>`. Название устройства совпадает с именем робота, а его индикатор онлайн в обзоре объектов связан с состоянием `connected` робота. Роботы, которые сервер больше не передаёт, сохраняются, но помечаются как отключённые. Подробное состояние запрашивается только у подключённых роботов.

| Состояние                   | Тип        | Записываемый | Описание                                                                                                                            |
| --------------------------- | ---------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `name`                      | нить       | –            | Имя робота, заданное на сервере                                                                                                     |
| `connected`                 | логический | –            | Робот подключён к серверу Vacuula                                                                                                   |
| `lastUpdate`                | число      | –            | Время последнего успешного обновления состояния робота (`status.*`), мс с начала эпохи                                              |
| `status.modelName`          | нить       | –            | Модель, например `BotVacD7Connected`                                                                                                |
| `status.firmware`           | нить       | –            | Версия прошивки                                                                                                                     |
| `status.state`              | число      | –            | `1` Простой, `2` Уборка, `3` Пауза, `4` Возврат на базу                                                                             |
| `status.action`             | число      | –            | Текущее действие, например `4` Возврат на базу, `9` Восстановление местоположения, `11` Уборка, `13` Получение идентификаторов карт |
| `status.charge`             | число      | –            | Уровень заряда батареи в %                                                                                                          |
| `status.isCharging`         | логический | –            | Робот заряжается                                                                                                                    |
| `status.isDocked`           | логический | –            | Робот находится на базе                                                                                                             |
| `status.dockHasBeenSeen`    | логический | –            | Робот определил местоположение базы                                                                                                 |
| `status.isScheduleEnabled`  | логический | –            | Расписание уборки включено на роботе                                                                                                |
| `status.error`              | нить       | –            | Текущая ошибка, переданная роботом; пусто, если ошибок нет                                                                          |
| `status.alert`              | нить       | –            | Текущее предупреждение, переданное роботом; пусто, если предупреждений нет                                                          |
| `status.category`           | число      | –            | Тип уборки, переданный роботом: `2` Весь дом, `3` Точечная, `4` По карте                                                            |
| `status.mode`               | число      | –            | Режим мощности, переданный роботом: `1` Эко, `2` Нормальный                                                                         |
| `status.navigationMode`     | число      | –            | Режим навигации, переданный роботом: `1` Обычный, `2` Повышенная осторожность, `3` Глубокая                                         |
| `status.spotWidth`          | число      | –            | Ширина зоны точечной уборки, переданная роботом, в см                                                                               |
| `status.spotHeight`         | число      | –            | Высота зоны точечной уборки, переданная роботом, в см                                                                               |
| `parameters.category`       | число      | ✓            | Тип уборки для следующего запуска: `2` Весь дом, `3` Точечная, `4` По карте                                                         |
| `parameters.mode`           | число      | ✓            | `1` Эко, `2` Нормальный                                                                                                             |
| `parameters.navigationMode` | число      | ✓            | `1` Обычный, `2` Повышенная осторожность, `3` Глубокая                                                                              |
| `parameters.spotWidth`      | число      | ✓            | Ширина зоны точечной уборки в см                                                                                                    |
| `parameters.spotHeight`     | число      | ✓            | Высота зоны точечной уборки в см                                                                                                    |
| `parameters.mapId`          | нить       | ✓            | Карта для уборки по карте (`category = 4`), см. `maps.<mapId>.id`                                                                   |
| `parameters.boundaryId`     | нить       | ✓            | Зона для уборки по карте (`category = 4`), см. `maps.<mapId>.zone.<boundaryId>.id`                                                  |
| `commands.start`            | кнопка     | ✓            | Запустить уборку с текущим `parameters.*`                                                                                           |
| `commands.pause`            | кнопка     | ✓            | Приостановить уборку                                                                                                                |
| `commands.resume`           | кнопка     | ✓            | Возобновить приостановленную уборку                                                                                                 |
| `commands.stop`             | кнопка     | ✓            | Остановить уборку                                                                                                                   |
| `commands.findMe`           | кнопка     | ✓            | Заставить робота воспроизвести звук, чтобы найти его                                                                                |

### Карты, линии блокировки и зоны

Для каждого подключённого робота карты загружаются при каждом цикле опроса в `vacuula.0.<robotId>.maps.<mapId>`. Название папки совпадает с именем карты. Для каждой включённой карты также загружаются её границы (границы отключённых карт не обновляются): линии блокировки (`polyline`) попадают в `…maps.<mapId>.blockingline.<boundaryId>`, зоны (`polygon`) - в `…maps.<mapId>.zone.<boundaryId>`; каждый канал назван по имени границы.

В идентификаторах объектов карт и границ каждый символ, кроме `a-z`, `A-Z`, `0-9`, `_` и `-`, заменяется на `-`. Например, карта `2026-11-23T13:43:47Z` сохраняется как `maps.2026-11-23T13-43-47Z`. Исходный идентификатор доступен в состоянии `id`.

Карты и границы, о которых сервер больше не сообщает, **не** удаляются, чтобы сохранить историю и другие пользовательские настройки их состояний. Если такие объекты вам больше не нужны, удалите их вручную в обзоре объектов.

| Состояние                                              | Тип        | Записываемый | Описание                                               |
| ------------------------------------------------------ | ---------- | ------------ | ------------------------------------------------------ |
| `maps.<mapId>.id`                                      | нить       | –            | Идентификатор карты (например, для `parameters.mapId`) |
| `maps.<mapId>.name`                                    | нить       | –            | Название карты                                         |
| `maps.<mapId>.enabled`                                 | логический | –            | Карта включена                                         |
| `maps.<mapId>.<blockingline\|zone>.<boundaryId>.id`    | нить       | –            | Идентификатор границы                                  |
| `maps.<mapId>.<blockingline\|zone>.<boundaryId>.color` | нить       | –            | Цвет границы, например `#ff7a45`                       |
| `maps.<mapId>.blockingline.<boundaryId>.enabled`       | логический | ✓            | Линия блокировки активна                               |
| `maps.<mapId>.zone.<boundaryId>.enabled`               | логический | –            | Зона активна                                           |

Когда вы меняете `enabled` линии блокировки, адаптер заново загружает границы этой карты с сервера, изменяет только эту одну границу и отправляет полный список обратно с помощью `setMapBoundaries`. Все остальные границы остаются без изменений. Если это не удаётся, состояние сбрасывается до значения на сервере.

### Управление роботом

Команды запускаются установкой соответствующего состояния `commands.*` в значение `true` (без ack). Адаптер отправляет команду на сервер, сбрасывает кнопку в значение `false` и сразу обновляет состояние робота. Команды, которые робот не может выполнить в текущей ситуации (например, `resume`, если робот не на паузе), отклоняются сервером и записываются в журнал как ошибка.

Состояния `parameters.*` являются параметрами для `commands.start`. Они устанавливаются только вами, никогда при опросе. Значения, которые сообщает сам робот, отображаются только для чтения в `status.category`, `status.mode`, `status.navigationMode`, `status.spotWidth` и `status.spotHeight` и обновляются при каждом обновлении.

1. Задайте нужные значения, например `parameters.category = 3`, `parameters.mode = 1`, `parameters.spotWidth = 200`, `parameters.spotHeight = 200` для точечной уборки площадью 2 × 2 м в эко-режиме.
2. Набор `commands.start` к `true`.

Каждое записываемое вами значение проверяется сразу. Допустимое значение подтверждается (ack = true) и сохраняется для следующего запуска. Недопустимое значение (например, `parameters.mode = 7`) отклоняется с предупреждением в журнале, и восстанавливается предыдущее значение. Параметр без значения один раз заполняется значением, которое сообщил робот. Команда запуска всегда отправляет `category`, `mode` и `navigationMode`; `spotWidth` и `spotHeight` отправляются только для точечной уборки (`category = 3`). Для уборки по карте (`category = 4`) `mapId` и `boundaryId` отправляются, если они не пустые. Без `boundaryId` убирается вся карта. `boundaryId` требует `mapId`.

Пример (адаптер JavaScript):

```js
const robot = 'vacuula.0.OPS36118-f045da63f5f4';
await setStateAsync(`${robot}.parameters.category`, 2); // House
await setStateAsync(`${robot}.parameters.mode`, 2);     // Normal
await setStateAsync(`${robot}.commands.start`, true);
```

### Поиск неисправностей

Проблемы с подключением и неудачные команды записываются в журнал ioBroker. Постоянная ошибка записывается в журнал один раз как ошибка, а затем только на уровне debug, пока она не будет устранена, чтобы журнал не заполнялся при каждом цикле опроса. Установите уровень журналирования экземпляра в `debug`, чтобы видеть каждый запрос, отправляемый на сервер Vacuula.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.1.0 (2026-11-30)
* (muffin142) maps with their blocking lines and zones are loaded; blocking lines can be enabled/disabled
* (muffin142) map cleaning of a single zone via `parameters.mapId` / `parameters.boundaryId`

### 0.0.2 (2026-11-05)
* (muffin142) enabled automated releases

### 0.0.1 (2026-11-05)
* (muffin142) initial release

## License
MIT License

Copyright (c) 2026 muffin142 <muffin142@outlook.com>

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