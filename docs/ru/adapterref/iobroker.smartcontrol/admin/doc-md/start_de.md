---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md
title: без названия
hash: EIYr+BKnceHlzAv0yj0Z28mxAQS1PBgU77IHyBgFxmw=
---
## Über diesen Adapter

В домашней автоматизации существуют **триггеры**, например:

- датчик движения в коридоре
- настенный выключатель
- время (через 30 минут после заката, пн-пт в 7:00)

Часто дополнительно требуется, чтобы выполнялись (или не выполнялись) **условия**: никого нет дома, праздничный день, освещенность выше 100 люкс.

Если срабатывает триггер и условия выполнены, переключаются **целевые устройства**. После срабатывания датчика движения запускается таймер: если движение больше не фиксируется, целевые устройства выключаются через заданное количество секунд.

Smart Control объединяет все это по принципу, похожему на IFTTT, поэтому для автоматизации требуется меньше JavaScript/Blockly.

## Порядок вкладок

Вверху находится **Проверка конфигурации**, которую нужно выполнить перед сохранением. Сохранение заблокировано, пока проверка не пройдена успешно (зеленый статус). Экземпляр адаптера должен быть запущен.

| Рейтер                       | Что делать                                                                                                                                               |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Целевые устройства**    | Освещение, радио и т. д. Отдельные устройства, при необходимости перечисления (enum) и URL. [Перечисления](https://www.iobroker.com/docs/admin/enums.md) |
| **2. Условия**               | _Необязательно:_ например, никого нет дома, праздничный день.                                                                                            |
| **3. Триггеры**              | Датчики движения, настенные выключатели, время (Cron/астрономическое время).                                                                             |
| **4. Зоны**                  | Объединение всех элементов: триггер + цели + временной интервал.                                                                                         |
| **Дополнительные параметры** | Настройки адаптера.                                                                                                                                      |

Дополнительная информация находится в блоках **Справка** на каждой вкладке (раскройте их).

Имена с **точками** (`Flur.Wandschalter`) отображаются в списках зон как группа **Коридор**. При копировании строки к имени добавляется `_1` или `_Copy`, чтобы имя оставалось уникальным.

**SC-Userstate** (Другие триггеры): укажите только **краткое имя**. Адаптер создаст `smartcontrol.x.userstates.<Kurzname>` после сохранения.

## Объекты данных адаптера

### smartcontrol.x.info.astroTimes

Актуальное астрономическое время для географических координат из системных настроек ioBroker.

![Астрономическое время](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-astro.png)

### smartcontrol.x.info.log.zoneActivations.json

JSON-журнал успешно сработавших зон (самая новая запись вверху). Количество записей задается в разделе **Дополнительные параметры → Логирование**.

### smartcontrol.x.options

Здесь можно включать и выключать строки таблицы через объект данных `active`, а для датчиков движения также через `duration` и `briThreshold`.

![Параметры датчиков движения](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-options-motion.png)

Изменение перезапускает экземпляр, чтобы новые настройки вступили в силу.

### smartcontrol.x.targetDevices

Для каждого целевого устройства в **1. Целевые устройства** адаптер создает зеркальные объекты данных. Изменение здесь меняет реальный целевой объект данных и наоборот.

![Zielgeräte](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-target-devices.png)

### smartcontrol.x.Test

Только для пробного использования, отдельной функции не имеет. После первой установки в нем заданы примерные строки. Например, установите `smartcontrol.0.Test.trigger.Bathroom_motion` в значение `true` и проверьте в журнале, реагирует ли зона из **4. Зоны**. Для отладки установите уровень логирования экземпляра на `debug`.

![Тестовые объекты данных](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-test.png)

## Вопросы / ошибки

По вопросам использования: [форум ioBroker, раздел Smart Control](https://forum.iobroker.net/topic/36728/).

Ошибки: сначала посмотрите журнал. Если это ошибка адаптера, создайте задачу на [GitHub Issues](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues) и приложите шаги воспроизведения, отладочный журнал (используйте «Download Log», а не сокращенный просмотр) и скриншоты. Конфигурация экземпляра находится в `system.adapter.smartcontrol.x` (поле `native`).