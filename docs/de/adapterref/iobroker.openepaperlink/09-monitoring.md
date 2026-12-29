---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Überwachung

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md) | Weiter:
[Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)

Der Adapter beobachtet Access Points und Etiketten. Er warnt im Log und in den Benachrichtigungen von ioBroker, wenn

- ein Access Point abstürzt,
- sein Funkmodul offline bleibt,
- ein Access Point nicht erreichbar ist,
- sich an einem Access Point kein Etikett mehr meldet,
- ein einzelnes Etikett still bleibt oder
- die Batterie eines Etiketts schwach ist.

Einrichten musst du nichts. Die Schalter stehen im Reiter **Überwachung** der Instanzeinstellungen. Auf Wunsch schickt
der Adapter die Meldungen selbst über einen Melder-Adapter wie Telegram ([Eigene Nachrichten](#eigene-nachrichten)).
Zu jedem Etikett schätzt er, wie lange die Batterie noch hält ([Batterie-Prognose](#batterie-prognose)), und prüft den
Funk ([Funk-Check](#funk-check)).

![Reiter "Überwachung"](../../docs/images/de/monitoring.png)

| Feld | Vorgabe | Bedeutung |
|---|---|---|
| Warnen, wenn sich an einem AP kein Etikett meldet (min nach dem erwarteten Check-in, 0 = automatisch, -1 = aus) | 0 | Puffer nach dem erwarteten Check-in, siehe unten |
| Hinweis auf neue Firmware (GitHub) | aus | einmal am Tag nach neuer Firmware fragen |

## Benachrichtigungen

Diese Ereignisse gehen an das Benachrichtigungssystem von ioBroker (Glocke im Admin), eine Meldung je Ereignis:

| Kategorie | Wann |
|---|---|
| Kein Etikett meldet sich (`apNoCheckin`) | Alle beobachteten Etiketten eines AP sind überfällig. |
| Access Point abgestürzt (`apCrash`) | Ein AP ist nach einem Absturz neu gestartet. |
| Funkmodul nicht online (`apRadioDown`) | Das Funkmodul eines AP ist länger als 10 min nicht online. |
| Ein Etikett meldet sich nicht (`tagNoCheckin`) | Ein Etikett bleibt still, während andere am selben AP sich melden. |
| Batterie schwach (`tagLowBattery`) | Die Spannung eines Etiketts liegt unter der Grenze aus dem Reiter **Verbindung** (einmal je Vorfall). |
| Access Point nicht erreichbar (`apUnreachable`) | Der Adapter erreicht einen AP länger als die eingestellte Frist nicht (Vorgabe 10 min). |
| KI-Bild braucht Aufmerksamkeit (`aiImage`) | Siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md#fehler). |

Der Adapter `notification-manager` kann sie weiterleiten, etwa an Telegram (Scope `openepaperlink`). Hinweis:
`notification-manager` entfernt eine Meldung nach dem Weiterleiten aus dem Admin, und `telegram` stellt sie nur Nutzern
mit eingeschalteten Systemmeldungen zu; sonst geht sie ohne Fehler verloren. Einfacher ist der eigene Versand des Adapters
(nächster Abschnitt).

## Eigene Nachrichten

Im Abschnitt **Meldungen** des Reiters **Überwachung** wählst du den **Meldeweg**:

- **Nur ioBroker-Benachrichtigungen** (Vorgabe): wie oben, der Adapter sendet nichts nach außen.
- **Eigene Nachrichten über einen Melder-Adapter**: Der Adapter schickt die Meldungen selbst über eine Instanz von
  `telegram`, `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` oder `gotify`.

![Abschnitt "Meldungen"](../../docs/images/de/monitoring-messages.png)

| Feld | Vorgabe | Bedeutung |
|---|---|---|
| Melder-Instanz | leer | Instanz des Melder-Adapters |
| Empfänger | leer | Format des Melder-Adapters; bei Telegram der Vorname, der Benutzername nur, wenn die Telegram-Instanz Benutzernamen verwendet; leer: alle Empfänger des Melder-Adapters |
| Zusätzlich ioBroker-Benachrichtigungen | an | Die Glocke bekommt die Meldungen weiter |
| Batterie schwach, Etikett meldet sich nicht, Probleme der Access Points | an | Ereignisse einzeln abschaltbar, auch für die Glocke |
| Wieder da (nur eigene Nachrichten) | an | Eine Nachricht, wenn ein Vorfall vorbei ist |
| AP nicht erreichbar nach (min) | 10 | Frist für "AP nicht erreichbar", 3 bis 120 |
| Höchstens Nachrichten je Stunde | 6 | 1 bis 30 |
| Batterie-Meldungen nachts zurückhalten | an, 22:00 bis 07:00 | Batterie-Meldungen aus der Nachtruhe kommen an ihrem Ende |

Mit **Testnachricht senden** prüfst du Instanz und Empfänger, auch vor dem Speichern. Darunter steht die Zahl der
laufenden Vorfälle.

Regeln:

- **Eine Nachricht je Vorfall** und, mit **Wieder da**, eine, wenn er vorbei ist. Ein Neustart des Adapters wiederholt
  nichts. Beim Einschalten des eigenen Versands und bei einem neuen Empfänger kommt einmal eine Sammelnachricht mit den
  laufenden Vorfällen.
- Ereignisse einer Minute gehen zusammen in einer Nachricht hinaus, höchstens 1000 Zeichen. Über der Grenze je Stunde
  warten sie auf die nächste Stunde; nach 24 Nachrichten am Tag geht nichts mehr hinaus bis Mitternacht.
- Ein Etikett oder AP, das an einem Tag mehr als dreimal kommt und geht, meldet bis zum nächsten Tag nur noch in die Glocke.
- **AP nicht erreichbar** kommt nach der Frist, nicht beim nächtlichen Neustart des AP (rund 1 min). Solange ein AP nicht
  erreichbar ist, kommen keine Einzelmeldungen seiner Etiketten.
- **Batterie schwach** gilt als vorbei, wenn die Spannung 48 h lang mindestens 0,1 V über der Grenze liegt, oder sofort
  nach einem Batteriewechsel. Etiketten, die ihre Spannung in Stufen melden (M2), messen höchstens "mindestens 2,6 V"; für
  sie nimmt die Überwachung höchstens 2,55 V als Grenze.
- Nachrichten nennen das Etikett mit Namen, nur ohne Namen mit MAC. IP-Adressen und Hostnamen stehen nie darin. Ein AP
  ohne eigenen Schlüssel (Schlüssel aus der Adresse) heißt darin nach seiner Zeile in der Liste der APs, etwa "AP 1".
- Läuft der Melder-Adapter nicht, wartet eine Nachricht bis zu 15 min. Lehnt er sie ab, warnt der Adapter einmal je
  Stunde im Log und versucht es nicht erneut.

Beispiele:

```
Etikett Pinnwand (AP nord): Batterie schwach, 2,35 V (Grenze 2,4 V). Bald wechseln.
AP nord: nicht erreichbar seit 14:02.
Wieder da: AP nord wieder erreichbar (nach 12 min).
```

Mit `notification-manager` und **Zusätzlich ioBroker-Benachrichtigungen** kommen Meldungen doppelt. Der Abschnitt zeigt
dann einen Hinweis: Glocke abschalten oder `notification-manager` für den Scope `openepaperlink` abbestellen.

Die Zahlen stehen auch in Datenpunkten: `info.monitorOpen` (laufende Vorfälle), `info.monitorSentToday` (Nachrichten
heute), `info.monitorLastMessage` (Zeit und Text der letzten Nachricht, ohne Empfänger).

## Kein Etikett meldet sich an einem AP

Ein Etikett ist an einem Access Point überfällig, wenn dessen Uhr nach dem erwarteten Check-in plus Puffer steht.
Automatisch ist der Puffer die längste Schlafzeit laut AP + 5 min, mindestens 10 min. Erwartet ist der Check-in, den der
AP mit der letzten Meldung genannt hat.

Sind alle beobachteten Etiketten überfällig, wird `aps.<schlüssel>.health.noCheckin` true, mit einer Warnung. Nur eine
neuere Meldung nimmt das zurück. Beobachtet sind die Etiketten, die sich in den letzten 24 h an dem AP gemeldet haben,
und die Etiketten, die sich seit ihrer letzten Meldung an diesem AP nirgends mehr gemeldet haben.
Etiketten, die zu einem anderen AP gewandert sind, zählen hier noch 24 h mit ihrer letzten Meldung; so fällt ein totes
Funkmodul auf.

## Ein einzelnes stilles Etikett

Meldet sich ein Etikett 60 min nach seinem erwarteten Check-in nicht (oder nach seinem üblichen Abstand, wenn der länger
ist, höchstens 24 h), während sich andere Etiketten seines AP weiter melden, wird `tags.<MAC>.status.noCheckin` true,
mit einer Warnung, einmal je Etikett bis zur nächsten Meldung. Häufige Gründe: Batterie leer, Etikett außer Reichweite,
Etikett an einem anderen AP angelernt.

Der Wert -1 im Feld "Warnen, wenn sich an einem AP kein Etikett meldet" schaltet beide Warnungen ab (AP und einzelnes
Etikett). Ein Wert in Minuten ersetzt nur den automatischen Puffer der AP-Warnung; die Einzelwarnung bleibt bei 60 min.

## Batterie-Prognose

Der Adapter zeichnet je Etikett einen Wert am Tag auf: Spannung am Tagesende, kleinste und größte Spannung, Temperatur
und Signal. Er zählt nur Meldungen, die das Etikett direkt an einen AP gegeben hat. Die Aufzeichnung liegt im Datenordner
der Instanz (`iobroker-data/openepaperlink.0/monitor/`, je Etikett höchstens 400 Tage und 64 KiB) und verschwindet mit
dem Etikett.

Das Ergebnis steht im Etikett-Dialog unter **Batterie und Funk**, auf der Karte in der Zeile **Prognose** ("etwa 5 Mon."
oder "wechseln") und in `tags.<MAC>.status.batteryForecast*`.

![Abschnitt "Batterie und Funk"](../../docs/images/de/battery-radio.png)

Wie der Adapter rechnet:

- Gerade durch die Tageswerte der letzten 90 Tage (Theil-Sen, Median aller paarweisen Steigungen), mit einer Spanne, die
  zu 80 % die wahre Steigung enthält. Die Zeit bis 2,2 V ist die Prognose, etwa "Hält noch etwa 5 Monate (3 bis 9)".
- Tage, deren Tiefsttemperatur mehr als 5 °C unter dem Median liegt, zählen nicht: Kälte senkt die Spannung vorübergehend.
- Eine Zahl gibt es erst nach 28 Tagen mit mindestens 14 Tageswerten, also frühestens vier Wochen nach dem Update. Davor
  steht "keine Aussage, zu wenig Verlauf".
- Ein **Batteriewechsel** ist ein Neustart des Etiketts mit mindestens 0,1 V mehr. Dann beginnt die Prognose neu. Steigt
  die Spannung ohne Neustart (Erholung nach Kälte), zeigt der Dialog nur "möglicher Wechsel".
- Die Gerade unterschätzt das steile Ende der Zellen. Die untere Zahl der Spanne ist die wichtigere.

Je Bauart:

| Bauart | Was das Etikett meldet | Anzeige |
|---|---|---|
| M3 (nRF) und BLE | Spannung in mV, ohne Last gemessen | Zahl mit Spanne und dem Zusatz "gemessen ohne Last, das Ende kommt oft plötzlich" |
| Chroma | Spannung in mV, unter etwa 2,65 V den Wert unter Last | Zahl mit Spanne über 2,65 V, darunter "Batterie im Grenzbereich" |
| M2 mit Spannungsstufen | nur sechs Stufen von 2,15 bis 2,6 V | Stufentext, keine Zahl |
| M2 mit UC8151 | nur "gut" (3,0 V) oder "schwach" (2,1 V) | "Batterie gut" oder "Batterie schwach" |

**Warum bei M2 keine Zahl:** Diese Etiketten melden nur Stufen, fast die ganze Laufzeit "mindestens 2,6 V". Zwischen der
ersten Stufe darunter und dem Ausfall liegen oft nur wenige Tage, weil die Spannung der Zelle am Ende steil fällt. Eine
Gerade durch die Stufen sagt deshalb nichts. Die Texte: 2,6 V "mindestens 2,6 V, kein Hinweis auf ein nahes Ende",
2,55 und 2,45 V "letzte Phase, Ersatz bereitlegen", 2,35 und 2,25 V "bald wechseln", 2,15 V "jetzt wechseln".

Die Endspannung 2,2 V stammt für Chroma aus dem Wiki von OpenEPaperLink; für M3 und BLE ist sie eine Annahme (gleiche
Zelle).

**Sicherung:** Die Sicherung von ioBroker (`iobroker backup`, ebenso die ioBroker-Sicherung von `backitup`) enthält den
Datenordner der Instanz nicht. Nach einer Wiederherstellung beginnt die Prognose von vorn, und die Überwachung meldet die
laufenden Batterie-Vorfälle einmal neu in die Glocke.

## Funk-Check

Der Wert `RSSI` misst das Etikett selbst, wenn es den AP hört. Der Funk-Check nimmt je Tag den Median der Meldungen (nur
Tage mit mindestens 12 Meldungen):

- **schlecht erreichbar**, wenn der Median an mindestens 3 der letzten 7 Tage unter -85 dBm liegt,
- wieder **gut**, wenn höchstens 1 Tag darunter liegt und der Median der 7 Tage mindestens -82 dBm beträgt,
- **keine Aussage** mit weniger als 3 brauchbaren Tagen.

Die Grenze -85 dBm ist dieselbe wie der Hinweis "weak signal" in der Weboberfläche des AP, kein gemessener Zusammenhang
mit Ausfällen; für Chroma (Sub-GHz) ist die Skala nicht geprüft. Ergebnis: `tags.<MAC>.status.signalCheck`, `weakSignal`, `rssiMedian`, im Dialog und auf der Karte
als "Funk schwach". Es gibt keine Nachricht dafür. Hilfe: ein anderer AP oder ein anderer Platz; den AP wechselst du im
Etikett-Dialog unter **Zeichnender AP**.

## Neustarts und Abstürze

Einen Neustart erkennt der Adapter an der Startzeit des AP, auch über einen stummen Verbindungsabbruch und einen
Neustart des Adapters hinweg. Den Grund liefern `/sysinfo` und das Log des AP (höchstens zweimal je Stunde gelesen).

- Ein **Absturz** (Panic, Watchdog, Brownout) setzt `health.crashed`, `lastCrash`, `lastCrashText` und `crashCount`, mit
  einer Warnung und einer Benachrichtigung.
- Nächtliche Neustarts, Neustarts auf Wunsch und Updates stehen nur im Log.
- Abstürze aus der Zeit, bevor der Adapter den AP kannte, meldet er nicht.
- Ist das **Funkmodul** länger als 10 min nicht online, wird `health.radioDown` true.

Im Modus "Abfrage" (Reiter **Verbindung**) fällt nur eine neue Absturz-Marke auf.

## Versionen

Firmware, Commit und Funkmodul-Version jedes AP liest der Adapter aus `/sysinfo`: beim Verbinden, nach einem Neustart,
wenn das Funkmodul wieder online meldet, und einmal je Stunde. Die Werte stehen in `aps.<schlüssel>.info.*`.

## Hinweis auf neue Firmware

Mit dem Schalter **Hinweis auf neue Firmware (GitHub)** (Vorgabe aus) fragt der Adapter einmal am Tag GitHub ohne
Zugangsdaten nach der neuesten Release (ohne Entwürfe und Vorabversionen) des im AP eingestellten Repositorys und nach
der Liste der Etikett-Firmware, zusammen drei Anfragen. GitHub sieht dabei die Adresse deines Hosts. Ergebnisse stehen
in `aps.<schlüssel>.update.*` und `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**Der Adapter lädt und spielt nie Firmware ein.** Das Update machst du selbst in der Weboberfläche des AP.