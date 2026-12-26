---
chapters: {"pages":{"en/adapterref/iobroker.discovery/README.md":{"title":{"en":"ioBroker Discover Adapter"},"content":"en/adapterref/iobroker.discovery/README.md"},"en/adapterref/iobroker.discovery/DEVELOPMENT.md":{"title":{"en":"Development Guide"},"content":"en/adapterref/iobroker.discovery/DEVELOPMENT.md"},"en/adapterref/iobroker.discovery/doc/en/DEVELOPMENT.md":{"title":{"en":"Extending discovery"},"content":"en/adapterref/iobroker.discovery/doc/en/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.discovery/README.md
title: ioBroker Discover Adapter
hash: KNOnIzNSqFgtzLNKS6shnEQovutPOEgYRV00ONZ5FVk=
---
![Логотип](../../../en/adapterref/iobroker.discovery/admin/discovery.png)

![Количество установок](https://iobroker.live/badges/discovery-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.discovery.svg)
![Тестирование и выпуск](https://github.com/ioBroker/iobroker.discovery/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/discovery/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.discovery.svg)

# ioBroker Discover Adapter

**Обнаружение устройств всеми известными методами.**

Это специальный адаптер, который пытается найти все возможные устройства, доступные с хоста iobroker. В настоящее время он может обнаруживать устройства через ping и UPnP (планируется поддержка последовательного порта).

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Действительно поддержано

### Автоматически обнаружено

- Агент DVR
- Air-Q
- Android TV / Google TV, в том числе NVIDIA SHIELD (androidtv)
- Автодартс
- Awtrix 3 / Awtrix Light
- 3D-принтеры Bambu Lab
- Бекхофф ПЛК
- коммутаторы Blackmagic ATEM
- БлеБокс
- Датчики Bluetooth LE: BTHome (например, Shelly BLU), Xiaomi MiBeacon, RuuviTag (ble)
- Презентационные коммутаторы Blustream, матрицы HDBaseT/HDMI и процессоры для видеостен (blustream-mfp)
- Bosch Smart Home
- Bose Soundtouch
- Бродлинк
- BSBLan
- Шина CAN (интерфейс SocketCAN)
- Chromecast
- 3D-принтеры Creality
- CUL / culfw (Серийный номер)
- климат-контроль Daikin
- деКонц
- Денон / Маранц
- Сборщик данных инвертора Deye
- DoorBird
- DS18B20 1-проводные датчики
- Дюна HD
- e3dc-rscp
- Зарядные станции Easee по Bluetooth (easee)
- эбус
- ключ
- USB-передатчик Elero (серийный номер 38400)
- Elgato Key Light
- Эмби
- energymanager (E.ON/Solarwatt)
- енет (Юнг)
- Enigma2 / OpenWebif
- Шлюз EnOcean (серийный номер 57600)
- Проекторы Epson с ESC/VP.net (epson-esc-vp21)
- Epson Stylus PX830
- ESPHome
- evcc
- Модули кондиционеров Faikout / Faikin (faikout)
- Факероку (гармония)
- Феллер зептрион
- ФХЕМ
- FireTV
- Фрегат
- Безопасность FRITZ!Box (fb-guard)
- Фрицдетк
- Фрониус
- Фронтир\_кремний
- Полностью киосковый браузер
- Вилки G-Homa
- Инверторы GoodWe
- Govee (LAN API)
- Гармония
- Хеос
- Домашний помощник
- Аксессуары HomeKit, ещё не сопряжённые, по Bluetooth (homekit-controller)
- Homematic CCU (hm-rpc, hm-rega)
- openccu-lite (hm-rpc в режиме openccu-lite, один экземпляр на интерфейс; сопряжение в его настройках)
- Домашний пилот
- HomeWizard Energy
- Инверторы Hoymiles HMS (hoymiles)
- HP-lio
- Huawei SUN2000 (sun2000, sun2000-modbus)
- Hyperion.NG
- дисплеи iiyama ProLite
- Хаб IKEA DIRIGERA (dirigera)
- ИнфлюксД
- IOmeter
- Сетевые принтеры IPP/IPPS (ipp)
- Janitza GridVis
- Медиасерверы Jellyfin (jellyfin)
- Keba KeContact P30
- КЛФ-200
- Шлюзы KNX IP с туннелированием (knx)
- Коди
- Ламетрический
- ЛГТВ
- Светификация
- Локсон
- Лупусек
- Контроллер теплового насоса Luxtronik
- Эспрессо-машина MARO Model 1 (maro)
- Matter (mDNS и устройства, ожидающие ввода в эксплуатацию по Bluetooth)
- Кубик MAX!
- MAX! CUL (серийный номер)
- МакЛайтинг
- МегаД
- Кондиционер Mitsubishi Heavy Industries (WF-RAC)
- Mi Home Smarthome
- Miele
- Облачный сервис Miele
- Бытовая техника Miele\@home, в местных магазинах (miele-local)
- Микротик
- Мост MiLight (v6)
- Роботы-пылесосы Mi Home от Xiaomi, Roborock, Dreame и Viomi (mihome-vacuum)
- Базовая станция напольного отопления Möhlenhoff Alpha 2 (alpha2)
- Мпд
- Музыкальный подкаст
- myDlink
- Датчики Mysensors USB/Serial (9600, 38400, 57600, 115200)
- мойvбус
- Световые панели nanoleaf / Холст
- Инструменты .NET
- NSPanel Lovelace UI
- Сабвуферы Nubert по Bluetooth (nubert-sub)
- Nuki расширенный
- Нуки2
- Орех
- Онкио
- ONVIF-камеры
- OpenDTU для инверторов Hoymiles (opendtu, при включённом mDNS в OpenDTU)
- Точки доступа OpenEPaperLink (openepaperlink)
- OpenHAB
- OpenKNX
- REST-сервер OpenWA WhatsApp (openwa, на порту по умолчанию 2785)
- Межсетевые экраны OPNsense (opnsense, веб-интерфейс на порту https 443)
- Межсетевые экраны pfSense (pfsense, веб-интерфейс на порту https 443)
- Philips HUE
- Пи-хол
- Пинг
- PlayStation 4 / 5
- Плекс
- Проксмокс
- Аккумуляторы Pylontech / Pytes (серийный номер 115200)
- Камеры Reolink
- Resol / VBus
- RFLink (последовательный порт 57600 бод)
- Телевизоры Samsung с Tizen (samsung\_tizen)
- SamsungTV
- Schwörer VentCube
- Шелли
- Зигения
- Сигенерги
- Интеллектуальная система вентиляции SIKU / Oxxify (протокол RV V2 UDP, только заводской PIN-код)
- Приставки Sky Q / Sky+HD (с пультом Sky)
- Шлюз SMA SEMP (Sunny Home Manager)
- Сма-ем
- Смаппи
- Головки для считывания показаний интеллектуальных счетчиков (SML)
- Snapmaker U1 (snapmaker-u1)
- Солакон ОН
- Солнечное лого
- Зоннен
- sonnenCharger
- Sonoff / Tasmota
- Сонос
- Sony Bravia
- SQL (MySQL, MSSQL, PostgreSQL)
- SqueezeboxRPC
- Stiebel-Eltron/Tecalor ISG (plus)
- Гибридные инверторы Sungrow с модулем WiNet-S/WiNet-S2 (sungrow-local)
- Синология
- Шлюз умного счетчика Theben CONEXA 3.0 (conexa)
- TP-Link Tapo
- ТР-064
- Традфри
- UPnP
- ValloxMV
- Виктрон ГХ
- ВиктронСербо
- Вайссманн (через vcontrold)
- Volumio
- Аккумуляторы WattCycle по Bluetooth (wattcycle)
- Wifilight
- Беспроводная сеть M-Bus (янтарный джойстик)
- Датчики WitMotion: обнаруживаются по Bluetooth, считываются по USB (witmotion)
- WLED
- Ямаха
- Свет
- Координаторы Zigbee (последовательные)
- Zigbee2MQTT

### Предлагается в качестве дополнительных адаптеров.

- Облако
- eCharts (доступно при наличии адаптера для просмотра истории)
- История (если не найдены базы данных SQL или InfluxDB)
- Информация (iQontrol)
- Интернет вещей
- Джарвис
- JavaScript
- SQL (SQLite)
- Вис 2
- Веб

## Если адаптер не может найти IP-адреса...

Адаптер отправляет ping-запросы в сеть по IP-адресу текущего хоста (xyz1..255). Кроме того, для определения IP-адресов используются UPnP и mDNS.\
&#x20;Если не все IP-адреса найдены, проверьте, имеет ли пользователь iobroker право на выполнение команд. `/bin/ping` Вы можете выполнить `sudo setcap cap_net_raw+p /bin/ping` добавить недостающие возможности/разрешения.

## Bluetooth

Метод **ble** в течение 30 секунд прослушивает рекламные сообщения Bluetooth LE устройств вокруг хоста и предлагает адаптеры для распознанных устройств - с заполненным MAC-адресом там, где адаптер его сохраняет.

- Если запущен экземпляр **ble-gateway**, сканирование идёт через него: шлюз владеет контроллером и предоставляет его каждому адаптеру, который его запрашивает.
- В противном случае сканирование открывает контроллер самого хоста (`hci0` в Linux) с помощью необязательного пакета `@stoprocent/noble`, в отдельном процессе - но только тогда, когда контроллер не занят другим адаптером, поскольку его открытие сбрасывает контроллер у этого адаптера. js-controller 8 ведёт список тех, кто удерживает контроллер; в более старых версиях учитываются запущенные экземпляры ble, mopeka, victron-ble и wattcycle.
- В Linux для этого node нужна capability `cap_net_raw`. Установщик ioBroker выдаёт её; после обновления Node.js, выполненного не через `iob nodejs-update`, её выдаёт снова `iob fix`.
- Этот метод не входит в значения по умолчанию для плановых сканирований. Чтобы его использовать, выберите его там.

## Все

- артнет? (Блюфокс)
- B-Control-Em? (Bluefox)
- cul / maxcul (Синяя лиса)
- Foobar200 (Установщик)
- fritzbox (ruhr70)
- км200 (франкшута)
- megaesp (ausHaus)
- Modbus (Bluefox)
- mqtt/mqtt-client (Bluefox)
- owfs (Синяя лиса)
- rpi2 (если ioBroker работает на Raspberry Pi)
- rwe-smarthome (PArns)
- s7 (Синяя лиса)
- умный счетчик (Apollon77)
- unifi (jens-maus)
- волк (улыбающийся Джек)
- xs1 (откровенная шутка)

## Настройки экземпляра

В этом экземпляре есть диалоговое окно настроек с двумя вкладками. В **разделе «Настройки»** находится кнопка _«Начать сканирование сейчас»_ , отображается текущее состояние сканирования (ход выполнения, найденные устройства, предложенные адаптеры) и вся информация ниже; в разделе «Устройства» перечислены **устройства,** обнаруженные в ходе последнего сканирования.

Диалог новый. Установка, которая была выполнена до его появления, сохраняется. `adminUI.config: "none"` в своих объектах, поскольку js-controller не переносит это вложенное поле при обновлении — адаптер исправляет его самостоятельно при запуске и регистрирует это в логе. Если кнопка настроек по-прежнему отсутствует, перезагрузите страницу администратора.

## Запланированное сканирование

По умолчанию адаптер выполняет поиск только тогда, когда диалоговое окно обнаружения в административной панели запрашивает это. В настройках экземпляра его можно настроить на самостоятельный поиск: включите параметр **«Выполнять сканирование по таймеру»** , установите интервал и выберите методы, которые он должен использовать. Если ничего не выбрано, то используются все методы. Пять минут — это минимальный допустимый интервал, и первое запланированное сканирование начинается через две минуты после запуска адаптера, поэтому загружающийся хост остается без изменений.

Сканирование, запущенное из диалогового окна обнаружения, всегда имеет приоритет — если сканирование уже выполняется в момент срабатывания таймера, этот ход пропускается, и следующий начинается через регулярные интервалы.

## Устройства в дереве объектов

В каждом завершенном сканировании ниже приводится информация о результатах. `discovery.0.devices` Один канал на устройство:

| Состояние   | Значение                                                           |
| ----------- | ------------------------------------------------------------------ |
| `address`   | IP-адрес, последовательный порт или MAC-адрес (Bluetooth)          |
| `name`      | Имя хоста, имя mDNS или любое другое имя, объявленное устройством. |
| `type`      | Способ обнаружения: `ip`, `upnp`, `mdns`, `serial`, `ble`, ...     |
| `source`    | Метод, с помощью которого был получен этот результат.              |
| `suggested` | Адаптеры, распознавшие это устройство.                             |
| `lastSeen`  | Время сканирования, в результате которого это было обнаружено.     |

`discovery.0.lastScan` Содержит время последнего завершенного сканирования. Дерево отображает именно это сканирование, а не историю: устройство, которое больше не появляется, удаляется, поэтому ничего устаревшего не остается. Полный результат, включая предложенные конфигурации экземпляра, остается там, где он был — в `system.discovery` объект.

## Разработка

Ваше устройство не найдено? Инструкции по добавлению обнаружения адаптера описаны в [файле DEVELOPMENT.md](/#/docs/adapterref/iobroker.discovery/DEVELOPMENT.md) .

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 5.10.1 (2026-12-21)
* (brewtalist) Detect the MARO Model 1 espresso machine from its `_maro._tcp` mDNS announcement, confirmed by a TLS handshake against the MARO Root CA, and propose one maro instance per machine with its address filled in - the API token is entered in the instance settings

### 5.10.0 (2026-12-17)
* (hacki11) Discover Mitsubishi Heavy Industries WF-RAC units via `_beaver._tcp` and add them to new or existing mhi-wfrac device lists
* (AlanSRU) Detect OPNsense firewalls from the login page of their web GUI (https on port 443, title and theme path) and propose an opnsense instance with the address filled in, switched off until the API key is entered in its settings. A firewall answering on several addresses (CARP VIPs) is proposed once, recognised by its certificate
* (AlanSRU) Detect pfSense firewalls from the login page of their web GUI (https on port 443, the pfSense script and login form) and propose a pfsense instance with the address filled in, switched off until the REST API package is installed and the API key is entered in its settings. A firewall answering on several addresses (CARP VIPs) is proposed once, recognised by its certificate
* (ThorstenBoettler) Detect OpenWA WhatsApp REST servers from their public, read-only `GET /api/health/ready` answer on port 2785 and propose the openwa adapter with the server URL filled in - the session is asked in the dialog, the API key is entered in the instance settings
* (GermanBluefox) KNX: find the gateways with a KNXnet/IP search request to 224.0.23.12, as openknx does, instead of a connect request to 255.255.255.255 - Linux refused that with `EACCES` on every scan, and where it went out it would have opened a tunnel on every gateway. The detection had been switched off by an early callback and proposes knx instances again, one per gateway that offers tunnelling (#504)

### 5.9.0 (2026-12-17)
* (GermanBluefox) Detect vacuum robots of Xiaomi, Roborock, Dreame and Viomi from their `_miio._udp` mDNS announcement and propose one mihome-vacuum instance per robot, with address and model filled in - the token comes from the Xiaomi Cloud login in the instance settings
* (GermanBluefox) Detect Samsung TVs with Tizen (2016 and newer) from their Samsung UPnP answer, confirmed with a read-only `GET /api/v2/` on port 8001, and propose one samsung_tizen instance per TV with address, protocol, port and MAC address filled in - pairing is done in the instance settings

### 5.8.0 (2026-12-12)
* (Flyor) Detect FRITZ!Box routers from their UPnP description and propose the fb-guard adapter, with the address filled in
* (ChristianPeymann) Detect Theben CONEXA 3.0 gateways via their HTTPS/Digest fingerprint and propose a conexa instance with the gateway address prefilled
* (Azador) Detect Epson projectors from their answer to the ESC/VP.net connect request on port 3629 and propose one epson-esc-vp21 instance per projector
* (@slimline33) Detect OpenEPaperLink access points from a read-only `GET /sysinfo` on port 80 (they announce nothing via mDNS or SSDP) and propose one openepaperlink instance with the access points in `native.aps`
* (typhosj) Detect the IKEA DIRIGERA hub from its `_ihsp._tcp` mDNS announcement and propose one dirigera instance per hub, with its address filled in - pairing is done in the instance settings

### 5.7.0 (2026-12-12)
* (typhosj) Detect GoodWe inverters with the WiFi/LAN dongle 2.0 over Modbus TCP (port 502) when they stay silent on UDP 8899 (#527)
* (GermanBluefox) New discovery method "ble": it listens 30 s to Bluetooth LE advertisements - through ble-gateway if one runs, else with the controller of the host when no other adapter holds it - and proposes ble (BTHome, Xiaomi, RuuviTag), wattcycle, homekit-controller, matter, easee, nubert-sub and witmotion for the devices it recognises
* (GermanBluefox) Victron Cerbo GX: the address is proposed in `mqttHost`, where the adapter reads it, and a configured instance is recognised - it was `host`, so an existing instance got a second proposal
* (GermanBluefox) A Shelly the user renamed is recognised whichever name it announces first: it answers with the given name and with its original `shelly...` one side by side, and only the first was looked at
* (GermanBluefox) No more "extension" of a configured shelly, esphome, wled, sonoff, ipp, ... instance with every device the scan found: these adapters find their devices themselves, and applying it changed nothing - it only stood in the list and in the badge of the discovery button. A Matter device waiting to be commissioned is still offered next to a configured matter instance
* (GermanBluefox) The device table names the proposed adapter for every device of a shared proposal (shelly, esphome, wled, sonoff, matter, the Bluetooth devices, ...) - it did only for the first one, the further devices were listed in the proposal but showed none
* (GermanBluefox) The number of devices found is written once more at the end of the search, so that a method that reports its devices only at its end (ble) is not shown with none
* (GermanBluefox) Updated packages, among them node-ssdp 6: the UPnP search runs with one client now, which also receives the announcements on port 1900, and ends with a warning when that port cannot be bound

## License

The MIT License (MIT)

Copyright (c) 2017-2026, Denis Haev ak Bluefox <dogafox@gmail.com>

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