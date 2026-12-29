---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.openepaperlink/docs/en/08-states.md
title: Штаты
hash: dt4A15iCLCvI9Ig53niMYhWurv0GCC0a4OWsnrPjqv0=
---
# Штаты

[Назад к обзору](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Предыдущий: [ИИ-изображение](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md) | Следующий: [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)

Все объекты находятся под `openepaperlink.0`. Для каждой точки доступа есть `aps.<key>.*` (ключ из вкладки **Точки доступа**), а для каждой метки - `tags.<MAC>.*` (MAC-адрес из 16 шестнадцатеричных цифр, в том виде, в каком его сообщает точка доступа).

![Дерево объектов метки](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/objects.png)

- **Доступно для записи** означает: если вы записываете состояние (без подтверждения, `ack=false`), адаптер выполняет его. Для настроек он записывает значение в точку доступа и затем считывает его обратно. Если значение отличается, в журнале появляется предупреждение.
- Команды под `cmd.*` - это кнопки: запишите `true`.
- Времена - это метки времени в миллисекундах.
- Администратор показывает "(null)" для состояния без значения, например `preview.pixelMatch`, когда макет передан в формате JSON, или `info.firmwareLatest` без проверки прошивки.

## Пример

| Состояние                 | Значение                                                                                                                                                                                                    | Тип                         |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `info.connection`         | Все точки доступа доступны                                                                                                                                                                                  | логический                  |
| `info.libraryLanguage`    | Язык, на котором были последний раз изменены шаблонные тексты макетов (пусто до первого изменения)                                                                                                          | нить                        |
| `settings.sendAllowlist`  | Защита отправки: метки, которые можно записывать (список MAC-адресов в формате JSON), см. [Защита отправки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md#send-guard) | строка, доступно для записи |
| `ai.requestsToday`        | Запросы к сервису ИИ для изображений сегодня                                                                                                                                                                | число                       |
| `ai.costToday`            | Оценочная стоимость ИИ-изображений сегодня (USD)                                                                                                                                                            | число                       |
| `ai.lastImage`            | Время последнего нового ИИ-изображения                                                                                                                                                                      | число                       |
| `ai.lastError`            | Последняя ошибка сервиса ИИ для изображений                                                                                                                                                                 | нить                        |
| `ai.blockedUntil`         | Запросы приостановлены до (0: не приостановлено, -1: до перезапуска)                                                                                                                                        | число                       |
| `info.monitorOpen`        | Открытые инциденты мониторинга, см. [Сообщения через адаптер мессенджера](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#messages-through-a-messaging-adapter)                         | число                       |
| `info.monitorSentToday`   | Собственные сообщения мониторинга за сегодня                                                                                                                                                                | число                       |
| `info.monitorLastMessage` | Время и текст последнего собственного сообщения, без получателя                                                                                                                                             | нить                        |

## Точки доступа

Адаптер заполняет `display.*` только для точек доступа, у которых есть собственный экран. В остальных случаях состояния остаются пустыми. `update.*` заполняется только проверкой прошивки (см. [Мониторинг](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md)).

### `aps.<key>.info.*`

| Состояние         | Значение                                                                    | Тип        |
| ----------------- | --------------------------------------------------------------------------- | ---------- |
| `host`            | Адрес                                                                       | нить       |
| `alias`           | Имя                                                                         | нить       |
| `firmware`        | Прошивка                                                                    | нить       |
| `sha`             | Commit прошивки                                                             | нить       |
| `env`             | Среда сборки                                                                | нить       |
| `radioVersion`    | Прошивка радиомодуля                                                        | число      |
| `radioRead`       | Прошивка радиомодуля последний раз считана                                  | число      |
| `online`          | Доступна                                                                    | логический |
| `unreachable`     | Недоступна (всегда противоположна `online`, начиная с версии 0.6.0)         | логический |
| `lastSeen`        | Последний отчет                                                             | число      |
| `heap`            | Свободная heap-память                                                       | число, Б   |
| `fsFree`          | Свободное место в файловом хранилище                                        | число, Б   |
| `psFree`          | Свободная PSRAM                                                             | число, Б   |
| `uptime`          | Время безотказной работы                                                    | число, с   |
| `wifiRssi`        | Уровень сигнала Wi-Fi                                                       | число, dBm |
| `tagCount`        | Записей в базе данных точек доступа (все точки доступа, с отображениями AP) | число      |
| `lowBatteryCount` | Метки с низким зарядом батареи                                              | число      |
| `timeoutCount`    | Метки без отчета                                                            | число      |
| `apState`         | Состояние радиомодуля                                                       | число      |
| `runState`        | Рабочее состояние                                                           | число      |
| `sleepWarning`    | Метки поддерживаются в активном состоянии (батарея)                         | логический |
| `fonts`           | Шрифты на точке доступа                                                     | нить       |

### `aps.<key>.health.*`

| Состояние       | Значение                                      | Тип        |
| --------------- | --------------------------------------------- | ---------- |
| `bootTime`      | Запуск точки доступа                          | число      |
| `lastRestart`   | Последний перезапуск                          | число      |
| `restartReason` | Причина последнего перезапуска                | нить       |
| `restartText`   | Перезапуск (журнал AP)                        | нить       |
| `logMark`       | Последняя прочитанная начальная строка        | нить       |
| `crashed`       | Работает после сбоя                           | логический |
| `lastCrash`     | Последний сбой                                | число      |
| `lastCrashText` | Последний сбой (журнал AP)                    | нить       |
| `crashCount`    | Сбои                                          | число      |
| `radioDown`     | Радиомодуль не в сети                         | логический |
| `lastCheckin`   | Последняя локальная отметка наблюдаемой метки | число      |
| `watchedTags`   | Наблюдаемые метки                             | число      |
| `noCheckin`     | Ни одна метка не отмечается                   | логический |

### `aps.<key>.update.*`

| Состояние           | Значение                                  | Тип        |
| ------------------- | ----------------------------------------- | ---------- |
| `firmware`          | Новейшая прошивка                         | нить       |
| `firmwareAvailable` | Доступна более новая прошивка             | логический |
| `radioVersion`      | Прошивка радиомодуля выпуска              | число      |
| `radioAvailable`    | Доступна более новая прошивка радиомодуля | логический |
| `url`               | Страница выпуска                          | нить       |
| `checked`           | Последняя проверка                        | число      |

### `aps.<key>.display.*`

| Состояние     | Значение                        | Тип   |
| ------------- | ------------------------------- | ----- |
| `mac`         | MAC дисплея                     | нить  |
| `alias`       | Имя дисплея                     | нить  |
| `contentMode` | Содержимое дисплея              | число |
| `lastSeen`    | Дисплей последний раз был виден | число |

### `aps.<key>.cmd.*`

| Состояние  | Значение                                                                                   | Тип                      |
| ---------- | ------------------------------------------------------------------------------------------ | ------------------------ |
| `reboot`   | Перезапустить точку доступа                                                                | логический, записываемый |
| `discover` | Поиск точек доступа (результат только в журнале, добавьте их на вкладке **Точки доступа**) | логический, записываемый |

### `aps.<key>.settings.*`

| Состояние       | Значение                              | Тип                         |
| --------------- | ------------------------------------- | --------------------------- |
| `alias`         | Имя                                   | строка, доступно для записи |
| `channel`       | Канал IEEE 802.15.4                   | число                       |
| `subghzchannel` | Канал суб-ГГц                         | число                       |
| `led`           | Яркость светодиода                    | число, доступно для записи  |
| `tft`           | Яркость TFT                           | число, доступно для записи  |
| `language`      | Язык содержимого                      | число, доступно для записи  |
| `maxsleep`      | Максимальное время сна (мин)          | число, доступно для записи  |
| `stopsleep`     | Более короткое ожидание при настройке | логический, записываемый    |
| `preview`       | Хранить предварительные изображения   | логический, записываемый    |
| `nightlyreboot` | Ночная перезагрузка                   | логический, записываемый    |
| `lock`          | Заблокировать список меток            | число, доступно для записи  |
| `ble`           | Bluetooth                             | логический                  |
| `sleeptime1`    | Без обновлений с (час)                | число, доступно для записи  |
| `sleeptime2`    | Без обновлений до (час)               | число, доступно для записи  |
| `wifipower`     | Мощность передачи Wi-Fi               | число                       |
| `timezone`      | Часовой пояс                          | строка, доступно для записи |
| `discovery`     | Обнаружение точек доступа             | число                       |
| `showtimestamp` | Показывать метку времени              | логический, записываемый    |
| `repo`          | Репозиторий обновлений                | нить                        |
| `env`           | Среда обновлений                      | нить                        |

## Теги

### `tags.<MAC>.info.*`

| Состояние        | Значение                            | Тип        |
| ---------------- | ----------------------------------- | ---------- |
| `mac`            | MAC                                 | нить       |
| `hwType`         | Тип аппаратного обеспечения         | число      |
| `model`          | Модель                              | нить       |
| `width`          | Ширина                              | число, px  |
| `height`         | Высота                              | число, px  |
| `palette`        | Цветовая палитра                    | нить       |
| `hasLed`         | Есть светодиод                      | логический |
| `hasButton`      | Есть кнопка                         | логический |
| `hasNfc`         | Есть NFC                            | логический |
| `firmware`       | Прошивка метки                      | нить       |
| `firmwareLatest` | Предлагаемая прошивка метки         | число      |
| `firmwareUpdate` | Доступна более новая прошивка метки | логический |

### `tags.<MAC>.status.*`

| Состояние             | Значение                                                                                                                                                                                 | Тип            |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| `available`           | Доступна                                                                                                                                                                                 | логический     |
| `unreachable`         | Недоступна (всегда противоположна `available`, начиная с версии 0.6.0)                                                                                                                   | логический     |
| `lastSeen`            | Последняя отметка                                                                                                                                                                        | число          |
| `noCheckin`           | Нет отчета в течение долгого времени после ожидаемой отметки                                                                                                                             | логический     |
| `nextCheckin`         | Следующая отметка                                                                                                                                                                        | число          |
| `nextUpdate`          | Следующее обновление                                                                                                                                                                     | число          |
| `battery`             | Батарея                                                                                                                                                                                  | число, %       |
| `batteryVoltage`      | Напряжение батареи                                                                                                                                                                       | число, V       |
| `lowBat`              | Низкий заряд батареи                                                                                                                                                                     | логический     |
| `rssi`                | Сигнал                                                                                                                                                                                   | число, dBm     |
| `lqi`                 | Качество связи                                                                                                                                                                           | число          |
| `temperature`         | Температура                                                                                                                                                                              | число, °C      |
| `pending`             | Ожидающие задания                                                                                                                                                                        | число          |
| `updateCount`         | Передачи                                                                                                                                                                                 | число          |
| `wakeupReason`        | Причина пробуждения                                                                                                                                                                      | число          |
| `linkAp`              | Связанная точка доступа                                                                                                                                                                  | нить           |
| `drawingAp`           | Точка доступа для отрисовки (сообщенная)                                                                                                                                                 | нить           |
| `suggestedDrawingAp`  | Предлагаемая точка доступа для отрисовки (путь радиосвязи изменился)                                                                                                                     | нить           |
| `ledActive`           | Правило светодиода активно (только при наличии светодиода, с версии 0.9.0)                                                                                                               | логический     |
| `ledMinutesToday`     | Минут, в течение которых светодиод сегодня мигал по правилу                                                                                                                              | число, мин     |
| `batteryForecast`     | Батарея прослужит (месяцев), без значения, если нет числа, см. [Прогноз батареи](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#battery-forecast) (с версии 0.10.0) | число, месяцев |
| `batteryForecastMin`  | Батарея прослужит не менее (месяцев), нижняя граница диапазона                                                                                                                           | число, месяцев |
| `batteryForecastMax`  | Батарея прослужит не более (месяцев), верхняя граница диапазона                                                                                                                          | число, месяцев |
| `batteryForecastText` | Прогноз в виде текста на языке системы, также текст шага или «нет оценки» с указанием причины                                                                                            | нить           |
| `batteryChanged`      | Время последней обнаруженной замены батареи                                                                                                                                              | число          |
| `signalCheck`         | Проверка радиосвязи: `ok`, `weak` или `unknown`, см. [Проверка радиосвязи](/#/docs/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md#radio-check)                              | нить           |
| `weakSignal`          | Слабая радиосвязь (`signalCheck` составляет `weak`)                                                                                                                                      | логический     |
| `rssiMedian`          | Медиана сигнала за 7 дней                                                                                                                                                                | число, dBm     |

### `tags.<MAC>.settings.*`

| Состояние         | Значение                                                                                                                                                                                                                      | Тип                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `alias`           | Имя                                                                                                                                                                                                                           | строка, доступно для записи |
| `contentMode`     | Тип содержимого                                                                                                                                                                                                               | число, доступно для записи  |
| `modeConfig`      | Параметры содержимого                                                                                                                                                                                                         | строка, доступно для записи |
| `rotate`          | Поворот в четвертях оборота: 0 или 2 (180°), для квадратных меток также 1 и 3. Для макета с [поворотным креплением](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#mount-a-tag-turned) - направление крепления | число, доступно для записи  |
| `lut`             | Режим обновления                                                                                                                                                                                                              | число, доступно для записи  |
| `invert`          | Инвертировать цвета                                                                                                                                                                                                           | логический, записываемый    |
| `drawingAp`       | Точка доступа для отрисовки (настройка)                                                                                                                                                                                       | строка, доступно для записи |
| `drawingApWanted` | Желаемая точка доступа для отрисовки (с следующей отправкой)                                                                                                                                                                  | строка, доступно для записи |
| `buttons`         | Действия кнопок (JSON, только при наличии кнопки, с версии 0.9.0)                                                                                                                                                             | строка, доступно для записи |
| `led`             | Правило светодиода (JSON, только при наличии светодиода, с версии 0.9.0)                                                                                                                                                      | строка, доступно для записи |

### `tags.<MAC>.content.*`

| Состояние         | Значение                                                                                                                                                                                        | Тип                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `source`          | Источник содержимого                                                                                                                                                                            | нить                        |
| `layout`          | Макет                                                                                                                                                                                           | строка, доступно для записи |
| `params`          | Параметры макета                                                                                                                                                                                | строка, доступно для записи |
| `trigger`         | Курок                                                                                                                                                                                           | строка, доступно для записи |
| `state`           | Состояние содержимого                                                                                                                                                                           | нить                        |
| `path`            | Передача                                                                                                                                                                                        | нить                        |
| `bytes`           | Размер содержимого                                                                                                                                                                              | число, Б                    |
| `elements`        | Элементы                                                                                                                                                                                        | число                       |
| `renderEstimate`  | Оценочное время отрисовки                                                                                                                                                                       | число, с                    |
| `sendsToday`      | Отправок сегодня                                                                                                                                                                                | число                       |
| `sendsTodayAuto`  | Автоматические отправки за сегодня (часть `sendsToday`, остальные отправлены вручную: проба, редактор, команда)                                                                                 | число                       |
| `sendsTodayPress` | Изображения после нажатия кнопки сверх дневного лимита за сегодня (только при наличии кнопки)                                                                                                   | число                       |
| `lastSent`        | Последняя отправка                                                                                                                                                                              | число                       |
| `lastShown`       | Последний показ                                                                                                                                                                                 | число                       |
| `expectedAt`      | Ожидаемое отображение                                                                                                                                                                           | число                       |
| `lastError`       | Последняя ошибка                                                                                                                                                                                | нить                        |
| `warning`         | Подсказка о содержимом                                                                                                                                                                          | нить                        |
| `turned`          | Изображение на метке повернуто на 90° для монтажа                                                                                                                                               | логический                  |
| `pages`           | Страницы со 2 по 8 в формате JSON (с версии 0.10.0), см. [Страницы](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md)                                                             | строка, доступно для записи |
| `page`            | Показываемая страница (0 = неизвестно); запись меняет страницу                                                                                                                                  | число, доступно для записи  |
| `pageCount`       | Количество страниц                                                                                                                                                                              | число                       |
| `pageName`        | Название показываемой страницы                                                                                                                                                                  | нить                        |
| `notice`          | Текущее уведомление в формате JSON (с версии 0.10.0), пусто при отсутствии уведомления, см. [Уведомление](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md#states) | нить                        |
| `noticesToday`    | Уведомления за сегодня (с версии 0.10.0)                                                                                                                                                        | число                       |

### `tags.<MAC>.cmd.*`

| Состояние   | Значение                                                                                                                                                                                         | Тип                         |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| `send`      | Отрисовать и отправить сейчас                                                                                                                                                                    | логический, записываемый    |
| `refresh`   | Перерисовать                                                                                                                                                                                     | логический, записываемый    |
| `clear`     | Очистить очередь                                                                                                                                                                                 | логический, записываемый    |
| `reboot`    | Перезапустить метку                                                                                                                                                                              | логический, записываемый    |
| `scan`      | Сканировать каналы                                                                                                                                                                               | логический, записываемый    |
| `deepSleep` | Глубокий сон                                                                                                                                                                                     | логический, записываемый    |
| `led`       | Мигание светодиода (JSON, только при наличии светодиода, с версии 0.9.0), см. [Светодиод из скриптов](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#led-from-scripts) | строка, доступно для записи |
| `ledStop`   | Остановить светодиод (только при наличии светодиода, с версии 0.9.0)                                                                                                                             | логический, записываемый    |
| `pageNext`  | Следующая страница (с версии 0.10.0)                                                                                                                                                             | логический, записываемый    |
| `pagePrev`  | Предыдущая страница (с версии 0.10.0)                                                                                                                                                            | логический, записываемый    |
| `pageHome`  | Страница плана (с версии 0.10.0)                                                                                                                                                                 | логический, записываемый    |
| `notice`    | Показать уведомление (текст или JSON, пустое значение завершает его, с версии 0.10.0)                                                                                                            | строка, доступно для записи |

### `tags.<MAC>.events.*`

Только для меток с кнопкой (`nfc` с первым событием), с версии 0.9.0, см. [Кнопки и светодиод](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md#buttons).

| Состояние            | Значение                                                                                   | Тип                        |
| -------------------- | ------------------------------------------------------------------------------------------ | -------------------------- |
| `button1`, `button2` | Время последнего нажатия этой кнопки; `button3` до `button10` появляются с первым нажатием | число                      |
| `lastButton`         | Последняя кнопка                                                                           | число                      |
| `buttonCount`        | Нажатия кнопок (счетчик по всем кнопкам)                                                   | число                      |
| `acknowledged`       | Последнее подтверждение                                                                    | число, доступно для записи |
| `nfc`                | Телефон приложен к метке                                                                   | число                      |
| `imageDue`           | Изображение после нажатия еще не отправлено                                                | логический                 |
| `lastError`          | Последняя ошибка действия, пусто после нажатия без ошибок                                  | нить                       |

### `tags.<MAC>.preview.*`

| Состояние    | Значение                                                                       | Тип        |
| ------------ | ------------------------------------------------------------------------------ | ---------- |
| `url`        | Собственное предварительное изображение                                        | нить       |
| `apUrl`      | Предварительное изображение точки доступа                                      | нить       |
| `apError`    | Причина отсутствия предварительного изображения точки доступа                  | нить       |
| `pixelMatch` | Собственное изображение совпадает с предварительным изображением точки доступа | логический |

## Примечания к отдельным состояниям

- `tags.<MAC>.content.trigger` и `content.params` - это тексты в формате JSON. Проще задавать их в [диалоге метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog). Примеры для триггера: `{"mode":"change","debounceSec":10}`, `{"mode":"interval","cron":"0 5 * * *"}` или `{"mode":"command"}`. Другие ключи и их соответствие в диалоге: `intervalMin` (Интервал, от 1 до 10080; для `interval` ровно один из `intervalMin` и `cron`), `minIntervalMin` (Минимальный интервал), `maxPerDay` (Не более в день), `quiet` (Время тишины, `{"from":"22:00","to":"06:00"}`), `timeOnly` (Один только время запускает), `watch` (Запускающие состояния, список ID, только для `change`). Адаптер отклоняет неизвестные ключи.
- `tags.<MAC>.content.state`: `waiting` (адаптер придерживает новый результат, например из-за открытой передачи, минимального интервала или времени тишины, и отправляет его позже), `sent` (отправлено на точку доступа, метка еще не получила его), `shown` (показано), `error`.
- `tags.<MAC>.content.source`: `ap` (метка показывает содержимое точки доступа, триггеры ничего не отправляют) или `layout` (макет адаптера). Переключается на `layout` после первой отправки макета или при нажатии **Сохранить назначение**.
- `aps.<key>.info.online` и `tags.<MAC>.status.available` (роль `indicator.reachable`) с версии 0.6.0 имеют каждый партнёра с противоположным значением: `info.unreachable` и `status.unreachable` (роль `indicator.maintenance.unreach`). Метка считается недоступной, если её проверка активности просрочена более чем на **Tag offline after overdue check-in (min)**. После обновления до версии 0.6.0 адаптер при запуске создаёт новые состояния для всех существующих меток и точек доступа и устанавливает их в значение, противоположное старому; метка без значения в `status.available` остаётся без значения в `status.unreachable` до первой синхронизации с точками доступа.
- `tags.<MAC>.content.warning`: `layoutMissing: <id>` (назначенный макет больше не существует) и/или
  `missing: <ids>; noValue: <ids>` (состояния без объекта или без значения) и/или `qr: <reasons>` ([QR-код](/#/docs/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md#if-the-code-is-missing) отсутствует или его трудно прочитать).
- `tags.<MAC>.cmd.send` отправляется даже без изменения содержимого. Такая отправка учитывается в дневном лимите и отбрасывается, если лимит превышен.
- `tags.<MAC>.settings.buttons` и `settings.led` - это JSON-тексты. Проще задать их в [диалоге метки](/#/docs/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md). Примеры: `{"1":{"acknowledge":true,"set":{"id":"0_userdata.0.light","mode":"toggle"}},"2":{"set":{"id":"0_userdata.0.scene","mode":"value","value":3}}}` и `{"when":{"source":{"state":"0_userdata.0.alarm"},"op":"==","value":true},"color":"#ff0000","maxMinutesPerDay":240,"quiet":true}`. Адаптер отклоняет некорректные записи с предупреждением и восстанавливает прежнее значение.
- `tags.<MAC>.settings.drawingApWanted`: точка доступа, которая должна начать рисовать со следующей отправки. Допускается только точка доступа, к которой привязана метка.