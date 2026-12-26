---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.salus/README.md
title: ioBroker.salus
hash: hugbLumQfAPORHooI+MBzzEXNxcLM+qegyA1w6gFTho=
---
![Логотип](../../../en/adapterref/iobroker.salus/admin/salus.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.salus.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.salus.svg)
![Тестирование и выпуск](https://github.com/2K-Darkness/ioBroker.salus/workflows/Test%20and%20Release/badge.svg)
![Лицензия](https://img.shields.io/badge/license-MIT-blue.svg)

# ioBroker.salus

**Адаптер ioBroker для систем Smart Home и напольного отопления (FBH) [Salus Controls](https://salus-controls.com/) iT600 с универсальным шлюзом (UGE600 / UG600 / UG800).**

Осуществляет **100% локальное** взаимодействие с шлюзом Salus через зашифрованный локальный HTTP API (AES-256-CBC) без использования облачных сервисов.

---

## Функции

- **Локальная связь:** подключение к облаку не требуется. Прямое взаимодействие с шлюзом Salus в локальной сети.
- **Поддержка термостатов (SQ610, SQ610RF, TS600, HTRP-RF и др.):**
  - Текущая **температура** в реальном времени (`value.temperature`)
  - Установка **целевой температуры** (`level.temperature`) с точностью 0,5 °C
  - Показания относительной **влажности** (`value.humidity`)
  - Индикатор **активности отопления** (`indicator.working`)
  - **Режим работы / тип удержания** (`level.mode.thermostat`: Auto/Schedule, Permanent Hold, Standby/Off)
  - Состояние и управление **блокировкой** клавиатуры (`switch.lock`)
  - **Уровень заряда батареи** (для беспроводных термостатов с батареей)
  - **Статус «В сети» / доступности** (`indicator.reachable` и `indicator.maintenance.unreach`)
- **Распределительные центры напольного отопления (it600WC / KL08RF / KL04RF):**
  - Статус «В сети» и показатели радиосвязи (RSSI / LQI)
  - Отображение кодов неисправностей и ошибок (`ErrorCodeWC_d`)
- **Показатели шлюза:**
  - MAC-адрес LAN шлюза, модель, версия прошивки и состояние подключения.
- **Современный интерфейс:** встроенная адаптивная панель настроек `jsonConfig.json` в ioBroker Admin.

---

## Требования и настройка шлюза

1. **Режим локальной Wi-Fi сети:**
   Убедитесь, что режим локальной Wi-Fi сети включен на шлюзе:
   - Откройте приложение Salus Smart Home.
   - Нажмите на ваш шлюз -> Настройки (значок шестеренки).
   - Убедитесь, что параметр **«Disable Local WiFi Mode»** установлен в значение ** `No` **.
2. **Фиксированный IP-адрес:**
   Назначьте шлюзу Salus фиксированный IP-адрес или резервирование DHCP в вашем роутере.

---

## Конфигурация

В панели ioBroker Admin для экземпляра `salus`:

| Поле                | Описание                                                                                                                                                                             | По умолчанию       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| **IP-адрес шлюза**  | Локальный IP-адрес вашего UGE600 (например, `192.168.0.28`)                                                                                                                          | Необходимый        |
| **EUID шлюза**      | EUID вашего шлюза. В режиме локальной Wi-Fi сети обычно это `0000000000000000`. Если это не работает, введите 16-символьный шестнадцатеричный код, указанный на наклейке под шлюзом. | `0000000000000000` |
| **Интервал опроса** | Интервал опроса состояния в секундах (минимум: 10, рекомендуется: 30)                                                                                                                | `30`               |

---

## Объекты состояний

### Термостаты (`salus.0.thermostats.<uniId>.*`)

| Состояние            | Тип        | Роль                            | Р/В | Единица | Описание                                                 |
| -------------------- | ---------- | ------------------------------- | --- | ------- | -------------------------------------------------------- |
| `currentTemperature` | число      | `value.temperature`             | Р   | °С      | Текущая температура в помещении                          |
| `targetTemperature`  | число      | `level.temperature`             | Р/В | °С      | Целевая температура отопления (5,0 – 35,0 °C)            |
| `humidity`           | число      | `value.humidity`                | Р   | %       | Относительная влажность в помещении                      |
| `heating`            | логический | `indicator.working`             | Р   | -       | `true`, когда контур отопления активен                   |
| `holdType`           | число      | `level.mode.thermostat`         | Р/В | -       | 0 = расписание, 2 = постоянное удержание, 7 = выключено  |
| `locked`             | логический | `switch.lock`                   | Р/В | -       | Блокировка клавиатуры: активна / переключение            |
| `online`             | логический | `indicator.reachable`           | Р   | -       | Статус Zigbee «В сети» для термостата                    |
| `unreachable`        | логический | `indicator.maintenance.unreach` | Р   | -       | Инвертированный статус «В сети» (`true`, если нет связи) |
| `battery`            | число      | `value.battery`                 | Р   | %       | Уровень заряда батареи (для моделей с батареей)          |
| `model`              | нить       | `info.model`                    | Р   | -       | Идентификатор модели (например, `SQ610`)                 |
| `firmware`           | нить       | `info.firmware`                 | Р   | -       | Установленная версия прошивки                            |

### Распределительные центры (`salus.0.wiringCenters.<uniId>.*`)

| Состояние     | Тип        | Роль                            | Р/В | Описание                                                 |
| ------------- | ---------- | ------------------------------- | --- | -------------------------------------------------------- |
| `online`      | логический | `indicator.reachable`           | Р   | Статус доступности                                       |
| `unreachable` | логический | `indicator.maintenance.unreach` | Р   | Инвертированный статус «В сети» (`true`, если нет связи) |
| `errorCode`   | нить       | `info.status`                   | Р   | Код аппаратной ошибки (`0000` = норма)                   |
| `hasError`    | логический | `indicator.alarm`               | Р   | `true`, если обнаружена любая аппаратная ошибка          |
| `rssi`        | число      | `value.rssi`                    | Р   | Уровень сигнала последнего сообщения (дБм)               |

---

## Интеграция с умным домом (HomeKit, Lovelace, Alexa)

Поскольку этот адаптер следует официальным ролям ioBroker:

- **Apple HomeKit (Yahka):** сопоставьте `currentTemperature` с `CurrentTemperature`, `targetTemperature` с `TargetTemperature` и `heating` с `CurrentHeatingCoolingState`.
- **ioBroker.lovelace:** автоматически определяет термостаты как объекты климат-контроля.
- **ioBroker.iot (Alexa / Google Assistant):** назначьте `targetTemperature` и `currentTemperature` напрямую.

---

## Changelog

### 0.1.10 (2026-12-16)
* (2K-Darkness) Add `unreachable` states (`indicator.maintenance.unreach`) for thermostats, wiring centers, and gateway
* (2K-Darkness) Update `@iobroker/testing` dependency, migrate `.npmignore` to `package.json` `files`, and add ESLint configuration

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