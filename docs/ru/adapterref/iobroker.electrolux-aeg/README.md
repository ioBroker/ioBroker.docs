---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.electrolux-aeg/README.md
title: ioBroker.electrolux-aeg
hash: JHz9M6xTbLfOeVBLj7XUpbIkpekzAjOBiQuK/B3VvMo=
---
![Логотип](../../../en/adapterref/iobroker.electrolux-aeg/admin/electrolux-aeg.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.electrolux-aeg.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.electrolux-aeg.svg)
![Количество установок](https://iobroker.live/badges/electrolux-aeg-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/electrolux-aeg-stable.svg)
![NPM](https://nodei.co/npm/iobroker.electrolux-aeg.png?downloads=true)
![Тестирование и выпуск](https://github.com/TA2k/ioBroker.electrolux-aeg/workflows/Test%20and%20Release/badge.svg)

# ioBroker.electrolux-aeg

## адаптер electrolux-aeg для ioBroker

Адаптер для Electrolux и AEG

Управление поддерживаемыми приборами осуществляется через официальные сервисы [Electrolux](https://www.electrolux.com/) и [AEG](https://www.aeg.com/) для подключенных устройств.

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Авторизоваться

1. Введите адрес электронной почты и пароль учетной записи, которую вы используете в приложении Electrolux или AEG.
2. В поле **«Название приложения»** выберите приложение, к которому принадлежит учетная запись. Учетная запись Electrolux не будет входить в систему, если выбрано приложение AEG, и наоборот.
3. Нажмите **«Проверить вход»** . Система проверяет значения на странице без сохранения и сообщает, неверны ли адрес электронной почты или пароль, отказала ли служба учетных записей во входе по другой причине или не ответила. Для работы кнопки необходимо, чтобы экземпляр системы был запущен.
4. Сохранить. Рядом с кнопкой « **Подключение** » отображается информация о том, подключен ли экземпляр.

Если при запуске не удаётся выполнить вход в систему, в журнале указывается, что следует проверить. Адаптер не повторяет попытку входа в систему при первой неудачной попытке; перезапустите экземпляр после устранения причины.

## Контроль

electrolux-aeg.0.XXXX.remote

Двойная духовка имеет кнопки для каждой камеры, например `remote.upperOven_START` и `remote.bottomOven_STOPRESET`.

## Настройки

electrolux-aeg.0.XXXX.control

Каждая доступная для записи возможность, которую сообщает прибор, становится состоянием в этом канале: выпадающие списки для возможностей с фиксированным набором значений, переключатели для возможностей ВКЛ/ВЫКЛ, числа с допустимым диапазоном и кнопки для команд, которые только записываются. Возможности, вложенные в контейнер, называются `container_capability`, например `userSelections_analogTemperature`. Пределы температуры духовки и доступные значения, например температуры и скорости отжима стиральной машины, зависят от выбранной программы. `startTime` и `stopTime` указываются в секундах и остаются пустыми, пока ничего не задано; чтобы сбросить их, запишите `-1` или пустое значение (`null`). Запись состояния отправляет изменение на прибор, а значение затем возвращается от прибора при следующем обновлении.

Большинство бытовых приборов принимают только команды, в том числе `remote.START` После того, как функция дистанционного запуска была активирована на самом устройстве, адаптер не может её включить; он регистрирует предупреждение, когда устройство сообщает, что дистанционное управление выключено.

Для некоторых моделей облако отклоняет некоторые настройки. В этом случае запись регистрируется как предупреждение, и состояние возвращается к сообщенному значению; используйте `remote.CustomCommand` в этом случае отправить необработанные данные.

## Статус

electrolux-aeg.0.XXXX.status

## Живые мероприятия

electrolux-aeg.0.XXXX.events

## Производные состояния

Адаптер вычисляет несколько вспомогательных состояний на основе исходных данных, поэтому скриптам это делать не нужно. Они располагаются рядом с исходными значениями. `electrolux-aeg.0.XXXX.status`:

| Состояние       | Значение                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `running`       | Программа выполняется. `PAUSED`, `DELAYED_START`, `PREHEATING`, `RINSE_HOLD` и `WRINKLE_GUARD` считаются выполняющимися.                                                                                                                                                                                                                                                                                                                            |
| `finishTime`    | Расчетное время окончания текущей программы в миллисекундах с начала эпохи (Unix time). Пусто, если программа не запущена или прибор не сообщает оставшееся время. Духовка сообщает его только после того, как на приборе задана продолжительность приготовления; таймер кухни в облако не передается. При отложенном старте значение включает время ожидания. Перезаписывается только тогда, когда расчетное время изменяется более чем на минуту. |
| `cycleFinished` | `true` для единственного обновления, в котором программа остановилась. Срабатывает при изменении `true`. Не позволяет определить, завершилась ли программа или была прервана вручную: прибор сообщает оба случая одинаково, поэтому не используйте это как признак того, что "блюдо готово".                                                                                                                                                        |

Двойная духовка имеет их для каждой камеры, например `status.upperOven_running`.

## Состояние системы

Начиная с admin 8.4.0, страница **Health** в admin также показывает то, что известно только этому адаптеру: настройки, с которыми он не может запуститься, вход в систему, который облако отклонило, или сессию, которую облако больше не принимает (для каждого случая указано, что делать), а также все приборы, которые облако сообщает как отключенные. Проблема исчезает из списка, как только она устранена.

## Changelog

### 1.2.0 (2026-12-27)
- Fixed `status.finishTime` for a delayed start: it now includes the wait instead of only the duration of the program.
- Double ovens now have start and stop buttons as well as `running`, `finishTime` and `cycleFinished` for each cavity. The ice maker of a fridge can be switched on and off.
- Target temperatures in Fahrenheit now have the unit °F instead of °C.
- The minimum, maximum and step of an oven temperature now follow the selected program.
- Fixed the settings of washing machines and other appliances that describe them as a path, for example `control.userSelections_analogTemperature`: they are now sent in the form the cloud expects, together with the selected program, and show the value the appliance reports.
- `control.startTime` and `control.stopTime` can now be set to a number of seconds. They only offered the value for "not set" before; write `-1` or `null` to clear them.
- Values and commands an appliance marks as disabled are no longer offered. Their buttons, and settings that could not be sent, are removed on the first start.
- The values on offer, for example temperatures and spin speeds, now follow the selected program.
- The adapter now asks the cloud once more shortly after a program should have ended, so `status.cycleFinished` no longer waits for the next update when the cloud does not report the end.
- The live connection is now checked every five minutes and replaced when it no longer answers.

### 1.1.0 (2026-12-21)
- The page **Health** of admin 8.4.0 and later now shows settings the adapter cannot start with, a failed login or a session the cloud no longer accepts, and appliances that are not connected to the cloud.

### 1.0.1 (2026-12-07)
- A failed login now says what to check instead of "Login failed #1" or "Login failed #2": a wrong email or password or the wrong app, another account problem, or no answer from the account service, each with the restart that follows.
- Added a **Test login** button to the settings page. It checks email, password and the app with the values on the page before saving. The page also shows whether the instance is connected.
- Updated axios to 1.22.0 and ws to 8.23.1.

### 1.0.0 (2026-09-04)

- Breaking: WebSocket updates no longer create a second object tree. Values from `<appliance>.properties.*` now live under `<appliance>.status.*`, and the old tree is deleted on the first start. Update scripts, aliases, VIS and history settings.
- Breaking: `status.finishTime` is a number in milliseconds since the epoch instead of an ISO 8601 string, and `status.timeToEndMinutes` is gone - `status.properties.reported.timeToEnd` carries the remaining time in seconds with a role and a unit.
- Breaking: removed the `status.properties.metadata` tree and the empty `desired` / `metadataDesired` halves of the cloud shadow. The metadata timestamps froze after the first poll; instead every start now stamps the reported values with the moment the appliance changed them.
- Breaking: the enums of the capability document are one JSON list state instead of an empty channel per value, 140 objects on one oven. The empty channels of an older version are removed on the first start.
- Added the derived states `status.running`, `status.finishTime` and `status.cycleFinished`.
- Added a `control` channel with a writable state for every writable capability, so settings no longer have to be sent as a hand written `remote.CustomCommand` payload.
- Well known reported values now carry a role and a unit, so the type detector, VIS and the history adapters can use them.
- The session is kept in the instance data directory and reused after a restart, so a restart no longer needs a new login. The file holds the tokens only, with owner only permissions.
- WebSocket pushes now update the status tree with every derived and control state, not only the `events` channel, and an upgrade the cloud rejects with a 403 refreshes the access token instead of retrying with the dead one. Connect, close and reconnect moved to `debug`, the cloud drops an idle connection every ten minutes.
- Buttons below `remote` are released after the press, `Refresh` in particular stayed pressed for good. Control states the appliance does not report, such as `targetFoodProbeTemperatureC` without a probe, are initialized as empty.
- The network interface commands never become control states - one of them unregisters the appliance from the account - and a command is logged with a warning when the appliance reports remote control as switched off.
- Failures no longer take credentials or the instance with them: a failed request logs neither the Authorization header nor the password, an answer that does not carry what the next step reads is reported instead of ending in a TypeError, the update interval and the appliance brand are validated, and an error while a WebSocket message or a state change is processed is logged instead of ending the adapter process.
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

### 0.0.14 (2026-08-06)

- Button states (`remote.Refresh`, `remote.START`, `remote.STOPRESET`) are now write-only (`read: false`) as required by the ioBroker state role specification.
- Sanitize remote command names coming from the cloud API before using them as object IDs; the raw command name is still sent to the API.
- Redact WebSocket debug logs instead of logging the raw payload.
- Await the logout request during unload and give it a shorter timeout than regular requests.
- Update axios to 1.19.0.

Older changes are documented in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2023-2026 TA2k <tombox2020@gmail.com>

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