---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.minmax/README.md
title: ioBroker.minmax
hash: 1iXqDbc+09Ngi8Xg3cTDqJz/en1b0xJ6FGW0M/Kk5CA=
---
![Логотип](../../../en/adapterref/iobroker.minmax/admin/minmax.png)

![Количество установок](https://iobroker.live/badges/minmax-stable.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.minmax.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.minmax.svg)
![Известные уязвимости](https://snyk.io/test/github/rg-engineering/ioBroker.minmax/badge.svg)
![GitHub Actions](https://github.com/rg-engineering/ioBroker.minmax/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.minmax.png?downloads=true)
![node-lts](https://img.shields.io/node/v-lts/iobroker.minmax?style=flat-square)
![Статус зависимостей Libraries.io для последнего релиза](https://img.shields.io/librariesio/release/npm/iobroker.minmax?label=npm%20dependencies&style=flat-square)
![GitHub](https://img.shields.io/github/license/rg-engineering/ioBroker.minmax?style=flat-square)
![Размер репозитория GitHub](https://img.shields.io/github/repo-size/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)
![Активность коммитов на GitHub](https://img.shields.io/github/commit-activity/m/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/rg-engineering/ioBroker.minmax?logo=github&style=flat-square)

# ioBroker.minmax

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

**Если вам понравилось, пожалуйста, рассмотрите возможность пожертвования:**

[![PayPal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/donate/?hosted_button_id=34ESBMJ932QZC)

## Описание

Этот адаптер отслеживает минимальные и максимальные значения выбранных числовых состояний за текущий день, месяц и год. Статистика обновляется при изменении состояния и обновляется на границах календарных периодов, даже если исходное значение не изменилось. Текущее исходное значение инициализирует статистику для нового периода. Дополнительно адаптер может вычислять разницу между минимумом и максимумом для каждого периода.

## Настройки

Включите отслеживание min/max для каждого необходимого состояния в представлении объектов. По желанию вы можете задать имя для его выходных состояний и включить расчет разницы за день, месяц и год. Каждое выходное имя должно быть уникальным в рамках экземпляра адаптера. Отслеживаются только состояния, тип объекта которых `number`; нечисловые значения во время выполнения игнорируются.

Настройте часовой пояс в настройках адаптера. Он определяет границы дня, месяца и года, а также отображаемое время и даты. Часовой пояс по умолчанию - `Europe/Berlin`.

Для работы адаптера требуется Node.js 22 или новее.

### Обновление до версии 2.x

При первом запуске после обновления до версии 2.x адаптер пытается перенести старую конфигурацию `minmax.json` в настройки для каждого состояния, видимые в представлении объектов (`common.custom`). Уже видимые настройки имеют приоритет; недостающие настройки можно заполнить из старого файла. После завершения попытки миграции `minmax.json` удаляется и больше не нужен.

Старый файл не указывает, какому экземпляру адаптера принадлежат его записи. Если записи нельзя безопасно привязать, например когда настроено несколько экземпляров minmax, адаптер записывает предупреждение в журнал и отбрасывает эти записи. После обновления внимательно проверьте включенные состояния и их настройки в представлении объектов. Если файл не удается прочитать или разобрать либо миграцию не удается сохранить, он сохраняется, чтобы адаптер мог повторить попытку при следующем запуске.

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### 2.1.1 (2026-12-22)
* (copilot) Sanitize output names, reject collisions, and preserve linked output objects.
* (copilot) Correct output roles and update existing objects; localize month names for system languages.
* (copilot) Remove the unused admin tab registration and align author metadata.
* (copilot) Remove the unused timezone translation and clarify date/time output names.
* (René) dependencies updated

### 2.0.0 (2026-11-08)
* (René) redesign based on typescript

### 1.2.16 (2026-03-18)
* (René) changes requested by adapter checker and dependencies updated

### 1.2.15 (2025-10-22)
* (René) test release

### 1.2.14 (2025-10-21)
* (René) changes requested by adapter checker

## License

MIT License

Copyright (c) 2019-2026 René G. <info@rg-engineering.eu>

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