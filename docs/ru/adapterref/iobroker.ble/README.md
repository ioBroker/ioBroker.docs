---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ble/README.md
title: ioBroker.ble
hash: xChQCE08flKdbJb1QjajwfmFATiqX/pKFNm+aZ1twcQ=
---
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.ble/actions/workflows/test-and-release.yml/badge.svg)
![Количество установок](https://iobroker.live/badges/ble-stable.svg?break_cache=1)

<img src="admin/ble.png" height="48" />

# ioBroker.ble

Отслеживайте маяки Bluetooth Low Energy (BLE) и записывайте информацию о них. В настоящее время поддерживается только запись данных _о рекламируемых_ сервисах. Вы можете отслеживать, какие сервисы рекламируются, используя приложение nRF Connect (UUID данных сервисов). Подключение и чтение/запись характеристик сервисов будут поддерживаться в будущей версии.

## Установка

Для компиляции этого адаптера требуются дополнительные библиотеки. Подробные инструкции см. на <https://github.com/sandeepmistry/noble#prerequisites> . На Raspberry Pi и аналогичных устройствах это должно сработать: `sudo apt-get install bluetooth bluez libbluetooth-dev libudev-dev libcap2-bin`

Если адаптер запускается, но не подключается к вашему Bluetooth-устройству, пожалуйста, проверьте следующее: `info.driverState` Состояние в ioBroker. Если оно такое: `unauthorized`, вам нужно дать `node` дополнительные разрешения. Для Linux это делается очень просто:

```bash
sudo setcap cap_net_raw+eip $(eval readlink -f `which node`)
```

что требует `libcap2-bin` подлежит установке.

## Конфигурация

Сначала выберите **источник Bluetooth**, откуда поступают рекламные пакеты BLE:

- **Адаптер Bluetooth этого хоста**: адаптер сканирует сам. Выберите в списке **адаптер Bluetooth** (dongle): для каждого адаптера показаны имя, MAC-адрес и шина (USB/UART). Адаптер, который уже используется другим экземпляром, помечен символом ⚠ и требует js-controller 8. Адаптер сохраняется по своему MAC-адресу, который, в отличие от номера `hciX`, не меняется после перезагрузки. Адаптер сообщает используемый адаптер Bluetooth в js-controller 8, который выдает предупреждение, если он используется дважды.
- **Общий доступ с другими адаптерами (ble-gateway)**: одновременно сканировать с помощью одного адаптера Bluetooth может только одна программа. Если другим адаптерам тоже нужен Bluetooth (например, victron-ble, mopeka), установите адаптер [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway): он владеет адаптером Bluetooth и передает полученные рекламные пакеты всем подписанным адаптерам. Выберите его экземпляр в поле **экземпляр ble-gateway**.
- **Сервер сканирования на другом компьютере**: другой компьютер сканирует со своим адаптером Bluetooth и передает рекламные пакеты по сети, см. [Сканирование на другом компьютере](#scanning-on-another-computer).

Настройки более старых версий продолжают работать: источник определяется по ним. Новый экземпляр использует работающий экземпляр ble-gateway того же хоста, если он есть.

В разделе **Плагины** выберите плагины, которые декодируют данные ваших устройств (см. ниже); они сами добавляют свои службы. Плагины, которых нет в списке, например `mi-flora`, можно ввести в поле **Другие плагины**. В настройках более старых версий все плагины перечислены текстом: те, что есть в списке, один раз переносятся туда. В поле **Отслеживаемые службы** введите UUID других рекламируемых служб, которые вы хотите записывать (как они указаны в приложении nRF Connect), или `*` для всех служб.

### Устройства

На вкладке **Устройства** настроек перечислены записанные устройства с их уровнем сигнала и значениями. Их можно переименовать и удалить там же.
**Сканировать устройства** в течение нескольких секунд принимает все устройства в зоне действия, а не только отслеживаемые службы, и выводит новые с их именем, MAC-адресом, уровнем сигнала, службами, производителем и плагином, который понимает их данные. Выбранные устройства создаются сразу; если это необходимо, их службы добавляются в отслеживаемые службы, а их плагин включается (после этого адаптер перезапускается).

### Сканирование на другом компьютере

Процесс сканирования адаптера может работать как сервер на другом компьютере с Bluetooth, например на Raspberry Pi, который находится ближе к устройствам. Скопируйте [`bin/blerp.js`](https://github.com/iobroker-community-adapters/ioBroker.ble/blob/master/bin/blerp.js) из этого репозитория на тот компьютер, установите рядом библиотеку Bluetooth и запустите его:

```bash
npm install @stoprocent/noble
node blerp.js --listenPort 8734 --hciDevice 0
```

Затем выберите **Сервер сканирования на другом компьютере** в настройках и введите его адрес в виде `host:port`, например `192.168.1.20:8734`. Адаптер отправляет серверу отслеживаемые службы и подключается снова, когда соединение теряется. Серверы более старых версий сканируют службы, указанные в их командной строке (`-s fe95 ...`).

## Система плагинов

Адаптер поддерживает расширение с помощью плагинов. Они определяют, какие рекламируемые сервисы следует прослушивать и как преобразовывать данные. Структура плагинов описана в <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/plugin.ts> , а пример работающего плагина приведен здесь: <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/_default.ts>

Если у вас есть устройство, передающее специально закодированную информацию посредством рекламы, смело создавайте запрос на добавление нового плагина для этого.

### Поддерживаемые плагины

- `"xiaomi"` Все датчики Bluetooth Xiaomi, включая
  - [Датчик для ухода за цветами](https://xiaomi-mi.com/sockets-and-sensors/xiaomi-huahuacaocao-flower-care-smart-monitor/)
  - [Датчик температуры и влажности Mijia](https://www.banggood.com/Xiaomi-Mijia-Bluetooth-Thermometer-Hygrometer-with-LCD-Screen-Magnetic-Suction-Wall-Stickers-p-1232396.html?cur_warehouse=USA)
  - [Средство от комаров](https://www.aliexpress.com/item/32883859984.html)
- `"mi-flora"` Оригинальный плагин для датчика ухода за цветами, теперь имеет псевдоним для `"xiaomi"`
- `"ruuvi-tag"` Мультисенсорный модуль [Ruuvi Tag](https://tag.ruuvi.com/) с версиями прошивки v1 и v2. **Не тестировался, пожалуйста, оставьте отзыв!**
- `"bthome"` Датчики, использующие протокол [BTHome](https://bthome.io) . На данный момент это ограничено следующими устройствами: `v2` Протокол был пересмотрен и не поддерживает зашифрованные пакеты.

## Кредиты

Этот адаптер был бы невозможен без большой работы @AlCalzone (<https://github.com/alcalzone>), который создал предыдущие выпуски этого адаптера.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### 1.0.0 (2026-12-11)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation
- (GermanBluefox) Fixed issues reported by repository checker (#988)
- (GermanBluefox) The advertisements can be received through the [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter, so the bluetooth adapter can be shared with other adapters
- (GermanBluefox) The used Bluetooth adapter (HCI device) is reported to js-controller 8, which warns when it is used twice
- (GermanBluefox) The settings page uses JSON config now; the React page and its dependencies were removed
- (GermanBluefox) Updated dependencies, among them @stoprocent/noble 2, yargs 18, ESLint 10 and TypeScript 6
- (GermanBluefox) The settings start with the Bluetooth source (this host, ble-gateway or a scan server on another computer) and show only the fields it needs
- (GermanBluefox) The Bluetooth adapter is selected from a list with its name, MAC address and bus, and is stored by its MAC address
- (GermanBluefox) The plugins are selected from a list that tells which devices they understand; further ones can be entered as text
- (GermanBluefox) New tab "Devices": lists the recorded devices and scans for new ones in range, which can be added with one click
- (GermanBluefox) The connection to the scan server on another computer is restored after it was lost, and the server scans for the monitored services of the adapter

### 0.14.1 (2025-02-09)
* Fixed compatibility issues with newer OS and Node.js versions (#874)

### 0.14.0 (2023-12-11)
* **BREAKING:** Dropped support for Node.js 16 and below
* Add support for the BTHome v2 protocol (unencrypted packets only)

### 0.13.4 (2023-07-06)
* Very experimental support for scanning on a remote host (#793)
* Another attempt at updating `noble`. Hopefully this version works now...

### 0.13.3 (2023-02-05)
* Updated `noble` again. This should fix the automatic rebuild after Node.js upgrades and the previous performance issues.

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2025 AlCalzone <d.griesel@gmx.net>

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