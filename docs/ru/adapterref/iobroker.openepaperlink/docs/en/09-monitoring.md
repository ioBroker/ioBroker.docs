---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md
title: Мониторинг
hash: YVsIsCJJnn3iqjh0t46ReDwsGrLUP27wqjwMdOxcBKY=
---
# Мониторинг

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Состояния](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md) | Далее:
[Интерфейс скриптов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)

Адаптер отслеживает точки доступа и метки. Он выдает предупреждения в журнале и в уведомлениях ioBroker, когда

- точка доступа аварийно завершает работу,
- её радиомодуль остается offline,
- ни одна метка больше не отмечается на точке доступа, или
- одна метка продолжает молчать.

Ничего настраивать не нужно. Переключатели находятся на вкладке **Monitoring** (Мониторинг) в настройках экземпляра.

![Вкладка "Monitoring" (Мониторинг)](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/monitoring.png)

| Поле                                                                                                                                  | По умолчанию | Значение                                        |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ----------------------------------------------- |
| Предупреждать, когда ни одна метка не отмечается на точке доступа (минуты после ожидаемой отметки, 0 = автоматически, -1 = выключено) | 0            | Запас времени после ожидаемой отметки, см. ниже |
| Подсказка о новой прошивке (GitHub)                                                                                                   | выключенный  | раз в сутки проверять наличие новой прошивки    |

## Уведомления

Эти события попадают в систему уведомлений ioBroker (колокольчик в админке), по одному сообщению на событие:

| Категория                                           | Когда                                                                                             |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Ни одна метка не отмечается (`apNoCheckin`)         | Все отслеживаемые метки точки доступа просрочены.                                                 |
| Точка доступа аварийно завершила работу (`apCrash`) | Точка доступа перезапустилась после аварийного завершения работы.                                 |
| Радио не в сети (`apRadioDown`)                     | Радиомодуль точки доступа находится offline более 10 минут.                                       |
| Метка не отмечается (`tagNoCheckin`)                | Метка молчит, в то время как другие метки на той же точке доступа передают данные.                |
| Изображение ИИ требует внимания (`aiImage`)         | См. [Изображение ИИ](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md#errors). |

Адаптер `notification-manager` может пересылать их, например, в Telegram (область действия `openepaperlink`). Обратите внимание: `notification-manager` удаляет сообщение из админки после пересылки, а `telegram` доставляет его только пользователям, у которых включены системные сообщения. В противном случае оно теряется без какой-либо ошибки.

## Ни одна метка не отмечается на точке доступа

Метка считается просроченной на точке доступа, когда её часы опережают ожидаемую отметку плюс запас времени. Автоматически запас времени равен самому длинному интервалу сна точки доступа + 5 мин, но не менее 10 мин. Ожидаемая отметка - это та, которую точка доступа указала в последнем отчете.

Если все отслеживаемые метки просрочены, `aps.<key>.health.noCheckin` становится равным true, и выдается предупреждение. Вернуть значение обратно может только более новый отчет. Отслеживаются метки, которые передавали данные на этой точке доступа за последние 24 ч, а также метки, которые с момента последнего отчета на этой точке доступа нигде не передавали данные. Метки, перешедшие на другую точку доступа, учитываются здесь в течение 24 ч по своему последнему отчету. Так обнаруживается отказавший радиомодуль.

## Одна молчащая метка

Если метка не передает данные через 60 мин после ожидаемой отметки (или после своего обычного интервала, если он больше, но не более 24 ч), в то время как другие метки её точки доступа продолжают передавать данные, `tags.<MAC>.status.noCheckin` становится равным true, и выдается предупреждение - один раз для каждой метки до следующего отчета. Типичные причины: разряженная батарея, метка вне зоны действия, метка привязана к другой точке доступа.

Значение -1 в поле "Предупреждать, когда ни одна метка не отмечается на точке доступа" отключает оба предупреждения (о точке доступа и об одной метке). Значение в минутах заменяет только автоматический запас времени для предупреждения о точке доступа. Предупреждение об одной метке остается на уровне 60 мин.

## Перезапуски и аварийные завершения работы

Адаптер определяет перезапуск по времени запуска точки доступа, в том числе после кратковременной потери связи и перезапуска самого адаптера. `/sysinfo` и журнал точки доступа указывают причину (читается не более двух раз в час).

- **Аварийное завершение работы** (panic, watchdog, brownout) устанавливает `health.crashed`, `lastCrash`, `lastCrashText` и `crashCount`, с выдачей предупреждения и уведомления.
- Ночные перезапуски, перезапуски по запросу и обновления отображаются только в журнале.
- Аварийные завершения работы, произошедшие до того, как адаптер узнал о точке доступа, не сообщаются.
- Если **радиомодуль** находится offline более 10 минут, `health.radioDown` становится равным true.

В режиме "Polling" (Опрос) (вкладка **Connection**, Подключение) замечается только новая отметка аварийного завершения работы.

## Версии

Адаптер считывает версию прошивки, коммит и версию радиомодуля каждой точки доступа из `/sysinfo`: при подключении, после перезапуска, когда радиомодуль снова переходит в онлайн, и раз в час. Значения находятся в `aps.<key>.info.*`.

## Подсказка о новой прошивке

С переключателем **Подсказка о новой прошивке (GitHub)** (по умолчанию выключен) адаптер раз в сутки запрашивает у GitHub без учетных данных самый новый релиз (без черновиков и предрелизов) репозитория, указанного в точке доступа, а также список прошивок меток - всего три запроса. GitHub видит адрес вашего хоста. Результаты находятся в `aps.<key>.update.*` и `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**Адаптер никогда не загружает и не устанавливает прошивку.** Обновление вы выполняете самостоятельно в веб-интерфейсе точки доступа.