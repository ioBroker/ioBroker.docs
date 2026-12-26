---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.jablotron/README.md
title: ioBroker.jablotron
hash: EyRykWj1P+s+1w1zvtfLAs4s23xZ8NKhF8Mg4vKBV1g=
---
![Логотип](../../../en/adapterref/iobroker.jablotron/admin/jablotron.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.jablotron.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.jablotron.svg)
![Количество установок](https://iobroker.live/badges/jablotron-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/jablotron-stable.svg)
![NPM](https://nodei.co/npm/iobroker.jablotron.png?downloads=true)
![Тестирование и выпуск](https://github.com/DEV2DEV-DE/ioBroker.jablotron/workflows/Test%20and%20Release/badge.svg)

# ioBroker.jablotron

## Адаптер Jablotron для ioBroker

Подключается к облаку Jablotron для доступа к вашей системе безопасности.

В настоящий момент адаптер доступен **только для чтения** !

Сейчас можно только читать информацию о состояниях. Переключение будет реализовано позже!

Адаптер подключается только к облаку производителя. В настоящее время подключение к центральному блоку только по локальной сети невозможно, поскольку производитель закрывает локальный API.

### Форум

Обсудите свой опыт тестирования здесь: <https://forum.iobroker.net/topic/70798>

## Известные проблемы

- Насколько известно на данный момент, датчики, переключатели и другие устройства должны быть сконфигурированы как «программируемый затвор», чтобы их можно было считывать.
- В списке устройств, которые можно было бы обозначить как 'thermoDevice', есть несколько вариантов, но список к настоящему моменту пуст, поэтому тестирование еще не проводилось.

Сообщайте о любых ошибках, проблемах или запросах через GitHub-Issue: <https://github.com/DEV2DEV-DE/ioBroker.jablotron/issues>

## Производитель

<https://www.jablotron.com/de/katalog-produktu/alarme/jablotron-100/>

## Ссылки

- <https://github.com/ioBroker/AdapterRequests/issues/755>
- <https://github.com/hajekmi/myjablotron>
- <https://github.com/fdegier/homebridge-jablotron-alarm>
- <https://github.com/plaksnor/HASS-JablotronSystem>
- <https://github.com/kukulich/home-assistant-jablotron100>

## Changelog
### 0.1.13 (2026-12-22)
* Fixed required node version

### 0.1.12 (2026-12-22)
* Downgrade dependency for node

### 0.1.11 (2026-12-22)
* Cleaning up

### 0.1.10 (2026-12-22)
* Updated test-matrix

### 0.1.9 (2026-12-22)
* Dependencies updated

## License
MIT License

Copyright (c) 2025-2026 DEV2DEV-DE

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