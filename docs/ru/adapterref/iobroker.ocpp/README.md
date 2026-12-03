---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.ocpp.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.ocpp.svg
BADGE-Number of Installations: https://iobroker.live/badges/ocpp-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/ocpp-stable.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/ocpp/svg-badge.svg
BADGE-NPM: https://nodei.co/npm/iobroker.ocpp.png?downloads=true
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.ocpp/workflows/Test%20and%20Release/badge.svg
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ocpp/README.md
title: ioBroker.ocpp
hash: v7i7fquVEdihGzCuyqRrJaZvPZ4U+5Ndgj/EYijoS8Q=
---
![Логотип](../../../en/admin/ocpp.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.ocpp.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.ocpp.svg)
![Количество установок](https://iobroker.live/badges/ocpp-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/ocpp-stable.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/ocpp/svg-badge.svg)
![NPM](https://nodei.co/npm/iobroker.ocpp.png?downloads=true)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.ocpp/workflows/Test%20and%20Release/badge.svg)

# ioBroker.ocpp

## Отказ от ответственности

Разработчики этого адаптера никоим образом не поддерживаются Open Charge Alliance и не связаны с ней, а также с её дочерними компаниями, логотипами или торговыми марками.

## OCPP-адаптер для ioBroker

Адаптер для подключения и управления совместимыми с OCPP 1.6-J wallbox и зарядными станциями для электромобилей через локальный WebSocket-сервер.

## Документация

- 🇺🇸 [Документация](/#/adapters/ocpp)
- 🇩🇪 [Документация](https://github.com/iobroker-community-adapters/ioBroker.ocpp/blob/main/docs/de/README.md)

## Конфигурация

- **Порт сервера:** TCP-порт, на котором прослушивает OCPP WebSocket-сервер (по умолчанию: `9220`). Настройте ваш wallbox на подключение к `ws://<iobroker-ip>:9220/<ChargePointId>` (или `wss://...`, если включен TLS).
- **Удалять ведущий слеш (`/`) из ID точек зарядки (`stripLeadingSlash`):** Включите для новых установок или для совместимости с Node-RED, чтобы объекты устройств создавались как `ocpp.0.EVB-P123456`, а не как `ocpp.0./EVB-P123456` (или `ocpp.0.http://192_168_178_80:9220/EVB-P123456` для wallbox, которые передают абсолютный URL при WebSocket-рукопожатии). Оставьте выключенным, чтобы сохранить существующие ID объектов.
- **Аутентификация:** Необязательная HTTP Basic-аутентификация (`username` и `password`), которая требуется при WebSocket-рукопожатии.
- **TLS / Зашифрованный WebSocket (`wss://`, необязательно):**
  - **Использовать TLS (`wss://`) (`secure`):** Для большинства домашних сетей незашифрованного `ws://` вполне достаточно. Включайте эту опцию, только если ваш wallbox требует `wss://` или вы хотите шифровать обмен данными между wallbox и ioBroker.
  - **Как работают сертификаты в ioBroker:**
    - ioBroker централизованно управляет всеми сертификатами в разделе **Admin -> System Settings -> Certificates** (например, встроенными сертификатами `defaultPublic` / `defaultPrivate`, вашими загруженными PEM-файлами или автоматическими сертификатами Let's Encrypt через `iobroker.acme`).
    - Когда включена опция **Использовать TLS (`wss://`)**, просто выберите соответствующие записи в выпадающих списках:
      - **Публичный сертификат (`certPublic`):** Сертификат вашего сервера.
      - **Приватный сертификат (`certPrivate`):** Соответствующий закрытый ключ.
      - **Цепочка сертификатов (`certChained`):** Необязательная промежуточная цепочка или цепочка CA, если этого требует ваш поставщик сертификатов.
  - **Полезные советы:**
    - Многие wallbox принимают только доверенные сертификаты (например, Let's Encrypt) и отклоняют самоподписанные сертификаты, такие как `defaultPublic`, если только вы не импортируете их в wallbox. Если соединение не устанавливается, проверьте журнал адаптера на наличие сообщений `TLS handshake error`.
    - При использовании доменного сертификата (например, Let's Encrypt) настройте wallbox на использование этого доменного имени (`wss://your-domain.example:9220/<ChargePointId>`), а не локального IP-адреса.
    - После продления или замены сертификата в ioBroker один раз перезапустите экземпляр адаптера `ocpp`, чтобы он загрузил новые файлы.
    - Если вы уже используете обратный прокси (например, Nginx, Traefik или Caddy) для TLS, оставьте опцию **Использовать TLS** здесь выключенной и перенаправляйте трафик на `ws://<iobroker-ip>:9220`.

## Умная зарядка & зарядка от излишков PV

- **Требования & совместимость wallbox:**
  - Динамическое ограничение тока через `chargeLimit` требует, чтобы wallbox поддерживал необязательный профиль функций OCPP 1.6 **SmartCharging** (он поддерживается большинством современных wallbox, например EVBox, ABL, Alfen, Easee, Heidelberg, Mennekes, Webasto и др.).
  - При подключении адаптер проверяет `SupportedFeatureProfiles` wallbox. Если `SmartCharging` не поддерживается прошивкой wallbox, состояния `chargeLimit` автоматически не создаются, чтобы избежать путаницы. (Для таких wallbox ограничения тока часто всё же можно настроить через аппаратные или специфичные для производителя ключи в разделе `configuration.<key>`, например `evb_MaximumStationCurrent` на EVBox.)
- **Динамическое управление во время активной зарядки:**
  - Изменение `chargeLimit` во время активной зарядки автомобиля отправляет OCPP-команду `SetChargingProfile` с `chargingProfilePurpose: 'TxProfile'`, направленную непосредственно на активную `transactionId`.
  - Wallbox в реальном времени модулирует коэффициент заполнения ШИМ на контакте Control Pilot (CP) разъема Type 2 (например, 10% для 6 А, \~26,7% для 16 А), не размыкая контакторы и не прерывая сеанс.
  - Бортовое зарядное устройство (OBC) автомобиля изменяет ток зарядки вверх или вниз в течение 1-5 секунд в соответствии с IEC 61851.
- **Сброс ограничений (`null`):**
  - Установка `chargeLimit` в `null` (или `0`) отправляет на точку зарядки `ClearChargingProfile`, чтобы снять все активные ограничения.
- **Альтернатива конфигурации производителя (`configuration.evb_MaximumStationCurrent` на EVBox):**
  - Хотя `chargeLimit` является универсальным стандартом OCPP, не зависящим от производителя, умные wallbox часто предоставляют специфичные для производителя ключи конфигурации, такие как `configuration.evb_MaximumStationCurrent` (EVBox Elvi/BusinessLine).
  - **Почему этот ключ часто предпочтителен для станций EVBox:**
    1. **Энергонезависимое хранение:** Значения записываются во внутреннюю энергонезависимую память станции (EEPROM/Flash). Даже после отключения питания, перезагрузки wallbox или перезапуска сервера станция надежно сохраняет настроенное ограничение максимального тока.
    2. **Более точное разрешение (дециамперы):** Многие wallbox-станции обрабатывают это значение в дециамперах (дА): например, `65` (6,5 А), `72` (7,2 А) или `80` (8,0 А). Это позволяет очень плавно отслеживать излишки солнечной энергии с шагом примерно 100-200 Вт, а не грубыми шагами по 1 А (\~690 Вт для трехфазного подключения).
    3. **Плавная динамическая регулировка:** Изменение этого ключа немедленно отражается в `Accepted`. Станция обновляет ШИМ-сигнал в течение 1-3 секунд в реальном времени, без перезагрузки и без прерывания текущей зарядки.
- **Рекомендуемая единица измерения (`chargeLimitType`):**
  - Настоятельно рекомендуется оставить `chargeLimitType` в значении `A` (амперы).
  > **Примечание о минимальном токе по IEC 61851:** Согласно стандартам зарядки электромобилей (IEC 61851), стандартная переменно-токовая зарядка требует минимального тока **6 А**.
  >
  > - Минимум для однофазного подключения: \~1 380 Вт (230 В x 6 А)
  > - Минимум для трехфазного подключения: \~4 140 Вт (3 x 230 В x 6 А)
  >
  > Если `chargeLimitType` установлен в `W` и задано значение ниже этих пределов (например, 1000 Вт), сила тока опустится ниже 6 А. Это может привести к тому, что wallbox отклонит профиль или прервет зарядку.

## Кредиты

Создание этого адаптера было бы невозможно без замечательной работы @foxriver76 ( <https://github.com/foxriver76> ), который разрабатывал предыдущие версии этого адаптера.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (meistermopper) update @iobroker/testing to 6.3.4 (#132)

### 1.1.0 (2026-11-22)

* (meistermopper) add native TLS (wss://) certificate support (#58)
* (meistermopper) add Weblate translation status badge

### 1.0.0 (2026-11-09)

- (meistermopper) fix repochecker findings: nogit, info.connection role, and unused deps (#117)
- (meistermopper) align workflow concurrency and timer wrappers with repochecker (#121)
- (meistermopper) fix TxProfile schedule kind and add ClearChargingProfile on null chargeLimit

### 1.0.0-alpha.4 (2026-11-09)

- (meistermopper) migrate to ESLint 9 and @iobroker/eslint-config (#33)
- (meistermopper) replace legacy `@ampeco/ocpp-eliftech` with native TypeScript OCPP 1.6J server
- (meistermopper) fix SmartCharging removal when `GetConfigurationMaxKeys` truncates response (#65)
- (meistermopper) use `TxProfile` for `RemoteStartTransaction` and track `transactionId` (#24, #65)
- (meistermopper) prevent zombie sockets on reconnect (#20) and serialize outgoing OCPP commands
- (meistermopper) support `DiagnosticsStatusNotification` and `FirmwareStatusNotification` (#32)
- (meistermopper) add `stripLeadingSlash` option and responsive `jsonConfig` with i18n (#30, #60)

### 1.0.0-alpha.3 (2026-11-08)

- (mcm1957) Adapter has been migrated to iobroker-communities organisation
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Dependencies have been updated

### 0.12.5 (2023-02-09)

- (foxriver76) revert changes of 0.12.4

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2022 Moritz Heusinger <moritz.heusinger@gmail.com>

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