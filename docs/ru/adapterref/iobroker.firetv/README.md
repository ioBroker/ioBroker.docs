---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.firetv/README.md
title: ioBroker.firetv
hash: /vGNZO463TSF48H4CosdGwqZKUO4U3ATyu0Juvv5T9M=
---
![Логотип](../../../en/adapterref/iobroker.firetv/admin/firetv.png)

![Количество установок](https://iobroker.live/badges/firetv-community-installed.svg)
![Стабильная версия](https://iobroker.live/badges/firetv-community-stable.svg)
![Версия NPM](https://badge.fury.io/js/iobroker.firetv.svg)
![Тесты](https://img.shields.io/travis/soef/iobroker.firetv/master.svg)
![Лицензия](https://img.shields.io/badge/license-MIT-blue.svg?style=flat)
![Статус сборки](https://secure.travis-ci.org/soef/iobroker.firetv.svg?branch=master)

# ioBroker.firetv

<!--
-->

С помощью этого адаптера вы можете управлять некоторыми функциями вашего Fire TV или Fire TV Stick. Например:

- Вкл./Выкл.
- Отправка ключевых событий
- Отправка текстовых строк в поля ввода
- Запуск/остановка приложений
- перезагрузить
- выполнять команды оболочки

## Некоторая информация

Этот адаптер использует функции «Android Debug Bridge», известные как «adb». Adb является частью Android Developer SDK. Поскольку Fire TV работает под управлением операционной системы Android, им можно управлять через adb.

## Требования

Для использования этого адаптера необходимо установить как минимум пакет adb из Android SDK. Чтобы не устанавливать полный Android SDK, следует установить _минимальный пакет ADB и Fastboot_ .

Найдите в Google ссылку для скачивания последней версии (Minimal ADB and Fastboot).

В качестве альтернативы можно использовать _adbLink._

## Диспетчер устройств

Fire TV устройства экземпляра перечислены в диспетчере устройств admin (вкладка "Devices" экземпляра) и в ioBroker.devices. Карточка показывает, подключено ли устройство и включено ли оно, и содержит выключатель питания, кнопки воспроизведения/паузы, перемотки назад, перемотки вперед, назад и домой. Её действия запускают приложение, отправляют текст в поле ввода на экране, перезагружают, переименовывают, отключают или удаляют устройство. Кнопки "Find devices" и "Add device" над списком добавляют новые Fire TV. Добавление, переименование, отключение и удаление изменяют конфигурацию, поэтому экземпляр перезапускается.

## Виджет пульта дистанционного управления

Веб-компонент `<iob-firetv-remote>` ("Fire TV remote") представляет собой полноценный пульт дистанционного управления: питание, навигационная панель с кнопкой OK, назад, домой, меню, перемотка назад, воспроизведение/пауза, перемотка вперед и клавиши громкости. vis-2, ioBroker.devices, Aura и admin предлагают его в своих списках виджетов. В его настройках выберите экземпляр и Fire TV; для отображения списка устройств экземпляр должен быть запущен. Пульт адаптируется к размеру своего блока и располагается вертикально или лежит рядом.

## Changelog
<!-- 
    ### **WORK IN PROGRESS** 
-->
### 3.0.0 (2026-12-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (bluefox) Added the device manager: Fire TVs can be found, added, controlled and managed in the "Devices" tab of the instance
- (bluefox) Added the widget "Fire TV remote" for vis-2, devices, Aura and admin
- (bluefox) The adapter was refactored to TypeScript
- (bluefox) The configuration dialog was migrated to JSON config. The button "Find devices" adds the Fire TVs found in the network to the device list
- (bluefox) The adapter supports the compact mode now. It cannot be installed directly from GitHub anymore, only from npm
- (bluefox) Fixed: pressing a key (`keys.*`) or `swapPower` created the object `<device>.<device>` instead of resetting the pressed state
- (bluefox) Fixed: on stop, the devices were not disconnected and the device tracking was not ended
- (bluefox) Fixed: boolean states were created with an invalid `common.min`/`common.max`
- (bluefox) Fixed: `callback` in a key sequence sent an invalid shell command to the device
- (bluefox) Fixed: no connection after a reboot of the host. The adb server is started only once, devices that cannot be reached or that disappear are connected again every 30 s, and the new state `info.connection` shows whether at least one Fire TV is connected (#233)

### 2.2.0 (2026-03-07)
- (iobroker-bot) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (mcm1957) Dependencies have been updated

### 2.1.0 (2024-04-07) 
* (mcm1957) Adapter requires node.js 18 and js-controller >= 5 now
* (mcm1957) Dependencies have been updated

### 2.0.2 (2023-09-09) 
* (jonaskn) A crash has been fixed (#56)

### 2.0.1 (2023-09-07)
* (Grothesk242) make compatible with Node.js 18+
* (bluefox) a minimum node.js version is 16

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2016-2023 soef <soef@gmx.net> and Community developers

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