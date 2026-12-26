---
chapters: {"pages":{"en/adapterref/iobroker.meteoalarm/README.md":{"title":{"en":"ioBroker.meteoalarm"},"content":"en/adapterref/iobroker.meteoalarm/README.md"},"en/adapterref/iobroker.meteoalarm/docs/en/meteoalarm.md":{"title":{"en":"ioBroker.meteoalarm"},"content":"en/adapterref/iobroker.meteoalarm/docs/en/meteoalarm.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.meteoalarm/README.md
title: ioBroker.meteoalarm
hash: oh7vTLNhjQamOfztRoHd9V2vFdd/VFph59bAZxd4ZzQ=
---
![Логотип](../../../en/adapterref/iobroker.meteoalarm/admin/meteoalarm.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.meteoalarm.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.meteoalarm.svg)
![Количество установок](https://iobroker.live/badges/meteoalarm-stable.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/meteoalarm/svg-badge.svg)
![NPM](https://nodei.co/npm/iobroker.meteoalarm.png?downloads=true)

# ioBroker.meteoalarm

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Адаптер meteoalarm для ioBroker

Этот адаптер получает метеорологические оповещения с [сайта https://meteoalarm.org](https://meteoalarm.org) , включая информацию о ветре, снеге, дожде, высоких и низких температурах и т.д. Эта информация доступна на местном языке и для конкретных регионов.

ПРЕДУПРЕЖДЕНИЕ: Возможны задержки во времени между этим сайтом и сайтом [www.meteoalarm.org.](http://www.meteoalarm.org) Для получения самой актуальной информации об уровнях оповещения, публикуемой участвующими национальными метеорологическими службами, пожалуйста, используйте <https://www.meteoalarm.org> .

Разработчик не может гарантировать, что предупреждения обрабатываются вовремя, или что существуют ошибки и проблемы, которые приводят к тому, что предупреждения вообще не обрабатываются!

## Как им пользоваться

Введите позицию, для которой нужно получать предупреждения, или щёлкните по карте в настройках. Адаптер сам определяет регион (регионы) meteoalarm для этой позиции. Если регион не найден, перейдите на <https://meteoalarm.org> и проверьте, отображается ли ваше местоположение на карте.

[Описание на английском языке](/#/docs/adapterref/iobroker.meteoalarm/docs/en/meteoalarm.md)

[Deutsche Anleitung](https://github.com/iobroker-community-adapters/ioBroker.meteoalarm/blob/master/docs/de/meteoalarm.md)

## Кредиты

Создание этого адаптера было бы невозможно без замечательной работы @jack-blackson ( <https://github.com/jack-blackson> )", который создал предварительные версии этого адаптера (до V4.xx).

Иконка колокольчика разработана Freepik с сайта [www.flaticon.com.](http://www.flaticon.com)

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

### 5.0.0 (2026-12-17)
- (bluefox) The adapter was rewritten in TypeScript and the settings use JsonConfig now
- (bluefox) Changed: the position can be picked on a map, and the adapter determines the meteoalarm region(s) of the position by itself after saving - the button "Load geocode" is gone
- (bluefox) The states htmlToday, JSON, link, location, color, lastUpdate and notification have the roles html, json, text.url and text instead of value
- (bluefox) Removed the dependencies csv-parse, @turf/turf and @sentry/*; the Sentry plugin of js-controller is used

### 4.0.2 (2026-12-17)
- (bluefox) Fixed: a run that got no answer from meteoalarm.org kept running, and all following runs were refused with "already running" (#131). Requests time out after 30 seconds now, and a run is stopped after 4 minutes
- (bluefox) Fixed: if the feed was not available, the run did not stop and could delete the existing alarms
- (bluefox) Fixed: the geocode was not found for regions made of several areas, e.g. on the coast of Croatia (#201)
- (bluefox) Replaced the dependency bent by axios
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires admin >= 7.7.22 now

### 4.0.1 (2025-06-24)
* (mcm1957) Invalid dependency has been removed.
* (mcm1957) Dependencies have been updated.

### 4.0.0 (2025-06-06)
* (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation.
* (mcm1957) Adapter requires node.js 20, js-controller 6.0.11 and admin 7.4.10 now.
* (mcm1957) @iobroker/eslint-config has been added and linter error have been fixed.
* (mcm1957) Dependencies have been updated.

### 3.0.3 (2024-08-11)
* (jack-blackson) Updated repositories
* (jack-blackson) Small adjustments in package settings

## License
The MIT License (MIT)

Copyright (c) 2025-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2019-2024 jack-blackson <blacksonj7@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.