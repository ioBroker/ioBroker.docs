---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.hm-rega/README.md
title: Адаптер ioBroker HomeMatic ReGaHSS
hash: xyEavZNatnmzGMND26nTfPiWTY6usjsU4SNTsLjAP8U=
---
![Логотип](../../../en/adapterref/iobroker.hm-rega/admin/homematic.png)

![Количество установок](https://iobroker.live/badges/hm-rega-stable.svg)
![NPM-версия](https://img.shields.io/npm/v/iobroker.hm-rega.svg)
![Тестирование и выпуск](https://github.com/ioBroker/ioBroker.hm-rega/workflows/Test%20and%20Release/badge.svg)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/hm-rega/svg-badge.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.hm-rega.svg)

# Адаптер ioBroker HomeMatic ReGaHSS

Подключает логический уровень HomeMatic CCU ("ReGaHSS") к ioBroker.

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Homematic

> Homematic — это система «умного дома» от eQ-3. Она управляет множеством различных функций в доме или квартире, предлагая как простые, так и сложные сценарии использования.

> В число этих устройств входят приборы для управления освещением, рольставнями и отоплением, датчики опасности, датчики безопасности, а также приборы для измерения метеорологических данных. Радиосвязь упрощает модернизацию. В новых зданиях могут использоваться компоненты проводной шины.

[Источник](https://www.eq-3.de/produkte/homematic.html)

## Адаптер Homematic ReGaHSS

Этот адаптер подключается к логическому слою Homematic "ReGaHSS" ( **Residential** **Gateway** ). Он синхронизирует текстовые имена, системные переменные, комнаты, функции и программы между Homematic и ioBroker.

Если вы хотите подключить к ioBroker более одного CCU, установите и настройте отдельный экземпляр этого адаптера для каждого CCU.

Вместе с этим адаптером устанавливается также экземпляр адаптера "hm-rpc". Сначала настройте и активируйте этот экземпляр.

Один экземпляр этого адаптера может управлять до пяти различными экземплярами адаптера Homematic RPC. Каждой службе требуется свой собственный экземпляр RPC:

- RFD (радиослужба блока управления для стандартных компонентов)
- hs485d (проводной) (для проводных компонентов шины)
- CUxD (дополнительное программное обеспечение, обеспечивающее универсальный интерфейс)
- Homematic IP (компоненты с поддержкой IP)
- Виртуальные устройства

## Цель

Этот адаптер синхронизирует переменные HomeMatic CCU с ioBroker и позволяет запускать программы HomeMatic CCU из ioBroker.

Адаптер также можно использовать в качестве «помощника миграции»: вы можете скопировать названия устройств и каналов, комнаты, функции и избранное из CCU в ioBroker. Это работает только в одном направлении. Изменения в ioBroker будут перезаписаны при следующей синхронизации, поэтому отключите эти параметры после первой синхронизации.

## Требования

- Шлюз Homematic (CCU/CCU2/CCU3…) **или** радиомодуль с подходящим программным обеспечением (piVCCU, RaspberryMatic или аналогичный).
- По крайней мере, один экземпляр адаптера hm-rpc, который уже установлен и настроен.

## Установка

Установите один экземпляр адаптера в административном интерфейсе ioBroker. После завершения установки автоматически откроется окно конфигурации.

Перед настройкой данного адаптера создайте и настройте экземпляр адаптера hm-rpc, который был установлен вместе с этим адаптером. Если вам требуется больше сервисов, создайте также дополнительные экземпляры hm-rpc.

## Конфигурация

![Меню выбора](../../../en/adapterref/iobroker.hm-rega/media/settings-tabs.png)

_Меню выбора вверху_

В верхнем меню выбора есть три раздела:

### Область "Общие настройки"

![Общие настройки](../../../en/adapterref/iobroker.hm-rega/media/settings-general.png)

_Общие настройки_

Основные настройки выполняются в этой области.

Введите IP-адрес CCU. В списке поля предлагаются адреса CCU ваших экземпляров hm-rpc, поэтому сначала настройте hm-rpc. Также можно изменить интервал повторного подключения (по умолчанию: 30 секунд).

![Назначение экземпляров RPC](../../../en/adapterref/iobroker.hm-rega/media/settings-interfaces.png)

_Назначение экземпляров RPC_

После этого активируйте нужные сервисы и свяжите каждый сервис с соответствующим экземпляром hm-rpc. В списке отображаются только экземпляры hm-rpc с подходящим модулем (например, модуль "HomeMatic IP" для сервиса HomeMatic IP) и тем же адресом CCU. Если экземпляр hm-rega не запущен, экземпляр hm-rpc можно ввести вручную.

**Опрос**

Если включен режим опроса, адаптер считывает данные ReGaHSS из CCU через регулярные интервалы. Интервал задается в секундах в поле «интервал (с)». Не устанавливайте слишком маленький интервал, так как слишком большое количество запросов может привести к сбою CCU.

**Курок**

Чтобы уменьшить количество запросов от ioBroker к ReGaHSS, CCU может отправлять данные при изменении. Для этого используйте виртуальную кнопку CCU, которая переключается в программе CCU. По умолчанию это кнопка `BidCoS-RF.50.PRESS_SHORT` (виртуальный ключ 50 CCU, короткое нажатие), например, нажимаемая программой CCU при изменении системной переменной. hm-rpc регистрирует нажатие клавиши, и hm-rega сразу считывает системные переменные и программы.

Триггером может быть любое состояние ioBroker, которое вводится в виде полного идентификатора состояния или выбирается с помощью селектора объектов, например `hm-rpc.0.BidCoS-RF.50.PRESS_SHORT`, виртуальный ключ HmIP-RCV или `0_userdata.0.trigger`. Каждое изменение этого состояния (с подтверждением или без него) запускает чтение. Короткая форма без экземпляра (`BidCoS-RF.50.PRESS_SHORT` или `BidCoS-RF:50.PRESS_SHORT`) по-прежнему поддерживается: если она начинается с `BidCoS-RF`, она добавляется к экземпляру rfd, иначе - к проводному экземпляру, который должен быть включен.

### Область «Синхронизация»

![Синхронизация](../../../en/adapterref/iobroker.hm-rega/media/settings-sync.png)

_Синхронизация_

Здесь вы определяете, какая информация будет копироваться из CCU в ioBroker. Адаптер создает соответствующие объекты и состояния в ioBroker.

- **DutyCycle**: показывает загрузку канала (в %). Она считывается при запуске адаптера; чтобы обновлять ее регулярно, задайте рядом значение "interval (s)" (0 = без циклического обновления)
- **variables**: копирует системные переменные из CCU, с **Invisible variables** также скрытые (см. FAQ)
- **программы** : копирует названия программ из CCU
- **names** : копирует текстовые имена точек данных из CCU.
- **Избранное** : копирует избранные элементы и отображает их список.
- **комнаты** : копирует комнаты и выводит их список.
- **функции** : копирует функции и выводит их список.

### Раздел «Дополнительные настройки»

![Дополнительные настройки](../../../en/adapterref/iobroker.hm-rega/media/settings-additional.png)

_Дополнительные настройки_

Здесь вы решаете, нужно ли использовать https (зашифрованное соединение). Если https включен, необходимо ввести имя пользователя и соответствующий пароль. Порты API ReGaHSS ("Rega port") и веб-интерфейса отображаются только в _экспертном режиме_.

После завершения всех настроек закройте страницу конфигурации с помощью кнопки «Сохранить и закрыть», расположенной под настройками. Адаптер остановится, и экземпляр запустится заново с новыми значениями.

### Пример

![Экземпляр и сигнал](../../../en/adapterref/iobroker.hm-rega/media/44785b82964bcdc198565b1681787dc0.png)

_Экземпляр и сигнал_

Созданные экземпляры можно найти в разделе _«Экземпляры»_ в ioBroker. Слева индикатор показывает, активирован ли адаптер и подключен ли он к CCU.

Если навести указатель мыши на значок, отобразится подробная информация.

### Объекты адаптера

В разделе « _Объекты»_ отображаются все значения и информация, которые адаптер считывает из блока управления компьютером (CCU), в древовидной структуре.

Эти объекты зависят от вашей конкретной установки. Поэтому здесь описаны только общие объекты, одинаковые для всех пользователей.

![Структура папок](../../../en/adapterref/iobroker.hm-rega/media/c24d8382beda4c970093097959080524.png)

_Структура папок_

В первых папках (обычно с числовым идентификатором) находятся программы блока управления компьютером (CCU).

Папки CCU и info содержат основную информацию о шлюзе, включая коэффициент заполнения в процентах (если он активирован).

В конце приводится список переменных, созданных в CCU.

## Часто задаваемые вопросы

### Какие состояния ALARM создаются в объекте устройства?

Штаты, которые заканчиваются на `_ALARM` Эти сообщения создаются адаптером ReGa и представляют собой служебные сообщения. Сигнал тревоги имеет три различных состояния.

`_NO ALARM_` Это означает, что для данного состояния нет служебного сообщения. Когда появляется служебное сообщение, состояние меняется на `_ALARM_` Время срабатывания сигнализации на блоке управления сохраняется в метке времени «последнего изменения» состояния. `state.lc`).

Если изменить состояние в ioBroker, сигнал тревоги будет подтвержден в CCU, и сообщение об ошибке исчезнет. Состояние тревоги в ioBroker изменится на `_ACKNOWLEDGED_`. В отметке времени «последнее изменение» по-прежнему содержится время срабатывания будильника, а во отметке времени состояния — время подтверждения. `state.ts`).

### У меня есть HomeMatic CCU2/CCU3. Как я могу добавить его в настройки адаптера?

Введите IP-адрес вашего блока управления CCU в настройках адаптера, а затем

- активируйте "rfd" для обычных устройств HomeMatic.
- Активируйте "HomeMatic IP", если используете устройства HomeMatic IP.
- Активируйте функцию "Виртуальные устройства", если вы используете группы в HomeMatic (например, если вы объединяете несколько термостатов в одну группу).

### Я изменил настройки комнат или другие параметры в HomeMatic, но эти изменения не отображаются в ioBroker.

Перезапустите экземпляр hm-rega, например, с помощью кнопки перезапуска hm-rega.x в столбце «Действия» на вкладке «Экземпляры».

Подождите примерно 10-20 секунд, а затем проверьте вкладку «Перечисления» и объекты (`enum.xxx` – (необходимо включить экспертный режим). Если изменения по-прежнему не отображаются, перезапустите ioBroker. После этого изменения станут доступны в ioBroker.

### Как можно синхронизировать скрытые (невидимые) переменные, например, в HMIP-PSM?

Начиная с версии 2.4.0 появилась возможность синхронизации скрытых переменных. Откройте настройки hm-rega. На вкладке «Синхронизация» вы найдете соответствующую опцию. `Invisible variables` если вариант `variables` активирован.

### Я хочу запускать свои собственные скрипты на CCU из ioBroker. Это возможно?

Начиная с версии 2.3.0, вы можете запускать собственные скрипты на CCU с помощью команды. `sendTo`.

Например, вы можете прочитать время безотказной работы вашего CCU с помощью этого скрипта:

```javascript
const upTimeScript = `
    string stderr;
    string stdout;
    system.Exec("cat /proc/uptime | awk '// { printf $1/3600 }'", &stdout, &stderr);
    WriteLine(stdout);`;

sendTo('hm-rega.0', upTimeScript, res => {
    log(JSON.stringify(res), 'info');
});
```

### Веб-интерфейс моего блока управления использует другой порт, отличный от стандартных портов HTTP/HTTPS, и соединение не устанавливается. Как я могу настроить другой порт?

Это редкий случай, поэтому настройка отображается только в _экспертном режиме_ . Включите экспертный режим в административной панели, и вы найдете эту опцию. `Web interface port` на вкладке «Дополнительные настройки». Также вы можете изменить порт в командной строке:

```bash
iob set hm-rega.0 --webinterfacePort 8765
```

Чтобы снова использовать порты по умолчанию, введите `443` или `80` в соответствии с вашим протоколом или введите `0` для автоматического выбора.

### Мой API ReGa не использует порт 8181 (HTTPS: 48181). Могу ли я всё равно использовать адаптер?

Да. Включите _экспертный режим_ в административной панели, и вы сможете настроить параметры. `Rega port` на вкладке "Дополнительные настройки".

Вы также можете изменить порт в командной строке: `iob set hm-rega.<instance> --homematicPort <port>`

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 6.3.0 (2026-12-27)
* (@GermanBluefox) The polling trigger can now be any full state ID (#826)
* (@GermanBluefox) Replaced the outdated screenshots of the instance settings in the documentation (#768)
* (@GermanBluefox) Devices whose interface no longer exists on the CCU (e.g. leftovers of deleted CUxD devices) and their channels are skipped: they aborted the script, so no device names, rooms, functions or favorites were read at all (`Cannot parse answer for devices`) (#793, #414)

### 6.2.0 (2026-12-12)
* (@GermanBluefox) Admin >= 7.6.20 is required now
* (@GermanBluefox) Fixed `401 Unauthorized` with HTTPS and CCU authentication: since 6.0.0 the instance settings stored username and password unencrypted, but the adapter decrypted them. They are now encrypted by the admin and decrypted by js-controller (`encryptedNative`), credentials stored unencrypted are encrypted on the next start. If the CCU still answers with 401, enter username and password again (#813)
* (@GermanBluefox) The state values are read again when a datapoint of the CCU delivers an ENUM text like `STATE_NOT_AVAILABLE` (e.g. unused channels of the HmIP-FALMOT-C12): such an answer could not be parsed, so no values were read at all (#673)
* (@GermanBluefox) Names and texts of system variables that contain "nan" or "inf" (e.g. "Finanzen") are no longer corrupted
* (@GermanBluefox) Logic and string system variables get no `min`/`max` anymore, existing ones are cleaned up (#491)
* (@GermanBluefox) Added the Ukrainian translation of the instance settings and adjusted the layout of the settings for very small and very large screens

### 6.1.0 (2026-09-22)
* (iobroker-bot) Adapter requires node.js >= 22.19.0 now.
* (@GermanBluefox) Removed prepare script
* (@GermanBluefox) Merged the English documentation into README.md and removed the docs folder
* (@GermanBluefox) The values of the device datapoints read from the CCU are converted to the type of the hm-rpc state (e.g. `STATE_NOT_AVAILABLE` of an ENUM to its index), values that cannot be converted are not written anymore. This removes the warnings "has to be type number but received type string" (hm-rpc #803, #1342, #1358)
* (@GermanBluefox) If hm-rpc deletes a device (e.g. during a firmware update), the adapter recreates the `*_ALARM` objects of the service messages instead of writing states without objects until the next restart (hm-rpc #1200)
* (@GermanBluefox) Write-only datapoints of hm-rpc, like `SET_STATE` of CUxD devices, do not get a value from the CCU anymore (hm-rpc #803)

### 6.0.0 (2026-08-15)
* (bluefox) migrated the adapter to TypeScript
* (bluefox) migrated the configuration dialog to JSON config (requires admin 6.17.14 or newer)
* (bluefox) the ports of the ReGaHSS API and of the web interface can now be configured in the expert mode
* (bluefox) required js-controller 5.0.19

### 5.1.0 (2024-08-29)
* (@foxriver76) added notification if devices are low on battery

## License
The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>  
Copyright (c) 2014 hobbyquaker

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.