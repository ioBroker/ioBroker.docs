---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/04-tags.md
title: Теги
hash: 0wnYzPPNZloeru3hGNcqwRjSFj7dTRYkK6REtqceAMU=
---
# Теги

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Экземпляр и точки доступа](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md) | Далее:
[Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)

## Вкладка «Tags»

![Вкладка «Tags» с карточками меток](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tags.png)

Каждая карточка соответствует одной метке. Вверху находится предпросмотр, под ним alias, комната, MAC и:

- **Battery** в процентах и вольтах, **Last seen**, **Linked AP** (с этой точкой доступа метка обменивается данными) и **Drawing AP** (эта точка доступа
  выводит содержимое), **Sends today** с дневным лимитом.
- Метки: **Shown** (на метке отображается последнее отправленное содержимое), **Waiting** (адаптер удерживает новое содержимое и отправляет его позже, либо точка доступа всё ещё хранит задания для метки, тогда указывается
  количество), **Error** (см. `content.lastError`), **AP content** (метка показывает тип содержимого точки доступа, а не макет адаптера),
  **Offline**, **Daily limit reached**, **Radio path changed** (см. [Drawing AP](#drawing-ap)), **Layout missing** (назначенный макет больше не существует),
  **Ghost** (см. [Ghosts](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#tab-ghosts)).

Предпросмотр - это изображение точки доступа. Если оно отсутствует, на карточке показывается предпросмотр адаптера с меткой **Adapter
preview**, но только пока на метке отображается макет адаптера. Причина отсутствия предпросмотра точки доступа
указана на карточке («AP preview not readable») и в состоянии `preview.apError`.

Над карточками можно фильтровать по тексту (**Alias, MAC or room**), **Room**, **Access point** и **State**, а порядок выбирается в поле **Sort order**. **Reload** заново читает список.

Комната берётся из категорий ioBroker: если вы назначили устройство `openepaperlink.0.tags.<MAC>` (или состояние внутри него) комнате, эта комната отображается на карточке.

## Диалог метки

Щелчок по карточке открывает диалог метки.

![Диалог метки с макетом и триггером](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tag-dialog.png)

Вверху указаны MAC, тип и размер, ниже них:

- **Alias:** имя метки. Оно записывается в точку доступа и также видно там.
- **Drawing AP:** какая точка доступа выводит содержимое. Изменение требует подтверждения.
- **Content type:** первый пункт **Layout from ioBroker** показывает макет адаптера. Ниже находятся типы содержимого точки доступа (**Content of the AP**, например часы, погода или изображение по URL). Тогда точка доступа выводит содержимое сама, а адаптер ничего не отправляет.

### Назначение макета

1. **Content type:** «Layout from ioBroker».
2. **Layout:** сохранённый макет (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md)).
3. **Parameters:** если у макета есть параметры (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#parameters-and-templates)), их поля находятся здесь. Параметр-состояние получает ID состояния (с кнопкой выбора), текстовый или числовой параметр получает значение. Пустые поля принимают значение по умолчанию из макета. Переключатель **JSON** показывает все параметры в виде JSON-объекта.
4. Выберите **Trigger** (следующий раздел).
5. **Save assignment.**
6. **Send probe** сразу отправляет сохранённое назначение, если содержимое изменилось, и показывает передаваемые данные (JSON или изображение), размер и оценку времени отрисовки. Затем диалог отслеживает метку, пока та не отобразит содержимое (не более 10 минут). Если ничего не изменилось, проба ничего не отправляет. Состояние `cmd.send` отправляет даже без изменений.

Каждая новая метка начинает с содержимого точки доступа и триггера «Only by command». Поэтому ничего не отправляется, пока вы не назначите макет и затем не сработает триггер (изменение, интервал) или вы не нажмёте **Send probe**.

### Триггеры

| Курок               | Когда происходит отправка                                                                                                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **On change**       | Когда меняется состояние макета. С **Triggering states** (по одному ID в строке) запускают отправку только эти состояния. **Collection pause (s)** (по умолчанию 10 с) ждёт дальнейших изменений перед отрисовкой. |
| **In an interval**  | **Schedule** «Every n minutes» с **Interval (min)**, либо «Cron expression» (`minute hour day month weekday`, например `*/15 6-22 * * *`). Отправка происходит только если результат изменился.                    |
| **Only by command** | Только через **Send probe**, редактор, состояние `cmd.send` или скрипт.                                                                                                                                            |

Если макет содержит диаграмму, адаптер также перерисовывает её для «On change» и «In an interval» с частотой её временных интервалов (но не чаще минимального интервала). Отправка происходит только если изображение изменилось.

Для «On change» и «In an interval» также доступны:

- **Minimum interval (min):** пусто = значение экземпляра (вкладка **Protection limits**). Действуют только большие значения.
- **At most per day:** собственный дневной лимит этой метки. Действуют только значения меньше значения экземпляра.
- **Quiet time (no automatic sends, caught up afterwards):** с HH:MM до HH:MM.
- **Time alone triggers:** без этого флажка адаптер не отправляет данные, если изменилось только время или дата в макете (экономия батареи). С флажком такое изменение тоже учитывается.

### Настройки метки и команды

Под назначением находятся настройки метки в точке доступа: **Rotation**, **Refresh mode** (Default, Always full refresh, Fast without red, Fast) и **Invert**. **Save tag settings** записывает их в точку доступа.

**Commands** доходят до метки при её следующей отметке: **Redraw**, **Clear queue**, **Deep sleep** и **Reset settings** (с контрольным вопросом подтверждения). **Reboot** и **Scan channel** доступны, только если метка привязана к одной из указанных точек доступа. **Flash LED**, **Flash LED long** и **LED off** доступны только для меток со светодиодом. **Delete** удаляет метку со всех точек доступа и из ioBroker. Она снова появится, как только сообщит о себе. Состояния с настройками других адаптеров (`common.custom`) сохраняются, если только вы не установили флажок **Delete them as well; their settings are lost**.

## Защита батареи

Каждая передача расходует батарею. Поэтому для автоматических отправок (триггеры «On change» и «In an interval») действует следующее:

- Одно и то же изображение не отправляется дважды: при одинаковом содержимом отправки нет.
- **Collection pause:** несколько изменений за короткое время объединяются в одну отправку.
- **Минимальный интервал:** не более одной отправки за интервал. По умолчанию 0 = самое длинное время сна, заданное на точке доступа (AP). Более короткий интервал не помогает: тег запрашивает данные не чаще одного раза за цикл связи.
- **Время тишины** для каждого тега и время «No updates between» на AP: отправки не выполняются, данные передаются позже в наверстанном виде.
- **Дневной лимит:** не более 48 отправок на один тег в день (настройка экземпляра). Учитывается каждая отправка, включая probe, editor и command. По достижении лимита автоматические отправки останавливаются до полуночи, и `cmd.send` после этого отправляет только новое содержимое.

Для всех отправок: пока передача открыта, адаптер ничего не отправляет. Он сохраняет самый свежий результат и отправляет его после завершения передачи.

## Вкладка «Protection limits»

![Вкладка "Protection limits"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/limits.png)

| Поле                                                                                                     | По умолчанию | Значение                                                                                                                                  |
| -------------------------------------------------------------------------------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Минимальный интервал между автоматическими отправками (мин, 0 = самое длинное время сна, заданное на AP) | 0            | см. выше                                                                                                                                  |
| Отправки на тег в сутки                                                                                  | 48           | Дневной лимит                                                                                                                             |
| Макет в виде JSON, не более (байт)                                                                       | 32768        | При превышении макет отправляется как изображение.                                                                                        |
| Макет в виде JSON, не более (элементов)                                                                  | 1200         | При превышении макет отправляется как изображение.                                                                                        |
| Расчетное время отрисовки на AP, не более (с)                                                            | 4.8          | При превышении макет отправляется как изображение.                                                                                        |
| Рисовать шрифт TrueType мельче этого размера в адаптере и отправлять как изображение (пикс., 0 = выкл.)  | 14           | Мелкий текст TrueType выглядит четче в виде изображения. Для прошивки 2.95 и новее измеренные размеры применяются к поставляемым шрифтам. |
| Повторно запускать передачи, зависшие на рисующей AP                                                     | на           | см. [Drawing AP](#drawing-ap)                                                                                                             |
| Защита отправки                                                                                          | выключенный  | см. [Send guard](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard)                          |

В таблице названия полей сокращены. Изображение получено в тестовой среде с другими ограничениями JSON.

## Рисующая AP (Drawing AP)

Если тег привязан к другой AP, отличной от той, что его рисует, рисующая AP должна уведомить привязанную AP. Если это сообщение теряется, передача зависает.

- **Рекомендация:** при назначении макета диалог предлагает переключатель «With the next send, ... draws the tag». Включите его и нажмите **Save assignment**: начиная со следующей отправки рисует привязанная AP, и никакие сообщения между AP не нужны.
- **Путь радиосигнала изменился:** если тег переключился на другую AP, карточка показывает эту метку, а диалог предлагает **Switch drawing AP to ...**.
- **Зависшие передачи:** адаптер обнаруживает зависшую передачу после следующего отчета тега и запускает ее повторно, не более одного раза на отчет и не более трех раз на тег в сутки (вкладка **Protection limits**, можно отключить). Для изображений, которые AP создает сама, это не выполняется.

## Отслеживание содержимого тега

Состояния под `tags.<MAC>.content.*` показывают, что происходит с содержимым (см. [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)):
`content.state` (`waiting`, `sent`, `shown`, `error`), `content.path` (JSON или изображение), `content.lastSent`,
`content.expectedAt`, `content.lastShown`, `content.lastError` и `content.warning` (состояние без объекта или без значения, макет отсутствует). Значение сообщений описано в [Troubleshooting](/#/docs/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md).