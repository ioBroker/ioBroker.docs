---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md
title: Sentry и защита данных
hash: wXqwIveeDH/wehV9P5aRx6K60ELdgYKPybvUZwuhEGY=
---
# Sentry и конфиденциальность

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Интерфейс скриптов](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md) | Далее:
[Устранение неполадок](/#/docs/adapterref/iobroker.openepaperlink/12-troubleshooting.md)

Адаптер в обычном режиме обменивается данными только с вашими точками доступа в локальной сети. Во внешнюю сеть данные уходят только в трёх случаях: отчёты об ошибках (Sentry), проверка прошивки (GitHub, по умолчанию выключено) и изображение с ИИ (по умолчанию выключено, без ключа).

## Отчёты об ошибках (Sentry)

Начиная с версии 0.1.9 адаптер отправляет разработчикам сообщения о сбоях и непредвиденных программных ошибках через плагин Sentry от ioBroker. Ожидаемые состояния он никогда не отправляет: точка доступа отсутствует или перезапускается, отсутствует радиосвязь, сетевые ошибки и превышения времени ожидания, блокировки записи, а также ошибки в ваших макетах и вводе. Они остаются в журнале, в `health.*` и в сообщениях.

- **Отправляется:** тип ошибки, текст ошибки с заполнителями вместо значений, строки кода адаптера, версии адаптера, js-controller и Node.js, операционная система, способ установки (npm, GitHub, URL или файл, без пути), анонимный идентификатор установки ioBroker и, вместе с отчётом об ошибке, признак того, что текущий запуск завершился сбоем (сессия Sentry).
- **Не отправляется:** IP- и MAC-адреса, имена хостов, ID состояний, пути к файлам, названия и содержимое меток, изображения, журнал. Адаптер удаляет эти данные перед отправкой; проект Sentry дополнительно отбрасывает IP-адреса.
- **Ограничение:** каждый экземпляр отправляет одну и ту же ошибку не более одного раза в день, всего не более 3 отчётов в час и 10 в день.

### Выключить

- **Для этого экземпляра:** `iobroker plugin disable sentry --instance openepaperlink.0` или значок Sentry этого экземпляра в администраторе.
- **Для всей системы:** в системных настройках установите диагностические данные (статистику) на "нет"; после этого ни один адаптер ничего не отправляет.
- После изменения перезапустите экземпляр. Если плагин был выключен при запуске, включите его снова с помощью `iobroker plugin enable sentry --instance openepaperlink.0`.

Подробнее о плагине: [Документация плагина Sentry](https://github.com/ioBroker/plugin-sentry#plugin-sentry).

## Проверка прошивки (GitHub)

Только с переключателем **Уведомление о новой прошивке (GitHub)** на вкладке **Мониторинг** (по умолчанию выключено): один раз в день три запроса к GitHub без учётных данных. GitHub при этом видит адрес вашего хоста. Данные с ваших устройств не отправляются. См. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#hinweis-auf-neue-firmware).

## ИИ-изображение

Только при наличии API-ключа на вкладке **KI-Bild**. Провайдеру передаются готовый промпт (текст правил с подставленными значениями состояний), модель, размер, ваш API-ключ и, как при любом веб-запросе, адрес вашего хоста ioBroker. Изображения и адреса меток или точек доступа не передаются. Не подставляйте в промпты личные данные.

- **OpenAI:** данные API не используются для обучения; они хранятся до 30 дней для контроля злоупотреблений; модели 2.6 работают только в США.
- **Google Gemini:** данные платного использования не применяются для улучшения продуктов; промпты и изображения хранятся 55 дней для контроля злоупотреблений, помеченный контент может читать уполномоченный персонал; Google записывает данные об использовании, включая IP-адреса. В ЕЭЗ, Швейцарии и Великобритании для любого использования действуют правила платных сервисов. Согласно условиям Google, API Gemini предназначен для профессиональных или коммерческих целей, а не для потребителей (указание, не юридическая консультация). Изображения Gemini содержат невидимый водяной знак SynthID.

Ключ хранится в экземпляре в зашифрованном виде и не появляется в журнале, в `ai.lastError` и в ответе `aiStatus`.

## Локальное хранение

- Макеты как JSON-файлы в `openepaperlink.0.layouts`, загруженные изображения в `openepaperlink.0.images`, миниатюры в `openepaperlink.0.previews`, изображения ИИ в `openepaperlink.0/ai/`.
- Вместо паролей WLAN в миниатюрах предпросмотра они скрыты. Где в ином случае указан пароль, вместо него описан [QR-код](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wo-das-passwort-steht).
- Экспортированный макет не содержит ID состояний, путей к изображениям и пароля WLAN (см. [Экспорт и импорт](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#export-und-import)).