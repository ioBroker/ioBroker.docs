---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/02-installation.md
title: Установка
hash: 23avWS61pBMhVcqD99oRNL7tdpPtZwxZ/bjOezkMzX8=
---
# Установка

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Требования](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md) | Следующий:
[Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)

Адаптер находится в бета-репозитории ioBroker («Beta (latest)»). Он появляется в стабильном репозитории, как только версия переносится туда.

## Включение бета-репозитория

1. В админке нажмите **System** в меню слева.
2. На вкладке **General settings** выберите **Beta (latest)** для **Active repository**.
3. Сохраните и закройте окно.

Бета-репозиторий показывает последнюю опубликованную версию каждого адаптера. Если вы хотите устанавливать только стабильные версии, переключитесь обратно на **Stable (default)** после установки. Обновление этого адаптера тогда снова появится только при включении бета-репозитория или когда адаптер попадёт в стабильный репозиторий.

## Установите адаптер

1. Откройте **Adapters** в меню слева.
2. Введите `openepaperlink` в поле поиска.
3. На карточке **OpenEPaperLink** нажмите знак плюс (**Add instance**).
4. После установки админка создаёт экземпляр `openepaperlink.0` и открывает его настройки. Если этого не происходит, см. [Создание экземпляра](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#create-an-instance).

## Обновлять

Новая версия появляется в разделе **Adapters** с подсказкой об обновлении на карточке. При обновлении макеты, назначения и настройки сохраняются. Изменения каждой версии описаны в [Changelog](/#/adapters/openepaperlink#changelog).

## Удаление

В разделе **Adapters** нажмите значок корзины на карточке **OpenEPaperLink**. Все объекты адаптера будут утеряны, включая макеты в файловом хранилище `openepaperlink.0.layouts`. Сначала экспортируйте важные макеты в редакторе (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)). Метки сохраняют своё последнее содержимое. AP больше ничего им не отправляет, пока вы не выберете другой тип содержимого на AP.