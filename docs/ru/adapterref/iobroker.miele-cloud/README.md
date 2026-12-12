---
BADGE-Test and Release: https://github.com/bueste/ioBroker.miele-cloud/workflows/Test%20and%20Release/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.miele-cloud/README.md
title: ioBroker.miele-cloud
hash: 8jh+Qg59EcC9GsEXtYbz5SH6zkOCYI65NB3r479oXf4=
---
<img src="../../admin/miele-cloud.svg" alt="Logo" width="150">

# ioBroker.miele-cloud

Подключает [устройства Miele@home](https://www.miele.ch) через официальный
[Miele 3rd Party API](https://developer.miele.com) к ioBroker: статус, температуры, двери, программы и
удалённое управление.

## Особенности

- Miele сама сообщает об изменениях (поток событий), ничего не опрашивается
- Вход выполняется в браузере. Адаптер никогда не видит и не сохраняет пароль Miele
- Вход сохраняется после перезапусков, токен доступа обновляется автоматически
- Каждый разрыв соединения записывается в журнал с причиной и продолжительностью
- Создаются только те состояния и команды, которые действительно предлагает устройство

## Требования

- Node.js 22 или новее, js-controller от 6.0.11, admin от 7.6.20
- Учётная запись Miele с устройствами, подключёнными в приложении Miele
- Собственное приложение на [developer.miele.com](https://developer.miele.com) (Client-ID и Client-Secret)

## Обстановка

1. Зарегистрируйте приложение на [developer.miele.com](https://developer.miele.com), запишите Client-ID и Client-Secret.
2. Создайте экземпляр, введите оба значения и страну учётной записи Miele, сохраните.
3. Нажмите **Войти в Miele**. На странице Miele выберите страну, войдите и подтвердите доступ.
4. Miele вернёт браузер в ioBroker, появится подтверждение. Готово.

На странице настроек видно, вошёл ли адаптер и до какого времени действует вход.

Обратный путь: `<Adresse des Admin>/oauth2_callbacks/miele-cloud.<Instanz>/`. Адаптер принимает только ответ на вход, который он сам начал, и только в течение 30 минут.

### Если вход не завершается автоматически

Отметьте **Не завершать вход автоматически**, нажмите **Открыть страницу входа (вручную)** и войдите. Затем браузер покажет страницу с ошибкой по адресу `http://localhost`, это нормально. Скопируйте весь адрес этой страницы, вставьте его в поле **Адрес после входа** и нажмите **Завершить вход**.

## Точки данных

Одна запись на устройство, с именем из приложения Miele.

| канал         | Содержание                                                                                                           |
| ------------- | -------------------------------------------------------------------------------------------------------------------- |
| `info`        | Имя, тип, модель, серийный номер, модуль, прошивка, `reachable`                                                      |
| `status`      | `code`, `text`, `working`, удалённое управление, свет, ступень вентилятора, число отжима, ступень сушки, аккумулятор |
| `signals`     | `door` (дверь), `failure` (неисправность), `info` (уведомление)                                                      |
| `program`     | `id`, `name`, `type`, `typeText`, `phase`, `phaseText` (не для холодильников, морозильников и винных шкафов)         |
| `time`        | `remaining`, `elapsed`, `startIn` (минуты), `estimatedEnd`                                                           |
| `temperature` | `zone1`…, `targetZone1`…, `coreZone1`…, `coreTargetZone1`…                                                           |
| `consumption` | Вода, энергия и прогнозы                                                                                             |
| `plates`      | Конфорки                                                                                                             |
| `control`     | Записываемые состояния                                                                                               |

`info.connection` экземпляра равен `true`, пока открыт поток событий.

## Управление

Какие команды проходят, зависит от устройства и его состояния. Часто на самом устройстве нужно включить удалённое управление или MobileStart. `control.availableActions` показывает, что Miele сейчас принимает, `control.lastResult` - результат последней команды.

| Точка данных                     | команда                                                                |
| -------------------------------- | ---------------------------------------------------------------------- |
| `start`, `stop`, `pause`         | Кнопки                                                                 |
| `power`, `light`, `ambientLight` | вкл / выкл                                                             |
| `superCooling`, `superFreezing`  | вкл / выкл                                                             |
| `targetTemperatureZone1`…        | °C, в пределах ограничений устройства                                  |
| `ventilationStep`, `mode`        | Число                                                                  |
| `startTime`                      | Предварительный выбор запуска как `HH:MM`                              |
| `program`                        | запускает программу; список появляется, как только устройство включено |
| `name`                           | переименовывает устройство                                             |
| `command`                        | любое действие в виде JSON, например `{"processAction": 1}`            |
| `programRequest`                 | программа с параметрами в виде JSON, например `{"programId": 6}`       |

## Переход с mielecloudservice

1. Установите miele-cloud и создайте экземпляр. Старый адаптер пока может продолжать работать.
2. Нажмите **Взять Client-ID из mielecloudservice**. Client-Secret нужно ввести заново один раз (посмотрите его на developer.miele.com): ioBroker защищает его, другие адаптеры не могут его прочитать.
3. Сохраните и нажмите **Войти в Miele**.
4. Переведите скрипты, визуализации и журналы записи на новые состояния.
5. Если всё работает, выключите и удалите старый адаптер.

| mielecloudservice                                  | miele-cloud                                        |
| -------------------------------------------------- | -------------------------------------------------- |
| `<Gerät>.temperatureZone-1`                        | `<Gerät>.temperature.zone1`                        |
| `<Gerät>.ACTIONS.targetTemperatureZone-1`          | `<Gerät>.control.targetTemperatureZone1`           |
| `<Gerät>.signalDoor`                               | `<Gerät>.signals.door`                             |
| `<Gerät>.Status`, `<Gerät>.Status_raw`             | `<Gerät>.status.text`, `<Gerät>.status.code`       |
| `<Gerät>.ACTIONS.SuperFreezing`, `...SuperCooling` | `<Gerät>.control.superFreezing`, `...superCooling` |
| `info.connection`                                  | `info.connection`                                  |

Не запускайте оба адаптера постоянно с одним и тем же приложением Miele: Miele ограничивает количество доступов.

## Примечание

Miele и Miele\@home являются товарными знаками Miele & Cie. KG. Этот проект не является предложением Miele. Логотип Miele используется с разрешения.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.1.3 (2026-12-09)
* (Stefan Bühler) new state `info.unreachable` (role `indicator.maintenance.unreach`, inverse of `info.reachable`) so that the type detector recognises the appliances; object IDs are restricted to letters, digits, `_` and `-`

### 0.1.2 (2026-12-02)
* (Stefan Bühler) the German documentation is shown in admin, the product name is no longer translated

### 0.1.1 (2026-11-29)
* (Stefan Bühler) object names are translated into all ioBroker languages

### 0.1.0 (2026-11-29)
* (Stefan Bühler) first release: status, temperatures, doors, programs and control of Miele@home appliances
* (Stefan Bühler) login with one click, Miele sends the browser back to ioBroker; copying the address is the fallback
* (Stefan Bühler) every interruption of the connection is logged with its cause
* (Stefan Bühler) the settings page shows the login state and can take over the client ID of mielecloudservice
* (Stefan Bühler) switches stay up to date after a restart and do not flicker after a command; a login is only given up after repeated rejections

## License
MIT License

Copyright (c) 2026 Stefan Bühler <iobroker@mailcarrier.ch>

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