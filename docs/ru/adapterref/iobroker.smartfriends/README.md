---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.smartfriends/README.md
title: ioBroker.smartfriends
hash: 6F9SGPGnpo1vcrECahKudBaE+d+sU2tBV3Zk8GKk8T0=
---
![Логотип](../../../en/adapterref/iobroker.smartfriends/admin/smartfriends.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.smartfriends.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.smartfriends.svg)
![Количество установок (последнее)](https://iobroker.live/badges/smartfriends-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/smartfriends-stable.svg)
![Известные уязвимости](https://snyk.io/test/github/Black-Thunder/ioBroker.smartfriends/badge.svg)
![NPM](https://nodei.co/npm/iobroker.smartfriends.png?downloads=true)
![Тестирование и выпуск](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/test-and-release.yml/badge.svg)
![Reviewdog](https://github.com/Black-Thunder/ioBroker.smartfriends/actions/workflows/code-quality.yml/badge.svg)

# ioBroker.smartfriends

## адаптер smartfriends для ioBroker

Этот адаптер позволяет напрямую **интегрировать** устройства **SmartFriends Box** (например, Smart Friends Box от Schellenberg, ABUS, Paulmann, STEINEL и др.) в ioBroker — **без использования официального облака** .

Адаптер устанавливает прямое соединение со шлюзом для локального управления устройствами и получения от них запросов.

Адаптер проверяет цепочку сертификатов шлюза по встроенному центру сертификации (CA) перед входом в систему. Для сертификатов с полем Subject Alternative Name (SAN) он проверяет настроенный IPv4-адрес. Существующие коробки SmartFriends без SAN и с точным общим именем (common name) `homeserver` продолжают работать без изменения конфигурации. Это общее имя не позволяет различать отдельные коробки. **Игнорировать ошибки SSL** по умолчанию выключено; при включении эта настройка отключает проверку обеих характеристик сертификата.

## Документация:

- [Описание на английском языке](https://github.com/Black-Thunder/ioBroker.smartfriends/tree/master/docs/en/smartfriends.md)
- [Deutsche Beschreibung](https://github.com/Black-Thunder/ioBroker.smartfriends/tree/master/docs/de/smartfriends.md)

## Обсуждение:

- [Форум ioBroker](https://forum.iobroker.net/topic/83202)

## Благодарности

Особая благодарность и признательность [LoPablo](https://github.com/LoPablo/SchellenbergApi) за обратное проектирование API!

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->

### __WORK IN PROGRESS__

- (Black-Thunder) Verify the gateway TLS identity before login while supporting existing boxes with a CN-only `homeserver` certificate.
- (Black-Thunder) Use the default gateway port (4300) when omitted, preserve configured ports and reject fractional ports as in Admin.

### 2.2.0-alpha.1 (2026-12-27)

- (Black-Thunder) Process usable entries in partial gateway replies and retry synchronization when the inventory is unusable.
- (Black-Thunder) Refresh limits, units, enum options and button commands on existing states when device capabilities change.
- (Black-Thunder) Add supported devices announced by the gateway without restarting the adapter.
- (Black-Thunder) Keep device updates on the original state paths and route standalone controls to the correct device.
- (Black-Thunder) Reconnect after a gateway command timeout and fail outstanding commands so late replies cannot confirm another command.
- (Black-Thunder) Fix lost gateway messages when a network chunk contains a complete message and part of the next one.

### 2.2.0-alpha.0 (2026-12-27)

- (Black-Thunder) Isolate gateway connections so stopping an instance or changing its credentials does not disconnect other instances in compact mode.
- (Black-Thunder) Request full device lists after login, retry gateway error 72 once per session and correct calendar timestamps
- (Black-Thunder) Close failed sessions, apply reconnect delays and report a connection only after device synchronization
- (Black-Thunder) Acknowledge numeric controls only with values reported by the gateway.
- (Black-Thunder) Trigger buttons only on `true` and reset only buttons after sending.
- (Black-Thunder) Removed authentication data and raw gateway messages from debug logs

### 2.1.0 (2026-08-26)

- (Black-Thunder) Adapter requires js-controller >=7.2.2 and admin >=7.9.0 now
- (Black-Thunder) Support for the central ioBroker credentials store was added, while legacy username/password configuration remains supported for backwards compatibility
- (Black-Thunder) Automatic reconnection is now stopped when the gateway rejects the configured login parameters

### 2.0.0 (2026-06-01)

- (copilot) Adapter requires node.js >= 22 now
- (Black-Thunder) Additional irrelevant gateway messages are now ignored
- (Black-Thunder) Dependencies were updated

### 1.3.6 (2026-03-13)

- (Black-Thunder) Connection and reconnection logic to the gateway was refactored
- (Black-Thunder) Additional irrelevant gateway messages are now ignored
- (Black-Thunder) Adapter requires admin version >=7.6.20 now

## License

MIT License

Copyright (c) 2025-2026 Black-Thunder <glwars@aol.de>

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