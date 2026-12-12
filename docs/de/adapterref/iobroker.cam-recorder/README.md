---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.cam-recorder/README.md
title: ioBroker.cam-recorder
hash: WF+KTAnZT97YukNr8znVt8mUgcsklMlCkV03GMn0tZk=
---
![Logo](../../../en/adapterref/iobroker.cam-recorder/admin/cam-recorder.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.cam-recorder.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.cam-recorder.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.cam-recorder.svg)
![NPM](https://nodei.co/npm/iobroker.cam-recorder.png?downloads=true)
![Testen und Release](https://github.com/sadam6752-tech/ioBroker.cam-recorder/workflows/Test%20and%20Release/badge.svg)

# ioBroker.cam-recorder

## Kamera-Recorder-Adapter für ioBroker

Nimmt kurze Videoclips (MP4 oder GIF) und Schnappschüsse (JPEG) von RTSP-Kameras auf, zum Beispiel von einer [DoorBird](https://www.doorbird.com/)-Türstation, wenn die Türklingel ertönt oder Bewegung erkannt wird, und kann das Ergebnis an Telegram, MAX, E-Mail und andere Messenger senden.

- **ffmpeg ist enthalten.** Der Adapter bringt eine eigene ffmpeg-Binärdatei mit (Paket [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)), auf dem System muss nichts installiert werden.
- **Keine Passwörter in Skripten.** Die Zugangsdaten der Kameras stehen in den Adaptereinstellungen und werden verschlüsselt gespeichert. Skripte nennen nur die Kamera.
- **Funktioniert ohne Skripte.** Eine Auslösertabelle verbindet beliebige Datenpunkte (Türklingel, Bewegung, ein Taster) mit einer Kamera.
- **Schonend für kleine Systeme.** ffmpeg läuft nur, während ein Clip aufgenommen wird, die Anzahl paralleler ffmpeg-Prozesse ist begrenzt, und der Kamerastream kann kopiert statt neu kodiert werden.

## Einstellungen

### Kameras

Eine Zeile pro Kamera: ein Name, die RTSP-URL, Benutzer und Passwort. Beispiele für RTSP-URLs:

| Kamera                    | URL                                                 |
| ------------------------- | --------------------------------------------------- |
| DoorBird                  | `rtsp://192.168.1.20:554/mpeg/media.amp`            |
| Hikvision                 | `rtsp://192.168.1.40:554/Streaming/Channels/101`    |
| Reolink                   | `rtsp://192.168.1.41:554/h264Preview_01_main`       |
| UniFi Protect             | `rtsp://<console>:7447/<alias>` (siehe unten)       |
| Die meisten ONVIF-Kameras | siehe Handbuch der Kamera oder das ONVIF-Gerätetool |

Ein in die URL eingetragener Login (`rtsp://user:password@host/...`) wird beim nächsten Start in die Felder für Benutzer und Passwort übernommen. Sonderzeichen in Passwörtern sind kein Problem, der Adapter kodiert sie für ffmpeg.

_Transport_ ist standardmäßig TCP; so funktioniert es zuverlässig auch aus Docker-Containern. _Nur Keyframes_ hilft, wenn Schnappschüsse einer H.265-Kamera grau werden.

_↻_ dreht das Bild einer Kamera, die kopfüber oder seitlich montiert ist und das selbst nicht drehen kann: um 90°, 180° oder 270° im Uhrzeigersinn oder gespiegelt (↔ links und rechts, ↕ oben und unten). Schnappschüsse, GIFs, neu kodierte Clips, Zeitraffervideos und die Bilder für die KI-Prüfung werden tatsächlich gedreht; Breiten zählen für das gedrehte Bild. Eine kopierte mp4 (_Kamerastream kopieren_) lässt sich nicht ohne Neukodierung drehen: Sie erhält eine Markierung (Display Matrix), die Telegram, Browser, VLC und die meisten Player beim Abspielen anwenden. Bei einem System-ffmpeg älter als 6.0, das diese Markierung nicht schreiben kann, werden die Clips einer gedrehten Kamera stattdessen neu kodiert (das mitgelieferte ffmpeg ist neu genug).

_Ton_ übernimmt den Ton der Kamera in die mp4-Clips, auch in die aus der Voraufzeichnung, sodass sie in Telegram und anderswo mit Ton abgespielt werden. Die Kamera muss den Ton in ihrem RTSP-Stream senden; viele Kameras haben ihn standardmäßig ausgeschaltet oder nur in einem ihrer Streams (suchen Sie in den Video- oder Stream-Einstellungen der Kamera nach Audio). Kameras senden G.711 oder AAC; der Adapter schreibt immer AAC, das mp4 und die Messenger benötigen, auch wenn das Bild kopiert wird. GIFs, Schnappschüsse und Zeitraffervideos bleiben stumm. Eine Kamera ohne Ton nimmt trotzdem auf, nur eben ohne Ton.

Mit Ton bleiben Bild und Ton zeitlich synchron. Ein live aufgenommener Clip beginnt mit dem Verbindungsaufbau: Eine Kamera mit nur alle paar Sekunden einem Keyframe zeigt ihr erstes Bild einen Moment nach Beginn des Tons. Clips aus der Voraufzeichnung haben diese Lücke nicht.

Der Kameraname wird zur Objekt-ID: `Front Door` → `cam-recorder.0.cameras.front_door`. Buchstaben mit diakritischen Zeichen werden transliteriert (`ü` → `ue`, `é` → `e`), andere Sonderzeichen werden zu `_`.

#### Online oder offline

Jede Minute prüft der Adapter, ob jede Kamera online ist, und schreibt das in `cameras.<camera>.reachable` (den Status der Karte im Geräte-Manager). Ohne weitere Einstellungen öffnet er eine TCP-Verbindung zu Host und Port der URL. Bei einer Kamera hinter einem NVR (UniFi Protect, Frigate, go2rtc, Synology Surveillance Station) zeigt das nur den NVR an: Er nimmt die Verbindung an, während die dahinterliegende Kamera ausgeschaltet ist. Es gibt zwei Auswege:

- **Online-Datenpunkt** (Spalte der Kamera): ein beliebiger Datenpunkt, der angibt, ob die Kamera online ist, z. B. der des Adapters des NVR. `true`, eine Zahl ungleich 0, `connected`, `online`, `on`, `ok`, `yes`, `up` gelten als online, jeder andere Wert als offline. Der Adapter folgt seinen Änderungen sofort; ein Datenpunkt, der nicht existiert, wird beim Start gemeldet und die Kamera wird wie bisher geprüft.
- **UniFi-Protect-Login** (unterhalb der Tabelle): Kameras von UniFi Protect streamen über die Konsole (`rtsp://<console>:7447/<alias>` oder `rtsps://<console>:7441/<alias>`, die URL aus _Protect → Kamera → Einstellungen → Erweitert → RTSP_). Mit einem lokalen Benutzer der Konsole meldet sich der Adapter jede Minute an der Konsole an, liest die Kameraliste einmal für alle Kameras aus und übernimmt `isConnected` der Kamera, deren Stream den Alias der URL hat. Ein weiterer Adapter wird nicht benötigt. Legen Sie einen lokalen Benutzer an (kein UI-Konto mit Zwei-Faktor-Anmeldung) unter _UniFi OS → Admins & Users_; die Rolle _View Only_ für Protect genügt. Der HTTPS-Port ist auf UniFi-OS-Konsolen 443 (UDM, UNVR, Cloud Key Gen2+ mit UniFi OS). Antwortet die Konsole nicht oder verweigert sie die Anmeldung, wird einmalig eine Warnung protokolliert, und die Kameras werden in der Zwischenzeit per TCP geprüft; nach einer verweigerten Anmeldung wartet der Adapter 15 Minuten, bevor er es erneut versucht, damit ein falsches Passwort den Benutzer nicht sperrt. Eine Kamera, deren Alias die Konsole nicht kennt (RTSP dafür ausgeschaltet oder die URL nach einem Reset geändert), wird als nicht erreichbar angezeigt, mit einer Warnung.

### Auslöser

| Spalte                    | Bedeutung                                                                                                      |
| ------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Zustand                   | Ein beliebiger Datenpunkt, z. B. `doorbird.0.Doorbell.1.trigger` oder `doorbird.0.Motion.trigger`              |
| Wann                      | _Wert ist true_ (Standard) oder _Jeder Schreibvorgang_                                                         |
| Abklingzeit               | Sekunden, in denen weitere Schreibvorgänge keinen neuen Clip starten (dreimal gedrückte Türklingel = ein Clip) |
| Nur wenn, Vergleich, Wert | Optionale Bedingung, siehe unten                                                                               |
| Kamera                    | Name einer Kamera des ersten Tabs                                                                              |
| Aktion                    | Videoclip, Schnappschuss oder beides (beides läuft gleichzeitig, das Foto kommt zuerst)                        |
| Dauer                     | Sekunden, 0 = Wert des Reiters _Recording_                                                                     |
| Format                    | MP4-Video, GIF-Animation oder _Default_                                                                        |
| Nachricht                 | Profile des Reiters _Send_, die das Ergebnis erhalten, mehrere durch Kommas getrennt; leer = keine Nachricht   |

**Bedingungen.** Ein Trigger mit _Only if_ wird nur ausgelöst, solange der Zustand im Vergleich zutrifft: `=`, `≠`, `>` oder `<`
gegenüber _Value_. Beispiele: `0_userdata.0.away` `=` `true` (nur wenn niemand zu Hause ist), `javascript.0.isNight` `=`
`true`, `hm-rpc.0.ABC.LUX` `<` `50`. Ein boolescher Zustand passt außerdem auf `1`/`0`, `on`/`off`, `yes`/`no`; Texte werden
ohne Berücksichtigung der Groß-/Kleinschreibung verglichen. Der Zustand wird im Moment des Ereignisses gelesen; ein übersprungenes Ereignis wird protokolliert und startet keine Sperrzeit.

Jeder Schreibvorgang des Zustands zählt, auch wenn sich der Wert nicht ändert. Mit Pre-recording **verlängert** ein Schreibvorgang innerhalb der Sperrzeit den noch geschnittenen Clip, statt ignoriert zu werden: Der Clip endet dann die Dauer des Triggers nach dem letzten Auslösen, höchstens jedoch bis _Maximum clip length_ auf dem Reiter _Recording_ (Standard 30 s). Das Protokoll zeigt dies als `extended 2x`.

### Recording

Clip-Länge und Format sowie die Art, wie MP4-Dateien erstellt werden:

- **Neu kodieren** (Standard): Der Clip wird skaliert (Standardbreite 640 px) und mit H.264 kodiert. So entstehen kleine Dateien, die Telegram überall abspielen kann. Dies belastet die CPU für die Dauer des Clips.
- **Kamerastream kopieren**: fast keine CPU-Last, ursprüngliche Auflösung. Die Kamera muss H.264 senden. Ein kopierter Stream kann nur an einem Keyframe beginnen, während die Clip-Länge ab der Verbindung zählt: Bei einer Kamera, die alle paar Sekunden einen Keyframe sendet, ist ein kopierter Clip um bis zu diesen Abstand kürzer. Neu kodierte Clips beginnen ihre Länge mit dem ersten Bild und behalten die volle Länge.

GIF-Animationen werden immer neu kodiert (Breite und Bildrate auf demselben Reiter).

### Pre-recording

Ein Türklingel-Clip, der beim Drücken des Knopfs beginnt, verpasst die Person, die zur Tür geht. Mit Pre-recording enthält der Clip auch die Sekunden **vor** dem Ereignis.

- **Standardmäßig ausgeschaltet.** Aktivieren Sie es mit _Pre-recording_ auf dem Reiter _Recording_ und setzen Sie danach _Pre-recording (s)_ (1 bis 30) für jede Kamera, die es verwenden soll. Kameras mit 0 sind nicht betroffen.
- **Was es kostet.** Für jede solche Kamera läuft dauerhaft ein ffmpeg-Prozess. Er kopiert den Kamerastream ohne Neukodierung in 2-Sekunden-Stücke (wenig CPU, einige MB Speicher im temporären Ordner) und löscht alte Stücke. Die Kamera hält dauerhaft einen Stream offen - prüfen Sie, ob sie einen zweiten Stream für Schnappschüsse und Live-Ansichten erlaubt.
- **Wie ein Clip entsteht.** Beim Ereignis wartet der Adapter, bis die Sekunden nach dem Ereignis auf der Festplatte liegen, fügt die Stücke zusammen und schneidet das Fenster _pre-recording + clip length_ aus. Ein Clip ist daher etwa 2 bis 4 Sekunden später fertig als ohne Pre-recording. Die Dauer in der Triggertabelle und in `sendTo` ist die Zeit **nach** dem Ereignis.
- **Schnappschüsse** kommen während des Betriebs aus dem Puffer: das neueste Bild auf der Festplatte, höchstens etwa eine Sekunde alt, ohne zweite Verbindung zur Kamera. Sie sind sofort verfügbar und zeigen den Moment des Ereignisses. `sendTo` mit `live: true` fragt dagegen die Kamera ab.
- **Live-Bild.** Die Spalte _Live (s)_ des Reiters _Cameras_ (ausgegraut ohne Pre-recording) wandelt den neuesten Keyframe des Puffers alle so viele Sekunden in `cam-recorder.0.storage/<camera>_live.jpg` um, für ein Bild-Widget von vis mit demselben Aktualisierungsintervall (über eine Web-Instanz, z. B. `http://<host>:8082/cam-recorder.0.storage/door_live.jpg`). Nur Keyframes werden dekodiert, daher kostet es fast keine CPU und keine zweite Verbindung. Das Bild ist höchstens ein Keyframe-Intervall alt. Für echtes Live-Video verwenden Sie go2rtc; cam-recorder kann dann dessen RTSP-Stream als Kamera-URL übernehmen.
- **Bei Störungen** (Kamera offline, Stream steht 20 s lang still) wird der Prozess nach 5 s, 10 s, 30 s, 60 s und danach alle 5 Minuten neu gestartet, mit einer Warnung im Protokoll. Während des Neustarts nimmt ein Clip die Sekunden vor dem Ereignis aus den bereits auf der Festplatte liegenden Stücken (der Teil nach dem Ereignis kann dann die Sekunden des Neustarts überspringen). Nur wenn kein Stück bis zum Ereignis zurückreicht, wird der Clip ab dem Ereignis aufgenommen, wie ohne Pre-recording, mit einer Warnung im Protokoll. Nach einem Start des Adapters braucht der Puffer etwa 10 Sekunden (ffmpeg analysiert den Stream und wartet dann auf Keyframes), bis `prebuffer` `running` anzeigt.
- **Die Warnung lesen.** Sie nennt, wie lange der Stream lief, und die letzten Warnungen von ffmpeg, z. B. `received no data for 20 s after 37 s of stream: [rtsp] RTP: missed 12 packets (5×)`. _before any data came_ bedeutet, dass die Kamera nie gesendet hat (falsche URL, Login, Port). _after … s of stream_ mit immer wieder derselben Zeit bedeutet, dass die Kamera nach einer Weile aufhört zu senden, z. B. weil ein anderer Client (die App der Kamera, ein Videorekorder) den Stream übernimmt oder eine Sitzung endet. Probieren Sie das andere Transportprotokoll (TCP/UDP) oder schalten Sie den Ton der Kamera aus und wieder ein.
- Die Stücke landen im temporären Systemordner (`/tmp/iobroker-cam-recorder.0-prebuffer` unter Linux), sofern Sie keinen Ordner angeben. Eine RAM-Disk (tmpfs) ist auf Systemen mit SD-Karte eine gute Wahl.

### Senden

Ein **Profil** legt fest, wohin ein Ergebnis geht und was gesendet wird. Trigger und Zeitraffer wählen Profile über ihren Namen in der Spalte _Nachricht_ (einen aus der Liste auswählen oder mehrere Namen durch Kommas getrennt eingeben; leer oder `—` = keine Nachricht; beim Start werden solche Trigger im Protokoll genannt, sofern sie nicht die Zustände der KI-Prüfung speisen), Skripte mit `profiles: 'Name'`. Die Liste der Spalte zeigt die Profile der gespeicherten Einstellungen. Speichern Sie daher nach dem Hinzufügen eines Profils einmal.

| Spalte    | Bedeutung                                                                                                                                 |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Name      | Eindeutiger Name des Profils                                                                                                              |
| Beispiel  | Instanz des Messaging-Adapters, z. B. `telegram.0`, `max.0`, `email.0` (siehe die Tabelle unten)                                          |
| Empfänger | Optional, in der Form, die der Adapter erwartet; leer = der Standard dieses Adapters                                                      |
| Anhang    | _Alles_ (Schnappschüsse, Clips, Zeitraffervideos), _Nur Schnappschuss_, _Nur Clip_ oder _Nur Text_                                        |
| AI        | Nur für ein Profil mit Kriterien auf dem Reiter _KI-Prüfung_: wie es die Prüfung verwendet (siehe [KI-Prüfung](#ai-check))                |
| Text      | Beschriftung: `{camera}`, `{date}`, `{time}`, `{description}` und `{matches}` werden ersetzt, das Datum im Format der Systemeinstellungen |
| Vorlage   | Optionale JSON-Nachricht für Adapter ohne eingebautes Format oder um das eingebaute zu ersetzen (siehe unten)                             |

_Nur Text_ sendet den Text sofort, wenn der Trigger auslöst, noch bevor die Aufnahme abgeschlossen ist, und ohne Datei. Ein Beispiel ist ein schnelles „Jemand steht an der Tür“, während der Clip mit der Datei über ein zweites Profil geht. Bei einem Zeitraffer oder einem Skript wird der Text gesendet, sobald die Datei fertig ist.

| Adapter        | Was ankommt                                    | Empfänger                                                    |
| -------------- | ---------------------------------------------- | ------------------------------------------------------------ |
| `telegram`     | die Datei (MP4 als Video, GIF als Animation)   | Benutzer, leer = alle Benutzer des Bots                      |
| `max`          | die Datei (Clip als Video, Bild als Bild)      | Benutzer-ID, negative Gruppen-Chat-ID, leer = alle Benutzer  |
| `email`        | die Datei als Anhang, Beschriftung als Betreff | Adresse                                                      |
| `pushover`     | Bilder als Anhang, ein Clip als Text           | Gerät                                                        |
| `discord`      | die Datei                                      | `serverId/channelId`, eine Benutzer-ID oder ein Benutzer-Tag |
| `matrix-org`   | Bilder, ein Clip als Text                      | –                                                            |
| `signal-cmb`   | Text mit Kamera, Art und Dateiname             | Telefonnummer                                                |
| `whatsapp-cmb` | Text                                           | Telefonnummer                                                |
| `gotify`       | Text                                           | –                                                            |
| `ntfy`         | Text                                           | Thema                                                        |

Alle Messaging-Adapter müssen auf demselben Host laufen wie dieser Adapter, da sie die Datei über ihren Pfad lesen.

Beispiel für eine Türstation mit zwei Tasten für zwei Wohnungen:

| Name        | Beispiel   | Empfänger | Anhang   |
| ----------- | ---------- | --------- | -------- |
| Ich         | telegram.0 | Alex      | Alles    |
| Vater       | telegram.0 | Vater     | Nur Clip |
| Vater (MAX) | max.0      | 123456    | Nur Text |

Trigger `doorbird.0.Doorbell.1.trigger` → _Nachricht_ `Me`; Trigger `doorbird.0.Doorbell.2.trigger` → _Nachricht_ `Father, Father (MAX)`. Ein Name, der zu keinem aktiven Profil passt, wird beim Start gemeldet.

**Aktualisierung von 0.4.x.** Beim ersten Start nach der Aktualisierung werden die Einstellungen des bisherigen Reiters _Benachrichtigungen_ einmalig in Profile umgewandelt: Die Telegram-Instanz wird zum Profil `Telegram`, jedes weitere Ziel zu einem Profil mit seinem Namen (identische Ziele nur einmal, ein Ziel ohne Namen wird nach Instanz und Empfänger benannt), alle mit der bisherigen Beschriftung. Jeder Trigger und Zeitraffer erhält die Profile, an die er zuvor gesendet hat. Ein leeres _Senden an_ wird zur Liste aller dieser Profile. Die Instanz wird danach einmal neu gestartet. Skripte mit `telegram: true` funktionieren weiterhin (siehe _Skripte_).

#### Vorlage

Die Spalte _Vorlage_ nimmt die JSON-Nachricht, die der Adapter an die Instanz des Profils sendet, als `sendTo('<instance>', 'send', <template>)` entgegen. Lassen Sie sie leer für das eingebaute Format der Tabelle oben. Geben Sie eine Vorlage ein, wenn ein Adapter nicht in der Tabelle steht oder wenn Sie das eingebaute Format ersetzen möchten, z. B. um Optionen hinzuzufügen.

| Platzhalter   | Ersetzt durch                                                                       |
| ------------- | ----------------------------------------------------------------------------------- |
| `{file}`      | vollständiger Pfad der Datei                                                        |
| `{fileName}`  | Name der Datei ohne Ordner                                                          |
| `{fileUrl}`   | der Pfad als `file:///…`-URL                                                        |
| `{caption}`   | der _Text_ des Profils, mit ausgefüllter Kamera, Datum und Uhrzeit                  |
| `{camera}`    | Name der Kamera                                                                     |
| `{format}`    | `mp4`, `gif` oder `jpg`                                                             |
| `{duration}`  | Länge des Clips in Sekunden                                                         |
| `{recipient}` | der _Empfänger_ des Profils                                                         |
| `{text}`      | ein fertiger Text, z. B. `Door 09:00: mp4 clip 10 s (door_2026-11-11_09-00-00.mp4)` |

- Platzhalter werden innerhalb der Zeichenketten des JSON ersetzt, daher sind ihre Werte immer Zeichenketten, auch `{duration}`. Schreiben Sie Zahlen und `true`/`false` direkt ins JSON.
- Anführungszeichen in der Beschriftung können die Vorlage nicht zerstören: Sie wird zuerst als JSON geparst, die Werte werden danach eingefügt.
- Bei _Nur Text_ sind `{file}`, `{fileName}`, `{fileUrl}`, `{format}` und `{duration}` leer.
- Eine Vorlage, die kein gültiges JSON ist, wird beim Start im Protokoll gemeldet.

Telegram ohne Benachrichtigungston:

```json
{ "text": "{file}", "caption": "{caption}", "user": "{recipient}", "disable_notification": true }
```

Pushover mit hoher Priorität. Pushover hängt nur Bilder an, daher setzen Sie den _Anhang_ dieses Profils auf _Nur Schnappschuss_:

```json
{ "message": "{text}", "file": "{file}", "priority": 1 }
```

Jeder andere Adapter:

```json
{ "to": "{recipient}", "title": "{camera}", "body": "{caption}", "attachment": "{file}" }
```

### KI-Prüfung

Mit [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) und einem Modell, das Bilder versteht, erhält ein Profil des Reiters _Senden_ eine zusätzliche Nachricht, wenn das Bild eines Ereignisses zeigt, was für seinen Empfänger wichtig ist. Die Dateien des Ereignisses werden wie bisher gesendet, unabhängig davon, was die Prüfung ergibt. Eine fehlgeschlagene Erkennung kostet also nie eine Nachricht.

Wählen Sie die pi-agent-Instanz auf dem Reiter _KI-Prüfung_ und fügen Sie für jedes Kriterium eine Zeile hinzu, in Ihren eigenen Worten und Ihrer Sprache, mit den Profilen, die die zusätzliche Nachricht erhalten, wenn das Bild das Kriterium erfüllt:

| Aktiv | Kriterium            | Profile    |
| ----- | -------------------- | ---------- |
| ✓     | eine Person          | Ich, Vater |
| ✓     | ein Tier im Garten   | Garten     |
| ✓     | ein Auto vor dem Tor | Ich        |

Wenn ein Trigger auslöst, werden Clip und Schnappschuss wie bisher erstellt und gesendet. Gleichzeitig macht der Adapter einen Schnappschuss (aus der Vorabaufnahme, wenn diese läuft) und fragt pi-agent einmal, mit allen Kriterien der Profile dieses Triggers. Ein Profil, dessen Kriterien das Bild erfüllt, erhält über seine eigene Instanz und seinen Empfänger eine weitere Nachricht:

```
🔍 Front door: a person — A man with a parcel at the door.
```

- Die Beschreibung kommt in der Sprache der Systemeinstellungen. Der Datenpunkt `description` der Kamera behält die neueste.
- _Auf die Antwort von pi-agent warten_ (5-120 s, Standard 30). Ohne Treffer, wenn pi-agent nicht rechtzeitig antwortet oder wenn die Prüfung fehlschlägt (pi-agent gestoppt, ein Modell ohne Bildeingabe), wird keine zusätzliche Nachricht gesendet, und im Log steht, warum.
- pi-agent führt pro Kamera eine Unterhaltung (`cam-recorder-<camera>`). Das Bild wird nur mit dieser Frage an sein Modell gesendet; spätere Fragen sehen stattdessen eine Textbeschreibung davon. Eine Prüfung kostet eine Anfrage mit einem Bild, und sie wird auf das tägliche Token-Limit von pi-agent angerechnet.
- Skripte erhalten dieselbe Prüfung für `record` und `snapshot` mit `profiles`. Timelapse-Videos werden nicht geprüft.

**Wie ein Profil die Prüfung nutzt** - Spalte _AI_ des Reiters _Senden_, für ein Profil mit Kriterien:

| AI                                | Was das Profil erhält                                                                                                                              |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| _Sofort, zusätzliche Nachricht_   | die Dateien sofort und bei einem Treffer zusätzlich die oben beschriebene Nachricht (Standard, wie oben beschrieben)                               |
| _Nur bei einem AI-Treffer_        | jede Datei wird gespeichert, aber nur gesendet, wenn pi-agent eines seiner Kriterien erkennt, mit der Beschreibung in der Bildunterschrift         |
| _Auf AI warten, mit Beschreibung_ | eine Nachricht nach der Prüfung, mit der Beschreibung in der Bildunterschrift; ohne rechtzeitige Antwort wird die Datei ohne Beschreibung gesendet |

Die Beschreibung steht unter dem Text des Profils, es sei denn, der Text platziert `{description}` (was pi-agent gesehen hat) und `{matches}` (die erfüllten Kriterien) selbst, z. B. `🔍 {camera} {time}: {description}`. So kann ein Auslöser die Türklingel sofort an alle senden und - über ein zweites Profil für denselben Empfängerkreis, eingestellt auf _Nur bei einem AI-Treffer_ - nur die Ereignisse mit einer Person an jemand anderen. Ein typischer Fall ist ein Bewegungsmelder im Garten, der meist Katzen und Schatten erfasst.

**Datenpunkte für Skripte und Szenen.** Eine Zeile mit _State_ gibt jeder Kamera den Datenpunkt `cam-recorder.0.cameras.<camera>.ai.<criterion>` (z. B. `…cameras.doorbird.ai.a_person`), damit andere Adapter auf das reagieren können, was die Kamera gesehen hat, ohne jede Nachricht:

| Aktiv | Kriterium   | Profile | Zustand | Haltezeit (s) |
| ----- | ----------- | ------- | ------- | ------------- |
| ✓     | eine Person |         | ✓       | 120           |

- Der Datenpunkt wechselt auf `true`, wenn pi-agent das Kriterium im Schnappschuss eines Auslösers erkennt, und nach _Haltezeit_ Sekunden (5-3600, Standard 60) zurück auf `false`, ähnlich wie bei einem Bewegungsmelder; ein weiterer Treffer hält ihn auf `true` und startet die Zeit neu. Beim Start des Adapters haben alle Datenpunkte den Wert `false`.
- Ein Kriterium mit _State_ wird bei jedem Auslöser jeder Kamera geprüft, auch wenn zu dem Auslöser kein Profil gehört. Skripte, die `record` oder `snapshot` abfragen, ändern die Datenpunkte nicht.
- Die ID ergibt sich aus dem Kriterium: Buchstaben, Ziffern und `_`; bleibt nichts übrig (z. B. bei kyrillischem Text), lautet sie `criterion_<row>`. Wird ein Kriterium umbenannt, entsteht ein neuer Datenpunkt; der alte wird beim nächsten Start entfernt.
- Die Antwort kommt einige Sekunden nach dem Auslöser (Schnappschuss plus Modell). Für ein Licht, das in dem Moment an sein muss, in dem jemand näher kommt, ist ein Bewegungsmelder schneller; der Datenpunkt eignet sich für Entscheidungen wie "eine Person, keine Katze".

Beispiel mit dem javascript-Adapter:

```js
on({ id: 'cam-recorder.0.cameras.doorbird.ai.a_person', val: true }, () => {
    setState('hue.0.Entrance.on', true);
});
```

#### Bericht

Einmal am Tag fasst pi-agent zusammen, was seine Prüfungen seit dem letzten Bericht erfasst haben, z. B.:

> 📋 Bericht 15.11.2026
> Haustür: 10:12 der Postbote, 14:40 ein Kurier mit einem Paket, 18:05 zwei Personen klingelten (Besucher).
> Hof: ein Auto in der Einfahrt um 07:30 und 17:45, sonst nur Katzen.

| Einstellung              | Bedeutung                                                                     |
| ------------------------ | ----------------------------------------------------------------------------- |
| Täglichen Bericht senden | Hauptschalter: Prüfungen sammeln und den Bericht senden                       |
| Uhrzeit (HH:MM)          | Wann er gesendet wird, Standard `21:00`                                       |
| Profile des Berichts     | Profile des Reiters _Senden_ (durch Komma getrennt); leer = nur `report.text` |
| Kameras                  | Kameras im Bericht (durch Komma getrennt), leer = alle                        |
| Wünsche für pi-agent     | Optional, z. B. "nur Personen und Fahrzeuge, keine Tiere"                     |

- Jede AI-Prüfung eines Schnappschusses mit Beschreibung fügt eine Zeile hinzu (Uhrzeit, Kamera, Beschreibung, erkannte Kriterien) zu `report.json` im Datenordner der Instanz, der einen Neustart übersteht. Nur Bilder, die pi-agent prüft, zählen, daher braucht ein Kriterium ein Profil oder einen _State_. Für den Bericht wird kein Bild aufbewahrt.
- Zur eingestellten Zeit erhält pi-agent die Zeilen als Text (keine Bilder, Unterhaltung `cam-recorder-report`) und schreibt den Bericht in der Systemsprache. Die Nachricht besteht nur aus diesem Text, nicht aus dem Text, der Vorlage, dem Anhang oder der Datei des Profils. Antwortet pi-agent nicht, wird stattdessen die einfache Liste gesendet; ohne Zeilen wird nichts gesendet.
- Ein gesendeter Bericht startet den nächsten: Die bis dahin angefallenen Zeilen werden entfernt.
- `report.send` sendet ihn sofort, `report.text` behält den letzten, `report.lastTime` meldet, wann er gesendet wurde. Skripte und Agenten können mit `sendTo('cam-recorder.0', 'report', { send: false })` abfragen: Die Antwort `{ text }` ist der bisherige Bericht, es wird nichts gesendet oder entfernt.

### Timelapse

Eine Zeile pro Kamera: alle _Intervall_ Minuten ein Bild, und einmal am Tag um _Video um_ (HH:MM, Standard 23:55) werden die Bilder zu einem MP4-Video (_Bilder pro Sekunde_, Breite im Reiter _Aufnahme_), benannt `<camera>_timelapse_<YYYY-MM-DD>.mp4` nach dem Tag des ersten Bildes. Die Bilder werden nach der Erstellung des Videos gelöscht. Während das Pre-Recording läuft, kommen die Bilder aus dem Puffer, ohne eine zweite Verbindung zur Kamera.

- Die Schaltfläche `cameras.<camera>.timelapse` (oder `sendTo(…, 'timelapse', 'Front Door')`) erstellt das Video sofort.
- War der Adapter zum Zeitpunkt des Videos gestoppt, wird das verpasste Video beim nächsten Start erstellt.
- _Nachricht_ sendet das Video über die genannten Profile des Reiters _Senden_.
- Speicherplatz: ein Bild pro Minute mit 640 px ergibt bis zur Erstellung des Videos etwa 50 MB pro Tag; höchstens 10.000 Bilder warten pro Kamera. Alte Timelapse-Videos werden nach dem maximalen Alter im Reiter _Speicher_ gelöscht.

### NAS (SFTP)

Jeder neue Clip, jeder Schnappschuss und jedes Zeitraffervideo wird auf einen SFTP-Server kopiert (ein NAS wie Synology oder QNAP oder ein beliebiger Linux-Server mit SSH), in `<folder>/<camera>/`. Der Adapter öffnet die SSH-Verbindung selbst - ohne Mount, ohne Shell-Befehl.

1. Legen Sie auf dem NAS einen Benutzer an, der nur in den Zielordner schreiben darf, und aktivieren Sie SFTP.
2. Geben Sie Host, Port, Benutzer, Passwort und Ordner ein und drücken Sie anschließend _Verbindung testen_. Dabei wird eine kleine Testdatei geschrieben und wieder gelöscht, und der Fingerprint des Servers wird angezeigt.
3. Tragen Sie diesen Fingerprint ein: Ab dann wird ein anderer Server abgelehnt, bevor das Passwort gesendet wird. Ohne Fingerprint erzeugt jede Kopie eine Warnung im Log.

So verhält es sich:

- Das Kopieren läuft im Hintergrund, eine Datei nach der anderen; Benachrichtigungen warten nicht darauf.
- Eine Datei erscheint auf dem Server unter ihrem endgültigen Namen erst, wenn sie vollständig ist (Upload als `.part`, Größenprüfung, Umbenennen).
- Eine fehlgeschlagene Kopie wird im Log protokolliert und in `info.remoteError` angezeigt; sie wird nicht erneut versucht, die nächste Datei wird kopiert. `info.lastRemoteCopy` enthält den Zeitpunkt der letzten erfolgreichen Kopie.
- _Tage auf dem Server behalten_ löscht ältere Dateien dieses Adapters auf dem Server (0 = alles behalten); andere Dateien in den Ordnern werden nie angerührt.
- _Monatsordner auf dem Server_ sortiert die Dateien in `<folder>/<camera>/<yyyy-mm>/`, benannt nach dem Datum im Dateinamen. Die Option ist dafür gedacht, alles zu behalten: _Tage auf dem Server behalten_ ist dann aus, und auf dem Server wird nichts gelöscht.
- Das Passwort wird verschlüsselt gespeichert. Die Dateien selbst werden auf dem Server nicht verschlüsselt, nur die Übertragung.

### Speicher

Dateien werden in `iobroker-data/cam-recorder.<instance>/media/` (oder den von Ihnen eingegebenen Ordner) geschrieben, mit dem Namen `<camera>_<YYYY-MM-DD_HH-MM-SS>.<mp4|gif|jpg>`. Alte Dateien werden pro Kamera und Art gelöscht: Die neuesten _n_ Dateien bleiben erhalten (Standard 20), und nichts, was älter ist als das maximale Alter (Standard 7 Tage). Andere Dateien im Ordner werden nie angerührt.

_In Monatsordner sortieren_ legt jede Datei in `<folder>/<camera>/<yyyy-mm>/` ab (lokale Zeit), Zeitraffervideos ebenso. Wer in Monatsordner sortiert, behält die Dateien: Die Anzahl der Dateien und das maximale Alter sind dann aus (ausgegraut), und alte Ordner werden von Hand oder durch einen eigenen Job gelöscht. Dateien, die vorher geschrieben wurden, bleiben, wo sie sind.

Die neueste Datei jeder Kamera und Art wird außerdem in den ioBroker-Dateispeicher kopiert (`cam-recorder.0.storage/<camera>.mp4`, `.gif`, `.jpg`), wo sie im Admin-Tab _Dateien_ oder über eine `web`-Instanz geöffnet werden kann.

### Erweitert

- **Pfad zu ffmpeg**: Ist das Feld leer, wird die mitgelieferte Binärdatei verwendet. Geben Sie einen Pfad ein, um stattdessen ein ffmpeg des Systems zu nutzen.
- **ffmpeg-Prozesse gleichzeitig** (Standard 2): weitere Anfragen warten. Setzen Sie den Wert auf 1 bei schwachen Systemen oder bei Kameras, die nur einen Stream gleichzeitig erlauben.
- **Kamera-Timeout**: Sekunden, bis eine nicht erreichbare Kamera als fehlgeschlagen gilt.

## Gerätemanager

Ab Admin 7 oder neuer zeigt der Gerätemanager eine Karte pro konfigurierter Kamera, im Tab _Geräte_ der Instanzeinstellungen und unter _Geräte_ im Menü des Admins:

- **Status:** online oder offline. Der Adapter öffnet beim Start und danach jede Minute eine TCP-Verbindung zu Host und Port der Kamera-URL (ohne Anmeldung, ohne ffmpeg), oder folgt dem Online-Zustand oder der UniFi-Protect-Konsole (siehe _Online oder offline_), und schreibt das Ergebnis in `cameras.<camera>.reachable`. Der letzte Fehler erscheint als Warnung auf der Karte.
- **Gerade aktiv:** ein roter Punkt mit _Aufnahme_ oder _Schnappschuss wird erstellt_, solange ffmpeg für diese Kamera arbeitet.
- **Letzter Clip** und **letzter Schnappschuss** mit Datum und Uhrzeit sowie den Sekunden der Voraufnahme, falls diese aktiviert ist.
- **Bild:** der letzte Schnappschuss, wenn _Neueste Datei in den ioBroker-Dateispeicher kopieren_ aktiv ist (Tab _Speicher_).
- **Video aufnehmen** und **Schnappschuss:** dasselbe wie die Schaltflächen `cameras.<camera>.record` und `.snapshot` - ein Clip mit der Länge und dem Format des Tabs _Aufnahme_ oder ein Bild, ohne Benachrichtigungen. Der Dialog zeigt den Dateinamen oder den Fehler, danach wird die Karte aktualisiert. Solange die Kamera offline ist, sind beide Schaltflächen ausgegraut. Der Admin aktualisiert die Schaltflächen nicht von selbst: Eine Karte, die vorher geöffnet wurde, zeigt sie daher an, bis die Seite neu geladen wird, und ein Klick beantwortet dann nur mit dem Hinweis, dass die Kamera offline ist.

Die Kameras, Trigger und alle anderen Einstellungen bleiben in den Einstellungen der Instanz; der Gerätemanager zeigt sie nur an und startet Aufnahmen.

## Zeitplan

Neben Triggern kann eine Kamera selbstständig Bilder oder Clips aufnehmen: alle paar Minuten oder zu festen Zeiten. Der Zeitplan liegt in den Datenpunkten `cam-recorder.0.cameras.<camera>.schedule.*` und nicht in den Instanzeinstellungen, sodass er sich ohne Neustart ändern lässt. Skripte, Blockly, Szenen und KI-Agenten (ioBroker.pi-agent liest ihre Beschreibung über `help`) können ihn genauso setzen wie die Karte. Die Datenpunkte werden in Backups gesichert.

Im Tab _Geräte_ hat jede Kamerakarte zwei Schaltflächen:

- **Intervall**: alle _N_ Minuten, gezählt ab Mitternacht (30 = um :00 und :30), optional nur zwischen zwei Uhrzeiten (22:00 bis 06:00 funktioniert über Mitternacht hinweg).
- **Zeitplan**: feste Zeiten als Cron-Muster mit dem Cron-Dialog des Admins, z. B. `0 7,19 * * *` für 7:00 und 19:00 oder `*/15 * * * 1-5` für alle 15 Minuten an Wochentagen.

Beide Formulare teilen sich _Aktiv_, die Aktion (Schnappschuss, Clip oder beides), die Profile, an die gesendet wird, und zwei Bedingungen. Jeder Lauf funktioniert wie ein Trigger: Die Dateien werden gespeichert und gesendet, und für Profile mit Kriterien läuft die KI-Prüfung. Die Karte zeigt den nächsten Lauf.

- **Nur bei einer KI-Übereinstimmung senden** (benötigt pi-agent auf dem Tab _AI check_): Die Dateien werden immer gespeichert, aber nur an die Profile gesendet, deren Kriterium pi-agent im Snapshot erkennt, zusammen mit der Übereinstimmungsnachricht. Ein Snapshot des Hofs alle 5 Minuten nachts kommt so nur dann an, wenn „eine Person“ zu sehen ist, und nicht 96-mal leer. Anders als bei einem Trigger, bei dem eine fehlgeschlagene Erkennung niemals die Klingelnachricht verhindern darf, sendet ein Zeitplan ohne diesen Schalter bei jedem Lauf.
- **Nur wenn**: ein Datenpunkt und eine Bedingung, wie in der Trigger-Tabelle, z. B. `0_userdata.0.away` `=` `true`. Ein Lauf, dessen Bedingung nicht zutrifft, wird leise übersprungen (Debug-Log).

| Zustand       | Beispiel            | Bedeutung                                                      |
| ------------- | ------------------- | -------------------------------------------------------------- |
| `enabled`     | `true`              | Hauptschalter                                                  |
| `interval`    | `30`                | alle N Minuten, 0 = aus                                        |
| `from`        | `22:00`             | das Intervall nur von … (beide leer = ganzen Tag)              |
| `to`          | `06:00`             | … bis                                                          |
| `cron`        | `0 7,19 * * *`      | feste Uhrzeiten, leer = aus                                    |
| `action`      | `snapshot`          | `snapshot`, `record` oder `both`                               |
| `profiles`    | `Alex, Telegram`    | Profile senden, leer = nur gespeichert                         |
| `aiOnly`      | `true`              | nur an Profile mit einer KI-Übereinstimmung senden             |
| `onlyIfState` | `0_userdata.0.away` | nur ausführen, solange dieser Datenpunkt die Bedingung erfüllt |
| `onlyIfOp`    | `eq`                | `eq`, `ne`, `gt`, `lt`                                         |
| `onlyIfValue` | `true`              | Wert der Bedingung                                             |
| `next`        | (nur lesen)         | Zeitpunkt des nächsten Laufs, 0 = keiner                       |

Ein falscher Wert (ein Cron-Muster mit Tippfehler, eine Uhrzeit wie `25:00`) wird im Log und auf der Karte gemeldet, und dieser Teil wird nicht ausgeführt.

## Staaten

Pro Kamera unter `cam-recorder.0.cameras.<camera>`:

| Zustand              | Bedeutung                                            |
| -------------------- | ---------------------------------------------------- |
| `record`             | Button: Clip mit den Standardeinstellungen aufnehmen |
| `snapshot`           | Button: Snapshot aufnehmen                           |
| `lastVideo`          | Pfad des neuesten Clips                              |
| `lastVideoTime`      | Zeitpunkt des neuesten Clips                         |
| `lastSnapshot`       | Pfad des neuesten Snapshots                          |
| `lastSnapshotTime`   | Zeitpunkt des neuesten Snapshots                     |
| `status`             | `idle`, `recording`, `snapshot` oder `error`         |
| `lastError`          | Text des letzten Fehlers, nach einem Erfolg leer     |
| `description`        | Was die KI-Prüfung im neuesten Snapshot gesehen hat  |
| `reachable`          | Online (siehe _Online or offline_)                   |
| `unreachable`        | Umkehrung von `reachable` (Typerkennung)             |
| `prebuffer`          | `off`, `starting`, `running` oder `restarting`       |
| `timelapse`          | Button: Timelapse-Video jetzt erstellen              |
| `lastTimelapse`      | Pfad des neuesten Timelapse-Videos                   |
| `lastTimelapseTime`  | Zeitpunkt des neuesten Timelapse-Videos              |
| `timelapseFrames`    | Bilder, die auf das nächste Timelapse-Video warten   |
| `timelapseNextVideo` | Zeitpunkt des nächsten Timelapse-Videos              |

Unter `cam-recorder.0.report` (siehe _Report_): `send` (Button), `text` (der letzte Bericht), `lastTime`.

`info.connection` ist wahr, wenn ffmpeg gefunden wurde und funktioniert, `info.ffmpegVersion` zeigt seine Version. `info.lastRemoteCopy` und `info.remoteError` melden die Kopie auf den SFTP-Server.

## Skripte

Die Antwort kommt, sobald die Datei vollständig ist, es ist also keine feste Wartezeit nötig:

```js
on({ id: 'doorbird.0.Doorbell.1.trigger', change: 'any' }, () => {
    sendTo('cam-recorder.0', 'record', { camera: 'Front Door', duration: 5, format: 'mp4' }, result => {
        if (result.error) {
            log(result.error, 'warn');
            return;
        }
        sendTo('telegram.0', 'send', { text: result.file, user: 'User1', caption: 'Doorbell' });
    });
});
```

| Befehl         | Nachricht                                                                       | Antwort                                                                                                    |
| -------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `record`       | `{ camera, duration?, pre?, format?: 'mp4' \| 'gif', width?, fps?, profiles? }` | `{ file, size, format, duration, pre, extended, fromBuffer, realDuration, camera, time }` oder `{ error }` |
| `snapshot`     | `{ camera, width?, live?, profiles? }` oder nur der Kameraname                  | wie oben, `format: 'jpg'`                                                                                  |
| `timelapse`    | `{ camera }` oder nur der Kameraname                                            | das Video wie oben, oder `{ error }`, wenn weniger als zwei Bilder warten                                  |
| `report`       | `{ send?: boolean }`, `send: false` erstellt nur den Text                       | `{ text }` (leer ohne geprüfte Ereignisse) oder `{ error }`, wenn der Bericht ausgeschaltet ist            |
| `listCameras`  | –                                                                               | `[{ value, label }]`                                                                                       |
| `listProfiles` | –                                                                               | `[{ value, label }]`                                                                                       |
| `help`         | –                                                                               | `{ help }`: die Befehle, Zustände und Regeln als Text für einen KI-Agenten                                 |

`profiles: 'Me, Father'` (oder eine Liste) sendet das Ergebnis über diese Profile des Tabs _Send_. Das Verhalten der Version 0.4.x funktioniert weiterhin: `telegram: true` sendet über jedes aktive Profil, `recipients: 'Father'` nur über diese. Hat ein Profil der Nachricht ein Kriterium des Tabs _AI check_, wird der Snapshot zusätzlich geprüft (siehe _AI check_), und die Antwort enthält `description`. `pre` begrenzt die Sekunden vor dem Ereignis (höchstens der für die Kamera eingestellte Wert, `0` = keine Voraufnahme für diesen Clip). `duration` ist immer die Zeit nach dem Ereignis, und das `duration` der Antwort ist der gesamte Clip.

### Gemeinsame Kamerabefehle

Der Adapter beantwortet außerdem die Kamerabefehle des [gemeinsamen Befehlskatalogs](https://github.com/ioBroker/ioBroker.assistant/blob/main/HELP.md) der ioBroker-Adapter, sodass ioBroker.assistant, KI-Agenten und Skripte jeden Kameraadapter gleich behandeln können. Diese Befehle haben vollständige Namen, werden niemals über die Profile gesendet und sind in der Antwort von `help` mit `standard` gekennzeichnet. Die oben genannten Befehle bleiben unverändert.

| Befehl              | Nachricht                                | Antwort                                                                        |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------------------ |
| `camera.getCameras` | –                                        | `{ cameras: [{ id, name, room?, online? }] }`                                  |
| `camera.snapshot`   | `{ camera, width?, height?, fileName? }` | `{ data, contentType, time }`, `data` = das JPG als Base64                     |
| `camera.record`     | `{ camera, seconds?, preSeconds? }`      | `{ file, contentType, seconds, time, camera }`, sobald der MP4-Clip fertig ist |
| `camera.getClip`    | `{ camera? }`                            | der neueste Clip (der Kamera oder aller Kameras), wie bei `camera.record`      |

- `camera` ist die ID oder der Name; Groß- und Kleinschreibung spielen keine Rolle. Ein exakter Name hat Vorrang vor einem Teil eines Namens.
- Bei `fileName` wird der Schnappschuss als `cam-recorder.0.storage/<fileName>` gespeichert und die Antwort lautet `{ file, contentType }`. Ein Messenger sendet ihn als `iobfile://cam-recorder.0.storage/<fileName>`. `height` wird ignoriert, das Bild behält seine Proportionen.
- Videos werden niemals als Daten gesendet: Der Clip wird in `cam-recorder.0.storage/<camera>.mp4` abgelegt, und `file` benennt ihn. Ein Clip von mehr als etwa 10 s wird sofort mit `{ ok: true, pending: true }` beantwortet; rufen Sie ihn mit `camera.getClip` ab, wenn er fertig ist.
- Fehler: `{ error, reason }` mit `NOT_FOUND` oder `AMBIGUOUS` (und `candidates`, die Kameranamen), `NOT_CONNECTED` (die Kamera ist offline), `BAD_REQUEST`, `NOT_SUPPORTED` oder `TOO_LARGE` (ein Clip größer als 25 MB).

```js
sendTo('cam-recorder.0', 'camera.snapshot', { camera: 'front door', fileName: 'door.jpg' }, result => {
    if (!result.error) {
        sendTo('telegram.0', 'send', { text: `iobfile://${result.file}` });
    }
});
```

## Sicherheitshinweise

- Kamerapasswörter werden verschlüsselt im Instanzobjekt gespeichert, und die Kameraliste ist für andere Adapter nicht lesbar (`protectedNative`).
- ffmpeg wird ohne Shell gestartet. Logins werden aus jeder Log-Zeile, jedem Datenpunkt und jeder Antwort entfernt.
- Während ffmpeg läuft, ist seine Befehlszeile (mit dem Kamera-Login) für andere Benutzer **desselben Rechners** in der Prozessliste sichtbar (`ps`). ffmpeg kann einen RTSP-Login nicht von anderswo beziehen. Auf einem dedizierten ioBroker-Host oder in einem Container ist das meist akzeptabel. Richten Sie für die Kamera einen Benutzer ein, der den Stream nur ansehen darf.
- Aufgenommene Dateien sind nicht verschlüsselt. Dateien, die in den ioBroker-Dateispeicher kopiert werden, können von jedem Admin-Benutzer geöffnet werden und je nach dessen Einstellungen über eine `web`-Instanz.
- Das Passwort der UniFi-Protect-Konsole wird verschlüsselt gespeichert (`encryptedNative`). Die Konsole hat ein eigenes Zertifikat, das niemand signiert hat, daher wird es nicht geprüft. Verwenden Sie einen Benutzer mit der Rolle _View Only_.
- Das SFTP-Passwort wird verschlüsselt gespeichert (`encryptedNative`). Ein Verbindungstest mit leerem Passwortfeld verwendet das gespeicherte Passwort nur für den gespeicherten Server, sodass kein Skript es an einen anderen Host senden kann.

## ffmpeg-Lizenz

Der Adapter steht unter der MIT-Lizenz. Die mitgelieferte ffmpeg-Binärdatei stammt von [ffmpeg-static](https://github.com/eugeneware/ffmpeg-static) und steht unter der GPL (sie enthält libx264). Sie wird als eigenständiges Programm gestartet und nicht in den Adapter eingebunden.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.9.1 (2026-12-10)

- (sadam6752-tech) New state `cameras.<camera>.unreachable` with the role `indicator.maintenance.unreach`
  (the inverse of `reachable`, whose role is deprecated) for the type detector of vis and iot

### 0.9.0 (2026-12-08)

- (sadam6752-tech) Shared camera commands of the ioBroker command catalog: `camera.getCameras`, `camera.snapshot`
  (picture as base64 or as a file of the adapter), `camera.record` and `camera.getClip` (videos as a file of the
  adapter), marked with `standard` in `help`; the old commands are unchanged
- (sadam6752-tech) Development: @iobroker/testing 6.3.4 for the tests with js-controller 8

### 0.8.6 (2026-11-23)

- (sadam6752-tech) Pre-recording: while the buffer restarts, a clip still takes the seconds before the event from the
  segments already on disk instead of starting at the event; a gif and an mp4 of the same event no longer share the
  hold of their segments and both grow on a further ring

### 0.8.5 (2026-11-19)

- (sadam6752-tech) The message `help` is declared (`supportedMessages.help`) and lists every command with `write`, so
  AI agents know which commands only read

### 0.8.4 (2026-11-16)

- (sadam6752-tech) Cameras: column _Online state_ and a login for UniFi Protect, so a camera behind an NVR shows
  offline when it is off (the TCP check only reached the NVR)
- (sadam6752-tech) Devices: _Record video_ and _Snapshot_ are greyed out on the card of an offline camera

Older changes are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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