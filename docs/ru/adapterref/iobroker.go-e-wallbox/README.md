---
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.go-e-wallbox/README.md
title: ioBroker.go-e-wallbox
hash: 3mTOcehqvfh+3VNb1KKSR+aU/A2K3AbfE9f8yJDy+PQ=
---
![логотип](../../../de/admin/go-e-wallbox.png)

# ioBroker.go-e-wallbox

[English](https://github.com/BenZ-ITS/ioBroker.go-e-wallbox/blob/main/README.md) · **Русский**

> **Статус:** этот адаптер поддерживается только для собственных нужд автора. Он не указан в каталоге адаптеров ioBroker, а npm-пакет помечен как устаревший («deprecated») и новые версии не выпускаются. Сообщения об ошибках и пожелания по функциям приветствуются на [GitHub](https://github.com/BenZ-ITS/ioBroker.go-e-wallbox/issues). Если вам нужен готовый адаптер для go-e, выберите один из адаптеров из списка адаптеров ioBroker.

Легковесное зеркало данных устройств для зарядных станций **go-e Charger** (Wallbox).

Адаптер предоставляет значения официального локального HTTP API v2 в виде состояний ioBroker - для чтения и, где API это позволяет, для записи. Он не содержит **собственной логики зарядки**: ни регулирования по излишкам, ни расписаний. Что будет делать wallbox, решаете вы, ваши собственные скрипты или сама wallbox.

Это независимый проект, написанный с нуля по [официальной документации API go-e](https://github.com/goecharger/go-eCharger-API-v2). Он никак не связан с go-e GmbH ([сайт производителя](https://go-e.com/de-de/)).

## Для чего он предназначен

Используйте этот адаптер, если вам нужен прямой доступ к wallbox - например, к принудительно установленному состоянию (`frc`), к лимиту энергии, заданному в приложении (`dwo`), или к причине, по которой wallbox сейчас заряжает или не заряжает (`modelStatus`), - и вы хотите использовать собственную логику. Любой ключ API без собственного состояния можно указать в разделе «Дополнительные ключи API», и тогда он появится в `raw`.

Если вам нужно готовое регулирование излишков PV, лучшим выбором будет адаптер со встроенным управлением.

## Требования

- Зарядная станция go-e Charger с **локальным HTTP API v2** (включается в приложении go-e).
- Node.js 22 или новее, js-controller 6.0.11 или новее, Admin 7.6.20 или новее.

> **Проверено на:** go-eCharger **V4**, прошивка **60.5** - чтение, запись изменённого значения, отклонение недопустимых значений и принятие изменений из приложения go-e. **Другие модели и версии прошивки не проверялись.** Другие устройства с локальным HTTP API v2, вероятно, будут работать, но в них могут отсутствовать состояния или они могут вести себя иначе.

Wallbox, которые поддерживают только старый API v1 (более старое оборудование), не поддерживаются.

## установка

### 1. Подготовка wallbox

В приложении go-e включите **локальный HTTP API v2**. Задайте wallbox в роутере фиксированный IP-адрес или используйте её имя хоста.

### 2. Установка адаптера

Адаптер не указан в каталоге адаптеров ioBroker. Он устанавливается из файла пакета (`.tgz`):

1. Загрузите файл пакета `iobroker.go-e-wallbox-<Version>.tgz` из релизов этого репозитория. Не переименовывайте файл: ioBroker определяет имя адаптера по имени файла. Собрать пакет самостоятельно можно так, как описано в [DEVELOPMENT.md](https://github.com/BenZ-ITS/ioBroker.go-e-wallbox/blob/main/DEVELOPMENT.md#installing-a-package-file).
2. Откройте **Адаптеры** и включите **экспертный режим** (значок головы внизу бокового меню). Он действует только для текущей сессии браузера.
3. На панели нажмите на **значок GitHub** («Установить из собственного URL») и выберите одну из вкладок:
   - **Из файла**: выберите `.tgz` на своём компьютере.
   - **Пользовательский**: укажите адрес `.tgz`, доступный хосту ioBroker, или путь к файлу на хосте ioBroker. Версии до 0.1.5 также есть на npm: `https://registry.npmjs.org/iobroker.go-e-wallbox/-/iobroker.go-e-wallbox-<Version>.tgz`. Адреса на `github.com`, в том числе ссылка на загрузку релиза GitHub, отклоняются («Cannot install from GitHub»); такие файлы скачайте и выберите **Из файла**.
4. Оставьте отмеченным пункт «Создать экземпляр, если ещё нет» и нажмите **Установить**. Красное предупреждение в диалоге появляется при каждой установке вне официального каталога.

То же самое можно сделать в командной строке хоста ioBroker:

```bash
iobroker url /pfad/zu/iobroker.go-e-wallbox-<Version>.tgz
iobroker add go-e-wallbox
```

Установка напрямую по адресу репозитория GitHub **не работает**: репозиторий содержит только исходники на TypeScript, а скомпилированный код находится в файле пакета.

### 3. Настройка экземпляра

1. Откройте **Экземпляры** и перейдите к настройкам `go-e-wallbox.0`.
2. Создайте для каждой wallbox отдельную строку с IP-адресом или именем хоста.
3. Для первого запуска рекомендуется отметить **Режим только чтения**. Тогда адаптер только читает данные.
4. Сохраните настройки. В логе для каждой wallbox появится `connected`, а состояния появятся в `go-e-wallbox.0.<Seriennummer>`.
5. Чтобы управлять wallbox через состояния, снимите отметку с режима только чтения.

Если wallbox недоступна, в логе указана причина. `HTTP 404` означает, что локальный HTTP API v2 не включён.

### Обновлять

Установите файл пакета новой версии тем же способом. Экземпляр и настройки сохранятся.

### Удаление

Удалите экземпляр на странице **Экземпляры**, затем удалите адаптер на странице **Адаптеры** или выполните на хосте `iobroker del go-e-wallbox`.

## конфигурация

| Отношение                | Значение                                                                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Wallboxen                | Одна строка на каждую wallbox: IP-адрес или имя хоста и необязательное имя                                 |
| Интервал запроса         | Секунды между двумя запросами состояния (по умолчанию 5). Wallbox выполняет свою логику один раз в секунду |
| Тайм-аут на запрос       | Секунды, по истечении которых запрос считается неудачным (по умолчанию 4)                                  |
| Режим только чтения      | Адаптер никогда ничего не отправляет на wallbox. Записанные состояния возвращаются к сообщённому значению  |
| Дополнительные ключи API | Ключи из документации API через запятую; они отображаются без обработки в `raw`                            |

## Точки данных

Для каждой wallbox создаётся устройство, названное по её серийному номеру: `go-e-wallbox.0.<Seriennummer>.…`. Состояние создаётся только в том случае, если прошивка действительно передаёт соответствующий ключ.

| Точка данных                                         | Ключи API               | Доступно для записи | Значение                                                                                                                 |
| ---------------------------------------------------- | ----------------------- | :-----------------: | ------------------------------------------------------------------------------------------------------------------------ |
| `info.online`                                        | –                       |                     | Wallbox ответила на последний запрос                                                                                     |
| `info.serial` / `model` / `firmware` / `variant`     | `sse` `typ` `fwv` `var` |                     | Идентификатор устройства                                                                                                 |
| `info.friendlyName`                                  | `fna`                   |          ✔          | Название устройства                                                                                                      |
| `info.rssi`                                          | `rssi`                  |                     | Уровень сигнала Wi-Fi в дБм                                                                                              |
| `info.uptime`                                        | `rbt`                   |                     | Минут с момента запуска                                                                                                  |
| `car.state`                                          | `car`                   |                     | 1 = нет автомобиля, 2 = заряжается, 3 = ожидает автомобиль, 4 = готово, 5 = ошибка                                       |
| `car.connected`                                      | `car`                   |                     | `true` при статусе автомобиля 2, 3 и 4                                                                                   |
| `car.chargedEnergy`                                  | `wh`                    |                     | Вт·ч с момента подключения                                                                                               |
| `car.cableCurrentLimit`                              | `cbl`                   |                     | Ограничение тока кабеля в А                                                                                              |
| `car.cableLock`                                      | `cus`                   |                     | Состояние блокировки кабеля                                                                                              |
| `charging.allowed`                                   | `alw`                   |                     | Автомобилю сейчас разрешено заряжаться                                                                                   |
| `charging.reason`                                    | `modelStatus`           |                     | Причина, по которой зарядка выполняется или не выполняется (принудительное состояние, лимит энергии, переключение фаз …) |
| `charging.forceState`                                | `frc`                   |          ✔          | 0 = нейтрально, 1 = выкл, 2 = вкл                                                                                        |
| `charging.current`                                   | `amp`                   |          ✔          | Запрошенный ток зарядки в А (6–32)                                                                                       |
| `charging.currentLimit`                              | `ama`                   |          ✔          | Верхняя граница тока зарядки в А                                                                                         |
| `charging.allowedCurrent`                            | `acu`                   |                     | Ток, который автомобиль сейчас может потреблять                                                                          |
| `charging.phaseSwitchMode`                           | `psm`                   |          ✔          | 0 = автоматически, 1 = принудительно 1 фаза, 2 = принудительно 3 фазы                                                    |
| `charging.energyLimit`                               | `dwo`                   |          ✔          | Лимит энергии на каждый сеанс зарядки в Вт·ч; `0` = без лимита                                                           |
| `charging.logicMode`                                 | `lmo`                   |          ✔          | 3 = стандартный (Basic), 4 = Awattar (Eco), 5 = автоматическая остановка (Daily Trip)                                    |
| `charging.error`                                     | `err`                   |                     | Код ошибки                                                                                                               |
| `energy.power`, `energy.powerL1…L3`                  | `nrg`                   |                     | Мощность зарядки в Вт, общая и по каждой фазе                                                                            |
| `energy.voltageL1…L3`                                | `nrg`                   |                     | Напряжение в В                                                                                                           |
| `energy.currentL1…L3`                                | `nrg`                   |                     | Ток в А                                                                                                                  |
| `energy.total`                                       | `eto`                   |                     | Общая энергия в Вт·ч                                                                                                     |
| `energy.frequency`                                   | `fhz`                   |                     | Частота сети в Гц                                                                                                        |
| `energy.phases`                                      | `pha`                   |                     | Количество фаз, подключенных к автомобилю (0 = контактор разомкнут)                                                      |
| `temperature.sensor1/2`                              | `tma`                   |                     | Температуры в °C                                                                                                         |
| `pv.useSurplus`                                      | `fup`                   |          ✔          | Функция зарядки от излишков PV вкл/выкл                                                                                  |
| `pv.startingPower`                                   | `fst`                   |          ✔          | Пусковая мощность для зарядки от излишков в Вт                                                                           |
| `pv.gridPower` / `pvPower` / `batteryPower`          | `pgrid` `ppv` `pakku`   |                     | Значения мощности, которые Wallbox сейчас известны                                                                       |
| `settings.accessControl`                             | `acs`                   |          ✔          | 0 = открыто, 1 = ожидание                                                                                                |
| `settings.cableUnlock`                               | `ust`                   |          ✔          | 0 = обычно, 1 = автоматически разблокировать, 2 = всегда блокировать                                                     |
| `settings.ledBrightness`                             | `lbr`                   |          ✔          | 0–255                                                                                                                    |
| `settings.minChargingCurrent`                        | `mca`                   |          ✔          | Минимальный ток зарядки в А                                                                                              |
| `settings.awattarMaxPrice`                           | `awp`                   |          ✔          | Максимальная цена в режиме Eco в ct                                                                                      |
| `settings.automaticStopEnergy` / `automaticStopTime` | `ate` `att`             |          ✔          | Daily Trip: энергия в Вт·ч и время в секундах с полуночи                                                                 |
| `raw.<Schlüssel>`                                    | произвольно             |                     | Дополнительные ключи; объекты и списки в виде текста JSON                                                                |

### Писать

Установить записываемое состояние с помощью `ack = false`. Адаптер проверяет значение, отправляет его в Wallbox и через секунду заново считывает статус. Состояние подтверждается значением, которое сообщает Wallbox. Если значение недопустимо, Wallbox его отклоняет или она недоступна, в журнал записывается предупреждение, и состояние возвращается к последнему сообщенному значению.

Измеренные значения округляются (мощность и напряжение до целых чисел, ток до 0,1 А), а состояния обновляются только при изменении значений. Поэтому короткий интервал опроса не перегружает систему.

## Разработка

См. [DEVELOPMENT.md](https://github.com/BenZ-ITS/ioBroker.go-e-wallbox/blob/main/DEVELOPMENT.md) (на английском языке).

## Изменения и лицензия

Журнал изменений и текст лицензии (MIT) находятся в [английском Readme](https://github.com/BenZ-ITS/ioBroker.go-e-wallbox/blob/main/README.md#changelog).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- New versions are published as GitHub releases only (package file attached), no longer on npm.

### 0.1.5 (2026-11-29)

- `settings.ledBrightness` now has the role `level` (the wallbox uses 0–255, not percent), `pv.useSurplus` the role
  `switch.enable`
- Errors in background tasks (polling, restoring a refused value) are logged instead of restarting the adapter
- German readme moved to `doc/de/`, development notes to `DEVELOPMENT.md`; the documentation is registered in
  `io-package.json`
- Updated the test framework (`@iobroker/testing` 6.3.4)

### 0.1.4 (2026-11-17)

- State and channel names in all languages of ioBroker
- States are no longer set to `null` when the wallbox reports no value; they keep their last value and are only
  created once the wallbox delivers one
- `info.friendlyName` now has the role `text` (it is writable), `info.rssi` the role `value.rssi`
- Additional API keys that differ only in upper/lower case are used once
- Link to the manufacturer website in the readme

### 0.1.3 (2026-11-14)

- Settings page, title and description in all languages of ioBroker
- Requires admin 7.6.20 or newer
- Published with npm provenance

### 0.1.2 (2026-11-14)

- Renamed to `go-e-wallbox` (package `iobroker.go-e-wallbox`)
- Tested on Linux, Windows and macOS with Node.js 22, 24 and 26

### 0.1.1

- Fix: `energy.phases` showed 0 while charging; it now counts the phases switched to the car (`pha`)

### 0.1.0

- Initial release: local HTTP API v2, multiple wallboxes, read and write access, read-only mode

## License

MIT License

Copyright (c) 2026 ben <go-e-wallbox@e-bin.de>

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