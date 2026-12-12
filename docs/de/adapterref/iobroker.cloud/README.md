---
chapters: {"pages":{"en/adapterref/iobroker.cloud/README.md":{"title":{"en":"ioBroker cloud adapter"},"content":"en/adapterref/iobroker.cloud/README.md"},"en/adapterref/iobroker.cloud/doc/ifttt.md":{"title":{"en":"How to use IFTTT with ioBroker"},"content":"en/adapterref/iobroker.cloud/doc/ifttt.md"},"en/adapterref/iobroker.cloud/doc/tasker.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.cloud/doc/tasker.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.cloud/README.md
title: ioBroker Cloud-Adapter
hash: qLih2v3wxJk69ca83PXSLnHGLeu4pNhbR3fV+dChAns=
---
![Logo](../../../en/adapterref/iobroker.cloud/admin/cloud.png)

![Anzahl der Installationen](https://iobroker.live/badges/cloud-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.cloud.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.cloud.svg)
![NPM](https://nodei.co/npm/iobroker.cloud.png?downloads=true)

# ioBroker Cloud-Adapter

Dieser Adapter ermöglicht die Verbindung vom Internet über die ioBroker-Cloud zur lokalen Installation von ioBroker.

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## Einstellungen

### APP-SCHLÜSSEL

Um den Cloud-Adapter zu verwenden, müssen Sie zuerst den APP-Schlüssel auf <https://iobroker.net> abrufen.

Dies ist der Anwendungsschlüssel, den der Benutzer auf der Website <https://iobroker.net> erhält. Bitte kopieren Sie den Schlüssel dorthin und geben Sie ihn hier ein.

![Einleitung](../../../en/adapterref/iobroker.cloud/img/intro.png)

### Beispiel

Alle Anfragen vom Cloud-Adapter werden an die jeweilige Webinstanz weitergeleitet. Der Benutzer muss hier die Webinstanz angeben; diese wird ihm beim Einloggen auf <https://iobroker.net> angezeigt.

### Rechte

Das Konto bei iobroker.net oder iobroker.pro bestimmt nicht, worauf in ioBroker zugegriffen werden kann. Die Rechte ergeben sich aus dem Benutzer mit den Berechtigungen „Zugriff als“ (`defaultUser`) der Instanzen:

- Seiten und Dateien von web, admin und lovelace werden mit dem Benutzer der entsprechenden Instanz angefordert.
- Lovelace-Zustände werden mit dem Benutzer der Lovelace-Instanz gelesen und geschrieben.
- Objekte, Zustände und Dateien, die von den Seiten der Web- und Admin-Oberfläche angefordert werden, werden unter dem Benutzerkonto der Web-Instanz ausgeführt. Web- und Admin-Oberfläche teilen sich diese Verbindung, daher gibt es nur einen Benutzer für beide. Ohne eine Web-Instanz wird das Benutzerkonto der Admin-Instanz verwendet, andernfalls das der Lovelace-Instanz.

Wenn Sie Administratorzugriff erlauben und die Webinstanz einen anderen Benutzer als die Administratorinstanz besitzt, verfügt der Administrator nur über die Rechte des Webbenutzers. Der Adapter protokolliert in diesem Fall eine Warnung.

Bei eingeschränkten Benutzern wird nicht für jedes einzelne Änderungsereignis geprüft: Wenn ein solcher Benutzer Zustände oder Objekte abonnieren kann, erhält er die Änderungen von allem, was dem Muster entspricht, wie bei jedem anderen ioBroker-WebSocket.

### jarvis

Nur auf ioBroker.pro. Mit einer in "Allow jarvis access" gewählten Instanz erreichen die Seiten von jarvis in der Cloud das jarvis dieser Installation: Für jeden Browser öffnet der Adapter eine Verbindung zum Socket von jarvis auf diesem Rechner (Port 8400 + Nummer der Instanz oder der in jarvis eingestellte Socket-Port; mit TLS, sofern jarvis über Zertifikate verfügt) und leitet die Nachrichten weiter, ohne sie zu lesen.

jarvis selbst prüft keine Benutzer: Wer jarvis über die Cloud öffnet, hat alle seine Rechte. Die Cloud lässt nur den Inhaber des Kontos und Besucher zu, die admin nutzen dürfen.

### Selbstsignierte Zertifikate zulassen

Wenn Sie die Standard-Cloud von iobroker.net nutzen, können Sie diese Funktion deaktivieren. Diese Option ist nur relevant, wenn Sie Ihre eigene Cloud verwenden.

### Alexa-Einstellungen

_**Alexa wird nicht unterstützt in `cloud` Den Adapter nicht mehr verwenden. Nutzen Sie dafür den ioBroker.iot-Adapter.**_

## IFTTT

[Anweisungen](/#/docs/adapterref/iobroker.cloud/doc/ifttt.md)

## Dienstleistungen

Es besteht die Möglichkeit, Nachrichten an den Cloud-Adapter zu senden. Wenn Sie anrufen `[POST]https://iobroker.net/service/custom_<NAME>/<user-app-key>` und Wert als Nutzlast.

```bash
curl --data "myString" https://iobroker.net/service/custom_test/<user-app-key>
```

Wenn Sie in den Einstellungen das Feld „Whitelist für Dienste“ auf den Namen _„custom\_test_ “ setzen und den Dienst mit „custom\_test“ als Namen aufrufen, wird der Status `cloud.0.services.custom_test` wird eingestellt auf `myString` Die

Sie können ein "\*" in die Whitelist eintragen, dann sind alle Dienste zugelassen.

Ab Version 2.0.5 können Sie GET-Anfragen im folgenden Format verwenden: `[GET]https://iobroker.net/service/custom_<NAME>/<user-app-key>/<data>` um die `\<data\>` hinein `cloud.0.services.custom_\<NAME\>` Die

Hier finden Sie eine Anleitung zur Verwendung mit [Tasker](/#/docs/adapterref/iobroker.cloud/doc/tasker.md) .

Der IFTTT-Dienst ist nur zulässig, wenn ein IFTTT-Schlüssel festgelegt ist.

Reservierte Namen sind `ifttt`, `text2command`, `simpleApi`, `swagger` Diese müssen ohne die `"custom_"` Präfix.

### text2command

Sie können schreiben `text2command` In der Whitelist können Sie POST-Anfragen senden an `https://iobroker.net/service/text2command/<user-app-key>` um Daten zu schreiben in `text2command.X.text` Variable.

"X" kann in den Einstellungen über die Option "Text2Command-Instanz verwenden" definiert werden.

### simpleApi

Folgende Befehle können verwendet werden (nur Pro-Version):

- `[GET]https://iobroker.pro/service/simpleApi/<user-app-key>/get/stateID` - Zustandswert lesen =>`{"val":103.516,"ack":true,"ts":1604132484682,"q":0,"from":"system.adapter.admin.0","lc":1604132469672,"result":"OK"}`
- `[GET]https://iobroker.pro/service/simpleApi/<user-app-key>/getPlainValue/stateID` - Zustandswert lesen =>`103.641`
- `[GET]https://iobroker.pro/service/simpleApi/<user-app-key>/set/stateID?value=1` - um den Statuswert festzulegen =>`{"result":"OK"}`

**Vergessen Sie nicht, Folgendes hinzuzufügen `simpleApi` zu den in der Konfiguration zulässigen Diensten.**

### Einschränkungen

Wenn HTTPS (Sicherheit) oder Authentifizierung auf einer bestimmten Webinstanz aktiviert ist, funktioniert es nicht.

Sie können HTTPS und die Authentifizierung für diese Webinstanz deaktivieren, es ist jedoch besser, eine neue Webinstanz zu erstellen, die an … gebunden ist. `localhost` und wählen Sie diese Instanz in den Cloud-Einstellungen aus.

## Remote-Shell (SSH)

Auf **der Pro-Version** kann die Cloud als SSH-Jump-Host fungieren, sodass Sie von überall aus auf eine Shell (oder einen beliebigen TCP-Dienst) auf diesem Rechner zugreifen können, authentifiziert mit Ihrer Cloud-E-Mail-Adresse und Ihrem Passwort. Die interne SSH-Verbindung ist zwischen Ihrem Client und dem lokalen Server Ende-zu-Ende-verschlüsselt. `sshd` Die Cloud leitet also nur Bytes weiter.

Aktivieren Sie es unter **„Remote Shell“** in den Adaptereinstellungen:

- **Remote-Shell aktivieren** – standardmäßig deaktiviert.
- **Zulässige Ziele** – eine Regeltabelle; ein Ziel ist zulässig, wenn es in einer Zeile übereinstimmt. Dies ist die maßgebliche Zulassungsliste; die Cloud öffnet nichts, was der Adapter nicht erlaubt. Jede Zeile enthält:

  - **Host** – eine einzelne IP-Adresse oder ein Hostname (`127.0.0.1`, `localhost`), ein Joker (`192.168.*`), ein CIDR (`192.168.1.0/24`), oder ein Bereich (`192.168.1.10-192.168.1.50`).
  - **Ports** — eine Liste und/oder Bereiche (`22`, `22, 8081`, `8000-8100`), oder leer /`*` /`all` für jeden beliebigen Hafen.

  Standard: `127.0.0.1` Und `localhost`, ein beliebiger Port (nur auf diesem Rechner). So kann eine Zeile nur SSH auf dem ioBroker-Server freigeben, während eine andere ein ganzes Subnetz öffnet, z. B. `127.0.0.1 → 22` Plus `192.168.1.0/24 → *` Die

Stellen Sie dann eine Verbindung her (wobei Ihr eigener SSHD-Server von Port 22 verschoben wird, und `pi` (Benutzer dieses Rechners):

```bash
ssh -J <email>@iobroker.pro pi@localhost
```

`-L 8081:localhost:8081` tunnelt die Admin-Benutzeroberfläche, `scp` /`sftp` Dateien kopieren usw. UDP wird nicht übertragen (daher benötigt KNXnet/IP über UDP ein TCP-fähiges Gateway oder ein VPN).

Beim Start prüft der Adapter, ob ein SSH-Server auf `127.0.0.1:22` erreichbar ist, und veröffentlicht das Ergebnis im Datenpunkt ** `info.sshAvailable` **. Die Einstellungsseite liest diesen Datenpunkt live aus: Wird kein SSH-Server gefunden (oder ist das Konto nicht Pro), zeigt sie einen Hinweis an und **blendet die Einstellungen für die Remote-Shell vollständig aus**. Sie erscheinen also nur dann, wenn das Aktivieren tatsächlich eine Shell erreichen kann.

## Android-Anwendung

Bei der neuen Android-Anwendung wurde der Speicherort der Variablen für Helligkeit und Standort geändert.

Nun waren sie zu finden in `cloud.X.devices.NAME`:

- `cloud.X.devices.NAME.brightness`
- `cloud.X.devices.NAME.currentLocation`.
- `cloud.X.devices.NAME.batteryLevel`
- `cloud.X.devices.NAME.batteryState`.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 7.1.1 (2026-12-12)
* (@GermanBluefox) 7.1.0 was not published: its tests could not set up js-controller 8, which has no install script any more. The tests use @iobroker/testing 6.3.4 now, which does it

### 7.1.0 (2026-12-12)
* (@GermanBluefox) jarvis via the cloud (only pro): the new setting "Allow jarvis access" chooses the jarvis instance, and the adapter passes the messages of jarvis in the cloud to its socket on this machine. A cloud without jarvis does not use it. Before, jarvis in the cloud tried to reach port 8400 of the cloud and did not connect

### 7.0.0 (2026-11-28)
* (@GermanBluefox) (breaking) The adapter speaks only socket.io 4, with every address: `https://` and `wss://` name the same now. The clouds iobroker.net and iobroker.pro and their first address (port 10555) speak socket.io 4 and 1.7. socket.io-client 1.7 with its old dependencies is gone, and with it the way back to socket.io 1.7 when socket.io 4 could not be reached. An own cloud has to speak socket.io 4
* (@GermanBluefox) An address with the scheme in upper case (e.g. `HTTPS://iobroker.pro:10555`) is connected with TLS. Before, socket.io-client 4 took it for no TLS on port 80

### 6.4.0 (2026-11-15)
* (@GermanBluefox) Prepared the switch to socket.io 4: a cloud address with `wss://` is connected with socket.io 4. If it cannot be reached, the adapter goes back to the current cloud
* (@GermanBluefox) A cloud address counts as one of ioBroker.pro if it contains "iobroker.pro", whatever protocol and port it names. Before, only `https://iobroker.pro:<port>` did, so a pro key with `wss://iobroker.pro:<port>` was sent to `https://iobroker.pro:10555`
* (@GermanBluefox) After a big answer (e.g. all objects for the editor of vis-2 via the cloud) the adapter waits longer for the pong of the cloud: as long as a slow upload needs for what was sent, at most 160 seconds. Before, it disconnected with "Ping timeout" while the answer was still on its way, and the editor never got its objects
* (@GermanBluefox) After a lost connection the adapter always comes back: if it cannot get its app-key at the start because the network or the server is away (timeout, no DNS, reset, 5xx), it tries again after 10 seconds, then twice as long each time, at most every 5 minutes. Before, only "connection refused" was retried; any other network error (e.g. `ETIMEDOUT`) ended the start, and the instance stayed alive without a connection to the cloud. The request for the app-key now gives up after 15 seconds instead of minutes. A wrong login still stops with an error

### 6.3.0 (2026-11-09)
* (@GermanBluefox) Commands from the cloud run as the "access as" user of the web instance and no longer always as admin. If this user is restricted, the pages of web and admin only have its rights via cloud

## License
The MIT License (MIT)

Copyright (c) 2016-2026 bluefox <dogafox@gmail.com>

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