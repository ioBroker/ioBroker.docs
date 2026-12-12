---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md
title: Конфигурация транспортных средств и зарядных устройств
hash: h/Rxyd/F7B2GU+lkmoWfyrby5xwRFslTZGG+Lcrl3mY=
---
# Конфигурация транспортных средств и зарядных устройств

_Часть [документации ioBroker.tibberlink](/#/adapters/tibberlink) ._

Tibber использует два отдельных API, предназначенных для разных целей:

- **API GraphQL для разработчиков** (`api.tibber.com`) — цены на энергоносители, история потребления и прямая трансляция Pulse. К этому предоставляет доступ стандартный токен API Tibber (с сайта [developer.tibber.com](https://developer.tibber.com) ).
- **API данных Tibber** (`data-api.tibber.com` — Данные IoT-устройств для сопряженных транспортных средств, зарядных устройств, тепловых насосов и инверторов. Это новый, отдельный REST API, требующий собственной регистрации клиента OAuth2.

Ни один из API не заменяет другой — они дополняют друг друга. Функция управления транспортными средствами и зарядными устройствами, описанная здесь, использует API данных и, следовательно, требует собственных учетных данных в дополнение к основному токену API.

> Примечания разработчиков/исследователей по API данных (конечные точки, схема устройства, возможности) находятся в файле [../info/TibberDataAPI.md](/#/docs/adapterref/iobroker.tibberlink/info/TibberDataAPI.md) .

## Предварительные требования

1. Откройте <https://data-api.tibber.com/clients/manage> и нажмите **+ Новый клиент** .

 <img src="dataApi1.png" width="938" alt="Tibber Data API Client Management">

2. Укажите имя клиента (например) `ioBrokerTibber`), установите **URI перенаправления** точно на `http://localhost/` (с завершающей косой чертой) и включите как минимум следующие области видимости:

   - `data-api-homes-read`
   - `data-api-vehicles-read`
   - `data-api-chargers-read`

    <img src="dataApi2.png" width="938" alt="Create client form with scopes">

3. Нажмите **«Создать»** . Сразу же скопируйте **идентификатор клиента (Client ID** ) и **секретный ключ клиента (Client Secret)** — секретный ключ отображается только один раз.

 <img src="dataApi3.png" width="938" alt="Client created with ID and Secret">

4. Откройте вкладку **«Транспортные средства и зарядные устройства»** в настройках адаптера, введите оба значения и сохраните.
5. Перезапустите адаптер. В журнале появится **предупреждение** , содержащее готовый к использованию URL-адрес авторизации с уже заполненным идентификатором клиента:
   ```
   [tibberDataAPI]: no auth code configured — please authorize. URL: https://thewall.tibber.com/connect/authorize?client_id=<your-id>&...
   ```
6. Откройте этот URL-адрес в браузере и войдите в свою учетную запись Tibber, чтобы предоставить доступ.
7. Браузер перенаправит на `http://localhost/` и отобразить ошибку подключения — это **ожидаемо и правильно** . Скопируйте полный URL-адрес из адресной строки (он содержит `?code=...`).

 <img src="dataApi4.png" width="938" alt="Browser showing localhost connection refused with code in URL">

8. Вставьте полный URL-адрес в поле **«Код авторизации»** в настройках адаптера и сохраните.
9. Адаптер обменивает код на токены и начинает опрос. Поле «Код авторизации» автоматически очищается.

Адаптер хранит токен обновления внутри себя и автоматически обновляет токен доступа, поэтому этот одноразовый этап авторизации не нужно повторять.

## Устранение неполадок с авторизацией

Если в журнале отображается `initialization failed: HTTP 400 …` После вставки кода авторизации наиболее распространенными причинами являются:

- **Код одноразовый и кратковременный.** Код авторизации можно обменять ровно один раз, и он истекает через несколько минут. Если вы предварительно протестировали процесс вручную (тем самым потратив код) или слишком долго ждали, Tibber отклонит обмен с ошибкой HTTP 400. `invalid_grant` Перезапуск адаптера **не** помогает — он просто повторяет уже использованный код. Повторите шаги 5–8 с **новым** кодом и сразу же вставьте его.
- **Используйте только URL-адрес авторизации, который регистрирует адаптер.** Он содержит параметры PKCE, которые ожидает адаптер. Самостоятельно созданный URL-адрес авторизации (другой). `code_challenge`) всегда будет приводить к сбою обмена. При сбое обмена адаптер повторно регистрирует этот URL-адрес в качестве предупреждения, чтобы вы могли перезапустить поток напрямую.
- **Redirect URI должен точно совпадать с `http://localhost/` ** (включая завершающий слэш), то есть с значением, зарегистрированным для клиента.

При неудачном обмене в журнале записывается ответ Tibber об ошибке (статус и тело, например `invalid_grant`), а не только «Request failed with status code 400».

## Доступные состояния

Данные об автомобиле записываются в `Vehicles.<VIN>.*`:

| Состояние             | Описание                                                                              |
| --------------------- | ------------------------------------------------------------------------------------- |
| `ChargingStatus`      | Текущее состояние зарядки                                                             |
| `HomeId`              | Идентификатор дома Associated Tibber                                                  |
| `LastSeen`            | Отметка времени, когда устройство в последний раз было замечено пользователем Tibber. |
| `LastUpdated`         | Отметка времени последнего обновления данных                                          |
| `PlugStatus`          | Состояние подключения штекера                                                         |
| `Range`               | Оставшийся запас хода в км                                                            |
| `StateOfCharge`       | Уровень заряда батареи в %                                                            |
| `TargetStateOfCharge` | Целевой уровень заряда в %                                                            |

Данные зарядного устройства записываются в `Chargers.<id>.*` Поскольку возможности зарядных устройств могут различаться у разных производителей (например, go-e, Wallbox Pulsar Plus), каждая сообщаемая возможность записывается в виде отдельного состояния, названного по идентификатору возможности Data API (точки заменены подчеркиваниями) и помеченного описанием, предоставленным API. Типичные состояния включают:

| Состояние                          | Описание                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| `connector_status`                 | Состояние разъема зарядного устройства                                                |
| `charging_status`                  | Состояние зарядки зарядного устройства                                                |
| `charging_current_max`             | Максимально допустимый зарядный ток (А)                                               |
| `charging_current_offlineFallback` | Резервный ток при отключении зарядного устройства (А)                                 |
| `grid_phaseCount`                  | Количество фаз, используемых для зарядки                                              |
| `HomeId`                           | Идентификатор дома Associated Tibber                                                  |
| `LastSeen`                         | Отметка времени, когда устройство в последний раз было замечено пользователем Tibber. |
| `LastUpdated`                      | Отметка времени последнего обновления данных                                          |

## Интервал опроса

Интервал опроса можно настроить на вкладке **«Транспортные средства и зарядные устройства»** (1–60 минут, по умолчанию: 5 минут).