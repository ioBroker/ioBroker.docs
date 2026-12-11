---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.home-guard.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.home-guard.svg
BADGE-Number of Installations: https://iobroker.live/badges/home-guard-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/home-guard-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.home-guard.png?downloads=true
BADGE-Test and Release: https://github.com/ipod86/ioBroker.home-guard/workflows/Test%20and%20Release/badge.svg
---
![Logo](../../admin/home-guard.png)
# ioBroker.home-guard – Alarmanlage & Anwesenheitssimulation

**English: [README.md](https://github.com/ipod86/ioBroker.home-guard/blob/main/README.md)**

Home Guard vereint eine Alarmanlage und eine Anwesenheitssimulation in einem Adapter. Beide Teile lassen sich einzeln oder zusammen nutzen.

![Home Guard Panel](https://raw.githubusercontent.com/ipod86/ioBroker.home-guard/main/doc/widget_de.jpg)

## Highlights

- **Einrichtungsassistent**: Eine neue Instanz startet mit einer geführten Einrichtung. Zuerst fragt er, was du nutzen möchtest (Alarmanlage, Anwesenheitssimulation, Abend- und Morgenlicht) und was es bei dir schon gibt (Tür- und Fensterkontakte, Bewegungs- und Rauchmelder, Sirene, Türschloss, Anwesenheitserkennung, Lautsprecher …) – *Automatisch suchen* durchsucht dein ioBroker und hakt das Gefundene gleich an. Danach kommen nur die Seiten, die zu deinen Antworten passen: jede mit einem Thema, in einfachen Worten erklärt, mit Vorschlägen für die Zeiten und einer Prüfung am Ende („kein Messenger“, „keine Tür verzögert“ …). Wer sich auskennt, überspringt ihn mit einem Haken.

  <img src="https://raw.githubusercontent.com/ipod86/ioBroker.home-guard/main/doc/wizard_flow_de.png" alt="Ablauf des Einrichtungsassistenten" width="700">

- **Automatische Sensorsuche** – auch ohne Funktionen: Sensoren werden über ihre Rolle, den Homematic-Gerätetyp und die Datenpunktnamen von Zigbee, deCONZ, Hue und Shelly gefunden. Gefundene Sensoren stehen ohne Haken in der Sensortabelle, mit Raum, Name und einem Hinweis (aktueller Wert, Kamera, seit 30+ Tagen keine Meldung) – du hakst an, was du nutzen willst. Aliase gehen vor ihren Zielen, Thermostat-Fenster und deaktivierte Adapter bleiben außen vor.
- **Drei Modi**: Vollschutz (alle Sensoren), Hüllschutz (nur Türen und Fenster – du bist zu Hause) und Nachtschutz (wie Hüllschutz, nachts automatisch). Türen und Fenster, die ihr zu Hause öffnet (z. B. das Schlafzimmerfenster), lassen sich im Hüll- und Nachtschutz ignorieren. 24-h-Sensoren (Rauch, Wasser) lösen immer aus.
- **Ausgangsverzögerung** je Modus, **sofort scharf**, wenn die Haustür zufällt, **Eingangsverzögerung** (stiller Alarm) für verzögerte Sensoren wie die Haustür.
- **Offen-Fenster-Prüfung** beim Scharfschalten: warnen und trotzdem scharf, verweigern, ignorieren oder **ausnehmen** – offene Kontakte bleiben außen vor und sind wieder scharf, sobald sie geschlossen werden. Gekippte Fenster (Wert 1) zählen als offen; mit **„gekippt ist ok“** je Fenstergriff (0 = zu, 1 = gekippt, 2 = offen) ist gekippt im Hüll- und Nachtschutz kein Alarm, ganz offen schon.
- **Bewegungsmelder** lösen erst aus, wenn mehrere verschiedene Melder innerhalb einer einstellbaren Zeit (Standard 120 s) melden – eine Katze oder ein Vorhang allein ist kein Alarm. Während der Eingangsverzögerung sind die Innen-Sensoren Mitläufer: Wer an den Bewegungsmeldern vorbei zum Panel geht, löst keinen Alarm aus.
- **PIN** (verschlüsselt gespeichert), auf Wunsch auch zum Scharfschalten; Meldung nach Fehleingaben und Sperre der PIN-Eingabe für einige Minuten gegen Ausprobieren. Optional eine **Bedrohungs-PIN**: wirkt wie die PIN (unscharf schalten, quittieren, scharf schalten), schickt aber still einen Alarm an die Messenger.
- **Türschloss** (z. B. Nuki) schaltet beim Aufschließen unscharf, **Anwesenheit** (Personen, Handys) schaltet scharf, wenn der Letzte geht, und den Vollschutz unscharf, wenn jemand heimkommt. **Nach dem Unscharfschalten ohne Anwesenheit** endet die Anwesenheitssimulation sofort; wählbar ist, ob sie aus bleibt, bis wieder scharf geschaltet wird (Standard), nach einigen Minuten wieder laufen darf oder sich die Anlage nach einigen Minuten wieder scharf schaltet, wenn die Anwesenheitserkennung weiter niemanden zu Hause sieht.
- **Benachrichtigungen** direkt an Telegram, E-Mail, Pushover, Pushsafer, Gotify, WhatsApp und Signal (CallMeBot), SMS (gsmsms, seven.io), Discord, MAX, die ioBroker Visu App (iot) und Synology Chat – jeweils im eigenen Format mit den Feldern, die der Messenger braucht; angeboten werden nur installierte Messenger; zusätzlich an den Benachrichtigungsmanager selbst; Alarmmeldung wiederholen bis quittiert; **Sprachausgabe** (z. B. Alexa, SayIt).
- **Telegram: Kamerabilder, Knöpfe und Alarmpanel im Chat** – IP-Kameras mit Snapshot-URL anlegen (Basic-/Digest-Login, Passwort verschlüsselt gespeichert) und pro Sensor eine Kamera wählen: bei Alarm kommt das Bild dieser Kamera mit der Alarmmeldung, auf Wunsch mehrere hintereinander. Unter der Meldung: **Quittieren**, **Sirene aus** und **Fehlalarm**. Schickst du dem Bot ein Stichwort (z. B. `Alarm`), antwortet das **Alarmpanel** als Menü – Zustand, offene Fenster, Knöpfe zum Scharf- und Unscharfschalten; wo die PIN nötig ist, erscheint ein Ziffernblock, dessen Tasten bei jedem Druck einen neuen Zufallscode tragen – die PIN steht also weder im Chat noch in den Datenpunkten des Telegram-Adapters. Nutzen dürfen es nur die Benutzer und Chats deiner Telegram-Zeilen.
- **Bei Alarm**: Lampen an oder blinkend (danach wieder wie vorher), Sirenen, beliebige Geräte über eine Aktionstabelle (z. B. Tür abschließen beim Scharfschalten, Rollläden runter, Kameraaufnahme).
- **Sabotage-Prüfung**: Sensoren, die sich eine einstellbare Zahl Stunden nicht gemeldet haben, werden gemeldet (Batterie leer, Funkproblem).
- **Anwesenheitssimulation** mit drei Planungsarten: *Dämmerung* (zufällige Zeiten um den Sonnenuntergang, Licht aus um eine feste Zeit, Freitag/Samstag später, kurze Gänge in Flur und Bad), *gelernt* (spielt einen echten Tag aus deinem eigenen Schaltverhalten mit verschobenen Zeiten ab – für einen Werktagsabend irgendeinen Werktag, fürs Wochenende irgendeinen Freitag/Samstag; wahlweise denselben Wochentag, wenn mindestens 3 davon gelernt sind) und *kombiniert* (empfohlen).
- **Abendlicht**: die Abendlampen jeden Abend, auch wenn jemand zu Hause ist – bei Dämmerung alle an (auch die am Vorabend von Hand ausgeschalteten), bei „Licht aus“ alle aus (auch die von Hand eingeschalteten). Kurze Gänge, Zubettgehen und Gelerntes nur, solange die Simulation läuft. Ein- und Ausschalten lassen sich jederzeit getrennt ein- oder ausschalten (z. B. automatisch an, von Hand aus) – über `control.eveningOn`/`eveningOff`/`morningOn`/`morningOff` oder die Schalter im Panel.
- **Fernseher und andere Geräte, Szenen oder Skripte** in der Simulation (Typ „Gerät / Szene / Skript“), nur während die Simulation läuft: Mit „Lernen von“ (z. B. dem echten Ein-Zustand des Fernsehers) werden deine echten Abende nachgespielt, auch mehrmals am Abend; ohne läuft es eine einstellbare Anzahl Male für eine zufällige Zeit – je Gerät **abends** (Dämmerung bis Licht aus), **den ganzen Tag** (Aufstehen bis Licht aus) oder zu **eigenen Zeiten**, mit eigener Häufigkeit (auch als Bereich wie 1-3 = jeden Tag zufällig) und Dauer. Ein eigener Wert für an und aus lässt eine Szene des Szenen-Adapters oder ein Skript mehrere Schritte übernehmen (Fernseher an, dann Sender).
- **Amazon Echo (Alexa)**, wenn der alexa2-Adapter installiert ist – pro Echo und pro Verwendung einstellbar: **bei Alarm** Lautstärke, Alarmton aus Amazons Geräuschbibliothek und Ansage des Alarms (zusätzlich zu einer echten Sirene, solange der Alarm läuft; auch beim Testalarm); **in der Simulation als Radio** mit festem Sender oder zufällig einem von mehreren (Name oder TuneIn-ID), eigener Lautstärke, Zeitfenster, Häufigkeit und Dauer – und auf Wunsch gelernt, wann bei euch wirklich Radio oder Musik läuft (ab 5 Minuten; Antworten auf Fragen zählen nicht). Der Einrichtungsassistent erkennt die Echos und fragt, wofür du sie nutzen möchtest.
- **Wenn die Simulation endet** (z. B. beim Heimkommen): je Eintrag automatisch (Geräte wie der Fernseher aus, Lampen bleiben an), ausschalten oder anlassen. Einträge in den Tabellen überschreiben die über eine Funktion gefundenen.
- **Lernfenster**: Lernen und Nachspielen nur bei Dunkelheit (ab kurz vor Sonnenuntergang bis Sonnenaufgang), zwischen zwei Uhrzeiten oder immer.
- **Gefahrenmelder** (Rauch, Wasser, Gas – 24-h-Sensoren) melden immer, auch unscharf; je Sensor: nur Nachricht, Nachricht und Sprachausgabe oder voller Alarm mit Sirenen, Lampen und Aktionen. Eigenes Ereignis „Gefahrenmelder“ für die Aktionstabelle (z. B. Wasserventil schließen).
- **Melde-Sensoren** (Gartentor, Briefkasten, Schuppen): eine Nachricht statt eines Alarms, nur bei scharfer Anlage oder immer; jederzeit schaltbar über `control.report`.
- **Sirenen je Modus**: bei jedem Alarm, nur bei Vollschutz (Außensirene) oder nur bei Hüll-/Nachtschutz (Innensirene), jeweils mit eigener Dauer.
- **Morgenlicht**: die Morgenlampen zur Aufstehzeit an (am Wochenende später) und nach Sonnenaufgang aus (eigener Versatz und Zufall, wahlweise spätestens zu einer festen Zeit – z. B. wenn ihr aus dem Haus geht – oder sobald der Helligkeitssensor Tageslicht meldet) – während der Simulation oder wie das Abendlicht jeden Morgen; mit gelernten Tagen werden die echten Morgen nachgespielt.
- **Alarm testen** in den Einstellungen (Reiter *Aktionen & Test*): anhaken, was wirklich geschaltet wird (Benachrichtigungen, Sprachausgabe, Lampen, Sirenen, Aktionen), mit Rückfrage und als Test gekennzeichnet – ohne Scharfschalten, ohne echten Alarm, danach alles wieder wie vorher.
- **Gehtest** (Reiter *Aktionen & Test* oder `control.walkTest`): bei unscharfer Anlage jede Tür und jedes Fenster öffnen und an jedem Bewegungsmelder vorbeigehen – in den Einstellungen zeigt eine Live-Liste jeden Sensor mit rotem Kreuz, das zum grünen Haken wird, sobald er sich meldet; unter den Sensoren zeigt das Türschloss (falls eingerichtet) live seinen aktuellen Zustand – es zählt nicht mit; sind alle grün, endet der Test von selbst, sonst sagt er, welche stumm geblieben sind (Ergebnis auch in `status.walkTest`).
- **Neustart während eines Alarms**: Der Alarm bleibt bis zur Quittierung bestehen, die Sirenen werden ausgeschaltet.
- **Widget „Home Guard Panel“** (Web-Komponente) für AURA, vis-2 und andere Visualisierungen, die Web-Komponenten unterstützen: Status, Modus-Tasten, PIN-Tastatur, offene Fenster, wer zu Hause ist (optional), Schalter für Automatik, Schalter für Abend-/Morgenlicht, überwachte Sensoren und ein ausklappbares Logbuch.

## Voraussetzungen

- Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, Admin 7.6.20 oder neuer
- Widget: AURA ab 0.106.0, vis-2 ab 2.20.7 oder eine andere Visualisierung, die Web-Komponenten unterstützt
- Kamerabilder in Telegram: Telegram-Adapter ab 6.4.0
- Sprachen: Einstellungen und Widget in allen 11 ioBroker-Sprachen; Nachrichten, Ansagen und Logbuch auf Deutsch (Systemsprache Deutsch) oder Englisch (jede andere Sprache)

## Einstellungen

**Einrichtungsassistent:** Beim ersten Öffnen der Einstellungen führt der Einrichtungsassistent durch alles Nötige (siehe Highlights). Sobald du auf der letzten Seite *Einrichtung abgeschlossen – alle Einstellungen zeigen* anhakst – oder gleich auf der ersten Seite *Nein – ich richte selbst ein* wählst –, erscheinen die Reiter mit allen Detail-Einstellungen. Der Assistent bleibt als erster Reiter erreichbar; bereits eingerichtete Instanzen zeigen die Reiter weiterhin direkt.

Die Reiter der Einstellungen:

1. **Allgemein** – Alarmanlage und Anwesenheitssimulation ein- oder ausschalten.
2. **Auslöser** – Funktionen für Hüllschutz (Türen, Fenster), Vollschutz (innen, Bewegung) und 24-h-Sensoren wählen oder Sensoren von Hand eintragen (mit *verzögert*, *invertiert* und *Bewegungsmelder*). Jeder Gerätetyp geht – auch Glasbruch-, Erschütterungsmelder oder ein Panikknopf; eine Zeile in der Tabelle überschreibt oder schließt einen Sensor aus einer Funktion aus.
3. **Ablauf & PIN** – Ausgangs- und Eingangsverzögerung, Haustürkontakt für sofort scharf, Offen-Fenster-Prüfung, Alarmdauer, PIN, Nachtschutz-Zeiten.
4. **Schloss & Anwesenheit** – Zustand des Türschlosses und die Werte für „aufgeschlossen“ (Nuki: 3, 5, 6), Anwesenheits-Datenpunkte und was passiert, wenn alle gehen oder jemand heimkommt.
5. **Benachrichtigungen** – Messenger-Instanzen, welche Ereignisse gemeldet werden, Datenpunkt für Sprachausgabe.
6. **Aktionen & Test** – Lampen (Funktion oder Liste, an oder blinkend), Sirenen, eine Aktionstabelle für beliebige Ereignisse und der Testalarm.
7. **Anwesenheitssimulation** – Simulation, Abend- und Morgenlicht: Funktionen für Abend- und Morgenlampen, eine Lampentabelle mit den Rollen *Abend*, *Morgen*, *Kurze Gänge*, *Zubettgehen* (mehrere je Lampe) und Geräte/Szenen/Skripte, Planungsart, Start relativ zum Sonnenuntergang oder unter einem Lux-Wert, Licht aus, Lernen. Geräte bekommen je Zeile ein Zeitfenster (abends, ganzer Tag, eigene Zeiten), Häufigkeit und Dauer.
8. **Alexa** – Echo-Geräte für den Alarm (Lautstärke, Alarmton, Ansage) und als Radio in der Simulation (Sender, Lautstärke, Zeitfenster, Häufigkeit, Dauer, Lernen), jeweils pro Gerät.

### Funktion oder Tabelle – was wie eingerichtet wird

Vieles lässt sich über eine **Funktion** (Aufzählung) einbinden – jeder Datenpunkt der Funktion wird genommen, neue Mitglieder werden ohne Neustart übernommen. Manche Einstellungen gibt es nur je Eintrag; diese Dinge müssen **von Hand in die Tabelle** eingetragen werden (mit der Datenpunkt-ID). Ein Tabelleneintrag überschreibt denselben Datenpunkt aus einer Funktion.

| Was | Über eine Funktion | Nur in der Tabelle |
|---|---|---|
| Sensoren – Außenhaut, innen, Gefahrenmelder, nur melden | ✓ je eine Funktion | *verzögert* (Eingangsverzögerung), *invertiert*, *Bewegungsmelder*, was ein Gefahrenmelder tut (Nachricht / Sprache / Alarm) |
| Anwesenheit (wer ist zu Hause) | ✓ | ein gemeinsamer Name für mehrere Datenpunkte einer Person (z. B. GPS und Ping) – ohne Namen gilt der Objektname |
| Lampen bei Alarm | ✓ | – |
| Sirenen | – | ✓ (Modus *jeder Alarm / nur Vollschutz / nur Hüll-/Nachtschutz* und Dauer je Sirene) |
| **Abendlampen** | ✓ Funktion *Abendlicht* | ✓ Haken *Abend* |
| **Morgenlampen** | ✓ Funktion *Morgenlicht* (darf dieselbe Funktion sein) | ✓ Haken *Morgen* |
| Lampen für **kurze Gänge** und **Zubettgehen** | – | ✓ Haken *Kurze Gänge* / *Zubettgehen* |
| **Gerät / Szene / Skript** in der Simulation | – | ✓ (eigene Werte für an/aus, *Lernen von*, was beim Ende der Simulation passiert) |
| Aktionen (Tür abschließen, Rollläden, Kamera …) | – | ✓ |

Eine Lampe in der Tabelle kann mehrere Rollen zugleich haben (z. B. die Küche als Abend- und Morgenlampe). Beispiel: Flur- und Badlicht für kurze Gänge während der Simulation kommen mit Haken *Kurze Gänge* in die Tabelle; sie gehören nicht in die Funktion der Abendlampen, sonst wären sie den ganzen Abend an.

## Datenpunkte

| Datenpunkt | Bedeutung |
|---|---|
| `status.mode` | `off`, `full` (Vollschutz), `perimeter` (Hüllschutz), `night` (Nachtschutz) |
| `status.phase` | `disarmed`, `arming`, `armed`, `entry`, `alarm` |
| `status.text` | Status als Text |
| `status.armed`, `status.alarm`, `status.entry` | Schalter |
| `status.countdown` | Sekunden der laufenden Ausgangs-/Eingangsverzögerung |
| `status.openContacts`, `status.openCount` | offene Türen/Fenster |
| `status.bypassed` | beim Scharfschalten ausgenommene offene Kontakte, bis sie geschlossen werden |
| `status.walkTest` | Gehtest: läuft, gemeldete und stumme Sensoren (JSON) |
| `status.arrived` | jemand ist heimgekommen (unscharf): die Simulation bleibt aus, bis wieder scharf oder jemand geht |
| `status.walkTestHtml` | Gehtest als Liste für die Einstellungsseite (HTML) |
| `status.readyFull`, `status.readyPerimeter` | Scharfschalten ohne offene Kontakte möglich |
| `status.lastTrigger`, `status.lastTriggerTime` | letzter auslösender Sensor |
| `status.wrongPin` | falsche PIN-Eingaben in Folge |
| `status.pinLockedUntil` | Zeitpunkt, bis zu dem die PIN-Eingabe nach Fehleingaben gesperrt ist (übersteht einen Neustart) |
| `status.sabotage` | Sensoren ohne Meldung (JSON) |
| `status.sensors` | überwachte Sensoren (JSON) |
| `status.presentCount`, `status.someoneHome` | Personen zu Hause, jemand zu Hause |
| `status.present` | Personen und ob sie zu Hause sind (JSON) – mehrere Datenpunkte einer Person (GPS, Ping) zählen als eine |
| `status.log` | Logbuch (JSON) |
| `control.mode` | Modus setzen (`off`, `full`, `perimeter`, `night`) |
| `control.full`, `control.perimeter`, `control.night`, `control.off` | Tasten |
| `control.cancel`, `control.ack`, `control.panic` | Scharfschalten abbrechen, Alarm quittieren, Panikalarm |
| `control.pin` | PIN schreiben zum Unscharfschalten |
| `control.ackPin` | PIN schreiben zum Quittieren eines laufenden Alarms – Sirenen, Licht und Echos gehen aus, die Anlage bleibt scharf |
| `control.report` | Melde-Sensoren ein/aus |
| `control.eveningOn` / `control.eveningOff` | Abendlicht: automatisch an / aus (auch als Schalter im Panel; „an“ abends eingeschaltet: die Lampen gehen sofort an) |
| `control.morningOn` / `control.morningOff` | Morgenlicht: automatisch an / aus |
| `control.autoArm` | Automatisch scharf/unscharf über Anwesenheit ein/aus (auch als Schalter im Panel) |
| `control.walkTest` | Gehtest starten (true) oder beenden (false) |
| `simulation.active` | Simulation läuft |
| `simulation.next`, `simulation.plan` | nächster Schritt und Plan des Abends |
| `simulation.ours` | Lampen, die die Simulation eingeschaltet hat (damit sie auch nach einem Neustart wieder ausgeschaltet werden) |
| `simulation.learned`, `simulation.learnedDays` | gelernte Tage |

Ist *Unscharf schalten per Datenpunkt nur mit PIN* gesetzt, schalten `control.mode` und `control.off` nicht unscharf – nur `control.pin`, das Panel oder das Türschloss.
Ist *Quittieren nur mit PIN* gesetzt, wird `control.ack` abgelehnt – dann `control.ackPin`, das Panel oder `sendTo(… 'ack', { pin })` nutzen. Beide PIN-Datenpunkte leeren sich sofort wieder; falsche Eingaben zählen zur PIN-Sperre.

## Bedienung über Datenpunkte (ohne Widget)

Alles, was das Bedienfeld kann, geht auch über die Datenpunkte unter `home-guard.0.control` – im Admin (Reiter *Objekte*: Wert anklicken, eintragen, speichern), in Blockly (Baustein „steuere“), in einem JavaScript-Skript oder per Taste in jeder Visualisierung. Tasten bekommen `true` und gehen von selbst auf `false` zurück; die PIN-Datenpunkte leeren sich sofort wieder, die PIN bleibt also nirgends sichtbar stehen.

| Was | Datenpunkt und Wert |
|---|---|
| Vollschutz | `control.full` = `true` (oder `control.mode` = `full`) |
| Hüllschutz | `control.perimeter` = `true` (oder `control.mode` = `perimeter`) |
| Nachtschutz | `control.night` = `true` (oder `control.mode` = `night`) |
| Scharfschalten abbrechen (Ausgangsverzögerung läuft) | `control.cancel` = `true` |
| Unscharf mit PIN | `control.pin` = deine PIN, z. B. `1234` – beendet auch einen laufenden Alarm |
| Unscharf ohne PIN | `control.off` = `true` (oder `control.mode` = `off`) – nur wenn *Unscharf schalten per Datenpunkt nur mit PIN* **aus** ist |
| Alarm quittieren mit PIN | `control.ackPin` = deine PIN – Sirenen, Licht und Echos gehen aus, die Anlage **bleibt scharf** |
| Alarm quittieren ohne PIN | `control.ack` = `true` – nur wenn *Quittieren nur mit PIN* **aus** ist |
| Panikalarm | `control.panic` = `true` |

Was passiert ist, zeigen die `status`-Datenpunkte: `status.mode` und `status.phase` (`disarmed`, `arming`, `armed`, `entry`, `alarm`), `status.countdown` (Sekunden der Aus- oder Eingangsverzögerung), `status.alarm`, `status.openContacts` (was noch offen ist), `status.wrongPin` (falsche Eingaben in Folge) und `status.text` (die letzte Meldung). Ein abgelehnter Befehl (falsche PIN, PIN gesperrt, Taste laut Einstellungen nicht erlaubt) ändert nichts und steht im ioBroker-Log.

```js
setState('home-guard.0.control.full', true);       // Vollschutz scharf
setState('home-guard.0.control.pin', '1234');      // mit PIN unscharf
setState('home-guard.0.control.ackPin', '1234');   // Alarm mit PIN quittieren, bleibt scharf
on({ id: 'home-guard.0.status.phase', change: 'ne' }, obj => log(`Home Guard: ${obj.state.val}`));
```

Ist *PIN auch zum Scharfschalten* eingeschaltet, wird Scharfschalten per Datenpunkt abgelehnt – dann im Bedienfeld oder per `sendTo` scharf schalten (siehe unten).

## Skripte (sendTo)

```js
sendTo('home-guard.0', 'arm', { mode: 'full' }, res => log(JSON.stringify(res))); // { ok, open: [...] }
sendTo('home-guard.0', 'arm', { mode: 'perimeter', pin: '1234' });               // PIN nur bei „Scharfschalten braucht ebenfalls die PIN“
sendTo('home-guard.0', 'disarm', { pin: '1234' });
sendTo('home-guard.0', 'cancel', {});      // Ausgangsverzögerung abbrechen
sendTo('home-guard.0', 'ack', {});         // Alarm quittieren
sendTo('home-guard.0', 'ack', { pin: '1234' }); // bei „Quittieren nur mit PIN“
sendTo('home-guard.0', 'panic', {});
sendTo('home-guard.0', 'testAlarm', { notify: true, lamps: true, sirens: false, duration: 15 }, res => log(res.result));
sendTo('home-guard.0', 'status', {}, status => log(JSON.stringify(status)));
```

## Telegram: Kamerabilder, Knöpfe und Alarmpanel

Alles steht im Reiter *Benachrichtigungen* (im Einrichtungsassistenten auf der Seite „Alarmanlage: Nachrichten“) und erscheint, sobald eine Telegram-Instanz in der Messenger-Tabelle steht.

- **Kameras**: Name, Snapshot-URL (ein einzelnes JPEG-Bild – z. B. Dahua/Amcrest `http://IP/cgi-bin/snapshot.cgi`, Hikvision `http://IP/ISAPI/Streaming/channels/101/picture`, Reolink `http://IP/cgi-bin/api.cgi?cmd=Snap&channel=0&user=…&password=…`, AgentDVR `http://IP:8090/grab.jpg?oid=1`), Benutzer und Passwort. Die Kamera wählst du pro Sensor in der Sensortabelle (Spalte *Kamera*; ein Sensor aus einer Funktion bekommt dafür eine eigene Zeile) oder setzt den Haken *jeder Alarm*. *Testbild laden* prüft eine Kamera und schickt das Bild an Telegram.
- **Bei Alarm** trägt das erste Bild den Alarmtext und die Knöpfe; mit *Bilder pro Kamera* folgen weitere im eingestellten Abstand, solange der Alarm läuft. Antwortet keine Kamera innerhalb weniger Sekunden, kommt der Alarmtext ohne Bild. Der Testalarm schickt je ein Bild jeder Kamera.
- **Knöpfe** unter der Alarmmeldung: *Quittieren* (die Anlage bleibt scharf), *Sirene aus* (Sirenen, Lampen und Echos aus – der Alarm läuft weiter, bis er quittiert wird), *Fehlalarm* (quittiert und vermerkt es im Logbuch). Mit „Quittieren nur mit PIN“ erscheint vorher der Ziffernblock.
- **Alarmpanel im Chat**: Haken setzen und ein Stichwort wählen. Schickst du es (auch als `/alarm`), erscheint das Panel; es gelten dieselben PIN-Regeln wie im Widget (Unscharf mit PIN, Scharf mit PIN, wenn eingestellt). Wer darf: die Benutzer und Chat-IDs der Telegram-Zeilen; eine Zeile ohne beides heißt jeder Benutzer, den die Telegram-Instanz akzeptiert. Im Logbuch steht der Telegram-Benutzer.
- **Wie sicher ist die PIN im Chat?** Die Tasten des Ziffernblocks senden nie die Ziffer, sondern einen Zufallscode, der bei jedem Druck wechselt – Chatverlauf, `communicate.request` und dessen Verlauf verraten die PIN nicht. Nur wenn im Telegram-Adapter die Option „Rohdaten speichern“ an ist, stehen in den beiden Roh-Datenpunkten `communicate.requestRaw` und `communicate.botSendRaw` zusammen genug, um die Ziffern zuzuordnen; Home Guard weist dann einmal im Log darauf hin. Wer die Rohdaten nicht braucht, lässt die Option einfach aus.

## Widget (Web-Komponente)

Nach der Installation steht das „Home Guard Panel“ in der Widget-Liste von AURA, vis-2 und jeder anderen Visualisierung, die Web-Komponenten unterstützt. Instanz wählen – es zeigt Status, Countdown, Modus-Tasten, PIN-Tastatur, offene Fenster, Schalter für Abend-/Morgenlicht (nur wenn eingerichtet) und Logbuch. **In AURA beim Widget „Klicks“ auf „Komponente“ stellen** (`wcClick: "component"`), sonst kommen die Tasten nicht an. Mit **„Höhe automatisch an Inhalt anpassen“** (AURA, Version nach 1.12.1) wächst die Kachel, wenn das Logbuch oder ein Bereich aufgeklappt wird, und schrumpft beim Zuklappen wieder.

## Hinweis

Home Guard ist eine Hausautomations-Hilfe, keine zertifizierte Alarmanlage. Sie funktioniert nur, solange ioBroker, Netzwerk und Sensoren laufen.

Changelog und Lizenz: siehe [README.md](https://github.com/ipod86/ioBroker.home-guard/blob/main/README.md).

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (ipod86) hint in the log and the README about the raw data option of the Telegram adapter

### 0.7.0 (2026-12-10)
* (ipod86) new: IP cameras with snapshot URL – picture of the camera of the triggering sensor with the Telegram alarm message
* (ipod86) new: buttons under the Telegram alarm message (acknowledge, siren off, false alarm) and the alarm panel as a Telegram menu with PIN keypad

### 0.6.1 (2026-12-04)
* (ipod86) improved: alarm logic – PIN, acknowledging, mode changes and the exit/entry delay work more consistently; switching to a weaker mode while armed now needs the PIN
* (ipod86) improved: more robust after a restart and when single devices do not respond; sirens are switched before the Echo announcement
* (ipod86) fix: the test alarm puts all switched devices back to their previous state (#1)
* (ipod86) improved: presence simulation and evening/morning light – planning and learning optimised
* (ipod86) improved: settings are checked when saving (PIN: 4–12 digits, times as HH:MM); the setup assistant finds devices more reliably
* (ipod86) improved: widget – clearer messages, PIN keypad and display when the adapter is not reachable
* (ipod86) fix: messages to the ioBroker Visu app only go to the chosen devices
* (ipod86) change: "Acknowledge only with the PIN" is on by default for new installations

### 0.6.0 (2026-12-02)
* (ipod86) widget: the panel can grow with its content ("Fit height to content" in AURA)

### 0.5.4 (2026-12-02)
* (ipod86) fix: acknowledging or arming with the duress PIN no longer reports "disarmed" in the silent alarm and the log; a refused arming says so; the help text names all three uses
* (ipod86) fix: an Echo alarm acknowledged in the middle of a round stops at once – the remaining Echos no longer play one more round at alarm volume
* (ipod86) fix: translations of the 0.5.3 news (state id `control.ackPin` kept as it is)
* (ipod86) fix: switching the evening/morning light on or off in the panel no longer switches lamps at once – before, switching "on" caught up the whole plan and could turn off lamps that were on (e.g. in the morning the evening lamps); only the steps from now on run
* (ipod86) docs: German guide moved to `doc/de/README.md` (without changelog and license), images to `doc/`, `common.docs` added to io-package.json

### 0.5.3 (2026-11-26)
* (ipod86) new: option "Acknowledge only with the PIN" and state `control.ackPin` (write the PIN to acknowledge) – off by default; without it the message says clearly that the system stays armed; the setup assistant explains acknowledging and switching off in detail
* (ipod86) after acknowledging an alarm while armed, the next sensor triggers at once (no new entry delay)
* (ipod86) new: further sensors during a running alarm are reported once each (message, logbook) and the Echos announce all of them; the alarm duration now names sirens, Echos and lamps; new option "Sound again on further movement or another sensor" (after the alarm duration)
* (ipod86) new: "Test alarm sound" button for every Echo (Echo table and tab Actions & test)
* (ipod86) fix: Echo alarm sounds really play now (Amazon routine sounds instead of SSML audio); volume is set back afterwards; mostly siren (3× before and after the announcement), rounds follow without a pause, default volume 100, a replacement sound if Amazon removes the chosen one
* (ipod86) fix: walk test errors logged in English, zh-cn text translated, unused translations removed

Older changelogs are available in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 ipod86 <david@graef.email>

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