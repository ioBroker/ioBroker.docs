---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tibberlink/docu/LocalPulse.md
title: Прямой локальный опрос данных Pulse.
hash: v+t2kxfdfxeez353j/8acf9PEMzHJdw0kKea+4sREN0=
---
# Прямой локальный опрос данных Pulse.

_Часть [документации ioBroker.tibberlink](/#/adapters/tibberlink) ._

Для этого необходимо изменить веб-интерфейс Bridge, чтобы он оставался постоянно включенным. marq24 предоставляет отличное пошаговое описание того, как это сделать (для своей интеграции с Home Assistant, но подготовка Bridge идентична):

📖 **[Руководство по подготовке моста Тиббер](https://github.com/marq24/ha-tibber-pulse-local/blob/main/preparation.md)** (см. также [обзор проекта](https://github.com/marq24/ha-tibber-pulse-local) ).

Если всё работает правильно, данные счётчика записываются в состояния ioBroker с интервалом опроса, заданным в настройках (по умолчанию 2 секунды).

## Конечные точки прошивки моста

Прошивка Tibber Bridge `1794-…` Переименованы локальные пути HTTP JSON:

| Цель                               | Наследие                  | Новый (FW ≥1794)               |
| ---------------------------------- | ------------------------- | ------------------------------ |
| Необработанная телеграмма счетчика | `/data.json?node_id=N`    | `/node_data.json?node_id=N`    |
| Метрики / режим\_счетчика          | `/metrics.json?node_id=N` | `/node_metrics.json?node_id=N` |

Адаптер сначала пытается использовать новые пути, а при ошибке HTTP 404 возвращается к устаревшим, поэтому обе версии прошивки продолжают работать. См. также [ha-tibber-pulse-local#129](https://github.com/marq24/ha-tibber-pulse-local/discussions/129) и issue #947.

В прошивке версии ≥1794 также **была изменена структура** JSON-файлов метрик: прежний `node_status` /`hub_attachments` объекты были заменены `node`, `ir` и `hub`, и `node_uptime_ms` был переименован в `node_uptime` (по-прежнему в миллисекундах). Адаптер обрабатывает переименованное время работы и записывает состояния в новое дерево. Старое `PulseInfo.node_status.*` /`PulseInfo.hub_attachments.*` Состояния становятся "осиротевшими"; адаптер автоматически удаляет все состояния PulseInfo, которые не обновлялись более 14 дней (и удаляет пустые папки), при запуске, поэтому ручная очистка не требуется.

Pulse передает новые метрики только раз в 5 минут, поэтому адаптер опрашивает конечную точку метрик (и записывает `PulseInfo`) при запуске, а затем каждые 5 минут, а не каждую минуту. Необработанные данные счетчика по-прежнему записываются с настроенным интервалом опроса (по умолчанию 2 секунды).

Адаптер также читает `/status.json` и `/nodes.json` при запуске и каждые 5 минут. У этих путей нет устаревших имен. Если прошивка Bridge не предоставляет их (HTTP 404), адаптер запоминает это, больше не запрашивает их и не выводит предупреждение. Другие ошибки (например, когда Bridge недоступен) регистрируются только на уровне debug; данные и опросы метрик уже сообщают о сбоях.

## Информация о Bridge и проверка ID узла

Ответы `/status.json` и `/nodes.json` записываются в `LocalPulse.<n>.BridgeInfo`:

| Состояние                      | Роль                  | Содержание                                                                               |
| ------------------------------ | --------------------- | ---------------------------------------------------------------------------------------- |
| `firmware_esp`, `firmware_efr` | `info.firmware`       | Прошивка Bridge (часть Wi-Fi / радио)                                                    |
| `wifi_rssi`                    | `value.rssi` (дБм)    | Уровень сигнала Wi-Fi у Bridge                                                           |
| `cloud_connected`              | `indicator.reachable` | Bridge подключен к облаку Tibber (необходимо для живой ленты данных и приложения Tibber) |
| `uptime_ms`                    | `value.interval` (мс) | Время с момента последнего перезапуска Bridge                                            |
| `ota_update_running`           | `indicator.working`   | Выполняется обновление прошивки Bridge                                                   |
| `node_available`               | `indicator.reachable` | Настроенный Pulse сопряжен с Bridge и в данный момент доступен                           |

Эти состояния создаются, когда Bridge возвращает соответствующие данные. Они помогают отличить локальную проблему от облачной, например, когда локальные данные счетчика в порядке, но живая лента данных отсутствует, потому что Bridge потерял подключение к облаку.

Если ID узла в настройках экземпляра отсутствует в списке узлов Bridge, адаптер один раз записывает в лог понятное предупреждение и перечисляет ID сопряженных узлов. Когда узел снова найден, в лог записывается информационное сообщение. Неверный ID узла - распространенная проблема настройки, которая в противном случае проявляется только как отсутствие данных.

## Поддерживаемые режимы работы счетчика

Из сообщения о мосте Тиббер `meter_mode` для подключенного сетевого счетчика. Адаптер поддерживает оба варианта кодировки телеграмм, используемые распространенными счетчиками:

| `meter_mode` | Кодирование                                                      | Примеры счетчиков          |
| ------------ | ---------------------------------------------------------------- | -------------------------- |
| 1            | Простой текст OBIS                                               | ZPA GH305                  |
| 3            | Бинарный SML                                                     | ISKRA, EasyMeter, EMH, EFR |
| 4            | Обычный текст OBIS (или двоичный SML на некоторых счетчиках EMH) | eBZ DD3                    |
| 5            | Простой текст OBIS                                               | eBZ                        |

Если ваш измеритель показывает другой режим или не обновляется, пожалуйста, создайте заявку, приложив необработанный HEX-код из журнала отладки. Полная техническая информация: [../info/PulseMeterModes.md](/#/docs/adapterref/iobroker.tibberlink/info/PulseMeterModes.md) .