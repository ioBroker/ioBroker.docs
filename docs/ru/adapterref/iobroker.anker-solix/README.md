---
chapters: {"pages":{"en/adapterref/iobroker.anker-solix/README.md":{"title":{"en":"ioBroker.anker-solix"},"content":"en/adapterref/iobroker.anker-solix/README.md"},"en/adapterref/iobroker.anker-solix/docs/docker-buanet.md":{"title":{"en":"Anker Solix im buanet/iobroker-Container"},"content":"en/adapterref/iobroker.anker-solix/docs/docker-buanet.md"},"en/adapterref/iobroker.anker-solix/CREDITS.md":{"title":{"en":"Credits & acknowledgments"},"content":"en/adapterref/iobroker.anker-solix/CREDITS.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.anker-solix/README.md
title: ioBroker.anker-solix
hash: NZpy+D7t5/D3111nLLQ6FEkAq+9NPh2Y66Y/IefrkcU=
---
# IoBroker.anker-solix

![Версия NPM](https://img.shields.io/npm/v/iobroker.anker-solix.svg)

Адаптер ioBroker для систем питания **Anker Solix** (Solarbank, Smart Meter, PPS, зарядное устройство для электромобиля и другие). Он основан на интеграции Home Assistant [thomluther/ha-anker-solix](https://github.com/thomluther/ha-anker-solix) и использует ту же неофициальную библиотеку на Python **solixapi**.

> **Поддерживаемые операционные системы** > > | ОС | Статус |
> |----|--------|
> | **Linux** | Основная целевая платформа для продакшена - проверяется в CI (Docker, NAS, Raspberry Pi, …) |
> | **Windows** | **Поддерживается и протестирован** на ioBroker for Windows (Python 3.12+) |
> | **macOS** | **Не поддерживается** - автоматическая установка Python/venv не проверялась |
> > Установка через npm / каталог `package.json`: ** `linux` ** и ** `win32` ** только. Подробности: [Поддерживаемые платформы](#supported-platforms).

Небольшой **Python-мост** (постоянно работающий демон, как и HA) опрашивает облако Anker и, при необходимости, MQTT, после чего передает значения как состояния ioBroker. Необязательные группы сущностей (начиная с v0.9.0) повторяют охват HA: по умолчанию включена только **Core**, чтобы ограничить нагрузку на API.

## Содержание
1. [Отказ от ответственности и условия использования](#disclaimer--usage-terms)
2. [Поддерживаемые платформы](#supported-platforms)
3. [Как работает этот адаптер в ioBroker](#how-this-adapter-works-in-iobroker)
4. [Требования и установка](#requirements--installation)
5. [Конфигурация](#configuration)
6. [Учётная запись Anker & кэш входа](#anker-account--login-cache)
7. [Ограничения](#limitations)
8. [Поддерживаемые устройства](#supported-devices)
9. [Структура состояний & группы сущностей](#state-structure--entity-groups)
10. [MQTT](#mqtt-managed-devices)
11. [Примечания об особых устройствах](#special-device-notes)
12. [Устранение неполадок входа / опроса](#troubleshooting-login--poll)
13. [Сервисы](#services)
14. [Благодарности и дополнительная литература](#credits--further-reading)
15. [Журнал изменений](#changelog)
16. [Публикация](#publishing-npm--iobroker-catalog)

---

## Отказ от ответственности & условия использования
Этот адаптер **не** связан с Anker. Товарные знаки и названия продуктов принадлежат их соответствующим владельцам.

Адаптер использует **неофициальную** библиотеку Python для обмена данными с **облачным API** Anker Power (такой же, как в мобильном приложении). Это API может измениться или перестать работать в любой момент. Неправильные настройки могут повлиять на устройства. Включая экземпляр (вкладка **Account**), вы принимаете эти риски. Будущие обновления адаптера могут расширить возможности мониторинга или управления.

---

## Поддерживаемые платформы
| Платформа | Статус | Примечания |
|----------|--------|-------|
| **Linux** (Debian, Ubuntu, Docker, Proxmox, NAS, RPi) | **Основная / проверено в CI** | Рекомендуется для продакшена; Python 3.12+ venv (`python3-venv`, `python3-pip`) |
| **macOS** | **Не поддерживается** | Теоретически использует тот же путь кода Unix, что и Linux, но автоматическая инициализация Python/venv **не тестировалась** - нет поддержки каталога npm (`package.json` не содержит `darwin`) |
| **macOS** | **Не поддерживается** | Теоретически использует тот же путь выполнения кода Unix, что и Linux, но автоматическая инициализация Python/venv не тестировалась - нет поддержки каталога npm (в `package.json` нет `darwin`) |

**Linux** остаётся основной платформой для развёртываний ioBroker. **Windows** полностью поддерживается в коде и проверена вручную; GitHub Actions запускает тесты адаптера на `ubuntu-latest` и `windows-latest`. **macOS** не включена в заявления о поддержке, пока не протестирована установка Python.

---

## Как работает этот адаптер в ioBroker
| Слой | Роль |
|-------|------|
| **Адаптер Node.js** | Конфигурация экземпляра, планирование, состояния ioBroker, очередь управления |
| **Python-мост** (`python/bridge.py`) | Долгоживущая сессия: API и опциональный MQTT (в стиле HA) |
| **authcache** | `iobroker-data/<instance>/authcache/<email>.json` - используется повторно после успешного входа через API |
| **authcache** | `iobroker-data/<instance>/authcache/<email>.json` - повторно используется после успешного входа в API |

Интервал опроса должен составлять **60-180 с** (та же рекомендация, что и для HA). Список сайтов обновляется в каждом цикле; сведения об устройствах и сайтах, а также данные об энергопотреблении опрашиваются с более редким интервалом (`deviceDetailMultiplier`, по умолчанию каждый 10-й опрос).

> **Важно:** Для облачных устройств API Anker **обязателен** (одного MQTT недостаточно для получения полных системных данных). Исключение: режим **только Modbus** использует локальное TCP-соединение и не требует облачных учетных данных. Этот адаптер **не** заменяет локальные интеграции BLE - см. [Дополнительные ресурсы](#credits--further-reading).

---

## Требования и установка
- ioBroker **js-controller >= 6**, **admin >= 7.6**
- **Node.js >= 22**
- **Python 3.12+** на хосте ioBroker (рекомендуется / требование upstream):
- **Linux:** `python3-venv` + `python3-pip` (Debian/Ubuntu) - основная целевая платформа для промышленной эксплуатации
- **Windows:** Python 3.12+ с python.org или `py -3.12`; установщик адаптера настраивает venv и ** `tzdata` **
- **macOS:** **не поддерживается** (автоматическая установка Python не проверена)
- **Исключение (по возможности):** Linux-контейнеры **Docker** на основе **Debian 12 Bookworm** (например, `buanet/iobroker:latest-v11`) могут использовать системный **Python 3.11**, если Python 3.12 недоступен через apt. Bare-metal установки Bookworm, другие дистрибутивы и контейнеры не на основе Bookworm по-прежнему требуют **Python 3.12+**. По возможности установите Python 3.12+ в постоянный путь и укажите его в **pythonPath**.

Зависимости Python устанавливаются в папку адаптера (`python/.venv` или `python/site-packages`). Начиная с v0.2.0: автоматически при запуске (**Options** → `autoInstallPython`) или кнопкой **Install Python dependencies**.

Установите через ioBroker (рекомендуется):

```bash
iobroker install anker-solix
```

После изменения файлов адаптера локально загрузите экземпляр:

```bash
iobroker upload anker-solix
```

**Мультихост:** используйте `--host "PC(SmartHome)"` в кавычках, если имя содержит специальные символы.

Удалите устаревшую символическую ссылку, если она есть: `rm -f /opt/iobroker/node_modules/iobroker.AnkerSolix`

Ручная настройка Python (при необходимости):

```bash
cd node_modules/iobroker.anker-solix
python3 -m venv python/.venv && python/.venv/bin/pip install -r python/requirements.txt
```

### Home Assistant (дополнение ioBroker)
Официальное приложение **ioBroker** на Home Assistant OS часто имеет `python3`, но **не имеет `pip` ** и **не имеет `python3-venv` **. Установите или обновите адаптер через каталог ioBroker / npm (`iobroker install anker-solix`). Начиная с **0.10.72** установщик распознаёт этот профиль и пытается:

1. virtualenv в `python/.venv` (или `--without-pip` + pip внутри venv)
2. `get-pip.py` с `--break-system-packages`, если системный Python поддерживает PEP 668
3. `pip install --target python/site-packages` в качестве запасного варианта

В админке экземпляра: **Options** → **Install Python dependencies**, или перезапустите экземпляр с включенной опцией **autoInstallPython**.

Если в логах всё ещё отображается `No module named pip`, откройте терминал ioBroker/SSH на хосте и выполните:

```bash
cd /data/iobroker/node_modules/iobroker.anker-solix
node tools/install-python.js
iobroker restart anker-solix.0
```

Скопируйте ** `authcache/<email>.json` ** из работающей установки Anker (например, ha-anker-solix) в `iobroker-data/anker-solix.0/authcache/`, чтобы избежать капчи при первом входе.

### Локальный Modbus (необязательно)
Более новые устройства Anker (Solarbank 4 / Max AC / Max, Smart Meter Gen 2, Smart Plug Gen 2, **SOLIX X1 HES**, **V1 Smart EV Charger**) можно опрашивать локально по Modbus TCP (порт 502). Карты регистров приведены в [Официальные протоколы Modbus от Anker](https://support.ankersolix.com/) и проверенные сообществом сопоставления для X1 ([anker-x1-ha](https://github.com/afewyards/anker-x1-ha).

1. Включите **Modbus TCP** в приложении Anker (Solarbank: system / Three-Party Control; **X1**: приложение Professional → Communication Settings; **V1 EV Charger**: Settings → Integrations).
2. Адаптер Admin → **Modbus (local)** → включите канал, добавьте IP-адрес каждого устройства.
3. Необязательно: включите **Modbus only (no cloud)**, если не хотите входить в облачную учётную запись Anker. Тогда Python, учётные данные и условия использования не требуются. Экземпляр становится **зелёным**, когда подключено хотя бы одно устройство Modbus (иначе - жёлтым).
4. Датчики: `anker-solix.0.modbus.<name>.sensors.*` (SOC, PV, сеть, аккумулятор, SN, …).
5. Элементы управления: `anker-solix.0.modbus.<name>.control.*`
- Solarbank: `operating_mode`, ограничения SOC, `backup_soc_enable`, `battery_power_direction` + `battery_power_setpoint` (уставка только в **third_party_control**; сначала задайте direction; заряд записывается как отрицательные ватты).
- Smart Plug Gen 2: `power_switch`.
- Smart Meter Gen 2: только для чтения.

Без режима **только Modbus** вход в облако по-прежнему используется для более старых устройств и MQTT. Solarbank 3 **не** указан в официальных таблицах Modbus от Anker. Если другой клиент Modbus только что опрашивал устройство, первый опрос может получить **connection refused** до окончания периода ожидания (cooldown) этого клиента. Следующий интервал опроса повторит попытку.

### Docker (`buanet/iobroker`)
Официальный образ содержит **Python 3.11**. Начиная с **0.10.87** адаптер принимает его как **best-effort** в контейнерах на основе Debian 12 Bookworm, собственный образ для этого не нужен. **3.12+** по-прежнему рекомендуется (upstream) и требуется на bare metal и хостах, отличных от Bookworm. Руководство: **[docs/docker-buanet.md](/#/docs/adapterref/iobroker.anker-solix/docs/docker-buanet.md)** (необязательные файлы 3.12 в [`docs/docker/`](https://github.com/MatthiasUlrich1/ioBroker.anker-solix/blob/main/docs/docker/), PDF: [docs/Anker-Solix-buanet-Docker-Anleitung.pdf](https://github.com/MatthiasUlrich1/ioBroker.anker-solix/blob/main/docs/Anker-Solix-buanet-Docker-Anleitung.pdf)).

---

## Конфигурация
1. Создайте экземпляр: `iobroker add anker-solix`
2. **Аккаунт:** e-mail Anker, пароль, код страны (например, `DE`) - **сохраните после ввода пароля**
3. **Аккаунт:** разрешите использование неофициального API (флажок внизу вкладки)
4. **Параметры:** интервал опроса 60-180 с, **MQTT** при необходимости, `deviceDetailMultiplier` (по умолчанию в HA: 10)
5. **Устройства:** **загрузите устройства**, необязательный фильтр по ID сайта / серийному номеру устройства (SN)
6. **Объекты** (v0.9.0+): включите необязательные группы; по умолчанию включена только **Core** → **перезапустите адаптер** после изменений

Не используйте **Очистить кэш входа Anker**, если вам не нужен намеренный повторный вход (неправильная учетная запись, поврежденный файл). Очистка приводит к новому входу в облако и часто вызывает captcha на серверных хостах - см. [Поиск неисправностей](#troubleshooting-login--poll).

---

## Учетная запись Anker & кэш входа
После **первого успешного входа в API** адаптер сохраняет токены в:

`iobroker-data/anker-solix.0/authcache/<your-email>.json`

(Имя файла должно точно совпадать с адресом e-mail в **Account**.)

Начиная с версии приложения Anker **3.10** (середина 2025 года) одна учетная запись часто может использоваться на **нескольких клиентах параллельно** (приложение + ioBroker + HA). Более старые документы о «только одном токене» сегодня менее актуальны, но **неудачный повторный вход** из ioBroker по-прежнему не может обновить файл, если Anker возвращает капчу.

**Общие аккаунты / аккаунты участников:** аккаунт с семейным доступом может показывать меньше данных API, чем аккаунт владельца (так же, как и в HA).

Дополнительные заметки об аккаунте: [HA INFO.md - аккаунты](https://github.com/thomluther/ha-anker-solix/blob/main/INFO.md).

---

## Ограничения
- **Неофициальный API** - документации нет; конечные точки могут измениться в любой момент.
- **Облако EU vs COM** - неверная **страна** в конфигурации → вход работает, но **нет систем/устройств**. Не меняйте страну после сопряжения устройств.
- **Устаревшие данные из облака**, если Wi-Fi устройства не в сети; при включении используйте индикаторы подключения к облаку/MQTT.
- Обновления **MQTT** зависят от цикла публикации устройства; некоторые значения передаются только при **триггере реального времени** (при круглосуточной работе это создает высокую нагрузку на трафик).
- **Автономные устройства** (PPS, зарядное устройство, охладитель, не входящие в энергосистему) имеют **мало или совсем не имеют данных об энергии через API** - может потребоваться MQTT ([ограничения HA](https://github.com/thomluther/ha-anker-solix#limitations)).
- **Динамический тариф** кроме Nordpool: объекты прогноза/цены могут быть некорректными или доступными только для чтения.
- **Captcha (100032)** при прямом входе в API с VPS/VPN/датацентра - см. [Устранение неполадок](#troubleshooting-login--poll). Скопируйте `authcache` из HA или другой работающей установки, если ioBroker не может войти в систему хотя бы один раз.

Чтобы помочь добавить устройства: экспортируйте анонимизированные данные через HA [экспорт систем](https://github.com/thomluther/ha-anker-solix/blob/main/INFO.md#export-systems-action) или [anker-solix-api export_system.py](https://github.com/thomluther/anker-solix-api#export_systempy).

---

## Поддерживаемые устройства
Производитель: [Anker SOLIX](https://www.anker.com/anker-solix) ([поддержка / загрузки](https://support.ankersolix.com/)). Покрытие облака соответствует [ha-anker-solix](https://github.com/thomluther/ha-anker-solix#supported-sensors-and-devices) (через solixapi). В ioBroker данные отображаются в ID состояний по типу устройства (`solarbank`, `smartmeter`, `combiner_box`, `system`, `modbus`, …).

| Тип устройства | Примеры | Облако / MQTT | Локальный Modbus |
|-------------|----------|--------------|--------------|
| **система / site** | Система питания из приложения Anker (= API «site») | да | - |
| **solarbank** | E1600 (Gen1), SB2 Pro/Plus/AC, SB3 E2700, **SB4 E5000 Pro**, **Solarbank Max / Max AC** (XE) | API + MQTT | **SB4, Max, Max AC** (порт 502) |
| **combiner_box** | Power Dock (multisystem) - объединённые элементы управления, где применимо | да | - |
| **smartmeter** | Anker 3-phase, US meter, Shelly 3EM / 3EM Pro, **Smart Meter Gen 2** (AE1X0) | да | **Gen 2** (только для чтения) |
| **инвертор** | MI80 standalone (виртуальный сайт в API) | да | - |
| **smartplug** | Smart Plug 2500 W, **Smart Plug Gen 2** | да | **Gen 2** (`power_switch`) |
| **pps** / **solarbank_pps** | Портативные электростанции, например C300/C300X (A1722/A1723), **S2000** (AS220) | в основном MQTT | - |
| **ev_charger** | V1 Smart EV Charger | в основном MQTT | **Modbus TCP** (локально) |
| **vehicle** | Виртуальные EV для учетных записей зарядных станций | ориентирован на чтение | - |
| **powerpanel** / **hes** | US Power Panel, X1 HES | ограниченный API | **X1 Modbus TCP** (локально) |
| **зарядное устройство** | Prime / зарядные станции | MQTT | - |
| **home_backup** | E10, AX170 | очень ограниченный API | - |

**Solarbank 3** в этом адаптере поддерживается через облако/MQTT, но **не** входит в официальные карты регистров Modbus от Anker.

Иерархия устройств (как HA структурирует сущности): [обсуждение #239](https://github.com/thomluther/ha-anker-solix/discussions/239). Настройка локального Modbus: [Локальный Modbus (необязательно)](#local-modbus-optional).

---

## Структура состояний и группы сущностей
Типичные пути (экземпляр `anker-solix.0`):

- `anker-solix.0.solarbank.<deviceId>.sensors.*` - мощность, SOC и т. д.
- `anker-solix.0.solarbank.<deviceId>.control.*` - доступные для записи элементы управления, где это поддерживается
- `anker-solix.0.<device>.<id>.statistics.*` - ежедневные значения в кВт·ч (включите **Objects** → статистику энергии)
- `…statistics.week.*` / `statistics.month.*` / `statistics.year.*` - календарные итоги за неделю, месяц и год в кВт·ч (отдельные группы объектов; опрашиваются при обновлении подробных данных, а не в каждом цикле)
- **Сайт с combiner:** статистика только в `combiner_box.<id>.statistics.*` (не дублируется в `system.*` или каждом `solarbank.*`). **Без combiner:** для каждого `solarbank.*` (и `smartmeter.*` для метрик сети). Запросы к API по-прежнему выполняются **один раз на сайт**.
- `anker-solix.0.smartmeter.<deviceId>.sensors.*`
- `anker-solix.0.services.*` - экспорт, расписание, обновление (состояния кнопок)
- `anker-solix.0.info.connection`, `anker-solix.0.info.pythonReady`

**Группы сущностей** (Admin → **Objects**): соответствуют наборам функций HA - потоки энергии, диагностика, PPS, зарядное устройство EV, HES, тариф объекта, информация об учетной записи и т. д. Отключенные группы исключаются из опросов API, чтобы снизить нагрузку.

---

## Управляемые устройства MQTT
Включите **MQTT** в **Options**, если вам нужны живые данные или функции управления, которых не предоставляет облачный API (многие функции PPS, EV и зарядных устройств).

- Дополнительные датчики и элементы управления берутся из карт MQTT в solixapi (декодированы сообществом для каждой модели).
- **Триггер реального времени** и **запрос статуса** ведут себя как кнопки HA: если автоматизировать их круглосуточно, возрастает трафик и устройства не могут уснуть ([раздел HA MQTT](https://github.com/thomluther/ha-anker-solix#mqtt-managed-devices)).
- **Гибридное управление** (резерв SOC станции, ограничения по переменному току, экспорт в сеть в многосистемной конфигурации) требует MQTT и API, как и HA.
- Устройства в **режиме локального MQTT** (например, E10 за Power Dock) проксируются через устройство-хаб, см. [HA INFO - режим локального MQTT](https://github.com/thomluther/ha-anker-solix/blob/main/INFO.md#devices-in-mqtt-local-mode).

Декодирование новых моделей: [Рекомендации по MQTT](https://github.com/thomluther/anker-solix-api/discussions/222), инструмент `mqtt_monitor.py` в [anker-solix-api](https://github.com/thomluther/anker-solix-api).

---

## Примечания по особым устройствам
Сокращено из [README интеграции HA](https://github.com/thomluther/ha-anker-solix); поведение облака/MQTT такое же через solixapi. Заметки по локальному Modbus специфичны для адаптера.

### Solarbank 4 E5000 Pro / Solarbank Max / Max AC
Облако: тот же путь опроса, что и у других солларбанков (API + опционально MQTT). **Суточный расход кВт·ч** (`statistics.daily_*`) запрашивается при **детальных опросах** (каждые `deviceDetailMultiplier` циклов, по умолчанию около 10), а не каждую минуту. Проверьте журнал, чтобы увидеть `Daily kWh statistics updated`. **При использовании Power Dock/combiner:** значения доступны только в `combiner_box.<SN>.statistics.*`, а не в каждом `solarbank.*`. После включения **Objects → Tagesstatistiken** перезапустите адаптер. Итоги за неделю, месяц и год рассчитываются по вечернему расписанию (23:00 / 23:15 / 23:30, Europe/Berlin).

**Локальный Modbus TCP** (официальные карты): включите Modbus в приложении Anker (system / Three-Party Control), затем Admin → **Modbus (local)**. Типичные коды моделей включают AE103 (SB4). Состояния: `anker-solix.0.modbus.<name>.sensors.*` и `.control.*` (режим работы, ограничения SOC, уставка заряда батареи в **third_party_control**). **Только Modbus** обходит облако и Python; светодиод экземпляра горит зелёным, когда подключено хотя бы одно устройство Modbus.

Если другой клиент Modbus только что опросил устройство, первый опрос может завершиться ошибкой **connection refused**, пока не истечет период ожидания (cooldown) этого клиента. Следующий интервал опроса повторит попытку.

### Smart Meter Gen 2 / Smart Plug Gen 2
Облачные сущности такие же, как для других счетчиков/розеток. **Локальный Modbus:** счетчик Gen 2 доступен только для чтения (мощность/напряжение/ток по каждой фазе). Smart Plug Gen 2 предоставляет `power_switch`. Каждому устройству нужен собственный IP-адрес (порт 502).

### Автономные инверторы (MI80)
Это не полноценная «power system» в приложении, но облако отслеживает выработку энергии. API создает **виртуальную площадку**. Состояние Wi-Fi инвертора в API часто неверно; состояние подключения к облаку надежнее. **Не** меняйте ограничения инвертора постоянно (из-за ресурса циклов записи в оборудование).

### Solarbank 1 (E1600)
Облако обновляется примерно каждые **60 с** во время генерации или разряда и примерно раз в час в режиме ожидания. **Ошибка расписания:** один слот API на весь день может установить экспорт в **0 Вт**, поэтому если используете preset выходной мощности, задайте в приложении не менее 2 слотов. Суточная статистика разряда с середины 2024 года включает байпасную выработку PV (в приложении это тоже отображается неверно). Мониторинг и управление по MQTT доступны с HA v3.4+/3.5+.

### Solarbank 2 + умные счетчики
Интервал опроса облака обычно составляет **~5 минут**; изменения управления могут появиться в датчиках с задержкой до **~6 минут**. Общие аккаунты исторически имели недоступные объекты (исправление на стороне Anker). Некоторые пути API, связанные с **ограничением вывода**, пока неизвестны.

### Solarbank 2 AC
Тарифы с разбивкой по времени задаются через элементы управления там, где это поддерживается; обновления из облака могут зависать после интенсивного использования приложения ([HA #211](https://github.com/thomluther/ha-anker-solix/issues/211)).

### Комбинированный SB2 + каскадный SB1
Итоги и статистика в облаке Anker отражают **только SB2**; SB1 частично остается «черным ящиком». Принудительное минимальное расписание на SB1 применяется, когда SB2 работает в ручном режиме, поэтому некоторые элементы управления в ioBroker/HA намеренно показывают **unavailable**. Для корректной энергии заряда и разряда суммируйте мощность батареи **по каждому устройству**, а не только суммарную мощность NET системы ([Подробности HA](https://github.com/thomluther/ha-anker-solix#combined-solarbank-2-systems-containing-cascaded-solarbank-1-devices)).

### Solarbank 3
Режимы Smart mode, dynamic price и time-slot часто **доступны только для переключения** через API (сначала настройте их в приложении). Настройки НДС и сборов для dynamic price могут существовать **только в кеше**. Наиболее надежен прогноз Nordpool.

### Мультисистема с Power Dock
До 4 блоков SB3; общие настройки станции (режим использования, резерв SOC, экспорт в сеть). Управление сосредоточено на **combiner / Power Dock** в логике интеграции. Данные из облака могут запаздывать на ранних этапах развертывания. Ограничение **AC output limit** для мультисистемы может не изменяться через API.

### Элементы управления станцией
Резерв SOC, ограничения PV/AC и экспорт в сеть обычно требуют **API + MQTT** (гибридный вариант). Переключатели включения сторонних PV и EV обычно настраиваются однократно в приложении и не предоставляются для автоматизации.

### PPS / Solarbank PPS (F3000 + US meter)
Автоматизированное домашнее резервное питание в США; управление в основном через MQTT.

### SOLIX C300X (A1723) / C300 (A1722) / S2000 (AS220)
Включите **MQTT** для телеметрии и управления в реальном времени - облачный API для этих портативных электростанций предоставляет только SOC (уровень заряда). Через MQTT доступны: переключатели выходов переменного и постоянного тока, режим подсветки и дисплея, тайм-ауты дисплея и устройства, ограничение (повторной) зарядки от сети переменного тока, переключатель памяти портов, а также датчики температуры, оставшегося времени работы, мощности по каждому порту USB-C и USB-A и состояния зарядки.

### Зарядная станция для электромобиля (V1)
Большинство метрик и элементов управления доступны через MQTT; поддерживаются учетные записи участников. Рабочие режимы соответствуют конечному автомату в стиле HA - в ioBroker проверьте доступные варианты управления перед написанием скриптов. Статистика истории сеансов не реализована (используйте историю состояний).

### Транспортные средства
Виртуальные устройства на аккаунт EV; создание через адаптер не поддерживается - они обнаруживаются при обновлении.

### Power Panel & HES (X1)
Ограниченная мощность API; обходной путь использует **средние значения за ~5 мин** из статистики энергопотребления (**~80 МБ/сутки** дополнительного трафика на систему, если включено). При необходимости отключите ресурсоемкие категории в разделе **Objects**.

**Локальный Modbus (X1):** включите Modbus TCP в приложении **Anker Solix Professional**, затем Admin → **Modbus (local)** → профиль **SOLIX X1 HES** (или автоопределение). Состояния находятся в `modbus.<name>.sensors.*`, а элементы управления режимом работы и заданным значением заряда батареи (VPP / режим стороннего ПО) доступны там же. X1 принимает **только одного клиента Modbus TCP** одновременно.

### Зарядное устройство V1 Smart EV (локальный Modbus)
Облачные сущности и сущности MQTT остаются доступными при использовании аккаунта Anker. Для **только локального** управления включите Modbus TCP в разделе **Integrations** в приложении Anker и добавьте профиль **V1 Smart EV Charger**. Элементы управления: запуск и остановка зарядки, максимальный ток (6-32 А). На зарядном устройстве поддерживается до **двух** одновременных клиентов Modbus.

### Резервное копирование для дома (E10, AX170)
Почти **нет** облачного API для системной энергии; E10 часто работает в **локальном режиме MQTT** через док-станцию.

### Другие / автономные устройства
Только в **power system** для полного API; в противном случае требуются MQTT + декодирование силами сообщества.

---

## Устранение неполадок входа / опроса
### Нет `authcache/<email>.json`
Файл создается только после **успешного** входа в API. Если каждый вход возвращает капчу, скопируйте рабочий файл из [ha-anker-solix](https://github.com/thomluther/ha-anker-solix) (`custom_components/anker_solix/solixapi/authcache/`) в `iobroker-data/anker-solix.0/authcache/`, с тем же именем файла, что указано в **Аккаунт**.

### `(100032) Captcha id empty`
Anker блокирует некоторые входы через API с серверов/VPN. Библиотека не может решить капчу.

1. Убедитесь, что вход в приложение выполнен в той же LAN; правильно указана **страна**; на хосте ioBroker не используется VPN.
2. **Не** очищайте кэш входа, чтобы «исправить» captcha.
3. Скопируйте `authcache` из HA или выполните повторный вход, когда облако будет доступно.
4. Подождите 15-30 мин после большого количества неудачных попыток.
5. Используйте адаптер **≥ 0.9.3**, чтобы действительный кэш не удалялся при перезапуске.

В логе показан точный путь к кэшу, начиная с **0.9.4+**.

### Лимиты запросов (26161 / 429)
Увеличьте интервал опроса; уменьшите количество включённых групп **Objects**; адаптер повторяет попытки и может ненадолго переключиться на одноразовый мост.

---

## Сервисы
Состояния в `anker-solix.0.services.*` (установите значение `true` для срабатывания):

- `get_schedule`, `clear_schedule`, `export_systems`, `get_system_info`, `refresh_devices`

Использует `selectedDeviceId` / `selectedSiteId` из конфигурации. См. вкладку **Objects** в Admin (подсказка services).

---

## Благодарности и дополнительная литература
| Ресурс | Содержание |
|----------|---------|
| [thomluther/ha-anker-solix](https://github.com/thomluther/ha-anker-solix) | Полный README, **INFO.md** (конфигурация, MQTT, экспорт, тарифы) |
| [Обсуждения HA](https://github.com/thomluther/ha-anker-solix/discussions) | Панель энергопотребления, нулевой экспорт, эффективность |
| [SolixBLE](https://github.com/flip-dots/SolixBLE) | Локальный BLE (не облако) |
| [ha-anker-solix-official](https://github.com/anker-charging/ha-anker-solix-official) | Официальный Modbus (локальные устройства) |
| [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md) | Прогноз PV (необязательный вход для предотвращения ограничения мощности) |
| [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md) | Прогноз PV (необязательный входной параметр для предотвращения ограничения выработки) |

Немецкие руководства и видео, на которые ссылается [HA README](https://github.com/thomluther/ha-anker-solix#additional-resources), концептуально применимы к данным и ограничениям. Подключение выполняется через состояния ioBroker вместо сущностей HA.

---

## Предотвращение ограничения мощности (curtailment) (необязательно)
Вкладка **Abregelungsvermeidung** / **Curtailment avoidance**: требует [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md) адаптер. (Ранее основывался на [ioBroker.solarprognose](https://www.iobroker.net/#en/adapters/adapterref/iobroker.solarprognose/README.md) / solarprognose.de - переключено, потому что **solarprognose.de закрывается**, и этот источник данных больше не пригоден.) Задайте **путь к установке** (например, `pvforecast.0.plants.pv`); значения мощности считываются из `{path}.power.hoursToday.*`. **Разрешение прогноза** (60 / 30 / 15 минут, по умолчанию **60**) должно совпадать с интервалом, настроенным в pvforecast. **Только управление:** режим **manual** + ** `ac_output_limit` ** (выходная мощность переменного тока / экспорт). **Не** изменяет базовые настройки станции (ограничение экспорта в сеть, `allow_grid_export`, предустановку домашней нагрузки, ограничение зарядки от сети). **До:** `ac_output_limit` = текущая выработка PV. **Активно:** `missing_charge_wh`, `max_charge_w` = `missing_charge_wh` ÷ `remaining_hours`, `export_w` = `live_pv_w` - `max_charge_w`, `ac_output_limit` = `export_w`. **После:** восстановление выбранного режима. Состояния: `curtailment.live_pv_w`, `missing_charge_wh`, `max_charge_w`, `export_w`, `remaining_hours`.

**Admin:** флажок *Наличие комбайнер-бокса* - без комбайнер-бокса: ID устройства + тип solarbank + емкость батареи в Вт·ч; с комбайнер-боксом: ID комбайнер-бокса + до **4** слотов solarbank (каждый слот может быть *none*). **Комбайнер:** общий лимит переменного тока = **сумма** лимитов отдельных устройств (SB2 - **1000** Вт, SB3 Pro - **1200** Вт, SB4 Pro - **2500** Вт). **Автономный режим:** всегда **800** Вт.

---

## Дашборд VIS / VIS-2 (Energy Home)
Набор виджетов **anker-solix** в редакторе VIS/VIS-2:

| Виджет | Назначение |
|--------|---------|
| **Energy Home** | Фотореалистичный фон с изображением дома, данные в реальном времени по PV / дому / сети / аккумулятору / EV (ручная привязка состояний) |
| **HTML Dashboard** | Любое `dashboard.sites.*.html` состояние (live, energy, settings, …) |
| **Обзор мультисайтовой конфигурации** | Привязать к `anker-solix.0.dashboard.overview.html` |
| **Обзор нескольких сайтов** | Привязка к `anker-solix.0.dashboard.overview.html` |

**Важно:** виджеты поставляются только в **GitHub main / 0.10.100+**. В npm-версии **0.10.90** они **не** включены.

Начиная с **0.10.104** адаптер при запуске копирует `widgets/` в файловое хранилище VIS/VIS-2 и запускает пересборку VIS-2. После установки или обновления:

1. Перезапустите экземпляр **anker-solix** (или дождитесь строки в журнале об автоматической синхронизации).
2. Перезагрузите редактор VIS/VIS-2 (**F5**).
3. В выборщике виджетов откройте набор **anker-solix**.

Если виджеты всё ещё отсутствуют, выполните на хосте ioBroker:

```bash
iobroker upload vis widgets
iobroker upload vis-2 widgets
iobroker restart vis
iobroker restart vis-2
```

Затем снова перезагрузите редактор. Для **Energy Home** назначьте состояния в настройках виджета: **State bindings**, **Grid flows**, **Battery**.

Необязательный импорт вида VIS-2: `widgets/anker-solix/views/energy-home.vis2.json`.

Включите **Power flows** и **Energy statistics** в адаптере **Objects** для значений в футере (собственное потребление, сегодняшняя выработка PV).

---

## HTML-дашборды (в стиле solix4)
Вдохновлено **[ioBroker.solix4](https://github.com/michihorn64/ioBroker.solix4)** автор **Michael Horn ([@michihorn64](https://github.com/michihorn64))** - спасибо за исходную концепцию дашборда! Подробности: [CREDITS.md](/#/docs/adapterref/iobroker.anker-solix/CREDITS.md).

После каждого успешного опроса адаптер записывает **самодостаточный HTML** (тёмная тема, живой поток энергии, настройки, суточные кВт·ч, диагностика, список устройств) в строковые состояния с ролью `html`:

| Состояние | Содержание |
|-------|---------|
| `anker-solix.0.dashboard.sites.<siteKey>.live.html` | Текущий поток энергии (Солнечные панели → Дом ↔ Сеть, аккумулятор) |
| `…energy.html` | Плитки ежедневного расхода кВт·ч + автаркия / собственное потребление |
| `…settings.html` | Лимиты и режимы (только для чтения) |
| `…diagnosis.html` | Предупреждения, MQTT, состояние устройств |
| `…devices.html` | Инвентаризация устройств |
| `anker-solix.0.dashboard.overview.html` | Сравнение нескольких сайтов |
| `anker-solix.0.dashboard.overview.html` | Сравнение нескольких сайтов |

`<siteKey>` - это первые 8 символов ID сайта Anker (та же идея, что и для solix4).

**VIS / VIS-2:** добавьте виджет **HTML Dashboard** (установите **anker-solix**) и привяжите его, например, к `anker-solix.0.dashboard.sites.<siteKey>.dashboard.html`, либо используйте общий виджет VIS **HTML**. Измените размер до планшетного (~900×700 пикселей). HTML обновляется при каждом опросе адаптера.

Включите **Objects → Tagesstatistiken** для плиток kWh, а **Leistungsflüsse** для текущих значений мощности.

---

## Публикация (npm & каталог ioBroker)
**npm:** Выпуск через git-тег (`v*`) и развертывание CI после [adapter check](https://adaptercheck.iobroker.in/) зелёный. Публикация использует **доверенную публикацию npm** (OIDC из GitHub Actions - без долгоживущего токена npm). Классические токены автоматизации npm устаревают начиная с **января 2027 года**; этот адаптер уже использует доверенную публикацию. Зарегистрируйте в [ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories), как только пакет появится в npm.

**Перед каждым релизом** (обеспечивается через `npm run test:package` → `test/io-package-policy.js`; запускается локально через `npm run verify:ci` перед каждым push):

1. Увеличьте `version` в `package.json` и `io-package.json` (значения должны совпадать).
2. Добавьте раздел `### x.y.z` в список изменений README (E6006).
3. Добавьте **одну** новую запись `common.news` для версии, которую вы собираетесь пометить тегом или опубликовать. Храните **не более 7** ключей news: версии, опубликованные в npm, плюс версия текущего релиза (E1036/E2004). Промежуточные версии, существующие только на GitHub, **не должны** появляться в `common.news`. Перенесите удалённый текст в CHANGELOG_OLD.md. Документируйте все версии в changelog этого README.
4. Admin `jsonConfig.json`: заголовок `size` должен быть **≤ 5** (используйте `5` для самого маленького заголовка).
5. Не добавляйте корневые файлы в поле `files` npm, если в этом нет необходимости (`CHANGELOG_OLD.md` не должен попадать в пакет).
6. Поле `os` в `package.json` должно соответствовать матрице ОС в `test-and-release.yml` (E3027). Файлы `i18n/*.json` в admin должны быть синхронизированы с `en.json` (W5604/W5605).
7. **Не** добавляйте скрипт `prepare` (E0094). После клонирования один раз выполните `npm run setup:githooks`, чтобы pre-push хук запускал `verify:ci`.

---

## Changelog

### 0.10.115

- **Fix (#27):** Repo checker **E1144** — translate `common.news` locales for 0.10.114 (and ship localized 0.10.115 news)

### 0.10.114

- **Fix (#24):** AS220 **SOLIX S2000** — MQTT `ac_charge_limit` / `ac_input_limit` minimum **100 W** (was 200 W); entity metadata max **2400 W** (device variant still clamps via `ac_input_limit_max`)
- Includes **0.10.113** (never published separately): MQTT push telemetry between polls (#26)

### 0.10.113

- **Feature (#26):** Push MQTT telemetry into ioBroker states between polls (~1.5s debounce) so PPS/live sensors update faster than `scanInterval` (still min 30s for cloud HTTP). Shipped in npm **0.10.114**.

### 0.10.112

- **Feature (#24):** PPS **SOLIX S2000** (AS220) — MQTT map `_A1783_0421`: remaining runtime, AC output fields; sensors `pps_ac_output_power`, `pps_remaining_time_hours`; writable `pps_min_soc` / `pps_max_soc` via MQTT `soc_limits` (`python/solixapi/mqttmap.py`, `python/bridge.py`, `python/extended_entities.py`)

### 0.10.111

- **Fix (#24):** MQTT `realtime_trigger` refresh — PPS **SOLIX S2000** (AS220) and similar devices receive live telemetry over MQTT without keeping the Anker mobile app connected (`python/ha_api_client.py`)

### 0.10.110

- **Feature (#22):** Main battery SOC — `device_soc` sensor under Diagnostics (`value.battery`, %)
- **Repo checker (#14):** `@iobroker/testing` 6.3.2 (E0036); macOS (`darwin`) added to `package.json` `os` and CI matrix; `testing-action-check@v2` (S3044)
- **Workflows:** Dependabot automerge PR #21 closed — changes already covered by #14

### 0.10.109

- **Feature (#24):** PPS **SOLIX S2000** (AS220) — native MQTT device classification and telemetry map (reuses C2000 Gen 2 path where applicable)
- **Feature (#25):** PPS **SOLIX C300X** (A1723) — expanded MQTT telemetry; writable AC/DC limits, light, and display controls

### 0.10.108

- **Feature (#20):** Solarbank 3 / A17C5 — expansion battery states (`expansion_packs`, `exp_1…5_soc` / `soh` / `temperature`) under Diagnostics; live PV power per input (`pv_1…4_power`, cloud fallback `solar_power_1…4`) plus `pv_1…4_name` from `pv_name` under Power flows (thanks [@hwiedermann](https://github.com/hwiedermann))

### 0.10.107

- **Install / native builds:** npm `overrides` force `node-gyp` `^10.2.0` so optional native peers (e.g. `diskusage` / `unix-dgram` from the js-controller stack) build on Python 3.12+ and Node 24 without `ModuleNotFoundError: No module named 'distutils'`
- **Compatibility:** adapter `engines` stay `>= 22` (CI 22/24/26); override uses node-gyp 10.x (supports Node 18+) so older host toolchains are not restricted by node-gyp 12/13 engines

### 0.10.106

- **Fix (#15):** Solarbank 3 / A17C5 station SOC limits — writable `charge_upper_limit` / `discharge_lower_limit` (param type 18); legacy `min_soc` no longer the active Gen3 control; missing detail-poll values no longer reset to 0 (thanks [@TMHEINE](https://github.com/TMHEINE))
- **Repo checker (#14):** `@iobroker/testing` ≥ 6.2.1 (E0036)
- **Workflows (#18):** Dependabot automerge uses `pull_request` instead of `pull_request_target` (GitHub Nov 2026 policy)

### 0.10.105

- **npm release:** publishes GitHub improvements since 0.10.90 (VIS widgets/HTML dashboards, SB4 daily kWh, Node 22/24/26 CI, repo-checker fixes)
- **Repo checker (#12):** `common.news` for current version (E1036); tagging clears W2002/W3032
- **Stable path (#13):** prepares adapter for first inclusion in the stable repository

### 0.10.104

- **VIS / VIS-2:** widget set **anker-solix** is copied to VIS file storage on adapter start; VIS-2 catalog rebuild triggered automatically
- **VIS widgets:** **HTML Dashboard**, **Site Dashboard (tablet)**, **Multi-site Overview** (bind `dashboard.*.html` states) plus existing **Energy Home**

### 0.10.103

- **HTML dashboards** (solix4-style): live flow, settings, daily kWh, diagnosis, devices, overview under `dashboard.sites.*.html` — inspired by [ioBroker.solix4](https://github.com/michihorn64/ioBroker.solix4) (Michael Horn / michihorn64); see [CREDITS.md](/#/docs/adapterref/iobroker.anker-solix/CREDITS.md)

### 0.10.102

- **Fix:** daily kWh statistics for SB4 / Power Dock — info/warn logs when cloud fetch runs or returns empty; recover poll state that could skip daily energy forever; fallback to `solarbank.*.statistics.*` when combiner site has no `combiner_box` object yet
- **Admin:** hint under energy statistics (daily vs week/month/year schedule, combiner path)

### 0.10.101

- **Modbus (local):** profiles for **Anker SOLIX X1 HES** and **V1 Smart EV Charger** (official protocol register maps; X1 little-endian 32-bit and string decode; existing Solarbank/Gen2 profiles unchanged)

### 0.10.100

- **VIS Energy Home:** duplicate grid-to-home flow line fixed — remove legacy `grid` SVG paths, show only import or export line at a time (GitHub-only)

### 0.10.99

- **VIS Energy Home:** VIS-1 duplicate grid/battery cards fixed — widget destroy/cleanup on re-render, legacy card removal, cache-busted CSS/JS (GitHub-only)

### 0.10.98

- **VIS Energy Home:** single always-visible grid and battery power cards; label and value switch between import/export and charge/discharge while flow lines show direction (GitHub-only)

### 0.10.97

- **VIS Energy Home:** grid and battery power cards share one slot each and toggle by active flow — Grid → Home vs PV → Grid, Entladen vs Laden (GitHub-only)

### 0.10.96

- **VIS Energy Home:** energy flow lines realigned to the Home hub (PV, grid import/export, battery charge/discharge, EV); SVG coordinates now match card positions (GitHub-only)

### 0.10.95

- **VIS Energy Home:** separate cards for Grid → Home, PV → Grid, SOC, charge, and discharge; dedicated flow lines per direction; widget settings grouped into Grid flows and Battery (GitHub-only)

### 0.10.94

- **VIS Energy Home:** removed auto-discovery and card hiding; all states (PV, home, grid import/export, SOC, battery charge/discharge, EV, footer) are assigned manually in widget settings (GitHub-only)

### 0.10.93

- **VIS Energy Home:** grid uses `grid_to_home_power` (import) vs `photovoltaic_to_grid_power` (export); battery uses `bat_charge_power` vs `bat_discharge_power`; energy line animation direction matches flow (GitHub-only)

### 0.10.92

- **VIS / VIS-2 Energy Home:** clean house background (no baked-in UI); slim animated SVG energy lines and cards as overlays; broader auto-discovery (system, combiner, smartmeter, solarbank, modbus, ev_charger); all cards always visible; live view subscribes discovered states (GitHub-only until next npm release)

### 0.10.91

- **VIS / VIS-2:** first **Energy Home** widget (auto state discovery, combiner/modbus aware); `restartAdapters` vis + vis-2; requires `iobroker upload anker-solix` after install (GitHub-only until next npm release)

### 0.10.90

- **Modbus only:** skip Anker cloud/Python when the checkbox is enabled; no credentials or usage terms required; instance LED is green when at least one local Modbus device is connected
- **Docs:** README supported devices + special notes for SB4 / Max / Modbus Gen 2; valid state roles for usage-mode and EV-charger lists; Modbus admin i18n

### 0.10.89

- **Admin:** fix GUI error when opening **Modbus (local)** (`hidden` must use `data.enableModbus`; table `items` as array with `attr`)
- **Docker:** buanet guide uses stock Python **3.11** as default (0.10.87 best-effort); 3.12 image/userscript optional

### 0.10.88

- **Modbus (optional):** local TCP poll and control for official devices (Solarbank 4 / Max AC / Max, Smart Meter Gen 2, Smart Plug Gen 2); cloud Python bridge unchanged
- **Docker:** buanet/iobroker Python guide (`docs/docker-buanet.md`)

### 0.10.87

- **Python:** Debian 12 Bookworm Docker containers (e.g. buanet v11) accept system Python **3.11** as best-effort; all other hosts still require **3.12+**

### 0.10.86

- **Solarbank 1 (E1600):** writable `preset_charge_priority` (0–100 %) and `preset_discharge_priority` (switch) via `set_home_load` — not applicable to SB2/SB3

### 0.10.85

- **Admin:** curtailment hint/path labels use new i18n keys so Admin no longer keeps stale solarprognose.de text after the pvforecast switch

### 0.10.84

- **Curtailment:** switch forecast source from solarprognose.de / [ioBroker.solarprognose](https://www.iobroker.net/#en/adapters/adapterref/iobroker.solarprognose/README.md) to [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md) because **solarprognose.de is shutting down**. Plant path (`…power.hoursToday`); resolution option 60/30/15 min (default 60). (0.10.82/0.10.83 were not published: CI lint / unpublished news entries.)

### 0.10.83

- **Fix:** CI lint for curtailment/pvforecast (`prettier`, `require-await`, redundant type unions) — not published (see 0.10.84)

### 0.10.82

- **Curtailment:** switch to pvforecast (solarprognose.de shutting down) — not published (CI lint failure; see 0.10.84)

### 0.10.81

- **Repository review (mcm1957):** restore standard `test-and-release` workflow — adapter tests on every push/tag (Linux + Windows matrix), deploy only after all jobs succeed (no `always()` / no skipped-tests workaround); declare **`linux` + `win32`** in `package.json`; README: Windows supported & tested, **macOS not supported**

### 0.10.80

- **Object dump fix:** persist `periodScheduleOffsetSec` via `extendForeignObjectAsync` on `system.adapter.<instance>` (avoids invalid `anker-solix.0.system.adapter.*` object without `type`/`common`, E3004/E3007)

### 0.10.79

- **Repository re-review:** per-instance period energy schedule jitter; sensor-kind state name migration; remove unused `curtailmentModeBefore`; document Linux + **tested Windows** support

### 0.10.78

- **Adapter-check:** use `adapter.setTimeout` instead of plain `setTimeout` (E5005)

### 0.10.77

- **Repository review:** English-only log messages; English default state names and list labels (common.name/common.states)

### 0.10.76

- **Object structure:** list controls use role `state` (`max_total_ac_output`, EV charger mode lists; E1008/E1009)

### 0.10.75

- **Object structure (PR review):** folder → device → channel hierarchy before states (E3009); valid ioBroker roles/types (E1008/E1009/E1011)
- **Dev:** `@alcalzone/release-script` 5.2.1 (E0036)

### 0.10.74

- **TypeScript 6** (W0083); `tsconfig.json` adds mocha types for `tsc --noEmit`
- **CI:** `testing-action-adapter` and `testing-action-deploy` use `@v1` (S3043/S3044); `testing-action-check` stays `@v2.0.0` (no floating `@v2` tag)
- **Tests:** `npm pack` must exclude `CHANGELOG_OLD.md` (S9508)

### 0.10.73

- **README:** removed discouraged GitHub-URL installation section (adapter-check **E6013**)
- **Tests:** `test/io-package-policy.js` guards against GitHub URL install text in README

### 0.10.72

- **Repository checker:** admin i18n synced for all languages (W5604/W5605); `package.json` `os` aligned with Linux CI (E3027)
- **Tests:** `test/i18n-policy.js` and E3027 check in `test/io-package-policy.js`

### 0.10.71

- **Python install:** detects host profile (Linux server, **Home Assistant** ioBroker add-on, **Windows**, container)
- **HA:** venv-first, `get-pip.py` with `--break-system-packages` / `PIP_BREAK_SYSTEM_PACKAGES` for PEP 668
- **Windows:** tries `py -3.13`, `py -3.12`, Program Files paths; parses `--version` (no broken shell `-c` check); adds **`tzdata`** for `Europe/Berlin`
- **Bridge:** uses resolved Python spawn spec (`py -3.12` args) consistently in daemon and one-shot mode
- Deps check: `aiohttp` + `ZoneInfo("Europe/Berlin")` before skipping install

### 0.10.70

- **Repository / CI:** `common.news` capped at 7 npm-published versions; workflow concurrency per ioBroker.example; admin header `size` ≤ 5; automated checks in `test/io-package-policy.js`; `CHANGELOG_OLD.md` excluded from npm package

### 0.10.69

- **Curtailment:** after midnight (Europe/Berlin) phase `inactive` until solarprognose forecast signature changes; then safe `modeAfter` release (no export while waiting)

### 0.10.68

- **Admin:** Python install button at bottom of **Options** tab

### 0.10.67

- **Admin:** removed **Devices** tab and cloud device reload; device filter on **Objects**; **Login cache** tab rightmost

### 0.10.66

- **Admin:** device list and login-cache status via `useNative` responses

### 0.10.65

- **Login cache** tab: backup/restore; auto-backup after first login

### 0.10.64

- **Curtailment admin:** hint text; combiner vs standalone field toggle fix

### 0.10.63

- **Fix** `bat_discharge_power`; admin: terms under **Account**, **Objects** tab, curtailment UI (combiner / solarprognose link)

### 0.10.31

- **Week/month/year statistics:** fetched once per day after **23:00 / 23:15 / 23:30** (Europe/Berlin) on the next detail poll, not every detail refresh

### 0.10.30

- **Week/month statistics:** fetched like Home Assistant (`energy_daily`, `device_sn` empty for site totals); avoids `energy_analysis` 10003 with combiner SN; year still via `energy_analysis`

### 0.10.29

- **Curtailment:** instance setting *Minimum live PV (W)* (`curtailmentMinPvW`, default 50); fix ESLint/Prettier CI failure on 0.10.28

### 0.10.28

- **Curtailment:** manual mode and `ac_output_limit` only when live PV ≥ 50 W — no midnight feed-in from forecast (fixes 4800 W at `livePv=0`)

### 0.10.27

- Period `energy_analysis`: per-call retry on 10003, partial metrics if only some calls fail; uses combiner/solarbank SN; success log only when kWh values exist

### 0.10.26

- **Week/month period stats:** fetched on first detail refresh when only period groups are enabled (not after ~30 min); week interval = every detail refresh (was every 3rd); log line `Period statistics updated (week)`

### 0.10.25

- **Fix:** `curtailment.soc_percent` state object is created on start (was missing since 0.10.16)

### 0.10.24

- **Fix:** `NameError: needs_daily_energy_poll` / missing `PERIOD_YEAR` imports in **0.10.23** (incomplete release)

### 0.10.23

- **Fix:** missing `_update_energy_periods` crashed the bridge daemon (`AttributeError`) → one-shot fallback and extra 429 load
- **Year/month/week only:** skips daily `poll_device_energy` (no “today” entity group); period `energy_analysis` only every Nth detail refresh (year ≈ 8×)
- On 429: no one-shot fallback; period stats back off 30 min; parallel polls skipped

### 0.10.22

- Energy statistics (daily + week/month/year) only on **combiner_box** when a combiner exists; no duplicate states under `system.*` or each `solarbank.*`

### 0.10.21

- **Fix:** `IoBrokerAnkerApiClient` stored no `config` → daemon crashed (`AttributeError`), one-shot bridge fallback, extra API load and **429** rate limits
- Week/month/year `energy_analysis` calls are **rotated** (one period per detail refresh) instead of all three at once

### 0.10.20

- Period energy statistics (week / month / year) use subfolders: `statistics.week.*`, `statistics.month.*`, `statistics.year.*` (instead of flat `week_*` under `statistics.*`)
- Release **0.10.19** tag had no npm deploy (CI lint); install **0.10.20** or newer

### 0.10.18

- Entity groups **Weekly / monthly / yearly energy statistics** (`enableEnergyStatisticsWeek|Month|Year`): kWh totals for current calendar week, month, and year via Anker `energy_analysis` API

### 0.10.17

- **Fix:** Stale `build/` still ran old curtailment code that set **grid export limit** (`grid_export_limit`) to up to **4800 W** on adapter start (App: *Netzeinspeisungs-Leistungsgrenze* → *Anpassen*). Rebuilt `build/` from current TypeScript; tests verify compiled curtailment never touches feed-in controls

### 0.10.16

- Combiner sensor **`total_state_of_charge`**: cloud total or capacity-weighted average of all site solarbanks (poll + ioBroker state)
- Curtailment uses total SOC for `missing_charge_wh`, `max_charge_w`, and `soc_percent`

### 0.10.15

- Curtailment: **`ac_output_limit` via API only** (no MQTT) to avoid station side effects
- Fix SOC handling when combiner had no SOC (`max_charge_w` wrong); ensure `missing_charge_wh` state exists on upgrade

### 0.10.14

- Curtailment: **only** manual mode + **`ac_output_limit`** (no `grid_export_limit`, `allow_grid_export`, home load preset, AC charge limit)
- New state `curtailment.missing_charge_wh`; active phase: export = live PV − calculated max charge

### 0.10.12

- Curtailment combiner: export via **`ac_output_limit`** (`max_load`); home load preset 0 W (superseded by 0.10.14+)

### 0.10.11

- Curtailment: prefer **`system.{siteId}.sensors.total_pv_power`** for live PV

### 0.10.10

- Curtailment combiner: export via `set_output_power` (later replaced); 4800 W cap; more PV sensors for `live_pv_w`

### 0.10.9

- Curtailment active phase: AC output = full PV (intermediate behaviour; refined in 0.10.14+)

### 0.10.8

- Curtailment: **before** = instant export = live PV; **active** = slow battery charge + export surplus

### 0.10.7

- Curtailment: export limit follows live PV; updates when generation sensors change

### 0.10.6

- Curtailment: manual mode, no charge, export limit from hourly forecast (also before curtailment window)

### 0.10.5

- Curtailment: read [ioBroker.solarprognose](https://www.iobroker.net/#en/adapters/adapterref/iobroker.solarprognose/README.md) forecast (kW → W, path `11h.power`)

### 0.10.4

- Curtailment Admin: combiner checkbox, device ID + solarbank type (standalone) or 4 slots with “none” (combiner); no usage-mode change before curtailment window

### 0.10.3

- CI: curtailment unit tests use Mocha/Chai (fixes adapter-check lint)

### 0.10.2

- Curtailment AC limits: standalone 800 W; combiner per unit SB2 1000, SB3 1200, SB4 2500 W

### 0.10.1

- Curtailment: Combiner limit = sum of per-unit profiles (max 4 mixed solarbanks)

### 0.10.0

- Optional **curtailment avoidance** via solarprognose forecast (Admin tab, `curtailment.*` states)

### 0.9.9

- `package.json` keyword `ioBroker`; entity group headers with schema `size` property

### 0.9.8

- Admin UI: all option/entity fields with lg/xl breakpoints; CI release fix

### 0.9.7

- Adapter-check: npm news sync, admin responsive layout, README copyright, npm package excludes Python cache

### 0.9.6

- Adapter-check compliance: Node 22+, admin UI sizes, compact-mode Python install, dependabot

### 0.9.5

- Admin warning before **Clear Anker login cache**; log after clear

### 0.9.4

- Log exact `authcache` path when login cache file is missing

### 0.9.3

- **Fix:** Valid `authcache` no longer treated as failed login after restart (captcha 100032)

### 0.9.2

- Keep `authcache` on re-auth; reload token on 401 before forced login

### 0.9.1

- Captcha error 100032 mapping and README troubleshooting

### 0.9.0

- Configurable **entity groups** (HA-style); API scope follows enabled groups

### 0.8.1

- Fix Python bridge `ApiCategories.device_parm` crash

### 0.8.0

- Daily energy statistics under `statistics.*`

### 0.7.0

- Usage mode `preset_usage_mode`, AC fast charge switch

### 0.6.0

- Persistent bridge daemon, HA-aligned poll, multisystem controls, rate-limit fixes (see CHANGELOG_OLD.md for 0.6.1–0.6.5)

### 0.5.0

- Python auto-install, device selection, staggered polling, repository rename (see CHANGELOG_OLD.md for 0.2.0–0.4.2)

Older release notes: CHANGELOG_OLD.md and git history.

---

## License

Copyright (c) 2026 MatthiasUlrich1 info@my-smart-home-support.de

MIT — see [LICENSE](https://github.com/MatthiasUlrich1/ioBroker.anker-solix/blob/main/LICENSE)