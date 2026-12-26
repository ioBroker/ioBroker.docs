---
BADGE-Test and Release: https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2/actions/workflows/test-and-release.yml/badge.svg?branch=main
translatedFrom: de
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.qhome-ess-hyb-g2/README.md
title: ioBroker.qhome-ess-hyb-g2 - Описание на русском
hash: 5slENwDa8W2ydFds436dTCtT9uJJ/6YztZ2xLnJsfNg=
---
![логотип](../../../de/admin/qhome-ess-hyb-g2.png)

# ioBroker.qhome-ess-hyb-g2 – Описание на русском языке

Считывает текущие значения **Q CELLS Q.HOME+ ESS HYB-G2** - домашнего накопителя энергии (гибридный инвертор с аккумулятором, [Q CELLS](https://www.q-cells.de/)) через его локальный веб-интерфейс и передаёт их в ioBroker в виде состояний. Кроме того, адаптер суммирует энергетические потоки (выработка солнечных панелей, потребление из сети и отдача в сеть, зарядка и разрядка аккумулятора, потребление) по дням, неделям, месяцам, кварталам, полугодиям, годам и за всё время.

Накопитель опрашивается локально в домашней сети (`http://<host>/R3EMSAPP_REAL.ems?file=ESSRealtimeStatus.json`), облачный доступ или учётная запись не требуются.

Имена объектов, тексты статусов и сообщения журнала написаны на английском языке; у имён объектов есть немецкий перевод, который Admin показывает при немецком языке системы.

## установка

Установите адаптер в интерфейсе Admin в разделе _Адаптеры_ так же, как любой другой адаптер, и создайте экземпляр.

Требования: Node.js ≥ 22, js-controller ≥ 6.0.11, Admin ≥ 7.6.20.

## конфигурация

| Отношение                               | Описание                                                                                  | стандарт      |
| --------------------------------------- | ----------------------------------------------------------------------------------------- | ------------- |
| Имя хоста / IP-адрес ESS                | Имя хоста или IP-адрес накопителя                                                         | `qhome.local` |
| Ёмкость накопителя (кВт·ч)              | Полезная ёмкость аккумулятора                                                             | `4`           |
| Интервал опроса (секунды)               | Интервал между двумя запросами (1 … 2 147 483 с)                                          | `1`           |
| Дополнительные источники PV             | Datenpunkte мощности других инверторов, см. ниже                                          | –             |
| Максимальный возраст значений (секунды) | Более старые значения дополнительных источников считаются равными 0 (0 = без ограничения) | `60`          |

### Дополнительные источники PV

Другие инверторы, подключённые в ioBroker через другой адаптер (например, `sungrow-local.0.inverter.activePower`), можно внести в таблицу: состояние, единица измерения (W или kW) и имя для журнала. Адаптер подписывается на состояния и при каждом запросе учитывает их мощность:

- `PvPwExt` - это сумма дополнительных источников, `PvPwTotal` = `PvPw` + `PvPwExt`.
- Счётчики (`PvGen` и т. д.) используют `PvPwTotal`.
- **Потребление:** Q.HOME измеряет на вводе в дом и знает только собственную PV-генерацию. Мощность дополнительных источников он видит лишь как меньшее потребление из сети или большую отдачу в сеть, поэтому его собственное значение потребления оказывается занижено. Как только задан хотя бы один источник, адаптер рассчитывает `ConsPw` по энергетическому балансу: `PvPwTotal` + потребление из сети − отдача в сеть + разрядка аккумулятора − зарядка аккумулятора.
- Учитываются только подтверждённые значения (`ack = true`). Значения старше максимального возраста (по умолчанию 60 секунд; например, ночью, когда инвертор не отвечает, или если адаптер инвертора вышел из строя) считаются равными 0. Если последнее значение было больше 0, в журнал выводится предупреждение. Если другой адаптер записывает своё состояние только при изменениях, увеличьте максимальный возраст или установите его в 0.

## Точки данных

| ID                                               | Описание                                                                                        | Единица |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------- | ------- |
| `ColecTm`                                        | Время опроса (отметка времени в мс, роль `date`)                                                | мс      |
| `PvPw`                                           | Мощность PV-генерации Q.HOME                                                                    | kW      |
| `PvPwExt`                                        | Мощность PV-генерации дополнительных источников                                                 | kW      |
| `PvPwTotal`                                      | Общая мощность PV-генерации (`PvPw` + `PvPwExt`)                                                | kW      |
| `ConsPw`                                         | Потребление (с дополнительными источниками по энергетическому балансу)                          | kW      |
| `GridPw`                                         | Мощность сети                                                                                   | kW      |
| `GridStusCd`                                     | Статус сети (0 = потребление, 1 = отдача)                                                       |         |
| `GridPwPurchase` / `GridPwPurchaseWb`            | Потребление из сети                                                                             | kW / W  |
| `GridPwFeedIn` / `GridPwFeedInWb`                | Отдача в сеть                                                                                   | kW / W  |
| `BtSoc`                                          | Уровень заряда аккумулятора                                                                     | %       |
| `BtCap`                                          | Ёмкость аккумулятора (текущий запасённый объём энергии)                                         | кВт·ч   |
| `BtPw`                                           | Питание от батареи                                                                              | kW      |
| `BtStusCd`                                       | Статус аккумулятора (0 = разрядка, 1 = зарядка, 2 = покой, то есть ни зарядка, ни разрядка)     |         |
| `BtPwCharge` / `BtPwDisCharge`                   | Мощность зарядки/разрядки аккумулятора                                                          | В       |
| `BtChargeIndicator` / `BtDisChargeIndicator`     | `true` при зарядке / разрядке (роль `indicator`)                                                |         |
| `BtLast`                                         | Оставшееся время до полной / полной разрядки                                                    | мин     |
| `PcsPw` / `AbsPcsPw`                             | Мощность инвертора                                                                              | W / kW  |
| `PowerOutletPw`                                  | Мощность розетки (необработанное значение, единица измерения производителем не документирована) |         |
| `OperStusCd`, `EmsOpMode`, `RankPer`, `ErrorCnt` | Необработанные значения ESS                                                                     |         |
| `info.connection`                                | Соединение с ESS                                                                                |         |

## Счётчики энергии

Под `counters.*` адаптер суммирует энергию за **день, неделю, месяц, квартал, полугодие, год и всё время**. Основой служат полученные значения мощности, интегрированные по фактически прошедшему времени. Пропуски длительностью более трёх интервалов опроса (минимум 60 секунд), например из-за недоступности ESS, не экстраполируются. Смена периода происходит и тогда, когда ESS недоступен. Если системное время раньше сохранённого периода (например, до синхронизации времени), счётчики сохраняются, а в журнал выводится предупреждение.

| Период                                   | канал               | Предыдущий период                                |
| ---------------------------------------- | ------------------- | ------------------------------------------------ |
| День                                     | `counters.day`      | `counters.day.previous` (вчера)                  |
| Неделя (пн–вс, номер недели по ISO 8601) | `counters.week`     | `counters.week.previous` (прошлая неделя)        |
| Месяц                                    | `counters.month`    | `counters.month.previous` (прошлый месяц)        |
| Квартал                                  | `counters.quarter`  | `counters.quarter.previous` (прошлый квартал)    |
| Полугодие                                | `counters.halfyear` | `counters.halfyear.previous` (прошлое полугодие) |
| Год                                      | `counters.year`     | `counters.year.previous` (прошлый год)           |
| Всего                                    | `counters.total`    | – (никогда не сбрасывается)                      |

Каждый канал содержит:

| ID             | Описание                                                                | Единица |
| -------------- | ----------------------------------------------------------------------- | ------- |
| `PvGen`        | Выработка PV (Q.HOME + дополнительные источники)                        | кВт·ч   |
| `GridPurchase` | Потребление из сети                                                     | кВт·ч   |
| `GridFeedIn`   | Отдача в сеть                                                           | кВт·ч   |
| `BtCharged`    | Аккумулятор заряжен                                                     | кВт·ч   |
| `BtDischarged` | Аккумулятор разряжен                                                    | кВт·ч   |
| `Cons`         | Потребление                                                             | кВт·ч   |
| `SelfSupply`   | Собственное потребление (потребление − потребление из сети)             | кВт·ч   |
| `Autarky`      | Автономность (собственное потребление / потребление)                    | %       |
| `SelfConsRate` | Доля собственного потребления ((PV − отдача в сеть) / PV)               | %       |
| `periodKey`    | текущий период, например `2026-11-10`, `2026-W46`, `2026-Q4`, `2026-H2` |         |

Смена периода определяется при каждом запросе, а не по расписанию. Текущее значение переходит в `previous`, а счётчик начинается с 0. Это работает и тогда, когда адаптер не был запущен в момент смены периода. Если адаптер был выключен дольше одного полного периода, `previous` устанавливается в 0, вместо того чтобы показывать более старый период как предыдущий. Значения счётчиков сохраняются каждые 10 секунд и при остановке и считываются снова после перезапуска.

### Записывать историю (например, в SQL)

Для долговременной истории для `previous`-состояний включают адаптер истории (SQL, InfluxDB, History). При смене периода адаптер записывает каждое значение предыдущего периода **ровно один раз**, даже если оно совпадает с предыдущим. В качестве метки времени он использует **конец прошедшего периода**, например вчера в 23:59:59.999. Благодаря этому значение отображается в диаграмме на правильном дне, месяце или годе.

Настройки для каждого состояния (шестерёнка в представлении объекта):

| Отношение                                | Ценить                                                          |
| ---------------------------------------- | --------------------------------------------------------------- |
| Включен                                  | ✔                                                               |
| Записывать только изменения              | **выкл.**, иначе будут отсутствовать дни с одинаковым значением |
| Время подавления дребезга                | 0                                                               |
| Всё равно записывать одинаковые значения | 0 (выкл.)                                                       |
| Срок хранения                            | неограниченно                                                   |

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.6.1 (2026-12-16)

- (Exc3pt10n) Fix: no unhandled error ("DB closed") in the log when js-controller restarts the instance during start-up,
  e.g. right after the setting `uptIntervall` was migrated to `updateInterval`.

### 0.6.0 (2026-12-16)

- (Exc3pt10n) **Breaking:** `BtChargeIndicator` and `BtDisChargeIndicator` are now booleans (`true`/`false`, role
  `indicator`) instead of 1/0; adjust visualizations and scripts that compare with 1/0.
- (Exc3pt10n) Energy counters also work with polling intervals of 60 seconds or more (allowed gap is now three polling
  intervals, at least 60 seconds).
- (Exc3pt10n) Setting `uptIntervall` renamed to `updateInterval`; existing instances are migrated automatically.
- (Exc3pt10n) New setting: maximum age of the values of additional PV inverters (default 60 s, 0 = no limit), for
  states that are only written on changes.
- (Exc3pt10n) Period changes are applied even while the ESS is not reachable; a system time that lies before the
  stored period no longer resets the counters.
- (Exc3pt10n) Object names changed by the user are kept; missing or non-numeric fields in the ESS response are logged;
  the request timeout is limited to 30 s; the last counter values are written completely when the adapter stops.
- (Exc3pt10n) `PowerOutletPw` has the role `value.power`; new adapter icon; German documentation linked in
  `common.docs`.

### 0.5.3 (2026-12-16)

- (Exc3pt10n) Object names translated into all 11 ioBroker languages (previously only English and German); fixes the
  object check of the ioBroker repository (E6001)

### 0.5.2 (2026-12-07)

- (Exc3pt10n) Security update: `cross-spawn` (dependency of the ioBroker libraries) updated to 7.1.2, fixes a critical
  vulnerability. No functional changes

### 0.5.1 (2026-11-26)

- (Exc3pt10n) Maintenance release: first release that is published to npm by the release pipeline (trusted publishing
  with provenance). No functional changes

### 0.5.0 (2026-11-26)

- (Exc3pt10n) **Breaking:** distributed via npm from now on; installation from GitHub is no longer supported. Install
  the adapter from npm (see [Installation](#installation)); existing instances and their settings are kept.
- (Exc3pt10n) **Breaking:** requires js-controller ≥ 6.0.11 and Admin ≥ 7.6.20.
- (Exc3pt10n) **Breaking:** `ColecTm` is now a timestamp in milliseconds (type number, role `date`) instead of a
  locale-dependent text; visualizations can format it themselves.
- (Exc3pt10n) Object names, status texts and log messages in English (object names with German translation); the
  settings page is translated into all ioBroker languages.
- (Exc3pt10n) Power states use the role `value.power`, the stored battery energy `value.energy`.
- (Exc3pt10n) Fixes: the polling interval is checked for its maximum, additional PV inverters only use confirmed
  values (`ack`), possible unhandled error while polling, obsolete states with history settings are kept.

Older changes: CHANGELOG_OLD.md

## License

MIT License – see [LICENSE](LICENSE).

Copyright (c) 2025-2026 Exc3pt10n <kontakt@jansesoft.de>