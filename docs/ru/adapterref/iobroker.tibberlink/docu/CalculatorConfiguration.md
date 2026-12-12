---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md
title: Настройка калькулятора
hash: 2jrCTk6MIoPzOH8lWGNyHEkCFNu0fWhNrqA+x8KKXX0=
---
Конфигурация калькулятора
_Часть [Документация ioBroker.tibberlink](/#/adapters/tibberlink)._

Калькулятор добавляет автоматизацию на основе цен поверх подключения Tibber. Каждый канал привязан к одному дому и может переключать одно или два выходных состояния на основе текущих и предстоящих цен (за сегодня и, после публикации, за завтра).

- Каналы включаются и выключаются с помощью состояния `Active`. Другие входные данные, такие как `TriggerPrice` или `AmountHours`, также могут записываться извне адаптера.
- Состояния каналов располагаются рядом с состояниями узлов и называются по номеру канала. Имя, введённое на экране администрирования, отображается там же, чтобы помочь определить канал.

<img src="calculatorStates.png" width="938" alt="Состояния калькулятора">

- Выберите тип в настройках. Доступные типы: **best cost**, **best single hours**, **best hours block**, **best percentage**, **smart battery buffer**, а также вариант с ограниченным временным интервалом (LTF) для каждого из них.
- Выберите выходные состояния на вкладке настроек, например `0_userdata.0.example_state`. Если ничего не выбрано, адаптер создаст внутреннее состояние в папке канала.
- Значения, записываемые в выход, задаются в "value YES" и "value NO" (логическое, числовое или текстовое). Калькулятор пересчитывается на каждом 15-минутном ценовом интервале. Выход записывается только тогда, когда его значение изменилось или последняя команда не была подтверждена устройством. Если устройству команда нужна при каждом запуске (поддержание активности, keep-alive), включите **Resend outputs on every run** в настройках калькулятора.

## Выходные данные
- **Лучшая цена:** использует `TriggerPrice`. Записывает YES в каждый 15-минутный слот, стоимость энергии Tibber в котором в данный момент ниже этой цены.
- **Лучшие отдельные часы:** записывает ДА в самые дешевые слоты. Продолжительность задаётся в `AmountHours` (часы, разрешение 0.25 = 15 минут).

Опционально включите параметр **Include price ties at the boundary** в настройках канала: после выбора слотов `AmountHours` все следующие слоты с той же ценой, что и последний выбранный (граничный) слот, также включаются. Так охватывается весь ценовой «плато» - например, все четверти часа с нулевой ценой - вместо того чтобы обрывать выборку на настроенном количестве. Параметр по умолчанию отключен, поэтому существующие каналы сохраняют прежнее поведение `AmountHours`.

- **Блок лучших часов:** Записывает ДА в течение самого дешёвого непрерывного блока, длина которого задаётся в `AmountHours`. Средняя общая стоимость этого блока записывается в `AverageTotalCost`. Начало и конец записываются в `BlockStartFullHour` / `BlockEndFullHour` (метки часов, например `"14"` или `"-"`), а также в `BlockStart` / `BlockEnd` (дата и время).
- **Лучший процент:** Записывает YES в самый дешевый слот и в любой другой слот, цена которого находится в пределах диапазона, заданного в `Percentage`.
- **Умный буфер батареи:**
- `EfficiencyLoss` - это потери при циклическом преобразовании энергии в аккумуляторе в виде значения от 0 до 1 (не в процентах). `0.25` означает 25% потерь. Значения вне диапазона 0…1 обрезаются до ближайшей границы, и в журнал записывается предупреждение.
- `AmountHours` - это <b>верхняя граница</b> времени зарядки, округлённая до четвертей часа, а не гарантированное количество часов. Выбираются только те слоты, которые достаточно дешевы по сравнению с дорогими слотами с учётом `EfficiencyLoss`.
- Дешёвые слоты: зарядка ВКЛ (значение ДА), подача в дом ВЫКЛ (значение 2 НЕТ).
- Дорогие слоты выше динамического порога: зарядка ВЫКЛ (значение NO), подача ВКЛ (значение 2 YES).
- Все остальные слоты: оба выхода ВЫКЛЮЧЕНЫ.
- **Типы LTF** (`… LTF`, включая **smart battery buffer LTF**): Та же логика, что и у соответствующего стандартного типа, но работает только внутри окна, заданного параметрами `StartTime` и `StopTime`. После `StopTime` канал деактивируется автоматически. Окно может охватывать два календарных дня; цены Tibber доступны максимум примерно на 48 часов. Оба параметра требуют даты и времени в формате ISO-8601 с указанием смещения часового пояса, например `2024-12-24T18:00:00.000+01:00`. `RepeatDays` (по умолчанию 0) повторяет окно: если указано положительное целое число, то после достижения `StopTime` значения `StartTime` и `StopTime` сдвигаются на указанное количество дней. Для ежедневного повтора используйте `1`.

## Hints
### Инверсное использование
Чтобы получить пиковые часы вместо дешевых, инвертируйте значения YES/NO (а для лучших отдельных часов - количество часов):

<img src="calculatorStatesInverse.png" width="938" alt="Инверсия состояний калькулятора">

Перестановка значений true ↔ false даёт true при низкой стоимости на первом канале и true при высокой стоимости на втором (названия приведены для примера). Для пиковых одиночных часов также измените количество часов: 5 дешёвых часов становятся `24 - 5 = 19`, поэтому вы получите true в течение 5 пиковых часов.

### Область применения LTF-времени
Расчёт использует «сегодня» и «завтра», как только цены на завтра опубликованы (обычно около 13:00, при первом запросе сразу после 13:01). Затем окно составляет до 48 часов, часто около 35 часов сразу после обновления. Результаты могут измениться в этот момент, когда придут цены на завтра. Чтобы наблюдать это на «стандартном» канале, вы можете использовать LTF, охватывающий несколько лет (особенно полезно для «лучших отдельных часов LTF»).