---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.esphome/README.md
title: ioBroker.esphome
hash: NUw2zcL0c6usCkE5HRdbsGZPuEIEcdzbrZQC/EE3i2g=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.esphome.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.esphome.svg)
![Количество установок (последнее)](https://iobroker.live/badges/esphome-installed.svg)
![Количество установок (stable)](https://iobroker.live/badges/esphome-stable.svg)
![Статус зависимостей](https://img.shields.io/david/DrozmotiX/iobroker.esphome.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/ESPHome/svg-badge.svg)
![Известные уязвимости](https://snyk.io/test/github/DrozmotiX/ioBroker.esphome/badge.svg)
![NPM](https://nodei.co/npm/iobroker.esphome.png?downloads=true)
![Тестирование и выпуск](https://github.com/DrozmotiX/ioBroker.esphome/workflows/Test%20and%20Release/badge.svg)

<img src="./admin/esphome.png" width="10%" height="10%" align="center">

# ioBroker.esphome

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Адаптер ESPHome для ioBroker

Управляйте своим ESP8266/ESP32 с помощью простых, но мощных конфигурационных файлов, созданных и управляемых ESPHome. Встроенная интеграция с управляемым ESPHome устройством (включая панель управления) через собственный API обеспечивает синхронизацию всех данных (обработка событий в реальном времени, без необходимости опроса данных! :)

![Логотип](../../../en/adapterref/iobroker.esphome/admin/img/dashboard.png)

**Быстрые ссылки:**

- 📋 [Часто задаваемые вопросы](#frequently-asked-questions-faq)
- ⚙️ [Предварительные условия и настройка](#prerequisites)
- 🎛️ [Интеграция с панелью управления](#esphome-dashboard-integration-optional)
- 📱 [Управление устройствами](#device-management)
- 🔧 [Примеры конфигурации](#example-config)

Этот адаптер использует [esphome-native-api](https://github.com/twocolors/esphome-native-api#readme) , все права принадлежат @twocolors, для взаимодействия с [API ESPHome](https://esphome.io/components/api.html?highlight=api) !

## Часто задаваемые вопросы (FAQ)

### В чём разница между адаптером ioBroker ESPHome и панелью управления ESPHome?

**Адаптер ioBroker ESPHome:**

- Интегрирует ваши устройства ESPHome в ioBroker для управления домашней автоматизацией.
- Осуществляет прямую связь с устройствами ESP через собственный API ESPHome.
- Создает состояния/объекты ioBroker для управления и мониторинга устройств.
- Обрабатывает обновления состояния устройства в режиме реального времени (опрос не требуется).
- Управляет конфигурацией устройства в ioBroker.

**Панель управления ESPHome:**

- Веб-интерфейс для создания, редактирования и управления конфигурациями устройств ESPHome.
- Используется для написания YAML-конфигураций, компиляции прошивки и прошивки устройств.
- Может быть интегрирована в административный интерфейс ioBroker в качестве дополнительной функции.
- Может запускаться как в интеграции с этим адаптером, так и в качестве внешней установки (Docker, автономное приложение).

**Вкратце:** адаптер управляет вашими устройствами в ioBroker, а панель управления отвечает за конфигурацию устройств и прошивку.

### Как настроить селектор IP-адресов на панели управления?

Параметр IP-адреса панели управления в конфигурации адаптера выполняет различные функции:

**Для вкладки «Интегрированная панель управления» в административной панели ioBroker:**

1. Введите IP-адрес и порт, на котором запущена ваша панель управления ESPHome.
2. **Встроенная панель управления:** используйте IP-адрес вашего хоста ioBroker (например, `192.168.1.10:6052`)
   - **Важно:** НЕ использовать `127.0.0.1:6052` (ни `localhost:6052` Если вы обращаетесь к ioBroker с других устройств, iframe попытается связаться с IP-адресом 127.0.0.1 из браузера клиента, а не с сервером ioBroker.
   - Использовать только `127.0.0.1:6052` если вы получаете доступ к административной панели ioBroker ТОЛЬКО с того же компьютера, на котором запущен ioBroker
3. **Внешняя панель управления:** используйте IP-адрес и порт вашей внешней установки ESPHome (например, `192.168.1.100:6052`)
4. **Настройка HTTPS:** Подробную информацию о настройке HTTPS см. в разделе «Настройка HTTPS» ниже.

**Примеры IP-адресов для панели управления:**

- Встроенный (доступен из сети): `192.168.1.10:6052` (замените на IP-адрес вашего хоста ioBroker)
- Встроенный (только локальный): `127.0.0.1:6052` (только если администратор имеет доступ к тому же компьютеру)
- Внешний хост: `esphome.local:6052` или `192.168.1.100:6052`
- HTTPS-прокси: `https://192.168.1.50:8082/proxy.0/esphome/`

![Настройка IP-адреса на панели управления ESPHome](../../../en/adapterref/iobroker.esphome/admin/img/ESPhomeDashboardIP.png)

**Вкладка Dashboard:** Встроенному дашборду нужно некоторое время на запуск: установка ESPHome занимает несколько минут при первом запуске или после смены версии. Пока он не отвечает, вкладка показывает подсказку и журнал запуска вместо пустой страницы, а затем сама переключается на дашборд. Перезагружать страницу или перезапускать экземпляр не нужно (admin 8.0.12 или новее).

**Примечание:** Вы можете использовать этот адаптер для управления устройствами ESPHome без настройки IP-адреса панели управления. IP-адрес панели управления необходим только в том случае, если вы хотите интегрировать интерфейс панели управления ESPHome в административную панель ioBroker.

### Для использования этого адаптера мне необходима панель управления ESPHome?

**Нет, панель управления является необязательной.** Вы можете использовать этот адаптер несколькими способами:

1. **Только адаптер:** управление предварительно настроенными устройствами ESPHome без интеграции с панелью управления.
2. **Адаптер + внешняя панель управления:** используйте существующую установку ESPHome (Docker, автономный режим) и при желании интегрируйте ее в интерфейс ioBroker.
3. **Адаптер + встроенная панель управления:** активируйте встроенную панель управления ESPHome для получения комплексного решения.

Адаптер работает автономно и требует наличия в конфигурации только тех устройств, у которых включен API ESPHome.

### Как добавить устройства к адаптеру?

1. **Убедитесь, что API ESPHome включен** в конфигурации YAML вашего устройства (см. раздел «Предварительные условия»).
2. **Откройте вкладку «Устройства» адаптера** в административной панели ioBroker (адаптер должен быть запущен).
3. **Добавление устройств вручную:** введите IP-адрес устройства и учетные данные для аутентификации.
4. **Автоматическое обнаружение:** используйте функцию автоматического обнаружения, если она включена в настройках адаптера.

Адаптер установит соединение и создаст все необходимые объекты ioBroker для управления устройством.

### Я настроил устройство в панели управления ESPHome, но оно не отображается в списке адаптеров.

**Важно:** адаптер и панель управления являются полностью отдельными компонентами и не имеют автоматической интеграции. Адаптер может по желанию установить (и запустить) панель управления для вашего удобства. Повторюсь, это не означает какой-либо интеграции между ними.

- **Панель управления:** используется для создания/редактирования конфигурационных файлов YAML, компиляции прошивки и прошивки устройств.
- **Адаптер:** используется для управления устройствами и синхронизации их состояния с ioBroker.

**Чтобы устройство, настроенное на панели управления, работало с адаптером:**

1. Прошейте устройство конфигурацией из панели управления (убедитесь, что API ESPHome включен в YAML-файле).
2. Добавьте устройство вручную в настройках адаптера (вкладка «Устройство»). Введите IP-адрес/имя хоста и ключ шифрования (рекомендуется) или пароль (устаревшая версия, только для версий ESPHome до 2026.1).
3. Затем адаптер подключится к устройству через собственный API ESPHome.

**Примечание:** В будущем может быть реализована более тесная интеграция между панелью управления и адаптером (см. проблему #228), но в настоящее время они работают независимо друг от друга.

### Я настроил устройство в адаптере, но оно не отображается на панели управления.

**Это ожидаемое поведение** — адаптер и панель управления не синхронизируют конфигурации устройств автоматически.

- **Адаптер** подключается к устройствам через собственный API ESPHome для управления/мониторинга.
- **Панель** управления отвечает за конфигурацию YAML и компиляцию прошивки.

**Если вы хотите разместить устройство на приборной панели:**

**Вариант 1:**

1. Панель управления ESPHome может автоматически обнаруживать устройства в одной сети.
2. На панели управления обнаруженные устройства будут отображаться с кнопкой «ПРИНЯТЬ».
3. Нажмите «ПРИНЯТЬ», чтобы добавить их на панель управления для управления конфигурацией.

**Вариант 2:**

- Создайте новое устройство на панели управления и скопируйте туда существующий YAML-файл.

**Примечание:** Если вы хотите управлять устройствами только через ioBroker, вам не нужны устройства на панели управления. Панель управления необходима только для создания/изменения конфигураций устройств.

### Как установить/обновить Python?

Вкратце: Нет!

Адаптеру всё равно, какая версия Python установлена в вашей системе. Он всё равно установит и создаст собственную среду Python с правильными версиями. Поэтому, пожалуйста, не экспериментируйте с командами Python в вашей системе, если вы не знаете, что делаете.

### Что делает кнопка "Reset Python environment"?

Встроенный ESPHome Dashboard работает в собственном окружении Python, которое адаптер создает с помощью [autopy](https://github.com/tweaselORG/autopy). autopy хранит его в каталоге кэша, который зависит от платформы (в домашнем каталоге пользователя, от имени которого работает ioBroker):

- Linux: `~/.cache/autopy` (обычно `/home/iobroker/.cache/autopy`), либо `$XDG_CACHE_HOME/autopy`, если задана `XDG_CACHE_HOME`
- macOS: `~/Library/Caches/autopy`
- Windows: `%LOCALAPPDATA%\autopy\Cache`

В нем `python/` содержит версию Python, загруженную autopy, а `venv/esphome/` содержит виртуальное окружение с ESPHome, ESPHome Device Builder, Pillow и их зависимостями.

Кнопка "Reset Python environment" (настройки адаптера, вкладка ESPHome Dashboard, отображается только пока экземпляр запущен) удаляет виртуальное окружение `venv/esphome/`. Загруженный Python сохраняется. Состояние `esphome.X.info.clearAutopyCache` делает то же самое, например, из скрипта (его id сохранен от прежней кнопки "Clear Autopy Cache").

**Когда использовать:** только тогда, когда встроенный дашборд не запускается или не загружается, а в журнале есть указание на поврежденное окружение Python, например:

- `"esphome" is missing in the Python environment` или `spawn esphome ENOENT`
- ошибки pip или дашборд, который останавливается сразу после запуска, после прерванной установки (адаптер остановлен, отключение питания, заполненный диск) или неудачного обновления ESPHome / Pillow

Менять версию ESPHome не нужно: адаптер обновляет окружение при каждом запуске.

**Что происходит:**

1. Перезапустите экземпляр адаптера после сброса. Работающий до этого дашборд продолжает использовать удаленные файлы и может работать с ошибками.
2. При следующем запуске адаптер заново устанавливает ESPHome и его зависимости. Это занимает несколько минут (на Raspberry Pi дольше) и требует доступа в интернет. Дашборд недоступен до завершения установки. Ход установки смотрите в журнале.

Ваши конфигурации устройств (файлы YAML) **не** затрагиваются: они хранятся в каталоге данных ioBroker, а не в окружении Python. Устройства, подключенные к адаптеру, продолжают работать, затронут только дашборд.

Если сам загруженный Python поврежден (редко, например, из-за прерванной загрузки), остановите адаптер и удалите вручную весь каталог кэша autopy, указанный выше.

<!--
## [Documentation](https://DrozmotiX.github.io/languages/en/Adapter/ESPHome/)

All our adapter documentation can be found at [The DrozmotiX Docu Page](https://DrozmotiX.github.io/languages/en/Adapter/ESPHome/)
-->

## Предварительные требования

```
* NodeJS >= 22.12
* API is activated in YAML
* For admin tabs (optional)
    * ESPHome Dashboard IP is provided in instance settings
```

## Тестирование предварительных версий

Предварительные версии публикуются в npm под определенным именем. `next` dist-tag и **не** предлагаются репозиторием ioBroker — их необходимо устанавливать отдельно. Отзывы о бета-версии приветствуются, пожалуйста, сообщайте о любых обнаруженных проблемах в [системе отслеживания ошибок](https://github.com/DrozmotiX/ioBroker.esphome/issues) .

Установите текущую предварительную версию с хоста ioBroker:

```bash
iobroker url iobroker.esphome@next
```

Или установите одну конкретную версию:

```bash
iobroker url iobroker.esphome@1.0.0-beta.1
```

Чтобы вернуться к выпущенной версии позже:

```bash
iobroker url iobroker.esphome
```

Все предварительные версии также перечислены в разделе [«Релизы»](https://github.com/DrozmotiX/ioBroker.esphome/releases) с указанием списка изменений.

## Интеграция с панелью управления ESPHome (опционально)

Этот адаптер позволяет дополнительно интегрировать панель управления ESPHome в административный интерфейс ioBroker. У вас есть несколько вариантов:

**Вариант 1: Встроенная панель управления (рекомендуется для начинающих)**

- Включите параметр "Встроенная интеграция панели управления ESPHome" в настройках адаптера.
- Использует встроенную среду Python (внешняя настройка не требуется).
- Панель управления по умолчанию работает на порту 6052.
- Установите IP-адрес панели управления на `127.0.0.1:6052` для интеграции с администрированием

**Вариант 1b: встроенный дашборд в Docker (бета)**

- Бета: опция "Use Docker Integration (Beta)" отображается только в экспертном режиме admin. Включите экспертный режим, затем включите дашборд и "Use Docker Integration" на вкладке "ESPHome Dashboard" в настройках адаптера. Чтобы отключить опцию, тоже требуется экспертный режим.
- Вместо окружения Python дашборд работает в официальном контейнере ESPHome (`ghcr.io/esphome/esphome`), который запускается и останавливается вместе с экземпляром плагином [docker для ioBroker](https://github.com/ioBroker/plugin-docker)
- Требуется Docker на хосте ioBroker (флажок доступен только при обнаружении Docker), не работает, например, в Windows без Docker. При мультихостовой установке флажок проверяет Docker на хосте экземпляра admin, в котором открыты настройки. Это не обязательно хост, на котором работает экземпляр ESPHome: журнал экземпляра сообщает, если Docker там отсутствует.
- Тег образа - выбранная версия ESPHome Dashboard ("Always last available" использует самый новый релиз ESPHome, который может быть бета-версией). Образ `stable` используется, только если версия вообще не известна (нет списка релизов с GitHub и ничего не закэшировано), и тогда он загружается заново при каждом запуске. Версии Pillow и ESPHome Device Builder не используются, образ содержит свои собственные.
- Контейнер использует сетевой режим хоста (необходимо для онлайн-статуса устройств) и порт, заданный в расширенных настройках. Docker Desktop (Windows, macOS) по умолчанию не поддерживает сетевой режим хоста, поэтому там используйте Linux-хост или дашборд без Docker.
- Пока экземпляр запущен, остановленный контейнер запускается снова в течение минуты. Сам Docker его не перезапускает: например, после перезагрузки он запускается только тогда, когда экземпляр его запустит. Если экземпляр запускается без "Use Docker Integration" (или с отключенным дашбордом), оставшийся от него контейнер удаляется.
- Файлы YAML остаются в `iobroker-data/esphome.<instance>`, в том же каталоге, что и без Docker. Если сам ioBroker работает в контейнере, этот путь также должен существовать на хосте Docker.
- PlatformIO, ESP-IDF и другие инструменты, необходимые для компиляции (несколько ГБ), хранятся в томе Docker `iob_esphome_<instance>_esphome_cache`, а не в `iobroker-data`. Том остается при отключенной Docker Integration. Если он вам больше не нужен, удалите его командой `docker volume rm iob_esphome_<instance>_esphome_cache`.
- Дашборд в контейнере работает от имени пользователя экземпляра ioBroker, поэтому файлы YAML и каталоги сборки, которые он создает, принадлежат этому пользователю, как и у дашборда без Docker. Файлы, оставленные предыдущей версией с `root`, передаются при следующем запуске контейнера. Только если ioBroker работает от имени `root`, в Windows или с rootless Docker, контейнер остается работающим под своим `root`.
- Контейнер получает часовой пояс хоста ioBroker (`TZ`): ESPHome записывает часовой пояс системы, в которой он работает, в устройство с компонентом `time:`, но без `timezone:`, и в контейнере это был бы UTC.

**Вариант 2: Внешняя панель мониторинга**

- Используйте существующую установку ESPHome (Docker, автономный режим и т. д.).
- Введите IP-адрес и порт внешней панели управления в настройках адаптера.
- Пример: `192.168.1.100:6052` для контейнера Docker

**Вариант 3: Без интеграции с панелью управления**

- Полностью пропустите настройку панели управления.
- Для настройки устройства используйте внешние инструменты ESPHome.
- Адаптер по-прежнему управляет устройствами в обычном режиме.

![Настройка IP-адреса на панели управления](../../../en/adapterref/iobroker.esphome/admin/img/ESPhomeDashboardIP.png)

> **💡 Подробные пояснения по настройке IP-адреса панели управления и различиям между адаптером и панелью управления см. в разделе FAQ выше** .

### Использование HTTPS

Одна из причин использования HTTPS — возможность прямой прошивки устройств, подключенных к вашему компьютеру, поскольку esphome не позволяет этого делать с HTTP (вероятно, это ограничение браузера в отношении WebSerial).

![flashFromThisComputer.png](../../../en/adapterref/iobroker.esphome/admin/img/flashFromThisComputer.png)

Для использования встроенной панели управления при работе iobroker с протоколом HTTPS в настоящее время требуется выполнить несколько дополнительных шагов:

1. Установите (если у вас его еще нет) веб-адаптер и настройте HTTPS. Дополнительную информацию см. в документации по веб-приложениям: [ioBroker.web](https://github.com/ioBroker/ioBroker.web)
2. установить [прокси-](https://github.com/ioBroker/ioBroker.proxy) адаптер
3. Укажите путь в настройках прокси-адаптера:
   1. контекст: `esphome/`
   2. URL: `http://localhost:6052`![proxy.png](../../../en/adapterref/iobroker.esphome/admin/img/proxy.png)
4. Укажите полный URL-адрес панели управления в разделе «Дополнительные параметры» настроек адаптера esphome — панель управления esphome:
   1. нравиться: `https://<iobrokerIP>:<webAdapterPort>/proxy.0/esphome/`
   2. где `<iobrokerIP>` IP-адрес хоста, на котором запущен ваш iobroker (аналогично указанному выше).
   3. и `<webAdapterPort>` — это порт веб-адаптера (по умолчанию 8082).
   4. Это должно выглядеть примерно так:![ESPHomeDashboardUrl.png](../../../en/adapterref/iobroker.esphome/admin/img/ESPHomeDashboardUrl.png)
   5. Если вы запускаете панель мониторинга на внешнем хосте, вы также можете использовать URL-адрес внешнего экземпляра панели мониторинга, указанный здесь.

## Как использовать этот адаптер

### Активация API в YAML

> \[!ВАЖНО] ioBroker ESPHome позволяет интегрировать устройства с помощью ключа шифрования (рекомендуется) или пароля API (устаревший способ). Необходимо указать соответствующие параметры аутентификации, см. [документацию ESPHome.](https://esphome.io/components/api.html?highlight=api) Пожалуйста, настраивайте только ключ шифрования (предпочтительно) или пароль API (устаревший способ).

> \[!WARNING] **Критическое изменение в ESPHome 2026.1:** ESPHome удалил аутентификацию по паролю API, начиная с версии ESPHome 2026.1, поддерживается только шифрование. См. [список изменений ESPHome 2026.1](https://esphome.io/changelog/2026.1.0/#api-password-authentication-removed) . Устройства, которые по-прежнему используют `api: password:` Перед обновлением до ESPHome 2026.1 или более поздней версии (или при его выполнении) необходимо обновить программное обеспечение, чтобы использовать ключ шифрования (как в YAML-файле устройства, так и в настройках адаптера). Конфигурация API-пароля в этом адаптере работает только для устройств, работающих под управлением версий ESPHome до 2026.1.

#### Пример записи в конфигурации ключа шифрования

```
api:
  encryption:
    key: "DyDfEgDzmA9GlK6ZuLkj3qgFcjXiZUzUf4chnIcjQto="
```

#### Пример записи конфигурации API (устаревшая версия, только для версий ESPHome до 2026.1)

```
api:
  password: 'MyPassword'
```

### Помощь по MCP и агентам

Адаптер объявляет `common.supportedMessages.help`. Агенты, например pi-agent, могут использовать `adapter_help`, чтобы читать пути состояний экземпляра, элементы управления и относящиеся к нему настройки. [Документация pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent#commands-to-other-adapters)

Из скрипта JavaScript ioBroker подставьте экземпляр, который вы хотите запросить.

```javascript
sendTo('esphome.0', 'help', {}, response => log(response.help));
```

Ответ содержит строку `help` и массив `commands` с `{ command: 'help', write: false }`. Управляйте устройствами, записывая значения в их доступные для записи состояния ioBroker с помощью `ack: false`.

## Управление устройствами

### Добавление/изменение/удаление устройств ESPHome в ioBroker

> \[!ВАЖНО] Этот адаптер обеспечивает связь с устройствами, поддерживающими ESPHome, и (при активации) интегрированной версией панели управления ESPHome. Перед интеграцией в ioBroker вам необходимо самостоятельно настроить и загрузить конфигурацию ESP, используя либо интегрированную панель управления, либо внешний инструмент (например, Docker).

> **💡 Пошаговые инструкции по добавлению устройств к адаптеру см. в разделе часто задаваемых вопросов (FAQ) выше** .

Устройствами управляют в диспетчере устройств ioBroker, который отображается как вторая вкладка ("Devices") в настройках адаптера
и на вкладке "Devices" в admin. Там перечислены все известные устройства с их статусом подключения и, если включено автоматическое обнаружение, устройства, найденные в сети, которые еще не добавлены.

> \[!NOTE]
> Диспетчер устройств доступен только при запущенном адаптере.

Карточка устройства показывает уровень сигнала Wi-Fi (RSSI), если у устройства есть датчик [`wifi_signal`](https://esphome.io/components/sensor/wifi_signal.html) в дБм (единица измерения по умолчанию):

```
sensor:
  - platform: wifi_signal
    name: "WiFi Signal"
    update_interval: 60s
```

- Добавление устройства
  - Введите IP-адрес и ключ шифрования (или API-пароль для более старых прошивок) устройства. Адаптер подключится и сообщит, успешно ли прошло подключение
  - Найденные, но еще не добавленные устройства имеют серый заголовок и помечены как "Not added" вместо отображения статуса подключения. Их добавляют кнопкой "Add", IP-адрес при этом уже заполнен
- Изменение настроек подключения
  - Введите новые учетные данные. Чтобы сохранить текущие, оставьте оба поля пустыми
  - Если предоставлен ключ шифрования, пароль API игнорируется, пожалуйста, убедитесь в правильности конфигурации YAML!
- Удаление устройства
  - Удаляет устройство после подтверждения

> \[!WARNING]
> Удаление устройства удаляет его и все связанные с ним состояния из ioBroker!

Если соединение установлено успешно, устройство будет инициализировано, и будут созданы все связанные состояния для управления его атрибутами.\
&#x20;При внесении любых изменений в конфигурацию YAML перезагрузка ESP приведет к разрыву соединения и установлению нового.\
&#x20;В ходе этого процесса состояния, которые больше не являются частью конфигурации YAML, будут автоматически удалены.

![Устройства OK](../../../en/adapterref/iobroker.esphome/admin/img/deviceTree.png)

### Управление файлами YAML

Адаптер предоставляет удобный интерфейс для управления конфигурационными файлами YAML непосредственно из административного интерфейса. Эта функция позволяет загружать, скачивать и управлять файлами YAML, хранящимися в каталоге ESPHome и используемыми панелью управления ESPHome.

#### Функции

- **Загрузка YAML-файлов** : Вставьте содержимое вашей YAML-конфигурации непосредственно в административный интерфейс и загрузите его в каталог ESPHome.
- **Просмотр списка файлов** : Отображение всех файлов YAML, хранящихся в каталоге ESPHome, с указанием размера файла и даты изменения.
- **Редактирование файлов**: загрузите содержимое любого YAML-файла в редактор, измените его и загрузите обратно
- **Удаление файлов** : Удаление YAML-файлов, которые больше не нужны.

#### Как использовать

Экземпляр адаптера должен быть запущен, иначе на вкладке отображается примечание.

1. **Перейдите на вкладку "YAML Files"** в настройках адаптера: список файлов загружается автоматически
   ("Refresh File List" перезагружает его, например после изменения файлов в ESPHome Dashboard)
2. **Загрузите новый файл** :
   - Введите имя файла (должно заканчиваться на .yaml или .yml).
   - Вставьте содержимое вашего YAML-файла конфигурации.
   - Нажмите "Upload File". Существующий файл с тем же именем будет перезаписан
3. **Редактирование или удаление файла**:
   - Выберите файл в выпадающем списке "YAML file"
   - Нажмите "Open in Editor", чтобы загрузить файл в поля для загрузки, измените его и нажмите "Upload File", чтобы сохранить, или нажмите "Delete File", чтобы удалить его

Поля имени файла и содержимого используются только для передачи файлов, они не сохраняются в настройках адаптера.

> \[!NOTE] Файлы хранятся в каталоге ESPHome: `/opt/iobroker/iobroker-data/esphome.<instance>/`
>
> Это та же директория, что и в панели управления ESPHome, поэтому файлы, загруженные через адаптер, сразу же становятся доступны в панели управления, и наоборот.

> \[!TIP] Эта функция особенно полезна в следующих случаях:
>
> - Вы хотите быстро редактировать конфигурации, не обращаясь к файловой системе сервера.
> - Вам необходимо создать резервную копию или поделиться конфигурациями устройства.
> - Вы хотите управлять файлами YAML, не запуская полную панель управления ESPHome.

### Пример конфигурации

Пример конфигурации; дополнительные примеры см. [на странице документации DrozmotiX](https://DrozmotiX.github.io) или [в документации ESPHome.](https://esphome.io/index.html)

<details><summary>Show example config
</summary>

```
esphome:
  name: sensor_badkamer
  platform: ESP32
  board: esp-wrover-kit

wifi:
  use_address: 192.168.10.122
  ssid: "xxxxx"
  password: "xxxxxx"

# Enable ESPHome API
api:
  encryption:
    key: "DyDfEgDzmA9GlK6ZuLkj3qgFcjXiZUzUf4chnIcjQto="
# Activate i2c bus
i2c:
  sda: 21
  scl: 22
  scan: True
  id: bus_a

# Example configuration for bh1750
sensor:
  - platform: bh1750
    name: "Hal_Illuminance"
    address: 0x23
    measurement_time: 69
    update_interval: 10s

# Example configuration for an GPIO output
output:
  - platform: gpio
    pin: 12
    inverted: true
    id: gpio_12

# Example configuration linking a switch to the previous defined output
switch:
  - platform: output
    name: "Generic Output"
    output: 'gpio_12'
```

</details>

## Управление RGBW-светильниками

### RGB против RGBW — в чем разница?

**RGB-светильники** используют три канала (красный, зеленый, синий) для получения цветов, включая белый, путем смешивания всех трех на максимальной мощности. **RGBW-светильники** добавляют выделенный четвертый белый канал (`white`), который обеспечивает более чистый и яркий белый цвет, чем смешивание RGB.

### Доступные состояния для светового объекта

| Состояние                | Описание                                                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `colorHEX`               | Записываемая шестнадцатеричная строка с указанием цвета, например `#ff6600`. Запись данных сюда обновляет значения красного/зеленого/синего цветов и отправляет команду.                                                 |
| `red` / `green` / `blue` | Отдельные цветовые каналы (0–255).                                                                                                                                                                                       |
| `white`                  | Выделенный белый канал (0–255). Присутствует только на светильниках с поддержкой RGBW.                                                                                                                                   |
| `brightness`             | Общая яркость (0–255).                                                                                                                                                                                                   |
| `config.rgbAutoWhite`    | **Только RGBW** — при установке соответствующего параметра. `true`, письмо `#ffffff` к `colorHEX` Автоматически активирует белый канал и обнуляет RGB. Ввод любого другого цвета отключает белый канал и использует RGB. |

### Автоматическое переключение белых каналов (`rgbAutoWhite`)

Когда обнаруживается источник света, поддерживающий RGBW (т.е. он включается), `white` состояние), адаптер автоматически создает записываемый файл `config.rgbAutoWhite` Переключатель состояния для данного объекта. По умолчанию установлено значение `false` (неполноценный).

**Чтобы включить:**

1. Откройте представление « **Объекты** ioBroker» и перейдите к своему световому объекту, например. `esphome.0.MyLight.Light.1.config.rgbAutoWhite`.
2. Установите значение на `true`.

**Поведение при включении:**

| `colorHEX` вход   | Результат                                                               |
| ----------------- | ----------------------------------------------------------------------- |
| `#ffffff`         | `white` → 1 (полный), `red` /`green` /`blue` → 0                        |
| Любой другой цвет | `white` → 0, каналы RGB установлены в соответствии со значениями цвета. |

**Поведение при отключении (по умолчанию):** `white` Канал никогда не изменяется автоматически; пользователи управляют им самостоятельно.

## Миграция Tasmota / ESPEasy

Переход с предыдущих версий Sonoff Tasmota или ESPEasy очень прост. Вам нужно всего лишь, чтобы ESPHome создал для вас исполняемый файл, а затем загрузил его через веб-интерфейс.\
&#x20;Более подробную информацию смотрите на нашей [странице документации.](https://DrozmotiX.github.io/languages/en/Adapter/ESPHome/06.migration.html)

**_ПРИМЕЧАНИЕ:_** Сгенерированные YAML-файлы хранятся по адресу \`\`\`/opt/iobroker/iobroker-data/iobroker.esphome.>instance\</>device<.yaml

## Поддержите меня

Если вам нравится мое творчество, пожалуйста, рассмотрите возможность личного пожертвования.\
&#x20;(Это личная ссылка для пожертвований DutchmanNL, не имеющая отношения к проекту ioBroker!)\
[![Пожертвовать](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/main/admin/button.png)](http://paypal.me/DutchmanNL)

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### __WORK IN PROGRESS__
    * (DutchmanNL)
-->
### **WORK IN PROGRESS**

- (codex) **NEW**: MCP agents can discover ESPHome states and controls through the read-only `help` message.
- (@DutchmanNL) **ENHANCED**: A message of a device the ESPHome API library cannot read (for example a date, time, valve, event or update entity, #566) is logged as one warning with the message type instead of two raw errors
- (@DutchmanNL) **FIXED**: A release no longer ends with a failed deploy when the Sentry server cannot be reached. npm and the GitHub release were published, only the Sentry release information failed (2.0.0-beta.1, beta.2). Sentry is now informed in its own step, with retries

### 2.0.0-beta.2 (2026-11-24)

- (@DutchmanNL) **FIXED**: `info.connection` is a boolean again, as up to 1.0.1: `true` while the adapter runs, `false` when it stops. 2.0.0-beta.0 and beta.1 wrote the list of connected devices into it, programs that read it as the online state of the adapter showed the adapter as disconnected. The list of connected devices moved to the new state `info.connectedDevices`, whether a device is connected stays in `<device>.info._online`

### 2.0.0-beta.1 (2026-11-24)

- (@DutchmanNL) **FIXED**: The npm package 2.0.0-beta.0 was built from an older state of the source. In it the online state `info._online` had the role `state` again instead of `indicator.reachable` (1.0.1), and a command to an offline device was still acknowledged (#541). `npm pack` and `npm publish` now always build `build/` from the source first

### 2.0.0-beta.0 (2026-11-22)

- (@DutchmanNL) **FIXED**: A command to a device that is offline is no longer acknowledged. The state stays at `ack: false` and a warning is logged, so other adapters that wait for the acknowledgement see that the command did not reach the device (#541)
- (@SimonFischer04) **ENHANCED**: Docker Integration: the dashboard in the container runs as the user of the ioBroker instance instead of `root`. The YAML files and build directories it creates can then be changed by the YAML file management and used by the dashboard without Docker; files left behind as `root` are handed over at the next start of the container
- (@SimonFischer04) **FIXED**: Docker Integration: devices with a `time:` component but no `timezone:` were compiled with UTC, the container now gets the time zone of the ioBroker host
- (@SimonFischer04) **FIXED**: YAML file management: a file the adapter may not write, e.g. created by a dashboard container as `root`, is replaced on upload instead of failing with "permission denied"
- (@SimonFischer04) **ENHANCED**: `@iobroker/plugin-docker` 1.3.1: a Docker daemon that accepts connections but does not answer no longer blocks the start of the instance
- (@SimonFischer04) **ENHANCED**: The ESPHome Dashboard tab of admin waits for the dashboard: while it starts (installing ESPHome takes several minutes on the first start or after a version change), the tab shows a hint and the start log, and switches to the dashboard by itself as soon as it answers. It also tells when the dashboard is disabled, could not be started or the instance is not running. The status is in the states `_ESPHomeDashboard.status` and `_ESPHomeDashboard.startLog`. Needs admin 8.0.12 or newer, older versions show the dashboard with a hint to wait
- (@SimonFischer04) **NEW**: The Python version of the ESPHome Dashboard environment can be selected in the advanced dashboard settings, a version (e.g. `3.13.2`) or a range (e.g. `3.12` for the newest 3.12.x). The default stays Python 3.13.2. Changing it creates the Python environment again on the next start
- (@SimonFischer04) **FIXED**: Newer Python versions can be downloaded again: autopy 1.3.1 reads the `SHA256SUMS` checksum file of newer python-build-standalone releases
- (@SimonFischer04) **NEW**: Optional login for the ESPHome Dashboard (username and password in the advanced dashboard settings, the password is stored encrypted). Without both, the dashboard stays unprotected as before. Works for the dashboard process and the Docker Integration
- (@SimonFischer04) **NEW**: Any ESPHome Dashboard version can be typed into the version field of the adapter configuration, e.g. a beta release or a version not (yet) in the list
- (@SimonFischer04) **ENHANCED**: Devices can be added by host name (e.g. `kitchen.local`) or IPv6 address, the device manager no longer only accepts IPv4 addresses
- (@SimonFischer04) **ENHANCED**: The address field of the ESPHome Dashboard also suggests the IPv6 addresses of the host, an IPv6 address is put in brackets in the dashboard URL
- (@SimonFischer04) **ENHANCED**: The listening address of the auto discovery can be an IPv6 address, the discovery then listens for devices on the network interface of this address. Devices announcing only an IPv6 address are discovered as well
- (@SimonFischer04) **ENHANCED**: `info.connection` lists the connected devices by name (comma-separated, like the sonoff and miner adapters do) instead of always being `true`. The admin shows the instance green while at least one device is connected and shows which ones, an instance without a connected device is shown yellow
- (@SimonFischer04) **FIXED**: The "Clear Autopy Cache" button did nothing on macOS, on Windows and on Linux with `XDG_CACHE_HOME` set: it always deleted `~/.cache/autopy`, autopy stores its files elsewhere there. The button is renamed to "Reset Python environment" and removes the Python environment of the dashboard through autopy now, wherever autopy stores it. The downloaded Python is kept, so the reinstallation is faster
- (@SimonFischer04) **ENHANCED**: README: FAQ entry explaining the "Reset Python environment" button, when to use it and what happens afterwards
- (@SimonFischer04) **FIXED**: ESPHome Dashboard versions 2026.7.0 and newer work again (#479). ESPHome removed the built-in dashboard in 2026.7.0, from this version on ESPHome Device Builder is installed and started in its place, by default in the newest version supporting the selected ESPHome version. Pillow is no longer installed separately: ESPHome installs the version it requires itself, a different selected version made the installation fail. The Pillow version is set to "Auto Detect" once
- (@SimonFischer04) **NEW**: The Pillow and ESPHome Device Builder versions can be selected in the "Advanced" section of the dashboard settings, "Auto Detect" (default) leaves them to ESPHome and pip
- (@SimonFischer04) **FIXED**: The adapter no longer terminates when the ESPHome Dashboard cannot be started (`spawn esphome ENOENT`), an error with the reason is logged instead. Errors of the dashboard, like the reason why it stops right after the start, are logged as well
- (@SimonFischer04) **ENHANCED**: With the ESPHome Dashboard enabled, the instance only shows green once the dashboard is reachable, `info.connection` lists no devices before that and again when the dashboard stops or cannot be installed
- (@copilot) **NEW**: Beta: the integrated ESPHome Dashboard can run in the official ESPHome Docker container instead of a Python environment, enable "Use Docker Integration (Beta)" in the ESPHome Dashboard settings (expert mode only). Requires Docker on the ioBroker host (#493)
- (@SimonFischer04) **ENHANCED**: With js-controller 8, the port of the ESPHome Dashboard is registered as used by the instance, a warning is logged when another instance holds it
- (@SimonFischer04) **FIXED**: Discovered devices show their MAC address with ":" separators again
- (@SimonFischer04) **NEW**: Support for the ioBroker device manager (#203). ESPHome devices are listed with their online status and details, can be added, adopted after discovery, given new credentials and deleted there
- (@SimonFischer04) **NEW**: The device manager shows the Wi-Fi signal strength (RSSI) of devices with a `wifi_signal` sensor
- (@SimonFischer04) **BREAKING**: The device tables and the add / delete buttons were removed from the adapter settings. The device manager is shown in their place as the second tab ("Devices") of the adapter settings, the discovery settings and the ignore list (previously its own tab) moved to a section "Discovery" of the main settings, where the listening address and the ignore list are only shown while device discovery is enabled, followed by a section "Connection behavior for known devices" with the configuration states, reconnect and ping settings
- (@SimonFischer04) **BREAKING**: Requires admin 7.8.20 or newer, the first version with the current device manager
- (@SimonFischer04) **BREAKING**: Removed the default credentials (encryption key and API password) from the main settings. They have not been used since version 0.6, when discovered devices stopped being connected automatically. Settings no longer used are removed from the instance configuration once, the adapter restarts after that
- (@SimonFischer04) **ENHANCED**: Moved all code for the integrated ESPHome Dashboard into its own module, no change in behavior
- (@SimonFischer04) **ENHANCED**: Removed the fallback to the ws package for compiling and flashing with the ESPHome Dashboard, the adapter always uses the WebSocket support built into Node.js 22 now, and ws is no longer installed with the adapter
- (@SimonFischer04) **ENHANCED**: Removed unused code for newly discovered devices
- (@SimonFischer04) **ENHANCED**: The log message when the ESPHome Dashboard starts shows the ESPHome and Pillow version used
- (@SimonFischer04) **FIXED**: When the ESPHome Dashboard stops, the log shows its exit code and signal. A handler that was meant to log them listened to an event the dashboard process never sends
- (@SimonFischer04) **FIXED**: The debug log for rounded values showed "[object Object]" instead of the entity name
- (@SimonFischer04) **FIXED**: Known devices were listed as "undefined" in the device table until they connected, because the device name was not stored in the device object any more
- (@SimonFischer04) **FIXED**: YAML file management works again (fixes #419). The file list loads when the "YAML Files" tab is opened, files are picked from a dropdown, "Open in Editor" loads a file into the upload fields, and uploading YAML with several lines no longer fails with "Filename and content are required". The upload fields are no longer stored in the adapter settings
- **FIXED**: The YAML Files tab still listed no files after that rewrite (#419). `getYamlFileList` called `I18n.translate()` before `I18n.init()` had finished (it is started in `onReady` and not awaited), the throw was answered as `{ error }` and json-config `textSendTo` stayed empty. The list now falls back to the English key, builds `{dataDir}/esphome.{instance}` with `path.join`, and reloads when the instance becomes alive
- (@SimonFischer04) **FIXED**: The adapter requires Node.js 22.12 or newer. The ESPHome Dashboard could not start on Node.js 22.0 to 22.11, because the build loads the ESM-only autopy package with require(), which those versions do not support
- (@SimonFischer04) **ENHANCED**: Adapter rebuilt on the current create-adapter template and moved to TypeScript, all code is type checked now
- (@SimonFischer04) **FIXED**: Fan speed level could not be changed, current ESPHome reports `supportedSpeedCount` instead of `supportedSpeedLevels`, so `speedLevel` was created read-only
- (@SimonFischer04) **FIXED**: Cover position and tilt are 0-100 % in ioBroker but were sent to ESPHome unscaled (it expects 0-1), so any value above 1 % fully opened the cover
- (@SimonFischer04) **NEW**: End-to-end test workflow that builds a real ESPHome device with the host platform and tests the adapter against it
- (@Garfonso) **FIXED**: Brightness, RGB, white and colour temperature reached no light any more. The ColorMode values in supported_color_modes are the bitmasks from api.proto (RGB = 35), but they were compared against a 0..9 index, so every modern ESPHome light was treated as on/off only
- (@SimonFischer04) **ENHANCED**: Dependency autopy switched to @simonfischer04/autopy (npm) instead of a GitHub build so dev dependencies do not get installed on user systems #495

### 1.0.0 (2026-09-26) - Public Stable Release

- (@arteck) **FIXED**: A device that drops while its entities are still being announced no longer throws "Not connected", the state subscription is left to the reconnect
- (@arteck) **FIXED**: A connection loss logs one "Connection destroyed" warning per device instead of one per entity
- (@DutchmanNL) **ENHANCED**: Updated @iobroker/testing to 6.2.2 and @iobroker/adapter-core to 3.4.3
- (@DutchmanNL) **ENHANCED**: Tests now cover Node.js 22, 24 and 26 and the websocket library ws was updated to 8.21.3

### 1.0.0-beta.2 (2026-07-30)

- (@SimonFischer04) **FIXED**: ESPHome Dashboard 2026.6.5 and Pillow 12.2.0 are used instead of the latest available release, the 2026.7.x releases currently fail to install (#463)
- (@SimonFischer04) **FIXED**: Installations still set to "Always last available" are migrated to those versions once, so an update no longer leaves behind a dashboard that cannot be installed (#463)
- (@SimonFischer04) **NEW**: Selecting "Always last available" again is respected, the migration runs only once and such a setup only gets a warning at startup (#463)
- (@DutchmanNL) **FIXED**: Falling back to the latest ESPHome or Pillow release no longer aborts the dashboard setup, the requirement was passed to pip without a version specifier
- (@DutchmanNL) **FIXED**: Added the missing "pingInterval" and "pingAttempts" defaults to io-package.json, they were only defined in the admin configuration
- (@DutchmanNL) **ENHANCED**: "npm run check" is free of type errors, so type regressions are visible again

## License

MIT License

Copyright (c) 2023-2026 DutchmanNL <rdrozda86@gmail.com>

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