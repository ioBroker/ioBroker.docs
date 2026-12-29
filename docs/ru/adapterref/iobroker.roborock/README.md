---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.roborock/README.md
title: ioBroker.roborock
hash: 3JSABCc4t6u2V4QmLfg12+HZcGUqBtVrdcl6YtBcpMg=
---
![Логотип](../../../en/adapterref/iobroker.roborock/admin/roborock.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.roborock.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.roborock.svg)
![Количество установок](https://iobroker.live/badges/roborock-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/roborock-stable.svg)
![NPM](https://nodei.co/npm/iobroker.roborock.png?downloads=true)
![Тестирование и выпуск](https://github.com/copystring/ioBroker.roborock/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/roborock/svg-badge.svg)

# ioBroker.roborock

## Адаптер Roborock для ioBroker

Этот адаптер позволяет управлять пылесосом Roborock, получать информацию о его состоянии, историю уборки и просматривать карту его местоположения, если он настроен в приложении Roborock.

- [Требования](#requirements)
- [Поддерживаемые роботы](#supported-robots)
- [Зональная очистка](#zone-cleaning)
- [Использование скрипта](#script-usage)
- [Список изменений](#changelog)
- [Лицензия](#license)

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Требования

- Node.js >= 22.22.2
- ioBroker.admin >= 7.6.17
- ioBroker.js-controller >= 8.0.2

## Поддерживаемые роботы

- **Серия S:** S4, S4 Max, S5 Max, S6, S6 Pure, S6 MaxV, S7, S7 MaxV (Pro/Ultra), S7 Pro Ultra, S7 Max Ultra, S8, S8+, S8 Pro Ultra, S8 MaxV Ultra
- **Серия Q:** Q5 Pro, Q7, Q7 Pro, Q7 Max, Q7 L5, Q8 Max
- **Q Revo:** Q Revo, Q Revo Pro
- **Qrevo:** Qrevo Slim, Qrevo S, Qrevo Curve, Qrevo Curv Series, Qrevo Edge, Qrevo Edge Series, Qrevo L, Qrevo Master, Qrevo MaxV
- **Saros:** Saros 10, Saros 10R, Saros 20 / Saros 20X, Saros Z70

## Настройки стиральной машины Zeo One

Для `roborock.wm.a102` доступные для записи настройки находятся в разделе `Devices.<DUID>.commands`:

| Состояние                           | Ценности                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------- |
| `sound`                             | `0` off, `1` on                                                                 |
| `child_lock`                        | `0` off, `1` on                                                                 |
| `cache_washing_preference`          | `0` off, `1` on                                                                 |
| `detergent_level`, `softener_level` | `0` выкл., `1` низкая, `2` средняя, `3` высокая                                 |
| `save_program`                      | JSON-конфигурация ярлыка программы приложения для устройства; не запускает цикл |

Записывать можно с помощью `ack: false`. Числовые настройки соответствуют отчетам устройства. Изменение дозирования требует, чтобы прибор был простаивающим, выключенным или завершившим цикл; сохранение программы требует режима ожидания. Подтверждение записи приходит в отчетах устройства, срок ожидания - 10 секунд. Подтверждения от брокера само по себе недостаточно для подтверждения настройки.

Пример для `save_program` (Quick, стирка и сушка, 40 °C, одно полоскание, 1400 об/мин, средняя сушка):

```json
{"mode":2,"program":2,"temperatureLevel":3,"rinse":1,"spinLevel":7,"dryingLevel":2}
```

Режимы: `1` стирка, `2` стирка и сушка, `3` сушка. Температурные уровни: `1` холодная, `2` 30 °C, `3` 40 °C, `4` 60 °C, `5` 90 °C, `6` 20 °C. Уровни отжима: `1` выкл., `2` 400, `3` 600, `4` 800, `5` 1000, `6` 1200, `7` 1400 об/мин. Уровни сушки: `1` низкий, `2` средний, `3` высокий.

Принимаются только комбинации из исходных региональных таблиц AppPlugin. Опции, которые не указаны, используют значения по умолчанию из таблиц. `deviceStatus.program_options` перечисляет опции после отчета GeneralInfo устройства. Существующие числовые ID статусов и именованные псевдонимы только для чтения сохранены.

Необработанные состояния DP, именованные псевдонимы и декодированные поля программ приложения теперь содержат доступные отображаемые имена AppPlugin и подписи перечислений. Названия несут переводы плагина; подписи перечислений следуют системному языку ioBroker. Для отсутствующих переводов используется тот же запасной вариант на английском/китайском языке, что и в приложении. Числовые ID, необработанные значения и значения существующих псевдонимов не меняются. Неизвестные значения и битовые поля не получают придуманных подписей перечислений.

Эти элементы управления восстановлены по оригинальному AppPlugin и APK; поведение при записи all еще требует подтверждения на реальной Zeo One.

## Резервные копии карт

Поддерживаемые пылесосы V1 предоставляют `manual`, `history` или `cloud` в разделе `Devices.<duid>.mapBackups`. Выбор зависит от возможностей устройства, а не от количества сохраненных этажей. **Восстановление перезаписывает активную карту и может удалить связанные с ней настройки.** Выполняйте восстановление только в режиме ожидания или во время зарядки.

### Облачная резервная копия (только для владельца)

Включите облачную резервную копию и примите условия конфиденциальности в приложении Roborock. Адаптер поддерживает только те устройства, которые передают подтверждение согласия через прошивку. Он никогда не изменяет эти настройки. `mapBackups.cloud.maps.<mapId>` показывает имя последней резервной копии, а `backupTime` - ее временную метку (Unix, в миллисекундах; 0 означает, что данные недоступны). Адаптер загружает зашифрованные метаданные карты, но не изображения карт.

Проверьте активный этаж, затем нажмите кнопку в разделе «Объекты» ioBroker или запишите `true` из скрипта. Отдельный объект подтверждения или диалог VIS не требуются:

- `mapBackups.cloud.app_backup_file_to_server` создает резервную копию активной карты и может заменить предыдущую резервную копию.
- `mapBackups.cloud.app_recover_server_backup_file` перезаписывает активную карту ее последней облачной резервной копией. RPC не позволяет выбрать временную метку. Если резервная копия изменилась, адаптер обновляет список вместо восстановления. Проверьте новую временную метку, прежде чем снова нажимать ту же кнопку.

`back_up_migration` и `recover_migration` в разделе `mapBackups.cloud` показывают: 0 - ожидание, 1 - обработка, 2 - успешно, 3 - ошибка. Сброс кнопки не означает успеха. Если завершение невозможно подтвердить, проверьте результат в приложении, прежде чем перезапускать адаптер. Восстановление всего устройства, удаление и миграция не предоставляются.

### Ручная резервная копия (устройства с несколькими этажами)

Запишите `true` в кнопку в разделе `mapBackups.manual`:

- `manual_bak_map` сохраняет активную карту на роботе. Это может заменить предыдущую резервную копию.
- `recover_multi_map` **перезаписывает активную карту** ее ручной резервной копией. Если временная метка изменилась, адаптер только обновляет отображение, не выполняя восстановления. Проверьте этаж и обновленную временную метку, а затем, если вы все еще хотите восстановить карту, снова нажмите ту же кнопку.

`mapBackups.manual.maps.<mapFlag>.add_time` показывает временную метку первой резервной копии в миллисекундах с начала эпохи Unix (0, если данные недоступны). Каждая пронумерованная папка содержит название этажа. Чтобы сменить этаж, используйте существующий `commands.load_multi_map` и дождитесь завершения переключения. Робот принимает идентификатор карты, а не идентификатор резервной копии. Оба действия блокируются, если сообщаемая емкость отличается или у активной карты несколько записей резервных копий.

### История карт (устройства с одним этажом)

Включите сохранение карт в приложении Roborock. В разделе `mapBackups.history`:

1. Список загружается автоматически. Нажимайте `get_recover_maps` только для обновления списка. Адаптер показывает не более двух записей, отдавая приоритет ручным правкам. `maps.<id>.name` и `time` описывают каждую запись (Unix, в миллисекундах; 0 означает, что запись больше недоступна).
2. Выберите версию в выпадающем списке `selectedId`. Скрипты должны дождаться `ack: true`. Этот локальный выбор не отправляет команду устройству. `-1` означает, что ничего не выбрано.
3. Проверьте версию и нажмите `recover_map`. Адаптер сверяет и идентификатор, и временную метку с текущим списком. Обновление, перезапуск или попытка восстановления сбрасывают выбор. Никогда не автоматизируйте подтверждение при изменении `selectedId`.

Сброс кнопки не является доказательством успеха. После тайм-аута проверьте карту в приложении, прежде чем пробовать снова.

## Зональная очистка

Эта функция работает только при включенном создании карт в настройках адаптера. Откройте карту на вкладке Roborock в ioBroker Admin; веб-экземпляр адаптера для этой вкладки не требуется. Карта доступна через ioBroker Admin.

### Создание карт не работает на Raspberry Pi.

- Нарисуйте квадрат, предназначенный для уборки. Roborock поддерживает до 4 зон уборки одновременно.

![](https://github.com/copystring/ioBroker.roborock/blob/main/images/Rockrock_zone_cleaning.gif)

## Использование скрипта

### Обновить состояние устройства

На основе сообщения Gaspode69 в #1472, `refresh_status` запрашивает обновление статуса для одного поддерживаемого устройства:

```javascript
sendTo("roborock.0", "refresh_status", { duid: "DEVICE_DUID" }, response => {
    if (response.error) {
        log(response.error, "warn");
        return;
    }
    // Fresh status has been processed into the device's ioBroker states.
    log("Device status refreshed");
});
```

Функция обратного вызова возвращает результат. `{ result: "ok" }` только после обработки статуса, или `{ error: "..." }` В случае сбоя. Одновременные запросы к одному и тому же устройству используют одно обновление. V1 и Q7/B01 используют свой обычный путь запроса/ответа с общим крайним сроком обновления в 10 секунд и без автоматических повторных попыток в течение этого срока. Отмена удаляет запросы из очереди и прерывает незавершенную публикацию; запись ioBroker, уже переданная в базу данных состояний, не может быть отозвана. Q10 ожидает до 10 секунд обработки нового числового статуса после запроса DP 102; поскольку этот протокол не имеет идентификатора корреляции запроса, новый незапрошенный статус также может удовлетворить запрос. Одного подтверждения от брокера недостаточно. Стиральные машины A01 (категория облачных вычислений). `roborock.wm`) запрос рабочего состояния DP 203; A01 химчистка (влажная/сухая) `roborock.wetdryvac` Запрос DP 201 осуществляется через ID\_QUERY 10000. A01 также ожидает до 10 секунд успешной записи вновь полученного значения рабочего состояния; он не запрашивает и не гарантирует полный снимок всех свойств устройства. Как и Q10, A01 не имеет идентификатора корреляции запроса, поэтому новый соответствующий запрос может удовлетворить обновление. Другие категории A01 и общие обработчики без подтвержденной поддержки обновления возвращают явную ошибку. Завершение работы адаптера отменяет ожидающие обновления. Обычный опрос остается без изменений. Кадрирование A01 и выбор DP соответствуют [реализации A01 из python-roborock](https://github.com/Python-roborock/python-roborock/blob/109f433556e3c30c08eae34dbb2549f516509967/roborock/devices/rpc/a01_channel.py) ; эта реализация имеет автоматизированные тесты, но не была проверена на физическом оборудовании A01.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

* (copystring) BREAKING: Requires js-controller 8.0.2 or newer. Fixed missing dock commands when loading TypeScript with tsx (#1543).
* (copystring) Added manual and cloud map backups and selectable single-floor map history for supported V1 vacuums (#1508).
* (ttoebbe) Added the `resolve_error` button to clear a latched dock error, like "Resolved" in the Roborock app (devices reporting `dock_error_status`).
* (ticaki) Vacuum robots using 1.0 or L01 apply pushed states immediately and reject delayed status updates. Devices advertising IOTBaseMsg can also report status changes between polls.

### 0.8.0 (2026-10-11)

* (copystring) Added Roborock Q7 Pro support for maps, status and consumables.
* (copystring) Improved multi-step scene execution and local connections for B01 devices.
* (copystring) Coordinated UDP discovery when multiple adapter instances run.
* (copystring) Corrected the Qrevo Edge 2 water mode mapping.
* (gemsli) Fixed segment cleaning for rooms with inactive map states.
* (copystring) Fixed cloud reauthentication after HomeData 401 responses and corrected S7 dock error handling.

### 0.7.4 (2026-06-07)

* (copystring) Documented tested Roborock S8+ support.
* (copystring) Fixed consumable percentage values for devices where Roborock reports maintenance data via HomeData.
* (copystring) Re-enabled macOS support and added macOS test coverage.
* (copystring) Improved dependency update automation so updates are checked weekly and merged only after successful checks.
* (copystring) Updated `p-queue` to 9.3.0 and `protobufjs` to 8.5.0.
* (copystring) Improved CI performance for Linux, macOS and Windows adapter tests without reducing test coverage.

### 0.7.3 (2026-05-22)

* (copystring) Fixed V1 auto-empty dust collection to use the AppPlugin-verified `app_start_collect_dust` command.

### 0.7.2 (2026-05-20)

* (copystring) Fixed missing auto-empty command for Roborock Qrevo MaxV (#1272).
* (copystring) Fixed local endpoint refresh after temporary MQTT outages so stale local IP recovery retries immediately again.
* (copystring) Require bug reports to upload a `.txt` debug log file.

### 0.7.1 (2026-05-19)

* (copystring) Fixed local TCP recovery when a Roborock device gets a new LAN IP address.
* (copystring) Updated dependencies: `@napi-rs/canvas` to 1.0.0, `protobufjs` to 8.2.0 and `zod` to 4.4.3.
* (copystring) Resolved npm audit security advisories in transitive dependencies and documented the temporary dependency overrides.

Older changelog entries are available in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 copystring <copystring@gmail.com>

See [LICENSE](https://github.com/copystring/ioBroker.roborock/blob/main/LICENSE) for the full license text.