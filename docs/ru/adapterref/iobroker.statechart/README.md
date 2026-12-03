---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.statechart.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.statechart.svg
BADGE-Number of Installations: https://iobroker.live/badges/statechart-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/statechart-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.statechart.png?downloads=true
BADGE-Test and Release: https://github.com/IggePop/ioBroker.statechart/workflows/Test%20and%20Release/badge.svg
chapters: {"pages":{"de/adapterref/iobroker.statechart/README.md":{"title":{"de":"ioBroker.statechart"},"content":"de/adapterref/iobroker.statechart/README.md"},"de/adapterref/iobroker.statechart/reference.md":{"title":{"de":"ioBroker.statechart: Referenz"},"content":"de/adapterref/iobroker.statechart/reference.md"},"de/adapterref/iobroker.statechart/development.md":{"title":{"de":"ioBroker.statechart: Entwicklung"},"content":"de/adapterref/iobroker.statechart/development.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.statechart/README.md
title: ioBroker.statechart
hash: 21wj28ldliCH9UUID/Xajkhy0FUtHPqDOprzHnuUZjU=
---
![логотип](../../../de/admin/statechart.png)

# ioBroker.statechart

[English](https://github.com/IggePop/ioBroker.statechart/blob/main/README.md) | **Русский**

## Адаптер конечных автоматов для ioBroker

Опишите свои автоматизации как **конечные автоматы** (statecharts) в графическом редакторе,
похожем на редакторы диаграмм из model-based разработки. Состояния, переходы с событиями,
условиями и действиями, таймеры и функциональные блоки рисуются в админке ioBroker, а адаптер
выполняет их.

![Редактор с охранной сигнализацией: вложенные и параллельные состояния, таймеры, функциональный блок, заметка и текущие значения](../../../de/adapterref/screenshot_main.png)

_Охранная сигнализация в качестве примера: задержка на выход и задержка на вход, тревога с сиреной и уведомлением параллельно,
вверху слева текущие значения работающей диаграммы, справа переменные._

### функции

- Графический редактор как отдельный пункт в боковой панели админки
- Состояния с действиями `entry`, `during` и `exit`, вложенные и параллельные состояния (И), History-Junction
- Переходы с подписями в привычном синтаксисе `event[bedingung]{aktion}`
- Временная логика, как в Stateflow: `after(5, sec)`, `before`, `at`, `every`, подсчёт входов, `after(5, min, bedingung)`, `elapsed()`, `duration()`, а также ежедневно в заданное время или по астрособытию: `at("sunset", -30)`
- Функциональные блоки с собственными JavaScript-функциями, которые можно использовать во всех условиях и действиях
- Входы и выходы, связанные с произвольными состояниями ioBroker
- Живой просмотр: активное состояние подсвечивается в редакторе, отображаются текущие значения переменных,
  сработавшие переходы вспыхивают, а журнал показывает, какой переход был выполнен, когда и почему
- Симуляция: запуск диаграммы из редактора без переключения чего-либо, ручная установка входов, перемотка
  времени, точки останова и пошаговое выполнение
- Редактор кода с подсветкой синтаксиса, проверкой ошибок (например, неизвестных переменных) и автодополнением
- Статическая проверка диаграммы: состояния, которые никогда не становятся активными, переходы, которые никогда не срабатывают, неиспользуемые переменные
- Несколько независимых диаграмм в одном экземпляре, которые можно остановить, сбросить и разбудить через состояния (например, из vis)
- Импорт и экспорт диаграмм в виде JSON-файлов, экспорт всей диаграммы как PNG-изображения (например, для форума)
- При сохранении хранятся последние 10 версий каждой диаграммы, их можно восстановить
- Комментарии к состояниям, переходам и функциональным блокам, заметки на рабочей области и цвет для каждого состояния
- Состояния и переходы можно отключить, как закомментированные: они остаются на диаграмме, но не выполняются
- Для каждого входа: пробуждение при каждом обновлении или только при изменении, фильтр по ack, антидребезг
- Вспомогательные функции: getState (любые состояния), setState, setStateDelayed, sendTo, isTimeBetween, isDaytime, astroTime, определение изменений (hasChanged...)
- Выравнивание и распределение выбранных элементов, приведение к одинаковой ширине или высоте, привязка к сетке (можно отключить, сетку можно скрыть), показ всей диаграммы одним щелчком
- Список диаграмм и свойства можно изменять по ширине и сворачивать, чтобы больше места оставалось под диаграмму
- Отмена и повтор (Ctrl+Z, Ctrl+Y), вырезание, копирование, вставка и удаление состояний, функциональных блоков и заметок (Ctrl+X, Ctrl+C, Ctrl+V, Del), в том числе между диаграммами, сохранение по Ctrl+S и предупреждение о несохранённых изменениях
- **Показать код**: JavaScript, сгенерированный из диаграммы, который точно показывает, как адаптер его выполняет

### установка

Адаптер находится в бета-репозитории (latest). Выберите его в админке в разделе **Настройки** → **Репозитории**,
затем установите адаптер **Statechart** на вкладке **Адаптеры** и добавьте экземпляр. До версии 1.0 формат диаграмм может измениться.

Требования: Node.js 22 или новее, js-controller 6.0.11 или новее, Admin 7.6.20 или новее.

### Первые шаги

1. Откройте **Statechart** в боковой панели админки.
2. Слева в списке нажмите **+**, чтобы создать диаграмму. С помощью **Шаблона** вы начнёте с работающего примера
   (Свет с датчиком движения, Отопление с оконным контактом, Охранная сигнализация, Стиральная машина закончила, Рольставни с автоматическим и ручным режимом,
   Кнопка с коротким, долгим и двойным нажатием, Присутствие) или выберете пустую диаграмму.
3. Справа, на вкладке **Переменные**, задайте переменные с помощью **+** рядом с их группой. Переменные сгруппированы по типу,
   каждая является строкой со своим состоянием и текущим значением. Нажатие на неё показывает её настройки:
   - **Вход**: читается из состояния ioBroker, каждое изменение пробуждает диаграмму
   - **Выход**: записывается в состояние ioBroker, когда действие его изменяет
   - **Локальная**: существует только в диаграмме, с начальным значением
4. С помощью **Добавить состояние** создайте состояния. Состояние с точкой и стрелкой является начальным
   (его можно изменить в свойствах состояния).
5. Рисование переходов: протяните от края одного состояния к другому состоянию (или к самому себе). Стрелки
   начинаются и заканчиваются там, где состояния обращены друг к другу, и следуют за ними при перемещении. Чтобы задать конец
   в другом месте, выберите переход и протяните круглый маркер на конце вдоль края (двойной щелчок: снова автоматически). Чтобы перевесить переход на другое состояние, перетащите маркер на это
   состояние: подпись и все остальные свойства сохраняются. Подпись можно переместить, например, если она закрывает другую; перемещённая подпись остаётся соединённой со своей стрелкой тонкой линией.
6. Нажмите (или дважды нажмите) на состояние или переход, чтобы справа редактировать его действия или подпись соответственно.
7. Нажмите **Сохранить**. Новые Chart остановлены: запустите Chart кнопкой ▶ в списке Chart или на панели инструментов. После сохранения адаптер сразу перезапускает работающий Chart.

### Пример: свет с датчиком движения

| Переменная | Искусство | Точка данных                     |
| ---------- | --------- | -------------------------------- |
| `motion`   | Вход      | напр. `hm-rpc.0.ABC123.1.MOTION` |
| `light`    | Выход     | напр. `hue.0.flur.on`            |

| Состояние                  | entry            |
| -------------------------- | ---------------- |
| Выкл (начальное состояние) | `light = false;` |
| Вкл                        | `light = true;`  |

| Переход    | Подпись                  |
| ---------- | ------------------------ |
| Выкл → Вкл | `motion[motion == true]` |
| Вкл → Выкл | `after(2, min, !motion)` |

Свет включается при движении и выключается через 2 минуты без движения: `after(2, min, !motion)` ждёт, пока `motion` в течение 2 минут будет ложным; каждое новое движение запускает отсчёт времени заново.

### документация

- [Справочник](/#/docs/adapterref/iobroker.statechart/reference.md): редактор и его панель инструментов, подписи переходов и логика времени, когда входы пробуждают Chart, действия, вложенные и параллельные состояния, вспомогательные функции, функциональные блоки, наблюдение за работающим Chart, симуляция, импорт и экспорт, объекты состояний, созданные адаптером, перезапуск, выполнение и ограничения
- [Разработка](/#/docs/adapterref/iobroker.statechart/development.md): сборка, сервер разработки, тесты и структура проекта

### Примечание

MATLAB и Stateflow являются зарегистрированными товарными знаками The MathWorks, Inc. Этот адаптер не связан с The MathWorks, Inc. и не поддерживается и не спонсируется компанией.

Список изменений находится в [английском README](https://github.com/IggePop/ioBroker.statechart/blob/main/README.md#changelog).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.7.3 (2026-12-01)
* (IggePop) resizing a state no longer moves the fixed ends of its transitions: they stay where they are on the border

### 0.7.2 (2026-11-24)
* (IggePop) saving a chart in the editor without changing its logic, e.g. after moving states or editing comments, no longer restarts it in its initial state: it continues where it was, like after a restart of the adapter
* (IggePop) the points to drag a new transition from only appear over a state, while it is selected or while a transition is dragged, and they are larger, like the handles to resize

### 0.7.1 (2026-11-22)
* (IggePop) the adapter and its tab in the admin are called "Statechart" in all languages
* (IggePop) fixed: a state of the adapter which could not be written, e.g. while it stops, caused an unhandled rejection
* (IggePop) unused translations removed, a missing Polish translation added

### 0.7.0 (2026-11-21)
* (IggePop) four new templates: washing machine done, shutter with automatic and manual mode, push button with short, long and double press, presence
* (IggePop) a paused chart keeps showing its last active states and values in the editor, gray and with their time, to help with debugging. The states `activeStateIds` and `values` keep the last values when a chart is paused, `activeState` is still cleared
* (IggePop) menu "View" in the toolbar: show or hide the grid, the minimap and the zoom buttons
* (IggePop) Ctrl+S saves the chart, also while typing in a field or code editor
* (IggePop) larger fields for transition labels (5 lines) and the actions of states (3 lines)
* (IggePop) the name of the adapter in all languages without translation errors, documentation of branching with priorities

### 0.6.0 (2026-11-19)
* (IggePop) the details of a variable list where it is used (states, transitions, function blocks), a click shows the element
* (IggePop) the wake up options of an input are always collapsed at first, the button shows if they are customized
* (IggePop) a chart whose code does not finish within the time limit of 1 s (e.g. an endless loop) is stopped, so it cannot block the other charts again and again
* (IggePop) a chart which writes more than 1000 times per minute (e.g. a feedback loop) is stopped
* (IggePop) the explanation of the transition label shows conditions with variables and a complete example
* (IggePop) new state `charts.<id>.error` with the last error or warning of a chart, e.g. to show it in vis
* (IggePop) the longer explanations behind the ⓘ icons are split into paragraphs, so they are easier to read
* (IggePop) fixed: an exception in a promise of the code of a chart restarted the adapter, and an endless loop in a promise was not aborted
* (IggePop) fixed: with the modern themes of admin 8 (also with the automatic theme), the editor stayed light instead of following the theme of the admin

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 IggePop <mail@igge.org>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.