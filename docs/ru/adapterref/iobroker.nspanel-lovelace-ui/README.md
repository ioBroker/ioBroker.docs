---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.nspanel-lovelace-ui/README.md
title: ioBroker.nspanel-lovelace-ui
hash: mDuzFuz9oF+Jeej1E27uoguCpxEjdpCTcB/42MaKzHY=
---
![Логотип](../../../en/adapterref/iobroker.nspanel-lovelace-ui/admin/nspanel-lovelace-ui.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.nspanel-lovelace-ui.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.nspanel-lovelace-ui.svg)
![Количество установок](https://iobroker.live/badges/nspanel-lovelace-ui-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/nspanel-lovelace-ui-stable.svg)
![NPM](https://nodei.co/npm/iobroker.nspanel-lovelace-ui.png?downloads=true)
![Тестирование и выпуск](https://github.com/ticaki/ioBroker.nspanel-lovelace-ui/actions/workflows/test-and-release.yml/badge.svg?branch=main)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/nspanel-lovelace-ui/287x66-grey.png)

# ioBroker.nspanel-lovelace-ui

## адаптер nspanel-lovelace-ui для ioBroker

NsPanel Lovelace UI — это прошивка для экрана Nextion внутри NSPanel, созданная в соответствии с дизайном Lovelace UI.

### Краткое описание

Пользовательский интерфейс NSPanel Lovelace UI — это альтернативный интерфейс для Sonoff NSPanel, специально разработанный для интеграции с iobroker. Он обычно использует Tasmota (прошивку) и MQTT (протокол обмена сообщениями) для предоставления пользовательских элементов управления и отображения информации непосредственно на небольшом сенсорном экране NSPanel.

### Что такое NSPanel?

Sonoff NSPanel — это умный настенный выключатель со следующими функциями:

- два физических релейных переключателя
- 3,5-дюймовый сенсорный экран
- датчики температуры и яркости

Изначально она была разработана для приложения eWeLink, но с помощью альтернативной прошивки её можно гораздо эффективнее интегрировать с ioBroker.

### Что делает компонент "NSPanel Lovelace UI"?

С помощью этого настраиваемого пользовательского интерфейса вы можете:

- Отображайте карточки, подобные карточкам Лавлейса, на панели NSPanel.
- Отображение показаний датчиков (например, температуры, влажности).
- Управление сценариями и автоматизацией
- Управляйте освещением, термостатами и другими устройствами прямо на экране.

---

### Установка и вопросы

Документация: <https://ticaki.github.io/ioBroker.nspanel-lovelace-ui> (немецкий и английский языки, обзор значков в разделе `/icons/`)\
&#x20;Сообщество адаптеров (форум ioBroker): [Форум](https://forum.iobroker.net/topic/80055/alphatest-nspanel-lovelace-ui-v0-1-1)

---

## В адаптер NSPanel уже интегрированы следующие компоненты человеко-машинного интерфейса:

### Карты HMI

- [x] заставка
- [x] заставка2
- [x] заставка3
- [x] карточная диаграмма
- [x] cardLChart
- [x] cardPChart
- [ ] cardLChart2 (новая функция, находится в разработке)
- [x] cardEnities
- [x] cardSchedule
- [x] cardGrid
- [x] cardGrid2
- [x] cardGrid3
- [x] cardThermo
- [ ] cardMedia
- [x] разблокировать карту
- [x] cardQR
- [ ] cardAlarm
- [x] cardPower

### Всплывающие окна HMI

- [x] popupInSel
- [x] popupFan
- [x] popupThermo
- [x] popupNotify
- [x] popupShutter
- [x] popupShutter2
- [x] popupLight
- [x] popupLight2
- [x] popupTimer
- [x] popupSlider
- [ ] popupColor (новая функция, находится в разработке)

---

## Управление звуковым сигналом

Адаптер поддерживает управление звуковым сигналом для устройств NSPanel с использованием Tasmota. `Buzzer` Эта команда позволяет включать звуковые сигналы кнопок, уведомления о срочных сообщениях и общее управление зуммером.

### Предварительные требования

Для использования функции звукового сигнала убедитесь, что в вашей прошивке NSPanel Tasmota установлена ​​соответствующая версия. `SetOption111 1` Включено. В этом режиме для вывода частоты пьезоэлектрического зуммера используется BuzzerPwm вместо сигнала включения/выключения.

### Методы использования

#### 1. Управление на основе состояний

Каждая панель имеет состояние управления звуковым сигналом: `panels.{panelName}.cmd.buzzer`

```javascript
// Set buzzer command (tone, duration, count, frequency)
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '1,2,3,0xF54');

// Examples:
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '1'); // Single beep
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '1,5'); // Longer beep
setState('nspanel-lovelace-ui.0.panels.Panel1.cmd.buzzer', '2,3,5'); // 5 beeps
```

#### 2. Интерфейс SendTo

```javascript
// Basic buzzer command - panel = MQTT topic of the panel
sendTo('nspanel-lovelace-ui.0', 'buzzer', {
    panel: 'nspanel/kitchen',
    command: '1,2,3,0xF54',
});

// Button feedback sound
sendTo('nspanel-lovelace-ui.0', 'buzzer', {
    panel: 'nspanel/kitchen',
    command: '1',
});

// Urgent notification
sendTo('nspanel-lovelace-ui.0', 'buzzer', {
    panel: 'nspanel/livingroom',
    command: '3,5,10,0x800', // High-pitched, multiple beeps
});
```

`panel` должен быть **MQTT-топиком** панели (одной строкой) – не её id или именем и не массивом. Callback
всегда получает `[]`, даже если панель не найдена или команда пуста (в этом случае выводится только предупреждение в логе). `sendTo`
не проверяет `cmd.isBuzzerAllowed` – этот переключатель относится только к зуммеру уведомлений и всплывающих окон.

### Формат команды звукового сигнала

Команда для включения звукового сигнала соответствует формату Tasmota: `tone,duration,count,frequency`

- **тон** : 1-4 (тип тона)
- **Длительность** : 1-10 (единицы длительности, примерно по 100 мс каждая)
- **Количество** : 1-255 (количество звуковых сигналов)
- **частота** : 0x100-0xFFFF (частота пьезоэлемента в шестнадцатеричном формате)

**Примеры:**

- `1` - Один короткий звуковой сигнал
- `1,5` - Один более длинный звуковой сигнал
- `2,3,5` - 5 средних звуковых сигналов с тоном 2
- `1,2,3,0xF54` - 3 коротких звуковых сигнала с настраиваемой частотой

---

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (ticaki) Panel initialization: detached hardware buttons no longer switch relay 2 on a double press (Tasmota SetOption13 1); existing panels: run the panel update again with adapter > 2.11.0 or enter `SetOption13 1` in the Tasmota console (with adapter <= 2.11.0 only the console helps)
- (ticaki) Panel initialization/update: the TFT is only flashed if the display has no or an older version
- (ticaki) js-controller 8: the adapter answers the message help with a description of its messages and states for AI agents and scripts
- (ticaki) Hardware buttons: optional double press per button (admin), with the states buttons.leftDouble/rightDouble; without it a press acts immediately as before
- (ticaki) Alexa media page: the speaker list no longer references the non-existent datapoint 0_userdata.0.test (reported by the admin as missing object)
- (ticaki) Admin pages: the way back was missing when a page with prev and next leads to a page with a next of its own; between admin pages next now always sets the way back of its target (also over a prev entered there), prev only fills an empty next; no page drops out of a chain whose first page has no prev or when several pages share the same next

### 2.11.0 (2026-12-15)
- (ticaki) MQTT: random credentials keep the port of the running internal server; panel initialization and update are blocked while admin changes are unsaved
- (ticaki) Tasmota tools: new button to relearn the MQTT TLS fingerprint (fixes "TLS connection error" e.g. after reinstalling the adapter); panel initialization relearns it too
- (ticaki) Panels: new state info.unreachable (role indicator.maintenance.unreach) for typedetector/vis/iot; info.isOnline stays
- (ticaki) Device item: the device page settings are always shown; short tap and long press choose independently whether they open it (e.g. short tap device page, long press detail page)
- (ticaki) HMI 6.4.1 (comes later): device page "Control" with 1–3 status columns - wider name and narrower value in the info rows
- (ticaki) HMI 6.4.1 (comes later): new icons for robot vacuums (side/main brush, sensor with alert/remove/check), hallway (coat rack) and tank fill levels (0–100 %)
- (ticaki) admin: hovering a data point field shows "Go to data point" - opens the object in the admin object browser in a new tab
- (ticaki) screensaver: bottom items can be pinned to their slot like the indicators
- (ticaki) screensaver admin: the weather items are normal items of the bottom list - a tick puts one on the first empty place (or behind the last item), then it can be moved and deleted like any item (removing the tick deletes it); ticks of older entries are turned into such items when the entry is opened, scripts keep `weatherAddDefaultItems`
- (ticaki) objects tab "Used in": weather items of a screensaver are named "Weather › <item>" and the link marks them in the screensaver editor
- (ticaki) maintenance tab: the update hints for Tasmota and TFT show the offered version; the order is now Tasmota, Berry, TFT, script; corrected TFT update duration hint (4–20 min)
- (ticaki) docs: installation page with current screenshots, panel update described, black display (lost Tasmota template) in pitfalls

### 2.10.1 (2026-12-12)
- (ticaki) admin 8.3.28 / js-controller 8: the objects tab shows where the adapter uses a state (icon in the object tree and tab "Used in") - as page › item › field, screensaver › place › field or panel button; a click opens the page or screensaver editor with the item marked, a script page opens the script on the line of the item

### 2.10.0 (2026-12-12)
- (ticaki) cardAlarm: new status 5 `triggeredDisarmable` (set from outside only, like 4) - looks like armed with the disarm buttons and the numpad, but with the red bell and flashing of triggered; PIN + disarm button works like disarming when armed (with approval to pending, otherwise disarmed), the PIN lockout stays. Status 4 keeps the panel locked as before; invalid status values log a warning and count as disarmed
- (ticaki) screensaver: new weather item "Forecast today" for the bottom area (icon, low and high of today) - for screensaver5 without a favorite place; only pirate-weather and brightsky (with accuweather and openweathermap `forecastDay1` already is today - the admin labels it "Forecast today" there and counts the following days from "Forecast day 1"), off by default and not part of `weatherAddDefaultItems: true` (script: `weatherAddDefaultItems: { forecastToday: true }`)
- (ticaki) cardMedia alexa2: optional toolbar item "Move music along" (off by default) - a tap switches on the panel whether the speaker list moves the playing music to the new Echo; starts with the option "Move the music when switching the speaker", the switched value is kept in memory until the adapter restarts (script: `media.activateDefaultItems.moveMusic`)
- (tt-tom17) cardTrash: an item without a date hides itself instead of writing an error to the log on every run - the source can hold fewer dates than the page has items (a waste calendar running out of dates)
- (tt-tom17) cardPower: the unit of the two house values is a free text (e.g. kWh, %) - before only W, kW and MW could be chosen
- (tt-tom17) cardPower: every tile gets the full color settings of a page item (color dialog with all modes, logarithmic scaling, best color) plus a second icon and color for a negative value - before the scale was fixed to red-yellow-green
- (tt-tom17) cardPower: a tile can show icon and value only (daily energy, state of charge) - no flow, no name, never part of the internal sum; the automatic unit step (W/kW/MW) can be switched off per tile, the unit is then a free text (kWh, %) - before an energy tile ran at full speed and every unit other than W/kW/MW was mangled. With TFT 6.4.0 a value tile hides its flow line, dot and name and shows the value on the line of the icon (bit mask in field 70 of entityUpd, HMI/tools/power_value_tiles.py, EU, us-l, us-p; portrait panels get the value in two lines); the web panel draws it the same way
- (tt-tom17) screensaver / HMI: the display reports when a screensaver reaches its standby brightness (`event,standby,<page>,1,<brightness>` - TFT 6.4.0, HMI/tools/screensaver_standby_event.py, the web panel sends it as well) - new read-only state `panels.<panel>.info.standby`, true until the display is woken by a touch (also a tap or long press of an indicator or the info icon), shows another page, restarts or goes offline; an older TFT never sets it
- (ticaki) popupNotify: the icon can blink - new option `iconBlinkColor` (sendTo `setPopupNotification`, state `cmd.pagePopup.iconBlinkColor`), the small and the large icon alternate every second between `iconColor` and this color (TFT 6.4.0, web panel); older TFTs ignore it
- (ticaki) admin: "Install TFT firmware" button in the Tasmota tools works again (panel model was missing); readable error messages instead of error keys
- (ticaki) admin: the headline of a page can be a state - pick it with the "..." button next to the field, the panel shows its value like the heading of a script page; script pages with a state as heading can now be taken over into the admin - fixed #982
- (ticaki) `${icon:name}` becomes the icon of the panel: typed or pasted into a headline field of the admin (page headline, heat circuit name, player name, headlines of screensaver notifications), and in fixed texts of the configuration (admin and script, replaced once at start)
- (ticaki) admin: font of the page headline - a small select next to every headline: standard, icons (Latin-1 only: no €, Cyrillic, Polish) or all characters (no icons); needs TFT 6.4.0 (HMI/tools/heading_font_suffix.py), an older TFT shows `¬1`/`¬2` at the end of the headline
- (ticaki) popup notifications (state `cmd.pagePopup.*`, sendTo `setPopupNotification`) and the heading of the screensaver notification (state `cmd.screenSaver.headingNotification`, sendTo `screensaverNotify`): `${icon:name}` becomes the icon; in a popup field whose font has no icons it is removed with a warning in the log; new optional font of the popup headline `headlineFont` (state and sendTo, 1 = icons, 2 = all characters, TFT 6.4.0)
- (ticaki) screensaver notification: line breaks in the text (`\n` from a script, `/r/n` in the object browser) work like in the popup - the display only breaks at CR LF; a `\r\n` in a popup text no longer adds an empty line
- (ticaki) a page headline that is too long for the panel ends with "..." instead of "…" - no font of the panel has "…", the last character was missing
- (ticaki) screensaver tiles: an indicator can show its icon at the top and its value or an own text below it (admin option "Show text below the icon" with the field "Text (empty = value of the state)": a fixed text or a state - a number state with the value settings of the dialog, others in the standard format, on/off states only with a text that is set, never true/false; script `ScreensaverEntityShowText` + `ScreensaverEntityText`) - eu/us-l the top row, us-p all indicators, the whole view switches at once; needs TFT 6.4.0 (older TFTs keep the big icon), web panel supported

### 2.9.1 (2026-12-10)
- (ticaki) icon fields of page items and screensaver items (incl. MR icons) can use a datapoint - its value (icon name or text) is shown and a change redraws; a font suffix `¬<id>` at the end of the value overrides the font size
- (ticaki) the states `buttons.left` and `buttons.right` are no longer set to true at every adapter start - a trigger on them only fires on a real button press; new default value false
- (ticaki) hardware button dialog no longer offers deleted pages - the states lists of `cmd.goToNavigationPoint` and `cmd.mainNavigationPoint` are replaced at adapter start instead of growing
- (ticaki) hardware buttons: new mode "show screensaver"
- (ticaki) climate mode buttons: nothing is written (warning in the log) if the states of the mode datapoint disappear - before the built-in mode list was used and could write a wrong value
- (ticaki) admin tab Panelinfo: switch to turn off WiFi power saving on Tasmota panels (faster reaction, slightly more power)
- (ticaki) Berry driver 13 (beta, and emulator driver -13): for 1 s after each message the serial port is read every 5 ms instead of every 100 ms (faster display acknowledgements); the driver has the display watchdog itself (pageStartup after 140 s without CustomSend), so the adapter no longer puts it into Rule3 for these drivers - Rule3 then only holds the detach rules of the hardware buttons or is cleared and turned off

### 2.9.0 (2026-12-06)
- (ticaki) new page item kind "list" for grid pages, cardEntities and cardSchedule: one read-only item per matching state, labelled with the name of its device - battery overview (value.battery / lowbat) or states of chosen roles; rooms "-all-" (default), chosen rooms or none (no room restriction, narrow it with the path filter); filter by min/max, max. count and path, sorted and filtered when the page opens
- (ticaki) page item dialog: the kind is chosen with the tabs Standard | Special and a selection (device with details, Alexa timer, list)
- (ticaki) device with details: masks for icloud, matter, sonos, alexa2, homepilot20, nuki-extended, tuya and wled - a matter device is the folder of its node, homepilot20 takes the device name from the state `name`, alexa2 has separate masks for Echo and smart home devices
- (ticaki) cardThermo2: the heating circuit of an item is respected for state, navigation, raw and device items and for empty slots - before they showed up for every circuit and caused extra pages
- (ticaki) screensaver: indicators, favorite and left items no longer send texts the display does not show - fewer display updates

## License

MIT License

Copyright (c) 2024-2026 ticaki <github@renopoint.de>  
Copyright (c) 2024-2026 tt-tom17 <tgb@kabelmail.de>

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