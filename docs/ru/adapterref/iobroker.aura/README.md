---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.aura/README.md
title: ioBroker.aura
hash: e7DD+ZT14l/UnyxXhL9rT877PFo0c9/Js4xirMkmHlU=
---
# ioBroker.aura

![Количество установок](https://iobroker.live/badges/aura-installed.svg)
![Стабильная версия](https://iobroker.live/badges/aura-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.aura.svg)

<img src="https://raw.githubusercontent.com/hdering/ioBroker.aura/main/admin/aura.png" width="80" align="right" alt="Aura logo">

**Aura** - современный, удобный для касания дашборд визуализации для [ioBroker](https://www.iobroker.net/).
Создавайте дашборды в браузере с помощью редактора drag-and-drop - без кода и без отдельного проекта VIS -
и используйте их на настенных планшетах, телефонах и компьютерах.

![Дашборд Aura: часы, погода, календарь, история, обзор состояний, вывоз мусора](https://raw.githubusercontent.com/hdering/ioBroker.aura/main/docs/public/readme/overview-dark.png)

|                                                                                             |                                                                                         |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| 📖 **[Документация](https://hdering.github.io/ioBroker.aura/)**                             | Все виджеты, настройки и инструкции со скриншотами (на немецком)                        |
| 🚀 **[Первые шаги](https://hdering.github.io/ioBroker.aura/start/)**                        | Настройте первый дашборд в правильной последовательности                                |
| 🧩 **[Виджеты](https://hdering.github.io/ioBroker.aura/widgets/)**                          | Освещение, жалюзи, термостаты, графики, камеры, списки, обзор состояний и многое другое |
| 💬 **[Форум (помощь и вопросы)](https://forum.iobroker.net/topic/84910/test-adapter-aura)** | Вопросы, советы и отзывы на форуме ioBroker                                             |
| 🐞 **[Ошибки и запросы функций](https://github.com/hdering/ioBroker.aura/issues)**          | Сообщайте на GitHub                                                                     |

**Основные возможности:** редактор сетки drag-and-drop · темы со светлым и темным режимом · собственные
макеты для планшета и телефона · графики из адаптеров истории · карточки устройств и всплывающие окна · защита
PIN-кодом · заставка · приложение на главном экране · доступ ИИ через встроенный сервер MCP.

![Вкладка Energy в Aura: энергетический поток evcc, выработка PV за день, производство и потребление](https://raw.githubusercontent.com/hdering/ioBroker.aura/main/docs/public/readme/energy-dark.png)

> ⚠️ **Версия 1.7.0 и новее (репозиторий Latest): порт 8095 устарел.** Aura теперь работает внутри
> веб-адаптера по адресу `http://<iobroker-ip>:<web-port>/aura/` (обычно порт 8082). Существующие
> установки пока сохраняют порт 8095 - перейдите на веб-адаптер с помощью
> [руководства по переезду](https://hdering.github.io/ioBroker.aura/anleitungen/umzug-web-adapter) (на немецком).
> **Стабильная версия 1.0.x не затронута** и по-прежнему открывается по адресу `http://<iobroker-ip>:8095/`.

---

## Установка

### Шаг 1 – Установка адаптера

Установите Aura через административную панель ioBroker:

1. Откройте административную панель ioBroker.
2. Перейти к **адаптерам**
3. Найдите **Aura** и установите её.

### Шаг 2 – Создание экземпляра

После установки создайте новый экземпляр **Aura** (если это не произошло автоматически).

### Шаг 3 - Выберите экземпляр web

Aura обслуживается **веб-адаптером** (`iobroker.web`, версии 8.0.0 или новее, устанавливается вместе с Aura) по адресу
`/aura/`. Откройте настройки экземпляра **Aura**:

| Параметр                  | По умолчанию                                 | Значение                                                                                                                                                                                                                        |
| ------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Web instance (/aura/)** | выбирается автоматически при новой установке | Экземпляр `iobroker.web`, в котором работает Aura. Его порт, HTTPS, сертификат и вход применяются к Aura. Для приложения Visu и удаленного доступа через ioBroker.pro выберите экземпляр, заданный в `cloud.0` (обычно `web.0`) |

Один экземпляр web обслуживает один экземпляр Aura. Второму экземпляру Aura нужен собственный экземпляр web
(например, `web.1` на другом порту).

> **Переходите с порта 8095?** Существующие установки сохраняют собственный порт, пока **Own port (deprecated)**
> не выключен; после этого старый порт перенаправляет каждое устройство на `/aura/` и переносит его настройки.
> Чек-лист (киоски, закладки, приложение на главном экране, обратный прокси, MCP):
> [Переход на веб-адаптер](https://hdering.github.io/ioBroker.aura/anleitungen/umzug-web-adapter) (на немецком).

**Если что-то не работает — пустая панель мониторинга, виджеты с ошибкой загрузки, изображения, которые остаются пустыми, — сначала нажмите _«Проверить бэкенд»_ в настройках экземпляра.** Это проверяет экземпляр, сокетное соединение и доставку файлов в режиме реального времени и простыми словами указывает на проблему; отчет предназначен для публикации на форуме или в теме на GitHub. Aura выполняет ту же проверку при каждом запуске и записывает результат в лог и в `aura.0.info.backendCheck`.

### Шаг 4 – Откройте панель управления

Дашборд доступен по адресу (порт и протокол выбранного экземпляра web):

```
http://<iobroker-ip>:8082/aura/
```

Административный интерфейс находится по адресу:

```
http://<iobroker-ip>:8082/aura/#/admin
```

---

## HTTPS / Обратный прокси

HTTPS задается в экземпляре web: включите там **Secure (HTTPS)** и выберите сертификаты. Затем Aura
будет доступна как `https://<iobroker-ip>:8082/aura/`.

> Сертификат по умолчанию, самоподписанный, вызывает предупреждение браузера. Для корректной настройки используйте действительные
> сертификаты (например, Let's Encrypt) или поставьте экземпляр web за обратный прокси.

### Обратный прокси

Направьте обратный прокси (например, **nginx**, **Nginx Proxy Manager**, **Caddy**) с действительным TLS-
сертификатом на **экземпляр web** и передавайте весь **хост целиком**, а не только `/aura/`, с
WebSockets. Фронтенд по адресу `/aura/` также использует верхний уровень домена: сокет экземпляра web
на `/` (`wss://<host>/?sid=…`), `/socket.io/socket.io.js` и `/adapter/…` и `/lib/…`
для веб-компонентов. Простой `location /aura/` на общем домене дает страницу без живых значений -
вместо этого используйте для экземпляра web собственный (под)домен.

#### Пример конфигурации Nginx Proxy Manager

| Поле                                  | Значение                                                   |
| ------------------------------------- | ---------------------------------------------------------- |
| Форвардная схема                      | `http` (или `https`, если экземпляр web работает по HTTPS) |
| Переадресация имени хоста / IP-адреса | `<iobroker-ip>`                                            |
| Передний порт                         | `8082` (порт экземпляра web)                               |
| Поддержка веб-сокетов                 | включено                                                   |
| Cache Assets                          | выключено (рекомендуется)                                  |

Необязательное перенаправление с `/` на `/aura/` (вкладка **Advanced**):

```nginx
if ($request_uri = "/") {
    return 302 /aura/;
}
```

> **Не** `location = / { return 302 /aura/; }` - `location` смотрит только на путь, поэтому также
> перехватывает WebSocket `/?sid=…` (302 вместо 101), и дашборд не получает значений.
> `$request_uri` учитывает строку запроса, поэтому `/?sid=…` проходит.

Затем откройте `https://your-domain.com/aura/`. Примеры для простого nginx и Caddy, проверки с помощью `curl`
и таблица устранения неполадок: [Обратный прокси](https://hdering.github.io/ioBroker.aura/anleitungen/reverse-proxy) (на немецком).

> **Переход с порта 8095:** направьте прокси на экземпляр web **до** выключения собственного порта.
> За прокси старый порт не может перенаправлять (он отправлял бы устройства на `<host>:8082`); вместо этого он показывает,
> что нужно изменить.

---

## Сообщения для скриптов и агентов искусственного интеллекта.

`sendTo('aura.0', 'help', {})` ответы с описанием сообщений (`notify` сцены, `staggeredWrite`, …) и состояния команд Aura для агентов ИИ (например, pi-agent) и авторов скриптов; в ответе перечислены все команды с `write` (изменяет ли команда что-либо).

---

## Сообщения об ошибках и предложения по улучшению

Пожалуйста, сообщите об этом напрямую через GitHub, создав соответствующую проблему:

**[github.com/hdering/ioBroker.aura/issues](https://github.com/hdering/ioBroker.aura/issues)**

---

## Версионирование

Aura использует простую схему, позволяющую с первого взгляда отличить стабильные релизы от тестовых сборок:

| Версия                                | Значение                                                                                                                                             |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0.10.2-next1`, `0.10.2-next2`, …     | **Тестовые сборки** для предстоящего `0.10.2` Релиз. Предварительные версии, опубликованные только для тестирования.                                 |
| `0.10.1` в **последнем** репозитории  | Опубликовано в репозитории _Latest_ на ioBroker. Доступно всем, но пока находится на испытательном сроке — ещё не переведено в _стабильную версию_ . |
| `0.10.1` в **стабильном** репозитории | Та же самая версия, доказавшая свою безошибочность в полевых условиях. Это действительно стабильная сборка.                                          |

- Суффикс ** `-nextN` ** обозначает предварительный выпуск. Номер считает тестовые сборки перед следующей обычной версией (`next1`, `next2`, …). Предварительные выпуски **не** предлагаются автоматически в ioBroker; их можно получить, только если вы явно установите эту версию.
- **Простое число** (`0.10.1`, `0.10.2` (…) сначала публикуется в репозитории **Latest** на ioBroker. Это делает его общедоступным, но _Latest_ — это испытательный полигон, один шаг до достижения истинно стабильной работы.
- Как только _последняя_ выпущенная версия достаточно долго работает без сообщений об ошибках, **она** добавляется в **стабильный** репозиторий. Только после этого она считается полностью стабильной.

Таким образом, путь любого релиза выглядит следующим образом: `-nextN` Тестовая сборка → **Последняя** (опубликованная, на испытательном сроке) → **Стабильная** (повышение статуса после подтверждения отсутствия ошибок).

---

## Changelog

_Older releases: see CHANGELOG_OLD.md._

### 1.13.0 (2026-12-02)
- 🌟 **New feature:** Waste collection, waste schedule and calendar now match the static list (bold title, divider line under the header, list-sized row text); the header divider of these widgets and both lists can be switched off in the header dialog
- 🐛 **Bug fix:** Appearance - a newly added widget no longer shows "Reset" right away, and resetting keeps the widget type's default icon instead of switching to a different one
- 🌟 **New feature:** Waste schedule - the compact layout can now place its entries at the top, middle or bottom of the widget (Appearance > Vertical position)
- 🌟 **New feature:** Typography - the font size now also scales icons and controls (shutter up/stop/down buttons, toggles, checkboxes, +/− and player buttons, circle menus, custom-layout cells, list rows, status symbols, chips, tables, slider thumbs, countdown, timer, alarm and waste bins), not just the text; a separate "Icons & controls" size lets buttons and icons be scaled independently of the text (empty = follows the font size)
- 🐛 **Bug fix:** Binary sensor - the icon of the card and minimal layouts is no longer squeezed flat when the tile is too short for a larger font size
- 🌟 **New feature:** Web component - new option "Fit height to content": the tile grows and shrinks with components that support it (manifest size.autoHeight), e.g. when a section of the component is expanded ([#1061](https://github.com/hdering/ioBroker.aura/issues/1061))
- 🐛 **Bug fix:** Thermostat / Climate - the + and − of the step buttons sit in the middle of the button again instead of near its bottom edge, also in the dial and custom layouts
- 🐛 **Bug fix:** Weather - the compact and minimal layouts fill their tile again instead of shrinking to a tiny size (they were sized as if they drew the title row and the forecast)
- 🌟 **New feature:** Design - each layout or section can now have its own light/dark switching (Design > Theme); set a layout to "Fixed" to keep it dark while the other layouts follow the datapoint or the browser ([#1063](https://github.com/hdering/ioBroker.aura/issues/1063))
- 🌟 **New feature:** Appearance - new switch "Fit to content on phone/tablet" for lists and other content widgets: on the desktop they keep the height drawn to match their neighbours, in the stacked phone/tablet view they shrink to their content instead of leaving empty space ([#1053](https://github.com/hdering/ioBroker.aura/issues/1053))

### 1.12.1 (2026-12-01)
- 🌟 **New feature:** Theme - CSS variables tuned for a layout or section can be saved as an own theme ("Save as own theme" in the CSS variables card) ([#1048](https://github.com/hdering/ioBroker.aura/issues/1048))

### 1.12.0 (2026-12-01)
- 🐛 **Bug fix:** Theme editor - long CSS variable values (e.g. gradients) now wrap and stay fully readable, and a pencil button takes the preset value over for editing ([#1055](https://github.com/hdering/ioBroker.aura/issues/1055))
- 🌟 **New feature:** Announcements - a rule can also write its text to datapoints, e.g. a Sonos speaker or SayIt, each with its own volume (`80;Text`), and optionally skip the Aura devices ([#1049](https://github.com/hdering/ioBroker.aura/issues/1049))
- 🌟 **New feature:** AI/MCP - the dashboard overview and the create answers now name the layout, section and tab ids a "jump to tab" click action needs, and a rename can change the slug on request ([#1056](https://github.com/hdering/ioBroker.aura/issues/1056))

### 1.11.0 (2026-11-30)
- 🐛 **Bug fix:** Faster start after a long pause on phones - Aura reconnects within about 3 s instead of up to 20 s when the old connection died in the background, and the weather widget shows the last forecast right away until fresh data arrives ([#1039](https://github.com/hdering/ioBroker.aura/issues/1039))
- 🌟 **New feature:** Slideshow - the viewer bar has a refresh button that re-reads the folder at once, independent of the rescan interval ([#1044](https://github.com/hdering/ioBroker.aura/issues/1044))
- 🐛 **Bug fix:** iFrame - single-page apps like Paperless-ngx work through the proxy under `/aura/` again: Safari no longer ends on a 404 page after the login, and pages load when the web instance requires a login ([#1047](https://github.com/hdering/ioBroker.aura/issues/1047))
- 🌟 **New feature:** Theme - designs and CSS variables can be set separately for light and dark per layout and section, without switching "follow the browser" on and off; a new light/dark switching setting picks fixed, datapoint or browser ("fixed" hides the sun/moon button). Layout designs now also apply while the theme follows the browser ([#1048](https://github.com/hdering/ioBroker.aura/issues/1048))
- 🌟 **New feature:** HTML widget - new "Fill tab" switch under "Look", as with the iFrame: the widget covers the whole tab area ([#1050](https://github.com/hdering/ioBroker.aura/issues/1050))
- 🐛 **Bug fix:** Popup designer - custom CSS (e.g. a custom font) now also applies to the popup canvas in the admin when "also apply in the editor" is on, as in the dashboard editor ([#1052](https://github.com/hdering/ioBroker.aura/issues/1052))
- 🐛 **Bug fix:** Less load on large installations, especially with the jsonl database - the idle-state summary and the idle-return countdown no longer scan the whole object database several times a minute
- 🐛 **Bug fix:** Selection - the security prompt now also applies to "Selection" cells in the custom layout: a cell that writes the widget's datapoint asks with the widget's prompt, and every selection cell has its own "Security prompt" switch ([#1054](https://github.com/hdering/ioBroker.aura/issues/1054))

### 1.10.0 (2026-11-28)
- 🐛 **Bug fix:** AI/MCP - the datapoint check no longer reports the condition placeholders `{dp}` and `{list:...}` as missing datapoints ([#1045](https://github.com/hdering/ioBroker.aura/issues/1045))
- 🌟 **New feature:** Slideshow - new layout "Viewer" to browse a folder by hand (e.g. camera recordings): arrows above or below the picture, counter, play/pause, skip 10 s, seek bar and mute for videos, newest first, keyboard arrows and fullscreen ([#1044](https://github.com/hdering/ioBroker.aura/issues/1044))

### 1.9.2 (2026-11-28)
Release v1.9.2

### 1.9.1 (2026-11-27)
- 🐛 **Bug fix:** Mirror - the mirror now shows its source's header (title colour and size, symbol place, header items) and can format its own header (Appearance -> Header); settings it leaves unset follow the source ([#1042](https://github.com/hdering/ioBroker.aura/issues/1042))
- 🐛 **Bug fix:** Web component - after a reconnect the component kept the light theme instead of the dark one ([#1043](https://github.com/hdering/ioBroker.aura/issues/1043))

### 1.9.0 (2026-11-27)
- 🌟 **New feature:** Chart (extended) - the hover tooltip can be switched off (Behavior > Tooltip on hover) ([#1040](https://github.com/hdering/ioBroker.aura/issues/1040))
- 🌟 **New feature:** Mirror - follows the source's "fit height to content" (e.g. HTML widget); can be switched on or off for the mirror alone; new option "Same size as source" keeps the mirror at the source's width and height ([#1041](https://github.com/hdering/ioBroker.aura/issues/1041))
- 🌟 **New feature:** Collapsible widgets - new "Link group" option: widgets with the same group name either collapse the others when one expands (only one open at a time) or expand and collapse together ([#1038](https://github.com/hdering/ioBroker.aura/issues/1038))

### 1.8.0 (2026-11-27)
- 🌟 **New feature:** Alarm system - works without the alarm adapter: every control (state, modes, zones, contacts, countdown, notices, panic, PIN request) can be bound to your own datapoints; mode buttons and zones come from a list in the settings or from a JSON datapoint and get their own labels, icons and colours; systems with one boolean per mode are supported, and the PIN can be checked by Aura against a named PIN ([#1037](https://github.com/hdering/ioBroker.aura/issues/1037))

### 1.7.0 (2026-11-26)
- ⚠️ **Breaking change:** Aura moves into the web adapter - reachable as <web-port>/aura/, the own port 8095 is deprecated; please follow the upgrade notice ([#997](https://github.com/hdering/ioBroker.aura/issues/997))
- 🌟 **New feature:** Status overview - greatly extended: tabbed configuration dialog, table layout with configurable rows, battery voltage/percent with own thresholds (also for 1.5 V cells), additional battery/alarm/window/light datapoints, own device names, documenting battery changes, counts as header values
- 🌟 **New feature:** Chart - selectable bar interval for consumption series (incl. per quarter), smoother live updates, command datapoint keeps external from/to fields in step ([#1036](https://github.com/hdering/ioBroker.aura/issues/1036))
- 🌟 **New feature:** Device card - further datapoints under short names, usable as {{name}} in the card's widgets ([#1007](https://github.com/hdering/ioBroker.aura/issues/1007))
- 🌟 **New feature:** Grid & Mobile - own column count for phones in landscape ([#1030](https://github.com/hdering/ioBroker.aura/issues/1030))
- 🌟 **New feature:** Web components - bind the edited value to a datapoint; clear message when a component cannot be loaded ([#958](https://github.com/hdering/ioBroker.aura/issues/958))
- 🌟 **New feature:** Click actions accept datapoint placeholders in URLs; the datapoint picker can pin its filters ([#1006](https://github.com/hdering/ioBroker.aura/issues/1006))
- 🌟 **New feature:** History - VictoriaMetrics recognised as history source ([#1020](https://github.com/hdering/ioBroker.aura/issues/1020))
- 🌟 **New feature:** New Aura icon for adapter, browser tab, home screen and loading screen
- 🐛 **Bug fix:** Performance and stability - faster tab switching with groups, no more stalls of large installations after updates or reconnects, dashboards reload reliably after an update
- 🐛 **Bug fix:** MCP server - far fewer false warnings and refusals when AI agents edit dashboards
- All 65 changes: https://github.com/hdering/ioBroker.aura/releases/tag/v1.7.0

## License

MIT License

Copyright (c) 2026 hdering <aura@dering-online.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.