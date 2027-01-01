---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/README.md
title: Руководство пользователя адаптера OpenEPaperLink
hash: GjfKHlR2vgiOZdi+I35lQxThjlnBB9PuAs/P3xMenmY=
---
# Адаптер OpenEPaperLink: руководство пользователя

Адаптер соединяет точки доступа [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) (AP) и их электронные ценники (e-paper теги) с ioBroker. Содержимое тега вы задаёте в настройках экземпляра. Тексты и значения вы привязываете к состояниям ioBroker, а адаптер отправляет содержимое при изменении состояний, заботясь о батарейках тегов. Статус: бета. Адаптер работает ежедневно с двумя точками доступа и примерно 15 тегами.

[Deutsche Beschreibung](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/blob/main/docs/de/README.md)

![Шаблоны из библиотеки, отрисовываемые адаптером](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/library.png)

## Функции

- Одна или несколько точек доступа, найденных поиском по UDP или введённых вручную; соединение по WebSocket или опрос с заданным интервалом.
- Каждый тег и каждая точка доступа как объекты, с настройками в обоих направлениях.
- Редактор макетов в настройках экземпляра: тексты, значения, даты, фигуры, изображения, символы, графики из истории, правила видимости, предпросмотр с живыми значениями.
- Две передачи на тег: JSON прошивки, который отрисовывает точка доступа, или изображение, которое адаптер рендерит сам.
- Триггеры для каждого тега: при изменении, с интервалом или по cron, либо только по команде.
- Защита батарей: пауза сбора, минимальный интервал, без повторного отправления одного и того же изображения, период тишины, дневной лимит.
- Кнопки тегов: подтверждение (acknowledge), переключение состояния, отправка сообщения; светодиод (LED) по команде или по правилу.
- Библиотека из 31 готового макета во всех 44 размерах тегов OpenEPaperLink, примеры со скриптами, шаблоны с параметрами, экспорт и импорт, импорт видов VIS 1.
- Пиксельные шрифты для мелких текстов, вёрстка текста, соответствующая прошивке точки доступа.
- QR-коды для гостевой Wi-Fi, ссылок и текстов; пароль Wi-Fi не отображается на превью, в журнале и в экспорте.
- AI-изображения от Google Gemini или OpenAI (экспериментально, не тестировалось), с дневным лимитом и оценкой стоимости.
- Мониторинг точек доступа с уведомлениями, при желании - подсказка о новой прошивке.
- Интерфейс скриптов с `sendTo`, блоки Blockly, уведомления на теге и на изображении, которое показывает тег.

## Содержание

1. [Требования](/#/docs/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md)
2. [Установка](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)
3. [Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)
4. [Теги](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)
5. [Редактор макетов и библиотека](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)
6. [Изображения](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md)
7. [AI-изображение](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md)
8. [Штаты](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)
9. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)
10. [Интерфейс скриптов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)
11. [Sentry и конфиденциальность](/#/docs/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md)
12. [Поиск неисправностей](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md)
13. [Примеры](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md)
14. [Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md)
15. [Страницы](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md)
16. [Уведомления, Blockly и изображение тега](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)
17. [QR-код](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md)

## Быстрый старт

1. В админке включите репозиторий "Beta (latest)" и установите адаптер ([Установка](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)).
2. В настройках экземпляра откройте вкладку **Access points** и нажмите **Search access points**, либо введите адрес каждой точки доступа с коротким ключом, например `ap1`, затем сохраните ([Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md)).
3. На вкладке **Layouts** скопируйте шаблон кнопкой **From library** и выберите свои состояния ([Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
4. На вкладке **Tags** откройте тег, выберите "Layout from ioBroker" в качестве **Content type**, задайте макет и триггер, затем нажмите **Save assignment** ([Теги](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)).
5. Нажмите **Send probe** и проследите, как тег получает содержимое.

## Помощь

- Вопросы и отзывы пишите на форуме: [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- Ошибки и пожелания: [Issues на GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)
- Сначала прочитайте [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md). Там же написано, что должно входить в отчёт.

Изменения: [Changelog](/#/adapters/openepaperlink#changelog).