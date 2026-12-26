---
chapters: {"pages":{"en/adapterref/iobroker.eusec/README.md":{"title":{"en":"ioBroker.euSec"},"content":"en/adapterref/iobroker.eusec/README.md"},"en/adapterref/iobroker.eusec/docs/devices.md":{"title":{"en":"Supported devices"},"content":"en/adapterref/iobroker.eusec/docs/devices.md"},"en/adapterref/iobroker.eusec/docs/debugging.md":{"title":{"en":"Debugging"},"content":"en/adapterref/iobroker.eusec/docs/debugging.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.eusec/README.md
title: ioBroker.euSec
hash: lBVbdkaiSXFxyDyN6icWN6ZNKi+E8hVapQlr54FscBg=
---
![Логотип](../../../en/adapterref/iobroker.eusec/docs/_media/ioBroker.euSec.png)

![NPM-версия](https://img.shields.io/npm/v/iobroker.eusec.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.eusec.svg)
![Всего загрузок](https://img.shields.io/npm/dt/iobroker.eusec.svg)
![Требование к версии Node](https://img.shields.io/node/v/iobroker.eusec)
![Количество установок (последнее)](https://iobroker.live/badges/eusec-installed.svg)
![Количество установок (стабильная версия)](https://iobroker.live/badges/eusec-stable.svg)
![Статус зависимостей](https://img.shields.io/librariesio/release/npm/iobroker.eusec)
![Тестирование и выпуск](https://github.com/iobroker-community-adapters/ioBroker.eusec/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.eusec.png?downloads=true)

# ioBroker.euSec

> \[!ВАЖНО] Этот адаптер нельзя установить из GitHub

Это адаптер [ioBroker](https://www.iobroker.net) , использующий библиотеку [eufy-security-client](https://github.com/bropat/eufy-security-client) для связи с устройствами Eufy.

**Этот проект не связан с компаниями Anker и Eufy (Eufy Security). Это личный проект, который я поддерживаю в свободное время.**

## Описание

Этот адаптер позволяет управлять [устройствами безопасности Eufy](https://us.eufylife.com/collections/security) , подключаясь к облачным серверам Eufy и локальным/удалённым станциям.

Вам необходимо указать свои учетные данные для входа в облако. Адаптер подключается к вашей облачной учетной записи и запрашивает все данные устройства по протоколу HTTPS. Теперь также поддерживается локальное или удаленное P2P-соединение со станциями/устройствами Eufy. Однако подключение к облаку Eufy всегда является обязательным условием.

Один экземпляр адаптера отобразит все устройства из одной учетной записи Eufy Cloud и позволит вам управлять ими.

> \[!TIP] Виджеты для vis-2 (камера в реальном времени, всплывающее окно события, снимок) доступны в виде отдельного адаптера: [vis-2-widgets-eusec](https://github.com/typhosj/ioBroker.vis-2-widgets-eusec) .

## Документация

Ознакомиться с документацией можно [здесь](https://github.com/iobroker-community-adapters/ioBroker.eusec/tree/master/docs) .

Device Manager выполняет действия карточек по сообщениям `sendTo`: тот, кто может отправлять сообщения экземпляру, может запускать трансляции, задавать режим охраны и перезапускать станции. Право `sendto` оставьте за группой администраторов, как это сделано в ioBroker по умолчанию.

## Известные рабочие устройства

Информацию о поддерживаемых устройствах можно найти [здесь](/#/docs/adapterref/iobroker.eusec/docs/devices.md) .

## Кредиты

Создание этого адаптера было бы невозможно без замечательной работы Патрика Броэтто (brobat) <https://github.com/bropat> , который разработал предыдущие версии этого адаптера.

## Обновление с адаптера версии 2.x или более старой.

Добавлен адаптер 2.x и более старых версий. `--security-revert=CVE-2023-46809` к параметрам процесса Node.js каждого экземпляра, работающего на Node.js 18 или 20. Node.js 22 и более новые версии отказываются запускать экземпляр с этим флагом, и для этого адаптера требуется Node.js 24.

Обновление этого адаптера очищает параметры процесса узла для всех экземпляров eusec, что удаляет флаг. Другие параметры (например, `--max-old-space-size`) также очищаются и должны быть введены заново после каждого обновления. Если экземпляр по-прежнему не запускается, и в его журнале отображается следующее: `--security-revert=CVE-2023-46809` Удалите параметры вручную и перезапустите экземпляр:

```
iobroker object set system.adapter.eusec.0 common.nodeProcessParams=[]
```

Подробное описание (на немецком языке) доступно на нашем форуме ( <https://forum.iobroker.net/topic/82651/test-adapter-eusec-v2-0-x> ).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (typhosj) The page "Health" of admin 8.4.0 and later now shows what only the adapter knows: a missing eufy login, a verification code or captcha the eufy cloud waits for, go2rtc that keeps stopping or is not available on the host, the bundled old go2rtc in use, livestreams on demand that could not start, event clips configured without go2rtc, and devices that refused the certificate of the https player
- (typhosj) Device Manager: every station and device of the instance is a card in the device list of admin and in the new first tab "Devices" of the instance settings, with connection, battery, Wi-Fi signal and the last event picture. A card opens the player, starts and stops the livestream, sets the guard mode and restarts the station
- (typhosj) Requires admin 7.8.21 or later
### 3.7.0 (2026-12-18)
- (typhosj) The event picture of a dual camera such as the Video Doorbell E340, which shows both views one above the other, is no longer cut into stripes of shifted blocks. Portrait pictures had the same problem. Finding the size of an event picture from the cloud no longer holds up the adapter for seconds. These size checks now run one picture at a time with a time limit, so a HomeBase 3 that sends the pictures of all cameras again after an event no longer keeps every processor core busy (#212)
- (typhosj) A station that reports the livestream status of a channel without device, as a HomeBase 2 did after every doorbell event, no longer fills the log with "Station stop rtsp livestream error" (#212)
- (typhosj) A battery doorbell that is its own station, such as a Video Doorbell E340 linked to a HomeBase 3, no longer gets the states chime_homebase, chime_homebase_ringtone_type and chime_homebase_ringtone_volume. The doorbell refused or ignored them, and they never showed the settings of the HomeBase; set the HomeBase chime in the eufy app (#211)
- (typhosj) Event clips: after a detection, the adapter can record a few seconds of the livestream as an MP4 file and write its path into the new state clip_path, for example to send the clip with the telegram adapter. The new state record_clip starts a clip on request. Configured in the new tab "Event clips". Only one clip at a time is recorded per station, and only the user the adapter runs as can open the clip folder (requested in the forum)
- (typhosj) Event clips: cameras on a HomeBase 3 get the HomeBase's own recording of the event instead of a clip from the livestream, complete from the start (requested in the forum)
- (typhosj) The settings that hold serial numbers (battery devices that stay connected, excluded devices, devices with a compatibility stream, devices that record clips) now offer the devices of the account to pick from, with name and model, instead of serial numbers typed by hand. While the instance is stopped, serial numbers can still be typed in. Battery devices that stay connected now offers only standalone battery devices, the only ones this setting affects
- (typhosj) The livestream player can also be served over https, with a certificate from the ioBroker system settings, so it can be embedded in a visualisation opened over https. Switched on in the go2rtc settings; plain http stays available. https only encrypts the connection: the player and the go2rtc API have no login, so never make the go2rtc ports reachable from the internet
- (typhosj) A livestream no longer starts with a few seconds of sound and no picture. While the adapter holds the video back until a clean picture arrives, the sound of that time is now dropped as well, so players and event clips start with picture and sound together
- (typhosj) The object tree follows the ioBroker rules: each station number is now a folder, the station itself (`<serial>.station`) is a device, and the device lists (such as `<serial>.cameras`) are folders that hold one device per camera. Writable numbers have the role level instead of value, and the connection states have the role indicator.connected. Existing objects are changed at the next start; the object IDs stay the same, so scripts and visualisations keep working
- (typhosj) When a device is removed from the Eufy account, only its own objects are deleted. Before, the objects of all other devices of the same station went with it until the next start. Its device list goes as well once it is empty, also when several devices are removed at once or while the adapter was stopped, and so do its event clips
- (typhosj) A camera keeps the time of its event picture until it has a new one. A HomeBase 3 sends the latest picture of every camera again after an event of any of them and after a restart, and the adapter wrote picture_url again each time, so all cameras showed the time of the last event anywhere, for example in the snapshot widget of vis-2-widgets-eusec (reported in the forum)
- (typhosj) The polling interval for cloud data is limited to 1 to 1440 minutes. A value outside this range, for example set directly in the instance object, is corrected with a warning in the log; a very large value made the adapter query the Eufy cloud without pause. 0 or a negative value, which switched the polling off, now gives the default of 10 minutes
- (typhosj) Obsolete objects with history, SQL, InfluxDB or other settings of another adapter are no longer deleted when a station, device or property disappears from the Eufy account, so these settings stay. The log names the objects kept; delete them in the object view once they are no longer needed
- (typhosj) The "Streams" tab of the instance settings no longer waits for good while the adapter has not received the device list from the Eufy cloud yet, for example while a captcha or 2FA code is pending
- (typhosj) The last line go2rtc writes before it stops now reaches the log, and very long lines of go2rtc or ffmpeg output are shortened

### 3.6.6 (2026-12-05)
- (@GermanBluefox) The ports of go2rtc are reported to js-controller 8, which warns when a port is used twice
- (typhosj) When the Eufy cloud suddenly stops listing the cameras for a saved login, the adapter now logs in again by itself and leaves a warning in the log (reported in the forum)

### 3.6.5 (2026-11-19)
- (typhosj) A device or station setting written in ioBroker that is not confirmed within 60 seconds now leaves a warning in the log. Until now, a command that got lost on the way, for example because the P2P connection to the station was set up again at that moment, left no trace at all, and the state simply stayed unconfirmed. A setting that the device already had is now confirmed instead of staying unconfirmed (reported in the forum)
- (typhosj) Stopping or restarting the adapter no longer ends with "terminated due to SIGKILL" when ioBroker is busy, for example during a restart of the whole system. ioBroker now waits up to 3 seconds for the adapter to shut down instead of 1 second
- (typhosj) A camera or station that was unreachable for a few minutes now takes commands again after it reconnects. Commands that piled up during the outage were dropped one per new command instead of all at once, so every new command, a livestream start included, queued up behind the old ones and was never sent until the adapter restarted. A livestream then only showed "Livestream starting"
- (typhosj) A livestream no longer freezes after a few seconds with a flickering stripe at the top, or shows green stripes, when the camera starts it in another resolution. A camera can send the first 1.5 seconds of a livestream in another resolution than the one it then streams at, for example 2048x1536 instead of 1600x1200, and the player kept decoding with the first one. The adapter now remembers the resolution of the last livestream of each camera and holds back a livestream that starts in another resolution, or with unreadable data, until its second keyframe. That delays the first picture of such a livestream by about 2 seconds, and of the first livestream of each camera after the adapter started. Every other livestream starts as quickly as before

### 3.6.4 (2026-11-08)
- (typhosj) Event pictures that a HomeBase sends directly, for example of a Video Doorbell on a HomeBase 3, are now shown correctly. eufy-security-client rebuilt them at a fixed size of 288x176, so a larger picture turned into a grey area with diagonal streaks. The adapter now detects their real size and restores their contrast, which had come out pale and grey as well (reported in the forum)

### 3.6.3 (2026-10-29)
- (typhosj) Switching quickly between on-demand cameras of the same station now also works between cameras with different video codecs, e.g. from a SoloCam S340 (H.265) to an Indoor Cam (H.264). The new camera was started right after the old one was stopped, and its livestream began with the last data of the old camera and kept its codec - nothing could be played, and the station stayed blocked for up to five minutes. The next livestream of a station now starts two seconds after a stop at the earliest (reported in the forum)
- (typhosj) The start no longer logs the error "Check push token - Response code not ok" for an account that has been migrated to the new eufy backend. That rejection is expected and push works over the new backend, so it is now logged once as info. A warning is logged instead when push could not be established on either backend

## License

MIT License

Copyright (c) 2025-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2024 bropat <patrick.broetto@gmail.com>

The web pages in `www/` that go2rtc serves are taken from [go2rtc](https://github.com/AlexxIT/go2rtc),
MIT licensed by Alexey Khit (2022). Their license text is in `www/LICENSE.go2rtc`, the list
of files and what was changed is in `www/VENDOR.md`.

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