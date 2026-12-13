---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/02-installation.md
title: монтаж
hash: tjvJZSj20Qx1jjEj9kmwUParqf1KtNOPK5SlMt0hMWo=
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

## Обновлять

Новая версия появится в разделе **Adapter** с уведомлением об обновлении на карточке. При обновлении сохраняются макеты, назначения и настройки. Изменения каждой версии описаны в [Changelog](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/README.md#changelog).

## Удаление

В разделе **Adapter** на карточке **OpenEPaperLink** выберите корзину. При этом все объекты адаптера будут потеряны, включая макеты в файловом хранилище `openepaperlink.0.layouts`. Важные макеты предварительно экспортируйте в редакторе (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)). Ценники сохранят свое последнее содержимое; точка доступа ничего нового им не отправит, пока вы не выберете на ней другой тип содержимого.