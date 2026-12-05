---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.home3d/README.md
title: ioBroker.home3d
hash: trS+xi/XQTsC6Oj//aEIHvjAYbATLPNQZWjVGzovdmo=
---
![Логотип](../../../en/adapterref/iobroker.home3d/admin/home3d.svg)

# ioBroker.home3d

Редактор 3D-планов этажей и визуализация в реальном времени для ioBroker. Интерфейс работает полностью в **адаптере web**, как и vis-2: собственного сервера, собственного порта и собственного ключа доступа у него нет.

## Использование

После установки доступны:

|                                               | Адрес                                                 |
| --------------------------------------------- | ----------------------------------------------------- |
| Интерфейс (3D-вид и редактор)                 | `http://<server>:8082/home3d/index.html`              |
| Киоск (настенный планшет, без панелей сверху) | `http://<server>:8082/home3d/index.html?kiosk`        |
| Только 3D-карточка (как iframe в vis)         | `http://<server>:8082/home3d/index.html?view=card`    |
| Другой проект (см. ниже)                      | `http://<server>:8082/home3d/index.html?project=<id>` |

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

### Разрешения

Вошедшему пользователю нужны право чтения объектов и состояний назначенных точек данных, право записи состояний для их переключения и право записи файлов для сохранения планов этажей.

## Монитор компьютера с WinCtrl

В редакторе мебели выберите точку данных подключения WinCtrl и доступную для записи точку данных Wake-on-LAN. Для **выключения**, **перезагрузки** и **трех пользовательских кнопок** введите триггер точно так, как он настроен в WinCtrl. Три пользовательские кнопки получают подпись на ваш выбор. В `winctrl.N.command` передаются только имена действий, но никогда не произвольные команды оболочки. Перезагрузка и выключение запрашивают подтверждение перед запуском. Право Windows на выключение не меняется.

Для изображения на 3D-мониторе назначьте либо **точку данных снимка экрана** с URL изображения или Base64, либо действие снимка, которое возвращает data URL в формате PNG/JPEG/WebP через `winctrl.N.response`. Для возвращаемых значений проверяются `status=2` и соответствующий `lastCommand`; ответы других кнопок изображение не заменяют. **Запрашивать снимок экрана каждые 60 секунд** и его триггер необязательны и изначально выключены. Запрос выполняется только в открытом, видимом и доступном для записи 3D-виде, пока ПК доступен и WinCtrl простаивает. Последний успешный снимок остается видимым во время выполнения других команд. Это не фоновая служба. Для мониторов, связанных ранее, добавьте точки данных `status`, `response` и `lastCommand`; при повторном выборе WinCtrl они предлагаются автоматически.

**Требование для настоящих снимков экрана:** проверенная официальная версия companion-приложения WinCtrl не содержит встроенного блока снимков экрана. Подходящее действие или другой источник изображения нужно настроить отдельно. Для этого обновление содержит отдельный [TypeScript-помощник для Windows](/#/docs/adapterref/iobroker.home3d/tools/winctrl-capture/README.md) с видимой демонстрацией экрана и меню в системном трее. Без запущенного помощника или другого источника снимков новые снимки не создаются.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

### 0.10.0 (2026-12-03)

- WinCtrl monitor: restart, three named action buttons, picture on the screen and a configurable screenshot request.
- A running WinCtrl command blocks further commands and the automatic screenshot request.
- Separate Windows helper with screen sharing, a local request connection and JPEG upload to ioBroker.
- Bambu Lab X1C as 3D furniture with a live card and the datapoints of the Bambu Lab adapter.
- Fun extras: Kuzya the little house spirit with walking, climbing and broom animations.
- (bluefox) `home3d.0.show` reacts again after its description changed (the socket of web has no `extendObject`); names and descriptions of `show` and `places` in all 11 languages.
- (bluefox) The detail dialog of a camera takes the whole width of the screen.
- (bluefox) The texts of the page are there in all 11 languages of ioBroker (before: German, English and Russian).
- (bluefox) An exported floor plan without a name is called `floor-plan` instead of `grundriss`.

### 0.9.0 (2026-11-27)

- (bluefox) Initial release

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>