---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air/README.md
title: ioBroker.philips-air
hash: W2FTS2CefQVWZrIJkRZLAuKbZXreDBGf4Nsie4otQh8=
---
![Логотип](../../../en/adapterref/iobroker.philips-air/admin/philips-air.png)

![Количество установок](https://iobroker.live/badges/philips-air-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.philips-air.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.philips-air/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/philips-air/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.philips-air.svg)

# ioBroker.philips-air

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Адаптер для очистителя воздуха Philips для ioBroker

Позволяет подключать очистители воздуха Philips и некоторые вентиляторы Philips/Versuni к ioBroker. **Протестировано с AC2729 и вентиляторами Philips/Versuni CX3550/01 и CX7550/01** , но должно работать и с более новыми очистителями, которые обмениваются данными через локальный CoAP с шифрованием.![AC2729](../../../en/adapterref/iobroker.philips-air/img/device.png)

[Ссылка на сайт Philips](https://www.philips.de/c-m-ho/luftreiniger-und-luftbefeuchter/kombi)

## Документация

Настройка экземпляра: два параметра времени, выбор модели устройства и примечания к отдельным устройствам описаны в отдельных разделах документации:

- **[Devices and settings](/#/docs/adapterref/iobroker.philips-air/docs/devices.md)** - English
- **[Geräte und Einstellungen](/#/docs/adapterref/iobroker.philips-air/docs/devices_de.md)** - Deutsch

Исходные значения обоих вентиляторов приведены для каждой модели: [CX3550/01](/#/docs/adapterref/iobroker.philips-air/docs/CX3550.md), [CX7550/01](/#/docs/adapterref/iobroker.philips-air/docs/CX7550.md).

Вносите вклад? Правила разработки этого адаптера, как для людей, так и для их ИИ-инструментов, описаны в [AGENTS.md](/#/docs/adapterref/iobroker.philips-air/AGENTS.md).

## Changelog
### **WORK IN PROGRESS**
- (tt-tom17) The rules this adapter is developed by are now in `AGENTS.md` in the repository, for contributors and their AI tools alike
- (Apropo1710) New device model "AC0950" for the AC0950/10: mode, timer and the other controls, plus two buttons to reset the filter counters after cleaning or replacing the filter (GitHub #429)

### 2.5.0 (2026-12-10)
- (tt-tom17) AC3221/AC3737: the device error register is now decoded bit by bit, so combined warnings such as "no water + pre-filter must be cleaned" are shown in plain text instead of as an unknown code. On the AC3221 the error state appears at all for the first time - it used to sit under unknownStates (GitHub #423)
- (tt-tom17) New device model "AC3421" for the AC3421/13 (purifier with humidifier): same controls as the AC3221 - including all five fan speeds and the medium step - plus the humidity target as a writable data point and all three filter pairs (pre-filter, HEPA, humidification element) (GitHub #423)

### 2.4.2 (2026-12-01)
- (GermanBluefox) Warn when the device accepts a control command but does not apply it (#414)

### 2.4.1 (2026-11-17)
- (tt-tom17) AC2889 family: the child lock is now written as a boolean, the format the classic devices expect - an AC4236/14 ignored the command before (GitHub #411)

### 2.4.0 (2026-11-06)
- (tt-tom17) New device model "AC3737" for the AC3737/10 2-in-1 purifier/humidifier: readings, all three filter pairs, the humidity target, the water tank state, the "no water" error and the preferred index are now named instead of appearing as raw values; writing the mode and the humidity target is confirmed on the device
- (copilot) Adapter requires node.js >= 22.19.0 now

### 2.3.0 (2026-10-26)

- (tt-tom17) A new instance now starts with the device model "Generic" (read-only values, no controls) instead of silently using the AC2889 controls; instances that already have a model keep it
- (tt-tom17) With the device model "Generic" the log now names the model your device looks like, so you know which one to select
- (tt-tom17) Dependencies updated

### 2.2.0 (2026-09-08)

- (tt-tom17) Added the combined allergen/sleep preset ("Allergie-/Ruhemodus") reported by the AC4236/14 (VMI1)
- (tt-tom17) Classic devices now show the total filter life next to the remaining hours, plus the device language and version (VMI1)
- (tt-tom17) The "wrong device model" warning is no longer silenced by a single register that both models use (VMI1)
- (tt-tom17) Fixed a device attribute spelled like one of the adapter's own state names being treated as a mapped value (VMI1)

### 2.1.0 (2026-08-29)

- (tt-tom17) Fixed error messages ("DB closed", "setTimeout called, but adapter is shutting down") that appeared in the log every time the adapter was stopped or restarted (MatthiasBosch)
- (tt-tom17) New setting "Log unknown device attributes as debug": moves the "Unknown raw device attribute" messages from the info log to the debug log (off by default)
- (tt-tom17) Fixed devices connected via CoAP reconnecting every few minutes, and the log filling with "connection lost / connected" pairs, although the connection was fine - this affected quiet devices such as the CX7550/01 (DrBakterius)
- (tt-tom17) A device that stays unreachable is now retried at growing intervals instead of every 30 seconds, and stops repeating the same error line in the log
- (tt-tom17) No longer suggests switching to CoAP when an HTTP device that was working loses its connection - the hint now only appears while HTTP has never worked (tukey42)

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker <dogafox@gmail.com>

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