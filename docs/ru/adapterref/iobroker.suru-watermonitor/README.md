---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.suru-watermonitor/README.md
title: ioBroker.suru-watermonitor
hash: bW3gNsnweRqwVCW8hdHqzR1dTRUzgK5438oUQY4QqCw=
---
![Логотип](../../../en/adapterref/iobroker.suru-watermonitor/admin/suru-watermonitor.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.suru-watermonitor.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.suru-watermonitor.svg)
![Количество установок](https://iobroker.live/badges/suru-watermonitor-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/suru-watermonitor-stable.svg)
![NPM](https://nodei.co/npm/iobroker.suru-watermonitor.png?downloads=true)
![Тестирование и выпуск](https://github.com/NurPech/ioBroker.suru-watermonitor/workflows/Test%20and%20Release/badge.svg)

# ioBroker.suru-watermonitor

## адаптер suru-watermonitor для ioBroker

Считывает данные счетчика воды / монитора трубопроводов [SURU WaterMonitor](https://www.suru-water.com) из облака SURU. API облака не является публичным и было получено методом реверс-инжиниринга, см. также [интеграцию для Home Assistant](https://github.com/teuffel/homeassistant-suru-watermonitor), на основе которой создан этот адаптер.

### Конфигурация

| Параметр        | Описание                                                                                                         |
| --------------- | ---------------------------------------------------------------------------------------------------------------- |
| E-Mail / пароль | Учетные данные вашей учетной записи SURU (те же, что и в приложении SURU). Пароль хранится в зашифрованном виде. |
| Интервал опроса | Интервал между запросами к облаку в минутах, от 5 до 1440 (по умолчанию 60).                                     |

### Штаты

Для каждого устройства в вашей учетной записи создается один объект-устройство (`suru-watermonitor.0.<unitId>.*`):

| Состояние          | Описание                                                                                            |
| ------------------ | --------------------------------------------------------------------------------------------------- |
| `meterReading`     | Показание счетчика в м³                                                                             |
| `consumptionToday` | Расход с 00:00 UTC в л                                                                              |
| `waterHardness`    | Жесткость воды в °dH                                                                                |
| `phValue`          | Значение pH                                                                                         |
| `lastMeasured`     | Отметка времени последнего измерения                                                                |
| `alarm`            | `true`, если монитор трубопроводов сообщает об активной тревоге или инциденте                       |
| `activeIncidents`  | JSON-массив типов активных инцидентов (`highFlow`, `continuousWaterFlow`, `temperature`, `lowFlow`) |

`info.connection` показывает, был ли успешным последний запрос к облаку.

### Отказ от ответственности

Это неофициальный адаптер. Он не связан с SURU / SenseGuard, не одобрен и не поддерживается ими. Все названия продуктов и логотипы являются собственностью их соответствующих владельцев.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.2 (2026-11-14)
* (M1kad0) Added a timeout to all HTTP requests
* (M1kad0) Use role `value` instead of `value.volume` for `meterReading`
* (M1kad0) Translated the admin UI for all supported languages and removed an unused key
* (M1kad0) Added a link to the SURU WaterMonitor product page and aligned the author name

### 0.1.1 (2026-10-28)
* (M1kad0) Consumption errors (e.g. HTTP 403) no longer abort the unit update (#3)

### 0.1.0 (2026-10-07)
* (M1kad0) initial release

## License
MIT License

Copyright (c) 2026 M1kad0 <leonie+iobroker@sgessinger.de>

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