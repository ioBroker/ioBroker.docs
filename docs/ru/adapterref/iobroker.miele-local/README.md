---
chapters: {"pages":{"en/adapterref/iobroker.miele-local/README.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README.md"},"en/adapterref/iobroker.miele-local/README_de.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README_de.md"},"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md":{"title":{"en":"Ein unbekanntes Miele-Gerät erkunden"},"content":"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.miele-local/README.md
title: ioBroker.miele-local
hash: 7fHZboY52xSHqcGQhiIju+6xSEAXmhbCs1rXXwwvbtQ=
---
![Логотип](../../../en/adapterref/iobroker.miele-local/admin/miele-local.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.miele-local.svg)
![Лицензия: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

# ioBroker.miele-local

_Читать на другом языке: [Немецкая документация](/#/docs/adapterref/iobroker.miele-local/README_de.md)._

Этот адаптер подключает современные устройства **Miele\@Home** **локально, без интернета**.
Он работает по локальному протоколу Miele (`MieleH256` / DOP2) напрямую через LAN - без облачной учетной записи во время работы и без обходного пути через стороннее API Miele.

> Однократный **вход** с вашей учетной записью Miele нужен только для получения ключа локальной сети в рамках домашнего хозяйства (GroupID/GroupKey). После этого адаптер работает офлайн, а приложение Miele продолжает работать без изменений.

**Что он делает:** считывает текущее состояние каждого устройства в виде текста, фиксирует каждую завершенную программу вместе с ее расходом и, если вы разрешите, запускает, останавливает и приостанавливает их.
**Что для этого нужно:** один вход и либо mDNS в вашей сети, либо IP-адреса устройств.

## Быстрый старт

1. Установите адаптер и создайте экземпляр.
2. На вкладке **Login** выберите свою страну и выполните три описанных ниже шага - на компьютере, в настольном браузере, телефон не нужен.
3. Вставьте скопированный адрес `miele://…` и нажмите **Получить GroupKey**.
4. Сохраните. Адаптер найдет ваши устройства и создаст их состояния.

Если адаптер работает в Docker-контейнере с сетевым режимом bridge, обнаружение ничего не найдет - введите IP-адреса вручную на вкладке **Устройства**. См. [Сеть](#network-ports-docker-push).

### Вход, пошагово

**Весь вход выполняется на компьютере, в настольном браузере** (Chrome, Edge, Brave или Firefox).
Телефон и приложение Miele не нужны, достаточно адреса электронной почты и пароля вашей учетной записи Miele.

Конечный адрес входа начинается с `miele://` - это форма, предназначенная для мобильного приложения, но само приложение не требуется. Настольные браузеры не могут открыть такие адреса, поэтому страница останавливается на вращающемся колесе, и адрес вы считываете из браузера самостоятельно.

1. **Подготовка DevTools.** Нажмите **Открыть страницу входа** - откроется новая вкладка. Нажмите там **F12**, перейдите на вкладку **Network** (Сеть) и сохраните журнал:
   - **Chrome / Edge / Brave:** установите флажок **Preserve log** (Сохранять журнал).
   - **Firefox:** значок шестеренки ⚙️ → **Persist Logs** (Сохранять журналы).
2. **Войдите.** Введите адрес электронной почты и пароль вашей учетной записи приложения Miele. После этого страница может зависнуть на крутящемся индикаторе или сообщить об ошибке загрузки - здесь это и есть признак успеха.
3. **Скопируйте адрес.** На вкладке Network прокрутите до последней (обычно красной) записи, которая начинается с `redirect?redirect_uri=miele…` или `miele://oauth2-code/…`. Правый клик → **Copy URL** (Копировать URL), вставьте его в поле **miele:// redirect URL** и нажмите **Получить GroupKey**.

GroupID и GroupKey сохраняются в конфигурации экземпляра, ключ - в зашифрованном виде. Эту процедуру больше не придется повторять.

**Учетные записи в США.** Выполните вход, указав страну `us`; хоста REST для США нет, поэтому адаптер получает GroupKey из региона **EU**. После этого всё работает локально, как обычно.

**Вход не удается с ошибкой `invalid_request … unknown contextId`?** Служба входа Miele во время авторизации переключается между двумя доменами и теряет сессию, если этому мешает блокировщик рекламы или строгая защита сторонних cookie. Откройте страницу входа в приватном окне без расширений.

**Перенос на другую систему.** GroupID и GroupKey никогда не меняются. Резервная копия конфигурации ioBroker (например, BackItUp) переносит их; на новой системе повторный вход займет две минуты. На странице администратора ключ отображается только как заполнитель.

## Что вы получите

Каждое устройство становится одним устройством, в качестве ID которого используется его серийный номер. Ниже него находятся:

### `state` - что устройство делает прямо сейчас

| Состояние                                              | Значение                                                                                                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `status`                                               | рабочее состояние. Числовое значение содержит текстовый список значений, поэтому обозреватель объектов и VIS показывают «In use» вместо `5`. |
| `statusText`                                           | то же самое в виде текста. Оставлено для установок, которые уже это считывают.                                                               |
| `programId` / `programText`                            | текущая программа                                                                                                                            |
| `programPhase` / `programPhaseText`                    | фаза внутри программы                                                                                                                        |
| `remainingMinutes`, `elapsedMinutes`, `startInMinutes` | время в минутах                                                                                                                              |
| `remainingSeconds`, `elapsedSeconds`                   | до секунды, если включено                                                                                                                    |
| `estimatedEndTime` / `estimatedEndTimeText`            | прогнозируемое время окончания (метка времени в мс / `HH:MM`)                                                                                |
| `progress`                                             | прогресс программы в % (прошло / (прошло + осталось)), 0, пока ничего не выполняется                                                         |
| `remainingEstimated`                                   | `true` пока оставшееся, прошедшее и конечное время, а также прогресс оцениваются адаптером (см. ниже)                                        |
| `temperature`, `targetTemperature` (плюс зоны 2 и 3)   | температуры                                                                                                                                  |
| `signalDoor`, `signalInfo`, `signalFailure`            | флаги дверцы и сигналов                                                                                                                      |
| `mobileStart`                                          | MobileStart включен на устройстве (третий элемент `RemoteEnable`)                                                                            |
| `fullRemoteControl`                                    | дистанционное управление включено в настройках устройства (первый элемент)                                                                   |
| `smartGrid`                                            | SmartGrid включен, только для стиральных машин и сушилок (второй элемент)                                                                    |
| `light`, `spinningSpeed`, `dryingStepText`             | зависит от конкретного устройства                                                                                                            |

Числовые значения и их текстовые аналоги `…Text` существуют рядом намеренно: числовое значение - то, что вы сравниваете и строите по нему графики, текст - то, что вы выводите на экран. Начиная с версии 0.3.37 само числовое значение содержит текстовый список, поэтому во многих местах текстовое состояние больше не нужно.

**Язык текстов.** Состояния `…Text` записаны по-немецки или, если опция «State names in German» выключена, по-английски - это не изменилось, скрипты сравнивают с ними. Карточки в диспетчере устройств их не используют: начиная с версии 0.5.1 карточка показывает числовое значение вместе с таблицей значений на **системном языке** ioBroker (все одиннадцать языков администратора). Статус, тип программы, этап сушки и фаза полностью переведены на каждом языке. Названия программ взяты из переводов сообщества Home Assistant; для польского языка программы стиральных машин и сушилок взяты из польской инструкции по эксплуатации Miele (`lib/werte_eigen.js`, только те названия, которые там встречаются дословно). Там, где ни один источник не содержит названия (украинский полностью, польский для остальных устройств и программ, отсутствующих в инструкции, русский и голландский частично), карточка показывает английское название - ничего не угадывается. Неизвестное числовое значение отображается как есть, числом.

**Текст состояний на другом языке (необязательно).** _Опрос и значения → Язык текста состояний_
записывает `statusText`, `programText`, `programPhaseText`, `programTypeText` и `dryingStepText`, а также
списки значений исходных состояний, на любом из одиннадцати языков администрирования вместо немецкого или
английского. Если для языка нет перевода, записывается английский текст. Названия программ берутся из Home Assistant и, для польских стиральных машин и сушилок Miele, из польских инструкций по эксплуатации Miele, как на карточках. По умолчанию всё остаётся как было.

Если параметр «Названия состояний на немецком» выключен, названия и описания состояний намеренно остаются простым английским текстом: многоязычное название в немецком интерфейсе администрирования снова показало бы немецкое название, и параметр потерял бы смысл.

### `control` — команды (только при включённом управлении устройством)

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`: запишите `true`, чтобы отправить
команду; адаптер подтверждает каждую команду, причина сбоя указана в комментарии состояния.
`canStart`, `canStop`, `canPause`, `canPowerOn`, `canPowerOff` (только чтение) показывают, имеет ли команда смысл в текущем состоянии и поддерживается ли она устройством. Карточки устройств отображают с их помощью свои кнопки, а VIS может делать то же самое.

**Оставшееся время, которое стоит на месте.** Некоторые приборы сообщают оставшееся время только один раз, при запуске программы, и никогда не обновляют его в `/State`, пока дисплей и приложение показывают обратный отсчет (наблюдается у сушильной машины TE100CWP). Если первые значения работающей программы (статус 5, оставшееся время

> 0, прошедшее время 0) не меняются не менее 3 минут и как минимум при двух последующих опросах, адаптер сам ведет обратный отсчет: начальное оставшееся время минус время работы по часам, но не ниже 0 (при 0 карточка устройства показывает "almost finished", полоса прогресса остается на 99 %, а время окончания - "now"). Прошедшее время, время окончания и прогресс следуют за этим. Приборы, которые считают сами, никогда не оцениваются, даже если позже в программе они ненадолго получают оставшееся время. После перезапуска адаптера во время оценки он продолжает работу без разрыва. Между тем `state.remainingEstimated` имеет значение `true`, а в карточке устройства оставшееся время отмечается знаком "≈". Во время паузы оценка остается неизменной. В конце программы, при выключении или как только прибор сам сообщает новые значения, снова действуют значения прибора.

### `info` — что represents собой устройство

`connected`, `techType`, `fabNumber`, `matNumber`, `deviceType`, `xkmType`, `xkmVersion`,
`localControl`, `protocolVersion`, `operatingHours`, а также счётчики опросов `pollTotal`,
`pollErrors`, `pollRetries`, `pollErrorRate`. `lastError` содержит причину, по которой последний запрос завершился ошибкой.

`connected` истинно, пока Wi-Fi модуль бытового прибора отвечает на запросы. На известных на данный момент приборах модуль остается доступным даже при выключенном приборе, поэтому `connected` остается истинным; включен прибор или выключен, показывает `state.status`, если прибор сообщает об этом.
`unreachable` всегда является инверсией `connected` (роль `indicator.maintenance.unreach`, используется детектором типов в vis и iot).

`localControl` выводится из `xkmType` и позволяет сразу понять, можно ли управлять прибором локально: `no` для класса EK057 только для чтения (каждая запись DOP2 получает ответ 404), `yes` для
класса EK057S (DOP2 и команды принимаются), `unknown` для других или отсутствующих типов модулей. Если тип модуля ничего не говорит, то завершённое сканирование дерева, в котором ни один адрес не ответил (и как минимум один был отклонён с ответом 404), также устанавливает `no`: такой модуль вообще не работает по DOP2.

### `eco` — энергия и вода

`eco.energy` (кВт·ч), `eco.energyWh` (Вт·ч), `eco.water` (л), если устройство их предоставляет, а также
`eco.source`, указывающее, из какого источника получено значение. Читается через DOP2; пока этот показатель передают только стиральные машины. **Энергия не является измерением:** стиральная машина сообщает энергию нагрева, которую она
_планирует_ использовать для основной стирки, - запланированное время нагрева × номинальная мощность нагревателя при 230 В (WCR860: 2020 Вт).
Значение задаётся один раз, когда начинается нагрев, и никогда не обновляется; оно не включает двигатель, насосы и
электронику, а также нагрев на других фазах, а холодные и короткие программы сообщают 0. По измерениям на
WCR860 реальный нагрев обычных горячих программ совпадает в пределах нескольких процентов, но это не полное
потребление. Для реальной цифры введите состояние счётчика измерительной розетки на вкладке **Опрос и значения** - тогда адаптер запишет, сколько энергии действительно потребляла каждая программа.

Адаптер также запрашивает контекст устройства `2/1585` (и `2/391`) независимо от
листа стиральной машины `2/6195`. Его значения появляются в разделе `detail.ecoFeedback` (только если устройство действительно их хранит): энергия и вода последней программы (6.3/6.4), счётчики за весь срок службы (6.5/6.6)
и контейнеры TwinDos/AutoDos (6.7). Значения «последней программы» **не** заменяют `eco.*` - во время
работы они всё ещё показывают предыдущую программу. Устройства без `2/6195` (например, посудомоечная машина) получают
потребление по каждой программе из **разности счётчиков за весь срок службы** между стартом и
окончанием; тогда `eco.*` содержит это значение, а `eco.source` указывает `Appliance (lifetime counters 2/1585)`.

### `history` и `stats` — что было запущено

Каждая завершённая программа записывается с продолжительностью, программой, энергией и водой. Сами устройства ничего не хранят, поэтому история начинается с момента включения функции и не может быть восстановлена задним числом. `history.cyclesJson` содержит последние программы, а `stats.week`, `stats.month`,
`stats.year` и `stats.total` - суммы рядом с ними.

### `control` — только если вы это разрешите

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`. Запись `true` запускает команду; состояние сбрасывается автоматически. Команды работают только при включённом **MobileStart / remote control** на устройстве, а некоторые прошивки вообще отклоняют запись DOP2.

`powerOn` и `powerOff` переключают состояние так же, как приложение Miele (начиная с версии 0.4.3): они записывают состояние устройства в лист DOP2 `2/1586` (4 = вкл, 1 = выкл). Если устройство находится в спящем режиме и отвечает HTTP 500, оно пробуждается с помощью `{"DeviceAction":2}`, и запись повторяется не более двух раз. Только после этого пробуется более старый UserRequest `2/1583`. Кофемашины с версией протокола 2 переключаются через Dop1. Затем состояние считывается повторно; комментарий `c` у состояния показывает, какой способ сработал и изменился ли статус. Если операция не удалась, `c` объясняет HTTP-статус: **404** = модуль связи не поддерживает управление DOP2 (например, XKM EK057), **403** = удалённое управление выключено на устройстве, **500** = устройство не принимает команду в текущем состоянии. При уровне журнала экземпляра **debug** каждый шаг записывается в журнал: ресурс, HTTP-статус и ответ в шестнадцатеричном виде (без ключей).

## Настройки

| Вкладка              | Что в них находится                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Авторизоваться**   | страна, пошаговый вход, сохранённый адрес                                                                                                            |
| **Устройства**       | обнаружение через mDNS, резервное сканирование IP-адресов, ручной ввод IP-адресов                                                                    |
| **Опрос и значения** | интервалы опроса, названия состояний на немецком языке, времена с точностью до секунды, EcoFeedback, счётчик энергии, внутренние параметры устройств |
| **Push и порты**     | необязательный канал передачи в реальном времени и его входящий порт, необязательный сервер времени                                                  |
| **Управление**       | переключатель, который создаёт состояния для записи                                                                                                  |
| **История**          | запись завершённых программ, кольцевой буфер, срок хранения, адаптер History                                                                         |
| **Диагностика**      | всё для поиска неисправностей и сопоставления полей - по умолчанию выключено                                                                         |
| **Дополнительно**    | GroupID и GroupKey, вводимые вручную                                                                                                                 |

Каждое поле снабжено пояснением под ним в админке; на этой странице они не повторяются.

## Сеть: порты, Docker, push

| Направление        | Порт                                           | Цель                                        | Необходимый                              |
| ------------------ | ---------------------------------------------- | ------------------------------------------- | ---------------------------------------- |
| входящий           | TCP _порт push_ (по умолчанию 18082)           | устройства отправляют обновления в ioBroker | только при использовании push            |
| входящий/исходящий | UDP 5353 (mDNS)                                | обнаружение и регистрация push              | для обнаружения                          |
| исходящий          | TCP 80 → устройства                            | чтение состояний, отправка команд           | да                                       |
| исходящий          | TCP 443 → miele-iot.com                        | получение GroupKey                          | только для входа                         |
| входящий           | TCP _порт сервера времени_ (по умолчанию 8780) | устройства получают свое системное время    | только при использовании сервера времени |

Без push **входящий порт не нужен**. Для mDNS ioBroker и устройства должны находиться в одном широковещательном сегменте. Отдельные IoT-WLAN или VLAN, файрволы (включая брандмауэр Windows на тестовом компьютере) и маршрутизаторы, фильтрующие многоадресный трафик, так же мешают обнаружению. Во всех этих случаях надёжным способом является ручной список IP-адресов.

**Docker.** В контейнере с сетевым мостом (bridge) многоадресный трафик не пересылается, поэтому обнаружение ничего не находит - введите IP-адреса вручную, после этого опрос будет работать штатно. Push там не работает вообще, потому что устройства не могут достучаться до контейнера: адрес для обратного вызова находится за NAT. Надёжная работа push требует `network_mode: host`.

**Как работает push.** Адаптер регистрируется для каждого устройства как бытовой узел (`PUT /Devices/<series>/SuperVision/<own-fab>`) и подписывается с URL обратного вызова. Устройство затем отправляет изменения без запроса, в течение секунды. Не каждый модуль на это способен: более старые XKM EK037 и EK057 принимают подписку, но ничего не отправляют. Надёжным способом остаётся опрос.

## Сервер времени для устройств (необязательно)

Устройства Miele хранят время через **собственный HTTP-запрос, а не NTP**. Модуль связи определяет `ntp.mcs2.miele.com` и запрашивает время каждые 30 секунд, пока не получит ответ:

```
GET http://ntp.mcs2.miele.com/V2/NTP/ HTTP/1.1
Host: ntp.mcs2.miele.com
Accept: application/vnd.miele.v1+json
```

Miele отвечает `{"time":<Unix seconds>}`. Устройство **без доступа в интернет** (сеть IoT без выхода наружу) никогда не получает этот ответ: его часы расходятся, и оно может остаться на летнем времени после перехода. DHCP-опция NTP или сервер NTP в вашей сети не помогают - устройство NTP не использует.

Адаптер может дать такой же ответ из вашей сети. Включите **Push и порты → Отвечать на запрос времени от устройств** (по умолчанию выключено) и выберите порт (по умолчанию 8780). **Сам по себе этот параметр ничего не делает**: адрес назначения жёстко задан в модуле, поэтому устройства нужно перенаправить - одним из способов:

1. **Маршрутизатор: destination NAT / проброс портов.** Источник = устройства Miele, назначение `ntp.mcs2.miele.com` (сейчас `52.136.223.17`; проверьте с помощью `nslookup`) TCP 80, с трансляцией на IP-адрес ioBroker и порт, заданный здесь. В UniFi: _Settings → Routing → NAT → Destination NAT_. Служба может работать на высоком порту; перевод 80 → порт выполняет маршрутизатор. **Если ioBroker находится в той же подсети, что и устройства**, добавьте для этого потока source NAT (masquerade, например, на адрес самого маршрутизатора) - иначе ioBroker отвечает устройству напрямую, ответ приходит не с того адреса, на который устройство обращалось, и отбрасывается. Также разрешите этот поток в файрволе маршрутизатора, если он фильтрует трафик внутри этой сети или зоны.
2. **Переопределение DNS** (AdGuard Home, Pi-hole, dnsmasq): `ntp.mcs2.miele.com` → IP-адрес ioBroker. Устройство тогда подключается к **порту 80** этого IP-адреса, поэтому служба должна быть там доступна: в Docker пробросьте порт 80 хоста на настроенный порт (`-p 80:8780`); без Docker либо задайте порт 80 (нужны права root или `CAP_NET_BIND_SERVICE`), либо перенаправьте 80 средствами файрвола хоста. Порт 80 на этом хосте не должен быть занят другим веб-сервером.

**Docker:** при сетевом режиме bridge порт должен присутствовать в проброске портов контейнера — для добавления нового потребуется пересоздать контейнер. Если один из проброшенных портов не используется, можно воспользоваться им. **Брандмауэр:** брандмауэр на хосте (например, Synology DSM) должен разрешать TCP-соединения на этот порт от бытовых приборов.

**Проверка:** `info.timeServer.running` означает `true`; `info.timeServer.requests`, `lastRequest`, `lastClient` и `info.timeServer.clients.<ip>.*` считают каждый обработанный запрос. В зависимости от настройки Docker и трансляции исходных адресов (source NAT) отправителем может отображаться шлюз Docker (например, `172.17.0.1`) или маршрутизатор, а не прибор. Если ничего не поступает, проблема в перенаправлении или брандмауэре, а не в адаптере.

**Ограничения:** сервис передаёт только **UTC**. Часовой пояс и переход на летнее время выполняет сам прибор (настраивается на приборе или в приложении Miele). Все запросы, кроме `GET /V2/NTP/`, возвращают 404. Запросы записываются в журнал только на уровне debug.

### Поддержание местного времени на часах прибора (необязательно)

Некоторые приборы правильно получают UTC, но переход на летнее время применяют по собственному расписанию — например, духовой шкаф H2469BP после перевода часов 25.10.2026 всё ещё работал по летнему времени. **Push и порты → Поддерживать местное время на часах прибора** (по умолчанию выключено) проверяет каждый прибор при запуске и затем каждый час через `Settings/TimeSync`. Если его часы отличаются от местного времени ioBroker (часовой пояс хоста/контейнера ioBroker) более чем на 2 минуты, адаптер устанавливает правильное время подписанным запросом, который содержит только `DateTime` (`NTPEnabled`, `UTCOffset` и `TimeMaster` не изменяются). Каждая коррекция записывается в журнал на уровне info; `<appliance>.info.timeSync.lastDeviation` (в секундах, положительное значение означает, что часы прибора спешат) и `lastSet` показывают результат. Приборы, которые не сообщают `TimeSync` (например, G5840, WCR860 отвечают 503), не затрагиваются. Работает без указанного выше сервера времени и без опции «Разрешить управление».

## Конфиденциальность

Адаптер **не хранит персональных данных**. GroupID, GroupKey и refresh token находятся только в зашифрованной конфигурации экземпляра или в объектах ioBroker. Ничего не передаётся третьим лицам; в обычном режиме работы облачное подключение отсутствует полностью.

Одно исключение, о котором стоит знать: сбор диагностических данных записывает **время начала и окончания каждой программы**. Эти данные остаются в вашем экземпляре, но если вы передадите сбор или его CSV-экспорт кому-либо, вместе с ним вы передадите и эти времена.

## Совместимость и ограничения

- Протестировано на стиральной машине (WCR860/EK037), посудомоечной машине (G5840/EK037) и духовом шкафу (H2469BP/EK057).
- Холодильная техника обычно доступна только для чтения по локальной сети; прошивка отклоняет запись.
- Для управления необходим MobileStart на приборе; некоторые прошивки отвечают на запись DOP2 кодом 404 или 500.
- EcoFeedback доступен не везде. Протестированная здесь посудомоечная машина не предоставляет счётчика энергии или воды ни через один читаемый лист данных — для этого прибора значения необходимо получать из облака.
- Push — дополнение с принципом «по возможности», а по умолчанию используется опрос.

## Диагностика

Всё в этом разделе **выключено по умолчанию** и не нужно для повседневной работы. Он нужен для одного вопроса: в каком сыром поле _вашего_ прибора хранятся данные об энергии и воде. Номера полей различаются в зависимости от серии, а значения по умолчанию в адаптере взяты из WCR860.

**Сырые поля.** Записывает все поля eco-листа в `eco.fieldsJson`, а не только два обрабатываемых.

**Сбор данных.** Записывает один набор данных на каждую завершённую программу: модель, программу, все сырые поля и в конце итоговое состояние каждого ответившего листа. Чтобы превратить это в сопоставление, адаптеру нужно эталонное значение: либо из облачного адаптера, либо введённое вручную в `collection.inputEnergy` и `collection.inputWater` после программы. `collection.progress` показывает, чего ещё не хватает, а `collection.finding` содержит результат: какое поле подходит, с каким делителем и насколько точно.

**Сканирование листьев.** DOP2 адресует данные как `unit/attribute`, и лишь немногие из этих адресов где-либо задокументированы. Сканирование последовательно проходит адресное пространство достаточно мягко, чтобы не перегрузить модуль; `collection.scanJson` собирает всё, что ответило, включая серийный номер, MAC-адрес, IP-адрес и название Wi-Fi сети. **Для передачи другим используйте `collection.scanJsonAnonym` **: те же данные, но с замаскированными значениями. Адреса, ответ на которые адаптер пока не может декодировать, сохраняются как ответившие, с текстом ошибки и исходными байтами, поэтому сканирование всегда завершается. `collection.trendLeaf` подробно записывает один лист во время выполнения программы - поле, значение которого растет с потреблением, именно то, что вы ищете.

**Экспорт в CSV.** Кнопка на вкладке «Диагностика» записывает две таблицы в файловую область экземпляра и открывает первую:

- `collection-<date>.csv` — одна строка на программу: время, программа, эталонные значения, каждое сырое поле в отдельном столбце, а для каждого поля листа — показания в начале, в конце и разница между ними. Для счётчиков с накоплением значение имеет только эта разница.
- `finding-<date>.csv` — одна строка на поле: насколько оно совпадает с эталоном, лучший делитель, среднее значение и наибольшее отклонение. Это и есть ответ, ради которого существует сбор данных.

Разделитель — точка с запятой, десятичный разделитель — запятая, кодировка с BOM — двойной щелчок открывает файлы в электронной таблице.

**Исследование неизвестного прибора.** [docs/geraet-erkunden.md](/#/docs/adapterref/iobroker.miele-local/docs/geraet-erkunden.md) (на немецком языке) последовательно описывает всю процедуру: когда выполнять сканирование, как отличить отказ от сигнала занятости, как интерпретировать последовательность чисел, если она уже получена, и что требуется новому понятому полю, прежде чем оно станет состоянием. В документе также записано, что _не_ сработало, чтобы никто не повторял этих ошибок.

## Юридическая информация и отказ от ответственности

Это **неофициальный, разработанный частным образом** проект, который **не связан с
[Miele & Cie. KG](https://www.miele.com/)**, и не одобрен и не проверен ею. "Miele", "Miele\@home" и связанные с ними названия являются товарными знаками [Miele & Cie. KG](https://www.miele.com/) и используются здесь исключительно описательно, для обозначения совместимости. Информацию о самих приборах можно получить у производителя по адресу <https://www.miele.com/>.

Адаптер использует локальный протокол, который был публично задокументирован в результате **обратного инжиниринга**. Использование осуществляется **на ваш собственный риск**; в зависимости от устройства и прошивки это может повлиять на гарантийные обязательства. Программное обеспечение предоставляется по лицензии MIT **без каких-либо гарантий** (см. LICENSE). Автор не несет ответственности за повреждение устройств, данных или любые другие последствия использования.

## Благодарности

Особая благодарность **[meistermopper](https://github.com/meistermopper)**, опытному разработчику адаптеров ioBroker, который без запроса проверил этот адаптер и внес существенные улучшения: периодическое фоновое обнаружение приборов, выходящих из режима ожидания, состояние подключения для каждого устройства, исправленные роли и единицы измерения состояний, явные значения по умолчанию для всех состояний и документацию на немецком языке. Его работа вошла в выпуск 0.3.0.

Локальный протокол (`MieleH256`, DOP2, provisioning) основан на публичной работе по обратному инжинирингу проектов `MieleRESTServer` (akappner), `home-assistant-miele-mobile` и `ha-miele-at-lan`.

## Кредиты

Таблицы программ и фаз в `lib/enums.js`, а также соответствие типов приборов таблицам взяты из [Home Assistant](https://github.com/home-assistant/core) (лицензия Apache License 2.0, © Home Assistant Authors), перенесены через [ha-miele-at-lan](https://github.com/tiehfood/ha-miele-at-lan) (MIT, © tiehfood) и сверены с [ioBroker.miele-unbound](https://github.com/meistermopper/ioBroker.miele-unbound) (MIT, © meistermopper). Благодарность всем трем проектам.

Переводы названий статусов, фаз и программ в `lib/werte_ha.js` (отображаемых на карточках диспетчера устройств) - это переводы сообщества для интеграции Miele в Home Assistant (лицензия Apache License 2.0, © Home Assistant Authors), извлеченные с помощью `tools/werte-uebersetzungen.js`; пробелы и некоторые исправления описаны в `lib/werte_eigen.js`.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.7.5 (2026-12-19)
- (SmarthomeElektroniker) Appliance type names fixed: the table behind the object name was shifted from type 16 on. Type 27 is the induction hob (it was named "microwave", e.g. KMDA7876), 18 the cooker hood, 19-21 the fridges/freezers, 23 the robot vacuum, 25 the warming drawer, 67 the dialog oven; types 3-9, 14, 31-34, 45, 68, 73 and 74 now have a name too. Hobs (14, 27, 74) no longer get power, start/stop or light buttons on the device card, and commands written to `control.*` of a hob are refused (issue #35). Thanks to LeideX

### 0.7.4 (2026-12-18)
- (SmarthomeElektroniker) New state `info.unreachable` per appliance (role `indicator.maintenance.unreach`), always the inverse of `info.connected`. The type detector used by vis and iot no longer evaluates the role `indicator.reachable`; `info.connected` stays unchanged for existing scripts (issue #34)
- (SmarthomeElektroniker) Login help (Login tab and README): it now says up front that the login is done on a computer in a desktop browser and that neither a phone nor the Miele app is needed. Thanks to deta

### 0.7.3 (2026-12-06)
- (SmarthomeElektroniker) Programme phases that are in no known table are now reported once per appliance and value in the log (info), e.g. 11000, which the tumble dryer TE100CWP reports from switching on until the end of the programme. The raw value stays in `state.programPhase`, the text reads „Phase 11000“ - the adapter does not invent a name. If you know what your appliance shows in such a phase, please report it. Thanks to Merlin123
- (SmarthomeElektroniker) Phase tables updated from Home Assistant: tumble dryer 525 (hygiene drying), washing machine 11052 (paused) and 11053 (cancelled), including German names and the translations for the device cards
- (SmarthomeElektroniker) Privacy: info, warning and error lines in the log no longer contain the full serial number - only the model and the last four digits („TE100CWP …1746“), like the debug lines since 0.7.0. This also covers serial numbers inside error messages and object IDs and the long fabrication number some appliances append to TechType. The object IDs keep the full serial number. Thanks to Merlin123

### 0.7.2 (2026-12-04)
- (GermanBluefox) The TCP ports of the push listener (`pushPort`, only with push enabled) and of the Miele time server (`timeServerPort`/`timeServerBind`, only when it is enabled) are reported to js-controller 8 once they listen (`common.declareUsedResources`). js-controller lists them per host and warns when a port is used twice; older js-controller versions are not affected

### 0.7.1 (2026-12-04)
- (SmarthomeElektroniker) Remaining time that stands still is now estimated: some appliances (e.g. the tumble dryer TE100CWP) report the remaining time in `/State` only at the start of the programme and never count it down. If the first values of a running programme (elapsed time 0) stay unchanged for at least 3 minutes and two further polls, the adapter counts down by the clock (never below 0, paused during a pause, the appliance's own values win as soon as they change). Elapsed time, end time and progress follow; the new state `state.remainingEstimated` and a "≈" line on the device card show that the values are estimated. Thanks to Merlin123 for the field report and the debug log
- (SmarthomeElektroniker) `info.localControl` is `no` instead of `unknown` when the leaf scan has completed and not a single address answered, even if `xkmType` is empty (such a module does not speak DOP2). Thanks to Merlin123

### 0.7.0 (2026-12-03)
- (SmarthomeElektroniker) Control: on **HTTP 404** the comment `c` of a rejected command now states clearly that the module offers no local DOP2 control (read-only, EK057 class) instead of the misleading „is MobileStart enabled?“ question. Other HTTP errors keep the MobileStart hint. Thanks to gr2m for the detailed field report (Issue #25)
- (SmarthomeElektroniker) New state `info.localControl`, derived from `xkmType`: `no` for the read-only EK057 class, `yes` for the EK057S class (DOP2 and commands accepted), `unknown` otherwise — so you can see at a glance whether your appliance is locally controllable
- (SmarthomeElektroniker) **Privacy fix** in the anonymised leaf scan (`scanJsonAnonym`): the BSSID of the access point in leaf `14/1568` (field 14) is now masked reliably — even a purely numeric BSSID that the MAC detection does not recognise. The radio diagnostics (frequency, channel, RSSI) stay visible (Issue #25)
- (SmarthomeElektroniker) Leaf scan no longer hangs: if a scan started while an EK057S appliance was off, the wake check answered 500 repeatedly and the scan stopped counting forever. A status change now re-enables the wake check. Status 12 (service / empty water tank, e.g. DGC 7880 X) is scanned instead of blocking the scan (Issue #25)
- (SmarthomeElektroniker) `DishWasherProgramId` 217 is „Normal“ (G7766, Issue #25)
- (SmarthomeElektroniker) **Privacy fix** in the debug log: some appliances (e.g. the tumble dryer TE100CWP) append the full serial number to `TechType`; the short appliance label in log lines (model + last four digits) printed it anyway. The model name is now cut off before the number. Thanks to Merlin123 for the field report
- (SmarthomeElektroniker) More diagnostics at log level debug: the raw `/State` answer (without `ExtendedState`) whenever it changes, the HTTP status of DOP2 leaf `2/256` (live remaining/elapsed time) whenever it changes, and the reason whenever the leaf scan starts waiting (during a programme it only asks after 10 minutes without a status change, then at most once a minute). This helps to find out why remaining time and progress stand still on some appliances (forum report by Merlin123)
- (SmarthomeElektroniker) README: note for US accounts (log in with country `us`, GroupKey read from region EU, no US REST host) and a table of known appliances by XKM type (EK057 read-only vs. EK057S full DOP2 control)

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