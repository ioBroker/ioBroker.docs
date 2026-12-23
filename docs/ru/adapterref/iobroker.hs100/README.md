---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.hs100/README.md
title: ioBroker.hs100
hash: YkPZUxB4ikDMU9S8K9EPIYwJRMuXvDQluEO/2OHfQB0=
---
![Логотип](../../../en/adapterref/iobroker.hs100/admin/hs100.png)

![Количество установок](https://iobroker.live/badges/hs100-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.hs100.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.hs100.svg)
![NPM](https://nodei.co/npm/iobroker.hs100.png?downloads=true)

# ioBroker.hs100

\=================

## Адаптер TP-Link для ioBroker

с поддержкой розеток и ламп TP-Link

Устройства:
розетка hs100
розетка hs110
лампа LBxxx

Новые прошивки Kasa (например, для HS100 с аппаратной версией 4.x) больше не отвечают на порту 9999 и вместо этого управляются по протоколу KLAP (HTTP, порт 80). У каждого устройства есть настройка Protocol: режим Auto сначала пробует порт 9999 и переходит на KLAP, когда устройство отказывает в этом подключении, также можно выбрать Legacy или KLAP. Для KLAP нужна учетная запись TP-Link, к которой было привязано устройство (Main Settings); устройства, которые никогда не добавлялись в учетную запись, принимают вход с логином для настройки Kasa и без нее.

---

## Changelog
### **WORK IN PROGRESS**
* (AlanSRU) Support Kasa devices that use KLAP (HTTP, port 80) instead of port 9999: per-device protocol (auto, legacy, KLAP) and an optional TP-Link account

### 3.1.0 (2026-11-27)
* (arteck) Dependencies have been updated
* (copilot) Adapter requires node.js >= 22 now
* (arteck) redesign

### 3.0.6 (2026-04-14)
* (arteck) Dependencies have been updated

### 3.0.5 (2025-05-16)
* (arteck) dependency update

### 3.0.4 (2025-04-04)
(arteck) add i18n language folder

### 3.0.3 (2025-04-02)
(arteck) correct translations

## License
The MIT License (MIT)

Copyright (c) 2014-2026 Arthur Rupp arteck@outlook.com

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