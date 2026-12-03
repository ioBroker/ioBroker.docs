---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.socketio/README.md
title: ioBroker socket.io
hash: Sznn7G6/jFG7FwjQfXNzrmE5VyBDfl7AEuHyvGaOC1Q=
---
![Логотип](../../../en/adapterref/iobroker.socketio/admin/socketio.png)

![Количество установок](https://iobroker.live/badges/socketio-stable.svg)
![Версия NPM](https://img.shields.io/npm/v/iobroker.socketio.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.socketio.svg)
![NPM](https://nodei.co/npm/iobroker.socketio.png?downloads=true)

# IoBroker socket.io

> \[!WARNING]
> **Устарело.** socket.io больше не поддерживается ioBroker, и этот адаптер не развивается. Он будет удалён из репозитория. Используйте адаптер [ws](https://github.com/ioBroker/ioBroker.ws) (чистые веб-сокеты) вместо него: его клиент имеет API, как у socket.io. Веб-адаптер с версии 10 имеет собственный сокет и больше не использует экземпляр socketio.

Этот адаптер используется веб-приложениями и адаптерами для связи с ioBroker с использованием веб-сокетов и протокола socket.io.

**Важное примечание: начиная с версии 4.0 этого адаптера, используются исключительно чистые WebSocket! Socket.io больше не реализован в библиотеке socket.io, а имитируется с помощью чистых WebSocket!**

Пользователи могут использовать этот адаптер для подключения своих продуктов к ioBroker через веб-сокеты. Фактически, этот адаптер может использоваться echarts, vis и многими другими адаптерами для извлечения данных из ioBroker.

По возможности, используйте [`iobroker.ws`](https://github.com/ioBroker/ioBroker.ws) вместо этого адаптера.

В примере [каталог](https://github.com/ioBroker/ioBroker.socketio/tree/master/example) вы найдете простое приложение, использующее этот интерфейс для отображения некоторых данных.

Пользователю, использующему интерфейс socket.io, необходимо понимать [основы и концепцию](https://github.com/ioBroker/ioBroker) системы.

Полезно также почитать о [структуре объектов](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md) .

**Этот адаптер использует библиотеки Sentry для автоматического сообщения разработчикам об исключениях и ошибках в коде.** Более подробную информацию, а также сведения о том, как отключить отправку сообщений об ошибках, см. [в документации Sentry-Plugin](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Система отчетности Sentry используется начиная с js-controller 3.0.

## Краткое описание концепции

### Объект

Объект — это описание точки данных или группы данных. Группа может содержать другие точки данных, в этом случае она называется каналом.
Если группа состоит из других каналов, в этом случае она называется устройством.

Объект представляет собой метаинформацию, описывающую точку данных и ее содержимое: максимальное/минимальное значение, единица измерения, имя, значение по умолчанию, тип значения, информация для адаптера связи (например, IP-адрес) и так далее.

### Состояние

State — это фактическое значение точки данных, представленное объектом JavaScript:

```
{
    val: VALUE, 
    ack: ACKNOWLEDGED, 
    ts: TIMESTAMP, // could be converted into time with "new Date(state.ts)" (In older version of js-controller - "new Date(state.ts * 1000)")
    lc: TIMESTAMP of last change, 
    from: ADAPTER_NAME, 
    q: QUALITY
}
```

Состояния изменяются очень часто по сравнению с объектами. (Обычно объекты изменяются только один раз при создании, и на этом всё.)

### Благодарность

Каждый штат обладает этим атрибутом. `ack` Это показывает направление команды.

- Если ack=false, это означает, что какой-то другой адаптер хочет управлять (записывать) эту переменную, чтобы команда была выполнена (например, включился свет).
- Если ack=true, это означает, что устройство сообщает о новом значении (например, свет был включен вручную или было обнаружено движение).

**Пример** : у нас есть адаптер домашней автоматизации (HAA), к которому подключена одна лампа по указанному адресу. `haa.0.lamp1`.

- Лампу можно включить вручную с помощью физического выключателя или через Wi-Fi с помощью HAA.
- Если vis хочет включить лампу через Wi-Fi, он должен установить новое значение с помощью `{value: true, ack: false}`.
- Когда лампа включается, она обычно сообщает HAA о новом состоянии, и это значение должно быть немедленно перезаписано. `{value: true, ack: true}`.
- Если лампа выключается вручную с помощью физического выключателя, это сообщает HAA о новом состоянии. `{value: false, ack: true}`.

### Качество

Каждая точка данных имеет атрибут. `q` - _качество_ .

## Использование

Описание всех поддерживаемых методов можно найти [здесь](https://github.com/ioBroker/ioBroker.socket-classes#web-methods) .

Рекомендуется использовать [класс сокета](https://github.com/ioBroker/socket-client) для обмена данными.

## Настройка веб-сокетов

У некоторых клиентов, использующих веб-сокеты, возникают проблемы с производительностью связи. Иногда эта проблема связана с переходом на механизм длительного опроса (long polling) при использовании механизма связи socket.io. Вы можете установить параметр _«Принудительное использование веб-сокетов» (Force Web-Sockets)_ , чтобы принудительно использовать только транспорт веб-сокетов.

_Интервал ping_ и _Таймаут ping_ (в мс, по умолчанию 120000 и 30000) определяют, насколько быстро обнаруживается потеря соединения. При значениях по умолчанию клиент может показывать застывшие значения до 2,5 минут после того, как сервер стал недоступен, например, после переключения на другой хост. Меньшие значения (например, 10000 и 5000) позволяют обнаружить это быстрее, но ценой одного ping-запроса от каждого клиента за каждый интервал. Значения меньше 1000 мс автоматически увеличиваются до 1000 мс.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 9.2.0 (2026-12-02)
* (@GermanBluefox) Deprecated: socket.io is no longer supported by ioBroker, and this adapter is not developed further. Use the adapter ws instead; web 10 has its own socket and no longer uses a socketio instance. The adapter warns about it in the log at start

### 9.1.0 (2026-11-30)
* (@AlanSRU) Added the settings *Ping interval* and *Ping timeout* of socket.io (defaults unchanged: 120000/30000 ms), see ioBroker/socketio-package#25
* (@GermanBluefox) Improved authentication
* (@GermanBluefox) Updated packages

### 9.0.2 (2026-10-13)
* (@GermanBluefox) The listening port is reported to the registry of used resources of js-controller 8. Added `@iobroker/webserver` as a direct dependency
* (@GermanBluefox) Admin 7.6.20+ is required. Added Ukrainian and missing translations. Compact mode no longer can exit the whole host process
* (@GermanBluefox) Added `socket.io` as a direct dependency to fix the crash "socketClass is not a constructor" (#302)

### 9.0.0 (2026-09-24)
* (iobroker-bot) Adapter requires node.js >= 22 now.
* (@GermanBluefox) Updated packages

### 8.0.2 (2026-08-31)
* (@GermanBluefox) Updated packages

## License

The MIT License (MIT), see [LICENSE](https://github.com/ioBroker/ioBroker.socketio/blob/master/LICENSE)

Copyright (c) 2014-2026 @GermanBluefox <dogafox@gmail.com>