---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.epson-esc-vp21/README.md
title: ioBroker.epson-esc-vp21
hash: wC3lX8jqVBAKQl/KLix8SKIlvWldHs/gUicDlzCbpXw=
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

| Состояние                                                                               | Записываемый | Описание                                                                                                   |
| --------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------- |
| `state`                                                                                 | да           | Включение (`true`) / режим ожидания (`false`)                                                              |
| `power_state`                                                                           | нет          | Подробное состояние питания, например `Lamp on`, `Warmup`, `Standby, network on`                           |
| `lamp_hours`, `operation_time`                                                          | нет          | Часы работы лампы / время работы в часах                                                                   |
| `serial_number`, `wfd_display_name`                                                     | нет          | Информация, передаваемая проектором                                                                        |
| `signal`                                                                                | нет          | Статус сигнала, например, `0` нет сигнала, `1` 2D, `2` 3D, `255` не поддерживается                         |
| `error_code`, `error`                                                                   | нет          | Код ошибки, сообщаемый проектором (`0` = нет ошибки), и его описание; не для EH-TW5650 (не поддерживается) |
| `source`, `aspect`, `color_mode`, `gamma`, `frame_interpolation`, `luminance`, `ovscan` | да           | Выбранные значения, значения являются кодами проектора (см. ниже)                                          |
| `brightness`, `contrast`, `sharpness`, `color_temperature`, `tint`, ...                 | да           | Настройки изображения (0 - 255)                                                                            |
| `auto_keystone`, `auto_source_search`, `illumination`, `horizontal_reverse`, ...        | да           | Переключатели                                                                                              |
| `volume`, `horizontal_position`, `vertical_position`, `tracking`, ...                   | да           | Только EH-TW5650                                                                                           |
| `zoom`, `focus`, `vertical_lens_shift`, `horizontal_lens_shift` (0 – 1023), ...         | да           | Только EH-LS12000                                                                                          |

Некоторые данные возвращаются проектором только тогда, когда он включен (например, для Epson EH-TW5650 устанавливаются только `state`, `power_state`, `lamp_hours` и `serial_number`, пока проектор находится в режиме ожидания). Выборы используют коды параметров команды ESC/VP21, например, `30` для источника HDMI1 или `A0` для HDMI2 (`luminance` и `ovscan` - числа, `A0` - это `160`). Для типов устройств EH-TW5650 и EH-LS12000 состояния содержат список кодов с их названиями; для типа устройства `generic` можно записать любой двухзначный код. Значения, которые проектор не поддерживает, устанавливаются в `null` (числа, переключатели) или `n/a` (тексты).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**

-->
### 0.5.0 (2026-12-13)
* (Azador) Admin translations moved to the short i18n file format
* (Azador) Removed obsolete devDependencies eslint and @eslint/js
* (Azador) Release script now pauses for a manual review before committing
* (Azador) Dependabot now runs on a cron schedule
* (Azador) Source, aspect ratio, color mode, gamma, frame interpolation, luminance and overscan can be changed; the states list the values of the EH-TW5650 and EH-LS12000
* (Azador) New states `signal` (signal status) and `error_code` / `error` (error state of the projector)
* (Azador) Fixed the power state reported by the projector on its own (IMEVENT): it was shown as `Cooldown` while the projector was on, and the prompt of the message was taken as reply to the pending command
* (Azador) All data points are read again when the projector reports a change, e.g. of the input
* (Azador) The adapter waits up to 60 s for a reply (the projector answers late e.g. during warmup or after switching the input or the lamp mode) instead of reconnecting after three timeouts of 10 s; late replies are no longer taken as reply to the next command
* (Azador) Overscan "Auto" (code A0) is read correctly instead of being set to `null`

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