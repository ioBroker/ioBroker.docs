---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.sma-echarger.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.sma-echarger.svg
BADGE-Number of Installations: https://iobroker.live/badges/sma-echarger-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/sma-echarger-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.sma-echarger.png?downloads=true
BADGE-Test and Release: https://github.com/SpongeTroN86/ioBroker.sma-echarger/workflows/Test%20and%20Release/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sma-echarger/README.md
title: ioBroker.sma-echarger
hash: lDqIOPYGH4etXsj7DZ7D3PT7YgHIRhkbdD71wQm2/L0=
---
![Логотип](../../../de/admin/sma-echarger.png)

# IoBroker.sma-echarger
[Документация на английском языке](https://github.com/SpongeTroN86/ioBroker.sma-echarger/blob/master/README.md)

## Адаптер SMA eCharger для ioBroker
Этот адаптер подключает ваш **SMA eCharger** (например, EVC22-3AC-20) к ioBroker локально через интерфейс HTTPS-JSON. Он позволяет считывать текущие измерения, контролировать параметры устройства, а также напрямую управлять режимом зарядки и ограничениями мощности.

### Функции
* **Текущие измерения (`Live.*`):** текущая мощность зарядки (`chargingPower`), общая энергия и энергия сеанса зарядки (`totalEnergy`, `sessionEnergy`), рассчитанный запас хода, полученный при зарядке (`sessionRange` в км на основе сохраненного в настройках расхода автомобиля), состояние автомобиля и зарядки (`vehicleStatus`), состояние устройства (`deviceStatus`), а также токи фаз (`currentL1`-`currentL3`) и напряжения фаз (`voltageL1`-`voltageL3`).
* **Автоматическое определение прав и очистка:** При запуске адаптер автоматически проверяет, какие параметры доступны для записи для указанной учетной записи (*Оператор* или *Установщик*). Создаются только разрешенные состояния `Control.*`, а уже существующие объекты автоматически удаляются из дерева объектов, если права понижаются.
* **Параметры устройства (`Parameter.*` / Экспертный режим):** Чтобы дерево объектов оставалось наглядным, необработанные параметры SMA по умолчанию сохраняются только в виде JSON в `Debug.All_Parameters`. С помощью опции **Экспертный режим** в настройках экземпляра при необходимости можно создать все состояния `Parameter.*` в дереве объектов (при отключении этой опции или при переключении с роли «Установщик» на «Оператор» они также автоматически удаляются).

* **Управление (`Control.*`):**
* Переключение режима зарядки (`Control.chargingMode`: быстрая зарядка, избыток PV, зарядка с заданной целью, остановка).
* Настройка максимальной активной мощности (`Control.inverterMaxPower` / `Control.inverterMaxPowerIn`) и максимального тока зарядки (`Control.chargingCurrentLimit`, 6-32 А).
* Переключение разрешения зарядки (`Control.chargingRelease`) и блокировка зарядки (`Control.chargingLock`).
* **Зарядка с целевым значением (`Control.plan*`):**
1. Задайте требуемое количество энергии в кВт·ч через `Control.planTargetEnergy` (`Parameter.Chrg.Plan.En`). В качестве альтернативы можно просто указать желаемый запас хода в км через `Control.planTargetRange`, и необходимое количество кВт·ч будет автоматически рассчитано и установлено на основе сохранённого расхода вашего автомобиля. **Примечание:** Целевое количество энергии (`> 0`) не должно быть меньше энергии, уже загруженной в текущем сеансе (`Live.sessionEnergy` / 1000), так как иначе Wallbox прервёт зарядку и переключится на запасной режим *PV-излишек* (адаптер обрабатывает это автоматически).
2. **Либо** оставшееся время в минутах через `Control.planDuration` (`DurTmm`), **либо** фиксированное целевое время через `Control.planStopTime` (`StopTm`, Unix-временная метка в секундах). В качестве альтернативы можно просто указать понятную дату (`DD.MM.YYYY HH:MM` или `YYYY-MM-DD HH:MM`) в `Control.planTargetTimeInput`, и временная метка будет рассчитана и установлена автоматически.
3. `Control.chargingMode` (`Parameter.Chrg.ActChaMod`) установите на `4720` (*Зарядка с целевым значением*), чтобы запустить план зарядки.
* Встроенная защита на 5 секунд (ограничение частоты) для каждого параметра, фильтр дубликатов, а также автоматический сброс к текущему значению Wallbox при заблокированных командах.

### Конфигурация
1. Откройте настройки экземпляра адаптера в панели администратора ioBroker.
2. Введите локальный **IP-адрес** вашего SMA eCharger.
3. Укажите **имя пользователя** (`user` для чтения данных либо `admin` или учетную запись установщика, если нужно записывать параметры мощности, например `WMax`) и **пароль**.
4. Укажите желаемый **интервал опроса** в секундах (по умолчанию: `15` секунд).
5. При необходимости включите **экспертный режим**, если все необработанные параметры (`Parameter.*`) должны быть созданы в дереве объектов.
6. При желании можно задать **расход автомобиля (кВт·ч/100 км)** (по умолчанию: `18`, значение `0` отключает расчёт запаса хода), чтобы автоматически рассчитывать запас хода после зарядки (`Live.sessionRange`) и задавать планы зарядки непосредственно в километрах через `Control.planTargetRange`.

### Отказ от ответственности
*SMA* и *eCharger* являются зарегистрированными товарными знаками SMA Solar Technology AG. Данный проект представляет собой независимый адаптер с открытым исходным кодом и не связан с SMA Solar Technology AG.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.5.2 (2026-11-29)
* (SpongeTroN86) Fixed integration test setup by updating `@iobroker/testing` / setting `JS_CONTROLLER_VERSION`
* (SpongeTroN86) Sanitized parameter object IDs strictly to `[a-zA-Z0-9_-]` per segment while preserving channel hierarchy
* (SpongeTroN86) Linked `CHANGELOG_OLD.md` in `README.md`

### 0.5.0 (2026-11-29)
* (SpongeTroN86) Added admin button to manually clean up orphaned `Parameter.*` and `Control.*` states while protecting states with active `common.custom` settings (e.g., History, InfluxDB, SQL)
* (SpongeTroN86) Revoked write permissions (`write: false`) for unauthorized or inactive states on startup instead of automatically deleting them
* (SpongeTroN86) Filtered out sensitive `Parameter.Acs.*` credentials completely from state creation and `Debug.All_Parameters`
* (SpongeTroN86) Sanitized dynamic `Parameter.*` object IDs against `FORBIDDEN_CHARS` and enabled direct writes via `native.channelId`
* (SpongeTroN86) Assigned specific ioBroker state roles (`value.power`, `value.energy`, `value.current`, `value.voltage`, `value.distance`) to `Live.*` states
* (SpongeTroN86) Standardized all log messages, state names, and `jsonConfig` base keys to English

### 0.4.0 (2026-11-22)       
* (SpongeTroN86) Added live session range calculation (`Live.sessionRange`) and target range input (`Control.planTargetRange`) based on vehicle energy consumption
* (SpongeTroN86) Changed `Control.chargingRelease` and `Control.chargingLock` to native `boolean` switches (`role: "switch"`) for better compatibility with visualization adapters like `vis-2`
* (SpongeTroN86) Automatically reset `Control.planTargetRange` to `0` when the charging cable is disconnected (`vehicleStatus === 200111`)

### 0.3.2 (2026-11-21)
* (SpongeTroN86) fix: create missing parent channels (`Debug`, `Control`, and `Parameter.*` sub-channels) in object tree
* (SpongeTroN86) fix: use standard ioBroker state roles (`level`) for writable control states

## License

MIT License

Copyright (c) 2026 SpongeTroN86 <rolf@bunter-waeschekorb.de>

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