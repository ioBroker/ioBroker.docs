---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/08-states.md
title: Точки данных
hash: GsAmwOV8Ds3Y9Nk/ucfEMVRXMm5NPPF6MRLp/w9FMcE=
---
# Точки данных

[Назад к обзору](/#/adapters/openepaperlink) | Назад: [ИИ-изображение](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md) | Далее: [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)

Все объекты находятся под `openepaperlink.0`. Для каждой точки доступа есть `aps.<schlüssel>.*` (ключ из вкладки
**Точки доступа**), для каждой метки - `tags.<MAC>.*` (MAC из 16 шестнадцатеричных цифр, в том виде, в каком его передаёт точка доступа).

![Дерево объектов метки](../../../de/docs/images/de/objects.png)

- **Доступно для записи** означает: если вы записываете состояние (без подтверждения, `ack=false`), адаптер выполняет действие. При
  настройках он записывает значение в точку доступа и считывает его обратно; если значение отличается, в журнале появляется предупреждение.
- Команды под `cmd.*` работают как кнопки: `true` записывает их.
- Время задаётся в виде меток времени в миллисекундах.
- Админка показывает "(null)" для состояния без значения, например `preview.pixelMatch`, если макет был передан как JSON,
  или `info.firmwareLatest` без проверки прошивки.

## Пример

| Точка данных              | Значение                                                                                                                                                                                   | тип                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `info.connection`         | Все точки доступа доступны                                                                                                                                                                 | логический                  |
| `info.libraryLanguage`    | Язык, на котором последний раз были написаны тексты шаблонов макетов (пусто до первого перехода)                                                                                           | нить                        |
| `settings.sendAllowlist`  | Блокировка передачи: метки, которым разрешена запись (JSON-список MAC), см. [Блокировка передачи](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) | string, доступно для записи |
| `ai.requestsToday`        | Запросы к сервису ИИ-изображений сегодня                                                                                                                                                   | число                       |
| `ai.costToday`            | Оценочная стоимость ИИ-изображений сегодня (USD)                                                                                                                                           | число                       |
| `ai.lastImage`            | Время последнего нового ИИ-изображения                                                                                                                                                     | число                       |
| `ai.lastError`            | Последняя ошибка сервиса ИИ-изображений                                                                                                                                                    | нить                        |
| `ai.blockedUntil`         | Запросы приостановлены до (0: не приостановлено, -1: до перезапуска)                                                                                                                       | число                       |
| `info.monitorOpen`        | Текущие инциденты мониторинга, см. [Собственные сообщения](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#eigene-nachrichten)                                                 | число                       |
| `info.monitorSentToday`   | Собственные сообщения мониторинга сегодня                                                                                                                                                  | число                       |
| `info.monitorLastMessage` | Время и текст последнего собственного сообщения, без получателя                                                                                                                            | нить                        |

## Точки доступа

`display.*` адаптер заполняет только у точек доступа с собственным экраном; в остальных случаях состояния остаются пустыми. `update.*` заполняется только проверкой прошивки (см.
[Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md)).

### `aps.<schlüssel>.info.*`

| Точка данных      | Значение                                                                          | тип         |
| ----------------- | --------------------------------------------------------------------------------- | ----------- |
| `host`            | адрес                                                                             | нить        |
| `alias`           | имя                                                                               | нить        |
| `firmware`        | Прошивка                                                                          | нить        |
| `sha`             | Коммит прошивки                                                                   | нить        |
| `env`             | Среда сборки                                                                      | нить        |
| `radioVersion`    | Прошивка радиомодуля                                                              | число       |
| `radioRead`       | Прошивка радиомодуля последний раз считана                                        | число       |
| `online`          | Доступно                                                                          | логический  |
| `unreachable`     | Недоступно (всегда противоположно `online`, начиная с 0.6.0)                      | логический  |
| `lastSeen`        | Последнее сообщение                                                               | число       |
| `heap`            | Свободная куча                                                                    | number, B   |
| `fsFree`          | Свободное место в файловой системе                                                | number, B   |
| `psFree`          | Свободная PSRAM                                                                   | number, B   |
| `uptime`          | Время работы                                                                      | number, s   |
| `wifiRssi`        | Сигнал Wi-Fi                                                                      | number, dBm |
| `tagCount`        | Записи в базе данных точек доступа (все точки доступа, с дисплеями точек доступа) | число       |
| `lowBatteryCount` | Метки со слабой батареей                                                          | число       |
| `timeoutCount`    | Метки без сообщений                                                               | число       |
| `apState`         | Состояние радиомодуля                                                             | число       |
| `runState`        | Рабочее состояние                                                                 | число       |
| `sleepWarning`    | Метки удерживаются в активном состоянии (батарея)                                 | логический  |
| `fonts`           | Шрифты на точке доступа                                                           | нить        |

### `aps.<schlüssel>.health.*`

| Точка данных    | Значение                                      | тип        |
| --------------- | --------------------------------------------- | ---------- |
| `bootTime`      | Запуск точки доступа                          | число      |
| `lastRestart`   | Последний перезапуск                          | число      |
| `restartReason` | Причина последнего перезапуска                | нить       |
| `restartText`   | Перезапуск (журнал точки доступа)             | нить       |
| `logMark`       | Последняя прочитанная стартовая строка        | нить       |
| `crashed`       | Работает после сбоя                           | логический |
| `lastCrash`     | Последний сбой                                | число      |
| `lastCrashText` | Последний сбой (журнал точки доступа)         | нить       |
| `crashCount`    | Сбои                                          | число      |
| `radioDown`     | Радиомодуль не в сети                         | логический |
| `lastCheckin`   | Последняя локальная отметка наблюдаемой метки | число      |
| `watchedTags`   | Наблюдаемые метки                             | число      |
| `noCheckin`     | Ни одна метка не отвечает                     | логический |

### `aps.<schlüssel>.update.*`

| Точка данных        | Значение                                  | тип        |
| ------------------- | ----------------------------------------- | ---------- |
| `firmware`          | Новейшая прошивка                         | нить       |
| `firmwareAvailable` | Доступна более новая прошивка             | логический |
| `radioVersion`      | Прошивка радиомодуля в релизе             | число      |
| `radioAvailable`    | Доступна более новая прошивка радиомодуля | логический |
| `url`               | Страница релиза                           | нить       |
| `checked`           | Последняя проверка                        | число      |

### `aps.<schlüssel>.display.*`

| Точка данных  | Значение                    | тип   |
| ------------- | --------------------------- | ----- |
| `mac`         | MAC дисплея                 | нить  |
| `alias`       | Имя дисплея                 | нить  |
| `contentMode` | Содержимое дисплея          | число |
| `lastSeen`    | Дисплей последний раз виден | число |

### `aps.<schlüssel>.cmd.*`

| Точка данных | Значение                                                                                  | тип                          |
| ------------ | ----------------------------------------------------------------------------------------- | ---------------------------- |
| `reboot`     | Перезапустить точку доступа                                                               | boolean, доступно для записи |
| `discover`   | Поиск точек доступа (результат только в журнале, добавление во вкладке **Точки доступа**) | boolean, доступно для записи |

### `aps.<schlüssel>.settings.*`

| Точка данных    | Значение                                         | тип                          |
| --------------- | ------------------------------------------------ | ---------------------------- |
| `alias`         | имя                                              | string, доступно для записи  |
| `channel`       | Канал IEEE 802.15.4                              | число                        |
| `subghzchannel` | Канал sub-GHz                                    | число                        |
| `led`           | Яркость светодиода                               | number, доступно для записи  |
| `tft`           | Яркость TFT                                      | number, доступно для записи  |
| `language`      | Язык содержимого                                 | number, доступно для записи  |
| `maxsleep`      | Максимальное время сна (мин)                     | number, доступно для записи  |
| `stopsleep`     | Более короткое время ожидания во время настройки | boolean, доступно для записи |
| `preview`       | Сохранять предварительные изображения            | boolean, доступно для записи |
| `nightlyreboot` | Ночной перезапуск                                | boolean, доступно для записи |
| `lock`          | Заблокировать список меток                       | number, доступно для записи  |
| `ble`           | Bluetooth                                        | логический                   |
| `sleeptime1`    | Без обновлений с (час)                           | number, доступно для записи  |
| `sleeptime2`    | Без обновлений до (час)                          | number, доступно для записи  |
| `wifipower`     | Мощность передачи Wi-Fi                          | число                        |
| `timezone`      | Часовой пояс                                     | string, доступно для записи  |
| `discovery`     | Обнаружение точек доступа                        | число                        |
| `showtimestamp` | Показывать метку времени                         | boolean, доступно для записи |
| `repo`          | Репозиторий обновлений                           | нить                         |
| `env`           | Среда обновлений                                 | нить                         |

## Метки

### `tags.<MAC>.info.*`

| Точка данных     | Значение                            | тип        |
| ---------------- | ----------------------------------- | ---------- |
| `mac`            | MAC                                 | нить       |
| `hwType`         | Тип оборудования                    | число      |
| `model`          | Модель                              | нить       |
| `width`          | Ширина                              | number, px |
| `height`         | Высота                              | number, px |
| `palette`        | Цветовая палитра                    | нить       |
| `hasLed`         | Есть светодиод                      | логический |
| `hasButton`      | Есть кнопка                         | логический |
| `hasNfc`         | Есть NFC                            | логический |
| `firmware`       | Прошивка метки                      | нить       |
| `firmwareLatest` | Предлагаемая прошивка метки         | число      |
| `firmwareUpdate` | Доступна более новая прошивка метки | логический |

### `tags.<MAC>.status.*`

| Точка данных          | Значение                                                                                                                                                                   | тип            |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `available`           | Доступно                                                                                                                                                                   | логический     |
| `unreachable`         | Недоступно (всегда противоположно `available`, начиная с 0.6.0)                                                                                                            | логический     |
| `lastSeen`            | Последняя отметка                                                                                                                                                          | число          |
| `noCheckin`           | Долгое время без сообщений после ожидаемой отметки                                                                                                                         | логический     |
| `nextCheckin`         | Следующая отметка                                                                                                                                                          | число          |
| `nextUpdate`          | Следующее обновление                                                                                                                                                       | число          |
| `battery`             | Батарея                                                                                                                                                                    | number, %      |
| `batteryVoltage`      | Напряжение батареи                                                                                                                                                         | number, V      |
| `lowBat`              | Батарея слабая                                                                                                                                                             | логический     |
| `rssi`                | сигнал                                                                                                                                                                     | number, dBm    |
| `lqi`                 | Качество соединения                                                                                                                                                        | число          |
| `temperature`         | Температура                                                                                                                                                                | number, °C     |
| `pending`             | Ожидающие задания                                                                                                                                                          | число          |
| `updateCount`         | Передачи                                                                                                                                                                   | число          |
| `wakeupReason`        | Причина пробуждения                                                                                                                                                        | число          |
| `linkAp`              | Подключающаяся точка доступа                                                                                                                                               | нить           |
| `drawingAp`           | Рисующая точка доступа (сообщённая)                                                                                                                                        | нить           |
| `suggestedDrawingAp`  | Предлагаемая рисующая точка доступа (радиомаршрут изменён)                                                                                                                 | нить           |
| `ledActive`           | Правило светодиода активно (только при наличии светодиода, с 0.9.0)                                                                                                        | логический     |
| `ledMinutesToday`     | Минуты, в течение которых светодиод сегодня мигал по правилу                                                                                                               | number, мин    |
| `batteryForecast`     | Батарея продержится еще (месяцев), без значения без цифры, см. [Прогноз батареи](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#batterie-prognose) (с 0.10.0) | number, месяцы |
| `batteryForecastMin`  | Батарея продержится не менее (месяцев), нижняя граница диапазона                                                                                                           | number, месяцы |
| `batteryForecastMax`  | Батарея продержится не более (месяцев), верхняя граница диапазона                                                                                                          | number, месяцы |
| `batteryForecastText` | Прогноз в виде текста на языке системы, также текст ступени или "нет данных" с указанием причины                                                                           | нить           |
| `batteryChanged`      | Время последней обнаруженной замены батареи                                                                                                                                | число          |
| `signalCheck`         | Проверка радиосвязи: `ok`, `weak` или `unknown`, см. [Проверка радиосвязи](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md#funk-check)                         | нить           |
| `weakSignal`          | Слабая радиосвязь (`signalCheck` равен `weak`)                                                                                                                             | логический     |
| `rssiMedian`          | Медиана сигнала за 7 дней                                                                                                                                                  | number, dBm    |

### `tags.<MAC>.settings.*`

| Точка данных      | Значение                                                                                                                                                                                                                      | тип                          |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `alias`           | имя                                                                                                                                                                                                                           | string, доступно для записи  |
| `contentMode`     | Вид содержимого                                                                                                                                                                                                               | number, доступно для записи  |
| `modeConfig`      | Параметры содержимого                                                                                                                                                                                                         | string, доступно для записи  |
| `rotate`          | Поворот в четвертях оборота: 0 или 2 (180°), для квадратных этикеток также 1 и 3. Для макета для [повернутого монтажа](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-gedreht-montieren) - направление монтажа | number, доступно для записи  |
| `lut`             | Способ обновления                                                                                                                                                                                                             | number, доступно для записи  |
| `invert`          | Инвертировать цвета                                                                                                                                                                                                           | boolean, доступно для записи |
| `drawingAp`       | Рисующая точка доступа (настройка)                                                                                                                                                                                            | string, доступно для записи  |
| `drawingApWanted` | Желаемая рисующая точка доступа (с следующей передачей)                                                                                                                                                                       | string, доступно для записи  |
| `buttons`         | Действия кнопок (JSON, только при наличии кнопки, с 0.9.0)                                                                                                                                                                    | string, доступно для записи  |
| `led`             | Правило светодиода (JSON, только при наличии светодиода, с 0.9.0)                                                                                                                                                             | string, доступно для записи  |

### `tags.<MAC>.content.*`

| Точка данных      | Значение                                                                                                                                                                   | тип                         |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `source`          | Источник содержимого                                                                                                                                                       | нить                        |
| `layout`          | макет                                                                                                                                                                      | string, доступно для записи |
| `params`          | Параметры макета                                                                                                                                                           | string, доступно для записи |
| `trigger`         | курок                                                                                                                                                                      | string, доступно для записи |
| `state`           | Состояние содержимого                                                                                                                                                      | нить                        |
| `path`            | Путь передачи                                                                                                                                                              | нить                        |
| `bytes`           | Размер содержимого                                                                                                                                                         | number, B                   |
| `elements`        | Элементы                                                                                                                                                                   | число                       |
| `renderEstimate`  | Оценочное время рендеринга                                                                                                                                                 | number, s                   |
| `sendsToday`      | Передачи сегодня                                                                                                                                                           | число                       |
| `sendsTodayAuto`  | Автоматические отправки сегодня (часть `sendsToday`, остальное отправлено вручную: проба, редактор, команда)                                                               | число                       |
| `sendsTodayPress` | Изображения после нажатия кнопки за пределами суточной границы сегодня (только при наличии кнопки)                                                                         | число                       |
| `lastSent`        | Последняя передача                                                                                                                                                         | число                       |
| `lastShown`       | Последний показ                                                                                                                                                            | число                       |
| `expectedAt`      | Ожидаемый показ                                                                                                                                                            | число                       |
| `lastError`       | Последняя ошибка                                                                                                                                                           | нить                        |
| `warning`         | Примечание к содержимому                                                                                                                                                   | нить                        |
| `turned`          | Изображение на этикетке рассчитано на монтаж, повернутый на 90°                                                                                                            | логический                  |
| `pages`           | Страницы 2-8 в формате JSON (с 0.10.0), см. [Страницы](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md)                                                             | string, доступно для записи |
| `page`            | Показываемая страница (0 = неизвестно); запись переключает страницу                                                                                                        | number, доступно для записи |
| `pageCount`       | Количество страниц                                                                                                                                                         | число                       |
| `pageName`        | Название показываемой страницы                                                                                                                                             | нить                        |
| `notice`          | Текущая подсказка в формате JSON (с 0.10.0), пусто, если подсказки нет, см. [Подсказка](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md#datenpunkte) | нить                        |
| `noticesToday`    | Подсказки сегодня (с 0.10.0)                                                                                                                                               | число                       |

### `tags.<MAC>.cmd.*`

| Точка данных | Значение                                                                                                                                                                          | тип                          |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `send`       | Отрисовать и отправить сейчас                                                                                                                                                     | boolean, доступно для записи |
| `refresh`    | Перерисовать                                                                                                                                                                      | boolean, доступно для записи |
| `clear`      | Очистить очередь                                                                                                                                                                  | boolean, доступно для записи |
| `reboot`     | Перезапустить метку                                                                                                                                                               | boolean, доступно для записи |
| `scan`       | Поиск каналов                                                                                                                                                                     | boolean, доступно для записи |
| `deepSleep`  | Глубокий сон                                                                                                                                                                      | boolean, доступно для записи |
| `led`        | Мигание светодиода (JSON, только при наличии светодиода, с 0.9.0), см. [Светодиод из скриптов](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#led-aus-skripten) | string, доступно для записи  |
| `ledStop`    | Остановка светодиода (только при наличии светодиода, с 0.9.0)                                                                                                                     | boolean, доступно для записи |
| `pageNext`   | Следующая страница (с 0.10.0)                                                                                                                                                     | boolean, доступно для записи |
| `pagePrev`   | Предыдущая страница (с 0.10.0)                                                                                                                                                    | boolean, доступно для записи |
| `pageHome`   | Страница плана (с 0.10.0)                                                                                                                                                         | boolean, доступно для записи |
| `notice`     | Показать подсказку (текст или JSON, пустое значение ее завершает, с 0.10.0)                                                                                                       | string, доступно для записи  |

### `tags.<MAC>.events.*`

Только для этикеток с кнопкой (`nfc` при первом событии), с 0.9.0, см. [Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#tasten).

| Точка данных         | Значение                                                                                   | тип                         |
| -------------------- | ------------------------------------------------------------------------------------------ | --------------------------- |
| `button1`, `button2` | Время последнего нажатия этой кнопки; `button3` до `button10` возникает при первом нажатии | число                       |
| `lastButton`         | Последняя нажатая кнопка                                                                   | число                       |
| `buttonCount`        | Нажатия кнопок (счетчик по всем кнопкам)                                                   | число                       |
| `acknowledged`       | Последнее подтверждение                                                                    | number, доступно для записи |
| `nfc`                | Телефон поднесен к этикетке                                                                | число                       |
| `imageDue`           | Изображение после нажатия еще не отправлено                                                | логический                  |
| `lastError`          | Последняя ошибка действия, пусто после нажатия без ошибок                                  | нить                        |

### `tags.<MAC>.preview.*`

| Точка данных | Значение                                                         | тип        |
| ------------ | ---------------------------------------------------------------- | ---------- |
| `url`        | Собственное предварительное изображение                          | нить       |
| `apUrl`      | Предварительное изображение точки доступа                        | нить       |
| `apError`    | Причина отсутствия предпросмотра точки доступа                   | нить       |
| `pixelMatch` | Собственное изображение совпадает с предпросмотром точки доступа | логический |

## Примечания к отдельным состояниям

- `tags.<MAC>.content.trigger` и `content.params` - это JSON-тексты. Проще задавать их в
  [диалоге метки](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog). Пример триггера:
  `{"mode":"change","debounceSec":10}`, `{"mode":"interval","cron":"0 5 * * *"}` или `{"mode":"command"}`.
  Другие ключи и их соответствие в диалоге: `intervalMin` (интервал, от 1 до 10080; при `interval` ровно одно из
  `intervalMin` и `cron`), `minIntervalMin` (минимальный интервал), `maxPerDay` (не чаще одного раза в день), `quiet`
  (время покоя, `{"from":"22:00","to":"06:00"}`), `timeOnly` (только время запускает), `watch` (запускающие состояния,
  список ID, только при `change`). Неизвестные ключи адаптер отклоняет.
- `tags.<MAC>.content.state`: `waiting` (адаптер придерживает новый результат, например из-за незавершённой передачи, минимального интервала или времени простоя, и отправляет его позже), `sent` (отправлено на точку доступа, метка ещё не получила его), `shown` (отображено), `error`.
- `tags.<MAC>.content.source`: `ap` (метка показывает содержимое точки доступа; триггеры не отправляют) или `layout` (макет адаптера). Переход на `layout` происходит после первой отправки макета или при нажатии **Сохранить назначение**.
- `aps.<schlüssel>.info.online` и `tags.<MAC>.status.available` (роль `indicator.reachable`) начиная с версии 0.6.0 имеют каждый парное состояние с противоположным значением: `info.unreachable` и `status.unreachable` (роль `indicator.maintenance.unreach`). Метка считается недоступной, если её регистрация просрочена дольше, чем указано в **Метка офлайн после просроченной регистрации (мин)**. После обновления до версии 0.6.0 адаптер при запуске создаёт новые состояния для всех существующих меток и точек доступа и устанавливает их в значение, противоположное старому; метка без значения в `status.available` остаётся без значения в `status.unreachable` до первого сопоставления с точками доступа.
- `tags.<MAC>.content.warning`: `layoutMissing: <id>` (назначенного макета больше не существует) и/или `missing: <ids>; noValue: <ids>` (состояния без объекта или без значения) и/или `qr: <gründe>` ([QR-код](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wenn-der-code-fehlt) отсутствует или плохо читается).
- `tags.<MAC>.cmd.send` отправляет данные также без изменения содержимого. Такая отправка учитывается в дневном лимите и не выполняется сверх него.
- `tags.<MAC>.settings.buttons` и `settings.led` - это тексты в формате JSON. Проще задать их в [диалоге этикетки](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md). Примеры: `{"1":{"acknowledge":true,"set":{"id":"0_userdata.0.licht","mode":"toggle"}},"2":{"set":{"id":"0_userdata.0.szene","mode":"value","value":3}}}` и `{"when":{"source":{"state":"0_userdata.0.alarm"},"op":"==","value":true},"color":"#ff0000","maxMinutesPerDay":240,"quiet":true}`. Недопустимые записи адаптер отклоняет с предупреждением и восстанавливает прежнее значение.
- `tags.<MAC>.settings.drawingApWanted`: точка доступа, которая будет выводить изображение начиная со следующей отправки. Разрешена только точка доступа, с которой связана метка.