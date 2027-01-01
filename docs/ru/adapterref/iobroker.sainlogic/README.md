---
chapters: {"pages":{"en/adapterref/iobroker.sainlogic/README.md":{"title":{"en":"ioBroker.sainlogic"},"content":"en/adapterref/iobroker.sainlogic/README.md"},"en/adapterref/iobroker.sainlogic/docs/en/README.md":{"title":{"en":"Guide: Fields and Cleanup"},"content":"en/adapterref/iobroker.sainlogic/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sainlogic/README.md
title: ioBroker.sainlogic
hash: tBjk01u4ub7uw42hXGnrv36pIfmfjbMaVpN6fLz7VcU=
---
![Логотип](../../../en/adapterref/iobroker.sainlogic/admin/sainlogic.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.sainlogic.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sainlogic.svg)
![Количество установок (последнее)](https://iobroker.live/badges/sainlogic-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/sainlogic-stable.svg)
![Известные уязвимости](https://snyk.io/test/github/phifogg/ioBroker.sainlogic/badge.svg)
![Тестирование и выпуск](https://github.com/phifogg/ioBroker.sainlogic/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.sainlogic

## адаптер sainlogic для ioBroker

Чтение данных с метеостанции на базе sainlogic

## Поддерживаемые устройства

По сути, подходит любое устройство на аппаратной платформе sainlogic; его прошивка обычно сообщает себя как 'EasyWeather Vx.x.x'.

Проверенные устройства:

1. ELV WS980Wifi
2. Eurochron EFWS2900 (только режим Listener)
3. Froggit WH400SE
4. Froggit DP1500 (только протокол Ecowitt)
5. Sainlogic WS3500 (только режим Listener)
6. Датчик влажности почвы WH51
7. Ecowitt GW1000
8. Froggit WH3000SE (только режим Listener)
9. Ecowitt WS3900A (режим Listener, протокол Ecowitt)

## Использование

Адаптер поддерживает два режима получения данных с вашей метеостанции:

- **Режим Listener**: метеостанция сама отправляет свои данные в адаптер (протокол WeatherUnderground или Ecowitt).
- **Режим Scheduler**: адаптер сам запрашивает данные у метеостанции с заданным интервалом (бинарный протокол WS980).

Оба режима могут быть активны одновременно.

В режиме Listener адаптер также поддерживает дополнительные датчики, которые передает ваша метеостанция, например, дополнительные каналы температуры и влажности, влажность почвы и EC почвы (WH51, WH52), обнаружение протечек, молнии, датчики PM2.5/CO2 и дождемеры. Пронумерованные каналы (например, `temp1` - `temp8`) создаются как отдельные каналы. Если у вас есть другой дополнительный датчик, создайте issue на GitHub и приложите строку данных, так как это помогает мне расширять функциональность.

### Режим Listener:

В последних версиях прошивки метеостанция поддерживает отправку данных на пользовательский сервер. Адаптер будет выполнять роль такого сервера. Настройка включает два шага:

#### Настройка метеостанции

Используйте приложение 'WS View' на мобильном устройстве для настройки метеостанции. Задайте следующие параметры пользовательского сервера:

- Server: IP-адрес или имя хоста вашего сервера ioBroker
- Path: любое значение, главное запомните его для настройки адаптера
  _Примечание:_ на некоторых станциях доказано, что работает добавление вопросительного знака в конце пути. На других станциях это не требуется. Лучше попробовать оба варианта.
- Port: любое число от 1024 до 65000 (по умолчанию 45000), должно быть уникальным и свободным в вашей системе ioBroker
- Station ID: не используется
  _Примечание:_ некоторые станции все равно требуют указания какого-либо значения
- Station Key: не используется
  _Примечание:_ некоторые станции все равно требуют указания какого-либо значения
- Protocol Type: WeatherUnderground или Ecowitt (должен совпадать с протоколом, выбранным в адаптере)
- Upload Interval: любое значение, поддерживаемое вашей метеостанцией

Протокол Ecowitt обычно передает больше полей (например, состояние батарей, дополнительные датчики), чем WeatherUnderground. Некоторые станции отправляют данные только по одному из двух протоколов, см. [Особенности отдельных станций](#station-specific-infos).

#### Настройка Listener

В настройках экземпляра выберите вкладку 'Listener' и задайте следующие параметры:

- Active: true
- IP: выберите IP-адрес вашего ioBroker, к которому сможет подключаться метеостанция (по умолчанию 0.0.0.0, что разрешает подключения с любых IP-адресов). Это важно в основном при наличии нескольких сетей, в остальных случаях подойдет значение по умолчанию
- Port: укажите тот же порт, что и в приложении WS View
- Path: укажите тот же путь, что и в приложении WS View
- Protocol: Wunderground или Ecowitt, такой же, как в приложении WS View
- Forward URL: если вы хотите переслать полученные данные другому получателю, можно указать дополнительный адрес. Например, вы можете получать данные в формате WU и при этом хотеть передавать их в WeatherUnderground.

_Примечание_: URL для пересылки должен заканчиваться вопросительным знаком (?). Пример: <https://weatherstation.wunderground.com/weatherstation/updateweatherstation.php>?

Сохраните настройки.
Listener запустится и будет ожидать входящие подключения. В зависимости от вашего интервала в журнале должно появиться сообщение ' Listener received update: ...' с данными.

### Режим Scheduler:

Если ваша метеостанция поддерживает запрос данных, вы можете настроить Scheduler на такой запрос. Используемый протокол основан на [документации WS980](https://github.com/RrPt/WS980).

#### Настройка Scheduler

В настройках экземпляра выберите вкладку 'Scheduler' и задайте следующие параметры:

- Active: true
- IP: выберите IP-адрес вашей метеостанции. Убедитесь, что IP-адрес фиксированный и не меняется (или воспользуйтесь кнопкой 'Search weather station', см. ниже)
- Port: укажите порт для подключения (по умолчанию 45000)
- Interval: укажите интервал в секундах (рекомендуется не менее 10 секунд, чтобы не перегружать систему и сеть)
- Get ... : выберите, какие данные запрашивать (прошивка, текущие значения, максимальные/минимальные значения, суточные максимальные/минимальные значения)

Сохраните настройки.

#### Поиск метеостанции

Кнопка 'Search weather station' (экземпляр должен быть запущен) ищет станции двумя способами одновременно, оба только для чтения:

- **Broadcast**: UDP-широковещательный запрос на порт 46000 (`CMD_BROADCAST`). Станции, которые его поддерживают, отвечают своими IP-адресом, портом, MAC-адресом и именем (проверено с EasyWeather V1.7.6). Широковещательные запросы доходят только до сети хоста ioBroker, и не каждая прошивка на них отвечает.
- **Scan**: TCP-подключение к каждому адресу подсети на настроенном порту с запросом версии прошивки. Этот способ работает и через маршрутизаторы. Найденные таким образом станции затем опрашиваются напрямую (UDP, порт 46000) для получения MAC-адреса и имени.

Кнопка открывает диалоговое окно с краткой инструкцией; поиск запускается кнопкой 'Scan'. Оставьте поле 'Subnet to scan' пустым, чтобы сканировать сети хоста ioBroker. Если станция находится в другой сети, укажите её, например `192.168.1.0/24`; допускается несколько записей, разделённых запятыми, а также отдельные адреса, всего не более 1024 адресов. Межсетевой экран между сетями должен разрешать TCP на порт станции (45000), а также UDP на порт 46000 в обоих направлениях для получения MAC-адреса и имени.

Найденные станции отображаются в диалоговом окне с IP-адресом, портом, прошивкой, MAC-адресом и именем. Выберите одну и нажмите 'Use' (или дважды щёлкните по ней), чтобы заполнить IP-адрес и порт. Сохраните настройки, чтобы их оставить.

Scheduler запустится и подключится к метеостанции после первого интервала. В журнале должно появиться сообщение вида 'Scheduler pulling for new data'. Если установить режим журнала debug, вы также увидите полученные строки данных.

Значения, которые станция передает как «нет значения» (все биты установлены, например, `0xffff`), отбрасываются (видно в журнале debug). Значения вне правдоподобного диапазона отбрасываются и записываются в журнал как предупреждение.

### Шлюз (водяной таймер WFC01)

Если вы используете шлюз Ecowitt с водяными таймерами WFC01, укажите IP-адрес шлюза как 'Gateway IP Address' на вкладке 'Scheduler'. Шлюз опрашивается с интервалом Scheduler, поэтому Scheduler должен быть включен. Каждое устройство создается как канал `gateway.<device id>` со значениями состояния, расхода и расхода воды. Точки данных доступны только для чтения.

### Мониторинг

Состояние `info.connection` равно `true`, пока все активные источники передают данные: слушатель, метеостанция и шлюз, опрашиваемый планировщиком. Экземпляр отображается в админке зелёным только в этом случае. Если источник не передает данные в течение времени, заданного на вкладке 'Monitoring' (по умолчанию 15 минут), `info.connection` меняется на `false`, и однократно записывается предупреждение с именем источника. Когда данные снова поступают, это также записывается в журнал.

Выберите время больше интервала отправки данных вашей станцией. Для планировщика ожидается как минимум три его интервала. Значение 0 отключает мониторинг: `info.connection` тогда остается `true` после первых полученных данных.

### Единицы

На вкладке 'Unit Settings' можно выбрать единицы отображения для осадков (мм, дюймы), температуры (°C, °F), давления (гПа, inHg, мм рт. ст.), скорости ветра (км/ч, mph, м/с, узлы, fpm) и солнечной радиации (лк, Вт/м²). При смене единицы существующие точки данных и их текущие значения пересчитываются.

### Определение дождя

`weather.current.raining` равно `true`, пока текущая интенсивность дождя (`weather.current.rain` или `weather.current.rain_piezo`) превышает значение 'Raining above (mm/h)' на вкладке 'Unit Settings', иначе `false`. По умолчанию (0) учитывается любой дождь. Состояние обновляется при каждом значении интенсивности дождя, которое отправляет станция; если поля обеих интенсивностей дождя отключены, оно не обновляется. Оно зависит от интенсивности, передаваемой станцией, поэтому после первых капель и после окончания дождя изменение может произойти не сразу.

### Полученные поля

Адаптер записывает все поля, которые присылает станция (слушатель, планировщик и шлюз), в состояние `info.fields` в формате JSON: источник (`wunderground`, `ecowitt`, `scheduler`, `gateway`), исходный ключ (например, `tempf`, `soilmoisture12`), сопоставленную точку данных (`null`, если адаптер пока не знает это поле), целевые состояния, последнее значение, а также время первого и последнего получения. Учетные данные станции (`ID`, `PASSWORD`, `PASSKEY`) сохраняются без своего значения. Состояние записывается не чаще одного раза в минуту.

Параметры протокола отправки данных (Wunderground `ID`, `PASSWORD`, `action`, `realtime`, `rtfreq`, Ecowitt `PASSKEY`) отмечены знаком `protocolKey: true` и не показываются в обзоре на вкладке «Поля». Прочие неизвестные поля однократно записываются в журнал на уровне info. Если ваша станция присылает поле, которое адаптер пока не поддерживает, прикрепите соответствующую запись `info.fields` к issue.

### Настройки полей

Пошаговое руководство по вкладкам «Поля» и «Очистка» с типичными задачами доступно на [английском](/#/docs/adapterref/iobroker.sainlogic/docs/en/README.md) и [немецком](https://github.com/phifogg/ioBroker.sainlogic/blob/master/docs/de/README.md) языках. Вкладки также содержат ссылки на него.

На вкладке «Поля» (требуется admin 8 или новее) вы выбираете, какие поля записываются в состояния:

- **Режим полей**: «Создавать все известные поля» (по умолчанию, как в предыдущих версиях) или «Только поля, включенные ниже».
- **Группы каналов**: одним действием можно отключить все текущие значения (`weather.current`), суточные значения (`weather.daily`) или значения батареи и сигнала датчиков (`weather.info`). Отключенная группа имеет приоритет над переключателями отдельных полей. Максимальные и минимальные значения выбираются на вкладке «Планировщик».
- **Полученные поля**: обзор всех полей в `info.fields` (станция при этом не запрашивается), сгруппированных по каналам, с поиском и фильтром. Каждая строка содержит переключатель, статус при текущих настройках (также до сохранения), ключ станции, целевое состояние, текущее значение и время последнего получения. Также отображаются поля с сохраненным переключателем, которые больше не поступают от станции.
- **Пользовательские поля**: поля, которые адаптер пока не знает, можно включить как пользовательские. В диалоге задаются тип (температура °F, осадки in, давление inHg, ветер mph, солнечная радиация W/m², влажность, число с единицей измерения, текст; значения пересчитываются и отображаются в единицах отображения, как и встроенные поля) и целевое состояние: по умолчанию `weather.custom.<key>`, либо состояние по вашему выбору внутри экземпляра вне каналов встроенных полей.

Отключение поля лишь останавливает обновления: существующие состояния сохраняются до тех пор, пока вы не удалите их на вкладке «Очистка».

### Очистка

На вкладке «Очистка» находятся состояния, которые адаптер больше не записывает, и после подтверждения их можно удалить:

- **Отключено**: группа каналов, поле или пользовательское поле отключены на вкладке «Поля», либо максимальные/минимальные значения не запрашиваются планировщиком (отключены планировщик или соответствующая опция «Получать … значения»).
- **Не обновляется / никогда не обновлялось**: новое значение не поступало дольше, чем «Дней без обновления» (по умолчанию 30).
- **Нет определения поля**: состояния полей, которые адаптер больше не поддерживает, например, старое состояние пользовательского поля, целевое состояние которого было изменено.

Поиск использует сохраненные настройки работающего экземпляра. Собственные состояния адаптера в `info` (например, `info.fields`) никогда не показываются в списке. Состояния с настройками других адаптеров (например, история, отображаемая в столбце «Используется в») автоматически не выбираются. Кнопка «Удалить выбранные состояния» запускает поиск заново и удаляет только выбранные состояния, которые по-прежнему устарели. Удаление состояния убирает его значение и его настройки; записанные данные истории и скрипты остаются привязанными к старому ID.

## Особенности отдельных станций

### Froggit DP1500

Похоже, эта станция не отправляет никаких данных при выборе WeatherUnderground в качестве протокола. С Ecowitt она работает корректно.

### Eurochron EFWS2900

Станция не отвечает на команды Scheduler, поэтому поддерживается только режим Listener.

### Sainlogic WS3500

Станция не отвечает на команды Scheduler, поэтому поддерживается только режим Listener.

## Кредиты

Благодарности:
lemuba, StrathCole, Glasfaser, Latzi: за неустанное тестирование моих багов :)
Lisa за ее [код для перевода градусов направления ветра в румб](https://www.programmieraufgaben.ch/aufgabe/windrichtung-bestimmen/ibbn2e7d)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- New state `weather.current.raining`: `true` while the rain rate is above a configurable value (tab 'Unit Settings', by default any rain) (#92)
- New monitoring: `info.connection` shows whether the station delivers data, and a warning is logged if no data arrives for a configurable time (tab 'Monitoring', 15 minutes by default) (#7)
- (@dfuhfggf33-web) Solar radiation keeps 2 decimals when converting between lx and W/m²: small values at dawn and dusk are no longer shown as 0, values in lx now have decimals (#281)

### 2.3.0 (2026-12-28)
- Fixed: the 10 minute average of the wind direction (`winddir_avg10m`, sent by Ecowitt gateways) overwrote the current wind direction and falsified `windheading`; it is stored in its own state `weather.current.winddir_avg10m` now (#291)
- New sensor WN38 (black globe thermometer): `weather.current.bgt`, `weather.current.wbgt` and `weather.info.bgtbatt` (#291)
- Fixed: all channels of the leaf wetness sensor WN35 were written to `weather.current.leafwetness`; each channel has its own state `weather.current.<n>.leafwetness` now, the old state is no longer updated for these sensors and is offered in the tab 'Cleanup'. New: battery `weather.info.<n>.leaf_batt` (#291)
- Fixed: `weather.info.wh57batt` is a battery level from 0 to 5, not a voltage (#291)

### 2.2.0 (2026-12-24)
- Tab 'Scheduler Settings': new button 'Search weather station' finds stations by UDP broadcast and by scanning a subnet, also in another network than ioBroker; select one in a dialog to fill in IP address and port (#26)

### 2.1.0 (2026-12-09)
- Tab 'Fields': new overview of all received fields with a switch, status, target state and live value, grouped by channel, with search and filter; the status follows the settings of the tab before saving. It replaces the field table and the button 'Load received fields'; fields that are not received any more but have a switch setting are listed, too. Saved switches are kept
- Unknown keys are stored as custom fields directly in the overview: switch them on, kind and unit in a dialog; the tab 'Custom fields' and its button 'Load unknown fields' are removed, saved custom fields are kept. The link to report a new field is in the tab 'Fields' now
- Custom fields can be written to a target state of your choice inside the instance (not in the channels of the built-in fields); the old state stays and is offered in the tab 'Cleanup'
- Guide (`docs/`) updated for the overview and custom fields, new screenshots
- Requires admin 8 or newer (the overview is a React component)

### 2.0.1 (2026-12-09)
- Tab 'Cleanup': the buttons 'Select all' and 'Deselect all' take the full width on very small screens (repochecker W5508)

### 2.0.0 (2026-12-06)
- New tab 'Fields': choose which fields are written (all known fields or only fields enabled in a table), switch off whole channel groups and load the received fields into the table
- New tab 'Custom fields': fields the adapter does not know yet can be written to own states in `weather.custom`, with a kind (temperature °F, rain in, pressure inHg, wind mph, solar W/m², humidity, number with unit, text) that follows the display units like the built-in fields; units for numbers can be picked from the units of the built-in fields or entered freely
- New tab 'Cleanup': find and delete states that are switched off, outdated or no longer defined and were not updated for a given number of days; buttons to select or deselect all states of the list
- New state `info.fields` lists every field received from the station, including fields the adapter does not support yet, with a suggestion how to store them
- Guide for the tabs 'Fields', 'Custom fields' and 'Cleanup' in English and German (`docs/`), linked from the admin; issue form for reporting new fields, linked from the tab 'Custom fields'
- Admin settings are translated into all languages; unused translation keys of the old admin page removed
- Particulate matter states (`pm25_co2`, `pm10_co2`, `pm25_24h_co2`, `pm10_24h_co2`) use the unit `µg/m³` instead of `ug/m3`; existing states are updated with their next value
- Wunderground protocol: the station time (`dateutc`) is now written to `info.dateutc` like for Ecowitt
- Display unit mph now uses the exact factor 1.60934 like the listener conversion
- (@GermanBluefox) The used listener port is reported to js-controller 8, which warns when a port is used twice
- Removed the unmaintained `expr-eval` dependency (security alerts without a fix); unit conversions are plain functions now

## License

MIT License

Copyright (c) 2025-2026 Fogg <foggch@gmail.com>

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