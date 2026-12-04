---
title:       "Sprachassistent"
lastChanged: "04.12.2026"
---

# Sprachassistent mit ioBroker

„ioBroker, mach das Licht im Wohnzimmer aus.“ Mit dem Adapter
[assistant](/adapters/assistant) (Smart Assistant) wird ioBroker zum eigenen
Sprachassistenten, mit fertigen Lautsprechern, mit dem Browser und auf Wunsch
ganz ohne Cloud. Anders als bei [Alexa](/docs/cloud/alexasmart.md) läuft die
Verarbeitung auf der eigenen Installation.

Drei Teile spielen zusammen:

* **assistant** ist das Gehirn. Er versteht die Anfrage, schaltet Geräte und
  formuliert die Antwort. Anfragen kommen per Sprache, aus dem Chat, von
  Telegram oder aus einem Skript.
* Ein **Satellit** ist das Gerät mit Mikrofon und Lautsprecher im Raum. Er
  erkennt das Aktivierungswort, nimmt die Frage auf und spielt die Antwort ab.
* **[voice](/adapters/voice)** ist optional. Er erkennt Sprache lokal auf dem
  ioBroker-Host und bringt das Mikrofon für den Browser mit.

!> Diese Seite beschreibt assistant **1.16**. Solange im `stable` noch eine
ältere Version steht, stellt man in den
[Systemeinstellungen](/docs/admin/settings.md) das Repository auf `latest` um.

## Was der Assistent kann

* **Geräte schalten und abfragen**: „Mach das Licht in der Küche an“,
  „Rollladen im Schlafzimmer auf 30 Prozent“, „Wie warm ist es im
  Kinderzimmer?“. Auch mehrere Befehle in einem Satz.
* **Timer, Wecker, Uhrzeit und Wetter** beantwortet er sofort, ohne Sprachmodell.
* **Freie Fragen** gehen an ein Sprachmodell, das dafür selbst die passenden
  Datenpunkte liest, etwa Photovoltaik, Hausspeicher und Wetter.
* **Gespräche**: Rückfragen wie „und in der Küche auch“ funktionieren. Im
  Dialogmodus hört der Satellit nach jeder Antwort weiter zu.
* **Von sich aus aktiv werden**: Durchsagen auf einzelnen oder allen
  Lautsprechern, Hinweise wie „Die Fritteuse ist seit fünf Stunden an“, ein
  Nicht-stören-Modus.
* **Musik und Medien**: Internetradio auf dem Satelliten, Spotify Connect über
  den Adapter spotify-premium.
* **Mehrsprachig**: Der Assistent antwortet in der Sprache der Frage, mit einer
  eigenen Stimme je Sprache.

## Wie eine Anfrage läuft

Der erste Reiter der Instanzeinstellungen, **Ablauf**, zeigt den Weg einer
Anfrage. Jede Stufe beantwortet, was sie versteht, der Rest geht weiter:

1. **Spracherkennung**: Aus der Aufnahme wird Text, lokal oder in der Cloud.
2. **Lokale Regeln**: Gerätebefehle, Timer, Wecker, Uhrzeit, Wetter und eigene
   Routinen wie „Gute Nacht“. Diese Stufe braucht kein Internet und antwortet in
   Sekundenbruchteilen.
3. **Sprachmodell in der Cloud**: Was die Regeln nicht verstehen, geht an das
   Sprachmodell. Es kann Geräte finden, Werte lesen und schalten.
4. **Lokales Sprachmodell**: springt ein, wenn die Cloud ausfällt, oder
   übernimmt allgemeine Fragen ganz ohne Cloud.
5. **Sprachausgabe**: Die Antwort wird vorgelesen, lokal oder mit einer
   Cloud-Stimme.

<img src="media/sprachassistent_ablauf.webp" width="900" alt="Der Reiter Ablauf zeigt die Stufen einer Anfrage" />

Deshalb bleiben alltägliche Befehle schnell: „Licht an“ erreicht das
Sprachmodell gar nicht erst.

## Hardware für die Sprache

| | Voice Preview Edition | ThirdReality Voice | Browser | Raspberry Pi |
|---|---|---|---|---|
| Was | Lautsprecher von Nabu Casa, ESPHome | Lautsprecher von ThirdReality, ESPHome | Tablet, Smartphone oder PC | Pi mit USB-Freisprecheinrichtung |
| Preis | knapp 60 € | rund 80 € | vorhanden | Pi plus Freisprecheinrichtung |
| Aufwand | gering | gering | gering, HTTPS nötig | mittel |
| Mikrofon | sehr gut, mit Echounterdrückung | gut | je nach Gerät | je nach Freisprecheinrichtung |
| Klang | einfach, mit Klinkenausgang | gut für Musik | je nach Gerät | je nach Lautsprecher |

* Die beiden **ESPHome-Lautsprecher** brauchen kein Home Assistant. assistant
  spricht dasselbe Protokoll und verbindet sich direkt mit dem Gerät, geflasht
  wird nichts.
* Im **Browser** wird ein Tablet, das Smartphone oder der PC zum Satelliten,
  über das Widget *Aktivierungswort-Mikrofon* des Adapters voice für vis-2.
* Auf dem **Raspberry Pi** läuft der Satellit `@iobroker/assistant-satellite`,
  als Adapter assistant-satellite oder ohne ioBroker per
  `npx @iobroker/assistant-satellite`.

!> Browser geben das Mikrofon nur auf HTTPS-Seiten oder unter `localhost` frei.
Für das Widget auf dem Smartphone oder einem Wandtablet muss der web-Adapter
also auf HTTPS laufen. Das gilt auch für den Mikrofonknopf im Admin.

## Einrichten

### 1. Installieren und die KI wählen

Den Adapter **assistant** im Admin installieren. Im Reiter **KI** wird das
Sprachmodell gewählt. Am einfachsten ist **Systemweite KI-Einstellungen
(Admin)**: Dann übernimmt der Assistent Anbieter, Modell und Schlüssel aus dem
Reiter KI der [Systemeinstellungen](/docs/admin/settings.md). Alternativ stehen
OpenAI, Anthropic (Claude), Google Gemini, DeepSeek, OpenRouter, ein
OpenAI-kompatibler Server wie Ollama oder LM Studio, der Adapter pi-agent oder
**Keiner (nur lokal)** zur Auswahl.

**Gespräch merken** sorgt dafür, dass Rückfragen funktionieren. Das
**Langzeitgedächtnis** speichert, was man dem Assistenten ausdrücklich sagt
(„Merk dir, dass der Schlüssel in der Schublade liegt“). Vor dem ersten
Lautsprecher lohnt ein Test im Reiter **Chat**.

### 2. Geräte und Rechte festlegen

Der Assistent kennt die Geräte aus den **Räumen** und **Funktionen**, siehe
[Kategorien](/docs/basics/enums.md). „Licht im Wohnzimmer“ findet er nur, wenn
das Licht dem Raum Wohnzimmer zugeordnet ist.

Im Reiter **Geräte** steht die Liste, wie der Assistent sie versteht. Geräte
lassen sich umbenennen, ihre Namen übersetzen, und je Gerät wird festgelegt, ob
der Assistent es lesen und schalten darf. Ein Türschloss oder die Alarmanlage
bleiben so schreibgeschützt. Darüber steht, was der Assistent grundsätzlich
darf: Geräte schalten, Protokolle und Dateien lesen, Systeminformationen
abfragen, Objekte ändern.

Im Reiter **Befehle** stehen ein **Synonym-Wörterbuch** („TV“ heißt
„Fernseher“) und die **Routinen**: Eine Phrase wie „Gute Nacht“ führt eine
Liste von Aktionen aus. Wer eigene Formulierungen anlernen möchte, lässt die
Gerätebefehle vom Adapter smart-text2command verstehen.

### 3. Sprache: lokal oder in der Cloud

Im Reiter **Sprache** werden ein Dienst für die Spracherkennung und einer für
die Sprachausgabe gewählt:

* **Spracherkennung**: OpenAI (Whisper), OpenRouter, Azure Speech,
  AWS Transcribe, Vosk (lokal) oder **ioBroker.voice** (lokal).
* **Sprachausgabe**: OpenAI, OpenRouter (darüber auch ElevenLabs), Azure Speech,
  AWS Polly oder **Piper** (lokal).

Für den lokalen Weg ist voice zusammen mit Piper empfohlen. Ist voice noch nicht
installiert, installiert ein Klick auf **ioBroker.voice installieren** den
Adapter, legt eine Instanz an und wählt sie aus.

<img src="media/sprachassistent_voice_install.webp" width="900" alt="Der Reiter Sprache mit der Schaltfläche ioBroker.voice installieren" />

?> voice erkennt 25 europäische Sprachen mit dem Modell NVIDIA Parakeet direkt
auf der CPU, ohne Grafikkarte und ohne Docker. Beim ersten Start lädt er das
Modell (etwa 670 MB) und braucht danach etwa 1,1 GB Arbeitsspeicher. Auf einem
Raspberry Pi 5 dauert ein kurzer Befehl 0,5 bis 1,1 Sekunden. Nötig ist ein
64-Bit-System. Die Instanz darf auch auf einem anderen, stärkeren Host laufen.

Für beide Richtungen lässt sich eine **Reserve** eintragen: Fällt die Cloud aus
oder ist das Guthaben leer, übernimmt der lokale Dienst. Unten im Reiter lassen
sich Stimmen anhören und die Erkennung testen, bevor ein Lautsprecher
angeschlossen ist.

### 4. Den Lautsprecher verbinden

Den Lautsprecher nach Anleitung des Herstellers ins WLAN bringen und ihm im
Router am besten eine feste IP-Adresse geben. Dann im Reiter **Satelliten**:

1. **Auch ESPHome-Sprachsatelliten ansteuern** einschalten.
2. Mit **+** eine Zeile anlegen und die IP-Adresse eintragen. Der Port bleibt
   leer (Standard 6053).
3. Den **Raum** wählen, in dem das Gerät steht. Daran erkennt der Assistent,
   welches „Licht“ gemeint ist, wenn kein Raum genannt wird.
4. Speichern.

<img src="media/sprachassistent_satelliten.webp" width="900" alt="Der Reiter Satelliten mit einem eingetragenen Lautsprecher" />

?> Der Assistent baut die Verbindung zum Lautsprecher auf, nicht umgekehrt. Die
gesprochene Antwort holt sich der Lautsprecher aber als Audiodatei von einem
kleinen Medienserver des Assistenten. Dessen Port muss vom Lautsprecher aus
erreichbar sein. Läuft ioBroker in Docker, hinter NAT oder in einem anderen
VLAN, wird die Adresse des Medienservers von Hand eingetragen.

### 5. Das Aktivierungswort wählen

Das Zahnrad eines Satelliten öffnet seine Einstellungen. Der Assistent bringt
eigene Aktivierungswörter mit: **„ioBroker“**, **„Hey Bro“** und **„Alisa“**.
Ein Klick überträgt das Modell auf den Lautsprecher. Zwei Wörter können
gleichzeitig aktiv sein, jedes mit seiner eigenen Sprache. Mit **Nur freie
Fragen** geht eine Anfrage nach diesem Wort direkt an das Sprachmodell. Ein
selbst trainiertes microWakeWord-Modell lässt sich hochladen.

<img src="media/sprachassistent_aktivierungswort.webp" width="900" alt="Auswahl der Aktivierungswörter eines Satelliten" />

Das Aktivierungswort wird immer auf dem Gerät erkannt. Erst danach wird etwas
aufgenommen und verschickt. Das Modell „ioBroker“ wird mit eingesprochenen
Stimmen aus der Gemeinschaft laufend besser, mitmachen kann jeder unter
[wake.iobroker.in](https://wake.iobroker.in).

### 6. Browser und Smartphone als Mikrofon

Dafür ist der Adapter voice nötig, auch wenn die Spracherkennung in der Cloud
läuft. In vis-2 steht in der Palette unter *Voice* das Widget
**Aktivierungswort-Mikrofon**. Einzustellen sind die voice-Instanz, der Modus
(Aktivierungswort, Push-to-talk oder beides), als Ziel `assistant.0` und, ob die
Antwort vorgelesen wird.

<img src="media/sprachassistent_mikrofon.webp" width="900" alt="Das Widget Aktivierungswort-Mikrofon in vis-2" />

Ab Werk hört das Widget auf „ioBroker“. In der voice-Instanz lassen sich bis zu
drei Wörter und die Empfindlichkeit einstellen. Die Erkennung läuft im Browser,
erst nach dem Aktivierungswort geht Audio an ioBroker. Gesperrte Bildschirme,
Hintergrund-Tabs und Energiesparfunktionen können das Zuhören pausieren, für ein
Wandtablet gehört das Widget auf eine Seite, die immer offen bleibt.

## Lokal oder Cloud?

Spracherkennung, Sprachmodell und Sprachausgabe lassen sich unabhängig
voneinander wählen.

| | Komplett lokal | Gemischt (empfohlen) | Cloud |
|---|---|---|---|
| Spracherkennung | voice | voice | z. B. OpenAI, Azure |
| Sprachmodell | lokales Modell oder keins | Cloud-Modell | Cloud-Modell |
| Sprachausgabe | Piper | Piper | z. B. OpenAI, ElevenLabs |
| Datenschutz | nichts verlässt das Haus | nur unverstandene Anfragen gehen als Text in die Cloud | Audio und Text gehen in die Cloud |
| Ohne Internet | alles außer Wetter und Online-Diensten | Gerätebefehle, Timer, Wecker | nichts, außer mit lokaler Reserve |
| Kosten | keine laufenden | gering | je nach Nutzung |
| Hardware | mindestens Raspberry Pi 5 mit 8 GB | Raspberry Pi 5 genügt | beliebig |

Für freie Fragen ohne Cloud gibt es den Reiter **Lokale Modelle**: Dort werden
kleine Sprachmodelle geladen, getestet und gewechselt. Ein kleines Modell auf
einem Raspberry Pi beantwortet aber keine Fragen, für die es viele Daten
abfragen und abwägen muss. Sobald ein großes Modell gefragt ist, dauert eine
Antwort einige Sekunden.

## Fehlersuche

Der Reiter **Chat** zeigt jede Anfrage live, mit der Stufe, die geantwortet hat,
der Dauer und den gelesenen oder geschalteten Datenpunkten.

<img src="media/sprachassistent_chat.webp" width="900" alt="Der Reiter Chat mit Anfragen, Stufe und Dauer" />

* **Das Aktivierungswort wird erkannt, der Befehl nicht**: Das Mikrofon ist zu
  leise eingestellt. In der Zeile des Satelliten die **Sprachschwelle** senken,
  etwa von 250 auf 100. Das Protokoll schlägt einen Wert vor.
* **Das Wort wird abgeschnitten, oder er wartet zu lange**: Unter *Sprachende
  und Diagnose* einstellen, nach wie vielen Millisekunden Stille die Anfrage
  endet.
* **Die Antwort kommt an, wird aber nicht abgespielt**: Erreicht der
  Lautsprecher den Port des Medienservers? Firewall, Docker und VLAN prüfen.
* **Radio oder Audiodateien spielen nicht**: Dafür braucht der Assistent ffmpeg,
  im Reiter Sprache im Abschnitt **ffmpeg** mit einem Klick herunterzuladen.

## Mehr als Antworten: pi-agent

Wer möchte, dass der Assistent Aufgaben übernimmt, die über Tage laufen, und
sich über alle Räume hinweg Dinge merkt, wählt im Reiter **KI** den **Adapter
pi-agent**. Die lokalen Regeln bleiben davor, erst was sie nicht verstehen, geht
an pi-agent.

!> pi-agent startet im **Simulationsmodus**: Er sagt nur, was er schalten würde.
Schreiben darf er nur in Datenpunkte, die im Reiter **Schreibrechte** von
pi-agent ausdrücklich freigegeben sind. Erst nach ein paar Tagen Beobachtung im
Protokoll die Simulation ausschalten.

Die ausführliche Anleitung mit allen Möglichkeiten von pi-agent steht im
[Blogbeitrag zum Sprachassistenten](https://www.iobroker.com/blog/2026_12_02).
