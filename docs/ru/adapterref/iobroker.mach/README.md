---
chapters: {"pages":{"en/adapterref/iobroker.mach/README.md":{"title":{"en":"ioBroker.mach"},"content":"en/adapterref/iobroker.mach/README.md"},"en/adapterref/iobroker.mach/docs/PROTOCOL.md":{"title":{"en":"MACH cloud protocol (as used by this adapter)"},"content":"en/adapterref/iobroker.mach/docs/PROTOCOL.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.mach/README.md
title: ioBroker.mach
hash: rSbexa7+l9wpkJY2XEPem9OzNs2kv1gT/CVDVg3GdYo=
---
<img src="admin/mach.png" width="96" alt="Logo" align="right">

# ioBroker.mach

Адаптер ioBroker для **автофургонов и автодомов Adria с блоком MACH**
(MACH 2.0 / "MACH by Adria Mobil", производитель Solvesall d.o.o.).
Страница производителя: [MACH app - Adria Mobil](https://www.adria-mobil.com/mach-app).

Он подключается к облаку MACH с помощью вашей учётной записи MACH так же,
как это делает приложение, через LTE, и делает значения блока доступными в ioBroker.

> **Неофициальный проект.** Этот адаптер не создан, не одобрен и не поддерживается
> компаниями Adria Mobil или Solvesall. "Adria" и "MACH" - названия их соответствующих владельцев,
> которые здесь используются только для описания того, с чем работает адаптер. Протокол был разработан
> независимо, чтобы обеспечить совместимость блока с ioBroker. Производитель может изменить его
> в любое время, что может привести к поломке адаптера. Используйте на свой страх и риск - особенно
> при удалённом переключении устройств (отопления!).

_Краткое изложение на немецком языке доступно в [docs/de/README.md](https://github.com/VierlingMt/ioBroker.mach/blob/main/docs/de/README.md)._

## Функции

- Считывает **все значения** блока: при подключении, каждые 15 минут и через несколько секунд
  после каждого изменения, о котором сообщает блок. Значения называются так же, как в приложении
  (`values.AIR_HEATER_TEMPERATURE`, `values.FRIDGE_VALUE`,
  `values.GAS_BOTTLE_LEVEL`, …), с масштабированием и списками значений из таблицы значений,
  которую ваша учётная запись загружает из бэкенда MACH.
- Изменения, о которых сообщает блок, применяются сразу (push).
- **Всем, что разрешает блок, можно управлять** (начиная с 2.0.0, бета): отоплением,
  кондиционером, холодильником, бойлером, водяным насосом, светом и световыми сценами, источником энергии
  и многим другим - непосредственно в `values.<NAME>` как переключатель, ползунок
  или выбор. То, что доступно для записи, берётся из таблицы значений вашего блока, поэтому это работает
  для каждой модели Adria. См. [Запись значений](#writing-values).
- `control.reboot` перезапускает блок так же, как "Restart MACH" в приложении
  (не чаще одного раза в 10 минут).
- Чувствительные значения (PIN-код Bluetooth, ICCID/IMSI SIM-карты, IMEI модема) намеренно
  **не** сохраняются как состояния.

## Требования

- Транспортное средство Adria с блоком MACH и **активным подключением LTE** (адаптер обменивается
  данными с блоком через облако MACH, а не через Bluetooth/WiFi)
- Учётная запись приложения MACH, к которой привязано транспортное средство
- ioBroker с js-controller ≥ 6.0.11, admin ≥ 7.6.20, Node.js ≥ 22

## Установка

Установите адаптер из администратора ioBroker: Адаптеры → поиск по запросу "mach".
Он будет доступен там после добавления в репозитории ioBroker.

## Конфигурация

| Поле                              | Значение                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| `username`                        | адрес электронной почты вашей учётной записи приложения MACH                               |
| `password`                        | пароль (хранится в зашифрованном виде)                                                     |
| `machId`                          | 12 шестнадцатеричных символов, например `A1B2C3D4E5F6` (приложение → настройки устройства) |
| Доступ на запись                  | `off`, `operation` (по умолчанию) или `setup` - см. ниже                                   |
| Дополнительно доступно для записи | собственный список имён, допускается `*`                                                   |
| Никогда не доступно для записи    | собственный список имён, допускается `*`                                                   |

## Ценности в письменной форме

Начиная с 2.0.0, каждое значение, которое блок позволяет изменять, доступно для записи в
`values.<NAME>` - записывайте его с помощью `ack=false`
как и любое другое состояние:

| Значение в блоке       | Состояние                     | Пример                                              |
| ---------------------- | ----------------------------- | --------------------------------------------------- |
| вкл/выкл               | `boolean`, роль `switch`      | `values.FRIDGE_VALUE = true`                        |
| выбор                  | `number` с `states`            | `values.WATER_HEATER_TEMPERATURE = 2` (boost)       |
| число с диапазоном     | `number` с `min`/`max`/`step` | `values.LIGHT_GROUP_1_BRIGHTNESS = 40`, `0` = выкл. |
| действие без состояния | одна кнопка на действие       | `values.LIGHT_SYSTEM_MEMORY_1_RESTORE = true`       |
| текст                  | `string`                      | только в "setup"                                    |

Адаптер проверяет диапазон, шаг и выбор, отправляет команды одну за другой, а затем запрашивает
у блока значение. Состояние получает `ack=true` со значением, которое сообщает
**блок**. Если блок отклоняет команду или не подтверждает её в течение 20 с, состояние возвращается
к последнему значению блока.

**Доступ на запись** (настройки экземпляра):

- **operation** (по умолчанию): всё, что таблица значений помечает как доступное для записи,
  за исключением текстов и значений setup.
- **setup**: дополнительно привязка датчиков (шины, газа, батареи), пределы, адреса и имена датчиков.
- **off**: только чтение.
- **Дополнительно доступно для записи**: ваш собственный список для параметров, которые таблица значений
  не помечает как доступные для записи, или которые есть у вашей модели дополнительно, например
  `MY_VALUE, LIGHT_*`. Работает только для значений с известным типом.
- **Никогда не доступно для записи**: ваш собственный чёрный список, например `POWER_CONTROL_*`.

Части, которые **двигаются или что-то запускают**, доступны для записи только тогда, когда вы сами
добавляете их название в "Дополнительно доступно для записи" - настройки "setup" недостаточно: выдвижные секции,
навесы, подъёмники (кровать, телевизор, велосипед, гараж), ступеньки, крыша, спутниковая антенна, лебёдка,
передняя шторка, двери, сливные клапаны, центральный замок и генератор. Дистанционное переключение их без
визуального контроля может причинить вред людям или транспортному средству. У большинства автофургонов их нет;
таблица значений содержит их для автодомов и прицепов.

Некоторые значения **никогда** не могут быть записаны, каковы бы ни были настройки: включение/выключение LTE,
все настройки SIM (слот, APN, пользователь, пароль, PIN), PIN-код Bluetooth, режим загрузчика/приложения и
переключатели отладки. Неверное значение может прервать соединение LTE или вывести блок из строя - без
возможности восстановить его удалённо.

## Штаты

| Состояние                | Значение                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `info.connection`        | подключено к блоку                                                                                                 |
| `info.lastAllValuesAt`   | время последнего полного состояния (мс) - используйте его, чтобы обнаружить устаревшие данные                      |
| `info.lastFrameAt`       | время последнего сообщения от блока (мс)                                                                           |
| `values.<NAME>`          | каждое значение блока, названное так же, как в приложении; доступные для записи - как переключатель/ползунок/выбор |
| `values.<NAME>_<ACTION>` | кнопки для действий без состояния (например, сохранение/восстановление световой сцены)                             |
| `control.reboot`         | кнопка: перезапуск блока                                                                                           |
| `tlv.*`                  | необработанные значения, которых нет в таблице значений (для анализа)                                              |

Сама таблица значений сохраняется в файловом хранилище экземпляра (admin → Files → `mach.0/drivers.json`) для справки.

**Совет для автоматизаций:** реагируйте на значения, только если `info.lastAllValuesAt` актуально
(например, моложе 30 минут). Если блок теряет LTE, последние значения остаются в ioBroker.

## Как это работает

См. [docs/PROTOCOL.md](/#/docs/adapterref/iobroker.mach/docs/PROTOCOL.md).

## Вклад

Отчеты о других моделях Adria очень приветствуются, особенно о том, какие значения ваше устройство передает (`values.*`) и какие из них можно переключать.
Отзывы и вопросы: [тестовая ветка на форуме ioBroker](https://forum.iobroker.net/topic/85913/test-adapter-mach-v2.0.0)
или [задача на GitHub](https://github.com/VierlingMt/ioBroker.mach/issues).
Пожалуйста, **никогда** не публикуйте в задачах свой пароль, `machId`, `sharedSecret`, токены или
необработанные дампы трафика.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.0.1 (2026-11-24)

- No functional changes. Releases are now made with the release script
  (@alcalzone/release-script); integration test fixed for js-controller 8;
  README links to the test thread in the ioBroker forum.

### 2.0.0 (2026-11-20)

**Breaking changes – please read before updating from 1.x:**

- The old trees `named.*` (German IDs such as `named.Heizung_Aktiv`) and
  `frames.*` are no longer created; on start the adapter deletes them.
  States with custom settings (e.g. history) are kept and logged once.
  Every value is under `values.*` with the name from the app's value
  table, e.g. `named.Heizung_Schalter` → `values.AIR_HEATER_VALUE`,
  `named.Heizung_Sollwert` → `values.AIR_HEATER_TEMPERATURE`,
  `named.Innentemperatur` → `values.LIVING_MEASURED_TEMPERATURE`.
  Please update scripts, aliases and visualisations.
- The heating write path without value table (from 1.x) was removed;
  writing always uses the value table of the box.
- Settings got English names (`writeAccess`, `extraWritable`,
  `neverWritable`); values from the 2.0.0 betas are taken over.
- All log messages are in English.

Everything from the betas 2.0.0-beta.0 to beta.2 (writing every value the
box allows, write access levels, own allow and block lists, moving parts
only with own allow list, waiting for the box confirmation).

### 2.0.0-beta.2 (2026-11-14)

- Negative temperatures in `named.Innentemperatur` and
  `named.Aussentemperatur` are decoded with sign: -3 °C no longer shows
  as 253 °C. The `values.*` states were already correct.

### 2.0.0-beta.1 (2026-11-01)

- While a write is pending, a different value reported by the box (often
  the old value arriving right after the command) no longer resets the
  state. The adapter asks again after 3 s and only takes the box's value
  with a warning when the 20 s deadline passes.
- Note: some boxes report the external light brightness scaled
  (60 % of the value sent); the state then shows what the box reports.

### 2.0.0-beta.0 (2026-11-01)

**Breaking:** on/off values under `values.*` are now `boolean` (was text
`"on"`/`"off"`), other selections are `number` with `states` (was the text
of the selection). Adjust scripts that compare with `"on"` or with the text.
Existing objects are converted on the next start.

- Writing every value the box allows (see "Writing values"), generic from
  the value table: selections, numbers, texts, actions.
- Write access setting (off / operation / setup) plus own allow and block
  lists; values that could cut the connection are always blocked; moving
  parts, valves, locks and generator need an explicit own allow entry.
- Commands are queued, checked against range/step/selection and confirmed by
  asking the box for the value (GET_DEVICE_VALUE_FOR_VALUEID).
- Values from push messages go to `values.*` right away.

Older entries are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Martin Vierling <vierling.martin@gmail.com>

The adapter is free software under the [MIT License](https://github.com/VierlingMt/ioBroker.mach/blob/main/LICENSE): use it,
copy it, change it and share it, also commercially, as long as the license
text stays with it.

**What this license covers – and what not:**

- It covers only the code and documentation **written for this
  repository** (adapter, protocol description, logo).
- The author has **no rights** to the MACH app, the MACH box firmware, the
  MACH backend or any of their code, data or trademarks. These belong to
  Solvesall d.o.o. and Adria Mobil d.o.o. and are **not** licensed here.
- No code, files or data of the MACH app are included in this repository.
  The value table is downloaded at runtime from the MACH backend with the
  user's own account and is not part of this project.

See also [NOTICE](https://github.com/VierlingMt/ioBroker.mach/blob/main/NOTICE).