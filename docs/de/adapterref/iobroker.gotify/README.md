---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.gotify/README.md
title: ioBroker.gotify
hash: BfAeVBmYHRfnXXEeglEcEt9WZGtqeFWg5ILiXpPnScw=
---
![Logo](../../../en/adapterref/iobroker.gotify/admin/gotify.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.gotify.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.gotify.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/gotify-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/gotify-stable.svg)
![NPM](https://nodei.co/npm/iobroker.gotify.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/ThomasPohl/ioBroker.gotify/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.gotify

## gotify-Adapter für ioBroker

Sende Push-Benachrichtigungen von [ioBroker](https://iobroker.net/) an [Gotify](https://gotify.net/)

## Anforderungen

- Node.js >= 22
- js-controller >= 6.0.11
- Admin >= 7.6.20
- Ein laufender [Gotify-Server](https://gotify.net/docs/install)

## Installation

### Vorbereitung in Gotify

- Melden Sie sich mit Ihrem Benutzer an der Gotify-Weboberfläche an
- Erstellen Sie eine Anwendung für ioBroker
- Notieren Sie sich den Token der neuen Anwendung
  ![neue Anwendung](../../../en/adapterref/iobroker.gotify/img/newApplication.png)

### In ioBroker

- Öffnen Sie die Adapterliste im ioBroker-Admin und installieren Sie den Adapter **gotify**
- Erstellen Sie eine neue Instanz des Adapters.
- Geben Sie die URL Ihres Gotify-Servers ein, z. B. `http://gotify.example.com:8080`
- Geben Sie den Token der zuvor erstellten Anwendung ein

Der Token wird verschlüsselt gespeichert.

## Verwendung

### Blockly

Um mit Blockly Nachrichten zu senden, fügen Sie den Gotify-Baustein zu Ihrem Skript hinzu:
![Blockly](../../../en/adapterref/iobroker.gotify/img/gotify.blockly.png)

Der Baustein ermöglicht die Auswahl der Instanz, des Formats, der Priorität und eines optionalen Titels.
Wenn Sie Markdown als Format wählen, können Sie [Markdown](https://guides.github.com/features/mastering-markdown/) verwenden, um Ihre Nachrichten zu formatieren.

### JavaScript

Senden Sie eine einfache Nachricht mit dem Standardtoken:

```javascript
sendTo('gotify.0', 'send', {
    title: 'DG lüften',
    message: 'Luftfeuchtigkeit im DG zu hoch!',
});
```

Senden Sie eine Nachricht mit einem benutzerdefinierten Token (überschreibt den konfigurierten Standard-Token, nur JavaScript):

```javascript
sendTo('gotify.0', 'send', {
    title: 'Custom notification',
    message: 'This message uses a different token',
    priority: 8,
    contentType: 'text/markdown',
    token: 'AaBbCcDdEeFfGg123456',
});
```

Parameter des Befehls `send`:

| Parameter     | Erforderlich | Beschreibung                                                                                  |
| ------------- | ------------ | --------------------------------------------------------------------------------------------- |
| `message`     | Ja           | Text der Benachrichtigung                                                                     |
| `title`       | NEIN         | Titel der Benachrichtigung. Wird dieser weggelassen, verwendet Gotify den Namen der Anwendung |
| `priority`    | NEIN         | 0 bis 10. Wird dieser weggelassen, verwendet Gotify die Standardpriorität der Anwendung       |
| `contentType` | NEIN         | `text/plain` (Standard) oder `text/markdown`                                                  |
| `token`       | NEIN         | Token einer anderen Gotify-Anwendung. Überschreibt den Token aus den Instanzeinstellungen     |

Blockly bietet die Prioritäten minimal (0), niedrig (1), standard (4), hoch (8) und kritisch (10).
Wie eine Priorität angezeigt wird, hängt vom Client ab. In der Android-App erzeugt 0 keine Benachrichtigung, 1-3 eine lautlose, 4-7 eine mit Ton und 8-10 eine, die zusätzlich als Pop-up erscheint.

Wenn Sie einen Callback übergeben, antwortet der Adapter mit `{ sent: true }` oder `{ sent: false }`:

```javascript
sendTo('gotify.0', 'send', { message: 'Hello' }, result => {
    if (!result.sent) {
        log(`Gotify failed: ${getState('gotify.0.info.lastError').val}`, 'warn');
    }
});
```

### Benachrichtigungsmanager

Der Adapter unterstützt den Benachrichtigungsmanager von ioBroker. Wählen Sie im Benachrichtigungsmanager eine gotify-Instanz aus, um Systembenachrichtigungen (z. B. zu wenig freiem Speicherplatz) auf Ihrem Smartphone zu erhalten. Der Schweregrad wird einer Gotify-Priorität zugeordnet:
`notify` = 1, `info` = 4, `alert` = 10.

### Nachrichten für Skripte und KI-Agenten

`sendTo('gotify.0', 'help', {})` antwortet `{ help, commands }`: `help` beschreibt die Befehle mit ihren Parametern auf Englisch, für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren; `commands` listet jeden Befehl mit `write` auf
(`true`, wenn er etwas sendet).

## Staaten

| Zustand            | Beschreibung                                                                                                           |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| `info.connection`  | `true` ob der Gotify-Server beim Start bzw. zum Zeitpunkt des Versands der letzten Nachricht erreichbar war            |
| `info.lastSuccess` | Zeitstempel der zuletzt erfolgreich gesendeten Nachricht                                                               |
| `info.lastError`   | Grund des letzten Fehlers, z. B. `HTTP 401` (falscher Token) oder `ECONNREFUSED`; nach einem erfolgreichen Senden leer |

## Kommunikation

Das folgende Diagramm veranschaulicht, wie ioBroker Push-Benachrichtigungen an Ihr Smartphone sendet.
![Kommunikationsdiagramm](../../../en/adapterref/iobroker.gotify/img/iobroker.gotify-communication.png)

Sowohl ioBroker als auch die Smartphone-App verbinden sich über REST mit dem Gotify-Server. Die mobile App hält eine offene Websocket-Verbindung zum Gotify-Server, um neue Benachrichtigungen empfangen zu können.

Wenn der ioBroker-Adapter eine Benachrichtigung senden möchte, schickt er eine POST-Anfrage an den Gotify-Server. Der Gotify-Server übernimmt es, die Benachrichtigung an den Client weiterzuleiten.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Thomas Pohl) The token is no longer encrypted again on every start on systems with an old system secret
- (Thomas Pohl) Notification-manager messages use the priority of their severity instead of always 4
- (Thomas Pohl) A message only counts as sent if Gotify confirms it, and the token is not sent to other hosts by redirects
- (Thomas Pohl) Numbers and booleans are accepted as message and title

### 0.7.0 (2026-12-19)

- (Thomas Pohl) Blockly now sends the priority "minimum" (0) instead of falling back to the application default
- (Thomas Pohl) Notification-manager messages no longer contain leading whitespace
- (Thomas Pohl) The token is shown as a password field in the instance settings
- (Thomas Pohl) Documentation updated
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 0.6.1 (2026-10-25)

- (Thomas Pohl) Fix Blockly generator registration for compatibility with current Blockly versions

### 0.6.0 (2026-09-29)

- (Thomas Pohl) Adapter requires node.js >= 22 now
- (Thomas Pohl) Check the Gotify health endpoint on startup before marking the adapter connected
- (Thomas Pohl) Send tokens through the authentication header instead of exposing them in request URLs
- (Thomas Pohl) Report actual send results and expose the last successful send and sanitized error

### 0.5.0 (2025-12-28)

- (Thomas Pohl) Allow to overwrite token when sending messages (javascript only not for blockly)
- (Thomas Pohl) Update dependencies

### 0.4.0

- (Thomas Pohl) Support for notification-manager was added
- (Thomas Pohl) Blockly can now send messages with priority 10

## License

Licensed under the [Apache License, Version 2.0 (the "License")](https://github.com/ThomasPohl/ioBroker.gotify/blob/main/LICENSE);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

Copyright (c) 2024-2026 Thomas Pohl <post@thomaspohl.net>