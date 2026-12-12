---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nubert-sub/README.md
title: ioBroker.nubert-sub
hash: SkIfT0qNo0LFUqCqi0o/vdawaZspf5pEPvsE/KNuZyY=
---
![Логотип](../../../en/adapterref/iobroker.nubert-sub/admin/nubert-sub.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.nubert-sub.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.nubert-sub.svg)
![Тестирование и выпуск](https://github.com/Smallfeuer/ioBroker.nubert-sub/workflows/Test%20and%20Release/badge.svg)

# ioBroker.nubert-sub

Управление сабвуфером **Nubert X-Sub** из ioBroker через Bluetooth LE.
Производитель: [Nubert electronic GmbH](https://www.nubert.de/).

> **Неофициальный проект.** Не связан с Nubert electronic GmbH, не одобрен и не поддерживается компанией. "Nubert" и "X-Sub" являются товарными знаками их правообладателя и используются здесь только для описания того, с каким устройством работает этот адаптер. Используйте на свой страх и риск.

**[Руководство на немецком языке](https://github.com/Smallfeuer/ioBroker.nubert-sub/blob/main/docs/de/README.md)**

## Функции

| Состояние                        | Тип         | Описание                                                                                                    |
| -------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------- |
| `power`                          | boolean, rw | on (`true`) / standby (`false`); перед выключением сабвуфер сначала пробуждается (см. ниже)                 |
| `level`                          | number, rw  | уровень в дБ, −15 … +6                                                                                      |
| `lowpass`                        | number, rw  | частота среза фильтра низких частот в Гц, 35 … 140 (шаг 5 Гц)                                               |
| `phase180`                       | boolean, rw | фаза 0° / 180°                                                                                              |
| `input`                          | number, rw  | вход: `0` = AUX, `1` = Wireless                                                                             |
| `autoPower`                      | boolean, rw | автоматическое включение: включается при поступлении сигнала                                                |
| `led`                            | number, rw  | подсветка светодиода: `0` = обычный режим, `1` = автоматическое затемнение, `2` = автоматическое выключение |
| `roomEq`                         | boolean, ro | комнатная коррекция (room EQ) активна                                                                       |
| `refresh`                        | кнопка      | прочитать состояние сейчас                                                                                  |
| `firmware`, `lastReply`, `error` | string, ro  | диагностика                                                                                                 |
| `raw`                            | string, rw  | отправить необработанные байты в шестнадцатеричном виде (только для опытных пользователей)                  |
| `info.connection`                | boolean, ro | сабвуфер доступен (последнее подключение прошло успешно), статус экземпляра зеленый/красный                 |
| `bleConnected`                   | boolean, ro | BLE-соединение открыто в данный момент (только на несколько секунд на каждую команду)                       |

**Выключение при включенной автоматической подаче питания:** примерно через 20 минут без входного сигнала сабвуфер переходит в спящий режим. В спящем режиме он игнорирует команду выключения (подтверждает ее, но снова включается при следующем сигнале) и сообщает тот же статус, что и "выключен". Поэтому адаптер сначала включает сабвуфер, а примерно через 3 с выключает его, если только последняя команда адаптера уже не выключила его. Светодиод ненадолго загорается.

Сабвуфер поддерживает **только одно BLE-соединение**. Адаптер подключается по необходимости и отключается через несколько секунд после последней активности, поэтому приложение X-Remote можно использовать в промежутках. Состояние считывается при запуске, сразу после включения и один раз после последней команды (по умолчанию через 60 с). Периодического опроса нет.

## Руководство по настройке

### 1. Требования

- Linux с **BlueZ** и адаптером Bluetooth LE (встроенным или USB-донглом), на расстоянии примерно до 10 м от сабвуфера
- ioBroker с js-controller версии ≥ 6, Node.js версии ≥ 22

Проверка на машине с ioBroker:

```bash
bluetoothctl show        # must list a controller with "Powered: yes"
```

| Платформа                                  | Что делать                                                                                                                                                                                                                                      |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Raspberry Pi OS**                        | Обычно ничего делать не нужно. Если `bluetoothctl show` выдает _No default controller available_: `sudo rfkill unblock bluetooth && sudo systemctl enable --now bluetooth`                                                                      |
| **Debian / Ubuntu**                        | `sudo apt install bluez && sudo systemctl enable --now bluetooth`                                                                                                                                                                               |
| **Виртуальная машина Proxmox**             | Передайте USB-донгл в виртуальную машину: `qm set <vmid> -usb1 host=<vendor>:<product>` (идентификаторы берутся из `lsusb` на хосте). Не используйте донгл на хосте одновременно. Внутри виртуальной машины установите BlueZ, как описано выше. |
| **Docker** _(не проверено)_                | BlueZ работает на хосте. Смонтируйте системную шину D-Bus в контейнер: `-v /run/dbus:/run/dbus:ro`                                                                                                                                              |
| **LXC-контейнер Proxmox** _(не проверено)_ | Так же, как и в Docker: BlueZ на хосте, в контейнер монтируется `/run/dbus` через bind mount                                                                                                                                                    |

Если в журнале появляется `org.freedesktop.DBus.Error.AccessDenied`, разрешите пользователю ioBroker использовать BlueZ:

```bash
sudo usermod -aG bluetooth iobroker
iobroker restart
```

### 2. Установка адаптера

Установите его в ioBroker Admin: **Адаптеры** → найдите "nubert-sub" → установите и добавьте экземпляр. (Пока адаптер новый, он доступен в репозитории "latest".)

### 3. Настройка

1. Убедитесь, что сабвуфер подключен к питанию и **приложение X-Remote отключено** (закройте его на телефоне).
2. Откройте настройки экземпляра и нажмите **Поиск сабвуфера (10 с)**. Адрес ближайшего устройства Nubert будет введен и сохранен автоматически.
3. Также можно ввести адрес вручную. Его можно найти с помощью `bluetoothctl` → `scan le` → строка _nubert X-Sub_.

Другие настройки: Bluetooth-адаптер (пусто = по умолчанию, например `hci1` для второго донгла), задержка считывания состояния, время простоя до отключения.

### 4. Сообщения о состоянии и ошибках

- **Статус экземпляра** ("подключено к устройству или службе"): зеленый, пока сабвуфер доступен, красный после запуска или если команда не смогла подключиться (5 попыток).
- Состояние ** `error` **: текст последней ошибки, после следующего успешного действия снова становится пустым.
- **Журнал**: `error` = сабвуфер или Bluetooth-адаптер недоступны, `warn` = отдельная команда не выполнена, `info` = запуск, результаты поиска, подключение потребовало нескольких попыток, `debug` = все отправленные и полученные байты.
- Фоновых автоматических повторов нет; следующая команда или `refresh` попробуют снова.

### 5. Устранение неполадок

| Симптом                                                                | Причина / решение                                                                                                                                                   |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| _сабвуфер недоступен (… попыток; …)_                                   | Закройте приложение X-Remote (пока оно подключено, сабвуфер не виден), проверьте питание и расстояние.                                                              |
| _Поиск сабвуфера_: ничего не найдено                                   | Сабвуфер без питания, к нему подключено приложение или он слишком далеко.                                                                                           |
| _Bluetooth-адаптер … недоступен_                                       | Нет контроллера: см. шаг 1 или неверное имя в поле "Bluetooth-адаптер".                                                                                             |
| Журнал ядра содержит `command 0x200c tx timeout`, адаптер сбрасывается | Известная проблема донглов на чипе Realtek RTL8761B. Адаптер повторяет попытки; донгл с другим чипом (Intel, CSR, Broadcom) позволяет этого избежать.               |
| Переключение занимает несколько секунд                                 | Первая попытка подключения прервана BlueZ (`le-connection-abort-by-local`); адаптер повторяет попытку через 1 с. Подробности можно увидеть, включив журнал отладки. |

## Протокол

Особенности протокола определены в целях совместимости. См. также независимые проекты [nubertctl](https://github.com/trougnouf/nubertctl) и [nubert-bluetooth](https://www.npmjs.com/package/nubert-bluetooth).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.8 (2026-12-05)
- Switching off now also works when the sub is asleep (auto power, no signal): the adapter wakes it first, then switches it off

### 0.4.7 (2026-11-30)
- New states `input` (AUX / Wireless), `autoPower` and `led` (normal / auto dim / auto off)
- Status read-back now also covers input, auto power and LED mode
- Switching on/off waits 5 s after a new connection (the sub sometimes confirmed but ignored an immediate power command)
- Fixed a D-Bus match rule leak (dbus-next never removed its match rules; after about 500 connections BlueZ refused new ones)
- Updated `@iobroker/testing` to 6.3.4, removed the German alias `an` for boolean values

### 0.4.6 (2026-11-18)
- All 11 languages for the name of `info.connection` (object check E6001)
- Timer settings also limited in code (read-back 5 to 600 s, idle 2 to 300 s)
- "Search sub": error text translated via admin i18n instead of an own language switch
- README: link to the manufacturer

### 0.4.5
- Type checking (tsconfig, `npm run check`), admin >= 7.6.20
- Clean shutdown without "delay called" warning
- Dependabot: auto-merge of patch/minor updates after all checks passed
- Older changelog moved to CHANGELOG_OLD.md

### 0.4.3
- Object names in all ioBroker languages; role of `bleConnected` is now `indicator`

### 0.4.2
- Fixes from the ioBroker repository check: adapter timers instead of plain setTimeout, current dependencies, tests with Node.js 26, German guide moved to docs/de

### 0.4.1
- Release via npm trusted publishing (no tokens)

### 0.4.0
- Translations (11 languages), icon, automatic tests, npm release

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Smallfeuer <small@dclu.de>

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