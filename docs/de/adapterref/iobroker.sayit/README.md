---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sayit/README.md
title: ioBroker Sayit-Adapter
hash: YXvMlzUB2XCK4a3BVLICl5FRDJDJO3+MTphl81OqyF8=
---
![Logo](../../../en/adapterref/iobroker.sayit/admin/sayit.png)

![Anzahl der Installationen](https://iobroker.live/badges/sayit-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.sayit.svg)
![Testen und Release](https://github.com/ioBroker/iobroker.sayit/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/sayit/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sayit.svg)

# ioBroker Sayit-Adapter

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Der SayIt-Adapter kann Text in Sprache umwandeln und auf bestimmten Geräten wiedergeben.

## Konfiguration

### Ausgänge

Eine Instanz kann einen Text gleichzeitig auf mehreren Ausgängen abspielen, z. B. auf einem Fully-Kiosk-Tablet, in den Browsern und auf Bluetooth-Lautsprechern.
Die Ausgänge werden im Reiter `Outputs` konfiguriert: Jeder Ausgang hat einen eigenen Typ, ein eigenes Gerät, eine eigene Lautstärke und einen eigenen Ankündigungston.
Die Stimme (Engine), der Cache und der Webserver sind für alle Ausgänge gleich.

- **Aktiv**: Ein Ausgang, der ausgeschaltet ist, spielt nichts ab.
- **Spielt die Texte für alle ab**: Die Texte von `tts.text`, `say`, `speak` und `playSound` werden gleichzeitig auf allen Ausgängen mit dieser Option abgespielt. Ohne diese Option spielt der Ausgang nur seine eigenen Texte ab (z. B. ein Telefonanruf mit Asterisk, der nicht bei jedem Text klingeln soll).
- **Lautstärke**: Die Lautstärke des Ausgangs in %. Ist das Feld leer, wird die Lautstärke des Textes (z. B. `de;80;Hallo`) oder des Datenpunkts `tts.volume` verwendet. Eine Lautstärke, die beim Text oder bei der Nachricht angegeben ist, hat Vorrang vor der Lautstärke des Ausgangs.
- **Name**: Jeder aktive Ausgang erhält den Datenpunkt `sayit.N.outputs.<name>.text`, über den ein Text nur auf diesem Ausgang abgespielt wird (mit denselben Präfixen wie `tts.text`). Der Name darf Leerzeichen und Umlaute enthalten; Leerzeichen und Punkte werden in der ID zu `_`. Ändert sich der Name, erhält der Datenpunkt den neuen Namen und der alte wird gelöscht.

Der nächste Text startet, wenn der langsamste Ausgang mit dem aktuellen Text fertig ist. Ein Ausgang, der fehlschlägt (z. B. ein Tablet, das ausgeschaltet ist), hält die anderen nicht an; der Fehler wird protokolliert.

Der einzelne Ausgang der Versionen bis 5.9.0 wird beim ersten Start zum ersten Ausgang (die Instanz startet dabei einmal neu).
Die alten Einstellungen bleiben in der Konfiguration erhalten, sodass eine ältere Version auch nach einem Downgrade noch funktioniert, allerdings mit den Einstellungen zum Zeitpunkt des Updates.

Folgende Ausgangstypen werden unterstützt:

- _Browser_ – der Browser spielt den Text innerhalb des geöffneten Bereichs ab. `iobroker.vis` Seite. Sie wird von nahezu allen Desktop-Browsern und einigen mobilen Browsern unterstützt. Wenn „Vis-Instanzen“ auf _Aura-Dashboards_ eingestellt ist, wird der Text stattdessen in den geöffneten [Aura-](https://github.com/hdering/ioBroker.aura) Dashboards angezeigt. „Browserinstanz“ akzeptiert dann eine durch Kommas getrennte Liste von Aura-Client-IDs. `FFFFFFFF` für jedes Dashboard.

- _[Home24-MediaPlayer](http://www.home-24.net/index.php?app=media)_ – Der Text wird an das Android-Gerät mit installiertem Home24-MediaPlayer gesendet und dort wiedergegeben. Hierfür wird die in Android integrierte Text-to-Speech-Funktion verwendet. Der Port kann nicht geändert werden und muss auf 50000 eingestellt sein.

- _Home24 – MediaPlayer und [FTP-Server](https://play.google.com/store/apps/details?id=lutey.FTPServer)_ : Der Text wird an das Android-Gerät mit installiertem Home24 MediaPlayer gesendet und dort wiedergegeben. Hierfür wird die Google-Text-to-Speech-Engine verwendet. Die generierte MP3-Datei wird per FTP auf das Android-Gerät kopiert und mit Home24 MediaPlayer abgespielt. Beide Apps müssen dasselbe Benutzerverzeichnis verwenden (z. B. das Stammverzeichnis der SD-Karte).

- _System_ – Der Text wird vom Betriebssystem abgespielt, auf dem der ioBroker-Adapter ausgeführt wird. Folgende Betriebssysteme werden unterstützt: Windows, Linux, Mac OS X.

- _Windows-Engine_ – Der Text wird von Windows wiedergegeben, auf dem der sayIt-Adapter ausgeführt wird. Hierfür wird die Windows-Text-to-Speech-Engine verwendet, die vom Benutzer vorkonfiguriert werden muss. Eine Anleitung zur Einrichtung finden Sie [hier](http://windows.microsoft.com/en-us/windows/setting-speech-options#1TC=windows-7) .

- _Sonos_ – Wiedergabe von Text auf dem Sonos-Gerät. Stellen Sie sicher, dass der Webadapter aktiviert ist. Er ist erforderlich, damit Sonos die generierten MP3-Dateien lesen kann.

- _HEOS_ – Textwiedergabe auf HEOS-Geräten. Stellen Sie sicher, dass der Webadapter aktiviert ist. Er ist erforderlich, damit HEOS die generierten MP3-Dateien abspielen kann.

- _Squeezebox_ – Wiedergabe von Text auf einem Player des Logitech Media Servers (Lyrion) mit dem [Squeezebox-RPC](https://github.com/oweitman/ioBroker.squeezeboxrpc) -Adapter (Version 2.0.0 oder neuer). Der Text wird in den Zustand geschrieben. `Announce` Der Player wird daher angehalten und anschließend fortgesetzt. Die Lautstärke der Ansage wird im SqueezeboxRPC-Adapter konfiguriert. Stellen Sie sicher, dass der Web-Adapter aktiviert ist, damit der Medienserver die generierten MP3-Dateien lesen kann.

- _WiiM / LinkPlay_ – Textwiedergabe auf einer WiiM, einem Arylic oder einem anderen LinkPlay-basierten Streamer mit dem [WiiM-](https://github.com/KaiIOB/ioBroker.wiim) Adapter. Auf Arylic-Geräten mit Firmware 4.6.415145 oder neuer und anderen LinkPlay-Geräten wird der Link zur Datei im Status gespeichert. `playPromptUrl` Der Streamer unterstützt diese Funktion nicht. Die Datei wird als Benachrichtigung abgespielt: Die aktuelle Wiedergabe wird unterbrochen und anschließend fortgesetzt. `playPromptUrl` Der Link wird also in den Zustand geschrieben. `play_URL` Die aktuelle Wiedergabe wird nach der Ansage angehalten und nicht fortgesetzt. Die Ansage wird mit der aktuellen Lautstärke des Streamers wiedergegeben. Stellen Sie sicher, dass der Webadapter aktiviert ist, damit der Streamer die generierten MP3-Dateien lesen kann.

- _Assistentensatelliten_ – Text wird über die Sprachsatelliten des [Assistentenadapters](https://github.com/ioBroker/ioBroker.assistant) wiedergegeben. Wählen Sie die Instanz aus (z. B. `assistant.0`) den Text auf allen Satelliten (Zustand) abzuspielen `tts.text`) oder ein Satellit (Staat `satellites.<id>.tts` Der Text wird mit der in sayit ausgewählten Stimme vorgelesen. Der Assistant-Adapter spielt lediglich die generierte MP3-Datei ab und benötigt daher [ffmpeg](https://ffmpeg.org/) auf dem Hostsystem. Stellen Sie sicher, dass der Web-Adapter aktiviert ist, damit der Assistant-Adapter die generierten MP3-Dateien lesen kann.

- _Bluetooth-Lautsprecher (bluetooth-player)_ - spielt Text auf den Bluetooth-Lautsprechern des Adapters [bluetooth-player](https://github.com/ioBroker/ioBroker.bluetooth-player) ab. Wählen Sie die Instanz (z. B. `bluetooth-player.0`) aus, um den Text auf allen Lautsprechern oder auf einem einzelnen Lautsprecher abzuspielen. sayit sendet die Nachricht `announce` und wartet auf deren Antwort, die angibt, ob der Text gehört wurde (z. B. der Fehler "Bluetooth not connected" eines Lautsprechers, der ausgeschaltet ist). Ältere Versionen von bluetooth-player erhalten stattdessen den Datenpunkt `control.announce` oder `speakers.<id>.announce`. Der Adapter liest die erzeugte Datei aus dem Dateispeicher von ioBroker, daher ist kein Webserver erforderlich (auch dann nicht, wenn bluetooth-player auf einem anderen Host läuft). Der Text wird über die laufende Wiedergabe (Radio, Music Assistant, AirPlay) abgespielt, die danach weiterläuft. Die Lautstärke von sayit (`tts.volume`) ist die Lautstärke der Ankündigung.

- _Alexa_ – Text auf einem Echo-Gerät (oder einer Gruppe) mit dem [Alexa2-](https://github.com/Apollon77/ioBroker.alexa2) Adapter vorlesen. Alexa spricht den Text mit ihrer **eigenen Stimme** , daher werden die Stimme (Engine) von sayit, der Cache und der Ansageton nicht verwendet und Audiodateien (MP3, WAV) können nicht abgespielt werden. Der Text wird im Zustand gespeichert. `Commands.speak` oder `Commands.announcement` (Mit dem Alexa-Signalton, nur wenn Benachrichtigungen für das Gerät aktiviert und „Nicht stören“ deaktiviert sind). Längere Texte werden in Blöcke von 250 Zeichen unterteilt, die Lautstärke wird vor dem Text eingestellt und anschließend vom Alexa2-Adapter wiederhergestellt. Da Alexa über die Cloud spricht, kann sayit die Textdauer nur schätzen, bevor der nächste Text gesendet wird.

- _Fully Kiosk Browser_ – Textwiedergabe auf einem Android-Tablet mit [Fully Kiosk Browser](https://www.fully-kiosk.com) und dem [Fullybrowser-](https://github.com/arteck/ioBroker.fullybrowser) Adapter (Version 3.0.5 oder neuer). Der REST-Befehl `playSound` wird über den Staat gesendet `Commands.setRAW` des Geräts und die Lautstärke wird über `Commands.setAudioVolume` Stellen Sie sicher, dass der Webadapter aktiviert ist, damit das Tablet die generierten MP3-Dateien lesen kann.

- _Bose SoundTouch_ – Wiedergabe von Text auf einem Bose SoundTouch-Lautsprecher des [Bose SoundTouch-](https://github.com/iobroker-community-adapters/ioBroker.bosesoundtouch) Adapters (eine Instanz pro Lautsprecher). Sayit sendet den Link zur Datei direkt an die Benachrichtigungsschnittstelle. `/speaker` Der Lautsprecher sendet eine Ansage über Port 8090, sodass die aktuelle Wiedergabe pausiert und anschließend fortgesetzt wird. Diese Funktion wird nur von einigen Modellen unterstützt (z. B. SoundTouch 10, 20 und 30 Series III), andere Modelle weisen die Ansage zurück (siehe Protokoll). Der Lautsprecher prüft den App-Schlüssel in der Bose Cloud, die am 6. Mai 2026 abgeschaltet wurde. Ohne einen Ersatz für die Bose Cloud (z. B. den Dienst des [Bose SoundTouch Toolkits](https://gesellix.github.io/Bose-SoundTouch/) , der jeden gültigen Schlüssel akzeptiert) kann der Lautsprecher die Ansage ablehnen. Stellen Sie sicher, dass der Web-Adapter aktiviert ist, damit der Lautsprecher die generierten MP3-Dateien lesen kann.

- _Kodi_ – Textwiedergabe auf Kodi mit dem [Kodi-](https://github.com/iobroker-community-adapters/ioBroker.kodi) Adapter (eine Instanz pro Kodi). Der Link zur Datei wird im Status gespeichert. `open` Der Kodi-Adapter löscht die Musik-Playlist von Kodi und wechselt in den Vollbildmodus. Die aktuelle Wiedergabe wird daher gestoppt und nach dem Text **nicht fortgesetzt** . Die Datei wird mit der tatsächlichen Lautstärke von Kodi wiedergegeben. Stellen Sie sicher, dass der Web-Adapter aktiviert ist, damit Kodi die generierten MP3-Dateien lesen kann.

- _Asterisk (Telefonanruf)_ – Rufen Sie eine Telefonnummer mit dem [Asterisk-](https://github.com/schmupu/ioBroker.asterisk) Adapter an und spielen Sie den Text während des Anrufs ab. sayit sendet den Pfad der generierten MP3-Datei mit dem Befehl `dial` Sayit wird an den Asterisk-Adapter weitergeleitet, der das Signal in GSM umwandelt und an den Asterisk-Server sendet. Sayit und der Asterisk-Adapter **müssen daher auf demselben Host laufen** . Jeder Text wird als separater Anruf verarbeitet, daher wird kein Ansageton abgespielt. Telefonnummer, Anrufer-ID und die Anzahl der Wiederholungen werden in der Konfiguration festgelegt; Telefonnummer und Anrufer-ID können auch direkt angegeben werden. `say` Nachricht (`asteriskTelnr`, `asteriskCallerId`).

- _Chromecast_ – Text auf einem Chromecast-Gerät abspielen.

- _Google Home_ – Text wird auf einem Google Home-Gerät oder einem anderen Cast-Gerät, das direkt von Google gesteuert wird, wiedergegeben. Die aktuelle Wiedergabe (z. B. Musik von Spotify) wird angehalten und nach dem Text **nicht fortgesetzt** . Verwenden Sie den Ausgabetyp _Chromecast_ mit dem Chromecast-Adapter, wenn die Wiedergabe fortgesetzt werden soll.

- _MPD_ – Wiedergabe von Text über den Musikplayer-Daemon. Verwenden Sie für den Webadapter ausschließlich **http** , nicht https.

Um die Text-zu-Sprache-Funktion auf einem Raspberry Pi oder Linux-System zu aktivieren, führen Sie einmalig folgenden Befehl aus: `sudo apt-get -y install mpg321` mpg321 installieren.

Die MP3-/WAV-Dateien können abgespielt werden, indem ihr Name in das Objekt eingegeben wird. (z. B. `/vis.0/main/img/door-bell.mp3`)

Die Datei muss zuerst geladen werden.

### TTS-Motoren

Online:

- Google: Englisch, Deutsch, Russisch, Italienisch, Spanisch, Französisch;
- Yandex: Russisch. Um Yandex Voices zu nutzen, müssen Sie hier einen API-Schlüssel anfordern: <https://tech.yandex.ru/speechkit/cloud/doc/dg/concepts/About-docpage/> . \[Dieser Dienst wird am 1. Januar 2019 eingestellt und durch Yandex.Cloud ersetzt.] Um Yandex.Cloud zu nutzen, registrieren Sie sich hier: \[ <https://cloud.yandex.ru/> ], installieren Sie die SpeechKIT-API in der Cloud und rufen Sie das Authentifizierungstoken und die Ordner-ID gemäß der API-Anleitung ab.
- FreeTTS: Über 400 Stimmen in mehr als 75 Sprachen, bereitgestellt von <https://freetts.org> . Die Sprache wird nicht von der Engine, sondern von der jeweiligen Stimme ausgewählt. `de-DE-KatjaNeural` Ein API-Schlüssel von der [Preisseite](https://freetts.org/pricing) ist erforderlich. Die kostenlose Version des Dienstes fügt jedem Text den gesprochenen Hinweis „Generiert mit freeTTS.org“ hinzu und kann daher nicht für Ansagen verwendet werden.
- OpenRouter: Die Text-to-Speech-Modelle vieler Anbieter (z. B. ElevenLabs, Google Gemini, Mistral, Microsoft, Deepgram)
  mit einem API-Schlüssel von [openrouter.ai](https://openrouter.ai/settings/keys). Die Sprachausgabe kostet Guthaben des OpenRouter-Kontos.
  Der Schlüssel kommt, wie bei admin und javascript, aus:

  - den systemweiten KI-Einstellungen (admin: Systemeinstellungen → KI, admin 8.3.6 oder neuer), sofern deren Anbieter OpenRouter ist (Standard),
  - einem Eintrag aus dem zentralen Credential-Speicher (admin: Einstellungen → Credentials, admin 7.9 oder neuer), z. B. `system.credentials.openrouter`,
  - oder den Einstellungen von sayit (manuell).

  Die Modelle und ihre Stimmen werden im Konfigurationsdialog von OpenRouter eingelesen. Manche Modelle (z. B. Gemini, Fish Audio) nehmen Anweisungen für die Tonlage entgegen, etwa "ruhig und freundlich", manche können die Geschwindigkeit ändern.
- Cloud: Um Cloud Voices nutzen zu können, müssen Sie es konfigurieren und ausführen lassen. `cloud` Adapter oder App-Schlüssel direkt in den Einstellungen eingeben
- Amazon Web Services Polly:
  Um die AWS-Polly-Stimmen zu nutzen, müssen Sie hier einen Access Key und einen Secret Key erstellen [hier](https://console.aws.amazon.com/iam/home). Die Amazon-Dokumentation finden Sie [hier](http://docs.aws.amazon.com/general/latest/gr/managing-aws-access-keys.html).
  Die Schlüssel und die Region können in den Einstellungen von sayit eingetragen oder aus einem Eintrag des zentralen Credential-Speichers übernommen werden (admin: Einstellungen → Credentials, Vorlage "AWS", admin 7.9.13 oder neuer), z. B. `system.credentials.aws`.

Offline:

- PicoTTS (nur Linux): Englisch, Deutsch, Italienisch, Spanisch, Französisch; Für PicoTTS müssen die folgenden Pakete installiert werden: `libttspico-utils` und lahm. Installationsbefehl: `sudo apt-get install libttspico-utils lame`

- Coqui TTS: Englisch, Deutsch, Spanisch, Französisch, Niederländisch, Japanisch, Chinesisch; Anweisungen zur Verwendung finden Sie in der [offiziellen Dokumentation.](https://tts.readthedocs.io/en/latest/index.html)

- Piper: Schnelle lokale Sprachausgabe in vielen Sprachen, z. B. die deutschen Stimmen von [Thorsten-Voice](https://www.thorsten-voice.de) . [Piper](https://github.com/OHF-Voice/piper1-gpl) läuft als HTTP-Server im lokalen Netzwerk (auf dem ioBroker-Host oder einem beliebigen anderen), sodass ein Server von mehreren Anwendungen genutzt werden kann. Es werden weder Internetverbindung noch weitere Tools auf dem ioBroker-Host benötigt. Installation des Servers (siehe [HTTP-API](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) ):
  ```
  python3 -m pip install piper-tts[http]
  python3 -m piper.download_voices de_DE-thorsten-high
  python3 -m piper.http_server -m de_DE-thorsten-high --host 0.0.0.0 --port 5000
  ```
  Geben Sie die Adresse des Servers ein, z. B. `http://192.168.1.10:5000` In der Konfiguration. Die auf dem Server installierten Stimmen werden im Konfigurationsdialog angeboten.

### Test der Textgenerierung

Mit dem Knopf `Test text generation` auf der Registerkarte `Engine` Sie können überprüfen, ob der ausgewählte Motor richtig konfiguriert ist.

Das Feld `Test text` Das Feld ist mit einem Testsatz in der Sprache der ausgewählten Engine vorausgefüllt und kann nach Belieben geändert werden. Ist das Feld leer, wird derselbe Satz verwendet. Der Text wird anhand der Dialogeinstellungen generiert; diese dürfen daher vor dem Test nicht gespeichert werden.

Der Text wird lediglich generiert, aber nicht abgespielt. Der Test funktioniert daher auch ohne verfügbaren Player. Im Dialogfeld werden Größe und Dauer der generierten Datei angezeigt und versucht, diese in einem neuen Browsertab zu öffnen, damit Sie sie anhören können. Hierfür muss der Browser Pop-ups für die ioBroker-Administration zulassen.

Um die Generierung **und** die Wiedergabe gemeinsam zu testen, verwenden Sie die Schaltfläche `Test` eines Ausgangs im Reiter `Outputs`.

### Cloud- und Amazon Web Services Polly-Textformatierung

Sie können Ihren Text mit [der Speech Synthesis Markup Language](http://docs.aws.amazon.com/polly/latest/dg/ssml.html) formatieren.

Die nützlichsten Funktionen:

- `<break time="3s"/>` - eine Pause von x Sekunden (maximal 10 Sekunden) einfügen.
- `<emphasis> big </emphasis>` - ein bestimmtes Wort hervorheben.
- `<prosody volume="+6dB" rate="90%">I am speaking this</prosody>` - Steuerung von Geschwindigkeits- und Lautstärkeparametern.
- `<say-as interpret-as="digits">12345</say-as>` - Sagen Sie jede Ziffer einzeln.

Mehr [Infos](https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/speech-synthesis-markup-language-ssml-reference) .

### Systembefehl

Wenn Sie ein Programm haben, das Audiodateien lokal oder extern abspielen kann, können Sie diesen Befehl hier eingeben. Z. B.

`myCustomPlayer --option`

Wenn **die Systemausgabe** ausgewählt ist, `sayit` Der Adapter führt folgenden Befehl auf dem lokalen System aus:

`myCustomPlayer --option /opt/iobroker/node_modules/iobroker.sayit/say.mp3`

Wenn der Dateiname irgendwo in der Mitte stehen muss, können Sie _%s_ verwenden, um anzugeben, wo der Dateiname platziert werden soll:

`myCustomPlayer --option "%s" > /dev/null`

Es wird dazu führen `myCustomPlayer --option "/opt/iobroker/node_modules/iobroker.sayit/say.mp3" > /dev/null` daraus.

## Verwendung

Der SayIt-Adapter kann nicht eigenständig verwendet werden. Er muss über einen JavaScript-Adapter oder über „vis“ mit einem spezifischen Widget gesteuert werden. Nach der Erstellung der Adapterinstanz finden Sie die folgenden Objekte:

- `sayit.N.tts.text`: Satz, der auf allen Ausgängen gesprochen wird, die die Texte für alle abspielen.
- `sayit.N.outputs.<name>.text`: Satz, der nur auf diesem Ausgang gesprochen wird (ein Datenpunkt für jeden aktiven Ausgang).
- `sayit.N.tts.volume` Lautstärke, die beim Abspielen des Satzes verwendet wird.
- `sayit.N.tts.playing` Gibt „true“ zurück, wenn gerade ein Text abgespielt wird, andernfalls „false“. Wird nur für die Wiedergabemodi „Windows“ und „System“ unterstützt.
- `sayit.N.tts.cachetext` Dieser Satz wird zwischengespeichert und kann dann offline verwendet werden. Sie können beispielsweise manuell „Kein Internet“ eingeben. Wenn ein Ping an google.com negativ ausfällt, schreiben Sie „Kein Internet“ in „tts.text“, und der Satz wird vorgelesen. Der Cache muss natürlich aktiviert sein.

Die zwischengespeicherten Dateien werden im Cache-Verzeichnis gespeichert. Ein relativer Pfad ist relativ zu `iobroker-data/sayit` Ein absoluter Pfad wird unverändert verwendet. Der Standardwert für neue Instanzen ist `cache`, d.h. `iobroker-data/sayit/cache` Ältere Instanzen behalten `../../cache/`, d.h. `<ioBroker installation>/cache` Die

Zustand `tts.text` Unterstützt eine erweiterte Syntax, sodass Sprache/Engine und Lautstärke zusammen mit dem Text definiert werden können. Dies wird verwendet, um mehrsprachige Text-zu-Sprache-Engines zu aktivieren. Beispiel: Wenn der Adapter über eine Engine verfügt `Google-english` Mit der Formulierung ist dies möglich. `de:Sag es` um die Verwendung der Google-Deutsch-Sprachausgabe zu erzwingen.

Mit `ru;75;Погода хорошая` Wir können die Verwendung der russischen Sprache und einer Lautstärke von 75 % erzwingen.

Sie können die Lautstärke der Ankündigung in Prozent der aktuellen oder einer vorgegebenen Lautstärke (nicht der maximalen Lautstärke) angeben. Beispiel: Wenn der Befehl lautet `de;75;Gutes Wetter` und die "Ankündigungslautstärke" 50% beträgt, wird die Ankündigung mit einer Lautstärke von 38% von maximal 100% abgespielt.

Der Systembefehl zum Abspielen der MP3-Datei kann ebenfalls angegeben werden. Wenn Sie das Feld leer lassen, werden die Standardeinstellungen verwendet: Windows –`cmdmp3.exe`, OSX -`/usr/bin/afplay`, Linux -`mpg321` oder `omxplayer` (empfohlen).

Um omxplayer zu installieren, schreiben Sie `sudo apt-get install omxplayer` oder schreiben `sudo apt-get install mpg321` mpg321 installieren.

**Hinweis:** Die Auswahl der Standardankündigung ist erst nach dem Start der Instanz möglich.

Mit `sendTo` Sie können weitere verschiedene Parameter senden, wie zum Beispiel `sonosDevice` oder `browserInstance`:

```javascript
sendTo('sayit.0', 'say', {
    text: 'Hello',
    sonosDevice: 'sonos.0.root.192_168_1_55', // optional: plays only on the Sonos output, on this device
    engine: 'Google-de', // optional, if not defined, the engine from configuration will be used
    volume: 20, // optional, if not defined, the volume of each output will be used
});
```

Eine Geräteoption (`sonosDevice`, `fullyDevice`, `browserInstance`, ...) spielt den Text nur auf dem Ausgang dieses Typs ab (dem ersten), und zwar mit diesem Gerät statt mit dessen eigenem. Ohne eine solche Option wird der Text auf allen Ausgängen abgespielt, die die Texte für alle abspielen. Bei einem Callback spielt die Option `type` den Text auf einem Ausgang dieses Typs nur mit den Optionen der Nachricht ab (wie die Schaltfläche `Test` eines Ausgangs).

### Nachrichten für Skripte und KI-Agenten

`sendTo('sayit.0', 'help', {})` Antworten `{ help, commands }`: eine Beschreibung aller Nachrichten (z. B. `say` mit allen seinen Parametern) für KI-Agenten (z. B. pi-agent) und Skriptautoren sowie die Liste aller Befehle mit `write` (`true` (wenn der Befehl eine Wirkung hat, z. B. etwas abspielt).

Die Befehle `speak {text, device?, room?, volume?, language?, priority?}`, `playSound {url | file, device?, room?,
volume?}` und ` synthesize {text, language?, voice?}` folgen dem gemeinsamen Katalog der ioBroker-Befehle (Familie ` speech `): Sie antworten mit `{ok: true, devices}` (` synthesize `: `{data, contentType}` mit Base64-Audio) oder `{error, reason}`, und ` help ` kennzeichnet sie mit ` standard`.

### Prioritäten

Um den Text trotz der in der Warteschlange befindlichen Texte sofort auszusprechen, haben Sie zwei Möglichkeiten:

- Setzen Sie "!" als erstes Zeichen in den Text, damit dieser Text direkt im Anschluss an den aktuellen Text ausgesprochen wird.
- Schreiben Sie „true“ in den Zustand „tts.clearQueue“, um die Warteschlange zu leeren. Anschließend können Sie einen neuen Text schreiben. `tts.text` Alle in der Warteschlange befindlichen Texte werden jedoch verworfen.

### Motoren

Folgende Werte für Motoren sind möglich:

#### Google

- **en** - Englisch
- **de** - Deutsch
- **pl** - Polski
- **ru** - Русский
- **uk** - український
- **it** - Italiano
- **es** - Spanisch
- **fr** - Français
- **nl** - Niederländisch
- **zh-CN** – 简体中文
- **pt** - Português

#### FreeTTS

- **freeTTS** – Stimme, Geschwindigkeit und Tonhöhe werden aus der Instanzkonfiguration übernommen.

Die Sprache ist Teil der Stimme, daher existiert nur ein Engine-Name. Die Stimme, z. B. `de-DE-KatjaNeural` Im Konfigurationsdialog wird diese Option ausgewählt, woraufhin die Liste aller verfügbaren Stimmen vom Dienst vorgelesen wird. Eine Anfrage ist auf 10.000 Zeichen begrenzt; längere Texte werden daher aufgeteilt und nacheinander vorgelesen.

#### Pfeifer

- **Piper** – Server, Stimme, Lautsprecher und Geschwindigkeit werden aus der Instanzkonfiguration übernommen.

Wie bei FreeTTS ist die Sprache Teil der Stimme, z. B. `de_DE-thorsten-high` Wird keine Stimme ausgewählt, wird die Standardstimme des Servers verwendet.

#### OpenRouter

- **openrouter** - Modell, Stimme, Anweisungen und Geschwindigkeit werden aus der Konfiguration der Instanz übernommen

Das Modell und die Stimme, z. B. `elevenlabs/eleven-v3` und `sarah`, werden im Konfigurationsdialog ausgewählt. Wählen Sie eine Stimme, die zur Sprache der Texte passt. Modelle, die keine mp3-Datei liefern (Google Gemini), liefern eine WAV-Datei, die in mp3 umgewandelt wird. Modelle, die weder mp3 noch WAV liefern, werden nicht angeboten. Aktivieren Sie den Cache, damit jeder Text nur einmal bezahlt wird.

#### Yandex

- **ru\_YA:Yandex** - Русский
- **ru\_YA\_CLOUD:Yandex Cloud** - Русский \[Die Yandex.Cloud-API generiert Dateien im OGG-Format. Um OGG-Dateien unter Linux abzuspielen, muss mplayer installiert und als Systemplayer ausgewählt sein.]

#### Amazon Polyphone via Cloud

- **ru-RU\_CLOUD\_Female** – Russisch – Tatjana
- **ru-RU\_CLOUD\_Male** – Russisch – Maxim
- **de-DE\_CLOUD\_Female** - Deutsch - Marlene
- **de-DE\_CLOUD\_Male** - Deutsch - Hans
- **de-DE\_CLOUD\_Female\_Vicki** - Deutsch - Vicki
- **de-DE\_CLOUD\_Male\_Daniel** - Deutsch - Daniel
- **de-AT\_CLOUD\_Female\_Hannah** - Österreich - Hannah
- **en-US\_CLOUD\_Female** - en-US - Female - Salli
- **en-US\_CLOUD\_Male** - en-US - Male - Joey
- **da-DK\_CLOUD\_Female** – da-DK – Weiblich – Naja
- **da-DK\_CLOUD\_Male** – da-DK – Männlich – Mads
- **en-AU\_CLOUD\_Female** – en-AU – Weiblich – Nicole
- **en-AU\_CLOUD\_Male** – en-AU – Männlich – Russell
- **en-GB\_CLOUD\_Female\_Amy** - en-GB - Weiblich - Amy
- **en-GB\_CLOUD\_Male** – en-GB – Männlich – Brian
- **en-GB\_CLOUD\_Female\_Emma** - en-GB - Weiblich - Emma
- **en-GB-WLS\_CLOUD\_Female** - en-GB-WLS - Weiblich - Gwyneth
- **en-GB-WLS\_CLOUD\_Male** - en-GB-WLS - Männlich - Geraint
- **cy-GB\_CLOUD\_Female** - cy-GB - Weiblich - Gwyneth
- **cy-GB\_CLOUD\_Male** - cy-GB - Male - Geraint
- **en-IN\_CLOUD\_Female** - en-IN - Female - Raveena
- **en-US\_CLOUD\_Male\_Chipmunk** - en-US - Male - Chipmunk
- **en-US\_CLOUD\_Male\_Eric** - en-US - Male - Eric
- **en-US\_CLOUD\_Female\_Ivy** - en-US - Weiblich - Ivy
- **en-US\_CLOUD\_Female\_Jennifer** - en-US - Weiblich - Jennifer
- **en-US\_CLOUD\_Male\_Justin** – en-US – Männlich – Justin
- **en-US\_CLOUD\_Female\_Kendra** - en-US - Weiblich - Kendra
- **en-US\_CLOUD\_Female\_Kimberly** - en-US - Weiblich - Kimberly
- **es-ES\_CLOUD\_Female** – es-ES – Weiblich – Conchita
- **es-ES\_CLOUD\_Male** – es-ES – Männlich – Enrique
- **es-US\_CLOUD\_Female** - es-US - Weiblich - Penelope
- **es-US\_CLOUD\_Male** - es-US - Male - Miguel
- **fr-CA\_CLOUD\_Female** - fr-CA - Female - Chantal
- **fr-FR\_CLOUD\_Female** - fr-FR - Female - Celine
- **fr-FR\_CLOUD\_Male** - fr-FR - Male - Mathieu
- **is-IS\_CLOUD\_Female** - is-IS - Female - Dora
- **is-IS\_CLOUD\_Male** - is-IS - Male - Karl
- **it-IT\_CLOUD\_Female** - it-IT - Female - Carla
- **it-IT\_CLOUD\_Male** - it-IT - Male - Giorgio
- **nb-NO\_CLOUD\_Female** - no-NO - Female - Liv
- **keine\_Wolke\_Weiblich** - nein-NEIN - Weiblich - Ida
- **nl-NL\_CLOUD\_Female** - nl-NL - Weiblich - Lotte
- **nl-NL\_CLOUD\_Male** - nl-NL - Male - Ruben
- **pl-PL\_CLOUD\_Female\_Agnieszka** - pl-PL - Weiblich - Agnieszka
- **pl-PL\_CLOUD\_Male\_Jacek** – pl-PL – Männlich – Jacek
- **pl-PL\_CLOUD\_Female\_Ewa** - pl-PL - Weiblich - Ewa
- **pl-PL\_CLOUD\_Male\_Jan** - pl-PL - Male - Jan
- **pl-PL\_CLOUD\_Female** - pl-PL - Weiblich - Maja
- **pt-BR\_CLOUD\_Female** - pt-BR - Weiblich - Vitoria
- **pt-BR\_CLOUD\_Female\_Camila** - pt-BR - Weiblich - Camila
- **pt-BR\_CLOUD\_Male** - pt-BR - Male - Ricardo
- **pt-PT\_CLOUD\_Male** - pt-PT - Male - Cristiano
- **pt-PT\_CLOUD\_Female** - pt-PT - Female - Ines
- **ro-RO\_CLOUD\_Female** - ro-RO - Weiblich - Carmen
- **sv-SE\_CLOUD\_Female** - sv-SE - Weiblich - Astrid
- **tr-TR\_CLOUD\_Female** - tr-TR - Weiblich - Filiz
- **pt-BR\_CLOUD\_Female\_Camila** - pt-BR - Weiblich - Camila

#### Pico TTS

- **en-US** - Englisch US
- **en-GB** - Englisch GB
- **de-DE** - Deutsch
- **it-IT** - Italiano
- **es-ES** - Espaniol
- **fr-FR** - Français

#### Coqui TTS

- Englisch
- Deutsch
- Spanisch
- Französisch
- Niederländisch
- 日本

#### Amazon Polly Direct

- **ru-RU\_AP\_Female** – Russisch – Tatjana
- **ru-RU\_AP\_Male** – Russisch – Maxim
- **de-DE\_AP\_Female** - Deutsch - Marlene
- **de-DE\_AP\_Female\_Vicki** - Deutsch - Vicki
- **de-DE\_AP\_Male** - Deutsch - Hans
- **en-US\_AP\_Female** - en-US - Female - Salli
- **en-US\_AP\_Male** - en-US - Männlich - Joey
- **da-DK\_AP\_Female** - da-DK - Weiblich - Naja
- **da-DK\_AP\_Male** – da-DK – Männlich – Mads
- **en-AU\_AP\_Female** - en-AU - Weiblich - Nicole
- **en-AU\_AP\_Male** – en-AU – Männlich – Russell
- **en-GB\_AP\_Female\_Amy** - en-GB - Weiblich - Amy
- **en-GB\_AP\_Male** – en-GB – Männlich – Brian
- **en-GB\_AP\_Female\_Emma** - en-GB - Weiblich - Emma
- **en-GB-WLS\_AP\_Female** - en-GB-WLS - Weiblich - Gwyneth
- **en-GB-WLS\_AP\_Male** - en-GB-WLS - Männlich - Geraint
- **cy-GB\_AP\_Female** - cy-GB - Weiblich - Gwyneth
- **cy-GB\_AP\_Male** - cy-GB - Male - Geraint
- **en-IN\_AP\_Female** - en-IN - Weiblich - Raveena
- **en-US\_AP\_Male\_Chipmunk** - en-US - Männlich - Streifenhörnchen
- **en-US\_AP\_Male\_Eric** - en-US - Male - Eric
- **en-US\_AP\_Female\_Ivy** - en-US - Weiblich - Ivy
- **en-US\_AP\_Female\_Jennifer** - en-US - Weiblich - Jennifer
- **en-US\_AP\_Male\_Justin** - en-US - Männlich - Justin
- **en-US\_AP\_Female\_Kendra** - en-US - Weiblich - Kendra
- **en-US\_AP\_Female\_Kimberly** - en-US - Weiblich - Kimberly
- **es-ES\_AP\_Female** - es-ES - Weiblich - Conchita
- **es-ES\_AP\_Male** – es-ES – Männlich – Enrique
- **es-US\_AP\_Female** - es-US - Weiblich - Penelope
- **es-US\_AP\_Male** – es-US – Männlich – Miguel
- **fr-CA\_AP\_Female** - fr-CA - Female - Chantal
- **fr-FR\_AP\_Female** - fr-FR - Weiblich - Celine
- **fr-FR\_AP\_Male** - fr-FR - Male - Mathieu
- **is-IS\_AP\_Female** - is-IS - Female - Dora
- **is-IS\_AP\_Male** - is-IS - Male - Karl
- **it-IT\_AP\_Female** - it-IT - Female - Carla
- **it-IT\_AP\_Male** - it-IT - Male - Giorgio
- **nb-NO\_AP\_Female** - nb-NO - Weiblich - Lebend
- **nl-NL\_AP\_Female** - nl-NL - Weiblich - Lotte
- **nl-NL\_AP\_Male** - nl-NL - Male - Ruben
- **pl-PL\_AP\_Female\_Agnieszka** - pl-PL - Weiblich - Agnieszka
- **pl-PL\_AP\_Male\_Jacek** – pl-PL – Männlich – Jacek
- **pl-PL\_AP\_Female\_Ewa** - pl-PL - Weiblich - Ewa
- **pl-PL\_AP\_Male\_Jan** - pl-PL - Male - Jan
- **pl-PL\_AP\_Female** - pl-PL - Weiblich - Maja
- **pt-BR\_AP\_Female** - pt-BR - Weiblich - Vitoria
- **pt-BR\_AP\_Male** - pt-BR - Male - Ricardo
- **pt-PT\_AP\_Male** - pt-PT - Male - Cristiano
- **pt-PT\_AP\_Female** - pt-PT - Female - Ines
- **ro-RO\_AP\_Female** - ro-RO - Weiblich - Carmen
- **sv-SE\_AP\_Female** - sv-SE - Weiblich - Astrid
- **tr-TR\_AP\_Female** - tr-TR - Weiblich - Filiz
- **ko-KR\_AP\_Female** - ko-KR - Weiblich - Seoyeon

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 5.10.0 (2026-11-28)
- (@GermanBluefox) One instance plays a text on several outputs at the same time (e.g. Fully Kiosk tablet, browsers and Bluetooth speakers): the tab "Outputs" lists them, each with its own type, device, volume and announcement; only the voice and the cache are the same for all. The single output of the older versions becomes the first output
- (@GermanBluefox) Every active output has the state `outputs.<name>.text`, which plays a text only on this output; an output can be excluded from the texts for all
- (@GermanBluefox) `speak` and `playSound` find the device or the room among the devices of all outputs and answer with the outputs that played
- (@GermanBluefox) Fixed: on Windows the outputs "System" and "Windows default" did not find cmdmp3, SayStatic and nircmd
- (@GermanBluefox) The checkbox "Active" is shown in the header of every output (with admin, which supports `titleCheckbox`); the help of "Announce" is translated

### 5.9.0 (2026-11-28)
- (@GermanBluefox) The test buttons of the settings report why nothing was played (e.g. no device selected) instead of "Ok"
- (@GermanBluefox) Bluetooth speakers: sayit waits for the answer of bluetooth-player, so the test button tells why the text was not heard (e.g. "Bluetooth not connected"), and the next text starts right after the announcement
- (@GermanBluefox) "Test text generation" plays the generated sound in the settings dialog (needs a json-config with `audio` in the answer of `sendTo`), older versions of admin open it in a new window as before
- (@GermanBluefox) Added OpenRouter as a new TTS engine: the text-to-speech models of many providers (ElevenLabs, Google Gemini, Mistral, Microsoft, ...) with one API key. The key can come from the system-wide AI settings, from the central credential store or from the settings of sayit
- (@GermanBluefox) AWS Polly can take the keys and the region from a credential of the central credential store
- (@GermanBluefox) The announcement selector of the settings has a label and a hint; a test with an announcement answers after the text, not after the announcement
- (@GermanBluefox) Added the output type "Bluetooth speakers" for the speakers of the bluetooth-player adapter: the text is played over the current playback, which continues afterward

### 5.8.0 (2026-11-23)
- (@GermanBluefox) Added the standard commands of the shared catalog: speech.speak, speech.playSound, speech.synthesize

### 5.7.1 (2026-11-21)
- (@GermanBluefox) Corrected sonos browsing

### 5.7.0 (2026-11-19)
- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

## License

The MIT License (MIT)

Copyright (c) 2014-2026, bluefox <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.