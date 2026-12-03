---
chapters: {"pages":{"en/adapterref/iobroker.digitalstrom/README.md":{"title":{"en":"ioBroker.digitalstrom"},"content":"en/adapterref/iobroker.digitalstrom/README.md"},"en/adapterref/iobroker.digitalstrom/README_de.md":{"title":{"en":"ioBroker.digitalstrom"},"content":"en/adapterref/iobroker.digitalstrom/README_de.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.digitalstrom/README_de.md
title: ioBroker.digitalstrom
hash: fN5/r9M7AM4BT7jPE3J1sJ/VF45jJciAnt6z2gBzH30=
---
![Логотип](../../../en/adapterref/iobroker.digitalstrom/admin/digitalstrom.png)

![Количество установок](https://iobroker.live/badges/digitalstrom-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.digitalstrom.svg)
![Тестирование и выпуск](https://github.com/ioBroker/ioBroker.digitalstrom/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/digitalstrom/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.digitalstrom.svg)

# IoBroker.digitalstrom
**Этот адаптер использует библиотеки Sentry, чтобы автоматически отправлять исключения и ошибки кода разработчикам.** Подробности и указания по отключению отправки отчетов об ошибках приведены в [Документация плагина Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry). Отчеты об ошибках доступны начиная с js-controller 3.0.

**Английская версия: [README.md](/#/adapters/digitalstrom)**

## Адаптер Digitalstrom для ioBroker
Подключение устройств digitalSTROM через DSS (сервер digitalSTROM)

Начиная с версии 2.4 адаптер был существенно переработан: заменён нижележащий слой библиотеки, заново построен диалог admin, наряду с классическим интерфейсом используется современный Smart Home API dSS, а также исправлено большое количество ошибок времени выполнения. Подробности см. в журнале изменений (Changelog).

## Установка
Установите адаптер через список адаптеров в Admin. Текущую версию разработки установите из командной строки с помощью `iobroker url https://github.com/ioBroker/ioBroker.digitalstrom`.

Требования: Node.js 22 или новее, js-controller 6.0.11 или новее и Admin 7.6.17 или новее. Для предупреждающего порога объектов на вкладке „Einstellungen" требуется js-controller 7.1.0 или новее.

## Два интерфейса, одна команда
Сервер digitalSTROM предоставляет два интерфейса с разными сильными сторонами, и этот адаптер намеренно использует их оба в связке:

* **Классический интерфейс** (App-Token) - это базовый доступ адаптера: нажатия кнопок,

Значения датчиков и бинарные входы поступают как <b>события в реальном времени</b>, и через них проходит <b>каждая команда переключения</b>.

* **Smart Home API** (`/api/v1`, dSS-Firmware 1.19 или новее) - это ускоритель чтения:

**все значения счетчиков и все выходные значения устройств** (яркость, положения рольставней, значения цвета) передаются одним запросом, а не отдельным запросом на каждое значение. Кроме того, он возвращает целевые температуры регулирования климата для каждой зоны, имена сцен, назначенные в digitalSTROM, и websocket изменений, через который адаптер синхронизирует значения, изменённые в обход ioBroker, например из стороннего приложения. Движущаяся рольставня не передаёт в нём отдельного значения, но передаёт весь ход движения: позиция вычисляется и в реальном времени следует за движением.

**Оба открываются одним и тем же доступом**: токеном приложения из настройки. Smart Home API не требует второго ключа. Собственный API-ключ остается доступным как вариант и предпочтительно используется, если он указан.

Вместе это означает: адаптер **запускается за секунды, а не за минуты**, даже на больших установках. Значения после вызова сцен быстро становятся актуальными снова, а dSS испытывает заметно меньшую нагрузку и комфортно укладывается в правила запросов digitalSTROM. При этом надежность полная: каждая задача Smart Home API автоматически переключается на классический путь, поэтому адаптер полностью работоспособен, даже если вы используете только классический интерфейс.

Вкладка **Статус** в настройках экземпляра показывает это распределение работы в реальном времени: какой интерфейс в данный момент передает события, значения счетчиков и выходные значения и сколько каждый из них на самом деле сделал за последние 10 минут:

![Вкладка Status: распределение задач между двумя интерфейсами, в реальном времени](../../../en/adapterref/iobroker.digitalstrom/docs/admin-status-de.png)

## Конфигурация
Вкладка «Подключение» проводит через настройку: адрес сервера (вводится один раз, он обслуживает оба интерфейса), App-Token как базовый доступ (создаётся прямо в диалоге с вашими учётными данными dSS, которые не сохраняются, для этого экземпляр должен быть запущен) и переключатель для рекомендуемого ускорения. **App-Token открывает оба интерфейса**, поэтому Smart Home API не требует второго доступа. Собственный API-ключ остаётся доступным как вариант по ссылке:

![Вкладка «Подключение» диалога настройки](../../../en/adapterref/iobroker.digitalstrom/docs/admin-connection-de.png)

Интервал опроса, поведение адаптера и порог предупреждения для объектов находятся на вкладке «Настройки»:

![Вкладка «Настройки» диалога конфигурации](../../../en/adapterref/iobroker.digitalstrom/docs/admin-settings-de.png)

На вкладке «Примечания» непосредственно в диалоге кратко изложены история вопроса «Почему два интерфейса?» и указание о сертификате:

![Вкладка „Hinweise" диалога конфигурации](../../../en/adapterref/iobroker.digitalstrom/docs/admin-notes-de.png)

Помимо данных для подключения, доступны следующие настройки:

* **Чтение значений счетчиков и выходных значений через Smart Home API**: один запрос обслуживает все клеммы,

запрос статуса всех выходов устройств. Требуется dSS с прошивкой 1.19 или новее, больше ничего: App-токен открывает и этот интерфейс. Включать можно без риска: если Smart Home API не отвечает, автоматически используется классический путь, и адаптер продолжает работать без изменений. У нового экземпляра переключатель выключен. Его можно найти на шаге 3 вкладки подключения, и вы найдете его там.

* **Интервал опроса данных**: интервал, с которым данные счётчиков („Energy Meter") запрашиваются у устройств dSM

запрашиваются. Значение по умолчанию: 100 с, минимум: 60 с. Правила digitalSTROM 8 и 9 допускают не более одного циклического чтения в минуту на клемму. Один цикл читает два значения на клемму (`getConsumption` и `getEnergyMeterValue`), и таймер следующего цикла запускается только после того, как ответы на оба запроса получены, поэтому цикл занимает примерно на 20 с дольше заданного интервала. По измерениям на реальной установке: при 60 с приходится около 1,5 запроса в минуту на клемму, при 100 с ровно 1,0. Поэтому 100 с - значение по умолчанию. Меньшие значения, начиная с 60 с, возможны, но превышают это ограничение; значение от 1 до 59 с адаптер повышает до 60 с. С помощью `0` опрос полностью отключается. Пустое поле или запись, которая не является числом, возвращает значение по умолчанию. Если включён Smart Home API, один запрос за цикл считывает значения всех клемм.

* **Использовать значения предустановок сцен**: digitalSTROM в основном работает со сценами, и для освещения

Для рольставней у многих сцен есть известное начальное значение. Если эта опция включена и сцена вызывается, адаптер сразу записывает это предустановленное значение в выходные состояния, а реальные значения считываются чуть позже (пока включена опция **Активно опрашивать значения вывода устройств**). При включённом Smart Home API рольставни не используют предустановленное значение: пока опрашиваются выходные значения, их реальное положение следует за движением. Предустановленное значение может отличаться от реального, например, если на устройстве задан локальный приоритет.

* **Активно запрашивать выходные значения устройств**: Адаптер считывает выходные значения всех устройств при запуске

и по сценам, которые относятся к устройству. Без Smart Home API эти запросы выполняются по отдельности через шину digitalSTROM, а с ней значения приходят сгруппированными в одном запросе статуса. Если эти запросы мешают вашей установке, вы можете отключить функцию. Опция влияет **только на чтение** значений выходов. **Запись** (положение жалюзи, угол наклона ламелей, значение диммирования) работает независимо от неё и всегда.

* **Удалять неизвестные объекты при запуске**: Если эта опция включена, при запуске адаптера все

Удаляются объекты ioBroker, которые не входят в текущую структуру DSS. Внимание: также удаляются объекты устройств, которые лишь временно недоступны (например, клемма без питания), включая их собственные настройки, такие как конфигурация History или InfluxDB. Поэтому эта опция по умолчанию выключена, и тогда осиротевшие объекты только перечисляются в журнале.

* **Проверка TLS-сертификата DSS**: По умолчанию сертификат DSS не проверяется, потому что

DSS использует самоподписанный сертификат. Включайте эту опцию, только если ваш DSS имеет действительный сертификат. См. предупреждение о безопасности ниже.

После сохранения настроек с App-Token адаптер автоматически перезапускается. Он считывает структуру вашей системы (этажи, помещения, группы, электрические цепи и устройства) и создаёт для неё объекты ioBroker. В зависимости от размера системы и производительности вашего оборудования это может занять некоторое время: несколько тысяч объектов набираются быстро, поэтому, пожалуйста, наберитесь терпения. При этом адаптер уже прослушивает события dSS (см. «Замечания о поведении»).

Как только индикатор состояния экземпляра станет зелёным и в журнале появится запись «Subscribed to states …», всё готово, и вы можете, например:

* Активация и отмена сцен для квартиры, комнат, групп или отдельных устройств
* Чтение значений статуса и датчиков; для комнат значения датчиков также можно задавать
* Просмотр значений бинарных входов, датчиков, кнопок и выходов

### Порог предупреждения объекта
ioBroker (начиная с js-controller 7.1.0) выводит предупреждение, если у экземпляра **объектов больше, чем его предельное значение для предупреждения об объектах**. Установка digitalSTROM быстро набирает несколько тысяч объектов, поэтому этот адаптер предлагает значение 10000. У более старых экземпляров часто по-прежнему стоит 5000. Если объектов больше, ioBroker при каждом запуске выводит предупреждение, хотя всё в порядке.

Карточка **Objekt-Warngrenze** на вкладке „Einstellungen" показывает заданную границу, стандартное значение адаптера и точку данных. Для изменения введите целое число, например `10000`, и нажмите **Speichern**:

![Изменение порога предупреждения объекта](../../../en/adapterref/iobroker.digitalstrom/docs/admin-warnlimit-save-de.png)

Полезно знать:

* Порог влияет только на предупреждение. Он не создает объекты, не удаляет и не скрывает их и не делает

digitalSTROM и ioBroker ни медленнее, ни быстрее.

* Новое ограничение применяется при **следующем запуске** экземпляра. Сохранение ограничения само по себе не перезапускает экземпляр.
* Уже отображённое предупреждение не исчезает само по себе - подтвердите его в Admin в разделе **Hosts**.
* Разумно задать значение чуть больше фактического количества объектов; его называет предупреждение в журнале.

(„Этот экземпляр имеет … объектов").

### Указание по безопасности проверки сертификатов
Параметр **Проверять TLS-сертификат DSS** по умолчанию отключен и остается отключенным: сервер digitalSTROM поставляется с самоподписанным сертификатом, поэтому проверка, включенная по умолчанию, нарушила бы работу любой существующей установки.

Это означает: соединение с DSS зашифровано, но адаптер не проверяет, *с кем* он общается. В сети, которую вы контролируете сами, это, как правило, допустимо. Однако тот, кто может перенаправить трафик внутри вашей сети (ARP-спуфинг, скомпрометированный маршрутизатор, ненадёжная Wi-Fi-сеть), может встать между ioBroker и DSS и тогда будет читать App-токен и каждую команду.

Рекомендации в следующем порядке:

1. Запускайте DSS и ioBroker в доверенном, изолированном сетевом сегменте и направляйте

Соединение с DSS не через Интернет или чужую Wi-Fi сеть.

2. Есть ли у вашего DSS сертификат от публичного CA (напр., за обратным прокси с

с действительным сертификатом) или из собственного CA, которому Node.js на хосте ioBroker уже доверяет (например, через переменную окружения `NODE_EXTRA_CA_CERTS`), введите имя хоста, для которого выдан сертификат, и включите эту опцию.

3. Путь миграции для проверки с оригинальным самоподписанным сертификатом: для этого используется то

Требуется сам сертификат. Адаптер в настоящее время не поддерживает ни собственный файл CA, ни отпечаток сертификата. Технически оба варианта были бы возможны (`ca` или `checkServerIdentity` TLS-агента Node.js), и они запланированы как возможное расширение. До тех пор правильным выбором будут способы 1 или 2.

Токен приложения и собственный API-ключ хранятся в зашифрованном виде (`encryptedNative`), не передаются другим адаптерам (`protectedNative`), не записываются в журнал и отображаются в диалоге администратора в замаскированном виде.

## Структура объектов и состояний
The adapter provides two data structures: the apartment structure with floors, rooms (zones) and groups, and additionally the structure of the terminals/dSMs with the devices connected to them and their detailed data.

В структурах встречается несколько типов данных:

* **Сцены** реализованы в виде переключателей. Значение `true` отправляет команду `callScene` для этих

Сцена, получающая значение `false` как команду `undoScene` - является ли «undo» допустимой командой, решает DSS. Если сам DSS генерирует событие `callScene` или `undoScene`, затронутая сцена с `ack=true` переводится в состояние `true` или `false` соответственно. Сцены, которые задают движение, а не выбирают позицию (Stop, Increment, Decrement, Area Stepping Continue, Impuls), сами возвращаются к `false`, см. указания по поведению.

* **Состояния** из системы отображаются и доступны только для чтения. Пользовательские состояния

Значения квартиры (`apartment.userStates`) также можно задавать - новое значение передаётся в DSS.

* **Значения датчиков** обновляются через события. Большинство значений датчиков одной комнаты также можно

Запись. Изменения отправляются на сервер как `pushSensorValue`; принимать ли значение, решает сервер. Это особенно важно для значений температуры и влажности.

### Объекты и состояния квартиры
![Объекты квартиры](../../../en/adapterref/iobroker.digitalstrom/img/dss-apartment.png)

Для квартиры создаётся структура «Этаж».«Комната», под которой соответственно:

* для каждой группы устройств отдельная подпапка с доступными групповыми сценами
* сцены этой комнаты
* состояния этой комнаты; в комнатах, которые пассивно охлаждаются климат-системой, также состояние только для чтения

`passiveCooling`

* значения датчиков этого помещения

На уровне квартиры доступны все группы устройств со своими сценами. Также на уровне квартиры находятся датчики (в том числе наружные значения), состояния и пользовательские состояния.

### Объекты и состояния устройств
![Устройства Объекты](../../../en/adapterref/iobroker.digitalstrom/img/dss-devices.png)

Устройства структурированы как „Клемма/dSM"."ID устройства", и под каждым из них находятся:

* Сцены устройств, которые обращаются только к этому устройству
* Датчики устройства, если они переданы системой - значения при этом могут оставаться пустыми
* Исходные значения (например, яркость для света, положение и угол для рольставней/жалюзи) напрямую

ниже устройства. Полный набор именованных функций доступен для освещения и жалюзи/рольставней digitalSTROM. Джокер (черный) с выходом, например переключаемая розетка, тоже считывается, а vDC-устройства (Hue, Sonos) получают доступ к своим каналам через именованную команду чтения канала. Датчики устройств и выходные каналы без пути записи доступны только для чтения, например все каналы многоканальной vDC-лампы (лампы Hue с цветом и цветовой температурой, включая яркость) и каналы Sonos.

* Кнопки и бинарные входы, также в виде состояний и только для чтения

## Указания по поведению
* **Быстрые последовательные операции записи**: Если новое значение записывается на тот же выход

записано, пока старый ещё стоит в очереди, более новый заменяет старый (Last-write-wins), чтобы соблюсти ограничения на количество запросов к DSS. Заменённое задание сообщается как «superseded», и его значение никогда не подтверждается как записанное. Запись, которая уже отправлена в DSS, никогда не заменяется - новое значение отправляется после неё.

* **Поле хоста**: Принимаются IP-адреса, DNS-имена, полные URL и IPv6-адреса (в

квадратных скобках). Без явно указанного порта используется 8080. Учетные данные, пути или строки запроса в поле хоста отклоняются.

* **Движущийся выход**: Пока жалюзи движется, DSS не передает значение, но уже объявляет о

Движение к цели - начальное значение, целевое значение и временной интервал для него. По ним во время движения вычисляется позиция, и она следует за перемещением. Когда объявленное время окончания истекает, ничего не записывается: состояние никогда не показывает цель раньше, чем рольставня действительно до неё доехала. Фактическое значение появляется примерно через две секунды.

* **User-States**: Состояние User-State передается в DSS только тогда, когда его значение действительно меняется. Один

Скрипт, который каждые несколько минут устанавливает одно и то же значение, при этом вообще не создаёт запросов. Значение, сообщённое DSS, отслеживается в обоих направлениях, чтобы состояние, изменённое в DSS, никогда ошибочно не считалось неизменённым.

* **Мгновенные сцены и нажатия кнопок**: Stop, Increment, Decrement, Area Stepping Continue и Импульс являются

Команды, а не позиции - dSS отправляет для этого callScene и никогда undoScene, который бы её отменил. Поэтому ваш `scenes.<Name>` переходит в true и через полсекунды возвращается в false, чтобы правило срабатывало при каждом нажатии, а не только при самом первом. Повторное нажатие в течение этой полсекунды продлевает разрешение заново, вместо того чтобы создавать второй фронт - настенная кнопка повторяет свою команду остановки. `scenes.sceneId` не сбрасывается и по-прежнему показывает, какая сцена вызывалась последней. `<Gerät>.<n>.button` подчиняется тому же правилу по той же причине: dSS сообщает о нажатии и никогда его не отменяет, поэтому состояние переходит в true и через полсекунды возвращается в false. `buttonClickType` и `buttonHoldCount` не сбрасываются - они описывают нажатие, которое произошло, а не момент нажатия.

* **Первые две минуты после запуска**: Адаптер подписывается на события dSS, прежде чем

после того как он создал свои объекты, чтобы на большой установке во время развертывания почти ничего не терялось. Значения датчиков, состояния и бинарные входы из этого окна применяются, как только объекты существуют, поверх стартового снимка. Вызовы сцен и нажатия кнопок из этого окна намеренно НЕ наверстываются: реагировать на нажатие минутной давности было бы хуже, чем пропустить его. Последняя вызванная сцена каждой ГРУППЫ ЗОН перечитывается в конце запуска, поэтому пропущенная там групповая сцена исправляется. Сцена, о которой dSS сообщил для одного отдельного устройства, не наверстывается: она остается как есть, пока следующий вызов её не затронет.

* **Состояние, которое dSS не знает**: некоторые состояния вкл/выкл, например, состояние комнаты

`heating` dSS сообщает как „unknown“, пока у него нет информации об этом. Если адаптер отображает такое состояние как true/false, у него нет значения (null), пока dSS не сообщит active или inactive. Состояние с формулировкой dSS, например пользовательское состояние или состояние устройства, отображает слово „unknown“. Если вы записываете null в состояние, ничего не отправляется в dSS.

* **dSS, который недоступен**: Если dSS не отвечает при запуске (например, пока он перезапускается

запускается, установлено обновление или сеть недоступна), адаптер продолжает работу и повторяет запрос каждые 5 минут, вместо того чтобы перезапускаться. Первая неудачная проверка записывается в журнал как ошибка с указанием того, что нужно проверить. Последующие проверки отображаются только на уровне debug, а другая ошибка сообщается повторно. Информационная строка сообщает, когда dSS снова отвечает и как долго он был недоступен, после чего запуск продолжается. До этого момента `info.connection` остается равным false. Если dSS отвечает, но отклоняет App-Token, это отображается как отклоненный вход с указанием проверить токен, и запрос повторяется так же.

Известные ограничения и особенности системы
* Система digitalSTROM по своей сути ориентирована на сцены: большинство действий представляют собой

Вызовы сцен вместо отдельных изменений значений, и адаптер отображает эту модель. При включенном Smart Home API фактические исходные значения дополнительно поступают одним пакетным запросом статуса и таким образом остаются актуальными без дополнительного трафика на шине.

* Значения могут оставаться пустыми, если система их не сообщает.
* Двоичные входы изначально были реализованы без подходящих устройств для тестирования. Тем временем уже

Это подтверждается тем, что они работают: датчики движения и оконные ручки сообщают об этом. Состояние сохраняет число, которое передаёт DSS, чтобы данные истории оставались сопоставимыми, однако числа имеют названия: `inactive`/`active` для обычного бинарного входа и `closed`/`open`/`tilted` для оконной ручки, которая сообщает три положения вместо двух.

* Полная именованная выходная функциональность - яркость, положение и угол - доступна для

Для digitalSTROM-света (жёлтый, GE-) и рольставней/жалюзи (серый, GR-) реализовано чтение и запись. vDC-лампа с одним выходным каналом (диммируемая Hue-лампа, например LWV001) тоже принимает значение яркости. vDC-лампа с несколькими каналами (Hue-лампы с цветом и цветовой температурой) читается по всем каналам, включая яркость, и переключается и диммируется через свои сцены. Для жалюзи с внутренними и внешними каналами (GR-KL300) можно задать только положение и угол наружного канала. Джокер (чёрный) с выходом тоже читается и следует своим сценам, однако его значение остаётся простым выходным значением только для чтения, без назначенного смысла.

* vDC-устройства (лампы Hue, плееры Sonos) считывают свои выходные каналы с помощью именованной команды чтения

`device/getOutputChannelValue2` - проверено на dSS20 1.19.13. Громкость и состояние включения плееров Sonos, а также значения цвета ламп vDC передаются как с Smart Home API, так и без него. Если dSS отклоняет вызов для устройства, это запоминается для каждого устройства отдельно. Помимо выходных каналов, для vDC никакой особой обработки нет. Логи и отзывы о другом оборудовании vDC по-прежнему приветствуются.

* Регулирование температуры в помещениях реализовано для тех комнат, которыми DSS фактически управляет: режим регулятора

и состояние регулятора читаются, режим работы следует за сценами группы 48 и доступен для записи, а заданное значение каждого режима работы читается и может быть изменено. Комнаты без активного регулятора намеренно не получают ни одного из этих объектов.

* Вентиляция управляется через групповые сцены, статус вентиляции квартиры и два булевых

Выходные каналы (режим качания, автоматическая интенсивность) охвачены. Помимо этого, у вентиляционных устройств нет собственной функциональности, так как подходящего оборудования для тестирования не было. Логи и отзывы приветствуются.

* Если диалог конфигурации появляется только как узкая полоса шириной около 150 px под заголовком,

Обновление Admin: в Admin 8.0.11 диалоги адаптеров, подобные этому, отображались некорректно; начиная с Admin 8.0.15 они снова отображаются нормально.

## Сообщение об ошибках и запросы новых функций
Пожалуйста, используйте для этого [Issues на GitHub](https://github.com/ioBroker/ioBroker.digitalstrom/issues).

Наиболее полезно установить для адаптера уровень логирования „debug" (Экземпляры → Экспертный режим → столбец Loglevel), а затем получить файл журнала с диска (подкаталог `log` в каталоге установки ioBroker, а не из админки, там строки обрезаются). Пожалуйста, укажите в issue, что должно быть видно в журнале и в какой момент времени.

## Благодарности и лицензия
Этот адаптер был изначально написан **Apollon77 &lt;iobroker@fischer-ka.de&gt;** и опубликован под лицензией MIT на [ioBroker/ioBroker.digitalstrom](https://github.com/ioBroker/ioBroker.digitalstrom). Заслуга в создании оригинальной работы принадлежит ему.

Переработка начиная с версии 2.4.0 принадлежит André Schmitz (2026). Она публикуется под той же лицензией MIT; исходное уведомление об авторских правах в [ЛИЦЕНЗИЯ](https://github.com/ioBroker/ioBroker.digitalstrom/blob/master/LICENSE) сохраняется без изменений.

## Changelog

Der vollständige Changelog inklusive der Historie von Apollon77 steht in der englischen Fassung:
[README.md](/#/adapters/digitalstrom#changelog). Hier die Einträge der gepflegten Versionen auf Deutsch.

### 3.0.0 (2026-11-27)

* Der gepflegte Fork (https://github.com/mrandreschmitz/ioBroker.digitalstrom) wurde in dieses
  Repository zurückgeführt. Die Repository-Adressen zeigen wieder hierher, das Sentry-Plugin ist
  wieder eingerichtet, und der Release-Workflow veröffentlicht wieder auf npm
* (GermanBluefox) Beim Update von 2.3.0 bleibt das App-Token erhalten: 2.3.0 hat es im Klartext gespeichert, es wird
  jetzt automatisch übernommen und verschlüsselt abgelegt, statt neu eingegeben werden zu müssen
* (GermanBluefox) Die Entwickler-Skripte unter `scripts/`, mit denen die Smart Home API erkundet wurde, sind entfernt
  (sie waren nicht Teil des Pakets)
* (GermanBluefox) Der Adapter wurde auf TypeScript umgestellt: Die Quellen liegen in `src/` und werden nach `build/`
  übersetzt, `tasks.ts` baut Backend und Admin-Oberfläche, die Tests nutzen `node:assert` statt chai, und der
  Workflow verwendet die ioBroker-Testing-Actions mit npm Trusted Publishing
* (GermanBluefox) Die Installation direkt von GitHub ist nicht mehr möglich (`common.nogit`), weil das Paket erst
  gebaut werden muss. Installiert wird wie gewohnt über npm
* (GermanBluefox) Antwortet der dSS auf eine Strukturabfrage ohne Fehlertext, zeigt das Log jetzt seine Antwort statt
  „[object Object]“

### 2.4.27 (2026-10-09)

* **Namen, die der dSS noch mit HTML-Codes gespeichert hat, erscheinen mit den richtigen Zeichen.** 2.4.26
  korrigierte einen solchen Namen nur, wenn der dSS ihn heute ohne die Codes meldet. Der dSS behält einen Namen aber
  so, wie ältere Firmware ihn gespeichert hat, bis er neu gesetzt wird – `getCircuits` kann also weiter
  `Büro &amp; Duschbad` liefern. Auf einer echten Installation behielten drei Klemmen-Ordner diesen Namen nach dem
  Update, ohne dass eine Korrektur im Log stand. Jetzt wird jeder Name des dSS decodiert, bevor das Objekt entsteht;
  die einmalige Korrektur aus 2.4.26 greift damit beim ersten Start, und das Log meldet sie. Ein Name, den Sie selbst
  geändert haben, bleibt, und keine ID ändert sich
* **`INVALID scenecall` ist weg.** Ein Szenenaufruf ohne Szenen-State wird mit Raum, Gruppe und Szene geloggt. Zwei
  Fälle sind erwartet und stehen auf Debug: Die Heizungssteuerung ruft zu ihren Schaltzeiten die Szenen der Gruppe 48
  in jedem Raum auf, auch in Räumen ohne Heizung, und ein Befehl wie Stop auf Gruppenebene existiert nur als
  Szenen-State eines Geräts. Jeder andere Fall wird einmal pro Lauf auf Info gemeldet, danach auf Debug
* **Zählerstände werden auf ganze Wattstunden gerundet.** `EnergyMeterValue` hatte Werte wie
  `4009.7331175000004` kWh, jetzt `4009.733`. Gerundet wird der Gesamtstand, nicht der Schritt, es summiert sich also
  nichts auf
* **Unveränderte Messwerte werden nicht erneut geschrieben.** `PowerConsumption` und `EnergyMeterValue` werden alle
  100 s abgefragt und bisher jedes Mal geschrieben, obwohl zwei Drittel der Leistungs- und ein Drittel der
  Zählerwerte den vorigen Wert wiederholten. Sie werden jetzt bei einer Änderung geschrieben, der Zeitstempel dieser
  States bewegt sich also nur noch mit einer Änderung; `info.apiActivity` zeigt, dass weiter gelesen wird
* **Ein Wert, den ein anderer Adapter oder ein Skript in einen abgefragten State schreibt, wird wieder korrigiert.**
  Der Adapter merkt sich, was in jedem State steht, damit eine Abfrage einen unveränderten Wert überspringen, einen
  fremden aber korrigieren kann. Die Bestätigung eines fremden Schreibzugriffs landete unter der ID mit Namespace,
  verglichen wurde ohne – ein solcher Wert fiel also nie auf. Das betraf auch den Abgleich der Geräteausgänge
* **Das Debug-Log ist etwa halb so lang.** Ein Befehl (`ack = false`) steht weiter auf Debug; die Bestätigungen,
  meist die eigenen Schreibzugriffe des Adapters und `info.apiActivity` alle 30 s, stehen auf Silly
* **Ein unbekannter Addon-State wird einmal auf Info gemeldet.** States von dSS-Addons ohne Objekt, etwa
  `operationmode.3.NotUsed` der Heizungssteuerung, waren nur im Debug-Log zu sehen. Sie werden jetzt wie jeder
  andere unbekannte State einmal pro Lauf gemeldet. Die internen Hilfs-States `<dsuid>_open-tilded` und
  `queue-active` bleiben auf Debug

### 2.4.26 (2026-09-26)

* **Räume melden die Heizung nicht mehr als aktiv, solange der dSS es nicht weiß.** Solange er keine Information
  hat, beantwortet der dSS den Raumzustand `heating` mit „unknown“. Der Adapter wertete dieses Wort als wahr –
  jeder Raum zeigte die Heizung aktiv, und jeder Start schrieb eine Warnung pro Raum ins Log. Ein solcher Zustand
  bleibt jetzt leer (null), bis der dSS active oder inactive meldet, und die Warnungen sind weg. Das gilt für jeden
  State, den der Adapter als true/false zeigt. States mit dem Wortlaut des dSS, etwa die Gerätezustände
  (`states.0`, ...) und die User-States, zeigen weiter das Wort „unknown“. Ein null, das ein Skript in einen State
  schreibt, geht nicht mehr als „inactive“ an den dSS
* **States, die der Adapter nicht schreiben kann, sind als schreibgeschützt markiert.** Das betrifft die Farb- und
  Helligkeitskanäle mehrkanaliger vDC-Lampen (Hue), Lautstärke und Ein-Zustand von Sonos-Playern, die Innenkanäle
  von GR-KL300-Jalousien, den Ausgangswert eines Jokers, alle Gerätesensoren, die Außensensoren und
  `buttonClickType`. Diese States trugen bisher gar kein Schreib-Flag, der Admin bot sie deshalb zum Bearbeiten
  an, obwohl eine Änderung nichts bewirkte. Die schreibbaren States (Szenen, Licht, Rollläden, einkanalige
  Ausgänge, Raumsensoren, User-States, die Sollwerte unter `temperatureControl.setpoints`) bleiben, wie sie sind.
  Ein Gerätesensor wie „Room Temperature Set Point“ meldet nur den Wert des Geräts und ist ebenfalls
  schreibgeschützt; ein vis-Widget oder Skript, das ihn noch beschreibt, löst jetzt die js-controller-Warnung
  `Read-only state ... has been written without ack-flag` aus. Die Raumtemperatur stellen Sie über
  `temperatureControl.setpoints.*` oder `OperationMode`. Das Flag wird beim ersten Start automatisch korrigiert
* **Namen mit HTML-Codes werden einmal korrigiert.** Ältere dSS-Firmware legte die Namen von Klemmen, Räumen und
  Geräten mit HTML-Codes ab, zum Beispiel `Schlafen &amp; Bad` statt `Schlafen & Bad`, und die damals angelegten
  Objekte behielten diesen Namen – der Adapter lässt Objektnamen bewusst stehen, damit eigene Umbenennungen
  erhalten bleiben. Ein solcher Name wird jetzt einmal durch den Namen ersetzt, den der dSS heute meldet, und das
  Log vermerkt es. Einen Namen, den Sie selbst geändert haben, rührt der Adapter nicht an
* **Der Startbericht bittet beim zweiten Eingang eines 2-Wege-Tasters nicht mehr um ein Issue.** Sind die
  Tastereingänge einer Rollladenklemme wie der GR-KL300 als 2-Wege-Taster verdrahtet, koppelt der dSS den zweiten
  Eingang an den ersten und führt das Paar als ein Gerät, behält aber einen State für den zweiten Eingang. Der
  Adapter fand zu diesem State kein Gerät und bat um ein GitHub-Issue. Jetzt nennt er einen solchen State auf
  debug zusammen mit dem Gerät, zu dem er gehört, und die Info-Zeile listet nur noch States, die sich wirklich
  nicht zuordnen lassen
* **Ein Neustart, den der Adapter selbst anfordert, erscheint nicht mehr als Warnung.** Statt
  `Terminated (-100): Without reason` protokolliert ioBroker jetzt `Terminated (START_IMMEDIATELY_AFTER_STOP):
  restarting because ...` mit dem Grund auf Info-Ebene. Die Instanz fährt vor dem Neustart sauber herunter. Im
  Compact-Modus läuft die alte Instanz dadurch nicht mehr neben der neuen weiter, und der Neustart folgt nach 1 s
  statt nach 30 s. Im Compact-Modus schreibt der Adapter den Grund in eine eigene Info-Zeile, und die Zeile von
  ioBroker lautet `Without reason`: Einen dort übergebenen Grund würde js-controller als Warnung des Hosts
  protokollieren
* **Ein nicht erreichbarer dSS füllt nicht mehr das Log.** Solange der dSS beim Start nicht erreichbar war,
  beendete der Adapter alle 5 Minuten seinen Prozess und startete neu: Eine Nacht auf einer echten Anlage brachte
  102 Neustarts, 204 Fehlerzeilen und 101 Warnungen. Jetzt läuft er weiter und fragt alle 5 Minuten erneut. Es gibt
  einen Fehler mit dem Hinweis, was zu prüfen ist, und eine Info-Zeile mit der Dauer, sobald der dSS wieder
  antwortet. Ein anderer Fehler zwischendurch, etwa eine abgelehnte Anmeldung, wird noch einmal gemeldet. Lehnt
  der dSS das App-Token ab, meldet der Adapter eine abgelehnte Anmeldung und nicht „nicht erreichbar“
* **Ein State des dSS, den der Adapter noch nicht kennt, wird einmal genannt.** `Unhandled State Change` für einen
  State ohne Objekt erschien bei jeder Änderung auf Info-Ebene: Ein Raum, der seine Schwelle für passive Kühlung
  überschritt, schrieb dieselbe Zeile viermal in fünf Stunden. Jetzt steht sie einmal pro Lauf auf Info-Ebene und
  jede weitere Änderung nur noch auf debug. Die Zeile sagt, dass ein State, den der dSS nach dem Start des Adapters
  angelegt hat, beim nächsten Start sein Objekt bekommt, und bittet nur dann darum, den Namen zu melden, wenn er
  auch nach einem Neustart noch erscheint
* **Räume mit passiver Kühlung haben einen schreibgeschützten State dafür.** Die Klimasteuerung des dSS führt für
  jeden Raum, den sie passiv kühlt, einen Zustand: aktiv, solange die Raumtemperatur über der für diesen Raum
  eingestellten Schwelle für passive Kühlung liegt, inaktiv, sobald sie darunter sinkt. Der dSS legt solche
  Zustände seiner Apps getrennt von den übrigen States ab, deshalb las der Adapter ihn nie und schrieb jede
  Änderung nur als `Unhandled State Change` ins Log. Jetzt liest er ihn beim Start und legt
  `apartment.<Etage>.<Raum>.states.passiveCooling` (true/false) an, mit einem Wert direkt nach dem Start und
  jeder Änderung, die der dSS meldet. Ein dSS, der diese Zustände nicht anbietet, startet wie bisher. Schlägt das
  Lesen bei einem Start fehl, bleiben die States des letzten Starts mit ihrem letzten Wert stehen, bis der dSS eine
  Änderung meldet

### 2.4.25 (2026-09-17)

* **Ein Außensensor verschwindet nicht mehr, wenn der dSS keinen Wert für ihn meldet.** Der dSS lässt einen
  veraltet gewordenen Wert aus seiner Antwort fallen – ein Außenhelligkeitssensor sendet im Dunkeln nicht mehr –,
  und das Objekt wurde dann gar nicht angelegt. Ein Sensor, den ioBroker schon kennt, behält jetzt sein Objekt
  und seinen letzten Wert
* **Der Apartment-Zustand `heating_water_system` behält den Wortlaut des dSS.** Eine echte Anlage antwortet
  „hot water“, und als Boolean wurde jedes Wort außer „inactive“ zu wahr – die Betriebsart ging verloren. Ein
  Apartment-Zustand ohne active/inactive-Paar wird außerdem nicht mehr an den dSS geschrieben

### 2.4.24 (2026-09-17)

* **Schnell aufeinanderfolgende Befehle behalten ihre Reihenfolge.** Ein wartender Befehl wurde mit einem
  gleichen älteren zusammengefasst, auch wenn dazwischen ein anderer Befehl eingereiht war: an, aus, an endete
  aus, und eine Helligkeit, die während des Ausschaltens gesetzt wurde, konnte verloren gehen. Der
  zusammengefasste Befehl wandert jetzt ans Ende der Warteschlange – der zuletzt gewünschte Zustand gewinnt,
  gleiche Befehle gehen weiterhin nur einmal an den dSS
* **Ein fortlaufend geänderter Wert schiebt nicht mehr alles auf.** Jeder neue Wert startete die
  500-ms-Wartezeit neu, sodass beim Ziehen eines Reglers gar nichts gesendet wurde – und ein Befehl für ein
  anderes Gerät desselben Stromkreises wartete genauso lange. Die Wartezeit ist jetzt begrenzt: Die
  Warteschlange sendet während der Änderungen weiter, mit unverändertem Mindestabstand zwischen zwei Anfragen
* **Der Benachrichtigungskanal kommt nach einer fehlgeschlagenen Anmeldung zurück.** Schlug die
  Session-Anmeldung während eines Verbindungsversuchs des Smart-Home-WebSockets fehl, folgte bis zum Neustart
  des Adapters kein weiterer Versuch. Die Anmeldung gehört jetzt zur Wiederholung, und ein Stopp während der
  Anmeldung öffnet danach keine Verbindung mehr

### 2.4.23 (2026-09-17)

* **Die Objekt-Warngrenze lässt sich im Reiter „Einstellungen" ansehen und ändern.** Instanzen, die entstanden
  sind, bevor dieser Adapter 10000 vorgab, stehen oft noch auf 5000 – dann warnt ioBroker bei jedem Start. Die
  Karte zeigt die wirklich eingestellte Grenze, den Adapter-Standard und den Datenpunkt, erklärt, was die
  Grenze bewirkt und was nicht, und speichert einen neuen Wert mit dem normalen „Speichern" – ohne die Instanz
  neu zu starten. Die neue Grenze gilt ab dem nächsten Start
* **Schließen mit ungespeicherten Änderungen fragt nur noch einmal nach.** Bisher fragten erst der Dialog und
  danach Admin „Verwerfen?"

### 2.4.22 (2026-09-01)

* **Der Adapter hört schon zu, während er noch aufbaut.** 149,7 Sekunden lang kam nach dem
  Start nichts in ioBroker an — jeder Tastendruck, jeder Fensterkontakt und jeder Sensorwert
  zwischen „starting" und dem aktiven Abonnement war endgültig weg. Fast nichts davon war
  Warten auf den dSS: Der klassische Strukturlesevorgang war 2,6 Sekunden nach dem Start
  beantwortet, die restlichen 147 s sind Auswerten und das Anlegen von 5231 Objekten. Das
  Abonnement steht jetzt ganz vorn, und die Pegelwerte, die während des Objektaufbaus
  eintreffen, werden danach angewendet — auf die Startaufnahme obendrauf und nie davor, denn
  die Aufnahme ist das ältere Bild. Tastendrücke und Szenenaufrufe werden bewusst NICHT
  nachgeholt: Auf einen zwei Minuten alten Druck zu reagieren ist schlimmer, als ihn zu
  verlieren, und die Szenen werden am Ende des Starts ohnehin neu gelesen. Die fünf Zonen-Reads
  des Aufbaus saßen außerdem im 10-s-Raster fest — allein das waren 50,6 s Warten auf
  eine leere Warteschlange
* **Eine Abfrage behauptet keinen Wert mehr, der sich nicht bewegt hat.** 7661 von 11015
  State-Schreibungen eines Drei-Stunden-Logs trugen den Wert, der schon dastand — 69,6 %,
  und 197 der 316 State-IDs hatten über den ganzen Lauf genau EINEN Wert. Der
  Fünf-Minuten-Abgleich schrieb jedes Mal ~151 Ausgangswerte neu und änderte in drei Stunden
  einen davon; die Zonen-Temperatur-States wurden nach jedem Abgleich neu geschrieben, 875
  von 885 identisch. Verglichen wird nur auf den Abfrage- und Abgleichpfaden: Ein Ereignis
  wird weiter veröffentlicht, auch wenn die Zahl gleich bleibt — „der dSS meldet das jetzt"
  ist eine eigene Nachricht — und die Quittung eines Befehls erst recht, die muss ankommen.
  Was in einem State steht, wird aus beiden Richtungen mitgeführt, damit ein von einem
  anderen Adapter geschriebener Wert weiterhin korrigiert wird
* **Ein Stopp lässt wieder los.** `scenes.Stop` ging beim ersten Druck auf true und blieb
  true: Der dSS schickt den callScene und nie den undoScene, der ihn lösen würde — sechs
  davon in drei Stunden, kein einziges Gegenstück — eine Regel darauf feuerte also genau
  einmal. Stopp, Increment, Decrement, Area Stepping Continue und Impuls werden nach einer
  halben Sekunde freigegeben, und eine Wiederholung spannt das neu, statt eine zweite Flanke
  zu erzeugen: Ein Wandtaster wiederholt seinen Stopp (gemessen dreimal in 481 ms, ohne dass
  sich der Rollladen bewegte). Ein Rollladen auf Maximum behält seinen Zustand — er IST
  dort — und die Szenen der Temperaturregelgruppe, wo dieselben Nummern dauerhafte
  Betriebsarten bedeuten, bleiben unangetastet. `scenes.sceneId` beantwortet weiterhin,
  welche Szene zuletzt gerufen wurde
* **Ein gedrückter Taster lässt wieder los.** `<Gerät>.<n>.button` hatte genau das Problem
  der momentanen Szenen, am State direkt daneben: Der dSS meldet einen Druck und nimmt ihn nie
  zurück, der State blieb also vom ersten Druck bis zum Laufende auf true und eine Regel darauf
  feuerte genau einmal. Er wird jetzt nach einer halben Sekunde freigegeben, aus beiden Pfaden,
  die ihn setzen — dem Tasten-Ereignis und dem Szenenaufruf, den ein Wandtaster erzeugt.
  `buttonClickType` und `buttonHoldCount` behalten ihre Werte, sie beschreiben den Druck, nicht
  den Moment
* **Fünf Wohnungs-States tragen endlich einen Wert.** `daylight`, `daynight`,
  `daynight_indoors`, `twilight` und `holiday` entstanden leer und blieben leer, weil der Adapter
  nur das Wort las, mit dem ein State sich selbst beschreibt. Diese fünf schickt der dSS mit
  rohem Wert und ganz ohne Wort — gemessen: `{"name":"daylight","value":true,
  "script_id":"solar_computer"}` — es gab also nichts zu lesen. Beide Formen werden jetzt
  genommen, und die Umwandlung kommt mit einem Boolean ebenso zurecht wie mit „off"
* **Ein vDC-Read zählt als Read und darf wiederholt werden.** Der Status-Tab zeigte „classic"
  neben 0 Ausgangs-Reads, während 136 davon für vier Sonos-Player liefen: Der benannte
  Kanal-Lesebefehl heißt `getOutputChannelValue2` und passte auf keinen Zähler. Derselbe Read
  fehlte in den wiederholbaren Anfragen, obwohl er für einen Sonos-Player der EINZIGE Weg zu
  Lautstärke und Ein-Zustand ist
* **Sechs Geräte heißen nicht mehr „(undefined)".** `outputMode 64` ist eine
  Heizungsventil-Klemme und fehlte in der Karte. Ein unbekannter Modus erreicht den
  Objektnamen jetzt gar nicht mehr, er wird stattdessen protokolliert. Bestandsinstallationen
  behalten ihren Namen
* **Vier Wohnungs-States sagen, was der dSS wirklich schickt.** Sie deklarierten
  „true"/„false", während der dSS „active"/„inactive" antwortet. Die Werte stimmten über den
  Ersatzweg trotzdem, aber eine Schreibung hätte das falsche Wort gesendet — und die einzige
  Zeile, die das sagte, stand auf debug und feuerte fünfmal ungesehen. Sie warnt jetzt einmal
  je State
* **Der Startbericht bittet nicht mehr um Issues für eigene Entscheidungen.** Von den 45
  States, die er als nicht zuordenbar auflistete, gehörten 42 zu Zonen und Gruppen, für die
  dieser Adapter selbst keine Objekte angelegt hat. Sie werden abgezogen, übrig bleiben die
  Namen, die wirklich niemandem gehören
* **Die Cluster-Sperren bekommen die Wörter, mit denen der dSS antwortet.** `user_lock` und
  `operation_lock` entstanden ohne Wertzuordnung, ihr Schreib-Handler konnte deshalb nur
  warnen — der Weg dahinter war nie gelaufen
* **Die stündliche Probe eines gelernten Kanals kostet nicht mehr vier Antworten.** Ein Kanal,
  den der Status nie beantwortet, wird einmal pro Stunde geprobt, damit das Gelernte nicht
  ewig festhängt — und diese Probe verbrauchte das volle Folgebudget: zwölf der
  vierundachtzig Statusabfragen eines Drei-Stunden-Laufs, geheilt hat sie nichts. Sie reitet
  jetzt auf einer einzigen Statusabfrage mit
* **Drei Zahlen bedeuteten etwas anderes, als sie aussahen.** `info.apiActivity` wies ein
  Zehn-Minuten-Fenster aus und maß neun bis zehn, 4,9 % zu wenig und immer in dieselbe
  Richtung. Der Shutdown druckte einen Long-Poll-Termin an die Stelle, an der er wie eine
  Dauer aussah, und behauptete damit 15 s für ein Beenden, das 116 ms dauerte. Und „Plan next
  queue entry" nannte den gerade fertigen Eintrag, während die Priorität in derselben Zeile
  zu dem gehörte, der eingeplant wurde

* **Einem Rollladen wird nicht mehr zuerst der geratene Szenenwert geschrieben.** Der Preset war
  der Platzhalter für eine Position, die während der Fahrt niemand kennen konnte — mit der Smart
  Home API kommt die echte rund zwei Sekunden später und folgt der Bewegung, der geratene Wert
  erzeugte also nur einen Sprung. Er trägt zudem den Wert der GRUPPEN-Szene, und die ist nicht
  immer das Ziel des einzelnen Geräts: An einer echten Anlage gemessen bekam ein Rollladen 50
  geschrieben, während er auf 60 fuhr — der falsche Wert stand 21 Sekunden. Ohne Smart Home API
  bleibt der Preset unverändert erhalten
* **Ein User-State wird nur noch dann an den dSS geschrieben, wenn sich sein Wert wirklich
  ändert.** Skripte, die ihre States alle paar Minuten neu setzen, ließen bisher jede einzelne
  Schreibung weiterreichen, auch wenn der dSS den Wert längst hatte — gemessen: 31 sinnlose
  Requests in 40 Minuten, damit der größte verbliebene Anteil der klassischen Last. Der im dSS
  bekannte Wert wird aus beiden Richtungen nachgeführt, ein im dSS geänderter State gilt also nie
  fälschlich als unverändert
* **Ein fahrender Ausgang meldet sein Ziel nicht mehr, bevor er dort ist.** Die Interpolation
  klemmte am Zielwert — war das angekündigte Fahrtende überschritten, während der dSS noch
  „moving" meldete, behauptete der State die Ankunft. An einer echten Fahrt gemessen: 2,1 Sekunden
  zu früh. In diesem Moment wird jetzt nichts geschrieben; der echte Wert folgt binnen rund zwei
  Sekunden, weil der Kanal nach dem angekündigten Ende kurz auf dem schnellen Takt bleibt (ein
  Gerät, das auf „moving" hängen bleibt, landet weiterhin im normalen Follow-up-Verfahren)

* **Ein Joker mit Ausgang folgt jetzt seinen Szenen.** Eine geschaltete Steckdose hat einen
  Ausgangswert, aber keinen eigenen Lesepfad: Er kam immer erst mit dem nächsten Abgleich — an
  einer echten Anlage gemessen erschien der Wert einer um 10:20:04 eingeschalteten Steckdose um
  10:21:02, also 57 Sekunden später. Jetzt wird er beim Start und direkt nach einem Szenenaufruf
  gelesen, über dieselbe gebündelte Statusabfrage wie bei allen anderen Gerätetypen — ein ganzer
  Raum kostet also weiterhin EINE Abfrage. Ohne Smart Home API ändert sich nichts: Ein
  Joker-Ausgang hat keinen anderen Lesepfad, dafür bleibt der Abgleich zuständig

### 2.4.21 (2026-08-31)

* **vDC-Geräte (Hue, Sonos und Co.) lesen ihre Ausgänge überhaupt zum ersten Mal.** Sie haben
  keinen eigenen Gerätepfad, im Sammelzweig blieben sie deshalb ganz ohne Read: Bei einem Kanal
  lief ein Offset-Read, den der dSS für sie nicht beantworten kann („Could not find item.
  deviceOutputIndex:255"), bei mehreren Kanälen gab es nur eine Debug-Zeile. Ihre Werte existierten
  nur dort, wo der Smart-Home-Status sie zufällig mitlieferte. Jetzt bedient sie der benannte Read
  `device/getOutputChannelValue2` - live gegen einen dSS20 1.19.13 verifiziert: Lautstärke und
  Power-State von Sonos-Playern bekommen zum ersten Mal überhaupt Werte, und die Farbwerte von
  vDC-Lampen funktionieren auch ohne Smart Home API. Eine Antwort trägt alle Kanäle eines Geräts,
  gleichzeitige Anfragen werden zu einer gebündelt. Ein Szenenaufruf frischt die Werte ebenfalls
  sofort auf: über den gebündelten Status-Request oder - ohne Smart Home API - über einen benannten
  Read für das Gerät, das die Szene direkt angesprochen hat. Native Klemmen behalten ihren
  Offset-Read (über das Struktur-Flag gefiltert), und ein dSS, der den benannten Aufruf ablehnt,
  wird je Gerät gemerkt
* **Als invalid markierte Metering-Sensoren werden beim Start einmal gelesen** (niedrige
  Priorität, ein Bus-Read je Sensor): Wirkleistung, Ausgangsstrom und Scheinleistung messender
  Klemmen. Ein Gerät mit konstantem Verbrauch - ein Drucker im Standby - sendet unter Umständen
  monatelang kein Sensor-Event, diese States blieben seit dem Anlegen ihrer Objekte leer.
  Energiezähler und High-Range-Strom haben unverifizierte native Auflösungen und bleiben bewusst
  bei den Events
* **Der Smart-Home-API-Key ist jetzt optional.** Die neue API nimmt auch die Anmeldung der
  klassischen Schnittstelle als Cookie an - an einem dSS20 1.19.13 für jeden Endpunkt gemessen,
  den dieser Adapter liest, UND für den Notification-Websocket. Ohne Key nutzt der Adapter
  einfach die Anmeldung, die er ohnehin hat; der Smart-Home-Weg braucht also keinen zweiten
  Zugang. Und ein Key, den der dSS ablehnt (widerrufen oder durch einen neueren gleichen Namens
  ersetzt), legt den Weg nicht mehr lahm: Der Adapter sagt es einmal, wechselt auf die Anmeldung
  und läuft weiter. Ein eingetragener Key bleibt der bevorzugte Weg - er ist dauerhaft und
  braucht keine Erneuerung
* **Ein Rollladen folgt seiner Fahrt jetzt live, statt am Ende zu springen.** Der Status lässt den
  Wert weg, solange ein Ausgang fährt - er trägt aber die ganze Fahrt mit: wo sie startete, wohin
  sie geht und welches Zeitfenster sie braucht. Jede Bewegung bringt ihr eigenes Fenster vom dSS
  mit, eine langsame Markise und ein schneller Rollladen sind also gleichermaßen richtig, nichts
  ist angenommen. Daraus wird die Position berechnet und während der Fahrt geschrieben, der Kanal
  bleibt für den echten Endwert offen, die nächste Abfrage steht direkt nach dem Fahrtende an
  statt im starren 15-s-Takt, und eine laufende Fahrt verbraucht das Follow-up-Budget nicht mehr
  (live gemessen an einem dSS20 1.19.13: volle Fahrt von 100 auf 0 in 24,8 s)
* **Die CIE-x/y-Farbkoordinaten kommen richtig skaliert an.** Die Kanalskala liefert sie als
  0..1, die States halten 0..10000 - seit 2.4.18 rundete der Smart-Home-Pfad jede Koordinate auf
  0 oder 1 zusammen; der neue benannte Read wendet denselben korrigierten Faktor an

### 2.4.20 (2026-08-31)

* **Der Power-Level-Alias skaliert jetzt richtig.** Der Live-Smoke-Test von 2.4.19 widerlegte die
  angenommene 0..100-Skala des `level`-Felds: eine geschaltete Steckdose mit versorgtem Gerät
  meldete `level: 1`, der `powerLevel`-State zeigte „1 %". Das Feld ist 0..1 (passend zur Struktur,
  die auch die Schaltschwelle auf 0..1 normalisiert) und wird jetzt auf den 0..100-State skaliert
  und geklemmt

### 2.4.19 (2026-08-31)

* **`info.outputApi` springt nicht mehr zwischen den beiden APIs hin und her.** Auf hybriden Anlagen
  ließen einzelne Kanäle, die der Status strukturell nie liefert (live gemessen: die Ausgänge von
  Audio-Geräten fehlen im Status komplett), den State rund eine Minute nach jedem Abgleich auf
  „classic" kippen und mit dem nächsten wieder zurück - etwa alle fünf Minuten, rund um die Uhr.
  Klassische Reads, die der Sync für solche Einzelkanäle übergibt, melden nicht mehr; „classic"
  erscheint, wenn die Statusabfrage selbst scheitert, der Smart-Home-Pfad in seiner Pause ist, die
  Option aus ist - oder einmal pro Adapterstart, wenn ein generisches Ein-Kanal-Gerät (weder
  Licht-, Beschattungs- noch Joker-Hardware) seinen Initialwert über den bewusst klassischen
  Lesepfad liefert
* **Kanäle, die der Status nie beantwortet, werden gelernt** (nach zwei verbrauchten
  Follow-up-Budgets) und gehen sofort an den klassischen Read - ihre Werte kommen ~60 s früher und
  die sinnlosen Follow-up-Statusabfragen (vier je Auslöser, je ~59 KB) entfallen. Liefert eine
  spätere Statusantwort den Kanal doch, heilt sich das Lernen von selbst
* **Zwei Id-Verwechslungen des Status werden per Alias aufgelöst**, die betroffenen Kanäle kommen
  damit doch über die Smart Home API: eine geschaltete Steckdose (SW-KL200) meldet ihr
  deklariertes `powerLevel` als `level`-Feld eines `powerState`-Outputs, und Rollläden (GR-KL300)
  melden die eine class-64-Shade-Bank nur unter den `...Outside`-Ids, obwohl sie auch die
  `...Indoor`-Kanäle deklarieren - der klassische Read hätte beiden denselben Wert geliefert. Der
  `powerLevel`-State solcher Steckdosen bekommt damit zum ersten Mal überhaupt einen Wert
* Die Hilfs-States des dSS-Fenster-Addons (`<dsuid>_open-tilded`) loggen auf debug statt info -
  der Fensterzustand selbst kommt ohnehin über Binäreingang und Geräte-State an
* **Der Status-Tab zeigt live, was jede Schnittstelle in den letzten 10 Minuten wirklich getan
  hat** (`info.apiActivity`, alle 30 s veröffentlicht): empfangene Ereignisse und gesendete Befehle
  der klassischen API, Zähler- und Status-Reads der Smart Home API und ihre Notifications - der
  Beleg, dass ein Weg wirklich arbeitet, nicht nur, dass er konfiguriert ist

### 2.4.18 (2026-08-31)

* **Die Ausgangswerte der Geräte können über die Smart Home API gelesen werden.** Mit aktivierter
  Option kommen die initialen Reads beim Start und die Nachlese nach jedem Szenenaufruf aus EINEM
  Apartment-Status-Request (~59 KB, ~100 ms für alle Geräte auf einmal) statt aus einem gedrosselten
  klassischen Read je Ausgangskanal - der Teil des Starts, der auf großen Anlagen Minuten dauern
  konnte. Der Status liefert jeden Ausgang bereits in der Skala der ioBroker-States, offline gegen
  einen echten Objektexport verifiziert: jeder vergleichbare Wert stimmt, und 132 Kanal-States, die
  der klassische Pfad nie füllen konnte (hue, colortemp, x, y der Lichter), bekommen endlich Werte
* Die aus Live-Messungen gelernten Regeln sind eingebaut: ein Ausgang, der gerade **fährt, trägt
  keinen Wert** im Status und behält seinen letzten Stand (nach 15 s erneut gefragt, höchstens
  viermal, dann hat der klassische Read das letzte Wort); eine Antwort, die schon unterwegs war,
  bedient nie einen Auslöser, der nach ihrem Abflug kam; boolesche Kanäle bleiben beim klassischen
  Read; eine gescheiterte Statusabfrage fällt sofort auf die klassischen Reads zurück und pausiert
  den Smart-Home-Pfad für fünf Minuten. Mit ausgeschalteter Option verhalten sich die Werte exakt
  wie bisher - einziger Unterschied: Requests, die nie funktionierten, werden nicht mehr gesendet
  (der colortemp-Read eines Lichts ging immer kaputt raus und erzeugte nur eine Warnung)
* **Der Client der neuen API kann nicht mehr hängen bleiben.** Eine Verbindung, die mitten im
  Antwort-Body starb, ließ den Request bislang ewig offen - kein Fehler, kein Retry. Der klassische
  Client hatte diesen Handler immer, dem neuen fehlte er. Ein falsches Passwort bei der
  Key-Erstellung zeigt jetzt die echte Antwort des dSS statt eines generischen Satzes
* **Der API-Key-Dialog benutzt das App-Token aus dem Formular.** App-Token und API-Key in einem
  Besuch anzulegen scheiterte bisher an „Bitte zuerst das App-Token erstellen oder eintragen", weil
  die Instanz nur das GESPEICHERTE Token kannte. Ein gespeicherter API-Key, der nicht nach einem
  aussieht (typisch: js-controller konnte ihn nach einem Backup-Restore nicht entschlüsseln), wird
  beim Start benannt statt als anonymer HTTP 401, und ein dSS ohne /api/v1 (HTTP 404) geht sofort
  in den maximalen Backoff und sagt es einmal, statt stündlich zu warnen
* Grundlagen-Härtung des Notification-Websockets: tote Verbindungen werden per Ping nach 30 s
  Stille erkannt und nach 90 s neu verbunden, fragmentierte Nachrichten sind in der Gesamtgröße
  begrenzt, und die Debounce-Defaults folgen der gemessenen Realität (5 s Koaleszenz, 15 s Maximum)
* **Der Notification-Websocket wird jetzt genutzt - als bewusst gedrosseltes Sicherheitsnetz.**
  Jeder Zähler-Tick feuert eine Notification ohne Nutzdaten (gemessen: 17 in 75 Sekunden), während
  Taster und Szenen von den klassischen Events bereits präzise gemeldet werden. Eine Notification
  stößt deshalb höchstens alle fünf Minuten einen Abgleich aller Ausgangswerte an: das fängt, was
  an ioBroker vorbei passiert - eine Fremd-App, die einen Ausgang direkt schreibt - ohne
  Dauerlast. Der Kanal verbindet sich selbst neu, ein dSS ohne ihn ändert nichts
* **Jede Statusantwort aktualisiert auch die Raumtemperaturregelung jeder Zone** - Sollwert und
  Stellgröße, grad- und prozentgenau gegen eine echte Anlage verifiziert; die Betriebsmodi bleiben
  beim klassischen Pfad. Und die in digitalSTROM vergebenen Szenennamen werden einmalig aus der
  neuen API geladen, um die Lücken der klassischen Benennung zu füllen
* **Die Einstellungen erklären den Hybrid-Ansatz und zeigen ihn bei der Arbeit.** Der
  Verbindungs-Tab führt durch drei nummerierte Schritte - Serveradresse (einmal eingetragen,
  bedient beide Schnittstellen), das App-Token als Basiszugang in natürlicher Reihenfolge
  (Anmeldedaten zuerst, das erstellte Token landet darunter) und der Smart-Home-API-Key als
  Beschleuniger - am PC nebeneinander. Ein neuer Status-Tab zeigt die Arbeitsteilung live: welche
  Schnittstelle gerade Ereignisse, Zählerwerte und Ausgangswerte liefert, gestützt auf den neuen
  State `info.outputApi`, das Gegenstück zu `info.meteringApi`

### 2.4.15 (2026-08-30)

* **Der Dialog scrollt jetzt selbst.** Er benutzte `minHeight: 100%` und verließ sich darauf, dass der
  umgebende Rahmen das Scrollen übernimmt. Wo dieser Rahmen nicht scrollt, war alles unterhalb der
  ersten Bildschirmhöhe unerreichbar und der unterste Knopf blieb unter der Speicherleiste - deshalb
  half auch mehr Abstand in 2.4.12 und 2.4.14 nichts. Mit `height: 100vh` und eigenem `overflow-y` ist
  der Inhalt in beiden Fällen erreichbar; gegen einen bewusst nicht scrollenden Rahmen geprüft, 71 px
  Luft unter dem letzten Knopf

### 2.4.14 (2026-08-30)

* **Die Zählerwerte können optional über die neue Smart Home API gelesen werden.** Ein Request für alle
  Klemmen statt zwei je Klemme - an einem dSS 1.19.13 mit sechs Klemmen gemessen: aus 12 Requests in
  734 ms wird einer in 114 ms, die Grundlast des Adapters sinkt damit von rund 8,7 auf rund 2,1
  Requests pro Minute
* Der Schalter ist **standardmäßig aus**, und jeder Fehlschlag fällt auf die klassische API zurück -
  bis er eingeschaltet wird, ändert sich also nichts. Der API-Key entsteht aus dem VORHANDENEN
  App-Token, ein Passwort ist dafür nicht nötig
* Werte und States bleiben identisch. Beide APIs wurden vorher gegeneinander verglichen: fünf von sechs
  Klemmen stimmten auf die Wattsekunde überein, die sechste wich um genau den Zeitversatz zwischen den
  Abfragen ab. Die Einheit sind Wattsekunden, die Umrechnung `Wert / 3600 / 1000` bleibt deshalb
  unverändert - die API deklariert `Wh`, was nachweislich falsch ist und um den Faktor 3600 danebenläge

### 2.4.13 (2026-08-30)

* **Ein Long-Poll statt neun.** `subscribeEvents()` gab jedem Eventnamen eine eigene
  subscriptionID, es standen also neun `event/get`-Long-Polls gleichzeitig offen, jeder davon
  alle 40 Sekunden neu aufgebaut. Der DSS erlaubt viele Eventnamen auf EINER subscriptionID -
  so machen es openHAB und die Home-Assistant-Integrationen - und beantwortet sie alle über ein
  einziges `event/get`. Alle Events teilen sich jetzt die ID aus der Konfiguration
  (Standard 42). Das nimmt dem DSS die größte Grundlast des Adapters, an den Events selbst
  ändert sich nichts
* Zwei Konsequenzen daraus: Ein Neuanmelden nach einem fehlgeschlagenen Poll registriert
  **alle** Namen des Kanals erneut, denn der DSS verliert die ganze subscriptionID und nicht
  nur den einen Namen, dessen Poll gescheitert ist; und der Poll startet erst nach der letzten
  Anmeldung, damit kein Event verlorengeht, während eine Anmeldung noch unterwegs ist. Das
  Abmelden am Ende ist ein Request statt neun
* Der unterste Knopf eines Reiters brauchte mehr Platz unter der Speicherleiste des Admin, als
  2.4.12 ihm gelassen hat. Die Entwurfsvorschau (`npm run dev:admin`, `preview.html`) zeigt die
  Leiste jetzt nach, damit sich der Abstand ohne Admin prüfen lässt
* Neu: `scripts/probe-smarthome-api.js` liest einen DSS über die neue Smart Home API
  (`/api/v1` samt Notification-Websocket) aus und legt alle Antworten in einem Verzeichnis ab.
  Das ist die Grundlage für die Entscheidung, ob der Adapter auf diese API umziehen kann

### 2.4.12 (2026-08-30)

* **Der App-Token wurde doppelt entschlüsselt.** Er stand in der Option `encryptedFields` von
  `GenericApp` und gleichzeitig in `encryptedNative` der io-package.json - und `onPrepareLoad`
  entschlüsselt die eigene Liste zusätzlich zu den Feldern aus `encryptedNative`. Zweimaliges
  Entschlüsseln ergibt wieder den verschlüsselten Text, der Dialog hätte also einen
  unbrauchbaren Wert angezeigt, und ein Speichern von dort hätte einen Token hinterlegt, mit
  dem der Adapter nichts anfangen kann. Maßgeblich ist jetzt allein `encryptedNative`, und ein
  Test stellt sicher, dass das Feld nicht wieder an beiden Stellen steht
* Der unterste Knopf eines Reiters lag direkt unter der Speicherleiste des Admin, die am
  unteren Rand fixiert ist. Der Inhalt hält jetzt Abstand davon

### 2.4.11 (2026-08-30)

* **Konfigurationsdialog ohne Verbindung behoben.** Der in 2.4.10 eingeführte React-Dialog
  meldete nur `Socket connection could not be initialized: Error: Socket library could not be
  loaded!` und blieb leer. `@iobroker/socket-client` bringt socket.io nicht mit, sondern
  erwartet, dass die Seite es als globale Variable geladen hat - der Admin liefert es unter
  `/lib/js/socket.io.js` aus. Die Seite lädt es jetzt und stellt `registerSocketOnLoad` bereit,
  damit dem Client der Zeitpunkt gemeldet wird, statt dass er darauf pollt. Ein Test prüft
  beides, denn ohne sie ist der Dialog unbrauchbar und sonst fällt es niemandem auf

### 2.4.10 (2026-08-30)

* **Die Konfigurationsoberfläche ist jetzt eine eigene React-Anwendung.** jsonConfig beschreibt
  ein Formular, es gestaltet keines - Überschriften wurden als vollbreite Balken in der
  Primärfarbe des Admin-Themes gezeichnet, und die dafür gesetzten Farben erreichten immer nur
  den Text. Der Dialog ist nun direkt geschrieben: helle Fläche unabhängig vom Admin-Theme,
  abgesetzte Karten je Thema, Kopfbereich mit Adaptersymbol und Reiter mit Symbolen. Der
  App-Token lässt sich aufdecken und zeigt an, ob er gespeichert ist. Die Quellen liegen in
  `src-admin`, das Ergebnis in `admin` und wird mitversioniert, da der Adapter direkt aus
  diesem Repository installiert wird. Alle elf Sprachen wurden aus der bisherigen
  `admin/jsonConfig.json` übernommen, nichts wurde neu übersetzt. `npm run build:admin` baut,
  `npm run dev:admin` liefert `preview.html` zum Ansehen des Layouts, und der Workflow baut das
  Bündel nach und schlägt fehl, wenn es vom eingecheckten abweicht
* Damit entfällt auch eine ganze Fehlerklasse: Die Anmeldedaten für die Token-Erstellung liefen
  bisher durch ein JavaScript-Template in `jsonData`, wo ein Anführungszeichen im Passwort die
  Nachricht zerbrechen konnte. Sie werden jetzt als gewöhnliches Objekt übergeben. Die 43
  Tests, die jsonConfig und diese Maskierung absicherten, sind entfallen, 6 neue prüfen die
  gebaute Oberfläche, die Übereinstimmung der elf Sprachdateien und dass jeder vom Dialog
  angeforderte Text existiert
* **Binäreingänge benennen ihre Werte.** Der Zustand enthielt die nackte Zahl des DSS, ein
  Fenstergriff zeigte also 1, 2 oder 3, ohne dass irgendwo stand, was das bedeutet. An einem
  EnOcean-Fenstergriff (F6-10-00) beobachtet und jede Stellung einzeln gegen den lesbaren
  Gerätezustand desselben Griffs geprüft: geschlossen 1, offen 2, gekippt 3. Jeder andere
  Binäreingang behält zwei Werte, 1 inaktiv und 2 aktiv. Der Typ bleibt `number`, damit
  vorhandene Verlaufsdaten vergleichbar bleiben
* Aktualisierte Abhängigkeiten: `@apollon/iobroker-tools` 0.3.0, `actions/checkout` 7,
  `actions/setup-node` 7, `@types/node` 26, `@types/sinon` 22, `@types/proxyquire` 1.3.31,
  `@alcalzone/release-script-plugin-license` 5.2.2. chai 6, sinon-chai 4, chai-as-promised 8
  und TypeScript 7 wurden bewusst nicht übernommen: Die chai-Familie ist reines ESM, was die
  Typprüfung eines CommonJS-Projekts ablehnt, und `@typescript-eslint` bindet TypeScript auf
  unter 6.1

### 2.4.9 (2026-08-30)

* **Ungültige Admin-Konfiguration behoben.** Die beiden Trennlinien des in 2.4.5 eingeführten
  Layouts trugen eine Farbe aus der digitalSTROM-Palette, das Schema erlaubt für diese
  Eigenschaft aber nur `primary` und `secondary`. Admin wies die gesamte Konfiguration mit
  `digitalstrom has an invalid jsonConfig` zurück und fiel auf einen generischen Dialog zurück.
  Die Farbe steht jetzt in `style`/`darkStyle`, wo eine freie Farbe zulässig ist. Zwei neue
  Tests prüfen die enum-beschränkten Eigenschaften des Schemas, damit diese Fehlerklasse nicht
  unbemerkt zurückkommen kann.
* Der Release-Workflow dieses Forks versucht nicht mehr, auf npm zu veröffentlichen — der
  Paketname gehört dem Ursprungsprojekt. Ein gepushter Tag `v<Version>` erzeugt jetzt nur noch
  das GitHub-Release, dessen Text aus der Nachricht des annotierten Tags stammt.

### 2.4.8 (2026-08-30)

* Der Hinweis zur App-Token-Migration wurde aus dem Admin-Dialog und aus dem Readme entfernt.
  Keine veröffentlichte Version enthielt die falsch platzierte `encryptedNative`-Deklaration —
  ein dauerhafter Hinweis auf eine Migration, die niemand durchführen muss, würde nur verwirren.
  Der Adapter erkennt weiterhin einen Token, den er nicht zurücklesen kann, und meldet das im
  Log, jetzt ohne Bezug auf eine Versionshistorie.

### 2.4.7 (2026-08-30)

* **Das Datenabfrageintervall steht standardmäßig auf 100 s statt 60 s.** An einer produktiven
  Anlage mit 6 Zählerklemmen gemessen: Ein Zyklus liest zwei Werte je Klemme (`getConsumption` +
  `getEnergyMeterValue`), und der Timer für den nächsten Zyklus startet erst, wenn beide
  beantwortet sind — ein Zyklus dauert dadurch rund 20 s länger als das eingestellte Intervall.
  Mit 60 s ergab das gemessene 1,53 Anfragen pro Minute und Klemme, also das Anderthalbfache
  dessen, was die digitalSTROM-Regeln 8/9 erlauben. 100 s ergibt einen Zyklus von etwa 120 s und
  damit genau 1,0. Die Aussage aus 2.4.4, 60 s halte diese Regeln ein, zählte nur einen Read pro
  Zyklus und war falsch. Das Minimum bleibt bei 60 s: Kleinere Werte sind weiterhin möglich, sie
  werden jetzt nur ehrlich als Überschreitung dokumentiert statt als regelkonform bezeichnet.

### 2.4.6 (2026-08-30)

Entstanden aus dem Objekt-Export und dem Debug-Log einer produktiven Installation.

* **Raumtemperaturregelung.** Jeder Raum, den das DSS wirklich regelt, bekommt einen Kanal
  `temperatureControl` mit `ControlMode` (Art des Reglers), `ControlState` (wer den Sollwert
  besitzt) und `OperationMode` — einer lesbaren, schaltbaren Entsprechung der Szenen von
  Gruppe 48, die jedem Szenenaufruf folgt. Räume mit `ControlMode: 0` bleiben bewusst ohne
  diese Objekte, damit auf einen Blick erkennbar ist, welche Räume überhaupt geregelt werden.
* **Sollwerte je Betriebsart.** Sie werden über `zone/getTemperatureControlValues` gelesen und
  über `zone/setTemperatureControlValues` geschrieben. Die Feldnamen kommen aus der Antwort
  statt fest im Code zu stehen, und die States entstehen nur, wenn das DSS wirklich
  geantwortet hat — eine Firmware ohne diesen Endpunkt bekommt keine toten Objekte.
* `NominalValue` bleibt beschreibbar, wirkt aber nur bei externer Regelung
  (`ControlState` = extern). Beim internen Regler überschreibt das DSS den eingespeisten Wert
  — dafür sind `OperationMode` und die Sollwerte da.
* **Cluster-States.** `cluster.<id>.user_lock` und `cluster.<id>.operation_lock` hatten
  überhaupt kein Objekt, obwohl der Gruppenordner des Clusters existiert. Sie werden jetzt
  unterhalb von `apartment.groups.<id>.states` angelegt.
* **Gruppen-States mit Punkt im Namen.** `status.malfunction` und `status.service` der
  Lüftungsgruppen wurden von einem Muster verworfen, das nur ein Segment erlaubte. Sie
  entstehen jetzt als verschachtelte States, inklusive des Kanals dazwischen.
* Die Prüfung auf Räume ohne Etage wertete `isValid` als reine Truthiness aus. Ein echtes DSS
  sendet dieses Flag bei Zonen gar nicht, wodurch die Prüfung vollständig stumm war. Jetzt wird
  nur noch eine Zone übersprungen, die das DSS ausdrücklich als ungültig oder als nicht
  vorhanden meldet (`isPresent: false`, z. B. die dS-Zone 65534 für nicht zugeordnete Geräte).

### 2.4.5 (2026-08-30)

* Admin-Konfiguration neu gestaltet. Die Optionen liegen jetzt in den Reitern **Verbindung**,
  **Einstellungen** und **Hinweise** statt auf einer langen Seite — mit Abschnittsüberschriften,
  Hinweisboxen und Schalterkarten in den digitalSTROM-Farben (`#00662E` / `#7FC241`, aus dem Logo
  entnommen).
* Der neue Reiter **Hinweise** erklärt die Zertifikatsprüfung.
* Keine Option wurde umbenannt oder entfernt — bestehende Instanzeinstellungen werden unverändert
  übernommen. Ein Test prüft jetzt, dass jede Option aus `native` weiterhin ein Bedienelement hat.

### 2.4.4 (2026-08-14)

Gefunden durch eine systematische Multi-Agenten-Prüfung des gesamten Adapters. Alle diese Defekte
existierten bereits in 2.4.2 und früher — sie schlagen still fehl, deshalb sind sie nie als Fehler
aufgefallen.

* **Eine Szene für einen ganzen Raum erreichte die Geräte-Handler nie.** `zoneDevices` ist nur nach
  den echten Gerätegruppen (1, 2, 8 …) indiziert, nie nach der Broadcast-Gruppe 0 — der Fan-out
  fand also nichts, und die anschließende Weiterleitungsschleife ist als „forwarded" markiert, was
  ihn ebenfalls abschaltet. Folge: Nach jedem „Raum aus" behielten `brightness`,
  `shadePositionOutside` und `shadeOpeningAngle*` ihren alten Wert, bis zufällig eine Gruppenszene
  dasselbe Gerät traf oder der Adapter neu startete — ohne eine einzige Logmeldung. Der Adapter
  löst diesen Fall selbst aus: Seine eigenen Raum-Szenen-States senden `zone/callScene` ohne
  groupID.
* **Der App-Token wird jetzt wirklich verschlüsselt gespeichert.** `encryptedNative` und
  `protectedNative` standen innerhalb von `common` statt in der Wurzel der io-package.json, wo
  `ioBroker.AdapterObject` sie erwartet. Beides war damit wirkungslos: Der Token lag im Klartext in
  der Objektdatenbank, war für jeden anderen Adapter lesbar und stand unverschlüsselt in jedem
  Backup. **Migration:** Ein von einer älteren Version gespeicherter Token lässt sich nicht
  entschlüsseln und kommt als Müll zurück. Öffne einmal die Adapter-Konfiguration, trage den
  App-Token erneut ein (oder erstelle mit deinen DSS-Anmeldedaten einen neuen) und speichere. Der
  Adapter erkennt diesen Fall jetzt und sagt genau das, statt nur einen fehlgeschlagenen Login zu
  melden.
* **Bei manchen Geräten wurde jeder Druck auf den ersten Taster verworfen.** Der State von Taster 0
  entstand nur bei `buttonActiveGroup` 1..8, während Klicktyp und Haltedauer desselben Tasters
  immer angelegt wurden — und der Event-Handler bricht ab, wenn der einfache Taster-State fehlt.
  Bei einem Tastenfeld mit nicht zugewiesenem Taster, auf Broadcast oder in einer Gruppe über 8
  funktionierten die Taster 2..n, während Taster 1 nur `INVALID Button click` erzeugte.
* Klicktyp und Haltedauer wurden als DSS-Rohstring in einen als Zahl deklarierten State
  geschrieben — js-controller warnte bei jedem Tastendruck und die `states`-Zuordnung griff nicht.
* `EXTRANOUS ZONE found <id>` wurde bei jedem Adapterstart für jeden regulären Raum geloggt: Die
  Prüfung lief synchron, während die Räume über `setImmediate` verarbeitet werden — ihre
  Buchführung war zu dem Zeitpunkt noch leer.
* **„Geräte-Ausgangswerte aktiv abfragen" = aus unterdrückte auch die Szenen-Preset-Werte.** Die
  Option steuert laut Dokumentation nur die Lesezugriffe; die Preset-Werte gehören zu
  „Szenen-Preset-Werte verwenden". Der Gate saß vor dem Geräte-Handler statt vor dem Lesezugriff.
* Der Ausgangskanal `shadePositionIndoor` hieß „Shade Position **Outside** (curtains)". Bestehende
  Objekte behalten ihren alten Namen — ioBroker bewahrt den Namen bei Updates.

### 2.4.3 (2026-08-12)

**Laufzeitfehler**

* Die Event-Wiederherstellung konnte dauerhaft hängen bleiben: Ein erfolgreiches `event/subscribe`
  setzte den Fehlerzähler zurück, sodass ein DSS, der das Abonnement annahm, aber jedes `event/get`
  mit HTTP 500 beantwortete, den Grenzwert nie erreichte. Der Adapter blieb grün und abonnierte alle
  zwei Sekunden neu, ohne je wieder ein Event zu verarbeiten. Der Zähler wird jetzt nur noch von einem
  tatsächlich erfolgreichen `event/get` gelöscht, der Backoff wächst, und der vorgesehene
  `eventError`-/Neustart-Weg wird zuverlässig erreicht.
* Der Stop ist jetzt eine echte Barriere: Asynchrone Startup-Callbacks, die während oder nach dem
  Entladen fertig werden, erzeugen keine Timer, Requests, State-Subscriptions und kein
  `connected = true` mehr. `DSS.requestAsync()` und `httpRequest()` lehnen nach `stop()` jede Anfrage
  ab, und ein noch laufender App-Token-Dialog wird beim Entladen verfolgt und geschlossen (keine
  verspäteten `sendTo`-Aufrufe und keine späten Logmeldungen aus diesem Ablauf).
* **Geräte-Ausgangswerte aktiv abfragen = aus** deaktivierte die gesamte Jalousiesteuerung: Erkennung
  von Position und Winkel, die Schreibhandler und das Initial-Lesen lagen in einem gemeinsamen Block,
  sodass bei ausgeschalteter Option überhaupt kein Schreibbefehl mehr am DSS ankam. Das Schreiben ist
  jetzt unabhängig von der Option, die nur noch steuert, ob Ausgangswerte *gelesen* werden (initial
  und nach Szenenereignissen, für Jalousien wie für Licht).
* Szene 22 und Szene 25 hießen beide „Preset 24" und teilten sich dadurch eine State-ID. Der
  verbleibende Handler steuerte Szene 25, Szene 22 war nicht erreichbar. Szene 22 heißt wieder
  „Preset 14" (wie es der Kommentar im Code bereits sagte), und ein Test prüft jetzt alle erzeugten
  Szenen-State-IDs auf Eindeutigkeit.
* Das Queue-Coalescing ist re-entrant: Der Queue-Eintrag wird ersetzt, *bevor* die Superseded-Callbacks
  laufen. Ein Wert, der synchron aus einem Superseded-Callback eingereiht wird (typisch für einen
  weiterbewegten Schieberegler), wird nicht mehr vom älteren Aufruf überschrieben. Garantiert ist:
  Der neueste Wert wird genau einmal gesendet, ein ersetzter Wert wird nie gesendet, jeder Callback
  wird genau einmal beendet, kein Callback geht verloren.
* Ein ersetzter Schreibvorgang wird nicht mehr als Warnung gemeldet. Die Meldung
  `Error while set State for apartment-user: SupersededError: … was superseded by a newer value` war
  normales Last-write-wins-Coalescing und kein DSS-Fehler. Erwartete Queue-Abbrüche werden jetzt
  zentral klassifiziert (`DSSQueue.isExpectedQueueError`) und für alle Consumer (apartment,
  apartment-user, circuit, device/output, zone, group) nur noch als Debug protokolliert. Echte
  Netzwerk-, DSS- und Antwortfehler erzeugen weiterhin eine Warnung.
* Beim Start konnten Events verloren gehen: Die Handler wurden erst registriert, nachdem *alle*
  Subscriptions abgeschlossen waren, während jede einzelne Subscription sofort nach ihrem Erfolg zu
  pollen beginnt. Die Handler werden jetzt registriert, bevor der erste Poll etwas ausliefern kann
  (und niemals doppelt). Zusätzlich entfiel die künstliche Wartezeit von zwei Sekunden vor dem
  Abonnieren, und sobald die Subscription aktiv ist, werden die zuletzt aufgerufenen Szenen einmal mit
  niedrigster Priorität abgeglichen, sodass Szenenaufrufe während eines langen Starts nachträglich
  angewendet werden.

**Weitere Fehlerbehebungen**

* Die booleschen Ausgangskanäle `airLouverAuto` (Schwenkmodus der Lüftung) und `airFlowAuto`
  (automatische Lüftungsintensität) akzeptierten nur Zahlen und wiesen `true`/`false` zurück. Sie sind
  wieder schaltbar und werden als 0/1 an den DSS gesendet. Ungültige Typen werden weiterhin
  kontrolliert abgelehnt.
* Der Ventilationsstatus der Wohnung (Sensor 60) wurde als Boolean angelegt, wodurch jeder Statuscode
  ungleich 0 zu `true` wurde. Er ist wieder ein numerischer State und behält alle DSS-Statuscodes
  (0 = OK, 2 = Störung, 4 = Service, 6 = Störung + Service).
* Heizungs- und Ventilationsgruppen aktivierten beim Start den generischen Szenen-State (z. B.
  `Preset0`), während jedes Event den speziellen (z. B. `HeatingOff`) umschaltete. Der Initialzustand
  wird jetzt über die State-Map aufgelöst, genau wie in der Eventverarbeitung.
* Apartment-spezifische Clusternamen lecken nicht mehr zwischen Adapterinstanzen: Jede Struktur erhält
  eine eigene Kopie der Gruppentyp-Tabelle, und die Modulkonstanten werden zur Laufzeit nie verändert.
* Host-Normalisierung: Ein explizit konfigurierter Standardport wurde durch den DSS-Standardport 8080
  ersetzt, wenn der Host mit einem Schrägstrich endete (`https://dss.local:443/` wurde zu
  `https://dss.local:8080`, ebenso bei `http://…:80/` und IPv6). Behoben für Hostnamen, IPv4 und IPv6,
  mit und ohne abschließenden Schrägstrich.
* Ein vom Adapter selbst erzeugter Request-Timeout trägt jetzt eine strukturierte Kennzeichnung
  (`code: 'ETIMEDOUT'`), sodass der Retry-Klassifikator ihn erkennt und ein sicherer Lesezugriff einmal
  wiederholt wird. Schreibzugriffe werden weiterhin nie wiederholt.
* `apartment/getReachableGroups` (ein reiner Lesezugriff beim Start) darf nach einem Verbindungsfehler
  einmal wiederholt werden.

**Konfiguration und Wartung**

* Das minimale Datenabfrageintervall beträgt jetzt 60 s statt 10 s. Die digitalSTROM-Regeln 8 und 9
  erlauben höchstens einen zyklischen Lesezugriff pro Minute und Klemme, und ein Zyklus erzeugt bereits
  mehrere Messwert-Reads pro Klemme. Konfigurierte Werte zwischen 1 und 59 werden auf 60 s angehoben,
  `0` deaktiviert die Abfrage weiterhin vollständig. **Wenn du einen Wert unter 60 s eingestellt hast,
  ändert sich mit diesem Update das tatsächliche Intervall.**
* Der App-Token wird im Admin-Dialog nicht mehr im Klartext angezeigt (gespeichert war er bereits
  verschlüsselt und geschützt).
* CodeQL von der nicht mehr unterstützten Version v2 auf v4 aktualisiert.
* Node.js 22 ist die neue Mindestversion (Node 20 hat das Supportende erreicht), CI und Release laufen
  auf Node 22 und 24.
* Der Dependabot-Auto-Merge-Workflow wurde gehärtet: Er checkt keinen Pull-Request-Code mehr aus, läuft
  nur für Pull Requests, die wirklich von Dependabot stammen, verwendet das automatisch
  bereitgestellte `GITHUB_TOKEN` mit minimalen Rechten statt eines persönlichen Access Tokens und
  pinnt die offizielle Action `dependabot/fetch-metadata` auf eine vollständige Commit-SHA. Gemergt
  wird jetzt über GitHub-Auto-Merge, erforderliche Prüfungen müssen also zuerst bestehen. Die Policy
  wurde strenger: Produktionsabhängigkeiten nur noch bei Patch-Updates, Entwicklungsabhängigkeiten bei
  Patch- und Minor-Updates.
* Das gesamte Projekt ist jetzt frei von Typfehlern: `npm run typecheck` (`tsc --noEmit` mit `strict` und
  `checkJs`) läuft in der CI und muss grün bleiben. Alle Typen sind über JSDoc deklariert — ohne
  Unterdrückungen und ohne abgeschwächte Compiler-Optionen.
* DSS-States, die zu keinem Gerät, keiner Klemme, keinem Raum, keiner Gruppe und nicht zur Wohnung
  gehören, werden einmalig mit ihrem genauen Namen gemeldet, statt stillschweigend gar kein Objekt zu
  bekommen.
* Aktualisierung der Entwicklungsabhängigkeiten: gar keine bekannten Schwachstellen mehr. Die Funde in
  mocha und `@iobroker/testing` sind über npm-`overrides` (serialize-javascript, diff, esbuild) behoben,
  statt die Testwerkzeuge herabzustufen.

### 2.4.2 (2026-08-02)

* Kein HTTP-Keep-Alive mehr. Der DSS schließt untätige Verbindungen, was bei der nächsten Anfrage
  sporadisch zu „socket hang up" führte.
* Fehlende `role` bei den States der Binäreingänge ergänzt.
* Boolesche States werden über die vom DSS gemeldete Wertzuordnung abgebildet; die üblichen
  Aus-Begriffe (off/inactive/no/0) werden verstanden, statt jede nichtleere Zeichenkette als `true` zu
  interpretieren.
* Vom DSS gelieferte Werte werden in den für das Objekt deklarierten Typ konvertiert. Der DSS meldet
  Zahlen als Zeichenketten, was zu Meldungen wie „has to be type number but received type string"
  führte.
* Ein **Lesezugriff** wird einmal wiederholt, wenn die Verbindung ohne Antwort geschlossen wurde
  („socket hang up"). Aktionen mit Nebenwirkungen (`callScene`, `undoScene`, `event/raise`,
  `state/set`, `pushSensorValue`, Ausgangswert-Schreibvorgänge) werden nie automatisch wiederholt.
* State-Werte werden nicht mehr geschrieben, bevor die zugehörigen Objekte existieren.
* Nicht unterstützte Ausgangskanäle werden auf Debug-/Info-Ebene protokolliert statt als Warnung.
* Eigener Verbindungspool für die Event-Long-Polls, damit normale Befehle wie ein Szenenaufruf nicht
  mehr blockiert werden können.
* Ein Gerät, das einen Ausgangswert nicht liefert (z. B. eine Jalousie ohne Lamellen), wird einmalig
  gemeldet statt nach jeder Szene erneut zu warnen.