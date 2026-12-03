---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md
title: Локальные подключения для первоначальной настройки
hash: gfR1mRdNAWc3qF7Pwbhp+1TQnVwFMQr3oV0/Me7y3z0=
---
# Локальные подключения при онбординге

Дополнение к [подключениям устройств](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md), использующее те же APK, SHA-256 и границы статического анализа. Дата анализа: 2026-10-26. Имена ниже обозначают классы и методы DEX в этом артефакте. Выполнение приложения, вход в учетную запись, подключение по Bluetooth и сетевой трафик устройства не использовались.

Онбординг реализован **двумя различными способами**: Philips DA IoT использует провизионирование Espressif через BLE или SoftAP; Gaoda использует собственные протоколы BLE и SoftAP. Эти подключения настраивают Wi-Fi и облачную идентификацию. Они не устанавливают взаимозаменяемый протокол опроса и управления состоянием очистителя воздуха в локальной сети.

Точные сообщения сессии Espressif, настройки Wi-Fi и сканирования, порядок шифров и арифметика SRP приведены в [справочнике по протоколу провизионирования](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md).

## Philips DA IoT: фактическая цепочка вызовов

`com.philips.cl.daconnect.DaIotConnect` создает `device_management.DaDeviceClient` с `g`, реализующим `DeviceBleClient`, и `i`, реализующим `DeviceSoftApClient`. Это подтверждение на уровне вызывающего кода, а не просто наличие классов Espressif.

`DaDeviceClient.connectToDevice` выбирает путь в зависимости от `BleOnboardingDevice` или `SoftApOnboardingDevice`; оба клиента используют `ESPProvisionManager`:

| Путь          | Фактическая настройка                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------- |
| BLE, `g.a`    | `createESPDevice(TRANSPORT_BLE, SECURITY_1)`, затем `connectBLEDevice(BluetoothDevice, parcelUuid.toString())` |
| SoftAP, `i.a` | `createESPDevice(TRANSPORT_SOFTAP, SECURITY_1)`, затем `connectWiFiDevice(ssid, "")`                           |

UUID сервиса BLE берется из объекта устройства онбординга. Его не следует заменять UUID Gaoda, приведенными ниже. `BLETransport` сопоставляет имена конечных точек с характеристиками GATT, считывая их дескрипторы; `sendConfigData` ищет запрошенный путь в этом отображении. Оно также содержит явную ветку для характеристики `0000ff52-0000-1000-8000-00805f9b34fb`. Полная карта характеристик для конкретного устройства требует реального обнаружения сервисов.

`SoftAPTransport.<init>` по умолчанию использует `192.168.4.1:80`. `sendPostRequest` формирует `http://<baseUrl>/<endpoint>` и использует `POST`, `Accept: text/plain` и `Content-type: application/x-www-form-urlencoded`, отправляя переданные байты. Это встроенный транспорт HTTP-провизионирования, отдельный от семейства HTTP адаптера `/di/v1/products/...`.

| Конечная точка   | Проверенный вызывающий код и назначение                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `proto-ver`      | `ESPDevice$14.run`, обмен возможностями и версиями; BLE также считывает эту сопоставленную характеристику                      |
| `prov-session`   | `Session.init`, рукопожатие безопасности                                                                                       |
| `prov-scan`      | `ESPDevice.startNetworkScan/getWiFiScanList`, сканирование Wi-Fi                                                               |
| `prov-config`    | `ESPDevice.sendWiFiConfig/applyWiFiConfig/pollForWifiConnectionStatus`, настройка Wi-Fi и состояние                            |
| `da-iot-service` | Philips `TransportLayerImpl.a`, пользовательская информация об устройстве, сообщения авторизации/состояния и провизионирования |

Для SoftAP эти имена формируют пути HTTP, например `/prov-session` и `/da-iot-service`; BLE использует именованные конечные точки GATT вместо URL HTTP.

## Шифрование сессии DA и учетные данные

Явный аргумент конструктора `SECURITY_1` является начальным выбором. `ESPDevice.initSession` считывает объект `prov` из информации о версии: если `sec_ver` существует, `0` выбирает Security0, `1` — Security1, а другие значения выбирают Security2. Без него начальный Security2 переключается на Security1. Поэтому важна фактически объявленная версия безопасности.

| Реализация безопасности | Подтверждения из байт-кода                                                                                                                                                                                                                                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Security0`             | Рукопожатие сессии существует; `encrypt` и `decrypt` возвращают входные байты                                                                                                                                                                                                                                         |
| `Security1`             | Новые 32-байтовые закрытый и открытый ключи через `lw2.b/c`; общий секрет через `lw2.a`, реализующий обрезку скаляра Curve25519 и базовую точку 9; необязательный XOR с SHA-256 непустого доказательства владения; случайное значение устройства как IV; `AES/CTR/NoPadding`; проверка зашифрованного открытого ключа |
| `Security2`             | `getStep0Request/processStep0Response` используют SHA-512 и клиент SRP6; шифр полезной нагрузки — `AES/GCM/NoPadding`; конструктор принимает имя пользователя и доказательство владения/пароль                                                                                                                        |

`ESPDevice` инициализирует доказательство владения пустой строкой. Проверенные методы подключения Philips `g.a` и `i.a` не задают его и имя пользователя. Это не доказывает, что каждое устройство принимает пустое доказательство или что в другом потоке его не передают. Требования прошивки и согласованная версия не проверялись.

Учетные данные Wi-Fi передаются через фактический вызов: `DaDeviceClient.provisionDevice-Rzoe31c` делегирует через соответствующее ESP-устройство в `ESPDevice.provision(ssid, password, ProvisionListener)`. SDK отправляет и применяет настройки Wi-Fi через `prov-config`, используя установленную сессию.

Специфичные для Philips облачные учетные данные используют отдельную пользовательскую конечную точку:

1. `IoTServiceClient.getDeviceProvisionConfiguration-NWPrwBM` запрашивает `GET <platformBase>/provision-configuration/<argument>`.
2. `createTemporaryProvisionClaim-1cvj_tg` запрашивает `POST <platformBase>/provisioning-templates/<template>/provisioning-claim` с пустым телом запроса. Ответ сопоставляется с `TemporaryProvisionClaim`, включая сертификат PEM и пару ключей.
3. `TransportLayerImpl.sendProvisionInput` создает `AWSCredentialsCommand` с PEM-сертификатом, закрытым ключом, именем шаблона провижининга и именем thing. Он оборачивает это в protobuf `Payload`, `PayloadType.REQUEST`, `ProtoVersion.VER_2`, затем отправляет это в `da-iot-service` через `ESPDevice.sendDataToCustomEndPoint`.
4. `IoTServiceClient.createPairingClaim-OWvY0A4` отдельно отправляет `{"claimCertificateId": "<claim certificate ID>"}` на `<platformBase>/user/self/pairing-claim`.

Это учетные данные времени выполнения из ответа бэкенда, а не фиксированные ключи APK. Базовый URL облака берется из `FusionConfiguration`; список методов не предоставляет универсального сервера или не зависящего от аккаунта идентификатора. Перечисленные выше пункты определяют отдельные вызовы, но не доказанный полный временной порядок всех вариантов онбординга приложения.

`TransportLayerImpl.sendOnboardingConfiguration` аналогично отправляет protobuf-сообщение `OnboardingConfigCommand`, содержащее часовые пояса POSIX/IANA, локаль, базовый URL IoT и страну Wi-Fi. `deviceInfo` и `deviceStatus` используют `GetDeviceInfoCommand` и `StatusCheckCommand`.

## Кадрирование для пользовательской конечной точки DA

Описанное ниже кадрирование находится внутри шифрования сессии Espressif, до того как зашифрованные байты попадают в HTTP или GATT. Подтверждение: `extensions.ByteArrayKt.toChunk/toChunks`, `TransportLayerImpl.sendPayloadToDevice/sendData` и мапперы ответов `device_management.mappers.a/i`.

Пусть `P` - сериализованные байты protobuf, а `L = len(P)` и `K` - настроенный размер фрагмента. Первый фрагмент:

```text
FF | (L >> 8) & FF | L & FF | first min(L, K-3) payload bytes
```

Если байты остаются, последующие фрагменты имеют вид:

```text
sequence & FF | next at most K-1 payload bytes
```

Номер последовательности начинается с **0** для первого продолжения и увеличивается на единицу при каждом продолжении. Флага последнего фрагмента нет: завершение определяется 16-битной длиной в порядке big-endian в первом заголовке. Объедините байты полезной нагрузки после трехбайтного первого заголовка и однобайтных заголовков продолжения, пока не будет собрано `L` байт. Это описание обратного преобразования относительно кодировщика передачи в APK; проверки и сборки на стороне устройства в APK нет. Кодировщик сужает длину и номер последовательности до байтов без явной защиты от переполнения, поэтому это не доказывает поддержку свыше 65 535 байт или циклического переполнения номера последовательности.

| Клиент             | К    | Вместимость полезной нагрузки первого фрагмента | Вместимость продолжения | Тайм-аут ответа на фрагмент |
| ------------------ | ---- | ----------------------------------------------- | ----------------------- | --------------------------- |
| BLE, `g.<init>`    | 256  | 253                                             | 255                     | 5 секунд                    |
| SoftAP, `i.<init>` | 1024 | 1021                                            | 1023                    | 10 секунд                   |

`toChunk` отклоняет полезную нагрузку больше `K-3`; используется для запросов информации об устройстве и статуса. `toChunks` используется для конфигурации онбординга и учетных данных AWS. `Single.concat` отправляет фрагменты последовательно, дожидаясь ответа конечной точки на каждый перед продолжением. Редюсер ответов сохраняет последний ответ и счетчик; он **не** объединяет ответы.

Ответы асимметричны: пустые байты вызывают ошибку связи; ровно один байт - это устаревший `TransportLayerResponse`; более длинные ответы разбираются напрямую как protobuf `Payload` без удаления заголовка фрагмента запроса. Поэтому входящий protobuf нельзя слепо собирать по исходящему формату FF/sequence. Маппер APK устанавливает именно такое поведение клиента, а не размер каждого возможного ответа прошивки.

Значения байтов устаревших ответов:

| Hex  | Значение                                                                                           |
| ---- | -------------------------------------------------------------------------------------------------- |
| `00` | NOT\_PROVISIONED                                                                                   |
| `01` | UNKNOWN\_ERROR                                                                                     |
| `02` | INVALID\_CHUNK\_FORMATTING                                                                         |
| `03` | SEQUENCE\_NUMBER\_SKIPPED                                                                          |
| `04` | MEMORY\_ALLOCATION\_ERROR                                                                          |
| `05` | UNAUTHORIZED                                                                                       |
| `06` | WIFI\_API\_FAIL                                                                                    |
| `07` | ONLY\_WIFI\_PROVISIONED                                                                            |
| `08` | ONLY\_CLOUD\_PROVISIONED                                                                           |
| `09` | WIFI\_AND\_CLOUD\_PROVISIONED                                                                      |
| `0A` | CLOUD\_PROVISIONING\_IN\_PROGRESS                                                                  |
| `0B` | ERROR\_DURING\_AWS\_PROVISIONING                                                                   |
| `7F` | UNRECOGNIZED - сентинельное значение enum; другие несопоставленные байты также сопоставляются сюда |

`k0` классифицирует 01-06, 0B и UNRECOGNIZED как ошибки; 05 порождает специфическую ошибку подтверждения владения (proof-of-possession). Эти устаревшие значения отличаются от значений статуса protobuf ниже, особенно значения 7.

## Схема wire-формата protobuf для DA

Восстановленная совместимая по wire-формату схема, а не исходный файл `.proto` издателя. Подтверждением служат сгенерированные классы в `com.philips.cl.daconnect.device`: константы `*_FIELD_NUMBER`, типы полей Java, дескрипторы message-info `dynamicMethod` и константы enum `*_VALUE`. Дескриптор для `DeviceInfoResponse.revision` использует тип 11 (`uint32`), а не знаковый `int32`. Имена и регистр ниже нормализованы для удобства чтения; решающими являются номера полей и типы wire.

```proto
syntax = "proto3";

enum ProtoVersion { VER_0 = 0; VER_1 = 1; VER_2 = 2; }
enum PayloadType { REQUEST = 0; RESPONSE = 1; }
enum PayloadStatus {
  STATUS_OK = 0;
  ERR_UNKNOWN = 1;
  ERR_INVALID_CHUNK_FORMATTING = 2;
  ERR_SEQUENCE_MISSING = 3;
  ERR_MEMORY_FAIL = 4;
  ERR_UNAUTHORIZED = 5;
  ERR_WIFI_API_FAIL = 6;
  ERR_AWS_PROVISIONING = 7;
}
message Payload {
  PayloadType type = 1;
  ProtoVersion proto_ver = 2;
  PayloadStatus status = 3;
  oneof payload {
    AWSCredentialsCommand credentials_command = 10;
    StatusCheckCommand status_check_command = 11;
    OnboardingConfigCommand onboarding_config_command = 12;
    GetDeviceInfoCommand get_device_info_command = 13;
    StatusResponse status_response = 61;
    DeviceInfoResponse device_info_response = 62;
  }
}
message AWSCredentialsCommand {
  string cert = 1;
  string priv_key = 2;
  string thing_name = 3;
  string template_name = 4;
}
message StatusCheckCommand {}
message GetDeviceInfoCommand {}
message OnboardingConfigCommand {
  message Timezones { string posix = 1; string iana = 2; }
  string locale = 1;
  Timezones timezones = 2;
  string iot_base_url = 3;
  string wifi_country_code = 4;
}
message StatusResponse {
  bool wifi_provisioned = 1;
  bool wifi_connected = 2;
  bool aws_provisioned = 3;
  bool aws_provisioning_in_progress = 4;
}
message DeviceInfoResponse {
  optional string thing_name = 1;
  string mac_address = 2;
  string host_firmware_version = 3;
  string ncp_firmware_version = 4;
  string ctn = 5;
  string brand = 6;
  uint32 revision = 7;
}
```

Enum и булевы значения используют тип wire protobuf 0 (varint); строки и вложенные сообщения - тип 2 (length-delimited). `UNRECOGNIZED` - это сгенерированное сентинельное значение Java enum, а не дополнительное обычное значение протокола. `TransportLayerImpl$j` принимает ответы protobuf только с `VER_2`, затем проверяет `PayloadStatus`; однобайтный устаревший ответ имеет собственный маппер.

Синтетический запрос статуса, с опущенными значениями по умолчанию REQUEST/status:

```text
protobuf:    10 02 5A 00       # proto_ver=2, empty field 11 command
first chunk: FF 00 04 10 02 5A 00
```

Соответствующая пустая команда device-info использует `6A 00` (поле 13). Эти примеры описывают байты до шифрования сессии. Это тестовые данные, выведенные из исходного кода, а не перехваченные сообщения устройства.

## Gaoda SoftAP: другой протокол сокетов

Вызывающий код приложения `iq1.E0/Y` вызывает `SoftAP_NetWorkConfigManager.startCheckSoftApVersion`; `iq1.g` вызывает `startSoftAp`, а `iq1.r` запрашивает список Wi-Fi. Таким образом, этот менеджер вызывается кодом приложения.

`startCheckSoftApVersion` выделяет особый случай для точного SSID `PHILIPS Setup` и направляет его на `10.0.0.1`. Его рабочий поток `SoftAP_NetWorkConfigManager$a.run` открывает TCP-сокет на порту **30123** с восьмисекундным таймаутом подключения. Это не `192.168.4.1:80` HTTP-транспорт Espressif.

`startSoftAp` собирает Wi-Fi `ssid` и `password`, а также `ExtraData`, содержащий имя устройства, поля регистрации и push-уведомлений, идентификатор приложения, секрет и ID пользователя. Используется конверт `type: "config"`, `option`, `data`. `sendGetWifiListOrder` формирует запрос `type: "ssid"` с полями RSSI и `meta`; разбор ответа также обрабатывает `bind_token`.

Ветка шифрованной конфигурации описана явно:

1. `sendWifiInfoWithEncrypt` создает `TSLKeyPairGenerator`, генерирует пару ключей и отправляет `{"type":"config_encrypt","random2":...,"pk":...}`.
2. Вспомогательная функция обратного вызова `SoftAP_NetWorkConfigManager.b` требует ответа `prekey`, декодирует его из hex и расшифровывает с помощью `decryptDataInternal`.
3. Она разбирает расшифрованное целое число, записанное в обратном порядке байтов hex, добавляет идентификатор устройства `random1` и клиентское случайное число `random2` и вызывает `getSHA256(sum)`.
4. Она шифрует JSON конфигурации с помощью `AESUtil.encryptFog`, используя полученный hex-ключ, а затем отправляет hex-шифротекст как `data` в конверте `type: "config"` с `option`.

`encryptFog` использует `AES/CBC/NoPadding`, преобразует hex-ключ в байты, применяет 16-байтовый нулевой IV и дополняет открытый текст нулями до границы 16 байт. PKCS#7 не используется. `TSLKeyPairGenerator` генерирует RSA-1024 и экспортирует DER-кодировку открытого ключа Java в Android Base64 DEFAULT между `-----BEGIN PUBLIC KEY-----` и `-----END PUBLIC KEY-----` (SubjectPublicKeyInfo PEM). Расшифровка на стороне `prekey` выполняется с помощью `RSA/ECB/PKCS1Padding`. `getSHA256(int)` хеширует четырехбайтовое целое число в порядке little-endian, а не его десятичную текстовую запись, и возвращает строчную hex-строку из 64 символов. Таким образом, производный AES-ключ имеет длину 32 байта (AES-256). Клиентское случайное число равно `Random.nextInt(8999) + 1000` (от 1000 до 9998).

`SoftAP_NetWorkConfigManager.t` записывает сырые байты JSON напрямую в выходной поток TCP и вызывает flush; никакого префикса длины, перевода строки или HTTP-обертки не добавляется. Его цикл приема читает данные в буфер на 10 000 байт и возвращает одно чтение, декодированное как UTF-8, если повторное кодирование дает то же количество байт. Частичные чтения заменяются, а не накапливаются. Начальный считыватель информации об устройстве `s` имеет ту же слабость при определении границ сообщения. Следовательно, в APK не определена надежная сборка потока TCP: новой реализации нужен инкрементальный разбор JSON, а также трассировки с устройства, чтобы установить, возникают ли несколько сообщений, встроенные признаки конца сообщения или более крупные ответы.

## Gaoda BLE: ключ, выданный бэкендом, затем зашифрованный JSON

Объекты `PhilipsPairingCommunicationFragment.I0`, `iq1.x0` и `PhilipsPairingWifiListFragment` ссылаются на объекты обнаруженных устройств Gaoda. `af.o` создает `gz0` (реализацию `IViewMode`, используемую для его BLE-подключений). Это подтверждает реальную интеграцию с уровнем locklib.

`BleLockCharacteristics.<clinit>` определяет:

| Роль            | UUID                                   |
| --------------- | -------------------------------------- |
| Услуга          | `00000922-0000-1000-8000-00805f9b34fb` |
| Командование    | `0000fed5-0000-1000-8000-00805f9b34fb` |
| Уведомление     | `0000fed6-0000-1000-8000-00805f9b34fb` |
| Запись в журнал | `0000fff1-0000-1000-8000-00805f9b34fb` |
| Чтение журнала  | `0000fff2-0000-1000-8000-00805f9b34fb` |

`af.l` извлекает идентификатор модели, MAC-адрес и случайное значение устройства из его записи обнаружения, затем вызывает `HttpRequestManager.postDeviceVerifyUrl` с шифровым значением устройства. Этот метод отправляет POST-запрос с JSON-полями `modelid`, `mac`, `random`, `cipher` на настроенный URL проверки устройства. `af$e.onSuccess` разбирает `DeviceBleKeyBean.data.ble_key` и сохраняет его в `af.d`. Это ключ, выданный бэкендом, а не константа CoAP `JiangPan`.

Когда установлен бит опции обнаружения `0x20`, этот обратный вызов отправляет:

```json
{"type":"ssid","rssi":-75,"meta":{"message":"scan ssid","code":200}}
```

`af.v` шифрует этот JSON с помощью `AESUtil.encryptFog(ble_key, jsonBytes)` и передает его в `IViewMode.writejson`. `af.x` применяет то же шифрование к JSON для настройки Wi-Fi. Обработчик приема `ye.i` различает ответы `cipher`, `ssid` и `config` и сообщает о результатах настройки Wi-Fi и сопряжения.

Кадрирование Gaoda BLE реализовано в `mi.a`, которое вызывается из `ye.k/h` с емкостью полезной нагрузки **200**. Оно отделено от кадрирования DA с FF и длиной:

| Первый байт | Значение               | Последующие байты                  |
| ----------- | ---------------------- | ---------------------------------- |
| `02`        | Полный одиночный пакет | До 200 байт полезной нагрузки      |
| `42`        | Первый фрагмент        | 200 байт полезной нагрузки         |
| `82`        | Промежуточный фрагмент | 200 байт полезной нагрузки         |
| `C2`        | Последний фрагмент     | Оставшиеся байты полезной нагрузки |

Для длины полезной нагрузки больше 200 `mi.a` выдаёт
`floor(length / 200) + 1` фрагментов. Точно кратная длина поэтому заканчивается пустым фрагментом `C2`; не опускайте его молча при воспроизведении этого кодировщика. Например, 400 байт дают `42 + 200`, `82 + 200`, затем только `C2`. Порядковых номеров и байтов общей длины нет.
`ye.b` удаляет первый байт, сбрасывает свой буфер при `42`, добавляет данные при
`82`, добавляет данные и разбирает их при `C2`, и разбирает `02` напрямую. Неизвестные заголовки игнорируются. Этот парсер не проверяет порядок фрагментов.

`ye.i` декодирует полученные байты напрямую как UTF-8 JSON; этот путь приёма не вызывает расшифровку AES. Запросы, зашифрованные `af.v/x`, поэтому не являются доказательством того, что все ответы зашифрованы. Фактический парсер ответов принимает `cipher`, `ssid` и `config`, а также диагностические формы `msgtype`/message. Точное разрешение URL для верификации и полная последовательность авторизации остаются открытыми; поведение устройства при некорректных, переупорядоченных или отсутствующих фрагментах не тестировалось.

Callback для CLI/журнала `gz0.c` использует фиксированный диагностический ключ AES `1551F7B9A135714B737A588726442228`. `AESUtil.encryptFog` декодирует эти 32 символа из шестнадцатеричного представления в 16 байт ключа (AES-128); IV состоит из 16 нулевых байт. Для входящего 17-байтного пакета CLI, первый байт которого равен `0x02`, этот callback удаляет первый байт, шифрует оставшиеся 16 байт и передаёт результат в `gz0.writeCli`. Это общая константа протокола APK, а не учётные данные аккаунта или сессии. Продемонстрированная область её применения - диагностическое рукопожатие CLI/журнала; она не подтверждает ключ provisioning или обычный управляющий ключ очистителя воздуха.

## Граница: локальное управление DA не установлено

SDK DA содержит `LocalControllableDevice.getLocalControlInfo` и класс данных `LocalControlInfo`, содержащий MAC-адрес и ID устройства. `Device.getLocalControlInfo` создаёт этот объект. Это метаданные, а не доказательство открытого порта LAN, обмена ключами или работающего клиента управления. Вызов `LocalControllableDevice.getLocalControlInfo` не найден ни в одном из трёх файлов DEX в ходе этого прохода.

Подтверждённые локальные подключения DA, описанные выше, выполняют онбординг, получение информации и операции со статусом provisioning. Они не устанавливают обычное управление вентилятором и питанием после онбординга по BLE, SoftAP или LAN. Удалённый путь MQTT приложения описан отдельно в разделе [подключения устройств](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md).

Перед реализацией получите санитизированные трассировки с оборудования для выбранного семейства, версии безопасности, записей обнаружения, согласования сессии и одного полного обмена provisioning. Правило выбора по моделям, срок жизни и ротация сертификатов, поведение авторизации аккаунта, поддержка прошивки и долгосрочная работа подключения пока не проверены.