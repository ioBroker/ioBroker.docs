---
chapters: {"pages":{"en/adapterref/iobroker.vis-screensaver/README.md":{"title":{"en":"ioBroker.vis-screensaver"},"content":"en/adapterref/iobroker.vis-screensaver/README.md"},"en/adapterref/iobroker.vis-screensaver/README-DE.md":{"title":{"en":"ioBroker.vis-screensaver"},"content":"en/adapterref/iobroker.vis-screensaver/README-DE.md"},"en/adapterref/iobroker.vis-screensaver/LICENSE-DE.md":{"title":{"en":"MIT-Lizenz (deutsche Übersetzung)"},"content":"en/adapterref/iobroker.vis-screensaver/LICENSE-DE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.vis-screensaver/README.md
title: ioBroker.vis-screensaver
hash: 8QguxIE9HtadpDLvTkwLZ1vtaVo4r0dxbRnys+qqJLk=
---
# ioBroker.vis-screensaver

🇩🇪 [Немецкая версия: README-DE.md](/#/docs/adapterref/iobroker.vis-screensaver/README-DE.md)

[<img src="admin/spende.svg" alt="Buy me a coffee" height="22">](https://www.paypal.me/SteinchenIO)

Заставка с вашими собственными фотографиями для настенных планшетов и киоск-дисплеев, работающих с ioBroker/vis. После настраиваемого времени простоя она плавно сменяет изображения из папки ioBroker. Касание завершает заставку, не запуская ничего под ней.

## Настройки (Admin → Экземпляр)

| Параметр                        | Значение                                                                                                                                                                                             | По умолчанию      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| Время до запуска                | Секунды без взаимодействия до запуска заставки                                                                                                                                                       | 180               |
| Время показа одного изображения | Секунды показа каждого изображения (включая плавный переход)                                                                                                                                         | 20                |
| Длительность перехода           | Секунды на плавный переход (должны быть как минимум на 1 с короче времени показа)                                                                                                                    | 2                 |
| Папка с изображениями           | Папка в файловом хранилище ioBroker в виде `area/subfolder`, например `vis.0/slideshow` или `0_userdata.0/slideshow`; несколько папок разделяются запятыми. Читается только один уровень вложенности | `vis.0/slideshow` |
| Случайный порядок               | Перемешивает изображения, никогда не показывая одно и то же изображение дважды подряд                                                                                                                | на                |
| Масштабирование изображения     | Заполнить экран (с обрезкой) или показать изображение целиком                                                                                                                                        | fill              |
| Медленное увеличение            | Плавное движение внутри изображения (эффект Ken Burns)                                                                                                                                               | на                |
| Показывать часы                 | Время и дата в левом нижнем углу                                                                                                                                                                     | на                |
| Повторное сканирование папки    | Новые изображения обнаруживаются каждые n минут; 0 = только при запуске экземпляра                                                                                                                   | 10                |
| Проверка размера изображения    | Сообщает о слишком больших изображениях в журнале                                                                                                                                                    | на                |
| Проверка разрешения             | Открывает каждое изображение для чтения его разрешения. Отключите, чтобы сэкономить память: размер файла по-прежнему проверяется, разрешение - нет                                                   | на                |

## Объекты

- `vis-screensaver.0.control.enabled` включает и выключает заставку (сохраняется после перезапуска)
- `vis-screensaver.0.control.start` и `.stop` запускают или завершают заставку на всех открытых страницах (значение кнопки `true`)
- `vis-screensaver.0.info.imageCount`, `.oversizedCount`, `.imageReport`, `.lastScan`

## Интеграция

Заставка - это скрипт, который страница загружает самостоятельно. Есть три способа:

### 1. vis 1, для всех видов (рекомендуется)

В редакторе откройте вкладку **Scripts** справа и добавьте эту строку:

```javascript
(function(){var s=document.createElement('script');s.src='/vis-screensaver/screensaver.js';document.head.appendChild(s);})();
```

Это действует на весь проект. Сначала удалите со вкладки весь старый код заставки, иначе запустятся две заставки. Затем перезагрузите вид в режиме выполнения (не в редакторе) клавишами Ctrl+F5. Заставка никогда не запускается внутри редактора.

### 2. vis 1, виджет

После установки vis перезапускается один раз (адаптер делает это сам). В редакторе выберите набор `screensaver` в разделе "Insert widget" и перетащите **Bildschirmschoner** на вид. Виджет загружает скрипт, показывает статус и запускает заставку по касанию. Долгое нажатие (0,8 с) включает или выключает её. Поле "Switch state" содержит `vis-screensaver.0.control.enabled`. Виджет нужен только в том случае, если вы хотите плитку. Скрипт работает и без него.

### 3. Собственный HTML (например, меню рабочего стола)

Добавьте перед `</body>`:

```html
<script src="/vis-screensaver/screensaver.js"></script>
```

### Пример вида для vis 1

Файл [`examples/vis-view-screensaver-demo.json`](https://github.com/SteinchenIO/ioBroker.vis-screensaver/blob/main/examples/vis-view-screensaver-demo.json) представляет собой готовый вид vis 1 с плиткой, индикатором вкл/выкл для `control.enabled`, кнопкой "Schoner starten" и тремя строками со значениями из `info` (найдено изображений, слишком больших, последнее сканирование). Импортируйте его в редакторе на вкладке **Views** (импорт вида) и вставьте содержимое файла. Он содержит только элементы управления заставкой.

### Управление из собственного кода

```javascript
IoBScreensaver.start();     // start immediately
IoBScreensaver.stop();      // end it, restart the idle time
IoBScreensaver.reload();    // reload the settings
IoBScreensaver.isActive();  // true while the screensaver is running
```

Для встроенных страниц (например, Lyrion во фрейме), где касание не доходит до внешней страницы:

```javascript
IoBScreensaver.blockWhile(function () { return frameIsOpen; });
```

Функция препятствует запуску, пока возвращает `true`.
Если в вашем меню рабочего стола есть собственная заставка (`CONFIG.saver`), установите там `enabled:false`.

## Изображения: стратегия

- **Целевой размер:** Дисплей Waveshare имеет разрешение 1280 × 800 (16:10). При масштабировании изображению нужен запас до 10 %, поэтому **1600 × 1000** пикселей. Большее разрешение не даёт преимуществ, но расходует память и вызывает рывки на Raspberry Pi.
- **Формат:** JPEG, качество 80-85, желательно менее 1,5 МБ, обычно менее 400 КБ.
- **Уменьшение:** В настройках экземпляра в разделе "Images" нажмите изображение **Foto-Werkzeug öffnen**. Оно открывается в новой вкладке; если ваш браузер блокирует всплывающие окна для адреса admin, оно откроется в той же вкладке. В этом случае разрешите всплывающие окна для этого адреса или сначала сохраните настройки (альтернативно `http://<ioBroker-IP>:8081/files/vis-screensaver.admin/tools/resize.html`). Перетащите свои фотографии и скачайте ZIP-архив. Всё работает в браузере; ориентация, заданная телефоном (EXIF), учитывается, имена файлов очищаются.
- **Распознавание людей (необязательно):** Фото-инструмент может находить людей и обрезать изображение вокруг них, а не от центра. Кадрирование также можно сдвинуть вручную ("Ausschnitt verschieben"). Распознавание работает в браузере, фотографии остаются на вашем компьютере. Для него нужны четыре файла (около 22 МБ), которые **не** входят в состав адаптера, поэтому обновления остаются небольшими.
  Установите их один раз в настройках адаптера в разделе **People detection** кнопкой "Install people detection (about 22 MB)". Адаптер загружает файлы один раз (модель от Google, библиотека с jsDelivr), проверяет их контрольные суммы и хранит в собственном файловом хранилище, поэтому при обновлениях адаптера их не нужно скачивать снова. При нескольких экземплярах инструмент всегда использует файлы экземпляра 0 (`vis-screensaver.0`), поэтому устанавливайте их только там. Кнопка "Check status" на другом экземпляре также сообщит, есть ли файлы в экземпляре 0. Без них инструмент обрезает изображение от центра и сообщает об этом в разделе "Bildausschnitt".
- **Загрузка:** Admin → **Files** → папка `vis.0/slideshow` → перетащите распакованные изображения в окно.
- **Проверка:** Адаптер проверяет изображения, не декодируя их. Всё, что превышает "Maximum file size" или "Maximum megapixels", появляется в журнале и в `info.imageReport`. Изображения при этом всё равно показываются.
- Портретные изображения: при режиме "fill the screen" их сильно обрезает. Выберите "show whole image" или подготовьте их в инструменте с помощью "Fit".

## Установка

Требования: Node.js 22 или новее, js-controller 6.0.11 или новее, admin 7.6.20 или новее.

Установите адаптер на вкладке **Адаптеры** в админке ioBroker. Затем проверьте в разделе **Экземпляры**, существует ли `vis-screensaver.0`, и создайте экземпляр, если его нет. После этого укажите в настройках экземпляра папку с изображениями и тайминги. Как интегрировать скринсейвер в vis или на свою страницу, описано в разделе "Интеграция".

### Обновлять

Обновите адаптер на вкладке **Адаптеры** так же, как и любой другой адаптер. Настройки экземпляра сохраняются. Адаптер один раз перезапускает vis, чтобы виджет был распознан.

## Поддерживать

Нравится ли вам адаптер? Вы можете поддержать дальнейшую разработку небольшим пожертвованием через [PayPal.me/SteinchenIO](https://www.paypal.me/SteinchenIO). Адаптер в любом случае остается бесплатным.

## Changelog

### 0.1.37
- Log messages and messages shown in the admin are now in English, as requested by the repository review. The admin help link opens the English README. Test dependency `@iobroker/testing` updated. No functional change.

### 0.1.36
- Development tooling added: shared ioBroker ESLint configuration with a `lint` script, Dependabot, TypeScript configuration. Admin translations moved to the short file format (`admin/i18n/<lang>.json`). The test workflow now lints the code. No functional change.

### 0.1.35
- Translations added for the names of the adapter's states and channels (ru, pt, nl, fr, it, es, pl, uk, zh-cn), as requested by the repository checker. The adapter now also restarts with VIS 2 (`vis-2` added to `restartAdapters`). `CHANGELOG_OLD.md` is no longer part of the npm package.

### 0.1.34
- News list in `io-package.json` cleaned up (only versions that exist on npm). No functional change.

### 0.1.33
- Releases are published to npm automatically by GitHub Actions (trusted publishing). No functional change. Old changelog entries moved to `CHANGELOG_OLD.md`.

### 0.1.32
- With the image check switched off, `info.oversizedCount` and `info.imageReport` are cleared at start (0 and `[]`), so no old results remain.

### 0.1.31
- New switch "Check resolution". Switched off, the adapter no longer opens every image at start, which saves memory (about 65 MB peak with 170 images of 800 KB each, measured on one Pi). The file size is still checked.

### 0.1.30
- The status check shows whether person detection is installed in instance 0 as well. The photo tool always uses the files of instance 0.

### 0.1.29
- Admin texts moved to translation files (`admin/i18n`).

### 0.1.28
- Admin dialog translated into all 11 languages.

### 0.1.27
- Texts: the photo tool link opens in a new tab (pop-ups must be allowed).

### 0.1.26
- Photo tool: people detection is installed with one button in the adapter settings.

Older entries: see CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 SteinchenIO <git@felz.de>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.