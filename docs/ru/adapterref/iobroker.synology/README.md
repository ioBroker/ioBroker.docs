---
chapters: {"pages":{"en/adapterref/iobroker.synology/README.md":{"title":{"en":"ioBroker Synology adapter"},"content":"en/adapterref/iobroker.synology/README.md"},"en/adapterref/iobroker.synology/docs/en/template.md":{"title":{"en":"2FA"},"content":"en/adapterref/iobroker.synology/docs/en/template.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.synology/README.md
title: ioBroker Synology адаптер
hash: Fh+NpXRdwElWBgsz0A3GDjpHsQb6xu1vkbX3V+JvwxE=
---
![Логотип](../../../en/adapterref/iobroker.synology/admin/synology.png)

![Количество установок](https://iobroker.live/badges/synology-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.synology.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.synology/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/synology/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.synology.svg)

# ioBroker Synology адаптер

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Описание

Этот драйвер позволяет получать данные и управлять вашим NAS-сервером Synology.

### Настройки двухфакторной аутентификации

Если вы используете 2FA в DSM6/7, см. инструкции [здесь](/#/docs/adapterref/iobroker.synology/docs/en/template.md). После первого отклонённого кода TOTP адаптер повторяет вход один раз с новым кодом. Если повторная попытка также отклонена, адаптер сообщает об ошибке аутентификации и прекращает опрос.

### Совместимость

Для работы этого адаптера требуется Node.js версии 24 или новее. Поддержка DSM 5 прекращена, поскольку текущие определения API Synology включают только DSM 6 и DSM 7. Существующие настройки DSM 5 не изменяются автоматически; перед запуском адаптера настройте поддерживаемую версию DSM.

### Перезагрузка и выключение

Начиная с версии 2.1.4, адаптер будет делать это через SSH, поэтому, пожалуйста, укажите порт SSH в настройках адаптера. Вы можете увидеть его в настройках Synology:![графика](https://user-images.githubusercontent.com/6681528/161436776-bd04b0c6-cfb2-47ab-9bee-7ea700575bbb.png)![графика](https://user-images.githubusercontent.com/6681528/161436897-174f3396-c2bb-4248-b91c-707005f7d2a8.png)

### sendMethod

Вы можете отправить любую команду (метод), задав объект sendMethod, например: Получение информации о станции видеонаблюдения — это метод getInfo без дополнительных параметров.

`{"method": "getInfo", "params": {}}`

### Предпросмотр камер в Device Manager

Камеры Surveillance Station отображаются в ioBroker Device Manager как карточки только для чтения. Admin 8.3.30 или новее (компоненты GUI Device Manager 10.2.0+) показывает периодически обновляемые снимки и увеличенное представление камеры. Более старые версии Admin не поддерживают карточку и просмотрщик камер; в остальном адаптер сохраняет существующее требование к версии Admin. Изображения запрашиваются через аутентифицированный клиент Surveillance Station и возвращаются в памяти, без раскрытия ссылок на NAS и идентификаторов сессий. Если камера H.265 не может выдать нативный JPEG, адаптер использует запускаемый по требованию FFmpeg-считыватель, который предоставляет масштабированные JPEG в памяти (FFmpeg должен быть установлен на хосте ioBroker). Увеличенное представление использует тот же поток, пока запрашивает кадры, как для H.264, так и для H.265. Карточки H.264 по-прежнему используют нативные снимки; частые запросы увеличенного представления активируют необязательный RTSP-считыватель, а при его недоступности происходит переход на нативные снимки. Адаптер ограничивает одновременное декодирование: не более двух считывателей предпросмотра работают одновременно, каждый выдаёт до четырёх JPEG в секунду шириной до 1280 пикселей. Поток останавливается через 1,5 секунды без запросов. Карточки H.265 обновляются каждые четыре секунды; для нативного H.264 сохраняется существующий интервал. Команда `getSnapshot` по-прежнему сохраняет снимки, как и раньше. Это предпросмотр снимков, а не потоковая передача живого аудио/видео. Только для преобразования H.265 адаптер сначала пробует передачу совместимости через WebSocket с фрагментированным MP4 в реальном времени, предоставляемую NAS, чтобы избежать артефактов сборки RTSP. Она использует тот же аутентифицированный источник NAS, нормализует нулевые и повторяющиеся поля временной метки MP4 и автоматически переключается на существующий путь RTSP, если DSM или поток не поддерживает этот необязательный формат. Неудачные проверки повторяются только через пять минут. H.264 и сохранённые снимки не изменяются. Предпросмотры H.265 отбрасывают пакеты, помеченные как повреждённые, запрашивают строгое декодирование и пропускают дублирование кадров при отсутствующих временных метках. Последний декодированный JPEG повторно используется только пока он актуален.

### Установка FFmpeg

FFmpeg необходим на **хосте ioBroker, на котором работает этот адаптер**, а не на сетевом хранилище Synology и не на устройстве с браузером. Он нужен для преобразования H.265, когда нативный API снимков не может предоставить JPEG, и ускоряет необязательный увеличенный предпросмотр H.264. Нативные снимки H.264 работают и без него.

- **Linux (включая Raspberry Pi):** Адаптер объявляет зависимость ОС Linux `ffmpeg`, чтобы [контроллер ioBroker](https://github.com/ioBroker/ioBroker.js-controller#operating-system-package-management) мог установить её во время обычной установки или обновления адаптера, если это позволяют поддерживаемый менеджер пакетов и права доступа. В системах Debian/Ubuntu с усиленной защитой или управляемых вручную, если зависимость не была установлена, администратор может использовать `sudo apt update && sudo apt install ffmpeg`. В других дистрибутивах Linux используйте их поддерживаемый менеджер пакетов и соответствующий пакет FFmpeg со [страницы загрузки FFmpeg](https://ffmpeg.org/download.html). Не предоставляйте адаптеру дополнительных привилегий.
- **Официальный образ ioBroker для Docker:** В настройках окружения вашего менеджера контейнеров добавьте `PACKAGES=ffmpeg` (добавьте `ffmpeg` к существующему значению `PACKAGES`, разделённому пробелами). В Compose добавьте `PACKAGES: "ffmpeg"` в раздел `environment` сервиса ioBroker. Пересоздайте контейнер, используя существующий постоянный том и конфигурацию. См. [официальные переменные окружения образа Docker](https://docs.buanet.de/iobroker-docker-image/docs/). Установки FFmpeg только на хосте Docker недостаточно.
- **macOS:** Используйте сборку FFmpeg для macOS, ссылка на которую есть на [странице загрузки FFmpeg](https://ffmpeg.org/download.html), подходящую для архитектуры вашего процессора, или установите её через предпочитаемый менеджер пакетов. Убедитесь, что каталог с её исполняемыми файлами находится в PATH службы ioBroker, а не только в PATH интерактивного терминала.
- **Windows:** Скачайте сборку FFmpeg для Windows, ссылка на которую есть на [странице загрузки FFmpeg](https://ffmpeg.org/download.html), распакуйте её в постоянную папку и добавьте её каталог `bin` в PATH, используемый службой ioBroker (Свойства системы Windows → Переменные среды). Перезапустите службу ioBroker, чтобы применить обновлённый PATH.

Для ручных установок убедитесь, что `ffmpeg -version` работает под учётной записью и в окружении, которые использует ioBroker, а затем перезапустите ioBroker, если его PATH изменился. Адаптер сам не загружает бинарные файлы и не выполняет привилегированные команды установки.

**Проверка работоспособности системы:** `ffmpegMissing` выдаёт предупреждение, когда для запрошенного снимка H.265 требуется FFmpeg, а исполняемый файл не найден. Установите FFmpeg, как описано выше; обновлённая проверка работоспособности автоматически снимет предупреждение, как только исполняемый файл будет найден. Отсутствие исполняемого файла не создаёт результат в Health, если используются только нативные снимки или если предпросмотр H.264 успешно переходит на свой нативный JPEG.

### Контроль

**commands.reboot** - перезагрузка NAS

**commands.wake** - отправить команду Wake On Lan на NAS

**commands.shutdown** - выключение NAS

_**SurveillanceStation.cameras.{NAMECAM}**_ :

- Включено - Текущее состояние и включение/выключение камеры
- linkSnapshot - URL для создания снимка

_**SurveillanceStation.HomeMode.status\_on**_ - Текущий статус и включение/выключение домашнего режима

_**SurveillanceStation.getSnapshotCamera**_ - Получает снимок по номеру камеры; файл сохраняется в каталоге. `...iobroker-data\synology_0\snapshotCam_2.jpg`

_**AudioStation.players.{PLAYERID}**_ :

- Воспроизведение, пауза, остановка, следующий, предыдущий — управление воспроизведением (кнопка, только в истинном состоянии)
- Повтор - Регулятор повтора (Выкл., Все, Один)
- перемешивание - Управление перемешиванием (истина/ложь)
- Громкость - Регулировка громкости с помощью пульта дистанционного управления проигрывателем (0-100)
- seek - Управление поиском при воспроизведении (0-100)
- play\_folder - Добавить треки из папки в плейлист (например, с идентификатором папки). `dir_5816`)
- play\_track - Воспроизводит трек по его идентификатору (например, `music_120847`)
- current\_play - Управление и статус текущего трека по его номеру в плейлисте (например, `14`)

_**HyperBackup**_ :

- taskCount - количество настроенных задач Hyper Backup
- listTasks — массив JSON, содержащий идентификатор каждой задачи, её имя, текущий статус/состояние и ход выполнения, а также время последнего/следующего резервного копирования, последний результат и сведения об ошибке (если имеются).
- tasks.{DSM ID} — канал только для чтения для каждой задачи, названный в честь задачи на NAS, с его идентификатором и отдельными состояниями для доступных значений задачи. Числовые идентификаторы используются напрямую (например, `tasks.3`); нечисловые идентификаторы соответствуют сейфу `id_<hex>` сегменты канала, при этом исходный идентификатор остается в `id` штат. Отображаемые названия штатов: `Task ID`, `Task name`, `Backup status`, `Task state`, `Current backup progress`, `Last backup time`, `Next scheduled backup`, `Last backup result`, `Last backup error`, `Last backup error code`, и `Last backup progress details`; `last_bkp_time` и `next_bkp_time` использовать `date` роль для отображения данных в ioBroker с учетом даты.

Состояние Hyper Backup — только для чтения. Адаптер запрашивает данные у DSM. `SYNO.Backup.Task` API; сводные состояния сохраняются параллельно с динамическими каналами задач. Каналы синхронизируются после каждого корректного ответа списка задач, включая пустой список; некорректные списки не запускают очистку. Временные сбои статуса для каждой задачи сохраняют существующие значения статуса. Поле последнего прогресса декодируется из JSON-кодированного значения DSM, если это возможно.

_**DownloadStation**_ :

- activeTask - количество незавершенных загрузок
- listTasks - массив с незавершенными загрузками
- shedule\_enabled, shedule\_emule\_enabled - Состояние и управление запланированными или немедленными загрузками
- add\_hash\_download - добавить в список хэшей для скачивания (например) `8BD3CAD02FC9ECB661A12378414FA310D3F3FE03`)
- add\_url\_download - добавить URL для скачивания или magnet-ссылку
- папка — папка для загрузки, задается перед добавлением файла для скачивания; в противном случае файл будет загружен в папку по умолчанию.
- pause\_task, resume\_task - Приостановить загрузку и возобновить её. (например) `dbid_170` или `170` или `all`)

### Ящик для сообщений

```
sendTo('synology.0', 'getSnapshot', {camId: 2}, (res) => {
    if(res) sendTo('telegram.0', {text: res, caption: 'caption for image'});
});
```

`sendTo('synology.0', 'help', {}, (res) => ...)` отвечает на `{ help, commands }`: описание всех сообщений и состояний для ИИ-агентов (например, ioBroker.pi-agent) и авторов скриптов, а также список всех команд, каждая с `write: true`, если она имеет эффект помимо возврата информации.

`sendTo('synology.0', 'getHealth', {lang: 'en'}, (res) => ...)` возвращает текущие результаты проверки установки, или пустой массив, если ни один из них не применим.

## Разработка

Используйте Node.js 24 или новее. После `npm ci` запустите `npm run lint`, чтобы проверить общие правила ioBroker Oxlint/Oxfmt, `npm run format`, чтобы применить форматирование, и `npm test`, чтобы выполнить проверку типов, сборку и тесты. Запустите `npm run test:integration` для изолированного интеграционного теста ioBroker. Компилятор предоставляется общей конфигурацией Ox (TypeScript 7.1).

## Changelog
### **WORK IN PROGRESS**
- (@Voodoo2man) Migrated development linting and formatting to the shared ioBroker Ox configuration and TypeScript 7.1.

### 4.3.0 (2026-12-23)
- (@Voodoo2man) Added read-only Surveillance Station camera previews to Device Manager.
- (@Voodoo2man) Declared the Linux FFmpeg dependency, documented installation on other platforms and added a Health finding for missing FFmpeg.

### 4.2.1 (2026-11-28)
- (@Voodoo2man) Removed invalid defaults from object-valued command states.
- (@Voodoo2man) Automatically requested a fresh TOTP code after the first authentication rejection and reported a subsequent rejection.

### 4.2.0 (2026-11-22)
- (@Voodoo2man) Updated syno to 3.2.0 with native per-login OTP, preserved session-safe 2FA handling, and corrected object defaults and startup delays.
- (GermanBluefox) Added a help message describing supported adapter messages and commands.
- (GermanBluefox) Fixed VideoStation DTV routing and invalid getSnapshot request handling.

### 4.1.0 (2026-10-31)
- (@Voodoo2man) Reduced 2FA first-start delays by reusing station sessions and skipping disabled or unavailable optional APIs.
- (@Voodoo2man) Added Hyper Backup
- (@Voodoo2man) Corrected object state defaults and sendMethod input handling.

### 4.0.0 (2026-10-24)
- (@Voodoo2man) Added remaining free capacity for each storage volume.
- (@Voodoo2man) Corrected Surveillance Station camera status mapping.
- (GermanBluefox) Fixed crash when polling interval is stored as string (#559)
- (@Voodoo2man) Corrected adapter state defaults and polling interval handling.
- (@Voodoo2man) Migrated Synology API access to the published syno library, retained automatic 2FA and adapter APIs, and required Node.js 24; DSM 5 support was removed.
- (@Voodoo2man) Raised the minimum Admin and js-controller versions.

[Older changelogs can be found there](https://github.com/iobroker-community-adapters/ioBroker.synology/blob/master/CHANGELOG_OLD.md)

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2021-2023 instalator <vvvalt@mail.ru>, ioBroker Community-Developers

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