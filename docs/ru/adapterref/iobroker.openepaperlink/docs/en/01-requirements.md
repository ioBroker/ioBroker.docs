---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md
title: Требования
hash: 7kqTo1tQGlSRFTlJ4WEa6hUIVLxp2f6DJBbiTrSZPE4=
---
# Требования

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Далее: [Установка](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md)

## ioBroker

| Часть         | Минимум |
| ------------- | ------- |
| js-контроллер | 6.0.11  |
| Администратор | 7.6.20  |
| Node.js       | 22      |

Адаптер настраивается в параметрах экземпляра в админке. Отдельной вкладки в меню нет.

## Точка доступа

- Одна или несколько точек доступа [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) (AP) с прошивкой 2.85 или новее. Адаптер протестирован с версиями 2.85 и 3.01.
- Хост ioBroker должен иметь сетевой доступ к AP (HTTP и WebSocket, обычно порт 80). Для поиска точек доступа адаптер отправляет UDP-запрос (порт 16033, широковещательная и многоадресная рассылка) в локальную сеть. Если AP находится в другой сети или ioBroker работает в контейнере без сетевого режима хоста, укажите адрес точки доступа вручную.
- Для передачи шрифтов с пикселями в JSON требуется прошивка 3.01 или новее, а для компоновки текста TinyTTF - прошивка 2.95 или новее. При более старых прошивках такие макеты передаются в виде изображения (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).

## Теги

Все метки, которые знает AP, отображаются в адаптере. Сопрягайте их с AP как обычно. Адаптер метки не сопрягает.

## Чего адаптер не делает

- Он не устанавливает прошивку ни на точки доступа, ни на метки. При желании он только сообщает, что существует более новая версия (см. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)).
- Он не заменяет веб-интерфейс AP. Параметры, которые адаптер не поддерживает, меняются там.

## Необязательный

- **AI-изображение:** API-ключ Google Gemini (проект с включенной оплатой) или OpenAI (экспериментально, не проверено). См. [AI-изображение](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md).
- **Графики из истории:** экземпляр `history`, `sql` или `influxdb`, который записывает состояние.