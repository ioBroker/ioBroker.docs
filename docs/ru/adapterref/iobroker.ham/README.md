---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ham/README.md
title: менеджер аксессуаров ioBroker Homebridge
hash: JQf+Q1Y7efBpjIBN9/DdpKaiUAziG/SfvcvfikIwo8U=
---
![Логотип](../../../en/adapterref/iobroker.ham/admin/ham.png)

![Количество установок](https://iobroker.live/badges/ham-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.ham.svg)
![Тестирование и выпуск](https://github.com/ioBroker/iobroker.ham/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/ham/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.ham.svg)

# менеджер аксессуаров ioBroker Homebridge

Используйте плагины Homebridge в ioBroker или запустите глобально установленный Homebridge в качестве адаптера ioBroker. Все состояния из Homebridge также будут доступны в ioBroker, и ими тоже можно будет управлять.

## Описание

Этот адаптер поддерживает три различных режима работы:

### Режим по умолчанию (оболочка)

В режиме по умолчанию адаптер позволяет напрямую использовать модули плагинов Homebridge.
Все доступные плагины можно найти на сайте NPM, [выполнив поиск по ключевому слову `homebridge-plugin`](https://www.npmjs.com/search?q=homebridge-plugin).

Вам достаточно добавить список модулей в конфигурацию адаптера и указать конфигурацию в JSON-редакторе (см. описание плагинов). После этого все объекты Homebridge будут созданы и в ioBroker, и все объекты, доступные для записи, также можно будет изменять.

**ВАЖНО: Этот режим позволяет использовать интеграции устройств из предоставленных плагинов Homebridge. «Мост» для приложения «Дом» на iOS не предоставляется!**

Ссылка на успешно протестированные плагины с примерами находится здесь: <https://forum.iobroker.net/viewtopic.php?f=20&t=15021>

### Локальный режим домашнего моста

Если вы хотите, чтобы опубликованный мост использовался приложением Home, а также взаимодействовать с ним из ioBroker и получать данные, но у вас еще не установлен Homebridge, используйте этот режим.

Локальный режим устанавливает текущую совместимую версию Homebridge и запускает её от имени пользователя ioBroker. Полную конфигурацию Homebridge вы задаёте через ioBroker.
Установка модулей Homebridge также выполняется через ioBroker.

**ВАЖНО: При использовании дочерних мостов (новая возможность Homebridge начиная с версии 1.3.x) адаптер НЕ может получить доступ к данным, предоставляемым этими дочерними мостами! Доступен только основной мост!**

### Глобальный режим домашнего моста

Если вы уже используете Homebridge (Apple OpenSource SmartHome) в качестве глобальной установки на хосте, где также работает ioBroker, то вы можете использовать эту существующую установку Homebridge и запустить её как процесс ioBroker. **В этом случае сервер Homebridge запускается процессом ioBroker.**

**ВАЖНО: Необходимо убедиться, что глобальная служба НЕ запускается системой или чем-либо подобным. Запуск будет выполнен самим ioBroker! См. ниже подробности о рекомендуемой настройке.**

**ВАЖНО: Поскольку ioBroker запускает Homebridge, логирование также осуществляется ioBroker. Вы можете установить уровень логирования в экземпляре на «тихий», чтобы видеть все логи Homebridge, в противном случае будут отфильтрованы только важные данные.**

Кроме того, все состояния из Homebridge доступны в качестве состояний в ioBroker и позволяют управлять ими из ioBroker.

Для работы необходимо указать расположение глобальной папки node\_modules системы. Для этого выполните команду **npm root -g**. Кроме того, нужно указать путь к каталогу конфигурации Homebridge (обычно .homebridge в папке «users»).

**ВАЖНО: ioBroker работает от пользователя «iobroker», а Homebridge обычно работает от root или от пользователя homebridge (в зависимости от способа установки). Убедитесь, что пользователь ioBroker имеет доступ к папке «persistence» Homebridge, иначе вы увидите ошибки о невозможности сохранить файл, что может привести к сбою адаптера!**

**ВАЖНО: При использовании дочерних мостов (новая возможность Homebridge начиная с версии 1.3.x) адаптер НЕ может получить доступ к данным, предоставляемым этими дочерними мостами! Доступен только основной мост!**

#### Установка с использованием данных Global Bridge.

Благодаря @Anzic23 вот некоторые подробности о том, как лучше всего настроить Homebridge для глобального режима:

1. `sudo npm install -g --unsafe-perm homebridge homebridge-config-ui-x`
2. Установите hb-service (`sudo hb-service install --user homebridge`). Этот шаг необходим для создания необходимых файлов и каталогов.
3. Удалите hb-service (`sudo hb-service uninstall`).
4. после установки Homebridge

```bash
sudo chmod 777 -R /var/lib/homebridge/
sudo chmod 777 -R /usr/lib/node_modules/homebridge
```

В ioBroker:
Путь к глобальной папке Homebridge:
`/usr/lib/node_modules/homebridge`

Путь к глобальному каталогу конфигурации Homebridge:
`/var/lib/homebridge`

## Следующие плагины были протестированы в режиме по умолчанию.

- homebridge-chamberlain v1.0.1 — плагин для приводов гаражных ворот Chamberlain с поддержкой MyQ
- homebridge-doorbird v0.0.4 - Плагин для Doorbird
- homebridge-dyson-link v2.2.2 - Устройства Dyson Link
- homebridge-edomoticz v2.1.11 — Полноценный и актуальный плагин для Domoticz.
- homebridge-Fibaro-HC2 v2.1.5 - Интеграция с Fibaro HomeCenter
- homebridge-homee v0.2.4 — Полноценный и актуальный плагин для Homee.
- homebridge-ikea-tradfri-gateway v1.0.26 - Tradfri
- homebridge-noolite v0.0.29 - Noolite через модули USB MTRF-64 или МТРФ-64
- homebridge-platform-wemo v1.0.1 - плагин Belkin WeMo Platform
- homebridge-seasons v1.0.1 — плагин для отображения текущего времени года.
- homebridge-vera v0.8.2 - VeraLink — это приложение для аксессуаров Z-Wave от Vera (Node.js 8.11.3) ... и многое другое.

## TODO

- Тесты
- Ещё больше документации?!
- Проверьте и выясните, в каком режиме будут работать модули ESM (я ожидаю, что ни в каком).

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 6.0.1 (2026-12-24)
- (@Apollon77) Fixed: adapters that are based on this adapter (e.g. ham-wemo) work again with their own name and with `exitAfter`

### 6.0.0 (2026-12-23)
- (@Apollon77) BREAKING: Node.js 22 (>= 22.20), 24 or 26 is required, also js-controller >= 6.0.11 and Admin >= 7.6.17
- (@bluefox/@Apollon77) BREAKING: Homebridge 2.6.0 (HAP-NodeJS 2.4.0) in wrapper and local mode. Plugins must be compatible with Homebridge 2 - check your plugins for updates! Plugins that are not maintained anymore (e.g. homebridge-sun-position) may stop working.
- (@bluefox) Global mode supports Homebridge 2 installations (Homebridge 1 still works)
- (@Apollon77) Added the Ukrainian translation
- (@bluefox) Fixed: a local Homebridge in another version is updated to the Homebridge version the adapter requires
- (@bluefox) Fixed: the valid values of characteristics are written to `common.states`
- (@bluefox) Fixed: the option "Use insecure Homebridge mode" is used in global and local mode
- (@Apollon77) Wrapper mode: accessories of plugins with child bridge settings and external accessories (e.g. cameras) are available too
- (@Apollon77) Global and local mode: external accessories (e.g. cameras) are available too
- (@Apollon77) Messages of the plugins (except in child bridges) are written to the log with their level (info, warn or error), because they can contain e.g. a code for the login. Before, info messages were only visible with log level debug, and warnings and errors were not in the log.
- (@Apollon77) If Homebridge cannot start, the instance stops with an error and js-controller restarts it. Before, the instance stayed green without any function.
- (@Apollon77) When the instance stops, plugins get time to finish their work (e.g. to save data or to close connections)
- (@Apollon77) Fixed: a state does not jump back to the old value anymore after a write to a slow device
- (@Apollon77) Fixed: value changes are not lost anymore when a plugin updates an accessory directly after adding it (global and local mode)
- (@Apollon77) Fixed: an error in one accessory does not block all following accessories anymore (global and local mode)
- (@Apollon77) Fixed: the update button of the Homebridge tab updates the plugin. Before, only the version in the settings was changed. All instances share the installed plugins, so use the same version in each of them.
- (@Apollon77) Fixed: if a device rejects a value, the state gets the value of the device again
- (@Apollon77) Fixed: a value that changed to `false`, 0 or an empty text during the start is not overwritten by the older value
- (@Apollon77) Fixed: "update all modules" without additional modules does not reinstall Homebridge at every start anymore
- (@Apollon77) Fixed: after a restart during the installation of a plugin, the instance waits until npm has finished instead of starting a second npm
- (@Apollon77) Homebridge tab: if a plugin has several configuration sections, the tab asks which one to edit, and removing the plugin removes all of them
- (@Apollon77) Homebridge tab: saving does not revert changes that were made in the settings meanwhile
- (@Apollon77) Homebridge tab: an existing configuration of a plugin is found in more cases, and the tab asks if it cannot find it
- (@Apollon77) Fixed: changes that plugins make to the Homebridge configuration (e.g. a renewed login token of homebridge-ring) are kept in wrapper and local mode
- (@Apollon77) Optimize value determination on accessory initialization

### 5.3.1 (2022-09-28)
* (bluefox) Updated GUI packages

### 5.3.0 (2022-09-15)
* (Apollon77) Add option to enable Homebridge debug logging

### 5.2.4 (2022-09-15)
* (Apollon77) Prevent crash when accessing a state which is not controllable anymore

## License
The MIT License (MIT)

Copyright (c) 2018-2026 Apollon77 <ingo@fischer-ka.de>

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