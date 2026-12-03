---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.knx/README.md
title: ioBroker.knx
hash: BwyHBdkN4IQ9wWY+fxT9guN1GUrXKrC4Tk9wr9d9L4Y=
---
![Логотип](../../../en/adapterref/iobroker.knx/admin/knx.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.knx.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.knx.svg)
![NPM](https://nodei.co/npm/iobroker.knx.png?downloads=true)

# IoBroker.knx
**Этот адаптер использует библиотеки Sentry для автоматической отправки сведений об исключениях и ошибках в коде разработчикам.** Подробнее и о том, как отключить отправку сообщений об ошибках, см. в [Документация Sentry-плагина](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Отправка в Sentry используется начиная с js-controller 3.0.
Разработчик не может получить никакой дополнительной специальной информации о системе, конфигурации, пользователе или окружении.
Если лицензия не найдена, также отправляются версия адаптера и ID хоста.

#### Оглавление
* [Описание](#description)
* [Требования](#requirements)
* [Требования к лицензии](#license-requirements)
* [Возможности](#features)
* [Быстрый старт & установка](#quick-start--installation)
* [Как пользоваться - пошаговое руководство](#how-to-use--step-by-step-guide)
* [1. Установка & активация лицензии](#1-install--activate-the-license)
* [2. Настройка Gateway и KNX IP Secure](#2-configure-gateway--knx-ip-secure)
* [3. Импорт проекта ETS (`.knxproj`) и диалог проверки](#3-import-ets-project-knxproj--review-dialog)
* [4. Объекты, флаги и типы точек данных (DPT)](#4-objects-flags--data-point-types-dpt)
* [5. GA-Tools: Свойства, множественный выбор, Status-Actuator & прямое управление](#5-ga-tools-properties-multiselect-status-actuator--direct-control)
* [6. Прямая связь: подключение KNX к внешним состояниям ioBroker](#6-direct-link-connect-knx-with-foreign-iobroker-states)
* [7. Лучшие практики и устранение неполадок](#7-best-practices--troubleshooting)
* [Планируемые функции](#planned-features)
* [История изменений](#changelog)

## Описание
* **Русский:** Этот адаптер подключает ioBroker к стандартным шлюзам KNX/IP, включая KNX IP Secure (TCP Tunneling), и импортирует файлы проектов .knxproj, экспортированные из ETS (от ETS 4 до ETS 6.4+). Он автоматически создает дерево объектов групповых адресов, назначает устройства помещениям, распознает пары актуатор/статус и позволяет напрямую связывать групповые адреса KNX с любым другим адаптером ioBroker.
* **Deutsch:** [Ausführliche bebilderte Anleitung auf Deutsch (How-to-Use)](https://github.com/ioBroker/ioBroker.knx/blob/master/docs/de/README.md)
* **Русский:** [Установка и базовая настройка адаптера](https://github.com/ioBroker/ioBroker.knx/blob/master/docs/ru/README.md)

> **Важно:** Начиная с адаптера KNX версии 2.x, лицензирование осуществляется через [https://iobroker.net](https://iobroker.net/). Всегда поддерживайте `js-controller` и `admin` в актуальном состоянии.
> > **Перед началом работы:** Убедитесь, что каждому коммуникационному объекту в вашем проекте ETS назначен корректный DPT, а устройства размещены в структуре вашего здания.

## Требования
* **Node.js** <code>>= 22.19.0</code>
* **ioBroker.admin** `>= 7.6.20`
* **ioBroker.js-controller** `>= 6.0.11`

Без этих минимальных версий адаптер невозможно установить, или он может работать некорректно.

## Требования к лицензии
* **До 500 точек данных:** бесплатно - регистрация и лицензионный ключ не требуются.
* **Более 500 точек данных:** требуется ежегодная или постоянная лицензия. Подробнее на странице [https://iobroker.net/www/pricing](https://iobroker.net/www/pricing).

Чтобы использовать этот адаптер в ioBroker, необходимо принять лицензию на исходный код ([CC-NC-BY](#license)).

## Возможности
* **KNX/IP-туннелирование и KNX IP Secure (TCP-туннелирование):** полная поддержка стандартного UDP-туннелирования и зашифрованного KNX IP Secure с импортом связки ключей <code>.knxkeys</code> из ETS (учётные данные хранятся в зашифрованном виде AES-192-CBC).
* **Импорт ETS 4 - ETS 6.4+ `.knxproj`:** импортирует обычные и **защищённые паролем** файлы проектов ETS. Надёжно работает как через HTTPS, так и через HTTP.
* **Интерактивный диалог проверки при импорте ETS:** обнаруживает отсутствующие и некорректные DPT, отсутствующие флаги и повторяющиеся ID до записи объектов, предлагает подсказки DPT, отфильтрованные по размеру бита, позволяет выполнять массовые быстрые исправления и применяет изменения через **горячую перезагрузку без перезапуска адаптера**.
* **Неблокирующая синхронизация при запуске:** Считывает начальные значения групповых адресов `R`+`W` в фоновом режиме, не блокируя готовность адаптера и обработку живых телеграмм.
* **Структура объектов в стиле ETS и назначение помещений:** автоматически строит иерархию GA и распределяет устройства по помещениям (идеально для VIS / MobileUI / Material).
* **Автоматическое обнаружение пар «исполнительный механизм - статус»:** эвристически сопоставляет групповые адреса (GA) исполнительных механизмов с групповыми адресами статусов и поддерживает их синхронизацию.
* **GA-Tools:** Мощный веб-интерфейс для просмотра и пакетного редактирования свойств GA, флагов, DPT, связей «исполнительное устройство - статус» и тестирования обмена данными по шине через **Direct Control**.
* **Прямая связка KNX ↔ внешние состояния ioBroker:** Свяжите любое не-KNX состояние ioBroker (Zigbee, Homematic, Shelly, Hue, WLED, метеодатчики, время/дата и т. д.) напрямую с групповым адресом KNX (GA) - **даже если уже настроена связь со статусным GA** - включая управление направлением, **переключение DPT1 (вкл/выкл)**, инверсию значений, масштабирование min/max, преобразование типов (RGB, дата/время, 14-байтовые строки), ответы на `GroupValueRead` и защиту от эха/петель.
* **Полностью локально:** для работы не требуется облако или подключение к интернету.

## Быстрый старт и установка
1. Откройте административный интерфейс ioBroker и перейдите на вкладку **Адаптеры**.
2. Найдите **KNX** (`iobroker.knx`) и нажмите **Установить (+)**.
3. После создания экземпляра (`knx.0`) автоматически открывается страница настройки адаптера.

---

## Как пользоваться - пошаговое руководство
### 1. Установка и активация лицензии
Если в вашем проекте ETS используется <b>500 или меньше групповых адресов</b>, вы можете пропустить этот шаг и перейти сразу к [Шаг 2](#2-configure-gateway--knx-ip-secure).

При первом запуске адаптер отображает текущий статус лицензии и Host ID:

* **(1)** Ваш **System / Host ID** (обязателен при создании лицензии на `iobroker.net`).
* **(2)** Нажмите здесь, чтобы открыть диалог лицензии.

![License first start](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-first-start-mod.jpg)

Есть два способа добавить вашу лицензию:

* **(1)** Получите вашу лицензию напрямую онлайн из вашего аккаунта на `iobroker.net`, **или**
* <b>(2)</b> Вставьте лицензионный ключ, который вы сгенерировали вручную, на <a data-n="1" href="https://iobroker.net/">https://iobroker.net</a>.

![Установка вариантов лицензий](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-1-Install-License-mod.jpg)

При использовании онлайн-получения **(1)** введите свои учетные данные `iobroker.net`:

![Вход по онлайн-лицензии](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-2-Install-License-online-mod.jpg)

Выберите лицензию, назначенную вашему Host ID:

![Выберите онлайн-лицензию](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-3-Install-License-online-mod.jpg)

Подтвердите и сохраните диалог - адаптер теперь открывает лицензированное количество точек данных:

![Сохранить примененную лицензию](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-4-Install-License-online-mod.jpg)

---

### 2. Настройка шлюза и KNX IP Secure
Откройте вкладку <b>CONFIGURATION</b> вашего экземпляра `knx.0`, чтобы настроить подключение к шлюзу KNX, при необходимости параметры KNX IP Secure и загрузку проекта ETS.

![Настройка адаптера KNX и KNX IP Secure](../../../en/adapterref/iobroker.knx/docs/pictures/knx-config-secure-import.jpg)

#### Стандартные настройки шлюза
| # | Field | Description |
|---|---|---|
| **(1)** | **IP-адрес KNX-шлюза** | IPv4-адрес вашего интерфейса или маршрутизатора KNX/IP (например, `192.168.1.20`). |
| **(3)** | **Физический адрес KNX** | Индивидуальный адрес KNX, используемый этим экземпляром ioBroker (например, `1.1.250`). **Важно:** это **не** должен быть физический адрес самого шлюза, и он **не** должен заканчиваться на `.0`! |
| **(4)** | **Пакетов KNX в секунду** | Ограничение скорости отправки телеграмм KNX (по умолчанию: `20`-`25`, максимум рекомендуется `40`). Уменьшите это значение, если ваш шлюз отключается при высокой нагрузке на шину. |
| **(5)** | **локальный IP-адрес ioBroker** | Локальный IP-адрес сетевого интерфейса, к которому выполняется привязка (`0.0.0.0` привязывается ко всем интерфейсам; на хостах с несколькими сетевыми интерфейсами или в средах Docker выберите конкретный IP-адрес локальной сети). |
| **(6)** | **loglevel** | Уровень подробности журнала адаптера (`Info` для обычной работы; переключите на `Debug` / `Silly` для диагностики неполадок). |
| **(6)** | **loglevel** | Уровень подробности журнала адаптера (`Info` для обычной работы; переключите на `Debug` / `Silly` для диагностики неполадок). |
| **(12)** | **GA-TOOLS** | Переключает на представление управления [GA-Инструменты](#5-ga-tools-properties-multiselect-status-actuator--direct-control). |
| **(12)** | **GA-TOOLS** | Переключает на представление управления [GA-Tools](#5-ga-tools-properties-multiselect-status-actuator--direct-control). |

#### KNX IP Secure (TCP-туннелирование)
Если ваш KNX/IP-интерфейс использует <b>KNX IP Secure</b>, включите и настройте его непосредственно в карточке <b>KNX IP Secure</b>:

* **(7) Включение KNX IP Secure (туннелирование TCP):** Активирует зашифрованное туннелирование KNX IP Secure через TCP (порт `3671`).
* **(8) ИМПОРТ ФАЙЛА `.KNXKEYS`:** Нажмите, чтобы загрузить файл связки ключей `.knxkeys`, экспортированный из ETS (ETS → Project → Export Security Keyring). При появлении запроса введите пароль связки ключей.
* Адаптер автоматически считывает **Interface**, доступных **Tunneling Users**, **User ID**, **User Password** и **Tunneling Individual Address** (и автоматически выбирает подходящий слот для туннелирования).
* **Важно:** Всегда выбирайте **туннельного пользователя** (`User ID >= 2`), а **не** пользователя для ввода в эксплуатацию (`User ID = 1`), если только ваш шлюз не требует иного.
* Все конфиденциальные учетные данные (пароли / ключи) хранятся в ioBroker в зашифрованном виде с использованием AES-192-CBC.

> Нажмите кнопку **Save** внизу страницы настроек, чтобы применить параметры шлюза.

---

### 3. Импорт проекта ETS (`.knxproj`) и просмотр диалога
В карточке **Загрузка файла проекта KNX** (см. скриншот выше):

* **(9) импортировать только новые точки данных:**
* **Проверено (по умолчанию):** Сохраняет существующие объекты KNX в ioBroker, пользовательские флаги, связи статусов и прямые ссылки (Direct Links) без изменений; добавляет только вновь обнаруженные групповые адреса.
* **Без отметки:** Также пересоздаёт существующие объекты групповых адресов из файла `.knxproj`.
* **(10) Перетащите файл или выберите его:** Перетащите сюда экспортированный файл `.knxproj` из **ETS 4, ETS 5 или ETS 6 (до ETS 6.4+)** или нажмите, чтобы выбрать его.
* **Файлы `.knxproj` с защитой паролем** полностью поддерживаются - запрос пароля появится автоматически (работает как по HTTPS, так и по обычному HTTP).

#### Диалог проверки и исправления импорта ETS
Перед записью объектов в ioBroker адаптер проверяет каждый разобранный групповой адрес: наличие DPT и совместимость размера в битах с размером объекта коммуникации ETS, флаги Read/Write, а также дублирующиеся ID объектов. При обнаружении любых проблем автоматически открывается диалог <b>ETS Import Review & Correction</b>:

![Диалог проверки и исправления импорта ETS](../../../en/adapterref/iobroker.knx/docs/pictures/knx-import-review-dialog.jpg)

* **Чипы сводки (вверху):** быстро фильтруют или показывают общее количество объектов, отсутствующие или некорректные DPT, отсутствующие флаги либо повторяющиеся ID.
* **Умный выпадающий список DPT с фильтрацией по размеру бита:** Если у GA отсутствует или несовместим DPT, выпадающий список автоматически ограничивает варианты DPT, которые соответствуют точной разрядности объекта связи ETS (например, *только 1-битные DPT*: `DPT1.001 - Switch`, `DPT1.002 - Boolean`, `DPT1.008 - Up/Down`).
* **Кнопки массового быстрого исправления:**
* **Сделать дублирующиеся ID уникальными** - автоматически устраняет конфликты идентификаторов объектов.
* <b>Включить отсутствующие флаги чтения/записи</b> - задаёт разумные значения по умолчанию для объектов, у которых нет этих флагов.
* **Снять выбор с нерешённых** - пропускает строки, в которых ещё есть нерешённые ошибки, чтобы можно было импортировать все корректные объекты без проблем.
* **Применить изменения и импортировать:** записывает выбранные объекты в ioBroker и **автоматически перезагружает работающий адаптер - ручной перезапуск не требуется!**
* **Неблокирующая начальная синхронизация:** после подключения (или горячей перезагрузки) адаптер в фоновом режиме считывает начальные значения для GA, которые имеют как возможность чтения (Read), так и записи (Write), не блокируя обычную работу KNX.

---

### 4. Объекты, флаги и типы точек данных (DPT)
#### Дерево объектов
В соответствии с `knx.0` адаптер воспроизводит иерархию групповых адресов ETS (Главная группа → Средняя группа → Групповой адрес). Устройства также распределяются по помещениям согласно структуре здания в ETS.

#### Как флаги ETS соотносятся с флагами ioBroker
При импорте адаптер анализирует все Communication Object References (COR), связанные с каждым групповым адресом, и преобразует флаги KNX во флаги ioBroker `common.read` / `common.write`:

| KNX Чтение (`R`) | KNX Запись (`W`) | KNX Передача (`T`) | ioBroker `read` | ioBroker `write` | Поведение |
| - | - | - | - | - | Значение обновляется пассивно при трафике на `GroupValue_Read` / шине |
| `x` | - | - | `x` | `x` | Запись любого значения в это состояние вызывает KNX `GroupValue_Read` |
| - | `x` | - | - | `x` | Запись в это состояние отправляет KNX `GroupValue_Write` на шину |
| - | - | `x` | `x` | - | Состояние обновляется, когда шина отправляет `GroupValue_Response` / `Write` |
| `x` | - | `x` | `x` | `x` | Получает обновления шины **и** позволяет запускать `GroupValue_Read` |
| `x` | - | `x` | `x` | `x` | Получает обновления от шины **и** позволяет инициировать `GroupValue_Read` |

#### Автоматическое определение статуса и актуатора
Экспорт ETS не сохраняет явно, какая GA состояния принадлежит к какой GA актуатора. При импорте адаптер эвристически сопоставляет пары, чьи имена содержат `"status"` / `"state"` (или аналогичные), со сходством имён более 90 % и совместимыми DPT.
*Совет: используйте единообразное именование в ETS, например `GF Living Ceiling Light Switch` и `GF Living Ceiling Light Switch Status`.*

#### Типы точек данных (DPT)
Поддерживаются все стандартные DPT (типы данных датчиков) KNX Association, включая `DPT1` по `DPT232` и далее:

* **Single values & strings:** e.g. `DPT1.001` (Boolean switch), ...
* **Составные DPT / DPT с несколькими полями:** например, `DPT3.007` (управление диммированием: 1-битное направление + 3-битное количество шагов, в формате `"0,5"`), `DPT232.600` (цвет RGB в формате `#RRGGBB` или `[r, g, b]`).

---

### 5. GA-Tools: Свойства, Множественный выбор, Статус-актуатор & Прямое управление
Перейдите на вкладку **GA-TOOLS** **(12)**, чтобы просматривать, изменять, связывать и тестировать групповые адреса без повторного импорта вашего проекта ETS.

#### Просмотр и редактирование отдельных свойств GA
![GA-Tools: свойства](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-6-GATools-mod.jpg)

1. **Дерево групповых адресов и выбор:** Просмотр или фильтрация ваших групповых адресов.
2. **Выбранное имя GA:** Отображает полный ID объекта ioBroker и номер GA.
3. **Флаги ioBroker:** переключение флагов `read` / `write` / `autoread` напрямую.
4. **Выбор DPT:** Изменение или назначение типа данных KNX (Datapoint Type), например, если для группового адреса (GA) в ETS не был указан DPT.
5. **Распознанный GA актуатора** / **6. Распознанный GA статуса:** Показывает обнаруженные или вручную привязанные парные адреса актуатора и статуса.

#### Массовое редактирование с множественным выбором
Выберите несколько групповых адресов (без существующих связей), чтобы изменить общие свойства (например, флаги или DPT) за один шаг:

![GA-Tools Multiselect](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-4-GATools-mod.jpg)

1. Несколько выбранных GA.
2. Свойства, доступные для пакетного редактирования.
3. Свойства, заблокированные во время множественного выбора (например, отдельные связи).

#### Управление связями состояний и исполнительных устройств
Просмотр и удаление существующей связи «Статус-Исполнительное устройство»:

![GA-Tools view/remove relation](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-2-GATools-mod.jpg)

1. Отображает текущую сопряжённую Actuator GA и Status GA.
2. Нажмите, чтобы удалить связь, если она была некорректной.

Чтобы вручную создать новую связь «Статус-Исполнительный механизм», выберите GA **(1)**, нажмите кнопку-ссылку **(2)** и выберите соответствующую парную GA в диалоговом окне с деревом **(3)**:

![GA-Tools создание связи](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-5-GATools-mod.jpg)

#### Прямое управление (тестирование на живой шине)
Каждый выбранный групповой адрес в GA-Tools также предоставляет аккордеон **Direct Control**:

* **Чтение с шины (`GroupValue_Read`):** Отправляет немедленный запрос на чтение на шину KNX и отображает текущее значение ответа и временную метку.
* **Запись в шину (`GroupValue_Write`):** отправляет тестовое значение непосредственно в шину KNX (например, переключает выключатель `DPT1.001` или записывает процент диммирования `DPT5.001`), не покидая интерфейс администратора. Удобно для ввода в эксплуатацию и проверки DPT.

---

### 6. Прямая ссылка: подключение KNX к внешним состояниям ioBroker
**Direct Link** связывает любой групповой адрес KNX с любым не-KNX состоянием ioBroker (например, кнопки Zigbee, выключатели Homematic, реле Shelly, лампы Philips Hue / WLED, плееры Sonos, метеостанции или адаптеры времени и даты) <b>без написания JavaScript или правил Blockly</b>.

![Архитектура прямого соединения и поток данных](../../../en/adapterref/iobroker.knx/docs/pictures/knx-directlink-flow.jpg)

Возможности движка Direct Link:

* **Полное сосуществование связей Status-GA и Actuator-GA:** Вы можете привязать прямую ссылку (Direct Link) к GA актуатора KNX, **даже если эта GA уже связана с GA статуса**!
* **Автоматические ответы на `GroupValue_Read`:** Когда устройство KNX отправляет `GroupValue_Read` на связанный GA (направление `both` или `toKnx`), адаптер автоматически отвечает текущим значением внешнего состояния ioBroker.
* **Защита от эха и петель:** предотвращает обратную связь между KNX и сторонними адаптерами (включая объекты-псевдонимы и допуск на округление float для DPT9).

`, и я не вижу, что именно нужно перевести. Здесь нет связанного текста или других фрагментов.

Если вы пришлёте остальные фрагменты документации ioBroker, я переведу их, сохраняя id, теги и обозначения, как описано в правилах. Или, если вам нужен перевод только этого заголовка, укажите это явно. Тогда я дам его в том же формате, например: `<p id="0">Настройка прямой связи в GA-Tools
![Настройка прямой ссылки GA-Tools](../../../en/adapterref/iobroker.knx/docs/pictures/knx-gatools-directlink.jpg)

1. **(1) Выберите групповой адрес KNX** в дереве слева (связанные групповые адреса отмечены значком ссылки).
2. **(2) Связь состояния и исполнительного устройства (необязательно):** Связанный объект состояния статуса (например, `1/1/11`) может оставаться активным одновременно с прямой связью, а также автоматически используется как опорное текущее состояние, когда включён режим **Toggle**!
3. **(3) Целевое состояние ioBroker:** Нажмите на значок лупы, чтобы выбрать любое внешнее состояние ioBroker в браузере объектов:

![Браузер объектов для прямой ссылки](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-8-GATools-DirectLink-mod.jpg)

Выберите нужное состояние не-KNX <b>(1)</b> и подтвердите выбор кнопкой <b>OK (2)</b>.

4. **(4) Направление:** Выберите, в каком направлении будут передаваться значения:
* **Двунаправленный (`both`):** Изменения в KNX обновляют внешнее состояние, а изменения во внешнем состоянии отправляются в KNX.
* **Только ioBroker -> KNX (`toKnx`):** пересылает на шину KNX только изменения внешних состояний ioBroker (подходит для кнопок, датчиков, метеостанций или синхронизации времени).
* **Только KNX -> ioBroker (`fromKnx`):** Пересылает только телеграммы KNX в соответствующее состояние ioBroker (идеально для настенных выключателей KNX, управляющих Hue, Shelly или Sonos).
5. **(5) Параметры прямой ссылки:** Настройте поведение с помощью переключателей и нажмите **SAVE** (или **DELETE**, чтобы удалить ссылку).

#### Полный справочник параметров прямых ссылок
| Вариант | Доступно для | По умолчанию | Описание |
|---|---|---|---|
| **Направление** | Все DPT | `Bidirectional` | `both` (KNX ↔ ioBroker), `toKnx` (ioBroker → KNX) или `fromKnx` (KNX → ioBroker). |
| **Отправлять повторные одинаковые значения** | Все DPT | `Off` | Пересылает события даже тогда, когда новое значение совпадает с предыдущим (необходимо для кнопок без состояния, таких как `single_click` Zigbee, которые всегда отправляют `true`). |
| **Только подтверждённые значения (`ack=true`)** | Все DPT | `Off` | Обрабатывает только подтверждённые обновления состояния (`ack=true`) от внешнего адаптера и игнорирует неподтверждённые состояния команд (`ack=false`). |
| **Переключатель (вкл/выкл)** | `DPT1.*` (1 бит), если направление включает `toKnx` | `Off` | При каждом входящем внешнем триггере считывает текущее состояние связанной Status GA (или самой GA, если Status GA не связана) и отправляет в KNX **инвертированное** логическое значение (`true → false`, `false → true`). |
| **Инвертировать значение** | `DPT1.*` / числовые DPT | `Off` | Инвертирует логические значения (`true ↔ false`) или отражает числовые диапазоны (`min ↔ max`). |
| **Диапазон min/max шкалы** | Числовые DPT (например, `DPT5`, `DPT7`, `DPT9`) | `Off` | Линейно пересчитывает значения между `common.min`/`common.max` внешнего состояния (например, `0..255`) и диапазоном KNX DPT (например, `0..100%`). |
| **Диапазон масштабирования min/max** | Числовые DPT (например, `DPT5`, `DPT7`, `DPT9`) | `Off` | Линейно пересчитывает значения между `common.min`/`common.max` внешнего состояния (например, `0..255`) и диапазоном DPT KNX (например, `0..100%`). |

#### Поддерживаемые типы внешних состояний и автоматические преобразования
| Автоматическое преобразование Foreign ioBroker `common.type` с KNX DPT |
| `boolean` | Напрямую соответствует `DPT1.*` (а для числовых DPT - `0`/`1`); поддерживает **Invert** и **Toggle**. |
| `number` | Соответствует `DPT5`, `DPT6`, `DPT7`, `DPT8`, `DPT9`, `DPT12`, `DPT13`, `DPT14`, `DPT17`, `DPT18`, `DPT20`; необязательно **линейное масштабирование min/max** & **Invert**; `> 0` / `0` для `DPT1.*`. |
| `string` | Соответствует `DPT16.*` (текст ASCII/ISO-8859-1 длиной 14 байт), `DPT232.600` (строки RGB в шестнадцатеричном формате `#RRGGBB`), `DPT10`/`DPT11`/`DPT19` (строки дат и времени в формате ISO) либо разбирает числовые и логические строки (`"true"`, `"on"`, `"42.5"`). |
| `array` / `object` / `mixed` | Поддерживает RGB-массивы `[r, g, b]` / `{r, g, b}` для `DPT232.600`, `Date` / временные метки для `DPT10`/`DPT11`/`DPT19`, а также универсальные значения для состояний `mixed`. |
| `file` | Не поддерживается (автоматически отфильтровано). |
| `file` | Не поддерживается (автоматически отфильтровывается). |

#### Практические рецепты прямых ссылок
* **Беспроводная кнопка Zigbee / Homematic → переключение светильника KNX (со статусным GA):**
1. Убедитесь, что статусная ГА (`1/1/11`) вашего исполнительного механизма KNX (например, `1/1/10`, `DPT1.001`) связана в разделе **State-Actuator Relation**.
2. В поле **Direct Link** выберите состояние события кнопки (например, `zigbee.0.xxxx.single_click`).
3. Установите **Direction** = `Only ioBroker -> KNX`.
4. Включите **Send repeated identical values** (чтобы последовательные нажатия `true` всегда запускали срабатывание).
5. Включите параметры **Только подтвержденные значения (`ack=true`)** и **Переключатель (вкл/выкл)**.
6. Результат: при каждом нажатии кнопки считывается фактическое состояние света KNX (`1/1/11`), и свет надежно включается или выключается!
* **Диммер Philips Hue / WLED (`0..255`) ↔ диммер KNX (`DPT5.001`, `0..100%`):**
1. Выберите KNX GA `DPT5.001` и свяжите состояние яркости Hue/WLED.
2. Установите **Direction** = `Bidirectional` и включите **Scale min/max range**.
3. Результат: `0..255` и `0..100%` конвертируются без проблем в обоих направлениях, без циклов эха.
* **Температура метеостанции → дисплей KNX (`DPT9.001`):**
1. Выберите групповой адрес KNX наружной температуры (`DPT9.001`) и свяжите с ним состояние датчика погоды.
2. Установите **Direction** = `Only ioBroker -> KNX` и включите **Initial sync on start/connection**.
3. Результат: контроллеры комнат KNX автоматически получают обновления температуры, а также могут в любой момент запросить температуру с помощью `GroupValue_Read`.

---

### 7. Лучшие практики и устранение неполадок
* **Сначала очистите проект ETS:** назначьте корректные DPT каждому коммуникационному объекту и не используйте специальные символы `",./;&%$§[]"` в названиях GA.
* **Единообразные имена GA:** называйте GA исполнительных устройств и их статуса одинаково (например, `GF Living Light Switch` и `GF Living Light Switch Status`), чтобы автоматическое сопоставление работало без дополнительной настройки.
* **Правило для физического адреса:** настроенный **физический адрес KNX** не должен совпадать с собственным физическим адресом шлюза KNX/IP и не должен заканчиваться на `.0` (это важно при использовании линейных соединителей).
* **Проблемы с KNX IP Secure:** Убедитесь, что вы выбрали **пользователя для туннелирования (`User ID >= 2`)**, а не пользователя для ввода в эксплуатацию (`User ID = 1`), что ваш шлюз поддерживает туннелирование KNX IP Secure TCP на порту `3671`, и что файл `.knxkeys` соответствует текущей запрограммированной конфигурации безопасности ETS.
* **Нагрузка на шину / разрывы соединения:** Держите **количество пакетов KNX в секунду** на уровне `40` или ниже (обычно `15`-`25` для старых шлюзов). Если шлюз разрывает соединение при запуске, уменьшите частоту пакетов.
* **Недоступность шлюза:** Если шлюз KNX/IP недоступен, адаптер автоматически повторяет попытки подключения. Чтобы просмотреть сведения о подключении или телеграммах в журнале ioBroker, установите **loglevel** на вкладке «Конфигурация» в значение `Debug`.

## Planned features
* Импорт ESF
* Инструмент мониторинга шины GA-Mon

<!-- Заглушка для следующей версии (в начале строки):

### **В РАБОТЕ** -->
## Большое спасибо за поддержку и помощь
* bluefox
* foxriver76

## Changelog

### 2.0.50 (2026-11-29)

* **KNX IP Secure (TCP Tunneling):** added full KNX IP Secure support including `.knxkeys` ETS keyring import, tunneling user selection, and AES-192-CBC encrypted credential storage
* **ETS Import Review & Correction Dialog:** added interactive pre-import validation with bit-size-filtered DPT suggestions, bulk quick-fixes, hot-reload without adapter restart, and non-blocking background startup synchronization for RW states
* **Direct Link Overhaul:**
  * Direct Link can now coexist with Status-GA / Actuator-GA relations
  * added direction control (`both`, `toKnx`, `fromKnx`), initial sync, repeated-value forwarding, `ack=true` filter, value inversion, min/max linear scaling, multi-type conversions (RGB, Date/Time, 14-byte strings), and echo/loop protection
  * added **Toggle (switch on/off)** option for `DPT1.*` group addresses (reads linked Status-GA or own state and sends inverted value on trigger)
* **GA-Tools Direct Control:** added live Read/Write testing directly inside GA-Tools
* migrated backend and admin UI codebase to TypeScript
* fixed KNX telegram Repeat flag (`R`) and Priority bits in `easy-knx` (prevents repeated-flag telegrams and
  system-priority bus congestion since v2.0.31) (#357, #353)
* fixed KNXnet/IP disconnect request handling and disconnect channel ID logging (#375)
* fixed Direct Link state selection in GA-Tools (`SimpleTreeView` item selection & alias object hierarchy) and prevented
  endless state update loops with alias states (#374, #334)
* fixed password-protected ETS6 project import over plain HTTP (pure-JS PBKDF2-SHA256 fallback when
  `window.crypto.subtle` is unavailable) (#434)
* fixed crash on startup/read when a linked foreign state is missing or `null` and added GA/state name to warning logs
  (#382)
* fixed crash/dropped writes when `state.from` is `undefined` (#364)
* improved large ETS project import performance (`syncObjects` batch lookup), error reporting, and reliable adapter
  restart after import (#377)
* fixed crash of the ETS project import (DOMParser mimeType, @xmldom/xmldom 0.9) (#424, #412)
* fixed crash of the ETS project import for projects without group addresses and for some incomplete DPTs
* a failing ETS project import no longer terminates the adapter
* fixed: a second ETS project import without adapter restart contained the group addresses of the previous import
* fixed invalid common.min/max for boolean states (ETS 4 projects)
* added Node.js 26 to CI test workflow and verified Node.js 26 compatibility (#401)
* updated illustrated How-to-Use documentation (English `README.md` and German `docs/de/README.md`)
* maintenance and dependency updates

### 2.0.41 (2026-08-09)

* maintenance and dependency updates

### 2.0.40 (2026-04-05)

* fixed connection state response handling

### 2.0.39 (2026-04-05)

* added support for ETS 6.4.1
* bug fixing
* dependency updates

### 2.0.38 (2026-03-01)

* 0

### 2.0.37 (2026-02-20)

* dependency updates
* bug fix in adapter configuration

### 2.0.35 (2026-02-05)

* dependency updates
* bug fixing in GA-Tools
* feature enhancements in GA-Tools

### 2.0.33 (2025-06-22)

* unstable knx-connection problem solved

### 2.0.31 (2025-05-22)

* updated the adapter import schema for ETS 6.3.1
* nodejs >= 22 is required

### 2.0.30 (2024-12-22)

* fixed GUI errors, starting redesign GA-Tools

### 2.0.29 (2024-12-11)

* updated the adapter import schema for ETS 6.3.0
* nodejs >= 20 is required

### 2.0.28

* Update license related data and fix package version

### 2.0.27 (02.05.2024)

* updated the adapter import schema for ETS 6.2.2
* fixed UTF-8 error

### 2.0.26 (28.03.2024)

* updated the adapter import schema for ETS 6.2.1
* nodejs >= 18 is required

### 2.0.25 (03.03.2024)

* updated the adapter import schema for ETS 6.2.0
* small bug-fixes

### 2.0.24 (24.11.2023)

* updated the adapter import schema for ETS 6.1.1

### 2.0.23 (11.10.2023)

* corrected wrong GW Port after adapter upgrade
* allow self-defined values for min and max
* some small other fixes

### 2.0.22 (04.07.2023)

* added import specification, solved problems in GaTools

### 2.0.21 (17.06.2023)

* fixed license handling

### 2.0.20 (16.06.2023)

* fixed license handling with js-controller Version > 5

### 2.0.19 (29.05.2023)

* added ETS V6.1.0 import
* required node version >= 16.13.1

### 2.0.18 (08.04.2023)

* fixed send-delay
* small changes

### 2.0.17 (14.10.2022)

* added ETSv6.0.6 import
* major changes in Adapter Config UI
* fixed change of port settings for LAN-GW

### 2.0.16 (04.09.2022)

* added ETSv6.0.5 import

### 2.0.15 (02.06.2022)

* fixed import error with extrem large KNX catalogue files
* fixed unrecognized connection breaks

### 2.0.14 (08.04.2022)

* added ETSv6.0.4 (override 6.0.3)
* small bugfixes

### 2.0.13 (12.03.2022)

* added ETSv5.7.7 import
* fixed "unknown value" bug
* some other small fixes

### 2.0.12 (25.02.2022)

* fixed handling of undefined DP
* updated the data point types
* fix warning with incompatible DPT in future
* the biggest issue of all: I get shocked because of the war in Ukraine. My thoughts are with the people of Ukraine, I
  am infinitely sorry for what is happening to them and their country. It is an inhuman shame.
* can't fix it, but I appeal to everyone: Be neighbors and not enemies. Respect the other and do not fight yourselves.

### 2.0.11

* fixed password handling for projects from upgraded ETS

### 2.0.10

* import of ETS6.0.2 projects **ETS6.0.1 not possible**
* bugfixes

### 2.0.9

* import password protected project files
* bug fixes

### 2.0.8

* fixed bug with unackn write
* fixed bug in linkedState

### 2.0.7

* fixed bug with unable to write on KNX

### 2.0.6

* fixed problem on ETSv6 import
* many small bugfixes
* implemented GA-Tools directLink feature

### 2.0.5

* fixed problem on ETSv4 import
* corrected some messages
* corrected DPT14.x min and max range

### 2.0.4

* fixed DPT9.xxx calculation
* implemented date-and-time DPT19.00x
* fixed confusing "no license error"
* small bugfixes

### 2.0.3 (2021-12-04)

* fixed counting 1st Datapoint
* automaticly remove old V1 license", preventing confusion after upgrade from V1 to V2

### 2.0.1

* fixed problem with license acceptance

### 2.0.0 (2021-11-15) **Major release**

* Breaking change! => new license is neccessary V1 Licenses will not work => V1 business Licenses can changed to V2
* complete refactoring of knx-admin
* added Tool for handling GA in knx-admin
* fixed many bugs (in knx-stack, on importing ETS Projects, reconnect and timeouts)
* added new datapoint types
* added import till ETS V6
* changed license management

### 1.0.46 (2021-03-23)

* New admin GUI

### 1.0.45 (2021_03_22)

* import of ETS v5.7.5 projects

### 1.0.44 (2021_01_22)

* fixed act and state handling
* added some new datapoint types
* fix facility and room recognition and device allocation

### 1.0.42 (2020_09_03)

* Fixed problem with missing index_m.html

### 1.0.41

* fixed bug on GroupValue_Response event
* corrected connection to Gira GW

### 1.0.40

* fixed some import errors for ETS 5.7.x
* fixed bug on GroupValue_Response event

### 1.0.39

* fixed import error

### 1.0.38

* fixed some bugs on import
* show warning if import-file is password protected

### 1.0.37 (2010-01-31)

* update for ETS 5.7.3 import

### 1.0.36 (2019-10-16)

* some bugs fixed

### 1.0.35 (2019-09-15)

* fixed permanent reconnects, if no traffic on knx-bus

### 1.0.34 (2019-09-15)

* changes on importer for detecting project-id

### 1.0.33 (2019-09-12)

* fixed bug while writing to bus
* added units to states
* fixed "read/write of undefined" error

### 1.0.32 (2019-09-03)

* updated importer for ETS V5.7.2, some changes in KNX-stack state-machine

### 1.0.31

* some fixes on ETS5.7.2 importer
* small changes in knx-stack statemachine
* added (again) phys address to admin config dialog
* fixed bug in deviceTree generation

### 1.0.30

* new Importer for ETS5.7.2 knxproj files
* extended accepted Data point types
* new adapter configuration menu
* implemented a switch for the user to decide to use "true" and "false" or "0" or "1" for binary values
* fixed bug in GroupValue_Read
* implemented a selector for local network interface for KNX to Gateway communication
* extended State Object for later features
* fixed some small other bugs

### 1.0.20

* fixed bug in handling KNX-data packages, which occurs periodical reconnects
* fixed bug in KNX-project file upload procedure

### 1.0.19

* reverted to true/false handling for DPT1.x

### 1.0.18

* fixed upload issue with ETS5.6.x project files
* switched values for "boolean" from 1 and 0 to true false
* fixed recognition of role set for DPT1.x to switch
* fixed DPT16.xxx writing to KNX-Bus with values < 14Byte

### 1.0.17 (2018-08-16)

* Better state processing
* Add configurable package rate
* corrected Bug in "import only new objects"

### 1.0.15 (2018-07-18)

* change ChID on reconnect
* on Startup read wait for response of State channel or timeout

### 1.0.13 (2018-07-04)

* elimination of special signs while importing
* small bug-fixes

### 1.0.12 (2018-06-19)

* reduced and sorted log output
* small bug-fixes
* NEW Feature: request State/Val of stateObject from KNX-Bus

### 1.0.11 (2018-05-27)

* fixed DPT1 correcting value problem
* fixed reconnect problem
* other small optimizations and fixes

### 1.0.10 (2018-05-04)

* closing local port in case of undefined connection state
* added advanced debug-level via adapter-config
* many fixes

### 1.0.9 (2018-04-29)

* changed to state-wise processing
* fixed "disconnect-request"
* changed connection handling with knxd
* many small fixes

### 1.0.8 (2018-04-04)

* modified package queue
* fixed ACK if sending to KNX-Bus
* many small fixes

### 1.0.7 (2018-03-16)

* fixed Adapter-lock while uploading projects

### 1.0.6 (2018-03-11)

* fixed connection problem
* corrected package counter

### 1.0.5 (2018-03-01)

* fixed empty objects, related to DPT1 (error message \[object Object\] unknown Input value)
* fixed path variable
* fixed bug with GA's containing a "/" in the name (on proj-import)
* start implementing crosswise property update on corresponding DPT (on proj-import)

### 1.0.4 (2018-02-27)

* schema update for room enumeration coming up with ETS 5.6

### 1.0.2 (2018-02-27)

* kleine Fehler beseitigt

### 1.0.1 (2018-02-26)

* fixed certificate error

### 1.0.0 (2018-02-25)

* substitution of used KNX-stack with own from scratch build stack
* implemented full scale of DPT according to "System Specifications, Interworking, Datapointtypes" from KNX Association
* hardening connection handling for tunneling connections
* upgrade Adapter-configuration Interface to be ready with Admin3
* removed "Delay Slider" because of the new knx-stack
* many other small changes
* fixed post-comma values to scale-value of DPT
* implemented "add" mode for knx project upload (existing Objects stay as they are, only new Objects where added)

### 0.8.6 (2017-06-17)

* some small bug-fixes
* insert slider to set a sendDelay for slow KNX/LAN Gateways to prevent connection loss

### 0.8.5 (2017-06-05)

* project loader rebuild, dpt13-fix

### 0.8.3 (2017-04-24)

* added act channel update of corresponding state
* fix bug in state-vis update
* optimized knxproj upload

### 0.8.2 (2017-02-26)

* implemented device-config parsing from knxproj
* better choice of state/val of DP objects

### 0.8.1 (2017-02-06)

* fixed DPT1 switch problem

### 0.8.0 (2017-02-xx) comming soon

### 0.7.3 (2016-12-22)

* (chefkoch009) more DPT's are supported
* faster Startup
* implemented generation of room list with device dependencies

### 0.7.2 (2016-11-20)

* (chefkoch009) added necessary dependencies

### 0.7.1 (2016-11-19)

* (chefkoch009) Support standard KNX/LAN Gateways.

### 0.7.0 (2016-10-13)

* (chefkoch009) Support of project export

### 0.6.0 (2016-07-20)

* (chefkoch009) redesign

### 0.5.0

* (vegetto) include vis widget

#### 0.4.0

* (bluefox) fix errors with grunt

#### 0.2.0

* (bluefox) initial release

## License

The CC-NC-BY License (CC-NC-BY)

Copyright (c) 2016-2026 K.Ringmann info@punktnetzwerk.net

THE WORK IS PROVIDED UNDER THE TERMS OF THIS CREATIVE
COMMONS PUBLIC LICENSE ("CCPL" OR "LICENSE"). THE WORK IS PROTECTED BY
COPYRIGHT AND/OR OTHER APPLICABLE LAW. ANY USE OF THE WORK OTHER THAN AS
AUTHORIZED UNDER THIS LICENSE OR COPYRIGHT LAW IS PROHIBITED.

BY EXERCISING ANY RIGHTS TO THE WORK PROVIDED HERE, YOU ACCEPT AND AGREE
TO BE BOUND BY THE TERMS OF THIS LICENSE. TO THE EXTENT THIS LICENSE MAY
BE CONSIDERED TO BE A CONTRACT, THE LICENSOR GRANTS YOU THE RIGHTS
CONTAINED HERE IN CONSIDERATION OF YOUR ACCEPTANCE OF SUCH TERMS AND
CONDITIONS.

Read full license text in [LICENSE](https://github.com/ioBroker/ioBroker.knx/blob/master/LICENSE)