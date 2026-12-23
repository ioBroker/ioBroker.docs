---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.opnsense/README.md
title: ioBroker.opnsense
hash: S741hg7D3e5ECv7eLRhuvIWPf/W6cuUmN6TELewxPpE=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.opnsense.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.opnsense.svg)
![Количество установок](https://iobroker.live/badges/opnsense-installed.svg)
![Тестирование и выпуск](https://github.com/AlanSRU/ioBroker.opnsense/workflows/Test%20and%20Release/badge.svg)

[![Логотип](https://github.com/AlanSRU/ioBroker.opnsense/blob/main/admin/opnsense.png)](https://opnsense.org)

# ioBroker.opnsense

## Адаптер OPNsense для ioBroker

Выполняет мониторинг и управление межсетевым экраном [OPNsense®](https://opnsense.org/) через API, встроенный в OPNsense. Плагин на межсетевом экране не нужен. Один экземпляр адаптера работает с одним межсетевым экраном; добавляйте экземпляр для каждого межсетевого экрана, включая каждый узел пары HA.

Что вы получаете:

- **Система**: версия, наличие обновления (с ежедневной проверкой обновлений), загрузка ЦП, нагрузка, память, swap, использование диска и mbuf, температура, время работы
- **Интерфейсы**: состояние канала, адреса, MAC, носитель, скорость линии, счетчики байтов, пакетов и ошибок, а также текущие скорости приема и передачи в бит/с
- **Шлюзы**: состояние онлайн, задержка, стандартное отклонение, потери пакетов
- **Службы**: состояние работы каждой службы, при желании с кнопками запуска, остановки и перезапуска
- **Сеть и присутствие**: аренды DHCP (Dnsmasq и Kea) и таблица ARP, объединенные в список хостов, загрузка пула DHCP; устройства присутствия с флагом `present` с задержкой срабатывания, временем последнего появления и кнопкой Wake-on-LAN
- **VPN**: серверы OpenVPN (подключенные клиенты) и клиенты, туннели и пиры WireGuard, туннели IPsec
- **CARP**: переключатели включения и режима обслуживания, состояние master/backup для каждого виртуального IP CARP
- **Межсетевой экран**: правила, при желании с переключателем вкл/выкл (применяется сразу), псевдонимы
- **Управление**: при желании кнопки перезагрузки и выключения
- **Скрипты**: команды `sendTo` для Wake-on-LAN, служб, правил, псевдонимов и списка хостов

OPNsense является зарегистрированным товарным знаком компании Deciso B.V. Данный адаптер является проектом сообщества, он не аффилирован с компанией Deciso B.V. или проектом OPNsense и не одобрен ими. Логотип является официальным логотипом OPNsense, используется без изменений в соответствии с [политикой использования товарного знака OPNsense](https://opnsense.org/legal-guidelines/).

## Требования

- OPNsense 26.7 или новее (разработано и протестировано на 26.7.10)
- Для Wake-on-LAN: плагин **os-wol** (System > Firmware > Plugins)
- Node.js 22 или новее, js-controller 6.0.11 или новее, admin 7.8.23 или новее

## Настройка межсетевого экрана

1. Создайте отдельного пользователя для ioBroker в разделе **System > Access > Users**. Ему не нужна оболочка входа или известный вам пароль (отметьте «Generate a scrambled password»).
2. Назначьте ему привилегии для функций, которые вы используете (**Effective privileges** у пользователя или у группы). Для использования только на чтение:

   | Особенность                                            | Привилегия                                                         |
   | ------------------------------------------------------ | ------------------------------------------------------------------ |
   | Проверка подключения, состояние системы (всегда нужна) | Lobby: Dashboard                                                   |
   | Информация о версии и обновлениях                      | System: Firmware                                                   |
   | Загрузка ЦП                                            | Diagnostics: System Activity                                       |
   | Интерфейсы                                             | Status: Interfaces, Reporting: Traffic                             |
   | Шлюзы                                                  | System: Gateways                                                   |
   | Службы (также запуск/остановка/перезапуск)             | Status: Services                                                   |
   | Аренды DHCP и пулы                                     | Services: Dnsmasq DNS/DHCP: Settings и/или Services: DHCP: Kea(v4) |
   | Таблица ARP, присутствие                               | Diagnostics: ARP Table                                             |
   | Опрос присутствия                                      | Diagnostics: Ping                                                  |
   | CARP (также переключатели)                             | Interfaces: Virtual IPs: Status                                    |
   | WireGuard / OpenVPN / IPsec                            | VPN: WireGuard: Status / Status: OpenVPN / Status: IPsec           |
   | Правила межсетевого экрана (также переключатель)       | Firewall: Rules \[new]                                             |
   | Псевдонимы                                             | Firewall: Aliases                                                  |
   | Добавление и удаление записей псевдонимов              | Diagnostics: PF Table IP addresses                                 |
   | Wake-on-LAN                                            | Services: Wake on LAN                                              |
   | Перезагрузка и выключение                              | Diagnostics: Reboot System, Diagnostics: Halt system               |

   Отсутствие привилегий не нарушает работу адаптера: он записывает в журнал один раз, какая конечная точка была отклонена, и продолжает работу остальных функций. Многие из этих привилегий также разрешают изменения на межсетевом экране (OPNsense для большинства страниц не разделяет чтение и запись), поэтому предоставляйте пользователю только то, что вы используете.
3. Отредактируйте пользователя и в разделе **API keys** нажмите **+**. Браузер загрузит файл с ключом и секретом; секрет показывается только один раз.

## Настройка адаптера

### Связь

| Параметр                       | Значение                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Адрес межсетевого экрана       | IP-адрес или имя хоста веб-интерфейса OPNsense                                                                                                                                                                                                                                                                                                                          |
| Протокол / Порт                | Обычно HTTPS на порту 443. HTTP без шифрования передает учетные данные API в открытом виде; не используйте его.                                                                                                                                                                                                                                                         |
| Проверка сертификата           | **Trust only this certificate fingerprint** (по умолчанию) работает с самоподписанным сертификатом OPNsense и при этом обнаруживает подмену сервера. **Verify with trusted CAs** требует сертификат от публичного или локально доверенного центра сертификации, имя которого совпадает с адресом. **Do not verify** небезопасен и предназначен только для тестирования. |
| Отпечаток сертификата          | SHA-256 отпечаток сертификата межсетевого экрана. **Read certificate fingerprint** заполняет его автоматически; перед сохранением сравните его с значением в **System > Trust > Certificates** на межсетевом экране. После продления сертификата межсетевого экрана считайте отпечаток заново.                                                                          |
| API key / API secret           | Из файла, который межсетевой экран загрузил при создании ключа                                                                                                                                                                                                                                                                                                          |
| Истекло время ожидания запроса | Ограничение времени для одного вызова API (2–60 с)                                                                                                                                                                                                                                                                                                                      |

**Test connection** проверяет значения в форме перед сохранением.

### Данные

Адаптер опрашивает данные в четырех группах, каждая со своим интервалом:

| Группа                        | По умолчанию | Диапазон   |
| ----------------------------- | ------------ | ---------- |
| Интерфейсы и шлюзы            | 10 с         | 5–3600 с   |
| Система, службы, VPN, CARP    | 30 с         | 10–3600 с  |
| Аренды DHCP, ARP, присутствие | 60 с         | 15–3600 с  |
| Версии, правила, псевдонимы   | 300 с        | 60–86400 с |

Все вызовы API выполняются последовательно, и каждая группа ждет завершения своего предыдущего запуска, поэтому медленный межсетевой экран никогда не перегружается. Команды (переключатели, кнопки, команды скриптов) выполняются раньше ожидающих запросов состояния; при более чем 20 ожидающих командах новые отклоняются. Каждую функцию можно отключить; ее объекты при запуске адаптера удаляются, за исключением состояний с историей или другими пользовательскими настройками (в журнале указано, какие именно). Отключение **Read DHCP leases and ARP table** также удаляет устройства присутствия вместе с заданными вами именами. Правила и псевдонимы межсетевого экрана по умолчанию отключены; с помощью **Only rules whose description contains** можно ограничить правила теми, которые вы пометили, например, `[iob]` в их описании.

**Check for firmware updates once a day** (включено по умолчанию) просит межсетевой экран обратиться к своему зеркалу пакетов, если сам межсетевой экран или кто-либо другой не выполнял проверку в течение последнего дня. Без проверки OPNsense не знает, есть ли обновление, и `system.updateAvailable` остается пустым. Проверка требует привилегии «System: Firmware».

### Сеть и присутствие

- **Чтение аренд DHCP и таблицы ARP** заполняет папку `network` счётчиками и списком хостов в формате JSON. Поддерживаются Dnsmasq и Kea. Для каждого диапазона DHCP также выводится размер пула, количество активных аренд в нём и загрузка в процентах (`network.dhcp.<interface>`).
- **Устройства присутствия**: одна строка на каждое устройство, которое вы хотите отслеживать, с именем, MAC-адресом и, при необходимости, интерфейсом OPNsense (`lan`, `opt1`, …) для Wake-on-LAN. Снятие флажка **Active** приостанавливает устройство, но сохраняет его объекты (и их настройки истории); удаление строки удаляет и сами объекты.
- **Создавать устройство для каждого замеченного хоста** добавляет устройство для каждого MAC-адреса, известного брандмауэру. Имена, которые вы присвоили этим устройствам в представлении объектов, сохраняются.
- **Оставлять присутствующим после последнего обнаружения** позволяет избежать ложных событий «отсутствует», когда телефон на короткое время засыпает.
- **Проверять устройства присутствия перед тем, как сообщать об их отсутствии** (включено по умолчанию): если устройство из списка присутствия больше не обнаруживается, брандмауэр в течение нескольких секунд пингует его последний адрес, не более трёх устройств за один опрос сети, по очереди, если их ожидает больше. Устройство, которое всё ещё на месте, отвечает (как минимум на ARP-запрос брандмауэра, даже если игнорирует пинги) и остаётся присутствующим. Для этого нужна привилегия «Diagnostics: Ping» и период ожидания, превышающий интервал опроса сети. Задания пинга называются «ioBroker presence probe (opnsense.0)» и удаляются сразу после выполнения.

Устройство считается обнаруженным, если в таблице ARP брандмауэра есть актуальная запись о нём. FreeBSD хранит записи ARP до 20 минут, поэтому устройство, которое покинуло сеть, может быть отмечено как отсутствующее с задержкой до этого времени. Устройство, которое вернулось, считается обнаруженным сразу, как только начинает передавать трафик через брандмауэр.

Объекты тех элементов, которые исчезают из брандмауэра (удалённый шлюз, пир, диапазон DHCP или строка присутствия), удаляются, за исключением случаев, когда для одного из них настроены история или другая пользовательская настройка: такие объекты сохраняются, и об этом один раз при каждом запуске пишется в журнал.

### Контроль

- **Разрешить запуск, остановку и перезапуск служб** создаёт кнопки управления службами (по умолчанию выключено). Службы, которые OPNsense помечает как критически важные (например, веб-интерфейс или пакетный фильтр), получают только кнопку перезапуска.
- **Разрешить включение и выключение правил брандмауэра** превращает `firewall.rules.<uuid>.enabled` в переключатель с возможностью записи и разрешает команду скрипта `setRuleEnabled` (по умолчанию выключено). Без этой опции правила отображаются только для чтения.
- **Разрешить добавление и удаление записей алиасов** разрешает команды скрипта `aliasAddEntry` и `aliasRemoveEntry` (по умолчанию выключено). Объекты алиасов в любом случае доступны только для чтения.
- **Разрешить перезагрузку и выключение брандмауэра** создаёт `control.reboot` и `control.halt` (по умолчанию выключено). Любой, кто может записывать состояния в ioBroker, сможет тогда вывести из строя вашу сеть.

## Безопасность

- **Закрепление сертификата.** В режиме по умолчанию адаптер завершает рукопожатие TLS без проверки CA (сертификат OPNsense самоподписанный), затем сравнивает SHA-256 отпечаток сертификата с сохранённым вами. Только при полном совпадении сокет передаётся HTTP-уровню, поэтому учётные данные API никогда не отправляются серверу, не прошедшему проверку. Кнопка «Read certificate fingerprint» открывает соединение, которое только читает сертификат и ничего не отправляет.
- **Учётные данные** (ключ и секрет API) хранятся в зашифрованном виде и скрыты от других адаптеров. Они никогда не записываются в журнал.
- **Минимальные привилегии.** Выдавайте пользователю API только те привилегии, которые нужны для используемых вами функций (см. таблицу выше).

## Объекты

| Объект                             | Содержание                                                                                                                                                                                                                                                                                                                                 |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `info.connection`                  | Брандмауэр доступен и API отвечает. Становится false после двух неудачных вызовов подряд.                                                                                                                                                                                                                                                  |
| `system.*`                         | `version`, `versionName`, `updateAvailable`, `latestVersion`, `updateStatus`, `updateNeedsReboot`, `lastUpdateCheck`, `hostname`, `osVersion`, `cpuModel`, `cpuUsage`, `load1/5/15`, `memoryUsage`, `memoryTotal`, `swapUsage`, `diskUsage`, `mbufInUse`, `temperature` (только если в устройстве есть датчик), `uptime` (с), `uptimeText` |
| `interfaces.<id>.*`                | `up`, `status`, `enabled`, `description`, `device`, `ipv4`, `subnetv4`, `ipv6`, `subnetv6`, `mac`, `mtu`, `media`, `lineRate`, `gateway`, `rxBytes`, `txBytes`, `rxRate`, `txRate` (бит/с), пакеты, ошибки, `collisions`                                                                                                                   |
| `gateways.<name>.*`                | `online` (и обратное ему `unreachable`), `status`, `statusText`, `latency` (мс), `latencyStdDev`, `packetLoss` (%), `address`, `monitorIp`                                                                                                                                                                                                 |
| `services.<id>.*`                  | `running`, `description`, кнопки `start`, `stop`, `restart`. Службы с несколькими экземплярами получают экземпляр в своём идентификаторе, например `dpinger_WAN_DHCP`.                                                                                                                                                                     |
| `network.*`                        | `leaseCount`, `arpCount`, `onlineCount`, `hosts` (JSON)                                                                                                                                                                                                                                                                                    |
| `network.dhcp.<interface>.*`       | `size`, `used`, `free`, `utilization` (%) пулов DHCP                                                                                                                                                                                                                                                                                       |
| `devices.<mac>.*`                  | `present` (и его обратное значение `unreachable`), `lastSeen`, `ip`, `hostname`, `mac`, `interface`, `leaseEnds`, кнопка `wake`                                                                                                                                                                                                            |
| `vpn.openvpn.servers.server<id>.*` | `description`, `running`, `clientCount`, `clients` (JSON)                                                                                                                                                                                                                                                                                  |
| `vpn.openvpn.clients.client<id>.*` | `connected` (и его обратное значение `unreachable`), `state`, `connectedSince`, `virtualAddress`, `remoteHost`, счётчики байтов                                                                                                                                                                                                            |
| `vpn.wireguard.<tunnel>.*`         | `up`, `device`, `listenPort`, `peerCount`, `connectedPeers`, и `peers.<key>.connected` / `unreachable` / `latestHandshake` / `endpoint` / `allowedIps` / счётчики байтов                                                                                                                                                                   |
| `vpn.ipsec.<name>.*`               | `connected` (и его обратное значение `unreachable`), `description`, `localAddress`, `remoteAddress`, `version`, `installedFor` (с), счётчики байтов                                                                                                                                                                                        |
| `carp.*`                           | переключатели `enabled` и `maintenanceMode`, `demotion`; `vips.<if>_vhid<n>.master` / `status` / `address` (только на межсетевых экранах с CARP)                                                                                                                                                                                           |
| `firewall.rules.<uuid>.*`          | `enabled` (переключатель, если переключение разрешено), `description`, `interface`, `action`, `direction`, `uuid`. Только правила, созданные вами (Firewall > Rules); автоматические и устаревшие правила не учитываются.                                                                                                                  |
| `firewall.aliases.<name>.*`        | `entries` (JSON), `entryCount`, `resolvedCount`, `type`, `enabled`, `description`. Только псевдонимы, созданные вами.                                                                                                                                                                                                                      |
| `control.reboot`, `control.halt`   | Только если это разрешено в настройках                                                                                                                                                                                                                                                                                                     |

Значения, которые межсетевой экран не сообщает, пропускаются, а не заполняются заглушками.

## Команды скриптов

Все команды отвечают `{ result }` или `{ error }`.

```js
// Wake a host (the interface is optional when the MAC is in a lease, the ARP table or the presence list)
sendTo('opnsense.0', 'wakeOnLan', { mac: 'aa:bb:cc:dd:ee:ff', interface: 'lan' }, res => log(JSON.stringify(res)));

// Restart a service; `service` is the key under services.* or the OPNsense service id
sendTo('opnsense.0', 'serviceAction', { service: 'unbound', action: 'restart' }, res => log(JSON.stringify(res)));

// Switch a firewall rule by its UUID (Firewall > Rules) and apply
sendTo('opnsense.0', 'setRuleEnabled', { uuid: '39a2eb3c-ce3f-4d0c-9280-e827e8b940d3', enabled: true }, res => log(JSON.stringify(res)));

// Add an address to, or remove it from, a host or network alias (takes effect at once)
sendTo('opnsense.0', 'aliasAddEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));
sendTo('opnsense.0', 'aliasRemoveEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));

// Current host list (MAC, IP, host name, interface, online)
sendTo('opnsense.0', 'getHosts', {}, res => log(JSON.stringify(res.result)));
```

`setRuleEnabled` требует, чтобы в настройках экземпляра были включены **Firewall rules** и **Allow switching firewall rules on and off**. Команды для псевдонимов требуют **Firewall aliases** и **Allow adding and removing alias entries**, а `serviceAction` требует управления службой. Иначе они возвращают ошибку. `setRuleEnabled` действует только на правила, которые адаптер перечисляет в `firewall.rules`, поэтому правила, исключённые через "Only rules whose description contains", переключить нельзя.

## Известные ограничения

- **Переключение правила применяет все ожидающие изменения правил.** Адаптер вызывает применение фильтра OPNsense, которое также применяет изменения правил, сохранённые в веб-интерфейсе, но ещё не применённые. Сначала примените или откатите их там. Изменения записей псевдонимов это не затрагивает.
- **Не более 9999 записей в списке.** OPNsense отвечает на запросы правил межсетевого экрана, таблицы ARP, аренд DHCP и служб не более чем 9999 строками, если размер страницы не задан. Поэтому адаптер видит только первые 9999. Команды для псевдонимов это не затрагивает: они читают всю таблицу псевдонимов.
- **Аренды ISC DHCP не читаются.** В OPNsense 26.x ISC DHCP является плагином, API аренд которого адаптер пока не использует. Поддерживаются Dnsmasq и Kea. Таблица ARP по-прежнему показывает клиентов ISC.
- **Wake-on-LAN требует плагин os-wol**, а у интерфейса должен быть статический IPv4-адрес (по нему OPNsense вычисляет широковещательный адрес).
- **Изменения псевдонимов из скриптов** попадают в живую таблицу межсетевого экрана и в содержимое псевдонима. Они предназначены для псевдонимов хостов и сетей; таблицы URL и псевдонимы GeoIP обновляются самим межсетевым экраном.
- **Определение присутствия опирается на то, что видит межсетевой экран.** Об уходе сообщается один раз, когда запись ARP в межсетевом экране истекла (до 20 минут) плюс льготный период.
- **Один межсетевой экран на экземпляр.** Для пары HA добавьте по одному экземпляру на каждый узел; каждый сообщает собственное состояние CARP.
- Конечные точки, которые межсетевой экран не предоставляет (плагин не установлен, не хватает привилегии), пропускаются и однократно записываются в журнал, а повторная попытка выполняется каждые 30 минут.

## Поиск неисправностей

| Сообщение в логе                                      | Причина                                                                                                                                                       |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Authentication failed`                               | Неверный ключ или секрет либо пользователь был отключён.                                                                                                      |
| `The API user lacks the privilege "Lobby: Dashboard"` | Адаптеру нужна эта привилегия для проверки подключения.                                                                                                       |
| `Certificate fingerprint mismatch`                    | Сертификат межсетевого экрана изменился (был обновлён или заменён) либо по этому адресу отвечает другое устройство. Прочитайте и проверьте отпечаток ещё раз. |
| `TLS check failed`                                    | Выбрано "Verify with trusted CAs", но сертификат самоподписанный или выпущен для другого имени.                                                               |
| `The API user may not read …`                         | У пользователя API нет привилегии для этой конечной точки. Остальное продолжает работать.                                                                     |
| `… is not available on this firewall`                 | Для функции нужен плагин, который не установлен, например os-wol.                                                                                             |

Повторяющиеся одинаковые ошибки записываются в журнал однократно; адаптер продолжает повторные попытки с увеличивающимися паузами (до 5 минут) и записывает в журнал, когда соединение восстанавливается.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.2 (2026-12-17)

- (Alan Paris) A failed lease or ARP query no longer drops or renames hosts in `network.hosts`, in the `getHosts` answer or in the Wake-on-LAN lookup: they keep what the last complete poll knew.

### 0.3.1 (2026-12-16)

- (Alan Paris) With certificate fingerprint checking, a connection or TLS handshake that gets no answer now ends after
  the request timeout. Before, it could hold up all polling and commands.
- (Alan Paris) A failed first request (for example a wrong API key or certificate fingerprint) no longer logs
  "Connected to OPNsense" and briefly sets `info.connection`.
- (Alan Paris) A failed network query no longer writes wrong values: without the ARP table the online count and host
  list keep their last values, and after a failed lease query the lease count and DHCP pools do, instead of dropping
  to 0 or being removed.
- (Alan Paris) Rule switching (state and `setRuleEnabled`) acts only on rules the adapter lists. Rules kept for their
  history settings, or excluded by the description filter, are refused.
- (Alan Paris) Names you give to folders and states in the admin are kept on restart.
- (Alan Paris) Two entries with similar names can no longer end up with the same object id.
- (Alan Paris) Roles: `running` states use `indicator`, the WireGuard listen port uses `value`.
- (Alan Paris) README: switching a rule applies all pending rule changes.

### 0.3.0 (2026-12-12)

- (Alan Paris) **Breaking:** the script commands `aliasAddEntry` / `aliasRemoveEntry` need the new setting "Allow adding
  and removing alias entries" (off by default)
- (Alan Paris) The alias commands read the whole alias table, so removing an entry also works on tables with more than
  9999 entries
- (Alan Paris) README: lists of more than 9999 entries are a known limitation

### 0.2.0 (2026-12-12)

- (Alan Paris) **Breaking:** switching firewall rules, by state or by script, needs the new setting "Allow switching
  firewall rules on and off" (off by default); without it the rules are read-only. The script commands
  `setRuleEnabled` and `aliasAddEntry` / `aliasRemoveEntry` also need "Firewall rules" or "Firewall aliases" turned on
- (Alan Paris) Service control is off by default for new instances
- (Alan Paris) "Test connection" and "Read certificate fingerprint" answer only the admin, and the test never sends the
  saved API key and secret to another host
- (Alan Paris) Rule and CARP switches accept only true or false; commands run one at a time
- (Alan Paris) Presence: a failed ARP query no longer reports devices away, a ping answer from an address now used by
  another device is ignored, and auto-tracked hosts that disappear turn absent
- (Alan Paris) Presence probes take turns when more devices wait than one poll can probe
- (Alan Paris) A failed startup is logged and retried after a minute instead of leaving the adapter half started
- (Alan Paris) Replies over 32 MiB are refused; ping jobs are labelled per instance
- (Alan Paris) Commands go ahead of waiting status queries, and at most 20 may wait
- (Alan Paris) A rule change is read back after applying; a rule that did not change is reported and its switch reset
- (Alan Paris) CodeQL code scanning
- (Alan Paris) New `unreachable` states (role `indicator.maintenance.unreach`) next to `present`, `online` and
  `connected`, as the type detector expects

### 0.1.0 (2026-12-03)

- (Alan Paris) Initial release: system and update status, interfaces, gateways, services, DHCP/ARP host list and presence,
  OpenVPN, WireGuard, IPsec, CARP, firewall rules and aliases, Wake-on-LAN, optional reboot/shutdown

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