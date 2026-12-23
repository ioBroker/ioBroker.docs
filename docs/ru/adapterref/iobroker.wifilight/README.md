---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.wifilight/README.md
title: ioBroker.wifilight
hash: avj5iYjJSXB+o2GHC2EI1iWcW7XfQsH6eCd0uXu77lE=
---
![Логотип](../../../en/adapterref/iobroker.wifilight/admin/wifilight.png)

![Количество установок](https://iobroker.live/badges/wifilight-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.wifilight.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/iobroker.wifilight/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/wifilight/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.wifilight.svg)

# ioBroker.wifilight

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Начиная

Управление Wi-Fi контроллерами освещения в вашей локальной сети. Текущая версия для разработки требует Node.js 22.19.0 или новее, js-controller 6.0.11 или новее и Admin 7.7.22 или новее.

1. Подключите контроллер или мост Mi-Light к сети. Зарезервируйте его IP-адрес в маршрутизаторе, чтобы идентификатор устройства оставался стабильным.
2. Установите **wifilight** в ioBroker Admin, создайте экземпляр и откройте его настройки.
3. Выберите **Discover devices**. Если контроллер не найден, добавьте строку вручную. Обнаружение использует широковещательные UDP-сообщения, которые могут не проходить через границы сети.
4. Проверьте имя, IP-адрес, тип контроллера и порт. Задайте интервал опроса в секундах (5–600, по умолчанию 30) для устройств, которые сообщают свое состояние.
5. Сохраните настройки. В разделе **Objects** раскройте `wifilight.0` (или номер вашего экземпляра) и выберите устройство. Например, контроллер с адресом `192.168.1.50` использует `wifilight.0.192_168_1_50`.

| Тип контроллера в Admin         | Порт по умолчанию |
| ------------------------------- | ----------------: |
| LW12, LD382, LD382A, LD686, UFO |              5577 |
| MiLight, MiLightRGB, MiLightW   |              8899 |

### Выбор Wi-Fi контроллера для светодиодов

Если номер модели не указан, проверьте, какое приложение рекомендует карточка товара для настройки. Поддержка приложения **Magic Home** или **Magic Home Pro** является полезной подсказкой, но прошивка и локальные протоколы различаются. Одна только поддержка приложения не гарантирует совместимость с этим адаптером.

<img src="docs/magic-home-pro.png" width="40" alt=""> **Magic Home Pro** · [Google Play (Android)](https://play.google.com/store/apps/details?id=com.zengge.wifi) · [App Store (iOS)](https://apps.apple.com/app/id1187808229)

<img src="docs/magic-home-controller.png" width="420" alt="Example of a 12–24 V Wi-Fi RGB LED controller">

_Пример Wi-Fi RGB контроллера._

## Управление светом

Доступные состояния зависят от контроллера. Чтобы попробовать одно изменение, запишите `true` в `on`, затем установите `bri` в `50`. При отправке команд из скриптов используйте `ack: false`.

| Состояние                  | Значение или действие                                                                                                        |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `on`                       | Включите или выключите свет с помощью `true` или `false`.                                                                    |
| `bri`                      | Яркость от 0 до 100%.                                                                                                        |
| `r`, `g`, `b`, `w`         | Задайте один цветовой канал от 0 до 255. Остальные каналы сохраняют свои значения.                                           |
| `rgb`                      | Цвет RGB в шестнадцатеричном формате, например `#FF8000` для оранжевого.                                                     |
| `trans`                    | Длительность перехода в десятых долях секунды. Значение `20` означает две секунды.                                           |
| `refresh`                  | Запишите `true`, чтобы запросить обновление состояния. Адаптер сбрасывает состояние.                                         |
| `reachable`, `unreachable` | Индикаторы подключения только для чтения. Неизвестное значение означает, что адаптер еще не получил подтвержденного статуса. |

### Комбинирование команд

Запишите одну из этих строк в состояние `command` устройства. Используйте ключи в нижнем регистре. Присваивания можно разделять запятыми или точками с запятой, а также использовать `:` или `=`.

| Командование                    | Эффект                                               |
| ------------------------------- | ---------------------------------------------------- |
| `on`                            | Включить.                                            |
| `{on:0}`                        | Выключить.                                           |
| `r=255; g=128; b=0`             | Установить каналы RGB на оранжевый.                  |
| `red:0`                         | Убрать красный, сохранив зеленый и синий.            |
| `{r:0,g:0,b:255,transition:20}` | Плавно изменить каналы RGB до синего за две секунды. |
| `bri:50`                        | Установить яркость 50%.                              |

Также можно использовать `off`, чтобы обнулить каналы RGB, `w` для белого и `sat` для насыщенности, где это поддерживается.

## Поиск неисправностей

- **Обнаружение ничего не находит.** Проверьте, что адаптер и контроллер находятся в одной широковещательной сети, или введите устройство вручную.
- **Устройство недоступно.** Проверьте питание, IP-адрес, порт и тип контроллера. Адаптер автоматически повторяет прерванные подключения.
- **Индикаторы доступности не появляются.** Устройства Mi-Light не предоставляют эти состояния. Проверьте сам свет, чтобы убедиться, что он получил команду.

## Кредиты

Первоначально создан [soef](https://github.com/soef/ioBroker.wifilight), в настоящее время поддерживается сообществом ioBroker.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**
- (reloxx13) Added an `unreachable` indicator for devices that report reachability (#623).
- (reloxx13) Device names now follow changes to the adapter configuration (#622).
- (reloxx13) Fixed UDP error handling and broadcast timing during device discovery (#621).
- (reloxx13) Fixed crashes when changing `trans` or running JSON programs (#620).
- (reloxx13) Fixed split TCP frames, malformed MagicHome v2 messages and LW12/MiLightRGB handling (#619).
- (reloxx13) Added automatic reconnection with backoff after temporary socket errors or unexpected disconnects (#618).
- (reloxx13) Fixed startup in compact mode (#617).
- (reloxx13) Updated release tooling and dependencies, removed the unused translation dictionary and verified Node.js 22, 24 and 26 support (#630, #631, #632).
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now

### 2.0.3 (2025-01-29)
* (bluefox) Trying to reconnect after the EHOSTUNREACH error code
* (mcm1957) Dependencies have been updated

### 2.0.1 (2024-09-06)
* (bluefox) Corrected error with array comparison
* (bluefox) Added tests

### 2.0.0 (2024-09-05)
* (bluefox) The adapter was completely refactored
* (bluefox) Added compact mode
* (bluefox) JSON config GUI added

### 1.3.5 (2024-09-04)
* (bluefox) Formatting of the code

### 1.3.4 (2024-09-03)
* (bluefox) Formatting of the code

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker Community Developers, 2019-2020 soef <soef@gmx.net>, 

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.