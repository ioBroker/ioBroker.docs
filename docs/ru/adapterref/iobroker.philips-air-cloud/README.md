---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/README.md
title: ioBroker.philips-air-cloud
hash: blIfmV83m/9oZzpgPAGCRCcOGSKVb+waaETjkPLO41A=
---
![Логотип](../../../en/adapterref/iobroker.philips-air-cloud/admin/philips-air.png)

![Тестирование и выпуск](https://github.com/reloxx13/ioBroker.philips-air-cloud/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.philips-air-cloud

Этот форк [ioBroker.philips-air](https://github.com/iobroker-community-adapters/ioBroker.philips-air) добавляет экспериментальную поддержку облака **Philips Air+**. Войдите, используя код подтверждения из письма, и один экземпляр ioBroker обнаружит устройства в вашем аккаунте. Каждое поддерживаемое устройство получает собственные состояния, индикатор подключения и доступные элементы управления. Адаптер автоматически обновляет токены доступа.

Также доступны локальные подключения по HTTP и зашифрованному CoAP для совместимых устройств.

[Ссылка на сайт Philips](https://www.philips.de/c-m-ho/luftreiniger-und-luftbefeuchter/kombi)

## Поддерживаемые устройства

### Локальный HTTP / CoAP

Подтверждено на реальном оборудовании: AC2729, AC2889, AC3221, AC3829, AC4236/14, CX3550/01 и CX7550/01. Соответствующую конфигурацию см. в разделе [выбор модели](#which-device-model-should-i-select). Другие классические очистители воздуха могут использовать общее сопоставление `AC2889`; неподдерживаемые локальные устройства запускаются только с режимом чтения `Generic`.

<img src="img/device.png" alt="Philips AC2729 air purifier" width="180">

### Philips Cloud (аккаунт Air+)

Поддержка облака является экспериментальной и использует неофициальный API Philips/Versuni. Изменения в API или учетных данных приложения со стороны поставщика могут прервать подключение или потребовать обновления адаптера.

Один экземпляр Cloud автоматически подключает все устройства, возвращённые аккаунтом. У каждого устройства есть собственное дерево объектов в `devices.<deviceId>`, включающее состояние, элементы управления и индикатор подключения. Профили выбираются автоматически по номеру модели; выбирать устройство или модель не нужно.

Подключение Cloud включает профили для следующих моделей:

| Устройство / семейство | Режимы                                     |
| ---------------------- | ------------------------------------------ |
| AC0650                 | Gentle, Sleep, Turbo                       |
| AC0651                 | Auto, Gentle, Sleep, Turbo                 |
| AC17xx, включая AC1715 | Auto, Скорость 1, Скорость 2, Sleep, Turbo |
| AC0710, AC0720, AC0721 | Gentle, Sleep, Turbo                       |

Работа с облаком подтверждена для AC0651. Остальные перечисленные модели с этим адаптером еще не проверялись. Отдельные элементы управления и сброс фильтров пока требуют подтверждения на реальных устройствах.

Другие модели, возвращаемые аккаунтом, добавляются автоматически, но совместимость не гарантируется. Доступные показания и элементы управления зависят от устройства. См. [Настройка и ограничения облака](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md).

## Использование

Для подключения через аккаунт Air+ выберите **Philips Cloud** и следуйте инструкции [Настройка и ограничения облака](/#/docs/adapterref/iobroker.philips-air-cloud/docs/cloud.md). Войдите, введя адрес электронной почты аккаунта и код подтверждения в настройках адаптера. Пароль от аккаунта не требуется.

Cloud поддерживает несколько устройств аккаунта в одном экземпляре. При использовании **HTTP или CoAP** каждый экземпляр подключает **одно локальное устройство**; для другого устройства создайте отдельный экземпляр.

Для локального подключения по HTTP или CoAP введите IP-адрес или имя хоста вашего устройства. Их можно найти в маршрутизаторе, где устройство часто отображается как `MiCO`. Новые экземпляры по умолчанию используют Philips Cloud. Для локального подключения выберите CoAP для большинства устройств или HTTP для старых устройств, таких как AC2729 и AC3829. Затем выберите модель устройства, чтобы адаптер создал элементы управления, соответствующие вашему устройству. Новый экземпляр запускается с `Generic`: вы получаете все значения только для чтения, но без элементов управления, пока не выберете модель. `Generic` также подходит, если вашей модели нет в списке.
Некоторые устройства передают не все переменные; такие значения остаются пустыми в дереве объектов. Необработанные значения, которые адаптер не распознает, собираются в `unknownStates`.

### Два варианта настройки времени

Оба параметра измеряются в миллисекундах и редко требуют корректировки.

| Параметр                        | По умолчанию | Что он умеет                                                                                                                                                                                                                                                                                                 |
| ------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Таймаут активности              | 30000        | Время, необходимое для обработки одного запроса к устройству до его отмены. В протоколе HTTP это также интервал опроса.                                                                                                                                                                                      |
| Интервал повторного подключения | 30000        | Сколько времени следует подождать перед первой попыткой повторного подключения после неудачной попытки. Последующие неудачи удваивают время ожидания, до пяти минут, чтобы недоступное устройство не подвергалось чрезмерной нагрузке. Время ожидания не должно быть короче, чем время ожидания подключения. |

При использовании CoAP устройство самостоятельно передает свой статус, поэтому опрос не требуется. Некоторые устройства — например, CX7550/01 — могут оставаться в режиме ожидания в течение нескольких часов; в этом случае адаптер проверяет соединение, запрашивая его напрямую у устройства, вместо того чтобы переустанавливать соединение.

### Какую модель устройства мне следует выбрать?

Этот выбор применяется к локальным подключениям HTTP / CoAP. Профили Cloud выбираются автоматически.

| Ваше устройство                                                                                       | Модель для выбора |
| ----------------------------------------------------------------------------------------------------- | ----------------- |
| AC2889 и другие классические очистители, например, AC1214, AC2729, AC2939, AC3059, AC3829 или AC4236. | `AC2889`          |
| AC3221                                                                                                | `AC3221`          |
| AC3421/13 2-в-1 очиститель/увлажнитель                                                                | `AC3421`          |
| AC3737/10 2-в-1 очиститель/увлажнитель воздуха                                                        | `AC3737`          |
| Напольный вентилятор CX3550/01                                                                        | `CX3550`          |
| башенный вентилятор CX7550/01                                                                         | `CX7550`          |
| Что-нибудь еще, или если вы не уверены?                                                               | `Generic`         |

Классические очистители сообщают одни и те же простые ключи (`pwr`, `om`, `mode` и так далее), поэтому одна запись охватывает всё семейство. На реальном оборудовании подтверждены пока следующие модели: AC2729, AC2889, AC3221, AC3421/13, AC3829, AC4236/14, CX3550/01 и CX7550/01. Запись `AC3737` была составлена по полному кадру состояния AC3737/10 (GitHub #407) и затем подтверждена на этом устройстве: показания совпадают с приложением, а запись режима и целевой влажности из ioBroker устройство выполнило. Две особенности именно этого 2-в-1: все три пары фильтров назначены, но не так, как это сделано у других моделей нового поколения. Пара на 4800 ч здесь - фильтр увлажнителя (фитиль), а пара на 2400 ч - воздушный фильтр (`hepaFilter*`); оба назначения подтверждены по процентам, которые показывает приложение. Кроме того, `status.waterTankPresent` действительно означает "резервуар установлен": при установленном, но пустом резервуаре значение остаётся `true`, а при `device.error` оно переключается на `no water`.

Запись `AC3421` получена таким же образом от AC3421/13 (GitHub #423) и подтверждена на этом устройстве: он сообщает те же регистры, что и AC3221, а сверх них - записываемую целевую влажность (40 - 70 %) и третью пару фильтров. При сравнении двух 2-в-1 моделей учитывайте время работы фильтров: они сообщают _одни и те же_ пары регистров с переставленным смыслом. `D05212/D05213` - это элемент увлажнения у AC3421/13 (2400 ч), но HEPA-фильтр у AC3737/10 (2400 ч), а `D05408/D0540E` - HEPA-фильтр у AC3421/13 (9600 ч), но элемент увлажнения у AC3737/10 (4800 ч). Оба назначения сверены с процентами, которые приложение показывает для каждого устройства, поэтому названия фильтров относятся к таблице для конкретной модели, а не к общей.

Здесь возникает вопрос с названиями: `preFilterCleanInHours` отсчитывает 720 ч (30 дней) до следующей очистки предварительного фильтра, но приложение вообще не показывает отдельный предварительный фильтр. На AC3421/13 очистка указана под воздушным фильтром, рядом с оставшимся ресурсом этого фильтра. Так получается потому, что предварительный фильтр - это _слой_ фильтра FY3400, а не самостоятельная деталь. Philips разделяет эти понятия так же, как и адаптер: слой предварительного фильтра - это та часть, которую вы чистите (под краном или пылесосом), тогда как сам фильтр не моется и подлежит замене. Поэтому `preFilter*` - это напоминание об очистке, а `hepaFilter*` - срок службы, даже если приложение показывает оба под одним заголовком.

Номер модели сам по себе ничего не говорит о наборе регистров: AC4236/14 имеет более высокий номер, чем AC3221, но это классическое устройство, и для его работы требуется... `AC2889` Выберите запись, которая соответствует ключам, отображаемым вашим устройством, а не ту, которая наиболее близка по названию.

Если вы не уверены, свяжитесь с нами. `Generic` Сначала посмотрите на исходные ключи ниже. `unknownStates`: простые названия, такие как `pwr` или `pm25` под этим подразумевается классическое устройство, например, клавиши. `D03102` Это означает устройство следующего поколения. Если ваше устройство окажется моделью следующего поколения, которой нет в списке, пожалуйста, создайте заявку с отладочным логом — именно так были добавлены CX7550/01 и AC3221.

Описание семейств подключений приложения, процедур рукопожатия и пути удаленного управления AC0651 см. в [справочнике протокола](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md).

![Объекты](../../../en/adapterref/iobroker.philips-air-cloud/img/objects.png)

## Вентиляторы Philips/Versuni (локальный CoAP)

Используйте один локальный экземпляр на каждый вентилятор и выберите его точную модель. Обе модели поддерживают питание, режим сна, natural breeze, качание и звуковой сигнал, но их необработанные значения команд различаются.

| Устройство                     | Настройка модели | Основные отличия                                                              | Подробное руководство                                                                                             |
| ------------------------------ | ---------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Напольный вентилятор CX3550/01 | `CX3550`         | Скорости 1-3; таймер только для чтения                                        | [Настройка, элементы управления и протокол](/#/docs/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md) |
| башенный вентилятор CX7550/01  | `CX7550`         | Скорости 1-12, AutoAdapt, таймер с возможностью записи, дисплей и температура | [Настройка, элементы управления и протокол](/#/docs/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md) |

**Предупреждение о таймере CX3550:** локальная запись значений таймера может выключить вентилятор. Поэтому адаптер выводит значения таймера CX3550 только для чтения. Управление таймером CX7550 поддерживается.

Дополнительные инструкции по настройке и технические справочники: [Документация](/#/docs/adapterref/iobroker.philips-air-cloud/docs/README.md).

## Кредиты

Благодарим [GermanBluefox](https://github.com/GermanBluefox) за оригинальный адаптер, а также [tt-tom17](https://github.com/tt-tom17), [ioBroker Community Adapters](https://github.com/iobroker-community-adapters) и [участников upstream-проекта](https://github.com/iobroker-community-adapters/ioBroker.philips-air/graphs/contributors) за поддержку и улучшение кода, на котором основан этот форк.

## Changelog
### 2.6.0 (2026-12-14)
- (tt-tom17) Added local AC3421/13 support with a writable humidity target (40–70%), five fan speeds and model-specific filter assignments. Numeric states now include configured minimum, maximum and step values.
- (tt-tom17) AC3221, AC3421 and AC3737 now show combined device warnings in plain text. Cloud devices retain their numeric `statusBits` state.
- (GermanBluefox, tt-tom17, reloxx13) Local and cloud controls now warn when the device keeps reporting a different value after a command. HTTP devices poll again within two seconds.
- (reloxx13) Added a per-device `info.unreachable` indicator for cloud devices. It mirrors the inverse of `info.connection` so existing dashboards and scripts keep working.
- (reloxx13) Short cloud MQTT outages now log at debug level. Longer outages trigger one warning after 60 seconds and a recovery message. Failed initial reads are retried once and reported together.
- (dependabot) Updated nine transitive dependencies, including @grpc/grpc-js, adm-zip and node-forge.
- (reloxx13) Raised the minimum @iobroker/testing version to 6.3.5 for integration tests with js-controller 8.

### 2.5.6 (2026-11-25)
- (reloxx13) Clarified Philips Air+ setup and capabilities in the README and credited upstream contributors.
- (dependabot) Updated the transitive development dependency fast-uri to 3.1.9.

### 2.5.5 (2026-11-25)
- (reloxx13) Corrected ioBroker roles for device reachability, classic fan speed and AC3221 display brightness.

### 2.5.4 (2026-11-24)
- (reloxx13) Corrected the roles for string-valued control options.

### 2.5.3 (2026-11-24)
- (reloxx13) Corrected the Cloud device folder and roles for the device start time and reported fan speed.
- (reloxx13) Encoded unexpected local device attributes as single state ID segments.

### 2.5.2 (2026-11-24)
- (reloxx13) New instances default to Philips Cloud.
- (reloxx13) Fixed a verification button that could keep loading after successful sign-in.

### 2.5.0 (2026-11-24)
- (reloxx13) Added experimental Philips Cloud support with login version diagnostics and automatic network recovery

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 ioBroker <dogafox@gmail.com>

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