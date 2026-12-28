---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/datapoints.md":{"title":{"en":"Data points"},"content":"en/adapterref/iobroker.faikout/docs/en/datapoints.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.faikout/docs/en/datapoints.md
title: Точки данных
hash: GMJkX8XuAZLKncEbzmGAngv+Ez5A0uQ9oI9zMmEtmHw=
---
# Точки данных

Все точки данных, которые может создать адаптер. `<device>` - это имя модуля (так, как оно отображается у брокера), `<unit>` - идентификатор наружного блока из вкладки «Multi split». Доступ: R = только чтение, RW = запись. Точка данных появляется только тогда, когда выполнено условие из «Present when»; для значений, которые модуль не передаёт, ничего не создаётся. Этот список генерируется из определений объектов адаптера (`node werkzeuge/datenpunkte.js`) и проверяется тестом.

## Пример

Present when: всегда

| Точка данных                   | Значение                                                | Тип        | Единица | Доступ |
| ------------------------------ | ------------------------------------------------------- | ---------- | ------- | ------ |
| `info.connection`              | Подключён хотя бы один модуль faikout                   | логический |         | Р      |
| `info.setupHint`               | Подсказка по настройке (пусто = модули передают данные) | нить       |         | Р      |
| `surplus.enabled`              | Избыток солнечной энергии: включено для всех устройств  | логический |         | RW     |
| `info.outdoorUnitsObservation` | Наблюдение для предложения multi split (JSON)           | нить       |         | Р      |

## Работа (`control`)

Present when: модуль передаёт это значение хотя бы один раз. Какие значения есть у блока, зависит от модели и настроек модуля (переключатели «no…»). Числовые двойники (`…Num`) существуют вместе со своей текстовой точкой данных.

| Точка данных                    | Значение                     | Тип        | Единица | Доступ |
| ------------------------------- | ---------------------------- | ---------- | ------- | ------ |
| `<device>.control.power`        | Власть                       | логический |         | RW     |
| `<device>.control.mode`         | Режим работы                 | нить       |         | RW     |
| `<device>.control.selectedMode` | Выбранный режим работы       | нить       |         | RW     |
| `<device>.control.target`       | Целевая температура          | число      | °С      | RW     |
| `<device>.control.fan`          | скорость вентилятора         | нить       |         | RW     |
| `<device>.control.swing`        | Качание                      | нить       |         | RW     |
| `<device>.control.swingv`       | Качание по вертикали         | логический |         | RW     |
| `<device>.control.swingh`       | Качание по горизонтали       | логический |         | RW     |
| `<device>.control.preset`       | Предустановка                | нить       |         | RW     |
| `<device>.control.demand`       | Управление по потреблению    | число      | %       | RW     |
| `<device>.control.econo`        | Эконом-режим                 | логический |         | RW     |
| `<device>.control.powerful`     | Powerful                     | логический |         | RW     |
| `<device>.control.comfort`      | Комфорт-режим                | логический |         | RW     |
| `<device>.control.streamer`     | Streamer                     | логический |         | RW     |
| `<device>.control.sensor`       | Режим датчика                | логический |         | RW     |
| `<device>.control.led`          | ВЕЛ                          | логический |         | RW     |
| `<device>.control.quiet`        | Тихий наружный блок          | логический |         | RW     |
| `<device>.control.humidify`     | Увлажнение                   | нить       |         | RW     |
| `<device>.control.modeNum`      | Режим работы (число)         | число      |         | RW     |
| `<device>.control.fanNum`       | Скорость вентилятора (число) | число      |         | RW     |
| `<device>.control.swingNum`     | Качание (число)              | число      |         | RW     |
| `<device>.control.presetNum`    | Предустановка (число)        | число      |         | RW     |

## Измеренные значения (`status`)

Присутствует, если модуль сообщает это значение хотя бы один раз. `comp` и `fanfreq` по умолчанию указаны в Гц, а при настройках модуля `ha.comprpm` / `ha.fanrpm` - в об/мин; единица измерения объекта соответствует этому. Новые версии прошивки сообщают `compfreq` вместо `comp`; в этом случае адаптер поддерживает `comp` в актуальном состоянии на основе этого значения (в Гц на новых устройствах).

| Точка данных                  | Значение                                                         | Тип        | Единица | Доступ |
| ----------------------------- | ---------------------------------------------------------------- | ---------- | ------- | ------ |
| `<device>.status.temp`        | Температура в помещении (внешний датчик, если есть)              | число      | °С      | Р      |
| `<device>.status.achome`      | Температура в помещении (собственный датчик блока)               | число      | °С      | Р      |
| `<device>.status.inlet`       | Температура на входе                                             | число      | °С      | Р      |
| `<device>.status.outside`     | Температура наружного воздуха                                    | число      | °С      | Р      |
| `<device>.status.liquid`      | Температура хладагента                                           | число      | °С      | Р      |
| `<device>.status.env`         | Внешняя опорная температура                                      | число      | °С      | Р      |
| `<device>.status.hum`         | Влажность воздуха в помещении                                    | число      | %       | Р      |
| `<device>.status.actarget`    | Установка блока                                                  | число      | °С      | Р      |
| `<device>.status.comp`        | Скорость компрессора                                             | число      | Гц      | Р      |
| `<device>.status.compfreq`    | Скорость компрессора (как сообщено)                              | число      | Гц      | Р      |
| `<device>.status.fanfreq`     | скорость вентилятора                                             | число      | Гц      | Р      |
| `<device>.status.fanrpm`      | скорость вентилятора                                             | число      | об/мин  | Р      |
| `<device>.status.anglev`      | Угол жалюзи                                                      | число      | °       | Р      |
| `<device>.status.consumption` | Потребляемая мощность                                            | число      | В       | Р      |
| `<device>.status.energy`      | Накопленная энергия наружного блока (счётчик модуля)             | число      | кВтч    | Р      |
| `<device>.status.energyheat`  | Накопленная энергия на обогрев                                   | число      | кВтч    | Р      |
| `<device>.status.energycool`  | Накопленная энергия на охлаждение                                | число      | кВтч    | Р      |
| `<device>.status.heat`        | Обогрев                                                          | логический |         | Р      |
| `<device>.status.slave`       | Управляется другим блоком                                        | логический |         | Р      |
| `<device>.status.antifreeze`  | Защита от замерзания активна                                     | логический |         | Р      |
| `<device>.status.flap`        | Заслонка                                                         | логический |         | Р      |
| `<device>.status.control`     | Автоматическое управление                                        | логический |         | Р      |
| `<device>.status.model`       | Модель                                                           | нить       |         | Р      |
| `<device>.status.protocol`    | Протокол                                                         | нить       |         | Р      |
| `<device>.status.action`      | Текущее действие                                                 | нить       |         | Р      |
| `<device>.status.loopback`    | Режим тестирования петли (loopback)                              | логический |         | Р      |
| `<device>.status.bletemp`     | Температура BLE-датчика                                          | число      | °С      | Р      |
| `<device>.status.blehum`      | Влажность BLE-датчика                                            | число      | %       | Р      |
| `<device>.status.blebat`      | Батарея BLE-датчика                                              | число      | %       | Р      |
| `<device>.status.autoe`       | Автоматизация faikout (по времени и переключение по температуре) | логический |         | RW     |
| `<device>.status.autop`       | Автоматизация: переключение по температуре                       | логический |         | Р      |
| `<device>.status.autor`       | Автоматизация: допуск вокруг цели (0 = модуль не управляет)      | число      | °С      | Р      |
| `<device>.status.autot`       | Автоматизация: целевая температура                               | число      | °С      | Р      |
| `<device>.status.auto0`       | Автоматизация: время выключения (ЧЧММ)                           | нить       |         | Р      |
| `<device>.status.auto1`       | Автоматизация: время включения (ЧЧММ)                            | нить       |         | Р      |
| `<device>.status.reason`      | Причина отключения или перезапуска                               | нить       |         | Р      |

## Модуль (`info`)

Present when: модуль передаёт это значение хотя бы один раз. `unreachable` и `acUnreachable` появляются, как только появляется `up` или `online`.

| Точка данных                  | Значение                                    | Тип        | Единица | Доступ |
| ----------------------------- | ------------------------------------------- | ---------- | ------- | ------ |
| `<device>.info.online`        | Кондиционер в сети                          | логический |         | Р      |
| `<device>.info.acUnreachable` | Модуль или кондиционер недоступны           | логический |         | Р      |
| `<device>.info.ipv4`          | IP-адрес                                    | нить       |         | Р      |
| `<device>.info.rssi`          | Уровень сигнала WiFi                        | число      | дБм     | Р      |
| `<device>.info.ssid`          | Сеть WiFi                                   | нить       |         | Р      |
| `<device>.info.bssid`         | BSSID WiFi                                  | нить       |         | Р      |
| `<device>.info.chan`          | Канал WiFi                                  | число      |         | Р      |
| `<device>.info.uptime`        | Время безотказной работы                    | число      | с       | Р      |
| `<device>.info.mqttUp`        | Время работы MQTT                           | число      | с       | Р      |
| `<device>.info.version`       | Версия прошивки                             | нить       |         | Р      |
| `<device>.info.build`         | Сборка прошивки                             | нить       |         | Р      |
| `<device>.info.buildSuffix`   | Вариант аппаратного обеспечения             | нить       |         | Р      |
| `<device>.info.app`           | Приложение                                  | нить       |         | Р      |
| `<device>.info.id`            | Идентификатор устройства                    | нить       |         | Р      |
| `<device>.info.mem`           | Свободная память                            | число      | Б       | Р      |
| `<device>.info.spi`           | Свободная память SPI RAM                    | число      | Б       | Р      |
| `<device>.info.flash`         | Размер флеш-памяти                          | число      | Б       | Р      |
| `<device>.info.rst`           | Причина сброса                              | число      |         | Р      |
| `<device>.info.dma`           | Свободная память DMA                        | число      | Б       | Р      |
| `<device>.info.restart`       | Перезапуск через                            | число      | с       | Р      |
| `<device>.info.ipv6`          | IPv6-адрес                                  | нить       |         | Р      |
| `<device>.info.secureboot`    | Secure boot                                 | логический |         | Р      |
| `<device>.info.nvsecryption`  | Память настроек зашифрована                 | логический |         | Р      |
| `<device>.info.up`            | Модуль в сети                               | логический |         | Р      |
| `<device>.info.unreachable`   | Модуль недоступен                           | логический |         | Р      |
| `<device>.info.ts`            | Последнее сообщение                         | нить       |         | Р      |
| `<device>.info.failedSet`     | Последняя настройка отклонена кондиционером | нить       |         | Р      |
| `<device>.info.demandCapable` | Управление по потреблению поддерживается    | нить       |         | Р      |

## Потребление (`consumption`)

Present when: модуль передаёт соответствующий счётчик энергии (`energy`, `energyheat`, `energycool`).

| Точка данных                               | Значение                                                   | Тип   | Единица | Доступ |
| ------------------------------------------ | ---------------------------------------------------------- | ----- | ------- | ------ |
| `<device>.consumption.total.currentHour`   | Наружный блок (счётчик модуля): текущий час                | число | кВтч    | Р      |
| `<device>.consumption.total.lastHour`      | Наружный блок (счётчик модуля): последний полный час       | число | кВтч    | Р      |
| `<device>.consumption.total.today`         | Наружный блок (счётчик модуля): сегодня                    | число | кВтч    | Р      |
| `<device>.consumption.total.yesterday`     | Наружный блок (счётчик модуля): вчера                      | число | кВтч    | Р      |
| `<device>.consumption.total.thisMonth`     | Наружный блок (счётчик модуля): этот месяц                 | число | кВтч    | Р      |
| `<device>.consumption.total.lastMonth`     | Наружный блок (счётчик модуля): прошлый месяц              | число | кВтч    | Р      |
| `<device>.consumption.total.hoursJson`     | Наружный блок (счётчик модуля): последние 48 часов (JSON)  | нить  |         | Р      |
| `<device>.consumption.total.daysJson`      | Наружный блок (счётчик модуля): последние 62 дня (JSON)    | нить  |         | Р      |
| `<device>.consumption.total.monthsJson`    | Наружный блок (счётчик модуля): последние 24 месяца (JSON) | нить  |         | Р      |
| `<device>.consumption.heating.currentHour` | Обогрев: текущий час                                       | число | кВтч    | Р      |
| `<device>.consumption.heating.lastHour`    | Обогрев: последний полный час                              | число | кВтч    | Р      |
| `<device>.consumption.heating.today`       | Обогрев: сегодня                                           | число | кВтч    | Р      |
| `<device>.consumption.heating.yesterday`   | Обогрев: вчера                                             | число | кВтч    | Р      |
| `<device>.consumption.heating.thisMonth`   | Обогрев: этот месяц                                        | число | кВтч    | Р      |
| `<device>.consumption.heating.lastMonth`   | Обогрев: прошлый месяц                                     | число | кВтч    | Р      |
| `<device>.consumption.heating.hoursJson`   | Обогрев: последние 48 часов (JSON)                         | нить  |         | Р      |
| `<device>.consumption.heating.daysJson`    | Обогрев: последние 62 дня (JSON)                           | нить  |         | Р      |
| `<device>.consumption.heating.monthsJson`  | Обогрев: последние 24 месяца (JSON)                        | нить  |         | Р      |
| `<device>.consumption.cooling.currentHour` | Охлаждение: текущий час                                    | число | кВтч    | Р      |
| `<device>.consumption.cooling.lastHour`    | Охлаждение: последний полный час                           | число | кВтч    | Р      |
| `<device>.consumption.cooling.today`       | Охлаждение: сегодня                                        | число | кВтч    | Р      |
| `<device>.consumption.cooling.yesterday`   | Охлаждение: вчера                                          | число | кВтч    | Р      |
| `<device>.consumption.cooling.thisMonth`   | Охлаждение: этот месяц                                     | число | кВтч    | Р      |
| `<device>.consumption.cooling.lastMonth`   | Охлаждение: прошлый месяц                                  | число | кВтч    | Р      |
| `<device>.consumption.cooling.hoursJson`   | Охлаждение: последние 48 часов (JSON)                      | нить  |         | Р      |
| `<device>.consumption.cooling.daysJson`    | Охлаждение: последние 62 дня (JSON)                        | нить  |         | Р      |
| `<device>.consumption.cooling.monthsJson`  | Охлаждение: последние 24 месяца (JSON)                     | нить  |         | Р      |

## Эффективность (`efficiency`)

Present when: модуль передаёт значения, необходимые для оценки (`liquid`, температура в помещении, вентилятор). Если их нет, существуют только `quality` и `missing`. Для `heatPrice` нужна цена электроэнергии в настройках.

| Точка данных                            | Значение                                                       | Тип        | Единица | Доступ |
| --------------------------------------- | -------------------------------------------------------------- | ---------- | ------- | ------ |
| `<device>.efficiency.heatOutput`        | Тепловая мощность (оценка)                                     | число      | кВт     | Р      |
| `<device>.efficiency.coolingOutput`     | Холодильная мощность (оценка)                                  | число      | кВт     | Р      |
| `<device>.efficiency.cop`               | COP/EER сейчас (сглаженное)                                    | число      |         | Р      |
| `<device>.efficiency.airflow`           | Воздушный поток                                                | число      | м³/ч    | Р      |
| `<device>.efficiency.outletTemperature` | Температура выходящего воздуха (оценка)                        | число      | °С      | Р      |
| `<device>.efficiency.defrosting`        | Разморозка                                                     | логический |         | Р      |
| `<device>.efficiency.state`             | Что делает блок                                                | нить       |         | Р      |
| `<device>.efficiency.quality`           | Качество значений                                              | нить       |         | Р      |
| `<device>.efficiency.uncertainty`       | Погрешность мощности                                           | число      | %       | Р      |
| `<device>.efficiency.missing`           | Отсутствующие значения блока                                   | нить       |         | Р      |
| `<device>.efficiency.sharedOutdoorUnit` | Общий наружный блок (multi split)                              | логический |         | Р      |
| `<device>.efficiency.copToday`          | COP сегодня                                                    | число      |         | Р      |
| `<device>.efficiency.copYesterday`      | COP вчера                                                      | число      |         | Р      |
| `<device>.efficiency.copThisMonth`      | COP за этот месяц                                              | число      |         | Р      |
| `<device>.efficiency.copLastMonth`      | COP за прошлый месяц                                           | число      |         | Р      |
| `<device>.efficiency.eerToday`          | EER сегодня                                                    | число      |         | Р      |
| `<device>.efficiency.eerYesterday`      | EER вчера                                                      | число      |         | Р      |
| `<device>.efficiency.eerThisMonth`      | EER за этот месяц                                              | число      |         | Р      |
| `<device>.efficiency.eerLastMonth`      | EER за прошлый месяц                                           | число      |         | Р      |
| `<device>.efficiency.hoursJson`         | Тепло, охлаждение и электроэнергия, последние 48 часов (JSON)  | нить       |         | Р      |
| `<device>.efficiency.daysJson`          | Тепло, охлаждение и электроэнергия, последние 62 дня (JSON)    | нить       |         | Р      |
| `<device>.efficiency.monthsJson`        | Тепло, охлаждение и электроэнергия, последние 24 месяца (JSON) | нить       |         | Р      |
| `<device>.efficiency.heat.today`        | Тепло: сегодня                                                 | число      | кВтч    | Р      |
| `<device>.efficiency.heat.yesterday`    | Тепло: вчера                                                   | число      | кВтч    | Р      |
| `<device>.efficiency.heat.thisMonth`    | Тепло: этот месяц                                              | число      | кВтч    | Р      |
| `<device>.efficiency.heat.lastMonth`    | Тепло: прошлый месяц                                           | число      | кВтч    | Р      |
| `<device>.efficiency.cold.today`        | Энергия охлаждения: сегодня                                    | число      | кВтч    | Р      |
| `<device>.efficiency.cold.yesterday`    | Энергия охлаждения: вчера                                      | число      | кВтч    | Р      |
| `<device>.efficiency.cold.thisMonth`    | Энергия охлаждения: этот месяц                                 | число      | кВтч    | Р      |
| `<device>.efficiency.cold.lastMonth`    | Энергия охлаждения: прошлый месяц                              | число      | кВтч    | Р      |
| `<device>.efficiency.heatPrice`         | Стоимость кВт·ч тепла сегодня                                  | число      | €/кВт·ч | Р      |

## Журнал разморозки (`defrost`)

Present when: модуль передаёт измеренные значения. Для внутренних блоков, привязанных к наружному блоку (вкладка «Multi split»), точки данных находятся под `outdoorUnits.<unit>.defrost`, по одной на каждый наружный блок.

| Точка данных                              | Значение                                          | Тип        | Единица | Доступ |
| ----------------------------------------- | ------------------------------------------------- | ---------- | ------- | ------ |
| `<device>.defrost.active`                 | Идёт разморозка                                   | логический |         | Р      |
| `<device>.defrost.lastStart`              | Последняя разморозка: начало                      | число      |         | Р      |
| `<device>.defrost.lastDuration`           | Последняя разморозка: длительность                | число      | мин     | Р      |
| `<device>.defrost.lastOutsideTemperature` | Последняя разморозка: наружная температура        | число      | °С      | Р      |
| `<device>.defrost.lastInterval`           | Последняя разморозка: время обогрева с предыдущей | число      | мин     | Р      |
| `<device>.defrost.lastEnergy`             | Последняя разморозка: электроэнергия              | число      | кВтч    | Р      |
| `<device>.defrost.countToday`             | Циклы разморозки сегодня                          | число      |         | Р      |
| `<device>.defrost.countYesterday`         | Циклы разморозки вчера                            | число      |         | Р      |
| `<device>.defrost.durationToday`          | Время разморозки сегодня                          | число      | мин     | Р      |
| `<device>.defrost.durationYesterday`      | Время разморозки вчера                            | число      | мин     | Р      |
| `<device>.defrost.source`                 | Определение разморозки (прошивка или оценка)      | нить       |         | Р      |
| `<device>.defrost.listJson`               | Последние циклы разморозки (JSON)                 | нить       |         | Р      |

## Защита от холода и перегрева (`guard`)

Present when: защита включена (вкладка «Guards») и для этого кондиционера существует строка с защитой от холода или перегрева.

| Точка данных                 | Значение                            | Тип        | Единица | Доступ |
| ---------------------------- | ----------------------------------- | ---------- | ------- | ------ |
| `<device>.guard.cold`        | В помещении слишком холодно         | логический |         | Р      |
| `<device>.guard.heat`        | В помещении слишком жарко           | логический |         | Р      |
| `<device>.guard.state`       | Состояние защиты                    | нить       |         | Р      |
| `<device>.guard.message`     | Последнее сообщение защиты          | нить       |         | Р      |
| `<device>.guard.lastTrigger` | Защита последний раз сработала      | число      |         | Р      |
| `<device>.guard.temperature` | Температура, контролируемая защитой | число      | °С      | Р      |

## Климат-контроль (`regulation`)

Присутствует, когда: модуль хотя бы один раз передал данные (создаётся для каждого устройства; сам элемент управления остаётся выключенным, пока его не включат).

| Точка данных                                     | Значение                                                                                            | Тип        | Единица | Доступ |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------- | ---------- | ------- | ------ |
| `<device>.regulation.demand.active`              | Управление нагрузкой активно                                                                        | логический |         | RW     |
| `<device>.regulation.demand.capableReason`       | Возможность управления нагрузкой: причина                                                           | нить       |         | Р      |
| `<device>.regulation.demand.commandsPerHour`     | Команды за последний час                                                                            | число      |         | Р      |
| `<device>.regulation.demand.curveJson`           | Кривая и ограничения этого устройства                                                               | нить       |         | Р      |
| `<device>.regulation.demand.dryRun`              | Действует пробный режим (только расчёт, никогда не отправляется) - задаётся в настройках экземпляра | логический |         | Р      |
| `<device>.regulation.demand.outsideMean`         | Наружная температура (среднее за 30 мин)                                                            | число      | °С      | Р      |
| `<device>.regulation.demand.rawValue`            | Исходное значение до ограничений                                                                    | число      | %       | Р      |
| `<device>.regulation.demand.reason`              | Ограничение нагрузки: причина                                                                       | нить       |         | Р      |
| `<device>.regulation.demand.setpoint`            | Рассчитанная нагрузка                                                                               | число      | %       | Р      |
| `<device>.regulation.demand.state`               | Ограничение нагрузки: состояние                                                                     | нить       |         | Р      |
| `<device>.regulation.demand.stateJson`           | Внутреннее состояние (сохраняется при перезапуске)                                                  | нить       |         | Р      |
| `<device>.regulation.demand.strategy`            | Стратегия                                                                                           | нить       |         | Р      |
| `<device>.regulation.demand.wouldSend`           | Последняя команда (или та, что была бы отправлена в пробном режиме)                                 | нить       |         | Р      |
| `<device>.regulation.historyJson`                | Ограничение нагрузки за последние 24 часа                                                           | нить       |         | Р      |
| `<device>.regulation.humidity.active`            | Контроль влажности активен                                                                          | логический |         | RW     |
| `<device>.regulation.humidity.dewPoint`          | Точка росы                                                                                          | число      | °С      | Р      |
| `<device>.regulation.humidity.intervention`      | Вмешательство по влажности выполняется                                                              | логический |         | Р      |
| `<device>.regulation.humidity.margin`            | Разница с точкой росы                                                                               | число      | К       | Р      |
| `<device>.regulation.humidity.reason`            | Причина                                                                                             | нить       |         | Р      |
| `<device>.regulation.lastCommand`                | Последняя команда (или та, что была бы отправлена в пробном режиме)                                 | нить       |         | Р      |
| `<device>.regulation.manual.locked`              | Ручное переопределение (автоматика ждёт)                                                            | логический |         | Р      |
| `<device>.regulation.manual.resume`              | Возобновить автоматику сейчас                                                                       | логический |         | RW     |
| `<device>.regulation.manual.until`               | Автоматика ждёт до                                                                                  | число      |         | Р      |
| `<device>.regulation.mode`                       | Кто управляет                                                                                       | нить       |         | Р      |
| `<device>.regulation.reason`                     | Управление: причина (общая)                                                                         | нить       |         | Р      |
| `<device>.regulation.schedule.absenceJson`       | Отсутствие                                                                                          | нить       |         | RW     |
| `<device>.regulation.schedule.active`            | Недельное расписание активно                                                                        | логический |         | RW     |
| `<device>.regulation.schedule.level`             | Текущий уровень температуры                                                                         | нить       |         | Р      |
| `<device>.regulation.schedule.missing`           | Недельное расписание включено, но ещё не сохранено ни одного                                        | логический |         | Р      |
| `<device>.regulation.schedule.next`              | Время следующего переключения                                                                       | число      |         | Р      |
| `<device>.regulation.schedule.nextLevel`         | Следующий уровень температуры                                                                       | нить       |         | Р      |
| `<device>.regulation.schedule.weekJson`          | Недельное расписание                                                                                | нить       |         | RW     |
| `<device>.regulation.sensors.correction`         | Коррекция уставки блока по датчику                                                                  | число      | К       | Р      |
| `<device>.regulation.sensors.correctionInterval` | Корректировка через каждые … минут (применяется сразу)                                              | число      | мин     | RW     |
| `<device>.regulation.sensors.correctionStatus`   | Коррекция датчика: что происходит и что будет дальше                                                | нить       |         | Р      |
| `<device>.regulation.sensors.humidity`           | Используемая влажность                                                                              | число      | %       | Р      |
| `<device>.regulation.sensors.humidityKind`       | Датчик влажности: тип источника                                                                     | нить       |         | Р      |
| `<device>.regulation.sensors.humiditySource`     | Датчик влажности                                                                                    | нить       |         | Р      |
| `<device>.regulation.sensors.humidityStatus`     | Состояние датчика влажности                                                                         | нить       |         | Р      |
| `<device>.regulation.sensors.note`               | Датчики: примечание об отсутствующем значении                                                       | нить       |         | Р      |
| `<device>.regulation.sensors.outside`            | Используемая наружная температура                                                                   | число      | °С      | Р      |
| `<device>.regulation.sensors.outsideKind`        | Датчик наружной температуры: тип источника                                                          | нить       |         | Р      |
| `<device>.regulation.sensors.outsideSource`      | Датчик наружной температуры                                                                         | нить       |         | Р      |
| `<device>.regulation.sensors.outsideStatus`      | Состояние датчика наружной температуры                                                              | нить       |         | Р      |
| `<device>.regulation.sensors.room`               | Используемая температура в помещении                                                                | число      | °С      | Р      |
| `<device>.regulation.sensors.roomKind`           | Датчик температуры в помещении: тип источника                                                       | нить       |         | Р      |
| `<device>.regulation.sensors.roomSource`         | Датчик температуры в помещении                                                                      | нить       |         | Р      |
| `<device>.regulation.sensors.roomStatus`         | Состояние датчика температуры в помещении                                                           | нить       |         | Р      |
| `<device>.regulation.sensors.target`             | Целевое значение по датчику в помещении                                                             | число      | °С      | Р      |
| `<device>.regulation.state`                      | Управление: состояние (общее)                                                                       | нить       |         | Р      |
| `<device>.regulation.surplus.active`             | Режим избытка солнечной энергии активен (выкл. = приостановлен)                                     | логический |         | RW     |
| `<device>.regulation.surplus.availableW`         | Доступный избыток (сглаженный)                                                                      | число      | В       | Р      |
| `<device>.regulation.surplus.balancingDue`       | Требуется балансировка батареи                                                                      | логический |         | Р      |
| `<device>.regulation.surplus.budgetW`            | Разрешённая мощность (бюджет)                                                                       | число      | В       | Р      |
| `<device>.regulation.surplus.direction`          | Направление                                                                                         | нить       |         | Р      |
| `<device>.regulation.surplus.energyToday`        | Энергия за сегодня                                                                                  | число      | кВтч    | Р      |
| `<device>.regulation.surplus.lastFull`           | Последняя полная зарядка                                                                            | число      |         | Р      |
| `<device>.regulation.surplus.powerOff`           | Выключить при мощности                                                                              | число      | В       | RW     |
| `<device>.regulation.surplus.powerOn`            | Включить при мощности                                                                               | число      | В       | RW     |
| `<device>.regulation.surplus.reason`             | Причина                                                                                             | нить       |         | Р      |
| `<device>.regulation.surplus.runtimeToday`       | Время работы за сегодня                                                                             | число      | мин     | Р      |
| `<device>.regulation.surplus.soc`                | Используемый SoC батареи                                                                            | число      | %       | Р      |
| `<device>.regulation.surplus.socLock`            | Батарея: жёсткая блокировка ниже                                                                    | число      | %       | RW     |
| `<device>.regulation.surplus.socRelease`         | Батарея: снятие блокировки при                                                                      | число      | %       | RW     |
| `<device>.regulation.surplus.socStart`           | Батарея: запуск выше                                                                                | число      | %       | RW     |
| `<device>.regulation.surplus.socStop`            | Батарея: остановка ниже                                                                             | число      | %       | RW     |
| `<device>.regulation.surplus.startsToday`        | Запусков за сегодня                                                                                 | число      |         | Р      |
| `<device>.regulation.surplus.state`              | Состояние избытка солнечной энергии                                                                 | нить       |         | Р      |
| `<device>.regulation.surplus.targetShift`        | Сдвиг уставки                                                                                       | число      | К       | Р      |
| `<device>.regulation.surplus.waitingFor`         | Избыток солнечной энергии ждёт                                                                      | нить       |         | Р      |
| `<device>.regulation.target.down`                | Целевая температура на один шаг холоднее                                                            | логический |         | RW     |
| `<device>.regulation.target.up`                  | Целевая температура на один шаг теплее                                                              | логический |         | RW     |

## Наружные блоки (`outdoorUnits`)

Присутствует, когда: наружный блок с подключёнными к нему внутренними блоками подтверждён на вкладке «Мульти-сплит».

| Точка данных                                         | Значение                                                                     | Тип        | Единица | Доступ |
| ---------------------------------------------------- | ---------------------------------------------------------------------------- | ---------- | ------- | ------ |
| `outdoorUnits.<unit>.power`                          | Мощность наружного блока                                                     | число      | В       | Р      |
| `outdoorUnits.<unit>.energyToday`                    | Энергия за сегодня                                                           | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.energyThisMonth`                | Энергия за этот месяц                                                        | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.otherToday`                     | Сегодня не учтено внутренними блоками (ожидание, размораживание)             | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.copToday`                       | COP системы за сегодня (оценочно)                                            | число      |         | Р      |
| `outdoorUnits.<unit>.energyYesterday`                | Энергия за вчера                                                             | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.energyLastMonth`                | Энергия за прошлый месяц                                                     | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.otherYesterday`                 | Вчера не учтено внутренними блоками (ожидание, размораживание)               | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.copYesterday`                   | COP системы за вчера (оценочно)                                              | число      |         | Р      |
| `outdoorUnits.<unit>.indoorUnits`                    | Внутренние блоки                                                             | нить       |         | Р      |
| `outdoorUnits.<unit>.sharesJson`                     | Доли внутренних блоков за сегодня (JSON)                                     | нить       |         | Р      |
| `outdoorUnits.<unit>.demand`                         | Ограничение нагрузки группы (одинаковое значение для всех внутренних блоков) | число      | %       | Р      |
| `outdoorUnits.<unit>.demandReason`                   | Ограничение нагрузки группы: как формируется значение                        | нить       |         | Р      |
| `outdoorUnits.<unit>.leader`                         | Внутренний блок, который определяет значение группы                          | нить       |         | Р      |
| `outdoorUnits.<unit>.defrost.active`                 | Идёт разморозка                                                              | логический |         | Р      |
| `outdoorUnits.<unit>.defrost.lastStart`              | Последняя разморозка: начало                                                 | число      |         | Р      |
| `outdoorUnits.<unit>.defrost.lastDuration`           | Последняя разморозка: длительность                                           | число      | мин     | Р      |
| `outdoorUnits.<unit>.defrost.lastOutsideTemperature` | Последняя разморозка: наружная температура                                   | число      | °С      | Р      |
| `outdoorUnits.<unit>.defrost.lastInterval`           | Последняя разморозка: время обогрева с предыдущей                            | число      | мин     | Р      |
| `outdoorUnits.<unit>.defrost.lastEnergy`             | Последняя разморозка: электроэнергия                                         | число      | кВтч    | Р      |
| `outdoorUnits.<unit>.defrost.countToday`             | Циклы разморозки сегодня                                                     | число      |         | Р      |
| `outdoorUnits.<unit>.defrost.countYesterday`         | Циклы разморозки вчера                                                       | число      |         | Р      |
| `outdoorUnits.<unit>.defrost.durationToday`          | Время разморозки сегодня                                                     | число      | мин     | Р      |
| `outdoorUnits.<unit>.defrost.durationYesterday`      | Время разморозки вчера                                                       | число      | мин     | Р      |
| `outdoorUnits.<unit>.defrost.source`                 | Определение разморозки (прошивка или оценка)                                 | нить       |         | Р      |
| `outdoorUnits.<unit>.defrost.listJson`               | Последние циклы разморозки (JSON)                                            | нить       |         | Р      |