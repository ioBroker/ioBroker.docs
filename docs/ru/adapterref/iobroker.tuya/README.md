---
chapters: {"pages":{"en/adapterref/iobroker.tuya/README.md":{"title":{"en":"ioBroker.tuya"},"content":"en/adapterref/iobroker.tuya/README.md"},"en/adapterref/iobroker.tuya/PROXY.md":{"title":{"en":"Proxy instructions for mobile Phones"},"content":"en/adapterref/iobroker.tuya/PROXY.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tuya/README.md
title: ioBroker.tuya
hash: XjJCGIfQ8V8WW8gUMdHk/yQDGroFuQ6GfGsErs8PaLg=
---
![Логотип](../../../en/adapterref/iobroker.tuya/admin/tuya.png)

![Количество установок](https://iobroker.live/badges/tuya-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.tuya.svg)
![Тестирование и выпуск](https://github.com/Apollon77/iobroker.tuya/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/tuya/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.tuya.svg)

# ioBroker.tuya

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

Адаптер ioBroker предназначен для подключения нескольких небольших и недорогих Wi-Fi-устройств, подключенных к облаку Tuya и использующих в основном приложение Smartlife/навык Alexa. Адаптер поддерживает чтение обновлений состояния в реальном времени и управление этими устройствами после синхронизации с соответствующим мобильным приложением.

Помимо устройств, совместимых с приложениями Smart Live или Tuya.

Адаптер локально подключается ко всем устройствам, которые «всегда находятся в сети Wi-Fi». Устройства, которые подключаются к сети только при возникновении события, отправляют свои данные и снова отключаются (в основном, **устройства с батарейным питанием** ), поддерживаются только с помощью подключения MQTT к платформе Tuya IoT (см. ниже).

Один экземпляр адаптера может локально обнаруживать и подключаться ко всем устройствам в сети, маршрутизирующей UDP-пакеты! Для сред Docker это требует дополнительных действий и, возможно, использования Macvlan или аналогичных функций!

**Примечание: На одном хосте может работать только один экземпляр этого адаптера из-за используемых сетевых портов.**

## Отказ от ответственности

**Все названия продуктов и компаний, а также логотипы являются товарными знаками™ или зарегистрированными® товарными знаками соответствующих владельцев. Их использование не подразумевает какой-либо связи с ними или их дочерними компаниями, а также одобрения с их стороны! Этот личный проект ведется в свободное время и не преследует коммерческих целей.** **TUYA является товарным знаком компании Tuya Global Inc.**

## Функциональность: только локальное использование или поддержка облачных функций.

При желании этот адаптер может в основном работать и без облачного сервиса Tuya.

Для этого требуется однократная синхронизация с учетной записью приложения Tuya Cloud сразу после добавления новых устройств. Это можно сделать, введя учетные данные облака в конфигурацию адаптера и нажав кнопку «однократная синхронизация». Хранить учетные данные облака не требуется!

**Примечание: После завершения синхронизации приложений приложение Tuya Mobile может сообщить о входе в учетную запись Tuya с устройства Android. Это происходит из адаптера!**

Затем адаптер будет прослушивать локальные UDP-сообщения, чтобы найти локальные IP-адреса устройств и установить локальное соединение. Это возможно только в том случае, если приложение Tuya НЕ открыто ни на одном устройстве, поскольку большинство устройств допускают только одно локальное соединение.

Если вы решите сохранить свои учетные данные для входа в приложение Tuya (приложение Smart Life или Tuya Smart) в конфигурации адаптера, то устройства будут автоматически обновляться при каждом запуске адаптера. Кроме того, состояние устройств, не подключенных локально, можно отслеживать и контролировать через облако Tuya.

Для поддержки обновлений в реальном времени устройств, не подключенных локально, а также, например, устройств с батарейным питанием, вы можете дополнительно зарегистрировать учетную запись на платформе Tuya IoT, связать свою учетную запись приложения и использовать соединение Cloud-MQTT. Для регистрации учетной записи на платформе Tuya IoT следуйте инструкциям на [самой платформе Tuya IoT](https://developer.tuya.com/en/docs/iot/Platform_Configuration_smarthome?id=Kamcgamwoevrx) . **Примечание: учетная запись на платформе IoT активна только в течение определенного времени и требует ежемесячного продления!**

Если вы используете платформу Tuya IoT и получаете в журнале сообщение типа «Используйте опрос приложения в облаке, поскольку последнее обновление MQTT было 29 часов назад. Пожалуйста, проверьте статус вашего облака Tuya IoT, чтобы убедиться, что ни одна служба не истекла», это означает, что в последнее время не было сообщений MQTT, и, скорее всего, срок действия основной службы IoT истек. Войдите в платформу Tuya IoT и проверьте статус основной службы IoT. Если срок ее действия истек, продлите ее (возможно, ежемесячно напрямую или до 6 месяцев с ручной проверкой сотрудниками Tuya). Прямая ссылка: <https://eu.iot.tuya.com/cloud/products?productType=all>

Благодаря этому набору функций вы можете выбирать из всех доступных вариантов и работать с системами Tuya Cloud или (за исключением разовых синхронизаций) без них. Решать вам.

Прежний способ синхронизации через App-Proxy-Sync по-прежнему доступен в конфигурации адаптера, но больше не рекомендуется. Гораздо проще выполнить новую одноразовую облачную синхронизацию.

### Если обнаружение UDP не работает

Если устройства некорректно определяются через их UDP-пакеты, вы можете установить IP-адрес вручную, задав IP-состояние устройства на правильный IP-адрес. Предыдущий вариант — отредактировать объект устройства. См. <https://github.com/Apollon77/ioBroker.tuya/issues/221#issuecomment-702392636>

### Примечание для устройств с батарейным питанием

Как уже говорилось выше, устройства с батарейным питанием не поддерживаются этим адаптером при использовании только локальных подключений! Причина в том, что они не находятся в сети постоянно, чтобы экономить энергию. Как только они получают сигнал, они подключаются к сети, отправляют обновление на облачные серверы Tuya и снова отключаются. Они не отправляют никаких UDP-пакетов и не находятся в сети достаточно долго, чтобы адаптер мог к ним подключиться.

Использование функции Tuya App Cloud позволяет получать данные, но этого может быть недостаточно для датчиков открытия дверей/окон/присутствия. Они должны работать только с подключением MQTT к платформе Tuya IoT.

## Синхронизация через прокси (резервный вариант): совместимые мобильные приложения и версии.

Текущие версии приложений Tuya Smart и Smartlife **больше не совместимы** с работой адаптера, поскольку Tuya шифрует весь трафик, который адаптер может перехватить. Пока что некоторые старые версии приложений всё ещё работают...

- Приложение Smartlife <3.14, лучшее 3.12.6!!
- Приложение Tuya Smart <3.14, лучший результат 3.12.x
- Приложение STL Smart Home 1.1.1 (последняя версия — сентябрь 2019 г.)
- Приложение Ucomen Home (??)

**Важное примечание для пользователей iOS:** описанный здесь подход с использованием прокси больше не работает. Начиная с версии приложения Smart Life 3.10 или выше, связь между приложением и прокси-сервером становится невидимой. Однако он по-прежнему работает со всеми версиями приложений Android, поэтому наилучший подход — это использование эмулятора Android, как примерно описано в <https://forum.iobroker.net/topic/23431/aufruf-tuya-adapter-tests-verschl%C3%BCsselte-ger%C3%A4te/19>

Для этого сначала необходимо добавить пользовательский корневой сертификат на ваше мобильное устройство. Когда вы нажмете «Запустить прокси» в конфигурации экземпляра адаптера, сертификат будет создан для вашей системы, и отобразится QR-код, ведущий к месту загрузки. В идеале отсканируйте QR-код с помощью вашего мобильного устройства и следуйте инструкциям, чтобы добавить этот корневой сертификат и подтвердить доверие к нему. Если местоположение QR-кода недоступно (это может произойти при использовании Docker или подобных сервисов), откройте «Информация о порте веб-прокси» в вашем браузере и нажмите «Корневой центр сертификации» в меню навигации, после чего вы сможете загрузить файл центра сертификации.

Теперь обязательно закройте/завершите работу соответствующего приложения Tuya Smart. После этого добавьте Proxy-Port и хост ioBroker в качестве "ручного" прокси для вашего беспроводного подключения на мобильном телефоне.

Теперь откройте соответствующее приложение Tuya Smart и/или пополните его.

В настройках администратора отобразится сообщение об успешном получении соответствующего пакета данных, после чего прокси-сервер будет отключен через 10 секунд. Теперь вы можете удалить прокси-сервер со своего телефона, а также снять доверие с сертификата.

Сразу после этого объектам следует присвоить более осмысленные имена, после чего они будут автоматически получать обновления в режиме реального времени и смогут взаимодействовать друг с другом.

Синхронизация необходима только на начальном этапе или после добавления новых устройств в приложение.

Некоторые изображения для мобильных ОС можно найти на [Proxy-Page](/#/docs/adapterref/iobroker.tuya/PROXY.md) .

## Устройства, которые не предоставляют актуальные данные.

Мы обнаружили несколько устройств — скорее всего, это устройства с датчиками питания/тока — которые могут отображать актуальные значения только при подключении к ним мобильного приложения. После закрытия приложения отображаются старые значения.

В настоящее время эти устройства в большинстве случаев работают только через «интервал опроса». Они не предоставляют актуальные значения самостоятельно. Вы можете попробовать обойти это, используя платформу IoT от Tuya и включив опцию MQTT.

Некоторые из этих устройств также не предоставляют актуальные значения при использовании опроса. Если у вас такое устройство, возможно, его необходимо опрашивать другим способом. Это можно настроить вручную. Пожалуйста, выполните следующие действия:

- Остановите экземпляр Tuya.
- В разделе «Администрирование» на вкладке «Объекты» найдите объект с типом «устройство», соответствующий вашему устройству. В представлении «Администрирование объектов» в этой строке нажмите значок карандаша.
- В JSON-представлении объекта вы увидите раздел "native". Добавьте новый JSON-ключ в этот раздел native:

```json
"native": {
    "useRefreshToGet": true,
    ...
}
```

- Сохраните объект, перезапустите адаптер и проверьте, обновились ли значения.

## Характеристики инфракрасного шлюза

В дереве объектов представлены различные типы ИК-устройств.

### ИК-шлюз/передающие устройства

Это реальное устройство, которое вы используете в качестве аппаратного обеспечения. Это устройство используется вспомогательными устройствами, определенными в мобильном приложении (см. ниже), и может использоваться для обучения и отправки пользовательских ИК-кодов.

В этом устройстве состояние "ir-learn" представляет собой триггер, который можно использовать для обучения ИК-кодам. Затем обученный код принимается в состоянии "202" в виде данных, закодированных в base64.

Состояние "ir-send" можно использовать для отправки ИК-кода, закодированного в base64, на устройство. Это же состояние можно использовать для отправки заученного кода из состояния "ir-learn".

**Этот способ управления работает только с "основным ИК-устройством".**

### ИК-субустройства

ИК-подсистемы имеют множество состояний "ir-\*", каждое из которых представляет собой кнопку для запуска соответствующего кода кнопки/ИК-датчика. Состояния ИК-датчика должны соответствовать расположению кнопок в мобильном приложении.

У некоторых устройств есть комбинированные состояния, например, "M0\_T20\_S3" (как у кондиционера Daikin), что означает режим 0, температуру 20 и скорость вентилятора 3. Фактически, вам нужно выбрать правильную кнопку. До сих пор мы не нашли универсального/автоматизированного способа определить, какая кнопка за что отвечает. Само мобильное приложение также пытается запомнить эти настройки, поэтому, как только вы активируете что-либо с помощью адаптера (или реального ИК-контроллера устройства), информация из приложения устаревает.

## Особенности сцен

Когда учетные данные облачного приложения вводятся и сохраняются, адаптер также считывает сцены из приложения и создает их в виде объектов в адаптере. Сцены можно запустить, установив состояние сцены в значение true.

Затем сигнал запуска отправляется в облако.

## Функции групп

Адаптер также считывает определенные группы и создает соответствующие состояния в адаптере. Значение группы также запрашивается из облака и обновляется в адаптере. При управлении группами это также делается через облако, поскольку в противном случае статус группы будет рассинхронизирован.

## Диспетчер устройств

На вкладке «Devices» (Устройства) администратора (менеджера устройств) для каждого устройства, группы устройств и сцены отображается отдельная карточка:

- состояние подключения (у подчинённых устройств - состояние их шлюза) и уровень заряда батареи
- наиболее важные значения: мощность, напряжение, ток, энергия, температура и влажность
- выключатели и ползунки яркости для прямого управления устройством
- действия «Read values now» (Считать значения сейчас), «Connect again» (Подключить снова), «Connection settings» (Настройки подключения) - IP-адрес, версия протокола, локальный ключ и «Do not connect locally» (Не подключаться локально) - и «Delete device» (Удалить устройство). Сохранённый локальный ключ не отображается: оставьте поле пустым, чтобы сохранить его. Новый ключ должен содержать 16 символов
- подробности со всеми точками данных устройства;常用 точки данных (около 250 кодов Tuya и биты точек данных о неисправностях) отображаются с переведёнными названиями, код Tuya указан во всплывающей подсказке

Выключатели счётчиков энергии и автоматических выключателей отключают всю цепь, поэтому переключаются только после подтверждения: карточка показывает их состояние в виде значка, при нажатии на который сначала запрашивается подтверждение. В подробностях такие выключатели, а также точки данных, которые сбрасывают что-либо на устройстве (например, счётчик энергии или заводские настройки), также запрашивают подтверждение.

Кнопка «Sync with app cloud» (Синхронизировать с облаком приложения) на панели инструментов повторно считывает устройства, локальные ключи и схемы из учётной записи приложения (только при наличии сохранённых учётных данных облака приложения).

Удалённое устройство создаётся заново, если оно по-прежнему есть в учётной записи приложения (при следующей синхронизации с облаком) или если оно всё ещё отправляет UDP-широковещательные сообщения в сети. Удаление шлюза также удаляет его подчинённые устройства; они вернутся при следующей синхронизации с облаком.

## Преобразованные/улучшенные точки данных

Данные по некоторым точкам данных закодированы, поэтому их необходимо расшифровать и повторно зашифровать, если они могут изменяться.

### Поля растрового изображения

Некоторые поля содержат битовые карты, то есть они представляют собой числа, и каждый бит в этом числе соответствует состоянию. Адаптер преобразует эти поля в подсостояния, такие как X-0 (для бита 0), X-1 (для бита 1) и так далее. Метка бита добавляется к имени состояния. В настоящее время битовые поля недоступны для записи.

### Состояния цвета RGB (идентификаторы 24/5/colour/colour\_data)

Данные о цвете RGB декодируются в объект 5-rgb/24-rgb в виде значения RGB в формате "#rrggbb". Текущий цвет декодируется в это состояние и может быть установлен путем задания этого состояния. Убедитесь, что используете правильный режим лампы (белый/цветной), поскольку цвет имеет значение только тогда, когда активен цветовой режим.

### Состояния измерения мощности (идентификаторы 5/6/7/фаза\_a/фаза\_b/фаза\_c)

Состояния измерения мощности декодируются в объекты X-current, X-power и X-voltage. Состояние X-power имеет значение только для некоторых устройств. Эти состояния недоступны для записи.

### Состояния тревоги устройства (IDs 17/alarm\_set\_2)

Состояния тревоги декодируются в объект 17-decoded, значением которого является JSON. JSON содержит массив со списком определенных типов тревоги и их пороговыми значениями. Вы можете изменять и устанавливать этот JSON для изменения настроек тревоги. Известны следующие типы тревоги (но, возможно, не все из них поддерживаются всеми устройствами):

- перегрузка по току
- трехфазный\_дисбаланс\_тока
- амперметр\_перенапряжение
- пониженное напряжение
- трехфазные\_потери\_тока
- сбой питания
- магнитный
- недостаточный\_баланс
- задолженность
- перенапряжение батареи
- cover\_open
- meter\_cover\_open
- вина

## Кредиты

Создание этого адаптера было бы невозможно без огромной работы @codetheweb, @kueblc и @NorthernMan54 ( <https://github.com/codetheweb/tuyapi> ), а также [https://github.com/clach04/python-tuya, https://github.com/uzlonewolf/tinytuya](https://github.com/clach04/python-tuya,https://github.com/uzlonewolf/tinytuya) и многих других.

## Как сообщать о проблемах и отправлять запросы на добавление новых функций

Пожалуйста, используйте для этого раздел "Проблемы" на GitHub.

Лучше всего установить для адаптера режим отладочного логирования (Экземпляры -> Экспертный режим -> Уровень логирования столбцов). Затем, пожалуйста, получите лог-файл с диска (подкаталог "log" в каталоге установки ioBroker, а не из административной панели, поскольку административная панель обрезает строки). Если вы не хотите предоставлять его в рамках задачи на GitHub, вы также можете отправить его мне по электронной почте ( <iobroker@fischer-ka.de> ). Пожалуйста, добавьте ссылку на соответствующую задачу на GitHub И опишите, что я вижу в логе и в какое время.

При возникновении проблем с синхронизацией с облаком приложения Tuya можно включить дополнительное логирование с помощью следующего процесса:

- Остановите адаптер в административной панели.
- Откройте командную оболочку на хосте ioBroker.
- выполнять `DEBUG=@tuyapi/cloud* iobroker debug tuya`
- Получите лог из командной строки. Отправьте лог со ссылкой на созданную проблему на GitHub по адресу <iobroker@fischer-ka.de>

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 4.0.0 (2026-12-22)
* (@GermanBluefox) BREAKING: Node.js 22, js-controller 6.0.11 and admin 7.0.0 are required at least
* (@GermanBluefox) Fixed the proxy synchronization with http-mitm-proxy 1.x
* (@GermanBluefox) Fixed the cloud relogin after too many polling errors
* (@GermanBluefox) Fixed the retry of the infrared code request after a renewal of the cloud session
* (@GermanBluefox) Fixed that the auto stop timer of a stopped proxy stopped the next started proxy too early
* (@GermanBluefox) Fixed that `info.connection` stayed true on adapter stop when cloud polling was active
* (@GermanBluefox) Fixed unhandled errors for MQTT messages without status and for failed device group polling
* (@GermanBluefox) Fixed additional cloud polling chains started by single value updates; `info.connection` could stay true without any connection
* (@GermanBluefox) Fixed the hanging initialization or cloud sync when a device could not be initialized
* (@GermanBluefox) Fixed that a failed cloud sync could answer a later sync request with a wrong result
* (@GermanBluefox) Devices that are given up after too many connection errors are now tried again (after 5 minutes, then up to every hour), also without UDP broadcast
* (@GermanBluefox) Fixed the crash on Node.js 24 when a request to the app cloud failed, e.g. on a short internet outage. Thanks to @ticaki for finding the cause
* (@michiproep/@GermanBluefox) Fixed the unit, min/max and scaling of bitmap datapoints taken from broken product schemas ("less than min" warnings, wrong values)
* (@GermanBluefox) Clear error message instead of a TypeError when the login at the Tuya IoT platform fails
* (@GermanBluefox) Devices connected without protocol version (e.g. after the cloud sync) now take the version of their encrypted UDP broadcast, so protocol 3.4/3.5 devices connect
* (@GermanBluefox) Battery powered devices that only report "online" via the IoT platform MQTT get their values from the app cloud
* (@GermanBluefox) Added the device manager: cards for the devices, device groups and scenes with switches, values and actions (read values, connect again, connection settings, delete) and a cloud sync
* (@GermanBluefox) The used UDP ports 6666 and 6667 are reported to js-controller 8, which lists them for the host; if a port is already in use, the log names the instance that holds it, if that instance reported the port
* (@Apollon77) More schema information were added/updated
* (@Apollon77) Updated tuyapi to 7.7.2: requests to devices that do not answer time out after 5 seconds instead of waiting forever
* (@Apollon77) Fixed the crash at every start when a device has a local key that is not 16 characters long
* (@Apollon77) Local keys, cloud credentials, tokens and session IDs are masked in the log of the adapter
* (@Apollon77) Devices created by the first cloud sync take the protocol version of an UDP broadcast received before
* (@Apollon77) Fixed that the initialization never finished when all device objects were device groups
* (@Apollon77) Existing installations keep their stored cloud credentials in the new configuration dialog
* (@Apollon77) Fixed the cloud sync button of the configuration dialog for credentials with quotes or backslashes
* (@Apollon77) Device manager: the local key is not sent to the browser and must have 16 characters; deleting a gateway deletes its sub devices too; deleted encrypted devices are added again by their UDP broadcast
* (@Apollon77) Sub devices of a gateway are polled again after the gateway reconnects

### 3.18.2 (2026-08-25)
* (@Apollon77) Removes the http-mitm-proxy patching because no longer needed

### 3.18.1 (2026-08-24)
* (@Apollon77) Fixed initial setting and value correction for special Temp values
* (@Apollon77) Updating Tuyapi to latest version to prevent parsing issues
* (@Apollon77) Adjust timestamps from MQTT
* (@Apollon77) More schema information were added/updated

### 3.17.0 (2025-01-08)
* (@Apollon77) Added support for Tuya 3.5 devices
* (@Apollon77) Fixed several errors report by Sentry
* (@Apollon77) Tried to reduce memory usage by only loading Schema definitions when needed and giving memory free afterward
* (@Apollon77) More schema information were added/updated
* (@Apollon77) Added enhanced logic for AC/DC states and generalized it for more devices
* (@Apollon77) Fixed raw data parsing for some devices
* (@Apollon77) Adjusted special handling for TempSet, TempCurrent and FloorTemp states to return correct values
* (@simatec) Responsive Design added

### 3.16.0 (2024-08-15)
* js-controller 5.0 is now required at least
* (Apollon77) Improves stability
* (Apollon77) Tries to support phase_X information with 10 bytes
* (Apollon77) More schema information were added/updated

## License

The MIT License (MIT)

Copyright (c) 2018-2026 Apollon77 <iobroker@fischer-ka.de>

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