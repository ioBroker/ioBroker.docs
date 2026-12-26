---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.philips-air-cloud/docs/cloud.md
title: Подключение к облаку Philips
hash: bxOUYiM9ts91/wgoeO9MUBHI2oYLEjamvohEr4fGEsA=
---
# Подключение к Philips Cloud

Philips Cloud - это дополнительное подключение для устройств, уже сопряженных с приложением Philips Air+. Оно требует подключения к Интернету и сервисов производителя. HTTP и CoAP остаются локальными подключениями с их существующими настройками. Поддержка Cloud является экспериментальной. Сейчас она ориентирована на платформу DA/NCP, а не на все продукты Philips или все платформы учетных записей, описанные в инвентаризации протоколов.

## Вход и подключение устройств учетной записи

Войдите как пользователь ioBroker из группы `administrator` (включая встроенного пользователя `admin`). Для входа в Cloud требуются **js-controller >= 7.2.5** и **Admin >= 8.1.0**. Настройки проверяют контроллер на хосте адаптера и экземпляр Admin, который использовался для открытия настроек, и показывают их версии, если требуется обновление. Эти требования относятся только к входу в Cloud; обновления через локальные HTTP/CoAP остаются доступными.

1. Выберите **Philips Cloud**, введите двухбуквенный код страны учетной записи (по умолчанию поле пустое), сохраните настройки и запустите экземпляр. Код страны используется для маршрутизации Cloud, например `DE`, `AT`, `CH`, `GB` или `US`.
2. Откройте настройки от имени администратора, введите адрес электронной почты своей учетной записи Cloud и выберите **Send verification code**. Письмо будет отправлено через Philips/Home.ID.
3. Введите шестизначный код из этого письма и выберите **Confirm verification code**. Пароль учетной записи не требуется. Отклоненный код можно исправить. По истечении десяти минут или после перезапуска экземпляра запросите новый код.
4. После успешного входа контроллер перезапускает экземпляр, и настройки перезагружаются автоматически. Если перезапуск прервет ответ, дождитесь запуска экземпляра и обновите страницу браузера, прежде чем снова сохранять настройки.
5. Все устройства учетной записи обнаруживаются автоматически. Выбор устройств, локальный адрес устройства или ID устройства не требуются.

Сначала завершите все ожидающие регистрации учетной записи или согласия в приложении Philips. Учетные записи, которые могут войти только через социальную сеть, не поддерживаются. Запрос нового кода заменяет предыдущую попытку.

В настройках отображаются сохраненный статус входа и срок действия токена доступа. Токены продлеваются автоматически без перезапуска адаптера. Если продление отклонено, войдите снова. Обновите настройки, чтобы увидеть актуальный статус.

`info.cloudTokenExpiresAt` предоставляет срок действия токена доступа в виде метки времени Unix в миллисекундах для скриптов и визуализаций. Ноль означает, что при запуске нет сохраненного токена. Это не конец сеанса учетной записи: токен доступа продлевается автоматически при необходимости.

До истечения срока действия токена доступа сессии MQTT адаптер получает актуальные учетные данные и переподключает сессию устройства. Это вызывает кратковременное прерывание соединения без перезапуска адаптера. Плановые обновления записываются в журнал на уровне debug. Индикатор подключения меняется немедленно при отключении.

## Несколько устройств и локальные подключения

Один экземпляр Cloud при запуске обнаруживает все устройства в авторизованной учетной записи. Для каждого устройства создается отдельное дерево объектов `devices.<deviceId>` со своими каналами `control`, `status`, `device`, `filter`, `unknownStates` и `info`. Неподдерживаемые символы в идентификаторах устройств кодируются для безопасных и стабильных ID объектов. Команды всегда адресуются соответствующему устройству. `devices.<deviceId>.info.connection` показывает подключение этого устройства. Его парное состояние `info.unreachable` является обратным. Значение `info.connection` экземпляра равно true, пока подключено хотя бы одно устройство. Чтобы обнаружить сбой отдельного устройства, отслеживайте состояние подключения каждого устройства. Чтобы обнаружить новые сопряженные устройства, перезапустите экземпляр. Ранее созданные объекты сохраняются.

HTTP и CoAP подключают одно настроенное локальное устройство на экземпляр. Для каждого дополнительного локального устройства используйте отдельный экземпляр. Переключение протоколов сохраняет существующие объекты и пользовательские настройки.

## Доступные показания и элементы управления

Профили Cloud выбираются автоматически. Список доступных профилей и совместимость оборудования см. в [списке поддерживаемых устройств](/#/adapters/philips-air-cloud#philips-cloud-air-account).

Показания и элементы управления появляются по мере того, как устройство сообщает о своих возможностях. Доступные элементы управления зависят от модели и версии прошивки. Неизвестные свойства доступны только для чтения в `unknownStates`.

`control.power` включает и выключает устройство. `device.platform` определяет его платформу; `status.statusBits` предоставляет его числовое поле статуса для диагностики. `control.standbyMonitor` сохраняет существующий путь, но доступен только для чтения, пока запись на оборудование не будет проверена. Значение 0/1 в отчете не доказывает поддержку записи. Значения элементов управления обновляются по отчетам устройства. Отправленная команда сама по себе не подтверждает, что устройство ее применило.

## Подтверждение сопоставления

Сопоставления Cloud следуют за читающими и записывающими функциями для конкретных моделей из проверенного приложения HomeCare. Они не выводятся из одинаковых названий регистров в локальных профилях CoAP. `status.statusBits` - диагностическое поле, полученное из приложения; отдельные биты не декодируются. Код приложения устанавливает пары общего/оставшегося значения фильтра, но не их единицы измерения. Автоматические тесты используют синтетические отчеты и не подтверждают физический эффект команд. В частности, запись в `D03134` на реальном устройстве не проверена.

## Фильтры и обслуживание

Счетчики очистки и замены, а также проценты используют наблюдаемый порт фильтра. Сопоставления следуют за читающими функциями фильтров из проверенного приложения, а не за локальными профилями транспорта. Единицы счетчиков не установлены, поэтому в сопоставлении Cloud они не помечаются как часы. Нулевые общие значения, недоступные значения-заглушки и некорректные пары не дают процента.

Кнопки сброса появляются только после того, как обнаружена корректная соответствующая пара счетчиков фильтра. Записывайте неподтвержденное логическое значение `true` в `devices.<deviceId>.control.resetPreFilter` или `devices.<deviceId>.control.resetHepaFilter` только после выполнения соответствующего обслуживания. Адаптер считывает текущие счетчики перед сбросом и запрашивает их снова после него. Проверьте сообщаемые счетчики, чтобы подтвердить результат. Сброс изменяет счетчики технического обслуживания устройства; резервная копия конфигурации ioBroker не может его отменить.

## Проблемы с подключением

Неудачные подключения устройств и неудачное обнаружение устройств при запуске повторяются автоматически с возрастающими интервалами, но не более пяти минут. Каждое устройство записывает кратковременные сбои MQTT в журнал на уровне debug. Если устройство остается офлайн более 60 секунд, выводится предупреждение однократно, а после успешной подписки MQTT восстановление записывается в журнал на уровне info. Обнаружение устройств при запуске по-прежнему выводит предупреждения при первых пяти сбоях.

После подключения адаптер повторяет неудачные первоначальные чтения один раз через пять секунд и объединяет оставшиеся сбои в одно предупреждение для каждого устройства. Неверные учетные данные могут потребовать повторного входа в систему. Команда с неизвестным результатом автоматически не повторяется.

Если сохраненные учетные данные не удается загрузить, войдите в систему заново в настройках экземпляра. Храните резервные копии ioBroker, чтобы учетные данные и конфигурацию можно было восстановить вместе.

Подробности для разработчиков: [аутентификация и хранение токенов](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md#adapter-credential-persistence), [MQTT](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md) и [профили устройств](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md).