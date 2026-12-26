---
chapters: {"pages":{"en/adapterref/iobroker.schlueter-thermostat/README.md":{"title":{"en":"ioBroker.schlueter-thermostat"},"content":"en/adapterref/iobroker.schlueter-thermostat/README.md"},"en/adapterref/iobroker.schlueter-thermostat/docs/en/README.md":{"title":{"en":"ioBroker.schlueter-thermostat"},"content":"en/adapterref/iobroker.schlueter-thermostat/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.schlueter-thermostat/README.md
title: ioBroker.schlueter-thermostat
hash: i4+Ib1DEE0Z082uZC4nBmhN741VTNxRntigR5MSbQJM=
---
# ioBroker.schlueter-thermostat

![NPM-версия](https://img.shields.io/npm/v/iobroker.schlueter-thermostat.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.schlueter-thermostat.svg)
![Количество установок](https://iobroker.live/badges/schlueter-thermostat-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/schlueter-thermostat-stable.svg)
![NPM](https://nodei.co/npm/iobroker.schlueter-thermostat.png?downloads=true)
![ioBroker](https://img.shields.io/badge/ioBroker-Adapter-blue)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green)
![Лицензия](https://img.shields.io/badge/License-MIT-lightgrey)
![Тестирование и выпуск](https://github.com/patricknitsch/ioBroker.schlueter-thermostat/workflows/Test%20and%20Release/badge.svg)
![Облачная архитектура](https://img.shields.io/badge/Architecture-Cloud%20API%20Bridge-blue?style=for-the-badge&logo=cloudflare)
![Применить концепцию](https://img.shields.io/badge/Control-Apply%20Based-green?style=for-the-badge)
![Поддержка режимов](https://img.shields.io/badge/Modes-Schedule%20|%20Comfort%20|%20Manual%20|%20Boost%20|%20Eco%20|%20Frost%20Protection%20|%20Vacation-orange?style=for-the-badge)

---

##

## 🌍 Обзор

<img align="left" src="admin/schlueter-thermostat.jpg" alt="image" width="128" /><p>
Этот адаптер интегрирует термостаты <strong>Schlüter / OJ Microline OWD5</strong> в ioBroker через <strong>официальные облачные API</strong>.

Он основан на интеграции для Home Assistant от @robbinjanssen. Подробную информацию см. в документации.

> Работает через облако сразу после установки. Опционально доступно **локальное управление**: адаптер может выступать в роли шлюза устройств термостатов в вашей локальной сети (режим ретрансляции или только локальный режим) - см. документацию.

##

## 🚀 Как начать

1. Установите адаптер в ioBroker
2. Откройте настройки экземпляра
3. Введите:

| Параметр              | Описание                                                                        |
| --------------------- | ------------------------------------------------------------------------------- |
| Пароль                | Логин от вашего приложения                                                      |
| Пароль                | Пароль от вашего приложения                                                     |
| URL OWD5              | Зависит от приложения (Schlüter, OJ Microline, SWATT, Microtemp)                |
| Идентификатор клиента | Зависит от приложения (Schlüter: 3, OJ Microline: 1, SWATT: 99, Microtemp: 111) |
| Ключ API              | Значение по умолчанию подходит для всех приложений WD5                          |
| Интервал опроса       | По умолчанию: 60 секунд                                                         |

4. Сохраните и запустите адаптер

Опциональное локальное управление (для пользователей, которые умеют настраивать DNS): см. документацию, раздел _Локальное управление_.

Для API-ключа можно попробовать: `f219aab4-9ac0-4343-8422-b72203e2fac9`.
Этот ключ можно найти на форуме: `https://community.home-assistant.io/t/mwd5-wifi-thermostat-oj-electronics-microtemp/445601`, поэтому он выглядит как
глобальный ключ.

##

## Документация

[🇺🇸 Документация](/#/docs/adapterref/iobroker.schlueter-thermostat/docs/en/README.md)

[🇩🇪 Документация](https://github.com/patricknitsch/ioBroker.schlueter-thermostat/blob/main/docs/de/README.md)

##

## Краткий обзор архитектуры

### Значки архитектуры

![Локальное управление](https://img.shields.io/badge/Local-Relay%20|%20Local%20only%20\(in%20testing\)-brightgreen?style=for-the-badge)

### Краткая структура программы

```mermaid
flowchart LR
  UI[User / UI] --> IO[ioBroker States]
  IO --> ADP[Adapter]

  ADP -->|read| OWD5[OWD5 Cloud]
  ADP -->|write| OCD5[OCD5 Cloud]
  OCD5 --> TH[Thermostat]

  TH -->|DNS redirect, port 9513 / 9533| GW[Local gateway]
  GW --> ADP
  GW -.->|relay| VG[Vendor device gateway]

  ADP --> OBJ[Object Tree]
  OBJ --> RO[Read States]
  OBJ --> AP[Apply Controls]
```

### Внутренний поток (мини)

```mermaid
flowchart TB
  READY[onReady] --> LOGIN[Cloud Login]
  LOGIN --> POLL[pollOnce]
  POLL --> UPSERT[Update Objects + States]
  UPSERT --> BACKOFF{All offline?}
  BACKOFF -- yes --> INC[Increase interval up to 1h then 12:00/00:00]
  BACKOFF -- no --> RESET[Reset to base interval]
  INC --> POLL
  RESET --> POLL

  APPLYBTN[Apply Button] --> LOCAL{Connected locally?}
  LOCAL -- yes --> CMD[Local command + acknowledgement]
  LOCAL -- no / failed --> ROUTER[applyRouter]
  ROUTER --> API[updateThermostat]
```

##

## 📌 Примечания

- Разработано и протестировано с одним термостатом
- Поддерживаются окружения с несколькими устройствами, но обратная связь приветствуется

##

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.12.1 (2026-12-18)
* (patricknitsch) The adapter no longer reads `process.env` (repository checker E5049, compact mode): the one-time warning about `HTTPS_PROXY` without `NODE_USE_ENV_PROXY=1` is removed; the proxy hint stays in the documentation

### 0.12.0 (2026-12-17)
* (patricknitsch) The system health of admin shows what only the adapter knows: incomplete or rejected cloud login, local gateway not running, relay without vendor gateway, no thermostat at the local gateway and thermostats sent here by a stale DNS record (message `getHealth`, common.supportedMessages.health)
* (patricknitsch) The objects tab of admin shows that the notifications use the Synology Chat state, also while the instance is stopped (message `getStateUsages`, common.supportedMessages.stateUsages and common.stateUsagesCollector)

### 0.11.0 (2026-12-14)
* (patricknitsch) Documentation: OWD5 URL, customer ID and device gateway (hostname, port) for each app / region (Schlüter, OJ Microline, SWATT, Microtemp, WG4 North America)
* (patricknitsch) Thermostats going offline / online, lost or restored local connections, cloud connection loss and local control warnings are shown in the ioBroker notifications (bell in the admin, forwarded by notification-manager); can be switched off in the settings
* (patricknitsch) Settings `apiKey` and `localUpstreamPin` renamed to `appKey` and `localUpstreamFingerprint` (values are public, not secrets); existing values are migrated automatically on the first start
* (patricknitsch) Removed the "in testing" notes of local control from the settings, the log and the documentation
* (patricknitsch) Cloud requests use the built-in `fetch` of Node.js instead of axios (one dependency less). Behind a proxy, set `NODE_USE_ENV_PROXY=1` in addition to `HTTPS_PROXY` (Node.js 22.21+ / 24+); the adapter warns if it is missing

### 0.10.2 (2026-12-10)
* (patricknitsch) New state `unreachable` (role `indicator.maintenance.unreach`) for vis and iot, the inverse of `online`

### 0.10.1 (2026-12-04)
* (patricknitsch) Device Manager: small cards as in the Shelly adapter, every function under its own icon with a small dialog, compact info view
* (patricknitsch) The active mode is shown in green, in the Device Manager and in the web component
* (patricknitsch) Web component in the new design of the Device Manager card: small values, one icon per function with its own dialog, info list
* (patricknitsch) Fix repository checker warning W5042: the web component build script moved to `scripts/` (refers to #133)
* (patricknitsch) AI agents (MCP) can ask the adapter for help: it describes its states and how to control the thermostats
* (patricknitsch) Updated test dependencies so that the automatic tests run again (refers to #130)
* (@GermanBluefox) The used gateway port is reported to js-controller 8, which warns when a port is used twice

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