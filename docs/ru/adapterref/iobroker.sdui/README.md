---
chapters: {"pages":{"en/adapterref/iobroker.sdui/README.md":{"title":{"en":"ioBroker.sdui"},"content":"en/adapterref/iobroker.sdui/README.md"},"en/adapterref/iobroker.sdui/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sdui/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sdui/README.md
title: ioBroker.sdui
hash: Wbjmozd14RlInsWnlh0OPYl4270iRVkzGf3TgIy4OeU=
---
# ioBroker.sdui

Неофициальный адаптер от сообщества для школьных расписаний и новостей SDUI в ioBroker, включая два виджета для VIS 2.

**Официальный сайт SDUI:** <https://sdui.de/>

**Лицензия:** MIT

> Это независимый проект сообщества. Он не связан с SDUI и не одобрен компанией.

## Функции

### Расписание

- Получение данных школьного расписания из SDUI.
- Отображение еженедельного расписания с понедельника по пятницу.
- Показ предметов, преподавателей, кабинетов и времени уроков.
- Выделение замен и отмененных уроков.
- Настройка цветов предметов и внешнего вида расписания.
- Переключение между доступными неделями расписания.
- Получение информации о будущих каникулах, если она предоставляется SDUI.
- Предоставление данных расписания в виде состояний ioBroker, HTML и JSON.

### Школьные новости

- Получение доступных школьных новостей SDUI.
- Отображение сообщений в диалоговом окне VIS 2.
- Показ индикатора новостей и количества непрочитанных сообщений.
- Отметка отдельных сообщений как прочитанных.
- Отметка всех сообщений как прочитанных.

Действия со статусом прочтения новостей взаимодействуют с SDUI. Получение расписания выполняется только для чтения.

## Виджеты VIS 2

Адаптер включает набор виджетов с названием **SDUI Widgets**.

Доступны два виджета:

1. **Расписание (в стиле inventwo)**
   - Отображение еженедельного расписания
   - Настраиваемый внешний вид

2. **Логотип SDUI с диалогом новостей**
   - Логотип SDUI
   - Индикатор непрочитанных новостей
   - Диалог новостей
   - Элементы управления статусом прочтения

Оба виджета содержат изображения предпросмотра в редакторе VIS 2.

Старые наборы виджетов сохранены для совместимости с существующими проектами VIS 2.

## Требования

- Работающая установка ioBroker
- Поддерживаемая версия Node.js
- VIS 2 для входящих в комплект виджетов
- Учетная запись SDUI с доступом к школьным данным
- Сетевое подключение к сервису SDUI

Доступные данные и действия зависят от прав учетной записи SDUI и настроек школы.

## Установка

Адаптер опубликован на npm как `iobroker.sdui`.

Установка через список адаптеров ioBroker будет доступна после того, как адаптер будет добавлен в официальный репозиторий ioBroker.

До этого адаптер предназначен для опытных пользователей, тестирующих релиз сообщества.

Создайте резервную копию установки ioBroker перед обновлением адаптера.

## Конфигурация

Откройте настройки адаптера SDUI в ioBroker Admin.

Конфигурация включает:

- **identifier**: логин SDUI
- **password**: пароль SDUI
- **schoolSearch**: поле поиска школы
- **slink**: выбор школы
- **userId**: выбор пользователя
- **intervalMinutes**: интервал опроса
- **daysPast**: диапазон прошлых дней расписания
- **daysFuture**: диапазон будущих дней расписания

Для некоторых настроек может потребоваться активный вход в SDUI или выбор школы, прежде чем станут доступны значения.

После сохранения конфигурации проверьте, что адаптер успешно подключается и создает состояния расписания и новостей.

Никогда не публикуйте учетные данные, токены аутентификации или персональные данные учеников.

## Точки данных ioBroker

Примеры для первого экземпляра адаптера:

### Расписание

- `sdui.0.timetable.weekGrid.html`
- `sdui.0.timetable.weekGrid.json`
- `sdui.0.timetable.weekGrid.navigationHtml`

Дополнительные данные расписания, замен и каникул могут быть доступны в зависимости от ответа SDUI.

### Новости и элементы управления

- `sdui.0.news.items`
- `sdui.0.news.count`
- `sdui.0.news.unread`
- `sdui.0.news.markRead`
- `sdui.0.news.markAllRead`
- `sdui.0.control.refresh`

Используйте управляющие состояния только для их задокументированных действий.

## Поля JSON расписания

Упрощённые состояния JSON для расписания, замен и отмен используют следующие имена полей. Исходные состояния JSON имеют другую структуру:

| Поле     | Значение      |
| -------- | ------------- |
| `datum`  | Дата урока    |
| `stunde` | Период урока  |
| `beginn` | Время начала  |
| `ende`   | Конец времени |
| `fach`   | Предмет       |
| `lehrer` | Преподаватель |
| `raum`   | Комната       |
| `status` | Статус урока  |

Эти немецкие имена полей сохранены для обратной совместимости с существующими представлениями VIS, скриптами Blockly и автоматизациями на JavaScript.

## Конфиденциальность и безопасность

Этот адаптер подключается к SDUI с использованием настроенной учетной записи.

- Храните свои учетные данные SDUI в тайне.
- Не публикуйте резервные копии ioBroker и конфигурацию экземпляров.
- Не делитесь скриншотами, содержащими информацию об учениках.
- Перед публичным отображением школьных данных проверьте правила вашей школы и применимые требования к конфиденциальности.
- Действия со статусом прочтения новостей могут изменить статус прочтения, связанный с вашей учетной записью SDUI.

Этот публичный репозиторий исходного кода не содержит реальных данных учеников или учетных данных.

## Разработка

Инструкции для разработчиков доступны в [DEVELOPMENT.md](/#/docs/adapterref/iobroker.sdui/DEVELOPMENT.md).

## Changelog

### 0.6.31

- Removed temporary login and JWT diagnostics.
- Removed internal historical holiday diagnostics.
- Improved README formatting and development documentation.

### 0.6.30

- Added missing ioBroker release notes for version 0.6.29.
- Updated multilingual release notes for all supported languages.

### 0.6.29

- Updated configuration keys and state names to English.
- Preserved compatibility with existing subject color settings.
- Protected lesson states with custom configurations from automatic deletion.
- Updated existing object names without changing custom settings.
- Improved documentation, translations, and log messages.
- Added regression tests for object name updates.
- Improved automated validation and release preparation.

### 0.6.28

- Added the official ioBroker release script for automated future releases.

- Completed release note translations for all supported languages.

### 0.6.27

- Added missing release notes for version 0.6.26.

### 0.6.26

- Renamed adapter display title to "Sdui" in all supported languages.

### 0.6.25

- Updated Node.js and ioBroker compatibility requirements.
- Added admin translations for eleven languages.
- Improved responsive admin configuration.
- Updated repository metadata, documentation and CI workflow.

### 0.6.24

- Combined SDUI timetable and school news widgets for VIS 2.
- Added preview images for both widgets.
- Retained legacy widget compatibility.

## License

Copyright (c) 2026 helfi9999 helfi9999@gmail.com

MIT License. See [LICENSE](https://github.com/helfi9999/ioBroker.sdui/blob/main/LICENSE).