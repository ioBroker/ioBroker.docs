---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-tv/README.md
title: ioBroker.philips-tv
hash: de/08ij8ahqO+2SK0DQ0DDuaS3iFc9re1YVK+grHHeI=
---
![Логотип](../../../en/adapterref/iobroker.philips-tv/admin/philips-tv.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.philips-tv.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.philips-tv.svg)
![Количество установок](https://iobroker.live/badges/philips-tv-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/philips-tv-stable.svg)
![NPM](https://nodei.co/npm/iobroker.philips-tv.png?downloads=true)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.philips-tv/workflows/Test%20and%20Release/badge.svg)

# ioBroker.philips-tv

## Адаптер для телевизора Philips для ioBroker

Адаптер для управления телевизорами Philips по сети.

## Отказ от ответственности

Разработчики данного модуля никоим образом не поддерживают компанию Koninklijke Philips NV и не связаны с ней, а также с ее дочерними компаниями, логотипами или товарными знаками.

## Кредиты

Этот адаптер был бы невозможен без большой работы @AlCalzone (<https://github.com/alcalzone>), который создал предыдущие выпуски этого адаптера.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.0.0 (2026-12-16)
- (bluefox) The build toolchain was modernized: TypeScript 6, ESLint 9 with `@iobroker/eslint-config`, `@iobroker/testing` without chai
- (bluefox) The configuration dialog is responsive now and uses translation files (added Ukrainian)
- (bluefox) After submitting the PIN, the configuration dialog takes over the credentials and asks to save, so an IP address that was not saved yet is no longer lost (#446)
- (bluefox) Errors of the pairing were answered twice to the configuration dialog
- (bluefox) TVs without power state endpoint (e.g. API v1) no longer log an error on every poll, they count as on while the API answers (#433, #456)
- (bluefox) HTTP errors of the TV are logged as short message with status and URL instead of the whole response
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 0.5.4 (2024-07-29)
* (foxriver76) fixed the pairing process due to changes in json config
* (foxriver76) stability improvements

### 0.5.3 (2023-02-27)
* (foxriver76) update lib

### 0.5.2 (2022-10-26)
* (foxriver76) we renamed `customAmbilightCommand` to `currentAmbilightConfiguration` and update the state on polling (closes #431)
Please delete `customAmbilightCommand` manually

### 0.5.1 (2022-10-17)
* (foxriver76) fix `ESOCKETTIMEDOUT` on post requests

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2022 Moritz Heusinger <moritz.heusinger@gmail.com>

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