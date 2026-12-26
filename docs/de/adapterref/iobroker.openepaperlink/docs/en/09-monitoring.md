---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md
title: Überwachung
hash: 9OimYhYUNG0aum0IlSQd3Iw8i96226KahdB646EV7LI=
---
# Überwachung

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Zustände](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md) | Nächste:
[Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)

Der Adapter überwacht Access Points und Tags. Er warnt im Log und in den Benachrichtigungen von ioBroker, wenn

- ein Access Point abstürzt,
- sein Funkmodul offline bleibt,
- ein Access Point ist nicht erreichbar,
- kein Tag meldet sich mehr an einem Access Point an,
- ein einzelner Tag bleibt stumm, oder
- die Batterie eines Tags ist schwach.

Sie müssen nichts einrichten. Die Schalter finden Sie im Reiter **Monitoring** der Instanzeinstellungen. Wenn Sie möchten, versendet der
Adapter die Meldungen selbst über einen Messaging-Adapter wie Telegram
([Meldungen über einen Messaging-Adapter](#messages-through-a-messaging-adapter)). Für jeden Tag schätzt er, wie lange die
Batterie noch hält ([Batterieprognose](#battery-forecast)), und prüft das Funksignal ([Funkprüfung](#radio-check)).

![Reiter "Monitoring"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/monitoring.png)

| Feld                                                                                                      | Standard | Bedeutung                                       |
| --------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------- |
| Warnen, wenn kein Tag an einem AP meldet (Minuten nach der erwarteten Meldung, 0 = automatisch, -1 = aus) | 0        | Puffer nach der erwarteten Meldung, siehe unten |
| Hinweis auf neue Firmware (GitHub)                                                                        | aus      | einmal täglich nach neuer Firmware fragen       |

## Benachrichtigungen

Diese Ereignisse gehen an das Benachrichtigungssystem von ioBroker (Glocke im Admin), eine Nachricht pro Ereignis:

| Kategorie                                       | Wann                                                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Kein Tag meldet sich (`apNoCheckin`)            | Alle überwachten Tags eines AP sind überfällig.                                                         |
| Access Point abgestürzt (`apCrash`)             | Ein AP wurde nach einem Absturz neu gestartet.                                                          |
| Funk nicht online (`apRadioDown`)               | Das Funkmodul eines AP ist seit mehr als 10 Minuten offline.                                            |
| Ein Tag meldet sich nicht (`tagNoCheckin`)      | Ein Tag bleibt still, während andere Tags am selben AP melden.                                          |
| Batterie schwach (`tagLowBattery`)              | Die Spannung eines Tags liegt unter dem Schwellwert aus dem Reiter **Verbindung** (einmal pro Vorfall). |
| Access Point nicht erreichbar (`apUnreachable`) | Der Adapter kann einen AP länger als die eingestellte Zeitgrenze nicht erreichen (Standard 10 min).     |
| KI-Bild benötigt Aufmerksamkeit (`aiImage`)     | Siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md#errors).            |

Der Adapter `notification-manager` kann sie weiterleiten, zum Beispiel an Telegram (Bereich `openepaperlink`). Hinweis:
`notification-manager` entfernt eine Meldung aus dem Admin, nachdem sie weitergeleitet wurde, und `telegram` liefert sie nur an Benutzer mit
eingeschalteten Systemmeldungen. Andernfalls geht sie ohne Fehlermeldung verloren. Die eigenen Meldungen des Adapters sind einfacher (nächster Abschnitt).

## Meldungen über einen Messaging-Adapter

Im Abschnitt **Meldungen** des Reiters **Monitoring** wählen Sie die **Art der Meldungen**:

- **Nur ioBroker-Benachrichtigungen** (Standard): Wie oben beschrieben, sendet der Adapter nichts nach außen.
- **Eigene Meldungen über einen Messaging-Adapter**: Der Adapter sendet die Meldungen selbst über eine Instanz von `telegram`,
  `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` oder `gotify`.

![Abschnitt "Meldungen"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/monitoring-messages.png)

| Feld                                                                | Standard             | Bedeutung                                                                                                                                                                     |
| ------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Messaging-Instanz                                                   | leer                 | Instanz des Messaging-Adapters                                                                                                                                                |
| Empfänger                                                           | leer                 | Format des Messaging-Adapters; bei Telegram der Vorname, der Benutzername nur, wenn die Telegram-Instanz Benutzernamen verwendet; leer: alle Empfänger des Messaging-Adapters |
| Zusätzlich ioBroker-Benachrichtigungen                              | An                   | Die Glocke erhält weiterhin die Meldungen                                                                                                                                     |
| Batterie schwach, Tag meldet sich nicht, Probleme mit Access Points | An                   | Ereignisse lassen sich einzeln abschalten, auch für die Glocke                                                                                                                |
| Zurück zum Normalzustand (nur eigene Meldungen)                     | An                   | Eine Meldung, wenn ein Vorfall beendet ist                                                                                                                                    |
| AP nicht erreichbar nach (min)                                      | 10                   | Zeitgrenze für "AP nicht erreichbar", 3 bis 120                                                                                                                               |
| Höchstens Meldungen pro Stunde                                      | 6                    | 1 bis 30                                                                                                                                                                      |
| Batteriemeldungen nachts zurückhalten                               | ein, 22:00 bis 07:00 | Batteriemeldungen aus dem nächtlichen Zeitfenster kommen an dessen Ende                                                                                                       |

**Testnachricht senden** prüft Instanz und Empfänger, auch vor dem Speichern. Darunter sehen Sie die Anzahl der offenen Vorfälle.

Regeln:

- **Eine Meldung pro Vorfall** und, mit **Zurück zum Normalzustand**, eine Meldung, wenn er beendet ist. Ein Neustart des Adapters wiederholt
  nichts. Wenn Sie die eigenen Meldungen einschalten und für einen neuen Empfänger, wird einmalig eine Zusammenfassung der offenen Vorfälle versendet.
- Ereignisse innerhalb einer Minute werden gemeinsam in einer Meldung verschickt, höchstens 1000 Zeichen. Oberhalb des Stundenlimits warten sie auf die
  nächste Stunde; nach 24 Meldungen am Tag wird bis Mitternacht nichts mehr verschickt.
- Ein Tag oder AP, der mehr als dreimal am Tag kommt und geht, meldet bis zum nächsten Tag nur an die Glocke.
- **AP nicht erreichbar** wird nach Ablauf der Zeitgrenze gemeldet, nicht beim nächtlichen Neustart des AP (etwa 1 min). Solange ein AP nicht erreichbar ist, gibt es keine Einzelmeldungen seiner Tags.
- **Batterie schwach** ist beendet, wenn die Spannung 48 h lang mindestens 0,1 V über dem Schwellwert bleibt, oder sofort nach einem Batteriewechsel. Tags, die ihre Spannung in Stufen melden (M2), messen höchstens "mindestens 2,6 V"; für sie verwendet die Überwachung höchstens 2,55 V als Schwellwert.
- Meldungen nennen den Tag bei seinem Namen, nur ohne Namen bei seiner MAC-Adresse. IP-Adressen und Hostnamen stehen nie darin. Ein AP ohne eigenen Schlüssel (Schlüssel aus der Adresse) wird dort über seine Zeile in der Liste der APs benannt, zum Beispiel "AP 1".
- Ist der Messaging-Adapter nicht gestartet, wartet eine Meldung bis zu 15 min. Lehnt er die Meldung ab, warnt der Adapter einmal pro Stunde im Log und versucht es nicht erneut.

Beispiele:

```
Tag Pinboard (AP north): battery low, 2.35 V (threshold 2.4 V). Replace soon.
AP north: not reachable since 14:02.
Back: AP north reachable again (after 12 min).
```

Mit `notification-manager` und **Zusätzlich ioBroker-Benachrichtigungen** kommen Meldungen doppelt an. Der Abschnitt zeigt dann einen Hinweis: Schalten Sie die Glocke aus oder melden Sie `notification-manager` im Bereich `openepaperlink` ab.

Die Zahlen stehen auch in Datenpunkten: `info.monitorOpen` (offene Vorfälle), `info.monitorSentToday` (Meldungen heute),
`info.monitorLastMessage` (Zeit und Text der letzten Meldung, ohne Empfänger).

## Kein Tag meldet sich an einem AP

Ein Tag gilt an einem Access Point als überfällig, wenn seine Uhr über die erwartete Meldung plus Puffer hinaus ist. Automatisch beträgt der Puffer die längste Schlafzeit des AP + 5 Minuten, mindestens jedoch 10 Minuten. Die erwartete Meldung ist diejenige, die der AP bei der letzten Meldung angegeben hat.

Sind alle überwachten Tags überfällig, wird `aps.<key>.health.noCheckin` auf true gesetzt, mit einer Warnung. Nur eine neuere Meldung nimmt dies wieder zurück. Überwacht werden die Tags, die in den letzten 24 Stunden an diesem AP gemeldet haben, sowie die Tags, die seit ihrer letzten Meldung an diesem AP nirgendwo mehr gemeldet haben. Tags, die zu einem anderen AP gewechselt sind, zählen hier mit ihrer letzten Meldung noch 24 Stunden lang mit. So wird ein ausgefallenes Funkmodul bemerkt.

## Einzelner stiller Tag

Meldet sich ein Tag 60 Minuten nach seiner erwarteten Meldung nicht (oder nach seinem üblichen Intervall, falls dieses länger ist, höchstens jedoch 24 Stunden), während andere Tags desselben AP weiterhin melden, wird `tags.<MAC>.status.noCheckin` auf true gesetzt, mit einer Warnung, einmal pro Tag bis zur nächsten Meldung. Häufige Ursachen: leerer Akku, Tag außer Reichweite, Tag an einem anderen AP angelernt.

Der Wert -1 im Feld "Warnen, wenn kein Tag an einem AP meldet" schaltet beide Warnungen (AP und einzelner Tag) aus. Ein Wert in Minuten ersetzt nur den automatischen Puffer der AP-Warnung. Die Warnung für einzelne Tags bleibt bei 60 Minuten.

## Batterieprognose

Der Adapter zeichnet pro Tag und Tag einen Wert auf: Spannung am Tagesende, niedrigste und höchste Spannung, Temperatur und
Signal. Berücksichtigt werden nur Meldungen, die der Tag direkt an einen AP gesendet hat. Die Aufzeichnung liegt im Datenordner der Instanz
(`iobroker-data/openepaperlink.0/monitor/`, pro Tag höchstens 400 Tage und 64 KiB) und verschwindet zusammen mit dem Tag.

Das Ergebnis wird im Dialog des Tags unter **Batterie und Funk** angezeigt, auf der Karte in der Zeile **Prognose** ("etwa 5 Mon." oder
"ersetzen") sowie in `tags.<MAC>.status.batteryForecast*`.

![Abschnitt "Batterie und Funk"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/battery-radio.png)

So berechnet der Adapter:

- Eine Gerade durch die Tageswerte der letzten 90 Tage (Theil-Sen, Median aller paarweisen Steigungen), mit einem Bereich, der die wahre Steigung mit 80 % enthält. Die Zeit bis 2,2 V ist die Prognose, zum Beispiel "Reicht etwa 5 Monate (3 bis 9)".
- Tage, deren niedrigste Temperatur mehr als 5 °C unter dem Median liegt, zählen nicht: Kälte senkt die Spannung für eine Weile.
- Eine Zahl erscheint erst nach 28 Tagen mit mindestens 14 Tageswerten, also frühestens vier Wochen nach dem Update. Davor steht dort "keine Aussage, zu wenig Verlauf".
- Ein **Batteriewechsel** ist ein Neustart des Tags mit mindestens 0,1 V mehr. Dann beginnt die Prognose von vorn. Steigt die Spannung ohne Neustart (Erholung nach Kälte), zeigt der Dialog nur "mögliche Änderung".
- Die Linie unterschätzt das steile Ende der Zellen. Maßgeblich ist der untere Wert des Bereichs.

Nach Tag-Typ:

| Art                    | Was der Tag meldet                                            | Angezeigt                                                                           |
| ---------------------- | ------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| M3 (nRF) und BLE       | Spannung in mV, ohne Last gemessen                            | Zahl mit Bereich und dem Hinweis "ohne Last gemessen, das Ende kommt oft plötzlich" |
| Chroma                 | Spannung in mV, unterhalb von etwa 2,65 V der Wert unter Last | Zahl mit Bereich oberhalb von 2,65 V, unterhalb "Batterie im Grenzbereich"          |
| M2 mit Spannungsstufen | nur sechs Stufen von 2,15 bis 2,6 V                           | Stufentext, keine Zahl                                                              |
| M2 mit UC8151          | nur "gut" (3,0 V) oder "schwach" (2,1 V)                      | "Batterie gut" oder "Batterie schwach"                                              |

**Warum es für M2 keine Zahl gibt:** Diese Tags melden nur Stufen, fast die ganze Zeit "mindestens 2,6 V". Zwischen der ersten unterschrittenen Stufe und dem Ausfall liegen oft nur wenige Tage, weil die Spannung der Zelle am Ende steil abfällt. Eine Linie durch die Stufen sagt daher nichts aus. Die Texte: 2,6 V "mindestens 2,6 V, kein Hinweis auf ein frühes Ende", 2,55 und 2,45 V "letzte Phase, Ersatz bereithalten", 2,35 und 2,25 V "bald ersetzen", 2,15 V "jetzt ersetzen".

Die Endspannung von 2,2 V stammt aus dem OpenEPaperLink-Wiki für Chroma; für M3 und BLE ist sie eine Annahme (gleiche Zelle).

**Backup:** Das ioBroker-Backup (`iobroker backup`, ebenso das ioBroker-Backup von `backitup`) enthält nicht den Datenordner der Instanz. Nach einer Wiederherstellung beginnt die Prognose von vorn, und die Überwachung meldet die offenen Batterie-Vorfälle erneut an die Glocke.

## Funkprüfung

Der Wert `RSSI` wird vom Tag selbst gemessen, wenn er den AP hört. Die Funkprüfung bildet den Median der Meldungen jedes Tages (nur Tage mit mindestens 12 Meldungen):

- **schlecht erreichbar**, wenn der Median an mindestens 3 der letzten 7 Tage unter -85 dBm liegt,
- **gut** wieder, wenn höchstens 1 Tag darunter liegt und der Median der 7 Tage mindestens -82 dBm beträgt,
- **keine Aussage** bei weniger als 3 verwertbaren Tagen.

Der Grenzwert von -85 dBm entspricht dem Hinweis "schwaches Signal" in der Weboberfläche des AP und ist keine gemessene Beziehung zu Ausfällen; für Chroma (Sub-GHz) ist die Skala nicht geprüft. Ergebnis: `tags.<MAC>.status.signalCheck`, `weakSignal`, `rssiMedian`, im Dialog und auf der Karte als "Schwacher Funk". Dafür gibt es keine Meldung. Abhilfe: ein anderer AP oder ein anderer Standort; den AP ändern Sie im Tag-Dialog unter **Zeichnender AP**.

## Neustarts und Abstürze

Der Adapter erkennt einen Neustart anhand der Startzeit des AP, auch über einen stillen Verbindungsabbruch und einen Neustart des Adapters hinweg. `/sysinfo` und das Log des AP nennen den Grund (höchstens zweimal pro Stunde ausgelesen).

- Ein **Absturz** (Panic, Watchdog, Brownout) setzt `health.crashed`, `lastCrash`, `lastCrashText` und `crashCount`, mit einer Warnung und einer Benachrichtigung.
- Nächtliche Neustarts, Neustarts auf Anforderung und Updates erscheinen nur im Log.
- Abstürze aus der Zeit, bevor der Adapter den AP kannte, werden nicht gemeldet.
- Ist das **Funkmodul** länger als 10 Minuten offline, wird `health.radioDown` auf true gesetzt.

Im Modus "Polling" (Reiter **Verbindung**) wird nur eine neue Absturzmarkierung bemerkt.

## Versionen

Der Adapter liest Firmware-, Commit- und Funkmodul-Version jedes AP aus `/sysinfo` aus: beim Verbinden, nach einem Neustart, wenn das Funkmodul wieder online meldet, und einmal pro Stunde. Die Werte stehen in `aps.<key>.info.*`.

## Hinweis auf neue Firmware

Mit dem Schalter **Hinweis auf neue Firmware (GitHub)** (Standard: aus) fragt der Adapter einmal täglich ohne Zugangsdaten bei GitHub nach der neuesten Veröffentlichung (ohne Entwürfe und Vorabversionen) des im AP hinterlegten Repositorys und nach der Liste der Tag-Firmware ab, insgesamt drei Anfragen. GitHub sieht dabei die Adresse Ihres Hosts. Die Ergebnisse stehen in `aps.<key>.update.*` und `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**Der Adapter lädt oder installiert niemals Firmware.** Das Update führen Sie selbst in der Weboberfläche des AP durch.