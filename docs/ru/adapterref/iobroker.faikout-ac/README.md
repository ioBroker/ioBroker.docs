---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.faikout-ac/README.md
title: ioBroker.faikout-ac
hash: NpJ1XkbEczKy0vEqNUOo7FzUk7KZ1ijx0W0MtrjsIoM=
---
# ioBroker.faikout-ac

![Версия](https://img.shields.io/github/package-json/v/RaW79/ioBroker.faikout-ac)
![Статус](https://img.shields.io/badge/status-beta-orange)
![Лицензия](https://img.shields.io/badge/license-MIT-green)

<p align="right"><a href="https://buymeacoffee.com/raw07" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="40" alt="Buy Me A Coffee"></a></p>

Адаптер ioBroker для **Faikout** - контроллера Daikin на базе ESP32 от [RevK](https://github.com/revk/ESP32-Faikout).

Адаптер подключается к одному или нескольким устройствам Faikout через MQTT и автоматически определяет, какие функции поддерживает каждое устройство. Все соответствующие состояния создаются и поддерживаются в актуальном виде через push-уведомления MQTT. Ручная настройка топиков или состояний не требуется. Датчики, команды управления и параметры устройства доступны непосредственно в ioBroker для использования в скриптах, визуализациях и автоматизациях.

> **Бета.** Успешно протестирован с устройствами Daikin **single-split** и **multi-split**. Отзывы и сообщения о проблемах приветствуются.

## Принципы проектирования

Адаптер взаимодействует с устройствами Faikout через их штатные интерфейсы: MQTT для данных в реальном времени и частично HTTP для обнаружения устройств. **Адаптер не зависит от деталей реализации какой-либо другой платформы.** Уже работающий в сети брокер MQTT используется напрямую, никакой дополнительной инфраструктуры не требуется. Устройство Faikout при этом остается доступным для других платформ автоматизации, что соответствует принципу открытой платформы, а не автономного решения для конкретного устройства.

## Demand Control

В режиме обогрева адаптер автоматически корректирует значение `demand` (ограничение мощности наружного блока) в зависимости от наружной температуры (кривая регулирования с погодной компенсацией). Дополнительные расширения:

- **Boost:** ступенчато увеличивает заданную мощность, когда температура в помещении падает ниже уставки
- **Taper:** линейно уменьшает заданную мощность, когда температура в помещении превышает уставку
- **Guard:** защита от перегрева, переключается на более высокое значение heatback при достижении порога защиты

Результат: равномерная работа компрессора вместо циклических включений и пиков полной нагрузки.

![Настройка Demand Control](../../../en/adapterref/iobroker.faikout-ac/doc/demand-control.png)

## Humidity Control (точка росы)

Адаптер рассчитывает точку росы по температуре и влажности в помещении (датчик Faikout BLE или любое состояние ioBroker). Если запас между температурой в помещении и точкой росы слишком мал или относительная влажность слишком высока, адаптер автоматически переключает устройство в режим осушения (**Dry**). Когда запас снова станет достаточным, включается доработка вентилятора для просушки теплообменника.

- Настраиваемые пороги включения и выключения (запас до точки росы в K, максимальная влажность в %)
- Временное окно, максимальное время работы с принудительной паузой и время доработки вентилятора
- Обнаруживает ручное вмешательство на устройстве и контролирует актуальность данных датчиков

![Настройка Humidity Control](../../../en/adapterref/iobroker.faikout-ac/doc/feuchteregelung.png)

## Поддержка Multi-Split

Несколько внутренних блоков, подключенных к одному наружному блоку, можно объединить в группу. Demand control рассчитывается независимо для каждого внутреннего блока (собственная температура в помещении, собственная кривая), но в качестве нижней границы используется наибольшая минимальная мощность среди всех участников группы. Это не дает наружному блоку слишком сильно снижать мощность, пока другому блоку еще нужна тепловая мощность. Датчик наружной температуры общий для группы.

## Дополнительные функции

- Автоматическое обнаружение устройств (состояния создаются только для активных полей)
- Несколько устройств Faikout на один экземпляр адаптера
- Расписание: времена переключения по дням недели для каждого устройства с несколькими действиями (питание, вентилятор, powerful, уставка, ручное значение demand)
- Внешний датчик температуры: любое состояние ioBroker циклически передается на устройство Faikout как температура в помещении (`env`)

## Требования

- ioBroker с js-controller >= 6.0.11 и Admin >= 7.6.17, Node.js >= 22
- Брокер MQTT (например, Mosquitto), доступный для ioBroker
- Устройство(а) Faikout в локальной сети, публикующие данные в этот брокер

## Установка

Установка через административную панель ioBroker:

1. ioBroker Admin -> **Адаптеры** -> найдите `faikout-ac` -> нажмите **Install**
2. Добавьте экземпляр **Faikout** (`faikout-ac.0`)

## Настраивать

1. Вкладка **MQTT Connection**: укажите хост брокера, порт и учетные данные
2. Вкладка **Devices**: добавьте по одной строке на каждое устройство Faikout (имя и IP-адрес); при необходимости включите флажки **Demand Control** и/или **Humidity Control** для каждого устройства; для систем multi-split назначьте все внутренние блоки одного наружного блока одной и той же группе (A-E)
3. Сохраните настройки, затем нажмите **Discover** для каждого устройства
4. Состояния появятся в разделе `faikout-ac.0.<Name>.*`

## Changelog

### 0.1.992
- Fix MQTT client-ID uniqueness (host-scoped), foreign state read for env sensor, lockmode state sync, English log messages

### 0.1.991
- Fix German string in discovery callback

### 0.1.99
- Fix device connection role (indicator.reachable), consumption role (value.power), preserve common.custom on object update, remove direct install link from doc

### 0.1.98
- Fix env_set state: read/write flags, role level

### 0.1.97
- Maintenance release

### 0.1.96
- Fix state roles (fan, mode, env_set, info.connection), update existing objects on upgrade

### 0.1.94
- Fix object structure: missing humidity_ctrl channel, read/write flags on config states, 11-language state names

### 0.1.93
- Fix CI test setup for repochecker compliance

### 0.1.92
- Fix CI test setup for repochecker compliance

### 0.1.91
- Switch to npm trusted publishing (OIDC)

### 0.1.9
- Fix npm OIDC trusted publishing

### 0.1.8
- Switch to npm trusted publishing (OIDC)

### 0.1.7
- Responsive layout fixes for all admin tabs, installation instructions updated

### 0.1.6
- Repochecker fixes: multilingual translations (11 languages), node:http, this.setTimeout, prettier config

### 0.1.5
- Schedule modes for grouped activation/deactivation of schedule entries
- Adapter title fix (Faikout AC)
- Language detection fix via socket

### 0.1.4
- Full bilingual UI (EN/DE) for all admin tabs
- CI pipeline (Node 22/24/26 on Ubuntu/Windows/macOS)

## License

MIT License

Copyright (c) 2026 RWS <RWS@nurfuerspam.de>

See [LICENSE](LICENSE) file for details.