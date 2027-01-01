---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md
title: Экземпляры и точки доступа
hash: 8/mulYuLEQQvgy2LDzrElVZMaupd3/j9ujfFLX56d5w=
---
# Экземпляр и точки доступа

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [Установка](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md) | Следующий: [Теги](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)

## Создайте экземпляр

Если администратор не создал экземпляр после установки, откройте **Instances** в меню слева и нажмите на знак плюс (**Add instance**) у адаптера **openepaperlink**. Затем откройте настройки экземпляра (гаечный ключ или щелчок по имени `openepaperlink.0`).

В настройках экземпляра девять вкладок: **Access points**, **Connection**, **Monitoring**, **Protection limits**, **AI picture**, **Tags**, **Access point settings**, **Ghosts** и **Layouts**. Вкладки Tags, Access point settings, Ghosts и Layouts работают с запущенным экземпляром. Они доступны только тогда, когда экземпляр запущен и точки доступа сохранены.

## Вкладка "Access points"

![Вкладка "Access points" с двумя точками доступа](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/access-points.png)

Каждая строка - это одна точка доступа:

- **Address (host or host:port):** IP-адрес или имя хоста точки доступа, с портом, если он не 80.
- **Key (a-z, 0-9, \_):** короткое имя, например `ap1` или `kitchen`. Оно становится частью идентификаторов объектов (`openepaperlink.0.aps.<key>.*`) и во всём интерфейсе отображается как имя точки доступа. Не меняйте его позже, иначе адаптер создаст точку доступа заново под новым ключом.

**Search access points** отправляет UDP-поиск в локальную сеть и вносит найденные точки доступа в таблицу. Кнопка работает только при запущенном экземпляре. Затем нажмите **Save**. Знаком плюс вы добавляете строку вручную, а стрелки меняют порядок.

После сохранения экземпляр перезапускается, подключается к каждой точке доступа и создаёт объекты `aps.<key>.*` и `tags.<MAC>.*` (см. [States](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). Теги появляются на вкладке [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md).

## Вкладка "Connection"

| Поле                                                                            | По умолчанию              | Значение                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Тип подключения                                                                 | WebSocket (рекомендуется) | WebSocket сообщает обо всех изменениях сразу. "Polling" запрашивает точку доступа с заданным интервалом, что нужно для сетей, в которых WebSocket не работает.                                                                                                                                                                 |
| Интервал опроса (с)                                                             | 60                        | Только для "Polling".                                                                                                                                                                                                                                                                                                          |
| Тег считается офлайн после пропущенной отметки (мин)                            | 10                        | Столько времени после ожидаемой отметки тег всё ещё считается доступным (`status.available`).                                                                                                                                                                                                                                  |
| Помечать теги, которые точки доступа больше не знают, как призраки через (дней) | 30                        | См. [Ghosts](#tab-ghosts).                                                                                                                                                                                                                                                                                                     |
| Низкий заряд батареи ниже (В)                                                   | 2.4                       | Предел для `status.lowBat`.                                                                                                                                                                                                                                                                                                    |
| Сохранять тексты шаблонов библиотеки на английском языке                        | выключенный               | Выкл.: тексты шаблонов библиотеки и неизменённых копий находятся на системном языке. Вкл.: они на английском; уже изменённые тексты сохраняются и возвращаются при перезапуске экземпляра. См. [Язык текстов шаблонов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#language-of-the-template-texts). |

## Вкладка "Access point settings"

![Вкладка "Access point settings" с двумя точками доступа](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ap-settings.png)

Каждая карточка показывает одну точку доступа с её состоянием (online, offline, "Radio module not online"), ключом и адресом, прошивкой, каналом и количеством записей в её базе данных. Щелчок по карточке открывает настройки точки доступа. Они совпадают с настройками в веб-интерфейсе точки доступа:

- Имя, яркость светодиода, яркость TFT-дисплея, язык содержимого, часовой пояс (POSIX-часовой пояс), отображение метки времени.
- **Максимальное время сна между проверками** и **Меньшее ожидание во время настройки**: они определяют, как часто метки просыпаются. Короткие интервалы позволяют быстрее видеть изменения, но быстрее разряжают батареи. Если настройка не даёт меткам засыпать, адаптер выводит предупреждение в журнал и устанавливает `aps.<key>.info.sleepWarning`. Рекомендуется: меньшее ожидание во время настройки - выключено, максимальное время сна между проверками - 10 мин.
- **No updates between** (два часа, одинаковый час = выключено): период тишины точки доступа. В это время точка доступа ничего не потребляет. Адаптер отправляет накопившиеся автоматические обновления после него.
- **Preview images**, **Nightly reboot**, **Lock tag list**.
- **Radio:** Channel, Sub-GHz channel, Bluetooth, мощность передатчика Wi-Fi и обнаружение точек доступа (multicast или broadcast). Каждое изменение здесь требует подтверждения перед сохранением. Смена канала заставляет все теги искать точку доступа заново. Каналы США в Европе не допускаются.
- **Reboot** перезапускает точку доступа (с вопросом для подтверждения). Теги сохраняют своё содержимое.
- **Read again** заново считывает настройки из точки доступа. Это также заставляет точку доступа искать другие точки доступа в сети.
- **Шрифты и место:** показывает шрифты всех точек доступа (AP) рядом друг с другом, см. [Шрифты и место](#fonts-and-space).

Настройки также доступны как состояния в `aps.<key>.settings.*`. Адаптер записывает в точку доступа то, что там доступно для записи, и считывает значения обратно.

### Шрифты и место

![Таблица «Шрифты и место» с двумя точками доступа](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ap-fonts.png)

Передача JSON требует наличия шрифтов на AP (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#fonts)). Все AP должны иметь одинаковые
шрифты, поскольку каждый AP может отрисовать метку. Таблица находится в настройках каждого AP и всегда показывает все AP:

- В заголовке указан свободный объем памяти каждого AP. Каждая строка - это шрифт с его происхождением (поставляется с адаптером, создан адаптером, другое происхождение) и размером.
- Для каждого AP указано **На AP**, **Не на AP** или **Другой размер**. Сравниваются имя и размер.
- **Используется макетами** показывает сохраненные макеты, которые используют этот шрифт.
- **Загрузить сейчас** передает шрифт на каждый AP, где его нет (после вопроса для подтверждения, с проверкой свободного места). Если на AP есть другой файл с тем же именем, кнопка называется **Проверить и заменить**: она заменяет более раннюю версию адаптера после вопроса для подтверждения, любой другой файл остается без изменений.

**Выровнять шрифты** показывает все шрифты адаптера, которых не хватает хотя бы на одном AP, с размером, целевыми AP и свободным местом после передачи. Шрифты, которые уже есть на одном AP или которые нужны макету, отмечены галочками; вы можете изменить отметки. Передачу запускает только кнопка **Загрузить сейчас**. Затем каждый шрифт показывает свой результат. Выравнивание заменяет только более ранние версии адаптера, другие файлы остаются без изменений. Адаптер не загружает шрифты стороннего происхождения: передайте их через веб-интерфейс AP. Для выравнивания все AP должны быть онлайн.

## Вкладка "Ghosts"

"Ghosts" - это теги, которые существуют только в одном месте:

- **Объекты ioBroker без записи в точке доступа:** ни одна точка доступа больше не знает тег (батарея разряжена, тег снят, спарен с другой точкой доступа), но объекты `tags.<MAC>.*` всё ещё есть. Если тег не отправлял данных в течение заданного количества дней (вкладка **Connection**), он попадает в этот список.
- **Устаревшие записи в точках доступа:** точка доступа всё ещё хранит тег в своей базе данных, но тег не отправлял данных ни на одну точку доступа в течение этого количества дней.

**Remove** удаляет выбранные записи: объекты в ioBroker и, на точках доступа, командой удаления (точка доступа передаёт удаление всем остальным точкам доступа). Состояния с настройками других адаптеров (`common.custom`, например запись с History или InfluxDB) остаются. Диалог перечисляет их, и только флажок **Delete them as well; their settings are lost** удаляет их тоже. Если удалённый тег снова отправит данные, адаптер создаст его заново.

## Защита отправки

Для переезда или пробного запуска на вкладке **Protection limits** есть переключатель **Send guard: write only to tags in the allowlist**. Пока он включён, содержимое, настройки тегов и команды отправляются только тегам из состояния `openepaperlink.0.settings.sendAllowlist` (JSON-список MAC-адресов, пустой = никаких). Настройки точек доступа, перезапуски точек доступа и загрузки шрифтов блокируются. При запуске адаптер записывает в журнал предупреждение со списком разрешённых тегов.

## Несколько точек доступа

Тег всегда связан с одной точкой доступа (**связанная AP**). Точка доступа, которую вы выбираете, отрисовывает его (**отрисовывающая AP**). Если они различаются, отрисовывающая AP передаёт изображение связанной AP. Это работает в большинстве случаев, но может зависнуть (см. [Теги](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#drawing-ap)).