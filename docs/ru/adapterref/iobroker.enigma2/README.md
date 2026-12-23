---
chapters: {"pages":{"en/adapterref/iobroker.enigma2/README.md":{"title":{"en":"ioBroker enigma2"},"content":"en/adapterref/iobroker.enigma2/README.md"},"en/adapterref/iobroker.enigma2/admin/Blockly_Import.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.enigma2/admin/Blockly_Import.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.enigma2/README.md
title: ioBroker enigma2
hash: sSb3h4ah/ax2KHCnc786gYKcG/AObt/GAyp4F53APtA=
---
![Логотип](../../../en/adapterref/iobroker.enigma2/admin/enigma2.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.enigma2.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.enigma2.svg)
![NPM](https://nodei.co/npm/iobroker.enigma2.png?downloads=true)

---

# ioBroker enigma2

- Адаптер для ioBroker, позволяющий получать информацию от приемника enigma2 и отправлять команды.
- (Адаптер работает только на одном хосте! При установке на клиентском компьютере пока сохраняются проблемы.)

---

### Удалённое управление (веб-компонент)

Адаптер предоставляет веб-компонент `iob-enigma2-remote`: пульт дистанционного управления с текущим каналом, его пиконом и программой, питанием и меню питания (режим ожидания, перезапуск GUI, перезагрузка, глубокий режим ожидания), громкостью и отключением звука, навигационными, цифровыми, цветными и медиаклавишами, сообщением на телевизоре, информацией о ресивере и списками каналов (по пакетам, с текущим событием), таймерами (их можно удалять) и записями (их можно воспроизводить).

- В admin это вкладка каждого экземпляра (admin >= 8.3.10), в меню слева.
- vis-2, devices, aura и любой другой хост [веб-компонентов](https://github.com/ioBroker/web-components) предлагают его в своей палитре. В его настройках выбирается экземпляр, части, которые он отображает (программа, номер, цветные и медиаклавиши, списки), пакет списка каналов и то, спрашивать ли меню питания перед перезагрузкой.

Он занимает ту ширину, которая ему предоставлена: один столбец на телефоне, пульт рядом с программой от 640 пикселей, а списки в виде третьего столбца от 1000 пикселей.

---

### Функции

- BOX\_IP
- СЕТЬ
- CHANNEL\_SERVICEREFERENCE
- НАЗВАНИЕ\_КАНАЛА\_СЕРВИСА
- КАНАЛ
- ОПИСАНИЕ СОБЫТИЯ
- ПРОДОЛЖИТЕЛЬНОСТЬ СОБЫТИЯ
- ПРОДОЛЖИТЕЛЬНОСТЬ\_СОБЫТИЯ\_МИН
- СОБЫТИЕ ПРОДОЛЖАЕТСЯ
- EVENTREMAINING\_MIN
- ПРОЦЕНТ\_ПРОГРЕССА\_СОБЫТИЯ
- EVENT\_TIME\_START
- EVENT\_TIME\_END
- EVENT\_TIME\_PASSED
- Емкость жесткого диска
- HDD\_FREE
- ОТВЕТ\_СООБЩЕНИЕ
- МОДЕЛЬ
- ПРИГЛУШЕННЫЙ
- ПРОГРАММА
- ИНФОРМАЦИЯ О ПРОГРАММЕ
- ПРОГРАММА\_ПОСЛЕ
- PROGRAMM\_AFTER\_INFO
- ПОДДЕРЖИВАТЬ
- ОБЪЕМ
- WEB\_IF\_VERSION
- isRecording
- Таймер\_установлен
- MOVIE\_LIST (только openwebif и только если включён в настройках)
- TIMER\_LIST
- CHANNEL\_PICON (Путь к иконке - только для OpenWebIF)

---

### основной

- enigma2-CONNECTION

---

### Командование

Кнопки отправляют свою клавишу, если для них задано `true`; если вернуть их в `false`, ничего не отправляется.

- command.CHANNEL\_DOWN
- команда.CHANNEL\_UP
- команда.ВНИЗ
- команда.UP
- команда.ЭПГ
- команда.ВЫХОД
- команда.ЛЕВАЯ
- команда.МЕНЮ
- команда.MUTE\_TOGGLE
- команда.ОК
- command.PLAY\_PAUSE
- команда.РАДИО
- команда.REC
- команда.ДИСТАНЦИОННОЕ УПРАВЛЕНИЕ
- команда.ПРАВО
- команда.SET\_VOLUME
- command.STANDBY\_TOGGLE
- команда.СТОП
- команда.Т
- команда.UP
- команда.УМЕНЬШЕНИЕ\_ГРОМКОСТИ
- команда.VOLUME\_UP
- command.ZAP = переключение на ссылку на сервис, например значение enigma2.CHANNEL\_SERVICEREFERENCE или путь к записи

---

### Главное командование

- main\_command.DEEP\_STANDBY = Deepstandby
- main\_command.REBOOT = Перезагрузка
- main\_command.RESTART\_GUI = Перезапустить Enigma2 (GUI)
- main\_command.STANDBY = Standby
- main\_command.WAKEUP\_FROM\_STANDBY = Пробуждение из режима ожидания

---

### Сообщение

- Message.Text = Текст сообщения (Enter -> Send)
- Message.Type = Число от 0 до 3 (0 = Да/Нет; 1 = Информация; 2 = Сообщение; 3 = Внимание)
- Message.Timeout = время ожидания сообщения в секундах. Может быть пустым значением или числом секунд, через которое сообщение должно исчезнуть.

---

### Alexa\_Command

- Alexa\_Command.Mute = Команда Alexa
- Alexa\_Command.Standby = Команда Alexa

---

### sendTo

#### в Блокли

- сообщение = Текст сообщения
- msgType = Число от 0 до 3 (0 = Да/Нет; 1 = Информация; 2 = Сообщение; 3 = Внимание)
- timeout = время ожидания сообщения в секундах. Может быть пустым значением или числом секунд, через которое сообщение должно исчезнуть.

![Текст с изображением](../../../en/adapterref/iobroker.enigma2/admin/enigma2_message2.png)

### или

![Текст с изображением](../../../en/adapterref/iobroker.enigma2/admin/enigma2_message.png)

[> Импорт Blockly <](/#/docs/adapterref/iobroker.enigma2/admin/Blockly_Import.md)

Если `timeout` или `msgType` отсутствует, используются значения `Message.Timeout` и `Message.Type`.

#### на JavaScript

```js
sendTo('enigma2.0', 'send', {
    message: 'Test Messaget', /* Text of Message */
    timeout: 26,               /* timeout of Message in sec. (Can be empty or the Number of seconds the Message should disappear after.) */
    msgType: 1,                /* Number from 0 to 3 (0= Yes/No ; 1= Info ; 2=Message ; 3=Attention) */
});
```

#### Списки ресивера

Веб-компонент считывает списки с помощью этих команд; скрипты тоже могут их использовать. Ответ - это список или `{ error }`, если ресивер не отвечает.

| Командование  | Сообщение                      | Отвечать                                                                               |
| ------------- | ------------------------------ | -------------------------------------------------------------------------------------- |
| `getBouquets` | -                              | `[{ value, label }]`: ссылка на сервис и название каждого пакета                       |
| `getChannels` | `{ bouquet }` (пусто: первый)  | `[{ value, label, event, start, duration, picon }]`; `picon` только с OpenWebif        |
| `getTimers`   | -                              | `[{ serviceRef, channel, name, description, begin, end, state, disabled }]`, время в с |
| `getMovies`   | `{ dirname }` (необязательный) | `[{ serviceRef, title, description, channel, time, length }]`, сначала новейшие        |
| `deleteTimer` | `{ serviceRef, begin, end }`   | `{ result: true }`                                                                     |

```js
const channels = await sendToAsync('enigma2.0', 'getChannels', { bouquet: '' });
setState('enigma2.0.command.ZAP', channels[1].value);
```

---

### Экспертный режим

Эти состояния отображаются в браузере объектов только в экспертном режиме, поскольку они опасны, необработаны или технические: `main_command.DEEP_STANDBY`, `main_command.REBOOT`, `main_command.RESTART_GUI`, `command.REMOTE-CONTROL`, `Message.Type`, `Message.Timeout`, `enigma2.CHANNEL_SERVICEREFERENCE`, `enigma2.WEB_IF_VERSION` и `enigma2.NETWORK`. Они работают как прежде.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.5.0 (2026-12-20)
- (GermanBluefox) Added: web component `iob-enigma2-remote`, a remote control with channel, programme, power menu, volume, all keys, messages and the lists of channels, timers and recordings; also shown as a tab of the instance in admin
- (GermanBluefox) Added: `sendTo` commands `getBouquets`, `getChannels`, `getTimers`, `getMovies` and `deleteTimer`
- (GermanBluefox) Fixed: no more warnings "has no existing object" for `enigma2.MOVIE_LIST` while the movie list is switched off, and for `enigma2.CHANNEL_PICON` with the Dream web interface; values left without object are deleted at the start (#449)
- (GermanBluefox) The movie list is read only while it is switched on, and only with OpenWebif
- (GermanBluefox) Dangerous, raw and technical states are shown only in the expert mode
- (GermanBluefox) The volume is read at once after mute and the volume keys, the channel at once after `command.ZAP`
- (GermanBluefox) Adapter requires admin >= 8.3.10 now

### 2.4.0 (2026-12-20)
- (GermanBluefox) Fixed: `command.ZAP` with the path of a recording no longer crashes the adapter; an empty value is ignored (#447)
- (GermanBluefox) Fixed: buttons send their key only when set to `true`, so a client that resets them to `false` no longer presses them twice (#447)
- (GermanBluefox) Fixed: `Alexa_Command.Mute` only toggles mute when the sound has to change (#447)
- (GermanBluefox) Fixed: the movie list of OpenWebif (`enigma2.MOVIE_LIST`) is filled again
- (GermanBluefox) Fixed: stopping the adapter no longer waits for the stop timeout of js-controller
- (GermanBluefox) Fixed: a request that the receiver does not answer is given up after 30 s, polling does not pile up
- (GermanBluefox) Fixed: a message of the Blockly block without timeout or type no longer crashes the adapter
- (GermanBluefox) The password is stored encrypted and no longer written into the debug log; a stored password is converted at the first start
- (GermanBluefox) `Message.Type` shows its values, `Message.Timeout` has the unit s
- (GermanBluefox) Adapter rewritten in TypeScript; it can no longer be installed from GitHub, only from npm
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now

### 2.3.0 (2026-03-05)
- (mcm1957) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (mcm1957) Dependencies have been updated.

### 2.2.3 (2024-12-22)
* (mcm1957) Adapter has been moigrated to @iobroker/eslint-config. [#266]

### 2.2.2 (2024-12-22)
* (mcm1957) States 'message.*' are writeable again now. [#273]
* (mcm1957) Dependencies have been updated.

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>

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