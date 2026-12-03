---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.cameras/README.md
title: ioBroker.cameras
hash: ngVDK0Yd0SmLAuUUnk6u8ylv1spj29Y8WTkPNgbBmys=
---
![Логотип](../../../en/adapterref/iobroker.cameras/admin/cameras.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.cameras.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.cameras.svg)
![Статус зависимостей](https://img.shields.io/david/ioBroker/iobroker.cameras.svg)
![Известные уязвимости](https://snyk.io/test/github/ioBroker/ioBroker.cameras/badge.svg)
![NPM](https://nodei.co/npm/iobroker.cameras.png?downloads=true)
![Travis-CI](https://img.shields.io/travis/ioBroker/ioBroker.cameras/master.svg)

# ioBroker.cameras

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Адаптер IP-камер для ioBroker

Вы можете интегрировать свои веб- и IP-камеры в vis и другие визуализации.
Если вы настроите камеру с именем `cam1`, она будет доступна на веб-сервере по адресу `http(s)://iobroker-IP:8082/cameras.0/cam1`.

**Используйте именно этот URL - без расширения файла.** Каждый запрос к нему получает новый кадр с камеры, поэтому периодическое обновление даёт вам живое изображение.

Кроме того, адаптер сохраняет последний кадр в виде файла по пути `cameras.0/cam1.jpg`, который веб-сервер также отдаёт по адресу `http(s)://iobroker-IP:8082/cameras.0/cam1.jpg`. Этот файл перезаписывается только при запуске адаптера и при обработке каждого сообщения `image` - он **не** обновляется при запросе к нему. Поэтому если указать виджет на `.jpg`, он будет показывать изображение, которое никогда не обновляется, независимо от того, какой интервал обновления настроен.

Кроме того, изображение можно запросить через сообщение:

```js
sendTo('cameras.0', 'image', {
    name: 'cam1', 
    width: 100, // optional 
    height: 50, // optional
    angle: 90,   // optional
    noCache: true // optional, if you want to get the image not from cache
}, result => {
    const img = 'data:' + result.contentType + ';base64,' + result.data;
    console.log('Show image: ' + img);    
}); 
```

Результат всегда в формате `jpg`.

### Сообщения для скриптов и агентов искусственного интеллекта.

`sendTo('cameras.0', 'help', {}, result => ...)` отвечает `{ help, commands }`: описанием всех сообщений для ИИ-агентов (например, ioBroker.pi-agent) и авторов скриптов, а также списком всех команд, каждая с `write: true`, если она имеет эффект, выходящий за рамки возврата информации.

`getCameras` и `snapshot {camera, width?, height?, fileName?}` аналогичны `list` и `image` в той форме, которую используют другие адаптеры камер: `{cameras: [{id, name}]}` и `{data, contentType}`, где камера задаётся по имени или описанию; ошибки возвращаются как `{error, reason}`.

### Виджеты vis-2

Адаптер добавляет два виджета для vis-2: **Polling Camera** загружает новый кадр с заданным интервалом (снимок), **RTSP Camera** показывает живой поток. Выберите камеру в виджете по её экземпляру и имени, например, `0/cam1`. Нажатие на изображение открывает его в диалоговом окне, при необходимости со второй камерой более высокого разрешения.

![Виджеты vis-2](../../../en/adapterref/iobroker.cameras/img/vis2-widget-cameras.jpg)

### Веб-компоненты

Для Aura, admin и любого другого хоста [веб-компонентов ioBroker](https://github.com/ioBroker/web-components) адаптер также добавляет оба изображения как веб-компоненты (`common.webComponents`, файлы в `admin/webcomponents/`). Они носят названия виджетов ioBroker.devices, поэтому vis-2 и devices вместо них показывают собственный виджет там, где он имеет то же название.

| Ярлык                  | Имя             | Шоу                                                                                                                                                        |
| ---------------------- | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `iob-cameras-rtsp`     | RTSP Camera     | изображение с камеры, запрашивается заново сразу после получения: самый новый кадр, пока адаптер и так ведёт поток с камеры, иначе каждый раз новый снимок |
| `iob-cameras-snapshot` | Snapshot Camera | новое изображение с заданным интервалом                                                                                                                    |

Настройки обоих: камера (состояние камеры, например, `cameras.0.cam1.running`), название, которое показывается над изображением, ширина, до которой адаптер масштабирует изображение (по умолчанию 640, 0 - размер камеры; диалог требует не менее 1280), и поворот. У Snapshot Camera есть также интервал опроса, "Bypass cache", другая камера для диалога (например, та же в более высоком разрешении) и интервал опроса в диалоге. Нажатие на изображение открывает его крупно в диалоговом окне хоста.

Оба получают изображение с помощью сообщения `image` через соединение хоста, поэтому они работают на страницах admin, а также web, и запрашивают изображения только пока они видны.

### Отправка изображения в мессенджер

`result.data` - это JPEG в виде строки base64, поэтому его нельзя напрямую передать в мессенджер. Сначала преобразуйте его в `Buffer` или файл. В скрипте адаптера javascript (также доступно из Blockly через блок _Javascript function_):

```js
sendTo('cameras.0', 'image', { name: 'cam1' }, result => {
    if (result.error) {
        log(`Cannot get image: ${result.error}`, 'warn');
        return;
    }
    const image = Buffer.from(result.data, 'base64');

    // Telegram accepts the buffer directly
    sendTo('telegram.0', 'send', { text: image, type: 'photo', caption: 'cam1' });

    // Every other adapter gets a file path, e.g. pushover, signal or email attachments
    const fileName = createTempFile('cam1.jpg', image);
    sendTo('pushover.0', 'send', { message: 'cam1', file: fileName });
});
```

Поддерживаемые камеры:

- Более 50 производителей со списками моделей, например, Hikvision, Dahua, Axis, Reolink (включая E1 Pro), Foscam, TP-Link/Tapo
- `Eufy` через адаптер `eusec`
- `UniFi Protect` - любая камера, управляемая консолью или NVR UniFi, см. ниже
- [HiKam](https://support.hikam.de/support/solutions/articles/16000070656-zugriff-auf-kameras-der-2-generation-via-onvif-f%C3%BCr-s6-q8-a7-2-generation-) второго и третьего поколения через ONVIF (для S6, Q8, A7 2-го поколения), A7 Pro, A9
- [WIWICam M1 через адаптер HiKam](https://www.wiwacam.com/de/mw1-minikamera-kurzanleitung-und-faq/)
- RTSP Native - если ваша камера поддерживает протокол RTSP
- Снимки через HTTP URL - если вы можете получить снимок с камеры по URL

### Добавление камеры

Диалог сначала запрашивает **производителя**. Затем он показывает только подходящие варианты:

- **Universal (custom URL / RTSP)** для URL снимка (с базовой аутентификацией или без неё) или потока RTSP. Поток RTSP принимает всю ссылку целиком, например, `rtsp://192.168.1.10:554/stream1` или `rtsps://...`; логин из ссылки переносится в поля пользователя и пароля.
- Производитель, имеющий собственную реализацию (Eufy, HiKam, INSTAR, UniFi Protect), предлагает её как _Connection_ рядом со списком моделей там, где у производителя он есть.
- Все остальные производители ведут к своему списку моделей. Основное поле - это **путь потока**: список показывает пути производителя, отсортированные по количеству моделей, которые их используют, поэтому нужный обычно находится среди первых. _Search model_ необязательно и лишь сужает список. Можно также ввести собственный путь.

Сохранённая конфигурация сохраняет свой формат, существующие камеры отображаются с их производителем. Прежний тип `Reolink E1` устарел: он по-прежнему работает, но больше не предлагается для новых камер, а его диалог одним нажатием преобразует его в список моделей `Reolink`.

### UniFi Protect

Protect ретранслирует каждую камеру через консоль, поэтому адрес - это адрес консоли (или NVR), а не камеры. Вместо учетных данных ссылка потока содержит токен: `rtsp://<console>:7447/<token>` или `rtsps://<console>:7441/<token>?enableSrtp`. Сам Protect всегда использует эти два порта. Поле _RTSP port_ нужно только в том случае, если к консоли обращаются через проброс портов или прокси; если оно пустое, оно следует настройке RTSPS.

Есть два способа настроить камеру:

- **С ключом API** (Protect 5.3 или новее): создайте ключ в разделе _UniFi OS → Settings → Control Plane → Integrations_, введите его вместе с IP-адресом консоли и нажмите _Load cameras_. Токен затем считывается из Protect при каждом запуске, а снимки делает сам Protect (примерно за 0,3 с, `ffmpeg` не нужен). Если для выбранного качества в Protect еще нет потока RTSP, адаптер его включает - так же, как включение "RTSP" для камеры в интерфейсе Protect.
- **Только с токеном**: включите RTSP для камеры в Protect и вставьте ссылку (или только её последнюю часть) в _Stream token_. Снимки тогда декодируются из потока с помощью `ffmpeg`.

**Рекомендуется: укажите оба.** Ключ API поддерживает токен в актуальном состоянии: Protect выпускает новый токен, когда RTSP выключают и снова включают или камеру добавляют заново, а токен, введенный вручную, после этого перестает работать, пока его не заменят. Токен остается запасным вариантом: если API недоступен или ключ был удален, поток используется с настроенным токеном, а снимки поступают из `ffmpeg`.

Используйте **только токен**, если не хотите передавать ioBroker ключ API: ключ открывает весь API Protect, все камеры и их настройки, тогда как токен дает доступ на чтение только к одному потоку, - или если ваш Protect старее 5.3. В обоих случаях живой поток использует RTSP/RTSPS с токеном; ключ влияет только на снимки и на то, как получается токен.

Консоль использует самоподписанный сертификат, который в этих запросах не проверяется. Многие камеры Protect передают H.265; снимки берутся только из ключевых кадров, иначе первое изображение будет серой областью. API снимков Protect знает только высокое и низкое разрешение, поэтому _medium_ использует высокое.

### Eufy

Если установлен адаптер [eusec](https://github.com/bropat/ioBroker.eusec), в диалоге перечисляются его камеры и дверные звонки по именам из приложения Eufy:

- Камера **с собственным RTSP** использует ссылку, которую `eusec` предоставляет в `rtsp_stream_url`. RTSP для нее включается автоматически; если ссылка не появляется, включите RTSP для камеры в приложении Eufy.
- Камера **без RTSP** (многие аккумуляторные камеры) помечается как _live via station_: для получения изображения адаптер нажимает `start_stream` у `eusec`, который передает поток с камеры через станцию в собственный go2rtc, и берет снимок оттуда. Первое изображение занимает несколько секунд, а аккумуляторная камера каждый раз пробуждается. `eusec` завершает поток по истечении её _max. livestream duration_; изображения в течение этого времени не будят камеру повторно. Такая камера пробуждается только по запросу - в отличие от всех остальных типов она не получает изображения при запуске адаптера, что стоило бы заряда батареи при каждом перезапуске. RTSP-сервер go2rtc в `eusec` не должен требовать входа - его пароль является защищенной настройкой `eusec`, которую другие адаптеры не могут прочитать.

Без `eusec` камеру с RTSP можно указать по её IP-адресу.

### URL-изображение

Это обычный URL-запрос, в котором все параметры находятся в URL. Например, `http://mycam/snapshot.jpg`

### URL-изображение с базовой аутентификацией

Это URL-запрос изображения, в котором все параметры находятся в URL, но можно передать учетные данные для базовой аутентификации. Например, `http://mycam/snapshot.jpg`

Оба типа URL, а также HTTP-пути в списках моделей, также принимают **поток MJPEG** (`multipart/x-mixed-replace`, часто `.../video.mjpg` или `.../mjpg/video.cgi`): берется его первый кадр, после чего соединение закрывается, `ffmpeg` не нужен. Видеопоток по HTTP (ASF, MP4, ...) таким способом декодировать нельзя; запрос сразу завершается ошибкой с подсказкой использовать URL снимка или RTSP-URL камеры.

### FFmpeg

Если вы хотите получать снимки с камер RTSP, можно использовать `ffmpeg`. Вам нужно установить `ffmpeg` в своей системе:

- В Windows уже есть готовая сборка `ffmpeg`, и ничего скачивать не нужно. (Версия для Windows взята отсюда: <https://www.gyan.dev/ffmpeg/builds/ffmpeg-git-full.7z>)
- Linux: `sudo apt-get install ffmpeg -y`

Многие камеры передают H.265. Если подключение происходит между двумя ключевыми кадрами, `ffmpeg` декодирует первое изображение как однотонную серую область. Адаптер распознает такой кадр, заново получает снимок с ключевого кадра и сохраняет этот режим для камеры на время работы (в журнале появляется соответствующая запись). Опция _Key frames only_ в экспертных настройках типа RTSP задает этот режим постоянно.

Как обновить версию `ffmpeg` для Windows:

- Скачайте файл <https://www.gyan.dev/ffmpeg/builds/ffmpeg-git-full.7z>
- Распакуйте `bin/ffmpeg.exe`
- Переименуйте `ffmpeg.exe` в `win-ffmpeg.exe`
- Заархивируйте `win-ffmpeg.exe` в `win-ffmpeg.zip`
- Поместите `win-ffmpeg.zip` в корень этого репозитория
- Выполните `win-ffmpeg.exe --version`, чтобы получить версию, и сохраните её в константу `WIN_FFMPEG_VERSION` файла `main.ts` (например, `2025-02-02-git-957eb2323a-full_build-www.gyan.dev`)

Вот пример того, как добавить Reolink E1:

![rtsp](../../../en/adapterref/iobroker.cameras/img/rtsp.png)

### Ezviz - Как снова включить RTSP для камер EZVIZ

По какой-то причине EZVIZ решила отключить RTSP для своих камер:

- Откройте приложение EZVIZ и перейдите: Profile / Settings / Lan Live View
- Запустите сканирование, затем выберите камеру:
- Войдите, используя пароль камеры (пароль по умолчанию указан на наклейке на камере)
- Нажмите значок настроек и выберите Local Service Settings
- Включите RTSP

## Как добавить новую камеру (для разработчиков)

### Простой способ: новый производитель для универсального типа

Большинству камер не требуется никакой код. Тип `universal` управляется файлами данных в `src-admin/public/data/`, которые генерируются на основе ispyconnect.com:

1. Добавьте производителя в карту `MANUFACTURERS` в начале `tools/parser.js`
2. Запустите `node tools/parser.js <manufacturer>` - это записывает `src-admin/public/data/<manufacturer>.json` и обновляет `manufacturers.json`
3. Запустите `node tools/logos.js`, чтобы добавить логотип. Он использует фирменный знак из `simple-icons`, если в этой коллекции есть производитель, в противном случае генерирует монограмму. Чтобы вместо этого использовать настоящий логотип, просто поместите `<manufacturer>.svg`, `.png` или `.jpg` в `src-admin/public/data/` - существующие файлы никогда не перезаписываются (если не указан `--force`)

После этого новый производитель появится в списке производителей в диалоге камеры.

Порт строки переносится только в том случае, если камера, по всей видимости, слушает этот порт сразу после установки (`PLAUSIBLE_PORTS` в `tools/parser.js`). `ispyconnect` сохраняет тот порт, на котором отправитель достиг своей камеры, который часто является пробросом порта на роутере, и он не должен становиться портом по умолчанию для каждого владельца модели. Всё остальное записывается как `0`, поэтому диалог предлагает 80 или 554 соотв. - и поле порта в любом случае можно изменить там.

### Отдельный тип камеры

Нужно только тогда, когда камере требуется собственная логика. Создайте Pull Request со следующим:

- `src/types.d.ts` - добавьте ключ в объединение `CameraType`, добавьте интерфейс `CameraConfigMyCam extends CameraConfig` и добавьте его в объединение `CameraConfigAny`
- `src/cameras/MyCamCamera.ts` - расширьте `GenericCamera` для простого HTTP-снимка или `GenericRtspCamera` для RTSP (заполните `this.settings` и `this.decodedPassword` в `init()` перед вызовом `super.init()`)
- `src/cameras/Factory.ts` - добавьте `case` для нового типа
- `src-admin/src/Types/MyCam.tsx` - диалог конфигурации, расширяющий `ConfigGeneric`
- `src-admin/src/Tabs/Cameras.tsx` - импортируйте диалог и добавьте его в структуру `TYPES`, например `mycam: { Config: MyCamConfig as unknown as IConfigGeneric, name: 'MyCam' },`. Ключ должен быть идентичен `type`, используемому в бэкенде.
- `src-admin/src/Components/TypeSelector.tsx` - добавьте тип в `DEDICATED` в разделе его производителя (id списка моделей, если он есть), иначе диалог его не предложит. Тип, который заменяется другим, получает `deprecated: true`: существующие камеры продолжают работать, новые не могут его выбрать
- Добавьте новые метки во все файлы в `src-admin/src/i18n/`

### go2rtc (необязательно)

Если в настройках включена опция `go2rtc`, локальный процесс [go2rtc](https://github.com/AlexxIT/go2rtc) заменяет процессы `ffmpeg`: один на каждый снимок в адаптере и один на каждую камеру в веб-расширении. go2rtc держит одно соединение на камеру и обслуживает все потребители через него.

go2rtc привязывает свой API к `127.0.0.1` и никогда не доступен браузеру напрямую. Весь доступ проходит через адаптер `web`, поэтому используются та же аутентификация и та же схема http/https, что и в остальной части ioBroker - никакой дополнительный порт открывать не нужно. Помимо существующего веб-сокета, каждая камера также предлагает `/<instance>/<camera>/stream.mjpeg`, который можно использовать в обычном `<img src="...">`.

Если исполняемый файл не найден или не запускается, адаптер прозрачно переключается на `ffmpeg`.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
* (@hdering) Added: README shows how to send the image of the `image` message to Telegram or another messenger (#78)
* (@GermanBluefox) Fixed issues reported by the repository checker (#332)
-->

## Changelog
### 3.6.0 (2026-11-23)
* (@GermanBluefox) Fixed: the message `image` answers the text of an error (e.g. a timeout of the camera) instead of an empty `error` object
* (@GermanBluefox) Added the standard commands of the shared catalog: camera.getCameras (`getCameras`), camera.snapshot (`snapshot`)

### 3.5.0 (2026-11-19)
* (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 3.4.0 (2026-11-08)
* (@GermanBluefox) Added web components `iob-cameras-rtsp` and `iob-cameras-snapshot` for Aura and other hosts (`common.webComponents`)

### 3.3.1 (2026-11-05)
* (@GermanBluefox) ioBroker.web can stop the web extension and start it again with new settings instead of restarting itself (`supportsHotReload`, with a version of web that supports it). When it is stopped, the web extension now also closes the live streams and WebRTC connections of the browsers and removes its web socket routes

### 3.3.0 (2026-10-16)
* (@GermanBluefox) Migrated widgets to React 19 - vis-2 >= 2.20.0 is required, if installed

## License
MIT License

Copyright (c) 2020-2026 bluefox <dogafox@gmail.com>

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