---
chapters: {"pages":{"en/adapterref/iobroker.bambulab/README.md":{"title":{"en":"ioBroker.bambulab"},"content":"en/adapterref/iobroker.bambulab/README.md"},"en/adapterref/iobroker.bambulab/docs/CLOUD.md":{"title":{"en":"Cloud-Verbindung (Fork / geplanter Upstream)"},"content":"en/adapterref/iobroker.bambulab/docs/CLOUD.md"},"en/adapterref/iobroker.bambulab/DEV.md":{"title":{"en":"Entwicklung (Fork Cloud)"},"content":"en/adapterref/iobroker.bambulab/DEV.md"},"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md":{"title":{"en":"Nachricht an Maintainer (Issue #186) – zum Kopieren"},"content":"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bambulab/DEV.md
title: Разработка (Fork Cloud)
hash: JTZ0AOlOVKhb3fUH2Eh1D9OaF0Gcvq8zEAaI8uRy+Js=
---
# Разработка (Fork Cloud)
## Локально (Windows)
- Репозиторий: `C:\Users\oppel\iobroker-dev\ioBroker.bambulab`
- **Prod-ioBroker:** MCP `iobroker-prod` (10.1.1.10)
- **Test-ioBroker:** MCP `iobroker-1` (10.1.1.111, Docker `a466d9d06dba`)

## Развертывание в тестовом контейнере (Unraid Docker)
Установка из **форка GitHub**, **в контейнере ioBroker**:

```bash
iobroker url https://github.com/crunchip77/ioBroker.bambulab/tarball/feature/cloud-mqtt
```

После этого перезапустите экземпляр **bambulab.0** (при облачных обновлениях **не** очищайте токен, если вход уже был выполнен успешно).

## Пользовательская документация Cloud
См. [`docs/CLOUD.md`](/#/docs/adapterref/iobroker.bambulab/docs/CLOUD.md) (Вход, Токен, 2FA, Лимиты). Контакт с мейнтейнером **до** официального PR: [`MAINTAINER_HANDOFF.md`](/#/docs/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md).

## Cloud-Login (форк Stand)
1. Задайте `connectionMode = cloud`, модель + **Serial**
2. E-mail, при необходимости пустое поле Token
3. Запустите экземпляр → письмо с 6-значным кодом
4. Код в `cloudVerifyCode` → сохранить → перезапустить **один раз**
5. Лог: `Printer connected` + `Token in lokaler Datei gespeichert`
6. JWT находится в ** `iobroker-data/bambulab.0/cloud-credentials.json` ** (файл экземпляра, **не** в `node_modules`) - поле «Cloud access token» в админке часто остаётся пустым (это нормально)

**Новый код не создаётся** при перезапуске или ** `iobroker url` **, пока существует этот файл (начиная с форка **cloud.18**; в более старых сборках данные сохранялись в папке адаптера или неправильно использовался API файлов ioBroker, поэтому код создавался заново после каждого обновления).

**После входа:** один раз введите код → сохраните → дождитесь в журнале записей «Printer connected» **и** «Token in lokaler Datei gespeichert» → после этого `iobroker url` работает без нового письма. При **первом** запуске после `url` может ненадолго прийти письмо, если файла с токеном еще нет (обновление со старой сборки).

## Дорожная карта по фазам (Merge → DrozmotiX #186)
| Фаза | Содержание | Статус |
|-------|--------|--------|
| **0** | Fork, Branch, Test-Docker | выполнено |
| **1** | `lib/bambu-cloud.js` Login | выполнено |
| **2** | Cloud-MQTT, H2D pushall | выполнено (тест H2D) |
| **3** | Тяжёлые случаи (см. чек-лист) | **выполнено** |
| **4** | README, слияние upstream, WIP-PR | **Draft-PR** (0.5.0) |

### Фаза 3 - Чек-лист (перед PR, готовым к слиянию)
- [x] Вход по коду из e-mail (Google/OAuth)
- [x] Токен сохраняется (файл + `cloudMqttUsername`)
- [x] Предупреждение в логе об истечении срока JWT (примерно за 14 дней)
- [x] Cloud-`user_id` для команд MQTT (больше без хардкода)
- [x] **Cloud H2D:** LED камеры ок; вентилятор/`print.*` → `failed` (документация + `info.cloudPrintControlBlocked`)
- [x] Лог: `pushall` только на уровне **debug**; блокировка облака однократно на уровне **info**
- [x] Косметика: устаревший `fanSpeedChamber` → `big_fan2_speed`; UI **write=false** при блокировке облаком
- [x] 2FA: **не** реализовано - сообщение об ошибке в `bambu-cloud.js` + [`docs/CLOUD.md`](/#/docs/adapterref/iobroker.bambulab/docs/CLOUD.md)
- [x] Обновление токена: **нет** - повторный вход при истечении срока ([`docs/CLOUD.md`](/#/docs/adapterref/iobroker.bambulab/docs/CLOUD.md), справка Admin, предупреждение в журнале)
- [x] Регион **Китай**: можно выбрать, **задокументирован как не протестированный** (Admin + [`docs/CLOUD.md`](/#/docs/adapterref/iobroker.bambulab/docs/CLOUD.md))
- [x] **Пауза H2D через облако:** отправлено `MQTT → pause`, принтер ответил ** `print.pause: failed` ** (2026-11-02) - Stop/Resume через облако отдельно не тестировались, ожидается такая же политика
- [x] **LAN-регрессия H2D** (2026-11-02): LAN `10.1.1.130:8883`, режим разработчика; все `set_fan` 1-3 без `failed`; Heatbreak намеренно пропущен; освещение камеры переключается, MQTT-статус `fail` косметический
- [x] Мейнтейнер проинформирован (комментарий в #186, ноябрь 2026)
- [x] Ответ мейнтейнера: @DutchmanNL „Awesome thanks!“ - зелёный свет на продолжение работы, никаких детальных указаний
- [x] Ветка на актуальной `upstream/main` (merge-base в порядке)

### Этап 4 - далее
- README/Changelog пригодны для upstream (раздел Cloud со ссылкой)
- Официальный PR в [DrozmotiX/ioBroker.bambulab](https://github.com/DrozmotiX/ioBroker.bambulab), issue [#186](https://github.com/DrozmotiX/ioBroker.bambulab/issues/186)

## Cloud vs. LAN - что PR реалистично охватывает
Тот же тип MQTT-брокера, что и в Bambu Studio / на телефоне / [ha-bambulab](https://github.com/greghesp/ha-bambulab): Cloud = `us.mqtt.bambulab.com`, LAN = IP-адрес принтера `:8883` + Access Code ([Bambu Wiki - Сеть](https://wiki.bambulab.com/en/general/printer-network-ports)).

| Функция | Cloud-MQTT (аккаунт) | LAN-MQTT (IP + Token) |
|----------|----------------------|------------------------|
| Статус, Температуры, AMS, Airduct, HMS | да | да |
| Светодиод камеры (`system.ledctrl`) | да (H2D протестировано) | да |
| Камера вентилятора (`big_fan2` / Airduct) | **заблокировано** (`set_fan` не удалось) | **ok** (комнатный вентилятор + заслонка, тест LAN) |
| Вентилятор камеры (`big_fan2` / Airduct) | **заблокирован** (`set_fan` failed) | **ok** (комнатный вентилятор + заслонка, тест по LAN) |
| Вентилятор/целев. темп./прочий G-код | ** `failed` ** (Cloud) | LAN + режим разработчика предусмотрен |
| Вентилятор/целевая температура/прочий G-код | ** `failed` ** (облако) | Предусмотрено для LAN + режима разработчика |
| Pause / Stop / Resume | **Pause: ошибка** (Cloud) | отдельно не тестировалось (принтер в простое) |

**Не ошибка ioBroker:** принтер отвечает `print.set_fan: failed` / `gcode_line: failed`. HA документирует это как **By Design** при шифровании MQTT / блокировке удаленного доступа ([Проблема #1330](https://github.com/greghesp/ha-bambulab/issues/1330)). На H2D в приложении **нет** надежного переключателя «Режим разработчика», как на некоторых прошивках P1 - **полное управление = режим LAN на принтере + `connectionMode: lan` в экземпляре.**

**PR-сообщение:** Облачный режим = опционально для **мониторинга и ограниченного управления**; состояния записи для вентилятора и G-кода остаются в коде (LAN и при необходимости облако без блокировки), с состоянием `info.cloudPrintControlBlocked`, UI только для чтения, если заблокировано, и документация вместо неверного «это должно работать через облако».

## Тестирование адаптера
- Состояние: `bambulab.0.info.connection`
- Уровень логирования ** `info` ** для повседневной работы; ** `debug` ** только при поиске ошибок в MQTT (видно `pushall`)

## Объекты данных H2D - аудит (актуально для cloud.15+)
**Папка Serial:** `bambulab.0.<serial>.*` - у H2D многие поля автоматически поступают в `device.*` через jsonExplorer (575+ состояний). Только задокументированные записи `state_attr` имеют понятные имена и роли. Остальные читаемы, но часто называются общими именами.

### Чтение - ок / известно
| Область | Путь ioBroker (пример) | Примечание |
|---------|--------------------------|---------|
| Статус печати | `print.gcode_state`, `print.mc_percent`, `print.mc_remaining_time` | `stg_cur` отображается как текстовая фаза (ошибка двойной конвертации исправлена в .15) |
| Airduct / Вентилятор | `device.airduct.*`, `print.big_fan*_speed` | Процент выше `convert.fanSpeed`; логика вентиляции H2D находится в `device.airduct`, а не только в `print.*` |
| AMS / Лоток | `ams.*`, `vt_tray` | как P1/X1 |
| HMS / Ошибка | `print.hms.*` | Перевод, если JSON загружен |
| Камера / Laser-Cam | `device.cam.*` | **нет прямой трансляции** (ограничение адаптера) |
| **Общее количество часов печати** | `printer.print_time` | H2D проверено: соответствует значению «Время использования» (ч) на дисплее; 44→52 после ~8 ч печати (ноябрь 2026) |
| **Общее количество часов печати** | `printer.print_time` | Проверено на H2D: соответствует значению «Nutzungsdauer» (ч) на дисплее; 44→52 после ~8 ч печати (ноябрь 2026) |

### Управление - по режиму подключения
| Состояние при `…control.*` | Cloud (H2D Test) | LAN (upstream-путь) |
| `lightChamber` | ок (`chamber_light` + `chamber_light2`) | ок |
| `lightToolHeadLogo` | H2D: левая панель (`chamber_light`); X/P: M960 | как Cloud |
| `lightWorkHead` | H2D: часто **fail** / пульсирует | Лампа подсветки подогрева **в порядке на устройстве**; в логе может отображаться `fail` (2026-11-02 LAN) |
| `pause`, `stop`, `resume` | **Пауза: ошибка** (Cloud); интерфейс только для чтения при `cloudPrintControlBlocked` | команды print |
| `big_fan*_speed`, `cooling_fan_speed` | **заблокировано** (`set_fan` не выполнено); UI только для чтения, если `cloudPrintControlBlocked` | LAN: ** `big_fan2` ** камера+заслонка; ** `big_fan1` ** слева сбоку; ** `cooling_fan_speed` ** вентилятор сопла (H2D физически подтверждено) |
| `heatbreak_fan_speed` | H2D: адаптер **ничего** не отправляет (уведомление в журнале) | **то же** - прошивка/HA не управляют Heatbreak на H2D через MQTT |
| `bed_target_temper`, `nozzle_target_temper` | предположительно блокируется так же, как G-код | M140 / M104 |
| `spd_lvl`, `_customGcode` | `print.*` - возможно, заблокировано | как в upstream |
| `spd_lvl`, `_customGcode` | `print.*` - возможно заблокирован | как в upstream |

### Косметика / Legacy
- ** `fanSpeedChamber`:** устаревшее имя состояния; обработчик перенаправляет на ** `big_fan2_speed` **, выводится однократное сообщение в журнале.
- Многие `device.*`-состояния без `state_attr` - значения корректны, но имена и роли часто «сырые».

### Сознательно не реализовано / отсутствует
- Живая камера, Bambu Studio, 2FA-вход (только документация по обходному решению)
- Раздельная целевая температура экструдера L/R (читать только `nozzle_target_temper` + `device.extruder.info.*.temp`)
- Запись режимов Airduct (только отображение структуры MQTT)
- Полная карта `state_attr` для H2D (фаза 4/документация)

После деплоя: перезапустите экземпляр; при необходимости один раз обновите старые значения `control.stg_cur` (pushall).