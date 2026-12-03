---
chapters: {"pages":{"en/adapterref/iobroker.toshiba-ac/README.md":{"title":{"en":"ioBroker.toshiba-ac"},"content":"en/adapterref/iobroker.toshiba-ac/README.md"},"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.toshiba-ac/README.md
title: ioBroker.toshiba-ac
hash: SmpOFPXkdnbhSulj/RAPV100V6rnBzpRB/PpuPqSuJs=
---
![Тестирование и выпуск](https://github.com/Exc3pt10n/ioBroker.toshiba-ac/actions/workflows/test-and-release.yml/badge.svg?branch=main)

<img src="admin/toshiba-ac.png" width="80" alt="Logo"/>

# ioBroker.toshiba-ac

Считывает данные и управляет сплит-системами Toshiba (одиночными и мульти-сплит) через облако **Toshiba Home AC Control** - то же облако, которое использует приложение Toshiba Home AC Control ([App Store](https://apps.apple.com/app/id1436487864)). Каждый внутренний блок отображается как отдельное устройство с питанием, режимом работы, температурами, вентилятором, качанием жалюзи, специальными режимами и - если поддерживается - потреблением энергии. Изменения передаются в режиме реального времени.

> **Примечание о разработке:** этот адаптер создан с помощью **Claude** (ИИ от Anthropic, через Claude Code). Требования, тестирование на реальной установке и проверку каждого изменения выполняет мейнтейнер.

## Требования

- Кондиционеры, которые уже настроены и работают в приложении **Toshiba Home AC Control** (Wi-Fi адаптер RB-N101S-G / RB-N106S-G или встроенный Wi-Fi, например Shorai Edge, Seiya, Daiseikai, Haori).
- Имя пользователя (e-mail) и пароль учетной записи приложения.
- js-controller ≥ 6.0.11, Admin ≥ 7.6.20, Node.js ≥ 22.
- Исходящие соединения к `mobileapi.toshibahomeaccontrols.com` (HTTPS) и
  `toshibasmaciothubv1.azure-devices.net` (MQTT, порт 8883 - либо WebSocket через порт 443).

## Установка

Установите адаптер, как и любой другой, из интерфейса ioBroker Admin (_Адаптеры_), затем создайте экземпляр и введите учетные данные приложения Toshiba Home AC Control.

## Конфигурация

| Параметр                                | По умолчанию | Описание                                                                                        |
| --------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------- |
| Имя пользователя / пароль               | –            | Учетные данные приложения Toshiba Home AC Control (пароль хранится в зашифрованном виде)        |
| Интервал обновления состояний           | 10 мин       | Резервный опрос через HTTP (1-1440 мин). Изменения обычно поступают в режиме реального времени. |
| Обновление данных о потреблении энергии | 30 мин       | Только для блоков с передачей данных о потреблении энергии (5-1440 мин)                         |
| MQTT через WebSocket                    | выключенный  | Включите, если порт 8883 заблокирован в вашей сети                                              |

## Объекты

Каждый **внутренний блок** отображается как отдельное устройство с именем, соответствующим названию блока в приложении (например, `toshiba-ac.0.Living_room`). В **мульти-сплит системе** каждый внутренний блок получает собственное дерево объектов.

| Состояние               | Тип        | Записываемый | Описание                                                                                                                                                          |
| ----------------------- | ---------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `power`                 | логический | ✔            | Вкл. / выкл.                                                                                                                                                      |
| `mode`                  | число      | ✔            | Режим работы: `1` AUTO, `2` COOL, `3` HEAT, `4` DRY, `5` FAN\_ONLY                                                                                                |
| `targetTemperature`     | число      | ✔            | Целевая температура в °C (17-30, 5-13 в режиме защиты от замерзания 8 °C)                                                                                         |
| `indoorTemperature`     | число      |              | Температура в помещении, °C                                                                                                                                       |
| `outdoorTemperature`    | число      |              | Температура наружного воздуха, °C                                                                                                                                 |
| `fanMode`               | нить       | ✔            | `AUTO`, `QUIET`, `LOW`, `MEDIUM_LOW`, `MEDIUM`, `MEDIUM_HIGH`, `HIGH`                                                                                             |
| `swingMode`             | нить       | ✔            | `OFF`, `SWING_VERTICAL`, `SWING_HORIZONTAL`, `SWING_VERTICAL_AND_HORIZONTAL`, `FIXED_1` … `FIXED_5`                                                               |
| `powerSelection`        | нить       | ✔            | Ограничение мощности `POWER_50`, `POWER_75`, `POWER_100`                                                                                                          |
| `meritA`                | нить       | ✔            | Специальный режим: `OFF`, `ECO`, `HIGH_POWER`, `CDU_SILENT_1/2` (тихий наружный блок), `HEATING_8C` (защита от замерзания 8 °C), `SLEEP_CARE`, `FLOOR`, `COMFORT` |
| `meritB`                | нить       | ✔            | Режим камина `OFF`, `FIREPLACE_1`, `FIREPLACE_2` (только если поддерживается)                                                                                     |
| `airPureIon`            | логический | ✔            | Плазменный ионный очиститель воздуха (только если поддерживается)                                                                                                 |
| `selfCleaning`          | логический |              | Выполняется самоочистка                                                                                                                                           |
| `energyConsumptionYear` | число      |              | Потребление за текущий год в Вт·ч (только если поддерживается)                                                                                                    |
| `info.*`                |            |              | Название, идентификаторы, версия прошивки, модель внутреннего/наружного блока (если предоставлена облаком), исходное состояние, время последнего обновления       |

Списки значений (`states`) записываемых объектов содержат только те значения, которые блок поддерживает согласно данным облака.

Значение, записанное с помощью `ack=false`, отправляется на блок. Как только блок сообщает об изменении, состояние подтверждается через `ack=true`. Без подтверждения адаптер считывает фактическое состояние через 15 секунд.

### Пример (адаптер JavaScript)

```js
// heat the living room to 22 °C
setState('toshiba-ac.0.Living_room.mode', 3); // HEAT
setState('toshiba-ac.0.Living_room.targetTemperature', 22);
setState('toshiba-ac.0.Living_room.power', true);
```

## Мульти-сплит системы

Все внутренние блоки мульти-сплит системы используют один наружный блок, который **не может одновременно обогревать и охлаждать**. Если внутренний блок переключается в конфликтующий режим работы, блок не принимает изменение или показывает конфликт режимов; затем адаптер считывает фактическое состояние.

## Как это работает

1. Вход в REST API Toshiba (`mobileapi.toshibahomeaccontrols.com`) с учетными данными приложения.
2. Адаптер регистрируется как еще один смартфон (собственный случайный идентификатор клиента в `info.clientId`) и получает токен доступа для Azure IoT Hub Toshiba.
3. Изменения состояний и температуры поступают в режиме реального времени через IoT Hub (MQTT); команды отправляются тем же способом.

Протокол официально не документирован. Реализация основана на библиотеке с открытым исходным кодом на Python [toshiba-ac](https://github.com/KaSroka/Toshiba-AC-control) от Kamil Sroka. Изменения со стороны Toshiba могут в любой момент повлиять на работу адаптера.

## Поиск неисправностей

- **Только один активный сеанс на учетную запись:** по данным других интеграций, облако Toshiba принимает только один активный сеанс на учетную запись. Если приложение открыто одновременно, команды или запросы могут завершиться ошибкой. Решение: создайте вторую учетную запись в приложении и предоставьте ей доступ к блокам, либо используйте приложение реже.
- **"Login failed":** проверьте учетные данные, выйдя из учетной записи и войдя в нее снова в приложении.
- **Нет обновлений в реальном времени / `info.connection` остается `false`:** порт 8883 заблокирован? Включите "MQTT over WebSocket".
- **HTTP 403 для потребления энергии:** облако Toshiba часто отклоняет этот запрос. Адаптер повторит попытку позже; до тех пор `energyConsumptionYear` сохраняет последнее значение.
- **HTTP 403 / 429:** облако Toshiba ограничивает частоту запросов. Адаптер тогда ждет не менее 10 минут; не выбирайте слишком короткий интервал опроса.
- Подробности можно увидеть, установив уровень журнала экземпляра на `debug`; исходные состояния также находятся в `info.rawState`.

## Разработка

См. [DEVELOPMENT.md](/#/docs/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.3 (2026-11-28)

- (Exc3pt10n) Maintenance release without functional changes: a variable in the HTTP client was renamed because the ioBroker repository checker took it for an own wait function (W5051)

### 0.2.2 (2026-11-27)

- (Exc3pt10n) Requests to the Toshiba cloud are paced with the adapter's `delay()` function instead of an own wait function
- (Exc3pt10n) Version tags now start their own workflow run (as required by the ioBroker repository checker)

### 0.2.1 (2026-11-25)

- (Exc3pt10n) Maintenance release: first release that is published to npm by the release pipeline (trusted publishing with provenance). No functional changes

### 0.2.0 (2026-11-25)

- (Exc3pt10n) Published on npm. **Breaking** for testers who installed from GitHub (`…/tarball/main` or `…/tarball/release`): installing from GitHub is no longer possible, install the adapter from npm / the Admin interface instead
- (Exc3pt10n) **Breaking:** `mode` is now a number with role `level.mode.airconditioner` (`1` AUTO, `2` COOL, `3` HEAT, `4` DRY, `5` FAN_ONLY). Scripts that write `'HEAT'` etc. keep working, but read the value as a number now
- (Exc3pt10n) Object names in English; instance settings, title and description translated into all ioBroker languages
- (Exc3pt10n) Configurable intervals are limited in the adapter as well (1–1440 / 5–1440 minutes)
- (Exc3pt10n) An unsupported `meritB` state with custom settings (e.g. history) is kept read-only instead of being deleted
- (Exc3pt10n) Unit names that differ only in upper/lower case get distinct object ids
- (Exc3pt10n) Timers use the adapter's timer functions, so nothing keeps running after the instance stops
- (Exc3pt10n) README in English, older changelog entries moved to `CHANGELOG_OLD.md`, developer notes to `DEVELOPMENT.md`

Older changes: CHANGELOG_OLD.md

## License

MIT License – see [LICENSE](https://github.com/Exc3pt10n/ioBroker.toshiba-ac/blob/main/LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>

This project is not affiliated with Toshiba Corporation. "Toshiba" is a trademark of its respective owners.