---
chapters: {"pages":{"en/adapterref/iobroker.dwd/README.md":{"title":{"en":"ioBroker.dwd"},"content":"en/adapterref/iobroker.dwd/README.md"},"en/adapterref/iobroker.dwd/docs/en/README.md":{"title":{"en":"DWD widgets"},"content":"en/adapterref/iobroker.dwd/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.dwd/README.md
title: ioBroker.dwd
hash: hgnp9YSaez3j0FnqU11qy+hYsQQOA8TpM9BcVPoJ9LQ=
---
![Логотип](../../../en/adapterref/iobroker.dwd/admin/dwd.png)

![Количество установок](https://iobroker.live/badges/dwd-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.dwd.svg)
![Тестирование и выпуск](https://github.com/ioBroker/iobroker.dwd/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/dwd/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.dwd.svg)

# ioBroker.dwd

Авторское право Deutscher Wetterdienst

Этот адаптер загружает предупреждения о погоде от немецкой метеорологической службы через JSON-ссылку.

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 3.1.1 (2026-12-01)
- (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
- (@GermanBluefox) Added a warning message for users updating from 2.x to 3.x (#334)
- (@GermanBluefox) Dependencies have been updated

### 3.1.0 (2026-11-09)
- (@GermanBluefox) Added the web component `<iob-dwd-warnings>` for Aura, admin and other hosts of `@iobroker/web-components` (`common.webComponents`), see the [documentation](/#/docs/adapterref/iobroker.dwd/docs/en/README.md#web-component-iob-dwd-warnings); the devices tile got a translated name

### 3.0.3 (2026-11-01)
- (@GermanBluefox) Removed `process.exit` from the code

### 3.0.2 (2026-11-01)
- (@GermanBluefox) Network errors while reading warnings.json are logged as warning instead of error (#319)

### 3.0.1 (2026-10-27)
- (@GermanBluefox) A truncated JSONP answer of the DWD (no closing `}`) no longer hangs the adapter in an endless loop, it is logged as a parse error

## License

The MIT License (MIT)

Copyright (c) 2016-2026 bluefox <dogafox@gmail.com>, hobbyquaker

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