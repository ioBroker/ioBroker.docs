---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nmea/README.md
title: ioBroker.nmea
hash: Up/u3aKNAJVf9LJWRwlDDk2CwbYDQwaB+CVVNnLd5r4=
---
![Логотип](../../../en/adapterref/iobroker.nmea/admin/nmea.png)

# ioBroker.nmea

Этот адаптер позволяет подключать ioBroker к яхтенной шине NMEA-2000.

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

Для использования этого адаптера вам потребуется оборудование, способное считывать данные с шины NMEA-2000 и преобразовывать их в последовательный порт:

- [Actisense NGT-1 (USB)](https://actisense.com/products/ngt-1-nmea-2000-to-pc-interface/)
- [Actisense NGX1-USB (USB)](https://actisense.com/products/nmea-2000-gateway-ngx-1/)
- или [Raspberry PI с PiCAN-M](https://www.skpang.co.uk/collections/hats/products/copy-of-pican-m-with-can-bus-micro-c-and-rs422-connector-no-smps)
- [Yacht Devices YDWG-02/03](https://www.yachtd.com/products/wifi_gateway.html)
- [Yacht Devices YDEN-02/03](https://www.yachtd.com/products/ethernet_gateway.html)
- или [Orca Core](https://getorca.com/orca-core) по сети и только для чтения, см. [ниже](#orca-core)

PiCAN-M может работать с Raspberry Pi 4 и [5](https://copperhilltech.com/blog/testing-pican-can-bus-hats-with-the-raspberry-pi-5/) .

![Виджеты](../../../en/adapterref/iobroker.nmea/img/widgetExamples.png)

В одном представлении vis-2 виджет "NMEA Complex" отображается четыре раза, при этом каждый экземпляр показывает один параметр: ветер, компас, руль и автопилот.

![Виджеты vis-2: ветер, компас, руль, автопилот](../../../en/adapterref/iobroker.nmea/img/vis2-widget-instruments.png)

[Объяснение на YouTube](https://youtu.be/flp_-mypbRU?si=k0lp95OukQ88LBxj)

## Как использовать его на Raspberry PI с PiCAN-M

PiCAN M — это компактная дополнительная плата, разработанная для Raspberry Pi 3/4. Она позволяет подключать к Raspberry Pi сети NMEA2000 и NMEA0183. Питание платы может осуществляться от внешнего источника 12 В. Кроме того, при использовании с платой PiCAN-M она предоставляет возможность питания Raspberry Pi напрямую через шину NMEA2000.

**В плате PiCAN-M отсутствует надлежащая защита от обратной полярности при напряжении питания 12 В. При работе от внешнего источника питания 12 В необходимо установить предохранитель на 1 А в линию питания.**

В связи с высокими требованиями Raspberry Pi к питанию, мы рекомендуем использовать внешний источник питания (не менее 3 А). Питание по протоколам NMEA2000 и USB может осуществляться параллельно без проблем.

### Установка

Более подробная информация содержится в главе 3 [Руководства пользователя PiCAN-M](img/pican-m_UGB_10.pdf) , но вот краткое изложение:

Редактировать файл `/boot/config.txt` (с `sudo nano /boot/config.txt`) и добавьте следующие строки в конец файла:

```
enable_uart=1
dtparam=i2c_arm=on
dtparam=spi=on
dtoverlay=mcp2515-can0,oscillator=16000000,interrupt=25 
```

Отключить вывод на консоль UART:

- начать в командной строке `sudo raspi-config`
- перейти к `3 Interface Options`
- идти `I5 Serial Port`
- Запрещать `shell accessible over serial` и `serial port hardware enabled`
- Выход из `raspi-config` и перезагрузить

Установите can-utils

```shell
sudo apt-get install can-utils
```

## Actisense NGT-1

Устройство Actisense NGT-1 отображается в Windows или Linux без каких-либо дополнительных драйверов. Оно отображается как последовательный порт 'COMn' (Windows) или ttyN (Linux).

## ЙДЕН, ЙДВГ

Включите сервер N2 с протоколом TCP и двунаправленным режимом.

![YDWG](../../../en/adapterref/iobroker.nmea/img/yacht-devices.png)

Протокол UDP тоже мог бы подойти, но шлюз непрерывно отправляет данные в сеть, поэтому шина может быть перегружена.

## Orca Core

Адаптер читает Orca Core по сети двумя способами:

- в качестве единственного источника: выберите _Orca Core_ в качестве типа оборудования;
- вместе со шлюзом: включите _Также читать Orca Core_. Приоритет у шлюза, а из Orca Core поступают только те данные, которые шлюз не передаёт в течение 10 секунд: отдельное значение, судно или все данные, если шлюз вышел из строя.

Orca Core должен находиться в той же сети, что и ioBroker. Если в настройках не указан адрес, адаптер ищет Orca Core через mDNS; если его не удаётся найти, например, в другой подсети, введите его IP-адрес. Состояние `info.orcaCore` показывает, подключено ли устройство.

Используются следующие данные: позиция, спутники, курс и скорость относительно грунта, пеленг, склонение, скорость поворота, крен и дифферент, ветер, глубина, скорость относительно воды, температура воды, руль, аккумуляторы, дата и время, путь до путевой точки, а также цели AIS с их подробными данными. Они попадают в те же состояния, что и данные шлюза, поэтому виджеты, сигнализация якорной стоянки и картплоттер marine-nav работают с ними. Если несколько устройств передают одно и то же значение, используется значение, рассчитанное Orca Core.

- **Адаптер только читает.** Для автопилота, медиаплеера и собственных значений для шины (страница "Simulate") требуется шлюз.
- **На якоре** Orca Core может удерживать позицию, хотя судно смещается, пока расстояние не достигнет примерно 10 м. Поэтому сигнал якорной стоянки срабатывает позже: лучше использовать позицию шлюза или дополнительную позицию.
- Orca не публикует описание интерфейса. Он известен по проектам [signalk-orca-core](https://github.com/trondhindenes/signalk-orca-core) (Trond Hindenes) и [OrcaCore2-AnchorWatch](https://github.com/tvangaalen/OrcaCore2-AnchorWatch) (tvangaalen), а обновление Orca Core может его изменить. Значения, которые адаптер не распознаёт, записываются в журнал с уровнем `debug`.

## Все

- Закодировать код
- АИС
- Выясните, почему были отправлены данные с адреса 100.
- Интеграция [iKonvert NMEA 2000](https://digitalyachtamerica.com/product/ikonvert-usb/)
- Интеграция модуля [Shipmodul MiniPlex-3-N2K](https://www.shipmodul.com/products.html)

## Моделирование данных

Вы можете передавать данные с внешних датчиков на шину NMEA2000. Фактически, вы можете только имитировать данные об окружающей среде, такие как температура, влажность, давление.

С флагом `Combined environment` Вы можете указать номер PGN, который будет использоваться для измерения температуры, влажности и давления:

- Если вы снимете выделение с флага `Combined environment` Таким образом, для измерения температуры будет использоваться PGN 130314, для измерения влажности — PGN 130313, а для измерения давления — PGN 130314.
- Если вы выберете флаг `Combined environment` Таким образом, все три значения будут отправлены в формате PGN 130311 вместе с другими возможными значениями параметров окружающей среды.

## Часовой пояс

Существует возможность установить часовой пояс по GPS-координатам. Для этого необходимо включить соответствующую опцию в настройках адаптера и разрешить её использование. `iobroker` Пользователь выполняет команду: `sudo visudo`

```
iobroker ALL=(ALL) timedatectl set-timezone
```

## Автопилот

На самом деле поддерживается только один автопилот: Raymarine.

Разработка Simrad/Navico/B\&G еще не завершена.

### Включён ли он?

`autoPilot.available` имеет значение `true`, пока автопилот передаёт данные и может управлять рулём. Компас автопилота Raymarine Evolution получает питание из шины и продолжает работать в режиме "Standby", когда привод выключен. nmea распознаёт это по углу руля, который в этом случае отсутствует. Пока шина молчит, состояние сохраняет последнее значение.

### Отображение уровня ветрового давления

Для устройств Raymarine, которые отображают "ориентир пилотного ветра" (PGN 65345), адаптер сохраняет исходный угол в радианах. `seatalkPilotWindDatum.windDatum` (Это каноническое значение, которое автопилот считывает при изменении угла ветра, поэтому оно должно оставаться в радианах).

Кроме того, предусмотрено удобное состояние только для чтения. `seatalkPilotWindDatum.windDatumDisplay` создано. Оно отображает угол точно так же, как и пилотный столик Raymarine:

- `0…180°` → правый борт, `180…360°` → порт,
- каждый как `≤180°` значение плюс дополнительная буква, зависящая от языка (например, значение `230°` показано как `130°P` на английском и `130°B` (на немецком языке). `0°` (прямо вперед) и `180°` (прямо за кормой) не имеют бортового письма.

Использовать `windDatumDisplay` для визуализации и `windDatum` для расчетов/автоматизации.

## Веб-компоненты

Помимо виджетов vis-2 и виджетов устройств, адаптер предлагает веб-компоненты для Aura и других хостов (`common.webComponents`, `admin/webcomponents/`). Каждый из них представляет собой один модуль и показывает то же, что и соответствующий нативный виджет. Картплоттер находится в адаптере [marine-nav](https://github.com/ioSofting/ioBroker.marine-nav), который отображает судно из nmea:

| Ярлык                      | Шоу                                                                                                                                                                                                          | Настройки                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `iob-nmea-wind`            | Ветроизмерительные приборы: кажущийся и истинный ветер, курс, курс, заход на посадку и снос, предпосылочная скорость, целевая скорость ветра, скорость ветра на попутном ветре, скорость ветра на юге и юге. | например, история изменения направления ветра, зона попутного ветра, единица измерения скорости, настройка паруса. |
| `iob-nmea-history-chart`   | График состояния в реальном времени с линиями минимального/среднего/максимального значений, заполняемый на основе истории по умолчанию.                                                                      | состояние, метка, единица измерения, временной интервал, ось Y, линии, десятичные знаки, цвет                      |
| `iob-nmea-autopilot`       | Режим автопилота, фиксированный курс, руль направления и кнопки управления (значительные изменения требуют подтверждения).                                                                                   | например, AWA, рулевая планка                                                                                      |
| `iob-nmea-ais-radar`       | Система AIS наводит курсор на собственную лодку на морской карте, используя траектории и векторы центра тяжести.                                                                                             | экземпляр, диапазон, скрыть после, векторы, курс вверх, собственный MMSI                                           |
| `iob-nmea-anchor-position` | На карте отображаются сигналы тревоги: якорь, лодка, качели, рельсы и якорь; в диалоговом окне устанавливается якорь и сигнал тревоги.                                                                       | например, положение якоря/лодки, длина цепи, глубина при сбросе, стиль карты.                                      |
| `iob-nmea-instrument`      | До четырех значений, как на морском приборе, по одному за раз.                                                                                                                                               | по значению: штат, название, единица измерения, цифры, цвет, знак плюс, изменение мигания                          |
| `iob-nmea-compass`         | Компас с указанием курса относительно земли, истинного направления ветра и руля направления (окно «Навигация» виджета vis-2 «Комплекс»)                                                                      | например, руль                                                                                                     |
| `iob-nmea-rudder`          | Индикатор угла руля, позволяющий увеличить масштаб при малых углах (окно «Руль» виджета «Комплекс» в vis-2).                                                                                                 | экземпляр, полный диапазон, порог масштабирования, гистерезис                                                      |

Источники находятся в `src-webcomponents/`; `npm run build:wc` строит их.

## Используемые состояния

admin запрашивает у каждого экземпляра, с помощью сообщения `getStateUsages`, какие состояния он использует, и показывает их в браузере объектов (вкладка "Usage") и перед удалением объекта. nmea называет чужие состояния в своих настройках: источники симуляции (чтение; не активны, когда симуляция выключена), вспомогательная позиция сигнализации якоря (чтение, её изменение проверяется относительно радиуса тревоги) и длина цепи трекера якоря (чтение, её изменение фиксирует постановку на якорь и позицию дна; устанавливается в 0, когда лодка движется с выпущенной цепью).

## Собственная лодка в AIS

Собственный транспондер AIS также передает данные на шину и сообщает о лодке, как о любом другом судне. nmea распознает его и игнорирует его сообщения: лодка не является целью AIS ни в объектах, ни на карте, радаре или в Signal K. Если она все же появляется, укажите её MMSI в настройках.

Название, MMSI и позывной судна находятся в `info.boatName`, `info.mmsi` и `info.callSign`: они берутся из настроек или, если поле там пустое, из транспондера. Картплоттер marine-nav показывает название над своими приборами, а Signal K передаёт его другим программам.

Что представляет собой лодка, также берется оттуда:

| Состояние                  | Содержание                                                                                                                                                                                  |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.boatType`            | `sail` или `motor`                                                                                                                                                                          |
| `info.catamaran`           | `true` для двухкорпусных судов, парусных или моторных лодок. Если в настройках это не указано: AIS не знает катамаранов, но яхта, ширина которой почти вдвое меньше длины, является таковой |
| `info.length`, `info.beam` | м                                                                                                                                                                                           |
| `info.draft`               | м. Только транспондеры класса A передают её, поэтому обычно её нужно вводить в настройках                                                                                                   |

Неизвестное значение обозначается как `null`.

## Подменяющие значения

Если датчик выходит из строя по пути или шлюз вообще недоступен, nmea может продолжить работу со значениями из других источников: ветер от метеослужбы, позиция, курс и скорость второго GPS и так далее. Включите это в настройках на вкладке "Подменяющие значения" и укажите, откуда брать значения. Если у значения несколько источников, используется первый из них, имеющий актуальное значение.

| Значение                    | Состояние                    | Без собственного источника                                  |
| --------------------------- | ---------------------------- | ----------------------------------------------------------- |
| Скорость кажущегося ветра   | `windData.windSpeedApparent` | рассчитывается по истинному ветру                           |
| Угол кажущегося ветра       | `windData.windAngleApparent` | рассчитывается по истинному ветру                           |
| Скорость истинного ветра    | `windData.windSpeedTrue`     | рассчитывается по кажущемуся ветру                          |
| Направление истинного ветра | `windData.windDirectionTrue` | рассчитывается по кажущемуся ветру                          |
| Курс (истинный)             | `vesselHeading.headingTrue`  | компас автопилота, иначе курс над грунтом, начиная с 1,5 уз |
| Курс над грунтом            | `cogSogRapidUpdate.cogTrue`  | курс, начиная с 1,5 уз относительно воды                    |
| Скорость над грунтом        | `cogSogRapidUpdate.sog`      | скорость относительно воды                                  |
| Скорость относительно воды  | `speed.speedWaterReferenced` | скорость над грунтом                                        |
| Глубина воды                | `waterDepth.waterDepthTrue`  | никто                                                       |
| Позиция                     | `gnssPositionData.*`         | вспомогательная позиция сигнализации якоря                  |

Ветроизмеритель на борту, например, метеостанция, измеряет кажущийся ветер: введите его как "Скорость кажущегося ветра" и "Угол кажущегося ветра" (от носа: 0° - прямо по курсу, левый борт - отрицательные значения или значения выше 180°). Служба погоды знает истинный ветер. nmea рассчитывает другой параметр по курсу и скорости судна. Если есть оба, используется ветер, измеренный на борту, а данные службы погоды применяются только тогда, когда у ветроизмерителя нет актуального значения. Без курса направление истинного ветра рассчитать нельзя, и оно по-прежнему берётся из службы погоды.

Значения без собственного источника заменяются только на судне, которое ранее имело соответствующий датчик.

- Значение заменяется, если шина не передавала его в течение 10 секунд (настраивается), и измеренное значение снова используется, как только оно возвращается.
- Замещающие значения записываются в те же состояния, что и измеренные значения, с качеством `0x40` (замещающее значение экземпляра). Поэтому их показывает любая визуализация. Веб-компоненты для ветра, компаса и отдельного значения, а также картплоттер marine-nav помечают их `≈`.
- Значение источника используется 5 минут, а истинного ветра - 2 часа, поскольку служба погоды обновляет его редко. Срок можно задать для каждого источника. Единица измерения скорости берётся из состояния или из настроек (kn, m/s, km/h, mph, bft).
- В настройках под каждым состоянием показаны его текущее значение и время, прошедшее с последнего обновления. Неверное состояние или слишком старое для использования состояние сразу заметно.
- Если замещающего значения нет, состояние становится `null` с качеством `0x82` (датчик не подключен). Остается только последняя известная позиция.
- `substitute.active` показывает, используется ли замещающее значение, а `substitute.values` перечисляет все отсутствующие значения с их источником и временем, с которого они отсутствуют.
- Замещающие значения никогда не отправляются на шину или на сервер Signal K, а автопилот не управляет лодкой по ним.

**Ветер из сервиса погоды - это прогноз для района, а не измерение на лодке. Порывы и локальные эффекты отсутствуют.**

## Состояние системы

admin (8.4 или новее) отправляет каждому экземпляру сообщение `getHealth`, чтобы узнать, что не так, о чем знает только адаптер, и показывает это на своей странице "Health"; ошибка также передается как уведомление ioBroker. То, что шина не подключена или что состояние в настройках не существует, admin определяет сам. nmea сообщает:

| Проверять            | Степень тяжести | Когда                                                                                                                                                                                                               | Что делать                                                                                         |
| -------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `anchorPosition`     | ошибка          | вспомогательная позиция сигнала тревоги якоря не является позицией, имеет долготу и широту в неправильном порядке или находится более чем в 1 км от позиции на шине                                                 | выберите состояние, которое дает `latitude;longitude`, или ничего, чтобы использовать позицию шины |
| `anchorNotification` | ошибка          | экземпляр, который отправляет сигнал тревоги якоря, не существует или выключен                                                                                                                                      | включите его или выберите другой                                                                   |
| `tankCapacity`       | Предупреждение  | уровень бака поступает в литрах, но его вместимость не задана: на шину отправляется неверный уровень                                                                                                                | введите вместимость в симуляции                                                                    |
| `sensorFailed`       | Предупреждение  | шина подключена, но больше не передает значение, и замещающее значение используется более одной минуты                                                                                                              | проверьте датчик и его кабель                                                                      |
| `substituteSource`   | Предупреждение  | источник замещающих значений не смог помочь: у него нет пригодного значения, неизвестная единица измерения скорости, он не обновлялся в течение суток или его позиция находится более чем в 1 км от позиции на шине | выберите другое состояние или его единицу измерения                                                |

Из скрипта: `sendTo('nmea.0', 'getHealth', {}, findings => log(JSON.stringify(findings)));`

## Благодарности

Декодирование NMEA 2000 с помощью [canboatjs](https://github.com/canboat/canboatjs) , используя базу данных [CANboat](https://github.com/canboat/canboat) PGN (лицензия Apache 2.0).

<!--
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
- (@ioSofting) The data can be read from an Orca Core over the network, instead of a gateway or beside it for everything that the gateway does not deliver
- (@ioSofting) Substitute values: if a sensor fails or the gateway is not connected, the values are taken from other states, e.g. the wind of a weather service or a second GPS
- (@ioSofting) Substitute values: the apparent wind of a wind meter on board can be a source, the true wind is calculated from it; it goes before the wind of a weather service
- (@ioSofting) The settings show below every chosen state its current value and how long ago it was updated (live, details in the tooltip); a state that does not exist is marked
- (@ioSofting) The wind is calculated also without a compass, and at a wind speed of 0
- (@ioSofting) The values of the bus have the right type (number or string) instead of `mixed`, so admin offers the chart for them
- (@ioSofting) nmea reports wrong settings and failed sensors to the page "Health" of admin
- (@ioSofting) The name, the MMSI and the call sign of the boat can be entered in the settings. The own boat is no AIS target anymore, its objects are deleted
- (@ioSofting) nmea knows what the boat is: sailing or motor boat, catamaran, length, beam and draft (`info.*`), from the own AIS transponder or from the settings
- (@ioSofting) The chart plotter with route planner, track and satellite pictures is a new adapter of its own, [marine-nav](https://github.com/ioSofting/ioBroker.marine-nav). It shows the boat, the AIS targets and the autopilot of nmea
- (@ioSofting) Before nmea opens a port, it asks js-controller 8 whether another instance holds it already and names that instance in its own log. If another program holds the port of the SignalK server, the log says so too
- (@ioSofting) Autopilot: the new state `autoPilot.available` tells if it is switched on
- (@ioSofting) The own values (temperature, humidity, pressure, tanks) are sent once every 2 seconds. Before, every start sent them up to 24 times per second, also after the connection was lost, and a Yacht Devices gateway could hang
- (@ioSofting) The settings are translated completely and fit on small and large screens. The timers of the gateways and of the device announcement are the ones of the adapter and end with it
- (@ioSofting) A Yacht Devices gateway that is back does not get at once everything that waited in the meantime
- (@ioSofting) Autopilot: commands are dropped while the gateway is not connected. Before, they were sent when it was back, and the autopilot could take over the helm by itself
- (@ioSofting) Autopilot: after a command `autoPilot.heading` shows the true heading as always, not the magnetic one until the next report of the pilot
- (@ioSofting) devices widgets: a click just beside the gear opens the settings of the tile, not its big dialog

### 3.4.2 (2026-12-17)
- (@GermanBluefox) Commands to the media player, the autopilot and the anchor alarm are confirmed with ack

### 3.4.1 (2026-12-13)
- (@GermanBluefox) devices: the AIS radar widget can be shown as 2×2 tile and over the whole width of the page (one or two rows high; the full width needs devices >= 4.4.3)

### 3.4.0 (2026-12-13)
- (@GermanBluefox) admin shows which states the instance uses (message `getStateUsages`): the sources of the simulation, the auxiliary position of the anchor alarm and the chain length of the anchor tracker

### 3.3.2 (2026-12-13)
- (@GermanBluefox) Signal K: the values of the NMEA 2000 PGNs reach the Signal K server again. The mappers read the fields by their canboat names (`Speed Water Referenced`), but canboatjs delivers them by their ids (`speedWaterReferenced`), so no PGN gave a value. Also fixed: the wind with the references "True (ground referenced to North)", "True (water referenced)" and "True (boat referenced)" (now `angleTrueGround`), the date as ISO date, the fuel rate in m³/s, the tank capacity in m³, the tank types with the names of Signal K (`freshWater`, `wasteWater`, ...), the humidity as `relativeHumidity` and the trim as ratio in `drive.trimState`

### 3.3.1 (2026-12-13)
- (@GermanBluefox) A water depth of more than 11 km in PGN 128267 is no measurement (an echo sounder that finds no bottom sends e.g. 0xFFFFFFFC × 0.01 m = 42 949 672.92 m, which canboat decodes): `waterDepth.depth` and `waterDepth.waterDepthTrue` are set to null instead of 42 949 673 m, and the anchor tracker does not use it

## License
Copyright (c) 2026 ioSofting GmbH <iosofting@gmail.com>

Licensed under [CC BY-NC-ND 4.0](LICENSE) (Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International).
Commercial use needs a separate permission of the copyright holder.