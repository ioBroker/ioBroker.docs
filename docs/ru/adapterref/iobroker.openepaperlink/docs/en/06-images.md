---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/06-images.md
title: Изображения
hash: mL3i1r5iTIx2NPfsXPyARsVncLhaKkclosm7Vb7F0fs=
---
# Изображения

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Редактор макета](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md) | Следующий: [AI-изображение](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)

Элемент макета **Image** выводит файл PNG или JPEG из файлового хранилища ioBroker, например логотип, символ или фон.

![Элемент Image с «Upload picture», «Fit» и «Nearest colour of the tag, no dot pattern»](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/image-upload.png)

## Вставка изображения

1. В редакторе нажмите **Image** в разделе **Elements**.
2. В свойствах нажмите **Upload picture** и выберите файл на компьютере (PNG или JPEG, не более 2 МБ и 2048 пикселей по каждой стороне). Адаптер сохраняет его в `openepaperlink.0.images/uploads/` и заполняет поля **Adapter (file storage)** и **Path**. Существующий файл никогда не заменяется. Если имя совпадает, новому файлу присваивается номер.
3. Задайте положение и размер через X, Y, Width и Height или с помощью мыши.
4. Сохраните настройки.

Вместо загрузки можно ввести adapter и path вручную. Допустимы файлы адаптера (`openepaperlink.0`, `openepaperlink.0.images`), из `0_userdata.0` и из адаптеров VIS (`vis`, `vis-2`). Адаптер отклоняет другие хранилища с предупреждением в журнале. Путь может содержать только буквы без умлаутов, цифры, `_`, `-`, `.`, `/` и пробелы и должен заканчиваться на `.png`, `.jpg` или `.jpeg`. Файлы, введенные вручную, также могут быть не более 2 МБ и 2048 пикселей по каждой стороне. Адаптер не выводит более крупные файлы (только подсказку на уровне `debug`).

## Фон

Для фонового изображения задайте элементу X 0, Y 0 и размер метки, затем переместите его в самый низ в списке слоев. Тексты и значения над ним остаются читаемыми, если изображение в этих местах светлое.

## Fit

**Fit** определяет, как изображение заполняет свою область:

| Fit                                       | Эффект                                                                           |
| ----------------------------------------- | -------------------------------------------------------------------------------- |
| Растянуть (искажает)                      | Изображение точно заполняет область, пропорции теряются.                         |
| Целое изображение с сохранением пропорций | Изображение полностью видно и отцентрировано, по краям остается свободное место. |
| Заполнить область с обрезкой              | Изображение заполняет область, выступающие части обрезаются по центру.           |

## Цвета

Метки электронной бумаги знают лишь несколько цветов: черный и белый, а в зависимости от модели также красный или желтый. Адаптер преобразует изображение в эти цвета:

- Без дополнительных настроек: красный и желтый там, где они есть у метки, иначе черный или белый по **Threshold (0 to 255)** яркости.
- **Dithering (grey tones as a dot pattern):** смешивает цвета метки в виде точечного узора. Хорошо подходит для фотографий.
- **Nearest colour of the tag, no dot pattern:** для каждого пикселя выбирает наиболее похожий цвет метки. Хорошо подходит для логотипов и графики с ровными цветами. Если установлены оба флажка, применяется дизеринг.
- Прозрачные области PNG остаются свободными. Элементы под ними просвечивают. Удобно для логотипов поверх фона.

Предпросмотр в редакторе показывает результат для выбранной целевой метки.

## Передача

Макет с элементом Image всегда передается как изображение (красный светофор), поскольку AP не может выводить файлы изображений в макет JSON. Адаптер затем рендерит всю метку и отправляет ее как JPEG.