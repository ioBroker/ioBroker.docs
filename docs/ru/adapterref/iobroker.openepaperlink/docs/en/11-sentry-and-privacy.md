---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md
title: Sentry и конфиденциальность
hash: dghhebjzejB9cZj72hdKmO4XFZx21WdHcHJIxl5yZ5U=
---
# Sentry и конфиденциальность

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущая: [Интерфейс скриптов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md) | Следующая:
[Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md)

Обычно адаптер взаимодействует только с вашими точками доступа в локальной сети. Данные выходят за её пределы только в трёх случаях: отчёты об ошибках (Sentry), проверка прошивки (GitHub, по умолчанию выключена) и генерация изображений с ИИ (по умолчанию выключена, если не задан ключ).

## Отчёты об ошибках (Sentry)

Начиная с версии 0.1.9, адаптер отправляет разработчикам сообщения о сбоях и непредвиденных ошибках программы через плагин Sentry в ioBroker. Ожидаемые состояния он никогда не отправляет: недоступную или перезагружающуюся точку доступа, отсутствие ответа, сетевые ошибки и тайм-ауты, блокировки записи и ошибки в ваших раскладках или входных данных. Они остаются в журнале, в `health.*` и в уведомлениях.

- **Отправляется:** тип ошибки, текст ошибки с заполнителями вместо значений, строки кода адаптера, в которых произошла ошибка, версии адаптера, js-controller и Node.js, операционная система, вид установки (npm, GitHub, URL или файл, без пути), анонимный идентификатор установки ioBroker и, вместе с отчётом об ошибке, признак того, что текущий запуск завершился аварийно (сессия Sentry).
- **Не отправляется:** IP- и MAC-адреса, имена хостов, идентификаторы состояний, пути к файлам, названия и содержимое тегов, изображений и журнала. Адаптер удаляет их перед отправкой, а проект Sentry также не сохраняет IP-адреса.
- **Ограничение:** каждый экземпляр отправляет одну и ту же ошибку не более одного раза в сутки, а всего - не более 3 отчётов в час и 10 в сутки.

### Отключение

- **Для этого экземпляра:** `iobroker plugin disable sentry --instance openepaperlink.0` или значок Sentry у экземпляра в админке.
- **Для всей системы:** в системных настройках установите для диагностических данных (статистики) значение "нет". Тогда ни один адаптер ничего не отправляет.
- После изменения перезапустите экземпляр. Если плагин был выключен при запуске, включите его снова с помощью `iobroker plugin enable sentry --instance openepaperlink.0`.

Подробнее о плагине: [документация плагина Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Проверка прошивки (GitHub)

Только при включённом переключателе **Подсказка о новой прошивке (GitHub)** на вкладке **Мониторинг** (по умолчанию выключен): три запроса в день к GitHub без учётных данных. GitHub видит адрес вашего хоста. Сведения о ваших устройствах не отправляются. См. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#hint-on-new-firmware).

## ИИ-картинка

Только при наличии API-ключа на вкладке **Изображение ИИ**. Провайдер получает готовый промпт (текст правила с подставленными значениями состояний), модель, размер, ваш API-ключ и, как и при любом веб-запросе, адрес вашего хоста ioBroker. Изображения и адреса тегов или точек доступа не отправляются. Не включайте личные данные в промпты.

- **OpenAI:** данные API не используются для обучения. Они хранятся до 30 дней для мониторинга злоупотреблений. Модели 2.6 работают только в США.
- **Google Gemini:** данные платного использования не применяются для улучшения продуктов. Промпты и изображения хранятся 55 дней для мониторинга злоупотреблений, а помеченный контент может быть просмотрен уполномоченными сотрудниками. Google ведёт журнал данных об использовании, включая IP-адреса. В ЕЭЗ, Швейцарии и Великобритании к любому использованию применяются правила платных услуг. Согласно условиям Google, API Gemini предназначен для профессионального или делового использования, а не для потребителей (это подсказка, а не юридическая консультация). Изображения Gemini содержат невидимый водяной знак SynthID.

Ключ хранится в экземпляре в зашифрованном виде и не появляется ни в журнале, ни в `ai.lastError`, ни в ответе `aiStatus`.

## Хранится локально

- Раскладки в виде JSON-файлов в `openepaperlink.0.layouts`, загруженные изображения в `openepaperlink.0.images`, изображения предпросмотра в `openepaperlink.0.previews`, изображения ИИ в `openepaperlink.0/ai/`.
- Коды Wi-Fi приведены на изображениях предварительного просмотра. [QR-код](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#where-the-password-is) указывает, где ещё хранится пароль.
- Экспортированный макет не содержит идентификаторов состояний, путей к изображениям и пароля Wi-Fi (см. [Экспорт и импорт](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#export-and-import)).