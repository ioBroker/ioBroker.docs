---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smartcontrol/README.md
title: ioBroker.smartcontrol
hash: Uzb7X3a0+Vx42iZjBMq5G+tJ76uTb/7rQhRKJK9s2G8=
---
![Логотип](../../../en/adapterref/iobroker.smartcontrol/admin/smartcontrol-banner.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.smartcontrol.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.smartcontrol.svg)
![Количество установок (последнее)](https://iobroker.live/badges/smartcontrol-installed.svg)
![Количество установок (stable)](https://iobroker.live/badges/smartcontrol-stable.svg)
![Известные уязвимости](https://snyk.io/test/github/iobroker-community-adapters/ioBroker.smartcontrol/badge.svg)
![NPM](https://nodei.co/npm/iobroker.smartcontrol.png?downloads=true)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/workflows/Test%20and%20Release/badge.svg)

# ioBroker.smartcontrol

## Sentry

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Адаптер интеллектуального управления для ioBroker

Он `ioBroker.smartcontrol` Адаптер — это мощный инструмент для управления и автоматизации различных сценариев в вашей системе домашней автоматизации [ioBroker](https://github.com/ioBroker/ioBroker) . Он позволяет определять триггеры, условия и действия для управления вашими умными устройствами и создавать собственные сценарии автоматизации.

С `ioBroker.smartcontrol` С помощью этой программы вы можете легко настраивать сценарии на основе триггеров, таких как датчики движения, выключатели или определенное время. Вы также можете установить условия для проверки дополнительных требований, например, проверить, является ли это праздничным днем или открыто ли окно. После выполнения указанных триггеров и условий вы можете определить, какие целевые устройства следует переключать или контролировать.

Адаптер также имеет функцию таймера, которая может активироваться после срабатывания датчика движения. Этот таймер автоматически отключает целевые устройства через заданное количество секунд, когда движение больше не обнаруживается.

Используя `ioBroker.smartcontrol` С помощью этой программы вы можете создать удобную и универсальную среду для автоматизации различных аспектов вашего дома. Она избавляет от необходимости в сложных скриптах и предлагает более стабильную и надежную систему автоматизации.

## Инструкции

Все инструкции по настройке и использованию `ioBroker.smartcontrol` Инструкции по настройке адаптера доступны в административной панели самого адаптера. Чтобы получить доступ к инструкциям, выполните следующие шаги:

1. Откройте административный интерфейс ioBroker.
2. Перейдите на вкладку "Экземпляры".
3. Найдите `ioBroker.smartcontrol` Для открытия настроек нажмите на значок гаечного ключа.
4. Подробные инструкции и параметры настройки адаптера доступны на странице настроек.

Внимательно прочтите и следуйте инструкциям, чтобы настроить желаемые сценарии автоматизации. `ioBroker.smartcontrol`.

Кроме того, большинство этих инструкций вы найдете ниже:

- [**Базовая инструкция к адаптеру**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md) — для версии на немецком языке [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md)
- [**Целевые устройства**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md) - для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md)
- [**Дополнительные условия**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md) — для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md)
- [**Датчики движения: Триггеры**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md) - для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md)
- [**Триггеры: Другие устройства (настенный выключатель и т. д.)**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md) - для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md)
- [**Триггеры: Зависят от времени**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md) - для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md)
- [**Зоны**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md) - для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md)
- [**Настройки исполнения**](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md) — для немецкого языка [нажмите здесь (Deutsch)](/#/docs/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md)

### Скриншоты вариантов адаптеров (17 сентября 2020 г.)

Обратите внимание, что эти скриншоты являются моментальными снимками, дающими лишь общий обзор параметров адаптера, и не отражают последние доступные варианты.

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-start.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-triggers-motion.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-triggers-other.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-triggers-time.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-target-devices.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-conditions.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-zones.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-zones-execution.png)

![Параметры SmartControl](../../../en/adapterref/iobroker.smartcontrol/admin/img/option-screenshots/tab-further-options.png)

## Ссылки и ресурсы

- [**Постоянная ссылка на форум Smart Control ioBroker (страница-заставка)**](https://forum.iobroker.net/topic/36728/smart-control-adapter-splash-page)

## Примечания

- Иконка адаптера создана с помощью [freepik](https://www.flaticon.com/authors/freepik) с сайта [flaticon.com](https://www.flaticon.com/) .</sup></sub>

## Вклад

Этот адаптер — результат совместной работы организации iobroker-community-adapters. Изначально его создал Mic-M, и благодаря его упорному труду он стал хорошо функционирующим адаптером. Однако по личным причинам он прекратил дальнейшую разработку.

Мы приветствуем вклад и сотрудничество со стороны сообщества для дальнейшего совершенствования и поддержки этого адаптера. Если вы заинтересованы в том, чтобы взять на себя управление этим проектом или сотрудничать с нами, пожалуйста, свяжитесь с нами. Ваш вклад высоко ценится.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**
- (crunchip77) Document that trigger names can use dots as group folders in zones (addresses #22)

### 2.1.0 (2026-11-29)
- (crunchip77) Accept valid 5-field cron triggers like `0 15 * * 1-5` again (fixes #281)
- (crunchip77) Number comparators accept negatives and decimals (`<-200`, `>26,5`) (fixes #164)
- (crunchip77) Boolean comparison values: accept 1/0/on/off; clearer error if the value column is empty (fixes #170)
- (crunchip77) Honour "Do not verify" for target off on timer timeout; URL targets (always do-not-verify) now call the off URL on every motion timeout (fixes #7)
- (crunchip77) Motion off-timer once per zone, restart on last PIR (fixes #147)
- (crunchip77) Time triggers at 00:00 fire before midnight re-schedule (fixes #8)
- (crunchip77) Admin: help markdown readable in light and dark ioBroker themes (fixes #5)
- (crunchip77) Migrate to ESLint 9 and @iobroker/eslint-config (fixes #212)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (copilot) Adapter requires admin >= 7.6.17 now
- (bluefox) Updated dependencies (adapter-core, release-script, testing, mocha) and repository checker fixes
- (bluefox) `npm run test:js` works again and unit tests run in CI via `test:unit`

### 2.0.1 (2023-09-07)
* (oelison) warn log for not existing objects removed (fixed)
* (inkade) updated readme
* (bluefox) supported only node 16 or higher
* (bluefox) updated packages

### 1.3.2 (2022-11-25)
* (oelison) #19 problem with any web request solved
* (oelison) #18 my contact added

### 1.3.1 (2022-10-20)
* (simatec) (oelison) dark mode fix #5
* (oelison) log info type error #16

### 1.3.0 (2022-10-14)
* (oelison) remove errors and warnings ocured during deploy
* (oelison) comment for zones added

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023 Christian Oelschlegel <iobrokermatrix@sciphy.de>  
Copyright (c) 2022 Oelison <iobrokersmartcontrol@sciphy.de>  
Copyright (c) 2020 Mic-M <iob.micm@gmail.com>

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