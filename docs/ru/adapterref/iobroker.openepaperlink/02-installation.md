---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/02-installation.md
title: монтаж
hash: a46qlyjlY+8IayZtjQdSFgouVUHkON+ngaOPD0+Pqsk=
---
# установка

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Требования](/#/docs/adapterref/iobroker.openepaperlink/01-requirements.md) | Далее:
[Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)

Адаптер находится в бета-репозитории ioBroker ("Beta (latest)"). В стабильном репозитории он появится, как только версия будет перенесена туда.

## Включение бета-репозитория

1. В админке в левом меню нажмите **System**.
2. На вкладке **Allgemeine Einstellungen** в поле **Aktives Repository** выберите пункт **Beta (latest)**.
3. Сохраните и закройте окно.

Бета-репозиторий показывает для всех адаптеров последнюю опубликованную версию. Если вы хотите устанавливать только стабильные версии, после установки верните **Stable (default)**. Обновление этого адаптера снова появится только тогда, когда вы включите бета-репозиторий или когда адаптер будет в Stable.

## Установка адаптера

1. Откройте в левом меню **Adapter**.
2. Введите в поле поиска `openepaperlink`. Если поиск ничего не находит, значит, бета-репозиторий не активен или список репозитория еще не пересоздан (ioBroker обновляет его регулярно; после этого перезагрузите список адаптеров в админке).
3. На карточке **OpenEPaperLink** нажмите значок плюса (**Instanz hinzufügen**).
4. После установки админка создает экземпляр `openepaperlink.0` и открывает его настройки. Если этого не произошло, см. [Создание экземпляра](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#instanz-anlegen).

## Автоматический поиск точек доступа

Адаптер **Discovery** распознает точки доступа OpenEPaperLink начиная с версии 5.8.0. Для этого он запрашивает каждое устройство в сети только для чтения по адресу `/sysinfo` на порту 80.

1. В админке нажмите значок глаза (**Найти устройства и сервисы**) на верхней панели. Он появляется только тогда, когда запущен экземпляр Discovery.
2. Нажмите **Обнаружить** и дождитесь окончания поиска.
3. Каждая найденная точка доступа появляется в списке как `OpenEPaperLink AP <Version> <Name> (<Adresse>)`. Выберите её и следуйте шагам диалога. Адреса выбранных точек доступа будут записаны в экземпляр.

Точка доступа, которая уже добавлена в какой-либо экземпляр, повторно не предлагается. Новую точку доступа Discovery предложит и уже существующему экземпляру.

Discovery предлагает только адаптеры из активного репозитория. В бета-репозитории есть Discovery 5.8.0 и этот адаптер: после обновления Discovery поиск находит точки доступа. В стабильном репозитории этого адаптера нет, а Discovery там установлен в более старой версии (по состоянию на декабрь 2026 года): поиск там точки доступа не находит, их нужно вносить вручную (см. [Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md)).

## Обновлять

Новая версия появится в разделе **Adapter** с уведомлением об обновлении на карточке. При обновлении сохраняются макеты, назначения и настройки. Изменения каждой версии описаны в [Changelog](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Удаление

В разделе **Adapter** на карточке **OpenEPaperLink** выберите корзину. При этом все объекты адаптера будут потеряны, включая макеты в файловом хранилище `openepaperlink.0.layouts`. Важные макеты предварительно экспортируйте в редакторе (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). Ценники сохранят свое последнее содержимое; точка доступа ничего нового им не отправит, пока вы не выберете на ней другой тип содержимого.

## Резервная копия

Резервная копия ioBroker (`iobroker backup`, как и резервная копия ioBroker из `backitup`) содержит всё, что нужно адаптеру:

- Настройки экземпляра, метки, назначения и триггеры (объекты и состояния)
- Макеты и собственные шаблоны (файловое хранилище `openepaperlink.0.layouts`), изображения (`openepaperlink.0.images`) и ИИ-изображения (`openepaperlink.0`)

Не входит в резервную копию:

- **Предпросмотры** (`openepaperlink.0.previews`). После восстановления их не будет до следующей отправки. Первая автоматическая отправка для каждой метки выполняется один раз, даже если содержимое не изменилось.
- **Данные, которые находятся на точках доступа**, например загруженные шрифты. После замены точки доступа заново загрузите шрифты на вкладке **Настройки точек доступа** в разделе **Шрифты и место**.
- **Журнал мониторинга** в папке данных экземпляра (`iobroker-data/openepaperlink.0/monitor/`). После восстановления [прогноз батареи](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#batterie-prognose) начнётся заново.

После восстановления ничего не отправляйте вручную: назначения и триггеры снова находятся в состояниях.

Резервная копия также содержит учетные данные других экземпляров и ключ для ИИ-изображения. Храните её так же надежно, как пароль.