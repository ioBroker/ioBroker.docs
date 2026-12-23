---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.pfsense/README.md
title: ioBroker.pfsense
hash: ir5T+mbysPtlmgrRaBSQ083DQiZmnflzwmVI9k9ejng=
---
![Логотип](../../../en/adapterref/iobroker.pfsense/admin/pfsense.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.pfsense.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.pfsense.svg)
![Количество установок](https://iobroker.live/badges/pfsense-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/pfsense-stable.svg)
![NPM](https://nodei.co/npm/iobroker.pfsense.png?downloads=true)
![Тестирование и выпуск](https://github.com/AlanSRU/ioBroker.pfsense/workflows/Test%20and%20Release/badge.svg)

# ioBroker.pfsense

## Адаптер pfSense для ioBroker

Контролирует и управляет межсетевым экраном [pfSense®](https://www.pfsense.org/) (Community Edition или pfSense Plus) через сторонний [пакет REST API для pfSense](https://pfrest.org/). Один экземпляр адаптера работает с одним межсетевым экраном; добавляйте по экземпляру на каждый межсетевой экран, включая каждый узел пары HA.

Что вы получаете:

- **Система**: версия, загрузка процессора, нагрузка, память, swap, использование диска и mbuf, температура, время работы, версия пакета REST API и флаг наличия обновления
- **Интерфейсы**: состояние канала, адреса, MAC, параметры среды, счётчики байтов, пакетов и ошибок, а также текущие скорости приёма и передачи в бит/с
- **Шлюзы**: состояние онлайн, задержка, стандартное отклонение, потеря пакетов
- **Службы**: состояние запуска и включения каждой службы, при желании с кнопками запуска, остановки и перезапуска
- **Сеть и присутствие**: аренды DHCP и таблица ARP, объединённые в список хостов; устройства присутствия с флагом `present`, защищённым от дребезга, временем последней активности и кнопкой Wake-on-LAN
- **VPN**: серверы OpenVPN (подключённые клиенты) и клиенты, туннели и пиры WireGuard (флаг подключения по рукопожатию), туннели IPsec (установлен или разорван)
- **CARP**: переключатели включения и режима обслуживания, состояние master/backup для каждого виртуального IP-адреса CARP
- **Межсетевой экран**: правила, алиасы и флаг несохранённых изменений, при желании с переключателями и кнопкой применения
- **Управление**: при желании кнопки перезагрузки и выключения
- **Скрипты**: `sendTo` команд для Wake-on-LAN, служб, правил, алиасов и списка хостов

pfSense является зарегистрированным товарным знаком Electric Sheep Fencing LLC / Rubicon Communications LLC (Netgate). Этот адаптер - сторонний проект сообщества и не связан с Netgate и авторами пакета REST API и не одобрен ими.

## Требования

- pfSense CE 2.8.1 или новее, либо pfSense Plus 25.11 или новее
- Пакет [pfSense REST API](https://pfrest.org/) версии v2.x установлен на межсетевом экране. Его нет в менеджере пакетов pfSense, поэтому установите его по [руководству по установке](https://pfrest.org/INSTALL_AND_CONFIG/) пакета. Адаптер разработан для работы с пакетом версии v2.10.
- Node.js 22 или новее, js-controller 6.0.11 или новее, admin 7.8.23 или новее

## Настройка межсетевого экрана

1. Установите пакет REST API (см. выше) и откройте **System > REST API** на межсетевом экране.
2. В разделе **Settings** убедитесь, что включена аутентификация **Key** (или **Basic**, если хотите использовать имя пользователя и пароль), и что интерфейс, через который подключается ioBroker, разрешён.
3. Создайте отдельного пользователя для ioBroker в разделе **System > User Manager**. Для использования только на чтение достаточно привилегий `api-v2-…-get` нужных вам конечных точек (`api-v2-status-system-get` требуется всегда: адаптер использует её для проверки подключения); для функций управления добавьте соответствующие привилегии `…-post`/`…-patch` (или просто `page-all` на тестовой системе). Отсутствие привилегий не ломает адаптер: он один раз записывает в журнал, какая конечная точка была отклонена, и продолжает работу остальных.
4. В разделе **System > REST API > Keys** создайте ключ API для этого пользователя и скопируйте его.

## Настройка адаптера

### Связь

| Параметр                       | Значение                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Адрес межсетевого экрана       | IP-адрес или имя хоста веб-интерфейса pfSense                                                                                                                                                                                                                                                                                                                           |
| Протокол / Порт                | Обычно HTTPS на порту 443. Обычный HTTP передаёт ключ API без шифрования; избегайте его.                                                                                                                                                                                                                                                                                |
| Проверка сертификата           | **Trust only this certificate fingerprint** (по умолчанию) работает с самоподписанным сертификатом pfSense и при этом обнаруживает подмену сервера. **Verify with trusted CAs** требует сертификат от публичного или локально доверенного центра сертификации, имя которого совпадает с адресом. **Do not verify** небезопасно и предназначено только для тестирования. |
| Отпечаток сертификата          | SHA-256 отпечаток сертификата межсетевого экрана. Кнопка **Read certificate fingerprint** заполняет его автоматически; перед сохранением сравните его с данными в разделе **System > Certificates** на межсетевом экране. Когда сертификат межсетевого экрана обновляется, считайте его заново.                                                                         |
| Аутентификация                 | Ключ API (рекомендуется) или имя пользователя и пароль                                                                                                                                                                                                                                                                                                                  |
| Истекло время ожидания запроса | Лимит времени для одного вызова API (2–60 с)                                                                                                                                                                                                                                                                                                                            |

**Test connection** проверяет значения формы до сохранения.

### Данные

Адаптер опрашивает данные в четырёх группах, каждая со своим интервалом:

| Группа                        | По умолчанию | Диапазон   |
| ----------------------------- | ------------ | ---------- |
| Интерфейсы и шлюзы            | 10 с         | 5–3600 с   |
| Система, службы, VPN, CARP    | 30 с         | 10–3600 с  |
| Аренды DHCP, ARP, присутствие | 60 с         | 15–3600 с  |
| Версии, правила, алиасы       | 300 с        | 60–86400 с |

Все вызовы API выполняются последовательно, и каждая группа ждёт завершения своего предыдущего запуска, поэтому медленный межсетевой экран никогда не перегружается. Команды выполняются раньше ожидающих опросов, и в очереди может ожидать не более 20 команд. Каждую функцию можно отключить. Правила и алиасы межсетевого экрана по умолчанию отключены; с помощью поля **Only rules whose description contains** можно ограничить правила теми, которые вы отметили, например, словом `[iob]` в их описании.

### Сеть и присутствие

- **Read DHCP leases and ARP table** заполняет канал `network` количеством записей и списком хостов в формате JSON. Поддерживаются оба бэкенда DHCP в pfSense (ISC и Kea). Для каждого включённого сервера DHCP IPv4 также сообщаются размер пула, количество активных аренд в нём и загрузка в процентах (`network.dhcp.<interface>`); основной диапазон и все дополнительные пулы учитываются вместе, а статические привязки и истёкшие аренды - нет. Для этого требуется привилегия `api-v2-services-dhcp_servers-get`.
- **Presence devices**: одна строка на каждое устройство, которое вы хотите отслеживать, с именем, MAC-адресом и при желании интерфейсом pfSense (`lan`, `opt1`, …) для Wake-on-LAN. Снятие отметки **Active** приостанавливает устройство, но сохраняет его объекты (и их настройки истории); удаление строки удаляет и их.
- **Create a device for every host seen** добавляет устройство для каждого MAC-адреса, известного межсетевому экрану. Имена, которые вы дали этим устройствам в представлении объектов, сохраняются.
- **Keep present after last sighting** предотвращает ложные события «отсутствует», когда телефон на мгновение засыпает.
- **Проверять устройства перед тем, как отмечать их как отсутствующие** (включено по умолчанию): когда устройство из списка присутствия перестает быть видимым, межсетевой экран в течение льготного периода пингует его последний адрес один раз за каждый опрос сети. Устройство, которое все еще на месте, отвечает (как минимум на ARP-запрос межсетевого экрана, даже если игнорирует пинг) и остается присутствующим. Пинг до устройства, которое ушло, занимает около 11 секунд, поэтому за один опрос проверяется не более трех устройств; если ожидают больше, устройства проверяются по очереди. Требуется привилегия `api-v2-diagnostics-ping-post`, а льготный период должен быть длиннее интервала опроса сети.

Объекты тех элементов, которые исчезают из межсетевого экрана (удаленный шлюз, пир, пул DHCP или строка присутствия), удаляются, за исключением случаев, когда для одного из них настроены история или другая пользовательская настройка: такие объекты сохраняются, и журнал сообщает об этом один раз при каждом запуске. Удаляйте их в представлении объектов, когда они вам больше не нужны.

`leaseEnds` предполагает, что pfSense по умолчанию показывает время аренды в UTC; если в настройках DHCP-сервера установлен флажок "Change DHCP display lease time from UTC to local time", значение будет смещено на разницу между временем межсетевого экрана и UTC.

Устройство считается видимым, если для него есть ARP-запись на межсетевом экране или если его DHCP-аренда отмечена как активная. Записи ARP в FreeBSD хранятся до 20 минут, поэтому уход устройства может быть отмечен с задержкой до этого времени. Вернувшееся устройство считается видимым, как только начинает передавать трафик через межсетевой экран (телефоны и ноутбуки делают это сразу; неактивный сервер может этого не делать).

### Контроль

- **Разрешить запуск, остановку и перезапуск служб** создает кнопки управления службами (по умолчанию выключено для новых экземпляров).
- **Разрешить включение и выключение правил межсетевого экрана** активирует переключатели правил и кнопку ручного применения, когда включена опция **Firewall rules**. По умолчанию выключено. Существующие экземпляры, которые управляют правилами, должны включить эту настройку после обновления.
- **Разрешить добавление и удаление записей алиасов** активирует команды скрипта для алиасов, когда включена опция **Firewall aliases**. По умолчанию выключено, а объекты алиасов доступны только для чтения.
- **Разрешить перезагрузку и выключение межсетевого экрана** создает `control.reboot` и `control.halt` (по умолчанию выключено). Любой, кто может записывать состояния в ioBroker, может тогда отключить вашу сеть.

## Безопасность

- **Закрепление сертификата (certificate pinning).** В режиме по умолчанию адаптер завершает рукопожатие TLS без проверки CA (сертификат pfSense самоподписанный), затем сравнивает SHA-256 отпечаток сертификата с сохраненным вами. Только при точном совпадении сокет передается HTTP-уровню, поэтому ключ API или пароль никогда не отправляются серверу, не прошедшему проверку. "Read certificate fingerprint" открывает соединение, которое только читает сертификат и ничего не отправляет.
- **Учетные данные** (ключ API, имя пользователя, пароль) хранятся в зашифрованном виде и скрыты от других адаптеров. Они никогда не записываются в журнал.
- **Минимальные привилегии.** Давайте пользователю API только те привилегии, которые нужны для используемых вами функций. Функции управления (службы, правила, алиасы, CARP, перезагрузка) требуют привилегий записи; без них эти команды завершаются с ошибкой, а все остальное продолжает работать.

## Объекты

| Объект                                      | Содержание                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                           | Межсетевой экран доступен и API отвечает. Становится false после двух неудачных вызовов подряд.                                                                                                                                                                                                                                                 |
| `system.*`                                  | `version`, `hostname`, `apiVersion`, `apiUpdateAvailable`, `cpuUsage`, `load1/5/15`, `memoryUsage`, `swapUsage`, `diskUsage`, `mbufUsage`, `temperature` (только если в устройстве есть датчик), `uptime` (с), …                                                                                                                                |
| `interfaces.<id>.*`                         | `up`, `status`, `ipv4`, `ipv6`, `mac`, `media`, `rxBytes`, `txBytes`, `rxRate`, `txRate` (бит/с), ошибки, …                                                                                                                                                                                                                                     |
| `gateways.<name>.*`                         | `online`, `unreachable`, `status`, `latency` (мс), `latencyStdDev`, `packetLoss` (%), `monitorIp`                                                                                                                                                                                                                                               |
| `services.<name>.*`                         | `running`, `enabled`, `description`, кнопки `start`, `stop`, `restart`. Службы, которые запущены более одного раза (например, два сервера OpenVPN), получают описание в своем идентификаторе. REST API не может запускать, останавливать или перезапускать такие службы (его модель служб требует уникальных имен), поэтому для них нет кнопок. |
| `network.*`                                 | `leaseCount`, `arpCount`, `onlineCount`, `hosts` (JSON)                                                                                                                                                                                                                                                                                         |
| `network.dhcp.<interface>.*`                | `size`, `used`, `free`, `utilization` (%) пулов DHCP                                                                                                                                                                                                                                                                                            |
| `devices.<mac>.*`                           | `present`, `unreachable`, `lastSeen`, `ip`, `hostname`, `mac`, `interface`, `leaseEnds`, кнопка `wake`                                                                                                                                                                                                                                          |
| `vpn.openvpn.servers.server<id>.*`          | `clientCount`, `clients` (JSON), `port`, `mode`                                                                                                                                                                                                                                                                                                 |
| `vpn.openvpn.clients.client<id>.*`          | `connected`, `unreachable`, `state`, `virtualAddress`, `remoteHost`                                                                                                                                                                                                                                                                             |
| `vpn.wireguard.<tunnel>.*`                  | `up`, `peerCount`, `connectedPeers`, счетчики байтов, а также `peers.<key>.connected` / `unreachable` / `latestHandshake` / `endpoint`                                                                                                                                                                                                          |
| `vpn.ipsec.con<id>.*`                       | `connected`, `unreachable`, `state`, `establishedFor` (с), `remoteGateway`                                                                                                                                                                                                                                                                      |
| `carp.*`                                    | переключает `enabled` и `maintenanceMode`; `vips.<if>_vhid<n>.master` / `status` (только на брандмауэрах с CARP)                                                                                                                                                                                                                                |
| `firewall.rules.<tracker>.*`                | `enabled` (переключатель, если разрешено переключение правил), `description`, `interface`, `action`. Tracker - это стабильный идентификатор правила в pfSense.                                                                                                                                                                                  |
| `firewall.aliases.<name>.*`                 | `entries` (JSON), `entryCount`, `type`                                                                                                                                                                                                                                                                                                          |
| `firewall.pendingChanges`, `firewall.apply` | Неприменённые изменения брандмауэра и кнопка для их применения, когда разрешено переключение правил                                                                                                                                                                                                                                             |
| `control.reboot`, `control.halt`            | Только если разрешено в настройках                                                                                                                                                                                                                                                                                                              |

Значения, которые брандмауэр не сообщает, не заполняются заглушками, а просто пропускаются. Интерфейсы, шлюзы, службы, туннели, правила и псевдонимы, удалённые на брандмауэре, при следующем опросе удаляются из ioBroker, если только для них не заданы настройки истории (см. выше).

## Команды скрипта

Все команды отвечают `{ result }` или `{ error }`.

```js
// Wake a host (the interface is optional when the MAC is in a lease, the ARP table or the presence list)
sendTo('pfsense.0', 'wakeOnLan', { mac: 'aa:bb:cc:dd:ee:ff', interface: 'lan' }, res => log(JSON.stringify(res)));

// Restart a service; `service` is the key used under services.*
sendTo('pfsense.0', 'serviceAction', { service: 'unbound', action: 'restart' }, res => log(JSON.stringify(res)));

// Switch a firewall rule by tracker id and apply
sendTo('pfsense.0', 'setRuleEnabled', { tracker: 1700000123, enabled: false }, res => log(JSON.stringify(res)));

// Add an address to, or remove it from, an alias (and apply)
sendTo('pfsense.0', 'aliasAddEntry', { alias: 'blocked_hosts', entry: '10.0.0.50', detail: 'Tablet' }, res => log(JSON.stringify(res)));
sendTo('pfsense.0', 'aliasRemoveEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));

// Apply pending firewall changes
sendTo('pfsense.0', 'applyFirewall', {}, res => log(JSON.stringify(res)));

// Current host list (MAC, IP, host name, interface, online)
sendTo('pfsense.0', 'getHosts', {}, res => log(JSON.stringify(res.result)));
```

`setRuleEnabled` и `applyFirewall` требуют **Firewall rules** и **Allow switching firewall rules on and off**.
`setRuleEnabled` действует только на правила, соответствующие полю "Only rules whose description contains".
Команды для псевдонимов требуют **Firewall aliases** и **Allow adding and removing alias entries**.
`serviceAction` требует **Allow starting, stopping and restarting services**.

## Известные ограничения

- **Применение изменений применяет все ожидающие изменения.** Переключение правила, изменение записи псевдонима и `firewall.apply` /
  `applyFirewall` вызывают конечную точку применения pfSense, которая также применяет любые другие изменения, ожидающие в веб-интерфейсе pfSense (баннер "Apply Changes"). Примените или отмените свои правки в веб-интерфейсе pfSense до использования этих функций из ioBroker.

- **Службы OpenVPN нельзя запустить, остановить или перезапустить**, если существует более одного экземпляра OpenVPN. Пакет REST API отклоняет такие запросы, потому что несколько служб имеют одно и то же имя `openvpn`
  ([pfSense-pkg-RESTAPI#953](https://github.com/pfrest/pfSense-pkg-RESTAPI/issues/953)). Адаптер показывает их статус, но не создаёт для них кнопок. На состояние туннелей в `vpn.openvpn.*` это не влияет.

- **WireGuard не имеет состояния соединения.** Пир считается подключённым, если его последнее рукопожатие произошло менее 3 минут назад, поэтому потеря пира сообщается с задержкой до 3 минут.

- **Присутствие определяется по тому, что видит брандмауэр.** Уход устройства фиксируется после истечения записи ARP на брандмауэре (до 20 минут, обычно около 12) плюс льготный период. Вернувшееся устройство обнаруживается, как только начинает передавать трафик.

- **Время окончания аренды** считается исходя из того, что pfSense показывает время аренды DHCP в UTC (по умолчанию).

- **Один брандмауэр на экземпляр.** Для пары HA добавьте по одному экземпляру на каждый узел; каждый сообщает собственное состояние CARP.

- Адаптер читает только то, что предоставляет пакет REST API. Конечные точки, которые брандмауэр не поддерживает (более старый пакет, отсутствующий необязательный пакет, например WireGuard, или отсутствующее право доступа), пропускаются, и об этом однократно записывается в журнал.

## Поиск неисправностей

| Сообщение в логе                                                              | Причина                                                                                                                                                 |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `No REST API answer … Is the pfSense REST API package installed and enabled?` | Пакет отсутствует или адрес указывает на что-то, отличное от веб-интерфейса pfSense.                                                                    |
| `Authentication failed`                                                       | Неверный ключ или пароль либо метод аутентификации отключён в System > REST API > Settings.                                                             |
| `Certificate fingerprint mismatch`                                            | Сертификат брандмауэра изменился (был продлён или заменён) или по этому адресу отвечает другое устройство. Прочитайте отпечаток заново и проверьте его. |
| `TLS check failed`                                                            | Выбрано "Verify with trusted CAs", но сертификат самоподписанный или выдан для другого имени.                                                           |
| `The API user may not read …`                                                 | У пользователя API нет права доступа к этой конечной точке. Остальное продолжает работать.                                                              |
| `… is not available … package is not installed`                               | Для функции требуется пакет pfSense, который не установлен, например WireGuard.                                                                         |

Повторяющиеся одинаковые ошибки записываются в журнал однократно; адаптер продолжает повторные попытки с увеличивающимися паузами (до 5 минут) и записывает в журнал, когда соединение восстанавливается.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.0 (2026-12-17)

- (Alan Paris) The user name for basic authentication is now stored encrypted, like the password. An existing one is encrypted on the first start, which restarts the instance once.
- (Alan Paris) An address an interface no longer has (IPv4, IPv6, prefix length, gateway) is cleared instead of keeping its old value. `interfaces.*.ipv6` now has the role `info.ip`.
- (Alan Paris) Controls kept because of their history settings turn read-only once they no longer do anything: rule switches that are gone or no longer match the description filter, and the buttons of a feature that was switched off.

### 0.3.1 (2026-12-16)

- (Alan Paris) With certificate fingerprint checking, a connection or TLS handshake that gets no answer now ends after
  the request timeout. Before, it could hold up all polling and commands.
- (Alan Paris) A failed first request (for example a wrong API key or certificate fingerprint) no longer logs
  "Connected to pfSense" and briefly sets `info.connection`.
- (Alan Paris) When CARP, network or services are switched off, their switches and buttons are removed or made
  read-only instead of being silently ignored.
- (Alan Paris) Rule switching (state and `setRuleEnabled`) acts only on rules that match "Only rules whose description
  contains".
- (Alan Paris) Names you give to folders and states in the admin are kept on restart.
- (Alan Paris) Two entries with similar names can no longer end up with the same object id.
- (Alan Paris) Roles: `services.*.running` uses `indicator`, OpenVPN and WireGuard ports use `value`.
- (Alan Paris) New neutral adapter icon; the pfSense logo is no longer used.
- (Alan Paris) README: applying firewall changes also applies changes pending in the pfSense web interface.

### 0.3.0 (2026-12-12)

- (Alan Paris) **Breaking:** switching firewall rules (by state or by script) and applying firewall changes need the new
  setting "Allow switching firewall rules on and off" (off by default); without it the rules are read-only.
- (Alan Paris) Service control is off by default for new instances.
- (Alan Paris) **Breaking:** `aliasAddEntry` and `aliasRemoveEntry` require Firewall aliases and the new setting
  "Allow adding and removing alias entries" (off by default).
- (Alan Paris) Firewall commands run one at a time ahead of waiting polls. The adapter reads rule changes back by tracker.
  Buttons act only on true, and switches require a boolean.
- (Alan Paris) Connection testing and fingerprint reads are restricted to the instance settings. Connection tests use
  credentials supplied in the form.
- (Alan Paris) Presence probes take turns, ignore replies from reassigned addresses and preserve presence when ARP is
  unavailable. Auto-tracked hosts are marked away after the grace period when they disappear.
- (Alan Paris) Startup failures trigger a restart after one minute, and API replies are limited to 32 MiB.
- (Alan Paris) Gateways, presence devices and VPN connections expose an `unreachable` state for ioBroker's type detector.
- (Alan Paris) CodeQL code scanning

### 0.2.1 (2026-11-30)

- (Alan Paris) Includes the 0.2.0 changes, which were not published to npm

### 0.2.0 (2026-11-30)

- (Alan Paris) DHCP pool utilization per interface (`network.dhcp.<interface>`)
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

## License

MIT License

Copyright (c) 2026 Alan Paris <alan.paris@scottish.rugby>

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