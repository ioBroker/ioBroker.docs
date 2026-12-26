---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.jellyfin.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.jellyfin.svg
BADGE-Number of Installations: https://iobroker.live/badges/jellyfin-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/jellyfin-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.jellyfin/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.jellyfin/README.md
title: ioBroker.jellyfin
hash: 9hTFeD7K1TtaQ9mTpo6y3vQBjQsFLDhuVPiYyKo99I0=
---
![NPM-версия](https://img.shields.io/npm/v/iobroker.jellyfin.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.jellyfin.svg)
![Количество установок](https://iobroker.live/badges/jellyfin-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/jellyfin-stable.svg)
![Тестирование и выпуск](https://github.com/Schimi1983/ioBroker.jellyfin/workflows/Test%20and%20Release/badge.svg)
![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)

<img src="admin/jellyfin.png" alt="Logo" width="100">

# ioBroker.jellyfin

**🇩🇪 Deutsche Anleitung: [docs/de/README.md](https://github.com/Schimi1983/ioBroker.jellyfin/blob/main/docs/de/README.md)**

Смотрите в ioBroker, что воспроизводится в ваших приложениях [Jellyfin](https://jellyfin.org), и управляйте ими: ставьте фильм на паузу, когда звонит дверной звонок, приглушайте свет, когда начинается фильм, запускайте плейлист с музыкой с настенной панели или показывайте обложку в вашей визуализации.

## Что вы можете сделать

- **Что воспроизводится:** в каждом приложении Jellyfin (телевизор, телефон, планшет, браузер) и на колонках через плагин Jellyfin DLNA. Вы видите название, сериал, серию, исполнителя, альбом, обложку и позицию воспроизведения.
- **Запуск:** фильм, сериал, песня, альбом, все песни исполнителя или плейлист, при желании в случайном порядке
- **Управление воспроизведением:** воспроизведение, пауза, остановка, следующий / предыдущий, перемотка вперед и назад, переход к позиции
- **Громкость:** увеличить, уменьшить, выключить звук (зависит от устройства, см. [Как работают устройства](#which-devices-work-how))
- **Сообщения:** показ короткого текста на телевизоре, например, "Кто-то у двери"
- **Сервер:** просмотр версии, наличия ожидающего обновления, а также запуск сканирования медиатеки

## Что вам нужно

- Сервер Jellyfin **версии 12 или новее**
- Приложение Jellyfin на устройствах, которыми вы хотите управлять или которые хотите видеть, для колонок - плагин Jellyfin DLNA
- Node.js 22, js-controller 6.0.11 и Admin 7.6.20 или новее

## Настраивать

1. **Создайте ключ в Jellyfin:** откройте Jellyfin в браузере → **Панель управления** → **API-ключи** → **+**, назовите его `ioBroker` и скопируйте ключ.
2. **Установите адаптер:** в ioBroker откройте **Адаптеры**, найдите `jellyfin` и установите его.
3. **Заполните настройки** экземпляра и сохраните:

| Параметр                                 | Что внести                                                                                                                                                                                    |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Адрес сервера                            | адрес, который вы используете для открытия Jellyfin в браузере, **с портом**, например `http://192.168.1.10:8096` (за обратным прокси также с путем, например `https://example.com/jellyfin`) |
| ключ API                                 | ключ из шага 1                                                                                                                                                                                |
| Показывать только управляемые устройства | отметьте, если хотите видеть только устройства, которые принимают команды                                                                                                                     |

Готово. Каждое приложение Jellyfin, подключенное к серверу, теперь появляется как устройство в `jellyfin.0` - с именем по устройству, например `Firefox` или `SHIELD`.

В экспертном режиме настроек дополнительно показываются интервал обновления, размер обложки и тайм-аут запроса. Значения по умолчанию подходят почти всем.

## Ваши устройства в ioBroker

Каждое устройство имеет три папки:

| Папка     | Содержание                                                                                                                                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info`    | имя, приложение, пользователь, подключено ли (`reachable`, а противоположное - `unreachable`) и принимает ли команды в данный момент (`remoteControl`)                                                                                  |
| `media`   | что воспроизводится: `state` (`play` / `pause` / `stop`), `title`, `series`, `season`, `episode`, `artist`, `album`, `cover`, `elapsed`, `duration` - и значения, которые можно изменить: `seek`, `volume`, `mute`, `repeat`, `shuffle` |
| `command` | кнопки (`play`, `pause`, `playPause`, `stop`, `next`, `previous`, `forward`, `rewind`, `volumeUp`, `volumeDown`, `toggleMute`) и текстовые поля для запуска чего-либо или показа сообщения                                              |

`jellyfin.0.server` показывает версию сервера, ожидается ли обновление или перезапуск, сколько устройств подключено и воспроизводит контент, список всех плейлистов (`playlists`) и кнопку `refreshLibrary`.

## Повседневное использование

### Запуск воспроизведения

Введите название в соответствующее поле ниже `jellyfin.0.<device>.command`. Регистр букв не важен, также работает ID элемента Jellyfin.

| Вы хотите…                                  | Поле           | Пример                                               |
| ------------------------------------------- | -------------- | ---------------------------------------------------- |
| фильм, сериал, серия или песня              | `playTitle`    | `Home Alone`                                         |
| плейлист                                    | `playPlaylist` | список выбора - или введите название                 |
| альбом                                      | `playAlbum`    | `Thriller`                                           |
| все песни исполнителя                       | `playArtist`   | `Michael Jackson`                                    |
| любой из этих вариантов в случайном порядке | `playShuffled` | название плейлиста, альбома, исполнителя или сериала |

- **Порядок:** плейлисты воспроизводятся в том порядке, в котором вы их создали в Jellyfin, альбомы - по номерам треков, альбомы исполнителя - по альбомам. Сериал начинается с первой серии.
- ** `playTitle` ** находит всё подряд: альбомы, исполнителей и плейлисты тоже. Если песня называется так же, как её альбом, может быть выбрана песня. В таком случае используйте `playAlbum`.
- ** `playShuffled` - это не переключатель:** поле один раз запускает список в случайном порядке. Чтобы вернуть обычный порядок, снова запустите `playPlaylist` или `playAlbum`.
- **Выбор плейлиста:** `playPlaylist` предлагает все плейлисты вашего сервера в виде списка, поэтому его можно использовать непосредственно как выпадающий список в VIS. Новый плейлист появляется в списке в течение 10 минут; по его названию можно сразу запустить воспроизведение.
- Адаптер отправляет песни непосредственно на устройство. Поэтому он работает и на устройствах без собственной функции плейлистов, например на колонках через DLNA. Очень длинные списки обрезаются после 1000 песен.

### Во время воспроизведения

- **Кнопки:** установите `command.playPause`, `pause`, `play`, `stop`, `next`, `previous`, `forward`, `rewind` в `true`.
- **Переход:** установите `media.seek` в процентах, например `50` для середины.
- **Громкость:** `media.volume` (проценты), `media.mute` - или кнопки `volumeUp`, `volumeDown`, `toggleMute`.
- **Повтор и перемешивание:** `media.repeat` (`0` выкл., `1` все, `2` один) и `media.shuffle` для текущего списка. Оба работают только с приложениями, которые это поддерживают, в основном с браузером.

### Автоматизация

- **Приглушить свет, когда начинается фильм:** реагировать на `jellyfin.0.<device>.media.state` = `play`, возвращать яркость при `pause` / `stop`.
- **Пауза при звонке в дверь:** установить `jellyfin.0.<device>.command.pause` к `true`.
- **Сообщение на телевизоре:** запишите текст в `jellyfin.0.<device>.command.message`.
- **Музыка утром:** запишите плейлист в `command.playShuffled` в заданное время (пример в разделе [Скрипты](#scripts)).

### Пульт дистанционного управления в VIS

Большинству виджетов плеера нужны одни и те же несколько значений. Используйте следующие состояния вашего устройства:

| Поле виджета                     | Состояние                                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Статус (воспроизведение / пауза) | `media.state`                                                                                            |
| Название / исполнитель / альбом  | `media.title`, `media.artist`, `media.album`                                                             |
| Крышка                           | `media.cover` (адрес изображения, который работает без входа в систему)                                  |
| Позиция и длительность           | `media.elapsed`, `media.duration` (секунды; позиция обновляется каждую секунду во время воспроизведения) |
| Полоса прогресса / перемотка     | `media.seek` (проценты, запись в это состояние выполняет перемотку)                                      |
| Кнопки                           | `command.playPause`, `command.next`, `command.previous`, `command.stop`                                  |
| Громкость / отключение звука     | `media.volume`, `media.mute`                                                                             |
| Выбор плейлиста                  | `command.playPlaylist`                                                                                   |

## Как работают разные устройства

Адаптер показывает то, что сообщает сервер Jellyfin, и передает команды приложению. Возможности устройства зависят от приложения:

| Устройство                                                       | Принимает команды                                                       | Статус               | Значение объема            | Громкость вверх / вниз | Немой                                  |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------- | -------------------------- | ---------------------- | -------------------------------------- |
| Браузер                                                          | ✔                                                                       | ✔                    | ✔                          | ✔                      | ✔                                      |
| Приложение для ТВ (Fire TV, NVIDIA SHIELD, Android TV)           | ✔                                                                       | ✔                    | ✘ всего лишь маленький шаг | ✔                      | ✔ (не если звук идет через AV-ресивер) |
| Приложение для iPad                                              | ✔ - начатый фильм воспроизводится сразу                                 | ✔                    | ✘                          | ✘                      | ✔                                      |
| Приложение для Android-телефона, веб-плеер                       | ✔ - начатый фильм ждет, пока вы один раз нажмете кнопку воспроизведения | ✔                    | ✘                          | ✘                      | ✔                                      |
| Приложение для Android-телефона, встроенный плеер (по умолчанию) | ✘                                                                       | ✔                    | –                          | –                      | –                                      |
| Колонки и AV-ресиверы через DLNA (например, Sonos, Denon)        | ✔                                                                       | частично, см. ниже   | ✔                          | еще не проверено       | частично                               |
| Jellify (музыкальное приложение другого разработчика)            | ✘ - не поддерживает соединение для команд                               | ✔ (еще не проверено) | –                          | –                      | –                                      |

На Android-телефоне переключитесь на веб-плеер в настройках приложения.

### Колонки через DLNA

Запуск, плейлисты и громкость работают. В статусе есть два пробела, которые возникают из-за Jellyfin - их можно увидеть и в приложениях Jellyfin:

- **Пауза и остановка:** Jellyfin не всегда замечает, что устройство DLNA поставлено на паузу или остановлено, и продолжает отсчет времени. Поэтому после паузы или остановки, отправленной адаптером, адаптер сам показывает `pause` или `stop`, пока вы не нажмете воспроизведение, следующий / предыдущий трек или не запустите что-то новое. Кнопка `playPause` переключается на основе этого состояния. Пауза, установленная на самой колонке или в ее собственном приложении, никем не отслеживается.
- **Название после «следующего»:** на некоторых устройствах (например, Denon) Jellyfin сообщает название и обложку новой песни с опозданием.

Если вы хотите всегда видеть точное состояние устройства, используйте для отображения адаптер производителя (например, heos, denon или sonos). Адаптер Jellyfin тогда останется для запуска вашей музыки.

## Полезно знать.

- **Одно устройство, два подключения:** приложения для телефона, планшета и телевизора подключаются к серверу дважды (приложение и плеер). Адаптер объединяет оба подключения в одно устройство: вы видите то, что показывает плеер, а команды отправляются в приложение.
- **Команды отправляются только в том случае, если приложение принимает их в данный момент.** В противном случае в журнале появляется короткая запись. Приложения на телефонах и планшетах принимают команды только тогда, когда находятся на переднем плане. После открытия приложения может пройти до минуты, прежде чем `info.remoteControl` изменится на `true`.
- **Сообщения:** приложения телевизоров скрывают сообщение с указанным временем показа через 2-3 секунды. В браузере сообщение без времени показа остается, пока вы его не закроете.
- **Старые устройства никогда не удаляются автоматически**, поэтому ваши скрипты и ссылки VIS сохраняются, даже если устройство какое-то время выключено. Удаляйте устройства, которые вам больше не нужны, на вкладке **Объекты**; устройство, которое все еще подключено, будет создано заново через несколько секунд. Опция "Показывать только устройства, которыми можно управлять" также не удаляет существующие устройства.

## Вопросы и проблемы

| Сообщение в журнале или состояние                                        | Что делать                                                                                                                                                             |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Сервер Jellyfin отклонил ключ API                                        | проверьте ключ или создайте новый в панели управления Jellyfin                                                                                                         |
| Jellyfin не найден по этому адресу                                       | проверьте адрес и порт - если сервер работает за обратным прокси, также путь                                                                                           |
| Нет доступа к серверу Jellyfin                                           | Запущен ли сервер и доступен ли он с компьютера, на котором работает ioBroker? Адаптер продолжает попытки и подключается сам, как только сервер снова станет доступен. |
| Jellyfin … не поддерживается                                             | обновите сервер до версии 12 или новее                                                                                                                                 |
| … не отправлено - устройство не принимает …                              | приложение сейчас не принимает команды: откройте его или переведите на передний план                                                                                   |
| ничего не найдено по запросу "…"                                         | проверьте написание. Поиск охватывает библиотеки пользователя, вошедшего в приложение                                                                                  |
| "…" не содержит записей                                                  | плейлист пуст. После перемещения файлов Jellyfin присваивает им новые идентификаторы - заполните плейлист заново                                                       |
| устройство показывает `remoteControl` = `false`, хотя приложение открыто | подождите немного; если это не помогает, перезапустите приложение или выйдите из учетной записи и войдите снова                                                        |
| устройство показывает `reachable` = `false`                              | приложение закрыто или устройство выключено. Как только приложение снова подключится, все обновится автоматически                                                      |

**Значение не меняется, хотя устройство делает то, что должно:** установите уровень журнала экземпляра на _debug_. Тогда в журнале для каждого изменения появляется строка `Jellyfin reports …` с тем, что сообщает Jellyfin. Если, например, там нет паузы, значит, она до Jellyfin не дошла.

Что-то другое? Пожалуйста, создайте [issue](https://github.com/Schimi1983/ioBroker.jellyfin/issues) с журналом (уровень журнала _debug_) и сообщите, какое приложение Jellyfin на каком устройстве вы использовали.

<details>
<summary>For advanced users</summary>

### Все состояния устройства

| Состояние                                                                                                                                | Тип        | Доступ        | Описание                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `info.name`                                                                                                                              | нить       | читать        | название устройства                                                                                                                 |
| `info.client` / `info.version`                                                                                                           | нить       | читать        | приложение и версия                                                                                                                 |
| `info.user`                                                                                                                              | нить       | читать        | Пользователь Jellyfin                                                                                                               |
| `info.reachable`                                                                                                                         | логический | читать        | Сессия существует на сервере                                                                                                        |
| `info.unreachable`                                                                                                                       | логический | читать        | противоположность `info.reachable` (для списков vis, iot и device)                                                                  |
| `info.remoteControl`                                                                                                                     | логический | читать        | В данный момент сессия принимает команды.                                                                                           |
| `info.lastActivity`                                                                                                                      | число      | читать        | Последняя активность (временная метка в мс)                                                                                         |
| `media.state`                                                                                                                            | нить       | читать        | `play`, `pause`, `stop`                                                                                                             |
| `media.title`, `media.type`, `media.series`, `media.season`, `media.episode`, `media.artist`, `media.album`, `media.genre`, `media.year` | нить       | читать        | текущий товар                                                                                                                       |
| `media.cover`                                                                                                                            | нить       | читать        | URL обложки (вход в систему не требуется)                                                                                           |
| `media.duration` / `media.elapsed`                                                                                                       | число (ы)  | читать        | длительность и позиция (считаются локально между сообщениями сервера)                                                               |
| `media.seek`                                                                                                                             | число (%)  | чтение/запись | позицию в процентах, написать для перехода                                                                                          |
| `media.volume`                                                                                                                           | число (%)  | чтение/запись | объем (заполняется только в том случае, если приложение сообщает о своем объеме)                                                    |
| `media.mute`                                                                                                                             | логический | чтение/запись | Отключить звук (заполняется только в том случае, если приложение сообщает о его громкости)                                          |
| `media.repeat`                                                                                                                           | число      | чтение/запись | `0` выключенный, `1` все, `2` один (заполняется только если приложение это поддерживает)                                            |
| `media.shuffle`                                                                                                                          | логический | чтение/запись | порядок случайного воспроизведения текущей очереди вкл/выкл (заполняется только если приложение поддерживает это, например браузер) |
| `media.itemId`                                                                                                                           | нить       | читать        | Идентификатор Jellyfin текущего элемента                                                                                            |
| `command.*`                                                                                                                              | логический | писать        | кнопки                                                                                                                              |
| `command.playTitle`                                                                                                                      | нить       | чтение/запись | название (поиск, предпочтительно точное совпадение; также находит плейлисты, альбомы и исполнителей) или ID элемента Jellyfin       |
| `command.playPlaylist`                                                                                                                   | нить       | чтение/запись | название или id плейлиста; список значений содержит все плейлисты всех пользователей, обновляется каждые 10 минут                   |
| `command.playAlbum`                                                                                                                      | нить       | чтение/запись | название или id альбома, песни в порядке следования в альбоме                                                                       |
| `command.playArtist`                                                                                                                     | нить       | чтение/запись | название или id исполнителя, все песни по альбомам и номерам треков                                                                 |
| `command.playShuffled`                                                                                                                   | нить       | чтение/запись | название или id плейлиста, альбома, исполнителя или серии - в случайном порядке                                                     |
| `command.message`                                                                                                                        | нить       | чтение/запись | текст или JSON `{"text":"…","header":"…","timeoutMs":5000}`                                                                         |
| `command.generalCommand`                                                                                                                 | нить       | чтение/запись | любая команда Jellyfin, например `GoHome` или `{"Name":"SetVolume","Arguments":{"Volume":"30"}}`                                    |

Состояния сервера: `server.name`, `server.version`, `server.updateAvailable`, `server.restartPending`, `server.activeDevices`, `server.playingDevices`, `server.playlists` (JSON `[{"id":"…","name":"…","count":12}]`), `server.refreshLibrary` (кнопка).

Идентификаторы устройств: браузеры используют свой собственный (сокращенный) идентификатор; приложения идентифицируются по названию приложения, имени устройства и имени пользователя (16-символьный хеш), поэтому оба подключения приложения завершаются на одном и том же устройстве.

### Сценарии

```typescript
const tv = 'jellyfin.0.<device>';

// pause when the doorbell rings
on({ id: 'doorbell.0.ring', val: true }, () => setState(`${tv}.command.pause`, true));

// start a playlist in the morning, shuffled
schedule('0 7 * * 1-5', () => setState(`${tv}.command.playShuffled`, 'Good morning'));

// start an album
setState(`${tv}.command.playAlbum`, 'Thriller');

// message on all devices that can show messages
sendTo('jellyfin.0', 'message', { text: 'Someone is at the door', header: 'Doorbell' });
// message on one device (object id or part of the device name)
sendTo('jellyfin.0', 'message', { text: 'Dinner is ready', device: 'SHIELD' }, res => log(JSON.stringify(res)));
```

Ответ для `sendTo` - `{ sent: <number of devices>, errors: [...] }`. В Blockly используйте блок _control_ с такими же состояниями.

### Экспертные настройки

Отображаются в настройках экземпляра при включенном экспертном режиме: интервал обновления (как часто сервер отправляет статус воспроизведения, по умолчанию 5 с), высота обложки (по умолчанию 300 пикселей, 0 = исходный размер) и таймаут запроса (по умолчанию 10 с).

</details>

## Отказ от ответственности

Jellyfin — это проект свободного программного обеспечения. Данный адаптер не связан с проектом Jellyfin и не поддерживается им. Логотип Jellyfin является собственностью авторов Jellyfin ( [jellyfin-ux](https://github.com/jellyfin/jellyfin-ux) ) и распространяется по лицензии [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) .

## Поддерживать

Адаптер бесплатен и останется бесплатным. Если он вам полезен и вы хотите выразить благодарность, вы можете поддержать разработку:

Сообщения об ошибках и предложения в разделе ["Проблемы"](https://github.com/Schimi1983/ioBroker.jellyfin/issues) также очень помогают.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.5.0 (2026-12-24)

- (Schimi1983) The adapter can no longer be installed directly from GitHub, only from the ioBroker repository or npm; updates in the admin work as before
- (Schimi1983) Commands that cannot be carried out (app closed, nothing found, invalid text) are now acknowledged as well instead of staying open; the reason is in the log
- (Schimi1983) An invalid or empty value for `media.volume` or `media.seek` no longer sets the volume to 0 or jumps to the start
- (Schimi1983) If the server cannot be reached when the adapter starts, all devices are shown as not connected instead of keeping the old playback state
- (Schimi1983) A connection that was lost without notice (server crashed, network gone) is detected after about two minutes and set up again
- (Schimi1983) Devices deleted in the Objects tab are created completely when their app is connected again
- (Schimi1983) `sendTo` with an unknown command is answered with an error

### 0.4.0 (2026-12-12)

- (Schimi1983) New state `info.unreachable` per device (opposite of `info.reachable`), so vis, iot and device lists detect offline devices (closes #14)

### 0.3.1 (2026-11-30)

- (Schimi1983) Playlists on DLNA speakers did not start (server answered 400, the DLNA session has no user) – the playlist is now read as its owner
- (Schimi1983) DLNA speakers: `stop` is shown after a stop sent by the adapter, and `playPause` switches between pause and play based on the shown state

### 0.3.0 (2026-11-29)

- (Schimi1983) Playlists keep their order: the adapter sends the songs of playlists, albums and artists itself (Jellyfin sorted them by name)
- (Schimi1983) New `command.playAlbum` and `command.playArtist`; `command.playTitle` also finds artists
- (Schimi1983) DLNA speakers (Sonos, Denon …): after a pause sent by the adapter the state shows `pause`, because Jellyfin does not notice it
- (Schimi1983) README reworked: start something (table), while playing, DLNA speakers, more log messages explained
- (Schimi1983) Update of @iobroker/testing to 6.3.4 (#12)
- (Schimi1983) `media.shuffle` switches the random order of the current queue on and off (role `media.mode.shuffle`, only for apps that support it, e.g. the browser) (#9)

### 0.2.0 (2026-11-28)

- (Schimi1983) Start playlists: `command.playPlaylist` (with a selection list of all playlists), `command.playShuffled` (playlist, album, artist or series in random order) and `server.playlists`; `command.playTitle` also finds playlists (#8)
- (Schimi1983) README rewritten: setup, everyday use, music and playlists, remote control in VIS, which devices work how
- (Schimi1983) With log level "debug" the adapter logs what Jellyfin reports for each device (play/pause, position, volume, mute) whenever it changes - helps to find out whether a wrong state comes from Jellyfin or from the adapter

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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