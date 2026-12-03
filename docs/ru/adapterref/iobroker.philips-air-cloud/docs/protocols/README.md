---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md
title: Подключения устройств Philips
hash: PzKdmR5Gq/xI/MraT75MX3ldTTQbl3TB2qCyscIQVWQ=
---
# Подключения устройств Philips
Заметки по реверс-инжинирингу для определения семейств соединений перед добавлением устройств в этот адаптер. Это наблюдения в ходе реализации, а не официальная спецификация протокола Philips.

Дата анализа: 2026-10-26. Приведённая ниже инвентаризация описывает статический анализ приложения. Последующие авторизованные тесты подтвердили вход в учётную запись, обнаружение и получение статуса MQTT только для чтения для AC0651; см. [Настройка облака и ограничения](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Физические команды по-прежнему не проверены. Наличие пути выполнения в коде приложения не подтверждает совместимость с прошивкой.

## Источники и доказательства
Предоставленный APK-файл Android был проанализирован статически с помощью Androguard 4.1.4. Названия классов и методов ниже относятся именно к этому артефакту; обфусцированные имена могут измениться в других релизах.

| Свойство | Значение |
| --- | --- |
| Указанное имя файла | `com.philips.ph.homecare_3.19.0-112_minAPI29(nodpi).apk` |
| SHA-256 | `1c79f75b7562eaa122abfadc44c41cad1462015ca21c3ec4f817e28e9105278c` |
| Байткод | `classes.dex`, `classes2.dex`, `classes3.dex` |
| Байткод | `classes.dex`, `classes2.dex`, `classes3.dex` |
| Метод | Проверка строк DEX с последующим дизассемблированием метода |

Версия в имени файла является указанной меткой. Личность издателя APK и подлинность подписи не проверялись. Код APK не запускался.

Другие источники:

- Текущий адаптер [CoAP transport][], [HTTP transport][] и [HTTP client][].
- Текущее [сопоставление моделей][] и [выбор протокола][].
- [AC0651 issue #237][] и комментарии сопровождающего от июня 2026 года.

## Подробные ссылки и охват
- [Устаревший CDP/CDP2](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md): обнаружение через SSDP/mDNS, HTTP/DH,

UDP-уведомления, настройка Wi-Fi и отдельная ветка SDK HTTPS/PIN.

- [Gaoda / MXCHIP](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md): MQTT, информация о брокере,

Одновременное подключение по LAN/облаку и предпочтение транспорта.

- [DA IoT cloud](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md): маршрутизация по моделям, входные данные окружения,

Home.ID/PKCE, получение токена/подписи, топики MQTT и чтение shadow через REST.

- [Аутентификация учетной записи](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md): расшифрованные client ID, PKCE,

разбор ответа с токенами, зашифрованное хранилище приложения и подключение refresh/provider.

- [DA REST APIs](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md): список устройств/идентификация, дома,

операции сопряжения, общего доступа, расписаний и миграции.

- [схема AC0651](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md): точные порты, команды, ключи датчиков,

фильтрация записей totals/reset и границ унаследованных полей.

- [Общие облачные профили](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md): очиститель, полученный из приложения

семейства, переопределения режимов и ограничения обнаружения возможностей.

- [Форматы передачи данных provisioning](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md): Espressif

схемы protobuf для сессий, конфигурации и сканирования, а также рукопожатия безопасности.

- [Локальная настройка](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md): DA Espressif BLE/SoftAP,

безопасность сессии с выбранными возможностями, provisioning сертификатов, Gaoda TCP/SoftAP, ключи BLE и отдельный диагностический ключ.

Инвентаризация классов охватывала все три файла DEX. Релевантные точки обнаружения, управления, provisioning и входа в аккаунт были прослежены до вызывающих мест; подробные ссылки позволяют отличить реальное подключение в приложении от веток, существующих только в библиотеке.
Это инвентаризация обнаруженных семейств подключений, а не доказательство того, что все сетевые вызовы, варианты прошивки или полная схема передачи данных восстановлены.
Погода, аналитика, реклама, загрузка контента и общие сетевые средства Android и библиотек находятся за пределами области подключения устройств.

## Семейства подключений
| Семейство | Основание | Статус/управление | Поддержка адаптеров |
| --- | --- | --- | --- |
| Legacy CDP/CDP2 HTTP | SSDP/mDNS, обмен ключами Диффи-Хеллмана | AES-CBC HTTP; приложение также поддерживает подписки на статус по UDP | HTTP реализован; путь подписки по UDP отсутствует |
| Обычная ветка приложения CoAP | Синхронизация в проверенной ветке отсутствует | CoAP observe и POST | Не выбрано текущим адаптером |
| Зашифрованный CoAP, устаревший секрет | `/sys/dev/sync` | CoAP, AES-CBC и дайджест кадра SHA-256 | Реализовано |
| Зашифрованный CoAP, согласованный секрет | Обмен по RSA в `/sys/dev/info/tls`, затем синхронизация | CoAP, AES-GCM и дайджест кадра SHA-256 | Не реализовано |
| Облачный путь Gaoda | Информация о брокере, предоставляемая сервером | MQTT shadow и уведомления AI, комбинированный выбор LAN/облако | Не реализовано |
| Удалённый путь Philips DA IoT | Токен, подпись, настроенный URL WebSocket | Операции MQTT shadow/port и чтение shadow через REST | Облачный транспорт реализован; приёмочные испытания в реальных условиях ожидают выполнения |
| DA IoT onboarding | BLE или SoftAP, согласование сессии Espressif | Настройка Wi-Fi и provisioning сертификатов protobuf | Не реализовано |
| Ветка HTTPS/PIN устаревшего SDK | Авторизация через сопряжение/PIN | HTTPS с авторизацией `PHILIPS-Condor`; фабрика приложений устаревшего SDK явно выбирает HTTP | Не реализовано |
| Устаревшая ветка SDK HTTPS/PIN | Авторизация сопряжения/PIN | HTTPS с авторизацией `PHILIPS-Condor`; фабрика устаревшего приложения явно выбирает HTTP | Не реализовано |

Путь подключения приложения Gaoda запускает LAN и облако одновременно и отдает предпочтение первому подключенному транспорту, при этом LAN идет первым. Подробнее см. в детальном справочнике по маршрутизации. Это не означает, что такой путь назначен каждой модели. Аналогично, название `isTls` в приложении не доказывает, что его пакеты CoAP используют TLS или DTLS: в проверенной ветке формируются URL-адреса `coap://` на порту 5683, и выполняется обмен ключами на уровне приложения.

## Локальное обнаружение и выбор подключения
Доказательства в `classes.dex`:

- `com.gaoda.sdk.coap.SearchLanDeviceList.searchLanDeviceList`.
- `SearchLanDeviceList$b.run`, `SearchLanDeviceList$c.receiveResponse`.
- `com.gaoda.sdk.coap.FogCoap.<init>`.
- `com.gaoda.util.OptionUtil.isTls`.

Воркер discovery всегда запрашивает:

```text
GET coap://224.0.1.187:5683/sys/dev/info/encryption
```

Когда его логический аргумент равен true, он также запрашивает:

```text
GET coap://224.0.1.187:5683/sys/dev/info
```

`coapGetRequest` использует случайное значение Accept из `nextInt(65535)`.
Перехватчик ответа получает исходный IP-адрес и разбирает `FoundDeviceInfoBean`, включая `option` и `didt`.

Для `option == "3"` или флага TLS приложения discovery расшифровывает `didt` с помощью AES-CBC. Входная строка для MD5 объединяет секрет discovery из SDK и локальный IP-адрес телефона. Шестнадцатеричный дайджест делится на две текстовые половины: ключ и IV. Поэтому нельзя считать, что ответ discovery является простым описанием модели или что его можно расшифровать с помощью адреса другого хоста.

`FogCoap` выбирает движок на основе десятичной `option` строки:

```text
if option is present:
    flags = parseInt(option)
    if ((flags >>> 6) & 1) == 1:
        v80(option, deviceId, host)    # negotiated-secret branch
    else if (flags & 0x07) != 0:
        v80(deviceId, host)            # encrypted branch
    else:
        jf1(deviceId, host)            # plain branch
```

В проверяемом конструкторе пустой `option` оставляет движок не установленным. Это описание приложения, а не рекомендуемый резервный вариант для адаптера. Не выбирайте шифрование только по маркетинговому номеру модели.

## Зашифрованный CoAP с устаревшим секретом
Подтверждения для адаптера: `sync`, `_subscribe`, `encryptPayload`, `decryptPayload` и `control` в [CoAP transport][]. Подтверждения для приложения: `v80.e0`, `v80.a0`, `v80$a.run` и `v80$c.onLoad` в `classes.dex`.

```text
Client                         Device, UDP 5683
POST /sys/dev/sync   ---------> 8 ASCII hexadecimal counter characters
                     <--------- counter returned by device
GET /sys/dev/status  ---------> Observe registration
                     <--------- encrypted status notifications
POST /sys/dev/control --------> encrypted desired state
```

Адаптер и проверяемый APK используют фиксированный устаревший секрет протокола, приведенный ниже. Это общие константы протокола, а не учетные данные пользователя.

| Имя | Точное значение | Подтверждение |
| --- | --- | --- |
| Адаптер `SECRET_KEY` | `JiangPan` | `lib/coap.js`, используется `encryptPayload` и `decryptPayload` |
| APK `CoapConstants.FOUND_DEVICE_SECRET` | `JiangPan` | `SearchLanDeviceList.searchLanDeviceList` присваивает литерал; конструкторы `v80` используют его как начальный секрет |

Оба имени относятся к одному и тому же чувствительному к регистру восьмибайтовому значению в кодировке UTF-8/ASCII:

```text
Text: JiangPan
Hex:  4A 69 61 6E 67 50 61 6E
```

Discovery выводит материал ключа AES-CBC из `JiangPan` и текстового представления локального IP-адреса телефона. Устаревшие зашифрованные команды выводят свой ключ из `JiangPan` и текстового значения счетчика, как описано ниже. Эта строка сама по себе не является итоговым 16-байтовым ключом AES. Данный анализ не выявил никакого дополнительного фиксированного секрета для облачного пути AC0651. Отдельный диагностический ключ AES Gaoda - `1551F7B9A135714B737A588726442228` (32 шестнадцатеричных символа, декодируемых в 16 байт ключа AES). Его рукопожатие `gz0.c` через CLI/лог и формирование кадров с нулевым IV описаны в [Онбординг](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md#gaoda-ble-backend-issued-key-then-encrypted-json); это не ключ управления очистителем. Дополнительные общие идентификаторы приложения и секреты подписи перечислены точно в [Настройка Gaoda](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md#fixed-app-ids-and-signing-secrets), а фиксированные ключи декодирования строк и хранилища APK - в [аутентификация](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md). Эти константы имеют разную область применения; токены аккаунта и ключи сессий устройства остаются материалом времени выполнения.

Кадр адаптера представлен в шестнадцатеричном ASCII:

| Позиция | Содержание |
| --- | --- |
| Первые 8 символов | Счетчик, шестнадцатеричное в верхнем регистре |
| Середина | Шифртекст AES-CBC, шестнадцатеричный в верхнем регистре |
| Последние 64 символа | SHA-256 шестнадцатеричный дайджест текста счетчика плюс шифротекста |

Деривация ключа в адаптере:

```text
digest = UPPERCASE_HEX(MD5(UTF8(legacySecret + counterText)))
key    = UTF8(digest[0:16])
iv     = UTF8(digest[16:32])
```

Ключ и IV - это байты шестнадцатеричного текста, а не половины дайджеста, полученные после декодирования из hex.
AES-128-CBC использует дополнение (padding). Внешний SHA-256 - это бесключевой дайджест, несмотря на метку `hmacSha256` в логе приложения; его не следует реализовывать как HMAC.

Адаптер увеличивает счетчик команд как беззнаковое 32-битное значение. Проверяемое приложение же сбрасывает свой счетчик команд с 2,000,000,000 до 1. Сохраняйте это различие при создании фикстур для проверки совместимости.

JSON статуса обрабатывается в `state.reported`. Адаптер отправляет управляющий JSON в `state.desired`, включая `CommandType: "app"`, `DeviceId` и `EnduserId`. Идентификаторы обнаружения и поля команд не должны путаться с зависимым от модели сопоставлением D-кодов.

## CoAP с согласованием RSA и AES-GCM
Эта ветка существует в APK и отсутствует в текущем адаптере. Этим анализом она не была назначена AC0651.

Доказательства в `classes.dex`:

- `v80.c`: необязательный обмен перед вызовом `e0` для синхронизации.
- `v80.d`: обработка ответа и получение секрета сессии.
- `com.gaoda.util.TSLKeyPairGenerator`: операции RSA и SHA-256.
- `v80$a.run`: шифрование команд и формирование кадров.
- `com.gaoda.util.AESCBCUtil.encryptNew` / `decryptNew`: AES-GCM.

Когда установлен бит 6 опции и пара ключей отсутствует, приложение:

1. Генерирует пару ключей RSA-1024.
2. Экспортирует свой открытый ключ в формате PEM `PUBLIC KEY`.
3. Выбирает `random2 = Random.nextInt(8999) + 1000`.
4. Отправляет этот JSON с CoAP Content-Format 50:

```text
POST coap://<device>:5683/sys/dev/info/tls
{"type":"config_encrypt","random2":<integer>,"pk":<PEM public key>}
```

5. Считывает `prekey` и `random1` из JSON-ответа.
6. Декодирует `prekey` из hex, расшифровывает его с помощью `RSA/ECB/PKCS1Padding`, переворачивает

преобразует его байты в шестнадцатеричную текстовую строку и разбирает эту строку как целое число Java.

7. Складывает это целое число, `random1` и `random2`, используя целочисленную арифметику Java.
8. Хеширует сумму, закодированную в виде четырёх байтов в порядке little-endian, с помощью SHA-256.
9. Использует первые 16 шестнадцатеричных символов, приведённых к верхнему регистру, в качестве сессии

секрет, при условии что предыдущий секрет по-прежнему равен значению по умолчанию для discovery.

10. Переходит к обычному обмену `/sys/dev/sync` и наблюдению за статусом.

Приложение может продолжить синхронизацию, когда callback-функция обмена не получает ответа. Этот резервный вариант не является доказательством того, что устройство примет устаревшее шифрование.

Для согласованного секрета изменяется вывод командного ключа:

```text
digest = UPPERCASE_HEX(MD5(HEX_DECODE(sessionSecret) + UTF8(counterText)))
key    = UTF8(digest[0:16])
ivText = digest[16:32]
nonce  = UTF8(ivText[0:12])
```

`encryptNew` использует AES-GCM с 128-битным тегом аутентификации и байты ключа в качестве дополнительных аутентифицированных данных (AAD). Шестнадцатеричный вывод шифра сохраняет внешний кадр counter/ciphertext/SHA-256. Усечение `ivText` и AAD являются важными деталями совместимости; простой замены CBC на GCM недостаточно.

Длина открытого текста RSA, диапазон целых чисел, формирование ответа и случаи сбоев по-прежнему требуют тестовых фикстур для устройств. Не переносите устаревшие криптографические решения в несвязанные новые протоколы: эти детали описывают совместимость с существующими приложениями.

## Ветка Plain CoAP
`jf1$b.run` напрямую наблюдает за `coap://<device>:5683/sys/dev/status`. `jf1$a.run` отправляет `ControlUtils.getContent(...)` на `coap://<device>:5683/sys/dev/control` без последовательности шифрования `v80`. `ControlUtils.getContent` оборачивает переданный управляющий JSON в `state.desired`.

Ни одна модель не была проверена на этой ветке на реальном оборудовании в рамках данного анализа.
Адаптер в настоящее время всегда запускает CoAP с шифрованной синхронизацией, поэтому эту ветку нельзя включить, выбрав `Generic`.

## Путь к пульту Philips DA IoT и AC0651
У AC0651 есть прямая ветка модели в `classes2.dex`:

```text
mj1.p(oj0): "AC0651" -> new uj1(..., IoTConnect, ...)
uj1 extends ri1 extends qi1 extends aj1
aj1 constructor -> IoTConnect.getRemoteClient()
                -> DaIoTRemoteControlClient
```

Общая базовая часть вызывает операции удаленного клиента, включая `getPort`, `observePort`, `observeDeviceState` и `setPort`. AC0650 выбирает другой конкретный класс, `tj1`; похожие номера моделей не являются взаимозаменяемыми доказательствами.

Конкретная настройка SDK продолжается следующим образом:

```text
IoTConnect.Companion.invoke -> DaIotConnect
DaIotConnect.getRemoteClient -> DaRemoteControlClient
DaRemoteControlClient       -> DaMqttClient / DaMqttClientImpl
DaMqttClientImpl            -> Paho MQTT over WebSocket
```

`DaIotConnect.f` создает удаленного клиента с MQTT- и HTTP-клиентами.
`DaRemoteControlClient` делегирует наблюдение за устройствами и команды управления MQTT-клиенту. Для настройки подключения используется:

| Источник | Значение или операция |
| --- | --- |
| `MqttConnectionInfoProvider$fetch$2` | Получает подпись с помощью HTTP `GET user/self/signature` по настроенному базовому URL платформы или повторно использует подпись для токена |
| `DaMqttClientImpl.createMqttConnectOptions` | Задаёт пользовательские заголовки WebSocket и фактический URI сервера |
| `TopicPublish` | Определяет суффиксы `/shadow/get` и `/shadow/update` |
| `TopicPublish` | Определяет суффиксы `/shadow/get` и `/shadow/update` |

Пользовательские заголовки WebSocket:

```text
x-amz-customauthorizer-name: CustomAuthorizer
x-amz-customauthorizer-signature: <signature>
token-header: Bearer <access token>
tenant: <configured tenant>
content-type: application/json
```

Проверенные параметры подключения задают таймаут подключения 10 секунд, keepalive 30 секунд, включенный clean session и отключенное автоматическое переподключение Paho. Последняя настройка не доказывает, что вышележащие слои SDK никогда не выполняют переподключение.

Сервер берется из конфигурации во время выполнения, а не из фиксированного локального IP-адреса устройства.
Значение конструктора `wss://localhost.com` в APK является заглушкой; параметры подключения заменяют URI сервера. Это не пригодный для использования адрес брокера.
Построение топиков, точки входа для аккаунта и PKCE, формы обновления и поля конфигурации, построение URI, сопоставление ответов и повторные попытки описаны в [DA IoT cloud](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md). Жизненный цикл токенов и форматы команд AC0651 описаны в связанных справочниках по аутентификации и моделям. Поведение прошивки и сервера не проверялось.

Это более весомое свидетельство, чем допущение, что каждый новый очиститель использует локальное CoAP-рукопожатие адаптера. Оно подтверждает наличие пути удалённого управления AC0651 через приложение, но не доказывает, что в его прошивке нет дополнительного локального интерфейса.

Предоставленный журнал адаптера 2.2.0 завершается с ошибкой во время `POST /sys/dev/sync`, до декодирования статуса или элементов управления моделью. Ни добавление нового соответствия D-кода, ни выбор `Generic` не устраняют отсутствующий ответ. Доступность сети и поведение прошивки остаются отдельными, не проверенными вопросами.

## Справочник по зашифрованному HTTP
Существующий [HTTP-клиент][] описывает ещё одно отдельное локальное семейство:

1. `PUT /di/v1/products/0/security` с `{"diffie":<публичный ключ в hex>}`.
2. Разберите `hellman` и зашифрованный `key` из ответа.
3. Вычислите секрет Диффи-Хеллмана, используя фиксированные параметры источника.
4. Используйте его первые 16 байт для AES-CBC-расшифровки возвращённого ключа с нулевым вектором инициализации (IV).
5. Сохраните первые 16 расшифрованных байтов в качестве сеансового ключа.
6. Чтение статуса и метаданных через GET, запись элементов управления климатом через PUT.

| Эндпоинт | Назначение |
| --- | --- |
| `/di/v1/products/1/air` | Статус и управление |
| `/di/v1/products/1/fltsts` | Статус фильтра |
| `/di/v1/products/0/wifi` | Информация о Wi-Fi |
| `/di/v1/products/0/wifi` | Информация о Wi-Fi |

Полезные нагрузки используют AES-128-CBC, нулевой IV, ручное дополнение PKCS#7, префикс открытого текста `AA` и кодирование Base64 при передаче. Транспорт использует минимальный набор HTTP-заголовков, описанных в исходном коде, поскольку встроенные серверы могут отклонять заголовки других клиентов. Этот абзац описывает адаптер: криптографическая реализация `ha` в APK вместо этого добавляет два случайных байта. Кроме того, приложение регистрирует HTTP-подписки и получает зашифрованные UDP-уведомления на локальном порту 8080. Обнаружение, конечные точки подписок и явный выбор HTTP в приложении описаны в [устаревшие подключения](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md).
Совместимость с HTTP не подразумевается тайм-аутом CoAP.

## Подтверждения, необходимые для другого устройства
Для каждого дополнительного устройства запишите точный суффикс модели, версию прошивки, ответ при обнаружении и ветку модели приложения. Классифицируйте подключение до сопоставления значений.

| Наблюдение | Следующий ответственный уровень |
| --- | --- |
| Работа с устаревшей синхронизацией и декодированием статуса | Сопоставление общей модели; элементы управления проверьте отдельно |
| Discovery объявляет ветку negotiated-secret | Сначала проверьте обмен RSA и фикстуры GCM |
| Приложение выбирает обычный CoAP | Проверьте обычный формат кадров observe/control перед изменением транспорта |
| Приложение выбирает удалённый клиент DA IoT | Используйте облачный справочник; проверьте жизненный цикл учётной записи и схему портов для конкретной модели |
| Нет ответа от устройства | Сначала проверьте доступность и фактическое поведение конечной точки |

Для проверенного соединения сохраняйте очищенные фикстуры запросов и ответов, которые покрывают рукопожатие, одно обновление статуса, одну безопасную управляющую команду и её подтверждённое состояние.
Добавьте случаи с некорректным payload, неверным digest/tag, тайм-аутом, переподключением и завершением работы. Значения read/write специфичны для модели, их описание приведено в [model mapping][].

Текущие проверки находятся в `test/testCoap.js`, `test/testHttpClient.js`, `test/testHttp.js` и `test/testMapping.js`. Синтетические тесты подтверждают поведение парсера и транспорта, но успешное взаимодействие и совместимость с прошивкой требуют отдельных подтверждений на реальном устройстве.

Приватные захваты трафика, APK-файлы, учетные данные аккаунтов, секреты сессий и идентифицирующие полезные нагрузки устройств остаются локально. Инструменты анализа и дизассемблированные файлы в `tmp/` являются рабочими артефактами, а не зависимостями времени выполнения адаптера.

[CoAP transport]: ../../lib/coap.js

[HTTP transport]: ../../lib/http.js

[HTTP client]: ../../lib/httpClient.js

[model mapping]: ../../lib/mapping.js

[protocol selection]: ../../main.js

[AC0651 issue #237]: https://github.com/iobroker-community-adapters/ioBroker.philips-air/issues/237