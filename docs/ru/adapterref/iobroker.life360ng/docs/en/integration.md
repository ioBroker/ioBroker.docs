---
chapters: {"pages":{"en/adapterref/iobroker.life360ng/README.md":{"title":{"en":"ioBroker adapter for Life360 (next generation)"},"content":"en/adapterref/iobroker.life360ng/README.md"},"en/adapterref/iobroker.life360ng/docs/en/README.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.life360ng/docs/en/README.md"},"en/adapterref/iobroker.life360ng/docs/en/general.md":{"title":{"en":"Tab: General"},"content":"en/adapterref/iobroker.life360ng/docs/en/general.md"},"en/adapterref/iobroker.life360ng/docs/en/myplaces.md":{"title":{"en":"Tab: My Places"},"content":"en/adapterref/iobroker.life360ng/docs/en/myplaces.md"},"en/adapterref/iobroker.life360ng/docs/en/integration.md":{"title":{"en":"Tab: Integration"},"content":"en/adapterref/iobroker.life360ng/docs/en/integration.md"},"en/adapterref/iobroker.life360ng/docs/en/tracker.md":{"title":{"en":"Tab: Logbook"},"content":"en/adapterref/iobroker.life360ng/docs/en/tracker.md"},"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md":{"title":{"en":"Tab: Map Display"},"content":"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md"},"en/adapterref/iobroker.life360ng/docs/en/notifications.md":{"title":{"en":"Tab: Notifications"},"content":"en/adapterref/iobroker.life360ng/docs/en/notifications.md"},"en/adapterref/iobroker.life360ng/docs/en/advanced.md":{"title":{"en":"Tab: Advanced"},"content":"en/adapterref/iobroker.life360ng/docs/en/advanced.md"},"en/adapterref/iobroker.life360ng/docs/en/help.md":{"title":{"en":"Tab: Help"},"content":"en/adapterref/iobroker.life360ng/docs/en/help.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.life360ng/docs/en/integration.md
title: Вкладка: Интеграция
hash: Y5xrfvdE3Ic6yKGFICX11O4vGb+eeRY1nfOcFjjj5Ug=
---
![Логотип](../../../../../en/adapterref/iobroker.life360ng/admin/Life360ng.svg)

### Следующее поколение

[zurück zur Startseite](/#/docs/adapterref/iobroker.life360ng/docs/en/README.md)

# Вкладка: Интеграция

На вкладке **«Интеграция»** вы можете управлять тем, какие данные Life360 будут обрабатываться адаптером и создаваться в виде объектов ioBroker.

**Функции:**

- **Круги, места, люди:** Вы можете выбрать, будут ли импортированы и синхронизированы круги, места и люди из Life360.
- **Отслеживание местоположения:** Включите опцию, позволяющую непрерывно обновлять текущее местоположение людей.
- **Неизвестное место:** Задайте название для мест, которые не распознаются Life360 (например, «Неизвестное»).

**Обновление кругов и мест приложения:**
В разделе **Обновление кругов и мест приложения** вы выбираете, когда определения кругов и мест будут повторно загружаться из облака Life360:

- **Только при перезапуске экземпляра** (по умолчанию)
- **Каждые X часов** (количество часов настраивается)
- **Раз в сутки**

Местоположения людей по-прежнему обновляются с каждым интервалом опроса, независимо от этой настройки. После изменений в приложении Life360 перезапустите экземпляр (режим запуска) или дождитесь следующего автоматического обновления.

**Примечание:** Эти настройки помогут вам свести к минимуму количество объектов адаптера и трафик данных, а также обеспечить четкий обзор ситуации.