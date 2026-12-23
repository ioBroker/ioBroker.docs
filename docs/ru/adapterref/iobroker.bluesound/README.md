---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bluesound/README.md
title: ioBroker.bluesound
hash: /k4jXvVxLr1Kobq67NGh3WyL4NFEPqxCEbyFFXilhd4=
---
![Логотип](../../../en/adapterref/iobroker.bluesound/admin/bluesound.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.bluesound.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.bluesound.svg)
![Количество установок](https://iobroker.live/badges/bluesound-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/bluesound-stable.svg)
![NPM](https://nodei.co/npm/iobroker.bluesound.png?downloads=true)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/bluesound/svg-badge.svg)
![Тестирование и выпуск](https://github.com/Uwe1958/ioBroker.bluesound/workflows/Test%20and%20Release/badge.svg)

# ioBroker.bluesound

## Адаптер Bluesound для ioBroker

Адаптер для управления устройствами Bluesound

## Включаемые функции

Адаптер использует вызовы API в формате: http\://--playerIP--:11000/xxx

При запуске предустановки считываются с плеера и добавляются в канал _«presets»_ . Модель и название плеера хранятся в канале _«info»_ . Во время воспроизведения названия устанавливаются в канале _«info»_ .

Состояние игрока опрашивается с интервалом, заданным параметром _'config.pollingtime'_ , а результат сохраняется в файле _'control.state'_ , а также в _файле 'info.\*'_ .

Значения PollingTime до 120 секунд являются разумными. Адаптер не может быть запущен со значениями, превышающими 300 секунд. Значение по умолчанию — 30 секунд.

Параметр timeout задается необязательным параметром _'config.TimeOut'_ в качестве времени ожидания для вызова API. Значение по умолчанию — 2 секунды.

Реализованы следующие функции:

- Остановка игрока (запускается установкой параметра _'control.stop'_ в значение true)
- Запуск игрока (запускается установкой параметра _'control.start'_ в значение true)
- Пауза для игрока (запускается установкой параметра 'control.pause' в значение true)
- Воспроизвести Presetxxx (запускается установкой параметра _'.presets.preset(x).start'_ в значение true)
- Изменение громкости (запускается изменением параметра _'control.volume'_ )
- Перемешанный плейлист (активируется установкой параметра _'control.shuffle'_ в значение true, переключение режима)
- Перемотка плейлиста вперед (запускается установкой параметра _'control.forward'_ в значение true)
- Плейлист в обратном порядке (запускается установкой параметра _'control.backward'_ в значение true)
- Очистка плейлиста (запускается при установке _'control.clearplaylist'_ в значение true)

Добавлена функция просмотра библиотеки LocalMusic. Динамический список меню доступен в _'info.list'_ . Этот объект следует установить в качестве 'ID объекта' для таблицы JSON, чтобы визуализировать текущее меню. Объект _'control.command'_ используется для передачи следующей команды плееру. Он обновляется путем определения его в качестве 'Selected ID' этой таблицы. Сам заголовок таблицы обновляется с помощью _'info.listheader'_ через привязку объекта к имени первого заголовка. Для лучшей визуализации должен отображаться только первый заголовок, а его ширина должна быть установлена на 100%.

Весь контент отображается вплоть до уровня альбома (за исключением меню «Песни», где песни перечислены напрямую). При выборе альбома его содержимое воспроизводится немедленно, заменяя содержимое текущего плейлиста или добавляясь к нему. Это поведение зависит от значения параметра _'info.playliststate'_ . Если значение равно true, плейлист заменяется, в противном случае добавляется новое содержимое. Этот объект можно изменить с помощью _'control.playlist'_ (кнопка с режимом переключения). При каждом нажатии этой кнопки значение _'info.playliststate'_ инвертируется.

Добавлена функция поиска по библиотеке. Если в поле _«control.search»_ (встроенном в браузер поле) ввести поисковую строку, результат поиска отобразится в поле _«info.list»_ , и его можно детализировать, как при просмотре страниц библиотеки.

Теперь также появилась возможность транслировать музыку с радиостанций. Станции организованы в меню, предоставляемом плеером. При выборе станции музыка воспроизводится немедленно.

Теперь доступно потоковое воспроизведение из следующих источников: Amazon, TuneIn, Calm Radio, Deezer, Neil Young Archives, Qobuz, Radio Paradise и Tidal. Каждый сервис имеет свою собственную структуру меню, встроенную в приложение. Для визуализации меню снова используется объект _info.list._

Содержимое текущего плейлиста доступно в объекте _'info.playlist'_ (JSON) и может быть визуализировано таким образом. Оно также доступно в виде HTML-таблицы в объекте _'info.playlisthtml'_ и может быть непосредственно отображено в HTML-виджете. Формат результирующей таблицы можно изменить с помощью CSS (пример показан ниже).

```javascript
.playlist table {
    background-color: rgba(0, 0, 0, 0.0) !important;
    width: 100%;
    border-collapse: collapse;
    display: block;
    overflow-y: auto;
    max-height: 100%;
}
.playlist img {
    margin: 10px;
    height: 50px;
    width:  50px;
}

.playlist .title {
    color: #ffffff;
    font-size: 18px;
    padding-top: 10px;
    font-weight: bold;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.playlist .artist {
    color: #888888;
    padding-bottom: 10px;
}

.playlist .current {
    color: #2f9bde;
    font-size: 18px;
    padding-top: 10px;
    font-weight: bold;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.playlist div {
    height: 800px;
}
```

## Changelog
### 1.6.0 (2026-12-21)

- (Uwe Nagel) Add control.clearplaylist
- (Uwe Nagel) Fix issue #236 (Cope with empty playlist)
- (dependabot) Bump semver to 6.3.2
- (dependabot) Bump axios to 1.22.0
- (dependabot) Bump @tsconfig/node22 to 22.0.7
- (dependabot) Bump @types/node to 22.20.7
- (dependabot) Bump node-forge to 1.4.4
- (dependabot) Bump cross-spawn to 7.1.2
- (Uwe Nagel) Update @iobroker/testing to 6.3.4
- (Uwe Nagel) Fix issues detected by repository checker
- (dependabot) Bump node-forge to 1.4.3
- (Uwe Nagel) Update package-lock.json via npm ci
- (dependabot) Bump follow-redirects to 1.16.1
- (Uwe Nagel) Update package-lock.json via npm i
- (github-actions) Update from template: X0000-setupAutomergeDependabot
- (dependabot) Bump @type/node to 22.20.5
- (dependabot) Bump brace-expansion
- (dependabot) Bump moment to 2.31.0
- (dependabot) Bump @grpc/grpc-js to 1.14.5
- (Uwe Nagel) Update @iobroker/testing to 6.3.0
- (Uwe Nagel) Bump @tsconfig/node22 from 22.0.5 to 22.0.6
- (Uwe Nagel) Bump @types/node from 22.20.0 to 22.20.1
- (Uwe Nagel) Bump axios from 1.19.0 to 1.20.0
- (Uwe Nagel) Add Testing for node.js 26
- (Uwe Nagel) Update @iobroker/testing to 6.1.0
- (Uwe Nagel) Fix issues detected by repository checker
- (Uwe Nagel) Bump browserslist from 4.28.2 to 4.28.8
- (Uwe Nagel) Bump @humanfs/node from 0.16.7 to 0.16.8
- (Uwe Nagel) Update to @alcalzone/release-script-plugin-license 5.2.2
- (Uwe Nagel) Bump brace-expansion
- (Uwe Nagel) Bump adm-zip and deepl-node

### 1.5.0 (2026-08-10)

- (Uwe Nagel) Amazon service added
- (Uwe Nagel) TuneIn service added
- (Uwe Nagel) Deezer service added
- (Uwe Nagel) NYA service added
- (Uwe Nagel) Qobuz service added
- (Uwe Nagel) RadioParadise service added
- (Uwe Nagel) Tidal service added

### 1.4.0 (2026-07-25)

- (Uwe Nagel) Fixes @types/node version
- (Uwe Nagel) Corrected translation files
- (Uwe Nagel) Bump @iobroker/adapter-core from 3.3.2 to 3.4.1
- (Uwe Nagel) Translation converted to short format
- (dependabot) Bump @iobroker/eslint-config from 2.2.0 to 2.3.4
- (dependabot) Bump axios from 1.16.0 to 1.16.1
- (dependabot) Bump @types/node from 25.6.0 to 25.9.1
- (Uwe Nagel) Radio stations added

### 1.3.1 (2026-06-05)

- (copilot) Adapter requires node.js >= 22 now
- (Uwe Nagel) Code consolidation and update @alcalzone/release-script to 5.2.1
- (Uwe Nagel) Fixed issue 184
- (Uwe Nagel) Fixed issue 152
- (Uwe Nagel) Fixed issue 162

### 1.3.0 (2025-12-03)

- (Uwe Nagel) Library search added
- (Uwe Nagel) Add control.search
- (Uwe Nagel) Add info.playlisthtml
- (Uwe Nagel) Add info.playliststate
- (Uwe Nagel) Function setPlaylistToggle added
- (Uwe Nagel) Add control.playlist
- (Uwe Nagel) Function readPlaylist added
- (Uwe Nagel) Add info.playlist
- (Uwe Nagel) Library browsing added

## License

MIT License

Copyright (c) 2025-2026 Uwe Nagel <uwenagel@kabelmail.de>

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