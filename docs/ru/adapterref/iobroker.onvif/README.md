---
chapters: {"pages":{"en/adapterref/iobroker.onvif/README.md":{"title":{"en":"ioBroker.onvif"},"content":"en/adapterref/iobroker.onvif/README.md"},"en/adapterref/iobroker.onvif/README-de.md":{"title":{"en":"ioBroker.onvif"},"content":"en/adapterref/iobroker.onvif/README-de.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.onvif/README.md
title: ioBroker.onvif
hash: /dmoQU9FYRERhXOfA1uX2EHSjtQI9ClLaqHjWUVUl1E=
---
![Логотип](../../../en/adapterref/iobroker.onvif/admin/onvif.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.onvif.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.onvif.svg)
![Количество установок](https://iobroker.live/badges/onvif-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/onvif-stable.svg)
![NPM](https://nodei.co/npm/iobroker.onvif.png?downloads=true)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.onvif/workflows/Test%20and%20Release/badge.svg)

# ioBroker.onvif

## ONVIF-адаптер для ioBroker

**Адаптер для ONVIF-камер**

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также инструкции по отключению отправки сообщений об ошибках см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

[zur deutschen Dokumentation](/#/docs/adapterref/iobroker.onvif/README-de.md)

## Добавить камеры

### Открытие:

При каждом запуске адаптера выполняется поиск с использованием имени пользователя и пароля, введенных в настройках, и предпринимается попытка входа в камеру. Если камера еще не добавлена в раздел «Объекты».

Обнаружение можно выполнить вручную в настройках. Если у камер разные учетные данные, вам нужно будет ввести их и выполнить обнаружение. В журнале вы увидите подробности процесса.

Для того чтобы камера снова была обнаружена, её достаточно просто удалить в разделе «Объекты».

### Ручной поиск

Если функция обнаружения не работает, поиск камер можно выполнить вручную. Для этого необходимо ввести диапазон IP-адресов и портов и выполнить поиск вручную. В журнале можно увидеть подробности процесса.

### Игнорируйте камеры

Камеры, IP-адрес которых указан в параметре "Игнорировать камеры с этими IP-адресами" (разделенные запятыми), никогда не взаимодействуют с адаптером. Это относится к обнаружению, ручному поиску и камерам, уже созданным в разделе "Объекты".

### Учетные данные и пароли

Вместо ввода имени пользователя и пароля вы можете выбрать учетные данные из централизованного хранилища учетных данных admin (Настройки → Учетные данные, admin 7.9.0 или новее) в настройках. Учетные данные с логином и паролем передают и то, и другое; учетные данные только с ключом передают пароль, а имя пользователя берется из настроек. Камера, найденная с учетными данными, сохраняет только свой ID, поэтому измененный пароль используется всеми этими камерами: экземпляр перезапускается при изменении учетных данных, которые используются.

Все пароли хранятся в зашифрованном виде: пароль из настроек (как `pass`) и пароль каждой камеры (в собственной записи ее устройства). Открытые пароли версии 1.x шифруются при первом запуске: экземпляр перезапускается один раз. URL-адреса потоков в собственных данных камеры больше не содержат пароля; адаптер добавляет его, когда ffmpeg использует эти адреса.

### Диспетчер устройств

Вкладка «Камеры» в настройках (и диспетчер устройств admin) показывает все камеры: актуальное изображение на карточке каждой подключенной камеры (камеры без URL снимка получают его через ffmpeg, поэтому только по запросу), а в подробностях - живой просмотр (одно изображение за другим) с URL потоков без пароля, например для go2rtc. Там же можно обнаружить камеры, добавить камеру по ее IP-адресу, изменить имя пользователя и пароль (или учетные данные) камеры, заново прочитать ее информацию и удалить камеру.

У PTZ-камеры живой просмотр имеет элементы управления: стрелки (нажать и удерживать, также клавиши со стрелками), масштабирование, скорость, исходное положение и пресеты камеры. Исходное положение не отображается, если камера сообщает, что его нет (например, Reolink).

## Штаты

onvif.0.IP\_PORT.events События камеры, например, обнаружение движения. Иногда для просмотра события необходимо его инициировать.

onvif.0.IP\_PORT.general Общая информация о камерах

Информация о камере обновляется только при запуске адаптера или при удаленном обновлении (refresh). onvif.0.IP\_PORT.infos

URL видео и снимков экрана:

onvif.0.IP\_PORT.infos.streamUris.MediaProfile\_Channel1\_MainStream.snapshotUrl.uri

onvif.0.IP\_PORT.remote Управление камерой

onvif.0.IP\_PORT.remote.Refresh Обновление информационных данных

onvif.0.IP\_PORT.remote.gotoHomePosition Установить PTZ-камеру в исходное положение

onvif.0.IP\_PORT.remote.gotoPreset Выбор номера пресета PTZ-камеры (пресеты камеры предлагаются как значения)

onvif.0.IP\_PORT.remote.snapshot Сохранить снимок в onvif.0.IP\_PORT.snapshot

Только для PTZ-камер:

onvif.0.IP\_PORT.remote.ptzLeft, ptzRight, ptzUp, ptzDown, ptzZoomIn, ptzZoomOut Переместить камеру на один шаг (кнопка)

onvif.0.IP\_PORT.remote.ptzSpeed Скорость одного шага, от 0.05 до 1 (по умолчанию 0.5)

onvif.0.IP\_PORT.remote.ptzStep Длительность одного шага в мс, от 100 до 5000 (по умолчанию 500)

onvif.0.IP\_PORT.remote.ptzStop Остановить движение

onvif.0.IP\_PORT.remote.ptzSetPreset Сохранить текущее положение как новый пресет с указанным здесь именем

## Сообщение

Адаптер получает сообщение "снимок" и возвращает изображение.

```javascript
sendTo('onvif.0', 'snapshot', '192_168_178_100_80', (result) => {
  if (result) {
    sendTo('telegram.0', {
      text: result,

      type: 'photo',

      caption: 'camera2',
    });
  }
});
```

Изображение представляет собой буфер, который поступает в скрипте в виде `{ type: 'Buffer', data: [...] }` (`Buffer.from(result.data)` Сообщение "getSnapshot" содержит `{ id: '192_168_178_100_80' }` ответы `{ img: { rawImage } }` с тем же буфером; с `{ id: '192_168_178_100_80', base64: true }` это отвечает `{ img: { base64 } }` Изображение JPEG представлено в виде строки base64.

Сообщение "getSnapshotDataUrl" с `{ id: '192_168_178_100_80' }` всегда возвращает изображение в виде `data:image/jpeg;base64,...` или `''`, если изображения нет (используется менеджером устройств).

Сообщение "ptz" перемещает PTZ-камеру и всегда отвечает `{ result }` или `{ error }`:

```javascript
// move to the right at half speed for 2 seconds (at most 10 s; "stop" ends it earlier)
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'move', x: 0.5, y: 0, zoom: 0, time: 2000 });
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'stop' });
// the presets: { result: [{ token: '1', name: 'Gate' }, ...], home: true } - home: false if the camera has no home
// position (its PTZ nodes say so); "home" is refused then
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'presets' }, (result) => log(result));
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'preset', preset: '1' });
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'home' });
sendTo('onvif.0', 'ptz', { id: '192_168_178_100_80', action: 'setPreset', name: 'Gate' });
```

`x` поворачивает по горизонтали (> 0 вправо), `y` наклоняет (> 0 вверх), `zoom` > 0 приближает; каждое значение от -1 до 1. Движение останавливается само по истечении `time`, поэтому потерянная команда "stop" не приведет камеру к ее концевому упору.

Сообщение "помощь" (`sendTo('onvif.0', 'help', {}, result => ...)` ответы `{ help, commands }`: описание всех сообщений и состояний для агентов ИИ (например, ioBroker.pi-agent) и авторов скриптов, а также список всех команд, каждая из которых содержит `write: true` если это оказывает влияние, выходящее за рамки простого возврата информации.

## Сообщение, отправленное через Telegram

```javascript
on('onvif.0.192_168_178_100_80.events.RuleEngine/CellMotionDetector/Motion', (obj) => {
  if (obj.state.val === true) {
    sendTo('onvif.0', 'snapshot', '192_168_178_100_80', (result) => {
      if (result) {
        sendTo('telegram.0', {
          text: result,

          type: 'photo',

          caption: 'Camera 2',
        });
      }
    });
  }
});
```

## Включить поток в визуализацию

Если потоковое изображение должно отображаться в Apple HomeKit, создайте камеру непосредственно в Yahka. Если это не сработает или требуется HKSV, установите Scrypted в Docker и добавьте камеру с ONVIF и плагином HomeKit.

## go2rtsp Docker

Поток обычно передается через RTSP. Преобразование через MotionEye очень ресурсоемко и сопровождается задержкой. Преобразование в WebRTC происходит быстрее и экономит ресурсы. Я рекомендую использовать [go2rtsp](https://github.com/AlexxIT/go2rtc) . Для этого необходимо создать Docker-образ из alexxit/go2rtc. <https://hub.docker.com/r/alexxit/go2rtc>

```
 image: alexxit/go2rtc
    network_mode: host # important for WebRTC, HomeKit, UDP cameras
    privileged: true # only for FFmpeg hardware transcoding
    restart: unless-stopped # autorestart on fail or config change from WebUI
    environment:
      - TZ=Europe/Berlin # timezone in logs
    volumes:
      - "~/go2rtc:/config" # folder for go2rtc.yaml file (edit from WebUI)
```

Необходимо указать в качестве пути /config том, а в качестве хоста — сеть.

Затем доступ к go2rtsp осуществляется через

```
http://IP:1984
```

Затем вы можете добавить поток. URL-адрес потока можно найти, например, в разделе `onvif.0.IP_PORT.infos.streamUris.ProfileName.live_stream_tcp.uri`

<img src="addgo.png" height="300">

### Вставить поток как iFrame

Добавить `iFrame` Вставьте виджет в Vis и используйте ссылку на поток от go2rtsp в качестве источника.

`http://192.168.178.1:1984/stream.html?src=camera&mode=webrtc`

## Rtsp2Web Docker

Альтернативным вариантом является Docker-контейнер [RTSPtoWeb](https://github.com/deepch/RTSPtoWeb) . Однако его настройка сложнее. Docker-контейнер необходимо создать по адресу ghcr.io/deepch/rtsptoweb:latest.

<details>

```
docker run --name rtsp-to-web -v /YOURPATHFORCONFIG:/config --network host ghcr.io/deepch/rtsptoweb:latest
```

Необходимо указать том для пути /config, а сеть должна быть настроена как хост.

Затем доступ к rtsptoweb можно получить через

```
http://IP:8083
```

Затем вы можете добавить поток. URL-адрес потока можно найти, например, в разделе `onvif.0.IP_PORT.infos.streamUris.ProfileName.live_stream_tcp.uri`

<img src="addstream.png" height="600">

### Затем нам понадобится идентификатор потока. Для этого отредактируйте поток и скопируйте идентификатор из URL-адреса.

`http://192.168.178.2:8083/pages/stream/edit/ddbdb583-9f80-4b61-bafa-613aa7a5daa5`

## Вставьте отдельный поток в визуализацию.

Затем выберите HTML-объект в виджете. После этого в поле HTML введите адрес rtsp2web-сервера с идентификатором потока:

<img src="html.png" height="150">

## **Если нужно добавить несколько потоков, `webrtc-url` и `webrtc-video` в html и script必须 заменить новым id, например `webrtc-url2` и `webrtc-video2` **

```html
<input
  type="hidden"
  name="webrtc-url"
  id="webrtc-url"
  value="http://192.168.0.2:8083/stream/ddbdb583-9f80-4b61-bafa-613aa7a5daa5/channel/0/webrtc"
/>

<video id="webrtc-video" autoplay muted playsinline controls style="max-width: 100%; max-height: 100%;"></video>
```

Добавьте этот скрипт в виджет в разделе «Скрипты»:

```javascript
setTimeout(function () {
  function startPlay(videoEl, url) {
    const webrtc = new RTCPeerConnection({
      iceServers: [
        {
          urls: ['stun:stun.l.google.com:19302'],
        },
      ],
      sdpSemantics: 'unified-plan',
    });
    webrtc.ontrack = function (event) {
      console.log(event.streams.length + ' track is delivered');
      videoEl.srcObject = event.streams[0];
      videoEl.play();
    };
    webrtc.addTransceiver('video', { direction: 'sendrecv' });
    webrtc.onnegotiationneeded = async function handleNegotiationNeeded() {
      const offer = await webrtc.createOffer();

      await webrtc.setLocalDescription(offer);

      fetch(url, {
        method: 'POST',
        body: new URLSearchParams({ data: btoa(webrtc.localDescription.sdp) }),
      })
        .then((response) => response.text())
        .then((data) => {
          try {
            webrtc.setRemoteDescription(new RTCSessionDescription({ type: 'answer', sdp: atob(data) }));
          } catch (e) {
            console.warn(e);
          }
        });
    };

    const webrtcSendChannel = webrtc.createDataChannel('rtsptowebSendChannel');
    webrtcSendChannel.onopen = (event) => {
      console.log(`${webrtcSendChannel.label} has opened`);
      webrtcSendChannel.send('ping');
    };
    webrtcSendChannel.onclose = (_event) => {
      console.log(`${webrtcSendChannel.label} has closed`);
      startPlay(videoEl, url);
    };
    webrtcSendChannel.onmessage = (event) => console.log(event.data);
  }

  const videoEl = document.querySelector('#webrtc-video');
  const webrtcUrl = document.querySelector('#webrtc-url').value;

  startPlay(videoEl, webrtcUrl);
}, 1000);
```

<img src="widgetskript.png" height="200">

## Все потоки отображаются в виде iFrame.

В качестве альтернативы вы также можете вставить обзор камеры в виде iframe: Добавить виджет `iFrame` и введите сервер rtsp2web в качестве источника:

`http://192.168.0.2:8083/pages/multiview/full?controls`

</details>

## поддержка FFMpeg

Если камера не поддерживает создание снимков, ffmpeg создаст снимок из потока RTSP.

## Веб-компонент "ONVIF camera" (vis-2, devices, Aura)

Адаптер поставляет веб-компонент `<iob-onvif-camera>` (`common.webComponents`): хосты веб-компонентов ioBroker (vis-2, devices, Aura, admin) предлагают его в своей палитре. Он показывает изображение камеры, одно за другим: следующее запрашивается через "Интервал опроса" мс после получения предыдущего (по умолчанию 3000 мс: изображение с 4K-камеры занимает около 1 МБ), и только пока элемент виден. Щелчок открывает изображение крупно в диалоговом окне (по умолчанию каждые 300 мс).

Для PTZ-камеры (с состояниями `remote.ptz*`) он имеет элементы управления PTZ: стрелки (нажать и удерживать; на сфокусированном изображении также клавиши со стрелками, `+`, `-` и `Home`), масштабирование, исходное положение и пресеты камеры; диалоговое окно также имеет ползунок скорости. Они отправляют сообщение "ptz": перемещение длится 1 с и продлевается, пока удерживается элемент управления, поэтому камера останавливается сама при закрытии страницы. "Элементы управления PTZ на изображении" отключают их в блоке; в маленьком блоке (менее 160 × 120 пикселей) они скрываются; диалоговое окно всегда их содержит. В режиме редактирования хоста ничего не отправляется.

Настройки: камера (устройство `onvif.0.IP_PORT`), имя, элементы управления PTZ на изображении, интервал опроса, интервал опроса в диалоговом окне. Изображения приходят с сообщением `getSnapshotDataUrl` через соединение хоста (веб или admin): браузеру не нужны ни пароль, ни порт камеры.

Исходный код находится в `src-webcomponents/`; `npm run build:wc` собирает его в `admin/webcomponents/`.

## Включите сервер моментальных снимков в визуальные данные.

Адаптер предоставляет сервер для создания моментальных снимков без пароля. Активируйте сервер в настройках экземпляра, и вы сможете получить текущий моментальный снимок по [адресу http://iobrokerIp:8095/CAMERAIP\_PORT,](http://iobrokerIp:8095/CAMERAIP_PORT) например, <http://192.168.0.1:8095/192_168_0_1_80> .

"Адрес привязки сервера" ограничивает сервер одним адресом хоста ioBroker, например `127.0.0.1` для прокси на той же машине; `0.0.0.0` (по умолчанию) слушает все IPv4-адреса. В js-controller 8 порт указывается в используемых ресурсах хоста, поэтому другие экземпляры его не займут, и в журнал записывается предупреждение, если другой экземпляр объявил тот же порт.

Вставьте виджет изображения в визуализацию, укажите URL-адрес в качестве источника и выберите время обновления.

## Снимки через веб-адаптер

Вместо собственного сервера (или дополнительно к нему) снимки можно отдавать через экземпляр веб-адаптера: выберите его как "Web instance" в настройках экземпляра (или "all"). Тогда снимок доступен по адресу `http(s)://iobrokerIp:8082/onvif.0/CAMERAIP_PORT`, например <https://192.168.0.1:8082/onvif.0/192_168_0_1_80> - на порту веб-адаптера, с его HTTPS и, если в веб-адаптере включена аутентификация, только после входа в систему. Собственный порт не нужен. Веб-экземпляр запрашивает у экземпляра onvif каждое изображение с помощью сообщения `getSnapshotDataUrl`, поэтому он работает и в том случае, если onvif запущен на другом хосте (адаптер также должен быть установлен на хосте веб-адаптера).

## Включить снимок в визуализацию

По возможности используйте snapshotUri, например.

onvif.0.IP\_PORT.infos.streamUris.MediaProfile\_Channel1\_MainStream.snapshotUrl.uri

### _Не используйте состояние в качестве потока, иначе нагрузка на диск будет слишком высокой._

#### Обновите состояние через onvif.0.IP\_PORT.remote.snapshot

Назначить `String img src` элемент в состояние onvif.0.IP\_PORT.snapshot.

Или в качестве альтернативы, если `String img src` не работает

Вставьте состояние onvif.0.IP\_PORT.snapshot следующим образом: `HTML` вставьте элемент в визуальный элемент со следующим содержимым

```javascript
<img src="{onvif.0.IP_PORT.snapshot}" width="500px" />
```

Создать новый снимок события:

```javascript
on('onvif.0.192_168_178_100_80.events.RuleEngine/CellMotionDetector/Motion', (obj) => {
  if (obj.state.val === true) {
    setState('onvif.0.192_168_178_100_80.remote.snapshot', true, false);
  }
});
```

## Дискуссия (на немецком языке)

<https://forum.iobroker.net/topic/63145/test-adapter-onvif-camera-v1-0-0>

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.0.0 (2026-12-03)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (GermanBluefox) Breaking: requires admin 7.9.0 or newer
- (GermanBluefox) User and password can be taken from a credential of the central credential storage of admin (Settings → Credentials)
- (GermanBluefox) All passwords are stored encrypted now, also the ones of the cameras and in their stream URLs; existing ones are migrated at the first start
- (GermanBluefox) Added the device manager, also as the tab "Cameras" in the settings: pictures of the cameras, live view, add, change the login and delete cameras
- (GermanBluefox) Added the message "getSnapshotDataUrl"
- (GermanBluefox) Added the setting "Server bind address" for the snapshot server (default `0.0.0.0`)
- (GermanBluefox) The port of the snapshot server is reported to the used resources of js-controller 8
- (GermanBluefox) Added a web extension: the snapshots can be served by the web adapter, with its HTTPS and login
- (GermanBluefox) New layout of the settings: tabs "Discovery", "Snapshots" and "Cameras"; "high resolution" applies to all snapshots and is always shown
- (GermanBluefox) A camera that refuses the login is no longer asked every 30 seconds, which kept Reolink cameras locked: the next try is after 5 minutes, then after up to an hour. Snapshots are not requested meanwhile; discovery and manual search no longer add such a camera
- (GermanBluefox) A camera password that cannot be decrypted is no longer overwritten with an empty one
- (GermanBluefox) PTZ: controls in the live view of the device manager, the message "ptz" and the states `remote.ptzLeft` ... `remote.ptzZoomOut`, `remote.ptzStop`, `remote.ptzSpeed`, `remote.ptzStep` and `remote.ptzSetPreset`; `remote.gotoPreset` offers the presets of the camera; a camera without a home position (e.g. Reolink) gets no home button
- (GermanBluefox) Added the web component "ONVIF camera" for vis-2, devices and Aura: the picture of a camera, big on a click, with PTZ controls for a PTZ camera
- (GermanBluefox) A failed snapshot is logged with its reason (e.g. "Request timeout for 7000 ms") instead of the whole request
- (rug1024) Fixed HTTP 500 for concurrent snapshot requests to the same camera
- (GermanBluefox) Added ignore list for camera IPs (#391)
- (GermanBluefox) Fixed warning about missing connection object (#391)
- (GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
- (GermanBluefox) Fixed a crash on a remote command when the camera is not connected
- (GermanBluefox) Translated the remaining labels in the settings and updated the CI check action
- (GermanBluefox) Fixed: writing `remote.refresh` (as the README called it) now reads the infos again like `remote.Refresh`
- (GermanBluefox) Added the option `base64: true` to the message "getSnapshot": the picture comes as a base64 string instead of a serialized Buffer
- (GermanBluefox) The adapter was refactored to TypeScript and the settings use translation files. Because the code is compiled now, the adapter can only be installed from npm, not from GitHub
- (GermanBluefox) Fixed a crash of the adapter when the port of the snapshot server is already in use: it is logged now

### 1.1.9 (2026-09-13)

- (TA2k) Reduced log noise: a missing snapshot url is now logged once per camera as info instead of a warning per profile
- (TA2k) Updated onvif to 0.8.3 and dev dependencies

### 1.1.8 (2026-08-21)

- (TA2k) Fixed reconnect loop: the watchdog now only rebuilds on non-retryable event errors, so cameras that periodically reset the event socket ("socket hang up") are left to the onvif library's own retry instead of reconnecting every 30s
- (TA2k) Retryable event errors are logged at debug instead of warn and no longer flip the connection state
- (TA2k) Updated onvif to 0.8.2 and dev dependencies

### 1.1.7 (2026-08-20)

- (mcm1957) clean release built to fix missing tagging and github release

### 1.1.6 (2026-08-08)

- (TA2k) Faster reconnect after a camera reboot (detection in ~30-50s instead of ~4min)
- (TA2k) Connection state now reflects the real reconnect instead of flipping back to true too early
- (TA2k) Throttled the repeated event error log messages during a reboot

## License

MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023-2024 TA2k <tombox2020@gmail.com>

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

```

```