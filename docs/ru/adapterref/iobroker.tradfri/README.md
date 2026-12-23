---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tradfri/README.md
title: ioBroker.tradfri
hash: m466jEwrutjxluZAgXoF38i1Y3F7U4oS0Y3H/pcsdxs=
---
![Логотип](../../../en/adapterref/iobroker.tradfri/admin/tradfri.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.tradfri.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.tradfri.svg)
![Количество установок](https://iobroker.live/badges/tradfri-stable.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.tradfri/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.tradfri

## Требования

- Node.js >= 22.19
- js-controller >= 7.2.5, admin >= 8.3.5
- Въездной шлюз Традфри

## Установка

1. Установите этот адаптер в ioBroker admin.
2. Добавьте экземпляр адаптера.
3. Настройте экземпляр, введя IP-адрес или имя хоста вашего шлюза (или позвольте адаптеру найти его автоматически), а также код безопасности, который указан на наклейке в нижней части шлюза.

При первом запуске адаптер использует код безопасности для создания собственных учетных данных (идентификатора и предварительно разделенного ключа) и сохраняет их в зашифрованном виде в настройках экземпляра. После этого адаптер перезапускается и подключается с этими учетными данными. Код безопасности остается в настройках: если шлюз больше не принимает учетные данные, адаптер создает новые, используя этот код.

## Виртуальные группы

Виртуальные группы объединяют лампы, розетки, жалюзи и воздухоочистители, которые не входят в одну и ту же группу на шлюзе. Каждая виртуальная группа получает канал `tradfri.X.VG-<ID>` с теми же состояниями, что и у реальной группы. Запись значения в такое состояние управляет всеми устройствами группы.

Виртуальными группами можно управлять на вкладке "Virtual groups" в настройках экземпляра: добавлять группу, изменять ее название и устройства или удалять ее. Все изменения применяются сразу, сохранять настройки не нужно.

Скрипты также могут управлять ими с помощью `sendTo`:

```js
// Creates a virtual group and returns its ID
sendTo('tradfri.0', 'addVirtualGroup', null, ret => console.log(ret.result));
// Changes the name and/or the devices (instance IDs of the devices)
sendTo('tradfri.0', 'editVirtualGroup', { id: 1, name: 'Living room', deviceIDs: [65537, 65538] }, ret => {});
// Deletes a virtual group
sendTo('tradfri.0', 'deleteVirtualGroup', { id: 1 }, ret => {});
// Lists the groups: type "real", "virtual" or "both"
sendTo('tradfri.0', 'getGroups', { type: 'virtual' }, ret => console.log(ret.result));
// Lists the devices: type "lightbulb", "plug", "blind" or "all"
sendTo('tradfri.0', 'getDevices', { type: 'all' }, ret => console.log(ret.result));
```

Состояние группы устанавливается только в том случае, если все устройства группы имеют одинаковое значение. Если значения различаются, состояние удаляется.

## Отправка пользовательских CoAP-пакетов

Вы можете отправлять пользовательские CoAP-пакеты с других адаптеров, используя... `sendTo` Пример из JavaScript:

```js
sendTo("tradfri.0", "request", options, (ret) => {
	// do something with the result
});
```

Он `options` Объект выглядит следующим образом:

```js
{
	path: string,
	method?: "get" | "post" | "put" | "delete", // optional, default = "get"
	payload?: object                            // optional, should be a JSON object
}
```

Результирующий объект `ret` Выглядит следующим образом:

```js
{
	error: string | null,
	result: {
		code: string,            // see https://tools.ietf.org/html/rfc7252#section-12.1.2
		payload: object | Buffer
	}
}
```

## Кредиты

Этот адаптер был бы невозможен без большой работы @AlCalzone (<https://github.com/alcalzone>), который создал предыдущие выпуски этого адаптера.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### 4.1.1 (2026-12-16)
- (bluefox) Fixed the issues reported by the repository checker

### 4.1.0 (2026-12-16)
- (bluefox) Changes of a lightbulb or a virtual group that arrive within 50 ms are sent to the gateway together, e.g. a lightbulb that is turned on with a new color comes on in that color (#37)
- (bluefox) If a lightbulb does not apply on/off or the brightness (e.g. a single lightbulb of a virtual group), the change is sent again up to 2 times. A change made by somebody else in the meantime is not undone (#41)

### 4.0.0 (2026-12-16)
- (bluefox) The identity and the pre-shared key are stored encrypted now. Existing values are encrypted on the first start
- (bluefox) The pre-shared key is not written to the debug log anymore
- (bluefox) The warning about an unknown device type contains the device data now (#57)
- (bluefox) Fixed: a connection timeout no longer deletes the stored credentials
- (bluefox) Fixed: the transition duration of a single lightbulb was ignored (#538)
- (bluefox) The settings page is now JsonConfig. The virtual groups are managed in the device manager (tab "Virtual groups")
- (bluefox) The adapter was refactored: ESLint 9 with `@iobroker/eslint-config`, TypeScript 6, no gulp, tests with `node:assert`
- (bluefox) Removed the own process handlers for unhandled errors and `process.exit()` (compact mode)
- (bluefox) Updated all dependencies, `alcalzone-shared` was replaced by native code
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation

### 3.1.3 (2022-04-24)
* Fix: support for Node.js 18

### 3.1.2 (2021-12-31)
* Fixed a typo preventing the adapter from controlling air purifiers

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2022 AlCalzone <d.griesel@gmx.net>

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