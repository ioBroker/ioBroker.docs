---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md
title: Общие профили устройств DA/NCP
hash: okyVkZqWlfyahbiapP26Nz6tMQjFoiYhUMrl6QLMjg0=
---
# Общие профили устройств DA/NCP

Статические данные из APK HomeCare в [инвентаре](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md#sources-and-evidence),
SHA-256 `1c79f75b7562eaa122abfadc44c41cad1462015ca21c3ec4f817e28e9105278c`.
Взаимодействие с учетной записью или устройством не выполнялось. Это расширяет
[анализ AC0651](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md) для общего облачного подключения, запрошенного
во время реализации. Это не список протестированных устройств.

## Маршрутизация по семействам

`classes2.dex`, `mj1.p(oj0)` направляют префиксы моделей в эти классы.
Все они наследуют `ri1 -> qi1 -> aj1`; Pico дополнительно наследует `hk1`.
Варианты режимов объявляются в `n1()` каждого конкретного класса.

| Маршрут приложения           | Сорт              | Режимы `Control.D0310C`                              |
| ---------------------------- | ----------------- | ---------------------------------------------------- |
| AC0650                       | `tj1` / Muji      | Gentle 1, Sleep 17, Turbo 18                         |
| AC0651                       | `uj1` / Muji plus | Auto 0, Gentle 1, Sleep 17, Turbo 18                 |
| Префикс AC17, включая AC1715 | `yj1` / Nala      | Auto 0, Speed 1 = 1, Speed 2 = 2, Sleep 17, Turbo 18 |
| AC0710, AC0720, AC0721       | `zj1` / Pico      | Gentle **19**, Sleep 17, Turbo 18                    |

`gw1.i()` передает семантический ключ `gentle` со значением 1; `gw1.j()` передает
тот же ключ со значением 19. Представление Auto/AutoPlus здесь не меняет
числовое значение Auto. Эти различия относятся к данным сопоставления, а не к
ветвям транспорта. Неизвестные CTN сохраняют таблицу по умолчанию, а элементы управления
ограничиваются по сообщаемым свойствам. Это запрошенная политика резервного варианта, а не доказательство того,
что все неизвестные CTN используют эти режимы: оставшийся маршрут приложения выбирает
`ik1 -> aj1`, что не подтверждает наличие этих элементов управления очистителем.

## Общие операции

`ri1.Y(gw1)` записывает режим `D0310C`; `ri1.a(gw1)` записывает скорость вентилятора `D0310D`,
оба через `aj1.u3(HashMap)` и порт WRITE `Control`. Питание использует
теневое состояние `powerOn` отдельно. `uj1.N0()` AC0651 перечисляет вентилятор 1, 2, 3 и 18;
`yj1.N0()` Nala перечисляет 1, 2, 3, 4 и 18. Адаптер сообщает скорость вентилятора
отдельно, не выводя универсальный список команд вентилятора.

Во всех четырех списках фильтров используются ключи сброса `D0520D` и `D0540E`.
Общие читатели `ri1.U3/T3` обрабатывают пары остаток/общее `D0520D/D05207`
и `D0540E/D05408` из `filtRd`. Сброс копирует текущее действительное значение total
в соответствующий регистр остатка через `filtWr`. Эти методы не устанавливают
постоянное целевое значение и единицу счетчика.

## Условный монитор режима ожидания

Общий `qi1.H1()` читает `D03134`; `qi1.J1(boolean)` записывает целое 1/0
через `aj1.u3`. Адаптер предоставляет действительные сообщаемые значения 0/1 только для чтения по существующему
пути `control.standbyMonitor`. Запись остается отключенной до аппаратной проверки.
Наследуемые значения по умолчанию геттеров и сообщаемые значения не подтверждают поддержку записи.

`AirSettingsActivity.onCheckedChanged` связывает `philipsSetting_monitoring_id`
с `J1`, отдельно от `philipsSetting_standby_display_id -> V` (`D03133`).
`m2` инициализирует мониторинг через `H1` только тогда, когда presenter `m7.A()` равен
true; проверенный метод всегда возвращает false. Переопределение presenter, которое включало бы мониторинг, не обнаружено. Фактическая поддержка в прошивке и интерфейсе AC0651 остается неподтвержденной.

## Граница обнаружения возможностей

SDK предоставляет `GET device/{id}/capabilities?proposition={ctn}&version={firmware}`.
`iot.l$b` декодирует результат как строку. Завершенное сканирование всех трех DEX
не выявило ни одного прямого вызова `getDeviceCapabilities`. Вызовы через рефлексию и динамические вызовы
находятся вне этого результата. Автоматически используемая схема свойств, метки или
диапазоны команд не установлены, поэтому эта конечная точка пока не может заменить
таблицы сопоставления.

Артефакты воспроизведения остаются закрытыми в `tmp/apk-cloud-profiles/`:
`profiles.py/profiles.txt`, `extra.py/extra.txt`, `capabilities.txt`, `standby.txt`.
Опубликованная документация не требует этих рабочих файлов.