---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md
title: без названия
hash: mLYcZKGjFQh/mxpGp2jN+R5SPqqkSE3xvOBsDGssxZg=
---
## Об этом адаптере

В домашней автоматизации есть **триггеры**, например:

- датчик движения в коридоре
- настенный выключатель
- время суток (через 30 минут после заката, пн-пт в 07:00)

Часто к триггерам добавляются дополнительные **условия**, которые должны (или не должны) выполняться: никого нет дома, праздничный день, освещенность выше 100 люкс.

Когда срабатывает триггер и условия совпадают, переключаются **целевые устройства**. После движения запускается таймер: если движения больше нет, цели выключаются через заданное количество секунд.

Smart Control объединяет все это по принципу IFTTT, поэтому для настройки требуется меньше JavaScript/Blockly.

## Порядок вкладок

Перед сохранением нажмите **Check configuration** вверху. Кнопка сохранения остается заблокированной, пока проверка не пройдена успешно. Экземпляр адаптера должен быть запущен.

| Вкладка                      | Что делать                                                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Целевые устройства**    | Освещение, радио и т. д. Отдельные устройства, при необходимости перечисления и URL. [Перечисления](https://www.iobroker.com/docs/admin/enums.md) |
| **2. Условия**               | _Необязательно:_ например, никого нет дома, праздничный день.                                                                                     |
| **3. Триггеры**              | Датчики движения, настенные выключатели, время (cron/астрономическое).                                                                            |
| **4. Зоны**                  | Объедините всё: триггеры, цели и временные интервалы.                                                                                             |
| **Дополнительные параметры** | Настройки адаптера.                                                                                                                               |

Подробнее см. в блоках **Help** на каждой вкладке (раскройте их).

Имена с **точками** (`Hallway.WallSwitch`) отображаются как группа **Hallway** в списках зон. При клонировании строки к имени добавляется `_1` или `_Copy`, чтобы имя оставалось уникальным.

**SC user state** (Other triggers): введите только **короткое имя**. После сохранения адаптер создаст `smartcontrol.x.userstates.<shortname>`.

## Состояния адаптера

### smartcontrol.x.info.astroTimes

Текущее астрономическое время для географических координат из системных настроек ioBroker.

![Астрономическое время](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-astro.png)

### smartcontrol.x.info.log.zoneActivations.json

JSON-журнал успешно сработавших зон (новые записи сверху). Количество записей задается в разделе **Дополнительные параметры → Logging**.

### smartcontrol.x.options

Строки таблицы переключений меняются через `active`, а для датчиков движения - через `duration` и `briThreshold`.

![Параметры движения](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-options-motion.png)

Изменение этих параметров перезапускает экземпляр.

### smartcontrol.x.targetDevices

Для каждой строки в **1. Целевые устройства** адаптер добавляет зеркальные состояния. Изменение одного из них меняет и реальную цель, и наоборот.

![Целевые устройства](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-target-devices.png)

### smartcontrol.x.Test

Предназначено только для пробного использования адаптера. После первой установки в примерах строк используются эти состояния. Установите, например, `smartcontrol.0.Test.trigger.Bathroom_motion` в `true` и проверьте журнал и **4. Зоны**. Для отладки установите уровень логирования экземпляра на `debug`.

![Тестовые состояния](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-test.png)

## Вопросы и ошибки

Использование: [форум ioBroker, раздел Smart Control](https://forum.iobroker.net/topic/36728/).

Ошибки: сначала проверьте журнал. Если это ошибка адаптера: [GitHub Issues](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues) - опишите шаги, приложите отладочный журнал (используйте Download log, а не усеченный просмотр) и скриншоты. Конфигурация экземпляра находится в `system.adapter.smartcontrol.x` (`native`).