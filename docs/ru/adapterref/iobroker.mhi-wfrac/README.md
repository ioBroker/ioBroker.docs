---
chapters: {"pages":{"en/adapterref/iobroker.mhi-wfrac/README.md":{"title":{"en":"ioBroker.mhi-wfrac"},"content":"en/adapterref/iobroker.mhi-wfrac/README.md"},"en/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md":{"title":{"en":"Local WF-RAC simulator"},"content":"en/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.mhi-wfrac/README.md
title: ioBroker.mhi-wfrac
hash: vynWxEVD2anc+n8gaIbKMw4sklugHp+WwcROEr0ffnM=
---
![Логотип](../../../en/adapterref/iobroker.mhi-wfrac/admin/mhi-wfrac.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.mhi-wfrac.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.mhi-wfrac.svg)
![Количество установок](https://iobroker.live/badges/mhi-wfrac-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/mhi-wfrac-stable.svg)
![NPM](https://nodei.co/npm/iobroker.mhi-wfrac.png?downloads=true)
![Тестирование и выпуск](https://github.com/hacki11/ioBroker.mhi-wfrac/workflows/Test%20and%20Release/badge.svg)

# ioBroker.mhi-wfrac

## Адаптер mhi-wfrac для ioBroker

Кондиционеры Mitsubishi Heavy Industries с адаптером WLAN WF-RAC

Этот адаптер позволяет интегрировать кондиционеры Mitsubishi Heavy Industries, оснащенные технологией WF-RAC (Wi-Fi), в платформу ioBroker.

Код основан на

- <https://github.com/wolkeSoftware/ioBroker.woso_mitsu_aircon_rac>
- <https://github.com/W0w3/ioBroker.mhi_aircon>
- <https://github.com/jeatheak/Mitsubishi-WF-RAC-Integration>
- <https://github.com/mcheijink/WF-RAC>

Большое спасибо за вашу работу — она мне очень помогла.

## Разработка

### Локальный симулятор WF-RAC

Devcontainer автоматически запускает три контейнера-симулятора вместе с ioBroker.
Их панели управления появляются на вкладке **Ports** в VS Code с приведенными ниже подписями.

| Адрес устройства в ioBroker | Исходная прошивка (беспроводной модуль/MCU) | Панель управления / подпись в Ports                      |
| --------------------------- | ------------------------------------------- | -------------------------------------------------------- |
| `wfrac-legacy`              | WF-RAC 010/131, API V1                      | [localhost:8181](http://localhost:8181) / `wfrac-legacy` |
| `wfrac-v2`                  | WF-RAC-HTTPS 033/222, API V2                | [localhost:8182](http://localhost:8182) / `wfrac-v2`     |
| `wfrac-zt`                  | WCBN4612L 054/999, API V2                   | [localhost:8183](http://localhost:8183) / `wfrac-zt`     |

Настройка для разработки добавляет эти адреса в конфигурацию адаптера. ioBroker
обменивается данными с каждым симулируемым устройством через порт **51443**, используя HTTP или HTTPS
в зависимости от профиля прошивки. Отдельный сервер панели управления/управления
остается доступным, даже если симулируемое устройство не в сети.

`npm run simulator` запускает **тот же симулятор как отдельный процесс Node.js**,
с HTTPS на `127.0.0.1:51443` и панелью управления на `http://127.0.0.1:8080` по умолчанию.
Это альтернатива Docker; запускать его не нужно, если вы используете три симулятора devcontainer.

```sh
npm run test:js                     # Fast unit tests
npm run test:simulator              # Simulator tests
npm run test:integration:simulator  # Adapter tests against the simulator, plus simulator tests
```

Симулятор исключен из опубликованного пакета адаптера.
Подробности о настройке standalone, ручных командах Docker, примерах控制 API и ограничениях реализации см. в [руководстве по симулятору](/#/docs/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.4.1 (2026-12-17)
- (hacki11) Fix adapter checker findings

### 2.4.0 (2026-12-13)
- (hacki11) Use one shared connection queue per device with a one-second gap between requests
- (hacki11) Increase the request timeout to 20 seconds to allow slow or busy devices to respond
- (hacki11) Add a WF-RAC simulator with multiple device and firmware profiles, offline scenarios, and error injection
- (hacki11) Maintenance (Adapter requirements & dependency updates)
- (hacki11) Add an inverted `unreachable` state with role `indicator.maintenance.unreach`, keeping `online` for compatibility
- (Helmut21, hacki11) Add account API V2 support for November 2026 firmware: WF-RAC 010/142, WF-RAC-HTTPS 033/222, and WCBN4612L 054/999 (wireless/MCU versions) based on the ([reference](https://github.com/blues-sechseck/Mitsubishi-WF-RAC-Integration/blob/main/docs/wf-rac-module-reference.md#account-management-v2-firmware-from-november-2026)).
- (hacki11) Automatically select the account API version and re-register when a firmware update changes it during runtime
- (Diet1976, hacki11) Fix: the configured retries (axios-retry) never happened - a single failed request set the device offline (#34)
- (Diet1976, hacki11) Fix: devices unreachable at adapter start are registered later instead of missing until a restart
- (Diet1976, hacki11) Fix: no unhandled rejection when a state of an unregistered device is written
- (Diet1976, hacki11) Fix: an error while writing ioBroker states no longer marks the device offline
- (Diet1976, hacki11) Fix: requests to one device are sent one after another (the module handles only one connection)

### 2.3.0 (2026-07-07)
- (copilot) Adapter requires node.js >= 22 now
- (hacki11) Add support for WF-RAC firmware v200
- (hacki11) Maintenance work for repo checker warnings and project housekeeping

### 2.2.0 (2026-02-28)
* (hacki11) Update dependencies
* (hacki11) Update minimum node version
* (hacki11) Fix ioBroker issues

### 2.1.7 (2025-05-17)
* (hacki11) Set `online` to false on adapter shutdown

## License
MIT License

Copyright (c) 2025-2026 hacki11  
Copyright (c) 2023 W0w3  
Copyright (c) 2023 wolkeSoftware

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