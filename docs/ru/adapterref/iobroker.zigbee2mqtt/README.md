---
chapters: {"pages":{"en/adapterref/iobroker.zigbee2mqtt/README.md":{"title":{"en":"ioBroker.zigbee2mqtt"},"content":"en/adapterref/iobroker.zigbee2mqtt/README.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/wiki.md":{"title":{"en":"Wiki"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/wiki.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_AdapterConfig.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_AdapterConfig.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started_move.md":{"title":{"en":"Installation incl. moving from ioBroker/Zigbee adapter"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started_move.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_faq.md":{"title":{"en":"FAQ"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_faq.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_Instruction_Proxmox_Container.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_Instruction_Proxmox_Container.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.zigbee2mqtt/README.md
title: ioBroker.zigbee2mqtt
hash: dGA/zA9bMI1dk87kmS43Zv8chMcI6nolA2aAws7WVbY=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.zigbee2mqtt.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.zigbee2mqtt.svg)
![Количество установок](https://iobroker.live/badges/zigbee2mqtt-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/zigbee2mqtt-stable.svg)
![NPM](https://nodei.co/npm/iobroker.zigbee2mqtt.png?downloads=true)
![Тестирование и выпуск](https://github.com/arteck/ioBroker.zigbee2mqtt/workflows/Test%20and%20Release/badge.svg)
![CodeQL](https://github.com/arteck/ioBroker.zigbee2mqtt/actions/workflows/codeql.yml/badge.svg?branch=main)

<img src="admin/zigbee2mqtt.png" width="200" />

# ioBroker.zigbee2mqtt

**Тесты:**

## адаптер zigbee2mqtt для ioBroker

Этот адаптер позволяет управлять точками данных устройств экземпляра Zigbee2MQTT в ioBroker.\
Во время работы адаптер сохраняет распознанные классы в `native.typeDetector`, а нормализованную сводку типов expose и features из Zigbee2MQTT - в `native.exposeTypes`. Это позволяет таким потребителям, как [ioBroker.type-detector](https://github.com/ioBroker/ioBroker.type-detector), классифицировать поддерживаемые устройства, сохраняя общую информацию expose для нераспознанных устройств, и при этом не добавляет никаких состояний.

## Поиск неисправностей

Если в логе вы видите сообщение с текстом Caught by controller\[1]: /opt/iobroker/node\_modules/iobroker.zigbee2mqtt/node\_modules/sharp/lib/sharp.js, проверьте настройки вашей виртуальной машины.

<img width="619" height="238" alt="grafik" src="https://github.com/user-attachments/assets/83879925-96f8-4c33-a6cd-2b68e4b41780" />
<img width="618" height="216" alt="grafik" src="https://github.com/user-attachments/assets/30c33952-b055-4d6f-99d9-f7cc49831db3" />
<img width="711" height="497" alt="grafik" src="https://github.com/user-attachments/assets/803340a6-f000-4e64-b53f-8e80f2a13127" />

## Документация по адаптеру

[Документация по адаптеру](/#/docs/adapterref/iobroker.zigbee2mqtt/docs/wiki.md)

## Обновление временных меток

Включите опцию **Всегда обновлять полученные состояния, даже если значение не изменилось** в конфигурации экземпляра, чтобы записывать каждое обычное состояние, содержащееся в полученном сообщении Zigbee2MQTT. Это соответствует семантике временных меток ioBroker: `ts` отслеживает обновления, а `lc` отслеживает изменения значения. По умолчанию опция отключена, чтобы сохранить существующее поведение и уменьшить количество записей. Она применяется ко всем обычным состояниям, включая дополнительные поля, при этом обработка действий/событий и импульсов остается без изменений.

Отсутствующие поля не обновляются. Zigbee2MQTT может включать кэшированные значения, поэтому `ts` не гарантирует новое физическое измерение. Интервалы отправки данных датчиками и настройки истории не затрагиваются.

## Changelog
### 4.0.1 (2026-12-25)
* (arteck) fix languages

### 4.0.0 (2026-12-24)
* (arteck)  add full type detector functions

### 3.2.15 (2026-12-23)
* (@GermanBluefox) Reports to the system health of admin 8.4: incompatible Zigbee2MQTT settings, pending restart, endless pairing, routers missing from the coordinator, unsupported devices and unfinished interviews
* (arteck) Dependencies have been updated

### 3.2.14 (2026-12-05)
* (@GermanBluefox) The port of the internal MQTT server is reported to js-controller 8, which warns when a port is used twice

### 3.2.13 (2026-12-05)
* (arteck)  fix [#717](https://github.com/arteck/ioBroker.zigbee2mqtt/issues/717)

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2025-2026 Arthur Rupp <arteck@outlook.com>,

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