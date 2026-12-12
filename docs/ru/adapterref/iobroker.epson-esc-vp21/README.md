---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.epson-esc-vp21/README.md
title: ioBroker.epson-esc-vp21
hash: U3/z6+cYi/sT0mH8/jUF5We5jxmFEo7dgeIJPWpwQkI=
---
![Логотип](../../../en/adapterref/iobroker.epson-esc-vp21/admin/epson-esc-vp21.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.epson-esc-vp21.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.epson-esc-vp21.svg)
![Количество установок](https://iobroker.live/badges/epson-esc-vp21-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/epson-esc-vp21-stable.svg)
![Тестирование и выпуск](https://github.com/Azador/ioBroker.epson-esc-vp21/workflows/Test%20and%20Release/badge.svg)

# ioBroker.epson-esc-vp21

## Адаптер epson-esc-vp21 для ioBroker

Адаптер для [проекторов Epson](https://epson.com/projectors) с поддержкой ESC/VP21 через TCP/IP (ESC/VP.net, например EH-TW5650).

Проектор сам отправляет изменения состояния всем открытым соединениям, поэтому изменения обычно отображаются в течение нескольких секунд.
При потере соединения адаптер автоматически переподключается.

## Конфигурация

| Вариант         | По умолчанию | Описание                                                                              |
| --------------- | ------------ | ------------------------------------------------------------------------------------- |
| Сетевой адрес   | (пустой)     | IP-адрес или имя хоста проектора (обязательно)                                        |
| Номер порта     | `3629`       | TCP-порт интерфейса ESC/VP.net                                                        |
| Интервал опроса | `60`         | Интервал в секундах между двумя опросами всех значений (обычно не критично, см. выше) |
| Тип устройства  | Generic      | Выбирает дополнительные точки данных, которые есть только у некоторых проекторов      |

Тип устройства "Generic" должен работать со всеми проекторами Epson, поддерживающими ESC/VP21.
Если вы выберете свой тип устройства, адаптер покажет дополнительные объекты, которые есть не на всех устройствах.

Поддерживаемые типы устройств:

- Generic
- Epson EH-TW5650
- Epson EH-LS12000

Если вашего проектора нет в списке, сообщите об этом.

## Штаты

Все состояния создаются в разделе `epson-esc-vp21.<instance>.projector`:

| Состояние                                                                        | Записываемый | Описание                                                                         |
| -------------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------- |
| `state`                                                                          | да           | Включение (`true`) / режим ожидания (`false`)                                    |
| `power_state`                                                                    | нет          | Подробное состояние питания, например `Lamp on`, `Warmup`, `Standby, network on` |
| `lamp_hours`, `operation_time`                                                   | нет          | Часы работы лампы / время работы в часах                                         |
| `serial_number`, `source`, `aspect`, `color_mode`, `gamma`, ...                  | нет          | Информация, передаваемая проектором                                              |
| `brightness`, `contrast`, `sharpness`, `color_temperature`, `tint`, ...          | да           | Настройки изображения (0 - 255)                                                  |
| `auto_keystone`, `auto_source_search`, `illumination`, `horizontal_reverse`, ... | да           | Переключатели                                                                    |
| `volume`, `horizontal_position`, `vertical_position`, `tracking`, ...            | да           | Только EH-TW5650                                                                 |
| `zoom`, `focus`, `vertical_lens_shift`, `horizontal_lens_shift` (0 – 1023), ...  | да           | Только EH-LS12000                                                                |

Некоторые точки данных проектор возвращает только при включенном питании (например, у Epson EH-TW5650
в режиме ожидания задаются только `state`, `power_state`, `lamp_hours` и `serial_number`).
Значения, которые проектор не поддерживает, устанавливаются в `null` (числа, переключатели) или `n/a` (тексты).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**

-->
### **WORK IN PROGRESS**
* (Azador) Admin translations moved to the short i18n file format
* (Azador) Removed obsolete devDependencies eslint and @eslint/js
* (Azador) Release script now pauses for a manual review before committing
* (Azador) Dependabot now runs on a cron schedule

### 0.4.0 (2026-12-09)
* (Azador) **Breaking:** State `projector.ht_soft_focus_detail` (EH-LS12000 only) renamed to `projector.hr_soft_focus_detail`; the old state is deleted unless it has custom settings (e.g. history)
* (Azador) Fixed Dutch and Chinese names of the projector objects, also on existing installations

### 0.3.3 (2026-12-09)
* (Azador) Network address, port and poll interval are validated on start; the adapter does not connect with an invalid configuration
* (Azador) Default network address is empty instead of "Beamer"
* (Azador) Translated names of the projector objects are no longer overwritten on start
* (Azador) Fixed Polish name of projector.state, removed unused translation, port 65535 allowed in the admin UI
* (Azador) New adapter icon (own drawing instead of a product photo)

### 0.3.2 (2026-12-09)
* (Azador) Added Ukrainian names for the instance objects
* (Azador) Older changelog entries moved to CHANGELOG_OLD.md
* (Azador) Switched to @iobroker/eslint-config and its code formatting

### 0.3.1 (2026-12-08)
* (Azador) Requires admin >= 7.6.20
* (Azador) Timers use the adapter's own setTimeout/clearTimeout
* (Azador) Added Ukrainian translation and translated device type names in the admin UI
* (Azador) Tests also run on Node.js 26, fixed repository checker findings

### 0.3.0 (2026-11-08)
* (Azador) Requires Node.js >= 22 (Node.js 20 is end of life) and js-controller >= 7.2.2
* (Azador) Updated dependencies
* (Azador) Added tier and licenseInformation to io-package.json

Older changes can be found in CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2022-2026 Azador <github@lobo.uber.space>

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