---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sensebox/README.md
title: ioBroker.sensebox
hash: xI9/ShqCEi+pMtuxVz6zOlQ8c2g/KGjZOL+WeJzBgQM=
---
![Логотип](../../../en/adapterref/iobroker.sensebox/admin/sensebox.svg)

![NPM-версия](https://img.shields.io/npm/v/iobroker.sensebox.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sensebox.svg)
![Количество установок](https://iobroker.live/badges/sensebox-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/sensebox-stable.svg)
![NPM](https://nodei.co/npm/iobroker.sensebox.png?downloads=true)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.sensebox/workflows/Test%20and%20Release/badge.svg)

# ioBroker.sensebox

## адаптер sensebox для ioBroker

Импортируйте данные с датчиков с сайта openSenseMap.org.

## Конфигурация

- **Интервал опроса**: частота опроса боксов в миллисекундах (не менее 60000, то есть 1 минута). Каждый интервал случайным образом варьируется в пределах от 85 % до 115 %, поэтому адаптер не обращается к API в фиксированные моменты времени.
- **ID senseBox**: идентификаторы senseBox, которые нужно импортировать. Введите ID и нажмите Enter, чтобы добавить его. ID - это последняя часть URL бокса на [openSenseMap](https://opensensemap.org), например `629dd1ed87a60b001c00f2d8`.

Каждый бокс становится устройством `sensebox.<instance>.<boxId>` с одним числовым состоянием только для чтения для каждого датчика.

## Кредиты

Этот адаптер был бы невозможен без большой работы @AlCalzone (<https://github.com/alcalzone>), который создал предыдущие выпуски этого адаптера.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.0.1 (2026-12-21)
- (bluefox) Fixed the crash of the adapter if a sensor has no measurement (`Cannot read properties of null (reading 'value')`)

### 1.0.0 (2026-12-16)
- (bluefox) The configuration dialog was migrated to JsonConfig; the query interval is now entered in milliseconds (the stored value does not change)
- (bluefox) The adapter can only be installed from npm now, not from GitHub (the compiled code is no longer committed)
- (bluefox) Migrated to ESLint 9 with @iobroker/eslint-config and to TypeScript 6
- (bluefox) Updated axios to 1.x and removed the dependency alcalzone-shared
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 0.0.2 (2022-08-22)

-   fixed warning about elapsed timers on older js-controller versions
-   reduced loglevel to `warn` for server errors (HTTP code 5xx)

### 0.0.1 (2022-08-15)

-   initial release

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2022 AlCalzone <d.griesel@gmx.net>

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