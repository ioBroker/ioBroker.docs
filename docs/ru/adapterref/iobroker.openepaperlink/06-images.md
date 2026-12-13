---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/06-images.md
title: Изображения
hash: v7N8pkixirz5fRAXuTa681/6O8fnh4sy0+0vX1QQoRo=
---
# Изображения

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md) | Далее: [ИИ-изображение](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md)

Элемент макета **Изображение** выводит файл PNG или JPEG из файлового хранилища ioBroker, например логотип, значок или фон.

![Элемент «Изображение» с кнопками «Загрузить изображение», «Подгонка» и «Ближайший цвет»](../../../de/docs/images/de/image-upload.png)

## Вставка изображения

1. В редакторе в разделе **Элементы** нажмите **Изображение**.
2. В свойствах нажмите **Загрузить изображение** и выберите файл на вашем компьютере (PNG или JPEG, не более 2 МБ и 2048 пикселей по каждой стороне). Адаптер сохранит его в `openepaperlink.0.images/uploads/` и заполнит поля **Адаптер (файловое хранилище)** и **Путь**. Существующий файл никогда не заменяется; если имя совпадает, новому файлу присваивается номер.
3. Положение и размер задаются полями X, Y, Ширина и Высота или мышью.
4. Сохранить.

Вместо загрузки можно вручную указать адаптер и путь. Разрешены файлы адаптера (`openepaperlink.0`, `openepaperlink.0.images`), из `0_userdata.0` и из адаптеров VIS (`vis`, `vis-2`). Адаптер отклоняет другие хранилища с предупреждением в журнале. Путь может содержать только буквы без умлаутов, цифры, `_`, `-`, `.`, `/` и пробелы и должен заканчиваться на `.png`, `.jpg` или `.jpeg`. Даже вручную указанные файлы не должны превышать 2 МБ и 2048 пикселей по каждой стороне; адаптер не выведет более крупные (только подсказка на уровне `debug`).

## Фоновое изображение

Для фонового изображения установите элемент в X 0, Y 0 с размером этикетки и переместите его в самый низ списка слоев. Тексты и значения над ним останутся читаемыми, если изображение в этих местах светлое.

## Подгонка

**Подгонка** определяет, как изображение заполняет свою область:

| Подгонка                                   | Эффект                                                                                  |
| ------------------------------------------ | --------------------------------------------------------------------------------------- |
| Растянуть (с искажением)                   | Изображение точно заполняет область, пропорции теряются.                                |
| Целое изображение, с сохранением пропорций | Изображение полностью видно и расположено по центру, по краям остается свободное место. |
| Заполнить область, с обрезкой              | Изображение заполняет область, а выступающие части обрезаются по центру.                |

## Цвета

Электронная бумажная этикетка знает лишь несколько цветов: черный и белый, в зависимости от модели также красный или желтый. Адаптер преобразует изображение в эти цвета:

- Без дополнительных настроек: красный и желтый там, где они есть у этикетки, иначе черный или белый по **порогу яркости (от 0 до 255)**.
- **Растр (оттенки серого как точечный узор):** смешивает цвета этикетки в виде точечного узора. Хорошо подходит для фотографий.
- **Ближайший цвет этикетки, без точечного узора:** для каждого пикселя выбирается наиболее похожий цвет этикетки. Хорошо подходит для логотипов и графики с плоскими цветами. Если установлены оба флажка, применяется растр.
- Прозрачные места PNG остаются свободными; элементы под ними просвечивают. Удобно для логотипов поверх фона.

Предпросмотр в редакторе показывает результат для выбранной целевой этикетки.

## Прочь

Макет с элементом «Изображение» всегда выводится как изображение (светофор красный), так как сервер-приложение (AP) не может вставлять файлы изображений в JSON-макет. Адаптер в этом случае отрисовывает всю этикетку целиком и отправляет её как JPEG.