---
BADGE-Release QA: https://github.com/Zorax24/ioBroker.heiko/actions/workflows/test-and-release.yml/badge.svg
BADGE-GitHub release: https://img.shields.io/github/v/release/Zorax24/ioBroker.heiko
BADGE-License: https://img.shields.io/github/license/Zorax24/ioBroker.heiko
chapters: {"pages":{"de/adapterref/iobroker.heiko/README.md":{"title":{"de":"ioBroker.heiko"},"content":"de/adapterref/iobroker.heiko/README.md"},"de/adapterref/iobroker.heiko/guide.md":{"title":{"de":"HEIKO · Einrichtung und Fehlerhilfe"},"content":"de/adapterref/iobroker.heiko/guide.md"},"de/adapterref/iobroker.heiko/controls.md":{"title":{"de":"Steuerungen und State-Semantik"},"content":"de/adapterref/iobroker.heiko/controls.md"},"de/adapterref/iobroker.heiko/operations.md":{"title":{"de":"Installation und Betrieb"},"content":"de/adapterref/iobroker.heiko/operations.md"},"de/adapterref/iobroker.heiko/validation.md":{"title":{"de":"Validierung und Belege"},"content":"de/adapterref/iobroker.heiko/validation.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.heiko/README.md
title: ioBroker.heiko
hash: txMAOJv7d/E+MxnmrKQ2Yh2A2nxPJuqTKgmo6MO6Pdc=
---
# ioBroker.heiko

![Контроль качества релиза](https://github.com/Zorax24/ioBroker.heiko/actions/workflows/test-and-release.yml/badge.svg)
![Релиз на GitHub](https://img.shields.io/github/v/release/Zorax24/ioBroker.heiko)
![Лицензия](https://img.shields.io/github/license/Zorax24/ioBroker.heiko)

[English](https://github.com/Zorax24/ioBroker.heiko/blob/main/README.md) · [Deutsch](/#/adapters/heiko) · [Polski](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/pl/README.md)

Читайте температуры, частоту компрессора и рабочее состояние вашего теплового насоса [HEIKO](https://heiko.pl/) локально в ioBroker. **USR-W600** передаёт данные напрямую в адаптер. При необходимости можно также изменить режим работы и заданные значения.

**Проверено** · HEIKO THERMAL 12 с USR-W600. Для других моделей и версий прошивки подтверждения нет.

**Минимальные версии** · Node.js 22.22.2 · js-controller 6.0.11 · Admin 7.6.20

## Быстрый старт

1. **Установка.** Как только **heiko** появится в выбранном репозитории, установите его в **Admin → Адаптеры**. Создайте экземпляр и ограничьте доступ вашей собственной сетью.
2. **Подключение W600.** Сохраните текущую цель для возврата к прежней конфигурации. В качестве цели TCP укажите LAN-адрес компьютера с ioBroker. Порт по умолчанию: `8899`. Никогда не используйте `0.0.0.0` в качестве цели и не открывайте порт в интернет.
3. **Проверка приёма.** Временные метки должны обновляться, а измеренные значения должны совпадать с показаниями регулятора. Одного лишь подключения для этого недостаточно. `null` означает, что значение недоступно.

**Вы используете приложение производителя?** После перехода соединение с приложением может прерваться. Заранее проверьте [переадресацию на MyHeatPump](/#/docs/adapterref/iobroker.heiko/guide.md#herstellerweiterleitung). Переадресация, доступ к облаку и запись у новых экземпляров отключены.

## Важные состояния

| В разделе `heiko.0`                             | Значение                                           |
| ----------------------------------------------- | -------------------------------------------------- |
| `info.bridgeListening` · `info.connection`      | Готовность к приёму · W600 подключён               |
| `meta.last_seen` · `meta.last_setparams`        | Последний контакт · последние данные настроек      |
| `realtime.Tuo` · `status.effectiveFlowSetpoint` | Температура подачи · действующее заданное значение |
| `control.directWriteReady`                      | Локальная запись возможна                          |

Перед первой записью прочитайте [указания по управлению](/#/docs/adapterref/iobroker.heiko/controls.md). Изменение считается подтверждённым только тогда, когда регулятор сообщит новое значение.

**С версии 0.16.0** · По умолчанию подключение W600 разрешено. Чтобы ограничить доступ, укажите в `allowedSourceIp` один адрес IPv4 или IPv6. Пустое поле разрешает все адреса. При неверном адресе TCP-сервер не запускается. Включайте `allowSecondClient` только для наблюдения с двумя клиентами. Два активных подключения блокируют локальную запись. Оставьте `allowReservedCommands` выключенным. Действие команд 08 и 09 неизвестно.

**Обновление до 0.15.0+** · Сначала создайте резервную копию ioBroker. С помощью [таблицы ID](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/migration.md) замените в скриптах, алиасах и визуализациях `Einstellungen.*` на `confirmedSettings.*`.

## Руководства и справка

[Настройка и изображения](/#/docs/adapterref/iobroker.heiko/guide.md) · [Установка, помощь при ошибках и возврат к прежней версии](/#/docs/adapterref/iobroker.heiko/operations.md) · [Состояния](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/MAPPING.md) · [Результаты тестов](/#/docs/adapterref/iobroker.heiko/validation.md)

Перед [сообщением об ошибке](https://github.com/Zorax24/ioBroker.heiko/issues) удалите идентификаторы устройств, адреса и личные измеренные значения.

Независимый проект сообщества с помощью ИИ. [Интеграция для Home Assistant](https://github.com/Zorax24/home-assistant-heiko)

[История версий](https://github.com/Zorax24/ioBroker.heiko/blob/main/README.md#changelog) · [Лицензия MIT](https://github.com/Zorax24/ioBroker.heiko/blob/main/LICENSE) · [Права третьих лиц](https://github.com/Zorax24/ioBroker.heiko/blob/main/THIRD_PARTY_NOTICES.md)

## Changelog

### 0.16.0 (2026-12-16)

- Accept one W600 client by default. Allow an optional second client and restrict connections to a configured source IP. Undocumented commands 08 and 09 now require separate opt-in.
- Register the listening TCP port on supported controllers. Schedule cloud polls after completion and skip unchanged object metadata.
- Use English option labels and adapter messages. Mark heater runtimes with the ioBroker minute unit m. State IDs and numeric values stay unchanged.
- Move the protocol mapping to docs/en and update the setup guides.

### 0.15.0 (2026-12-16)

- Breaking change: settings move from Einstellungen.* to confirmedSettings.*. Back up ioBroker and update scripts, aliases and dashboards using the migration table.
- Migrate confirmed values and custom settings once. Mark migrated readings as stale until fresh data arrives. Never replay pending commands.
- Preserve history configuration when readings disappear, correct state roles and declare optional cloud access.
- Simplify the guides, document installation through Admin and remove unused code.

### 0.14.3 (2026-12-15)

- Show controller setup and database startup in the integration test logs for ioBroker review. Adapter behavior is unchanged.

### 0.14.2 (2026-12-15)

- Require a successful test run on the release tag before publishing. Adapter behavior is unchanged.

### 0.14.1 (2026-12-15)

- Update the installation guide and consolidate the release notes in the README. No changes to heat pump controls.
- Use GitHub Actions for npm publishing with a verifiable build origin.

### 0.14.0 (2026-12-15)

- Require Node.js 22.22.2 or later and migrate listener settings to `bind` and `port`.
- Disable upstream forwarding and raw-frame retention by default on new instances.
- Use portable IDs on new instances and preserve existing parameter IDs. Translate object names and descriptions and align state roles with ioBroker.
- Apply the same 16–24 °C whole-degree cooling limits to both local write paths.
- Limit raw requests to reads and check frame shape and telemetry freshness.

### 0.13.2

- Add Polish configuration labels, display names and descriptions for all 128 parameters, telemetry and operating/control states.
- Add Polish selection labels and a Polish quick-start guide. Existing object IDs, numeric options, ranges and control behavior remain unchanged.
- Extend offline translation and installed-object checks. Diagnostic messages and vendor/OS errors retain their existing languages.

## License

[MIT License](LICENSE)

Copyright (c) 2026 Zorax24 <zorax245@gmail.com>

[Third-party notices](THIRD_PARTY_NOTICES.md)