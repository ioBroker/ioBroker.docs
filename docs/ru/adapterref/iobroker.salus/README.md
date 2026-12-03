---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.salus/README.md
title: ioBroker.salus
hash: FR7UYd0eGV1uX8OkbWuWNevKgboqGf7rwR7SsjJsC3Y=
---
![Логотип](../../../en/adapterref/iobroker.salus/admin/salus.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.salus.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.salus.svg)
![Тестирование и выпуск](https://github.com/2K-Darkness/ioBroker.salus/workflows/Test%20and%20Release/badge.svg)
![Лицензия](https://img.shields.io/badge/license-MIT-blue.svg)

# IoBroker.salus
**Адаптер ioBroker для [Salus Controls](https://salus-controls.com/) Smart Home & iT600 для теплых полов (FBH) с универсальным шлюзом (UGE600 / UG600 / UG800).**

Взаимодействует **на 100% локально** с Salus Gateway через зашифрованный локальный HTTP API (AES-256-CBC), не завися от облачных сервисов.

---

## Возможности
- **Локальная связь:** Подключение к облаку не требуется. Прямое взаимодействие со шлюзом Salus Gateway в локальной сети.
- **Поддержка термостатов (SQ610, SQ610RF, TS600, HTRP-RF и др.):**
- Актуальная **текущая температура** (`value.temperature`)
- Установите **Target Temperature** (`level.temperature`) с точностью 0,5 °C
- Показание **относительной влажности** (`value.humidity`)
- **Индикатор активного нагрева** (`indicator.working`)
- **Режим работы / Тип удержания** (`level.mode.thermostat`: Auto/Schedule, Постоянное удержание, Ожидание/Выключено)
- Состояние и управление **блокировкой клавиатуры** (`switch.lock`)
- **Уровень заряда батареи** (для беспроводных термостатов с батарейным питанием)
- **Статус Online/Reachable** (`indicator.reachable`)
- **Распределительные коллекторы для теплого пола (it600WC / KL08RF / KL04RF):**
- Статус онлайн и метрики RF-соединения (RSSI / LQI)
- Отчеты о неисправностях и кодах ошибок (`ErrorCodeWC_d`)
- **Метрики шлюза:**
- MAC-адрес LAN шлюза, модель, версия прошивки и состояние подключения.
- **Современный интерфейс:** встроенная адаптивная панель настроек `jsonConfig.json` для ioBroker Admin.

---

## Предварительные требования и настройка шлюза
1. **Локальный режим Wi-Fi:**

Убедитесь, что режим Local Wi-Fi Mode активен на шлюзе:

- Откройте приложение Salus Smart Home.
- Нажмите на свой Gateway -> Settings (значок шестерёнки).
- Убедитесь, что **"Disable Local WiFi Mode"** установлено в ** `No` **.
2. **Фиксированный IP-адрес:**

Назначьте фиксированный IP-адрес или DHCP-резервирование для вашего Salus Gateway в роутере.

---

## Конфигурация
В панели администрирования ioBroker для экземпляра `salus`:

| Поле | Описание | По умолчанию |
|---|---|---|
| **IP-адрес шлюза** | Локальный IP-адрес вашего UGE600 (например, `192.168.0.28`) | Обязательно |
| **Интервал опроса** | Время в секундах между опросами состояния (минимум: 10, рекомендуется: 30) | `30` |
| **Интервал опроса** | Время в секундах между опросами состояния (минимум: 10, рекомендуемое: 30) | `30` |

---

## Объекты состояний
### Термостаты (`salus.0.thermostats.<uniId>.*`)
| Состояние | Тип | Роль | R/W | Единица измерения | Описание |
|---|---|---|---|---|---|
| `currentTemperature` | number | `value.temperature` | R | °C | Текущая температура в помещении |
| `humidity` | число | `value.humidity` | R | % | Относительная влажность в помещении |
| `heating` | boolean | `indicator.working` | R | - | `true` когда контур отопления активен |
| `holdType` | число | `level.mode.thermostat` | R/W | - | 0 = Расписание, 2 = Постоянное удержание, 7 = Выкл |
| `locked` | boolean | `switch.lock` | R/W | - | Блокировка клавиатуры активна / переключение |
| `online` | boolean | `indicator.reachable` | R | - | Статус подключения термостата по Zigbee |
| `battery` | число | `value.battery` | R | % | Уровень заряда батареи (для моделей с батарейным питанием) |
| `model` | string | `info.model` | R | - | Идентификатор модели (например, `SQ610`) |
| `firmware` | string | `info.firmware` | R | - | Установленная версия прошивки |
| `firmware` | string | `info.firmware` | R | - | Установленная версия прошивки |

### Распределительные центры (`salus.0.wiringCenters.<uniId>.*`)
| Состояние | Тип | Роль | R/W | Описание |
|---|---|---|---|---|
| `online` | boolean | `indicator.reachable` | R | Статус доступности |
| `hasError` | boolean | `indicator.alarm` | R | `true` если обнаружена любая аппаратная ошибка |
| `rssi` | number | `value.rssi` | R | Уровень сигнала последнего полученного сообщения (dBm) |
| `rssi` | number | `value.rssi` | R | Уровень сигнала последнего сообщения (дБм) |

---

## Интеграция с умным домом (HomeKit, Lovelace, Alexa)
Потому что этот адаптер следует официальным ролям ioBroker:

- **Apple HomeKit (Yahka):** Сопоставьте `currentTemperature` с `CurrentTemperature`, `targetTemperature` с `TargetTemperature`, а `heating` с `CurrentHeatingCoolingState`.
- **ioBroker.lovelace:** Автоматически определяет термостаты как сущности Climate.
- **ioBroker.iot (Alexa / Google Assistant):** Присвойте `targetTemperature` и `currentTemperature` напрямую.

---

## Changelog

### 0.1.9 (2026-11-14)
* (2K-Darkness) Prune old news entries and remove unpublished 0.1.7 for repository builder compliance

### 0.1.8 (2026-11-13)
* (2K-Darkness) Sync package-lock.json with updated testing dependency for clean CI builds

### 0.1.7 (2026-11-13)
* (2K-Darkness) Address review findings: use adapter setTimeout/clearTimeout, remove EUID from info log, remove unused setSwitch, update testing dependency and workflow check action

### 0.1.6 (2026-11-12)
* (2K-Darkness) Review compliance update: support compact mode, sanitize object IDs, update adapter-core, refine documentation

### 0.1.5 (2026-11-01)
* (2K-Darkness) Prevent objects.jsonl bloat by creating objects once via setObjectNotExistsAsync with in-memory caching

### 0.1.4 (2026-10-29)
* (2K-Darkness) Add folder objects for device categories and align RSSI state role to value.rssi for repochecker compliance

### 0.1.3 (2026-10-26)
* (2K-Darkness) Automated release with package provenance via GitHub Actions

### 0.1.2 (2026-10-26)
* (2K-Darkness) CI/CD testing pipeline update and package validation

### 0.1.1 (2026-10-26)
* (2K-Darkness) Repository compliance update (Node.js 22, admin translations, js-controller and admin dependencies)

### 0.1.0 (2026-10-26)
* (2K-Darkness) Initial release
* Direct local AES-256 encrypted communication with Salus UGE600 gateway
* Auto-detection and full read/write support for SQ610 thermostats
* Auto-detection of it600WC underfloor heating wiring centers
* JSON configuration panel for ioBroker Admin

---

## License

MIT License

Copyright (c) 2026 2K-Darkness <2K-Darkness@gmx.de>

See [LICENSE](LICENSE) for full license text.