---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/sharedcommands.md
title: Gemeinsame Befehle
lastChanged: 19.12.2026
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
hash: QMTw9o2gKUMKknJqzmXELWZEVH36CFPNVfjj8KGODJA=
---
# Gemeinsame Befehle für ioBroker-Adapter

Ein Katalog mit `sendTo` Befehlen, die Adapter einer Art gemeinsam nutzen können: Messenger, Lautsprecher, Medienplayer, Fernseher,
Bildschirme, Kameras, Historiendatenbanken und so weiter. Jeder Adapter wählt die Befehle aus, die zu ihm passen, implementiert sie mit den
Namen, Parametern und Antworten, die hier angegeben sind, und kennzeichnet sie in seiner `help`-Antwort.

**Warum.** Viele Adapter beantworten inzwischen die Nachricht [`help`](/docs/dev/adapterhelp.md), sodass ein Agent (pi-agent, der MCP-
Server) herausfinden kann, was ein Adapter kann. Er muss aber trotzdem jeden Hilfetext lesen und die Namen jedes
Adapters ermitteln. Wenn alle Player `play {uri, device}` und alle Kameras `snapshot {camera}` beantworten:

- kann ioBroker.assistant ohne das Cloud-LLM selbstständig "spiele X auf Y" oder "zeige die Türkamera auf dem Fernseher" umsetzen, und zwar für
  jeden Adapter dieser Art - ohne einen eigenen Parser für jeden einzelnen Adapter (wie es heute für Spotify,
  YouTube und home3d nötig ist);
- kann pi-agent, das die Hilfetexte liest, alle Adapter einer Art gleich behandeln, statt für jeden Adapter eine eigene Vorgehensweise zu verwenden;
- können Skripte und Agenten mit einem neuen Adapter arbeiten, ohne ihn kennenlernen zu müssen;
- wird die Ausgabe eines Adapters zur Eingabe eines anderen: ein Bild von `camera.snapshot` oder echarts geht direkt in
  `message.send {file}` eines Messengers oder `screen.show {image}` einer Anzeige.

**Status:** Vorschlag vom November 2026. "Vorhanden" stammt aus zwei Quellen: den Hilfetexten der Adapter (viele davon noch nicht veröffentlicht) und den Nachrichtenhandlern von 103 Adaptern, gelesen auf GitHub (Standard-Branch) am 21.11.2026. Diese
103 wurden nach einer Prüfung aller 861 Adapter des Repositorys ausgewählt, von denen 387 Nachrichten annehmen. "Kandidaten" sind
Adapter, die einen Befehl implementieren könnten, ausgewählt nach dem, was sie tun; ihr Code wurde nicht geprüft, außer der Adapter ist
irgendwo unter "Vorhanden" ebenfalls aufgeführt. Adapter ändern sich: was ein Adapter heute beantwortet, steht in seiner eigenen `help`-Antwort.

**Ihr Adapter fehlt oder ist falsch aufgeführt, oder ein Befehl sollte anders aussehen?** Eröffnen Sie ein Issue oder einen Pull Request
für diese Seite. Der Katalog funktioniert nur, wenn er zeigt, was die Adapter tatsächlich tun.

**Legende**

- ✅ Der Adapter hat den Befehl mit diesem Namen und diesen Parametern (kleine Abweichungen in Klammern).
- ≈ Er tut dasselbe unter einem anderen Namen oder mit anderen Parametern (in Klammern angegeben). Der einfache Schritt: den Standardnamen als Alias hinzufügen, der die Parameter abbildet.
- 🔸 Nur über Datenpunkte, ohne Antwort (der Datenpunkt ist benannt).
- `[{value, label}]`: eine Liste, die für eine Auswahl im Admin erstellt wurde.

---

## Regeln für alle Befehle

1. **Namen** genau wie hier angegeben (camelCase). Ein Adapter, der einen solchen Befehl bereits unter einem anderen Namen hat, behält ihn und
   fügt den Standardnamen als Alias hinzu. Der Alias übernimmt die Parameter und gibt die Antwort dieses Katalogs zurück; der alte
   Name behält seine eigene Antwort für alte Skripte. Ist der kurze Name bereits von einem Befehl mit einer anderen Antwort belegt
   (`send` von Telegram beantwortet eine Zahl), fügt der Adapter den **vollständigen Namen** als Alias hinzu:
   `{command: 'message.send', standard: 'message.send'}`. Ein vollständiger Name kollidiert nie mit einem alten Befehl, und ein
   Client sendet, was auch immer `command` in der Hilfeantwort angegeben ist.
2. **Kennzeichnen in `help`.** In der `commands`-Liste der Hilfeantwort erhält ein Befehl, der diesem Katalog folgt,
   `standard: "<family>.<command>"`, z. B. `{command: 'snapshot', write: false, standard: 'camera.snapshot'}`.
   Ein Client findet jede Instanz, die etwas kann, indem er `help` an alle Instanzen mit
   `common.supportedMessages.help` sendet und nach `standard` filtert. Die Familie wird benötigt, weil derselbe Name
   unterschiedliche Bedeutungen haben kann: `getEvents` eines Kalenders ist nicht `getEvents` einer Kamera. Alles Weitere bleibt wie in
   [der Nachricht `help`](/docs/dev/adapterhelp.md) beschrieben.
3. **Parameter**: die hier angegebenen Namen (`?` = optional). Zusätzliche Parameter des Adapters sind erlaubt; unbekannte werden
   ignoriert, nicht abgelehnt.
4. **Antworten**: Erfolg = ein Objekt ohne `error` (nicht `error: null` oder `error: false`). Fehler =
   `{error: "<text for a human>", reason?: "<CODE>"}` - nicht `err` oder `error_message`, und kein `Error`-Objekt (es
   kommt nach JSON als `{}` an). Übliche Codes: `NOT_CONNECTED` (Gerät oder Dienst offline), `NOT_FOUND` (unbekanntes Gerät
   oder Element; `candidates: [names]` hinzufügen), `AMBIGUOUS` (der Name passt auf mehrere; `candidates`), `NOT_SUPPORTED` (dieses Gerät
   kann es nicht, oder unbekannter Befehl), `NOT_ALLOWED` (die Einstellungen verbieten es), `BAD_REQUEST` (ein Parameter fehlt
   oder ist falsch), `TIMEOUT`, sowie Codes des Adapters. Jede Nachricht mit einem Callback erhält eine Antwort, auch bei Fehlern und
   bei unbekannten Befehlen - ohne Antwort wartet der Aufrufer die gesamte Zeitüberschreitung ab. Ein Befehl mit Wirkung
   wird auch dann ausgeführt, wenn der Aufrufer keinen Callback angibt.
5. **Geräte und Orte**: `device` (oder `camera`, `screen`, `lock` …) = die ID, die der Adapter verwendet, oder der Name, den der Benutzer vergibt, ohne Berücksichtigung der Groß-/Kleinschreibung verglichen; ein exakter Name hat Vorrang vor einem Teiltreffer; passen mehrere, → `AMBIGUOUS`. `room` = ein ioBroker-Raum (`enum.rooms.kitchen`) oder dessen Name. Listen antworten mit `{<things>: [{id, name, room?, …}]}`.
6. **Zeiten**: `start`, `end`, `at` als Millisekunden seit 1970 oder als ISO-8601-Text (ohne Zeitzone = lokale Zeit des Hosts); Dauern in `seconds`. Zeiten in Antworten: Millisekunden seit 1970.
7. **Bilder und Dateien**: Eine Antwort enthält `{data, contentType}`, `data` = Base64 ohne `data:`-Präfix (wie es frigate tut; echarts liefert stattdessen eine Data-URL). Kein Node.js-Buffer (er kommt als `{type: 'Buffer', data: [bytes]}` an) und kein Pfad auf der Festplatte des Hosts (der Aufrufer kann auf einem anderen Host laufen). Die Option `fileName` speichert die Datei außerdem in den Dateien des Adapters und antwortet mit `file: "<adapter>.<n>/<path>"`, was ein Messenger als `iobfile://<file>` versendet. Videos nur als `file`, niemals als Daten über den Message-Bus. Ein Parameter, der ein Bild oder eine Datei entgegennimmt (`image`, `file`), akzeptiert eine Data-URL, Base64 mit `contentType`, einen `iobfile://`-Pfad oder eine http(s)-URL.
8. **Sprache**: Texte, die der Adapter erzeugt (Beschreibungen, gesprochene Texte), in `language?` (ISO 639-1), Standard ist die Systemsprache.
9. **Antwort, wenn der Vorgang erledigt oder abgelehnt ist, nicht wenn er gesendet wird**: `play` antwortet, wenn das Gerät abspielt, `show`, wenn der Bildschirm es anzeigt. Dauert das länger als etwa 15 s, antworten Sie mit `{ok: true, pending: true}` und schließen den Vorgang im Hintergrund ab.
10. **Datenpunkte genügen**, wenn ein Adapter pro Wert einen Datenpunkt mit einer Rolle des Typ-Erkenners hat (`media.play`, `level.volume`, `switch.lock` …): Der Assistent und der MCP-Server finden und schreiben diese selbstständig. Ein Befehl dient dem, was ein Datenpunkt nicht kann: Suche, Listen, Parameter, mehrere Werte auf einmal, eine Rückmeldung, ob es funktioniert hat.
11. ** `write: true` ** für jeden Befehl mit Wirkung. Befehle, die andere Personen erreichen (senden, anrufen), Türen öffnen oder löschen, benötigen die ausdrückliche Anfrage des Benutzers: Weisen Sie im Abschnitt "Umgang mit dem Benutzer" des Hilfetextes darauf hin.

---

## Überblick

| Familie                                               | Befehle                                                                                                              | Vorhanden (✅ / ≈)                                                                                                                                                                        | Kandidaten                                                                                                                        |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| [message](#message--messengers)                       | send, ask, getRecipients, edit, delete                                                                               | telegram, email, pushover, gotify, signal-cmb, whatsapp-cmb, matrix-org, max, discord, ntfy-client, pushsafer, sevenio, gsmsms, pushbullet, telegrammenu2, notification-manager, lupusec | synochat, alexa2                                                                                                                  |
| [speech](#speech--speakers-and-voice-assistants)      | speak, playSound, ask, synthesize                                                                                    | sayit, hannah, assistant, sonos, alexa2, heos, mpd, awtrix-light, awtrix-ng, assistant-satellite, cloud                                                                                  | alexa2, sonos, chromecast, music-assistant, squeezeboxrpc, wallpanel                                                              |
| [media](#media--music-and-video)                      | getPlayers, search, getMedia, play, nowPlaying                                                                       | spotify-premium, music-assistant, sonos, squeezeboxrpc, plex                                                                                                                             | youtube-remote, chromecast, kodi, emby, jellyfin, heos, musiccast, mpd, synology                                                  |
| [tv](#tv--tvs-set-top-boxes-sticks)                   | getApps, launchApp, getChannels, setChannel, getInputs, setInput, remote, power                                      | samsung\_tizen, sony-bravia, panasonic-viera, samsung-mdc                                                                                                                                | lgtv, androidtv, firetv, philips-tv, enigma2, harmony, playstation, pjlink                                                        |
| [screen](#screen--dashboards-displays-tvs-as-screens) | getScreens, show, ask, hide, screenshot                                                                              | aura, vis-2 🔸, home3d 🔸, awtrix-light, awtrix-ng, lametric, satellite-display, iqontrol, nspanel-lovelace-ui, lovelace, kodi, emby, jellyfin, enigma2, puppeteer, phantomjs            | satellite-display, vis-2, home3d, chromecast, androidtv, firetv, lgtv, fullybrowser, lovelace, jarvis, webui, wallpanel           |
| [camera](#camera)                                     | getCameras, snapshot, getStreamUrl, getEvents, identify, getPresets, gotoPreset, pauseNotifications, record, getClip | cameras, frigate, onvif, synology, agent-dvr, cam-recorder, bosch-smart-home-camera, reolink, unifi-protect, eusec                                                                       | ring, tapo, netatmo, doorbird, motioneye, face                                                                                    |
| [history](#history--history-databases)                | aggregate, lastChange, getEvents (+ getHistory)                                                                      | sql, recorder, history, influxdb, victoriametrics, homee, echarts, eventlist                                                                                                             | history, influxdb, sql, recorder, victoriametrics, eventlist                                                                      |
| [calendar](#calendar--calendars-and-days)             | addEvent, getEvents, …, isHoliday, getPickups                                                                        | fullcalendar, webcal, icloud                                                                                                                                                             | ical, feiertage, trashschedule                                                                                                    |
| [Energie](#energy)                                    | getForecast, getPrices, cheapest, getEnergy, chargePlan, batteryMode                                                 | sourceanalytix                                                                                                                                                                           | pvforecast, solarwetter, tibberlink, awattar, corrently, evcc, easee, tesla-motors, sun2000, statistics                           |
| [vehicle](#vehicle--cars-and-wallboxes)               | getVehicles, getStatus, lock, climate, charge, setChargeLimit, setChargeCurrent, signal, refresh                     | volvo; tesla-motors 🔸, porsche 🔸, renault 🔸, easee 🔸                                                                                                                                 | tesla-motors, volvo, porsche, renault, easee, vw-connect                                                                          |
| [weather](#weather)                                   | getForecast, getWarnings                                                                                             | —                                                                                                                                                                                        | open-meteo-weather, brightsky, openweathermap, accuweather, daswetter, dwd, nina                                                  |
| [presence](#presence--people)                         | getPersons, getLocation                                                                                              | tr-064, teltonika, icloud                                                                                                                                                                | unifi-network, ping, residents, geofency, life360ng, traccar, fb-checkpresence, google-sharedlocations2, espresense, tractive-gps |
| [network](#network)                                   | getClients, guestWifi, wake, ping                                                                                    | tr-064, unifi-network, net-tools, ping, fb-checkpresence                                                                                                                                 | mikrotik, unifi-network, teltonika                                                                                                |
| [robot](#robot--vacuums-and-mowers)                   | getRobots, getRooms, clean, pause, stop, home, getStatus                                                             | mihome-vacuum, roborock, roomba                                                                                                                                                          | dreame, valetudo, ecovacs-deebot, worx, sunseeker                                                                                 |
| [access](#access--locks-and-codes)                    | createCode, getCodes, updateCode, deleteCode, getAccessLog                                                           | tedee, wiegand-tcpip                                                                                                                                                                     | nuki-extended, ekey                                                                                                               |
| [Alarm](#alarm--alarm-panels)                         | getStatus, arm, disarm                                                                                               | lupusec 🔸                                                                                                                                                                               | lupusec                                                                                                                           |
| [Liste](#list--shopping-and-to-do-lists)              | getLists, getItems, addItem, updateItem, completeItem, removeItem                                                    | shoppingroute, icloud, kanban                                                                                                                                                            | bring, todoist2, alexa2, kitchenowl, alexa-shoppinglist                                                                           |
| [Gerät](#device--pairing-and-maintenance)             | startPairing, renameDevice, identify, removeDevice, getGroups, getUpdates, installUpdate, startBackup, getBackups    | zigbee, tr-064, assistant, aura, backitup, deconz, homekit-controller, tradfri, growatt                                                                                                  | zigbee2mqtt, hue, hm-rpc, zwave2, matter, shelly, esphome                                                                         |
| [Dokumente](#docs--documents-and-mail)                | searchDocuments, getDocument, getMails                                                                               | paperless-ngx, imap, icloud                                                                                                                                                              | paperless-ngx, imap                                                                                                               |
| [Telefon](#phone--calls)                              | call, hangup, getCalls                                                                                               | asterisk-docker, telegram, sevenio                                                                                                                                                       | tr-064                                                                                                                            |

Am Ende: [weitere Familienvorschläge](#more-family-proposals), [Ideen für einzelne Adapter](#ideas-for-single-adapters)
und [wie ioBroker.assistant den Katalog verwendet](#how-iobrokerassistant-uses-the-catalog).

---

## message - Messenger

### `message.send {text, recipient?, title?, file?, files?, priority?}` – schreiben

Sendet eine Nachricht. `recipient`: eine ID oder ein Name aus `getRecipients` (ein Benutzer, Chat oder eine Gruppe), Standard ist der aus den Einstellungen.
`file`/`files`: Bilder oder Dateien (Regel 7), z. B. ein Diagramm von echarts oder ein Kamera-Schnappschuss.
Antwort: `{ok: true, sent: <number of recipients>, id?}` - `id` der Nachricht, sofern der Messenger eine hat, für `edit`
und `delete`.

Bestehende (sie unterscheiden sich vor allem in den Namen für Text und Empfänger - `text` und `recipient` als Aliase genügen):

- telegram `send {text, user?, chatId?, …}` ✅ (Empfänger = `user` / `chatId`; Dateien als Text in `iobfile://`)
- matrix-org `send` Text oder `{text}` ✅
- max `send {userId? | chatId?, text?, image?, video?, audio?, file?}` ≈
- email `send {to?, subject?, text?, html?, attachments?}` ≈
- pushover `send {message, title?, priority?, device?, …}` ≈, gotify `send {message, title?, priority?}` ≈
- signal-cmb, whatsapp-cmb `send {text, phone?}` ≈
- discord `send {content, userId? | userTag? | userName? | serverId + channelId}` ≈ (kein Standardempfänger; Dateien in
  `content.files` als Pfad oder URL; antwortet mit `{result, messageId}`)
- ntfy-client `send {message, topic?, title?, priority?, attach?, attach_file?}` ≈ (`attach_file` = ein Pfad auf dem
  Host; antwortet auf die ntfy-Nachricht mit ihrer `id`)
- pushsafer `send {message, title?, device?, priority?, picture?}` ≈ (antwortet mit `{}`)
- sevenio `send {to, text, from?}` ≈ (SMS; `to` = eine Nummer oder ein Kontaktname; antwortet mit dem unveränderten seven.io-Ergebnis)
- gsmsms `send {recipient, text}` ≈ (SMS; antwortet nie), pushbullet beliebiger Befehl `{message, title?, receiver?, file?}`
  ≈ (antwortet nie)
- lupusec `sms {number, text}`, `smsgw` ≈ (SMS über die Alarmzentrale; wiederholt die Nachricht)
- telegrammenu2 `send {text, chatId? | user?}` ≈ (über telegram), `notify {area, type, text, file?}` ≈ (an die
  Benutzer, die den Bereich abonniert haben)
- notification-manager `registerUserNotification {category, message}` ≈ (an die für diesen Schweregrad eingestellten Messenger; ohne
  Empfänger)
- 🔸 discord `servers.<id>.channels.<id>.send` / `users.<id>.send` und `….sendFile`; synochat `<channel>.message` (dessen Befehl nur an Kanäle sendet, die alle Nachrichten annehmen, und nie antwortet); alexa2 `Contacts.<id>.textMessage`,
  `Commands.notification` (an die Alexa-App)

notification-manager findet Messenger über `common.supportedMessages.notifications` und sendet ihnen `sendNotification`:
ein Messenger mit `message.send` sollte das ebenfalls beantworten. Keine Messenger sind gotify-ws (leitet Gotify-Nachrichten an einen Messenger weiter) und telegram-menu (erstellt Menüs und sendet sie über telegram); keiner der beiden registriert einen Nachrichten-Handler.

Kandidaten: synochat (Senden an einen Kanal, mit Antwort), alexa2 (Kontakte).

### `message.ask {text, answers?, recipient?, timeoutSec?}` – schreiben

Sendet eine Frage und wartet auf die Antwort. `answers`: Texte für Schaltflächen (sofern der Messenger solche hat); ohne sie ist die Antwort freier Text. Antwortet mit `{answer: "<text>", index?: <button, 0-based>, from?}` oder `{timeout: true}`.
Das `sendTo` des Aufrufs muss länger warten als `timeoutSec` (Standard 60).

Vorhanden:

- telegram `ask {text, user?, chatId?, reply_markup?}` ≈ (antwortet auf die Telegram-Nachricht oder Callback-Abfrage,
  `"__timeout__"`)
- max `ask {userId | chatId, text, answers, timeout?}` ≈ (antwortet mit `{data: index as text, text, …}`,
  `{timeout: true}`)
- discord `awaitMessageReaction {messageId, timeout}` ≈ (Emoji-Reaktionen auf eine zuvor gesendete Nachricht; ms, höchstens 60 s;
  bei Zeitablauf ist `reactions` leer)
- telegrammenu2 `awaitReply {user, scriptId, cmd, text?}` ≈ (antwortet sofort mit `{ok}`; die Antwort geht an ein Skript)

Kandidaten: matrix-org, discord (Textantworten), ntfy-client (Aktionsschaltflächen und ein Antwort-Topic), sevenio und gsmsms
(eingehende SMS), synochat. (signal-cmb und whatsapp-cmb senden über CallMeBot und können nicht empfangen; pushsafer ermöglicht den
Benutzern, zu antworten, aber der Adapter liest keine Antworten.)

### `message.getRecipients {}` – lesen

Antwortet mit `{recipients: [{id, name, kind: 'user' | 'group' | 'chat', default?: true}]}`. Damit findet "schreibe Anna, dass ich später komme" den Chat von Anna, ohne zu raten.

Vorhanden:

- discord `getNotificationTargets` ≈ (`[{label, value}]` für den Admin; ein Kanal ist `serverId/channelId`)
- sevenio `get_contacts` ≈ (die rohen seven.io-Kontakte; `send {to}` übernimmt deren Namen)

Kandidaten: telegram, max, matrix-org, pushover (Geräte), email (Adressen der Einstellungen), signal-cmb und whatsapp-cmb (Nummern der Einstellungen), ntfy-client (Topics der Einstellungen), pushsafer (Geräte und Gruppen des Schlüssels), pushbullet (Geräte des Kontos), telegrammenu2 (Benutzer), synochat (Kanäle), alexa2 (Kontakte).

### `message.edit {id, text, recipient?}` / `message.delete {id, recipient?}` – schreiben

Ändert oder entfernt eine zuvor gesendete Nachricht; `id` aus der Antwort von `send`. Für eine Nachricht, die sich später ändert ("die Haustür ist offen" → wird entfernt, wenn sie wieder geschlossen ist).

Vorhanden: discord `editMessage {messageId, content, …}` ≈ und `deleteMessage {messageId, …}` ≈ (`send` antwortet mit `messageId`); ntfy-client `delete {sequence_id, topic?}` ≈, `clear` (markiert sie auf allen Clients als gelesen) (`send` antwortet mit `id`). Kandidaten: telegram.

---

## speech - Lautsprecher und Sprachassistenten

### `speech.speak {text, device?, room?, volume?, language?, priority?}` – schreiben

Spricht den Text. `priority: true` = vor den wartenden Texten und auch im Nicht-stören-Modus (Alarme). Ohne `device`/`room`: überall, wo der Adapter spricht. Antwortet mit `{ok: true, devices: [names]}`, sobald der Text übergeben wurde, oder mit `{error}`.

Vorhanden:

- sayit `say {text, language?, volume?, <device>?, …}` ≈
- hannah `announce {text, room?, rooms?, person?}` ≈ (`person` = ein Bewohner)
- assistant `notify {text, severity, target | room}` ≈ (`severity: 'alert'` = Priorität)
- alexa2 `sendSequenceCommand {deviceSerialNumber, sequenceNodes: [{command: 'speak' | 'announcement', value}]}` ≈ (antwortet, sobald Amazon die Sequenz übernommen hat; Lautstärke als zusätzlicher Knoten); 🔸 `Commands.speak` (`[volume;]text`), `Commands.announcement`, `Commands.ssml`
- awtrix-ng `audio {speech}` ≈ (nur Geräte, die sprechen können)
- wallpanel 🔸 `<tablet>.command.speak`

Kandidaten: alexa2 (als Befehl mit Antwort, mit der Lautstärke und dem Aufteilen von `Commands.speak`), sonos (heute Text nur über sayit), chromecast, music-assistant (der Server hat Ankündigungen, der Adapter noch nicht), squeezeboxrpc, wallpanel.

### `speech.playSound {url | file, device?, room?, volume?}` – schreiben

Spielt eine kurze Sound- oder Sprachdatei über das ab, was gerade läuft, und lässt das anschließend weiterlaufen (Türklingel, Gong). Antwortet mit `{ok: true}`, sobald abgespielt.

Vorhanden:

- sonos `send "[volume;]<URL or file>"` ≈ (alle Lautsprecher gleichzeitig)
- heos `send "[volume;]<URL>"` ≈ (alle Gruppenführer; antwortet sofort); 🔸 `players.<pid>.tts`
- mpd `say "[volume;]<file or URL>"` ≈ (antwortet nie); 🔸 `say`
- sayit `say` mit einem .mp3/.wav/.ogg-Namen ≈
- awtrix-light `sound {sound}`, `rtttl` ≈ (Melodien des Geräts); awtrix-ng `audio {file | rtttl | song | station}` ≈ (`file` = ein gespeicherter Name oder eine URL)
- assistant `playSound` ≈ (auf seinen Satelliten); assistant-satellite `announce {audio, sampleRate?}` ≈ (rohes PCM, vom Assistenten gesendet)
- 🔸 chromecast `player.announcement` (bestätigt, sobald abgespielt); squeezeboxrpc `Players.<name>.Announce` (URL oder Datei, danach läuft die Warteschlange weiter); alexa2 `Commands.sound` (nur Amazon-Sound-IDs); vis-2 `control.command` `playSound`; webui `control.command` `uiPlaySound`; wallpanel `command.urlAudio`

sonos, heos und mpd übernehmen das sayit-Protokoll (`"[volume;]<url>"` als Text): ein Alias `playSound {url | file, volume?}` ist nur ein kleiner Schritt.

Kandidaten: alexa2, music-assistant, squeezeboxrpc (der Announce-Code ist vorhanden), sonos (pro Lautsprecher), assistant-satellite (URL oder Datei), lametric (heute nur `soundUrl` innerhalb einer Benachrichtigung), wallpanel.

### `speech.ask {text, device?, room?, timeoutSec?}` – schreiben

Spricht eine Frage und lauscht auf die gesprochene Antwort: `{answer}` oder `{timeout: true}`.

Vorhanden: assistant `askUser {question, room | target | source, timeoutMs}` ≈, hannah `ask {text, room?}` ≈. Kandidaten: jeder Sprach-Adapter, der nach dem Sprechen zuhören kann.

### `speech.synthesize {text, language?, voice?}` – lesen

Wandelt Text in Audio um, ohne ihn abzuspielen: `{data, contentType}` (Regel 7). Dann kann ein Lautsprecher, der eine URL oder Datei abspielt (`speech.playSound`), mit jeder Engine sprechen, und ein Messenger kann das Audio senden.

Vorhanden: cloud `tts {text, textType?, voiceId?}` ≈ (Amazon Polly über die ioBroker-Cloud; antwortet mit `{base64}` als MP3; sayit verwendet ihn als seine Engine "cloud"), assistant `tts {text, language?}` ≈ (antwortet mit `{audio, mime: 'audio/wav', sampleRate}`). Kandidaten: sayit (seine Engines).

---

## media - Musik und Video

Pause, Nächster, Lautstärke und Stummschaltung brauchen keinen Befehl: Datenpunkte mit den Rollen `media.play`, `media.pause`, `media.next`, `media.prev`, `level.volume`, `media.mute` genügen (Regel 10).

Kodi, HEOS und MusicCast haben ein `send`, aber keines davon ist ein echter Befehl: Kodi zeigt eine Benachrichtigung (`screen.show`), HEOS spielt einen Ton ab (`speech.playSound`), und bei MusicCast ist es ein Stub ohne Wirkung.

### `media.getPlayers {}` – lesen

Antwortet `{players: [{id, name, room?, active?, kinds?: ['audio', 'video']}]}`.

Vorhanden:

- spotify-premium `getDevices` ≈ (`{devices: [{id, name, type, isActive, …}]}`)
- music-assistant `getPlayers` ≈ (`[{value, label}]`; `value` = der ioBroker-Kanal, nicht die Player-ID)
- sonos `sonos:getRooms` ≈ (`[{value, label}]`)
- squeezeboxrpc `getPlayerNames` ≈ (`[names]`; ohne die Player-MAC, die `cmdGeneral` benötigt)
- plex `listKnownPlayers` ≈ (`{result, players: [{id, uuid, title, …}]}`, auch Player, die längere Zeit nicht gesehen wurden)
- 🔸 chromecast, youtube-remote (ein Geräteobjekt pro Player); synology `AudioStation.players.<id>`

Kandidaten: chromecast, youtube-remote, kodi, emby, jellyfin, alexa2, heos, musiccast, bose-soundtouch, synology.

### `media.search {query?, type?, title?, artist?, album?, limit?, offset?}` – lesen

Durchsucht den Katalog des Dienstes. `type`: `track` (Standard), `album`, `artist`, `playlist`, `radio`, `podcast`,
`episode`, `audiobook`, `video`, `channel`, `movie`, `series` - mehrere, durch Kommas getrennt, soweit der Dienst sie unterstützt. Beantwortet `{items: [{type, uri, name, artists?, album?, durationSec?, image?}]}`, mit dem besten Treffer zuerst; `uri` geht an `play`.

Vorhanden:

- spotify-premium `search` ✅ (auch `track`, `year`, `genre`; `durationMs`)
- music-assistant `getMedia {list, search?}` ≈ (filtert eine Liste der Bibliothek nach Namen); 🔸
  `players.<id>.playMedia` nimmt einen Suchtext entgegen (`artist:`, `album:` …) und spielt den besten Treffer ab
- squeezeboxrpc `cmdGeneral {playerid, cmdArray}` ≈ (die rohe LMS-CLI, `search …`)
- jellyfin 🔸 `<device>.command.playTitle` durchsucht den Server und spielt den besten Treffer ab
- assistant: durchsucht YouTube selbst (InnerTube), nicht als Befehl

Kandidaten: youtube-remote (die Suche würde vom Assistenten dorthin verlagert), music-assistant (die Suche seines `playMedia`-Zustands als Befehl), jellyfin (die Suche hinter `playTitle`), plex, emby, kodi, squeezeboxrpc, heos,
synology (AudioStation), mpd (sein `search`-Zustand speichert kein Ergebnis), sonos (Favoriten, Playlists), ein Adapter für Internetradio (radio-browser.info), Podcasts (Podcast Index, iTunes).

### `media.getMedia {list, search?, limit?, offset?}` – lesen

Die eigene Sammlung des Benutzers. `list`: `favorites`, `playlists`, `albums`, `artists`, `tracks`, `radios`, `podcasts`,
`audiobooks`, `recent`, `continue` (begonnene Filme und Serien). Beantwortet als `search`.

Vorhanden: music-assistant `getMedia` ✅ (`subtitle` statt `artists`/`album`; kein `recent`, `continue`);
spotify-premium `getPlaylists {search?}` ≈ (nur Playlists). 🔸 ein Ordner, der in einen Datenpunkt geschrieben wird, die Auflistung wird zurückgeschrieben: mpd `lsinfo`, kodi `Directory`, heos `sources.<sid>.browse`, synology `AudioStation.players.<id>.Browser`; Listen als Datenpunkte: squeezeboxrpc `Favorites.*`, musiccast `netusb.preset_info`, synology `favoriteRadio`, mpd `listplaylists`.
Kandidaten: sonos (Favoriten), squeezeboxrpc, plex, emby, jellyfin (`continue`), kodi, heos, musiccast, mpd, synology, spotify-premium (Alias).

### `media.play {uri?, device?, offset?, positionSec?, shuffle?}` – schreiben

Spielt `uri` (aus `search`/`getMedia` oder eine ID bzw. URL, die der Dienst kennt) auf `device` ab; ohne `uri` wird fortgesetzt.
Antwortet, wenn das Gerät abspielt: `{ok: true, device: {id, name}}`, oder `{error, reason}` mit z. B. `NO_ACTIVE_DEVICE`, `DEVICE_NOT_FOUND` (mit `devices`), `DEVICE_NOT_CONTROLLABLE`, `PREMIUM_REQUIRED`.

Vorhanden:

- spotify-premium `play {uri, offset, positionMs, device}` ✅ (`positionMs`)
- squeezeboxrpc `cmdGeneral` ≈ (roher LMS-Befehl); 🔸 `Players.<name>.cmdPlayUrl`, `cmdPlayFavorite`
- assistant `playMusic`, `playYouTube` ≈ (sie werden an die oben genannten Adapter weitergeleitet)
- 🔸 music-assistant `players.<player>.playMedia` (eine URI oder ein Suchtext); chromecast `player.url2play` (bestätigt, sobald geladen); youtube-remote `<device>.youtube` (bestätigt, sobald der Fernseher es übernommen hat); jellyfin `command.playTitle` (ein Titel oder eine Objekt-ID); plex `_Controls.playback.playKey` (`{key, offset}`); kodi `open`, `add`, `youtube`; heos `players.<pid>.command` (`play_stream?url=…`); mpd `addplay`; musiccast `netusb.presetrecallnumber`; synology `AudioStation.players.<id>.play_track`, `play_folder`; dune-hd-remote `media.playUrl`; lgtv `states.youtube`

Kandidaten: music-assistant, chromecast, youtube-remote, sonos, squeezeboxrpc, kodi, plex, emby (kann noch kein Element starten), jellyfin, alexa2, heos, mpd.

### `media.nowPlaying {device?}` — lesen, optional

Antwort `{device, state: 'playing' | 'paused' | 'stopped', title?, artist?, album?, positionSec?, durationSec?, image?, volume?}`. Nur sinnvoll, wenn die Werte über viele Datenpunkte ohne Rollen verteilt sind; andernfalls genügen die Datenpunkte.

Vorhanden: alle 🔸 (`player.*`, `metadata.*` …; androidtv `media.*` über ADB). Kandidaten: plex, emby, jellyfin, kodi, squeezeboxrpc, music-assistant.

---

## tv — Fernseher, Set-Top-Boxen, Sticks

Ein Fernseher, der ein Bild oder eine Webseite anzeigen kann, implementiert außerdem `screen.show` (siehe [screen](#screen--dashboards-displays-tvs-as-screens)). sony-bravia, panasonic-viera und lgtv besitzen zusätzlich den Kanal `tv` des Type-Detectors (`tv.power`, `tv.key`, `tv.app`, `tv.input`, volume): Nach Regel 10 genügt das, um sie umzuschalten und Tasten zu drücken.

### `tv.getApps {}` / `tv.launchApp {app, device?}` – lesen / schreiben

`getApps` antwortet mit `{apps: [{id, name}]}`.

Vorhanden:

- samsung\_tizen `apps {refresh?}` ≈ (`{apps: [{key, name}]}`), `launchApp {app}` ✅
- sony-bravia `remoteInfo` ≈ (`{apps, inputs}`; `id` = die Objekt-ID von ioBroker), `launchApp {id}` ≈ (eine ID aus `remoteInfo`)
- panasonic-viera `launchApp {app}` ✅ (`app` = ein Schlüssel des Type-Detectors `TV_APPS`, z. B. `NETFLIX`)
- 🔸 androidtv `<device>.launchApp` (ein Deep Link oder, über ADB, ein Paket); philips-tv `settings.launchApp` und lgtv `states.launch` (die App-Liste steht in `common.states`); firetv `<device>.startApp` (ein Paket); harmony `<hub>.activities.<activity>`; playstation `remote.startGame` (eine Titel-ID)

Kandidaten: lgtv, androidtv, firetv (`pm list packages`), philips-tv, panasonic-viera (`getApps`), harmony (Aktivitäten), playstation (die Spiele des PSN-Kontos).

### `tv.getChannels {device?}` / `tv.setChannel {channel, device?}` – lesen / schreiben

`getChannels` antwortet `{channels: [{id, name, number?}]}`; `channel` = ein Name, eine Zahl oder eine ID. Zusammen mit tvprogram: "Was läuft heute Abend? - Schalte dorthin um." Die Namen sollten mit den Kanälen von tvprogram übereinstimmen, oder der Adapter vergleicht sie unscharf ("ZDF HD" = "ZDF").

Vorhanden: keiner als Befehl. tvprogram `getServerData {dataname: 'channels'}` listet die Kanäle des Programmführers und `getServerBroadcastNow`/`getServerBroadcastFind` zeigen, was läuft - die andere Hälfte des Szenarios. 🔸 philips-tv `settings.launchTvChannel` (ein Name; die Liste in `common.states`), lgtv `states.channel` (eine Zahl), kodi `SwitchPVR` (der Anfang des Namens; die Liste in `pvr.playlist_tv`), enigma2 `command.ZAP` (eine Service-Referenz). Kandidaten: enigma2 (lädt die Kanalliste bereits für die Picons), lgtv (`getChannelList`), philips-tv (die Liste ist im Speicher), samsung\_tizen (per Zahl über die Zifferntasten), androidtv, firetv, harmony, kodi (PVR), sony-bravia.

### `tv.getInputs {device?}` / `tv.setInput {input, device?}` – lesen / schreiben

`getInputs` antwortet `{inputs: [{id, name}]}`; `input` = ein Name oder eine ID. IDs bevorzugt als Schlüssel des Type-Detectors `TV_INPUTS` (`TV`, `HDMI1` …). "Schalte den Fernseher auf die PlayStation um."

Vorhanden: sony-bravia `remoteInfo` ≈ (die Eingänge neben den Apps), `input {id}` ≈; samsung-mdc `input {device?, value}` ≈ (ein MDC-Quellcode); 🔸 `tv.input` von sony-bravia, panasonic-viera und lgtv, philips-tv `settings.hdmiInput`, lgtv `states.input` (die Liste in `common.states`). Kandidaten: pjlink (Projektoren), lgtv, philips-tv, panasonic-viera, sony-bravia (Aliase).

### `tv.remote {key, device?}` / `tv.power {on, device?}` – schreiben

`key`: `up`, `down`, `left`, `right`, `ok`, `back`, `home`, `menu`, `play`, `pause`, `volumeUp`, `volumeDown`, `mute`,
`channelUp`, `channelDown`, `0`–`9`; der Adapter ordnet sie seinen eigenen Codes zu (und kann auch eigene Codes annehmen).

Vorhanden:

- samsung\_tizen `remote {key}` ✅ (Samsung-Codes `KEY_…`), `wake {mac?}` ≈ (nur on)
- sony-bravia `remote {key}` ≈ (nur Sony-IRCC-Namen), `power {on}` ✅ (antwortet mit `{result: 'ok'}`)
- panasonic-viera `remote {key}` ≈ (nur Panasonic-NRC-Codes)
- samsung-mdc `power {device?, value}` ≈ (Signage-Displays)
- 🔸 Tasten: androidtv `keys.<key>` (nahezu die Standardnamen) und `sendKey`, philips-tv `keys.<name>`, lgtv
  `remote.<key>`, firetv `keys.<key>`, enigma2 `command.<KEY>`, harmony `<hub>.<device>.<command>`, playstation
  `remote.*`, lgtv11 ein Zustand pro Taste, dune-hd-remote `navigation.*`, kodi `input.*`, plex
  `_Controls.navigation.*`, emby `command.goHome` …
- 🔸 Power: androidtv, philips-tv und lgtv `power` (ein per Wake-on-LAN), firetv `on`, enigma2 `main_command.STANDBY` …,
  playstation `remote.wakeup`/`standby`, harmony `activities.currentStatus` (nur aus), dune-hd-remote `control.power`
  (ein Umschalter), lgtv11 `turnOff` (nur aus)

Kandidaten: lgtv, androidtv, firetv, enigma2, harmony, philips-tv, samsung-mdc (`remote`), pjlink (`power`),
sony-bravia und panasonic-viera (die Standard-Tastennamen: sie ordnen sie bereits `tv.key` zu).

---

## screen — Dashboards, Displays, TVs als Bildschirme

### `screen.getScreens {}` – lesen

Antwortet mit `{screens: [{id, name, room?, kinds: ['image', 'url', 'camera', 'chart', 'text', 'view', 'place', 'qr'], views?: [names]}]}` — den Arten von `show`, die dieser Bildschirm ausführen kann, und den Werten für `show {kind: 'view'}`.

Vorhanden:

- satellite-display `getTiles` ≈ (listet die Displays und ihre Seiten auf); vis-2: sein Hilfetext listet die offenen Browser auf ≈;
  home3d 🔸 `places` (wohin eine 3D-Ansicht fliegen kann)
- nspanel-lovelace-ui `getPanels` ≈ (`{result: [{panelTopic, friendlyName}]}`), `getPagesForPanel {panelTopic}` ≈ (seine
  Ansichten)
- 🔸 ein Objekt pro Browser: lovelace `instances.<browserId>.*` (zufällige IDs), jarvis `clients.<ns>.*`, webui
  `control.command` `uiConnected` (der einzige Weg, die Client-IDs zu ermitteln)

Kandidaten: jeder Adapter, der `show` implementiert.

### `screen.show {screen?, room?, kind, …, seconds?, title?}` – schreiben

Zeigt etwas **eine Zeitlang, ohne es zu speichern**, über dem, was der Bildschirm anzeigt, und kehrt dann zurück. `kind` und seine Felder:

| kind     | fields                                              | z. B.                                                                 |
| -------- | --------------------------------------------------- | --------------------------------------------------------------------- |
| `image`  | `image` (Regel 7)                                   | ein Diagramm von echarts, ein Kamera-Schnappschuss                    |
| `url`    | `url`                                               | eine Webseite, ein MJPEG- oder HLS-Stream                             |
| `camera` | `camera`, `instance?` (z. B. `cameras.0`)           | das Live-Bild, vom Bildschirm abgerufen                               |
| `chart`  | `ids`, `start`, `end` oder `preset` (echarts)       | „zeige die Temperatur von gestern auf dem Küchendisplay“              |
| `text`   | `text`, `icon?`, `severity?` (info, warning, alert) | eine Nachricht                                                        |
| `view`   | `view`                                              | eine vis-Ansicht, eine Aura-Ansicht, eine Seite von satellite-display |
| `place`  | `place`                                             | ein Stockwerk, Raum oder Gerät in home3d                              |
| `qr`     | `text`                                              | das Gast-WLAN                                                         |

`seconds`: wie lange (Standard etwa 30; 0 = bis `hide`). Antwortet mit `{ok: true, id, screens: [names]}`, wenn angezeigt;
`NOT_SUPPORTED` für eine Art, die der Bildschirm nicht ausführen kann.

Vorhanden:

- aura `notify {title?, text?, html?, image?, view?, severity?, durationSec?, target?, …}` ≈ — am nächsten kommt: ein
  Overlay mit Bild, Text oder Ansicht, `{ok, id}`
- vis-2 🔸 `control.command` mit `changeView`, `alert`, `dialog`, `popup` (ein JSON-Text mit `instance` = Browser)
- home3d 🔸 `show` = ein Ort (bestätigt, wenn die 3D-Ansichten dorthin geflogen sind)
- awtrix-light `notification {text, icon?, duration?, …}` ≈; awtrix-ng `notification {text?, icon?, durationMs?, hold?, barChart?, lineChart?, …}` ≈ (Text und Diagramme aus Zahlen); lametric `notification {text, icon?, …}` ≈ (Text
  und Diagramm-Frames aus Zahlen; antwortet mit dem Objekt des Geräts über seine `id`)
- iqontrol `send {PopupMessage, PopupDuration?, PopupButtonNames?, …}` ≈ (Text oder HTML auf allen offenen Frontends; ms,
  Standard bis zur Bestätigung; antwortet mit 'Message received')
- nspanel-lovelace-ui `setPopupNotification {headline, text, panel?, …}` ≈ (bis es geschlossen wird; antwortet `[]`),
  `screensaverNotify {panel, heading?, text?, enabled}` ≈ (Text auf dem Bildschirmschoner)
- emby `message {text, header?, timeoutMs?, device?}` ≈ (antwortet `{result, sent: [devices]}`); jellyfin `message` ≈
  (die gleichen Felder; antwortet `{sent, errors}`)
- kodi `send {message, title?, image?, delay?}` ≈ (eine Kodi-Benachrichtigung; `delay` in ms; antwortet sofort)
- enigma2 `send {message, msgType, timeout}` ≈ (Text auf dem Bildschirm des Receivers; `timeout` in s; antwortet nie)
- lovelace `send {message, title?}` ≈ (eine dauerhafte Benachrichtigung im Benachrichtigungsbereich des Home-Assistant-Frontends, kein Overlay; antwortet nicht)
- satellite-display `addTile` - speichert die Kachel und startet den Adapter neu: richtig für eine dauerhafte Kachel, nicht für einen kurzen Blick
- 🔸 lovelace `instances.<browserId>.toast` (Text), `.popup` (beliebige Karte: Bild, iframe, Kamera), `.path` (eine Ansicht, dauerhaft); lgtv `states.openURL` (URL), `states.popup` (Text); wallpanel `command.url` (URL, dauerhaft); jarvis
  `addNotification` (Text), `clients.<ns>.setTabId` (Ansicht); webui `control.command` `uiChangeView`, `uiAlert`;
  nspanel-lovelace-ui `cmd.goToNavigationPoint` (Ansicht); lametric und awtrix-ng `apps.<app>.activate` (Ansicht);
  dune-hd-remote `notify.send` (Text, mit einem Plugin auf dem Player)

Kandidaten: satellite-display (ein Overlay ohne Speichern: Kamera, Bild, Diagramm, Text, QR), vis-2 (als Befehl mit
einer Antwort), aura (Alias von `notify`), home3d (als Befehl, und Hervorheben von Geräten anhand ihres Zustands: "Wo sind
Fenster offen?"), chromecast (ein Bild oder eine Stream-URL auf dem Fernseher), androidtv (eine URL über ADB; ein Deep-Link ist nicht
zuverlässig), firetv (eine URL über `am start … VIEW`), samsung\_tizen, lgtv (URL und Text als Befehl), sony-bravia (eine
URL über seine Web-App-Laufzeit), fullybrowser (eine URL laden), nspanel-lovelace-ui und iqontrol (Aliase), lovelace
(Toast, Popup mit einer Karte, Pfad), jarvis, webui, wallpanel, awtrix-light, awtrix-ng und lametric (nur `text`).

### `screen.ask {text, answers, screen?, timeoutSec?}` – schreiben

Zeigt eine Frage mit Schaltflächen an und wartet auf den Tipp: `{answer, index?}` oder `{timeout: true}`, wie `message.ask` und
`speech.ask`. "Licht im Erdgeschoss ausschalten? - Ja / Nein".

Vorhanden:

- nspanel-lovelace-ui `setPopupNotification` mit `buttonLeft`, `buttonMid`, `buttonRight` ≈ (der Tipp landet in den
  Datenpunkten `cmd.NotificationCustom*`; antwortet `[]` sofort)
- enigma2 `send {msgType: 0}` ≈ (eine Ja/Nein-Frage auf dem Receiver; die Antwort landet in `MESSAGE_ANSWER`; antwortet
  nie)
- 🔸 iqontrol `Popup.ButtonNames` mit `Popup.BUTTON_CLICKED`; lovelace, ein browser\_mod `popup` mit Schaltflächen

Kandidaten: iqontrol, nspanel-lovelace-ui, lovelace, enigma2, vis-2 (`dialog`), aura, awtrix-ng (`hold` und eine Schaltfläche
des Geräts).

### `screen.hide {screen?, id?}` – schreiben

Beendet `show` vorzeitig.

Vorhanden: aura `notifyDismiss {id}` ≈, nspanel-lovelace-ui `screensaverNotify {enabled: false}` ≈; 🔸 vis-2
`dialogClose`, iqontrol `Popup.PERSISTENT_MESSAGES_DELETE_ID`, lovelace `instances.<id>.popup_close` und
`notifications.clear`, awtrix-ng `notification.dismiss`, dune-hd-remote `notify.hide`.
Kandidaten: lametric (über das `id`, das seine Antwort enthält), awtrix-ng (als Befehl), nspanel-lovelace-ui (ein Popup über seine
`id`), iqontrol.

### `screen.screenshot {url, width?, height?, fullPage?, waitMs?, waitForSelector?, type?, fileName?}` – lesen

Ein Bild einer Webseite (eine vis-Ansicht, ein Dashboard): `{data, contentType, file?}` (Regel 7). Eine Bildquelle wie
echarts: "Die Küchenansicht an Telegram senden" = `screenshot` → `message.send {file}`.

Vorhanden:

- puppeteer `screenshot {url, viewportOptions?, ioBrokerOptions?, waitOption?, type?, fullPage?, …}` ≈ (antwortet
  `{result: base64}` nur mit `ioBrokerOptions.encoding: 'base64'`, nicht mit `contentType`); seine Web-Erweiterung liefert
  `/puppeteer/?url=…` als Bild-URL, die `screen.show {image}` und Messenger übernehmen
- phantomjs `send {url, output, width?, height?}` ≈ (schreibt das Bild in eine Datei auf dem Host und antwortet mit deren Pfad)

---

## Kamera

### `camera.getCameras {}` – lesen

Antwortet `{cameras: [{id, name, room?, online?}]}`.

Vorhanden: cameras `list` ≈ (`{list: [{name, desc, id}]}`), frigate `frigate:getCameras` ≈ (`[{value, label}]`),
agent-dvr `getAgentDvrCameras` ≈ (`{cameras: [{key, name, oid}]}`) und `getCameras` ≈ (`[{value, label}]`),
cam-recorder `listCameras` ≈ (`[{value, label}]`, nur Namen).
Kandidaten: onvif, synology, reolink, ring, unifi-protect, eusec, bosch-smart-home-camera, motioneye, tapo, netatmo,
doorbird, lupusec.

### `camera.snapshot {camera, width?, height?, fileName?}` – lesen

Der aktuelle Stand: `{data, contentType}` (Regel 7). In den Hilfetext aufnehmen, ob es eine Batterie-Kamera aufweckt.
Im Code beantwortet nur frigate diese Form (Kameras laut Hilfetext); die anderen liefern einen Buffer, einen Pfad auf dem Host
oder andere Feldnamen - ein Alias unter dem Standardnamen ist der günstige Schritt (Regel 1).

Vorhanden:

- frigate `snapshot {camera, height?, quality?, bbox?, timestamp?}` ✅ (der exakte Frigate-Name; kein `width`, kein
  `fileName`)
- cameras `image {name, width?, height?, …}` ≈ (`{data, contentType}` laut Hilfetext; weckt Eufy-Kameras auf)
- bosch-smart-home-camera `snapshot {camId?}` ≈ (`{data: <Buffer>, mimeType, base64, dataUrl}`; ohne `camId` die
  einzige Kamera)
- reolink jeder Befehl mit `{action: 'snap'}` ≈ (`{type, base64}`; eine Kamera pro Instanz; keine Antwort bei Fehlern)
- onvif `getSnapshot {id, base64: true}` ≈ (`{img: {base64}}`), `snapshot "<id>"` ≈ (ein Buffer)
- cam-recorder `snapshot {camera, width?, live?}` ≈ (`{file: <path on the host>, …}`)
- synology `getSnapshot {camId}` ≈ (ein Pfad auf dem Host, oder `false`)
- unifi-protect `getSnapshot {cameraid, path}` ≈ (schreibt das JPEG in den vom Aufrufer angegebenen Pfad und antwortet damit; keine
  Antwort bei Fehlern)
- 🔸 agent-dvr `snapshot_b64` (eine Data-URL), onvif `remote.snapshot` → `snapshot` (eine Data-URL), reolink `snapshot`
  (Batterie-Kameras), unifi-protect `manualSnapshot`, bosch-smart-home-camera `snapshot_trigger`, doorbird
  `TakeSnapshot` (eine Datei des Adapters), motioneye `<cam>.snapshot` (kein Bild kommt zurück)

Kandidaten: ring, tapo, netatmo, doorbird, eusec, agent-dvr, motioneye, lupusec.
Vorgesehen für: "Ist die Garagentür geschlossen?" (ein Agent gibt das Bild an ein Vision-Modell weiter), "Schicken Sie mir das Bild der
Haustür", `screen.show {kind: 'image'}`.

### `camera.getStreamUrl {camera, format?: 'mjpeg' | 'hls' | 'rtsp' | 'webrtc'}` – lesen

Antwortet `{url, format}`, für `screen.show` auf einem Fernseher oder Tablet. Die URL sollte im LAN ohne das
Kamera-Passwort funktionieren (stattdessen ein Token des Adapters).

Vorhanden: frigate `frigate:getWebUrl` ≈ (wo ioBroker.web die Kameras ausliefert: `<url>/<route><camera>/stream.mjpeg`).
🔸 bosch-smart-home-camera `stream_url` (RTSP), agent-dvr `urls.mjpeg`, `urls.mp4`, synology `linkMjpegHttpPath`,
`linkRtspPath`, eusec `rtsp_stream_url`, `livestream`, onvif `infos.streamUris.*`, reolink `streams.*` (Batterie-
Kameras), motioneye `streamUrl`, lupusec `webcams.<n>.stream`, wallpanel `mjpegStream` (die Kamera des Tablets).
Kandidaten: cameras, frigate (mit `camera` und `format`), reolink, synology, unifi-protect, eusec, doorbird,
bosch-smart-home-camera.

### `camera.getEvents {camera?, label?, start?, end?, limit?}` / `camera.getEventImage {id}` – lesen

`getEvents` antwortet `{events: [{id, camera, label, start, end?, score?, name?}]}` — `label` z. B. `person`, `car`,
`ring`; `name` ein erkanntes Gesicht. `getEventImage` antwortet `{data, contentType}`. Für "Wer war heute an der Tür?".

Vorhanden: unifi-protect `getThumbnail {thumbnail, path}` ≈ `getEventImage` (schreibt in einen Pfad und antwortet damit). 🔸 Ereignisse
als Datenpunkte: frigate `events.history.*` (mit Snapshot- und Clip-URLs) und `<cam>.<label>_snapshot`, unifi-protect
`motions.<eventId>.*`, agent-dvr `events.last.*` und `alertPhotos.*`; nur das letzte Ereignis: bosch-smart-home-camera,
eusec, doorbird, reolink (Live-Datenpunkte).
Kandidaten: frigate (`/api/events`), reolink (seine Such-API), ring (dings), unifi-protect, synology (Surveillance
Station), doorbird (`history.cgi`), agent-dvr (liest `/q/getEvents` bereits), motioneye (seine Medienliste),
bosch-smart-home-camera, eusec.

### `camera.identify {image | camera}` – lesen

Wer ist auf dem Bild: `{faces: [{name, score, box?}]}` (`name` leer = unbekanntes Gesicht).

Vorhanden: keiner als Befehl; frigate 🔸 `sub_labels.*` (nennt von Frigate erkannte Personen in laufenden Ereignissen).
Kandidaten: face, frigate (neuere Frigate-Versionen erkennen Gesichter).

### `camera.getPresets {camera}` / `camera.gotoPreset {camera, preset}` – lesen / schreiben

`getPresets` antwortet `{presets: [{id, name}]}`; `preset` = ein Name oder eine ID. "Drehen Sie die Gartenkamera zum Tor."

Vorhanden: alle 🔸 - onvif `remote.gotoPreset` mit `infos.presets.*`, reolink `ptz.preset`, frigate `remote.ptz`
(`preset_<name>`), bosch-smart-home-camera `pan_preset`, eusec `preset_position`.
Kandidaten: dieselben Adapter.

### `camera.pauseNotifications {camera?, seconds}` – schreiben

Keine Kamera-Meldungen seit einer Weile; `seconds: 0` nimmt es wieder auf. Antwort `{ok: true, until}`. „Zwei Stunden keine Kamera-Meldungen, der Gärtner ist da.“

Vorhanden: eusec `snooze {station_sn, device_sn, snooze_time, …}` ≈ (Sekunden); 🔸 frigate `remote.pauseNotificationsForTime` (Minuten), bosch-smart-home-camera `notifications_enabled`.

### `camera.record {camera, seconds?, preSeconds?}` / `camera.getClip {camera?, id?}` – schreiben / lesen

`record` zeichnet jetzt einen Clip auf (`preSeconds` aus einem Puffer vor dem Zeitpunkt) und antwortet, wenn er fertig ist; `getClip` liefert den Clip eines Ereignisses (`id` aus `getEvents`, ohne diesen den neuesten). Beide antworten mit `{file, url?, contentType, seconds}` — einer Datei (Regel 7), niemals dem Video selbst.

Vorhanden: cam-recorder `record {camera, duration?, pre?, format?}` ≈ (antwortet `{file: <path on the host>, …}`, wenn fertig); agent-dvr `getRecording {camera, recording?}` ≈ (`{ok, uri: 'iobfile://…', url, file, …}`); 🔸 agent-dvr `control.record`, `triggerRecord`, frigate `remote.createEvent`. Kandidaten: frigate (Ereignis-Clips), unifi-protect, synology, reolink.

---

## history — Verlaufsdatenbanken

`getHistory {id, options}` ist bereits ein ioBroker-Standard (`history`, `influxdb`, `sql`, `recorder`; außerdem `victoriametrics` und `homee` für seine eigenen Datenpunkte). growatt besitzt ein `getHistory` mit einem anderen Vertrag (`{type, sn, startDate, endDate}`: das Protokoll des Wechselrichters aus der Growatt-Cloud), daher darf ein Client, der jede Instanz mit `getHistory` abfragt, nicht darauf zählen. Hinzu kommen diese:

### `history.aggregate {id, start, end, fn, value?}` – lesen

Eine Zahl für einen Zeitraum statt einer Liste: `{value, ts?, unit?, count}`. `fn`: `min`, `max` (`ts` = wann), `avg`, `sum`, `count` (Anzahl der Werte; mit `value`: wie oft der Datenpunkt diesen Wert annahm — „Wie oft wurde die Haustür heute geöffnet?“), `delta` (wie stark ein Zähler gestiegen ist, Rücksetzungen eingeschlossen — „Wie viel Strom lieferte es letzte Woche?“), `first`, `last`, `integral` (z. B. W → Wh), `duration` (mit `value`: wie lange der Datenpunkt diesen Wert hatte, in Sekunden — „Wie lange war die Heizung heute an?“).

Vorhanden:

- `sql` `getCounter {id, options: {start?, end?}}` ≈ (= `delta`)
- `history`, `influxdb`, `sql`, `recorder` `getHistory` mit `aggregate` und einem Schritt über den gesamten Zeitraum ≈ — liefert eine Liste, die der Aufrufer selbst auswerten muss
- `recorder` `getTimeline` ≈ (Anzahl der Änderungen je Intervall)
- 🔸 dieselben Zahlen für feste Zeiträume (heute, gestern, diese Woche …), ohne freie `start`/`end`: Statistiken `temp.*`/`save.*` (`sumDelta` = Differenz, `minmax`, `avg`, `count`, `timeCount` = Dauer), sourceanalytix `<device>.currentYear.*` (Verbrauch und Kosten), janitza-gridvis `<device>.historic*`

Kandidaten: `history`, `influxdb`, `sql`, `recorder`, `victoriametrics` (VictoriaMetrics berechnet diese selbst), `homee`.

### `history.lastChange {id, value?, before?}` – lesen

Wann der Datenpunkt zuletzt auf `value` gewechselt hat: `{ts, val}`. „Wann war das Fenster zuletzt offen?“

Vorhanden: `recorder` `getEvents {ids, newest: true, limit: 1}` ≈; `history`, `influxdb`, `sql` `getRawEntries {id, sort: 'desc', limit: 1}` ≈ (ohne den Filter nach Wert). Kandidaten: `history`, `influxdb`, `sql`, `recorder`, `victoriametrics`, `homee`.

### `history.getEvents {start?, end?, room?, ids?, limit?}` – lesen

Was in einem Zeitraum geschehen ist: `{events: [{ts, id, name, room, val, text?}]}`. „Was ist passiert, während ich weg war?“

Vorhanden: `recorder` `getEvents` ✅ (außerdem `getAnomalies`, `getProfile`); `eventlist` `list {id? | ids?, count?}` ≈ (rohe Ereignisse, neueste zuerst; kein `start`/`end`; nur Datenpunkte, die in `eventlist` aktiviert sind). Kandidaten: `eventlist`. Einen Eintrag schreiben: `eventlist` `insert {event, id?, ts?, val?}` — lohnt eine `history.addEvent {text, id?, ts?, val?}`, sobald ein zweiter Adapter (Recorder) eine hat.

### Diagramme

echarts `send {preset}` oder `send {l: [{id}], range | start/end}` ✅ zeichnet ein Diagramm als Bild (PNG, SVG, PDF). Ein Adapter genügt dafür; er steht hier, damit die anderen wissen, dass sie keine Diagramme selbst zeichnen müssen. Bilder ganzer Seiten (eine vis-Ansicht, ein Dashboard) kommen von `screen.screenshot` (puppeteer, phantomjs).

---

## calendar - Kalender und Tage

### `calendar.addEvent`, `getEvents`, `updateEvent`, `deleteEvent`, `getCalendars`

Vorhanden:

- fullcalendar ✅ (alle diese; `addEvent` mit `oid` und `value` schaltet einen Zustand zu `start`, z. B. "Licht in 2 Stunden aus")
- webcal `addEvents {calendar?, events: [{summary, start, end?}]}`, `updateEvents`, `deleteEvents` ≈ (Listen von Terminen; Zeiten nur als Text), `getCalendars` ≈ (`[{label, value}]`); kein Befehl zum Lesen von Terminen (🔸 die Termine seiner Schlüsselwortfilter)
- icloud `getCalendars` ≈ (`{success, calendars: [{guid, title, …}]}`), `getCalendarEvents {from?, to?, calendarGuid?}` ≈, `createCalendarEvent {calendarGuid, title, startDate, endDate}` ≈, `updateCalendarEvent`, `deleteCalendarEvent {calendarGuid, eventGuid}` ≈ (Zeiten nur in ms)

Kandidaten: ical (`getEvents {start, end, calendar?}`, nur lesend), webcal (`getEvents`).

### `calendar.isHoliday {date?, region?}` – lesen

Antwort `{holiday: boolean, name?, kind?: 'public' | 'school'}`. Für "Wecke mich um 7 an Werktagen" könnten die Wecker von ioBroker.assistant gesetzliche Feiertage überspringen. kanban berechnet gesetzliche Feiertage selbst, weil feiertage nur heute, morgen und den nächsten liefert: ein Grund für `isHoliday {date}`.

Vorhanden: keiner. Kandidaten: feiertage, Adapter für Schulferien, ical (Feiertagskalender).

### `calendar.getPickups {start?, end?, type?}` – lesen

Antwort `{pickups: [{name, date, color?, done?}]}` (`done`: die Tonne ist schon draußen). "Welche Tonne wird morgen rausgestellt?" plus eine Ankündigung am Vorabend.

Vorhanden: keiner als Befehl; 🔸 trashschedule `type.json` (`[{name, daysLeft, nextDate, _color}]`), `next.*`, `type.<name>.completed`; webcal mit seinen Schlüsselwortfiltern (z. B. "Restmüll"). Kandidaten: trashschedule (eine dünne Schicht über `type.json`), webcal, ical.

---

## Energie

### `energy.getForecast {start?, end?, resolution?: 'hour' | 'day'}` – lesen

PV-Prognose: `{unit: 'W', points: [{ts, value}]}` (`resolution: 'day'` → `unit: 'Wh'`). Vorhanden: keiner (Zustände). Kandidaten: pvforecast, solarwetter.

### `energy.getPrices {start?, end?}` / `energy.cheapest {hours, start?, end?}` – lesen

`getPrices` beantwortet `{currency, unit: 'kWh', points: [{ts, price}]}`; `cheapest` den günstigsten Block von `hours` Stunden: `{start, end, avgPrice}`. corrently könnte dieselbe Form mit seinem Grünstrom-Index beantworten. "Wann soll ich die Waschmaschine starten?" = `getForecast` + `getPrices` → `calendar.addEvent`.

Vorhanden: keiner als Befehl; tibberlink 🔸 `Homes.<id>.PricesToday.json`, `PricesTomorrow.json`; seine Rechner-Kanäle (`Calculations.<n>.*`) tun, was `cheapest` und ein Trigger tun, für Kanäle, die in den Einstellungen angelegt werden. Kandidaten: tibberlink (hat heute und morgen, stündlich oder alle 15 Min.), awattar, corrently, entsoe. Kraftstoffpreise sind nicht dasselbe (pro Liter und Tankstelle): siehe tankerkoenig in den [Ideen](#ideas-for-single-adapters).

### `energy.getEnergy {source?, period, previous?}` – lesen

Wie viel Energie in einem Zeitraum: `period` = `day`, `week`, `month`, `quarter`, `year` (der aktuelle; `previous: true` = der davor); `source` = ein Zähler des Adapters. Antwort `{quantity, unit, money?, currency?}`. "Wie viel Strom habe ich diesen Monat verbraucht, und was hat er gekostet?" Eine Reihe statt einer Zahl: `energy.getStatistics {period: 'hour' | 'day' | 'week' | 'month' | 'year', start?, end?}` → `{unit: 'kWh', points: [{from, to, yield?, consumption?, gridImport?, gridExport?, batteryCharge?, batteryDischarge?}]}`.

Vorhanden: sourceanalytix `getSources` ≈ (alle Quellen mit allen Zeiträumen auf einmal, mit Kosten); 🔸 statistics `save.sumDelta.<id>.<period>`, janitza-gridvis `<device>.historic*`, sun2000 `statistics.json*` (sein `statistics`-Befehl liefert eine ECharts-Option für flexcharts), tibberlink `Consumption.*`, `Production.*`. Kandidaten: sourceanalytix, statistics, janitza-gridvis, sun2000, tibberlink, growatt, lg-ess-home.

### `energy.chargePlan {device?, targetPercent, until, solar?}` – schreiben

Lädt das Auto mit `targetPercent` bis `until`, vorzugsweise mit `solar: true` aus PV-Überschuss.
Antwort `{ok, start?, plannedKwh?}`.

Vorhanden: keiner; tesla-motors 🔸 `remote.set_scheduled_charging`, `set_scheduled_departure` (ein Zeitplan, nicht "X % bis dann"). Kandidaten: evcc, easee, tesla-motors, vw-connect. Laden jetzt: siehe [Fahrzeug](#vehicle--cars-and-wallboxes).

### `energy.batteryMode {mode, reservePercent?, power?, until?}` – schreiben

Der Hausakku. `mode`: `self` (Eigenverbrauch), `backup` (voll halten), `charge` (aus dem Netz), `discharge`;
`reservePercent`: was für einen Stromausfall übrig bleibt; `power` in W für `charge`/`discharge`. Antworten Sie `{ok: true, mode}`.
"Lade den Akku heute Nacht aus dem Netz, der Preis ist niedrig" (mit `getPrices`).

Vorhanden: alle 🔸 - tesla-motors (Powerwall) `remote.operation-self_consumption`, `operation-backup`,
`backup-backup_reserve_percent`; sun2000 `control.battery.forcibleChargeOrDischarge`, `forcibleChargePower`,
`targetSOC`, `chargeFromGridFunction`. Ein erster Entwurf aus diesen beiden.
Kandidaten: tesla-motors, sun2000.

---

## Fahrzeug - Autos und Wallboxen

Heute hat jeder Auto-Adapter seine Befehle als Schaltflächen unter `<VIN>.remote.*`, jeweils mit eigenen Namen und ohne
Rückmeldung, ob das Auto den Befehl ausgeführt hat. Werte wie Akku, Reichweite und Verriegelungszustand sind Zustände (Regel 10); `getStatus` liefert
sie in einem Aufruf, statt vieler Zustände mit unterschiedlichen Namen.

Ein schlafendes Auto braucht eine Weile zum Aufwachen (tesla-motors weckt es vor jedem Befehl auf): Die Schreibbefehle antworten
`{ok: true}`, wenn das Auto bestätigt hat, oder `{ok: true, pending: true}`, solange es noch unterwegs ist (Regel 9). `vehicle`:
eine VIN oder ein Name aus `getVehicles`, Standard ist das einzige Auto. Eine Wallbox gilt für `charge` und
`setChargeCurrent` als Fahrzeug.

### `vehicle.getVehicles {}` / `vehicle.getStatus {vehicle?}` – lesen

`getVehicles` antwortet mit `{vehicles: [{id, name, model?, fuel?}]}` (`id` = die VIN). `getStatus` antwortet
`{batteryPercent?, rangeKm?, fuelPercent?, charging?, plugged?, locked?, climate?, insideTemp?, odometerKm?, lat?, lon?, ts}`. "Ist das Auto geladen? Ist es verriegelt?"

Vorhanden: volvo `getVehicleInfo` ≈ (ein Text für alle Autos). 🔸 der Status: tesla-motors `charge_state.*`,
`vehicle_state.locked`, `climate_state.*`, `drive_state.*`; volvo `energy.*`, `status.*`, `location.*`; porsche
`status.*`; renault `battery-status.*`, `hvac-status.*`, `lock-status.*`, `location.*`.

### `vehicle.lock {vehicle?, locked}` – schreiben

Verriegeln ist jederzeit möglich; entriegeln nur auf Wunsch der Person und nach Bestätigung, wie bei den Türen (siehe
[access](#access--locks-and-codes)).

Vorhanden: alle 🔸 - tesla-motors `remote.door_lock`, `door_unlock`; volvo `remote.lock`, `unlock`; porsche
`remote.LOCK`, `UNLOCK`. renault kann es nicht (sein Verriegelungszustand ist nur lesbar).

### `vehicle.climate {vehicle?, on, temp?}` – schreiben

"Wärme das Auto um 7:30 vor."

Vorhanden: alle 🔸 - tesla-motors `remote.auto_conditioning_start`/`stop` mit `set_temps-driver_temp`; volvo
`remote.climatization-start`/`stop` (keine Temperatur); porsche `remote.REMOTE_CLIMATIZER_START`/`STOP` mit
`REMOTE_CLIMATIZER-temperature`; renault `remote.climateStart`/`climateStop` mit `climateTemperature`.

### `vehicle.charge {vehicle?, on}` / `vehicle.setChargeLimit {vehicle?, percent}` / `vehicle.setChargeCurrent {vehicle?, amps}` - schreiben

"Lade auf X % bis zu einer Uhrzeit" ist `energy.chargePlan`; diese schalten und setzen es sofort.

Vorhanden: alle 🔸

- charge: tesla-motors `remote.charge_start`/`charge_stop`; porsche `remote.CHARGING_START`/`STOP`; renault
  `remote.chargingStart`/`chargingStop`; easee `control.start`, `stop`, `pause`, `resume` (Wallbox); volvo nur für
  seine Wallbox (`wallbox.<EVSE>.remote.start`, `pause`), das Auto hat keine
- limit: tesla-motors `remote.set_charge_limit`; renault `remote.chargeLimitTarget` (55–100 %, Schritte von 5)
- current: tesla-motors `remote.set_charging_amps-charging_amps`; easee `config.dynamicChargerCurrent`,
  `maxChargerCurrent`; volvo `wallbox.<EVSE>.remote.chargingAmpLimit`

### `vehicle.signal {vehicle?, kind?: 'horn' | 'lights' | 'both'}` – schreiben

"Wo steht mein Auto im Parkhaus?"

Vorhanden: alle 🔸 - tesla-motors `remote.honk_horn`, `flash_lights`; volvo `remote.honk`, `flash`, `honk-flash`;
porsche `remote.HONK_FLASH` mit `HONK_FLASH-mode`; renault `remote.hornStart`, `lightsStart`.

### `vehicle.refresh {vehicle?, wake?}` – schreiben

Liest die Werte jetzt direkt vom Auto aus; `wake: true` weckt ein schlafendes Auto auf (das kostet dessen 12-V-Batterie).

Vorhanden: alle 🔸 — tesla-motors `remote.wake_up`, `force_update`; volvo `remote.refresh`; porsche `remote.Refresh`,
`Force_Refresh` (weckt das Auto auf); renault `remote.refreshAll`, `askForLocationRefresh` (weckt das Auto auf).

Kandidaten für die Familie: tesla-motors, volvo, porsche, renault, easee (`charge`, `setChargeCurrent`), vw-connect.

---

## Wetter

### `weather.getForecast {days?, location?}` – lesen

Antwort `{current: {temp, code, text, wind, humidity?}, days: [{date, min, max, code, text, precipitation, precipitationProbability?, wind?}]}`, `code` = WMO-Wettercode, `text` in `language`.

Vorhanden: keine. ioBroker.assistant liest die Datenpunkte von 8 Wetter-Adaptern mit je einem Mapper;
mit diesem Befehl könnten die Mapper entfallen.
Kandidaten: open-meteo-weather, brightsky, openweathermap, accuweather, daswetter, weatherunderground,
pirate-weather, yr.

### `weather.getWarnings {location?}` – lesen

Antwort `{warnings: [{level, event, headline, start, end}]}`.
Vorhanden: keine (Datenpunkte). Kandidaten: dwd, nina.

---

## Anwesenheit — Personen

### `presence.getPersons {}` – lesen

Antwort `{persons: [{id, name, kind?, present, room?, lastArrival, lastDeparture}]}`. `kind`: `person` (Standard),
`guest` oder `pet` (die Anwesenheitstabelle von ioBroker.assistant hat dieselben drei); `room`, sofern der Adapter sie kennt
(Innenraum-Standort).

Ein Zustand, der angibt, ob eine Person anwesend (`true`) oder nicht anwesend (`false`) ist, hat die Rolle `sensor.presence`.

Vorhanden:

- tr-064 `presence` ≈ (dieselbe Antwort plus `groups`)
- teltonika `presence` ≈ (dieselbe Form wie tr-064: `group` pro Person, `groups`; `present` ist `null`, solange nicht bekannt)
- 🔸 fb-checkpresence `<member>.presence` (dessen `triggerPresence` prüft jetzt); life360ng `places.….isPresent` (pro
  Ort); google-sharedlocations2 `fences.<id>`; espresense `devices.<device>.<room>.presense` (pro Raum)

Kandidaten: unifi-network, ping, net-tools, residents, geofency, life360, life360ng, traccar, fb-checkpresence,
google-sharedlocations2, espresense (`room`), tractive-gps (`kind: 'pet'`).

### `presence.getLocation {person}` – lesen

Antwort `{lat, lon, accuracy?, ts, place?}`. "Wo ist Anna?", "Wie weit ist Denis von zu Hause entfernt?"

Vorhanden: icloud `getDevices` ≈ (Find-My-Geräte mit `distanceKm` und `owner`, ohne Koordinaten; pro Gerät, nicht pro
Person). 🔸 life360ng `people.<id>.latitude`, `longitude`, `locationName`; google-sharedlocations2 `users.<id>.lat`,
`long`, `accuracy`, `address`; icloud `findme.<id>.*`; tractive-gps `trackers.<id>.location.*` (ein Haustier).
Kandidaten: life360ng, traccar, geofency, google-sharedlocations2, icloud, tractive-gps.

---

## Netzwerk

### `network.getClients {online?}` – lesen

Antwort `{clients: [{mac, name, ip?, online, wired?, accessPoint?}]}`.
Vorhanden: tr-064 `discovery {onlyActive?}` ≈ (ein JSON-Text), unifi-network `clientList` ≈ (`[{value, label}]` für
Auswahllisten), fb-checkpresence `getDevices {onlyActive?, reread?}` ≈ (ein JSON-Text von `[{name, ip, mac, active}]`).
Kandidaten: mikrotik, unifi-network, tr-064, teltonika (liest für die Anwesenheit ohnehin die WLAN-Clients aus).
Nicht zu dieser Familie gehörig: wireless-settings (das Netzwerk des ioBroker-Hosts selbst).

### `network.guestWifi {enabled?, minutes?}` — schreiben (lesen ohne `enabled`)

Antwort `{enabled, ssid, password, security, until?}`. Mit `screen.show {kind: 'qr'}`: "Schalte das Gäste-WLAN ein und
zeige den QR-Code".
Vorhanden: tr-064 `guestWlan {wlan?}` ≈ (nur lesen; Schalten ist ein Datenpunkt); fb-checkpresence 🔸 `guest.wlan` (und
`guest.wlanQR`, der QR-Code als SVG). Kandidaten: unifi-network, mikrotik, fb-checkpresence.

### `network.wake {mac}` / `network.ping {host}` – schreiben / lesen

Vorhanden: net-tools `wake` ✅ und `ping` ✅; ping `ping` ✅ und `wakeOnLan` ≈; samsung\_tizen `wake` ≈ (der Fernseher).

---

## Roboter — Staubsauger und Rasenmäher

### `robot.getRooms {}` / `robot.clean {rooms?, mode?}` / `robot.pause {}` / `robot.home {}` / `robot.getStatus {}`

`getRooms` antwortet `{rooms: [{id, name}]}` (Namen so, wie der Benutzer sie nennt; der ioBroker-Raum, sofern zugewiesen).
`clean` ohne `rooms` reinigt alles; antwortet `{ok, rooms: [names]}`. `getStatus` antwortet
`{state: 'cleaning' | 'returning' | 'docked' | 'charging' | 'paused' | 'error', battery, error?, room?}`.
"Sauge die Küche und den Flur."

Außerdem `robot.stop {}`: hält an der aktuellen Stelle an, ohne nach Hause zurückzukehren. Bei mehreren Robotern erhält jeder Befehl `device`, von
`robot.getRobots {}` → `{robots: [{id, name, room?}]}`; ohne ihn gilt der einzige Roboter.

Vorhanden:

- mihome-vacuum `cleanRooms {rooms: room enum ids}` ≈, `cleanSegments {rooms: segment ids}` ≈, `startVacuuming` ≈,
  `pause` ✅, `charge`/`home` ✅, `getStatus` ≈ (Rohwerte des Roboters)
- roborock `getDeviceList` ≈ `getRobots` (`[{duid, name}]`), `get_room_names {duid}` ≈ (eine Zuordnung von Kartensegment-ID zu Name),
  `app_start` ≈ (alles), `app_zoned_clean {duid, zones}` ≈ (Kartenrechtecke), `app_pause` ≈, `app_charge` ≈ (=
  zuhause), `app_stop` ≈ - alle benötigen `duid`; 🔸 `commands.app_segment_clean` mit einem Boolean pro Raum (Räume nur auf diese Weise nach Namen), `deviceStatus.*`
- roomba `command {command: 'start' | 'pause' | 'resume' | 'stop' | 'dock'}` ≈ (antwortet nie); 🔸 `commands.*`,
  `states.*`
- sunseeker 🔸 (ein Mähroboter) `remote.start`, `startZones`, `pause`, `dock`, `stop`; `map.zones.*`

Kandidaten: dreame, roborock (`clean {rooms}` nach Name, `getStatus`), valetudo, ecovacs-deebot, roomba (i7/s9 Reinigungsbereiche), worx (Zonen zum Mähen), sunseeker, mihome-vacuum (`stop`).

---

## access - Schlösser und Codes

Das Verriegeln selbst ist ein Datenpunkt mit der Rolle `switch.lock` (Regel 10); das Entriegeln nur auf Wunsch des Benutzers und nach Bestätigung. Türöffner sind ebenfalls Datenpunkte (doorbird `Relays.<n>`, wiegand-tcpip `remoteOpen`, tedee `remote.pull`), mit derselben Regel.

### `access.createCode {lock?, name, code?, start?, end?, weekdays?, dayStart?, dayEnd?}` – schreiben

Ein Code für ein Tastenfeld, z. B. "Lass den Handwerker morgen von 8 bis 12 Uhr herein". Ohne `code` erzeugt der Adapter einen, sofern er dazu in der Lage ist (tedee nicht: dafür ist dessen `pin` erforderlich). Antworten Sie `{id, code}`. Ebenso `access.getCodes {lock?}`, `access.updateCode {id, …the fields of createCode}`, `access.deleteCode {id}` und `access.getAccessLog {lock?, start?, end?}` → `{entries: [{ts, who, action}]}`. Ein Befehl, der einen Code anzeigt, zählt als `write` (tedee `getPin {includeCode}`).

Vorhanden:

- tedee `createPin {lockId?, pin, alias, startDate?, endDate?, dayStartTime?, dayEndTime?, weekdays?}` ≈ (`pin` erforderlich; antwortet `{lockId, pinId}`), `getPins {lockId?}` ≈ (ohne die Codes), `getPin {pinId, includeCode?}`, `updatePin` ≈, `deletePin {pinId}` ≈, `refreshPins`; 🔸 `lastAction.*` (nur die letzte Aktion)
- wiegand-tcpip `userList` ≈ (Benutzer mit ihren Karten und PINs), `userUpsert {id, displayName?, credentials: [{type: 'card' | 'pin', value}]}` ≈ (anlegen und aktualisieren; keine Zeiten; erreicht die Controller mit `userSyncApply`), `userDelete {id}` ≈; 🔸 `lastSwipe`, `lastGranted` (nur das letzte Ereignis)
- nuki-extended 🔸 `<lock>.users.*` (Tastencodes mit ihren Zeiten, nur lesbar) und `<lock>.logs` (beides nur mit der Nuki Web API)

Kandidaten: nuki-extended (seine Web API kann Tastencodes anlegen und löschen und das Protokoll auslesen), ekey, tedee (Zutrittsprotokoll), wiegand-tcpip (Zutrittsprotokoll; von/bis pro Karte).

---

## alarm - Alarmanlagen

### `alarm.getStatus {area?}` / `alarm.arm {mode, area?}` / `alarm.disarm {area?, code?}` – lesen / schreiben / schreiben

`getStatus` antwortet `{areas: [{id, name, mode: 'disarmed' | 'armed' | 'home' | 'night', alarm: boolean, open?: [zone names]}]}`. `arm` antwortet, welche Zonen noch offen sind (`open`), damit der Benutzer das Fenster zuerst schließen kann. Unscharfschalten nur auf ausdrücklichen Wunsch des Benutzers, wie das Entriegeln.

Vorhanden: lupusec 🔸 `status.mode_pc_a1`, `mode_pc_a2` (0 unscharf, 1 scharf, 2-4 Teilscharf 1-3), `alarm_ex`. Kandidaten: lupusec sowie die Adapter anderer Alarmzentralen (ajax, risco, paradox, jablotron, egardia; nicht geprüft).

---

## list - Einkaufs- und Aufgabenlisten

### `list.getLists {}`, `list.getItems {list?}`, `list.addItem {list?, text}`, `list.updateItem {list?, id, text?, due?}`, `list.completeItem {list?, id | text}`, `list.removeItem {list?, id | text}`

`getLists` antwortet `{lists: [{id, name}]}`, `getItems` `{items: [{id, text, done?}]}`. "Setze Milch auf die Einkaufsliste." `updateItem`: "Mache daraus zwei Liter Milch".

Vorhanden:

- shoppingroute `getLists` ≈ (`[{value, label}]`), `getShoppingList {listName}` ≈, `addShoppingItem {listName, text}` ≈, `deleteShoppingItem {listName, itemId}` ≈
- icloud `getReminderLists` ≈, `getReminders {listId?}` ≈, `createReminder {listId, title}` ≈, `updateReminder {reminderId, …}` ≈, `completeReminder {reminderId}` ≈, `deleteReminder {reminderId}` ≈ (antwortet `{success, …}`; nur IDs, `title` statt `text`)
- kanban `listBoards` ≈, `getBoard {board}` ≈, `addCard {board, title}` ≈, `updateCard {board, cardId, …}` ≈, `doneCard {board, cardId}` ≈, `deleteCard {board, cardId}` ≈ (zuerst in den Papierkorb verschieben)
- 🔸 kitchenowl `shoppingLists.<l>.addItemByName`, `items.<i>.remove` (= gekauft), `items.<i>.description`, `json`; alexa-shoppinglist `add_position`, `list_activ`, `to_inactiv_list`; alexa2 (Listen als Datenpunkte)

Kandidaten: bring, todoist2, alexa2, kitchenowl, alexa-shoppinglist, shoppingroute (Aliase).

---

## Gerät – Kopplung und Wartung

### `device.startPairing {seconds?, code?, device?}` – schreiben

Öffnet das Netzwerk für neue Geräte: `{ok, until}`. Dann „nenne es Flurlicht, es ist im Flur“ →
`device.renameDevice` plus den Raum. `device` mit `code`: koppelt ein einzelnes Gerät, das darauf wartet (HomeKit, Matter);
`device.getPairable {}` → `{devices: [{id, name, category}]}` listet diese auf.

Vorhanden: zigbee `letsPairing {stop?, id?, code?}` ≈ (antwortet nur bei Fehlern); deconz `openNetwork` ≈ (ohne Parameter;
antwortet nie), 🔸 `Gateway_info.network_open`; homekit-controller `pairDevice {deviceId, pin}` ≈ (`{success}`),
`getDiscoveredDevices` ≈ `getPairable`.
Kandidaten: zigbee2mqtt, hue, hm-rpc (Installationsmodus; dessen `lite:pair` koppelt den Adapter mit openccu-lite, nicht
Geräte), zwave2, matter (Kopplungscode).

### `device.renameDevice {id, name}` – schreiben

Vorhanden: zigbee `renameDevice` ✅, tr-064 `setHostName {mac, name}` ≈, assistant `setDeviceName {stateId, name, language}` ≈ (schreibt `common.smartName`); 🔸 deconz `Lights.<id>.name` (sowie von Sensoren und Gruppen), easee
`<charger>.name` (benennt es in der Easee-Cloud um); tradfri benennt auf dem Gateway um, wenn sich `common.name` des Objekts
ändert.
Kandidaten: zigbee2mqtt, hue, deconz, shelly, homekit-controller, tradfri.

### `device.identify {id}` / `device.removeDevice {id}` – schreiben

`identify`: Das Gerät blinkt oder piept – „Welches ist die Flurlampe?“. `removeDevice` entfernt es zusammen mit seinen Objekten vom Gateway
(nur auf Wunsch des Benutzers).

Vorhanden: homekit-controller `identify {deviceId}` ≈, `unpairDevice {deviceId}` ≈; deconz `deleteLight`,
`deleteSensor` (die ID als Text) ≈ (antworten nie).
Kandidaten: zigbee, hue, deconz (`identify` = alert), zigbee2mqtt.

### `device.getGroups {}` / `device.createGroup {name, devices?}` / `device.deleteGroup {id}` – lesen / schreiben / schreiben

`getGroups` antwortet `{groups: [{id, name, devices}]}`. „Lege die drei Lampen des Wohnzimmers in eine Gruppe.“

Vorhanden: tradfri `getGroups {type?}` ≈ (`{error: null, result: {<id>: {id, name, deviceIDs}}}`), `addVirtualGroup` ≈
(kein Name; `editVirtualGroup {id, name?, deviceIDs?}` setzt ihn), `deleteVirtualGroup {id}` ≈ (Gruppen in ioBroker, nicht auf
dem Gateway); deconz `createGroup "<name>"` ≈, `deleteGroup "<id>"` ≈ (antwortet nie).
Kandidaten: zigbee, hue, zigbee2mqtt.

### `device.getUpdates {}` / `device.installUpdate {device}` – lesen / schreiben

`getUpdates` antwortet `{updates: [{device, name, current, latest}]}`.
Vorhanden: zigbee `checkOtaAvail`/`startOta` ≈ (pro Gerät), aura `adapterUpdates` ≈ (Adapter), growatt
`checkLoggerFirmware {sn, type, version}` ≈ (ein Datenlogger; die rohe Growatt-Antwort); hm-rpc 🔸
`<device>.0.FIRMWARE_UPDATE_STATE` (HmIP).
Kandidaten: zigbee2mqtt, shelly, esphome (dessen Dashboard-API kompilieren und hochladen kann; noch nicht genutzt), hue,
unifi-network, hm-rpc, deconz.

### `device.startBackup {kind?}` / `device.getBackups {}` – schreiben / lesen

`getBackups` antwortet `{backups: [{name, ts, size, storage}]}`. „Wann war das letzte Backup? Erstelle jetzt eines.“
Vorhanden: backitup `list` ≈ (ein Backup startet über Zustände 🔸), zigbee `backup` ≈.
Kandidaten: backitup (Start als Befehl mit Antwort), proxmox.

---

## docs – Dokumente und E-Mails

### `docs.searchDocuments {query, limit?}` / `docs.getDocument {id, fileName?}` – lesen

`searchDocuments` antwortet `{documents: [{id, title, date, correspondent?, tags?}]}`, `getDocument`
`{data, contentType}` oder `{file}` (Regel 7). „Finde die Rechnung für den Kühlschrank und schicke sie mir.“
Vorhanden: paperless-ngx `dashboardSearch {query?, tags?}` ≈, `dashboardGlobalSearch {query}` ≈; icloud
`driveListFolder {path?}` ≈ (durchsucht einen Ordner im iCloud Drive), `driveGetFile {path | fileId}` ≈
(`{success, name, size, base64}`, kein `contentType`).
Kandidaten: paperless-ngx (`getDocument`).

### `docs.getMails {from?, unread?, since?, limit?}` – lesen

Antwortet `{mails: [{id, from, subject, date, text?}]}`. „Habe ich Post vom Finanzamt bekommen?“
Vorhanden: imap `getIMAPRequest {name, search, max, fetch, bodie, parse}` ≈ (eine rohe IMAP-Suche). Kandidaten: imap.

---

## phone – Anrufe

### `phone.call {to, from?, text?}` / `phone.hangup {call?}` / `phone.getCalls {}` – schreiben / schreiben / lesen

Vorhanden: asterisk-docker `call {from, to}`, `hangup {call?, extension?}`, `getCalls` ✅; telegram
`call {text, user?}` ≈ (ein Sprachanruf, der den Text spricht); sevenio `voice {to, text, from?, ringtime?}` ≈ (ein Telefonanruf, der den Text spricht; `to` nur als Nummer). Kandidaten: tr-064 (Wählen von einem FRITZ!Fon aus).

---

## Weitere Familienvorschläge

Kleinere Familien, bisher mit jeweils ein oder zwei Adaptern. Nicht so ausgearbeitet wie die oben genannten.

- **Türklingel** — `doorbell.getReplies {device?}` → `{replies: [{id, name}]}`, `doorbell.reply {device?, reply}` (eine aufgezeichnete Antwort, die an der Tür abgespielt wird), `doorbell.chime {device?, sound?}`. eusec `getQuickResponseVoices` ≈, `quickResponse` ≈, `chime` ≈. Kandidaten: ring, unifi-protect (der Text auf der Türklingel).
- **Verkehr** — `transport.getDepartures {station?, limit?}` → `{departures: [{line, direction, when, delay, platform, cancelled?}]}` („Wann fährt der nächste Bus?"), `transport.getJourneys {from, to, at?}`,
  `transport.findStation {query}`. public-transport 🔸 (die Abfahrten und Verbindungen der Einstellungen als Datenpunkte).
- **Paket** — `parcel.getParcels {active?}` → `{parcels: [{id, description, carrier, status, eta, deliveryWindow, lastEvent}]}` („Wann kommt mein Paket?"), `parcel.addParcel {trackingNumber, carrier, description}`. parcelapp
  `addDelivery {tracking_number, carrier_code, description}` ≈, 🔸 `deliveries.*`. Kandidaten: parcel.
- **Zeitplan** (Zeitschaltuhren) — `schedule.getSchedules {}` → `{schedules: [{id, name, enabled, triggers: [{id, time | astro, offset, weekdays, value}]}]}`, `schedule.enable {schedule, enabled}`, `schedule.addTrigger {schedule, time | astro, offsetMinutes?, weekdays?, value}`, `schedule.removeTrigger {schedule, trigger}` („Gartenlicht werktags bei Sonnenuntergang ausschalten"). time-switch `add-trigger`, `update-trigger`, `delete-trigger`, `enable-schedule`,
  `disable-schedule` ≈ (für dessen Widget gedacht; nie antworten). Kandidaten: schedule-switcher, heatingcontrol.
- **Timer** — `timer.setTimer {seconds, name?, device?}`, `timer.getTimers {}`, `timer.cancelTimer {id | name}`.
  ioBroker.assistant `setTimer`, `listTimers`, `cancelTimer` ≈; 🔸 mytime `Countdowns.<name>.cmd` (dessen
  `setCountdownConfig` legt die Dauer fest), lametric die Countdown-App. Kandidaten: alexa2.
- **Kontakte** — `contacts.findContact {query}` → `{contacts: [{id, name, phones, emails}]}`, für „Ruf Anna an" oder
  „Schreib Anna" mit `phone.call` und `message.send`. icloud `getContacts {contactId? | groupName?}` ≈, sevenio
  `get_contacts` ≈. Kandidaten: tr-064 (Telefonbuch), CardDAV.
- **Dateien** (Cloud-Speicher) — `files.listFolder {path?}`, `files.getFile {path}` → `{data, contentType}`,
  `files.uploadFile {file, folder}` (was Backups und Kamera-Schnappschüsse benötigen). icloud `driveListFolder`,
  `driveGetFile`, `driveUploadFile` ≈. Kandidaten: WebDAV/Nextcloud- und Dropbox-Adapter (nicht geprüft).

---

## Ideen für einzelne Adapter

Diese benötigen keinen Standard: Nur ein Adapter kann sie ausführen.

| Adapter                                               | Befehl oder Änderung                                                                                                                                      | Für                                                                                            |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| nmea                                                  | `getAisTargets {radius?}` → liefert Name, Entfernung, Peilung, CPA/TCPA; `setAnchorAlarm {radius}`, `clearAnchorAlarm`                                    | „Kommt ein Schiff nahe?", „Ankeralarm 40 m"                                                    |
| victron-cerbo, mopeka, witmotion                      | `help` (reine Zustandsadapter: Der Text allein genügt, zusammen mit `history.aggregate`)                                                                  | „Wie lange hält die Batterie?", „Wie viel Wasser ist noch da?", „Die stärkste Krängung heute?" |
| satellite-display                                     | `screen.show` als Overlay ohne Speichern; Kachel-Typ `qr`                                                                                                 | Kamera, Karte, Plan, Gast-WLAN auf dem Display                                                 |
| home3d                                                | `show` als Befehl mit Antwort; Geräte anhand ihres Zustands hervorheben                                                                                   | „Wo sind Fenster offen?"                                                                       |
| youtube-remote                                        | `media.search` (die InnerTube-Suche von ioBroker.assistant wandert dorthin)                                                                               | „Spiele Kanal X" ohne den Assistenten                                                          |
| tvprogram                                             | Kanalnamen, die zu `tv.getChannels` passen                                                                                                                | „Schalte auf die Krimiserie"                                                                   |
| face                                                  | `camera.identify`                                                                                                                                         | „Wer steht an der Tür?"                                                                        |
| eventlist, trashschedule, parcel, dwd, device-watcher | `help` (das meiste davon sind Datenpunkte)                                                                                                                | „Wann kommt mein Paket?", „Welche Geräte sind offline?"                                        |
| eventlist                                             | seine dauerhaften Alarme mit Quittierung (`message {id, text, level}`, `ack`, `messages`) in `help`                                                       | „Welche Alarme sind noch offen?"                                                               |
| tankerkoenig                                          | `getPrices {fuel?, open?}` (`fuel`: e5, e10 oder diesel) → `{currency, unit: 'l', stations: [{id, name, street, city, open, e5, e10, diesel}], cheapest}` | „Wo ist Diesel am günstigsten?", ohne 10 × N Datenpunkte auszulesen                            |
| icloud                                                | `findDevice {device}` mit Antwort (heute spielt der Datenpunkt `findme.<id>.ping` einen Ton ab)                                                           | „Wo ist mein Telefon?"                                                                         |
| awtrix-ng                                             | `getIcons` (die auf dem Gerät gespeicherten Symbole)                                                                                                      | ein Agent wählt ein Symbol für `screen.show`                                                   |
| ioBroker.assistant                                    | `help`; zur Laufzeit erstellte Auslöser (`createTrigger {when, say}`, in Datenpunkten gespeichert, nicht in der Konfiguration)                            | „Sag mir Bescheid, wenn die Waschmaschine fertig ist"                                          |

---

## Wie ioBroker.assistant den Katalog verwendet

1. Beim Start und wenn eine Instanz hinzukommt oder verschwindet, fragt er `help` von jeder Instanz mit
   `common.supportedMessages.help` ab und hält eine Zuordnung `standard → [instances]` vor.
2. Die lokalen Parser, heute einer pro Adapter (`music.ts` für spotify-premium, `youtube.ts` für youtube-remote,
   `home3d.ts`), werden zu einem pro Familie: „Spiele X auf Y" funktioniert für jedes `media.play`, „Zeige X auf Y" für jedes
   `screen.show`, „Bild der Türkamera" für jede `camera.snapshot` – ohne das Cloud-LLM.
3. Die Cloud-LLM und der pi-agent erhalten je eine Werkzeugfamilie (`play_media`, `show_on_screen`, `camera_snapshot`...), anstatt jeden Hilfetext einzulesen.
4. Bilder wandern ohne einen Agenten dazwischen von einem Adapter zum nächsten: `camera.snapshot` →
   `screen.show {kind: 'image'}` oder `message.send {file}`.

Bisher erledigt sind die Schritte 1 und 4 sowie Schritt 2 für `phone.call`, `screen.show` (Kamera, Ansicht, Text), `camera.snapshot` → `message.send` und Musik auf den Playern von `media.getPlayers` mit `media.search` und `media.play`. Die Nachricht `getStandards` listet auf, was der Assistent gefunden hat. Schritt 3 ist noch offen.