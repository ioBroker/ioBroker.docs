---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.socketio/README.md
title: ioBroker socket.io
hash: Sznn7G6/jFG7FwjQfXNzrmE5VyBDfl7AEuHyvGaOC1Q=
---
![Logo](../../../en/adapterref/iobroker.socketio/admin/socketio.png)

![Anzahl der Installationen](https://iobroker.live/badges/socketio-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.socketio.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.socketio.svg)
![NPM](https://nodei.co/npm/iobroker.socketio.png?downloads=true)

# IoBroker socket.io

> \[!WARNING]
> **Veraltet.** socket.io wird von ioBroker nicht mehr unterstützt, und dieser Adapter wird nicht weiterentwickelt. Er wird aus dem Repository entfernt. Verwenden Sie stattdessen den Adapter [ws](https://github.com/ioBroker/ioBroker.ws) (reine WebSockets). Dessen Client hat die API von socket.io. Der Web-Adapter besitzt seit Version 10 einen eigenen Socket und verwendet keine socketio-Instanz mehr.

Dieser Adapter wird von Webanwendungen und Adaptern verwendet, um mit ioBroker über WebSockets und das Socket.io-Protokoll zu kommunizieren.

**Wichtiger Hinweis: Seit Version 4.0 dieses Adapters werden ausschließlich reine WebSockets verwendet! Socket.io wird nicht mehr durch die socket.io-Bibliothek implementiert, sondern über reine WebSockets simuliert!**

Mit diesem Adapter können Nutzer ihre Produkte über WebSockets mit ioBroker verbinden. Tatsächlich kann dieser Adapter auch von ECharts, Vis und vielen anderen Anbietern verwendet werden, um Daten von ioBroker abzurufen.

Wenn möglich, verwenden Sie bitte [`iobroker.ws`](https://github.com/ioBroker/ioBroker.ws) anstelle dieses Adapters.

Im Beispiel [Verzeichnis](https://github.com/ioBroker/ioBroker.socketio/tree/master/example) finden Sie eine einfache Anwendung, die diese Schnittstelle nutzt, um einige Daten anzuzeigen.

Durch die Verwendung der socket.io-Schnittstelle sollte der Benutzer die [Grundlagen und Konzepte](https://github.com/ioBroker/ioBroker) des Systems verstehen.

Es ist auch hilfreich, etwas über die [Struktur der Objekte](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md) zu lesen.

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Kurzbeschreibung des Konzepts

### Objekt

Ein Objekt beschreibt einen Datenpunkt oder eine Gruppe. Die Gruppe kann weitere Datenpunkte enthalten; in diesem Fall wird sie als Kanal bezeichnet. Besteht eine Gruppe aus mehreren Kanälen, wird sie als Gerät bezeichnet.

Ein Objekt ist eine Metainformation, die einen Datenpunkt beschreibt und folgenden Inhalt haben kann: Maximal-/Minimalwert, Einheit, Name, Standardwert, Datentyp, Informationen für den Kommunikationsadapter (z. B. IP-Adresse) usw.

### Zustand

Der Zustand ist der tatsächliche Wert des Datenpunkts und wird durch ein JavaScript-Objekt dargestellt:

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

Zustände ändern sich im Vergleich zu Objekten sehr häufig. (Normalerweise sollten Objekte nur einmal bei ihrer Erstellung geändert werden, und das war's.)

### Anerkennung

Jeder Staat besitzt das Attribut `ack` Es zeigt die Befehlsrichtung an.

- Wenn ack=false, bedeutet dies, dass ein anderer Adapter diese Variable steuern (schreiben) möchte, sodass dieser Befehl ausgeführt wird (z. B. wird das Licht eingeschaltet).
- Wenn ack=true, bedeutet dies, dass das Gerät einen neuen Wert meldet (z. B. wurde das Licht manuell eingeschaltet oder eine Bewegung erkannt).

**Beispiel** : Wir haben einen Hausautomatisierungsadapter (HAA), an den eine Lampe unter folgender Adresse angeschlossen ist: `haa.0.lamp1` Die

- Die Lampe kann manuell über einen physischen Schalter oder per WLAN mit Hilfe von HAA eingeschaltet werden.
- Wenn vis die Lampe über WLAN einschalten möchte, sollte es den neuen Wert mit `{value: true, ack: false}` Die
- Wenn die Lampe eingeschaltet wird, informiert sie HAA normalerweise über ihren neuen Zustand, und der Wert sollte sofort überschrieben werden. `{value: true, ack: true}` Die
- Wird die Lampe manuell über einen physischen Schalter ausgeschaltet, informiert dies HAA über den neuen Zustand. `{value: false, ack: true}` Die

### Qualität

Jeder Datenpunkt besitzt ein Attribut. `q` - _Qualität_ .

## Verwendung

Die Beschreibung jeder unterstützten Methode finden Sie [hier](https://github.com/ioBroker/ioBroker.socket-classes#web-methods) .

Es wird empfohlen, für die Kommunikation [die Socket-Klasse](https://github.com/ioBroker/socket-client) zu verwenden.

## WebSockets optimieren

Bei einigen WebSocket-Clients kann es zu Leistungsproblemen bei der Kommunikation kommen. Diese Probleme entstehen mitunter durch die Verwendung eines Long-Polling-Mechanismus anstelle der Socket.IO-Kommunikation. Sie können die Option _„WebSockets erzwingen“_ aktivieren, um die ausschließliche Verwendung von WebSockets zu erzwingen.

_Ping-Intervall_ und _Ping-Timeout_ (in ms, Standard 120000 bzw. 30000) legen fest, wie schnell eine verlorene Verbindung erkannt wird. Mit den Standardwerten kann ein Client bis zu 2,5 Minuten lang eingefrorene Werte anzeigen, nachdem der Server nicht mehr erreichbar ist, z. B. nach einem Failover auf einen anderen Host. Kleinere Werte (z. B. 10000 und 5000) erkennen dies früher, dafür fällt pro Client und Intervall ein Ping an. Werte unter 1000 ms werden auf 1000 ms angehoben.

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