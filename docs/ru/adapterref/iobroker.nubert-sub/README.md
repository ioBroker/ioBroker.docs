---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nubert-sub/README.md
title: ioBroker.nubert-sub
hash: pelsAz+JG8pMpXFf7TxUiZWnNcJsOvtbiB7Eos0cp5M=
---
![Логотип](../../../en/adapterref/iobroker.nubert-sub/admin/nubert-sub.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.nubert-sub.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.nubert-sub.svg)
![Тестирование и выпуск](https://github.com/Smallfeuer/ioBroker.nubert-sub/workflows/Test%20and%20Release/badge.svg)

# IoBroker.nubert-sub
Управление сабвуфером **Nubert X-Sub** из ioBroker через Bluetooth LE. Производитель: [Nubert electronic GmbH](https://www.nubert.de/).

> **Неофициальный проект.** Не связан с Nubert electronic GmbH, не одобрен и не поддерживается этой компанией.
> "Nubert" и "X-Sub" являются товарными знаками их соответствующих владельцев и используются здесь только для того, чтобы указать, с каким устройством работает этот адаптер. Используйте на свой страх и риск.

**[Руководство на немецком](https://github.com/Smallfeuer/ioBroker.nubert-sub/blob/main/docs/de/README.md)**

## Возможности
| Состояние | Тип | Описание |
|---|---|---|
| `power` | boolean, rw | включено (`true`) / режим ожидания (`false`) |
| `lowpass` | number, rw | частота фильтра нижних частот в Гц, 35 … 140 (шаг 5 Гц) |
| `phase180` | boolean, rw | фаза 0° / 180° |
| `input` | number, rw | вход: `0` = AUX, `1` = Беспроводной |
| `autoPower` | boolean, rw | автопитание: включается при поступлении сигнала |
| `led` | number, rw | Подсветка LED: `0` = обычный, `1` = автозатемнение, `2` = автоотключение |
| `roomEq` | boolean, ro | room EQ активен |
| `refresh` | кнопка | прочитать статус сейчас |
| `firmware`, `lastReply`, `error` | string, ro | diagnostics |
| `raw` | string, rw | отправка сырых hex-байтов (только для опытных пользователей) |
| `info.connection` | boolean, ro | sub reachable (последнее подключение прошло успешно) - статус экземпляра зелёный/красный |
| `bleConnected` | boolean, ro | BLE-соединение открыто прямо сейчас (только на несколько секунд на каждую команду) |
| `bleConnected` | boolean, ro | BLE-соединение открыто в данный момент (только на несколько секунд на каждую команду) |

Sub принимает **только одно BLE-подключение**. Адаптер подключается по необходимости и отключается через несколько секунд после последней активности, поэтому приложение X-Remote можно использовать в промежутках.
Статус считывается при запуске, сразу после включения и один раз после последней команды (по умолчанию 60 с).
Периодического опроса нет.

## Руководство по настройке
### 1. Требования
- Linux с **BlueZ** и адаптером Bluetooth LE (встроенным или USB-донглом), в пределах ~10 м от устройства
- ioBroker с js-controller ≥ 6, Node.js ≥ 22

Проверьте машину ioBroker:

```bash
bluetoothctl show        # must list a controller with "Powered: yes"
```

| Платформа | Что делать |
|---|---|
| **Raspberry Pi OS** | Обычно ничего. Если `bluetoothctl show` выводит *No default controller available*: `sudo rfkill unblock bluetooth && sudo systemctl enable --now bluetooth` |
| **Proxmox VM** | Передайте USB-донгл в виртуальную машину: `qm set <vmid> -usb1 host=<vendor>:<product>` (ID можно получить из `lsusb` на хосте). Не используйте донгл на хосте одновременно. Внутри виртуальной машины установите BlueZ, как описано выше. |
| **Docker** *(не проверено)* | BlueZ работает на хосте. Смонтируйте системную шину D-Bus в контейнер: `-v /run/dbus:/run/dbus:ro` |
| **Proxmox LXC** *(не проверено)* | Как и в Docker: BlueZ на хосте, пробросьте `/run/dbus` в контейнер |
| **Proxmox LXC** *(не проверено)* | Как и в Docker: BlueZ на хосте, bind-mount `/run/dbus` в контейнер |

Если в журнале отображается `org.freedesktop.DBus.Error.AccessDenied`, разрешите пользователю ioBroker использовать BlueZ:

```bash
sudo usermod -aG bluetooth iobroker
iobroker restart
```

### 2. Установка адаптера
Установите его в ioBroker Admin: **Адаптеры** → найдите "nubert-sub" → установите, затем добавьте экземпляр.
(Пока адаптер новый, он доступен в репозитории "latest".)

### 3. Настройка
1. Убедитесь, что сабвуфер подключен к питанию, а **приложение X-Remote отключено** (закройте его на телефоне).
2. Откройте настройки экземпляра и нажмите **Search sub (10 s)**.

Адрес ближайшего устройства Nubert вводится и сохраняется автоматически.

3. В качестве альтернативы введите адрес вручную. Найдите его с помощью `bluetoothctl` → `scan le` → строка *nubert X-Sub*.

Прочие настройки: Bluetooth-адаптер (пусто = по умолчанию, например, `hci1` для второго донгла), задержка чтения статуса, время простоя до отключения.

### 4. Статусы и сообщения об ошибках
- **Статус экземпляра** ("подключен к устройству или сервису"): зеленый, пока sub доступен,

красный после запуска или после того, как команде не удалось подключиться (5 попыток).

- Состояние ** `error` **: текст последней ошибки, после следующего успешного выполнения снова становится пустым.
- **Log**: `error` = подписка или Bluetooth-адаптер недоступны, `warn` = отдельная команда не выполнена,

`info` = начало, результаты поиска, подключение потребовало нескольких попыток, `debug` = все байты отправлены/получены.

- В фоновом режиме автоматический повтор не выполняется; следующая команда или `refresh` попробуют снова.

### 5. Устранение неполадок
| Симптом | Причина / решение |
|---|---|
| *субустройство не доступно (… попыток; …)* | Закройте приложение X-Remote (пока оно подключено, субустройство не видно), проверьте питание и расстояние. |
| *Поиск подустройства*: ничего не найдено | Подустройство без питания, приложение подключено или слишком далеко. |
| *Адаптер Bluetooth … недоступен* | Контроллер отсутствует: см. шаг 1, или неверное имя в "Bluetooth adapter". |
| Журнал ядра `command 0x200c tx timeout`, сбросы адаптера | Известная проблема адаптеров Realtek на чипе RTL8761B. Адаптер повторяет попытки; адаптер с другим чипом (Intel, CSR, Broadcom) этой проблемы избегает. |
| Переключение занимает несколько секунд | Первая попытка подключения прерывается BlueZ (`le-connection-abort-by-local`); адаптер повторяет попытку через 1 с. Включите журнал отладки, чтобы получить подробности. |

## Протокол
Детали протокола были определены в целях совместимости. См. также независимые проекты [nubertctl](https://github.com/trougnouf/nubertctl) и [nubert-bluetooth](https://www.npmjs.com/package/nubert-bluetooth).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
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