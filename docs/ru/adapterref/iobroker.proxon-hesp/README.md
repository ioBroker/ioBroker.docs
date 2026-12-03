---
chapters: {"pages":{"en/adapterref/iobroker.proxon-hesp/README.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.md"},"en/adapterref/iobroker.proxon-hesp/README.de.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.de.md"},"en/adapterref/iobroker.proxon-hesp/NOTICE.md":{"title":{"en":"Sources and acknowledgements"},"content":"en/adapterref/iobroker.proxon-hesp/NOTICE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.proxon-hesp/README.md
title: ioBroker.proxon-hesp
hash: tJqhPYYtJAKEXYVq4I4AzLMLaxpAH/YGOUCa7gHQGhQ=
---
# ioBroker.proxon-hesp

_[Deutsche Version / German version](/#/docs/adapterref/iobroker.proxon-hesp/README.de.md)_

Адаптер **пассивно** слушает внутреннюю шину HESP вентиляционных и тепловых насосных установок Proxon (например, FWT 2-R, производитель: [Zimmermann Lüftungs- und Wärmesysteme](https://www.zimmermann-lueftung.de/)) и сохраняет все значения в ioBroker. Доступ к шине осуществляется через шлюз RS485-в-TCP или напрямую через последовательный интерфейс RS485 (например, USB-RS485 адаптер). По умолчанию адаптер ничего не отправляет на шину. При необходимости он может записывать заданные значения температуры помещений и считывать параметры всех модулей шины (только запросы на чтение).

> **Примечание:** Неофициальный проект сообщества, не связанный с производителем. Все сопоставления основаны на наблюдениях за шиной, а не на документации производителя. Используйте на свой страх и риск, особенно необязательные функции записи: запись в шину может повлиять на гарантию производителя вашего устройства.

## Требования

- Доступ к шине HESP (19200 бод, 8N1), один из вариантов:
  - **TCP-клиент** (по умолчанию): шлюз RS485-в-TCP в режиме прозрачного TCP-сервера (например, порт 502); адаптер подключается к нему. Одновременно несколько TCP-клиентов допустимы, пока они только слушают.
  - **TCP-сервер:** шлюз работает как TCP-клиент и подключается к адаптеру (порт настраивается).
  - **Последовательный интерфейс:** интерфейс RS485 на хосте ioBroker, например USB-RS485 адаптер (`/dev/ttyUSB0`, лучше использовать стабильное имя вида `/dev/serial/by-id/`, или `COM3` в Windows). Без буферизации в шлюзе отправка в короткие паузы на шине, вероятно, надежнее (пока не проверено на реальной шине).
- Для _чтения параметров_ и записи желательно подключать к шлюзу только адаптер: промежуток для отправки на шине составляет всего около 70-80 мс, а каждое дополнительное подключение задерживает шлюз.
- js-controller ≥ 6, Admin ≥ 7.6.20, Node.js ≥ 22.

## Установка

1. **Доступ к шине:** подключите шлюз RS485-в-TCP (проверено на серии USR-TCP232) или USB-RS485 адаптер к линиям шины HESP (A/B) устройства.
   - Настройки: 19200 бод, 8 бит данных, без контроля четности, 1 стоповый бит.
   - Режим шлюза: TCP-сервер (или TCP-клиент, см. выше), прозрачный (без преобразования Modbus).
2. **Адаптер:** установите его в Admin → _Adapters_ и создайте экземпляр.
3. **Экземпляр:**
   - **Подключение:** источник данных (TCP-клиент, TCP-сервер или последовательный интерфейс) и его настройки.
   - **Модули:** сопоставление адресов шины с именами папок.
     - `2` = вентиляционная установка (`unit`), `10`-`15` = модули помещений (`room10` … `room15`, переименуйте их по своему усмотрению), вероятно, вторичные блоки управления (NBE, "Neben-Bedienelement"; они передают имя "Nbe").
     - В проанализированной установке модули 10-15 соответствовали порядку центрального блока управления (BDE): холл, спальня, ребенок 1-4.
   - **Сопоставления:** значения по умолчанию подходят для FWT 2-R с BDE Comfort.
   - **Управление** (необязательно): включение записи заданных значений температуры помещений и периодического опроса параметров.

## Штаты

| Путь                                             | Содержание                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                                | Подключено и получает корректные телеграммы                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `info.events`, `info.lastEvent`                  | Редкие события: новые регистры, измененные тексты, мета-ответы                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `info.capture`                                   | Переключатель: записывает все телеграммы в течение _n_ минут в файл в папке данных экземпляра                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `info.framesPerHour`, `info.skippedBytesPerHour` | Статистика                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `<module>.<name>`                                | Именованные значения согласно таблице **сопоставлений** (начальный `/` создает состояние ниже корня экземпляра)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `<module>.registers.<R/W>_<DP>`                  | Каждый обнаруженный регистр: `value` (автоматически декодированный), `raw` (hex), `lastSeen`, `count`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `<room>.heaterEnable`                            | Только если включена опция "enable/lock room heater": доступно для записи (true/false), отправляется однократно как SET `0x0196`, и подтверждается, когда модуль сообщает состояние в бите 3 `0x0194`. Центральный блок управления (BDE) не уведомляется. Блокировку клавиш (`0x0199`) таким способом переключить нельзя: центральный блок управления перезаписывает её примерно каждые 11 с.                                                                                                                                                                       |
| `unit.device.setClock`                           | Только если включена опция "allow setting the clock": кнопка; устанавливает часы вентиляционной установки (SET `1>2 0x032E`) на системное время + смещение (настройки). Кнопка "Set clock now" в настройках делает то же самое. Устанавливаются только дата, часы и минуты: установка продолжает отсчитывать собственные секунды; минута выбирается так, чтобы отклонение составляло не более 30 с. Центральный блок управления запрашивает время у установки и затем показывает новое время.                                                                       |
| `<room>.setpoint`                                | Только если включена запись: записываемое заданное значение, отправляется как SET `0x01FB` в модуль помещения и подтверждается после того, как модуль его вернет. Отправляется лишь через 2 с после последнего изменения (ползунки передают промежуточные значения при перетаскивании). Отправка происходит в паузах шины после `2>1 0x02D9` и после `40>1 0x0194` (каждая всего около 70 мс); кадры там часто сталкиваются с трафиком шины, поэтому предпринимается до 10 попыток. Пока что активная блокировка клавиш, похоже, не мешает модулю принять значение. |
| `<module>.meta.*`                                | Самоописание модуля (имя, список DP, коды типов, доступ, единицы измерения, текст ошибок)                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `<module>.parameters.*`                          | Значения всех регистров модуля, считанные с помощью _чтения параметров_                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `paramRead.*`                                    | Кнопка `start` и статус (`running`, `progress`, `status`, `lastRun`) для _чтения параметров_                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

`R` = ответ модуля на запрос чтения, `W` = значение, которое мастер записывает в модуль. Номера регистров в ID состояний указаны в десятичной системе.

Доступные для записи состояния (`setpoint`, `heaterEnable`, `setClock`) существуют только при включенной соответствующей опции.

## Обновление с версии 0.5.x

До версии 0.5.x ID объектов были на немецком языке (например, `Zentrale.Temperaturen.T1_Zuluft`). Версия 0.6.0 использует английские ID (например, `unit.temperatures.t1SupplyAir`). При первом запуске адаптер однократно выполняет миграцию:

- имена модулей и сопоставлений в конфигурации экземпляра, если они всё ещё имеют прежние имена по умолчанию (собственные имена, например названия комнат, сохраняются),
- все объекты, включая их текущее значение и настройки (например, журналирование истории),
- принадлежность к перечислениям (комнатам, функциям) и цели алиасов,
- папка журнала обучения (`lernen` → `learn`).

Список старых и новых ID записывается в `iobroker-data/proxon-hesp.N/migration-0.6.0.json`. **Значения, записанные до обновления, остаются под старыми ID** в вашей базе данных истории. Скрипты, визуализации и графики необходимо переключить на новые ID.

## Журнал обучения

Опция _Learning log_ (вкладка _Advanced_, по умолчанию выключена) записывает ежедневные файлы в `iobroker-data/proxon-hesp.N/learn/`:

- `changes_YYYY-MM-DD.log`: каждое изменение значения регистра, одна строка `ms-timestamp R|W<module>:<dp hex>:<sub> <payload hex>`. Каждый файл начинается с полного состояния.
- `unknown_YYYY-MM-DD.log`: байты, которые не удалось распознать как телеграмму (ошибки CRC, мусор), и телеграммы неизвестного типа.

Файлы старше заданного количества дней (по умолчанию 90, 0 = хранить) удаляются. Один файл за день обычно занимает несколько МБ.

## Чтение параметров

Кнопка `paramRead.start` опрашивает каждый настроенный модуль, сначала блок вентиляции:

- его имя (мета `0x0001`)
- его каталог (мета `0x0033`, список DP, `0x0034` тип, `0x0038` доступ, `0x0039` единица измерения)
- каждый параметр один раз

Отправляются только запросы на чтение, по одному в каждом интервале простоя шины (примерно каждые 12 с), поэтому полный проход занимает более часа. Периодический опрос блока вентиляции можно включить в разделе _Control_ (по умолчанию выключен).

## Протокол (кратко)

```
h0 h1 h2 | id (uint32 LE) | len (nibbles) | payload | CRC16 LE
```

- Заголовок: 24 бита, порядок байтов little endian.
  - Биты 0-3 тип: 0 запрос, 1 установка, 2 ответ, 3 подтверждение, 4 отказ (например, страница мета-данных за пределами списка).
  - Биты 4-13 источник, биты 14-23 назначение.
- ID: точка данных в младших 16 битах; старшие 16 битов задают подселектор (смещение элемента для списков мета-данных).
- CRC: начальное значение `0xFFFF`, отражённый полином `0x8048`, 16 шагов сдвига на байт.
- Поле длины переполняется для ответов длиной 128 байт (`0x00`).

Источники и подтверждения: см. [NOTICE.md](/#/docs/adapterref/iobroker.proxon-hesp/NOTICE.md).

## Changelog
### 0.6.2 (2026-11-23)

- Objects with custom settings (e.g. history logging) are no longer deleted when an option is disabled; they are kept read-only and a warning is logged
- Module names that are already used (case-insensitive) or reserved (`info`, `paramRead`) fall back to `module<address>` with a warning
- Name of the module folder of bus address 1 is translated (was still German from older versions)
- Errors of background tasks are logged instead of restarting the adapter
- Names for the heat pump parameters 0x0115 (switch-on threshold) and 0x011C (continuous operation temperature)

### 0.6.1 (2026-11-19)

- State and channel names in all 11 ioBroker languages (previously English and German only); existing objects are updated on the first start
- Hourly statistics states are created at start

### 0.6.0 (2026-11-18)

- (breaking) English object IDs; existing installations are migrated automatically on the first start (see "Upgrading from 0.5.x")
- State names in English and German; log messages, event texts and value texts in English
- Learning log files renamed (`learn/changes_*`, `learn/unknown_*`)
- Timer settings are limited to valid ranges in the code
- Writable states of disabled options are removed; missing parent channels are created
- README: installation only via the ioBroker repository; NOTICE.md in English

### 0.5.1 (2026-11-17)

- First release published automatically via npm trusted publishing (with provenance)
- README: link to the manufacturer; package metadata cleaned up

### 0.5.0 (2026-11-17)

- Data source selectable: TCP client (as before), TCP server (the gateway connects to the adapter) or a serial interface (e.g. USB-RS485)
- Admin UI translated (English, German and further languages); news and description in all languages
- Node.js ≥ 22 and Admin ≥ 7.6.20 required; standard ioBroker test and release workflow
- Address 30 identified as PTC module (name "PTC-Modul"); new states heat pump requested/active, room sensor correction
- Optional learning log: every value change and all unrecognised bytes in daily files
- Read parameters: up to 8 tries per query (the bus gap is only ~70–80 ms, only about 40 % of the queries get through), rejections (type 4) are recognised immediately; after 12 unanswered queries in a row the gateway connection is re-established
- Optional: enable/lock the room heater (SET `0x0196`, acknowledged via `0x0194` bit 3)
- Optional: set the clock of the ventilation unit (SET `0x032E`, system time + offset in minutes)
- Setpoints: sent in two bus gaps per cycle, up to 10 tries

### 0.4.0 (2026-11-09)

- Read parameters of all modules; button and status directly under the instance; meta lists merged

### 0.3.2 (2026-11-09)

- Read parameters: more robust against missing replies, abort is reported

### 0.3.1 (2026-11-09)

- Setpoint step configurable, default 1 °C (room modules ignored 20.5 °C in tests)

### 0.3.0 (2026-11-09)

- Button "read parameters" (read queries only), optional periodic polling (off by default)

### 0.2.1 (2026-11-09)

- Address 40 identified as air-quality sensor (humidity, CO2)

### 0.2.0 (2026-11-08)

- Optional writing of room setpoints

### 0.1.2 (2026-11-08)

- First versions: passive listening, CRC check with resync, mappings, register store, meta data points, events, capture

## License

MIT License, see [LICENSE](https://github.com/mkneppe/ioBroker.proxon-hesp/blob/main/LICENSE).

Copyright (c) 2026 Martin <mkspam@kneppe.org>