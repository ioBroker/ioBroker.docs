---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sureflap/README.md
title: ioBroker.sureflap
hash: zt5obcvNEnwHPAOB4NBc6HXIu14hYGof6TUDmeQngcM=
---
![Стабильная версия](https://iobroker.live/badges/sureflap-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.sureflap.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.sureflap.svg)
![Количество установок (последнее)](https://iobroker.live/badges/sureflap-installed.svg)
![Тестирование и выпуск](https://github.com/Sickboy78/ioBroker.sureflap/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.sureflap.png?downloads=true)

<p align="center">
  <img src="admin/sureflap.png" />
</p>

# ioBroker.sureflap

## Адаптер для умных устройств для домашних животных от Sure Petcare®

<p align="center">
  <img src="/admin/SureFlap_Pet_Door_Connect_Hub_Phone.png" />
</p>
<p align="center">
  <img src="/admin/Sure_Petcare_Surefeed_Feeder_Connect.png" />
  <img src="/admin/Sure_Petcare_Felaqua_Connect.png" />
</p>

## Конфигурация

Обязательно: укажите имя пользователя и пароль от вашей учетной записи Sure Petcare® на странице настройки адаптера.

Дополнительно: Включить или отключить историю событий в формате JSON и настроить количество элементов. Дополнительно: Установить пороговые значения полного и разряженного заряда батареи при использовании перезаряжаемых батарей. Это влияет на значения процента заряда батареи.

## Описание

Адаптер предоставляет информацию о настройках и состоянии вашей дверцы для животных, дверцы для кошек, кормушки или поилки.

Также отображается местоположение ваших питомцев, а также количество потребленной ими пищи и воды (с помощью кормушки и/или поилки).

Это позволяет вам управлять режимом блокировки и временем закрытия заслонки, а также устанавливать местоположение ваших питомцев.

Для работы адаптера требуется Node 20 или более поздняя версия.

### Изменяемые значения

Следующие состояния можно изменить, и изменения вступят в силу на вашем устройстве и будут отражены в приложении Sure Petcare®.

| состояние                                                              | описание                                                                                                                                                 | допустимые значения                                                                                        |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| HOUSEHOLD\_NAME.HUB\_NAME.control.led\_mode                            | устанавливает яркость светодиодов ступицы.                                                                                                               | **0** - выключено<br> **1** - высокий<br> **4** - приглушенный                                             |
| HOUSEHOLD\_NAME.HUB\_NAME.DEVICE\_NAME.control.pets.PET\_NAME.assigned | назначает или отменяет назначение питомца устройству.                                                                                                    | **верно** или **неверно**                                                                                  |
| HOUSEHOLD\_NAME.HUB\_NAME.FEEDER\_NAME.control.close\_delay            | устанавливает задержку закрытия крышки подающего устройства.                                                                                             | **0** - быстро<br> **4** - нормальный<br> **20** - медленно                                                |
| HOUSEHOLD\_NAME.HUB\_NAME.FLAP\_NAME.control.curfew\_enabled           | включает или отключает настроенный комендантский час                                                                                                     | **верно** или **неверно**                                                                                  |
| HOUSEHOLD\_NAME.HUB\_NAME.FLAP\_NAME.control.current\_curfew           | устанавливает текущий комендантский час.<br> Поддерживает 1 (дверца для животных) или до 4 (дверца для кошек) временных интервалов ограничения движения. | **\[{"enabled":true\|false, "lock\_time":"xx:xx", "unlock\_time":"xx:xx"}, ...]**                          |
| HOUSEHOLD\_NAME.HUB\_NAME.FLAP\_NAME.control.lockmode                  | устанавливает режим блокировки                                                                                                                           | **0** - открыто<br> **1** - блокировка<br> **2** - блокировка<br> **3** - закрыто (замок внутри и снаружи) |
| HOUSEHOLD\_NAME.HUB\_NAME.FLAP\_NAME.control.pets.PET\_NAME.type       | устанавливает тип питомца для назначенного питомца и заслонки.                                                                                           | **2** - домашнее животное, гуляющее на улице<br> **3** - домашний питомец, живущий в помещении             |
| HOUSEHOLD\_NAME.pets.PET\_NAME.inside                                  | определяет, находится ли ваш питомец внутри помещения.                                                                                                   | **верно** или **неверно**                                                                                  |

### Структура

Адаптер создает следующую иерархическую структуру:

adapter<br>
├ HOUSEHOLD\_NAME<br>
│ ├ HUB\_NAME<br>
│ │ ├ offline<br>
│ │ ├ online<br>
│ │ ├ serial\_number<br>
│ │ ├ signal<br>
│ │ │ ├ device\_rssi<br>
│ │ │ └ hub\_rssi<br>
│ │ ├ version<br>
│ │ │ ├ firmware<br>
│ │ │ └ hardware<br>
│ │ ├ control<br>
│ │ │ └ led\_mode<br>
│ │ ├ FELAQUA\_NAME<br>
│ │ │ ├ battery<br>
│ │ │ ├ battery\_percentage<br>
│ │ │ ├ offline<br>
│ │ │ ├ online<br>
│ │ │ ├ serial\_number<br>
│ │ │ ├ signal<br>
│ │ │ │ ├ device\_rssi<br>
│ │ │ │ └ hub\_rssi<br>
│ │ │ ├ version<br>
│ │ │ │ ├ firmware<br>
│ │ │ │ └ hardware<br>
│ │ │ ├ water<br>
│ │ │ │ ├ fill\_percent<br>
│ │ │ │ ├ last\_filled\_at<br>
│ │ │ │ └ weight<br>
│ │ │ └ control<br>
│ │ │     └ pets<br>
│ │ │        └ PET\_NAME<br>
│ │ │           └ assigned<br>
│ │ ├ FEEDER\_NAME<br>
│ │ │ ├ battery<br>
│ │ │ ├ battery\_percentage<br>
│ │ │ ├ offline<br>
│ │ │ ├ online<br>
│ │ │ ├ serial\_number<br>
│ │ │ ├ signal<br>
│ │ │ │ ├ device\_rssi<br>
│ │ │ │ └ hub\_rssi<br>
│ │ │ ├ version<br>
│ │ │ │ ├ firmware<br>
│ │ │ │ └ hardware<br>
│ │ │ ├ bowls<br>
│ │ │ │ └ 0..1<br>
│ │ │ │     ├ fill\_percent<br>
│ │ │ │     ├ food\_type<br>
│ │ │ │     ├ last\_filled\_at<br>
│ │ │ │     ├ Last\_zeroed\_at<br>
│ │ │ │     ├ target<br>
│ │ │ │     └ weight<br>
│ │ │ └ control<br>
│ │ │     ├ pets<br>
│ │ │     │ └ PET\_NAME<br>
│ │ │     │     └ assigned<br>
│ │ │     └ close\_delay<br>
│ │ └ FLAP\_NAME<br>
│ │     ├ battery<br>
│ │     ├ battery\_percentage<br>
│ │     ├ curfew\_active<br>
│ │     ├ last\_enabled\_curfew<br>
│ │     ├ offline<br>
│ │     ├ online<br>
│ │     ├ serial\_number<br>
│ │     ├ control<br>
│ │     │ ├ pets<br>
│ │     │ │ └ PET\_NAME<br>
│ │     │ │     ├ assigned<br>
│ │     │ │     └ type<br>
│ │     │ ├ curfew\_enabled<br>
│ │     │ ├ current\_curfew<br>
│ │     │ └ lockmode<br>
│ │     ├ signal<br>
│ │     │ ├ device\_rssi<br>
│ │     │ └ hub\_rssi<br>
│ │     └ version<br>
│ │        ├ firmware<br>
│ │        └ hardware<br>
│ ├ history<br>
│ │ └ json<br>
│ │     └ 0..24<br>
│ └ pets<br>
│     └ PET\_NAME<br>
│        ├ inside<br>
│        ├ name<br>
│        ├ since<br>
│        ├ food<br>
│        │ ├ last\_time\_eaten<br>
│        │ ├ time\_spent<br>
│        │ ├ times\_eaten<br>
│        │ └ dry..wet<br>
│        │     └ weight<br>
│        ├ movement<br>
│        │ ├ last\_direction<br>
│        │ ├ last\_flap<br>
│        │ ├ last\_flap\_id<br>
│        │ ├ last\_time<br>
│        │ ├ time\_spent\_outside\_<br>
│        │ └ times\_outside<br>
│        └ water<br>
│           ├ last\_time\_drunk<br>
│           ├ time\_spent<br>
│           ├ times\_drunk<br>
│           └ weight<br>
└ info<br>
&#x20;   ├ all\_devices\_online<br>
&#x20;   ├ connection<br>
&#x20;   ├ last\_update<br>
&#x20;   ├ offline\_devices<br>
&#x20;   ├ some\_devices\_offline<br>
&#x20;   └ version<br>

## Примечания

SureFlap®, Sure Petcare® и Felaqua® являются зарегистрированными товарными знаками компании [SureFlap Ltd.](https://www.surepetcare.com/)

Изображения устройств SureFlap® предоставляются компанией [Sure Petcare®](https://www.surepetcare.com/en-us/press) для бесплатного использования.

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->

### 3.5.0 (2026-12-29)

* (Sickboy78) dependency updates
* (Sickboy78) added offline state to devices and info.some_devices_offline

### 3.4.4 (2026-09-22)

* (Sickboy78) dependency updates
* (Sickboy78) reduce log messages
* (Sickboy78) add node.js 26 to test matrix

### 3.4.3 (2026-08-29)

* (Sickboy78) dependency updates
* (copilot) Adapter requires node.js >= 22 now
* (Sickboy78) code refactoring
* (Sickboy78) added unit tests

### 3.4.2 (2026-01-09)

* (Sickboy78) dependency updates
* (Sickboy78) add AlCalzone's Release Script

### 3.4.1 (2025-10-22)

* (Sickboy78) dependency updates
* (Sickboy78) migration to npm trusted publishing

## License

MIT License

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

Copyright (c) 2025-2026 Sickboy78 <asmoday_666@gmx.de>