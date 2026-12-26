---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.g-homa/README.md
title: ioBroker.g-хома
hash: Z/dV4i7gdMEIQpSF9l770AcNyToJPwI7LTrkYxy9PJU=
---
![Логотип](../../../en/adapterref/iobroker.g-homa/admin/g-homa.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.g-homa.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.g-homa.svg)
![Количество установок](https://iobroker.live/badges/g-homa-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/g-homa-stable.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.g-homa/workflows/Test%20and%20Release/badge.svg)

# IoBroker.g-homa

Адаптер ioBroker для Wi-Fi розеток G-Homa. Предоставляет локальный командный сервер, благодаря которому розетки больше не передают данные на удалённые серверы.
При запуске адаптер ищет в сети розетки G-Homa и направляет их на этот сервер.

## Конфигурация

- **Порт сервера**: TCP-порт локального командного сервера, к которому подключаются розетки (по умолчанию 50000).
- **Ключ Wi-Fi**: необходим для добавления новых розеток (кнопка "add device"). Хранится в зашифрованном виде.
- **Сетевой интерфейс**: интерфейс, в сети которого выполняется поиск розеток, если на хосте несколько интерфейсов.
- **IP-адрес сервера для розеток**: нужен только в том случае, если розетки не могут обратиться к IP-адресу сетевого интерфейса, например если ioBroker работает в Docker: укажите IP-адрес хоста Docker.
- **Настраивать только эти розетки**: IP- или MAC-адреса через запятую. При запуске только эти розетки направляются на адаптер; если поле пустое, настраиваются все розетки, найденные в сети.

Каждая розетка получает состояния `state` (переключатель), `info.alive`/`info.unreach`, `info.lastSeen`, `info.ip`, `info.port` и `lastSwitchSource`, а розетки с измерением энергопотребления дополнительно получают `voltage`, `current`, `power` и `powerFactor`.

## Кредиты

Этот адаптер был бы невозможен без большой работы @AlCalzone (<https://github.com/alcalzone>), который создал предыдущие выпуски этого адаптера.

## Changelog
<!-- 
	Placeholder for next versions (this needs to be indented):
	### __WORK IN PROGRESS__
-->
### **WORK IN PROGRESS**
- (bluefox) `setup.js` ends by itself when it is done instead of terminating the process forcibly

### 1.0.0 (2026-12-15)
- (bluefox) The adapter was refactored to TypeScript and JsonConfig
- (bluefox) The adapter can only be installed from npm now, not directly from GitHub
- (bluefox) Plugs found by the inclusion are configured immediately, not only after the next adapter restart
- (bluefox) A second inclusion is refused while one is still running
- (bluefox) The selected network interface is saved by the configuration dialog
- (bluefox) The adapter no longer redirects the console output and no longer exits the whole process on errors (compact mode)
- (bluefox) The command server is not started any more if the adapter was stopped during its start
- (bluefox) The WiFi key is stored encrypted now. A key stored in plain text is encrypted when the adapter starts for the first time after the update, so start it once before you open its configuration
- (bluefox) New state `info.unreach` per plug with the role `indicator.maintenance.unreach`, the inverse of `info.alive` (#88)
- (bluefox) New option "Server IP for the plugs" for installations where the plugs cannot reach the IP of the network interface, e.g. Docker (#24)
- (bluefox) New option "Configure only these plugs": IP or MAC addresses of the plugs the adapter points to itself on start; empty means all plugs as before (#26)
- (bluefox) `setup.js`: `--ignore`/`--restore` work, numeric WiFi keys keep leading zeros, `--interface` is optional again
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 0.5.3 (2020-05-31)
* (AlCalzone) Added more translations

### 0.5.2 (2020-05-08)
* (AlCalzone) Don't log `plug added` for known plugs

### 0.5.1 (2019-10-10)
* (AlCalzone) Defined missing `info.connection` object

### 0.5.0 (2019-08-09)
* (AlCalzone) Improve detection of G-Homa devices

Older changes: CHANGELOG_OLD.md

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2020 AlCalzone <d.griesel@gmx.net>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.