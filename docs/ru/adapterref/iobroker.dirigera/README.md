---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.dirigera/README.md
title: ioBroker.dirigera
hash: p/NePH41gUo2ZSjw23jRDbThAROA9S73i27ohQSYrc4=
---
![Логотип](../../../en/adapterref/iobroker.dirigera/admin/dirigera.png)

# ioBroker.dirigera

Подключает [хаб IKEA DIRIGERA](https://www.ikea.com/gb/en/p/dirigera-hub-for-smart-products-white-smart-50503409/) к ioBroker через его локальный API. Каждое устройство, сопряжённое с хабом, Zigbee и Matter, а также его сцены и нажатия кнопок пультов отображаются как состояния. Без облака, без учётной записи IKEA и без сопряжения Matter.

> Этот адаптер не создан и не одобрен IKEA. Локальный API хаба не документирован IKEA, и обновление прошивки хаба может его изменить.

## Почему не Matter?

ioBroker также может обращаться к хабу по Matter. У этого адаптера есть два преимущества:

- **Сопряжение один раз.** Мост Matter хаба передаёт дальше только устройства Zigbee. Каждое устройство Matter, сопряжённое с хабом, пришлось бы передавать ioBroker по одному, каждое со своим кодом сопряжения. Этот адаптер сопрягается с хабом один раз и сразу получает все устройства.
- **Тот же вид, что в приложении IKEA.** Адаптер читает данные, которые хранит сам хаб, поэтому устройства, комнаты и значения совпадают с приложением. Сцены тоже включены.

## Требования

Node.js 22.12 или новее (библиотека хаба написана только в ESM и загружается через `require()`), js-controller 6.0.11 или новее, admin 7.6.20 или новее.

## Настраивать

1. Установите адаптер и откройте настройки экземпляра.
2. Нажмите **Find hub** или введите IP-адрес хаба (его можно узнать в списке устройств вашего роутера). Назначьте хабу фиксированный адрес IPv4 в роутере; адрес IPv6 может меняться, и тогда адаптер потеряет хаб.
3. Нажмите **Сопрячь с хабом**, затем нажмите кнопку действия на нижней стороне хаба в течение 60 секунд.
4. Сохраните настройки. `info.connection` станет true, и устройства появятся в `dirigera.0.devices`.

## Штаты

| Состояние                                                                                 | Значение                                                                           |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `devices.<id>.unreachable`                                                                | Устройство недоступно для хаба                                                     |
| `devices.<id>.info.*`                                                                     | Модель, прошивка, комната, время последней связи, статус обновления прошивки       |
| `devices.<id>.isOn`, `lightLevel`, `colorTemperature`, `colorHue`, `colorSaturation`      | Свет                                                                               |
| `devices.<id>.isOn`                                                                       | Розетки: включение и выключение                                                    |
| `devices.<id>.blindsTargetLevel` / `blindsCurrentLevel`                                   | Жалюзи, 100 = открыто (целевое значение доступно для записи)                       |
| `devices.<id>.blindsState`                                                                | Движение жалюзи: `stopped`, `up`, `down`                                           |
| `devices.<id>.stop`                                                                       | Жалюзи: запишите `true`, чтобы остановить движение                                 |
| `devices.<id>.currentActivePower`, `currentVoltage`, `currentAmps`, `totalEnergyConsumed` | Розетки и датчики энергии                                                          |
| `devices.<id>.childLock`, `statusLight`                                                   | Розетки и воздухоочистители: блокировка кнопок и светодиодный индикатор            |
| `devices.<id>.fanMode`                                                                    | Воздухоочиститель: 0 выкл, 1 авто, 2 низкая, 3 средняя, 4 высокая, 5 вкл           |
| `devices.<id>.filterAlarmStatus`, `filterElapsedTime`, `filterLifetime`                   | Фильтр воздухоочистителя: индикатор замены, использовано минут, минут срока службы |
| `devices.<id>.currentTemperature`, `currentRH`, `currentCO2`, `currentPM25`, `vocIndex`   | Датчики качества воздуха (`currentPM25` также на воздухоочистителях)               |
| `devices.<id>.isDetected`, `isOpen`, `waterLeakDetected`, `illuminance`                   | Прочие датчики                                                                     |
| `devices.<id>.batteryPercentage`                                                          | Батарея                                                                            |
| `devices.<id>.lastPress`                                                                  | Пульт: `singlePress`, `doublePress`, `longPress` (записывается при каждом нажатии) |
| `scenes.<id>.trigger`                                                                     | Запишите `true`, чтобы запустить сцену                                             |

Переключатели, уровни, цвета, режим вентилятора, блокировка от детей и индикатор состояния доступны для записи, если устройство сообщает, что принимает такие значения; в противном случае они только для чтения. Записанное вами значение подтверждается (`ack: true`), когда хаб возвращает его обратно. Значение, равное текущему, подтверждается сразу, без запроса к хабу.

Хаб может сообщать о некоторых изделиях как о нескольких устройствах, например розетка GRILLPLATS (выход и счётчик энергии) и датчик TIMMERFLOTTE (температура и влажность). Адаптер объединяет их в одно устройство. Состояние, которое есть у нескольких частей, выводится в отдельном канале для каждой части: у пульта с двумя кнопками, например BILRESA, есть `devices.<id>.part1.lastPress` и `devices.<id>.part2.lastPress`.

У STYRBAR один `lastPress` для всех четырёх кнопок: хаб сообщает, что кнопка была нажата, но не сообщает, какая именно.

Устройства, удалённые из хаба, по умолчанию не удаляются: `unreachable` становится true. Если они удалены окончательно, удалите их объекты вручную или включите опцию **Удалять объекты удалённых устройств** в настройках экземпляра. Тогда адаптер удаляет объекты устройства, включая такие настройки, как история и комната, когда хаб сообщает об удалении устройства и больше не перечисляет его. Устройства, удалённые в те периоды, когда адаптер не был подключён, а также сцены по-прежнему необходимо удалять вручную.

Устройство, которое снова сопрягается с хабом, получает там новый ID. Адаптер распознает его по серийному номеру и модели и сохраняет его объекты, включая историю, комнату и ID, используемые в скриптах. Для этого:

- Эта версия адаптера должна быть подключена к хабу до того, как устройство будет сопряжено повторно.
- Настройка **Удалять объекты удаленных устройств** должна быть выключена на время сопряжения. Иначе объекты будут удалены, когда хаб удалит устройство, прежде чем покажет новое.
- Серийный номер и модель должны быть уникальными. Если несколько устройств имеют одинаковые серийный номер и модель, устройство получит новые объекты.

## Сообщение о проблемах

Адаптер разрабатывался без собственного хаба, на основе записанных данных. Если устройство отсутствует, показывает неверные значения или команда не работает, нажмите **Create diagnostics file** в настройках экземпляра, скачайте `diagnostics.json` в разделе Admin → Files → `dirigera.0` и прикрепите его к [GitHub issue](https://github.com/typhosj/ioBroker.dirigera/issues). Адаптер заменяет имена и удаляет коды сопряжения, серийные номера, местоположение, медиаданные и пользовательские данные. Серийный номер заменяется четырёхсимвольным `serialHash`, по которому видно, сохранил ли устройство свой номер после повторного сопряжения. Перед публикацией просмотрите файл и удалите его в разделе Files: любой, у кого есть доступ к файлам ioBroker, может прочитать его содержимое.

Особенно нужны сведения о том, движутся ли жалюзи в правильном направлении, выражены ли значения энергии в кВт·ч и какие пульты сообщают о нажатиях кнопок.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.5.0 (2026-12-28)

- (typhosj) **Breaking:** The object IDs of all devices no longer end in a number such as `_1`; until now this applied only to devices that the hub marks as one product (reported in the forum)
- (typhosj) The old objects of these devices are deleted, including settings such as history and room; scripts, aliases and visualizations need the new IDs
- (typhosj) A device that is paired with the hub again is recognized by its serial number and keeps its objects, including history and room (reported in the forum)
- (typhosj) New state `info.serialNumber`

### 0.4.0 (2026-12-27)

- (typhosj) "Find hub" prefers the IPv4 address of the hub and takes an IPv6 address only when the hub reports no other (reported in the forum)
- (typhosj) The diagnostics file has a short hash in place of each serial number, to find out whether a device keeps its number when it is paired again (reported in the forum)
- (typhosj) README: advantages over connecting the hub through Matter (reported in the forum)

### 0.3.0 (2026-12-26)

- (typhosj) **Breaking:** Products that the hub reports as several devices, such as GRILLPLATS plugs and TIMMERFLOTTE sensors, are now one device with a new object ID (reported in the forum)
- (typhosj) The old objects of these devices are deleted, including settings such as history and room; scripts and visualizations need the new IDs
- (typhosj) Settings page: "Pair with hub" looked like plain text and is now a filled button, and all buttons are aligned on the left (reported in the forum)

### 0.2.0 (2026-12-25)

- (typhosj) New option, off by default: delete the objects of a device when it is removed from the hub (#13)
- (typhosj) The settings page says where to find the diagnostics file, and the message after creating it is shorter (#12)

### 0.1.3 (2026-12-20)

- (typhosj) Every button event from the hub is written to the debug log with its full content, to find out how remotes with several buttons can be told apart (#5)

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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