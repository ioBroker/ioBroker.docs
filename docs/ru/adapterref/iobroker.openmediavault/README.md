---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openmediavault/README.md
title: ioBroker.openmediavault
hash: EsaNpPUKMnu88+/ba+jZAT27F0ZVbWUhCRAXHR53Ef0=
---
![Логотип](../../../en/adapterref/iobroker.openmediavault/admin/openmediavault.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.openmediavault.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.openmediavault.svg)
![Количество установок](https://iobroker.live/badges/openmediavault-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/openmediavault-stable.svg)
![NPM](https://nodei.co/npm/iobroker.openmediavault.png?downloads=true)
![Тестирование и выпуск](https://github.com/Scrounger/ioBroker.openmediavault/workflows/Test%20and%20Release/badge.svg)
![Покрытие](https://img.shields.io/badge/coverage-97%25-brightgreen)

# ioBroker.openmediavault

## Адаптер OpenMediaVault для ioBroker

Этот адаптер позволяет считывать информацию из вашего OpenMediaVault с помощью интерфейса RPC.

## Конфигурация

Вам потребуется URL-адрес вашего сервера OpenMediavault и пароль от вашей учетной записи администратора.<br> **Примечание** : использование учетной записи администратора необходимо, поскольку интерфейс RPC доступен только для администраторов.

## Известные проблемы

Адаптер предотвращает переход жестких дисков в режим ожидания во время циклического опроса и выводит их из режима ожидания по запросу.<br> Причина в том, что это заложено в самой архитектуре RPC API.<br> [Подробнее см.](https://github.com/openmediavault/openmediavault/issues/2063)

Чтобы этого избежать, данные также можно обновлять с помощью задания cron.<br> Например, вы можете запланировать запрос к адаптеру на время, когда жесткие диски и так не находятся в режиме ожидания, например, во время резервного копирования.

## Разработка

Тесты против реального сервера OpenMediaVault и записанных фикстур:

1. Создайте git-ignored `.env` в корне проекта:

   ```env
   OMV_URL=https://omv.local
   OMV_USER=admin
   OMV_PASSWORD=your-password
   # optional
   OMV_IGNORE_SSL_CERTIFICATE=true
   OMV_CONNECTION_TIMEOUT=10000
   ```

   - `OMV_URL`, `OMV_USER`, `OMV_PASSWORD`: необходимый
   - `OMV_IGNORE_SSL_CERTIFICATE`: необязательно, `true` пропускает проверку сертификата
   - `OMV_CONNECTION_TIMEOUT`: необязательно, в миллисекундах

2. Записать ответы API (только чтение, записывает `test/fixtures/local/<version>/api/`):

   ```bash
   npm run record:api
   ```

   - `-- --dry-run`: показывает только, какие файлы будут записаны.
   - `-- --no-anonymize`: хранит исходные данные без анонимизации

3. Запустите тесты:

   ```bash
   npm run test:ts        # offline, uses recorded fixtures
   npm run test:package   # validates the package files
   npm run test:live      # against the server
   npm run test:all       # all of the above
   npm run test:coverage  # test:ts with coverage report (src/) in coverage/
   ```

Фикстуры хранятся в `test/fixtures/local/<version>/` и исключены из Git, так как содержат данные сервера. По умолчанию записанные значения анонимизированы (MAC-, IP- и UUID-адреса, имена, секреты, хосты URL). Проверка на утечку не позволяет записать фикстуру, если в ней остаются идентификаторы. Живым тестам нужны учётные данные из файла `.env`, который исключён из Git.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.6.1 (2026-11-30)
- (Scrounger) dependencies updated

### 1.6.0 (2026-11-26)
- (Scrounger) bug fixes
- (Scrounger) dependencies updated
- (Scrounger) momment replaced with day.js

### 1.5.0 (2026-07-13)
- (Scrounger) dependencies updated
- (Scrounger) typescript 6.x bug fixes
- (Scrounger) authentication bug fix for >= v.8.5.x #63
- (copilot) Adapter requires node.js >= 22 now
- (ioBrokerTranslator) spanish language added #57

### 1.4.4 (2026-03-17)

- (Scrounger) dependencies updated

### 1.4.3 (2026-03-09)

- (Scrounger) translation updates
- (Scrounger) dependencies updated
- (Scrounger) downgrade @iobroker/adapter-core to v3.3.1 to prevent conflicts with js-controller < v7.1.0 in rare cases

## License

MIT License

Copyright (c) 2025-2026 Scrounger <scrounger@gmx.net>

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