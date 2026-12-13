---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/01-requirements.md
title: Требования
hash: sbGT1s2Z1LFENKL470Jw3gQULIU5g1+0o+2T/bzTgYU=
---
# Требования

[Назад к обзору](/#/adapters/openepaperlink) | Далее: [Установка](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md)

## ioBroker

| Часть         | Минимально |
| ------------- | ---------- |
| js-контроллер | 6.0.11     |
| Админ         | 7.6.20     |
| Node.js       | 22         |

Настройки адаптера находятся в настройках экземпляра в админке. Отдельной вкладки в меню нет.

## Точка доступа

- Одна или несколько точек доступа [OpenEPaperLink](https://github.com/OpenEPaperLink/OpenEPaperLink) (AP) с прошивкой
  от 2.85. Адаптер протестирован с версиями 2.85 и 3.01.
- Точка доступа должна быть доступна с хоста ioBroker по сети (HTTP и WebSocket, обычно порт 80). Для
  поиска точек доступа адаптер отправляет UDP-запрос (порт 16033, broadcast и multicast) в локальную сеть. Если точка доступа находится в
  другой сети или ioBroker работает в контейнере без сетевого режима хоста, укажите её адрес вручную.
- Пиксельные шрифты в пути JSON требуют прошивку от 3.01, набор текста с TinyTTF - прошивку от 2.95. При более старой
  прошивке такие макеты выводятся как изображение (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md)).

## Ценники

В адаптере отображаются все ценники, которые знает точка доступа. Привязываются они, как обычно, на точке доступа; адаптер
ценники не сопрягает.

## Чего адаптер не делает

- Он не загружает прошивку ни на точки доступа, ни на ценники. По желанию он только сообщает, что доступна более новая
  версия (см. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)).
- Он не заменяет веб-интерфейс точки доступа. Настройки, которые адаптер не знает, меняйте там.

## Необязательно

- **Изображение с ИИ:** API-ключ Google Gemini (проект с оплатой) или OpenAI (экспериментально, не
  тестировалось). См. [Изображение с ИИ](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md).
- **Графики из истории:** экземпляр `history`, `sql` или `influxdb`, который записывает состояние.