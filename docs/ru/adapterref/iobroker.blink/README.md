---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.blink/README.md
title: ioBroker.blink
hash: +VZKgTfcOXp6MR5Sr6R8/TTwmQOEgvjzXnNUDhuzFAU=
---
![Логотип](../../../en/adapterref/iobroker.blink/admin/blink.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.blink.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.blink.svg)
![Количество установок](https://iobroker.live/badges/blink-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/blink-stable.svg)

# IoBroker.blink
## Адаптер blink для ioBroker
Адаптер ioBroker для камер Blink.

## Поддерживаемые устройства
Этот адаптер предназначен для домашних камер видеонаблюдения Blink и связанных с учетной записью Blink устройств.

Веб-сайт производителя: [Мигание](https://blinkforhome.com/) Обзор устройства: [Продукты Blink](https://blinkforhome.com/products) Поддержка / документация по устройству: [Blink Поддержка](https://support.blinkforhome.com/)

Этот адаптер не связан с Blink или Amazon, не поддерживается ими и не одобрен ими.

## Начало работы
Установка через интерфейс администратора ioBroker ----------------------------------------------------------------------------------------- Заполните ваши учетные данные: <img width="2356" height="880" alt="image" src="https://github.com/user-attachments/assets/cdc22784-309f-4514-bfe4-abb93625958c" /> ----------------------------------------------------------------------------------------- <img width="2364" height="1044" alt="image" src="https://github.com/user-attachments/assets/fc9e9a79-f512-4675-b0f0-e6a998a91894" /> -----------------------------------------------------------------------------------------

## Возможности
- Подключается к Blink Cloud
- Опрашивает статус камер и модуля синхронизации
- Поддерживает ручные снимки с проверкой актуальности JPEG
- Хранит актуальные снимки в хранилище ioBroker для VIS
- Сохраняет подтверждённые временные метки захвата снимков
- Извлекает снимки движения из загруженных записей MP4 с помощью ffmpeg
- Поддерживает необязательные фотографии с движением в уведомлениях Telegram
- Скачивает последнее доступное облачное видео
- Позволяет включать или выключать обнаружение движения
- Поддерживает состояния предупреждений о заряде батареи и уведомления
- Поддерживает состояния Smart Detection для классифицированных событий движения (работает только в платных облачных сервисах)
- Поддерживает облачные записи и клипы из локального хранилища Sync Module 2 (USB) и Sync Module XR (microSD), включая оптимизированный опрос манифеста
- Для работы скрипта требуется установленный ffmpeg и большой объём ресурсов, если у вас много камер, поэтому он лишь частично подходит для Raspberry Pi (минимум 4 ГБ, чем больше, тем лучше)
- первоначальный выпуск для просмотра в реальном времени с помощью javascript для каждой камеры - необходимый javascript устанавливается автоматически - кроме старой XT2, так как она использует другой видеопоток
- Экспериментальная нативная сессия LiveView (не требуются вспомогательный JavaScript-модуль и ffmpeg) через `commands.start_live` / `commands.stop_live`, см. "Реальная сессия LiveView" ниже

<img width="1388" height="414" alt="image" src="https://github.com/user-attachments/assets/f6446647-c3d5-4cc2-b7e7-1b2a3686424a" />

## Адаптер Blink: Datapoints
Обзор всех точек данных, предоставляемых кастомизированным адаптером `blink.0`.
Статус: после рефакторинга для облачной истории с резервным хранением в локальном хранилище, а также экспериментальной нативной сессии LiveView, добавленной в v0.0.37/0.0.38.

## Соглашения
- `<CamID>` - числовой ID камеры (например, `1754227`). Также используется в имени MP4-файла.
- `<NetID>` - Сетевой ID модуля синхронизации / домашней сети (например, `174553`).
- `<N>` - индекс слота в истории видео: **0 = самый новый** клип, **9 = самый старый**.

Все файлы MP4 и снимки хранятся в настроенном каталоге снимков (по умолчанию: `/opt/iobroker/iobroker-data/blink/`).

---

## Глобальные переменные адаптера
| Точка данных | Тип | Описание |
|---|---|---|
| `blink.0.info.connection` | boolean | `true`, если адаптер имеет действительную сессию с облаком Blink. |
| `blink.0.info.account_id` | string | ID учетной записи Blink, используется внутренне, чтобы необязательный вспомогательный скрипт LiveView мог найти нужную учетную запись. |

---

## Точки данных камеры
Каждая камера получает собственный канал `blink.0.cameras.<CamID>` со следующими подструктурами.

### `info` - Мастер-данные
| Точка данных | Тип | Описание |
|---|---|---|
| `info.name` | строка | Отображаемое имя из приложения Blink (например, "Driveway", "Patio"). |
| `info.serial` | string | Серийный номер камеры. |
| `info.type` | string | Модель камеры / тип API Blink (`camera`, `owl`, `mini`, `doorbell`). |
| `info.account_id` | string | ID аккаунта Blink, дублируется для каждой камеры для вспомогательного скрипта LiveView. |
| `info.account_id` | string | ID учётной записи Blink, дублируется для каждой камеры для вспомогательного скрипта LiveView. |

### `status` - Текущее состояние датчика
| Точка данных | Тип | Описание |
|---|---|---|
| `status.armed` | boolean | Камера на охране (следует за режимом сети). |
| `status.battery_raw` | число | Необработанное значение датчика до преобразования. |
| `status.battery_text` | string | Понятная человеку заметка, например `not available` для моделей без батареи. |
| `status.battery_volt` | number | Напряжение батареи в вольтах (единица измерения `V`). |
| `status.temperature` | число | Температура датчика камеры в °C (единица измерения `°C`). |
| `status.temperature_f` | number | Температура в °F (единица измерения `°F`). |
| `status.temperature_text` | string | Температура в виде отформатированного текста, например `not available` для моделей без датчика. |
| `status.wifi_strength` | число | Уровень сигнала Wi-Fi в дБм (единица измерения `dBm`). |
| `status.motion_detect_enabled` | boolean | Обнаружение движения на камере включено/выключено (только для чтения, отражает текущее значение; для изменения используйте `commands.motion_detect`). |
| `status.last_update` | string | Временная метка последнего обновления статуса (формат ISO). |
| `status.last_update` | string | Временная метка последнего обновления статуса (формат ISO). |

#### Умное обнаружение (только при активной подписке Blink)
Извлечено из **самого свежего облачного клипа** камеры:

| Точка данных | Тип | Описание |
|---|---|---|
| `status.smart_detection` | boolean | В последнем клипе есть хотя бы одно срабатывание smart-detect. |
| `status.detection_type` | строка | Список обнаруженных типов, разделенных запятыми. |
| `status.motion_source` | string | Триггер для клипа: `pir`, `cv_motion` и т. д. |
| `status.person_detected` | boolean | Человек обнаружен. |
| `status.vehicle_detected` | boolean | Обнаружено транспортное средство. |
| `status.animal_detected` | boolean | Животное обнаружено. |
| `status.package_detected` | boolean | Пакет обнаружен. |
| `status.package_detected` | boolean | Пакет обнаружен. |

### `battery` - Расширенный статус батареи
Используется для предотвращения повторных уведомлений.

| Точка данных | Тип | Описание |
|---|---|---|
| `battery.low` | boolean | Заряд батареи критически низкий. |
| `battery.lastMessage` | string | Текст последнего отправленного предупреждения о низком заряде батареи (например, через Pushover/Telegram). |
| `battery.lastWarning` | string | Временная метка последнего предупреждения о низком заряде батареи (ISO). |
| `battery.lastWarning` | string | Временная метка последнего предупреждения о низком заряде батареи (ISO). |

### `live` - Снимок и прямая трансляция
| Точка данных | Тип | Описание |
|---|---|---|
| `live.file` | string | Абсолютный путь к последнему снимку (snapshot) на диске. |
| `live.image_url` | string | URL актуального JPEG-изображения, сохранённого в хранилище ioBroker для VIS, с параметром, предотвращающим кэширование. |
| `live.mime_type` | строка | MIME-тип снимка (например, `image/jpeg`). |
| `live.timestamp` | string | Подтвержденное время съемки свежей миниатюры Blink, если доступно; иначе пусто. |
| `live.stream_active` | boolean | MJPEG-поток в реальном времени (вспомогательный элемент web-grid), который в данный момент опрашивается. |
| `live.stream_url` | string | URL активного MJPEG-потока (вспомогательный компонент web-grid, срок действия ограничен TTL). |
| `live.mode` | string | Режим экспериментальной нативной сессии LiveView (например, `idle`, название активного режима). |
| `live.active` | boolean | `true`, пока выполняется нативная сессия LiveView (`commands.start_live`). |
| `live.url` | string | URL для воспроизведения текущей нативной сессии LiveView. |
| `live.expires_at` | string | Временная метка истечения срока действия текущей native-сессии LiveView (ISO). |
| `live.last_error` | string | Последняя ошибка из нативной сессии LiveView, если она есть. |
| `live.session_id` | string | ID текущей нативной сессии LiveView. |
| `live.backend` | строка | Бэкенд, используемый для обслуживания нативной сессии LiveView. |
| `live.unsupported` | boolean | `true`, если эта модель камеры не поддерживает нативную сессию LiveView (например, старые XT/XT2). В этом случае `commands.start_live` не оказывает никакого действия. |
| `live.unsupported` | boolean | `true`, если эта модель камеры не поддерживает собственную сессию LiveView (например, старые XT/XT2). В этом случае `commands.start_live` не имеет никакого эффекта. |

### `video` - Текущее видео
Самое новое видео для камеры. Облако выбирается автоматически в первую очередь; при необходимости используется локальное хранилище (USB-накопитель Sync Module 2).

| Точка данных | Тип | Описание |
|---|---|---|
| `video.file` | string | Абсолютный путь к файлу MP4 (`<CamID>_latest.mp4`). |
| `video.id` | string | Уникальный идентификатор клипа из Blink API. |
| `video.size` | number | Размер файла в байтах. |
| `video.ready` | boolean | Файл был успешно загружен и пригоден для воспроизведения. |
| `video.lastError` | строка | Последняя ошибка загрузки. `""` = ok, в противном случае сообщение, например `no video available`. |
| `video.snapshot_url` | string | URL VIS для кадра JPEG, извлечённого из загруженной записи движения. |
| `video.snapshot_timestamp` | string | Время создания motion JPEG (ISO). |
| `video.snapshot_timestamp` | string | Время создания motion JPEG-изображения (ISO). |

### `video.history.0` … `video.history.9` - Кольцевая галерея
Каждая камера имеет **10 слотов**, которые содержат 10 последних клипов.
**Слот 0 - самый новый клип**, слот 9 - самый старый. При каждом новом клипе слоты автоматически сдвигаются, и самый старый выпадает.

| Точка данных | Тип | Описание |
|---|---|---|
| Абсолютный путь к MP4-файлу (`<CamID>_history_<N>.mp4`). Постоянное имя файла для каждого слота ⇒ стабильные URL в VIS. |
| `video.history.<N>.timestamp` | string | Временная метка содержимого клипа (ISO). |
| `video.history.<N>.source` | string | Источник клипа: `cloud` или `local_storage`. Пусто, если слот не используется. |
| `video.history.<N>.source` | string | Источник видеоклипа: `cloud` или `local_storage`. Пусто, если слот не используется. |

### `commands` - Триггерные точки данных
Установка в `true` → действие выполняется, адаптер автоматически сбрасывается в `false`. (`commands.motion_detect` - единственное исключение: это постоянный переключатель вкл/выкл, а не триггер с самосбросом.)

| Точка данных | Тип | Действие |
|---|---|---|
| `commands.snapshot` | boolean | Запрашивает новый снимок (сохраняется как состояние в кодировке Base64). |
| `commands.fetch_video` | boolean | Загрузить последнее видео. Умная логика: сначала облако, затем локальное хранилище в качестве резервного варианта. |
| `commands.live_request` | boolean | Открывает MJPEG-поток в реальном времени (вспомогательный элемент web-grid, TTL ~60 с). |
| `commands.start_live` | boolean | Запустить экспериментальный нативный сеанс LiveView (не требуются JavaScript-помощник и ffmpeg). Результат появится в `live.url` / `live.mode` / `live.session_id`. |
| `commands.stop_live` | boolean | Остановить нативный сеанс LiveView, запущенный через `commands.start_live`. |
| `commands.motion_detect` | boolean | Переключает обнаружение движения на камере (постоянный переключатель, не возвращается в исходное состояние автоматически). |
| `commands.clear_session` | boolean | Очищает сессию авторизации (в случае проблем со входом). |
| `commands.clear_session` | boolean | Очищает сессию авторизации (в случае проблем с входом). |

---

## Модуль синхронизации / сеть
Каждый модуль синхронизации получает собственный канал `blink.0.sync.<NetID>`. **Примечание:** путь к состоянию использует `network_id`, а не фактический идентификатор устройства модуля синхронизации.

### `info` - Мастер-данные
| Точка данных | Тип | Описание |
|---|---|---|
| `info.name` | string | Название сети (например, "Home"). |
| `info.serial` | string | Серийный номер модуля синхронизации. |

### `status` - Состояние
| Точка данных | Тип | Описание |
|---|---|---|
| `status.armed` | boolean | Сеть поставлена на охрану (включает обнаружение движения на всех камерах). |
| `status.last_update` | string | Метка времени последнего обновления (ISO). |

### `commands` - Триггер
| Точка данных | Тип | Действие |
|---|---|---|
| `commands.armed` | boolean | Устанавливает для всей сети состояние «под охраной» (`true`) или «снята с охраны» (`false`). Влияет на все камеры в этой сети. |

---

## Структура файлов в каталоге снимка
Путь по умолчанию: `/opt/iobroker/iobroker-data/blink/`

| Файл | Описание |
|---|---|
| `<CamID>_latest.mp4` | Последнее видео с камеры (см. `video.file`). |
| `<CamID>_snapshot.jpg` | Последний снимок, если сохранён через `commands.snapshot_file`. |
| `<CamID>_snapshot.jpg` | Последний снимок, если он сохранён через `commands.snapshot_file`. |

Имена файлов постоянны для каждого слота, а содержимое меняется при ротации. Для встраивания в веб добавьте cache-buster в строку запроса (`?t={timestamp}`), чтобы браузер действительно загружал новый файл.

---

### Необязательный видеоархив
Адаптер может копировать загруженные MP4-клипы в отдельный каталог архива, например в смонтированный путь NAS. Архив является необязательным и по умолчанию отключен.

Настройки архивирования задаются в интерфейсе администратора адаптера:

* `Enable video archive`: позволяет копировать загруженные MP4-клипы в каталог архива.
* `Archive directory`: абсолютный путь к архивным MP4-файлам, например `/opt/iobroker/iobroker-data/blink-archive`.
* `Create camera subfolders`: создает одну подпапку архива для каждой камеры.
* `Maximum archive clips per camera in grid`: ограничивает количество архивных клипов, показываемых для каждой камеры в веб-сетке.

Когда архив включен, адаптер также добавляет в архив задним числом существующие локальные файлы MP4 из текущего состояния видео и истории видео. Сетка камер показывает архивированные клипы под кнопкой навигации `Archive`, отсортированные по временной метке клипа и без дубликатов по ID клипа.

### Архив календаря (v0.0.44)
Дополнительная веб-сетка Blink предоставляет календарь для просмотра архивных записей. Откройте представление **Архив** камеры, чтобы получить доступ к её записям.

- Переключайтесь между месяцами, чтобы найти записи.
- Дни, содержащие архивные видео, выделяются.
- Выберите день, чтобы отобразить его записи.
- Просматривайте записи с помощью элементов управления навигацией по видео.
- Переход между страницами, когда за один день много записей.
- Вернуться к календарю или к текущему виду камеры.

Календарь может просматривать полный доступный архив. Настройка `Maximum archive clips per camera in grid` по-прежнему ограничивает записи, которые изначально включаются в обзор камер; она не ограничивает календарь этим количеством записей.

Архивные файлы MP4 используют более короткие имена для вновь сохраняемых записей.

`2026-11-28_20-36-35+0100_2091871_e0dca3cb_7713308626263669000.mp4`

Имя файла содержит локальную метку времени записи с указанием смещения UTC, ID камеры, сокращённый хеш SHA-256 и ID видео.

Адаптер внутренне использует полный хеш содержимого для проверки дубликатов. Существующие длинные имена файлов архивов по-прежнему поддерживаются и не требуют переименования.

Запись в архив использует эксклюзивное создание файлов и маркеры резервирования, чтобы не перезаписывать существующие видео и не допускать появления неполных копий. Если запись завершается с ошибкой, неполный файл и его маркер резервирования могут остаться для диагностики. Такие файлы нельзя удалять вслепую.

Каталог архива может находиться на смонтированном сетевом хранилище, при условии что процесс ioBroker имеет необходимые права доступа.

### Автоматические обновления сетки (v0.0.45)
Адаптер Blink автоматически проверяет установленный скрипт видеосетки при запуске адаптера.

- Немодифицированные grid-скрипты, поставляемые с версиями адаптера 0.0.42,

Версии 0.0.43 и 0.0.44 можно обновить автоматически.

- Адаптер проверяет исходный код скрипта с помощью SHA-256 перед

заменяя существующий скрипт.

- Вручную изменённые скрипты сохраняются и не перезаписываются.
- Скрипты без маркера версии не перезаписываются.
- Состояние включения скрипта и существующие настройки сохраняются.
- Новые или обновлённые скрипты получают SHA-256 исходного кода

маркер для защиты будущих пользовательских настроек.

Скрипт grid управляется через базу данных объектов ioBroker под `script.js.common.blink-video-url-server`.

Если автоматическое обновление пропущено, проверьте журнал адаптера Blink перед тем, как заменять скрипт вручную.

**Важно: личные настройки сетки**

Если вы вручную заменяете или переустанавливаете скрипт video grid, личные значения конфигурации, введенные непосредственно в его исходном коде JavaScript, могут потребоваться повторно после этого. Сделайте резервную копию своих индивидуальных настроек перед ручной заменой скрипта.

Автоматические обновления сохраняют вручную изменённые скрипты, пропуская их замену. Существующая конфигурация адаптера не сбрасывается.

Следующие состояния статуса архива создаются в `blink.0.archive`:

| Состояние | Тип | Описание |
| --- | --- | --- |
| `archive.enabled` | boolean | Показывает, включен ли архив в настройках адаптера. |
| `archive.directory` | строка | Показывает настроенный каталог архива. |
| `archive.lastFile` | string | Исходный MP4-файл, который был последним обработан для архивирования. |
| `archive.lastTarget` | string | Путь к целевому архиву последнего успешно скопированного MP4-файла. |
| `archive.lastSuccess` | string | Временная метка последней успешной копии архива. |
| `archive.lastError` | string | Последнее сообщение об ошибке архива, если есть. |
| `archive.lastError` | string | Последнее сообщение об ошибке архива, если есть. |

Состояния статуса архива доступны только для чтения и служат индикаторами статуса. Измените настройки архива в конфигурации адаптера, а не записывайте значения в эти состояния.
---

## Советы по интеграции VIS
Для **предпросмотра в реальном времени** в VIS:

```
{cameras.1754227.video.file}      → absolute path
{cameras.1754227.video.timestamp} → use for cache-busting
{cameras.1754227.video.ready}     → if false, show a "no video" hint
{cameras.1754227.video.lastError} → if non-empty, show as error status
```

Для **галереи истории** слоты запроса 0-9 по отдельности:

```
{cameras.1754227.video.history.0.file}
{cameras.1754227.video.history.0.timestamp}
{cameras.1754227.video.history.0.source}
... through slot 9
```

`source = "cloud"` означает, что клип был получен напрямую из облака Blink (быстро, без загрузки через USB-накопитель).
`source = "local_storage"` означает, что клип был загружен с USB-накопителя Sync Module 2 через облако.

### Снимки в VIS и Telegram (v0.0.40)
Снимки в реальном времени сохраняются в виде файлов JPEG в хранилище ioBroker.
Используйте `blink.0.cameras.<CamID>.live.image_url` в виджете изображения VIS.
URL содержит параметр запроса, который предотвращает кэширование.

Снимок принимается как новый только после того, как изменились URL миниатюры и содержимое JPEG. `live.timestamp` содержит подтверждённое время съёмки, если оно доступно, в противном случае остаётся пустым.

Для загруженных записей движения адаптер извлекает JPEG-кадр с помощью `ffmpeg` и публикует его через `blink.0.cameras.<CamID>.video.snapshot_url`.

`video.snapshot_timestamp` записывает время создания JPEG-файла, но не обязательно время записи исходного видео.

Уведомления о движении могут при необходимости включать JPEG-изображение в виде фотографии Telegram. Эта опция настраивается в настройках адаптера.
Если извлечение кадра завершается с ошибкой, уведомления остаются независимыми от фотографии.

### Опрос локального хранилища (v0.0.40)
Для USB-накопителей Sync Module 2 и карт microSD Sync Module XR данные манифеста повторно используются для всех камер в одном цикле опроса.

Ответы HTTP 409, которые указывают, что команда manifest еще выполняется, опрашиваются с интервалом в пять секунд и тайм-аутом 60 секунд. Ответы HTTP 409 "System is busy" обрабатываются отдельно с использованием периода ожидания (cooldown).

Доступ к видео через облако по-прежнему доступен в качестве резервного варианта.

Повторяющиеся сообщения о занятости при получении живого снимка (live snapshot) ограничены одним сообщением уровня INFO на камеру в течение десяти минут. Последующие сообщения записываются на уровне DEBUG, пока успешный снимок не сбросит это ограничение.

## Заметки
- Предупреждения для устройств с батарейным питанием обрабатываются через состояния `battery.*`.
- Устройства без встроенной батареи, например Mini, Owl, PanTilt и подобные им, исключаются из предупреждений о батарее.
- В этом случае `battery.lastMessage` получает значение `no built in battery`.
- Состояния живых изображений обновляются при получении снимка или при включении живых снимков.
- Состояния MJPEG-потока актуальны только в том случае, если потоковая передача включена в конфигурации адаптера.
Состояния нативной сессии LiveView (`live.mode`, `live.active`, `live.url`, …) не зависят от вспомогательной функции web-grid на основе MJPEG. Перед вызовом `commands.start_live` на более старых моделях камер проверьте `live.unsupported`.
- Состояния Smart Detection обновляются, когда из Blink Cloud доступны классифицированные метаданные движения.

## Необязательная веб-сетка LiveView
Адаптер может по желанию установить и обновить вспомогательный скрипт для веб-сетки LiveView.

Этот вспомогательный скрипт создаётся в пространстве имён адаптера JavaScript ioBroker следующим образом:

```text
script.js.common.blink-video-url-server
```

Это сделано намеренно и используется только для необязательной функции помощника веб-таблиц и LiveView. Существующие пользовательские скрипты с тем же ID объекта могут быть перезаписаны. Если вы поддерживаете изменённую версию этого скрипта, создайте резервную копию перед включением или обновлением этой функции.

> **Примечание:** Этот помощник web-grid - отдельная функция, независимая от нативной сессии LiveView, описанной выше (`commands.start_live` / `live.url`). Для нативной сессии не требуются адаптер JavaScript или `ffmpeg`, и она рекомендуется в качестве отправной точки, если вам нужна только прямая ссылка на видеопоток одной камеры в VIS или другой интеграции.

### Требования
Для веб-сетки LiveView требуется:

* адаптер JavaScript для ioBroker
* `ffmpeg` установлен на хост-системе и доступен в `PATH`
* поддерживаемые камеры Blink, использующие текущий процесс LiveView IMMI/MCLV
* сетевой доступ с хоста ioBroker к облачным сервисам Blink

В системах Debian/Ubuntu `ffmpeg` обычно можно установить с помощью:

```bash
sudo apt update
sudo apt install ffmpeg
```

### Совместимость камер
Не все поколения камер Blink предоставляют один и тот же процесс LiveView.

Камеры, использующие текущий процесс IMMI/MCLV LiveView, можно преобразовать в HLS-поток для веб-сетки. Старые камеры на базе XT/XT2/LFR могут не предоставлять пригодный поток этим методом. В таком случае адаптер определяет неподдерживаемое состояние LiveView и отключает кнопку LiveView для этой камеры, вместо того чтобы запускать неработающий поток. Тот же флаг `live.unsupported` также применяется к нативному сеансу LiveView (`commands.start_live`).

### Примечания
Веб-сетка LiveView - это удобная функция. Основные функции адаптера, такие как вход в систему, обнаружение устройств, состояния движения, состояния батареи, миниатюры и загрузка видео, не требуют JavaScript-скрипта-помощника или `ffmpeg`.
Помощник веб-сетки LiveView поддерживается только в установках ioBroker на основе Linux. Он использует пути Linux и команды процессов, такие как `/opt/iobroker`, `/tmp`, `/usr/bin/node`, `nohup` и `pkill`. Основная функциональность адаптера не зависит от платформы, но функции веб-сетки LiveView требуют хост на Linux.

## ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ
Все названия и логотипы продуктов и компаний являются торговыми марками™ или зарегистрированными торговыми марками® их соответствующих владельцев. Их использование не подразумевает связи с этими владельцами или их дочерними компаниями и не означает одобрения с их стороны! Этот личный проект поддерживается в свободное время и не преследует коммерческих целей. Blink - торговая марка Amazon Technologies, Inc..

## Changelog

Older entries are available in CHANGELOG_OLD.md.

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.0.45 (2026-11-29)

- Fixed automatic updates of the Blink video grid when the
  adapter starts.
- Added SHA-256 verification before replacing existing scripts.
- Added compatibility checks for original grid scripts from
  versions 0.0.42, 0.0.43 and 0.0.44.
- Preserved manually modified scripts and existing settings.
- Added regression tests for safe grid installation and updates.

### 0.0.44 (2026-11-29)

- Added an archive calendar with month and day navigation.
- Added paginated browsing of archived recordings, including
  archives containing more than 50 videos.
- Introduced shorter archive filenames containing the local
  timestamp, UTC offset, camera ID, SHA-256 prefix and video ID.
- Improved duplicate handling and filename collision protection.
- Added reservation markers and safeguards against incomplete
  archive files and concurrent writes.
- Preserved compatibility with existing archived recordings.
- Added regression tests for calendar navigation, archive
  storage, filename parsing, duplicate detection and file safety.

### 0.0.43 (2026-11-28)

- Improved video archiving with local timestamps and UTC offsets,
  including daylight-saving transitions.
- Added SHA-256 duplicate detection and collision-safe filenames.
- Improved archive download security and temporary-file cleanup.
- Fixed counting of newly archived videos.

### 0.0.42 (2026-11-27)

- Fixed outdated Blink cloud video history and latest-video
  retrieval by switching to the v4 media API (issue #65).
- Updated cloud video retrieval for history synchronization
  and `fetch_video`.
- Preserved large pagination keys without JavaScript number
  precision loss and improved selection of the newest clips
  across API pages.
- Preserved additional cloud video metadata without assuming
  unsupported Smart Detection classifications.
- Restricted authenticated media downloads to trusted Blink
  HTTPS hosts and validated redirects.
- Retained local USB/microSD history fallback when cloud
  recordings are unavailable or cloud requests fail.
- Added regression tests for v4 responses, pagination,
  latest-video selection, download diagnostics and
  local-storage fallback.

### 0.0.41 (2026-11-26)

- Fixed video history updates when Blink returns HTTP 400/code 723
  (`Media corrupt`) for a cloud recording.
- Added a per-clip 24-hour retry cooldown while allowing valid
  recordings to continue synchronizing.
- Improved rollback of history MP4 files and ioBroker states.
- Added per-camera synchronization locking and persistent backup
  manifests. Leftover backups block further history changes until
  they are checked; automatic recovery is not included.
- Prevented snapshot cleanup from deleting active history files.
- Added automated regression tests for history handling and recovery
  safeguards.

### 0.0.40 (2026-11-01)
* Improved fresh snapshot verification and capture timestamps.
* Added live snapshot URLs for VIS through ioBroker storage.
* Added motion snapshots from MP4 recordings and optional Telegram photos.
* Reduced duplicate USB/microSD manifest requests.
* Improved HTTP 409 polling, cooldown handling and snapshot busy logging.
* Added regression tests for snapshots, manifest caching and HTTP 409 handling.

### 0.0.39 (2026-08-08)
* Automatically clears the cached Blink session once after HTTP 401/code 101 and retries the connection.
* Allows the clear session command even when the adapter is not connected.

### 0.0.38 (2026-07-13)
* Added units for temperature and battery voltage states.
* Removed duplicate detail roles for Fahrenheit temperature and secondary live URL states.

### 0.0.37 (2026-07-13)
* Fixed button command states to use `read: false` as required for `role: button`.
* Fixed object hierarchy by creating `cameras`, `sync`, `video.history` and video history slots as folders where they contain child objects.
* Fixed remaining English object names for smart detection and live URL states.
* Fixed device information roles for name, serial number and camera model states.
* Added dBm unit metadata for Wi-Fi signal strength states.

### 0.0.36 (2026-07-12)
* Fixed remaining admin checker warnings for archive translations.
* Normalized admin UI translation keys for streaming settings.
* Normalized English runtime labels and debug messages.
* Documented that the LiveView web grid helper requires Linux.

### 0.0.35 (2026-07-12)
* Fixed remaining admin checker warnings for archive translations.

## License

MIT License

Copyright (c) 2026 Pischleuder1 <pischleuder@gmx.de>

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