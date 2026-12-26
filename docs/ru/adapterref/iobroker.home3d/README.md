---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.home3d/README.md
title: ioBroker.home3d
hash: Ed2MpaCO8+QQ+5WM0xaUq8BtToxpZnvTBO7dIj2jG2Y=
---
![Логотип](../../../en/adapterref/iobroker.home3d/admin/home3d.svg)

# ioBroker.home3d

Редактор 3D-планов этажей и визуализация в реальном времени для ioBroker. Интерфейс работает полностью в **веб-адаптере**, как и vis-2: собственного сервера, собственного порта и собственного ключа доступа у него нет. Небольшой процесс рядом с ним подсчитывает открытые окна и включённые светильники и определяет, какие задачи подошли к сроку, в том числе тогда, когда ни один браузер не открыт; интерфейс работает и без него.

## Использование

После установки доступны:

|                                                           | Адрес                                                      |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| Интерфейс (3D-вид и редактор)                             | `http://<server>:8082/home3d/index.html`                   |
| Киоск (настенный планшет, без панелей сверху)             | `http://<server>:8082/home3d/index.html?kiosk`             |
| Только 3D-карточка (как iframe в vis)                     | `http://<server>:8082/home3d/index.html?view=card`         |
| Другой проект (см. ниже)                                  | `http://<server>:8082/home3d/index.html?project=<id>`      |
| Фиксированный уровень качества (низкий, высокий или авто) | `http://<server>:8082/home3d/index.html?kiosk&quality=low` |

Первые два адреса также указаны на вкладке **Экземпляры**. У экземпляра нет настроек.

**Проекты**: как и в vis-2, проектов может быть несколько (например, дом и лодка), и у каждого свои планы этажей, изображения, 3D-модели, точки восстановления, устройства и настройки. В редакторе **Проекты** открывает, создает, переименовывает, дублирует, удаляет, экспортирует и импортирует их. `?project=<id>` сочетается с другими параметрами (`?kiosk&project=boat`, `?view=card&project=boat`); без него открывается проект по умолчанию.

1. **Подключить устройства** открывает дерево объектов ioBroker. Выберите точки данных и примените их.
2. В **редакторе** создавайте этажи, комнаты, двери и мебель и назначайте их комнатам ioBroker (`enum.rooms.*`).
3. В **3D-виде** открывайте комнаты и управляйте устройствами.

### Как движутся данные

- **Вход и права доступа** берутся из адаптера web. Если в нем включена аутентификация, вы входите на странице входа web.
- **Значения** подписываются через `subscribeState` и только для точек данных, назначенных устройствам. Изменения приходят сразу, как push, а не опросом.
- **Объекты** читаются только для назначенных точек данных. Полное дерево объектов загружается только при открытии диалога "Подключить устройства", а значения там - только для видимых строк.
- **Переключение** записывает значения через `ack: false` напрямую по сокету. Сначала проверяются тип, диапазон (`min`/`max`) и право на запись.
- **Сохранение**: планы этажей, точки восстановления, изображения и назначения устройств хранятся как файлы в файловом хранилище ioBroker экземпляра `home3d.0`, каждый проект - в своей папке `home3d.0/<id>/` (проект по умолчанию - в `home3d.0/default/`):
  - `data.json`: планы этажей, назначения, порядок
  - `history/<plan>.json`: до 30 точек восстановления на один план этажа
  - `images/<image>.<png|jpg|webp|gif>`: фоновые изображения
  - `models/<model>.<glb|gltf|obj|stl>`: собственные 3D-модели
  - Экспортированные файлы (планы этажей, проекты) попадают в `home3d.0/exports/`
- Несколько браузеров одновременно: об изменениях в `data.json` сообщается всем открытым страницам через `subscribeFiles`. Сохранение поверх устаревшего состояния отклоняется с сообщением "Saved elsewhere in the meantime".

### Проверка плана этажа

**⚙ Настройки → 🔍 Проверить план** в редакторе перечисляет по этажам всё, что в плане неверно или заслуживает внимания:

- комнаты, которые перекрываются, имеют узкий зазор между собой, не имеют площади или контур которых пересекает сам себя
- двери и окна без стены, шире своего участка стены или наложенные друг на друга
- устройства в плане, которые больше не подключены, и подключённые, чья точка данных в ioBroker больше не существует
- подключённые устройства, которых нигде нет в плане, и контакт, используемый на двух проёмах
- комнаты без комнаты ioBroker с тем же именем или с той, которой уже нет
- мебель, стоящая дважды на одном месте или далеко за пределами плана, этажи, заходящие друг в друга

**Показать** переводит к месту в плане, а там, где есть только один разумный способ исправления, кнопка его выполняет (**Отменить** возвращает назад). **Оставить** скрывает замечание, которое так и должно быть. Проверка сама по себе ничего не меняет.

### Версии плана

В **⚙ Настройки → 💾 Резервная копия** редактор сохраняет план в том виде, в каком он есть, под именем («Перед ремонтом», «Открытая кухня»). Такая версия плана хранится до её удаления, не более 50 на план. Рядом с ними во время редактирования сохраняется точка восстановления, не чаще чем раз в 10 минут, а также перед каждым восстановлением и импортом; остаются последние 30, а 📌 сохраняет одну из них как версию плана.

**Сравнить** перечисляет по этажам, что отличается от плана в его текущем виде: комнаты, двери и окна, наружные зоны, отдельно стоящие стены, мебель и устройства, которые являются новыми, исчезнувшими, переименованными, изменившимися по форме или размеру, перемещёнными или повёрнутыми, а также жилую площадь до и сейчас. **Показать в плане** рисует старое состояние поверх плана этажа: что исчезло - красным, что новое - зелёным, что изменилось - фиолетовым, пунктиром там, где это было раньше. **Восстановить** возвращает версию; план в том виде, в каком он был, остаётся как точка восстановления.

### Жилая площадь и план на бумаге

**⚙ Настройки → 📐 Жилая площадь** перечисляет жилую площадь по комнатам и по этажам, считая так, как это делает немецкая Wohnflächenverordnung: чистая площадь комнаты засчитывается полностью там, где высота не менее 2 м, наполовину между 1 м и 2 м под скатом крыши, а ниже этого не засчитывается. Лестницы более чем из трёх ступеней не засчитываются, как и проём, через который лестница выходит наверх; балконы и террасы засчитываются с коэффициентом четверть. Подвалы, гаражи, котельные и подобные помещения исключаются по их названию. В форме комнаты **Учитывается как жилая площадь** задаётся вручную (полностью, наполовину для неотапливаемой оранжереи, не учитывается вовсе), в форме балкона или террасы - четверть, половина или не учитывается вовсе. На странице этажа показана сумма по этажу и по всему дому.

**Печать плана / PDF** выводит каждый этаж на отдельный лист в масштабе 1:100 (или 1:50, 1:200; A4 или A3): стены, двери и окна так, как их рисует редактор, лестницы, мебель, наружные размеры, линии 1 м и 2 м под скатом крыши, комнаты с их площадями и таблицу жилых площадей. Этаж, слишком большой для листа, получает следующий масштаб, который подходит, и лист об этом сообщает. Браузер печатает его или сохраняет как PDF; масштаб печати оставьте 100 %.

### Заметки и задачи в доме

Заметка - это метка в 3D-виде, точно там, где она нужна: у вентиляционного фильтра, у щитка предохранителей, над отоплением. В редакторе щёлкните правой кнопкой мыши (или нажмите и удерживайте) и выберите **Заметка здесь**, либо возьмите **Заметку** из библиотеки мебели. У неё есть текст, а при желании фотография, срок выполнения и повторение («каждые 6 месяцев»).

Нажатие на метку показывает текст и фотографию. Начиная со срока выполнения метка становится оранжевой, также показывается над всем домом и перечисляется в «Сегодня в доме» и в «Что происходит?». **Готово** устанавливает следующую дату, отсчитываемую от сегодняшнего дня; без повторения задача считается завершённой. **Готово** видят только пользователи, которые могут изменять план этажа.

Процесс записывает задачи, подошедшие к сроку, в точки данных для скриптов и уведомлений:

| Точка данных                        | Содержание                                                                             |
| ----------------------------------- | -------------------------------------------------------------------------------------- |
| `home3d.0.notes.<project>.due`      | количество задач, подошедших к сроку                                                   |
| `home3d.0.notes.<project>.dueNames` | их названия, например `Change the filter (Basement)`, сначала самая давно просроченная |
| `home3d.0.notes.<project>.nextDate` | день следующей задачи, которая ещё не подошла к сроку, например `2027-06-21`           |
| `home3d.0.notes.<project>.nextName` | её название                                                                            |

### Открытые окна и светильники как точки данных

Процесс экземпляра записывает, сколько окон, дверей и ворот открыто и сколько светильников включено, для каждого проекта и для каждого этажа его планов. Скрипты, уведомления и другие визуализации могут использовать их без открытого браузера:

| Точка данных                                 | Содержание                                                 |
| -------------------------------------------- | ---------------------------------------------------------- |
| `home3d.0.counts.<project>.open`             | количество открытых (или приоткрытых) окон, дверей и ворот |
| `home3d.0.counts.<project>.openNames`        | их названия, например `Kitchen window, Bathroom window`    |
| `home3d.0.counts.<project>.lightsOn`         | количество включённых светильников                         |
| `home3d.0.counts.<project>.lightsOnNames`    | их названия                                                |
| `home3d.0.counts.<project>.<plan>.<floor>.*` | те же четыре значения для одного этажа                     |

Подсчёт ведётся так же, как в разделе «Что происходит?» в 3D-виде: учитываются датчики, выбранные у окна или найденные по его комнате, в том числе инвертированные, и подключённые контакты окон и дверей, которых нет ни в одном плане. Светильник в плане считается светильником также тогда, когда им управляет обычный выключатель. `<project>` равен `default` для проекта по умолчанию. Этажи и проекты, которые удалены, теряют свои точки данных.

**После обновления с версии 0.19.0 или более старой** администратор должен один раз открыть интерфейс: ioBroker сохраняет режим запуска существующего экземпляра, и интерфейс его меняет. Новые установки запускают процесс сами.

### Реальное положение робота-пылесоса

Без дополнительных данных робот-пылесос в 3D-виде едет по смоделированным полосам через комнату, которую убирает. Если адаптер записывает его реальное положение в точку данных, робот едет туда:

1. В редакторе выберите робота-пылесоса и откройте точку данных под **Position (datapoint)**. В ней хранится JSON, например
   `{"x":3.42,"y":0,"z":1.85,"reference":"home3d.0/default/main"}` (роль `value.coordinates`): `x` и `z` в метрах на
   плане этажа, `y` - высота пола этажа, `reference` - экземпляр, проект и план, к которым относится
   позиция. `y` и `reference` могут отсутствовать.
2. **Direction in degrees (datapoint)** необязательна (0 = вдоль оси x, 90 = вдоль оси z); без неё робот смотрит в направлении своего движения.
3. Пока робот стоит на своей станции, **Put the dock at the robot's current position** перемещает станцию на плане так, чтобы она совпала с роботом, и поворачивает её, если задано направление. Это изменение можно отменить, как и любое другое.

И наоборот, в форме каждого робота-пылесоса показана **parking position of the robot** на плане (координаты X и Z его середины в метрах). Адаптер, который её запрашивает, может выровнять свою карту по плану этажа.

Пока связанный робот-пылесос сообщает `docked`, робот всегда стоит точно на своей станции, даже если переданная позиция немного неточна.

Позиция, которая указывает на другой план, игнорируется. Без корректной позиции робот движется так же, как без точки данных.

### Станция робота-пылесоса

Станция робота-пылесоса - это плоская зарядная база или высокая станция, которая опустошает робота и моет его швабру. В редакторе переключатель **Model** у размещённого робота-пылесоса переключает между ними. Световая полоса над нишей станции показывает её состояние:

| Световая полоса       | Состояние                                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| белый                 | робот убирается или возвращается на станцию (`cleaning`, `returning`)                                                                     |
| медленно мигает белым | станция работает: робот сообщает `emptying`, `washing` или `drying`, либо об этом сообщает **Station works (datapoint)**                  |
| красный               | робот сообщает `error`, либо **Fault or maintenance of the station (datapoint)** указывает на проблему; красный имеет приоритет над белым |
| выключенный           | зарядка, заряжен, простой, пауза, недоступен или точка данных не связана                                                                  |

Обе точки данных необязательны, они нужны для состояний, которые робот сам не сообщает (некоторые лишь говорят `docked`, пока швабра сохнет). Они учитываются, если содержат число, отличное от 0 (например, код ошибки), `true` или текст. Пустые тексты и слова вроде `ok`, `none` и `off` не учитываются. Проблема, выраженная словами (`Refill the water`), тоже показывается как предупреждение вверху 3D-вида и в разделе "What's up?". Если в системе включено уменьшение движения, полоса остаётся белой и не мигает.

### Подтверждение предупреждения

У каждого предупреждения вверху 3D-вида (вода, дым, газ, тревога, открытое окно под дождём, отключение питания …) есть ✓, как и у баннера предупреждения на другом плане. Нажатие на ✓ подтверждает предупреждение: оно исчезает на всех экранах, комната перестаёт пульсировать, и предупреждение не учитывается в "What's up?", в голосовых ответах и в счётчике у выбора плана. Оно снова появится только после того, как состояние было в норме и снова сообщило о тревоге:

- для точки данных, которая переключается (датчик воды, дыма или газа, контакт, охранная система): как только она снова меняется, то есть переходит в норму и обратно в тревогу, даже если между этим ни один экран не был открыт;
- для измеряемого значения (pH бассейна, уровень): когда открытый 3D-вид видит, что предупреждение закончилось.

Подтверждения хранятся в `home3d.0.acknowledged` (JSON, записываемый 3D-видами); запишите `{}`, чтобы снова показать все предупреждения. Пользователь, которому нельзя записывать это состояние, подтверждает предупреждения только на используемом экране. Перемотка времени показывает предупреждения прошлого такими, какими они были.

### Разрешения

Вошедшему пользователю нужны право чтения объектов и состояний назначенных точек данных, право записи состояний для их переключения и право записи файлов для сохранения планов этажей.

## Монитор компьютера с WinCtrl

В редакторе мебели выберите точку данных подключения WinCtrl и доступную для записи точку данных Wake-on-LAN. Для **выключения**, **перезагрузки** и **трех пользовательских кнопок** введите триггер точно так, как он настроен в WinCtrl. Три пользовательские кнопки получают подпись на ваш выбор. В `winctrl.N.command` передаются только имена действий, но никогда не произвольные команды оболочки. Перезагрузка и выключение запрашивают подтверждение перед запуском. Право Windows на выключение не меняется.

Для изображения на 3D-мониторе назначьте либо **точку данных снимка экрана** с URL изображения или Base64, либо действие снимка, которое возвращает data URL в формате PNG/JPEG/WebP через `winctrl.N.response`. Для возвращаемых значений проверяются `status=2` и соответствующий `lastCommand`; ответы других кнопок изображение не заменяют. **Запрашивать снимок экрана каждые 60 секунд** и его триггер необязательны и изначально выключены. Запрос выполняется только в открытом, видимом и доступном для записи 3D-виде, пока ПК доступен и WinCtrl простаивает. Последний успешный снимок остается видимым во время выполнения других команд. Это не фоновая служба. Для мониторов, связанных ранее, добавьте точки данных `status`, `response` и `lastCommand`; при повторном выборе WinCtrl они предлагаются автоматически.

**Требование для настоящих снимков экрана:** проверенная официальная версия companion-приложения WinCtrl не содержит встроенного блока снимков экрана. Подходящее действие или другой источник изображения нужно настроить отдельно. Для этого обновление содержит отдельный [TypeScript-помощник для Windows](/#/docs/adapterref/iobroker.home3d/tools/winctrl-capture/README.md) с видимой демонстрацией экрана и меню в системном трее. Без запущенного помощника или другого источника снимков новые снимки не создаются.

## Bambu Lab X1C с AMS

На X1C над принтером отображается AMS с четырьмя катушками. В полях устройства **Показывать AMS на принтере** скрывает или показывает блок, а **Выбрать цвета филамента** задаёт цвет для каждой катушки или возвращает её к точке данных. Ручные цвета влияют только на визуализацию. При использовании другого блока AMS выберите каждую точку данных цвета AMS отдельно; автоматическое назначение использует `ams.ams.0.tray.0..3.tray_color` выбранного принтера. Выбор Bambulab `gcode_state` также подключает эти четыре цвета и `ipcam.rtsp_url`. Для существующего принтера выберите эти точки данных в его полях или выберите точку данных статуса повторно.

Кнопка камеры открывает выбранную **точку данных Livestream**. RTSP/RTSPS требует внешнего проигрывателя, например VLC, и зарегистрированного обработчика протокола на этом устройстве. Для просмотра прямо на странице укажите URL сервера камеры, совместимый с браузером, и выберите Браузерный проигрыватель (например, страницу проигрывателя go2rtc), Браузерное видео или MJPEG. По-прежнему действуют поддержка видеокодеков, правила смешанного контента HTTPS и разрешения сервера камеры на встраивание. Трансляция начинается по нажатию и останавливается при закрытии диалога. Этой функцией сервер камеры не устанавливается.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.25.0 (2026-12-26)

- (bluefox) Robot vacuums: the map of a Dreame (adapter dreame with "Get Map" switched on, `map.mergedCloud`) can be aligned with the floor plan at its dock like that of a Roborock; the instance converts its positions into the plan, on the floor the robot was on while aligning (#20)

### 0.24.0 (2026-12-25)

- (bluefox) Robot vacuums: the map of a Roborock can be aligned with the floor plan at its dock (by the shape of the rooms, or moved, turned, sized and mirrored by hand); the adapter's instance then converts every position from the map into the plan and writes it to `home3d.0.robots`, so the robot drives where it really is (#20)

### 0.23.0 (2026-12-25)

- (bluefox) Boats: a lamp or a light strip over a berth with a tank under it switches again; before, a tap within a metre of the tank opened the tank
- (bluefox) Warnings can be acknowledged with ✓: an acknowledged warning disappears on every screen and shows again only once it was OK and reports an alarm again (new state `home3d.0.acknowledged`)
- (bluefox) `?quality=low` (or `high`, `auto`) in the address fixes the quality level of the 3D view, also in a kiosk browser that forgets its settings on a restart
- (bluefox) Floors at the same height (e.g. a floor of its own for the garden) stay together when the house view pulls the floors apart
- (bluefox) Own 3D objects: the shadow on the floor can be square, round or none
- (ticaki) Furniture builder: kitchen units. A base, wall or tall unit to the millimetre, its front row by row from top to bottom (drawers, doors, flaps, panels, open compartments, an oven, a dishwasher) with their heights, plinth, worktop with overhang and colour, a sink with a draining board or a hob, filler panels. The worktop and the plinth of one unit can go on over and under its neighbours, which then have none of their own, and into a corner. The help describes it step by step. A unit with an oven or a dishwasher shows its running time and "Done!" like the appliances.

### 0.22.0 (2026-12-25)

- (ticaki) Wall panel with display (NSPanel): "reachable" can also be linked with a datapoint that is on while the panel is not reachable (`info.unreachable`, role `indicator.maintenance.unreach`). The room's list of sensors then marks the panel only while it is offline, not all the time.
- (ticaki) The wall-hung toilets of the furniture library look like real ones: a bowl that hangs free of the floor, round at the front and narrowing downwards, with seat and lid at the usual height and a flush plate with two buttons. Placed ones change by themselves.
- (ticaki) Robot vacuum: with a position datapoint (JSON with `x`, `z`, `y` and `reference`, role `value.coordinates`) and optionally its direction, the robot in the 3D view drives where it really is, on the right floor, instead of in simulated lanes. While it reports `docked` it stands exactly in its dock. A button in the editor puts the dock where the robot stands, and the robot's parking position (X and Z) is shown there.
- (ticaki) Robot vacuum with station: besides the charging dock, a robot vacuum can have a tall station that empties it and washes its mop, with water tanks, a dust bag and a niche the robot parks in. A light bar shows its state: white while the robot is on its way, slowly blinking white while the station empties, washes or dries, red for a fault or maintenance, otherwise off; two optional datapoints tell that the station works or has a problem. It is in the furniture library, and "Model" changes a placed charging dock into it. The robot drives in and out at the front and cleans around the station.
- (ticaki) A robot vacuum without a position datapoint drives home in the 3D view when it is reported docked before it is drawn there, e.g. when it was carried back or "returning" was missed; before, it stopped where it was.
- (tt-tom17) New piece of furniture "District heating station": the cabinet where the heat network meets the house, with a glass card for flow and return temperature, the flow rate, the heat taken now, the meter reading and the house side (#3)
- (tt-tom17) The pipes of a district heating station can be laid by hand in the energy tool, like a cable (#3)
- (tt-tom17) New piece of furniture "District heating shaft": the cover outside where the pipes meet the network; the pipes end at it, so moving it moves their end (#3)
- (tt-tom17) The station and its shaft stand in the energy tool beside the meter and the grid point, where their pipes are laid (#3)

### 0.21.0 (2026-12-24)

- (bluefox) Technik: a Shelly battery device that sleeps between its reports (smoke, flood, H&T) no longer shows as unreachable right after each report. The Shelly adapter now writes "unreachable" together with "online" when such a device goes to sleep; both count only after 48 hours without a sign of life, as "online" did before.
- (bluefox) A deck hatch stands at its height ("Height" in the editor), e.g. on the coachroof or on the deck of an own 3D model, and opens there; before, it always stood on the floor and stayed hidden under such a deck.
- (bluefox) A boat's anchor is a Rocna now: a concave fluke with roll-bar, in true size, lying on the bow roller with its shank, hanging on the chain or dug into the seabed. The mounting height of the anchor in the editor sets the height of the roller.
- (bluefox) Anchor type in the editor: a Rocna (roll-bar), a Delta (plough) or the classic stock anchor, each lying in the roller, hanging and dug in as it does, with its own symbol in the plan.
- (bluefox) Flexible solar modules: a plan file can lay the modules of a field on a curved surface such as a boat's coachroof (`drape`: the heights of their corners), without frame and posts.
- (bluefox) Display for all devices: "For all devices" under ⚙ of the 3D view saves the display of this browser (room bar, walls, look, symbols, glass cards …) as the project's default. Every device takes it over once the next time it opens the page, a new tablet right away, and can change it on its own afterwards; "House default" brings it back at once (#12).
- (bluefox) Windows, doors and roof windows can have a name ("Kitchen window left"): their sensors, also those assigned by room, are named so in the room's list, under "What's up?", in the house check and in the counts, instead of the datapoint's name (#13).
- (bluefox) Furniture builder: "🛠 Build your own piece" at the top of the furniture library builds a cabinet (doors, drawers, plinth or feet, handles), a shelf, a table (square or round, on legs or a column), a lamp (floor, table, pendant or wall light) or a device with a screen, to your own measures in centimetres and in colours of your own, with a picture that follows every change. The pieces are kept in the pack "Own furniture" of the project, go along with its backup and floor plan files, and "Change in the builder" at a placed piece changes it everywhere it stands.
- (bluefox) More furniture: the library of the editor has some 600 more pieces in 24 packs (kitchen, bathroom, bedroom, kids' room, living room, office, home cinema, music, pets, building services, stairs, garden, workshop, vehicles, seasonal decoration and more), sorted by kind and found by room or search. They come with the adapter and need no internet.
- (bluefox) Sun hours: ⚙ Settings → ☀ Sun hours in the editor shows for a day (today, 21 March, 21 June, 21 December or any date) how long the sun shines straight through the windows of each room and onto the terrace, balcony and garden, with a strip of the day. The house shades itself with its walls, balconies and the eaves of its roof, and the houses and trees of the surroundings count when they are loaded. On a boat the heading of the compass counts, an open deck is lit like an area outside and a deck hatch lets the sun into the cabin below.
- (bluefox) 3D print: ⚙ Settings → 🧊 3D print (STL) in the editor saves the house as an STL file for a 3D printer, at 1:50, 1:87 (H0), 1:100, 1:160 (N) or 1:200: the walls with their doors and windows as openings, the floors, the stairs and the roof, in one piece or every floor on its own to lift off, furniture and outdoor areas on request. It shows the size and warns when a piece gets too big for most printers or the inner walls too thin to print.
- (bluefox) The plan on paper: a room's name and area no longer lie on the opening of a stair or on the stair itself.
- (ticaki) New window style "Gable window" for walls under the roof: a triangular or trapezoid window with a frame, from its sill up to the roof slope. Fixed glass, or a sash hung at its tall side (turn and tilt) or at the bottom (tilt) that follows the window contact and the tilt sensor.
- (ticaki) New furniture "Wall panel with display (NSPanel)": it hangs on the wall like a light switch, with a white or black housing. The display is bright while the panel is used, dim with the screensaver and dark while it is offline; a tap opens a menu with its two keys, which press a button or toggle a switch.

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>