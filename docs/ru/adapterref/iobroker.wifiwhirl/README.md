---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.wifiwhirl.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.wifiwhirl.svg
BADGE-Test and Release: https://github.com/WifiWhirl/ioBroker.wifiwhirl/actions/workflows/test-and-release.yml/badge.svg
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.wifiwhirl/README.md
title: WifiWhirl-Adapter - Руководство пользователя
hash: acHO2PMWm4R80WkVICVK1xK7nffDxGDnVN885du2N+U=
---
# WifiWhirl-Адаптер - Руководство пользователя

Это русская версия документации - [🇺🇸 English version](https://github.com/WifiWhirl/ioBroker.wifiwhirl/blob/main/docs/en/README.md)

Адаптер подключает ioBroker к джакузи Bestway® Lay-Z-Spa™, в котором установлен модуль [WifiWhirl](https://wifiwhirl.de). Он использует локальный API модуля; MQTT-брокер или облако не требуются.

Подробная инструкция с скриншотами также доступна на [wifiwhirl.de/Integrationen/iobroker](https://wifiwhirl.de/Integrationen/iobroker).

## 1. Подготовка модуля

1. Обновите модуль до ПО версии **2.1.0 или новее**.
2. Откройте веб-интерфейс модуля и перейдите на страницу **Эксперт**.
3. На карточке **API** включите API.
4. Создайте API-ключ с правом **Чтение и управление** и скопируйте его.

## 2. Установка и настройка адаптера

1. В админке ioBroker откройте **Адаптеры**, найдите **WifiWhirl** и установите его.
2. Создайте экземпляр. Откроется диалог настроек:

![Диалог настроек](../../../de/adapterref/iobroker.wifiwhirl/media/settings.png)

| Отношение        | Описание                                                                                                                                                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Адрес модуля     | IP-адрес или имя хоста, например `192.168.178.42`. Его можно найти в веб-интерфейсе модуля в разделе _Сетевая конфигурация_ или в вашем роутере. Назначьте модулю в роутере статический IP-адрес. |
| Обновлять каждые | Как часто считываются значения, в секундах (5-3600, по умолчанию 10).                                                                                                                             |
| Ключи API        | Ключ из шага 1. Он сохраняется в зашифрованном виде.                                                                                                                                              |

3. Сохранить. Через несколько секунд `wifiwhirl.0.info.connection` перейдет в состояние `true`.

Один экземпляр управляет одним модулем. Для второго джакузи создайте второй экземпляр.

## 3. Состояния

Все состояния находятся в `wifiwhirl.<Instanz>`.

![Дерево объектов](../../../de/adapterref/iobroker.wifiwhirl/media/objects.png)

### control - включение и настройка (доступно для записи)

| Точка данных                 | тип        | Значение                                                                                                                                                                                                                                                   |
| ---------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `control.pump`               | логический | Фильтрующий насос вкл/выкл                                                                                                                                                                                                                                 |
| `control.heater`             | логический | Нагрев вкл/выкл. При включении также включает фильтрующий насос                                                                                                                                                                                            |
| `control.airjet`             | логический | AirJet (пузырьки) вкл/выкл                                                                                                                                                                                                                                 |
| `control.hydrojet`           | логический | HydroJet вкл/выкл (только для насосов с HydroJet)                                                                                                                                                                                                          |
| `control.power`              | логический | Всё джакузи вкл/выкл                                                                                                                                                                                                                                       |
| `control.lock`               | логический | Блокировка кнопок на насосе                                                                                                                                                                                                                                |
| `control.targetTemperature`  | number, °C | Целевая температура, 20-40                                                                                                                                                                                                                                 |
| `control.brightness`         | число      | Яркость дисплея, 0-8                                                                                                                                                                                                                                       |
| `control.ambientTemperature` | число      | Температура наружного воздуха в °C (от -20 до 50), например с вашей метеостанции. WifiWhirl использует её для расчета времени нагрева и Smart Schedule. Начиная с прошивки 2.1.1; не принимается, пока модуль получает данные о погоде из облака WifiWhirl |

Переключатели принимают значения `true`/`false` и `1`/`0`. Недопустимые значения игнорируются и записываются в лог как предупреждение.

### status - текущие значения (только чтение)

| Точка данных                                | тип         | Значение                                                           |
| ------------------------------------------- | ----------- | ------------------------------------------------------------------ |
| `status.waterTemperature`                   | number, °C  | Температура воды                                                   |
| `status.ambientTemperature`                 | number, °C  | Температура наружного воздуха                                      |
| `status.heating`                            | логический  | Нагреватель сейчас нагревает воду                                  |
| `status.targetReached`                      | логический  | Целевая температура достигнута                                     |
| `status.readyInHours`                       | number, h   | Оценка времени, через которое будет достигнута целевая температура |
| `status.error`                              | число       | Код ошибки насоса, 0 = ошибок нет                                  |
| `status.display`                            | нить        | Что отображается на дисплее насоса                                 |
| `status.power`                              | number, W   | Текущая мощность                                                   |
| `status.energyToday` / `status.energyTotal` | number, kWh | Энергия за сегодня / с начала подсчета                             |
| `status.costToday` / `status.costTotal`     | число       | Стоимость за сегодня / всего, как рассчитано модулем               |

### maintenance - когда в последний раз выполнялось

| Точка данных                                                  | тип    | Значение                          |
| ------------------------------------------------------------- | ------ | --------------------------------- |
| `maintenance.chlorine`                                        | Дата   | Последнее добавление хлора        |
| `maintenance.filterCleaned`                                   | Дата   | Фильтр в последний раз очищен     |
| `maintenance.filterChanged`                                   | Дата   | Фильтр в последний раз заменен    |
| `maintenance.waterChanged`                                    | Дата   | Вода в последний раз заменена     |
| `maintenance.done.chlorine` … `maintenance.done.waterChanged` | Кнопка | Нажмите = задача выполнена сейчас |

Пустая дата означает "никогда не выполнялось".

### waterQuality - параметры воды (доступно для записи)

| Точка данных                | Единица | Значение           |
| --------------------------- | ------- | ------------------ |
| `waterQuality.ph`           | -       | Значение pH, 0-14  |
| `waterQuality.chlorine`     | mg/l    | Свободный хлор     |
| `waterQuality.cyanuricAcid` | mg/l    | Цианурovaя кислота |
| `waterQuality.alkalinity`   | mg/l    | Общая щелочность   |

Состояния показывают последнее измерение, сохраненное в модуле. Если вы запишете значение, оно будет сохранено как новое измерение.

### smartSchedule - нагрев до определенного времени

Модуль сам рассчитывает, когда начать нагрев, чтобы к целевому времени вода имела целевую температуру.

| Точка данных                      | Доступно для записи | Значение                                                                                                          |
| --------------------------------- | :-----------------: | ----------------------------------------------------------------------------------------------------------------- |
| `smartSchedule.targetTime`        |          ✓          | Целевое время в формате `JJJJ-MM-TT HH:MM`, например `2026-12-24 19:00`, часовой пояс компьютера с ioBroker       |
| `smartSchedule.targetTemperature` |          ✓          | Целевая температура, 20-40 °C (по умолчанию 38)                                                                   |
| `smartSchedule.afterTarget`       |          ✓          | После целевого времени: 0 = всё выключить, 1 = только фильтрующий насос, 2 = нагреватель поддерживает температуру |
| `smartSchedule.start`             |          ✓          | Кнопка: отправляет расписание в модуль                                                                            |
| `smartSchedule.cancel`            |          ✓          | Кнопка: отменяет действующее расписание                                                                           |
| `smartSchedule.active`            |          -          | Расписание выполняется                                                                                            |
| `smartSchedule.heatingStart`      |          -          | Когда модуль начнет нагрев                                                                                        |

Три поля сами по себе ничего не делают. Расписание отправляется только после нажатия `smartSchedule.start`. Если какое-то значение неверно (неправильный формат, время в прошлом, температура вне диапазона 20-40 °C), в логе появится "Smart Schedule not started" с указанием причины.

### info

| Точка данных      | Значение                                                      |
| ----------------- | ------------------------------------------------------------- |
| `info.connection` | Адаптер подключен к модулю                                    |
| `info.firmware`   | Версия ПО модуля                                              |
| `info.model`      | Модель насоса                                                 |
| `info.rssi`       | Уровень Wi-Fi-сигнала модуля в dBm (лучше, чем -70, - хорошо) |

## 4. Примеры

### JavaScript

Нагреть воду к вечеру и сообщить, когда вода будет готова:

```js
setState('wifiwhirl.0.smartSchedule.targetTime', '2026-12-24 19:00');
setState('wifiwhirl.0.smartSchedule.targetTemperature', 38);
setState('wifiwhirl.0.smartSchedule.afterTarget', 2);
setState('wifiwhirl.0.smartSchedule.start', true);

on({ id: 'wifiwhirl.0.status.targetReached', val: true, change: 'ne' }, () => {
    log('Der Whirlpool ist bereit');
});
```

Внести добавление хлора:

```js
setState('wifiwhirl.0.maintenance.done.chlorine', true);
```

### Blockly

Используйте блок **steuere** (действия) с состояниями выше, например _steuere wifiwhirl.0.control.heater mit true_. Для кнопок достаточно один раз записать `true`.

### VIS-2

Готовое немецкое представление находится в репозитории: [vis-2/whirlpool-view.de.json](https://github.com/WifiWhirl/ioBroker.wifiwhirl/blob/main/vis-2/whirlpool-view.de.json). В редакторе VIS-2 создайте представление, выберите _Импортировать представление_ и вставьте содержимое файла. Оно использует экземпляр `wifiwhirl.0`.

## 5. Поиск неисправностей

Адаптер сообщает о проблеме один раз и повторяет сообщение только тогда, когда оно меняется. Сообщения в логе на английском языке:

| Сообщение в логе                                       | Причина и решение                                                                         |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Please enter the IP address or host name …             | В настройках нет адреса или он неверный. Введите только адрес, например `192.168.178.42`. |
| Please enter an API key …                              | В настройках не указан API-ключ.                                                          |
| API key wrong or deleted                               | Такого ключа в модуле нет (больше). Создайте новый и введите его.                         |
| … the key needs "read and control"                     | Ключ может только читать. Создайте ключ с правом "Чтение и управление".                   |
| no API found: the module needs software 2.1.0 or newer | Обновите модуль или проверьте адрес.                                                      |
| too many wrong API keys, the module waits 30 seconds   | Модуль блокируется после нескольких неверных ключей. Исправьте ключ и подождите.          |
| no answer within 8 seconds                             | Модуль недоступен: проверьте адрес, уровень Wi-Fi-сигнала (`info.rssi`) и электропитание. |
| Command … failed                                       | Модуль отклонил команду или не ответил; значение в ioBroker не меняется.                  |

**Значения не меняются после команды:** адаптер повторно считывает значения через 1,5 с после команды. Если насос не принял команду, вернется старое значение.

**Веб-интерфейс модуля работает медленно:** модуль всегда обрабатывает только одно соединение одновременно.
Если вы часто пользуетесь веб-интерфейсом, увеличьте интервал в настройках адаптера.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

* (WifiWhirl) New writable state `control.ambientTemperature`: set the outside temperature, e.g. from a weather station (needs firmware 2.1.1)

### 0.1.4 (2026-11-22)

* (WifiWhirl) User guide in English and German (`docs/en`, `docs/de`) with screenshots, linked via `common.docs`
* (WifiWhirl) README restructured, development notes moved to `DEVELOPMENT.md`

### 0.1.3 (2026-11-22)

* "After the target time" labels are English only
* VIS-2 view in English, German view kept as `whirlpool-view.de.json`
* WiFi signal uses the role `value.rssi`
* Switches only accept true/false/1/0, the text "false" no longer switches on
* A failing poll can no longer leave an unhandled promise rejection

### 0.1.2 (2026-11-19)

* State names in all ioBroker languages
* Water quality values are writable, so they now use the role `level`
* "Never" and "no schedule" leave a state empty instead of writing null

### 0.1.1 (2026-11-19)

* package.json: repository URL in the form npm expects
* Dependabot no longer proposes TypeScript major updates (typescript-eslint only supports TypeScript < 6.1)

### 0.1.0

* first version: values, control, water quality, maintenance and Smart Schedule via the module API (software 2.1.0+), no MQTT broker needed

## License

Copyright (c) 2026 WifiWhirl <info@wifiwhirl.de>

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU General Public License version 3 as published by the Free
Software Foundation, the same license as the WifiWhirl module software.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See [LICENSE](LICENSE) for the full text.