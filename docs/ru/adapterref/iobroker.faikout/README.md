---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.faikout/README.md
title: ioBroker.faikout
hash: 05UlGmLVN1tfRP/QXJxumSGk+8la6zhK4oQxcf9RzNA=
---
![Логотип](../../../en/adapterref/iobroker.faikout/admin/faikout.png)

# ioBroker.faikout

Подключайте кондиционеры Daikin, оснащенные модулем [faikout](https://codeberg.org/RevK/ESP32-Faikout) , к ioBroker — исключительно через MQTT, полностью локально, без облака и без API от поставщика.

Адаптер поставляется **со своим собственным MQTT-брокером** . Вы просто настраиваете модули faikout на него, и всё; никакого отдельного брокера, никакого дополнительного оборудования. `mqtt` экземпляр адаптера и отсутствие помех для уже используемых вами настроек MQTT.

## Зачем нужен специальный адаптер?

Модуль faikout также эмулирует старый локальный HTTP API Daikin, поэтому его можно использовать с `daikin` адаптер. Однако по протоколу MQTT он предоставляет значительно больше возможностей — в частности, значения, которые HTTP API вообще не предоставляет:

| Значение                                               | HTTP (`daikin` адаптер) | MQTT (этот адаптер) |
| ------------------------------------------------------ | ----------------------- | ------------------- |
| Влажность воздуха в помещении                          | не сообщается           | да                  |
| Счетчики энергии (общая / отопление / охлаждение)      | не сообщается           | да                  |
| Потребляемая мощность в данный момент                  | не сообщается           | да                  |
| Скорость компрессора                                   | указано как 0           | да                  |
| скорость вентилятора                                   | не сообщается           | да                  |
| Температура хладагента                                 | не сообщается           | да                  |
| Ограничение спроса, угол наклона жалюзи, предустановки | не сообщается           | да                  |
| Диагностика Wi-Fi и устройств                          | только версия           | да                  |

## Точки данных создаются динамически.

Модуль faikout публикует поле только тогда, когда подключенный кондиционер действительно его поддерживает, а его собственные настройки могут скрывать другие поля. Поэтому **фиксированного списка полей нет** : адаптер создает именно те точки данных, которые получает, и молча пропускает остальные. Два устройства разных моделей вполне могут иметь разные деревья объектов.

Поля, которые адаптер еще не знает, все равно создаются, при этом тип определяется значением, и это отмечается в журнале.

Объекты сгруппированы по устройствам:

- `<device>.control.*` — доступны для записи: мощность, режим, целевая температура, вентилятор, качание, предустановка, по требованию, экономичный, мощный, комфорт, стример, датчик, светодиод, тихий, увлажнение. `selectedMode` Это режим работы без выключения: во время работы устройства он равен `mode` В выключенном состоянии он сохраняет последний установленный режим (взятый из собственного состояния модуля). Запись этого режима отправляет его и включает устройство.
- `mode`, `fan`, `swing` и `preset` Это текст, который модуль произносит. Каждый имеет цифровой аналог (`modeNum`, `fanNum`, `swingNum`, `presetNum`) с `common.states` такой как `{0: "off", 1: "heat_cool", 2: "cool", 3: "heat", 4: "dry", 5: "fan_only"}` Для Lovelace и других инструментов, которые ожидают числовые значения. Оба параметра доступны для записи и означают одно и то же: команда в любом из них отправляет ровно одну команду модулю (в виде текста); оба параметра устанавливаются с помощью `ack=true` Когда модуль подтвердит это. Числа фиксируются; новые значения из будущей прошивки добавляются.
- `<device>.status.*` — Показания: температура, влажность, энергия, мощность, скорость компрессора и вентилятора.
- `<device>.info.*` — Диагностика устройства: IP-адрес, сигнал Wi-Fi, время работы, прошивка

## Настраивать

1. Установите адаптер и откройте конфигурацию экземпляра.
2. Выберите порт брокера (по умолчанию). `1888`). Не должно возникать конфликтов с другим MQTT-брокером. При желании можно указать имя пользователя и пароль; если оставить поле имени пользователя пустым, будут приниматься неаутентифицированные соединения, что обычно происходит в домашней сети.
3. Откройте веб-интерфейс каждого модуля faikout, перейдите в **Settings → Basic** и установите **MQTT host** в `<ioBroker IP>:<port>`. Модуль переподключится автоматически. На вкладке **Find modules** показано точное значение для копирования (см. ниже).

### Внутренний или внешний брокер

По умолчанию адаптер запускает собственный **MQTT-брокер**. Ничего дополнительно устанавливать не нужно, модули просто указывают на него. На вкладке **MQTT broker** вы можете выбрать вместо него **внешний брокер** (например, Mosquitto или MQTT-адаптер ioBroker). Тогда адаптер подключается как клиент, и вы указываете адрес, порт, при необходимости TLS, имя пользователя, пароль, ID клиента и необязательный префикс топиков. Кнопка «Test connection» проверяет значения формы до сохранения и сообщает, доступен ли брокер, отклоняет ли он вход или не отвечает.

При использовании внешнего брокера собственный брокер адаптера не запускается, и его порт освобождается. Модули должны сами указывать на внешний брокер (настройка модуля `mqtthost`); адаптер не меняет это автоматически. Вкладка «Find modules» показывает, какие модули всё ещё указывают на другой адрес, и может переключить один из них. Переключение между режимами не приводит к потере данных; адаптер перезапускается после сохранения.

### Find modules

Вкладка **Find modules** в настройках экземпляра помогает с шагом 3:

- **Address for modules** - это адрес, по которому модули обращаются к этому ioBroker. Он подставляется автоматически из сетевых интерфейсов хоста. Если найдены только адреса Docker (172.16.0.0/12), введите адрес хоста Docker вручную. Ниже отображается готовое к копированию значение для **MQTT host** (`address:port`).

- **Search** однократно запрашивает через mDNS `_http._tcp` (каждый модуль faikout объявляет там свой веб-интерфейс) и читает страницу настроек `/revk-settings` каждого найденного кандидата. Это только чтение, с таймаутом 2 с и не более чем 4 запросами одновременно. На модулях ничего не меняется, фонового или запланированного поиска нет. Ответы, повторённые mDNS-ретранслятором (например, шлюзом UniFi), относятся к адресу из A-записи, а не к ретранслятору.

- **Check address** читает страницу настроек одного IP-адреса или имени хоста. Это полезно в Docker (сеть bridge), где mDNS не достигает модулей. Сканирования диапазона адресов нет.

- В результате перечислены имя / имя хоста, IP, прошивка / аппаратная версия и статус: подключён к этому адаптеру, назначен этому адаптеру, но не подключён, MQTT-брокер не задан, другой MQTT-брокер, настройки защищены паролем или требуется веб-вход.

- **Connect a module** задаёт MQTT host ОДНОГО модуля для этого адаптера. Выберите модуль из результатов поиска, нажмите **Check** (повторное чтение модуля с предпросмотром имени хоста, IP, прошивки и MQTT host «было → станет»), затем **Connect** и подтвердите. Если модуль сейчас использует другой MQTT-брокер, также нужно отметить «Replace other broker». Непосредственно перед сохранением модуль читается повторно: если что-то изменилось с момента проверки, ничего не сохраняется. Модуль получает один POST-запрос с `mqtthost=<address>:<port>` (а также MQTT user/password, если у этого адаптера есть пользователь) и перезапускается. Он должен сообщить о себе этому адаптеру в течение 90 с. **Restore** записывает обратно MQTT host, прочитанный до этого (старый MQTT-пароль прочитать невозможно, и вы получите предупреждение, если он был изменён). Пароль настроек модуля используется только для этого одного действия и никогда не сохраняется. Больше ничего не меняется: ни второго брокера, ни обновления прошивки, ни настроек OTA. Несколько модулей никогда не подключаются одновременно.

Значения из форм настроек модулей (брокер, пользователь, пароли) не записываются в журнал и не сохраняются.

### Запуск ioBroker в Docker

Порт брокера должен быть опубликован контейнером, иначе модули не смогут к нему получить доступ. Добавьте сопоставление портов для настроенного порта.

### Настройки модуля для полного набора точек данных

То, что может отображать адаптер, зависит от настроек модуля faikout (веб-интерфейс, **Настройки** ; большинство из них находятся в разделе **«Расширенные** настройки»; в более старых версиях прошивки они пишутся без точки, например). `haenable`, `nohumidity` Вот наиболее важные из них:

| Параметр                                                                                                                | Требуемое значение               | Эффект                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Хост MQTT** (базовый)                                                                                                 | `<ioBroker IP>:<port>`           | Подключает модуль к брокеру адаптера.                                                                                                                                                                                                                                                                                               |
| `ha.enable` («Домашний помощник»)                                                                                       | **включено** (по умолчанию)      | Модуль публикует список материалов для чтения (`state/<name>`) **только** пока эта функция включена. Выключено означает: только диагностика, нет отображения температуры, энергии, режима и т. д. — в этом случае адаптер регистрирует предупреждение.                                                                              |
| `ha.fanrpm`                                                                                                             | на (рекомендуется)               | скорость вентилятора `status.fanfreq` Вместо Гц (по умолчанию: Гц, один знак после запятой) используется частота вращения (об/мин). Адаптер определяет устройство самостоятельно (на основе обнаружения модуля в Home Assistant) и устанавливает для него соответствующее состояние; частота вращения (об/мин) просто более точная. |
| `ha.comprpm`                                                                                                            | на (рекомендуется)               | Скорость компрессора `status.comp` В оборотах в минуту вместо Гц (по умолчанию: Гц). Также определяется автоматически.                                                                                                                                                                                                              |
| `ha.switches`                                                                                                           | на                               | Добавляет `autoe` (главный переключатель собственной автоматизации модуля) к показаниям.                                                                                                                                                                                                                                            |
| `no.hvacaction`                                                                                                         | **выкл** (по умолчанию включено) | Добавляет `action` — что именно делает устройство (обогрев, охлаждение, режим ожидания…).                                                                                                                                                                                                                                           |
| `no.humidity`                                                                                                           | выключено (по умолчанию)         | Влажность `hum` Включайте его только в том случае, если устройство не имеет датчика влажности.                                                                                                                                                                                                                                      |
| `no.demand`                                                                                                             | выключено (по умолчанию)         | Лимит спроса `demand`.                                                                                                                                                                                                                                                                                                              |
| `no.led`                                                                                                                | **выкл** (по умолчанию включено) | Управление светодиодами — только если светодиод на дисплее устройства можно переключать.                                                                                                                                                                                                                                            |
| `no.humidify`                                                                                                           | выкл (по умолчанию включено)     | Управление увлажнителем — только для устройств, оснащенных увлажнителем.                                                                                                                                                                                                                                                            |
| другой `no.*` (`econo`, `powerful`, `comfort`, `streamer`, `quiet`, `sensor`, `swingv`, `swingh`, `flap`, `antifreeze`) | выключено (по умолчанию)         | Каждая из них скрывает соответствующую функцию. Включайте только те функции, которых действительно не хватает вашему устройству.                                                                                                                                                                                                    |
| `livestatus`                                                                                                            | на (рекомендуется)               | Сообщения поступают немедленно, а не каждый день. `reporting` секунд, см. ниже.                                                                                                                                                                                                                                                     |
| `reporting`                                                                                                             | 60 (по умолчанию)                | Интервал периодического отчета в секундах.                                                                                                                                                                                                                                                                                          |

Для отображения счетчиков энергии, потребляемой мощности, скорости компрессора и вентилятора, температуры хладагента и наружного воздуха настройка не требуется: модуль считывает эти данные с устройства самостоятельно. Отображение этих данных зависит только от модели — устройство, которое не отображает значение, просто не имеет соответствующих данных.

### Более быстрая обратная связь

В стандартной комплектации модуль сообщает о своем состоянии каждые 60 секунд. `reporting` (настройка), поэтому команда подтверждается только в следующем отчете — ожидайте ответа в течение минуты. Включение `livestatus` В **дополнительных** настройках модуля это позволяет получать отчеты немедленно.

### Настройки, которые кондиционер не принимает

Модуль отправляет настройку на кондиционер и считывает её обратно. Если после нескольких циклов устройство по-прежнему сообщает своё старое значение (`s21.tries` (по умолчанию 10), модуль отменяет изменение, снова отображает значение единицы измерения и публикует отклоненные поля. `error/<name>/failed-set` До этого момента модуль уже отображает запрошенное значение, поэтому создается впечатление, что что-то его сбросило.

Адаптер регистрирует это как предупреждение (`… the air conditioner did not accept demand=90 …`) и сохраняет последний отказ в `<device>.info.failedSet` в формате JSON с запрошенными значениями и временем: `{"time":"2026-11-05T14:40:51.085Z","settings":{"demand":90}}` В этой ситуации сам адаптер ничего не отправляет.

Известный случай: **управление спросом** (`control.demand` Некоторые устройства подтверждают команду, но продолжают сообщать о 100 % — это наблюдается на устройствах, в которых до сих пор установлен собственный Wi-Fi адаптер Daikin. Модуль может передавать только процентное значение; режимы приложения Daikin (выкл. / автоматический / фиксированный) не входят в возможности интерфейса S21. Режим Econo включается только во время работы устройства.

### Lovelace, детектор типов и другие инструменты, которые ожидают числовые значения.

Модуль озвучивает текст (`mode` =`"cool"`), а текстовые состояния остаются основной формой для скриптов, визуальных элементов и карточек устройств. Однако Lovelace преобразует ключи `common.states` При записи данных о климате это преобразуется в числа; при использовании текстовых ключей это дает... `NaN` и команда потеряна. Используйте числовые аналоги в `<device>.control.*` для таких инструментов:

| Состояние   | Роль                        | Ценности                                                                                              |
| ----------- | --------------------------- | ----------------------------------------------------------------------------------------------------- |
| `modeNum`   | `level.mode.airconditioner` | 0 выключено, 1 обогрев/охлаждение, 2 охлаждение, 3 обогрев, 4 сушка, 5 только вентилятор              |
| `fanNum`    | `level.mode.fan`            | 0 авто, 1 ночь, 2 низкий, 3 низкий/средний, 4 средний, 5 средний/высокий, 6 высокий                   |
| `swingNum`  | `level.mode.swing`          | 0 выключено, 1 включено, 2 вертикальное, 3 горизонтальное, 4 оба, 5 комфорт, 6 горизонтальный комфорт |
| `presetNum` | `level.mode`                | 0 дома, 1 эко, 2 буст                                                                                 |

Эти роли позволяют детектору типов обнаруживать их как часть кондиционера. Письмо `2`, `"2"` или этикетка `"cool"` к `modeNum` отправляет одну команду `cool` к модулю; `modeNum` и `mode` оба имеют `ack=true` Когда модуль подтвердит это. Значение, выходящее за пределы списка, отбрасывается с предупреждением в журнале. Аналогичные объекты создаются с первым отчетом модуля после обновления.

## Climate control

Вкладки **Schedules** (какая температура действует в какое время) и **Climate control** (как работает агрегат) в настройках экземпляра, карточки устройств (admin, менеджер устройств) и виджет vis «Climate control» управляют встроенным регулированием. Пошаговое руководство с иллюстрациями: [English](/#/docs/adapterref/iobroker.faikout/docs/en/README.md) · [Deutsch](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md).

Ничего не отправляется, пока вы не включите функцию для каждого агрегата отдельно. Чтобы сначала что-то попробовать, есть **dry run** (вкладка «Climate control», раздел «For advanced users»): адаптер вычисляет и показывает, что он сделал бы, но ничего не отправляет. У экземпляров из старых версий dry run остаётся включённым.

- **Глобальный шаблон и настройки для каждого агрегата**: шаблон содержит стратегию, кривые, ограничения (заводское значение по умолчанию: от 40 % до 100 %), уровни температуры и шаблон расписания, и применяется ко всем агрегатам. У каждого агрегата есть своя запись, в которой указано, кто управляет, источники датчиков и защита от замерзания. Агрегат следует шаблону, пока вы не измените для него что-либо. Изменённые вами кривая, ограничение, стратегия или уровень температуры становятся собственным значением агрегата. «Reset to the template» возвращает его к шаблону (каждая часть отдельно).
- **Наглядный расчёт**: под кривой каждого агрегата строка «How the value comes about right now» показывает цепочку: кривая (или предыдущий день) → коррекция по комнате → результат с числами регулирования. Силу коррекции по комнате и её мёртвую зону задают перетаскиванием на графике в разделе «For advanced users».
- **Кто управляет**: _ioBroker adapter controls_ (расписание, уровни температуры, ограничение мощности, влажность; ничего не хранится в модуле) или _Faikout module controls itself_ (модуль сам регулирует до целевого значения; адаптер передаёт цель, значение датчика и расписание). Пока модуль регулирует сам, ограничение мощности задаётся только при стратегии «Auto», а каждое изменение цели сохраняется во флэш-памяти модуля. Настройки предупреждают, если расписание меняет цель шесть или более раз в день.
- **Ограничение спроса** ограничивает мощность (`demand`) шагами по 5 %. Это либо кривая по наружной температуре (рисуется в реальном времени, с текущей рабочей точкой), либо режим «Auto» (потребление за вчера плюс запас).
- **Уровни температуры и недельное расписание** (вкладка "Schedules"): уровень температуры - это полное состояние блока (вкл/выкл, режим, целевое значение, вентилятор, максимальная мощность). Недельное расписание редактируется во вкладке "Schedules" или на карточке устройства (кнопка "Weekly schedule") и вступает в силу сразу: щёлкните по блоку, чтобы добавить время переключения, перетащите линию, чтобы переместить её, щёлкните по линии, чтобы изменить или удалить её, копируйте и вставляйте целые дни, загрузите расписание по умолчанию, задайте отсутствие.
- **Источники датчиков**: автоматически, датчик блока, BLE-датчик на модуле или любая точка данных ioBroker. Точка данных комнаты либо корректирует уставку блока (рекомендуется), либо передаётся в модуль.
- **Влажность и точка росы**, **ручное переопределение** (расписание и уровни температуры ожидают после того, как кто-то использовал пульт ДУ; "End manual override" на карточке завершает ожидание) и **государственные праздники** задаются один раз для всех блоков.
- **Копирование, вставка, сброс**: под каждым графиком настроек (кривая, уровни температуры, влажность, недельное расписание) содержимое можно скопировать, вставить в другой блок или в шаблон, а также сбросить до шаблона или заводских настроек - с кратковременной кнопкой "Undo".
- **Карточка устройства**: состояние и причина, ограничение мощности, уровень температуры и следующее время переключения, три символьные кнопки для управления спросом, управления влажностью и недельного расписания, датчики с предупреждением, когда используется резервный датчик. Кнопка с графиком объясняет текущее решение (кривая с рабочей точкой, шаги расчёта, последние 24 часа).

### Ограничение мощности на блоках Daikin

Чтобы ограничение мощности из адаптера вступило в силу, необходимы две вещи:

1. **Модуль Wi-Fi Daikin должен быть включён** (пульт ДУ, меню SP: удерживайте "Powerful", пока не появится "SP 1" = Wi-Fi включён; "SP oFF" = выключен; руководство 3P649406).
2. **Demand control в приложении Daikin (Onecta) не должен быть установлен на "Auto"** - при "Auto" облако продолжает перезаписывать значение адаптера.

Значение, отклонённое при выключенном блоке, ни о чём не говорит - адаптер продолжает показывать "not tested yet".

### Multi split: назначение внутренних блоков наружному блоку

Несколько внутренних блоков на одном наружном блоке передают одни и те же показания счётчика наружного блока. Во вкладке **Multi split** каждая система представлена плиткой (наружный блок вверху, внутренние блоки в строке ниже). Адаптер никогда не назначает сам:

1. **Предложение** появляется, когда показания счётчиков совпадают (или нажмите "Suggest assignment"); стрелки и метки (A1, A2, B1 …) показывают, что и куда переместится, уровень показывает, насколько это надёжно (_certain_ после 10 минут совпадения показаний - наблюдение сохраняется при перезапуске).
2. Примените предложенный наружный блок зелёной кнопкой **✓**; "Close suggestion" отменяет остальные.
3. Или **перетащите** внутренний блок на наружный блок, на отдельную систему или на "New outdoor unit"; перетащите его наружу, чтобы освободить (с "Undo"). Затем нажмите **Save**.

Каждый наружный блок получает карточку устройства и точки данных `outdoorUnits.<id>.*` (мощность, энергия за сегодня и за этот месяц, остаток, доли, **системный COP**).

**Ограничение мощности на наружный блок:** при включённом Demand control все назначенные внутренние блоки, в том числе выключенные, получают одно и то же ограничение мощности: максимум из запросов работающих блоков. Если ни один блок не работает, 100 % отправляется один раз. **Для внутренних блоков без модуля Faikout не задавайте собственное ограничение мощности в приложении Daikin, иначе их значение тоже будет учитываться.** Подробности: [docs/en](/#/docs/adapterref/iobroker.faikout/docs/en/README.md).

### Изменение настроек в модуле

Вкладка **Module settings** считывает фиксированный список настроек из модуля (только HTTP GET), показывает разницу с формой и записывает после подтверждения: одно MQTT-сообщение `setting/<module name>` только с изменёнными значениями, затем считывает их обратно и сообщает результат по каждой настройке. Перед каждой записью сохраняется прочитанное состояние (последние пять для каждого модуля), и его можно снова загрузить в форму. Настройки, которые модуль не предлагает (это зависит от прошивки и блока), называются и никогда не записываются. Прошивка/OTA, брокер, Wi-Fi, пароли и имя хоста никогда не записываются отсюда. Каждая запись изнашивает флеш-память модуля, а для некоторых настроек модуль перезапускается.

## Визуализация (шаблоны визуализации)

Папка[`vis-templates/`](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/vis-templates/) Содержит готовые представления **vis 1** для двух устройств: общий обзор, одна страница с подробной информацией по каждому устройству с элементами управления, история энергопотребления и представление для телефона. Они используют только точки данных. `faikout.0` и виджеты этого адаптера — никаких скриптов, никаких других адаптеров. Инструкции по импорту: [vis-templates/README.md](/#/docs/adapterref/iobroker.faikout/vis-templates/README.md) .

## Языки

Адаптер, его страница настроек, карточки устройств и названия точек данных доступны на английском, немецком, русском, португальском, нидерландском, французском, итальянском, испанском, польском, украинском и упрощённом китайском. Немецкий и английский поддерживаются автором; остальные девять переводов выполнены машинным способом и прошли машинную вычитку (единообразие терминов, проверка верстки на всех языках), но не проверены носителями языка - исправления приветствуются (issue или pull request). Виджеты vis показывают свои тексты на тех же одиннадцати языках (они следуют языку vis и по умолчанию используют английский); их имена атрибутов также переведены. Пошаговое руководство существует на [английском](/#/docs/adapterref/iobroker.faikout/docs/en/README.md) и [немецком](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md) языках.

## Торговая марка и связь с проектом по разработке аппаратного обеспечения.

_Faikout_ — зарегистрированная торговая марка компании Andrews & Arnold Ltd. Данный адаптер является независимым программным обеспечением и не связан с компанией Andrews & Arnold Ltd или авторами [ESP32-Faikout,](https://codeberg.org/RevK/ESP32-Faikout) а также не поддерживается ими. Название используется исключительно для указания того, с каким оборудованием взаимодействует адаптер.

Исходный код аппаратного проекта не включен. Адаптер был написан с нуля для работы с интерфейсом MQTT; имена полей и списки значений обязательно совпадают, поскольку это предписывает протокол. Аппаратный проект распространяется под лицензией GPL, а данный адаптер — под лицензией MIT — это отдельные работы, взаимодействующие по сетевому протоколу.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.2.4 (2026-11-27)
- Security (repository checker W5057/W5058): the module password field in the "bind module" dialog (`_bindPass`) is
  listed under `protectedNative` and `encryptedNative`. Admin never stores fields starting with `_`, so there is no old
  plain-text value to migrate; existing installations need no action.
- Maintenance: news entry 1.0.0 removed (never published on npm, W2004), dependabot also covers `/src-admin` (W8905).

### 1.2.3 (2026-11-25)
- Daikin power limit: hints and guide shortened to two points (suggestion from a tester) – the Daikin Wi-Fi module must
  be switched on ("SP 1"), and demand control in the Daikin app (Onecta) must not be set to "Auto". The table with four
  cases is gone; up to 1.2.2 the texts distinguished by internet access, which was imprecise.
- Multi split (#14): `outdoorUnits.<id>.copToday` is cleared when there is no value for today yet – up to 1.2.2 the value
  of the previous day stayed after midnight. New data points per outdoor unit: `copYesterday`, `energyYesterday`,
  `energyLastMonth` and `otherYesterday`.
- Log (#15): repeated error messages of a module (e.g. `comms: {"protocol":"S21","timeout":true}` about every 0.5 s
  while the unit has no power) are summarised: the first one as a warning, further ones at debug level with a
  counter, an info line every 15 minutes while it lasts and one info line when the messages stop.
- Meters after a power cut: a tester's units reported lower meter readings at whole kWh afterwards (163800 → 163000 Wh).
  This is still handled as a step backwards (counted values kept, never as a wrap at 6553.5 kWh); the multi split
  comparison of the outdoor unit meters now pauses for a few minutes after such a step, because the modules report
  it one after another.
- Energy meters: the module counters `energy`, `energyheat` and `energycool` are 16 bit in steps of 100 Wh and wrap
  around at 6553.5 kWh ([RevK/ESP32-Faikout #682](https://codeberg.org/RevK/ESP32-Faikout/issues/682)). The consumption
  values now count on across the wrap (old value within 50 kWh of the maximum, new value below 50 kWh) instead of
  losing the consumption up to it; any other step backwards is still treated as a reset. The multi split comparison of
  the outdoor unit meters also tolerates the wrap.

### 1.2.2 (2026-11-23)
- History (InfluxDB, SQL, history): the manual measurement in the Efficiency tab now reads the newest value up to 30 days back
  instead of 24 h, so values that have not changed for a long time (e.g. `control.mode`, `control.fan` with "only changes")
  are found. Tested against history 5.5, InfluxDB 1.8/2.7/3 (influxdb 5.5) and SQL 4.7 with SQLite, MariaDB, PostgreSQL and MS-SQL.

### 1.2.1 (2026-11-23)
- Multi split: the reported power `status.consumption` (S21 "FX60") is that of **each indoor unit** – the
  modules of one system report different values while the compressor `status.comp` is the same (tester
  report, Faikout wiki: "Power consumption of indoor unit"). Up to 1.2.0 the adapter took it as the power of
  the shared outdoor unit. Now the power of the outdoor unit (tile, device card, `outdoorUnits.<id>.power`),
  the header "Power" in the consumption chart and the system COP use the **sum** of the indoor units; the
  device card of an indoor unit shows "Power" (its own) instead of "Power outdoor unit".
- COP per indoor unit on multi split: electricity again from the reported power, so the **current COP** is
  available again. A plausibility check compares it with the indoor unit's own heating/cooling meter (window
  1 kWh); if the power turns out to be that of the whole outdoor unit (more than 1.5 times), the adapter falls
  back to the meter and counts the power once per outdoor unit (log entry).
- Multi split suggestion: equal outdoor unit meters **and** compressors running alike make it *certain*
  right away (no waiting for the meter observation).
- Energy is not affected: `energy` stays the meter of the outdoor unit, `energyheat`/`energycool` per indoor unit.
- Multi split, check of a saved assignment: meters up to 200 Wh apart count as equal (the modules report at
  different times in 100 Wh steps). Meters that differ more are no longer a warning on their own – with the same
  compressor speed (`comp`) the tile says "Compressors run in step – the assignment fits". Only if the meters
  differ and the compressors ran mostly differently for at least 30 minutes, a neutral note appears (info in the
  log instead of a warning). No error colour for an assignment the user saved; the colour bar at each indoor unit
  has a tooltip and the tab a legend (tester report, forum).
- Climate control: after an adapter start, a broker change (internal ↔ external), a reconnect or when a module
  is back online (online after offline, also after a module restart), the first reported state no longer counts
  as a manual override. Up to 1.2.0 it was compared with the last state before (possibly another unit at the
  other broker) and could lock schedule and levels for hours ("manual change detected (target)"). The adapter
  now takes the state over and sends its set point again; real manual changes during operation are still detected.
  A lock from a real manual change before the restart is kept.
- History (issue #12): the instance selection offers every data source the admin knows (`common.getHistory`:
  history, influxdb, sql …) instead of only `history`; if the chosen instance does not exist, the system's
  default history applies. The counters are registered once with "only changes" (retention etc. from the
  instance – no more forced "keep forever"); settings changed in the admin are no longer overwritten at the next
  start. The manual measurement reads history, InfluxDB 1.x/2.x and SQL alike: newest raw value before the
  moment (`returnNewestEntries`, `count`/`limit`, border values dropped), only from recorded data points, in
  parallel. Guide: which data points are written how often and what is needed for daily values only.

### 1.2.0 (2026-11-22)
- New tab **Multi split**: every system as a tile (outdoor unit, line, indoor units). Assign indoor units to a
  common outdoor unit by dragging, or apply a suggestion from the data per outdoor unit with ✓ (levels certain /
  still being checked / uncertain, arrows and labels A1, B1 …); the adapter never assigns by itself. The meter
  observation behind the suggestion survives an adapter restart.
- Device card per outdoor unit and data points `outdoorUnits.<id>.*`: power, energy today/this month, rest,
  shares of the indoor units and **system COP**.
- Climate control: one power limit per outdoor unit – all assigned indoor units (also those switched off) get the
  same value, the maximum of the requests of the running units; 100 % once when none runs
  (`outdoorUnits.<id>.demand`, `.demandReason`, `.leader`).
- Note for indoor units without a Faikout module: do not set an own power limit for them in the Daikin app.
- Daikin power limit: README and guide separate the app setting (Onecta demand control) from the Daikin Wi-Fi
  module itself (SP 1 / SP oFF) in one table; recommendation: module on, with cloud app "off", without internet
  app "manual (fixed value)" (partly tester reports, not yet confirmed).

### 1.1.1 (2026-11-22)
- Fix for multi split systems ([#8](https://github.com/SmarthomeElektroniker/ioBroker.faikout/issues/8)):
  according to the Faikout firmware the module field `energy` is the meter of the **outdoor unit**, while
  `energyheat`/`energycool` count per indoor unit. Several indoor units on one outdoor unit therefore all showed
  the same value. Device card ("Energy today/this month") and consumption chart ("All") now use heating +
  cooling per indoor unit, the chart total no longer counts the outdoor unit twice, and the power of a shared
  outdoor unit is added only once. Modules without heating/cooling meters keep `consumption.total`.
- Efficiency: if two modules report the same outdoor unit meter (multi split), COP/EER are calculated from the
  indoor unit's own heating/cooling meters (100 Wh steps) instead of the outdoor unit's power; there is no current
  COP in that case. New data point `efficiency.sharedOutdoorUnit`. Assigning indoor units to an outdoor unit
  (system COP) follows in a later version.
- `consumption.total.*` and `status.energy` stay unchanged, their names now say "Outdoor unit (module meter)".

### 1.1.0 (2026-11-22)
- Efficiency: estimated heat and cooling output, live COP/EER and heat/cooling energy and COP per day and
  month for every unit (data points `efficiency.*`). Calculated from airflow (fan level or fan speed via the
  airflow curve of the model) and the temperatures the unit reports; defrosting and pauses are detected and
  count no heat. Every value carries its quality (estimated, calibrated, measured) and an uncertainty in %.
  Units that do not report the required values (e.g. IR bridges) show "not available" with the reason.
- New tab "Efficiency": diagram of the calculation, one card per unit with live values, model choice
  (list of 96 Daikin indoor units from the manufacturer tables with source and gaps; own models can be added),
  airflow per fan level as draggable bars, ε per level, optional electricity price → cost per kWh of heat.
- Calibration assistant: choose an outlet sensor, the adapter measures for days (survives a restart) and shows
  the coverage per fan level and outdoor temperature; result with ε per level, residual error and reasoning,
  adopt or discard. Alternatively manual measurements (time and outlet temperature). Several calibrations per
  unit, reset to the data sheet estimate.
- Consumption chart: switchable to heat with a COP line (electricity stays the default); device card shows
  "COP today".
- Simulator (tests): true heat output, airflow and a simulated outlet sensor.

### 1.0.0 (2026-11-21)
- Climate control per unit: power limit by outdoor curve or "Auto" (previous day plus margin),
  weekly schedule with temperature levels, public holidays and absence, humidity and dew point control, manual
  override, frost protection, optional dry run. Every decision is shown with its reason.
- Two levels only: a global template and own values per unit, which arise when you change something
  for a unit ("Reset to the template" takes them back). "Scenes" are now called temperature levels and live in the tab "Schedules" together
  with the weekly schedules (also reachable from the device card, button "Weekly schedule").
  Factory defaults: lower limit 40 %, upper limit 100 % (was 95 %), top point of the heating curve
  −10 °C → 100 % (was 95 %); "2 K below the target → 100 %" stays.
- Settings of pre-release builds are migrated once at start: existing unit entries keep their own
  values (same behaviour as before), `regelSzenen`/`szenen` → `regelStufen`/`stufen`, the old
  factory defaults 95 % → 100 % (own values are never overwritten), broker user name `User` → `user`.
  Data points `regulation.schedule.scene`/`nextScene` → `level`/`nextLevel`, JSON key `scene` → `level`.
- Sensor sources with fallback (BLE sensor at the module, any data point, sensor of the unit);
  external or slow room sensors are handled by a slow correction of the unit's setpoint.
- Device cards with control state, weekly schedule dialog and details dialog; new VIS widget.
- The control data points live below `<unit>.regulation.*` with English IDs, state values and JSON
  keys; data points and JSON values of pre-release builds (`regel.*`, German keys) are moved or
  rewritten once at start.
- Instance settings ordered by importance: Setup, Schedules, Climate control, Consumption, Find modules,
  then the technical tabs (MQTT broker, Module settings); details for advanced users are collapsed.
  The setup tab lists the steps as a checklist that ticks off what is already done.
- Module settings can be read and written (with preview, backup and read-back).
- The reason why a unit does not accept the power limit is explained (Daikin Wi-Fi module and app).
- New tab "Find modules" in the instance settings: one-off mDNS search or check of a single
  address, read-only fingerprint of the module's settings page, status per module (connected,
  no broker, other broker, password protected, web login); new setting "Address for modules" with
  the ready-to-copy MQTT host value.
- "Connect a module": sets the MQTT host of one module to this adapter after a check and a
  confirmation, verifies that it reports within 90 s, and can restore the previous MQTT host.
- Optional external MQTT broker (for example Mosquitto) instead of the built-in one, with a
  connection test in the settings.
- Settings: setup guide as the first tab in numbered steps with a live status; module
  selection lists all units; sensor data points are checked while typing and show their live value;
  default curve as a table; consumption chart (stacked bars per unit, day/week/month/year).
- Device cards: "not set up" with a "Create schedule" button instead of "fault" while no schedule
  exists, buttons − and + for the target temperature, energy of the current month.

### 0.2.1 (2026-11-19)
- `control.swing` / `swingNum`: new value `H+C` (`horizontalComfort`, number 6) for comfort mode with
  horizontal swing. Comfort is a mode of the vertical louvres; the swing selector (e.g. in Lovelace) can now
  combine it with horizontal swing. Needs Faikout firmware with `H+C` support; older firmware reports `C`
  during comfort and treats a written `H+C` as `off`.
- Renamed modules (issue #6): after changing the hostname of a module, the adapter kept the old name in memory
  until the next restart and, once its objects were deleted, logged `State "...consumption..." has no existing
  object` every hour. The module is now recognised by its hardware ID (`info.id`): the old name is no longer
  updated, its consumption counters (today, month, JSON series) continue under the new name, and its objects
  stay untouched until you delete them (SmarthomeElektroniker)
- Deleted objects are noticed while the adapter runs: a deleted device is dropped, a deleted state or branch is
  created again before the next write; states are no longer written to objects that do not exist
  (SmarthomeElektroniker)
- Dev dependency `@iobroker/testing` 6.3.2 (SmarthomeElektroniker)

### 0.2.0 (2026-11-13)
- Numeric twins of the text control states: `control.modeNum`, `fanNum`, `swingNum` and `presetNum` with
  `common.states` (`{0: "off", 1: "heat_cool", ...}`) and the roles `level.mode.airconditioner`,
  `level.mode.fan`, `level.mode.swing` and `level.mode`, for Lovelace and the type detector (forum thread
  85668). Both forms are writable; a command on either sends exactly one command to the module, both are set
  with `ack=true` when the module confirms. Text states, vis widgets and device cards are unchanged.

### 0.1.0 (2026-11-12)
- Device manager support (`@iobroker/dm-utils`): one card per air conditioner in the admin tab "Devices"
  with the running operation (mode, current action, room/target/outside temperature, fan speed, humidity,
  power, energy today), one WiFi symbol for connection and signal (four levels plus dBm, crossed out
  when the module is disconnected), warning when the unit does not respond.
  On/off is a toggle in the status line that follows the state live and asks for confirmation. Mode (without
  "off", shows the last mode while the unit is off), target temperature (slider) and fan speed (Auto, Quiet and
  five level bars) can be changed directly on the card, also while the unit is off; choosing a mode switches the
  unit on. Everything is on the card itself, there is no separate control dialog. All controls write the
  `control.*` states, so commands take the usual path. No configuration actions on the cards.
- New state `control.selectedMode` (see above). German name of the outside temperature with "ß".

### 0.0.19 (2026-11-10)
- A setting the air conditioner does not accept (module message `error/<name>/failed-set`, e.g. demand control) is
  logged as a clear warning instead of the bare payload, and the last rejection is stored in the new state
  `info.failedSet` (requested values and time). Other module errors are logged with their topic (`comms`, …).
- Much lower CPU and database load (issue #5): states are only written when their value changes (unchanged values are
  refreshed every 5 minutes so their timestamp stays current), the hourly JSON series only at the change of hour, the
  daily/monthly series only when their content changes, and the meter readings in the device object at the change of
  hour, after a rebase, every 10 minutes at most and on shutdown – instead of everything on every module message.

### 0.0.18 (2026-10-25)
- VIS widgets: fixed rendering in the vis runtime – the widgets showed nothing and logged `missing ) after argument list`.
  They now subscribe the data points of their device themselves (vis only subscribed the device object), so values
  and states are shown and kept up to date. Energy history: works with vis 1 (`getStates`), shows a fixed range
  (last 24 hours / 31 days / 12 months) and formats numbers in the VIS language.
- VIS widgets: the accent colour follows the mode again (heating orange, cooling blue, off grey) – jQuery 1.11 in vis 1
  cannot set CSS custom properties with `.css()`, so it always stayed blue.
- New: vis templates (`vis-templates/`) – overview, detail page per unit, energy and phone view.

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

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