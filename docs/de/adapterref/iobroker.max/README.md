---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.max/README.md
title: ioBroker.max
hash: kfQi2pKH8kE0gJXC+hU2GALyDPiRGyDIJ3zHFOe248k=
---
![Logo](../../../en/adapterref/iobroker.max/admin/max.png)

![Stabil](https://iobroker.live/badges/max-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.max.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.max.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.max.svg)
![NPM](https://nodei.co/npm/iobroker.max.png?downloads=true)
![Testen und Release](https://github.com/sadam6752-tech/ioBroker.max/actions/workflows/test-and-release.yml/badge.svg)
![Anzahl der Installationen](https://iobroker.live/badges/max-installed.svg)

# ioBroker.max

**ioBroker-Adapter für die Integration des MAX-Messenger-Bots**

Senden und Empfangen von Nachrichten über den [MAX-Messenger](https://max.ru)-Bot aus ioBroker.\
Analog zum ioBroker.telegram - Benachrichtigungen senden, Befehle empfangen, Geräte steuern.

## Merkmale

- Nachrichten an bestimmte Benutzer oder an alle bekannten Benutzer senden
- Nachrichten und Befehle von Benutzern empfangen
- Dynamische Benutzerobjekte, die beim ersten Kontakt angelegt werden
- Zugriffskontrolle über eine Liste erlaubter Benutzer-IDs
- Bilder, Videos, Audiodateien und sonstige Dateien senden (lokaler Pfad oder http(s)-URL, z. B. ein Kamera-Schnappschuss)
- Schaltflächen unter einer Nachricht (Menüs wie im Telegram-Adapter)
- Befehle nur an den Benutzer (oder Gruppenchat) beantworten, der sie gesendet hat - `communicate.request` / `communicate.response`
  wie im Telegram-Adapter
- Gruppenchats: an eine Gruppe senden, in der sich der Bot als Mitglied befindet, und deren Nachrichten empfangen
- Textformatierung (Markdown oder HTML), Nachrichten-IDs, Bearbeiten und Löschen gesendeter Nachrichten
- Fragen mit Antwortschaltflächen, die auf die Antwort warten (`ask`)
- ioBroker-Benachrichtigungen (notification-manager) und Blockly-Blöcke für den JavaScript-Adapter
- Sprachnachrichten werden als Dateien gespeichert und in `communicate.pathFile` angekündigt, wie im Telegram-Adapter (z. B. für die Spracherkennung durch einen anderen Adapter)
- Empfangene Fotos werden ebenfalls als Dateien gespeichert und in `communicate.pathFile` angekündigt (z. B. für einen KI-Agenten)
- `sendTo()`-Unterstützung für die Verwendung in Skripten

## Installation

Installieren Sie den Adapter über die ioBroker-**Admin**-Oberfläche: Öffnen Sie _Adapter_, suchen Sie nach `max` und installieren Sie den Adapter aus dem Repository _Latest_ oder _Stable_. Eine manuelle npm-Installation ist nicht erforderlich.

## Konfiguration

1. Erstellen Sie einen Bot im MAX-Messenger über **MasterBot** und erhalten Sie Ihren Token
2. Öffnen Sie die Adapter-Einstellungen in ioBroker Admin
3. Geben Sie den **Bot-Token** ein
4. Legen Sie optional **Erlaubte Benutzer-IDs** (durch Kommas getrennt) fest, um den Zugriff zu beschränken

Der Bot-Token wird **verschlüsselt** (`encryptedNative`) und **geschützt** (`protectedNative`) gespeichert: Der js-controller verschlüsselt ihn mit dem Systemgeheimnis, und andere Adapter können ihn nicht auslesen. Versionen bis einschließlich 0.1.11 speicherten ihn im Klartext; beim ersten Start von Version 0.1.12 verschiebt der Adapter einen solchen Token selbstständig in den verschlüsselten Speicher (Logeintrag `The MAX bot token is now stored encrypted`, danach ein Neustart). Falls der Token nach dem Update nicht gelesen werden kann (Logeintrag `token was rejected` oder `token is unreadable`), geben Sie ihn in den Einstellungen erneut ein.

### Zertifikat der MAX-API

Die MAX-API (`platform-api2.max.ru`) verwendet ein Zertifikat, das von der **Russian Trusted Root CA** des russischen Ministeriums für digitale Entwicklung ausgestellt wurde. Node.js enthält dieses Root-Zertifikat nicht und ignoriert den Zertifikatsspeicher des Betriebssystems, daher würden Verbindungen mit `fetch failed (UNABLE_TO_GET_ISSUER_CERT_LOCALLY)` fehlschlagen. Der Adapter liefert deshalb dieses Root-Zertifikat mit (`lib/certs/russian-trusted-root-ca.pem`, gültig bis 2032, SHA-256 `D2:6D:2D:02:31:B7:C3:9F:92:CC:73:85:12:BA:54:10:35:19:E4:40:5D:68:B5:BD:70:3E:97:88:CA:8E:CF:31`) und vertraut ihm **ausschließlich für die eigenen Anfragen an die MAX-API**. Auf dem Host muss nichts installiert werden, und der globale Zertifikatsspeicher von Node.js sowie alle anderen Adapter bleiben unverändert.

## Verwendung

In allen Beispielen steht `123456` für die ID eines MAX-Benutzers und `-987654321` für die ID eines Gruppenchats (Gruppenchat-IDs sind negativ). Ein Benutzer erhält eine ID, sobald er dem Bot schreibt oder auf **Start** drückt: Sie erscheint als Kanal `max.0.users.<userId>` und in `max.0.message.userId`.

### Senden über einen Datenpunkt

Schreiben Sie in `max.0.message.send`:

- `"123456|Hello World"` - sendet an den Benutzer 123456 (nur ein numerisches Präfix wird als Benutzer-ID übernommen)
- `"Hello everyone"` - sendet an alle bekannten Benutzer (wenn `sendToAllUsers` aktiviert ist); ein Text wie `"Status|ok"` ohne numerisches Präfix wird ebenfalls als Broadcast gesendet
- ein JSON-Objekt, z. B. `{"userId": 123456, "text": "Door", "image": "/opt/iobroker/snapshot.jpg"}` - mit denselben Feldern wie bei `sendTo()` unten; ohne `userId` handelt es sich um einen Broadcast

`max.0.users.<userId>.send` akzeptiert Klartext (wird unverändert gesendet, `|` eingeschlossen) oder dasselbe JSON-Objekt ohne `userId`.

Beispiele für Datenpunktwerte:

| Zustand                   | Wert                                                                                    | Wirkung                                            |
| ------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `max.0.message.send`      | `123456\|Washing machine is done`                                                       | Text an Benutzer 123456                            |
| `max.0.message.send`      | `Alarm armed`                                                                           | Text an alle bekannten Benutzer                    |
| `max.0.message.send`      | `{"userId": 123456, "text": "Front door", "image": "http://192.168.1.20/snapshot.jpg"}` | Kamerabild mit Bildunterschrift an Benutzer 123456 |
| `max.0.message.send`      | `{"text": "Monthly report", "file": "/opt/iobroker/report.pdf"}`                        | Datei an alle bekannten Benutzer                   |
| `max.0.users.123456.send` | `Hello`                                                                                 | Text an diesen Benutzer                            |
| `max.0.users.123456.send` | `{"image": ["/tmp/a.jpg", "/tmp/b.jpg"]}`                                               | Zwei Bilder an diesen Benutzer                     |
| `max.0.users.123456.send` | `{"video": "/tmp/clip.mp4", "text": "Motion in the garden"}`                            | Video mit Bildunterschrift an diesen Benutzer      |

### Senden über ein Skript

```javascript
sendTo('max.0', 'send', { userId: '123456', text: 'Hello!' });
// or to all:
sendTo('max.0', 'send', 'Hello everyone!');

// with an answer
sendTo('max.0', 'send', { userId: '123456', text: 'Hello!' }, res => {
    if (res.error) {
        log(`MAX: ${res.error}`, 'warn');
    } else {
        log(`MAX: sent as ${res.messageId}`);
    }
});
```

### Textformatierung

`format: 'markdown'` oder `format: 'html'` formatiert den Text mit der Auszeichnungssprache von MAX. Für Skripte, die für den Telegram-Adapter geschrieben wurden, wird außerdem `parse_mode` akzeptiert: `'HTML'` wird zu `html`, `'Markdown'` und `'MarkdownV2'` werden zu `markdown`. Ohne beides wird der Text wie bisher als Klartext gesendet. Die Formatierung funktioniert zusammen mit Anhängen und Schaltflächen, in `sendTo()`, in JSON-Datenpunktwerten (`message.send`, `users.<userId>.send`, `chats.<chatId>.send`) und in `editMessage`.

```javascript
sendTo('max.0', 'send', { userId: 123456, text: '<b>Alarm</b> in the <i>garage</i>', format: 'html' });
sendTo('max.0', 'send', { userId: 123456, text: '**Alarm** in the garage', format: 'markdown' });
sendTo('max.0', 'send', { userId: 123456, text: '<b>Alarm</b>', parse_mode: 'HTML' }); // Telegram style
```

Maßgeblich ist die Auszeichnung von MAX, nicht die von Telegram: Ein für Telegram MarkdownV2 maskierter Text (`\.`, `\!`) kann in MAX anders aussehen. Entfernen Sie beim Portieren eines solchen Skripts die Maskierung. Welche Tags und Markdown-Elemente MAX darstellt, ist in der Dokumentation der MAX-Bot-API beschrieben (<https://dev.max.ru/docs-api>).

### Nachrichten-IDs, Bearbeiten und Löschen

Jede `send` antwortet mit der ID der gesendeten Nachricht (`messageId`, wie `returnMessageIds: true` beim Telegram-Adapter):

| Empfänger                      | Antwort                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| ein Benutzer / ein Gruppenchat | `{ result: 'sent', messageId: 'mid.…' }`                                                                      |
| Broadcast                      | `{ result: 'sent', sent, failed, skipped, messages: [{ userId, messageId }], failures: [{ userId, error }] }` |

Mit der ID kann eine Nachricht später geändert oder entfernt werden:

```javascript
sendTo('max.0', 'send', { userId: 123456, text: 'Washing machine: 10 min left' }, res => {
    if (res.messageId) {
        // later: change the text (and the buttons)
        sendTo('max.0', 'editMessage', { messageId: res.messageId, text: 'Washing machine: <b>done</b>', format: 'html' });
        // or remove the message
        // sendTo('max.0', 'deleteMessage', { messageId: res.messageId });
    }
});
```

- `editMessage` `{ messageId, text?, format?, keyboard? }` antwortet `{ result: 'edited', messageId }`. Ohne
  `keyboard` bleiben die Schaltflächen erhalten, `keyboard: null` entfernt sie, ein neues `keyboard` ersetzt sie.
- `deleteMessage` `{ messageId }` antwortet `{ result: 'deleted', messageId }`.
- Fehler werden als `{ error }` zurückgegeben (siehe [Fehlerbehebung](#answers-of-sendto)).

### Fragen mit Antwortschaltflächen (ask)

`ask` sendet eine Frage mit einer Schaltfläche pro Antwort und wartet auf die Antwort des angefragten Benutzers (oder eines beliebigen Mitglieds des angefragten Gruppenchats). Der Callback erhält die Antwort:

```javascript
sendTo('max.0', 'ask', {
    userId: 123456,                        // or chatId: -987654321
    text: 'Open the gate?',
    answers: ['Yes', 'No'],
    timeout: 60,                           // seconds, default 60, at most 3600
}, answer => {
    if (answer.data === '0') {             // index of the pressed answer
        setState('0_userdata.0.gate', true);
    }
    // answer = { data: '0', text: 'Yes', userId, chatId, messageId }, or { timeout: true } without an answer
});
```

Die gedrückte Schaltfläche wird in MAX mit dem Text der Antwort bestätigt. Antworten werden nicht in `communicate.request` geschrieben. Offene Fragen enden mit `{ error: 'Adapter stopped' }`, wenn die Instanz gestoppt wird.

### ioBroker-Benachrichtigungen

Der Adapter empfängt Benachrichtigungen von ioBroker (`supportedMessages.notifications`), wie der Telegram-Adapter: Wählen Sie `max.0` in den Einstellungen des Adapters **notification-manager**. Eine Benachrichtigung wird als HTML und ohne Ton gesendet, mit ihrer Kategorie, dem Host und der neuesten Nachricht jeder Instanz:

- an jeden Benutzer in **Allowed User IDs** – auch an Benutzer, die noch nicht bekannt sind (sie müssen in dem Bot auf **Start** gedrückt haben, sonst lehnt MAX die Nachricht ab);
- ohne diese Liste an jeden bekannten Benutzer.

Die Einstellung **Send to all known users** gilt **nicht** für Benachrichtigungen. Der Adapter antwortet `{ sent: true }`, wenn mindestens ein Benutzer die Benachrichtigung erhalten hat, andernfalls `{ sent: false }`, damit der notification-manager den nächsten Messenger versuchen kann.

### Nachrichten für Skripte und KI-Agenten (help)

`sendTo('max.0', 'help', {})` antwortet `{ help, commands }`: `help` beschreibt alle Befehle mit ihren Parametern und antwortet auf Englisch, für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren; `commands` listet jeden Befehl mit `write` auf (`true`, wenn er etwas sendet, ändert oder löscht). Er funktioniert auch, wenn der Bot nicht läuft.

### Gemeinsame Nachrichtenbefehle (Katalog von ioBroker.assistant)

Neben seinen eigenen Befehlen beantwortet der Adapter die gemeinsamen Befehle der `message`-Familie aus dem [Katalog von ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant/blob/main/HELP.md), damit Agenten, Skripte und der Assistent jeden Messenger gleich behandeln können. Sie sind in der Antwort von `help` mit `standard: 'message.<command>'` aufgeführt. Die alten Befehle (`send`, `ask`, `editMessage`, `deleteMessage`) behalten ihre Antworten.

| Befehl                  | Nachricht                                                         | Antwort                                                             |
| ----------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| `message.getRecipients` | `{}`                                                              | `{ recipients: [{ id, name, kind: 'user' \| 'group', default? }] }` |
| `message.send`          | `{ text, recipient?, title?, file?, files?, priority?, format? }` | `{ ok: true, sent: 1, id }`                                         |
| `message.ask`           | `{ text, answers?, recipient?, timeoutSec? }`                     | `{ answer, index?, from, id }` oder `{ timeout: true }`             |
| `message.edit`          | `{ id, text }`                                                    | `{ ok: true, id }`                                                  |
| `message.delete`        | `{ id }`                                                          | `{ ok: true, id }`                                                  |

- `recipient`: die ID oder der Name eines bekannten Benutzers oder Gruppenchats (Groß-/Kleinschreibung wird nicht beachtet, ein exakter Name hat Vorrang vor einem Teiltreffer). Ohne diese Angabe wird der Standardempfänger verwendet: der einzige Benutzer in **Allowed User IDs** oder der einzige bekannte Empfänger.
- `file` / `files`: eine Data-URL, `{ data: '<base64>', contentType, fileName? }`, `iobfile://<adapter>.<n>/<path>` oder eine http(s)-URL. Ein Pfad auf dem ioBroker-Host wird hier nicht akzeptiert (`send` akzeptiert ihn).
- `title` wird oberhalb des Textes fett dargestellt; `priority: 'low'` sendet ohne Ton.
- `message.ask` ohne `answers` wartet auf die nächste Textnachricht des Empfängers.
- Fehlschläge antworten `{ error, reason }` mit `reason` `NOT_CONNECTED`, `NOT_FOUND` / `AMBIGUOUS` (mit `candidates`), `BAD_REQUEST` oder `NOT_SUPPORTED`.

```js
const res = await sendToAsync('max.0', 'message.send', { recipient: 'Anna', text: 'Dinner is ready' });
```

### Blockly

Der Adapter fügt der Kategorie **sendTo** des JavaScript-Adapters zwei Blöcke hinzu:

| Block                                                                                                                                                                                             | Erzeugt                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **MAX** – Instanz, Nachricht, Benutzer-ID oder Gruppenchat-ID (beide leer = alle bekannten Benutzer), Format, ohne Benachrichtigung, Anhang (Bild, Datei, Video, Audio: Pfad oder URL), Log-Level | `sendTo('max.0', 'send', { ... })`                                                                 |
| **ask via MAX** – Instanz, Frage, Benutzer-ID oder Gruppenchat-ID, Format, Log-Level, Antworten (Zahnradsymbol: Antworten hinzufügen), ein Zweig pro Antwort                                      | `sendTo('max.0', 'ask', { ..., answers: [...] }, async (msg) => { if (msg.data == '0') { ... } })` |

Mit **all instances** geht der Aufruf an jede Instanz des Adapters (`sendTo('max', ...)`).

### Nachrichten ohne Benachrichtigung

`notify: false` sendet eine Nachricht lautlos (kein Ton oder Popup auf dem Telefon). `disable_notification: true` des Telegram-Adapters wird ebenfalls akzeptiert, damit bestehende Skripte weiterhin funktionieren. Er funktioniert in `sendTo()` und in JSON-Datenpunktwerten.

```javascript
sendTo('max.0', 'send', {
    chatId: -987654321,
    text: 'Radiation: ' + getState('0_userdata.0.radiation').val + ' µSv/h',
    notify: false,
});
```

### Bilder, Videos, Audio und Dateien senden

```javascript
// a picture with a caption
sendTo('max.0', 'send', { userId: 123456, text: 'Front door', image: '/opt/iobroker/iobroker-data/snapshot.jpg' });

// straight from a camera in the local network (credentials in the URL are sent as basic auth)
sendTo('max.0', 'send', { userId: 123456, image: 'http://user:password@192.168.1.20/snapshot.jpg' });

// several attachments in one message
sendTo('max.0', 'send', { userId: 123456, image: ['/tmp/a.jpg', '/tmp/b.jpg'], file: '/opt/iobroker/report.pdf' });

// video and audio
sendTo('max.0', 'send', { userId: 123456, video: '/tmp/clip.mp4' });
sendTo('max.0', 'send', { userId: 123456, audio: '/tmp/doorbell.mp3' });
```

- `image`, `video`, `audio`, `file`: ein lokaler Dateipfad oder eine `http(s)`-URL, eine einzelne Zeichenkette oder eine Liste; `text` ist optional, wenn ein Anhang angegeben wird.
- Der Adapter lädt die Datei selbst (auch von Geräten im lokalen Netzwerk, die MAX nicht erreichen kann) und lädt sie zu MAX hoch; Dateien über 100 MB werden abgelehnt.
- Ein Broadcast lädt jeden Anhang nur einmal hoch und sendet ihn an alle Benutzer.

Der Callback erhält `{ result: 'sent', messageId }` für einen einzelnen Benutzer, `{ result: 'sent', sent, failed, skipped,
messages, failures }` für eine Broadcast-Nachricht oder `{ error: '...' }`, wenn nichts zugestellt wurde (kein Text und kein Anhang, Bot läuft nicht, ` sendToAllUsers` deaktiviert, keine bekannten Benutzer, Anhang nicht lesbar oder Upload fehlgeschlagen, Zustellung fehlgeschlagen).

Broadcasts erreichen nur Benutzer, die den Bot zuvor kontaktiert haben und die durch **Allowed User IDs** erlaubt sind.

### Befehle eines Benutzers beantworten (wie beim Telegram-Adapter)

Jede Nachricht (und jeder Tastendruck) wird wie folgt veröffentlicht `telegram.0.communicate.request`:

| Zustand                              | Inhalt                                                                                                                                   |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `max.0.communicate.request`          | `[Name]text` - wird **zuletzt** geschrieben, auf diesen Zustand auslösen                                                                 |
| `max.0.communicate.requestUserId`    | Benutzer-ID des Absenders                                                                                                                |
| `max.0.communicate.requestChatId`    | Gruppenchat-ID, `0` bei einem privaten Dialog                                                                                            |
| `max.0.communicate.requestMessageId` | MAX-Nachrichten-ID                                                                                                                       |
| `max.0.communicate.response`         | Text oder JSON-Objekt hier schreiben: er geht in denselben Gruppenchat oder privat an den Absender                                       |
| `max.0.communicate.pathFile`         | vollständiger Pfad der zuletzt empfangenen Sprachnachricht oder Fotodatei (siehe [Sprachnachrichten](#voice-messages), [Fotos](#photos)) |

Die IDs werden vor der Anfrage geschrieben, daher liest ein Skript, das durch `communicate.request` ausgelöst wird, die passenden Werte. Ein für den Telegram-Adapter geschriebenes Skript benötigt nur geringfügige Anpassungen:

```javascript
on({ id: 'max.0.communicate.request', ack: true, change: 'any' }, obj => {
    const value = String(obj.state.val);
    const user = value.substring(value.indexOf('[') + 1, value.indexOf(']'));
    const command = value.substring(value.indexOf(']') + 1).trim().toLowerCase();

    if (command === '/start' || command === 'menu') {
        setState('max.0.communicate.response', JSON.stringify({
            text: `Hello ${user}, what do you need?`,
            keyboard: [['Pool', 'Temperature'], ['Lights off']],
        }));
    } else if (command === 'pool') {
        const level = getState('0_userdata.0.pool.level').val;
        const volume = getState('0_userdata.0.pool.volume').val;
        setState('max.0.communicate.response', `Pool level: ${level} m, ${volume} m³`);
    }
});
```

Dasselbe mit `sendTo()` und dem Zustand pro Benutzer - die Antwort geht nur an den Absender:

```javascript
on({ id: /^max\.0\.users\.\d+\.last_message$/, ack: true, change: 'any' }, obj => {
    const userId = obj.id.split('.')[3];
    if (String(obj.state.val).trim().toLowerCase() === 'pool') {
        sendTo('max.0', 'send', { userId, text: `Pool level: ${getState('0_userdata.0.pool.level').val} m` });
    }
});
```

### Schaltflächen (Menü)

`keyboard` fügt Schaltflächen unter einer Nachricht hinzu: eine Liste von Zeilen, jede Zeile eine Liste von Schaltflächen (höchstens 7 pro Zeile, 30 Zeilen, 210 Schaltflächen).

| Taste                                          | Wirkung beim Drücken                                                                                              |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `'Pool'`                                       | sendet `Pool` als Nachricht des Benutzers - wird wie ein eingegebener Befehl behandelt                            |
| `{ text: 'Open gate', callback: 'gate_open' }` | die Nutzlast `gate_open` kommt in `communicate.request` (`[Name]gate_open`) und `users.<userId>.callback_data` an |
| `{ text: 'Website', url: 'https://…' }`        | öffnet den Link                                                                                                   |

```javascript
sendTo('max.0', 'send', {
    userId: 123456,
    text: 'Garden',
    keyboard: [
        ['Pool', 'Temperature'],
        [{ text: 'Open gate', callback: 'gate_open' }, { text: 'Camera', url: 'http://192.168.1.20/' }],
    ],
});

// confirm a callback button with a short notification
on({ id: 'max.0.communicate.request', ack: true, change: 'any' }, obj => {
    if (String(obj.state.val).endsWith(']gate_open')) {
        const userId = getState('max.0.communicate.requestUserId').val;
        setState('0_userdata.0.gate', true);
        sendTo('max.0', 'answerCallback', { userId, text: 'Gate opens' });
    }
});
```

Die Tastatur funktioniert auch in JSON-Zustandswerten, z. B. `max.0.users.123456.send` = `{"text": "Menu", "keyboard": [["Pool", "Temperature"]]}`.

### Gruppenchats

Fügen Sie den Bot in MAX einem Gruppenchat hinzu. Der Adapter erstellt den Kanal `max.0.chats.<chatId>` (nach dem Chat benannt), wenn der Bot hinzugefügt wird oder die erste Nachricht eintrifft. Je nach Gruppeneinstellungen muss der Bot möglicherweise Administrator sein, um alle Nachrichten zu empfangen.

| Zustand                                               | Inhalt                                                                   |
| ----------------------------------------------------- | ------------------------------------------------------------------------ |
| `max.0.chats.<chatId>.last_message`                   | letzte Nachricht im Chat                                                 |
| `max.0.chats.<chatId>.last_user_id` / `last_username` | Absender der letzten Nachricht                                           |
| `max.0.chats.<chatId>.callback_data`                  | zuletzt im Chat gedrückte Schaltflächen-Nutzlast                         |
| `max.0.chats.<chatId>.send`                           | Text oder JSON (Anhänge, Tastatur), der an den Chat gesendet werden soll |

Nachrichten in einer Gruppe setzen außerdem `max.0.message.chatId` und `max.0.communicate.requestChatId`, sodass `max.0.communicate.response` in der Gruppe antwortet. Gruppenmitglieder werden nicht als Einträge unter `max.0.users` aufgeführt und erhalten keine Broadcasts.

```javascript
// to a group chat
sendTo('max.0', 'send', { chatId: -987654321, text: 'Washing machine is done' });
sendTo('max.0', 'send', { chatId: -987654321, image: 'http://192.168.1.20/snapshot.jpg', text: 'Doorbell' });
```

Über den Zustand: `max.0.message.send` = `-987654321|Washing machine is done` (eine negative ID vor `|` ist immer ein Gruppenchat, niemals ein Broadcast), oder `max.0.chats.-987654321.send` = `Washing machine is done`. Ein negatives `userId` in `sendTo()` wird ebenfalls als `chatId` behandelt.

### Sprachnachrichten

Eine Sprachnachricht von einem erlaubten Benutzer (siehe **Allowed User IDs**) wird heruntergeladen und im Datenordner von ioBroker gespeichert:

```
<iobroker-data>/max_<instance>/voice/<message id>.<ext>
```

zum Beispiel `/opt/iobroker/iobroker-data/max_0/voice/mid.0000abc.ogg`. Die Dateiendung stammt aus dem Content-Type des Downloads (oder der URL), standardmäßig `.ogg`. Die neuesten 20 Dateien werden behalten, ältere werden gelöscht.

Der Adapter schreibt anschließend in dieser Reihenfolge:

1. `max.0.communicate.requestChatId`, `max.0.communicate.requestUserId`, `max.0.communicate.requestMessageId` - den Absender der Sprachnachricht;
2. `max.0.communicate.pathFile` - den vollständigen Pfad der Datei (immer mit `/` als Trennzeichen).

Dies ist dieselbe Schnittstelle wie `telegram.0.communicate.pathFile` beim Telegram-Adapter, daher kann ein Adapter oder Skript, das Telegram-Sprachnachrichten transkribiert, ebenso auf `max.0` verweisen. Eine Nachricht, die nur eine Sprachnachricht enthält, schreibt `communicate.request`, `message.received` oder `users.<userId>.last_message` nicht mit einem leeren Text; eine Sprachnachricht mit Beschriftung schreibt sowohl den Text als auch die Datei.

```javascript
on({ id: 'max.0.communicate.pathFile', ack: true, change: 'any' }, obj => {
    const file = String(obj.state.val);
    if (!file.includes('/voice/')) {
        return;
    }
    const userId = getState('max.0.communicate.requestUserId').val;
    const chatId = getState('max.0.communicate.requestChatId').val;   // 0 = private dialog
    log(`Voice message from ${userId}${chatId ? ` in chat ${chatId}` : ''}: ${file}`);
    // e.g. hand the file to a speech recognition, then answer with
    // sendTo('max.0', 'send', chatId ? { chatId, text } : { userId, text });
});
```

Die Datei liegt auf dem ioBroker-Host der Instanz `max`; ein Verbraucher auf einem anderen Host eines Multihost-Systems kann sie nicht lesen. Mit Log-Level `debug` protokolliert der Adapter die Anhangstypen jeder eingehenden Nachricht (`Attachments of message …: audio{payload:url,token}`) sowie den Pfad jeder gespeicherten Sprachnachricht.

### Fotos

Fotos von einem erlaubten Benutzer (Anhänge vom Typ `image`) werden wie Sprachnachrichten heruntergeladen und gespeichert, immer und ohne Einstellung:

```
<iobroker-data>/max_<instance>/photo/<message id>.<ext>          one photo in the message
<iobroker-data>/max_<instance>/photo/<message id>_<n>.<ext>      several photos: _1, _2, ...
```

zum Beispiel `/opt/iobroker/iobroker-data/max_0/photo/mid.0000abc.jpg`. Die Dateiendung (`.jpg`, `.png`, `.webp`, `.gif`) stammt aus dem Content-Type des Downloads, sonst aus den ersten Bytes der Datei, sonst aus der URL; standardmäßig `.jpg`. Dateien größer als 20 MB werden nicht heruntergeladen. Die neuesten **50 Dateien** des Fotoordners werden behalten; ältere werden gelöscht, wenn ein neues Foto gespeichert wird (der Sprachordner behält seine eigenen neuesten 20 Dateien).

Der Adapter schreibt in dieser Reihenfolge:

1. `max.0.communicate.requestChatId`, `max.0.communicate.requestUserId`, `max.0.communicate.requestMessageId` - den Absender der Nachricht;
2. `max.0.communicate.pathFile` - einmal für jedes Foto, mit dem vollständigen Pfad der Datei (immer mit `/` als Trennzeichen);
3. nur wenn die Nachricht eine Beschriftung hat: `max.0.communicate.request` (`[Name]caption`), wie bei einer Textnachricht.

Fotos und Bildunterschrift einer Nachricht tragen dieselbe `communicate.requestMessageId`, sodass ein Consumer sie zusammenführen kann.
Ein Foto ohne Bildunterschrift schreibt nur `communicate.pathFile`; `communicate.request`, `message.received` und
`users.<userId>.last_message` bleiben unverändert. Fotos von Benutzern, die nicht erlaubt sind, werden nicht heruntergeladen. Ein Foto, dessen
Download fehlschlägt, wird als Warnung protokolliert (`Photo 1 of 2 from … could not be saved: …`); die übrigen Fotos und die Bildunterschrift werden trotzdem veröffentlicht.

```javascript
const photos = {};   // message id -> list of files

on({ id: 'max.0.communicate.pathFile', ack: true, change: 'any' }, obj => {
    const file = String(obj.state.val);
    if (!file.includes('/photo/')) {
        return;                                  // a voice message
    }
    const messageId = getState('max.0.communicate.requestMessageId').val;
    (photos[messageId] = photos[messageId] || []).push(file);
    log(`Photo ${file} from ${getState('max.0.communicate.requestUserId').val}`);
});

on({ id: 'max.0.communicate.request', ack: true, change: 'any' }, obj => {
    const messageId = getState('max.0.communicate.requestMessageId').val;
    const files = photos[messageId];
    if (files) {
        delete photos[messageId];
        log(`Caption ${obj.state.val} belongs to ${files.join(', ')}`);
    }
});
```

MAX liefert pro Foto genau eine Download-URL; eine Auswahl von Größen gibt es nicht, daher speichert der Adapter das Foto so, wie MAX es anbietet.
Wie bei Sprachnachrichten liegt die Datei auf dem ioBroker-Host der `max`-Instanz.

### Verbindungsstatus

`max.0.info.connection` ist `true`, solange der Adapter Aktualisierungen von der MAX-API empfängt. Eine verlorene Verbindung wird als Warnung protokolliert
und automatisch erneut versucht; ein Token, das die MAX-API ablehnt, wird als Fehler gemeldet und nicht erneut versucht.

### Nachrichten empfangen

Abonnieren Sie `max.0.message.received`; `max.0.message.userId` (Absender) und `max.0.message.chatId` (Gruppenchat, `0`
bei einem privaten Dialog) werden davor geschrieben. Um dem Absender zu antworten, verwenden Sie vorzugsweise `max.0.communicate.request` oder
`max.0.users.<userId>.last_message` (siehe oben).

### Benutzerspezifische Datenpunkte

Jeder Benutzer erhält unter `max.0.users.<userId>` einen eigenen Kanal:

- `last_message` — zuletzt empfangene Nachricht
- `send` — hierhin schreiben, um direkt an diesen Benutzer zu senden
- `callback_data` — zuletzt empfangene Payload eines Button-Callbacks
- `username` — Anzeigename
- `started` — `true`, sobald der Benutzer im Bot auf „Start“ gedrückt hat

Bekannte Benutzer werden nach einem Neustart des Adapters aus dem Objektbaum wiederhergestellt, sodass
Broadcasts weiterhin funktionieren, ohne dass jeder Benutzer erneut schreiben muss.

## Fehlerbehebung

### Ursache eines Fehlers finden

`sendTo()` antwortet auf jeden Aufruf. Protokollieren Sie die Antwort – sie nennt die Ursache:

```javascript
sendTo('max.0', 'send', { chatId: -987654321, text: 'Test' }, res => {
    log('MAX: ' + JSON.stringify(res), res && res.error ? 'warn' : 'info');
});
```

`{"result":"sent"}` bedeutet, dass MAX die Nachricht angenommen hat. Für mehr Details setzen Sie den Log-Level der Instanz `max.0` auf
`debug` (Instanzen → `max.0` → Log-Level): Jede eingehende Nachricht wird mit Absender und Chat protokolliert.

### Antworten von `sendTo()`

| Antwort                                                                                                            | Ursache                                                                                                                                                                                       | Lösung                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| gar keine Antwort                                                                                                  | Adapterversion unter 0.1.6 (kein `messagebox`), oder die Instanz läuft nicht                                                                                                                  | Adapter aktualisieren, prüfen, ob `max.0` läuft                                                                                                             |
| `No text or attachment given`                                                                                      | weder `text` noch `image` / `video` / `audio` / `file` angegeben (ein `keyboard` allein reicht nicht aus)                                                                                     | Text hinzufügen                                                                                                                                             |
| `Unknown command: …`                                                                                               | `sendTo('max.0', '<command>', …)` mit einem anderen Befehl als `send`, `editMessage`, `deleteMessage`, `ask`, `answerCallback`, `sendNotification`, `help` oder einem der `message.*`-Befehle | Einen dieser Befehle verwenden                                                                                                                              |
| `Bot not initialized`                                                                                              | Der Bot läuft nicht: kein Token, oder das Token wurde beim Start abgelehnt                                                                                                                    | Protokoll von `max.0` beim Start prüfen                                                                                                                     |
| `sendToAllUsers is disabled`                                                                                       | Ein Broadcast (ohne `userId` / `chatId`, oder einfacher Text in `message.send`), während **Send to all known users** deaktiviert ist                                                          | Die Option aktivieren oder `userId` / `chatId` angeben. Adapterversionen unter 0.1.9 kennen `chatId` nicht und behandeln einen solchen Aufruf als Broadcast |
| `No known users`                                                                                                   | Broadcast, aber noch kein Benutzer hat dem Bot geschrieben (oder keiner ist in **Allowed User IDs** enthalten)                                                                                | Die Benutzer im Bot auf **Start** drücken lassen                                                                                                            |
| `Delivery failed for all users`                                                                                    | Broadcast, jede einzelne Zustellung ist fehlgeschlagen                                                                                                                                        | Die Warnungen `Failed to send to <userId>` im Protokoll prüfen                                                                                              |
| `Invalid userId: …` / `Invalid chatId: …`                                                                          | Die ID ist keine ganze Zahl                                                                                                                                                                   | Die Nummer aus `max.0.users` / `max.0.chats` verwenden                                                                                                      |
| `Use either userId or chatId`                                                                                      | Beides angegeben                                                                                                                                                                              | Nur eines davon angeben                                                                                                                                     |
| `Invalid keyboard: …`                                                                                              | Falsche `keyboard` (die Meldung nennt Zeile/Button, z. B. `button 1/2 has no text`)                                                                                                           | Siehe [Buttons](#buttons-menu)                                                                                                                              |
| `Invalid image: expected a file path or an http(s) URL`                                                            | Ein Anhang ist kein String (gleiches gilt für `video`, `audio`, `file`)                                                                                                                       | Einen Pfad oder eine URL als Text angeben                                                                                                                   |
| `Cannot attach image …: Cannot read …: ENOENT`                                                                     | Die Datei existiert nicht auf dem ioBroker-Host (`EACCES`: keine Berechtigung)                                                                                                                | Pfad und Berechtigungen des Benutzers `iobroker` prüfen                                                                                                     |
| `Cannot attach …: … is too large`                                                                                  | Datei größer als 100 MB                                                                                                                                                                       | Eine kleinere Datei senden                                                                                                                                  |
| `Cannot attach …: Download of … failed: HTTP 401` / `404`                                                          | Die URL erfordert Zugangsdaten oder existiert nicht                                                                                                                                           | `http://user:password@host/…`; die URL im Browser prüfen                                                                                                    |
| `Cannot attach …: Upload of … failed: HTTP …`                                                                      | MAX hat den Upload abgelehnt (z. B. Dateityp oder Größe)                                                                                                                                      | Ein anderes Format versuchen                                                                                                                                |
| `answerCallback needs userId and text` / `No button press of user … to answer`                                     | `answerCallback` ohne Daten, oder der Button-Druck wurde bereits beantwortet                                                                                                                  | Jeden Button-Druck genau einmal beantworten                                                                                                                 |
| `Invalid format: …` / `Invalid parse_mode: …`                                                                      | `format` ist nicht `markdown` / `html`, `parse_mode` nicht `HTML` / `Markdown` / `MarkdownV2`                                                                                                 | Einen dieser Werte verwenden oder das Feld weglassen                                                                                                        |
| `editMessage needs messageId` / `deleteMessage needs messageId`                                                    | Keine `messageId` angegeben                                                                                                                                                                   | Übernehmen Sie es aus der Antwort von `send`                                                                                                                |
| `editMessage needs text or keyboard`                                                                               | `editMessage` ohne etwas zu ändern                                                                                                                                                            | `text` und/oder `keyboard` angeben                                                                                                                          |
| `Edit failed: …` / `Delete failed: …`                                                                              | MAX hat die Änderung abgelehnt (der Grund folgt, z. B. die Nachricht ist zu alt oder stammt nicht von diesem Bot)                                                                             | Prüfen Sie die `messageId`                                                                                                                                  |
| `404: …` auf `editMessage` / `deleteMessage`                                                                       | Die Nachricht existiert nicht (bereits gelöscht, falsche ID)                                                                                                                                  | Prüfen Sie die `messageId`                                                                                                                                  |
| `ask needs userId or chatId` / `ask needs a text` / `ask needs 1 to 30 answers` / `ask: every answer needs a text` | Unvollständige `ask`                                                                                                                                                                          | Geben Sie genau einen Empfänger, eine Frage und 1–30 Antworten an                                                                                           |
| `{ timeout: true }` (Antwort von `ask`)                                                                            | Niemand hat rechtzeitig geantwortet                                                                                                                                                           | Erhöhen Sie `timeout` (Sekunden, maximal 3600)                                                                                                              |
| `Adapter stopped` (Antwort von `ask`)                                                                              | Die Instanz wurde beendet, während die Frage offen war                                                                                                                                        | Fragen Sie erneut                                                                                                                                           |

### Fehler der MAX-API

Fehler, die von MAX zurückgegeben werden, haben die Form `<HTTP status>: <text>`.

| Fehler                      | Ursache                                                                                                                                                                            | Lösung                                                                                                                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `401: Invalid access_token` | Der Token ist falsch oder wurde widerrufen; beim Start meldet das Protokoll `the token was rejected`, und der Adapter wiederholt den Versuch nicht                                 | Kopieren Sie den Token erneut aus MasterBot in die Einstellungen                                                                                                            |
| `404: Chat not found`       | Der Bot dieses Adapters ist **kein Mitglied** der Gruppe, oder die Chat-ID ist falsch. Typisch, wenn die ID aus einem Skript übernommen wurde, das einen anderen Bot verwendet hat | Fügen Sie den Bot dieses Adapters (der Token in den Einstellungen) zur Gruppe hinzu, schreiben Sie dort eine Nachricht und übernehmen Sie die ID aus `max.0.chats.<chatId>` |
| `403: …`                    | Der Bot darf dort nicht schreiben, z. B. weil ihm in der Gruppe keine Rechte eingeräumt wurden oder der Benutzer den Bot blockiert hat                                             | Geben Sie dem Bot Rechte in der Gruppe, oder bitten Sie den Benutzer, erneut auf **Start** zu drücken                                                                       |
| `429: …`                    | Zu viele Anfragen                                                                                                                                                                  | Senden Sie seltener oder fassen Sie Nachrichten zusammen                                                                                                                    |
| `400: …`                    | MAX hat den Inhalt abgelehnt (z. B. ein Text, der zu lang ist – maximal 4000 Zeichen)                                                                                              | Kürzen Sie den Text, und prüfen Sie die Anhänge                                                                                                                             |

### Verbindungsprobleme (Protokoll von `max.0`)

| Protokolleintrag                                                 | Ursache                                                                                    | Lösung                                                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `fetch failed (UNABLE_TO_GET_ISSUER_CERT_LOCALLY …)`             | Adapter unter Version 0.1.7: Node.js vertraut dem Zertifikat der MAX-API nicht             | Aktualisieren Sie den Adapter (siehe [Zertifikat der MAX-API](#certificate-of-the-max-api)) |
| `Voice message from <userId> could not be saved: …`              | Der Download einer Sprachnachricht ist fehlgeschlagen (Ursache in der Meldung)             | Prüfen Sie die Verbindung; die nächste Sprachnachricht wird erneut versucht                 |
| `fetch failed (ENOTFOUND …)` / `(EAI_AGAIN …)`                   | DNS: Der Host kann `platform-api2.max.ru` nicht auflösen                                   | Prüfen Sie die DNS-Einstellungen bzw. den Internetzugang des ioBroker-Hosts                 |
| `fetch failed (ECONNREFUSED …)` / `(ETIMEDOUT …)`                | Keine Verbindung (Firewall, Proxy, kein Internet)                                          | Erlauben Sie ausgehendes HTTPS zu `platform-api2.max.ru`                                    |
| `Connection to the MAX API lost: …`                              | Kurzer Ausfall; `info.connection` wird auf false gesetzt                                   | Nichts – der Adapter verbindet sich erneut und protokolliert `Connected to the MAX API`     |
| `Failed to start MAX bot: … Retrying in 60 s`                    | Keine Verbindung beim Start                                                                | Der Adapter versucht es alle 60 s erneut                                                    |
| `No MAX bot token configured!`                                   | Das Token-Feld ist leer                                                                    | Geben Sie den Token ein                                                                     |
| `The stored MAX bot token is unreadable …`                       | Der Token wurde beschädigt (z. B. durch Version 0.1.3)                                     | Geben Sie den Token in den Einstellungen erneut ein                                         |
| `The MAX bot token is now stored encrypted (one-time migration)` | Aktualisierung von einer Version bis einschließlich 0.1.11 – eine Information, kein Fehler | Nichts, der Adapter wird einmal neu gestartet                                               |

### Nachrichten aus einer Gruppe kommen nicht an

Wenn `max.0.chats.<chatId>` nach dem Hinzufügen des Bots und einer Nachricht in der Gruppe nicht erscheint, empfängt der Bot die Gruppennachrichten nicht: Machen Sie ihn zum Administrator der Gruppe. Bei der Protokollstufe `debug` wird jede empfangene Nachricht als `Message from <userId> in chat <chatId>: …` protokolliert.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

### 0.3.0 (2026-12-08)
- (sadam6752-tech) Shared commands of the ioBroker.assistant catalog (family `message`): `message.send`,
  `message.ask`, `message.edit`, `message.delete` and `message.getRecipients`, marked with `standard` in `help`;
  the old commands keep their answers. Unknown commands answer with `reason: 'NOT_SUPPORTED'`
- (sadam6752-tech) `@iobroker/testing` 6.3.4 (repository checker W0037)

### 0.2.2 (2026-11-20)
- (@GermanBluefox) Added the message `help`: a description of all messages for AI agents (e.g. pi-agent), and
  `common.supportedMessages.help`

### 0.2.1 (2026-11-04)
- (sadam6752-tech) Received photos are saved in `<iobroker-data>/max_<instance>/photo/` (several photos of one message
  as `<mid>_1`, `<mid>_2`, ...) and announced in `communicate.pathFile`: request ids first, then one path per photo,
  then the caption in `communicate.request` — all with the same `requestMessageId`; the newest 50 photos are kept

### 0.2.0 (2026-11-04)
- (sadam6752-tech) Text formatting: `format: 'markdown' | 'html'` in `sendTo()`, JSON state values and `editMessage`;
  `parse_mode` of the Telegram adapter is accepted (`HTML` → html, `Markdown` / `MarkdownV2` → markdown)
- (sadam6752-tech) `send` answers with the message id (`messageId`), a broadcast with `messages` and `failures`;
  new commands `editMessage` and `deleteMessage`
- (sadam6752-tech) New command `ask`: question with answer buttons, the callback receives the pressed answer or
  `{ timeout: true }`
- (sadam6752-tech) ioBroker notifications (notification-manager, `supportedMessages.notifications`): sent to the
  allowed users, or to all known users; answered with `{ sent: true | false }`
- (sadam6752-tech) Blockly blocks "MAX" and "ask via MAX" for the JavaScript adapter, in eleven languages

### 0.1.13 (2026-11-03)
- (sadam6752-tech) Voice messages: a voice message from an allowed user is saved in
  `<iobroker-data>/max_<instance>/voice/` (newest 20 files) and its path is written to the new state
  `communicate.pathFile`, after `communicate.requestChatId` / `requestUserId` / `requestMessageId` — the contract of
  the Telegram adapter
- (sadam6752-tech) A message without text (e.g. a pure voice message) no longer writes empty text into
  `communicate.request`, `message.received` and `users.<userId>.last_message`
- (sadam6752-tech) Debug log of the attachment types of incoming messages

## License

MIT License

Copyright (c) 2026 sadam6752-tech sadam6752@gmail.com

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