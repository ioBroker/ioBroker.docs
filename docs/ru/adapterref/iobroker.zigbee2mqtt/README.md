---
chapters: {"pages":{"en/adapterref/iobroker.zigbee2mqtt/README.md":{"title":{"en":"ioBroker.zigbee2mqtt"},"content":"en/adapterref/iobroker.zigbee2mqtt/README.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/wiki.md":{"title":{"en":"Wiki"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/wiki.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_AdapterConfig.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_AdapterConfig.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started_move.md":{"title":{"en":"Installation incl. moving from ioBroker/Zigbee adapter"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_get-started_move.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_faq.md":{"title":{"en":"FAQ"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_faq.md"},"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_Instruction_Proxmox_Container.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.zigbee2mqtt/docs/EN/EN_Instruction_Proxmox_Container.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.zigbee2mqtt/README.md
title: ioBroker.zigbee2mqtt
hash: YHiEU73twgBZc+hWvXpfCXfgyMF21JY7AI9ndnpuHh8=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.zigbee2mqtt.svg)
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

Этот адаптер позволяет управлять точками данных устройств экземпляра Zigbee2MQTT в ioBroker.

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
### 3.2.12 (2026-11-29)
* (arteck) the `available` state now reflects the availability reported by Zigbee2MQTT only; cached device data replayed on WebSocket connect no longer flips an explicitly offline device back to true (#713)
* (arteck) subscribe to state changes with one wildcard pattern instead of one subscription per writable state, which reduces the Redis pattern count and the load on the states DB (#706)
* (DutchmanNL) add pairing from ioBroker: the switch `info.permit_join` opens Zigbee2MQTT's permit join for 254 seconds (false closes it), `info.permit_join_timeout` counts the seconds left and `info.pairing_message` reports open/closed, joined devices and interview results. While Zigbee2MQTT is offline or unreachable the switch stays closed and a request is refused at once

### 3.2.11 (2026-11-07)
* (DutchmanNL) fix devices staying unknown and commands being dropped after a WebSocket reconnect (e.g. heartbeat timeout): the bridge/devices and bridge/groups hash is now reset together with the caches

### 3.2.10 (2026-10-24)
* (arteck) Dependencies have been updated
* (arteck) fix high CPU load: skip reprocessing of unchanged bridge/devices and bridge/groups payloads (e.g. caused by a device in a rejoin/announce loop)
* (arteck) fix restart loop

### 3.2.9 (2026-09-19)
* (arteck) url fix

### 3.2.8 (2026-09-19)
* (arteck) fix also for dummy mqtt if ws selected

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