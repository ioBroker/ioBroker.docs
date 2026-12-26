---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.midas-aquatemp/README.md
title: ioBroker.midas-aquatemp
hash: mWe1l/mU6UqbWBDG3UrBOUVI86bFRAvZabTTAq2Jtds=
---
![Логотип](../../../en/adapterref/iobroker.midas-aquatemp/admin/midas-aquatemp.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.midas-aquatemp.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.midas-aquatemp.svg)
![Количество установок](https://iobroker.live/badges/midas-aquatemp-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/midas-aquatemp-stable.svg)
![NPM](https://nodei.co/npm/iobroker.midas-aquatemp.png?downloads=true)
![Тестирование и выпуск](https://github.com/Miro1310/ioBroker.midas-aquatemp/workflows/Test%20and%20Release/badge.svg)

# ioBroker.midas-aquatemp

\*\*Тесты:

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Для получения более подробной информации и инструкций по отключению сообщений об ошибках, пожалуйста, обратитесь к [документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Использование системы отчетности Sentry начинается с версии js-controller 3.0.

## Адаптер midas-aquatemp для ioBroker

## Документация

### Конфигурация

| Поле                           | Описание                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Имя пользователя**           | Адрес электронной почты вашей облачной учетной записи Linked-Go. Настоятельно рекомендуется создать отдельную вторую учетную запись для адаптера, поскольку одновременный вход из других приложений может вызвать конфликты.                                                                                                                                    |
| **Пароль**                     | Пароль для облачного аккаунта Linked-Go.                                                                                                                                                                                                                                                                                                                        |
| **Интервал обновления**        | Частота опроса устройства адаптером на наличие новых данных, в секундах. Минимальное значение — 60 секунд.                                                                                                                                                                                                                                                      |
| **Уровень API**                | Версия облачного API, используемая для связи с устройством. Начните с **API 3** (по умолчанию). Если ваше устройство не найдено или данные отсутствуют, попробуйте использовать API 2 или API 1.                                                                                                                                                                |
| **MAC-адрес устройства**       | MAC-адрес устройства, отображаемый в приложении Linked-Go. Требуется только при включенной **опции «Использовать MAC-адрес устройства»** .                                                                                                                                                                                                                      |
| **Используйте Mac устройства** | Если эта функция включена, адаптер пропускает автоматическое обнаружение устройства и подключается напрямую, используя указанный выше MAC-адрес. Используйте этот вариант, если устройство не может быть найдено через обычный список устройств. Примечание: `flowSwitch` В этом режиме функция сохранения состояния может быть недоступна на всех устройствах. |
| **Разрешить небезопасный TLS** | Отключает проверку TLS-сертификатов. Предназначено **только для устранения неполадок — не рекомендуется для обычного использования.**                                                                                                                                                                                                                           |

Проверка TLS-сертификатов включена по умолчанию. Ее можно отключить только с помощью параметра « **Разрешить небезопасный TLS-** адаптер», указанного выше; если он активен, адаптер будет выводить предупреждение при запуске.

### Статус онлайн

| Состояние     | Роль                            | Описание                                                                                                                    |
| ------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `online`      | `indicator.reachable`           | `true` если устройство доступно через облачный API. Роль устарела; состояние сохранено для совместимости.                   |
| `unreachable` | `indicator.maintenance.unreach` | Всегда является инверсией `online`. Используется type-detector (например, vis, iot) для определения статуса online/offline. |

### Поддерживаемые устройства

Подтверждена совместимость с данным адаптером следующих устройств. Другие устройства [Midas](https://www.midas-gmbh.de/) /Poolsana, использующие облачный API Linked-Go, также могут быть совместимы, но это не гарантируется.

Если вашего устройства нет в списке, но вы успешно использовали его с этим адаптером, смело создавайте запросы на добавление или отправляйте их через pull request.

**Подтверждено, что работает:**

- Инверторный обогреватель Poolsana InverterPro Series (17, 21) с Wi-Fi-адаптером для инверторного обогревателя Midas.
- Пулсана Прайм 8
- XPS-50, 5 кВт, COP5,1, до 16 м³

Если у вас возникнут проблемы, свяжитесь с нами.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.3.6 (2026-12-26)

- FEAT: #185 Add state `unreachable` (role `indicator.maintenance.unreach`), the inverse of `online`, so that type-detector recognizes the online/offline status

### 1.3.5 (2026-09-27)

- FIX: Detected issues by repository checker
- FIX: #163 Add faktor input for power consumption calculation (default: 1.0)

### 1.3.4 (2026-09-13)

- CHORE: (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
- FIX: #161 No sensor data when useDeviceMac is enabled (device discovery via deviceList was required internally even
  though it is skipped in this mode)

### 1.3.3 (2026-07-25)

- FIX: #138 Correct power consumption calculation to handle decimal values
- FIX: #126 Repository checker and Claude Review for latest repro

### 1.3.2 (2026-07-05)

- FIX: Code style and linting issues

## License

MIT License

Copyright (c) 2024-2026 MiRo1310 <michael.roling@gmx.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.