---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.spotify-premium/README.md
title: ioBroker.spotify-premium
hash: lkxA87t7HJ/9UpbqsAtJcPTagqlXzwmrG7TCq9WlQGg=
---
![Логотип](../../../en/adapterref/iobroker.spotify-premium/admin/spotify-premium.png)

![Лицензия GitHub](https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.spotify-premium)
![Загрузки](https://img.shields.io/npm/dm/iobroker.spotify-premium.svg)
![Размер репозитория GitHub](https://img.shields.io/github/repo-size/iobroker-community-adapters/ioBroker.spotify-premium)
![Статус перевода](https://weblate.iobroker.net/widgets/adapters/-/spotify-premium/svg-badge.svg)
![Активность коммитов на GitHub](https://img.shields.io/github/commit-activity/m/iobroker-community-adapters/ioBroker.spotify-premium)
![Коммиты GitHub с момента последнего релиза (по дате)](https://img.shields.io/github/commits-since/iobroker-community-adapters/ioBroker.spotify-premium/latest)
![GitHub last commit](https://img.shields.io/github/last-commit/iobroker-community-adapters/ioBroker.spotify-premium)
![GitHub issues](https://img.shields.io/github/issues/iobroker-community-adapters/ioBroker.spotify-premium)
![NPM-версия](https://img.shields.io/npm/v/iobroker.spotify-premium.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/spotify-premium-stable.svg)
![Количество установок](https://iobroker.live/badges/spotify-premium-installed.svg)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.spotify-premium/actions/workflows/test-and-release.yml/badge.svg)
![CodeQL](https://github.com/iobroker-community-adapters/ioBroker.spotify-premium/actions/workflows/codeql.yml/badge.svg)

# ioBroker.spotify-premium

**Версия:**

**Тесты:**

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

Адаптер для доступа к элементам управления воспроизведением Spotify. Из-за использования API Spotify необходима премиум-подписка.

Подключение к [API Spotify Premium](https://www.spotify.com/) .

## Документация

См. также [документацию по API для разработчиков Spotify](https://developer.spotify.com/) .

### Настройка / Авторизация

1. Войдите в систему по адресу <https://developer.spotify.com/dashboard/>
2. Создайте приложение, и вы получите идентификатор клиента (Client ID) и секретный ключ клиента (Client Secret) (см. [инструкцию](https://github.com/iobroker-community-adapters/ioBroker.spotify-premium/blob/master/docs/create_app.png) ). Выберите **Web API** в качестве API, используемого приложением.
3. Установите URI перенаправления на `https://oauth2.iobroker.in/spotify` в настройках вашего приложения Spotify.
4. Откройте настройки адаптера в административной панели ioBroker и введите Client ID и Client Secret.
5. Сохраните настройки и нажмите кнопку **«Получить доступ к Spotify».**
6. Следуйте инструкциям по авторизации во всплывающем окне (возможно, вам потребуется войти в Spotify и предоставить доступ).
7. Значение в `spotify-premium.0.authorization.authorized` становится истинным, если все прошло успешно.

Нет никакого `getAuthorization` Кнопка в объектах больше не активна, авторизация выполняется только в настройках экземпляра. Если вы откроете `https://oauth2.iobroker.in/spotify` прямо в браузере вы увидите `Internal Server Error` — Это ожидаемо, URL-адрес работает только как цель перенаправления для входа в Spotify.

Нам необходимо указать URI перенаправления HTTPS, поскольку с декабря 2025 года Spotify больше не разрешает использовать незащищенные URI.

Начиная с июля 2026 года, токены обновления Spotify истекают через 6 месяцев. В этом случае адаптер регистрирует ошибку и устанавливает... `spotify-premium.0.authorization.authorized` ложный, указывает причину `spotify-premium.0.authorization.error` и прекращает опрос. Просто авторизуйте адаптер еще раз в настройках экземпляра.

Приложения Spotify в режиме разработчика могут читать только плейлисты, принадлежащие авторизованному пользователю. Другие плейлисты (например, плейлисты, на которые подписаны другие пользователи) отвечают... `403 Forbidden` Адаптер регистрирует это один раз на информационном уровне и пропускает эти плейлисты.

#### [Видеоурок](https://www.youtube.com/watch?v=n0m9201qABU) (демонстрирует более старую версию авторизации)

[![Как авторизоваться](https://img.youtube.com/vi/n0m9201qABU/0.jpg "https://www.youtube.com/watch?v=n0m9201qABU")](https://www.youtube.com/watch?v=n0m9201qABU)

### Штаты

Все штаты описаны в административном разделе.

### Сообщения (sendTo)

Скрипты, другие адаптеры (например, ioBroker.assistant) и агенты ИИ могут искать сообщения и взаимодействовать с ними. На каждое сообщение дается ответ; на сообщение об ошибке также дается ответ. `{error, reason}`.

| Сообщение      | Данные                                                                               | Отвечать                                                                                     |
| -------------- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `search`       | `{query?, track?, artist?, album?, year?, genre?, type?, limit?, offset?}` или текст | `{items: [{type, uri, id, name, artists, album, ...}]}`                                      |
| `play`         | `{uri?, offset?, positionMs?, device?}` или URI                                      | `{ok: true, device: {id, name}}`                                                             |
| `getDevices`   | -                                                                                    | `{devices: [{id, name, type, isActive, isRestricted, volume, supportsVolume}]}`              |
| `getPlaylists` | `{search?}`                                                                          | `{playlists: [{uri, id, name, ownerId, tracksTotal, image}]}`                                |
| `getQueue`     | -                                                                                    | `{current, items}`: что играет и что будет дальше                                            |
| `addToQueue`   | `{uri}`                                                                              | `{ok: true}`                                                                                 |
| `getLibrary`   | `{list, limit?, offset?}`                                                            | `{items, total, next}`                                                                       |
| `getContent`   | `{uri, limit?, offset?}`                                                             | `{item, items, total, next}`                                                                 |
| `isSaved`      | `{uris}`                                                                             | `{saved: {uri: true/false}}`                                                                 |
| `setSaved`     | `{uris, saved}`                                                                      | `{ok: true, saved}`                                                                          |
| `help`         | -                                                                                    | `{help, commands}`: состояния и сообщения, описываемые для агента искусственного интеллекта. |

`help` Он предназначен для агентов искусственного интеллекта (например, ioBroker.pi-agent) и авторов скриптов: в нем описываются состояния и сообщения. `commands` перечисляет все сообщения, на которые отвечает экземпляр. `write: true` для тех, кто что-то меняет.

- `search`: `query` это свободный текст, `track`, `artist`, `album`, `year` и `genre` сузить область поиска. `type` является `track` (по умолчанию), `album`, `artist`, `playlist`, `show`, `episode` или `audiobook` Разделенные несколькими запятыми. Spotify выдает не более 10 результатов на запрос с февраля 2026 года. `limit` 1-10 (по умолчанию 5), сначала выбирается наилучшее совпадение.
- `play`: `uri` является ли это URI Spotify или `open.spotify.com` ссылка. Трек или эпизод воспроизводится отдельно, альбом, исполнитель, плейлист или шоу целиком; массив URI треков воспроизводит их подряд. `offset` Это номер трека в нем (0 = первый) или URI трека в нем. `device` Это имя или идентификатор устройства Spotify Connect; без него воспроизведение ведётся с активного устройства. Без него воспроизведение не происходит. `uri` Воспроизведение возобновляется. Если устройство, которое некоторое время не воспроизводило музыку, отклоняет команду, воспроизведение сначала передается на него. `reason` ошибка: `NO_ACTIVE_DEVICE`, `DEVICE_NOT_FOUND`, `DEVICE_NOT_CONTROLLABLE`, `PREMIUM_REQUIRED`, `NOT_AUTHORIZED`, `RATE_LIMITED`, `BAD_REQUEST`, ...
- `getDevices` Теперь запрашивает информацию у Spotify (и обновляет данные о состоянии устройства). Устройство известно только тогда, когда оно подключено к сети: телефон или компьютер, пока открыто приложение Spotify, колонка, пока оно включено.
- `getLibrary`: `list` - это `tracks` (понравившиеся треки), `albums`, `artists`, `shows`, `recent` (недавно прослушанные), `topTracks` или
  `topArtists`. `next` - это `offset` следующей страницы, `null` в конце.
- `getContent`: треки плейлиста или альбома, серии шоу, альбомы и некоторые песни исполнителя.
  Spotify показывает треки только в плейлистах, которыми вы владеете или которые вы редактируете; остальные возвращают `restricted: true`, однако воспроизводить их все равно можно.
- `isSaved` и `setSaved`: поставить лайк песне, сохранить альбом или шоу, подписаться на исполнителя или отменить это с помощью `saved: false`.
- `getLibrary`, `isSaved` и `setSaved` требуют разрешений, которые адаптер запрашивает начиная с версии 3.4.0. Если вы
  авторизовали его раньше, авторизуйте его снова в настройках экземпляра; до этого они возвращают причину
  `INSUFFICIENT_SCOPE`.

```js
sendTo('spotify-premium.0', 'search', { track: 'Bohemian Rhapsody', artist: 'Queen', limit: 3 }, result => {
    if (result.items?.length) {
        sendTo('spotify-premium.0', 'play', { uri: result.items[0].uri, device: 'Kitchen' }, answer => {
            log(answer.error ? `${answer.reason}: ${answer.error}` : `plays on ${answer.device.name}`);
        });
    }
});
```

### Веб-компонент

`<iob-spotify-player>` - это плеер в оформлении приложения Spotify для каждого хоста
[`@iobroker/web-components`](https://github.com/ioBroker/web-components), например vis-2, ioBroker.devices, admin и Aura. Адаптер перечисляет его в `common.webComponents`, файлы находятся в `admin/webcomponents/`. В настройках экземпляра он отображается на вкладке "Player".

Макет определяется размером элемента, или вы можете выбрать его в настройках:

| Макет   | Шоу                                                                                                             |
| ------- | --------------------------------------------------------------------------------------------------------------- |
| `bar`   | одна строка: обложка, название, элементы управления, позиция, устройство и громкость                            |
| `card`  | обложка слева, название и элементы управления справа                                                            |
| `tile`  | обложка над названием и элементами управления                                                                   |
| `phone` | приложение для телефона: плеер на всю высоту, главная, поиск и медиатека                                        |
| `app`   | настольное приложение: медиатека, страницы, поиск, текущий трек или очередь либо устройства справа, плеер внизу |

- Плейлисты, альбомы, исполнители, подкасты, понравившиеся треки, недавно прослушанные, а также ваши топ-треки и топ-исполнители; поиск с фильтрами;
  очередь; лайк и сохранение; добавление в очередь; перенос воспроизведения на другое устройство. В небольших макетах они открываются в диалоговом окне:
  нажмите в любом месте рядом с кнопками и ползунками.
- Если ни одно устройство не активно, плеер запрашивает его или воспроизводит на _предпочтительном устройстве_ из своих настроек.
- Фон может иметь цвет обложки, быть темным или прозрачным с цветом текста хоста.
- Медиатеке и лайкам нужны новые разрешения: если вы авторизовали адаптер с версией 3.3.1 или старше, авторизуйте его снова в
  настройках экземпляра. Плеер без этого работает.
- Spotify не предоставляет текст песен другим приложениям, а громкость меняется только во время воспроизведения.

Исходники находятся в `src-webcomponents/`: сначала `npm ci`, затем `npm run build:wc` в основной папке. `npm run demo` в
`src-webcomponents/` показывает все макеты с вымышленными данными, без ioBroker и Spotify.

### Примеры использования VIS

Адаптер предоставляет только 5 собственных виджетов VIS (набор виджетов). `spotify-premium`): **Воспроизведение/Пауза** , **Предыдущий** , **Следующий** , **Повтор** и **Перемешать** . Все остальные примеры ниже созданы с использованием стандартных виджетов. `jqui` и `basic` наборы виджетов (например) `tplJquiSelectList`, `tplJquiButtonState`, `tplValueStringImg`) и состояния этого адаптера.

Нажмите, чтобы открыть исходный код виджета.

<details>
  <summary>Start one specific playlist<br/><img src="docs/en/img/choose_playlist.png"></summary>
<pre><code>[{"tpl":"tplJquiButtonState","data":{"oid":"spotify-premium.0.playlists.YourPlaylistName.playThisList","g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","buttontext":"Choose Playlist","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"value":"true","no_style":false},"style":{"left":"549px","top":"364px"},"widgetSet":"jqui"}]</code></pre>
</details>
<details>
  <summary>Start one specific device<br/><img src="docs/en/img/choose_device.png"></summary>
<pre><code>[{"tpl":"tplJquiButtonState","data":{"oid":"spotify-premium.0.devices.YourDeviceName.useForPlayback","g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","buttontext":"Choose Device","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"value":"true","no_style":false},"style":{"left":"549px","top":"364px"},"widgetSet":"jqui"}]</code></pre>
</details>
<details>
  <summary>Start playing<br/><img src="docs/en/img/play_pause.gif"></summary>
<pre><code>[{"tpl":"tplSpotifyPlayButton","data":{"g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","oidplay":"spotify-premium.0.player.play","oidpause":"spotify-premium.0.player.pause","oidstate":"spotify-premium.0.player.isPlaying","colorplay":"green","colorpause":"green","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"487px","top":"604px"},"widgetSet":"spotify-premium"}]</code></pre>
</details>
<details>
  <summary>Play previous track<br/><img src="docs/en/img/previous.png"></summary>
<pre><code>[{"tpl":"tplSpotifyPreviousButton","data":{"g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","oid":"spotify-premium.0.player.skipMinus","colorbox":"green","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"386px","top":"604px"},"widgetSet":"spotify-premium"}]</code></pre>
</details>
<details>
  <summary>Play next track<br/><img src="docs/en/img/next.png"></summary>
<pre><code>[{"tpl":"tplSpotifyNextButton","data":{"g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","oid":"spotify-premium.0.player.skipPlus","colorbox":"green","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"588px","top":"604px"},"widgetSet":"spotify-premium"}]</code></pre>
</details>
<details>
  <summary>Control repeat<br/><img src="docs/en/img/repeat.gif"></summary>
<pre><code>[{"tpl":"tplSpotifyRepeatButton","data":{"g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","oidall":"spotify-premium.0.player.repeatContext","oidoff":"spotify-premium.0.player.repeatOff","oidone":"spotify-premium.0.player.repeatTrack","oidstate":"spotify-premium.0.player.repeat","coloroff":"white","colorall":"green","colorone":"green","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"689px","top":"614px","width":"48px","height":"56px"},"widgetSet":"spotify-premium"}]</code></pre>
</details>
<details>
  <summary>Control shuffle<br/><img src="docs/en/img/shuffle.gif"></summary>
<pre><code>[{"tpl":"tplSpotifyShuffleButton","data":{"g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","oidon":"spotify-premium.0.player.shuffleOn","oidoff":"spotify-premium.0.player.shuffleOff","oidstate":"spotify-premium.0.player.shuffle","coloroff":"white","coloron":"green","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"319px","top":"622px","width":"38px","height":"40px"},"widgetSet":"spotify-premium"}]</code></pre>
</details>
<details>
  <summary>Context image<br/><img src="docs/en/img/context_image.png"></summary>
<pre><code>[{"tpl":"tplValueStringImg","data":{"oid":"spotify-premium.0.player.contextImageUrl","g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","refreshInterval":"0","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"338px","top":"131px","width":"122px","height":"122px"},"widgetSet":"basic"}]</code></pre>
</details>
<details>
  <summary>Choose track of current playlist<br/><img src="docs/en/img/choose_track.gif"></summary>
<pre><code>[{"tpl":"tplJquiSelectList","data":{"oid":"spotify-premium.0.player.playlist.trackList","g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","values":"{spotify-premium.0.player.playlist.trackListNumber}","texts":"{spotify-premium.0.player.playlist.trackListString}","height":"100","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"505px","top":"369px"},"widgetSet":"jqui"}]</code></pre>
</details>
<details>
  <summary>Switch device<br/><img src="docs/en/img/choose_device.gif"></summary>
<pre><code>[{"tpl":"tplJquiSelectList","data":{"oid":"spotify-premium.0.devices.deviceList","g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","values":"{spotify-premium.0.devices.availableDeviceListIds}","texts":"{spotify-premium.0.devices.availableDeviceListString}","height":"100","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"578px","top":"378px"},"widgetSet":"jqui"}]</code></pre>
</details>
<details>
  <summary>Switch playlist<br/><img src="docs/en/img/choose_playlist.gif"></summary>
<pre><code>[{"tpl":"tplJquiSelectList","data":{"oid":"spotify-premium.0.playlists.playlistList","g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":false,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","values":"{spotify-premium.0.playlists.playlistListIds}","texts":"{spotify-premium.0.playlists.playlistListString}","height":"100","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"571px","top":"509px"},"widgetSet":"jqui"}]</code></pre>
</details>

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

## Changelog
### 3.4.1 (2026-12-21)
- (GermanBluefox) Fixed: after a network error such as a DNS server that refuses the question for the IPv6 address of Spotify (ENOTIMP), the status and the devices were no longer polled until the restart. If the DNS cache fails, the resolver of the system answers now

### 3.4.0 (2026-12-21)
- (GermanBluefox) Added the state `player.unreach` (role `indicator.maintenance.unreach`, true = not reachable), the inverse of `player.reachable`, so the type-detector recognizes the reachability. `player.reachable` stays as it is (#655)
- (GermanBluefox) Added the web component `<iob-spotify-player>` for vis-2, devices, admin and other hosts: a player in the look of the Spotify app with library, search, queue, likes and device selection
- (GermanBluefox) The settings of the instance have tabs, one of them shows the player. Admin 8.3.10 or newer is required
- (GermanBluefox) Added the messages `getQueue`, `addToQueue`, `getLibrary`, `getContent`, `isSaved` and `setSaved`. Library and likes need new permissions: authorize the adapter again in its settings to use them
- (GermanBluefox) Commands and messages overtake the requests of the polling, so they no longer wait for them
- (GermanBluefox) Fixed: after an expired token or "too many requests" the queue of the requests could wait for itself, and the adapter sent nothing more until its restart
- (GermanBluefox) Fixed: a volume of 0 was shown as 100
- (GermanBluefox) Packages have been updated

### 3.3.1 (2026-11-20)
- (GermanBluefox) Code formatting fixed: 3.3.0 failed the lint check and was not published, this version has the same changes

### 3.3.0 (2026-11-20)
- (GermanBluefox) Added the messages `search` (Spotify catalog, at most 10 results since February 2026), `play` (a URI on a device given by name or id, with an answer and the reason of a failure), `getDevices` and `getPlaylists`, e.g. for ioBroker.assistant; `help` describes them, an unknown message answers with an error and the list of messages
- (GermanBluefox) Fixed: a player command that Spotify refuses with a reason (e.g. pause while paused, `PREMIUM_REQUIRED`) set the instance to disconnected; an HTTP error of Spotify is no longer logged as "network request error"
- (GermanBluefox) Fixed: `player.state` = false pauses and `player.shuffleBool` = false turns shuffle off (false was ignored)
- (GermanBluefox) Fixed: writing `player.playlist.owner` no longer restarts the current playlist (and no longer stops the adapter with an unhandled error when no playlist plays); the next write of `player.playlist.id` uses it
- (GermanBluefox) Fixed: the descriptions of `trackListIdMap` and `trackListIds` were swapped
- (GermanBluefox) Fixed: writing `player.playlist.trackNo` or `player.playlist.trackList` while no playlist plays (or starting a playlist without ID) stopped the adapter with an unhandled error "no playlist no"; now a warning is logged and nothing happens

### 3.2.0 (2026-11-19)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (GermanBluefox) Added the message "help": a description of the states for AI agents (e.g. pi-agent), and common.supportedMessages.help

## License
The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2019-2023 twonky4 <twonky4@gmx.de>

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