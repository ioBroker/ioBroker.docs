# ioBroker.appliance-monitor (Geräte-Monitor)

**English: [README.md](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/README.md)**

> [!NOTE]
> **Teile des Codes wurden mit Hilfe von KI geschrieben.** Jede Änderung wird vor der Veröffentlichung vom Entwickler
> geprüft, getestet und im Alltag betrieben.

Der Adapter beobachtet Waschmaschine, Tumbler, Geschirrspüler und andere Haushaltsgeräte über die Leistung einer
Messsteckdose (z. B. Homematic IP HmIP-PSM-CH, Shelly Plug, Tasmota) oder über den Status-Datenpunkt des Geräts
(z. B. HomeConnect). Er erkennt Start, Pause, Ende und Abbruch und meldet das per Sprache (Alexa, SayIt, Fully Kiosk) und
per Nachricht (WhatsApp, Telegram, Pushover, Signal, E-Mail, Matrix, Discord, Pushsafer, ntfy), auf Wunsch auch als
Lauftext auf einer Awtrix-Pixeluhr.

Er steuert keine anderen Geräte. Datenpunkte schreibt er nur für die eigenen Funktionen (Lebenszeichen-Abfrage an die
Steckdose, auf Wunsch Steckdose ausschalten zum Stromsparen). Wer bei „fertig“ eine Lampe einschalten will, nimmt dafür die
Datenpunkte des Adapters in einem Skript oder einer Szene (siehe [Anknüpfen mit Skript oder Szene](#anknüpfen-mit-skript-oder-szene)).

Pro Lauf berechnet der Adapter Laufzeit, Verbrauch und Kosten. Nach zwei Läufen kennt er die typische Laufzeit und
sagt, wann das Gerät voraussichtlich fertig ist.

## Inhalt

- [Unterstützte Geräte](#unterstützte-geräte)
- [Installation](#installation)
- [Sprachen](#sprachen)
- [Erstes Gerät einrichten](#erstes-gerät-einrichten)
- [So erkennt der Adapter einen Lauf](#so-erkennt-der-adapter-einen-lauf)
- [Lernlauf und Schwellwert-Vorschläge](#lernlauf-und-schwellwert-vorschläge)
- [Meldungen](#meldungen)
- [Texte und Platzhalter](#texte-und-platzhalter)
- [Pause, Stromausfall, Abbruch, Erinnerung](#pause-stromausfall-abbruch-erinnerung)
- [Geräte ohne Messsteckdose](#geräte-ohne-messsteckdose)
- [Datenpunkte](#datenpunkte)
- [Verlaufsliste für vis](#verlaufsliste-für-vis)
- [Anknüpfen mit Skript oder Szene](#anknüpfen-mit-skript-oder-szene)
- [Apple Home und Google Home](#apple-home-und-google-home)
- [Entwickeln](#entwickeln)

## Unterstützte Geräte

Der Adapter arbeitet mit jedem Datenpunkt, der die Leistung in Watt meldet, oder mit einem Status-Datenpunkt des Geräts.
Getestete und verbreitete Beispiele:

| Gerät | Hersteller | ioBroker-Adapter |
| --- | --- | --- |
| Homematic IP Schalt-Mess-Steckdose HmIP-PSM(-CH), getestet | [eQ-3 Homematic IP](https://homematic-ip.com) | [hm-rpc](https://github.com/ioBroker/ioBroker.hm-rpc) |
| Shelly Plug S und andere Shelly-Geräte mit Leistungsmessung | [Shelly](https://www.shelly.com) | [shelly](https://github.com/iobroker-community-adapters/ioBroker.shelly) |
| Steckdosen mit Tasmota-Firmware | [Tasmota](https://tasmota.github.io/docs/) | [sonoff](https://github.com/ioBroker/ioBroker.sonoff) |
| Geräte mit Home Connect (Status statt Leistung) | [Home Connect](https://www.home-connect.com) | [homeconnect](https://github.com/iobroker-community-adapters/ioBroker.homeconnect) |

## Installation

Den Adapter im Admin unter **Adapter** installieren (Suche nach „appliance-monitor“) und eine Instanz anlegen.

Am besten nicht aktualisieren, während ein Gerät läuft: Der Lauf geht nach dem Neustart zwar weiter, aber die
Minuten des Neustarts fehlen in der Laufzeit.

## Sprachen

Die Admin-Seiten gibt es auf Deutsch, Englisch, Russisch, Portugiesisch, Niederländisch, Französisch, Italienisch,
Spanisch, Polnisch, Ukrainisch und Chinesisch.

Texte, die der Adapter selbst erzeugt, richten sich nach der Systemsprache von ioBroker: Deutsch, wenn die Systemsprache
Deutsch ist, sonst Englisch. Das gilt für die Standardtexte der Meldungen, die Wörter für Dauer, Energie und Geld, die
Status- und Übersichtstexte und die Verlaufsliste. Jeden dieser Texte kann man in den Einstellungen
überschreiben, in jeder Sprache. Die Namen der Datenpunkte gibt es in allen 11 Sprachen. Die Log-Meldungen sind immer Englisch.

## Erstes Gerät einrichten

Die Einstellungen haben sechs Reiter. Für den Anfang reichen zwei davon.

**Reiter Geräte**, mit „+“ ein Gerät anlegen:

1. **Name**: so wird das Gerät gesprochen und geschrieben, z. B. „Waschmaschine“.
2. **Gerätetyp**: Waschmaschine, Tumbler, Geschirrspüler oder Gerät. Der Typ setzt passende Standardwerte für die
   Erkennung (Tabelle unten). Jedes Feld lässt sich später einzeln ändern; ein leeres Feld nimmt den Standardwert.
3. **Leistung (W)**: den Leistungs-Datenpunkt der Steckdose wählen, z. B. `hm-rpc.1.<Seriennr>.6.POWER`.
4. Speichern. Danach zeigt der Adapter unter den leeren Feldern **Energiezähler**, **Schalt-Datenpunkt** und
   **Erreichbarkeit** passende Datenpunkte derselben Steckdose an („💡 gefunden: …“). **Einfügen** übernimmt einen,
   **💡 Alle Vorschläge übernehmen** alle auf einmal. Gesucht wird nur in der Nähe des Leistungs-Datenpunkts: in seinem
   Ordner, dann einen Ordner höher (dort nur Datenpunkte, deren Name den Gerätenamen enthält, z. B. `Schalter-Trockner`;
   liegt die Leistung in einem Kanal wie `hm-rpc.1.<Seriennr>.6` oder `shelly.0.<id>.Relay0`, zählt das ganze Gerät).
   Einem Alias folgt der Adapter auch zu seinem Ziel-Gerät. Passt nichts, bleibt das Feld leer: dann von Hand wählen.
5. Unter **Meldungen** ankreuzen, welche Ereignisse gesprochen (🔊) und welche geschrieben (💬) werden.

**Reiter Allgemein**: den **Strompreis pro kWh** eintragen, sonst sind die Kosten immer 0. Die Währung kommt aus
den ioBroker-Systemeinstellungen, wenn das Feld leer bleibt.

Danach eine Ausgabe einrichten: im Reiter **Sprachausgabe** einen Echo oder SayIt, im Reiter **Nachrichten** einen
Dienst mit Empfänger. Beim nächsten Programm kommen die ersten Meldungen.

Was die übrigen Reiter enthalten:

| Reiter | Inhalt |
|---|---|
| Geräte | pro Gerät Datenpunkte, Erkennung, Erinnerung, Meldungen und eigene Texte |
| Texte | Standardtexte für alle Geräte, Status- und Übersichtstexte |
| Sprachausgabe | Alexa, SayIt, Fully Kiosk, Ruhezeit und Anwesenheit |
| Nachrichten | Gestaltung, die Dienste mit ihren Empfängern, Ruhezeit, eigener Datenpunkt |
| Wörter & Einheiten | wie Dauer, Energie, Geld, Uhrzeit und Datum geschrieben werden |
| Allgemein | Globale Einstellungen (Strompreis, Währung, Erinnerung, „bald fertig“, Stromausfall, automatische Vorschläge) und Anpassung der HTML-Liste für vis |

Die Abschnitte in Allgemein, Texte, Sprachausgabe, Nachrichten und Wörter & Einheiten lassen sich auf- und zuklappen. Der
Admin merkt sich im Browser, welche offen sind.

## So erkennt der Adapter einen Lauf

Der Adapter reagiert auf jeden neuen Leistungswert und arbeitet mit Zeitfenstern. Das passt zu Steckdosen, die nur
bei einer Änderung einen Wert schicken.

Im Admin ordnet der Abschnitt „Erkennung“ die Felder nach dem Status, zu dem sie führen: Aus und Standby, Läuft,
Pause, Fertig, Nach „Fertig“ und Abgebrochen.

- Start: Die Leistung bleibt **Start bestätigen nach** Sekunden über **Start ab**. Die Startzeit wird auf den
  ersten Wert über der Schwelle zurückgerechnet.
- Ende: Die Leistung bleibt **Ende bestätigen nach** Sekunden unter **Ende unter**. Dieses Fenster muss länger
  sein als die längste Pause im Programm (Einweichen, Abpumpen). Auch die Endzeit wird zurückgerechnet, die
  Laufzeit stimmt also auf die Minute.
- Fehlstart: Läufe unter der **Mindestlaufzeit** werden verworfen, z. B. kurze Spitzen beim Einschalten.
- Neustart: Im Status „Fertig“ gilt statt „Start bestätigen nach“ das Feld **Neustart bestätigen nach**. Der
  Knitterschutz des Tumblers dreht die Trommel kurz und löst damit keinen neuen Lauf aus.
- Aus oder Standby: Unter **Aus unter** gilt das Gerät als ausgeschaltet. Das beendet den Status „Fertig“
  (wenn **Fertig-Status beenden** auf automatisch steht) und stoppt die Erinnerungen.

Standardwerte pro Gerätetyp:

| Typ | Start ab | bestätigt nach | Ende unter | bestätigt nach | Aus unter | Mindestlaufzeit | Neustart im Status „Fertig“ |
|---|---|---|---|---|---|---|---|
| Waschmaschine | 10 W | 30 s | 4 W | 7 min | 0,8 W | 5 min | 30 s |
| Tumbler | 60 W | 60 s | 15 W | 5 min | 0,8 W | 10 min | 150 s |
| Geschirrspüler | 15 W | 60 s | 3 W | 15 min | 0,5 W | 15 min | 60 s |
| Gerät | 20 W | 30 s | 5 W | 2 min | 0,5 W | 1 min | 30 s |

Homematic IP: Die HmIP-PSM meldet die Leistung erst, wenn sie sich um die Sendeschwelle ändert (ab Werk 10 W). In der
CCU unter Kanal 6 „Leistung um … W“ auf 0,3 W stellen, sonst erkennt der Adapter das Ausschalten nicht.

Der Zustand wird laufend gespeichert. Nach einem Neustart des Adapters geht ein laufendes Programm weiter.

## Lernlauf und Schwellwert-Vorschläge

Die Standardwerte passen für viele Geräte. Ob sie zum eigenen Gerät passen, zeigt der Adapter selbst.

### Lernlauf

Im Gerät unter „Erkennung“ den Knopf **Lernlauf starten / stoppen** drücken (oder `<gerät>.control.learn` auf true setzen):

1. Gerät ausschalten, Lernlauf starten.
2. Gerät einschalten und ein Programm starten.
3. Nach dem Ende das Gerät ausschalten oder quittieren. Der Lernlauf stoppt dann von selbst, spätestens nach 12 Stunden.

Nach dem Neuladen der Seite steht unter den Feldern „💡 Lernlauf: …“ mit einem Vorschlag oder „✅ Lernlauf: deckt sich
mit dem eingestellten Wert“. Fehlt ein Schritt, z. B. das Ausschalten, fehlt nur der zugehörige Vorschlag.
Meldungen laufen während des Lernlaufs normal.

### Vorschläge aus dem Alltag

Auch ohne Lernlauf merkt sich der Adapter die Leistung im Ruhezustand und nach dem Ende, kurze Spitzen ohne
Programmstart, die längste Pause pro Lauf und die Laufzeiten. Passt ein eingestellter Wert nicht dazu, steht unter dem
Feld ein 💡-Vorschlag, und in `<gerät>.suggestions.*` stehen Text, Anzahl, JSON und eine Zahl pro Wert. Dafür braucht
es mindestens 3 Läufe, etwa 20 Minuten Ruhezustand und 10 Minuten im Status „Fertig“.

Der Adapter ändert nie selbst etwas. Der Knopf **💡 Alle Vorschläge übernehmen** trägt alle Vorschläge ein und
speichert. **Vorschläge verwerfen** blendet sie aus, bis sich ein anderer Wert ergibt, und löscht das
Lernlauf-Ergebnis. Mit **Automatische Vorschläge** im Reiter Allgemein sind die Vorschläge ganz abgeschaltet; der
Lernlauf geht weiterhin. `control.resetStats` löscht Statistik und gesammelte Lauf-Daten.

Die Knöpfe **Einfügen** und **Alle Vorschläge übernehmen** speichern sofort, zusammen mit allen anderen Änderungen
auf der Seite, und laden die Seite neu. Der Adapter startet dabei kurz neu wie nach „Speichern“. Der Grund: Die
Admin-Seite übernimmt Werte von Knöpfen in der Geräteliste nicht zuverlässig in die Felder.

## Meldungen

### Ereignisse

Pro Gerät und Ereignis lässt sich wählen, ob gesprochen und ob geschrieben wird:

| Ereignis | wann |
|---|---|
| Start | Programm erkannt |
| Ende | Programm fertig |
| Erinnerung | noch nicht ausgeräumt, alle *x* Minuten, höchstens *n*-mal (Reiter Allgemein, pro Gerät änderbar) |
| Abbruch | ausgeschaltet nach weniger als der Hälfte der typischen Laufzeit, oder zu lange pausiert |
| Bald fertig | so viele Minuten vor dem geschätzten Ende, wie im Reiter Allgemein steht (0 = aus) |
| Pause, Weiter | Steckdose oder `control.pause` während des Laufs |
| Stromausfall, wieder Strom | Steckdose nicht erreichbar bzw. wieder da |
| Steckdose aus | Steckdose zum Stromsparen ausgeschaltet (nur mit „Ausschalten über“, Standard: keine Meldung) |

### Sprachausgabe

**Alexa** (Adapter alexa2): In der Tabelle pro Zeile einen Echo oder eine Gruppe wählen, mit Lautstärke und optional
einem Zeitfenster „Aktiv von … bis“. **Als Ankündigung mit Gong** nimmt `Commands.announcement` statt `speak`.

Bei einer Gruppe (z. B. „Haus“, in alexa2 ein Multiroom-Gerät) spricht der Adapter auf jedem Echo der Gruppe einzeln,
mit der Lautstärke der Gruppen-Zeile. Über die Gruppe selbst würde alexa2 die Lautstärke nur beim ersten Echo setzen.
Hat ein Echo zusätzlich eine eigene Zeile, gelten dessen eigene Lautstärke und Zeit, und jeder Echo spricht nur einmal.

**SayIt**: SayIt macht aus dem Text eine Sprachdatei und spielt sie auf vielen Geräten ab, darunter Sonos, Google Home,
Chromecast, HEOS, Kodi und der Browser. Sonos geht nur über SayIt: Der Datenpunkt `sonos.X.root.<ip>.tts` spielt
Audiodateien, keinen Text, und über alexa2 sprechen Sonos-Lautsprecher nicht (getestet mit einer Arc). Dafür muss im
Sonos-Adapter der Web-Adapter eingetragen sein, ohne Anmeldung.

Google-Lautsprecher (Nest Mini, Nest Audio, Nest Hub) sprechen ebenfalls über SayIt, mit dem Adapter chromecast
dahinter. Vor der Ansage kommt ein kurzer Ton, laufende Musik wird unterbrochen. Für den HomePod von Apple gibt es in
ioBroker keinen brauchbaren Weg zur Sprachausgabe (siehe [Apple Home und Google Home](#apple-home-und-google-home)).

**Fully Kiosk Browser** (Adapter fullybrowser, Plus-Lizenz): spricht auf Wand-Tablets. Pro Zeile ein Tablet
eintragen, z. B. `fullybrowser.0.Tablet-Flur`, optional mit Zeitfenster. Der Adapter schreibt den Text in
`Commands.textToSpeech`. Die Lautstärke stellt man am Tablet oder über `Commands.setAudioVolume` ein.

**Ruhezeit und Anwesenheit**: In der Ruhezeit wird nicht gesprochen, Nachrichten kommen trotzdem. Ein
Anwesenheits-Datenpunkt lässt nur sprechen, wenn er true oder eine Zahl über 0 ist (z. B. Anzahl Personen zu Hause).
**Sprachausgabe nachsenden** holt die Ansage nach, sobald die Ruhezeit vorbei ist.

### Nachrichten und Empfänger

Jeder Dienst braucht den passenden ioBroker-Adapter mit einer laufenden Instanz: `whatsapp-cmb` für WhatsApp,
`signal-cmb` für Signal, `telegram`, `email`, `pushover`, `discord`, `matrix-org`, `pushsafer`, `ntfy-client`.
Die Instanz-Liste im Admin bleibt auf „kein“, bis dieser Adapter installiert ist. Jeder Dienst hat eine Tabelle **Empfänger**. Pro Zeile geht eine eigene Nachricht hinaus. **Nur für Geräte** schränkt
eine Zeile auf einzelne Geräte ein („Alle“ = jedes Gerät); wird ein Gerät umbenannt, steht beim Start eine Warnung im Log.
Der Name einer Zeile erscheint nur im Log und in den Schaltern `outputs.*`.

| Dienst | Empfänger | mehrere Personen |
|---|---|---|
| WhatsApp, Signal (CallMeBot) | Telefonnummer (leer = Nummer der Instanz); Signal braucht die UUID | der CallMeBot-Schlüssel gilt für eine Nummer, also pro Person eine Instanz (`whatsapp-cmb.1` …) |
| Telegram | Benutzernamen durch Komma oder Gruppen-Chat-ID (`-100…`); leer = alle beim Bot angemeldeten | Benutzer müssen sich beim Bot angemeldet haben |
| E-Mail | Adresse (leer = Standard der Instanz); mehrere durch Komma = eine gemeinsame Mail | eine Zeile pro Person = eine Mail pro Person |
| Pushover | Gerätenamen durch Komma (leer = alle) | |
| Discord | Benutzer-ID oder `Server-ID/Kanal-ID` | Benutzer müssen einen Server mit dem Bot teilen |
| Matrix | keiner, es gilt der Raum der Instanz | weitere Räume = weitere Instanzen |
| Pushsafer | Geräte-ID, Gruppen-ID `gs…` oder `a` = alle (leer = Instanz) | über eine Gerätegruppe |
| ntfy (ntfy-client) | Topic (leer = Standard-Topic der Instanz) | wer das Topic abonniert, bekommt die Meldung |

**Pushover**: Priorität, Ton und Ablaufzeit gelten für alle Ereignisse. Priorität −2 erscheint nur in der Liste, −1 ist
leise, 0 normal, 1 hoch (auch in der Ruhezeit des Handys), 2 Notfall: Pushover wiederholt die Meldung alle *x* Sekunden
(mindestens 30), bis sie in der App bestätigt wird oder die Höchstdauer (bis 3 h) abläuft. „Abgebrochen“ bekommt
mindestens Priorität 1. Nach der Ablaufzeit (30 min bis 3 Tage) löscht Pushover die Nachricht auf den Geräten, damit
z. B. „gestartet“ nicht liegen bleibt; bei Priorität 2 gilt sie nicht.

**Pushsafer**: Ton und Priorität (leer = Einstellung der Instanz). **ntfy**: Priorität 1–5, Text mit Markdown.

Bei Pushover, Pushsafer und ntfy blendet **Erweiterte Einstellungen** eigene Werte pro Ereignis ein; „wie allgemein“
übernimmt den Wert von oben.

**Ruhezeit für Nachrichten**: eigene Zeiten, unabhängig von der Sprachausgabe. Mit **Nachricht nachsenden** kommt nach
der Ruhezeit pro Gerät nur die letzte Meldung, mit dem Zusatz „(um 23:40)“. Erledigtes entfällt: War die Wäsche schon
ausgeräumt, kommt „ist fertig“ nicht mehr. Erinnerungen werden nie nachgesendet. Wartende Meldungen überstehen einen
Neustart.

**Awtrix** (Adapter awtrix-light für Awtrix 3, z. B. Ulanzi TC001, oder awtrix-ng für Awtrix NG): zeigt die
Textnachricht als Lauftext. Emojis und Hervorhebungen fallen weg, mehrere Zeilen werden zu einer. Einstellbar sind die
Instanz, wie oft der Text durchläuft, ein Symbol und **Stehen lassen**: Dann bleibt die Meldung, bis jemand die
mittlere Taste drückt. Es gelten die Haken „💬 Textnachricht“ der Geräte und die Ruhezeit für Nachrichten.

**Eigener Datenpunkt**: Der Meldungstext wird zusätzlich in einen frei wählbaren Datenpunkt geschrieben, z. B. für vis.

### Gestaltung

Unter **Gestaltung** im Reiter Nachrichten, gültig für alle Dienste:

- eine Kopfzeile, z. B. `🏠 Zuhause`, optional mit Trennlinie darunter;
- ein Emoji vor jeder Meldung, pro Ereignis wählbar (beginnt ein Text schon mit einem Emoji, kommt keins dazu);
- `*fett*` mit Sternchen wie bei WhatsApp, in allen Texten. Der Adapter wandelt es pro Dienst um.

| Dienst | Kopfzeile | `*fett*` |
|---|---|---|
| WhatsApp | eigene Zeile, Trennlinie | bleibt `*fett*` |
| Telegram | fett, Trennlinie | fett (HTML) |
| Pushover | im Titel: `Kopfzeile – Gerät` | fett (HTML) |
| E-Mail | Überschrift, Linie; Betreff `Emoji Kopfzeile – Gerät` | fett, dazu eine Tabelle mit Start, Ende, Laufzeit, Verbrauch, Kosten (abschaltbar) |
| Discord | Überschrift (`##`) | `**fett**` |
| Pushsafer | im Titel: `Kopfzeile – Gerät` | ohne Sternchen |
| ntfy | im Titel: `Kopfzeile – Gerät` | fett (Markdown) |
| Signal, Matrix | eigene Zeile, Trennlinie | ohne Sternchen |

Die Sprachausgabe bekommt weder Sternchen noch Emojis, der eigene Datenpunkt den Text ohne Sternchen.

So sieht eine Meldung in WhatsApp aus:

```
🏠 Zuhause
---------------
✅ *Waschmaschine* ist fertig: 1:19 h, 0,88 kWh, 0,22 CHF
```

## Texte und Platzhalter

### Woher ein Text kommt

Jedes Ereignis hat zwei Texte: 🔊 für die Sprachausgabe und 💬 für Nachrichten. Bleibt 💬 leer, wird der 🔊-Text auch
geschrieben. Getrennte Texte lohnen sich, wenn die Nachricht mehr enthalten soll als die Ansage, z. B. Verbrauch und
Kosten, oder wenn sie mit `*fett*` gestaltet wird.

Der Adapter nimmt den ersten Text, der nicht leer ist:

1. den Text beim Gerät (Reiter Geräte, Abschnitt „Texte“),
2. den Text im Reiter **Texte** (gilt für alle Geräte),
3. den eingebauten Standardtext.

Wer nur die Formulierung für alle Geräte ändern will, macht das also einmal im Reiter Texte. Ein Text beim Gerät ist
für Ausnahmen da, z. B. wenn der Tumbler keine Kosten nennen soll.

Die eingebauten Standardtexte (bei deutscher Systemsprache; sonst die englischen):

| Ereignis | Standardtext |
|---|---|
| Start | `{name} wurde gestartet.` |
| Ende | `{name} ist fertig. Laufzeit {duration}, Verbrauch {energy}, Kosten {cost}.` |
| Erinnerung | `Erinnerung: {name} ist seit {sinceEnd} fertig und wurde noch nicht ausgeräumt.` |
| Abbruch | `{name} wurde nach {duration} abgebrochen.` |
| Bald fertig | `{name} ist in etwa {remaining} fertig.` |
| Pause | `{name} ist pausiert.` |
| Weiter | `{name} läuft weiter.` |
| Stromausfall | `{name}: Stromausfall, das Programm ist unterbrochen.` |
| wieder Strom | `{name} hat wieder Strom und läuft weiter.` |
| Steckdose aus | `{name}: Steckdose ausgeschaltet, um Strom zu sparen.` |

### Die Platzhalter

Ein Platzhalter steht in geschweiften Klammern und wird beim Senden durch den aktuellen Wert ersetzt. Die
Beispiele zeigen die deutsche Standardschreibweise; wie Dauer, Energie, Geld und Uhrzeit geschrieben werden, legt
der Reiter Wörter & Einheiten fest.

| Platzhalter | Inhalt | Beispiel |
|---|---|---|
| `{name}` | Name des Geräts | Waschmaschine |
| `{start}` | Startzeit | 14:05 |
| `{end}` | Endzeit | 15:24 |
| `{time}` | Uhrzeit beim Senden | 15:24 |
| `{date}` | Datum des Laufs (Ende, sonst Start, sonst heute) | 06.12. |
| `{duration}` | Laufzeit ausgeschrieben, ohne Pausen | 1 Stunde 19 Minuten |
| `{durationShort}` | Laufzeit kurz | 1:19 h |
| `{runtime}` | bisherige Laufzeit eines laufenden Programms | 45 Minuten |
| `{paused}` | Dauer der Pause bzw. des Stromausfalls | 12 Minuten |
| `{remaining}` | geschätzte Restzeit | 25 Minuten |
| `{estimatedEnd}` | geschätzte Endzeit | 15:30 |
| `{typical}` | typische Laufzeit (Median der letzten 10 Läufe) | 1 Stunde 20 Minuten |
| `{sinceEnd}` | wie lange das Gerät schon fertig ist | 30 Minuten |
| `{energy}` | Verbrauch ausgeschrieben | 0,88 Kilowattstunden |
| `{kwh}` | Verbrauch als Zahl in kWh | 0,88 |
| `{cost}` | Kosten ausgeschrieben | 22 Rappen |

`{remaining}`, `{estimatedEnd}` und `{typical}` gibt es erst nach zwei vollständigen Läufen. Bei Geräten mit
Status-Datenpunkt kommt die Restzeit vom Gerät, wenn ein Restzeit-Datenpunkt eingetragen ist.

### Welche Platzhalter bei welchem Ereignis gefüllt sind

`{name}`, `{time}`, `{date}` und `{typical}` gibt es immer. Die übrigen hängen vom Ereignis ab:

| Ereignis | zusätzlich gefüllt |
|---|---|
| Start | `{start}`, `{remaining}`, `{estimatedEnd}` |
| Ende, Abbruch | `{start}`, `{end}`, `{duration}`, `{durationShort}`, `{energy}`, `{kwh}`, `{cost}` |
| Erinnerung | `{end}`, `{sinceEnd}` |
| Bald fertig | `{start}`, `{runtime}`, `{remaining}`, `{estimatedEnd}` |
| Pause, Stromausfall | `{start}`, `{runtime}`, `{remaining}`, `{estimatedEnd}` |
| Weiter, wieder Strom | `{start}`, `{paused}`, `{runtime}`, `{remaining}`, `{estimatedEnd}` |

Ein Platzhalter ohne Wert wird leer. Doppelte Leerzeichen und Leerzeichen vor Satzzeichen räumt der Adapter weg.
Aus `{name} gestartet, Restzeit {remaining}.` wird nach zwei Läufen „Waschmaschine gestartet, Restzeit 1 Stunde
20 Minuten.“, beim allerersten Lauf aber „Waschmaschine gestartet, Restzeit.“. Deshalb einen Platzhalter nur bei
Ereignissen einsetzen, bei denen er gefüllt ist, und Restzeit-Angaben erst nach zwei Läufen in den Text nehmen.

### Rohwerte für eigene Formulierungen

Die ausgeschriebenen Platzhalter bringen ihre Wörter mit („25 Minuten“). Wer die Einheit selbst schreiben will, nimmt
die Rohwerte. Sie enthalten nur die Zahl:

| Rohwert | Inhalt | Beispiel |
|---|---|---|
| `{durationMin}` | Laufzeit in Minuten | 79 |
| `{durationH}`, `{durationM}` | Stunden und restliche Minuten der Laufzeit | 1 und 19 |
| `{remainingMin}` | Restzeit in Minuten | 25 |
| `{sinceEndMin}` | Minuten seit dem Ende | 30 |
| `{typicalMin}` | typische Laufzeit in Minuten | 80 |
| `{whValue}` | Verbrauch in Wh | 880 |
| `{kwhValue}` | Verbrauch in kWh | 0,88 |
| `{costValue}` | Kosten als Zahl | 0,22 |
| `{currency}` | Währung | CHF |

Die Rohwerte sind bei denselben Ereignissen gefüllt wie die ausgeschriebenen Gegenstücke.

### Beispiele

Kurze Ansage, ausführliche Nachricht:

```
🔊 {name} ist fertig.
💬 *{name}* ist fertig: {durationShort}, {kwhValue} kWh, {costValue} {currency}
```

ergibt gesprochen „Waschmaschine ist fertig.“ und geschrieben „*Waschmaschine* ist fertig: 1:19 h, 0,88 kWh, 0,22 CHF“.

Start mit voraussichtlichem Ende (sinnvoll, sobald die typische Laufzeit bekannt ist):

```
{name} läuft seit {start}, fertig um etwa {estimatedEnd}.
```

Erinnerung mit Uhrzeit:

```
{name} ist seit {end} fertig, das sind schon {sinceEnd}.
```

Tumbler ohne Kosten, als Text beim Gerät:

```
{name} ist fertig nach {duration}.
```

Eine Ansage auf Italienisch mit Rohwerten:

```
{name} ha finito dopo {durationMin} minuti.
```

### Wörter & Einheiten

Die ausgeschriebenen Platzhalter baut der Adapter aus den Wörtern in diesem Reiter. `{n}` steht für die Zahl. Leere
Felder nehmen die Vorgabe der Systemsprache; die Tabelle zeigt die deutsche.

| Feld | Vorgabe | wirkt auf |
|---|---|---|
| 1 Stunde, mehrere Stunden | `{n} Stunde`, `{n} Stunden` | `{duration}`, `{remaining}`, `{typical}`, `{sinceEnd}`, `{paused}`, `{runtime}` |
| 1 Minute, mehrere Minuten | `{n} Minute`, `{n} Minuten` | wie oben |
| Verbindung Stunden ↔ Minuten | ein Leerzeichen | „1 Stunde 5 Minuten“; mit ` und ` wird daraus „1 Stunde und 5 Minuten“ |
| unter 1 Minute | `weniger als 1 Minute` | Dauer unter einer Minute |
| Kurzform unter 1 h | `{m} min` | `{durationShort}`, Datenpunkte `runtimeText`, `remainingText` |
| Kurzform ab 1 h | `{h}:{mm} h` | wie oben; `{mm}` ist zweistellig |
| unter 100 Wh, ab 100 Wh | `{n} Wattstunden`, `{n} Kilowattstunden` | `{energy}` |
| Dezimaltrennzeichen | `,` | alle Zahlen mit Nachkommastellen |
| Betrag, Betrag unter 1 | je nach Währung, z. B. `{n} Franken`, `{n} Rappen` | `{cost}`; `-` bei „Betrag unter 1“ schreibt auch kleine Beträge als Hauptwährung |
| Uhrzeit | 24h | `{start}`, `{end}`, `{time}`, `{estimatedEnd}`; 12h ergibt „3:24 PM“ |
| Datum | `DD.MM.` | `{date}`; Bausteine `DD`, `MM`, `YYYY`, `YY` |
| Zusatz beim Nachsenden | `(um {time})` | wird an nachgesendete Meldungen angehängt; ein Leerzeichen schaltet ihn ab |

Für Franken, Euro, Pfund und Dollar kennt der Adapter die Wörter (Franken/Rappen, Euro/Cent, Pfund/Pence, Dollar/Cent). Bei anderen Währungen
steht das Währungszeichen hinter dem Betrag.

Beispiel Italienisch: `{n} ora`, `{n} ore`, `{n} minuto`, `{n} minuti`, Verbindung ` e `. Aus 65 Minuten wird
„1 ora e 5 minuti“.

### Status- und Übersichtstexte

Die Status-Texte füllen den Datenpunkt `<gerät>.statusText`. Der Datenpunkt `status` bleibt immer bei den
englischen Werten (`running`, `finished` …), damit Skripte sich darauf verlassen können.

Die Übersichts-Texte bauen `summary.text`, z. B. „Waschmaschine läuft, noch ca. 25 min, Tumbler ist fertig“. Hier
gibt es nur `{name}` und, beim Text „Läuft, Restzeit bekannt“, `{remaining}` in der Kurzform.

Spaltennamen und Aussehen der Verlaufsliste stehen im Reiter Allgemein, siehe
[Verlaufsliste für vis](#verlaufsliste-für-vis).

## Pause, Stromausfall, Abbruch, Erinnerung

**Pause**: Wird die Steckdose während des Laufs ausgeschaltet (dafür den **Schalt-Datenpunkt** eintragen) oder
`control.pause` auf true gesetzt, wechselt der Status auf „Pausiert“. Beim Einschalten geht derselbe Lauf weiter, die
Pause zählt nicht zur Laufzeit. Dauert sie länger als **Pause höchstens**, endet der Lauf als Abbruch.

**Stromausfall**: Ohne Schutz würde ein Stromausfall in einer Programmpause nach „Ende bestätigen nach“ ein falsches
„fertig“ auslösen, und beim Weiterwaschen begänne ein neuer Lauf. Dagegen hilft der Datenpunkt **Erreichbarkeit** der
Steckdose, z. B. `hm-rpc.1.<Seriennr>.0.UNREACH` (Homematic), `shelly.0.<Gerät>.online` (Shelly) oder
`sonoff.0.<Gerät>.alive` (Tasmota). **Nicht erreichbar bei** „automatisch“ versteht UNREACH = true und online/alive =
false als nicht erreichbar.

Während der Unterbrechung heisst der Status „Unterbrochen“, es kommt kein „fertig“, und die Zeit zählt nicht zur
Laufzeit. Kommt die Steckdose zurück, läuft derselbe Lauf weiter. Nach **Stromausfall: Lauf höchstens unterbrochen**
(Reiter Allgemein, Standard 720 Minuten, pro Gerät änderbar) endet der Lauf als Abbruch; 0 schaltet die Erkennung ab.

**Lebenszeichen-Abfrage (Homematic IP)**: Eine HmIP-Zentrale merkt von sich aus nicht, dass eine Steckdose keinen
Strom mehr hat. Im Test blieb UNREACH nach dem Ausstecken über 30 Minuten auf false, auch mit wenigen ausgelassenen
Statusmeldungen. Erst wenn die Zentrale etwas an die Steckdose sendet und keine Antwort bekommt, setzt sie UNREACH,
nach etwa 40 Sekunden. Genau das nutzt die **Lebenszeichen-Abfrage**: Schweigt die Steckdose während eines Laufs
5 Minuten, schreibt der Adapter den **Abfrage-Wert** in den gewählten Datenpunkt, danach alle 5 Minuten, solange die
Stille anhält. Bei laufenden Meldungen und in Pausen fragt er nicht.

Der Datenpunkt darf nichts schalten. Bei der HmIP-PSM(-CH) eignet sich ein virtueller Kanal, z. B.
`hm-rpc.1.<Seriennr>.5.STATE` mit dem Wert `false`: Die drei virtuellen Kanäle 3–5 sind ab Werk mit ODER verknüpft,
Kanal 3 hält das Relais, ein `false` auf Kanal 5 ändert nichts. Ganz sicher wird es, wenn man in der CCU bei Kanal 5
die Logikverknüpfung auf „inaktiv“ stellt. Der Adapter schlägt so einen Kanal unter dem Feld vor ([Einfügen]),
übernimmt ihn aber nicht mit „Alle Vorschläge übernehmen“. Den Schalt-Datenpunkt lehnt er als Abfrage ab. Die Abfrage
wirkt nur zusammen mit dem Datenpunkt **Erreichbarkeit**.

War der ganze ioBroker aus, rechnet der Adapter nach dem Start die Zeit heraus, in der er aus war (ab 3 Minuten).
Lief die Maschine in dieser Zeit weiter, wird die Laufzeit etwas zu kurz. Der Verbrauch stimmt, wenn ein Energiezähler
eingetragen ist.

**Verlorene Meldungen (schwacher Funk)**: Funk-Steckdosen wie die HmIP-PSM schicken Leistung und Energiezähler in
einer Meldung. Bei schwachem Empfang und Störungen durch Motor oder Heizstab gehen solche Meldungen verloren, oft
gerade in den Phasen mit viel Leistung (Heizen, Schleudern). Ohne Gegenmittel sieht der Adapter dann nur die ruhigen
Werte und meldet zu früh „fertig“. Mit eingetragenem **Energiezähler** und dem Haken **Energiezähler für die
Ende-Prüfung nutzen** (Standard: an) gilt:

- Kommt nach einer Lücke wieder eine Meldung, rechnet der Adapter aus dem Zählerstand die mittlere Leistung in der
  Lücke aus. Liegt sie über „Ende unter“ und ist der Zähler um mindestens 1 Wh gestiegen, lief das Gerät noch. Das
  Ende wird verschoben, im Log steht „Still running: energy meter +… Wh …“.
- Ist „Ende bestätigen nach“ abgelaufen, die letzte Meldung aber älter als 3 Minuten und das Gerät noch eingeschaltet
  (Leistung mindestens „Aus unter“), wartet der Adapter auf die nächste Meldung. Erst ihr Zählerstand entscheidet. Nach
  spätestens 30 Minuten meldet er trotzdem „fertig“.
- Der Verbrauch in den Lücken zählt zum Lauf.

Als Faustregel für den Empfang gelten (RSSI in der CCU, keine offiziellen Werte): −20 bis −60 dBm ausgezeichnet,
−61 bis −75 gut, −76 bis −85 befriedigend, −86 bis −95 kritisch. Besser wird es mit einem netzbetriebenen HmIP-Gerät
als Router dazwischen („Gerät dient als Router“) oder mit der Zentrale näher am Gerät.

**Strom sparen (optional)**: Mit **Ausschalten über** und **Ausschalten nach (min)** schaltet der Adapter die
Steckdose aus, wenn das Gerät so lange im Status „Aus“ war, also unter „Aus unter“. Während eines Laufs, einer Pause,
im Standby, bei „fertig“ und während eines Lernlaufs schaltet er nie. Kurz vor dem Schalten liest er die Leistung noch
einmal; ist sie gestiegen, beginnt die Zeit von vorn. Pro Aus-Phase schaltet er einmal. Mit eingetragenem
Schalt-Datenpunkt merkt er, wenn die Steckdose wieder eingeschaltet wird, und zählt dann neu. Das Ausschalten löst
keine Pause aus, weil kein Lauf aktiv ist.

Wieder einschalten muss man selbst, per App, Taste an der Steckdose oder Skript. Ohne Strom kann die Maschine keinen
Lauf melden. Bei der HmIP-PSM(-CH) ist Kanal 3 der übliche Schaltkanal (`hm-rpc.1.<Seriennr>.3.STATE`, Wert `false`);
der Adapter schlägt ihn vor, übernimmt ihn aber nicht mit „Alle Vorschläge übernehmen“. Derselbe Datenpunkt wie die
Lebenszeichen-Abfrage wird abgelehnt. Eine Meldung gibt es nur, wenn bei **Steckdose aus** Sprache oder Nachricht
angehakt ist; im Log steht es immer.

**Abbruch**: Mit **Abbruch erkennen** gilt ein Lauf als abgebrochen, wenn das Gerät nach weniger als der Hälfte der
typischen Laufzeit ausgeschaltet wird.

**Erinnerung und Quittieren**: Nach „fertig“ erinnert der Adapter, bis das Gerät ausgeschaltet oder `control.confirm`
gesetzt wird, z. B. mit einem vis-Knopf oder einer Alexa-Routine. Steht **Fertig-Status beenden** auf „manuell“, zählt
nur `control.confirm`, und das Ausschalten wird ignoriert.

### Stromausfall und Probleme mit Steckdosen

Die folgenden Punkte stammen aus Tests mit der HmIP-PSM-CH (Firmware 2.22.8) an einer Waschmaschine. Bei anderen
Messsteckdosen und Aktoren (Shelly, Tasmota, andere HmIP-Geräte) kann Ähnliches vorkommen; getestet ist das nicht.

**Nach dem Wiedereinstecken ist das Relais aus.** Bei der HmIP-PSM steht die „Aktion bei Spannungszufuhr“ ab Werk
auf „Aus“. Kam der Strom während eines Laufs zurück, sieht der Adapter danach eine Pause, bis jemand die Steckdose
einschaltet. Steht die Aktion in der CCU auf „Ein“, läuft der Lauf direkt weiter.

**Der Energiezähler beginnt nach einem Stromverlust bei 0.** Der Adapter merkt das (Zähler kleiner als beim Start)
und rechnet den Verbrauch dieses Laufs dann aus den gemeldeten Leistungswerten. Er ist damit nur so genau wie diese
Werte.

**Die Steckdose misst, schickt aber keine Leistung mehr.** Nach einem harten Stromausfall unter Last hat die
HmIP-PSM-CH im Test weiter gemessen (der Zähler stieg), aber keine Leistungsänderungen mehr geschickt, nur noch beim
Schalten. Neustart der Steckdose und neue Einstellungen halfen nicht sofort, Relais aus und wieder ein half nach
etwa 15 Minuten. Für den Adapter ist der Lauf in dieser Zeit unsichtbar, oder er meldet „fertig“, weil der letzte
Wert unter „Ende unter“ lag. Mit eingetragenem Energiezähler fängt die Ende-Prüfung (siehe „Verlorene Meldungen“)
einen Teil davon ab.

**Die Strommessung kann kaputtgehen.** Beim Aus- und Einstecken unter induktiver Last (Motor) können Spannungsspitzen
den Messteil der Steckdose zerstören. Dann zeigt sie 0 mA und 0 W, obwohl die Spannung (etwa 230 V) stimmt.

**So unterscheidet man die beiden Fälle:** die Steckdose aus- und wieder einschalten, bei der HmIP-PSM kommt der
Energiezähler mit der Schaltmeldung.

- Zähler gestiegen, während das Gerät lief: Die Messung ist in Ordnung, nur das Senden hängt.
- Zähler bleibt stehen, obwohl das Gerät lief: Die Messung ist defekt.

Eine Anzeige von 0 W direkt nach dem Einstecken stammt oft noch aus der Startmeldung mit Relais aus und sagt
nichts über die Messung.

## Geräte ohne Messsteckdose

Beim Gerät unter **Erkennung über** „Status-Datenpunkt des Geräts“ wählen, z. B. für HomeConnect (Bosch, Siemens, Neff,
Gaggenau) `…BSH_Common_Status_OperationState`. Pro Zustand steht eine Liste von Werten, durch Komma getrennt.
Verglichen wird der ganze Wert oder der letzte Teil nach dem Punkt, Gross- und Kleinschreibung egal:

| Zustand | Vorgabe (HomeConnect) | Wirkung |
|---|---|---|
| läuft | Run | Start bzw. weiter nach Pause |
| Pause | Pause, ActionRequired | Pause |
| fertig | Finished | Ende |
| abgebrochen | Aborting, Error | Abbruch |
| aus / ausgeräumt | Inactive, Ready, Off | nach „fertig“: erledigt; während des Laufs: Abbruch |

Mit **Restzeit vom Gerät** (z. B. `…BSH_Common_Option_RemainingProgramTime`, in Sekunden oder Minuten) kommen Restzeit,
Fortschritt und „bald fertig“ vom Gerät. Ohne Messsteckdose gibt es keine Schwellwerte und keinen Lernlauf, und den
Verbrauch liefert nur ein eingetragener Energiezähler. Meldungen, Erinnerungen, Pausen und Statistik funktionieren
gleich wie mit Steckdose.

## Datenpunkte

Pro Gerät unter `appliance-monitor.0.<gerät>.`:

| Datenpunkt | Inhalt |
|---|---|
| `status` | off, standby, running, paused, interrupted, finished, aborted |
| `statusText` | derselbe Status als Text (Reiter Texte) |
| `running`, `paused`, `finished`, `unreachable` | true/false |
| `lastEvent`, `lastEventAt` | letztes Ereignis (start, pause, resume, outage, outageEnd, end, abort, soon, reminder, plugOff, done) und Zeitpunkt |
| `lastMessage` | zuletzt gesendeter Text |
| `power` | aktuelle Leistung |
| `runtime`, `runtimeText` | Laufzeit in Minuten bzw. als Text |
| `remaining`, `remainingText`, `progress`, `estimatedEnd` | Restzeit, Fortschritt in %, voraussichtliches Ende |
| `startedAt`, `endedAt` | Zeitpunkte des letzten Laufs |
| `energyRun`, `costRun` | Verbrauch und Kosten des letzten Laufs |
| `stats.*` | Anzahl Läufe, Verbrauch und Kosten gesamt, typische Laufzeit, Verlauf als JSON, HTML und Tabelle für vis |
| `suggestions.*` | Schwellwert-Vorschläge und Lernlauf-Ergebnis |
| `control.confirm` | quittieren (ausgeräumt) |
| `control.pause` | Pause von Hand |
| `control.mute` | Meldungen dieses Geräts stumm |
| `control.learn` | Lernlauf starten oder stoppen |
| `control.resetStats` | Statistik löschen |

Für alle Geräte zusammen:

| Datenpunkt | Bedeutung |
|---|---|
| `summary.text` | Zusammenfassung als Text, z. B. „Waschmaschine läuft, noch ca. 25 min, Tumbler ist fertig“ |
| `summary.anyRunning` | true, solange irgendein Gerät läuft |
| `summary.anyFinished`, `summary.finishedNames` | true, wenn ein Gerät fertig und noch nicht ausgeräumt ist; Namen mit Komma getrennt |
| `summary.anyAborted`, `summary.abortedNames` | true, wenn ein Gerät abgebrochen hat und noch nicht ausgeschaltet oder quittiert ist; Namen |
| `summary.anyPaused`, `summary.pausedNames` | true, wenn ein Gerät pausiert oder unterbrochen ist (Stromausfall); Namen |

Damit braucht ein Skript für mehrere Geräte nur einen Auslöser, z. B. Flurlampe rot bei `summary.anyAborted` = true.

### Ausgaben ein- und ausschalten

Pro eingerichteter Ausgabe legt der Adapter einen Schalter an (true = wird benutzt):

- `outputs.alexa`, `outputs.sayit`, `outputs.fully`, `outputs.awtrix`, `outputs.whatsapp`, `outputs.pushover` … für
  einen ganzen Dienst,
- `outputs.<dienst>_<name>`, z. B. `outputs.whatsapp_anna`, für eine Empfänger-Zeile mit Namen.

Damit lässt sich z. B. aus vis oder einer Alexa-Routine WhatsApp für eine Person abschalten, solange sie im Urlaub
ist. Was eingerichtet ist, bestimmen weiterhin die Einstellungen. Schalter von Ausgaben, die es nicht mehr gibt,
löscht der Adapter beim Start.

## Verlaufsliste für vis

`stats.historyHtml` enthält die letzten Läufe eines Geräts als fertige Liste. In vis-2 genügt ein Widget
„basic – HTML“ mit dem Inhalt `{appliance-monitor.0.waschmaschine.stats.historyHtml}`. Die Liste bringt ihr Aussehen
selbst mit, ein eigener CSS-Block in vis ist nicht nötig.

Über der Tabelle stehen die Filterknöpfe Alle, Abgeschlossen und Abbruch, jeweils mit der Anzahl Läufe, und ein
Suchfeld. Es zeigt nur Zeilen, in denen der getippte Text vorkommt, z. B. `05.12` oder `14:`. Abgebrochene Läufe
sind rot markiert. Ein Klick auf einen Spaltentitel sortiert absteigend (▼), der zweite aufsteigend (▲), der dritte
wieder nach Datum, neueste zuerst.

Eingestellt wird alles im Reiter **Allgemein**, Abschnitt **Anpassung HTML-Liste**:

| Bereich | Inhalt |
|---|---|
| Inhalt | Anzahl Läufe, Text bei leerer Liste, Währung bei den Kosten |
| Spalten | Name jeder Spalte und ob sie angezeigt wird. Standard: Datum, Start, Ende, Dauer, kWh, Kosten. Die Spalte Abbruch (✖) ist aus. |
| Bedienung | Filterknöpfe, Suchfeld und Sortieren einzeln ein- und ausschalten, Beschriftung der Knöpfe |
| Aussehen | Farben, Schriftgrösse und -stil, Innenabstände, Zeilenhöhe, Trennlinie, Ausrichtung pro Spalte |
| Eigenes CSS | eigene Regeln, die der Adapter an die Liste anhängt |

Leere Felder nehmen den Standard. Nach dem Speichern schreibt der Adapter die Listen neu.

Zwei Haken bestimmen, welches CSS mitkommt:

| Stil mitliefern | Eigenen Stil mitliefern | Ergebnis |
|---|---|---|
| an | aus | eingebautes Aussehen |
| an | an | eingebautes Aussehen, das eigene CSS ergänzt oder überschreibt einzelne Regeln |
| aus | an | nur das eigene CSS |
| aus | aus | nur die Tabelle, das Aussehen kommt aus vis |

So lässt sich ein ganz eigenes Aussehen im Adapter pflegen, ohne CSS im vis-Editor. Die Regeln, die Filterknöpfe und
Suchfeld zum Funktionieren brauchen, liefert der Adapter immer mit. Ohne eingebautes Aussehen bekommen die Knöpfe
einen einfachen Rahmen, der gewählte ist fett und unterstrichen.

Die Klassen für eigenes CSS: `.apm-list` (alles), `.apm-bar` (Knöpfe, gewählter Knopf: `input:checked+label`),
`.apm-search`, `.apm-tbl` (Tabelle), `tr.apm-done` und `tr.apm-abort`, für die Spalten `.apm-c-date`,
`.apm-c-start`, `.apm-c-end`, `.apm-c-duration`, `.apm-c-energy`, `.apm-c-cost` und `.apm-c-aborted`, bei leerer
Liste `td.apm-empty`.

Beispiel für ein helles, ganz eigenes Aussehen („Stil mitliefern“ aus, „Eigenen Stil mitliefern“ an):

```css
/* Rahmen der Liste */
.apm-list { font-family: Arial, sans-serif; color: #1f2d3d; background: #f4f7fa; padding: 10px; border-radius: 10px; height: 100%; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box; }

/* Filterknöpfe und Suchfeld */
.apm-bar { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0; }
.apm-bar label { padding: 6px 14px; border: 1px solid #2b7bb9; border-radius: 20px; color: #2b7bb9; background: #fff; font-size: 15px; text-decoration: none; font-weight: 400; }
.apm-bar input:checked + label { background: #2b7bb9; color: #fff; text-decoration: none; }
.apm-bar label.apm-l-abort b { color: #d64545; }
.apm-bar input:checked + label b { color: #fff; }
.apm-search { margin-left: auto; padding: 6px 12px; border: 1px solid #b8c4d0; border-radius: 20px; font-size: 15px; }

/* Tabelle mit fester Kopfzeile beim Scrollen */
.apm-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; }
.apm-tbl { width: 100%; border-collapse: collapse; font-size: 15px; font-variant-numeric: tabular-nums; }
.apm-tbl th { position: sticky; top: 0; background: #2b7bb9; color: #fff; text-align: left; padding: 8px 12px; font-weight: 600; }
.apm-tbl td { padding: 8px 12px; border-bottom: 1px solid #dde4ea; background: #fff; }

/* Streifen (die js-Klassen stimmen auch nach dem Filtern) */
.apm-tbl tbody tr:nth-child(even) td, .apm-js .apm-tbl tbody tr.apm-even td { background: #eef3f7; }
.apm-js .apm-tbl tbody tr.apm-odd td { background: #fff; }

/* Spalten */
.apm-tbl .apm-c-energy, .apm-tbl .apm-c-cost { text-align: right; }
.apm-tbl .apm-c-aborted { text-align: center; }
.apm-tbl td.apm-c-date { color: #6b7b8c; }

/* Abgebrochene Läufe, Sortierpfeil, leere Liste */
.apm-tbl tr.apm-abort td { color: #d64545; }
.apm-tbl tr.apm-abort td:first-child { box-shadow: inset 4px 0 0 #d64545; }
.apm-tbl th .apm-arrow { margin-left: 4px; font-size: .8em; }
.apm-tbl td.apm-empty { text-align: center; font-style: italic; color: #6b7b8c; }
```

Jede Regel beginnt mit `.apm-…`, weil der Stil auf der ganzen vis-Seite gilt. Ein `<` im CSS entfernt der Adapter.

Die Filterknöpfe funktionieren allein mit CSS. Suchfeld und Sortieren brauchen ein kleines Skript in der Liste; vis-2
führt es aus. Läuft es nicht, bleibt das Suchfeld ausgeblendet und die Liste ist nach Datum sortiert.

`stats.historyTable` liefert dieselben Läufe als JSON für Tabellen-Widgets, immer mit allen Spalten.

## Anknüpfen mit Skript oder Szene

Was über eine Meldung hinausgeht, gehört in ein Skript, eine Szene oder Blockly. Die Datenpunkte des Adapters sind
dafür gemacht.

Flurlampe grün, solange ein Gerät fertig ist (JavaScript-Adapter; die Datenpunkte der Lampe sind ein Beispiel):

```js
on({ id: 'appliance-monitor.0.summary.anyFinished', change: 'ne' }, obj => {
    setState('hue.0.Flur.on', obj.state.val);
    if (obj.state.val) {
        setState('hue.0.Flur.hue', 120);
    }
});
```

Dasselbe als Blockly: Der Block „Falls Objekt“ (Kategorie Trigger) reagiert auf
`appliance-monitor.0.summary.anyFinished`, „wurde geändert“. Darin setzt „steuere“ (Kategorie System)
`hue.0.Flur.on` auf den Block „Wert“ aus der Kategorie Trigger. Darunter prüft „falls“ (Kategorie Logik) denselben
Wert und setzt mit einem zweiten „steuere“ `hue.0.Flur.hue` auf 120.

Zum Übernehmen: im Blockly-Editor über das Import-Symbol in der Werkzeugleiste diesen Text einfügen und danach die
Datenpunkte der eigenen Lampe wählen.

```xml
<xml xmlns="https://developers.google.com/blockly/xml">
  <block type="on_ext" x="20" y="20">
    <mutation xmlns="http://www.w3.org/1999/xhtml" items="1"></mutation>
    <field name="CONDITION">ne</field>
    <field name="ACK_CONDITION"></field>
    <value name="OID0">
      <shadow type="field_oid">
        <field name="oid">appliance-monitor.0.summary.anyFinished</field>
      </shadow>
    </value>
    <statement name="STATEMENT">
      <block type="control">
        <mutation xmlns="http://www.w3.org/1999/xhtml" delay_input="false"></mutation>
        <field name="OID">hue.0.Flur.on</field>
        <field name="WITH_DELAY">FALSE</field>
        <value name="VALUE">
          <block type="on_source">
            <field name="ATTR">state.val</field>
          </block>
        </value>
        <next>
          <block type="controls_if">
            <value name="IF0">
              <block type="on_source">
                <field name="ATTR">state.val</field>
              </block>
            </value>
            <statement name="DO0">
              <block type="control">
                <mutation xmlns="http://www.w3.org/1999/xhtml" delay_input="false"></mutation>
                <field name="OID">hue.0.Flur.hue</field>
                <field name="WITH_DELAY">FALSE</field>
                <value name="VALUE">
                  <block type="math_number">
                    <field name="NUM">120</field>
                  </block>
                </value>
              </block>
            </statement>
          </block>
        </next>
      </block>
    </statement>
  </block>
</xml>
```

Dasselbe ohne Skript mit dem Szenen-Adapter: eine Szene „Flur grün“ mit dem Auslöser
`appliance-monitor.0.summary.anyFinished` = true und eine Szene „Flur aus“ mit demselben Auslöser = false.

Blinken lässt man eine Lampe am besten mit ihrem eigenen Effekt (Hue „alert“, Tasmota „Scheme“, Shelly-Effekte)
statt mit schnellem Ein- und Ausschalten über Skript.

Weitere Auslöser:

| Wofür | Datenpunkt |
|---|---|
| etwas tun, wenn ein bestimmtes Gerät fertig ist | `<gerät>.lastEvent` = end |
| Hinweis im vis, solange ausgeräumt werden muss | `<gerät>.finished` |
| Anzeige „läuft noch 25 min“ | `summary.text` oder `<gerät>.remainingText` |
| Fortschrittsbalken | `<gerät>.progress` |
| ausgeräumt per Knopf oder Alexa-Routine | `<gerät>.control.confirm` = true |

Bedingungen wie Anwesenheit, Uhrzeit oder Dunkelheit, das Zurücksetzen nach „ausgeräumt“ und das Wiederherstellen
des vorherigen Lampenzustands erledigt das Skript bzw. die Szene.

### Apple Home und Google Home

Der Adapter spricht nicht direkt mit Apple Home oder Google Home. Über die `summary`-Datenpunkte und die
Geräte-Datenpunkte lassen sich die Meldungen aber dort anzeigen.

**Apple Home** (Adapter yahka): In yahka ein Gerät anlegen, z. B. „Wäsche fertig“, als **Kontaktsensor** mit
`appliance-monitor.0.summary.anyFinished` als Wert für „ContactSensorState“ (true = 1 = offen, je nach yahka-Version
mit Umrechnung). In der Home-App dann für diesen Sensor die Mitteilungen einschalten. iPhone und Apple Watch melden,
sobald der Sensor „offen“ ist. Nicht getestet. Genauso geht es mit `summary.anyAborted` oder `<gerät>.running`. Eine Sprachausgabe auf dem HomePod geht so nicht:
Apple bietet keinen Weg, einen frei gewählten Text von aussen ansagen zu lassen.

**Google Home**: Die Nest-Lautsprecher sprechen über SayIt (siehe [Sprachausgabe](#sprachausgabe)). Für die Google
Home App gibt man die Datenpunkte über den Adapter iot (ioBroker.pro) frei, z. B. `summary.anyFinished` als Sensor. Ob
und wie die App darüber benachrichtigt, hängt von Google ab und ist nicht getestet.

Auf dem Handy kommen Meldungen zuverlässiger über die Nachrichtendienste, auf dem iPhone z. B. Pushover (Priorität 1
kommt auch in der Ruhezeit des Handys), Telegram, WhatsApp oder Signal.

## Entwickeln

Bauen, Tests und Veröffentlichen beschreibt [DEVELOPMENT.md](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/DEVELOPMENT.md) (Englisch).

Änderungen: siehe [Changelog](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/README.md#changelog).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.11

- Fields "Off below" and "End below" no longer wait forever for readings when the appliance drops to 0 W right after
  the end (nothing to measure, any value fits); they now show ✅ with that reason
- Learning-run hint reads "measured after the end: 0.7 W" so the measurement is not mistaken for a value to enter
- README: every message service needs its ioBroker adapter installed (`email`, `whatsapp-cmb` …)
- Decimal values can be typed into the power fields (W), the electricity price and the maximum pause: the admin's number
  field deleted the decimal point while typing (0.7 became 7), these fields are now plain text fields; comma or point
  both work

### 0.3.10

- Compact mode allowed (the adapter can run inside the js-controller process)
- Type checking of the JavaScript sources with TypeScript (`npm run check`, also in GitHub Actions); typed adapter settings
- Datapoint suggestions (energy meter, switch, reachability) search only next to the power datapoint: its folder, then one
  folder up with the device name in the datapoint name; aliases are followed to their target device. Deeply nested
  structures (e.g. `alias.0.House.Floor.Room.Dryer.Power`) no longer get datapoints of other devices suggested; if nothing
  fits, the hint says so

### 0.3.9

- Log messages are always in English (before: German with German system language)
- Objects that are no longer used but have custom settings (history, InfluxDB, SQL …) are kept, with a warning in the log
- Values of other adapters are only used when confirmed (`ack`); values from `0_userdata.0` and `javascript` are
  taken as they are
- Time values from the settings are limited to what a timer can hold (about 24.8 days)
- Names of `info` and `info.connection` are updated on start
- German guide moved to `doc/de`, development notes to `DEVELOPMENT.md`; note on AI assistance in the README

### 0.3.8

- Datapoint names in all 11 languages (before only English and German)
- Suggestion datapoints start with 0 instead of null, `progress` has the role `value` instead of `level` (it is
  read-only); existing installations are updated on start

### 0.3.7

- Datapoint `status` now has the role `text` instead of `state` (every state needs a valid role); existing
  installations are updated on start

### 0.3.6

- Releases are now published from GitHub with provenance (npm trusted publishing)
- The news list in io-package.json only contains versions available on npm

### 0.3.5

- "Off below": the sensible range also fits appliances that draw a little power while switched off (e.g. 0.2 W)

### 0.3.4

- Admin: times under the threshold fields (ranges, suggestions, reasons) are shown in seconds like the fields themselves,
  so you can compare them directly
- "Off below" no longer calls a correct value too high because of single readings while the appliance switches off

### 0.3.3

- Admin: fields without a threshold suggestion now show whether the value fits the collected data – ✅ with the
  sensible range, ℹ️ outside of it, ⏳ while there are not enough runs yet. The range never starts at the raw
  measurement, so it does not tempt you to set a too tight value

### 0.3.2

- Admin: input fields share a row evenly – one field takes the full width, two take half each, three a third, four a
  quarter; on narrow screens they wrap to two per row or one. Buttons and the per-event rows keep their layout
- Hidden fields no longer leave an empty gap
- Labels and hints of the emoji, status value, sound and priority fields are now translated

### 0.3.1

- Admin: the section "Detection" is sorted by status with subheadings (off and standby, running, pause, finished,
  after "finished", aborted); **Max. pause**, **End “finished” state** and **Detect abort** moved there, the section
  "Reminder" keeps the reminder fields
- Power saving hint names the field "Off below (W)" instead of a "standby power" that does not exist

### 0.3.0

- First public release
- Detects start, pause, end and abort of appliances from the power of a smart plug (or from a status datapoint)
- Voice output (Alexa, SayIt, Fully Kiosk Browser, Awtrix) and messages (WhatsApp, Telegram, Signal, Pushover,
  Pushsafer, ntfy, e-mail, Matrix, Discord) with quiet times and recipient tables
- Learning run and threshold suggestions, energy and cost per run, history as JSON, table and HTML list for vis
- Power outage detection, liveness check and optional power saving at the plug
- Admin in 11 languages; texts the adapter creates follow the system language (German or English)

## License

MIT License

Copyright (c) 2026 Kespri <kespri@protonmail.com>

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