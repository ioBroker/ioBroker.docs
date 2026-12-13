---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/09-monitoring.md
title: Мониторинг
hash: pd8YIqoiziD2OPOI52IquW5gJbFJzFv4bJfzoiPxe1c=
---
# наблюдение

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Точки данных](/#/docs/adapterref/iobroker.openepaperlink/08-states.md) | Далее:
[Интерфейс скриптов](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)

Адаптер отслеживает точки доступа и метки. Он выводит предупреждение в журнал и в уведомления ioBroker, если

- точка доступа аварийно завершает работу,
- её радиомодуль остаётся офлайн,
- ни одна метка больше не выходит на связь через точку доступа или
- одна отдельная метка молчит.

Настраивать ничего не нужно. Переключатели находятся на вкладке **Мониторинг** в настройках экземпляра.

![Вкладка "Мониторинг"](../../../de/docs/images/de/monitoring.png)

| Поле                                                                                                                                    | Значение по умолчанию | Значение                                            |
| --------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | --------------------------------------------------- |
| Предупреждать, если ни одна метка на точке доступа не выходит на связь (мин после ожидаемой регистрации, 0 = автоматически, -1 = выкл.) | 0                     | Запас времени после ожидаемой регистрации, см. ниже |
| Уведомление о новой прошивке (GitHub)                                                                                                   | выкл.                 | Раз в день спрашивать о новой прошивке              |

## Уведомления

Эти события передаются в систему уведомлений ioBroker (колокольчик в админке), одно сообщение на событие:

| Категория                                           | Когда                                                                                     |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Ни одна метка не выходит на связь (`apNoCheckin`)   | Все отслеживаемые метки точки доступа просрочены.                                         |
| Точка доступа аварийно завершила работу (`apCrash`) | Точка доступа перезапустилась после сбоя.                                                 |
| Радиомодуль не в сети (`apRadioDown`)               | Радиомодуль точки доступа не в сети дольше 10 мин.                                        |
| Метка не выходит на связь (`tagNoCheckin`)          | Метка молчит, в то время как другие метки на той же точке доступа выходят на связь.       |
| Изображение ИИ требует внимания (`aiImage`)         | См. [Изображение ИИ](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md#fehler). |

Адаптер `notification-manager` может пересылать их, например в Telegram (область `openepaperlink`). Примечание:
`notification-manager` удаляет уведомление из админки после пересылки, а `telegram` доставляет его только пользователям
с включёнными системными уведомлениями; в противном случае оно теряется без ошибки.

## Ни одна метка не выходит на связь через точку доступа

Метка на точке доступа считается просроченной, если её часы показывают время позже ожидаемой регистрации плюс запас времени.
Автоматический запас равен самому длинному интервалу сна по данным точки доступа + 5 мин, но не менее 10 мин. Ожидаемая регистрация - это время регистрации, которое
точка доступа указала в последнем сообщении.

Если все отслеживаемые метки просрочены, `aps.<schlüssel>.health.noCheckin` становится true и выводится предупреждение. Снять его может только
более новое сообщение. Отслеживаются метки, которые выходили на связь через эту точку доступа за последние 24 ч,
и метки, которые с момента последнего сообщения через эту точку доступа больше нигде не выходили на связь.
Метки, перешедшие к другой точке доступа, по-прежнему учитываются здесь 24 ч по времени последнего сообщения; так заметен мёртвый
радиомодуль.

## Одна отдельная молчащая метка

Если метка не выходит на связь через 60 мин после ожидаемой регистрации (или через свой обычный интервал, если он больше,
но не более 24 ч), в то время как другие метки её точки доступа продолжают выходить на связь, `tags.<MAC>.status.noCheckin` становится true
и выводится предупреждение, по одному на метку до её следующего сообщения. Частые причины: разряжена батарея, метка вне зоны действия,
метка привязана к другой точке доступа.

Значение -1 в поле "Предупреждать, если ни одна метка на точке доступа не выходит на связь" отключает оба предупреждения (о точке доступа и об отдельной метке). Значение в минутах заменяет только автоматический запас времени для предупреждения о точке доступа; предупреждение об отдельной метке остаётся при 60 мин.

## Перезапуски и аварийные завершения

Перезапуск адаптер определяет по времени запуска точки доступа, в том числе после тихого обрыва соединения и перезапуска самого адаптера. Причину сообщают `/sysinfo` и журнал точки доступа (читается не чаще двух раз в час).

- **Аварийное завершение** (Panic, Watchdog, Brownout) устанавливает `health.crashed`, `lastCrash`, `lastCrashText` и `crashCount`, с
  предупреждением и уведомлением.
- Ночные перезапуски, перезапуски по команде и обновления записываются только в журнал.
- Аварийные завершения, произошедшие до того, как адаптер узнал о точке доступа, не сообщаются.
- Если **радиомодуль** не в сети дольше 10 мин, `health.radioDown` становится true.

В режиме "Опрос" (вкладка **Подключение**) замечается только новая метка аварийного завершения.

## Версии

Прошивку, коммит и версию радиомодуля каждой точки доступа адаптер читает из `/sysinfo`: при подключении, после перезапуска,
когда радиомодуль снова сообщает о себе, и раз в час. Значения находятся в `aps.<schlüssel>.info.*`.

## Уведомление о новой прошивке

С переключателем **Уведомление о новой прошивке (GitHub)** (по умолчанию выключен) адаптер раз в день запрашивает GitHub без
учётных данных о последнем релизе (без черновиков и предварительных версий) репозитория, указанного в точке доступа, и
о списке прошивок меток, всего три запроса. GitHub при этом видит адрес вашего хоста. Результаты находятся
в `aps.<schlüssel>.update.*` и `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**Адаптер никогда не загружает и не устанавливает прошивку.** Обновление вы выполняете сами в веб-интерфейсе точки доступа.