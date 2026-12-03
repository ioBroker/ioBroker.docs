---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md
title: Устаревшие подключения CDP / CDP2 по LAN
hash: y5/py93CTYvK0aUS0vrrqjhLm8cSMKCY/oh92VMGUhg=
---
# Устаревшие LAN-подключения CDP / CDP2

Это дополняет [the connection inventory][] для того же APK Air+ 3.19.0.
Дата анализа: 2026-10-26. Доказательства получены статическим разбором DEX-кода; никакое приложение, устройство,
учетная запись или сетевой сеанс не запускались. Обфусцированные имена идентифицируют только этот APK.
Имена пакетов CDP и CDP2 сосуществуют в одном рабочем устаревшем стеке; сами по себе они
не означают наличия двух разных сетевых протоколов.

## Фактический путь в приложении

Следующие вызовы находятся в `classes2.dex`:

```text
vs.<init>
  -> xv0.<init>                 LAN/discovery factory
  -> xv0.g(new ha())            app CryptoInterface implementation
  -> new ja(xv0, appContext)    legacy appliance factory
  -> new z91(ja, ..., [xv0])    discovery/device management

ja.b(NetworkNode)
  -> NetworkNode.useLegacyHttp()
  -> xv0.c(NetworkNode)
  -> new qv0(...)               LanCommunicationStrategy
  -> new xn([qv0])              exactly one communication strategy here
  -> model-specific appliance
```

`ja.a` проверяет `NetworkNode.getDeviceType()` по списку, предоставленному приложением, из `kk1.i()`. `ja.b` выбирает класс устройства по обнаруженному идентификатору модели. Это конкретный потребитель `dicommclient`, а не просто встроенная библиотека. Выбранная фабрика явно отключает HTTPS перед формированием своей стратегии для LAN. В этом методе она не переключается на MQTT или CoAP.

Варианты классов ниже - это упорядоченные ветви в `ja.b`, с предикатами в `a5`. Они описывают эту фабрику после того, как устройство до нее доходит; они **не** утверждают, что каждая прошивка или суффикс каждой модели использует устаревший HTTP.

| Условие для обнаруженной модели         | Предикат                  | Класс устройства |
| --------------------------------------- | ------------------------- | ---------------- |
| Пусто, `AC4373` или `AC4375`            | `K` / проверка на пустоту | `gs0`            |
| Начинается с `AC28`                     | `I`                       | `co`             |
| Начинается с `AC12`                     | `b0`                      | `lc2`            |
| Точно `AS3501`                          | `d0`                      | `ak2`            |
| Точно `AS3502`                          | `e0`                      | `uo2`            |
| Начинается с `AC3259`                   | `a0`                      | `zv1`            |
| Начинается с `AC3829`                   | `O`                       | `a31`            |
| Начинается с `AC56`                     | `T`                       | `s61`            |
| Точно `AC6675`                          | `N`                       | `wz0`            |
| Начинается с `AC66`, или точно `AC6918` | `M`                       | `vz0`            |
| Начинается с `AC86`, или точно `AC8988` | `Z`                       | `ps1`            |
| Начинается с `AC27`                     | `V`                       | `t61`            |
| Начинается с `FC8932` или `FC88`        | `X`                       | `fs1`            |
| Начинается с `FC87`                     | `L`                       | `sw0`            |
| Остальные модели                        | по умолчанию              | `dp2`            |

Ветвь `AC6675` идет перед более общей ветвью `AC66`. Некоторые предикаты также содержат избыточные точные совпадения, уже покрытые их префиксом; таблица сохраняет действующие условия. Ветви для робот-пылесосов включены, поскольку APK поддерживает больше, чем воздухоочистители; их схемы портов не следует копировать в управление воздухоочистителями.

## Обнаружение: SSDP и mDNS

`xv0.e` формирует `sv0` (`LanDiscovery`). Его метод `r` запускает одновременно `p10` (SSDP) и `k11` (mDNS), пока выполняются его условия LAN/включения. Ошибки передаются как `DiscoveryException`; остановка закрывает оба механизма обнаружения и освобождает multicast lock.

| Механизм                             | Доказательства                 | Наблюдение по сетевому обмену из кода                                                                                                   |
| ------------------------------------ | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| SSDP                                 | `p10.<init>`, `p10.v`, `p10.w` | Изначально адрес назначения `239.255.255.250:1900`; принимает ответы `HTTP/1.1 200 OK` и объявления `NOTIFY * HTTP/1.1`                 |
| Время жизни SSDP                     | `p10.t`                        | Обрабатывает `ssdp:alive`, `ssdp:update` и `ssdp:byebye`                                                                                |
| Описание SSDP                        | `y32.b`, `x32.y/z/B`           | Читает `LOCATION` и открывает переданный URL описания устройства                                                                        |
| mDNS                                 | `k11.k/l`                      | Добавляет/удаляет слушатель сервиса для `_philipscondor._tcp.local.`                                                                    |
| Нормализация результатов обнаружения | `sv0.p`                        | Преобразует `w50` в `NetworkNode` с CPP ID, хостом, именем, моделью, типом устройства, boot ID, текущим SSID и периодом истечения срока |
| Фильтрация                           | `sv0.t`                        | Пустой фильтр пропускает все; в противном случае идентификатор модели или тип устройства должны присутствовать в фильтре                |

`p10$a.run` и `y32$a` формируют следующий поисковый запрос. `y32.toString` использует разделители CRLF и завершающую пустую строку; обход карты заголовков не задает стабильного порядка заголовков.

```http
M-SEARCH * HTTP/1.1
HOST: 239.255.255.250:1900
MAN: "ssdp:discover"
MX: 5
ST: urn:philips-com:device:DiProduct:1

```

В режиме широковещания IPv4 он может сначала отправить это на широковещательный адрес интерфейса на порт 1900, а затем перейти на multicast (`p10$a.run`).

`x32$b` ожидает `<root>` и `<device>` в пространстве имен XML `urn:schemas-upnp-org:device-1-0`. Он читает следующие текстовые элементы устройства:

| XML-элемент                                                                                                               | Использование в нормализации обнаружения                                      |
| ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `cppId`                                                                                                                   | `NetworkNode` CPP ID                                                          |
| `friendlyName`                                                                                                            | Имя узла                                                                      |
| `modelNumber`                                                                                                             | Идентификатор модели узла                                                     |
| `modelName`                                                                                                               | Тип устройства узла, используемый `sv0.p`                                     |
| `bootId`                                                                                                                  | Сначала разбирается; заменяется заголовком ответа `BOOTID.UPNP.ORG`           |
| `ipAddress`                                                                                                               | Сначала разбирается; заменяется хостом URL `LOCATION`                         |
| `deviceType`, `manufacturer`, `manufacturerURL`, `modelDescription`, `modelURL`, `serialNumber`, `UDN`, `presentationURL` | Сохраняется в объекте описания; не используется `sv0.p` для выбора устройства |

Неизвестные XML-элементы пропускаются. `x32` устанавливает срок истечения обнаружения 15 000 мс; `sv0.p` передает это значение трекеру истечения срока устройств. Схема URL описания записывается как HTTPS в `x32`, но `sv0.p` создает новый узел, а устаревшая фабрика устройств явно выбирает HTTP.

Для mDNS `k11$a` в `classes3.dex` запрашивает информацию о сервисе при добавлении сервиса и преобразует разрешенные/удаленные сервисы через `l11`. Его соответствие TXT-записей:

| Ключ TXT | `w50` / поле узла                                        |
| -------- | -------------------------------------------------------- |
| `fn`     | Friendly name / имя узла                                 |
| `id`     | CPP ID                                                   |
| `mn`     | Тип устройства (не отдельное поле идентификатора модели) |

`l11` берёт первый IPv4-адрес, если он доступен, иначе первый IPv6-адрес. В проверенном конструкторе он не считывает объявленный порт службы, а идентификатор модели и идентификатор загрузки не задаются. Его значение срока действия составляет 31 536 000 000 мс. Отсутствующий или нечисловой идентификатор загрузки превращается в `-1` в `sv0.p`. Удаление службы также сообщается явно. При воспроизведении обнаружения эти сведения следует сохранять, а не придумывать идентификатор модели из TXT `mn`. Этот путь обнаружения отделён от многоадресного обнаружения Gaoda по CoAP.

## Путь HTTP-запроса и шифрования

`uv0.<init>` формирует URL запроса из `NetworkNode`, имени порта и продукта:

```text
http://<host>/di/v<protocolVersion>/products/<product>/<port>
https://<host>/di/v<protocolVersion>/products/<product>/<port>
```

`NetworkNode.getDICommProtocolVersion()` возвращает `1` в этом APK. URL не содержит явного порта, поэтому эти формы используют порт по умолчанию для схемы, если переданный хост не содержит порт. Устаревшая фабрика выше выбирает HTTP. `qv0.T0`, `D0`, `a0`, `W` и `T` ставят в очередь запросы GET, PUT, POST, DELETE и POST для подписки соответственно.

`uv0.d` открывает соединение через выбранный Android `Network`; при недоступной сети выбрасывается `TransportUnavailableException`. Он задаёт `content-type:
application/json `, ` connection: close `, а также таймауты подключения и чтения по 30 секунд. Перед отправкой ` uv0.e ` кодирует значения-массивы байтов в Base64, сериализует JSON и вызывает ` DISecurity.encryptData ` только тогда, когда ` isHttps == false ` и экземпляр ` DISecurity ` присутствуют (` uv0.m`). Ответы следуют соответствующему условному пути расшифровки. Некорректный или не поддающийся расшифровке ответ возвращается как неудачный запрос, а не воспринимается как действительный статус.

Для HTTP `qv0.p` ставит установку ключа в очередь перед запросами, если у узла нет ключа. `qv0.o` выбирает `ra0` и помещает его в начало очереди запросов:

```text
PUT /di/v1/products/0/security
{"diffie":"<public DH value in hexadecimal>"}

response fields: hellman, key
```

`ByteUtil.generateRandomNum` создаёт закрытый показатель степени с помощью `BigInteger.probablePrime(224, SecureRandom)`. `EncryptionUtil.generateDiffieKey` и `generateSecretKey` используют фиксированный модуль и образующий элемент, которые также присутствуют в [the adapter HTTP client][]. Обмен ключами вычисляет общий секрет DH, приводит его шестнадцатеричное представление к чётной длине, расшифровывает ответ в шестнадцатеричной кодировке `key` через `CryptoInterface.aesDecryptData` и сохраняет полученный ключ в виде шестнадцатеричной строки в верхнем регистре (`DISecurity.extractEncryptionKey`, `qv0$b`). Колбэки ошибок шифрования и расшифровки очищают кэшированный ключ и повторно планируют установку ключа (`qv0$a`, `qv0.s`).

Криптография установленного приложения - `ha`, выбираемая через `vs.<init>`:

- AES/CBC/PKCS7Padding с вектором инициализации (IV) из 16 нулевых байтов.
- Шестнадцатеричный ключ преобразуется через `BigInteger.toByteArray`; при наличии начальный байт знака удаляется, и используются первые 16 байтов результата.
- `ByteUtil.addRandomBytes` добавляет в начало **два случайных байта** перед шифрованием; `removeRandomBytes` удаляет первые два расшифрованных байта.
- `DISecurity.encryptData` кодирует зашифрованные байты в Base64 без переноса строк.

Адаптер в настоящее время использует фиксированный префикс открытого текста `AA`. Приложение использует случайные байты префикса. Оба варианта резервируют два байта перед JSON; одного этого статического сравнения недостаточно, чтобы доказать проблему совместимости с прошивкой или потребовать изменения адаптера. Очищенные эталонные данные устройств позволили бы установить, какой формат кадрирования принимается.

## Подписка: регистрация по HTTP, события по UDP

Этот стек имеет собственный транспорт событий. Он не использует CoAP Observe.

`qv0.T` включает `ey0` (`LocalSubscription`), затем регистрирует подписку через HTTP POST для запрошенного порта. `sg1.a` / `sg1$a` формируют:

```json
{"subscriber":"deadbeef<eight lowercase hex digits>","ttl":300}
```

Подписчик - это не IP-адрес, не URL колбэка и не токен учётной записи. `eo.<clinit>` создаёт синглтон `p9`; его конструктор форматирует один `Random.nextInt()` как `deadbeef%08x`. Значение остаётся тем же, пока существует этот синглтон. Сгенерируйте значение, локальное для клиента; приведённый выше пример - это формат, а не готовый запрос. Точный префикс приложения - `deadbeef`; требования прошивки к префиксу не проверялись.

`qv0.k` возвращает TTL `300` секунд. `DICommPort.subscribe` регистрирует слушатель событий, удаляет любой поставленный в очередь колбэк продления и планирует `cw.run` через 300 000 мс с помощью `Handler.postDelayed`. `cw.run` вызывает `refreshSubscriptionIfNecessary`, который снова вызывает `subscribe`, если подписка всё ещё активна. Колбэк планируется в момент запроса подписки, а не только после успешного HTTP-ответа. В проверенном коде запас по сроку действия не вычитается. `stopResubscribe` удаляет колбэки и очищает состояние подписки. Это описывает планирование в приложении, а не гарантию прошивки в отношении поведения TTL.

`DICommPort.performSubscribe` передает имя порта и идентификатор продукта напрямую; `AirPort` использует `air` и продукт `1`, поэтому его регистрация выполняется через POST `/di/v1/products/1/air`. На ветке HTTP JSON выше шифруется так же, как и другие тела запросов. `qv0.h1` отправляет DELETE на тот же порт с телом, содержащим только `subscriber`; он прекращает прием, когда набор его слушателей пуст. Возвращенная полезная нагрузка регистрации обрабатывается как статус порта классом `DICommPort$4.onSuccess`.

`ey0.enableSubscription -> qo2.g/h -> ro2.run` запускает `DatagramSocket`, привязанный к **локальному UDP-порту 8080** с повторным использованием адреса (`ro2.h`). Константа `4919` в `ro2.run` - это тег Android TrafficStats, а не порт устройства. `ro2.f` принимает данные в буфер размером 1024 байта и разбивает декодированный пакет по символам перевода строки:

1. Разберите первую строку как текст с разделением пробелами; используйте её второй токен в качестве пути.
2. Разбейте этот путь по `/` и объедините компоненты, начиная с индекса 4, в путь порта.
3. Считайте последнюю строку полезной нагрузкой и сохраняйте IP-адрес отправителя датаграммы.
4. `ey0.a` принимает события только с IP-адреса связанного узла, расшифровывает полезную нагрузку через `DISecurity`, затем передает событие порта слушателям.

`DICommPort$1.pathMatchesMyPort` принимает извлеченный путь либо как имя порта (`air`), либо как `<product>/<port>` (`1/air`). Совпадающая ошибка расшифровки запускает повторную загрузку свойств HTTP. Парсер использует только первую и последнюю строки: он не проверяет обязательный токен метода, промежуточные заголовки, длину содержимого или порт отправителя. Он преобразует весь буфер в 1024 байта в строку и обрезает её, вместо того чтобы декодировать только `DatagramPacket.getLength()`.

Поэтому пример синтетического парсера выглядит так:

```text
<method> /di/v1/products/1/air <version>
<optional intermediate lines>
<Base64 AES-CBC payload>
```

Путь выше извлекает `1/air`; `/di/v1/products/air` извлекает `air`. Это примеры парсера, а не перехваченные или проверенные на прошивке пакеты. Образец пакета не был перехвачен. Функция SDK `AirPort.processProperties` принимает JSON-обертку с `port: "air"` и объектом `data`, либо объект без обертки. `FilterPort.processResponse` делает то же самое для `port: "fltsts"`. Варианты JSON-конверта по-прежнему нуждаются в фикстурах до реализации.

## Дополнительная ветка HTTPS в SDK: различение доступности

Общая стратегия для LAN также содержит другой режим безопасности:

- `qv0.o` выбирает `ak0`, когда `NetworkNode.isHttps()` равно true.
- `ak0` выполняет GET для продукта 0 `security` и читает его поле `key`.
- `qv0.n` создает контекст TLS с `xd2` (`SslPinTrustManager`). Он запоминает первый закрепленный сертификат (certificate pin) в узле, принимает последующие совпадения и выбрасывает `PinMismatchException` при несовпадении.
- `uv0.m` пропускает шифрование полезной нагрузки приложения при HTTPS.
- `vb` добавляет `Authorization` из кэшированных учетных данных узла или значения, полученного из challenge. Его 16-байтовый challenge `WWW-Authenticate` объединяется с декодированными client ID и secret: `Base64(clientId || SHA256(challenge || clientId ||
  clientSecret)) `, перед которым стоит схема ` PHILIPS-Condor `, предоставляемая ` mm1`.

Эти методы подтверждают наличие возможности в SDK. Трассированная фабрика приложения `ja.b` вызывает `useLegacyHttp`, поэтому неверно относить эти ветки устаревших моделей к активному использованию HTTPS только на основании того, что эти классы включены в сборку. Схема авторизации и построение хеша являются статическими константами протокола; client ID, client secret, challenge и certificate pin - это значения, которые существуют для каждого узла и формируются во время выполнения. Этот путь не устанавливает никакого универсального значения учетных данных. Автоматическое понижение протокола после неудачного TLS-соединения не продемонстрировано; `useLegacyHttp` - это явное решение фабрики до подключения.

## Устаревший путь настройки Wi-Fi (provisioning)

`oa0.l` создает `NetworkNode`, явно выбирает устаревший HTTP, задает boot ID как `-1`, задает имя/CPP ID и использует буквальный адрес настройки `192.168.1.1`. Это константа протокола/настройки из APK, а не перехваченный адрес частной установки. Через `vs.j().b(node)` он строит стратегию LAN.

`oa0$e` создает `WifiNetworksPort` и `WifiPort`. Конкретные операции:

| Операция                                              | Конечная точка HTTP                   | Декодированный JSON                                                                                              |
| ----------------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `oa0.j -> WifiNetworksPort.reloadProperties`          | GET `/di/v1/products/0/wifi/networks` | Массив `strongestssids`, элементы с полем `SSID` типа строка (с учетом регистра) и полем `RSSI` типа целое число |
| `oa0.k -> WifiPort.reloadProperties`                  | GET `/di/v1/products/0/wifi`          | Свойства Wi-Fi, перечисленные ниже                                                                               |
| `oa0.m -> oa0$e.p2 -> WifiPort.setWifiNetworkDetails` | PUT `/di/v1/products/0/wifi`          | `{"ssid":"<network>","password":"<password>"}`                                                                   |

Имя ответа `strongestssids` проверяется по аннотации `SerializedName` в `WifiNetworksPortProperties.wifiNetworksList`. Пользовательский десериализатор коллекций пропускает null-элементы, пустые SSID, SSID, буквально равные `"null"`, и SSID, начинающиеся с NUL (`WifiNetworkPortResponseDeserializer`). Тип безопасности по RSSI не выводится.

`WifiPortProperties` содержит строковые поля `cppid`, `gateway`, `ipaddress`, `macaddress`, `netmask`, `password`, `protection`, `ssid`, `travelpassword` и `travelssid`, а также допускающее null логическое поле `dhcp`. Аннотаций переименования полей в этом классе нет. Наличие объекта свойства не доказывает, что каждое устройство возвращает все поля или разрешает запись каждого из них.

Отдельная перегрузка SDK с шестью аргументами записывает `ssid`, `password`, `ipaddress`, логическое значение `dhcp`, `netmask` и `gateway`. В трассированном потоке настройки `oa0$e.p2` используется **перегрузка с двумя аргументами**, поэтому передаются только SSID и пароль, а статическая адресация и явный режим защиты не задаются принудительно. Ни один из Wi-Fi портов в своей реализации не поддерживает подписки.

`oa0.r` пересоздает узел при обновлении CPP ID и сохраняет предыдущий ключ шифрования. Поток использует обычный путь установки ключа и шифрования через HTTP, описанный выше; в этом описании не требуется жестко заданный пароль Wi-Fi или учетные данные аккаунта. Полные условия входа в UI и принятие устройством настроенной (provisioned) сети остаются непроверенными.

## Границы и оставшиеся доказательства

Полученные данные добавляют используемое семейство HTTP CDP/CDP2 с обнаружением через SSDP/mDNS, зашифрованным HTTP-управлением и UDP-уведомлениями, а также его устаревший поток настройки. Из них не следует, что для воздухоочистителей включены все входящие в комплект общие порты (BLE, backend, сопряжение HSDP, прошивка, расписание). Устаревший транспорт WebSocket в трассированной цепочке фабрики и стратегий LAN не обнаружен.

Оставшаяся работа для совместимого независимого клиента: очищенные реальные пакеты обнаружения и UDP, схемы воздухоочистителя, фильтра и управления для конкретных моделей, предварительные требования сопряжения, полная маршрутизация UI настройки, а также проверка таймаутов, переподключения и завершения работы на реальном устройстве. Учетные данные аккаунта, действующая конфигурация и сгенерированные дизассемблированные листинги остаются вне закоммиченной документации. [The existing HTTP client][] предоставляет текущую реализацию адаптера; этот документ не меняет поведение во время выполнения.

[the connection inventory]: README.md
[the adapter HTTP client]: ../../lib/httpClient.js
[The existing HTTP client]: ../../lib/httpClient.js