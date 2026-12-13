---
BADGE-Test and Release: https://github.com/bimmi-iobroker/ioBroker.openepaperlink/actions/workflows/test-and-release.yml/badge.svg
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/README.md
title: ioBroker.openepaperlink
hash: wGEOPZcu7Veripk8xmNpE8/4BZcZkAhmLUO9a1hm9Mk=
---
![логотип](../../../de/admin/openepaperlink.png)

# ioBroker.openepaperlink

**Этот адаптер использует библиотеки Sentry для автоматической отправки исключений и программных ошибок разработчикам.** Подробности и отключение отчётов об ошибках описаны в [документации плагина Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry). Отчёты Sentry доступны начиная с js-controller 3.0. Этому адаптеру нужен js-controller версии 6.0.11 и выше. О том, что отправляет этот адаптер и как это отключить: [Sentry и защита данных](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md).

## Адаптер OpenEPaperLink для ioBroker

Адаптер связывает точки доступа (AP) [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) и их электронные ценники (E-Paper-этикетки) с ioBroker. Что отображает этикетка, вы настраиваете в параметрах экземпляра; тексты и значения привязываются к состояниям ioBroker, а адаптер передаёт содержимое при изменении состояний, бережно расходуя батареи этикеток.

[English description](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md)

![Шаблоны библиотеки, отрисованные адаптером](../../../de/docs/images/library.png)

**Статус:** бета-версия. В повседневной работе адаптер использует две точки доступа и около 15 этикеток.

## функции

- Одна или несколько точек доступа, найденных поиском по UDP или добавленных вручную; соединение через WebSocket или опрос с заданным интервалом.
- Каждая этикетка и каждая точка доступа представлены как объекты, настройки действуют в обе стороны.
- Редактор макетов в параметрах экземпляра: тексты, значения, дата, фигуры, изображения, символы, графики по истории, правила видимости, предпросмотр с живыми значениями.
- Два способа передачи на этикетку: JSON прошивки, который рисует точка доступа, или изображение, которое адаптер отрисовывает сам.
- Триггеры для каждой этикетки: при изменении, с заданным интервалом или по cron, либо только по команде.
- Защита батарей: пакетная пауза, минимальный интервал, отсутствие повторной отправки того же изображения, период покоя, суточное ограничение.
- Библиотека из 15 готовых макетов, шаблоны с параметрами, экспорт и импорт, импорт представлений VIS-1.
- Пиксельные шрифты для мелкого текста, верстка текста в соответствии с прошивкой точки доступа.
- Изображения с ИИ от Google Gemini или OpenAI (экспериментально, не тестировалось), с суточным ограничением и оценкой стоимости.
- Мониторинг точек доступа с уведомлениями, при желании с сообщением о новой прошивке.
- Интерфейс для скриптов через `sendTo`.

## Руководство

1. [Требования](/#/docs/adapterref/iobroker.openepaperlink/01-requirements.md)
2. [Установка](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)
3. [Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)
4. [Этикетки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)
5. [Редактор макетов и библиотека](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)
6. [Изображения](/#/docs/adapterref/iobroker.openepaperlink/06-images.md)
7. [Изображение с ИИ](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)
8. [Точки данных](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)
9. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)
10. [Интерфейс для скриптов](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)
11. [Sentry и защита данных](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)
12. [Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md)

## Быстрый старт

1. В админке включите репозиторий "Beta (latest)" и установите адаптер ([Установка](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)).
2. В параметрах экземпляра на вкладке **Access Points** нажмите **Искать точки доступа** или введите адрес каждой точки доступа с коротким ключом, например `ap1`, затем сохраните ([Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)).
3. На вкладке **Layouts** нажмите **Из библиотеки**, чтобы скопировать шаблон, и выберите свои состояния ([Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).
4. На вкладке **Этикетки** откройте этикетку, выберите в качестве **Вида содержимого** "Макет из ioBroker", настройте макет и триггер и нажмите **Сохранить назначение** ([Этикетки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)).
5. **Отправить пробу** и посмотрите, как этикетка получает содержимое.

## Помощь

- Вопросы и отзывы на форуме: [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Ошибки и пожелания: [Issues на GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Сначала прочитайте [Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md); там же написано, что нужно указать в сообщении об ошибке.

## Шрифты и символы сторонних авторов

Адаптер включает шрифты, которые по желанию загружаются на точки доступа:

- Barlow и Signika: SIL Open Font License 1.1 (`fonts/barlow/OFL.txt`, `fonts/signika/OFL.txt`)
- Barlow Pixel (битовые шрифты из Barlow и файлы VLW, которые адаптер из них создаёт): SIL Open Font License 1.1 (`fonts/barlow-pixel/`)
- Material Design Icons (фрагмент): Apache License 2.0 (`fonts/mdi/LICENSE`, `fonts/mdi/NOTICE`)
- Weather Icons: SIL Open Font License 1.1, названия по MIT (`fonts/weathericons/`)

## Код сторонних авторов

Верстка текста для точек доступа с прошивкой от 2.95 (`packages/render/src/tinyttf.ts`) перенесена из TinyTTF, лицензия MIT; уведомление находится в `THIRD-PARTY-NOTICES.md` и в собранных файлах. Интерфейс использует React, MUI, Emotion, clsx, opentype.js и среду выполнения Module Federation (все под лицензией MIT), с их указаниями об авторских правах в `THIRD-PARTY-NOTICES.md`. Код из прошивки OpenEPaperLink не заимствован.

Изменения и лицензия описаны в [английском README](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.0 (2026-12-12)
- (bimmi) new: states `aps.<key>.info.unreachable` and `tags.<MAC>.status.unreachable` with role `indicator.maintenance.unreach`, always the opposite of `info.online` and `status.available` (both unchanged); existing tags and access points get them at the start of the instance
- (bimmi) change: the link "Guide: AI picture" in the instance settings opens the chapter of the user guide; the short section in the README is gone
- (bimmi) fix: the sort field of the tag list shows its own label "Sort order" (in German "Sortierung"); before, the admin replaced it with its own text for "Sort by"

### 0.5.1 (2026-12-11)
- (bimmi) fix: image elements without a file path are skipped without a warning

### 0.5.0 (2026-12-11)
- (bimmi) change: removing the objects of a tag ("Delete" in the tag dialog, "Remove" under "Ghosts") keeps data points with settings of other adapters (`common.custom`, for example recording with InfluxDB or History); the dialogs name them and delete them only when ticked
- (bimmi) fix: PNG pictures with a second header or more image data than announced are refused; JPEG pictures are limited to 2048 pixels per side as well
- (bimmi) new: button "Upload picture" for image elements in the editor; PNG or JPEG up to 2 MB are stored below `openepaperlink.0.images/uploads/` and entered as adapter and path (`sendTo` command `uploadImage`)
- (bimmi) new: image elements: "Fit" (stretch, whole picture with proportions kept, fill the box and crop) and "Nearest colour of the tag, no dot pattern"

### 0.4.2 (2026-12-09)
- (bimmi) fix: tag MACs from the access point are checked (16 hex digits) before they are used as object IDs; tags with any other MAC are ignored with one warning per value

### 0.4.1 (2026-12-07)
- (bimmi) fix: plainer texts in the settings, the tag dialog, the tag card, the editor and the access point dialog; numbers in the format of the admin language
- (bimmi) fix: the tag card and "Send probe" say why nothing was sent and use the daily limit of the tag; the AP card names the entries of the AP database
- (bimmi) fix: "Generate picture now" is locked while the AI service is blocked and says why
- (bimmi) fix: no warning at start for tags without drawing AP; `status.noCheckin` is no longer orange after the start; wake-up reasons with names
- (bimmi) fix: one word per term in all eleven languages; release notes of 0.3.1 to 0.4.0 in plain words

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 bimmi <bimmi0815@googlemail.com>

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