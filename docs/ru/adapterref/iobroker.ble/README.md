---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ble/README.md
title: ioBroker.ble
hash: OHUx6n6Bb8BqveH1VzQRX0Q4KGM4k7GXkWaq4xt+fGk=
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

### Сборка из исходного кода

Скомпилированный каталог `build/` не отслеживается в Git. Соберите адаптер из исходной копии репозитория командой `npm ci`, а затем `npm run build`. Опубликованные пакеты npm уже содержат скомпилированные файлы; установка напрямую из GitHub отключена с помощью `common.nogit`.

## Конфигурация

Сначала выберите **источник Bluetooth**, откуда поступают рекламные пакеты BLE:

- **Адаптер Bluetooth этого хоста**: адаптер сканирует сам. Выберите в списке **адаптер Bluetooth** (dongle): для каждого адаптера показаны имя, MAC-адрес и шина (USB/UART). Адаптер, который уже используется другим экземпляром, помечен символом ⚠ и требует js-controller 8. Адаптер сохраняется по своему MAC-адресу, который, в отличие от номера `hciX`, не меняется после перезагрузки. Адаптер сообщает используемый адаптер Bluetooth в js-controller 8, который выдает предупреждение, если он используется дважды.
- **Общий доступ с другими адаптерами (ble-gateway)**: одновременно сканировать с помощью одного адаптера Bluetooth может только одна программа. Если другим адаптерам тоже нужен Bluetooth (например, victron-ble, mopeka), установите адаптер [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway): он владеет адаптером Bluetooth и передает полученные рекламные пакеты всем подписанным адаптерам. Выберите его экземпляр в поле **экземпляр ble-gateway**.
- **Сервер сканирования на другом компьютере**: другой компьютер сканирует со своим адаптером Bluetooth и передает рекламные пакеты по сети, см. [Сканирование на другом компьютере](#scanning-on-another-computer).
- **Нет, только объявления от приложений и других адаптеров**: экземпляр не сканирует эфир сам и записывает только то, что ему передано, см. [Объявления от приложений и других адаптеров](#advertisements-from-apps-and-other-adapters).

Настройки более старых версий продолжают работать: источник определяется по ним. Новый экземпляр использует работающий экземпляр ble-gateway того же хоста, если он есть.

В разделе **Плагины** выберите плагины, которые декодируют данные ваших устройств (см. ниже); они сами добавляют свои сервисы. В настройках старых версий плагины перечислены текстом: при первом открытии они один раз переносятся в список, `mi-flora` превращается в `xiaomi`. В разделе **Отслеживаемые сервисы** введите UUID дополнительных рекламируемых сервисов, которые хотите записывать (их можно найти в приложении nRF Connect), или `*`, чтобы отслеживать все.

### Устройства

На вкладке **Устройства** настроек перечислены записанные устройства с их уровнем сигнала и значениями. Их можно переименовать и удалить там же.
**Сканировать устройства** в течение нескольких секунд принимает все устройства в зоне действия, а не только отслеживаемые службы, и выводит новые с их именем, MAC-адресом, уровнем сигнала, службами, производителем и плагином, который понимает их данные. Выбранные устройства создаются сразу; если это необходимо, их службы добавляются в отслеживаемые службы, а их плагин включается (после этого адаптер перезапускается).

### Сканирование на другом компьютере

Процесс сканирования адаптера может работать как сервер на другом компьютере с Bluetooth, например на Raspberry Pi, который находится ближе к устройствам. Скопируйте [`bin/blerp.js`](https://github.com/iobroker-community-adapters/ioBroker.ble/blob/master/bin/blerp.js) из этого репозитория на тот компьютер, установите рядом библиотеку Bluetooth и запустите его:

```bash
npm install @stoprocent/noble
node blerp.js --listenPort 8734 --hciDevice 0
```

Затем в настройках выберите **Сканирующий сервер на другом компьютере** и укажите его адрес в виде `host:port`, например `192.168.1.20:8734`. Адаптер передает серверу отслеживаемые сервисы и идентификаторы компаний плагинов, которые читают данные производителя (например, `ruuvi-tag`), и подключается снова, когда соединение теряется. Серверы старых версий сканируют только сервисы из своей командной строки (`-s fe95 ...`) и не получают устройства, которые передают только данные производителя; для них обновите `blerp.js`.

### Объявления от приложений и других адаптеров

Приложения и другие адаптеры могут передавать адаптеру полученные ими объявления - независимо от того, какой источник Bluetooth выбран, поэтому телефон или настенный планшет могут добавить устройства рядом с собой к тем, которые принимает хост. Приложение [ioBroker.visu](https://play.google.com/store/apps/details?id=com.iobroker.visu) для Android делает это через пункт **Forward Bluetooth to ioBroker.ble** (настройки, вкладка Others), через локальный веб-адаптер и только пока оно подключено к установке в локальной сети, но никогда не через облако.

Сообщение имеет вид `gateway:advertisements`, такой же, как у ioBroker.ble2, поэтому один отправитель обслуживает оба адаптера:

```js
sendTo('ble.0', 'gateway:advertisements', {
    gatewayId: 'kitchen-tablet', // 1 to 64 letters, digits, "_", "-" or "."
    items: [
        {
            address: 'a4:c1:38:12:34:56',
            rssi: -67,
            addressType: 'public', // optional: "public" | "random"
            connectable: false, // optional
            data: 'AgEGExYaGFY0EjjBpOQIrBEaC1sBBQoLCUFUQ18xMjM0NTY=', // the raw advertisement, base64
        },
    ],
});
// answers { error: null, result: { accepted, rejected } }
```

`data` - это объявление в том виде, в каком оно было получено: его структуры AD, при необходимости за которыми следуют структуры ответа на сканирование. Отправителю не нужно знать, что плагины считывают из них. Не более 500 элементов в одном сообщении. Отправитель определяется по своему экземпляру и `gatewayId`, например `web.0:kitchen-tablet` для приложения, и записывается в журнал при запуске и при прекращении передачи. Отслеживаемые сервисы отбирают устройства так же, как для любого другого источника, а **Поиск устройств** показывает и переданные устройства.

## Система плагинов

Адаптер поддерживает расширение с помощью плагинов. Они определяют, какие рекламируемые сервисы следует прослушивать и как преобразовывать данные. Структура плагинов описана в <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/plugin.ts> , а пример работающего плагина приведен здесь: <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/_default.ts>

Если у вас есть устройство, передающее специально закодированную информацию посредством рекламы, смело создавайте запрос на добавление нового плагина для этого.

### Поддерживаемые плагины

- `"xiaomi"` Все датчики Bluetooth Xiaomi, включая
  - [Датчик для ухода за цветами](https://xiaomi-mi.com/sockets-and-sensors/xiaomi-huahuacaocao-flower-care-smart-monitor/)
  - [Датчик температуры и влажности Mijia](https://www.banggood.com/Xiaomi-Mijia-Bluetooth-Thermometer-Hygrometer-with-LCD-Screen-Magnetic-Suction-Wall-Stickers-p-1232396.html?cur_warehouse=USA)
  - [Средство от комаров](https://www.aliexpress.com/item/32883859984.html)
- `"ruuvi-tag"` Мультисенсорный модуль [Ruuvi Tag](https://tag.ruuvi.com/) с версиями прошивки v1 и v2. **Не тестировался, пожалуйста, оставьте отзыв!**
- `"eddystone"`: маячки [Eddystone](https://github.com/google/eddystone) (данные сервиса `feaa`): кадры UID, URL, нешифрованные TLM и EID.
- `"switchbot"`: объявления термометров и гигрометров семейства SwitchBot Meter с температурой, влажностью и уровнем заряда батареи (`fd3d` или `0d00`).
- `"mi-scale"`: Xiaomi Mi Scale V1 и V2 (данные сервиса `181d` и `181b`): вес и признак того, стабилизировано ли значение.
- `"mopeka"`: датчики уровня газового баллона LPG Mopeka Pro Check (стандартный тип датчика `0x03`). `accelerationX` и `accelerationY` показывают наклон, измеренный акселерометром, в g; диапазон ограничен примерно ±0,125 g (±7 градусов). Какая ось куда направлена, зависит от того, как установлен датчик.
- `"govee"`: термометры Govee H5072 и H5075 (температура, влажность, батарея) из данных производителя `ec88`.
- `"atc"`: температура, влажность, уровень и напряжение батареи из нешифрованных объявлений ATC1441 и PVVX Custom (`181a`).
- `"magicswitchbot"`: уровень заряда батареи и статус пароля из объявлений MagicSwitchBot (данные производителя, идентификатор компании `0x0502`). Устройство можно переключать командой `runMagicSwitchBotAction`, см. [Управление устройствами](#controlling-devices).
- `"igrill"`: находит Weber iGrill mini по объявленному 128-битному UUID сервиса. Включите **Разрешить создание устройств без рекламируемых данных** и **Принимать новые устройства**, чтобы записать первое объявление. Объявление содержит только идентификацию и RSSI; температуры не считываются.
- `"cycling-power"`: датчики с сервисом Cycling Power (`1818`), см. [Мощность при езде на велосипеде](#cycling-power). Включите **Разрешить создание устройств без рекламируемых данных**, если датчик не передает данных.
- `"parrot"`: датчики растений Parrot Flower Power, см. [Parrot Flower Power](#parrot-flower-power). Включите **Разрешить создание устройств без рекламируемых данных**, если датчик не передает данных.
- `"comet-blue"`: термостаты Eurotronic Comet Blue: считывание температуры и изменение уставок, см. [Управление устройствами](#controlling-devices).
- `"bthome"` Датчики, использующие протокол [BTHome](https://bthome.io) . На данный момент это ограничено следующими устройствами: `v2` Протокол был пересмотрен и не поддерживает зашифрованные пакеты.
- `"qingping"`: датчики температуры и влажности Qingping, которые передают свои значения как данные сервиса с UUID `fdcd` (температура, влажность, батарея).

Для Mopeka выберите плагин `mopeka` и включите **Accept new devices**, пока датчик обнаруживается. Датчик передает только данные производителя; плагин запрашивает их явно, поэтому они принимаются, несмотря на фильтрацию по сервисам. Многие другие устройства используют тот же идентификатор компании (`0x0059`, Nordic Semiconductor); они не записываются, поскольку устройство, которое проходит фильтр только через свои данные производителя, записывается только плагином, который его понимает. При использовании сервера сканирования на другом компьютере `blerp.js` должен быть обновлен для этого.

Плагин создает `levelRaw` (необработанное ультразвуковое показание без калибровки), `temperature` (°C), `batteryVoltage` (V), `battery` (оценка CR2032) и `readingQuality` (0: нет действительного эхо-сигнала, 1: низкое, 2: среднее, 3: высокое). Показание с качеством 0 сбрасывает необработанный уровень до `null`; заряд батареи и температура при этом по-прежнему обновляются. Для преобразования необработанного показания в процент заполнения, объем или вес требуется калибровка для конкретной емкости и ее содержимого. Стандартная раскладка Pro Check проверена по [ESPHome](https://github.com/esphome/esphome/blob/dev/esphome/components/mopeka_pro_check/mopeka_pro_check.cpp) и [mopeka-iot-ble](https://github.com/Bluetooth-Devices/mopeka-iot-ble/blob/main/src/mopeka_iot_ble/parser.py). Другие типы датчиков Mopeka этим плагином не обрабатываются.

Для Govee H5072 или H5075 выберите плагин `govee`. Термометры передают свои измерения как данные производителя с идентификатором компании `0xec88`, за которыми следует блок Apple iBeacon, не содержащий значений датчика. Плагин явно запрашивает эти данные производителя. Пока плагин включен, сканирование сообщает рекламные пакеты и ответы на сканирование всех устройств отдельно (`NOBLE_REPORT_ALL_HCI_EVENTS` из noble), даже если отслеживаются все сервисы, поэтому ответ на сканирование iBeacon не может заменить измерение. Для этого сервер сканирования на другом компьютере требует актуальной версии `blerp.js`. Сканеры, которые передают только последний блок данных производителя (например, некоторые другие бэкенды Bluetooth), не могут предоставить измерение.

При использовании прошивки pvvx выберите **ATC1441** или **PVVX (Custom)** в настройках прошивки и выберите плагин `atc`. Эти форматы передают температуру, влажность и заряд батареи в одном пакете. Сканер должен предоставлять MAC-адрес Bluetooth и передавать данные сервиса `181a`. Плагин `xiaomi` остается доступным для режима MiBeacon, в котором пакет с зарядом батареи может приходить отдельно от температуры и влажности.

#### Зашифрованные устройства Xiaomi MiBeacon

Чтобы считывать аутентифицированные рекламные пакеты Xiaomi MiBeacon v4 или v5, выберите плагин **Xiaomi** и введите 32-значный шестнадцатеричный bindkey в настройках устройства (значок шестеренки на вкладке **Devices**). Используйте bindkey, назначенный при сопряжении или настройке датчика. Bindkey хранится в зашифрованном виде в объекте устройства. Без bindkey зашифрованные рекламные пакеты игнорируются. Bindkey, введенные в настройках предыдущих версий, переносятся в устройства.

Для термометров, которые передают MiBeacon v2 или v3, введите 24-значный bindkey Xiaomi. Эти версии прошивки передают показания в зашифрованном виде, но без тега аутентификации, поэтому адаптер проверяет структуру пакета и принимает только показания температуры, влажности и заряда батареи в пределах их обычных диапазонов. События контакта и другие события из кадров v2 и v3 не декодируются; исключение составляют только события кнопок диммеров Yeelight (см. ниже).

Датчик двери и окна Xiaomi Door and Window Sensor 2 (MCCGQ02HL) публикует `contactOpen` и `doorLeftOpen` на основе событий контакта. Он передает их в зашифрованном виде, поэтому ему нужен свой bindkey. Пакет, который содержит только статус, не включает состояние двери.

Диммеры Yeelight YLKG07YL и YLKG08YL публикуют нажатия и повороты как `dimmerAction`; повороты также устанавливают `dimmerSteps`. Введите шестнадцатеричный bindkey устройства: 24-значный ключ для исходных диммеров MiBeacon v3. Более новые диммеры YLYKQ-0004 и YLYKQ-0005 передают аутентифицированные кадры MiBeacon v5 и принимают либо 32-значный, либо 24-значный ключ, который адаптер дополняет для v5.

#### Устройства, которые больше не принимаются

Состояние `rssi` сохраняет последнее значение, когда устройство пропало. С настройкой **Reset RSSI after inactivity \[s]** оно устанавливается в 0, если за это время от устройства ничего не получено. Следующий рекламный пакет сразу записывает уровень сигнала заново. Выбирайте время, заметно большее интервала, с которым устройство отправляет данные.

#### Обнаружение присутствия

На вкладке **Devices** значок шестеренки у устройства открывает его настройки. Если **Presence detection** включено, устройство получает состояние `present`. Каждый полученный пакет увеличивает счетчик на единицу, а пока пакеты не поступают, счетчик уменьшается. Устройство считается присутствующим, когда счетчик достигает значения **Packets until present** (по умолчанию 3), и отсутствующим, когда счетчик падает до нуля, но не позднее чем через **Time without packets until absent** (по умолчанию 60 с) после последнего пакета. Выбирайте значения, соответствующие частоте отправки данных вашим устройством. После перезапуска адаптера каждое устройство начинает работу в статусе отсутствующего.

#### Батарея Mi Flora

Датчик растений не передает уровень заряда батареи, поэтому адаптер должен подключиться к нему. Включите **Read battery once a day** в настройках устройства (значок шестеренки на вкладке **Devices**). Состояние `battery` обновляется раз в сутки, пока датчик принимается; после неудачной попытки адаптер повторяет ее через 15 минут. Для этого требуется Bluetooth-источник ble-gateway.

#### Перезапуск питания

Датчики мощности (шатуны, педали, умные тренажеры) передают свои значения только через соединение. Выберите плагин **Cycling Power**, добавьте датчик и включите **Measure cycling power** в его настройках (значок шестеренки на вкладке **Devices**). Пока датчик принимается, адаптер подключается и записывает мгновенную мощность в `cyclingPower`. Если в течение 10 с значения не поступают, соединение разрывается. Для работы необходим Bluetooth-источник ble-gateway.

#### Parrot Flower Power

Датчик передает свои значения только через соединение. Выберите плагин **Parrot Flower Power**, добавьте датчик и включите **Read values every 15 minutes** в его настройках (значок шестеренки на вкладке **Devices**). Затем адаптер записывает `moisture`, `temperature`, `sunlight` (суточный интеграл освещенности) и `battery`; после неудачной попытки он повторяет ее через 5 минут. Для работы необходим Bluetooth-источник ble-gateway.

#### Удаление старых устройств

На вкладке **Devices** кнопка **Delete old devices** удаляет все устройства, которые не получали данных в течение заданного числа дней (по умолчанию 30), после запроса подтверждения. Устройства, назначенные комнате, функции или другому перечислению, а также устройства, состояния которых имеют настройки другого адаптера (например, history), сохраняются. Устройство, которое было только переименовано, не сохраняется.

#### Часы LYWSD02

Часы можно установить вручную (см. [Управление устройствами](#controlling-devices)) или автоматически раз в сутки: включите **Set the clock automatically** в настройках устройства (значок шестерёнки на вкладке **Devices**). Адаптер устанавливает время своего хоста при получении часов, повторяет это при начале и окончании летнего времени, при неудаче пробует снова через 15 минут и записывает время в `lastTimeSync`. Часы поддерживают только часовые пояса с целым числом часов: для остальных адаптер выводит одно предупреждение и не подключается. Настройка появляется для устройств, которые по своим данным были распознаны как LYWSD02; нужны плагин **Xiaomi** и источник Bluetooth ble-gateway.

#### Часы термометров с прошивкой pvvx

Опция **Set the clock automatically** доступна также для термометров с [прошивкой pvvx](https://github.com/pvvx/ATC_MiThermometer), для моделей, которые умеют показывать время. Адаптер проверяет прошивку через соединение, устанавливает местное время своего хоста и записывает его в `lastTimeSync`. Термометр не знает часовых поясов: при начале или окончании летнего времени часы устанавливаются заново, как только термометр будет получен. Нужен источник Bluetooth ble-gateway, а термометр с PIN-кодом недоступен.

Настройка появляется для устройств плагина `atc`, а также для устройств плагина **BTHome**, которые передают стандартное имя прошивки (например, `ATC_123456` с окончанием MAC-адреса). Она не появляется для термометра с изменённым именем, который передаёт BTHome, и в режиме MiBeacon: переключите его на **PVVX (Custom)** и выберите плагин `atc`, пока устройство не будет получено один раз.

#### Управление устройствами

Некоторые плагины могут управлять устройствами. Они подключаются к устройству через адаптер [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway), поэтому Bluetooth-источник должен быть задан как **Shared with other adapters (ble-gateway)**. ble-gateway подключается через Bluetooth-адаптер своего хоста или через удаленный радиомодуль, поддерживающий соединения. Команды отвечают `{ result }` или `{ error }`.

**SwitchBot Bot** (плагин `switchbot`):

```js
sendTo('ble.0', 'switchBot', { address: 'AA:BB:CC:11:22:33', action: 'press' }, answer => {
    log(JSON.stringify(answer)); // { result: { action: 'press' } } or { error: '...' }
});
```

Доступны действия `press`, `on`, `off` и `stop`. Боты, защищенные паролем, не поддерживаются.

**LYWSD02 clock** (плагин `xiaomi`):

```js
sendTo('ble.0', 'syncLywsd02Clock', { address: 'AA:BB:CC:11:22:33' }, answer => {
    log(JSON.stringify(answer)); // { result: { time: 1767323045000 } } or { error: '...' }
});
```

Устанавливает часы Xiaomi LYWSD02 с заводской прошивкой на время и часовой пояс хоста ioBroker. Часовые пояса со сдвигом на полчаса устройство не поддерживает. Адаптер не делает этого самостоятельно, вызывайте эту функцию из скрипта по расписанию, например раз в сутки.
**Термостаты Comet Blue** (плагин `comet-blue`):

```js
sendTo('ble.0', 'readCometBlue', { address: 'AA:BB:CC:11:22:33', pin: '0' }, answer => {
    log(JSON.stringify(answer)); // { result: { temperature: 21.5, manualSetpoint: 18, ecoSetpoint: 17, comfortSetpoint: 20, battery: 77 } }
});
sendTo('ble.0', 'setCometBlueSetpoints', { address: 'AA:BB:CC:11:22:33', pin: '0', manualSetpoint: 20.5 });
```

`pin` - PIN-код термостата в виде строки (`'0'`, если он не был задан). Уставки `manualSetpoint`, `ecoSetpoint` и `comfortSetpoint` принимают значения от 8 до 28 °C с шагом 0,5; меняются только указанные. Значения считываются по запросу и не сохраняются в состояниях.

**MagicSwitchBot** (плагин `magicswitchbot`):

```js
sendTo('ble.0', 'runMagicSwitchBotAction', { address: 'AA:BB:CC:11:22:33', action: 'push', pin: '123456' }, answer => {
    log(JSON.stringify(answer)); // { result: { action: 'push' } } or { error: '...' }
});
```

Доступны действия `on`, `off` и `push`. `pin` - шестизначный PIN-код устройства; если PIN не задан, не указывайте его. Ответ приходит, когда устройство приняло действие. Команды для одного и того же устройства выполняются последовательно.

#### Зашифрованные устройства BTHome

Чтобы читать зашифрованные объявления BTHome v2, выберите плагин **BTHome** и введите bindkey в настройках устройства (значок шестеренки на вкладке **Devices**). Bindkey состоит из 32 шестнадцатеричных цифр и может быть введен также в формате UUID, который используется инструментами BTHome. Bindkey хранится в объекте устройства в зашифрованном виде. Bindkey, введенные в настройках предыдущих версий, переносятся в устройства.

Адаптер проверяет подлинность каждого пакета (AES-128-CCM, см. [спецификацию BTHome](https://bthome.io/encryption/)) и принимает только пакеты с большим счетчиком, чем у предыдущего. Счетчик хранится в памяти и начинается заново после перезапуска. Устройства без bindkey продолжают отправлять незашифрованные данные, как и раньше. Для устройства с bindkey незашифрованные и не прошедшие проверку пакеты игнорируются. Сканер должен передавать настоящий Bluetooth MAC-адрес устройства.

#### Датчик температуры и влажности Xiaomi LYWSD03MMC

Штатная прошивка датчика отправляет зашифрованные измерения Xiaomi. Для пассивного считывания без bindkey прошейте пользовательскую прошивку [ATC\_MiThermometer](https://github.com/pvvx/ATC_MiThermometer) и настройте ее на отправку незашифрованного BTHome v2.

1. Сверьте версию аппаратного обеспечения датчика со списком устройств проекта ATC\_MiThermometer. Следуйте его инструкциям для этой версии, включая особые шаги для первого обновления.
2. На устройстве с Bluetooth откройте [TelinkMiFlasher](https://pvvx.github.io/ATC_MiThermometer/TelinkMiFlasher.html) в браузере с поддержкой Web Bluetooth. Подключитесь к термометру и следуйте [инструкциям по обновлению прошивки](https://github.com/pvvx/ATC_MiThermometer#flashing-or-updating-the-firmware-ota).
3. После перезапуска датчика переподключитесь во flasher. Установите тип объявлений **BTHome v2**, оставьте шифрование объявлений выключенным и сохраните настройки.
4. В настройках экземпляра выберите плагин **BTHome** и сохраните. Включите **Accept new devices** (или используйте **Scan for devices** на вкладке Devices) и дождитесь следующего объявления датчика. Адаптер создаст состояния температуры, влажности и заряда батареи под Bluetooth-адресом датчика.

Во время записи держите датчик рядом со сканером.

## Кредиты

Этот адаптер был бы невозможен без большой работы @AlCalzone (<https://github.com/alcalzone>), который создал предыдущие выпуски этого адаптера.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### __WORK IN PROGRESS__
- (SimonFischer04) The clock of thermometers with pvvx firmware can be set automatically once a day, switched on per device. This clock and the one of the LYWSD02 are also set when daylight saving time begins or ends
- (SimonFischer04) The clock of the LYWSD02 can be set automatically once a day, switched on per device
- (SimonFischer04) Removed the setting **Further plugins**: all plugins are in the list, `mi-flora` became `xiaomi`
- (SimonFischer04) `info.driverState` shows `driverError` when the Bluetooth driver cannot be loaded, and the log names Node.js version and platform
- (SimonFischer04) Added the plugin `cycling-power`: instantaneous power of cycling power sensors through ble-gateway (#376)
- (SimonFischer04) Added the plugin `parrot`: values of the Parrot Flower Power through ble-gateway (#53)
- (SimonFischer04) Delete devices that were not received for a long time, in the tab **Devices** (#306)
- (SimonFischer04) The message `The value of "offset" is out of range` of the Bluetooth library is logged as debug instead of error (#697)
- (SimonFischer04) Bindkeys of Xiaomi and BTHome sensors are set per device in the tab **Devices**; entries of the former tables are taken over
- (SimonFischer04) Read the battery of the Mi Flora plant sensor through ble-gateway, switched on per device (#106)
- (SimonFischer04) Optional reset of the RSSI to 0 for devices that are no longer received (#757)
- (SimonFischer04) Presence detection per device, set up in the tab **Devices**: state `present` (#29)
- (SimonFischer04) `xiaomi`: set the clock of the LYWSD02 through ble-gateway (`syncLywsd02Clock`) (#259)
- (SimonFischer04) Added the plugin `comet-blue`: read and set the temperatures of Comet Blue thermostats through ble-gateway (#21)
- (SimonFischer04) `mopeka`: tilt of the sensor (`accelerationX`, `accelerationY`) (#890)
- (SimonFischer04) `switchbot` controls the SwitchBot Bot through ble-gateway (`switchBot`: press, on, off, stop) (#366)

### 1.3.0 (2026-12-18)
- (SimonFischer04) Plugins can offer commands that control devices through ble-gateway; `magicswitchbot` switches the MagicSwitchBot (`runMagicSwitchBotAction`: on, off, push) (#533)

### 1.2.0 (2026-12-17)
- (SimonFischer04) Xiaomi: soil moisture values above 100 % (faulty readings of the Flower Care) are ignored and no longer overwrite the last valid value (#395)
- (GermanBluefox) A device that passes the service filter only through its manufacturer data is recorded only by a plugin that understands it, not as raw data by the default plugin
- (SimonFischer04) Added the plugin `mopeka` for Mopeka Pro Check LPG tank sensors (raw level, temperature, battery) (#890)
- (SimonFischer04) Added the plugin `govee` for the Govee thermometers H5072 and H5075 (temperature, humidity, battery); while the plugin is enabled, the scan reports advertisements and scan responses separately, so their manufacturer data is kept when a scan response with iBeacon data follows (#862)
- (SimonFischer04) Xiaomi: a status-only or incomplete frame no longer hides the following measurements of the same device for an hour, e.g. the MiBeacon mode of the pvvx firmware; a device stays recognized for an hour after its last valid event (#750)
- (SimonFischer04) Added the plugin `atc` for thermometers with the ATC1441 or PVVX Custom format of the pvvx firmware (temperature, humidity, battery, battery voltage) (#750)
- (SimonFischer04) Added the plugin `magicswitchbot` for MagicSwitchBot devices: battery level and password status from the advertisements (#533)
- (SimonFischer04) Xiaomi: button and rotation events of the Yeelight YLKG07YL and YLKG08YL dimmers (`dimmerAction`, `dimmerSteps`), including short 24-digit bindkeys for MiBeacon v5 (#52)
- (SimonFischer04) Added the plugin `igrill`: the Weber iGrill mini is recognized by its advertised service (temperatures are not read yet) (#165)
- (SimonFischer04) Xiaomi: thermometers that send encrypted MiBeacon v2 or v3 (24-digit bindkey) are decoded: temperature, humidity and battery (#371)
- (SimonFischer04) BTHome: encrypted BTHome v2 advertisements are decoded with a bindkey per device (setting **BTHome bindkeys**)
- (SimonFischer04) Plugins can ask for the manufacturer data of a company identifier although services are monitored (local scan, scan server, ble-gateway and pushed advertisements); the Ruuvi Tag formats 3 and 5, which carry no service, are received again, and a valid frame is no longer hidden by an earlier unrelated frame of the same device (#377)
- (SimonFischer04) Xiaomi: authenticated MiBeacon v4 and v5 advertisements are decoded with a bindkey per device (setting **Xiaomi MiBeacon bindkeys**); the Xiaomi Door and Window Sensor 2 reports `contactOpen` and `doorLeftOpen` (#459, #371)
- (SimonFischer04) Xiaomi: advertisements with optional I/O capabilities (e.g. the LYWSD02) are decoded correctly, truncated advertisements no longer produce partial values (#365)
- (SimonFischer04) Xiaomi: when a scan result contains several MiBeacon frames, the latest value of each measurement is used (#518)
- (SimonFischer04) The compiled `build/` directory is no longer tracked in Git (`common.nogit` is set); build from source with `npm ci` and `npm run build`
- (SimonFischer04) Added the plugin `eddystone` for Eddystone beacons (UID, URL, TLM and EID frames) (#655)
- (SimonFischer04) Added the plugin `switchbot` for SwitchBot Meter thermometers (temperature, humidity, battery) (#694)
- (SimonFischer04) Added the plugin `mi-scale` for the Xiaomi Mi Scale V1 and V2 (#148, #398)
- (SimonFischer04) Documented how to set up the Xiaomi LYWSD03MMC with the ATC_MiThermometer firmware and BTHome v2

### 1.1.0 (2026-12-16)
- (GermanBluefox) Apps and other adapters can deliver BLE advertisements via `sendTo` (`gateway:advertisements`, the message of ble2), in addition to the Bluetooth source; the ioBroker.visu app for Android does it while it is connected locally
- (GermanBluefox) New Bluetooth source "None": the instance records only advertisements that apps and other adapters deliver
- (XHunter74) Added the plugin `qingping` for Qingping temperature and humidity sensors
- (GermanBluefox) BTHome: the object IDs 0x55 to 0x67 are read (e.g. signed counts, power and current, direction, precipitation, light level, volume storage), as well as the button events `hold_press` and `hold_release` (#875)
- (GermanBluefox) BTHome: an unknown object ID no longer discards the whole advertisement; the values before it are recorded
- (GermanBluefox) BTHome: states with spaces or brackets in their name (e.g. `distance_mm`, `uv_index`, `battery_charging`) get their values now; the empty old states (e.g. `distance (mm)`) can be deleted
- (GermanBluefox) BTHome: values are rounded to the precision of the protocol (25.06 instead of 25.060000000000002)
- (GermanBluefox) Xiaomi: the mosquito repellent reports whether it is switched on (`switch`) and what is left of its tablet (`consumable`); the old states `unknown_0x1012` and `unknown_0x1013` can be deleted (#754)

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