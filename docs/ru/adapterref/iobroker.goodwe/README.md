---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.goodwe/README.md
title: ioBroker.goodwe
hash: RRfl/WXhHgoroqLcgwPorCda7KOyO7TqMU8y/CTUTZ8=
---
![Логотип](../../../en/adapterref/iobroker.goodwe/admin/goodwe.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.goodwe.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.goodwe.svg)
![Количество установок](https://iobroker.live/badges/goodwe-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/goodwe-stable.svg)
![NPM](https://nodei.co/npm/iobroker.goodwe.png?downloads=true)
![Тестирование и выпуск](https://github.com/typhosj/ioBroker.goodwe/workflows/Test%20and%20Release/badge.svg)

# ioBroker.goodwe

## адаптер goodwe для ioBroker

Взаимодействие с инверторами GoodWe серий ET/EH/BH/BT

Производитель: [GoodWe](https://www.goodwe.com/)

Данный адаптер создан на основе оригинальной работы Томаса Шёнбергера.

## Требования

- Node.js 22 или новее
- js-controller 6.0.11 или новее
- admin 7.8.23 или новее

## Поддерживаемые данные

Адаптер считывает блоки регистров протокола GoodWe EMS Modbus версии 1.7 для устройств ET/EH/BH/BT:

- Информация об устройстве, включая дополнительный SIMCCID.
- Текущие данные
- Внешняя связь и расширенные данные счетчика
- Срочная информация
- Информация о системе управления зданием (BMS) и подробная информация о системе управления зданием (BMS).
- Информация об автоматическом тестировании CEI
- Информация об ограничении мощности
- Настройки батареи и системы управления энергопотреблением (EMS), включая ограничение экспорта в сеть и режим работы EMS.
- Режим работы, временные интервалы эко-режима и настройки управления нагрузкой

Исходные значения регистров хранятся в виде состояний ioBroker. Значения режимов представляют собой числовые состояния с метками перечисления ioBroker. Важные битовые поля также отображаются в виде декодированных текстовых состояний, например, ошибки активного инвертора, диагностическое состояние, аварийные сигналы BMS и состояние DRM.

## Важные штаты

| Государственный район                                                                            | Описание                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DeviceInfo.*`                                                                                   | Протокол инвертора, номинальная мощность, серийный номер, тип устройства и данные прошивки.                                                                                                                                                                         |
| `RunningData.PV1.*`... `RunningData.PV4.*`                                                      | Напряжение, ток, мощность и режим работы фотоэлектрической системы.                                                                                                                                                                                                 |
| `RunningData.GridL1.*`... `RunningData.GridL3.*`                                                | Напряжение, ток, частота и мощность сети                                                                                                                                                                                                                            |
| `RunningData.BackUpL1.*`... `RunningData.BackUpL3.*`                                            | Резервное выходное напряжение, ток, частота, мощность и режим работы                                                                                                                                                                                                |
| `RunningData.Battery1.*`                                                                         | Напряжение, ток, мощность и режим работы батареи.                                                                                                                                                                                                                   |
| `RunningData.*Energy*`                                                                           | Суточные и суммарные счетчики энергии                                                                                                                                                                                                                               |
| `RunningData.*Mode`, `RunningData.GridMode`, `RunningData.WorkMode`, `RunningData.OperationMode` | Числовые состояния режимов с метками перечисления ioBroker                                                                                                                                                                                                          |
| `RunningData.ErrorMessageActive`                                                                 | Биты ошибок активного инвертора в текстовом формате                                                                                                                                                                                                                 |
| `RunningData.DiagStatusActive`                                                                   | Активные диагностические биты в виде текста, декодированные из `RunningData.DiagStatusL`                                                                                                                                                                            |
| `RunningData.DiagStatusH`                                                                        | Основной показатель диагностического статуса, хранящийся в виде исходного числа, поскольку протокол GoodWe не определяет для него биты.                                                                                                                             |
| `ExtComData.*`                                                                                   | Данные интеллектуальных счетчиков и связи                                                                                                                                                                                                                           |
| `BMSInfo.*`                                                                                      | Состояние BMS, SOC, SOH, данные об ошибках и предупреждениях.                                                                                                                                                                                                       |
| `BMSInfo.ErrorCodeActive`                                                                        | Расшифрованное битовое поле сигнала тревоги BMS                                                                                                                                                                                                                     |
| `BMSInfo.WarningCodeActive`, `BMSInfo.DRMStatusActive`                                           | Расшифровка битовых полей предупреждений BMS и DRM при включении расширенного опроса BMS.                                                                                                                                                                           |
| `FlashInfo.*`                                                                                    | Информация о версии флэш-памяти и количестве записей, если эта функция включена и поддерживается инвертором.                                                                                                                                                        |
| `BMSDetail.*`                                                                                    | Подробные значения параметров системы управления батареей (BMS), если эта функция включена и поддерживается инвертором.                                                                                                                                             |
| `CEIAutoTest.*`                                                                                  | Значения автоматического тестирования CEI, если они поддерживаются инвертором.                                                                                                                                                                                      |
| `PowerLimit.*`                                                                                   | Значения ограничения мощности и параметров диспетчеризации, если они включены и поддерживаются инвертором.                                                                                                                                                          |
| `Settings.Battery.*`                                                                             | Емкость батареи, количество модулей, пределы заряда и разряда, а также глубина разряда — все это отображается в приложении SolarGo.                                                                                                                                 |
| `Settings.GridExportEnabled`, `Settings.GridExportLimit`                                         | Переключатель и значение ограничения экспорта из сети                                                                                                                                                                                                               |
| `Settings.EmsMode`, `Settings.EmsPowerLimit`                                                     | Режим EMS и мощность, с которой работает режим EMS.                                                                                                                                                                                                                 |
| `Settings.WorkMode`                                                                              | Режим работы, задаваемый в приложении SolarGo: 0 general, 1 off-grid, 2 backup, 3 eco, 4 peak shaving, 5 self-use. При включенном управлении инвертором можно записывать значения 0 и 3                                                                             |
| `Settings.EcoMode.Slot1.*`... `Settings.EcoMode.Slot4.*`                                        | Временные интервалы эко-режима: начало, конец, мощность, дни, вкл/выкл и весь интервал целиком в виде JSON; на прошивке ARM 19 и новее также тип, SoC и месяцы. При включенном управлении инвертором можно записывать JSON, состояния вкл/выкл и мощности, см. ниже |
| `Settings.LoadControl.*`                                                                         | Выходные данные управления нагрузкой (режим, переключатель, уровень заряда батареи) отображаются в виде простых чисел, поскольку GoodWe не документирует их значение. Только для чтения, требуется прошивка ARM версии 19 или новее.                                |

## Конфигурация

- `ipAddr`: IP-адрес инвертора. Пусто при новых установках. Адаптер проверяет его как доступный IPv4-адрес хоста при запуске.
- `transport`: Как адаптер взаимодействует с инвертором. `udp` (по умолчанию) использует UDP-порт 8899, протокол WiFi-модуля GoodWe. `tcp` использует Modbus TCP на порту 502 для WiFi/LAN-модуля 2.0 (WLA0000-01-00P), который не отвечает на UDP-порту 8899 при подключении по LAN.
  Пользователи подтвердили работу Modbus TCP на модуле 2.0, в том числе наряду с другими Modbus-клиентами, например, wallbox. Если у вас это не работает, пожалуйста, создайте issue и приложите отладочный лог.
- `discoverySubnet`: Необязательный `/24` подсеть для обнаружения сети, например `192.168.178.0/24`.
- `pollCycle`: Интервал в секундах между двумя чтениями данных в реальном времени (`RunningData`, `ExtComData`, `BMSInfo`) и настроек батареи, EMS, режима работы и временных интервалов эко-режима, от 2 до 3600.
  Остальные необязательные группы регистров, включая `Settings.LoadControl.*`, не следуют этому циклу: они делят один слот, который обслуживается по кругу примерно каждые 30 секунд, а `DeviceInfo` читается один раз на соединение.
- `timeoutMs`: Время ожидания запроса в миллисекундах, от 1000 до 30000.
- `retries` Количество повторных попыток для каждого запроса, от 0 до 5.
- `pollExtended`: Главный переключатель для дополнительных групп регистров. `DeviceInfo`, `RunningData`, `ExtComData` и `BMSInfo` их всегда читают.
- `pollSimccid`: Включает дополнительный опрос SIMCCID.
- `pollExtendedMeter`: Включает расширенные регистры счетчиков.
- `pollFlashInfo`: Включает регистры информации флэш-памяти.
- `pollBmsExtended`: Включает расширенные регистры информации системы управления зданием (BMS).
- `pollBmsDetail`: Включает регистры с подробными данными системы управления зданием (BMS), если это поддерживается инвертором.
- `pollCeiAutoTest`: Включает регистры автоматического тестирования CEI.
- `pollPowerLimit` Включает регистры ограничения мощности, если они поддерживаются инвертором.
- `pollSettings`: Включает регистры настроек батареи, EMS, режима работы, временного интервала эко-режима и управления нагрузкой.
- `enableControl`: Делает состояния EMS, экспорта в сеть, режима работы, временного интервала эко-режима, глубины разряда, тока заряда и тока разряда доступными для записи, см. ниже. По умолчанию выключено.

На странице основных настроек также доступны вспомогательные средства обнаружения:

- `Inverter IP`: Сохраняет только IPv4-адрес инвертора.
- `Validate inverter IP` Проверяет настроенный адрес. С помощью `udp` Он отправляет запрос GoodWe ID на UDP-порт 8899, с `tcp` Он считывает один регистр по протоколу Modbus TCP через порт 502.
- `Discover inverters`: Сканирует настроенные `/24` отображает информацию о найденных инверторах в подсети с выбранным типом подключения, через UDP-порт 8899 или через Modbus TCP-порт 502, а также IP-адрес, тип подключения, название модели, серийный номер и версию (если она предоставлена инвертором). `Use` Устройство Modbus на порту 502 считается инвертором только в том случае, если оно возвращает серийный номер GoodWe из регистра 35003. Поиск Modbus TCP считывает регистр с каждого устройства на порту 502 в подсети; некоторые устройства обслуживают только одного клиента Modbus и могут на мгновение разорвать существующее соединение.

## Управление инвертором

При включенном `enableControl` становятся доступными для записи 21 состояние, перечисленное ниже. Отдельные значения отправляются как отдельные записи в регистры; временной интервал эко-режима и сброс EMS перед переключением режима работы отправляются одной записью сразу нескольких регистров (функция Modbus 0x10). Все остальные состояния остаются только для чтения.

| Состояние                                            | Регистрация                          | Диапазон      | Описание                                                                                                                                                                                     |
| ---------------------------------------------------- | ------------------------------------ | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Settings.GridExportEnabled`                         | 47509                                | 0-1           | Включает или выключает ограничение экспорта электроэнергии из сети.                                                                                                                          |
| `Settings.GridExportLimit`                           | 47510                                | 0-30000 Вт    | Максимальная мощность, подаваемая в сеть.                                                                                                                                                    |
| `Settings.EmsMode`                                   | 47511                                | 1-12          | Режим EMS, например: 1 — авто, 11 — зарядка батареи, 12 — разрядка батареи.                                                                                                                  |
| `Settings.EmsPowerLimit`                             | 47512                                | 0-30000 Вт    | Питание, выбираемое в режиме EMS, работает с                                                                                                                                                 |
| `Settings.Battery.DischargeDepth`                    | 45356                                | 0-95 %        | Глубина разгрузки сети, как её отображает приложение SolarGo.                                                                                                                                |
| `Settings.Battery.DischargeDepthOffline`             | 45358                                | 0-95 %        | Глубина разряда вне сети, как показывает приложение SolarGo.                                                                                                                                 |
| `Settings.Battery.ChargeCurrent`                     | 45353                                | 0-100 А       | Максимальный ток зарядки батареи; система управления батареей (BMS) может дополнительно его ограничить.                                                                                      |
| `Settings.Battery.DischargeCurrent`                  | 45355                                | 0-100 А       | Максимальный ток разряда батареи; BMS может ограничить его дополнительно. После перезагрузки инвертор возвращается к значению по умолчанию, поэтому скрипт должен записывать значение заново |
| `Settings.WorkMode`                                  | 47000                                | 0, 3          | Режим работы: 0 general, 3 eco. Сначала переводит режим EMS в auto, см. ниже                                                                                                                 |
| `Settings.EcoMode.Slot1.Json`... `Slot4.Json`       | 47515-47530, from ARM 19 47547-47570 | JSON          | Один временной интервал эко-режима, см. [Временные интервалы эко-режима](#eco-mode-time-slots)                                                                                               |
| `Settings.EcoMode.Slot1.Enabled`... `Slot4.Enabled` | как `Json`                           | 0, 1          | Включает или выключает один временной интервал эко-режима                                                                                                                                    |
| `Settings.EcoMode.Slot1.Power`... `Slot4.Power`     | как `Json`                           | -100 to 100 % | Мощность одного временного интервала эко-режима                                                                                                                                              |

`GridExportLimit`, `EmsPowerLimit`, глубины разряда, `ChargeCurrent` и `DischargeCurrent`
ограничивают значения, выходящие за пределы своего диапазона. Инвертор хранит глубину разряда как остаток резерва: 100 минус показанное значение; адаптер конвертирует её в обе стороны, поэтому записанные 90 % приходят как резерв 10 %. Диапазон заканчивается на 95 %, на этом значении останавливается приложение SolarGo. `GridExportEnabled`, `EmsMode` и `WorkMode` - это перечисляемые регистры, и они принимают только значения, перечисленные выше: значение вне этого списка отклоняется, а не приводится к ближайшему допустимому, чтобы не перевести инвертор в режим, которого никто не запрашивал. `WorkMode` показывает все шесть режимов работы, потому что приложение SolarGo может установить любой из них, но записать можно только general и eco: off-grid, backup и peak shaving меняют то, как инвертор работает с сетью, а self-use есть только на новых платформах инверторов, но не в серии ET. Перед записью `WorkMode` адаптер в одном запросе устанавливает `EmsMode` в 1 (auto) и `EmsPowerLimit` в 0, как приложение SolarGo делает при каждом переключении режима работы: ручной режим EMS, например charge battery, не даёт инвертору следовать режиму работы. Это происходит при каждой записи `WorkMode`, в том числе когда режим работы не меняется, и пропускается, если инвертор уже находится в auto и 0. Если инвертор отклоняет объединённый запрос, адаптер записывает `EmsMode`, а затем `EmsPowerLimit` по отдельности. Если режим EMS не удаётся установить ни одним из способов, режим работы не записывается. После переключения на general (0) адаптер также записывает 1 в регистр 47533, как это делает интеграция Home Assistant: без этого временной интервал эко-режима, который был активен, продолжал работать после переключения на ARM 17. Этот регистр не задокументирован. Он записывается только тогда, когда режим работы действительно меняется на general, а не когда скрипт повторно записывает general. На ARM 17 инвертор реагирует на 47533 выключением активного интервала, поэтому скрипт, который возвращается к eco, должен снова установить `Enabled` этого интервала в 1. Числа, записанные как обычный десятичный текст, например `"500"` из поля ввода, принимаются, а `GridExportEnabled` также принимает `true` и `false`; любое другое значение отклоняется. Состояния являются числами, поэтому ioBroker выводит в журнал адаптера, который их записал, информационную строку о тексте и логических значениях. После отклонённого значения и после каждой записи группа регистров читается обратно, чтобы состояния показывали то, что инвертор действительно сохранил.

Запись данных, когда инвертор отключен, отклоняется без отправки каких-либо данных, поскольку каждый запрос будет только ждать истечения тайм-аута. Первый опрос после переподключения возвращает значение, хранящееся в инверторе, в состояние.

Перед записью адаптер считывает группу регистров и пропускает запись, если инвертор уже хранит значение. Таким образом, скрипт, повторяющий одно и то же заданное значение в каждом цикле, не отправляет запрос на запись в регистр каждый раз.

Включение `enableControl` сохраняет опрос регистров батареи, EMS, режима работы и временного интервала эко-режима даже тогда, когда `pollSettings` или `pollExtended` выключено, потому что записываемые состояния должны существовать и читаться обратно. В отличие от других необязательных групп, неудачное чтение этой группы не приостанавливает её на час; она повторно опрашивается в следующем цикле опроса.

Настройки батареи, EMS, режима работы и временного интервала эко-режима читаются на каждом цикле опроса, поэтому изменение, сделанное в другом месте, например в приложении GoodWe, отображается в состояниях в пределах одного `pollCycle`.

### Временные интервалы эко-режима

Инверторы с прошивкой ARM до версии 19 хранят четыре слота режима eco в регистрах 47515-47530. Каждый слот `Settings.EcoMode.SlotN` имеет состояния `Start` и `End` ("HH:MM", пусто, пока слот не имеет времени), `Power` (% от номинальной мощности; отрицательное значение заряжает аккумулятор от сети, положительное разряжает его), `Days` (бит 0 - воскресенье, бит 6 - суббота, 127 - каждый день) и `Enabled` (0 - выкл, 1 - вкл). При включённом управлении инвертором `Enabled` и `Power` можно записывать напрямую, например из переключателя или ползунка, а весь слот через его JSON-состояние `Json`:

```json
{"start":"02:00","end":"05:00","power":-100,"days":127,"enabled":true}
```

Частичный объект допустим: `{"enabled":false}` сохраняет остальные поля. Адаптер читает слот, заменяет поля, которые вы записали, отправляет все четыре регистра одним запросом, чтобы инвертор никогда не держал наполовину изменённый слот, и читает слот обратно. Пустой текст `""` в качестве начала или конца убирает время со слота, как это делает приложение SolarGo для неиспользуемых слотов, например `{"start":"","end":"","enabled":false}`. Запись отклоняется для неизвестных полей, времени, которое не является "HH:MM" между 00:00 и 23:59 или `""`, мощности вне диапазона от -100 до 100, дней вне диапазона 0-127, значения `enabled`, которое не равно `true` или `false`, а также для слота, который был бы включён без времени начала и конца или без каких-либо дней.

Запись в `Enabled` или `Power` равнозначна частичному JSON с этим одним полем: `Enabled` = 0 делает то же, что и `{"enabled":false}`. `Enabled` принимает 0, 1, `true` и `false`, `Power` принимает целое число от -100 до 100; оба также принимают эти значения в виде текста. Всё остальное отклоняется, а не ограничивается. `Start`, `End` и `Days` остаются только для чтения, потому что начало и конец имеют смысл только вместе.

Слот действует только тогда, когда режим работы - eco (3). Чтобы, например, заряжать аккумулятор от сети ночью, запишите слот с отрицательной мощностью, а затем `WorkMode` = 3. Переключение в режим general отключает активный слот на ARM 17 (см. [Управление инвертором](#inverter-control)); включите его снова перед следующим переключением на eco.

Прошивка с ARM 19 хранит свои слоты в регистрах 47547-47570, по шесть регистров на слот. Адаптер проверяет это один раз при каждом подключении и читает слоты оттуда в те же состояния, поэтому скрипт работает на обеих прошивках. Эти слоты добавляют три дополнительных состояния только для чтения, которые есть на всех прошивках, но до ARM 19 остаются пустыми: `Type` (0 - режим eco, 1 - нагрузка по сухому контакту, 2 - умная нагрузка по сухому контакту, 3 - peak shaving, 4 - резервный режим, 5 - умная зарядка, 6 - режим eco на платформе 745, 85 - не задано), `Soc` (%) и `Months` (бит 0 - январь, бит 11 - декабрь; 0 и 4095 - каждый месяц). `Power` указывается в % для слота eco. `Enabled` равен 1 для включённого слота любого типа, а JSON-состояние содержит также `type`, `soc` и `months`:

```json
{"start":"00:00","end":"23:59","power":-50,"days":127,"enabled":true,"type":0,"soc":80,"months":0}
```

На этой прошивке JSON-состояние принимает также `soc` (0-100) и `months` (0-4095), а слот записывается так же, все шесть регистров одним запросом. Записывается только слот режима eco (тип 0) или слот, который никогда не задавался (85), и он всегда записывается как слот режима eco; `type` можно отправить, но только со значением 0. Запись в слот любого другого типа отклоняется, потому что она заменила бы слот peak shaving, сухого контакта, резервного режима или умной зарядки, заданный в приложении SolarGo. Тип 6 также отклоняется: он масштабирует мощность иначе, и ни один инвертор ET пока его не показывал.

Каждая запись слота заново проверяет прошивку, поэтому обновление прошивки не требует перезапуска адаптера.

### Риск

Компания GoodWe не документирует свои регистры, доступные для записи. Управление по умолчанию отключено, и его включение осуществляется на ваш собственный риск: неправильное значение изменяет настройки инвертора, которые адаптер не сможет восстановить. Оставьте его выключенным, если вам нужно только считывать данные.

## Поиск неисправностей

### Страница «Health» в админке

В админке версии 8.4.0 и новее есть страница «Health», которая запрашивает у адаптеров их проблемы. Адаптер показывает здесь, что неисправно прямо сейчас, на основе своего последнего опроса и без дополнительного запроса к инвертору:

- отсутствующий или непригодный IP-адрес инвертора в настройках экземпляра, с указанием причины (область «Configuration»);
- активная неисправность инвертора от `RunningData.ErrorMessage` по названиям из `RunningData.ErrorMessageActive` (область «Devices»). Пока `RunningData.WorkMode` работает в автономном режиме, отсутствие сети («Utility Loss») является штатным режимом работы и не сообщается как проблема;
- активная тревога аккумулятора от `BMSInfo.ErrorCode` по названиям из `BMSInfo.ErrorCodeActive` (область «Devices»).

Все они считаются ошибками, поэтому админка также выводит своё уведомление о новых ошибках. Запись исчезает сама, как только проблема устранена. Пока инвертор не отвечает, адаптер не сообщает о неисправностях, так как его значения могут быть устаревшими; сам админ сообщает о потере соединения. Более старые версии админки не выполняют этот запрос, и на них ничего не меняется.

### Инвертор не найден или недоступен

Адаптер взаимодействует с инвертором напрямую, без использования облака GoodWe: через UDP-порт 8899 или через Modbus TCP на порту 502. `transport` является `tcp` Если поиск ничего не дал или проверка IP-адреса не удалась, выполните следующие действия:

- Инвертор относится к сериям ET, EH, BH или BT. Другие серии не поддерживают этот протокол.
- Модуль Wi-Fi или LAN инвертора подключается к вашей сети, и маршрутизатор отображает его с IP-адресом. Зарезервируйте этот адрес в маршрутизаторе, чтобы он не менялся.
- ioBroker может получить доступ к этому адресу. Wi-Fi-ретранслятор, гостевая сеть, отдельная VLAN или межсетевой экран между ioBroker и инвертором блокируют UDP-пакеты.
- Инвертор оснащен модулем Wi-Fi/LAN 2.0: в разделе «Подключение» выберите Modbus TCP.
- Поиск сканирует только сети /24 хоста ioBroker. Если ioBroker работает в Docker или виртуальной машине со своей собственной сетью, введите сеть инвертора в поле "Подсеть обнаружения" (например, `192.168.178.0`) или введите IP-адрес напрямую и воспользуйтесь функцией "Проверить IP-адрес инвертора".

### Дополнительные группы регистров

Дополнительные группы регистров зависят от модели инвертора, прошивки и подключенного оборудования. Если группа не поддерживается, адаптер приостанавливает ее на час после неудачного считывания и поддерживает основное соединение в режиме онлайн. Переподключение после потери соединения завершает паузу, поэтому группа, которая не считывалась только из-за отключения инвертора, считывается снова немедленно.

Известные группы, зависящие от модели:

- `pollBmsDetail` Часто не поддерживается, если система управления зданием (BMS) не предоставляет доступ к регистрам с подробной информацией.
- `pollPowerLimit` Часто не поддерживается на устройствах, которые не предоставляют телеметрию ограничения мощности.
- `pollCeiAutoTest`: может предоставлять значения для устройств/прошивки, поддерживающих данные автоматического тестирования CEI.

Если в журналах отображаются тайм-ауты необязательных регистров, отключите соответствующую группу в расширенных настройках. Отключенные состояния необязательных регистров удаляются при запуске адаптера.

При нестабильном сетевом соединении, оставьте `timeoutMs` низко и поднять `retries` Вместо этого инвертор отвечает на корректный запрос в течение миллисекунд, поэтому длительный тайм-аут не приводит к получению потерянного пакета — он лишь блокирует очередь запросов до истечения срока её действия. Значение около 2000 с двумя повторными попытками позволяет восстановить потерянный ответ за две секунды вместо ожидания десятисекундного тайм-аута.

Повторяющийся `retry` Сообщения на уровне отладки означают, что отдельные ответы UDP теряются. Чем больше группа регистров, тем чаще она затрагивается, поэтому такая группа, как... `RunningData` Сначала появляется сигнал. Если они появляются в одну и ту же секунду каждой минуты, значит, что-то вне адаптера периодически занято на инверторе — обычно это загрузка данных из облака в модуль Wi-Fi. Пока нет `timed out` После предупреждения запрос был восстановлен, и данные не были потеряны. Подключение инвертора к локальной сети вместо Wi-Fi устраняет причину; отключение дополнительных групп регистров уменьшает количество возможных запросов.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.5.0 (2026-12-19)
- Modbus TCP is no longer marked as experimental: users have confirmed it on the WiFi/LAN dongle 2.0 (#59).
- A missing or unusable inverter address, active inverter faults and battery alarms show on the page "Health" of admin 8.4.0 and later.
- An unusable inverter address is logged as an error with the reason, no longer as a missing address.

### 1.4.0 (2026-11-26)
- The battery discharge current can be written when inverter control is on, so a script can restore a lower limit after a reboot of the inverter (#60).
- The work mode can be written when inverter control is on, limited to general and eco. Like the SolarGo app, the adapter first sets the EMS mode to auto (#61).
- Added the four eco mode time slots, on ARM firmware 19 and newer with type, SoC and months. With inverter control on, a whole slot can be written as JSON, and its on/off switch and power on their own (#61).
- A switch to general also switches the active eco mode time slot off, so it no longer keeps charging the battery on ARM 17 (#61).
- The work mode and the eco mode time slots are read on every poll cycle; with inverter control on even when the settings are not polled.

### 1.3.0 (2026-10-27)
- Added Modbus TCP on port 502 as a second, experimental connection for the GoodWe WiFi/LAN dongle 2.0, which does not answer the UDP protocol on port 8899 when it is connected by LAN. Choose it under "Connection" in the basic settings; UDP stays the default. The inverter search uses the selected connection (#59).
- The depth of discharge (on and off grid) and the battery charge current can be written when inverter control is on. The depth of discharge is written as the SolarGo app shows it; the adapter converts it into the reserve the inverter stores. The depth of discharge is limited to 95 %, the charge current to 100 A.
- Added the read-only states `Settings.WorkMode` (work mode set in the SolarGo app) and `Settings.LoadControl.*` (load control output), read with `pollSettings` in the slot of the optional groups. Inverters with older firmware may not offer the load control registers.
- Fixed a rejected register read failing the next request as well: the inverter repeats its rejection about 250 ms later, and the next request took it as its own answer. On an inverter without the EMS registers this could pause the following optional group for an hour.

### 1.2.1 (2026-10-25)
- Temperature states now carry the unit `°C` instead of `C`, so charts, widgets and the type detector show and recognise them as temperatures.
- States created by older versions get their unit and specific role on the next start: many still had no unit and the generic role `value`, so voltage, current, power and temperature were not recognised. Only a missing unit, the unit `C` and the role `value` are replaced; a unit or role you set by hand is kept, and writable control states are left alone.
- When the search finds no inverter or the IP check fails, the settings page now says what to check, and the README has a new troubleshooting section for it (reported in the forum).
- Fixed the smart meter values in `ExtComData`: `EnergyTotalSell` and `EnergyTotalBuy` were 100 times too high, the power factors (`PowerFactor`, `L1/L2/L3.PowerFactor`) were 10 times too high and showed values around 650 when negative, and a negative `TotalReactivePower` showed as about 65000 var. The adapter followed the GoodWe protocol document here, but the meter sends the energy in Wh and signed values. Charts and history of these states jump at the update.
- Fixed battery temperatures below 0 °C showing as about 6550 °C (`BMSInfo.PackTemperature`, and `BMSInfo.MaximumCellTemperature`/`MinimumCellTemperature` with the extended BMS data).
- Fixed `Settings.Battery.DischargeDepth` and `DischargeDepthOffline`: they showed the remaining reserve (for example 5 %) instead of the depth of discharge the SolarGo app shows (95 %).
- `RunningData.DiagStatusActive` now also shows bit 30 of the diagnostic status, `BMSEmergencyCharging`, which newer firmware sets.

### 1.2.0 (2026-09-14)
- Added the battery settings (registers 45350-45358) and the EMS settings (registers 47509-47512) as new `Settings.*` states, enabled with the new `pollSettings` option and read on every poll cycle.
- Added optional inverter control: with the new `enableControl` option the states `Settings.EmsMode`, `Settings.EmsPowerLimit`, `Settings.GridExportEnabled` and `Settings.GridExportLimit` become writable and are sent to the inverter as single register writes. Only these four registers are ever written: limit values are clamped to the range the adapter allows, mode values outside the list in this README are refused, numbers written as text are accepted, a write while the inverter is offline is refused, a value the inverter already holds is not written again, and the register group is read back after every write. While control is on, the EMS settings stay polled whatever `pollSettings` and `pollExtended` say. Control is off by default.
- Fixed optional register groups pausing for an hour after a connection loss. A group whose read failed only because the inverter was gone is read again right after the reconnect, and a poll cycle whose live data got no answer stops there instead of running the remaining reads into their timeouts as well.
- Fixed UDP answers being discarded when the inverter pads them into a larger datagram (the 257 byte running data frame arrives in 1024 bytes). The frame check read the checksum from the end of the datagram, so every padded answer ran into a timeout and a retry. On a live inverter the running data retries dropped from 1.57 % to 0.46 %.
- The network discovery scans at most four subnets, starting with the one of the configured inverter address. Container bridges and VPN adapters no longer turn a scan into thousands of probes.
- A register the inverter rejects is reported as a Modbus exception right away instead of running into the full timeout of every retry.
- Reworked the poll cycle to cut the UDP traffic to the inverter. `pollCycle` now means the interval of the live data (`RunningData`, `ExtComData`, `BMSInfo`) and accepts values from 2 seconds, where it started at 10 before. The optional register groups other than the settings no longer run all at once every cycle but share one slot that is served round robin roughly every 30 seconds, and the static `DeviceInfo` is read once per connection instead of every cycle. With the default settings this is 32 register requests per minute instead of 54, and every request that is not sent is one whose answer cannot get lost. The small `BMSInfo` read now goes first in every cycle, because the first request after the idle gap loses the most answers.

## License
MIT License

Copyright (c) 2023 Thomas Schönberger <SchoenbergerThomas@freenet.de>  
Copyright (c) 2025-2026 typhosj <typhosj@gmx.de>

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