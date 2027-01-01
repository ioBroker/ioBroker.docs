---
chapters: {"pages":{"en/adapterref/iobroker.easee/README.md":{"title":{"en":"ioBroker.easee"},"content":"en/adapterref/iobroker.easee/README.md"},"en/adapterref/iobroker.easee/docs/bluetooth.md":{"title":{"en":"Bluetooth connection"},"content":"en/adapterref/iobroker.easee/docs/bluetooth.md"},"en/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md":{"title":{"en":"Easee Bluetooth troubleshooting"},"content":"en/adapterref/iobroker.easee/skills/easee-bluetooth-troubleshooting/SKILL.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.easee/README.md
title: ioBroker.easee
hash: H0wZG/7gTfuDeHYj884/MDTqLcYxj108urzEm5WsqPI=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.easee.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.easee.svg)
![Количество установок](https://iobroker.live/badges/easee-stable.svg)
![Количество установок (последнее)](https://iobroker.live/badges/easee-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/easee-stable.svg)
![NPM](https://nodei.co/npm/iobroker.easee.png?downloads=true)

<img src="admin/Readme.png" alt="Logo" width="538">

# ioBroker.easee

> \[!ВАЖНО] Этот адаптер нельзя установить из GitHub

## Адаптер easee для ioBroker

Адаптер для подключения [настенных коробок Easee](https://easee.com/) .

## Требования

- Node.js 22.19.0 или более поздняя версия
- ioBroker js-controller 7.2.5 или новее
- ioBroker Admin 8.3.15 или новее

## Помощь

### Режим подключения

Облачный режим используется по умолчанию. Выберите **Easee Cloud** или **Bluetooth (локально)** в настройках адаптера. Облачный режим использует вашу учетную запись Easee. В разделе «Настройки подключения» адаптера нажмите **+** рядом с полем «Учетные данные Easee Cloud», чтобы сразу добавить учетные данные типа **Custom login/password**. Их также можно добавить в разделе **Admin Settings → Credentials** (Настройки администратора → Учетные данные). Выберите их, сохраните настройки и перезапустите адаптер. Существующие учетные данные Easee Cloud автоматически не переносятся: введите их заново в центральных настройках учетных данных. Старые значения в конфигурации адаптера сохраняются до первого успешного входа в облако, после чего очищаются. В режиме Bluetooth адаптер подключается напрямую к зарядным устройствам, настроенным в Device Manager на вкладке «Подключение». Используйте его, чтобы добавлять, редактировать и удалять локальные зарядные устройства. Режим Bluetooth не выполняет вход в облако и не переключается на облако автоматически. Введите серийный номер и PIN-код Bluetooth каждого зарядного устройства (не пароль от учетной записи Easee), затем сохраните настройки и перезапустите адаптер. Необязательное имя служит только меткой в ioBroker. PIN-код хранится в конфигурации адаптера в зашифрованном виде. На вкладке «Подключение» для каждого режима подключения сохраняется отдельный интервал опроса (от 10 до 86 400 секунд; по умолчанию: 30 секунд). Bluetooth не наследует интервал облачного режима: в существующих установках Bluetooth используется 30 секунд, пока не будет сохранен интервал для Bluetooth.

На устройстве, где запущен ioBroker, должен быть включен Bluetooth, а ioBroker должен иметь право использовать свой Bluetooth-адаптер. Вкладка **Advanced Bluetooth functions** показывает состояние Bluetooth и предлагает необязательный поиск зарядных устройств Easee поблизости. Результат поиска подтверждает, что устройство обнаружено, но не гарантирует подключение и не настраивает зарядное устройство. Укажите его серийный номер и PIN-код Bluetooth в Device Manager. Если подключение не удается, проверьте расстояние и доступность зарядного устройства, а также закройте другие Bluetooth-клиенты. Режим Bluetooth не предоставляет информацию, доступную только в облаке, например цены для объекта, историю сессий или сведения о токенах авторизации. Отображаются только те датапоинты, которые поддерживаются выбранным режимом подключения. Датапоинты, созданные адаптером и не поддерживаемые режимом, удаляются после переключения режимов. Информацию о настройке, совместимости и устранении неполадок см. в [руководстве по Bluetooth](/#/docs/adapterref/iobroker.easee/docs/bluetooth.md).

Если другие адаптеры на том же хосте также используют Bluetooth, адаптер может использовать контроллер совместно через адаптер [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway), а не открывать его самостоятельно. Для этого выберите **Via ble-gateway adapter** в качестве способа подключения Bluetooth на вкладке **Advanced Bluetooth functions** и укажите экземпляр шлюза. **Automatic** отдает предпочтение включенному шлюзу с локальным контроллером Bluetooth на том же хосте и ожидает, если он временно недоступен; в противном случае используется обычная привязка к платформе. Если подходящих шлюзов несколько, выберите предпочтительный экземпляр, оставив значение Automatic. Для надежного полного обнаружения GATT используйте ble-gateway версии 0.5.1 или новее. Постоянное сохранение привязки (bonding) в BlueZ требует ble-gateway версии 0.6.0 или новее с включенной в настройках шлюза опцией **Enable persistent BLE bonding** (`enableBonding`) (по умолчанию выключена). Если привязка на шлюзе занята или не поддерживается, это не мешает обычной попытке GATT-подключения. Что это означает для зарядных станций Easee, см. в разделе [Bluetooth through ble-gateway](/#/docs/adapterref/iobroker.easee/docs/bluetooth.md#bluetooth-through-ble-gateway).

### Состояние зарядного устройства и элементы управления

`<chargerId>.status.chargerOpMode` показывает текущее состояние зарядки. В объектном браузере Admin зарядные устройства помечаются как онлайн или офлайн с помощью `<chargerId>.status.isOnline` в облачном режиме или `<chargerId>.info.bluetoothConnection` в режиме Bluetooth. Экземпляр Bluetooth сообщает о подключении (`info.connection`) только тогда, когда настроено хотя бы одно зарядное устройство и все настроенные зарядные устройства подключены. Облачный режим также предоставляет `<chargerId>.status.unreach` как обратное значение `isOnline` (`true`, когда зарядное устройство офлайн или недоступно).

| Значение | Состояние                    |
| -------: | ---------------------------- |
|        0 | Офлайн                       |
|        1 | Отключено                    |
|        2 | Ожидание начала              |
|        3 | Зарядка                      |
|        4 | Приостановлено или завершено |
|        5 | Ошибка                       |
|        6 | Готов к зарядке              |
|        7 | Ожидание аутентификации      |
|        8 | Завершение аутентификации    |

В облачном режиме Easee может выдавать токен авторизации после сеанса зарядки. `status.authToken` Когда токен совпадает с ключом в вашей учетной записи Easee, `status.authTokenName` Отображает имя владельца ключа; в противном случае отображается другое имя. `unknown` Оба состояния остаются пустыми до тех пор, пока не появится доступный токен.

В облачном режиме запишите новое имя в `<chargerId>.name` Чтобы переименовать зарядное устройство, необходимо иметь разрешение на изменение названий зарядных устройств на сайте в вашей учетной записи Easee.

`config.dynamicCircuitCurrentP1` –`P3` Установите текущий лимит для каждой фазы. В облачном режиме обновите значения всех фаз одновременно. В режиме Bluetooth перед применением изменения считываются значения других фаз, и оно отклоняется, если они недоступны.

Опрос облачных сессий по умолчанию выполняется автоматически. В административной панели можно установить отдельный интервал для каждого зарядного устройства; для предотвращения чрезмерного количества запросов настраиваются очень короткие интервалы.

### Сообщения для скриптов и агентов искусственного интеллекта.

`sendTo("easee.0", "help", {})` отвечает на описание адаптера для ИИ-агентов (например, pi-agent) и авторов скриптов: `{ help, commands }`, где `commands` перечисляет каждое сообщение с `write: true`, если оно что-то меняет.

## Кредиты

Создание этого адаптера было бы невозможно без замечательной работы @Newan ( <https://github.com/Newan> ), который разрабатывал предыдущие версии этого адаптера.

## Пожертвование

[![](https://www.paypalobjects.com/de_DE/DE/i/btn/btn_donateCC_LG.gif)](https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick\&hosted_button_id=L55UBQJKJEUJL)

## Changelog
<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (@Voodoo2man) Avoided failed Bluetooth handshakes by retrying gateway links with an insufficient negotiated MTU.
- (@GermanBluefox) Added "Via ble-gateway adapter" as a Bluetooth connection method: the adapter shares the Bluetooth controller through a ble-gateway instance and then loads neither Noble nor dbus-next. Automatic now prefers an enabled local gateway.
- (@Voodoo2man) Improved gateway connection stability, service discovery validation, notification setup, handshake timing and reconnection after gateway restarts.
- (@Voodoo2man) Added automatic and guided Bluetooth bonding with BlueZ D-Bus and compatible BLE gateways, including administrator-group access and clearer connection diagnostics.
- (@Voodoo2man) Requires js-controller 7.2.5 or newer for authenticated administrator access.

### 4.2.1 (2026-12-12)
- (@Voodoo2man) Added a Cloud-only indicator for chargers that are offline or unreachable.
- (@Voodoo2man) Added a separate poll interval for Bluetooth mode and report the instance as connected only when all configured chargers are connected.

### 4.2.0 (2026-11-29)
- (@Voodoo2man) Updated the ioBroker testing dependency to 6.3.4.
- (@Voodoo2man) Added automatic Linux BlueZ pairing for configured chargers, including after a configuration restore, and removed their bonds when deleted.

### 4.1.2 (2026-11-28)
- (@Voodoo2man) Migrated Easee Cloud login settings to central Credentials; existing users must re-enter them once.
- (@Voodoo2man) Raised the minimum supported Admin version to 8.3.15.

### 4.1.1 (2026-11-22)
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 4.1.0 (2026-11-19)
- (@Voodoo2man) Added online/offline indicators for chargers in the Admin object browser.
- (@Voodoo2man) Improved cleanup of Bluetooth connections that complete while the adapter shuts down.

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2025 Newan <info@newan.de>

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