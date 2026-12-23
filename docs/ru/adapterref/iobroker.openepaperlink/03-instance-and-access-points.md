---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md
title: Экземпляр и точки доступа
hash: o/JQH6f9mTUrX1xiiAGym9gNJX2JhQVTDOL3dRTsTNs=
---
# Экземпляр и точки доступа

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [Установка](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md) | Далее: [Метки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)

## Создание экземпляра

Если администратор не создал экземпляр после установки, откройте в левом меню **Экземпляры** и нажмите у адаптера
**openepaperlink** знак плюс (**Добавить экземпляр**). Затем откройте настройки экземпляра
(гаечный ключ или щелчок по имени `openepaperlink.0`).

Настройки экземпляра содержат девять вкладок: **Access Points**, **Соединение**, **Мониторинг**, **Защитные границы**,
**KI-Bild**, **Метки**, **Настройки AP**, **Призраки** и **Макеты**. Вкладки «Метки», «Настройки AP»,
«Призраки» и «Макеты» работают с запущенным экземпляром; они начинают действовать только тогда, когда экземпляр запущен и точки доступа сохранены.

## Вкладка "Access Points"

![Вкладка "Access Points" с двумя точками доступа](../../../de/docs/images/de/access-points.png)

Каждая строка — это одна точка доступа:

- **Адрес (хост или хост:порт):** IP-адрес или имя хоста точки доступа, с портом, если он не 80.
- **Ключ (a-z, 0-9, \_):** короткое имя, например `ap1` или `kueche`. Оно становится частью ID объектов
  (`openepaperlink.0.aps.<schlüssel>.*`) и отображается во всем интерфейсе как имя точки доступа. Позже его не меняйте, иначе адаптер создаст точку доступа заново под новым ключом.

**Поиск точек доступа** отправляет UDP-запрос в локальную сеть и вносит найденные точки доступа в таблицу.
Кнопка работает только при запущенном экземпляре. Затем нажмите **Сохранить**. Знаком плюс добавьте строку вручную, стрелки меняют порядок.

После сохранения экземпляр перезапускается, подключается к каждой точке доступа и создает объекты
`aps.<schlüssel>.*` и `tags.<MAC>.*` (см. [Точки данных](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). Метки появятся на вкладке
[Метки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md).

## Вкладка "Соединение"

| Поле                                                                                         | Значение по умолчанию     | Значение                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Тип соединения                                                                               | WebSocket (рекомендуется) | WebSocket сообщает о каждом изменении сразу. "Опрос" опрашивает точку доступа с заданным интервалом, для сетей, в которых WebSocket не проходит.                                                                                                                                                       |
| Интервал опроса (с)                                                                          | 60                        | Только для "Опроса".                                                                                                                                                                                                                                                                                   |
| Метка offline после просроченной регистрации (мин)                                           | 10                        | Столько времени после ожидаемой регистрации метка еще считается доступной (`status.available`).                                                                                                                                                                                                        |
| Метки, которые больше не известны ни одной точке доступа, через (дней) помечать как призраки | 30                        | См. [Призраки](#reiter-geister).                                                                                                                                                                                                                                                                       |
| Батарея слабая ниже (В)                                                                      | 2,4                       | Граница для `status.lowBat`.                                                                                                                                                                                                                                                                           |
| Оставлять тексты шаблонов на английском                                                      | выкл.                     | Выкл.: шаблоны библиотеки и неизменённые копии содержат тексты на языке системы. Вкл.: тексты на английском, а уже переведённые тексты при перезапуске экземпляра сбрасываются. См. [Язык текстов шаблонов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#sprache-der-vorlagentexte). |

## Вкладка "Настройки AP"

![Вкладка "Настройки AP" с двумя точками доступа](../../../de/docs/images/de/ap-settings.png)

Каждая карточка показывает точку доступа с состоянием (online, offline, "радиомодуль не в сети"), ключом и адресом, прошивкой,
каналом и количеством записей в ее базе данных. Щелчок по карточке открывает настройки точки доступа. Они
те же, что и в веб-интерфейсе точки доступа:

- Имя, яркость светодиода, яркость TFT, язык содержимого, часовой пояс (POSIX-часовой пояс), показывать метку времени.
- **Максимальное время сна между регистрациями** и **Сокращенное время ожидания во время настройки**: определяют, как часто
  метки просыпаются. Короткие интервалы делают изменения заметнее и разряжают батареи. Если настройка не дает
  меткам заснуть, адаптер выводит предупреждение в журнал и устанавливает `aps.<schlüssel>.info.sleepWarning`. Рекомендуется: сокращенное время ожидания
  выключено, максимальное время сна 10 мин.
- **Без обновлений с** (два часа, одинаковое время = выключено): период покоя точки доступа. В это время точка доступа
  ничего не рисует; адаптер догружает автоматические передачи после него.
- **Превью изображений**, **Ночная перезагрузка**, **Блокировка списка меток**.
- **Радио:** канал, канал Sub-GHz, Bluetooth, мощность передачи WLAN и обнаружение точек доступа (multicast или broadcast). Каждое
  изменение здесь требует подтверждения перед сохранением; смена канала заставляет все метки искать точку доступа заново. Каналы США в Европе не разрешены.
- **Перезапуск** перезапускает точку доступа (с подтверждением). Метки сохраняют свое содержимое.
- **Перечитать** заново считывает настройки с точки доступа. При этом точка доступа также ищет другие точки доступа в сети.
- **Шрифты и место:** показывает свободную память точки доступа и какие поставляемые шрифты отсутствуют. С помощью
  **Загрузить** адаптер помещает их на все точки доступа (после подтверждения, с проверкой места). Шрифты нужны для пути через JSON
  (см. [Редактор макетов](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#schriften)).

При нескольких точках доступа действует правило: у всех точек доступа должны быть одинаковые шрифты, потому что каждая точка доступа может нарисовать метку.

Настройки также доступны как точки данных в `aps.<schlüssel>.settings.*`. Что там доступно для записи, адаптер передает точке доступа и считывает обратно.

## Вкладка "Призраки"

"Призраки" — это метки, которые существуют только в одном месте:

- **Объекты ioBroker без записи на точке доступа:** Ни одна точка доступа больше не знает метку (батарея разряжена, снята, привязана к другой точке доступа), но объекты `tags.<MAC>.*` еще есть. Если метка не отзывалась дольше заданного числа
  дней (вкладка **Соединение**), она появляется здесь.
- **Устаревшие записи на точках доступа:** Точка доступа еще хранит метку в своей базе данных, но за это число дней метка ни разу не сообщилась ни с одной точки доступа.

**Удалить** удаляет выбранные записи: в ioBroker — объекты, на точках доступа — командой удаления (точка доступа передает удаление всем точкам доступа). Точки данных с настройками других адаптеров (`common.custom`, например запись с
History или InfluxDB) остаются; диалог их назовет, и только флажок **Удалить также их, их настройки
будут потеряны** удалит и их. Если удаленная метка снова выйдет на связь, адаптер создаст ее заново.

## Блокировка отправки

Для переезда или пробного запуска в вкладке **Защитные границы** есть переключатель **Блокировка отправки: писать только на метки из списка разрешённых**. Пока он включён, содержимое, настройки меток и команды отправляются только на метки, перечисленные в состоянии `openepaperlink.0.settings.sendAllowlist` (JSON-список MAC-адресов, пустой = ни одной).
Настройки точек доступа, перезапуски точек доступа и загрузка шрифтов заблокированы. При запуске адаптер записывает в журнал предупреждение со списком разрешённых меток.

## Несколько точек доступа

Метка всегда работает через одну точку доступа (**подключающая точка доступа**). Рисовать метку может та точка доступа, которую вы выбираете (**рисующая точка доступа**). Если это разные точки, рисующая точка передаёт изображение подключающей. Обычно это работает, но иногда может зависнуть (см. [Метки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#zeichnender-ap)).