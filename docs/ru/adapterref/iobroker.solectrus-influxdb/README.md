---
chapters: {"pages":{"en/adapterref/iobroker.solectrus-influxdb/README.md":{"title":{"en":"ioBroker.solectrus-influxdb"},"content":"en/adapterref/iobroker.solectrus-influxdb/README.md"},"en/adapterref/iobroker.solectrus-influxdb/docs/en/README.md":{"title":{"en":"SOLECTRUS InfluxDB Adapter -- Documentation"},"content":"en/adapterref/iobroker.solectrus-influxdb/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.solectrus-influxdb/README.md
title: ioBroker.solectrus-influxdb
hash: D6KDPr3Vb2NxESw8+v2WB+9ugL5ARnerAGvL25siwRk=
---
# ioBroker.solectrus-influxdb

![NPM-версия](https://img.shields.io/npm/v/iobroker.solectrus-influxdb.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.solectrus-influxdb.svg)
![Количество установок](https://iobroker.live/badges/solectrus-influxdb-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/solectrus-influxdb-stable.svg)
![NPM](https://nodei.co/npm/iobroker.solectrus-influxdb.png?downloads=true)
![Тестирование и выпуск](https://github.com/patricknitsch/ioBroker.solectrus-influxdb/workflows/Test%20and%20Release/badge.svg)
![ioBroker](https://img.shields.io/badge/ioBroker-Adapter-blue)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green)
![InfluxDB](https://img.shields.io/badge/InfluxDB-2.x-orange)
![Лицензия](https://img.shields.io/badge/License-MIT-lightgrey)

## 🌞 Адаптер SOLECTRUS InfluxDB для ioBroker

---

## Обзор

Адаптер SOLECTRUS InfluxDB сохраняет выбранные состояния ioBroker в базу данных InfluxDB 2.x и, при необходимости, вычисляет производные значения с помощью встроенного механизма формул.

Он предназначен для систем мониторинга энергопотребления, таких как фотоэлектрические установки, системы хранения энергии на основе аккумуляторов, тепловые насосы, настенные распределительные коробки, системы мониторинга импорта/экспорта электроэнергии из сети, а также для специализированных датчиков.

### Функции

- **Сопоставление данных с датчиков** — сопоставьте любое состояние ioBroker с измерением/полем InfluxDB с настраиваемым типом данных (int, float, bool, string).
- **Встроенные датчики** — зеркальное отображение и мониторинг состояний без записи их в InfluxDB.
- **Надежная буферизация** — постоянный буфер записи (до 100 000 точек) сохраняется даже при сбоях InfluxDB и перезапусках адаптера.
- **Data-SOLECTRUS Formula Engine** (опционально) — вычисление производных значений из нескольких входных данных с использованием формул, зеркального отображения источников или конечных автоматов на основе правил.
- **Режим конечного автомата** — генерация строковых/логических состояний на основе условий правил (первый совпавший — победа), идеально подходит для меток состояния и режимов работы.
- **Конструктор формул** — визуальный редактор с возможностью перетаскивания блоков, предварительным просмотром в реальном времени, всплывающими подсказками для операторов и примерами шаблонов.
- **Группировка папок** — упорядочите показания датчиков и вычисленные значения по папкам для лучшего обзора.
- **Встроенная функция резервного копирования** — создавайте, загружайте, восстанавливайте, скачивайте и удаляйте локальные резервные копии конфигурации экземпляра, датчиков и элементов Data-SOLECTRUS прямо на вкладке **«Резервное копирование»** , без необходимости использования дополнительных адаптеров.

### Быстрый старт

1. Установите адаптер через административный интерфейс ioBroker.
2. На вкладке **InfluxDB** настройте подключение к InfluxDB (URL, организация, сегмент, токен).
3. На вкладке **«Датчики»** сопоставьте состояния вашего ioBroker.
4. (Необязательно) Установите флажок **Data-SOLECTRUS** , чтобы разблокировать механизм формул с вкладками **«Значения данных»** и **«Время выполнения данных».**
5. Сохраните и запустите адаптер.

---

## Документация

[🇺🇸 Документация](/#/docs/adapterref/iobroker.solectrus-influxdb/docs/en/README.md)

[🇩🇪 Документация](https://github.com/patricknitsch/ioBroker.solectrus-influxdb/blob/main/docs/de/README.md)

---

### Требования

- js-controller >= 8.0.2
- **ioBroker.admin >= 8.4.0** (интерфейс администратора не работает в Admin 6/7)
- Node.js >= 22
- InfluxDB 2.x

---

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (patricknitsch) The automatic tests before every release now include the unit tests on Linux, Windows and macOS
* (patricknitsch) js-controller 8.0.2 and admin 8.4.0 or newer are required, so that all functions work (system health, "Used in", help for AI agents)

### 2.5.0 (2026-12-17)
* (patricknitsch) Backups without their own directory are kept in the data directory of the instance (as the settings say), so an adapter update no longer deletes them. Backups made with older versions in the adapter directory are lost with this update: download them on the Backup tab beforehand if you need them
* (patricknitsch) Values waiting for InfluxDB are kept in the data directory of the instance, so an adapter update no longer loses them
* (patricknitsch) Admin "System health" shows what is wrong in the instance: incomplete or rejected InfluxDB settings, no enabled sensor, a filling buffer, implausible values, stale sources and failing formulas
* (patricknitsch) Admin "Used in" also lists the Synology Chat state of the notifications and works while the instance is stopped

### 2.4.0 (2026-12-14)
* (patricknitsch) Updated the development guidelines for AI agents
* (patricknitsch) Internal rename of the setting for the selected InfluxDB credential; the existing selection is taken over automatically (refers to #303)
* (patricknitsch) Admin 8.3.28 / js-controller 8: the objects tab shows where the adapter uses a state ("Used in"): sources of sensors and inputs of the formula engine, a click opens the matching settings tab
* (patricknitsch) InfluxDB connection errors, sensors without updates, implausible values and missing JSON fields are shown in the ioBroker notifications (bell in the admin, forwarded by notification-manager); can be switched off in the settings

### 2.3.3 (2026-12-10)
* (patricknitsch) Agents (MCP, e.g. pi-agent) can ask the adapter for help: it describes its sensor values, states and commands
* (patricknitsch) Updated test dependencies so that the automatic tests run again (refers to #278)

### 2.3.2 (2026-11-27)
* (patricknitsch) New forecast sensors INVERTER_POWER_FORECAST_MIN and INVERTER_POWER_FORECAST_MAX for the variability band of pvnode Plus (refers to #275)

### 2.3.1 (2026-11-19)
* (patricknitsch) Adjustable delay for the InfluxDB connection failure notification: short outages no longer send a failure and a restored message (refers to #259)
* (patricknitsch) Update Dependencies

**Older changelog entries can be found in CHANGELOG_OLD.md.**

## License

MIT License

Copyright (c) 2026 patricknitsch <patricknitsch@web.de>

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