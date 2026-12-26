---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.dirigera/README.md
title: ioBroker.dirigera
hash: bESuNyfmS5OB9n8tyspbpu9HFco/noZb/MC3WQk74Q4=
---
![Логотип](../../../en/adapterref/iobroker.dirigera/admin/dirigera.png)

# ioBroker.dirigera

Подключает [хаб IKEA DIRIGERA](https://www.ikea.com/gb/en/p/dirigera-hub-for-smart-products-white-smart-50503409/) к ioBroker через его локальный API. Каждое устройство, сопряжённое с хабом, Zigbee и Matter, а также его сцены и нажатия кнопок пультов отображаются как состояния. Без облака, без учётной записи IKEA и без сопряжения Matter.

> Этот адаптер не создан и не одобрен IKEA. Локальный API хаба не документирован IKEA, и обновление прошивки хаба может его изменить.

## Требования

Node.js 22.12 или новее (библиотека хаба написана только в ESM и загружается через `require()`), js-controller 6.0.11 или новее, admin 7.6.20 или новее.

## Настраивать

1. Установите адаптер и откройте настройки экземпляра.
2. Нажмите **Найти хаб** или введите IP-адрес хаба (его можно узнать в списке устройств вашего роутера).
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

У STYRBAR одно `lastPress` для всех четырёх кнопок: хаб сообщает, что нажата кнопка, но не сообщает, какая именно. BILRESA с двумя кнопками отображается как отдельное устройство для каждой кнопки, у каждого из которых свой `lastPress`.

Устройства, удалённые из хаба, по умолчанию не удаляются: `unreachable` становится true. Если они удалены окончательно, удалите их объекты вручную или включите опцию **Удалять объекты удалённых устройств** в настройках экземпляра. Тогда адаптер удаляет объекты устройства, включая такие настройки, как история и комната, когда хаб сообщает об удалении устройства и больше не перечисляет его. Устройства, удалённые в те периоды, когда адаптер не был подключён, а также сцены по-прежнему необходимо удалять вручную.

## Сообщение о проблемах

Адаптер разрабатывался без собственного хаба, на основе записанных данных. Если устройство отсутствует, показывает неверные значения или команда не работает: нажмите **Создать файл диагностики** в настройках экземпляра, скачайте `diagnostics.json` в разделе Admin → Files → `dirigera.0` и приложите его к [GitHub issue](https://github.com/typhosj/ioBroker.dirigera/issues). Адаптер заменяет имена и удаляет коды сопряжения, серийные номера, местоположение, медиаданные и пользовательские данные. Перед публикацией просмотрите файл и затем удалите его в Files: любой, у кого есть доступ к файлам ioBroker, может прочитать его содержимое.

Особенно нужны сведения о том, движутся ли жалюзи в правильном направлении, выражены ли значения энергии в кВт·ч и какие пульты сообщают о нажатиях кнопок.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.0 (2026-12-25)

- (typhosj) New option, off by default: delete the objects of a device when it is removed from the hub (#13)
- (typhosj) The settings page says where to find the diagnostics file, and the message after creating it is shorter (#12)

### 0.1.3 (2026-12-20)

- (typhosj) Every button event from the hub is written to the debug log with its full content, to find out how remotes with several buttons can be told apart (#5)

### 0.1.2 (2026-12-09)

- (typhosj) The device state `isReachable` is replaced by `unreachable` (true when the hub cannot reach the device), with the role the type detector expects; existing objects are converted on start

### 0.1.1 (2026-12-09)

- (typhosj) The hub certificate check can no longer be turned off from outside the adapter
- (typhosj) The hints in the instance settings use the full width on every screen size
- (typhosj) The instance settings and their messages are translated correctly into all eleven admin languages
- (typhosj) Hub IDs with capital letters get object IDs in lower case, so no two differ only in case

### 0.1.0 (2026-12-08)

- (typhosj) Initial release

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