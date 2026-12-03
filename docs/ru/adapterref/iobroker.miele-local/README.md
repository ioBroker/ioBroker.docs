---
chapters: {"pages":{"en/adapterref/iobroker.miele-local/README.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README.md"},"en/adapterref/iobroker.miele-local/README_de.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README_de.md"},"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md":{"title":{"en":"Ein unbekanntes Miele-Gerät erkunden"},"content":"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.miele-local/README.md
title: ioBroker.miele-local
hash: I3pKGfbSOn7oOI0YrAxUpCuHQk2FgL9K57uSO4lA638=
---
![Логотип](../../../en/adapterref/iobroker.miele-local/admin/miele-local.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.miele-local.svg)
![Лицензия: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

# IoBroker.miele-local
*Читайте это на другом языке: [Немецкая документация](/#/docs/adapterref/iobroker.miele-local/README_de.md).*

Этот адаптер подключает современные устройства **Miele@Home** **локально, без интернета**. Он работает по локальному протоколу Miele (`MieleH256` / DOP2) напрямую через LAN - во время работы не нужна учетная запись в облаке и не требуется обход через стороннее API Miele.

Одноразовый **вход** в учетную запись Miele нужен только для получения общего для всего домохозяйства локального ключа (GroupID/GroupKey). После этого адаптер работает офлайн, а приложение Miele продолжает работать без изменений.

**Что он делает:** считывает текущее состояние каждого прибора в виде простого текста, записывает каждую завершённую программу вместе с её расходом и, если вы разрешите, запускает, останавливает и ставит на паузу приборы.
**Что ему нужно:** один логин и либо mDNS в вашей сети, либо IP-адреса приборов.

## Быстрый старт
1. Установите адаптер и создайте экземпляр.
2. На вкладке **Login** выберите свою страну и выполните три шага ниже.
3. Вставьте полученный адрес `miele://…` и нажмите **Fetch GroupKey**.
4. Сохраните. Адаптер находит ваши приборы и создает их состояния.

Если адаптер запущен в Docker-контейнере с сетевым режимом bridge, обнаружение не найдёт ни одного устройства - введите IP-адреса вручную на вкладке **Appliances**. См. [Сеть](#network-ports-docker-push).

### Вход в систему пошагово
Последний адрес использует схему `miele://` мобильного приложения. Настольные браузеры не могут его открыть, поэтому страница останавливается на вращающемся колесе, и вы считываете адрес из браузера самостоятельно.

1. **Подготовьте DevTools.** Нажмите **Open login page** - откроется новая вкладка. Там нажмите **F12** и переключитесь

перейдите на вкладку **Network** и включите сохранение журнала:

- **Chrome / Edge / Brave:** установите флажок **Preserve log**.
- **Firefox:** значок шестеренки ⚙️ → **Persist Logs**.
2. **Войдите в систему.** Введите адрес электронной почты и пароль вашей учетной записи приложения Miele. Затем страница зависнет на

вращающийся индикатор загрузки или сообщение о сбое загрузки - вот что здесь считается успехом.

3. **Скопируйте адрес.** На вкладке Network прокрутите до последней (обычно красной) записи, которая начинается с

`redirect?redirect_uri=miele…` или `miele://oauth2-code/…`. Щёлкните правой кнопкой мыши → **Копировать URL**, вставьте его в поле **miele:// redirect URL** и нажмите **Fetch GroupKey**.

Затем GroupID и GroupKey сохраняются в конфигурации экземпляра, при этом ключ шифруется. Эту процедуру вам больше никогда не потребуется выполнять.

**Вход не работает с `invalid_request … unknown contextId`?** Служба входа Miele переключается между двумя доменами во время авторизации и теряет сеанс, когда блокировщик рекламы или строгая защита от сторонних cookie мешает работе. Откройте страницу входа в приватном окне без расширений.

**Перенос на другую систему.** GroupID и GroupKey никогда не меняются. Резервная копия конфигурации ioBroker (например, BackItUp) переносит их на новую систему, а повторный вход там занимает около двух минут. На странице администрирования ключ отображается только в виде заполнителя.

## Что вы получаете
Каждый прибор превращается в одно устройство, а его серийный номер используется в качестве ID. Ниже:

### `state` - что прибор делает прямо сейчас
| Состояние | Значение |
|---|---|
| `status` | рабочее состояние. Число содержит обычный текст в виде списка значений, поэтому браузер объектов и VIS показывают "In use" вместо `5`. |
| `programId` / `programText` | запущенная программа |
| `programPhase` / `programPhaseText` | этап в рамках программы |
| `remainingMinutes`, `elapsedMinutes`, `startInMinutes` | время в минутах |
| `remainingSeconds`, `elapsedSeconds` | до секунды, если включено |
| `estimatedEndTime` / `estimatedEndTimeText` | прогнозируемое завершение (метка времени в мс / `HH:MM`) |
| `progress` | прогресс выполнения программы в % (прошедшее время / (прошедшее время + оставшееся время)), 0, пока ничего не выполняется |
| `temperature`, `targetTemperature` (плюс зоны 2 и 3) | температуры |
| `signalDoor`, `signalInfo`, `signalFailure` | флаги двери и сигнала |
| `mobileStart` | MobileStart включен на устройстве (третий элемент `RemoteEnable`) |
| `fullRemoteControl` | удалённое управление, включённое в настройках устройства (первый элемент) |
| `smartGrid` | SmartGrid включен, только для стиральных машин и сушилок (второй элемент) |
| `light`, `spinningSpeed`, `dryingStepText` | зависит от устройства |
| `light`, `spinningSpeed`, `dryingStepText` | зависит от прибора |

Сырые числа и их `…Text`-аналоги существуют рядом намеренно: сырое значение нужно для сравнения и построения графиков, а текст нужен для отображения. Начиная с версии 0.3.37 сырое значение само содержит простой текстовый список, поэтому в большинстве мест текстовое состояние больше не нужно.

**Язык текстов.** Состояния `…Text` записываются на немецком языке или, если опция "State names in German" выключена, на английском. Это не изменилось: сценарии сравнивают их именно с этими значениями.
Карточки менеджера устройств их не используют. Начиная с версии 0.5.1 карточка показывает необработанное значение вместе с таблицей значений на **системном языке** ioBroker (все одиннадцать языков админки). Статус, тип программы, этап сушки и фаза переведены полностью на каждом языке. Названия программ взяты из сообщества переводов Home Assistant. Для польского языка названия программ стиральных машин и сушильных барабанов взяты из польской инструкции по эксплуатации Miele (`lib/werte_eigen.js`), и только те названия, которые встречаются там дословно. Там, где нет названия ни в одном из источников (украинский полностью, польский для остальных приборов и для программ, которых нет в инструкции, русский и голландский частично), карточка показывает английское название. Ничего не угадывается. Неизвестное необработанное значение отображается как число.

**Текстовые состояния на другом языке (необязательно).** *Polling & values → Язык текстовых состояний* записывает `statusText`, `programText`, `programPhaseText`, `programTypeText` и `dryingStepText`, а также списки значений исходных состояний, на любом из одиннадцати языков администратора вместо немецкого или английского. Если для языка нет перевода, записывается английский текст. Названия программ берутся из Home Assistant и, для польских стиральных машин и сушильных машин, из польских инструкций по эксплуатации Miele, как на карточках. По умолчанию всё остаётся как было.

При выключенной опции "State names in German" названия и описания состояний намеренно остаются простым текстом на английском: многоязычное название вернуло бы немецкое название в немецкоязычном admin и сделало бы опцию бесполезной.

### `control` - команды (только при включенном управлении устройствами)
`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`: запишите `true`, чтобы отправить команду; адаптер подтверждает каждую команду, причина сбоя указана в комментарии к состоянию.
`canStart`, `canStop`, `canPause`, `canPowerOn`, `canPowerOff` (только для чтения) показывают, имеет ли команда смысл в текущем состоянии и поддерживается ли она устройством - карточки устройств отображают с их помощью свои кнопки, VIS может делать то же самое.

### `info` - что представляет собой устройство
`connected`, `techType`, `fabNumber`, `matNumber`, `deviceType`, `xkmType`, `xkmVersion`, `protocolVersion`, `operatingHours` и счетчики опроса `pollTotal`, `pollErrors`, `pollRetries`, `pollErrorRate`. `lastError` содержит причину последней неудачной попытки запроса.

### `eco` - энергия и вода
`eco.energy` (кВт·ч), `eco.energyWh` (Вт·ч), `eco.water` (л), если устройство их предоставляет, а также `eco.source`, указывающий, из какого источника получено значение. Считывается через DOP2; пока это поддерживают стиральные машины. **Энергия не является измерением:** стиральная машина сообщает тепловую энергию, которую она *планирует* затратить на основную стирку, то есть запланированное время нагрева × номинальная мощность нагревателя при 230 В (WCR860: 2020 Вт).
Она задаётся один раз, когда начинается нагрев, и никогда не обновляется. Она не включает двигатель, насосы и электронику, а также нагрев на других фазах, а короткие и холодные программы сообщают 0. По измерениям на WCR860 она совпадает с реальным нагревом при обычных горячих программах с погрешностью в несколько процентов, но не с общим потреблением. Чтобы получить реальное значение, введите показания счётчика измерительной розетки на вкладке **Опрос и значения**. Тогда адаптер будет записывать, сколько энергии фактически потребляла каждая программа.

Адаптер также запрашивает контекст устройства `2/1585` (и `2/391`) независимо от листа стиральной машины `2/6195`. Его значения появляются в `detail.ecoFeedback` (только если прибор действительно их хранит): энергия и вода последней программы (6.3/6.4), счетчики за срок службы (6.5/6.6) и контейнеры TwinDos/AutoDos (6.7). Значения «последней программы» **не** заменяют `eco.*` - во время работы там по-прежнему отображается предыдущая программа. Для приборов без `2/6195` (например, посудомоечной машины) потребление на программу берется из **разницы счетчиков за срок службы** между началом и концом; затем `eco.*` содержит это значение, а `eco.source` указывает, что `Appliance (lifetime counters 2/1585)`.

### `history` и `stats` - что было запущено
Каждая завершённая программа записывается с продолжительностью, программой, расходом энергии и воды. Сами приборы ничего не сохраняют, поэтому история начинается с момента включения этой функции и не может быть заполнена задним числом. `history.cyclesJson` содержит последние программы, `stats.week`, `stats.month`, `stats.year` и `stats.total` - суммы рядом с ними.

### `control` - только если вы разрешите
`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`. Запись `true` запускает команду, после чего состояние сбрасывается автоматически. Команды работают только при включенном **MobileStart / remote control** на устройстве, а некоторые прошивки вообще отклоняют записи в DOP2.

`powerOn` и `powerOff` переключают так же, как приложение Miele (начиная с 0.4.3): они записывают состояние прибора в лист DOP2 `2/1586` (4 = вкл., 1 = выкл.). Если прибор спит и отвечает HTTP 500, он пробуждается командой `{"DeviceAction":2}`, и запись повторяется не более двух раз. Только после этого пробуется более старый UserRequest `2/1583`. Кофемашины с версией протокола 2 переключаются через Dop1. После этого состояние считывается повторно; комментарий `c` у состояния сообщает, какой способ сработал и изменился ли статус. Если операция не удалась, `c` поясняет HTTP-статус: **404** = модуль связи не поддерживает управление DOP2 (например, XKM EK057), **403** = удаленное управление отключено на приборе, **500** = прибор не принимает команду в его текущем состоянии. При уровне журналирования экземпляра **debug** каждый шаг записывается в журнал с ресурсом, HTTP-статусом и ответом в шестнадцатеричном виде (без ключей).

## Настройки
| Вкладка | Что содержит |
|---|---|
| **Вход** | страна, пошаговый вход, полученный адрес |
| **Устройства** | обнаружение через mDNS, резервное сканирование IP-адресов, ручное указание IP-адресов |
| **Опрос & значения** | интервалы опроса, названия немецких федеральных земель, времена с точностью до секунды, EcoFeedback, счётчик энергии, внутренние особенности устройств |
| **Push & порты** | необязательный канал реального времени и его входящий порт, необязательный сервер времени |
| **Управление** | переключатель, который создает записываемые состояния |
| **История** | запись завершённых программ, кольцевой буфер, хранение, адаптер History |
| **Диагностика** | все для поиска неисправностей и сопоставления полей - выключено по умолчанию |
| **Продвинутый** | GroupID и GroupKey вручную |

Каждое поле в админке сопровождается пояснением прямо под ним, поэтому на этой странице они не повторяются.

## Сеть: порты, Docker, push
| Направление | Порт | Назначение | Обязательный |
|---|---|---|---|
| входящий | TCP *push-порт* (по умолчанию 18082) | устройства отправляют обновления в ioBroker | только при использовании push |
| вх./исх. | UDP 5353 (mDNS) | обнаружение и регистрация push-уведомлений | для обнаружения |
| исходящий | TCP 80 → устройства | чтение состояний, отправка команд | да |
| исходящий | TCP 443 → miele-iot.com | получение GroupKey | только для входа |
| входящий | TCP *порт сервера времени* (по умолчанию 8780) | устройства получают время от часов | только с сервером времени |

Без push **входящий порт не требуется**. Для mDNS ioBroker и устройства должны находиться в одном широковещательном сегменте. Отдельные IoT-WLAN или VLAN, брандмауэры (включая брандмауэр Windows на тестовом компьютере) и маршрутизаторы, которые фильтруют multicast, так же препятствуют обнаружению. Во всех этих случаях надежный способ - ручной список IP-адресов.

**Docker.** В контейнере с сетевым режимом bridge многоадресная рассылка не пересылается, поэтому обнаружение ничего не находит - введите IP-адреса вручную, после этого опрос работает нормально. Push там вообще не работает, потому что устройства не могут достучаться до контейнера: адрес для обратного вызова находится за NAT.
Для надёжной работы push требуется `network_mode: host`.

**Как работает push.** Адаптер регистрирует себя для каждого прибора как домашний одноранговый узел (`PUT /Devices/<series>/SuperVision/<own-fab>`) и подписывается, указывая URL для обратного вызова. После этого прибор присылает изменения без запроса, в течение секунды. Это умеет не каждый модуль: более старые XKM EK037 и EK057 принимают подписку, но ничего не отправляют. Надёжным способом остаётся опрос.

## Сервер времени для устройств (необязательно)
Часы в бытовой технике Miele синхронизируются не через NTP, а с помощью **собственного HTTP-запроса**. Модуль связи разрешает `ntp.mcs2.miele.com` и каждые 30 секунд отправляет запрос, пока не получит ответ:

```
GET http://ntp.mcs2.miele.com/V2/NTP/ HTTP/1.1
Host: ntp.mcs2.miele.com
Accept: application/vnd.miele.v1+json
```

Miele отвечает на `{"time":<Unix seconds>}`. Бытовая техника <b>без доступа в интернет</b> (сеть IoT без выхода наружу) никогда не получит этот ответ: её часы сбиваются, и после перехода она может остаться на летнем времени. Опция NTP в DHCP или NTP-сервер в вашей сети не помогают - бытовая техника не использует NTP.

Адаптер может давать тот же ответ и в вашей сети. Включите **Push & ports → Отвечать на запрос времени от приборов** (по умолчанию выключено) и выберите порт (по умолчанию 8780). **Сама по себе эта настройка ничего не делает**: адрес назначения жестко задан в модуле, поэтому необходимо перенаправить приборы одним из следующих способов:

1. **Роутер: destination NAT / перенаправление портов.** Источник = бытовая техника Miele, назначение

`ntp.mcs2.miele.com` (сейчас `52.136.223.17`; проверить можно через `nslookup`) TCP 80, перенаправляется на IP-адрес ioBroker и порт, заданный здесь. В UniFi: *Settings → Routing → NAT → Destination NAT*.
Сервис может оставаться на высоком порту: роутер сам выполняет преобразование 80 → порт.
**Если ioBroker находится в той же подсети, что и устройства**, добавьте для этого потока также source NAT (masquerade, например, на адрес самого роутера). Иначе ioBroker будет отвечать устройству напрямую, ответ не придет с того адреса, к которому обращалось устройство, и будет отброшен.
Также разрешите этот поток в файрволе роутера, если он фильтрует трафик внутри этой сети или зоны.

2. **DNS-перезапись** (AdGuard Home, Pi-hole, dnsmasq): `ntp.mcs2.miele.com` → IP-адрес ioBroker. The

Затем устройство подключается к **порту 80** этого IP-адреса, поэтому сервис должен быть там доступен: в Docker сопоставьте порт 80 хоста с настроенным портом (`-p 80:8780`); без Docker либо задайте порт 80 (требуются права root или `CAP_NET_BIND_SERVICE`), либо перенаправьте порт 80 средствами файрвола хоста. Порт 80 не должен быть занят другим веб-сервером на этом хосте.

**Docker:** при сетевом режиме bridge порт должен быть указан в сопоставлении портов контейнера. Если вы добавляете порт, контейнер нужно пересоздать. Если один из проброшенных портов не используется, используйте его.
**Брандмауэр:** брандмауэр на хосте (например, Synology DSM) должен разрешать TCP-подключения к этому порту от устройств.

**Проверка:** `info.timeServer.running` - это `true`; `info.timeServer.requests`, `lastRequest`, `lastClient` и `info.timeServer.clients.<ip>.*` считают каждый отвеченный запрос. В зависимости от настройки Docker и source NAT отправитель может отображаться как шлюз Docker (например, `172.17.0.1`) или маршрутизатор, а не устройство. Если ничего не приходит, проблема в перенаправлении или брандмауэре, а не в адаптере.

**Ограничения:** сервис передает данные только в UTC. Часовой пояс и переход на летнее время применяются самим прибором (задаются на приборе или в приложении Miele). Все, кроме `GET /V2/NTP/`, возвращает ответ 404. Запросы регистрируются только на уровне debug.

### Поддержание времени прибора в местном часовом поясе (необязательно)
Некоторые приборы правильно работают с UTC, но переходят на летнее время по собственному графику: духовой шкаф H2469BP еще несколько часов после перехода 25.10.2026 показывал летнее время. **Push & ports → Держать часы прибора на местном времени** (по умолчанию выключено) при запуске и затем каждый час проверяет все приборы через `Settings/TimeSync` и, если их часы отличаются от местного времени ioBroker (часовой пояс хоста/контейнера ioBroker) более чем на 2 минуты, устанавливает время подписанным запросом, который содержит только `DateTime` (`NTPEnabled`, `UTCOffset` и `TimeMaster` не изменяются). Каждая коррекция записывается в журнал на уровне info; `<appliance>.info.timeSync.lastDeviation` (секунды, положительное значение = прибор спешит) и `lastSet` показывают результат. Приборы, которые не передают `TimeSync` (например, G5840, WCR860 отвечают 503), не затрагиваются. Работает без указанного выше сервера времени и без "Allow control".

## Конфиденциальность
Адаптер не хранит **никаких персональных данных**. GroupID, GroupKey и refresh token хранятся только в зашифрованной конфигурации экземпляра или в объектах ioBroker. Ничего не передаётся третьим сторонам, а в штатном режиме работы облачное подключение вообще не используется.

Одно исключение, о котором стоит знать: сбор диагностических данных записывает **время начала и окончания каждой программы**. Эти данные остаются в вашем экземпляре - но если вы передадите сбор или его экспорт в CSV кому-либо, вместе с ним вы передаете и эти времена.

## Совместимость и ограничения
- Протестировано на стиральной машине (WCR860/EK037), посудомоечной машине (G5840/EK037) и духовом шкафу

(H2469BP/EK057).

- Холодильное оборудование обычно локально доступно только для чтения: прошивка отклоняет запись.
- Control требует наличия MobileStart на устройстве; некоторые прошивки отвечают на записи DOP2 кодом 404 или 500.
EcoFeedback доступен не везде. Протестированная здесь посудомоечная машина не передает данные об энергопотреблении и расходе воды.

счетчик по любому читаемому листовому состоянию - для этого прибора значения должны поступать из облака.

- Push - это дополнительная возможность, работающая по принципу best-effort, а по умолчанию используется опрос (polling).

## Диагностика
По умолчанию всё в этом разделе отключено, и для повседневной работы оно не нужно. Оно нужно для одного вопроса: в каком именно сыром поле вашего устройства хранятся данные об энергии и воде. Номера полей различаются в зависимости от серии, а значения по умолчанию в адаптере взяты из WCR860.

**Сырые поля.** Записывает все поля eco leaf в `eco.fieldsJson`, а не только два вычисляемых.

**Сбор данных.** Записывает один набор данных на каждую завершённую программу: модель, программу, все исходные поля и в конце итоговое состояние каждого отвечающего листа. Чтобы превратить это в сопоставление, адаптеру нужно эталонное значение: либо из облачного адаптера, либо введённое вручную в `collection.inputEnergy` и `collection.inputWater` после программы. `collection.progress` показывает, чего ещё не хватает, а `collection.finding` содержит результат: какое поле подходит, с каким делителем и насколько точно.

**Сканирование листьев.** DOP2 адресует данные как `unit/attribute`, и лишь небольшая часть этих адресов где-либо задокументирована. Сканирование проходит по адресному пространству достаточно плавно, чтобы не перегружать модуль; `collection.scanJson` собирает то, что ответило, включая серийный номер, MAC-адрес, IP-адрес и название Wi-Fi-сети. **Для передачи используйте `collection.scanJsonAnonym` **: те же данные, но с замаскированными этими полями. Адреса, ответ которых адаптер пока не может декодировать, сохраняются как ответившие, с текстом ошибки и исходными байтами, поэтому сканирование всегда завершается. `collection.trendLeaf` подробно записывает один лист во время работы программы: поле, значение которого растёт по мере расхода, и есть то, что вы ищете.

**Экспорт в CSV.** Кнопка на вкладке «Диагностика» записывает две таблицы в файловую область экземпляра и открывает первую:

- `collection-<date>.csv` - одна строка на программу: времена, программа, опорные значения, каждое необработанное

поле в отдельном столбце, а для каждого листового поля - значение в начале, значение в конце и разность между ними. Для счетчиков за всё время имеет смысл только эта разность.

- `finding-<date>.csv` - одна строка на поле: насколько оно соответствует эталону, лучший делитель,

среднее значение и наибольшее отклонение. Именно этот ответ и ради него существует коллекция.

Разделитель - точка с запятой, десятичный разделитель - запятая, BOM. Двойной щелчок открывает такие файлы в электронной таблице.

**Исследование неизвестного устройства.** [docs/geraet-erkunden.md](/#/docs/adapterref/iobroker.miele-local/docs/geraet-erkunden.md) (на немецком языке) описывает всю процедуру по порядку: когда выполнять сканирование, как отличить отказ от сигнала занятости, как интерпретировать последовательность чисел, когда она уже получена, и что нужно полю, понятому в ходе анализа, прежде чем оно станет состоянием. В нём также записано, что *не* сработало, чтобы никто не повторял эти попытки.

## Юридическая информация / Отказ от ответственности
Это **неофициальный, самостоятельно разработанный** проект, который **не связан с [Miele & Cie. KG](https://www.miele.com/)** и не одобрен и не проверен ею. "Miele", "Miele@home" и связанные с ними названия являются товарными знаками [Miele & Cie. KG](https://www.miele.com/) и используются здесь только описательно, чтобы указать на совместимость. Информацию о самих приборах можно получить у производителя по адресу <https://www.miele.com/>.

Адаптер использует локальный протокол, который был публично задокументирован путем **реверс-инжиниринга**. Использование осуществляется **на ваш собственный риск**; в зависимости от устройства и прошивки это может повлиять на право на гарантийное обслуживание. Программное обеспечение распространяется под лицензией MIT **без каких-либо гарантий** (см. LICENSE). Автор не несет ответственности за повреждение устройств, данных или любые другие последствия использования.

## Благодарности
Особая благодарность [meistermopper](https://github.com/meistermopper), опытному разработчику адаптеров ioBroker, который по собственной инициативе проверил этот адаптер и внёс существенные улучшения: периодическое фоновое обнаружение бытовых приборов, выходящих из режима ожидания, состояние доступности для каждого устройства, исправленные роли и единицы измерения состояний, явные значения по умолчанию для всех состояний и документацию на немецком языке. Его работа вошла в релиз 0.3.0.

Локальный протокол (`MieleH256`, DOP2, provisioning) основан на открытых работах по реверс-инжинирингу проектов `MieleRESTServer` (akappner), `home-assistant-miele-mobile` и `ha-miele-at-lan`.

## Благодарности
Таблицы программ и фаз в `lib/enums.js` и соответствие типов устройств таблицам взяты из [Home Assistant](https://github.com/home-assistant/core) (Apache License 2.0, © Home Assistant Authors), перенесены через [ha-miele-at-lan](https://github.com/tiehfood/ha-miele-at-lan) (MIT, © tiehfood) и сверены с [ioBroker.miele-unbound](https://github.com/meistermopper/ioBroker.miele-unbound) (MIT, © meistermopper). Благодарим все три проекта.

Переводы названий статусов, фаз и программ в `lib/werte_ha.js` (отображаются на карточках менеджера устройств) взяты из сообщества переводов интеграции Miele для Home Assistant (Apache License 2.0, © Home Assistant Authors) и извлечены с помощью `tools/werte-uebersetzungen.js`. Пробелы и некоторые исправления описаны в `lib/werte_eigen.js`.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.6.1 (2026-11-24)
- (SmarthomeElektroniker) `state.mobileStart` read the wrong element of `RemoteEnable`. The appliance reports `[remote control, SmartGrid, MobileStart]` in the same order as the Miele cloud (`fullRemoteControl`, `smartGrid`, `mobileStart`); until now the second element (SmartGrid) was shown as MobileStart, so MobileStart stayed `false` and washing machines with SmartGrid enabled showed it as `true`. New states `state.fullRemoteControl` (all appliances) and `state.smartGrid` (washing machines, dryers, washer-dryers). Thanks to Reinfelderjung for the precise report with raw values
- (SmarthomeElektroniker) German: washing machine programme 50 (`dark_garments`) is now „Dunkles“ (was „Dunkles/Jeans“, which is programme 10048 `dark_jeans`), as shown on a WCR860. **Visible change:** the German `state.programText` changes accordingly
- (SmarthomeElektroniker) Polish: „Expres 20“ (washing machine) and „Expres“ (tumble dryer) with one s, the spelling of the newer appliances (control panels WWF 664 and TWF 760 WP). Thanks to @KPIotr89 for the feedback
- (SmarthomeElektroniker) Polling: right after switching on (status 2 "On") an appliance is polled at the active interval for 5 minutes. Directly after switching on, `/State` still reports programme 0; status 3 "Programmed" with the selected programme only follows later (WCR860: at the next poll). At the idle interval (2 min) that next poll could come after the appliance had already been switched off again, so the selected programme never showed up

### 0.6.0 (2026-11-19)
- (SmarthomeElektroniker) DOP2 parser reads type 33 (list of structures, AStruct). Until now a leaf containing it (e.g. `2/1585`, `2/17`, `2/131`) failed completely with "Unknown DOP2 field type 33".
- (SmarthomeElektroniker) The device context `2/1585` (and `2/391` as fallback) is queried independently of the washing-machine leaf `2/6195`. Values of the appliance's own EcoFeedback (fields 6.3–6.6, 6.29, 6.31) honour the unit type (121/46 = Wh, 45 = kWh, 44 = l) and are only created if the appliance keeps them; TwinDos/AutoDos containers (6.7) appear as JSON. Appliances without `2/6195` (dishwasher) get energy and water per programme from the difference of the lifetime counters 6.5/6.6. The "last programme" values no longer replace `eco.*` while a programme runs.
- (SmarthomeElektroniker) Leaf scan: answers that cannot be decoded count as answered (status 200, error text and raw bytes kept separately), so the scan always completes. New `collection.scanJsonAnonym` without serial number, module number, MAC, IP and Wi-Fi name, for sharing.
- (SmarthomeElektroniker) Leaf scan is now slow and gentle: each appliance has its own independent pace, at most one request every 25 s per appliance and never two at once to the same appliance - a hanging appliance no longer holds up the others; the scan gives way while the regular polling of that appliance is running (during a programme at most one per minute per appliance, where a 500 never counts), back-off of 5 → 30 min after connection errors. Rejections (404/500) only become final after two answers at least 6 h apart while the module is proven awake; 500s from old scans are asked again. `14/1565` is masked in `scanJsonAnonym`.
- (SmarthomeElektroniker) `/State.ExtendedState` is logged (debug) and kept as raw hex in `collection.extendedState`, for diagnostics only.
- (SmarthomeElektroniker) Names according to the measurements of 13.11.2026 (object IDs unchanged): `eco.energy`/`eco.energyWh` "Heating energy (setpoint at 230 V)", `detail.process.heatingEnergy`/`heatingTime` "(setpoint)", field 16 `energyConsumed` "Drive energy" in Wh (final value kept after the programme), field 4 "Elapsed time".
- (SmarthomeElektroniker) Debug log: one line per appliance for 2/6195, 2/1585, 2/391 and ExtendedState, without the full serial number.
- (SmarthomeElektroniker) Debug log: no more "final phase" / "final reading attempt" lines for appliances that have rejected the eco leaf and both context leaves - nothing was queried there anyway.
- (KPIotr89) New option **Language of the text states** (Polling & values): `statusText`, `programText`, `programPhaseText`, `programTypeText`, `dryingStepText` and the value lists of the raw states in any of the eleven admin languages. Default unchanged (German or English, following "State names in German"); missing translations fall back to English. Polish programme names for washing machines and tumble dryers, word for word from Miele's Polish operating instructions, also on the device manager cards. Thanks to @KPIotr89 for the contribution (PR #23)

### 0.5.2 (2026-11-12)
- (SmarthomeElektroniker) Fix: a card could show "not connected" and still offer the On button (or the light). After a stop or restart of the adapter the `control.can*` states kept their last value, and appliances not found at start kept them as well. Now the adapter clears them on stop and for every appliance not found at start; an appliance that is not reachable or reports status 255 ("not connected") gets no button at all
- (SmarthomeElektroniker) The light button now also follows two read-only states, `control.canLightOn` and `control.canLightOff` (exactly one is true while the appliance is reachable). The card looks as before
- (SmarthomeElektroniker) German texts: `fan_plus` is now „Heißluft plus“ (was „Umluft“, also in the combined modes with moisture plus and microwave), `eco_fan_heat` „Eco-Heißluft“, programme `automatic` „Automatik“ (was „Automatic“), drying steps 4–7 corrected (they had wrong names) to „Handbügelfeucht 1/2“, „Maschinenbügelfeucht“, „Glätten“. **Visible change:** the German `state.programText` and `state.dryingStepText` change accordingly - scripts that compare against the old German text must be adjusted
- (SmarthomeElektroniker) French: the Off button reads „Éteindre“ (was „Arrêt“) and On „Allumer“, so Off and Stop („Arrêter“) are clearly distinguishable

### 0.5.1 (2026-11-12)
- (SmarthomeElektroniker) Device manager cards show status, programme, phase, programme type and drying step in the system language of ioBroker, in all eleven admin languages. Until now the card showed the `…Text` states, which the adapter writes only in German or English. The card now uses the raw values (`state.status`, `programId`, `programPhase`, `programType`, `dryingStep`) with a value table in the system language; the `…Text` states are unchanged, scripts that compare against them keep working
- (SmarthomeElektroniker) Translations: the community translations of the Home Assistant Miele integration, own translations where a language is missing there (Ukrainian, Polish, large parts of Russian and Dutch, status 144/145) and a few corrections. Programme names only from Home Assistant, otherwise English - nothing guessed
- (SmarthomeElektroniker) Descriptions of `control.can*` and `state.progress` in all eleven languages

### 0.5.0 (2026-11-12)
- (SmarthomeElektroniker) Device manager support (`@iobroker/dm-utils`, issue #22, suggested by mcm1957): one card per appliance for the running operation. The header shows name and model, the serial number appears once below it. Status, programme, phase, start time, remaining time and estimated end (large), plus a progress bar; empty values are hidden instead of showing as blank lines. Fault, door open, notices on the appliance display and a locked remote start (MobileStart) are shown as coloured lines while they are active. Expanding the card shows further values (temperatures, elapsed time, spin speed, light, MobileStart, EcoFeedback, operating hours). Deliberately no configuration actions on the cards
- (SmarthomeElektroniker) With device control enabled the card shows only the commands that make sense right now and that the appliance supports: off → On; ready/programmed → Start, Off; running → Pause, Stop; paused → Start, Stop; end/fault → Off. Start only with MobileStart, Pause only on washing machines and dryers, no switching of fridges and hobs. The buttons follow the state live; every command except the light asks for confirmation and writes the existing `control.*` states
- (SmarthomeElektroniker) The light is a single toggle button: symbol, label and tooltip show the current state, a click switches to the opposite, without confirmation. The percentage sits right next to the progress bar
- (SmarthomeElektroniker) Fix: manual inputs, the scan switch and the fine recording of the data collection (`collection.*`) had no effect since the channel was renamed from `sammlung` in 0.3.38
- (SmarthomeElektroniker) New states `control.canPowerOn`, `canPowerOff`, `canStart`, `canPause`, `canStop` (read only, also usable in VIS) and `state.progress` (programme progress in %)

### 0.4.3 (2026-11-10)
- (SmarthomeElektroniker) `control.powerOn`/`powerOff` now switch like the Miele app: DOP2 leaf `2/1586` (appliance state 4 = on, 1 = off), on HTTP 500 wake-up with `{"DeviceAction":2}` and retry (at most two rounds), the previous UserRequest `2/1583` only as fallback; coffee machines with protocol version 2 via Dop1 object 1101. The effect is checked by reading the status again, failures are explained by HTTP status (403/404/500), RemoteEnable is only logged, every step is in the debug log

### 0.4.2
- (SmarthomeElektroniker) Maintenance: trimmed the version news in `io-package.json` (repository checker W1032/W2004), no functional change

### 0.4.1
- (SmarthomeElektroniker) New option **Keep the appliance clock on local time** (Push & ports, off by default): checks `Settings/TimeSync` at start and every hour and sets the appliance clock to the local time of ioBroker if it differs by more than 2 minutes. Only the `DateTime` field is written. States `info.timeSync.lastSet` and `info.timeSync.lastDeviation` per appliance

### 0.4.0
- (SmarthomeElektroniker) New optional **Miele time server** (Push & ports, off by default): answers the appliances' HTTP time request `GET http://ntp.mcs2.miele.com/V2/NTP/` with `{"time":<Unix seconds>}`, so appliances without internet keep the right time. The appliances must be redirected to it (destination NAT on the router or a DNS rewrite) - see "Time server for the appliances". Answered requests are counted under `info.timeServer.*`, per sender under `info.timeServer.clients.*`
- (SmarthomeElektroniker) Leaf table: `DateTimeInfo` is attribute 122 in unit 14 (`14/122`), not `2/122`

### 0.3.47
- (SmarthomeElektroniker) A command under `control.*` that cannot be executed (control disabled, appliance not connected, HTTP error, connection error) is now acknowledged (`val=false`, `ack=true`) with the reason in the state comment `c` and a matching quality `q`. Until now it stayed unacknowledged - one `control.powerOn` stood there for 52 days
- (SmarthomeElektroniker) Unacknowledged commands left over from before a restart are closed on start and are **not** sent to the appliance
- (SmarthomeElektroniker) `remainingMinutes`/`remainingHHMM` are 0 while the appliance is off, finished or not connected (status 1/7/255), and no end time is calculated. A G5840 reported a remaining time of 0:01 while switched off
- (SmarthomeElektroniker) A lost connection to an appliance and its return are logged once at info level (until now only at debug)
- (SmarthomeElektroniker) The IP fallback search ("Search the subnet for the new IP if a device drops out") also runs in the background when mDNS discovery is off - exactly the Docker bridge setup it is meant for. It only probes appliances that currently fail, and searches every /24 network that has a missing appliance, not only the network of the first configured IP

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

Permission is hereby granted, free of charge, to any person obtaining a copy of this
software and associated documentation files (the "Software"), to deal in the Software
without restriction. See the [LICENSE](https://github.com/SmarthomeElektroniker/ioBroker.miele-local/blob/main/LICENSE) file for the full text.