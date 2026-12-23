---
chapters: {"pages":{"en/adapterref/iobroker.enigma2/README.md":{"title":{"en":"ioBroker enigma2"},"content":"en/adapterref/iobroker.enigma2/README.md"},"en/adapterref/iobroker.enigma2/admin/Blockly_Import.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.enigma2/admin/Blockly_Import.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.enigma2/README.md
title: ioBroker enigma2
hash: sSb3h4ah/ax2KHCnc786gYKcG/AObt/GAyp4F53APtA=
---
![Logo](../../../en/adapterref/iobroker.enigma2/admin/enigma2.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.enigma2.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.enigma2.svg)
![NPM](https://nodei.co/npm/iobroker.enigma2.png?downloads=true)

---

# ioBroker enigma2

- Adapter für ioBroker zum Abrufen von Informationen von einem Enigma2-Empfänger und zum Senden von Befehlen
- (Der Adapter läuft nur auf einem Host! Bei einer Client-Installation gibt es derzeit noch Probleme.)

---

### Fernbedienung (Web-Komponente)

Der Adapter bringt die Web-Komponente `iob-enigma2-remote` mit: eine Fernbedienung mit dem aktuellen Kanal, dessen Picon und
Programm, Ein-/Ausschalter und dem Energiemenü (Standby, Neustart der GUI, Neustart, Tiefschlaf), Lautstärke und Stummschaltung, der
Navigation, Zifferntasten, Farbtasten und Medientasten, einer Nachricht auf dem Fernseher, den Informationen des Receivers sowie den Listen der
Kanäle (nach Bouquet, mit dem aktuellen Ereignis), den Timern (löschen) und den Aufnahmen (abspielen).

- In der Admin-Oberfläche ist sie ein Tab jeder Instanz (Admin >= 8.3.10), im linken Menü.
- vis-2, devices, aura und jeder andere Host von [Web-Komponenten](https://github.com/ioBroker/web-components) bieten sie
  in ihrer Palette an. Ihre Einstellungen wählen die Instanz, die angezeigten Teile (Programm, Kanalnummer, Farbtasten und Medientasten,
  Listen), das Bouquet der Kanalliste sowie ob das Energiemenü vor einem Neustart nachfragt.

Sie nimmt die Breite, die sie erhält: eine Spalte auf einem Smartphone, die Fernbedienung neben dem Programm ab 640 px und die Listen als
dritte Spalte ab 1000 px.

---

### Funktionen

- BOX\_IP
- NETZWERK
- KANALSERVICEREFERENZ
- KANALSERVICEREFERENZNAME
- KANAL
- VERANSTALTUNGSBESCHREIBUNG
- VERANSTALTUNGSDAUER
- EVENTDURATION\_MIN
- VERBLEIBENDE EREIGNISSE
- VERBLEIBENDE\_MINUTEN
- EREIGNISFORTSCHRITT PROZENT
- EREIGNIS\_ZEIT\_START
- EVENT\_TIME\_END
- EREIGNIS\_ZEIT\_VERGANGEN
- HDD\_CAPACITY
- HDD\_FREE
- NACHRICHTENANTWORT
- MODELL
- STUMMSCHALTET
- PROGRAMM
- PROGRAMM\_INFO
- PROGRAMM\_AFTER
- PROGRAMM\_AFTER\_INFO
- STEHEN ZU
- VOLUMEN
- WEB\_IF\_VERSION
- isRecording
- Timer ist eingestellt
- MOVIE\_LIST (nur openwebif, und nur solange sie in den Einstellungen aktiviert ist)
- TIMER\_LIST
- CHANNEL\_PICON (Picon-Pfad - nur openwebif)

---

### hauptsächlich

- enigma2-CONNECTION

---

### Befehl

Die Tasten senden ihren Schlüssel, wenn sie auf `true` gesetzt sind; setzen Sie sie zurück auf `false`, wird nichts gesendet.

- Befehl.KANAL\_AB
- Befehl.KANAL\_AUF
- Befehl.AB
- Befehl.UP
- Befehl.EPG
- Befehl.EXIT
- Befehl.LINKS
- Befehlsmenü
- Befehl.Stummschalten
- Befehl.OK
- command.PLAY\_PAUSE
- Befehl.RADIO
- Befehl.REC
- Befehl.FERNBEDIENUNG
- Befehl.RECHTS
- Befehl.SET\_VOLUME
- Befehl.STANDBY\_TOGGLE
- Befehl.STOP
- command.TV
- Befehl.UP
- Befehl.LAUTSTÄRKE\_ABNEIGEN
- Befehl.VOLUME\_UP
- command.ZAP = Umschalten auf eine Dienstreferenz, z. B. den Wert von enigma2.CHANNEL\_SERVICEREFERENCE oder den Pfad einer Aufnahme

---

### Hauptkommando

- main\_command.DEEP\_STANDBY = Deepstandby
- main\_command.REBOOT = Neustart
- main\_command.RESTART\_GUI = Enigma2 (GUI) neu starten
- main\_command.STANDBY = Standby
- main\_command.WAKEUP\_FROM\_STANDBY = Aufwachen aus dem Standby-Modus

---

### Nachricht

- Message.Text = Text der Nachricht (Eingabe -> Senden)
- Message.Type = Zahl von 0 bis 3 (0 = Ja/Nein; 1 = Info; 2 = Nachricht; 3 = Achtung)
- Message.Timeout = Timeout der Nachricht in Sekunden. Kann leer sein oder die Anzahl der Sekunden angeben, nach denen die Nachricht verschwinden soll.

---

### Alexa-Befehl

- Alexa\_Command.Mute = Alexa-Befehl
- Alexa\_Command.Standby = Alexa-Befehl

---

### senden an

#### in Blockly

- Nachricht = Text der Nachricht
- msgType = Zahl von 0 bis 3 (0 = Ja/Nein; 1 = Info; 2 = Nachricht; 3 = Achtung)
- timeout = Zeitüberschreitung der Nachricht in Sekunden. Kann leer sein oder die Anzahl der Sekunden angeben, nach denen die Nachricht verschwinden soll.

![Bildtext](../../../en/adapterref/iobroker.enigma2/admin/enigma2_message2.png)

### oder

![Bildtext](../../../en/adapterref/iobroker.enigma2/admin/enigma2_message.png)

[Blockly-Import <](/#/docs/adapterref/iobroker.enigma2/admin/Blockly_Import.md)

Fehlt `timeout` oder `msgType`, werden die Werte von `Message.Timeout` und `Message.Type` verwendet.

#### in JavaScript

```js
sendTo('enigma2.0', 'send', {
    message: 'Test Messaget', /* Text of Message */
    timeout: 26,               /* timeout of Message in sec. (Can be empty or the Number of seconds the Message should disappear after.) */
    msgType: 1,                /* Number from 0 to 3 (0= Yes/No ; 1= Info ; 2=Message ; 3=Attention) */
});
```

#### Listen des Receivers

Die Web-Komponente liest die Listen mit diesen Befehlen; Skripte können sie ebenso verwenden. Die Antwort ist die Liste oder
`{ error }`, wenn der Receiver nicht antwortet.

| Befehl        | Nachricht                       | Antwort                                                                                  |
| ------------- | ------------------------------- | ---------------------------------------------------------------------------------------- |
| `getBouquets` | -                               | `[{ value, label }]`: Dienstreferenz und Name jedes Bouquets                             |
| `getChannels` | `{ bouquet }` (leer: das erste) | `[{ value, label, event, start, duration, picon }]`; `picon` nur mit OpenWebif           |
| `getTimers`   | -                               | `[{ serviceRef, channel, name, description, begin, end, state, disabled }]`, Zeiten in s |
| `getMovies`   | `{ dirname }` (optional)        | `[{ serviceRef, title, description, channel, time, length }]`, die neueste zuerst        |
| `deleteTimer` | `{ serviceRef, begin, end }`    | `{ result: true }`                                                                       |

```js
const channels = await sendToAsync('enigma2.0', 'getChannels', { bouquet: '' });
setState('enigma2.0.command.ZAP', channels[1].value);
```

---

### Expertenmodus

Diese Zustände werden im Objektbrowser nur im Expertenmodus angezeigt, da sie gefährlich, roh oder technisch sind: `main_command.DEEP_STANDBY`, `main_command.REBOOT`, `main_command.RESTART_GUI`, `command.REMOTE-CONTROL`,
`Message.Type`, `Message.Timeout`, `enigma2.CHANNEL_SERVICEREFERENCE`, `enigma2.WEB_IF_VERSION` und
`enigma2.NETWORK`. Sie funktionieren wie bisher.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.5.0 (2026-12-20)
- (GermanBluefox) Added: web component `iob-enigma2-remote`, a remote control with channel, programme, power menu, volume, all keys, messages and the lists of channels, timers and recordings; also shown as a tab of the instance in admin
- (GermanBluefox) Added: `sendTo` commands `getBouquets`, `getChannels`, `getTimers`, `getMovies` and `deleteTimer`
- (GermanBluefox) Fixed: no more warnings "has no existing object" for `enigma2.MOVIE_LIST` while the movie list is switched off, and for `enigma2.CHANNEL_PICON` with the Dream web interface; values left without object are deleted at the start (#449)
- (GermanBluefox) The movie list is read only while it is switched on, and only with OpenWebif
- (GermanBluefox) Dangerous, raw and technical states are shown only in the expert mode
- (GermanBluefox) The volume is read at once after mute and the volume keys, the channel at once after `command.ZAP`
- (GermanBluefox) Adapter requires admin >= 8.3.10 now

### 2.4.0 (2026-12-20)
- (GermanBluefox) Fixed: `command.ZAP` with the path of a recording no longer crashes the adapter; an empty value is ignored (#447)
- (GermanBluefox) Fixed: buttons send their key only when set to `true`, so a client that resets them to `false` no longer presses them twice (#447)
- (GermanBluefox) Fixed: `Alexa_Command.Mute` only toggles mute when the sound has to change (#447)
- (GermanBluefox) Fixed: the movie list of OpenWebif (`enigma2.MOVIE_LIST`) is filled again
- (GermanBluefox) Fixed: stopping the adapter no longer waits for the stop timeout of js-controller
- (GermanBluefox) Fixed: a request that the receiver does not answer is given up after 30 s, polling does not pile up
- (GermanBluefox) Fixed: a message of the Blockly block without timeout or type no longer crashes the adapter
- (GermanBluefox) The password is stored encrypted and no longer written into the debug log; a stored password is converted at the first start
- (GermanBluefox) `Message.Type` shows its values, `Message.Timeout` has the unit s
- (GermanBluefox) Adapter rewritten in TypeScript; it can no longer be installed from GitHub, only from npm
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now

### 2.3.0 (2026-03-05)
- (mcm1957) Adapter requires node.js >= 20 now.
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (mcm1957) Dependencies have been updated.

### 2.2.3 (2024-12-22)
* (mcm1957) Adapter has been moigrated to @iobroker/eslint-config. [#266]

### 2.2.2 (2024-12-22)
* (mcm1957) States 'message.*' are writeable again now. [#273]
* (mcm1957) Dependencies have been updated.

## License
MIT License

Copyright (c) 2023-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>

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