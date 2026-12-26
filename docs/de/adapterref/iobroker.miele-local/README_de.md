---
chapters: {"pages":{"en/adapterref/iobroker.miele-local/README.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README.md"},"en/adapterref/iobroker.miele-local/README_de.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README_de.md"},"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md":{"title":{"en":"Ein unbekanntes Miele-Gerät erkunden"},"content":"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.miele-local/README_de.md
title: ioBroker.miele-local
hash: A8GbabTA3Z1KB0/Fu7smnKXJeZGuccP3ntqENqYhDpQ=
---
![Logo](../../../en/adapterref/iobroker.miele-local/admin/miele-local.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.miele-local.svg)
![Lizenz: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

# ioBroker.miele-local

_Diese Dokumentation in einer anderen Sprache lesen: [Englische Dokumentation](/#/adapters/miele-local) ._

Dieser Adapter verbindet moderne **Miele\@Home** -Geräte **lokal ohne Internet** . Er spricht das lokale Miele-Protokoll (`MieleH256` / DOP2) direkt über das LAN – kein Cloud-Konto im laufenden Betrieb, kein Umweg über die Miele 3rd-Party-Cloud-API.

> Der einmalige **Login** mit dem Miele-Konto dient nur dazu, den haushaltsweiten lokalen Schlüssel (GroupID/GroupKey) abzurufen. Danach läuft der Adapter komplett offline und die Miele-App funktioniert unverändert weiter.

**Was er tut:** Er liest den Zustand jedes Geräts im Klartext, schreibt jedes abgeschlossene Programm mitsamt Verbrauch mit und startet, stoppt und pausiert die Geräte, wenn man es erlaubt. **Was er braucht:** eine einmalige Anmeldung und entweder mDNS im Netz oder die IP-Adressen.

## Schnellstart

1. Adapter installieren und eine Instanz anlegen.
2. Im Reiter **Anmeldung** das Land auswählen und den drei Schritten unten folgen – am Rechner im Browser, ein Handy wird nicht benötigt.
3. Die abgefangene `miele://…` -Adresse einfügen und auf **GroupKey ermitteln** klicken.
4. Speichern. Der Adapter findet die Geräte und legt ihre Datenpunkte an.

Läuft ioBroker in einem Docker-Container mit Bridge-Netz, findet die Suche nichts – dann die IP-Adressen im Reiter **Geräte** von Hand eintragen. Siehe [Netz](#netz-ports-docker-push) .

### Die Anmeldung, Schritt für Schritt

**Die Anmeldung erfolgt vollständig am Rechner im Browser** (Chrome, Edge, Brave oder Firefox). Ein Handy oder die Miele-App wird dafür nicht benötigt, nur E-Mail-Adresse und Passwort des Miele-Kontos.

Die letzte Adresse der Anmeldung beginnt mit `miele://` – diese Form ist eigentlich für die Handy-App gedacht, die App wird dafür aber nicht benötigt. Browser am Rechner können solche Adressen nicht öffnen, deshalb bleibt die Seite bei einem drehenden Rad stehen, und man liest die Adresse selbst aus dem Browser heraus.

1. **Entwicklertools vorbereiten.** Auf **Login-Seite öffnen** klicken – ein neuer Reiter geht auf. Dort **F12** drücken, auf **Netzwerk** wechseln und das Protokoll beibehalten:
   - **Chrome / Edge / Brave:** Haken bei **Log beibehalten** (Preserve log).
   - **Firefox:** Zahnrad ⚙️ → **Protokolle dauerhaft anzeigen** (Persist Logs).
2. **Anmelden.** E-Mail und Passwort des Miele-App-Kontos eingeben. Danach bleibt die Seite bei einem drehenden Rad stehen oder meldet einen Ladefehler – genau so sieht hier Erfolg aus.
3. **Adresse kopieren.** Im Netzwerk-Reiter ganz nach unten zur letzten (meist rot markierten) Zeile scrollen; Sie beginnt mit `redirect?redirect_uri=miele…` Oder `miele://oauth2-code/…`. Rechtsklick → **URL kopieren** , unten in das Feld **miele://-Redirect-URL** einfügen und auf **GroupKey ermitteln** klicken.

GroupID und GroupKey stehen danach in der Instanzkonfiguration, der Schlüssel verschlüsselt.
Diese Prozedur braucht man normalerweise nicht noch einmal.

**US-Konten.** Beim Login das Land `us` auswählen; einen US-REST-Host gibt es nicht, daher holt der Adapter den GroupKey aus der Region **EU**. Danach läuft alles wie gewohnt lokal.

**Anmeldung scheitert mit `invalid_request … unknown contextId` ?** Mieles Anmeldedienst wechselt beim Login zwischen zwei Domains und verliert die Sitzung, wenn ein Werbeblocker oder ein strenger Schutz vor Drittanbieter-Cookies dazwischenfunkt. Die Login-Seite dann in einem privaten Fenster ohne Erweiterungen öffnen.

**Umzug auf ein anderes System.** GroupID und GroupKey bleiben normalerweise gleich. Sie können
sich ändern, wenn Geräte in der Miele-App neu angelernt werden; dann den Login wiederholen. Eine Sicherung der
ioBroker-Konfiguration (etwa mit BackItUp) nimmt sie mit; auf einem frischen System dauert der
Login erneut zwei Minuten. Die Admin-Seite zeigt den Schlüssel nur als Platzhalter.

**Geräte werden gefunden, aber abgelehnt?** Das Log nennt je Adresse den HTTP-Status. **404** heißt in der
Regel, dass das Gerät den Haushalt aus den Einstellungen nicht kennt - es gehört zu einem anderen
Miele-Konto oder Haushalt. **403** heißt, dass der Haushalt stimmt, der Schlüssel aber nicht. In beiden Fällen
in der Miele-App nachsehen, zu welchem Konto das Gerät gehört, und sich mit diesem Konto neu anmelden. Eine
Anfrage ohne Signatur, etwa mit `curl`, beantworten die Module immer mit 404; das sagt nichts über den Fehler.

**Der Login meldet, dass kein Haushalt passt?** Der Adapter fragt beide Miele-Server nach allen Haushalten des
Kontos und vergleicht sie mit dem, was die Geräte im Netz ansagen. Passt keiner, gibt Miele den Schlüssel der
Geräte für dieses Konto nicht heraus. Wer ein weiteres Miele-Konto hat, meldet sich damit an; sonst die Geräte in
der Miele-App neu anlernen und den Login wiederholen.

**403, obwohl neu angemeldet?** Vielleicht geht die innere Uhr des WLAN-Moduls falsch (so berichtet in einem anderen
Projekt, von uns nicht gemessen). Das Gerät eine Minute vom Strom trennen und danach ein paar Minuten warten.

## Was dabei herauskommt

Jedes Gerät wird ein Objekt mit seiner Seriennummer als Kennung sein. Darunter:

### `state` – was das Gerät gerade tut

| Datenpunkt                                             | Bedeutung                                                                                                                        |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `status`                                               | Betriebszustand. Die Zahl trägt den Klartext als Werteliste, der Objektbrowser und VIS zeigen deshalb „In Betrieb“ statt `5` Die |
| `statusText`                                           | dasselbe als Text. Bleibt für Aufbauten, die ihn bereits gelesen haben.                                                          |
| `programId` / `programText`                            | dieses Programm                                                                                                                  |
| `programPhase` / `programPhaseText`                    | Phase innerhalb des Programms                                                                                                    |
| `remainingMinutes`, `elapsedMinutes`, `startInMinutes` | Zeiten in Minuten                                                                                                                |
| `remainingSeconds`, `elapsedSeconds`                   | Sekundengenau, wenn eingeschaltet                                                                                                |
| `estimatedEndTime` / `estimatedEndTimeText`            | Voraussichtliches Ende (Zeitstempel in ms /`HH:MM`)                                                                              |
| `progress`                                             | Programmfortschritt in % (verstrichen / (verstrichen + Rest)), 0, solange nichts läuft                                           |
| `remainingEstimated`                                   | `true`, solange Restzeit, verstrichene Zeit, Ende und Fortschritt vom Adapter geschätzt sind (siehe unten)                       |
| `temperature`, `targetTemperature` (dazu Zone 2 und 3) | Temperaturen                                                                                                                     |
| `signalDoor`, `signalInfo`, `signalFailure`            | Tür- und Signalmerker                                                                                                            |
| `mobileStart`                                          | MobileStart am Gerät freigegeben (drittes Element von `RemoteEnable`)                                                            |
| `fullRemoteControl`                                    | Fernsteuerung im Gerätemenü eingeschaltet (erstes Element)                                                                       |
| `smartGrid`                                            | SmartGrid eingeschaltet, nur Waschmaschinen und Trockner (zweites Element)                                                       |
| `light`, `spinningSpeed`, `dryingStepText`             | gerätespezifisch                                                                                                                 |

Rohwert und `…Text` stehen mit Absicht nebeneinander: Mit der Zahl rechnet und zeichnet man, den Text zeigt man an. Seit 0.3.37 trägt der Rohwert die Klartextliste selbst, der Textdatenpunkt wird damit an den meisten Stellen relevant.

**Sprache der Texte.** Die `…Text` -Datenpunkte stehen auf Deutsch, bei abgeschalteter Option „Datenpunkt-Namen auf Deutsch“ auf Englisch – daran ändert sich nichts, Skripte vergleichen damit. Die Gerätekarten im Device-Manager nutzen sie nicht: Seit 0.5.1 zeigt eine Karte den Rohwert mit einer Wertetabelle in der **Systemsprache** des ioBroker (alle elf Admin-Sprachen). Status, Programmart, Trockenstufe und Phase sind in jeder Sprache vollständig. Programmnamen stammen aus der Community-Übersetzung von Home Assistant; Für Polnisch kommen die Waschmaschinen- und Trocknerprogramme aus den polnischen Miele-Gebrauchsanweisungen (`lib/werte_eigen.js`, nur Namen, die dort wörtlich stehen). Wo keine der beiden Quellen einen Namen hat (Ukrainisch ganz, Polnisch für die übrigen Geräte und für Programme, die in den Anleitungen fehlen, Russisch und Niederländisch teilweise), zeigt die Karte den englischen Namen – geraten wird nicht. Ein unbekannter Rohwert erscheint als Zahl.

**Text-Datenpunkte in einer anderen Sprache (optional).** _Abfrage & Werte → Sprache der Text-Datenpunkte_ schreibt `statusText`, `programText`, `programPhaseText`, `programTypeText` und `dryingStepText` - und die Wertelisten der Rohwerte - in einer der elf Admin-Sprachen statt auf Deutsch oder Englisch. Fehlt eine Übersetzung, steht der englische Text da. Programmnamen kommen aus Home Assistant und für polnische Waschmaschinen und Trockner aus den polnischen Miele-Gebrauchsanweisungen, wie auf den Karten. Die Vorgabe lässt alles, wie es war.

Ist „Datenpunkt-Namen auf Deutsch“ aus, bleiben Namen und Beschreibungen mit Absicht schlichter englischer Text: Ein mehrsprachiger Name brächte im deutschen Admin wieder den deutschen Namen und machte die Option sinnlos.

### `control` – Befehle (nur mit freigegebener Gerätesteuerung)

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`: `true` schreiben sendet den Befehl; Der Adapter bestätigt jeden Befehl, den Grund eines Fehlschlags nennt der Kommentar des Datenpunkts. `canStart`, `canStop`, `canPause`, `canPowerOn`, `canPowerOff` (nur lesen) sagen, ob der Befehl im jetzigen Zustand sinnvoll ist und das Gerät ihn kann – die Gerätekarten blenden ihre Knöpfe damit ein und aus, VIS kann das genauso.

**Restzeit, die stehen bleibt.** Manche Geräte melden die Restzeit nur einmal beim Programmstart und ändern sie in `/State` nicht mehr, während Display und App herunterzählen (beobachtet beim Trockner TE100CWP). Bleiben die ersten Werte eines laufenden Programms (Status 5, Restzeit > 0, verstrichene Zeit 0) mindestens 3 Minuten und mindestens zwei weitere Abfragen lang unverändert, zählt der Adapter selbst: anfängliche Restzeit minus Laufzeit nach der Uhr, nie unter 0 (bei 0 zeigt die Gerätekarte „gleich fertig“, der Fortschrittsbalken bleibt auf 99 %, das Ende steht auf „jetzt“). Verstrichene Zeit, Ende und Fortschritt folgen. Geräte, die selbst zählen, werden nie geschätzt, auch wenn sie später eine Weile lang eine Restzeit halten. Nach einem Adapterneustart während einer Schätzung geht es nahtlos weiter. `state.remainingEstimated` ist so lange `true`, die Gerätekarte kennzeichnet die Restzeit mit „≈“. In einer Pause bleibt die Schätzung stehen; bei Programmende, beim Ausschalten oder sobald das Gerät selbst neue Werte meldet, gelten wieder die Gerätewerte.

### `info` – was das Gerät ist

`connected`, `techType`, `fabNumber`, `matNumber`, `deviceType`, `xkmType`, `xkmVersion`,
`localControl`, `protocolVersion`, `operatingHours`, dazu die Abfragezähler `pollTotal`,
`pollErrors`, `pollRetries`, `pollErrorRate`. In `lastError` steht, woran die letzte Anfrage
gescheitert ist.

`connected` ist true, solange das WLAN-Modul des Geräts antwortet. Bei den bisher bekannten Geräten bleibt das Modul erreichbar, wenn das Gerät ausgeschaltet ist; `connected` bleibt dann true. Ob das Gerät eingeschaltet oder ausgeschaltet ist, zeigt `state.status`, soweit das Gerät es meldet. `unreachable` ist immer das Gegenteil von `connected` (Rolle `indicator.maintenance.unreach`, die der Type-Detector von vis und iot auswertet).

`localControl` wird aus `xkmType` abgeleitet und zeigt sofort, ob das Gerät lokal steuerbar ist: `no` für die read-only-Klasse EK057 (jeder DOP2-Schreibbefehl antwortet mit 404), `yes` für die Klasse EK057S (DOP2 und Befehle werden angenommen), `unknown` für andere oder fehlende Modultypen. Sagt der Modultyp nichts, setzt auch ein abgeschlossener Leaf-Scan, bei dem keine einzige Adresse geantwortet hat (und mindestens eine mit 404 abgelehnt wurde), `no`: Ein solches Modul spricht überhaupt kein DOP2.

### `eco` – Energie und Wasser

`eco.energy` (kWh), `eco.energyWh` (Wh), `eco.water` (l), soweit das Gerät sie liefert, dazu `eco.source` mit der Herkunft des Werts. Gelesen wird über DOP2; Bisher lieferte das Waschmaschinen. **Die Energie ist keine Messung:** Die Waschmaschine meldet die für die Hauptwäsche _geplante_ Heizenergie – geplante Heizzeit × Nennleistung des Heizstabs bei 230 V (WCR860: 2020 W). Sie steht zu Beginn der Heizung fest und wird nicht nachgeführt; Sie enthält weder Motor, Pumpen und Elektronik noch die Heizung anderer Phasen, kaltes und kurzes Programm melden 0. An einer WCR860 nachgemessen trifft sie die tatsächliche Heizung normaler warmer Program auf wenige Prozent, den Gesamtverbrauch aber nicht. Wer eine echte Zahl will, trägt im Reiter **Abfrage & Werte** den Zähler-Datenpunkt einer Messsteckdose ein – dann schreibt der Adapter mit, was ein Programm wirklich gezogen hat.

Zusätzlich fragt der Adapter den Gerätekontext `2/1585` (und `2/391`) ab, unabhängig vom Waschmaschinen-Leaf `2/6195`. Dessen Werte erscheinen unter `detail.ecoFeedback` (nur, wenn das Gerät sie wirklich führt): Energie und Wasser des letzten Programms (6.3/6.4), Lebenszähler (6.5/6.6) und TwinDos/AutoDos-Behälter (6.7). Die Werte „letztes Programm“ ersetzen `eco.*` **nicht** – im Lauf zeigen sie noch das vorherige Programm. Geräte ohne `2/6195` (etwa eine Spülmaschine) bekommen ihren Verbrauch je Programm aus der **Differenz der Lebenszähler** zwischen Start und Ende; dann steht dieser Wert in `eco.*`, und `eco.source` lautet `Appliance (lifetime counters 2/1585)` Die

### `history` und `stats` – was gelaufen ist

Jedes abgeschlossene Programm wird mit Dauer, Programm, Energie und Wasser festgehalten. Die Geräte selbst heben nichts auf, der Verlauf beginnt auch mit dem Einschalten dieser Funktion und lässt sich nicht rückwirkend füllen. In `history.cyclesJson` stehen die letzten Programme, in `stats.week`, `stats.month`, `stats.year` und `stats.total` die Sommern daneben.

### `control` – nur, wenn man es erlaubt

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff` Ein `true` löst aus, der Datenpunkt setzt sich selbst zurück. Befehle wirken nur, solange am Gerät **MobileStart / Fernsteuerung** freigegeben ist; Manche Firmwares lehnen DOP2-Schreibbefehle grundsätzlich ab.

`powerOn` und `powerOff` schalten seit 0.4.3 wie die Miele-App: Sie schreiben den Gerätezustand in den DOP2-Leaf `2/1586` (4 = ein, 1 = aus). Schläft das Gerät und antwortet mit HTTP 500, wird es mit `{"DeviceAction":2}` geweckt und der Befehl wiederholt, höchstes zweimal. Erst danach kommt der ältere UserRequest `2/1583` an die Reihe. Kaffeevollautomaten mit Protokollversion 2 schaltet den Adapter über Dop1. Danach liest er den Status nach; der Kommentar `c` des Datenpunkts sagt, welcher Weg zugegriffen hat und ob sich der Status geändert hat. Scheitert es, erklärt `c` den HTTP-Status: **404** = das Kommunikationsmodul bietet keine DOP2-Steuerung (z. B. XKM EK057), **403** = Fernsteuerung am Gerät aus, **500** = das Gerät nimmt den Befehl im aktuellen Zustand nicht an. Mit der Protokollstufe **debug** der Instanz steht jeder Schritt mit Ressource, HTTP-Status und Antwort als Hex im Log (ohne Schlüssel).

## Einstellungen

| Reiter              | Was darin steht                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| **Anmeldung**       | Land, der geführte Login, die abgefangene Adresse                                                            |
| **Geräte**          | mDNS-Suche, Ausfall-Suche im Subnetz, manuelle IP-Adressen                                                   |
| **Abfrage & Werte** | Abfrageintervalle, deutsche Namen, Sekundenzeit, EcoFeedback, Energiezähler, interne Werte                   |
| **Push & Ports**    | der optionale Echtzeitkanal und sein eingehender Port, der optionale Zeitdienst                              |
| **Steuerung**       | der Schalter, der die beschreibbaren Datenpunkte anlegt                                                      |
| **Verlauf**         | Mitschrift abgeschlossener Programme, Ringpuffer, Aufbewahrung, History-Adapter (history, influxdb oder sql) |
| **Diagnostizieren** | alles zur Fehlersuche und Feldzuordnung – ab Werk aus                                                        |
| **Erweitert**       | GroupID und GroupKey von Hand                                                                                |

Jedes Feld trägt seine Erklärung im Admin direkt unter sich; Diese Seite wiederholt sie nicht.

## Netz: Ports, Docker, Push

| Richtung   | Hafen                                | Wozu                                | Nötig                 |
| ---------- | ------------------------------------ | ----------------------------------- | --------------------- |
| Ausgeführt | TCP _Push-Port_ (Vorgabe 18082)      | Geräteänderungen melden an ioBroker | nur mit Push          |
| ein/aus    | UDP 5353 (mDNS)                      | Gerätesuche und Push-Anmeldung      | für die Suche         |
| aus        | TCP 80 → Geräte                      | Zustände lesen, Befehle senden      | ja                    |
| aus        | TCP 443 → miele-iot.com              | Gruppenschlüssel abrufen            | nur bei der Anmeldung |
| Ausgeführt | TCP _Zeitdienst-Port_ (Vorgabe 8780) | Geräte holen ihre Uhrzeit           | nur mit Zeitdienst    |

Ohne Push ist **kein eingehender Port** nötig. Für mDNS müssen ioBroker und die Geräte im selben Broadcast-Segment liegen. Getrennte IoT-WLANs oder VLANs, Firewalls (auch die Windows-Firewall auf einem Testrechner) und Router, die Multicast-Filter, verhindern die Suche genauso. In all diesen Fällen ist die manuelle IP-Liste der verlässliche Weg.

**Docker.** In einem Container mit Bridge-Netz wird Multicast nicht weitergegeben, die Suche findet auch nichts – die IP-Adressen von Hand eintragen, das Abfragen läuft dann normal. Push funktioniert dort gar nicht, weil die Geräte den Container nicht erreichen: Die Rückadresse liegt hinter NAT. Zuverlässiger Push braucht `network_mode: host` Die

**Wie Push arbeitet.** Der Adapter meldet sich je Gerät als Haushalts-Peer an (`PUT /Devices/<Serie>/SuperVision/<eigene-Fab>`) und abonniert mit einer Rückrufadresse. Das Gerät schickt Änderungen dann von sich aus, im Sekundenbereich. Nicht jedes Modul kann das: Die älteren XKM EK037 und EK057 nehmen das Abonnement an und senden nichts. Das Abfragen bleibt der verlässliche Weg.

## Zeitdienst für die Geräte (optional)

Miele-Geräte stellen ihre Uhr **mit einer eigenen HTTP-Anfrage, nicht per NTP** . Das Kommunikationsmodul löst `ntp.mcs2.miele.com` auf und fragt alle 30 Sekunden, bis eine Antwort kommt:

```
GET http://ntp.mcs2.miele.com/V2/NTP/ HTTP/1.1
Host: ntp.mcs2.miele.com
Accept: application/vnd.miele.v1+json
```

Miele antwortet mit `{"time":<Unix-Sekunden>}`. Ein Gerät **ohne Internetzugang** (IoT-Netz ohne Ausgang) bekommt diese Antwort nie: Seine Uhr läuft weg, und nach der Zeitumstellung bleibt es womöglich auf Sommerzeit stehen. Eine NTP-Option im DHCP oder ein NTP-Server im eigenen Netz hilft nicht – das Gerät nutzt kein NTP.

Der Adapter kann dieselbe Antwort aus dem eigenen Netz geben. Unter **Push & Ports → Zeitabfrage der Geräte beantworten** einschalten (Standard: aus) und einen Port wählen (Vorgabe 8780). **Allein bewirkt das nichts** : Das Ziel ist im Modul fest eingebaut, die Geräte müssen umgeleitet werden – eine der beiden Möglichkeiten:

1. **Router: Ziel-NAT / Portweiterleitung.** Quelle = die Miele-Geräte, Ziel `ntp.mcs2.miele.com` (derzeit `52.136.223.17`; mit `nslookup` prüfen) TCP 80, umgesetzt auf die ioBroker-IP und den hier eingestellten Port. Bei UniFi: _Einstellungen → Routing → NAT → Ziel-NAT_ . Der Dienst kann auf einem hohen Port bleiben, die Umsetzung 80 → Port übernimmt der Router. **Liegt ioBroker im selben Subnetz wie die Geräte** , zusätzlich eine Quell-NAT-Regel (Masquerade, z. B. auf die Adresse des Routers) für diesen Weg anlegen – sonst antwortet ioBroker dem Gerät direkt, die Antwort kommt nicht von der Adresse, die das Gerät gefragt hat, und wird verworfen. Filtert den Router-Firewall Verkehr innerhalb dieses Netzes oder dieser Zone, den Weg dort ebenfalls freigeben.
2. **DNS-Umschreibung** (AdGuard Home, Pi-hole, dnsmasq): `ntp.mcs2.miele.com` → ioBroker-IP. Das Gerät verbindet sich dann mit **Port 80** dieser IP, dort muss der Dienst auch erreichbar sein: unter Docker Host-Port 80 auf den eingestellten Port mappen (`-p 80:8780`); ohne Docker entweder Port 80 einstellen (braucht root oder `CAP_NET_BIND_SERVICE`) oder 80 pro Host-Firewall weiterleiten. Port 80 darf auf dem Host nicht von einem anderen Webserver belegt sein.

**Docker:** Im Bridge-Netz muss der Port im Port-Mapping des Containers stehen – ein neues Mapping heißt, den Container neu anzulegen. Ist einer der gemappten Ports ungenutzt, diese nehmen. **Firewall:** Eine Firewall auf dem Host (z. B. Synology DSM) muss TCP auf diesem Port von den Geräten zulassen.

**Kontrolle:** `info.timeServer.running` ist `true`; `info.timeServer.requests`, `lastRequest`, `lastClient` und `info.timeServer.clients.<ip>.*` Zählen Sie jede beantwortete Abfrage. Je nach Docker-Aufbau und Quell-NAT erscheint als Absender das Docker-Gateway (z. B. `172.17.0.1`) oder der Router statt des Geräts. Kommt nichts an, liegt es an der Umleitung oder der Firewall, nicht am Adapter.

**Grenzen:** Der Dienst liefert **nur UTC** . Zeitzone und Sommerzeit rechnet das Gerät selbst (eingestellt am Gerät oder in der Miele-App). Alles außer `GET /V2/NTP/` wird mit 404 geantwortet. Abfragen erscheinen nur im Debug-Log.

### Geräteuhr auf Ortszeit halten (optional)

Manche Geräte führen die UTC-Zeit richtig, stellen die Sommerzeit aber nach eigenem Plan um – ein Backofen H2469BP steht nach der Umstellung am 25.10.2026 noch stundenlang auf Sommerzeit. **Push & Ports → Geräteuhr auf Ortszeit halten** (Standard aus) Überprüfen Sie jedes Gerät beim Start und über fortwährend `Settings/TimeSync` und stellt die Uhr, wenn sie mehr als 2 Minuten von der Ortszeit des ioBroker (Zeitzone des Hosts/Containers) abweicht – mit einer signierten Anfrage, die nur `DateTime` enthält (`NTPEnabled`, `UTCOffset` und `TimeMaster` unberührt bleiben). Jede Korrektur steht im Log (Info); `<Gerät>.info.timeSync.lastDeviation` (Sekunden, positiv = Gerät geht vor) und `lastSet` zeigen das Ergebnis. Geräte ohne `TimeSync` (z. B. G5840, WCR860 antworten mit 503) bleiben unberührt. Funktioniert ohne den Zeitdienst oben und ohne „Steuerung erlauben“.

## Datenschutz

Der Adapter speichert **keine personenbezogenen Daten** . GroupID, GroupKey und Refresh-Token liegen nur in der verschlüsselten Instanzkonfiguration oder in ioBroker-Objekten. Es wird nichts an Dritte übertragen; Im Normalbetrieb besteht überhaupt keine Cloud-Verbindung.

Eine Ausnahme, die man kennen sollte: Die Datensammlung der Diagnose hält **Anfang und Ende jedes Programms** fest. Das bleibt in der eigenen Instanz – wer die Sammlung oder ihren CSV-Ausdruck weitergibt, gibt diese Zeitpunkte aber mit.

## Kompatibilität und Grenzen

- Geprüft gegen eine Waschmaschine (WCR860/EK037), eine Spülmaschine (G5840/EK037) und einen Backofen (H2469BP/EK057).
- Kühl- und Gefriergeräte sind lokal meist nur lesbar; Die Firmware lehnte Schreibbefehle ab.
- Steuern setzen MobileStart am Gerät voraus; Manche Firmwares antworten auf DOP2-Schreibbefehle mit 404 oder 500.
- EcoFeedback gibt es nicht überall. Die hier geprüfte Spülmaschine führt über kein lesbares Leaf einen Energie- oder Wasserzähler – dort müssen die Werte aus der Cloud kommen.
- Push ist eine Zugabe nach bestem Bemühen, das Abfragen der Normalfall.

## Diagnostizieren

Alles in diesem Abschnitt ist **ab Werk aus** und wird im täglichen Betrieb nicht gebraucht. Es dient einer einzigen Frage: Welches Rohfeld _dieses_ Geräts trägt Energie und Wasser? Die Feldnummern sind je Baureihe verschieden, und die Vorgaben im Adapter stammen von einem WCR860.

**Rohfelder.** Schreibt alle Felder des Eco-Leaf nach `eco.fieldsJson` statt nur der zwei ausgewerteten.

**Datensammlung.** Legt je abgeschlossenem Programm einen Datensatz an – Modell, Programm, alle Rohfelder und am Ende den Schlussstand jedes antwortenden Leafs. Damit sich daraus eine Zuordnung ergibt, braucht der Adapter einen Vergleichswert: entweder aus einem Cloud-Adapter oder nach jedem Programm von Hand in `collection.inputEnergy` und `collection.inputWater` eingetragen. In `collection.progress` steht, was noch fehlt; in `collection.finding` das Ergebnis: welches Feld passt, mit welchem Teiler und wie genau.

**Blatt-Suche.** DOP2 adressiert Daten als `Unit/Attribut`, und nur eine Handvoll dieser Adressen ist überhaupt irgendwo dokumentiert. Die Suche arbeitet den Adressraum schonend genug ab, um das Modul nicht zu überlasten; In `collection.scanJson` Sammelt sich, was geantwortet hat – samt Seriennummer, MAC, IP und WLAN-Namen. **Zum Teilen `collection.scanJsonAnonym` verwenden:** dieselben Daten, diese Angaben maskiert. Adressen, deren Antwort der Adapter noch nicht dekodieren kann, gelten mit Fehlertext und Rohbytes als beantwortet – der Scan wird damit immer fertig. Mit `collection.trendLeaf` Lässt sich ein einzelnes Blatt während eines laufenden Programms engmaschig mitschreiben – das Feld, dessen Wert mit dem Verbrauch mitwächst, ist das Gesuchte.

**CSV-Ausdruck.** Der Knopf im Diagnose-Reiter legt zwei Tabellen im Dateibereich der Instanz ab und öffnet die erste:

- `collection-<Datum>.csv` – eine Zeile je Programm: Zeiten, Programm, die Vergleichswerte, jedes Rohfeld in einer eigenen Spalte, und je Leaf-Feld der Stand bei Anfang, bei Ende und die Differenz dazwischen. Bei Lebenszählern sagt allein die Differenz etwas aus.
- `finding-<Datum>.csv` – eine Zeile je Feld: Übereinstimmung mit dem Vergleichswert, bester Teiler, mittlerer und größter Abweichung. Das ist die Antwort, weil die Sammlung läuft.

Semikolon als Trennzeichen, Komma als Dezimalzeichen, BOM – ein Doppelklick öffnet sie in der Tabellenkalkulation.

**Ein unbekanntes Gerät erkunden.** [docs/geraet-erkunden.md](/#/docs/adapterref/iobroker.miele-local/docs/geraet-erkunden.md) beschreibt das ganze Verfahren der Reihe nach: wann man scannt, woran man eine Abweisung von einem Überlastsignal unterscheidet, wie man eine Zahlenreihe liest, wenn man eine hat, und was ein neu verstandenes Feld braucht, bevor daraus ein Datenpunkt wird. Es hält auch fest, was _nicht_ funktioniert hat, damit es niemand wiederholt.

## Rechtliche Hinweise / Haftungsausschluss

Dies ist ein **inoffizielles, privat entwickeltes** Projekt und steht **in keiner Verbindung zur [Miele & Cie. KG](https://www.miele.com/)** , wird von dieser weder unterstützt noch geprüft. „Miele“, „Miele\@home“ und zugehörige Namen sind Marken der [Miele & Cie. KG](https://www.miele.com/) und werden hier nur beschreibend verwendet, um die Kompatibilität anzugeben. Informationen zu den Geräten selbst gibt es beim Hersteller unter <https://www.miele.com/> .

Der Adapter nutzt ein lokales Protokoll, das durch **Reverse Engineering** öffentlich dokumentiert wurde. Die Nutzung erfolgt **auf eigene Gefahr** ; Je nach Gerät und Firmware können sie Gewährleistungsansprüche berühren. Die Software steht unter der MIT-Lizenz **ohne jede Gewährleistung** (siehe LICENSE). Der Autor haftet nicht für Schäden an Geräten, Daten oder sonstigen Folgen der Nutzung.

## Danksagung

Besonderer Dank gilt **[meistermopper](https://github.com/meistermopper)** , einem erfahrenen ioBroker-Adapterentwickler, der diesen Adapter unaufgefordert durchgesehen und wesentliche Merkmale beigesteuert hat: die periodische Hintergrundsuche für Geräte, die aus der Bereitschaft aufwachen, einen Verbindungszustand je Gerät, korrigierte Rollen und Einheiten, ausdrückliche Vorgabewerte für alle Datenpunkte und die deutsche Dokumentation. Seine Arbeit ist in Version 0.3.0 eingeflossen.

Das lokale Protokoll (`MieleH256`, DOP2, Provisionierung) basiert auf der öffentlichen Reverse-Engineering-Arbeit der Projekte `MieleRESTServer` (akappner), `home-assistant-miele-mobile` und `ha-miele-at-lan` Die

## Danksagung

Die Programm- und Phasentabellen in `lib/enums.js` und die Zuordnung der Gerätetypen stammen aus [Home Assistant](https://github.com/home-assistant/core) (Apache License 2.0, © Home Assistant Authors), übernommen über [ha-miele-at-lan](https://github.com/tiehfood/ha-miele-at-lan) (MIT, © tiehfood) und abgeglichen mit [ioBroker.miele-unbound](https://github.com/meistermopper/ioBroker.miele-unbound) (MIT, © meistermopper). Danke an alle drei Projekte.

Die Übersetzungen von Status, Phasen und Programmnamen in `lib/werte_ha.js` (für die Gerätekarten im Device-Manager) sind die Community-Übersetzungen der Miele-Integration von Home Assistant (Apache License 2.0, © Home Assistant Authors), ausgelesen mit `tools/werte-uebersetzungen.js`; Lücken und einige Berichtigungen stehen in `lib/werte_eigen.js` Die

## Lizenz

MIT-Lizenz – Copyright (c) 2026 Immanuel <github@freitag.online>

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.7.6 (2026-12-24)
- (SmarthomeElektroniker) Lehnt ein Gerät die Anfrage ab, nennt das Log jetzt die Ursache und was zu tun ist, statt nur „No Miele devices found“: **HTTP 404** heißt in der Regel, dass das Gerät die GroupID aus den Einstellungen nicht kennt, **HTTP 403**, dass der GroupKey nicht passt (Issue #36). Danke an woupi
- (SmarthomeElektroniker) Anmeldung: Der Adapter fragt beide Miele-Server nach allen Haushalten des Kontos und nimmt den, den die Geräte im Netz ansagen. Bisher war es immer der erste. Passt keiner, steht das im Ergebnis, samt Rat; ein schon gespeicherter, passender Schlüssel wird dann nicht überschrieben (Issue #36). Danke an woupi
- (SmarthomeElektroniker) Verlauf: Energie, Wasser und Dauer je Programm lassen sich auch in **influxdb** oder **sql** schreiben. Gibt es die gewählte Instanz nicht, gilt die Standard-History des Systems; läuft sie nicht oder lehnt sie ab, steht das im Log. Eine vorhandene Einstellung gilt unverändert weiter. Danke an deta
- (SmarthomeElektroniker) Waschmaschine: Programm 123 heißt „Dunkles/Jeans“ (bisher „Jeans“), wie in der Miele-Cloud. Danke an deta und KPIotr89
- (SmarthomeElektroniker) Verlauf: Startet kurz nach dem Programmende das nächste Programm, fehlte das erste bisher im Verlauf. Danke an Merlin123 für das Protokoll
- (SmarthomeElektroniker) Verlauf: Energie und Wasser des vorigen Programms werden nicht mehr dem nächsten zugeschrieben. Meldet das Durchflussfeld 0, obwohl der Gerätezähler weitergelaufen ist, gilt der Gerätezähler
- (SmarthomeElektroniker) Robuster: Ein Fehler in einer Abfrage hält die Abfrageschleife nicht mehr an, Eco-Abfragen laufen nie doppelt, und leere Eco-Datenpunkte mit eigenen Einstellungen (z. B. Aufzeichnung) werden nicht mehr gelöscht

### 0.7.5 (2026-12-19)
- (SmarthomeElektroniker) Gerätearten-Namen berichtigt: Die Tabelle hinter dem Objektnamen war ab Typ 16 verrutscht. Typ 27 ist das Induktionskochfeld (hieß „Mikrowelle“, z. B. KMDA7876), 18 der Dunstabzug, 19–21 die Kühl-/Gefriergeräte, 23 der Saugroboter, 25 die Wärmeschublade, 67 der Dialoggarer; die Typen 3–9, 14, 31–34, 45, 68, 73 und 74 haben jetzt ebenfalls einen Namen. Kochfelder (14, 27, 74) bekommen auf der Gerätekarte keine Ein/Aus-, Start/Stopp- oder Lichtknöpfe mehr, und Befehle an `control.*` eines Kochfelds werden abgelehnt (Issue #35). Danke an LeideX

### 0.7.4 (2026-12-18)
- (SmarthomeElektroniker) Neuer Datenpunkt `info.unreachable` je Gerät (Rolle `indicator.maintenance.unreach`), immer die Umkehrung von `info.connected`. Der Type-Detector, den vis und iot nutzen, wertet die Rolle `indicator.reachable` nicht mehr aus; `info.connected` bleibt für bestehende Skripte unverändert (Issue #34)
- (SmarthomeElektroniker) Anmeldehilfe (Reiter Anmeldung und README): steht jetzt gleich am Anfang, dass die Anmeldung am Rechner im Browser läuft und weder Handy noch Miele-App nötig sind. Danke an deta

### 0.7.3 (2026-12-06)
- (SmarthomeElektroniker) Programmphasen, die in keiner bekannten Tabelle stehen, meldet der Adapter jetzt einmal je Gerät und Wert im Log (info), z. B. 11000, die der Trockner TE100CWP vom Einschalten bis zum Programmende meldet. Der Rohwert bleibt in `state.programPhase`, der Text lautet „Phase 11000“ – einen Namen erfindet der Adapter nicht. Wer weiß, was sein Gerät in so einer Phase anzeigt, meldet es gern. Danke an Merlin123
- (SmarthomeElektroniker) Phasentabellen nach Home Assistant ergänzt: Trockner 525 (Hygienetrocknen), Waschmaschine 11052 (pausiert) und 11053 (abgebrochen), samt deutschen Namen und den Übersetzungen für die Gerätekarten
- (SmarthomeElektroniker) Datenschutz: info-, Warn- und Fehlerzeilen im Log enthalten die volle Seriennummer nicht mehr – nur noch Modell und die letzten vier Stellen („TE100CWP …1746“), wie die Debug-Zeilen seit 0.7.0. Das gilt auch für Seriennummern in Fehlermeldungen und Objekt-IDs und für die lange Fabrikationsnummer, die manche Geräte an TechType hängen. Die Datenpunkt-IDs behalten die volle Seriennummer. Danke an Merlin123

### 0.7.2 (2026-12-04)
- (GermanBluefox) Die TCP-Ports des Push-Empfängers (`pushPort`, nur bei eingeschaltetem Push) und des Miele-Zeitdienstes (`timeServerPort`/`timeServerBind`, nur wenn er eingeschaltet ist) werden an den js-controller 8 gemeldet, sobald sie lauschen (`common.declareUsedResources`). Der js-controller führt sie je Host auf und warnt, wenn ein Port doppelt belegt ist; ältere js-controller-Versionen sind nicht betroffen

### 0.7.1 (2026-12-04)
- (SmarthomeElektroniker) Restzeit, die stehen bleibt, wird jetzt geschätzt: Manche Geräte (z. B. der Trockner TE100CWP) melden die Restzeit in `/State` nur beim Programmstart und zählen sie nie herunter. Bleiben die ersten Werte eines laufenden Programms (verstrichene Zeit 0) mindestens 3 Minuten und zwei weitere Abfragen lang unverändert, zählt der Adapter nach der Uhr (nie unter 0, angehalten in der Pause, die Gerätewerte gelten wieder, sobald sie sich ändern). Verstrichene Zeit, Ende und Fortschritt folgen; der neue Datenpunkt `state.remainingEstimated` und eine „≈“-Zeile auf der Gerätekarte zeigen, dass die Werte geschätzt sind. Danke an Merlin123 für den Feldbericht und das Debug-Log
- (SmarthomeElektroniker) `info.localControl` meldet `no` statt `unknown`, wenn der Leaf-Scan abgeschlossen ist und keine einzige Adresse geantwortet hat, auch bei leerem `xkmType` (ein solches Modul spricht kein DOP2). Danke an Merlin123

### 0.7.0 (2026-12-03)
- (SmarthomeElektroniker) Steuerung: Bei **HTTP 404** steht im Kommentarfeld `c` eines abgelehnten Befehls jetzt klar, dass das Modul keine lokale DOP2-Steuerung anbietet (read-only, EK057-Klasse) – statt der irreführenden Rückfrage „is MobileStart enabled?“. Bei anderen HTTP-Fehlern bleibt der MobileStart-Hinweis. Danke an gr2m für den ausführlichen Field-Report (Issue #25)
- (SmarthomeElektroniker) Neuer Datenpunkt `info.localControl`, abgeleitet aus `xkmType`: `no` für die read-only-Klasse EK057, `yes` für die Klasse EK057S (DOP2 und Befehle werden angenommen), sonst `unknown` – so sieht man sofort, ob das Gerät lokal steuerbar ist
- (SmarthomeElektroniker) **Datenschutz-Korrektur** im anonymisierten Leaf-Scan (`scanJsonAnonym`): Die BSSID des Access Points in Leaf `14/1568` (Feld 14) wird jetzt zuverlässig maskiert – auch eine rein numerische BSSID, die die MAC-Erkennung nicht sieht. Die Funkdiagnose (Frequenz, Kanal, RSSI) bleibt sichtbar (Issue #25)
- (SmarthomeElektroniker) Leaf-Scan hängt nicht mehr: Startete ein Scan, während ein EK057S-Gerät aus war, antwortete der Wach-Check dauerhaft mit 500, und der Scan zählte nie wieder. Ein Statuswechsel lässt die Wach-Frage jetzt neu zu. Status 12 (Service / leerer Wassertank, z. B. DGC 7880 X) wird gescannt, statt den Scan zu blockieren (Issue #25)
- (SmarthomeElektroniker) `DishWasherProgramId` 217 ist „Normal“ (G7766, Issue #25)
- (SmarthomeElektroniker) **Datenschutz-Korrektur** im Debug-Log: Manche Geräte (z. B. der Trockner TE100CWP) hängen an `TechType` die volle Seriennummer an; die kurze Gerätekennung in Protokollzeilen (Modell + letzte vier Stellen) schrieb sie dadurch doch aus. Der Modellname wird jetzt vor der Nummer abgeschnitten. Danke an Merlin123 für den Feldbericht
- (SmarthomeElektroniker) Mehr Diagnose auf Log-Stufe debug: die rohe `/State`-Antwort (ohne `ExtendedState`) bei jeder Änderung, der HTTP-Status des DOP2-Leafs `2/256` (Rest-/Laufzeit live) bei jeder Änderung und der Grund, sobald der Leaf-Scan zu warten beginnt (im Programm fragt er erst nach 10 Minuten ohne Statuswechsel, dann höchstens einmal je Minute). Das hilft herauszufinden, warum Restzeit und Fortschritt bei manchen Geräten stehen bleiben (Forenbericht von Merlin123)
- (SmarthomeElektroniker) README: Hinweis für US-Konten (Login mit Land `us`, GroupKey aus Region EU, kein US-REST-Host) und eine Tabelle bekannter Geräte nach XKM-Typ (EK057 read-only vs. EK057S volle DOP2-Steuerung)

### 0.6.1 (2026-11-24)
- (SmarthomeElektroniker) `state.mobileStart` las das falsche Element von `RemoteEnable`. Das Gerät meldet `[Fernsteuerung, SmartGrid, MobileStart]` in derselben Reihenfolge wie die Miele-Cloud (`fullRemoteControl`, `smartGrid`, `mobileStart`); bisher erschien das zweite Element (SmartGrid) als MobileStart, MobileStart blieb also `false`, und Waschmaschinen mit eingeschaltetem SmartGrid zeigten `true`. Neue Datenpunkte `state.fullRemoteControl` (alle Geräte) und `state.smartGrid` (Waschmaschinen, Trockner, Waschtrockner). Danke an Reinfelderjung für den genauen Bericht mit Rohwerten
- (SmarthomeElektroniker) Deutsch: Waschprogramm 50 (`dark_garments`) heißt jetzt „Dunkles“ (bisher „Dunkles/Jeans“, das ist Programm 10048 `dark_jeans`), wie am WCR860 angezeigt. **Sichtbare Änderung:** der deutsche `state.programText` ändert sich entsprechend
- (SmarthomeElektroniker) Polnisch: „Expres 20“ (Waschmaschine) und „Expres“ (Trockner) mit einem s, die Schreibweise der neueren Geräte (Bedienblenden WWF 664 und TWF 760 WP). Danke an @KPIotr89 für die Rückmeldung
- (SmarthomeElektroniker) Abfragetakt: Direkt nach dem Einschalten (Status 2 „Ein“) wird ein Gerät 5 Minuten lang im aktiven Takt abgefragt. Unmittelbar nach dem Einschalten meldet `/State` noch Programm 0; Status 3 „Programmiert“ mit dem gewählten Programm folgt erst später (WCR860: bei der nächsten Abfrage). Im Ruhetakt (2 min) konnte diese nächste Abfrage erst kommen, als das Gerät schon wieder aus war, sodass das gewählte Programm nie erschien

### 0.6.0 (2026-11-19)
- (SmarthomeElektroniker) Der DOP2-Parser liest Typ 33 (Liste von Strukturen, AStruct). Bisher scheiterte ein Leaf, das ihn enthält (z. B. `2/1585`, `2/17`, `2/131`), komplett mit „Unknown DOP2 field type 33“.
- (SmarthomeElektroniker) Der Gerätekontext `2/1585` (ersatzweise `2/391`) wird unabhängig vom Waschmaschinen-Leaf `2/6195` abgefragt. Werte des geräteeigenen EcoFeedback (Felder 6.3–6.6, 6.29, 6.31) beachten den Einheitentyp (121/46 = Wh, 45 = kWh, 44 = l) und entstehen nur, wenn das Gerät sie führt; TwinDos/AutoDos-Behälter (6.7) erscheinen als JSON. Geräte ohne `2/6195` (Spülmaschine) bekommen Energie und Wasser je Programm aus der Differenz der Lebenszähler 6.5/6.6. Die Werte „letztes Programm“ ersetzen `eco.*` im laufenden Programm nicht mehr.
- (SmarthomeElektroniker) Leaf-Suche: Antworten, die sich nicht dekodieren lassen, gelten als beantwortet (Status 200, Fehlertext und Rohbytes getrennt abgelegt) – die Suche wird damit immer fertig. Neu `collection.scanJsonAnonym` ohne Seriennummer, Modulnummer, MAC, IP und WLAN-Namen, zum Teilen.
- (SmarthomeElektroniker) `/State.ExtendedState` wird protokolliert (debug) und als Hex-Rohwert in `collection.extendedState` abgelegt, nur zur Diagnose.
- (SmarthomeElektroniker) Namen nach den Messungen vom 13.11.2026 (Objekt-IDs unverändert): `eco.energy`/`eco.energyWh` „Heizenergie (Vorgabe bei 230 V)“, `detail.process.heatingEnergy`/`heatingTime` „(Vorgabe)“, Feld 16 `energyConsumed` „Antriebsenergie“ in Wh (Endstand bleibt nach dem Programm stehen), Feld 4 „Laufzeit“.
- (SmarthomeElektroniker) Debug-Protokoll: je Gerät eine Zeile für 2/6195, 2/1585, 2/391 und ExtendedState, ohne vollständige Seriennummer.
- (KPIotr89) Neue Option **Sprache der Text-Datenpunkte** (Abfrage & Werte): `statusText`, `programText`, `programPhaseText`, `programTypeText`, `dryingStepText` und die Wertelisten der Rohwerte in einer der elf Admin-Sprachen. Vorgabe unverändert (Deutsch oder Englisch, je nach „Datenpunkt-Namen auf Deutsch“); fehlende Übersetzungen fallen auf Englisch zurück. Polnische Programmnamen für Waschmaschinen und Trockner, wörtlich aus den polnischen Miele-Gebrauchsanweisungen, auch auf den Gerätekarten. Danke an @KPIotr89 für den Beitrag (PR #23)

### 0.5.2 (2026-11-12)
- (SmarthomeElektroniker) Fehlerbehebung: Eine Karte konnte „nicht verbunden“ zeigen und trotzdem den Ein-Knopf (oder das Licht) anbieten. Nach Stopp oder Neustart des Adapters behielten die `control.can*`-Datenpunkte ihren letzten Wert, ebenso bei Geräten, die beim Start nicht gefunden wurden. Jetzt setzt der Adapter sie beim Beenden und für jedes beim Start nicht gefundene Gerät zurück; ein nicht erreichbares Gerät oder eines mit Status 255 („nicht verbunden“) bekommt gar keinen Knopf
- (SmarthomeElektroniker) Der Lichtknopf hängt jetzt ebenfalls an zwei Nur-Lese-Datenpunkten, `control.canLightOn` und `control.canLightOff` (genau einer ist true, solange das Gerät erreichbar ist). Die Karte sieht aus wie bisher
- (SmarthomeElektroniker) Deutsche Texte: `fan_plus` heißt jetzt „Heißluft plus“ (bisher „Umluft“, auch in den Kombinationen mit Feuchtigkeit plus und Mikrowelle), `eco_fan_heat` „Eco-Heißluft“, Programm `automatic` „Automatik“ (bisher „Automatic“), Trockenstufen 4–7 berichtigt (standen falsch) zu „Handbügelfeucht 1/2“, „Maschinenbügelfeucht“, „Glätten“. **Sichtbare Änderung:** die deutschen `state.programText` und `state.dryingStepText` ändern sich entsprechend – Skripte, die auf den alten deutschen Text vergleichen, müssen angepasst werden
- (SmarthomeElektroniker) Französisch: der Aus-Knopf heißt „Éteindre“ (bisher „Arrêt“) und Ein „Allumer“, damit Aus und Stopp („Arrêter“) klar unterscheidbar sind

### 0.5.1 (2026-11-12)
- (SmarthomeElektroniker) Gerätekarten im Device-Manager zeigen Status, Programm, Phase, Programmart und Trockenstufe in der Systemsprache des ioBroker, in allen elf Admin-Sprachen. Bisher standen auf der Karte die `…Text`-Datenpunkte, die der Adapter nur auf Deutsch oder Englisch schreibt. Jetzt nutzt die Karte die Rohwerte (`state.status`, `programId`, `programPhase`, `programType`, `dryingStep`) mit einer Wertetabelle in der Systemsprache; die `…Text`-Datenpunkte bleiben unverändert, Skripte, die damit vergleichen, laufen weiter
- (SmarthomeElektroniker) Übersetzungen: die Community-Übersetzungen der Miele-Integration von Home Assistant, eigene Übersetzungen, wo dort eine Sprache fehlt (Ukrainisch, Polnisch, große Teile von Russisch und Niederländisch, Status 144/145), und einige Berichtigungen. Programmnamen nur aus Home Assistant, sonst Englisch – nichts geraten
- (SmarthomeElektroniker) Beschreibungen von `control.can*` und `state.progress` in allen elf Sprachen

### 0.5.0 (2026-11-12)
- (SmarthomeElektroniker) Device-Manager (`@iobroker/dm-utils`, Issue #22, Anregung von mcm1957): je Gerät eine Karte für den laufenden Betrieb. Im Kopf stehen Name und Modell, die Seriennummer einmal darunter. Status, Programm, Phase, Startzeit, Restzeit und voraussichtliches Ende (groß) sowie ein Fortschrittsbalken; leere Werte werden ausgeblendet statt als leere Zeile zu erscheinen. Störung, offene Tür, Hinweise im Gerätedisplay und ein gesperrter Fernstart (MobileStart) erscheinen als farbige Zeile, solange sie anstehen. Aufgeklappt zeigt die Karte weitere Werte (Temperaturen, verstrichene Zeit, Schleuderdrehzahl, Licht, MobileStart, EcoFeedback, Betriebsstunden). Bewusst keine Konfigurationsaktionen auf den Karten
- (SmarthomeElektroniker) Mit freigegebener Steuerung zeigt die Karte nur die Befehle, die gerade sinnvoll sind und die das Gerät kann: aus → Ein; bereit/programmiert → Start, Aus; läuft → Pause, Stopp; pausiert → Start, Stopp; Ende/Störung → Aus. Start nur mit MobileStart, Pause nur bei Waschmaschinen und Trocknern, kein Schalten von Kühlgeräten und Kochfeldern. Die Knöpfe folgen dem Zustand live; jeder Befehl außer Licht fragt nach und schreibt die vorhandenen `control.*`-Datenpunkte
- (SmarthomeElektroniker) Das Licht ist ein einziger Umschalter: Symbol, Beschriftung und Tooltip zeigen den aktuellen Zustand, ein Klick schaltet ins Gegenteil, ohne Rückfrage. Die Prozentzahl steht direkt am Fortschrittsbalken
- (SmarthomeElektroniker) Fehlerbehebung: Handeingaben, Scan-Schalter und Feinaufzeichnung der Datensammlung (`collection.*`) wirkten nicht, seit der Kanal in 0.3.38 von `sammlung` umbenannt wurde
- (SmarthomeElektroniker) Neue Datenpunkte `control.canPowerOn`, `canPowerOff`, `canStart`, `canPause`, `canStop` (nur lesen, auch für VIS) und `state.progress` (Programmfortschritt in %)

### 0.4.3 (2026-11-10)
- `control.powerOn`/`powerOff` schalten jetzt wie die Miele-App: DOP2-Leaf `2/1586` (Gerätezustand 4 = ein, 1 = aus), bei HTTP 500 wecken mit `{"DeviceAction":2}` und wiederholen (höchstens zwei Runden), der bisherige UserRequest `2/1583` nur noch als Rückfall; Kaffeevollautomaten mit Protokollversion 2 über Dop1-Objekt 1101. Die Wirkung wird durch Nachlesen des Status geprüft, Fehler werden nach HTTP-Status erklärt (403/404/500), RemoteEnable wird nur protokolliert, jeder Schritt steht im Debug-Log.

### 0.4.2
- (SmarthomeElektroniker) Pflege: Versionshinweise im `io-package.json` gekürzt (Repository-Checker W1032/W2004), keine funktionale Änderung

### 0.4.1
- (SmarthomeElektroniker) Neue Option **Geräteuhr auf Ortszeit halten** (Push & Ports, Standard aus): prüft `Settings/TimeSync` beim Start und stündlich und stellt die Geräteuhr auf die Ortszeit des ioBroker, wenn sie mehr als 2 Minuten abweicht. Geschrieben wird nur das Feld `DateTime`. Datenpunkte `info.timeSync.lastSet` und `info.timeSync.lastDeviation` je Gerät

### 0.4.0
- (SmarthomeElektroniker) Neuer optionaler **Miele-Zeitdienst** (Push & Ports, Standard aus): beantwortet die HTTP-Zeitabfrage der Geräte `GET http://ntp.mcs2.miele.com/V2/NTP/` mit `{"time":<Unix-Sekunden>}`, damit Geräte ohne Internet die richtige Uhrzeit behalten. Die Geräte müssen zu ihm umgeleitet werden (Ziel-NAT am Router oder DNS-Umschreibung) – siehe „Zeitdienst für die Geräte". Beantwortete Abfragen zählt `info.timeServer.*`, je Absender `info.timeServer.clients.*`
- (SmarthomeElektroniker) Leaf-Tabelle: `DateTimeInfo` ist Attribut 122 in Unit 14 (`14/122`), nicht `2/122`

### 0.3.47
- Ein Befehl unter `control.*`, der nicht ausgeführt werden kann (Steuerung aus, Gerät nicht verbunden, HTTP-Fehler, Verbindungsfehler), wird jetzt bestätigt (`val=false`, `ack=true`), der Grund steht im Kommentar `c` des Datenpunkts, dazu eine passende Qualität `q`. Bisher blieb er unbestätigt stehen – ein `control.powerOn` stand so 52 Tage da.
- Unbestätigte Befehle von vor einem Neustart werden beim Start geschlossen und **nicht** an das Gerät gesendet.
- `remainingMinutes`/`remainingHHMM` sind 0, solange das Gerät aus, fertig oder nicht verbunden ist (Status 1/7/255), und es wird kein Programmende berechnet. Eine G5840 meldete ausgeschaltet eine Restzeit von 0:01.
- Verbindungsverlust zu einem Gerät und seine Rückkehr stehen je einmal im Log (Stufe info, bisher nur debug).
- Die IP-Suche bei Ausfall („Bei Ausfall die neue IP im Subnetz suchen“) läuft auch dann im Hintergrund, wenn die mDNS-Suche aus ist – also genau im Docker-Bridge-Betrieb, für den sie gedacht ist. Sie fragt nur Geräte, deren Abfrage gerade scheitert, und durchsucht jedes /24-Netz mit einem fehlenden Gerät, nicht nur das Netz der ersten eingetragenen IP.

### 0.3.46
- Nur das laufende Gerät wird im kurzen Takt abgefragt („Abfrageintervall (aktiv)“), Geräte in Ruhe behalten den Ruhetakt. Bisher wurden alle Geräte im kurzen Takt abgefragt, sobald eines lief – weniger Anfragen an die Miele-Module, die nur eine Verbindung gleichzeitig bedienen.

### 0.3.45
- Die letzte deutsche Datenpunkt-ID ist weg: `eco.quelle` heißt jetzt `eco.source`, der Wert ist immer englisch. Vorhandene Installationen ziehen beim Start um.
- `statusText`, `programText`, `programPhaseText`, `programTypeText` und `dryingStepText` folgen der Option „Deutsche Namen“ - ist sie aus, sind die Texte englisch (bisher immer deutsch).
- Restliche deutsche Log- und Fehlermeldungen übersetzt; die CSV-Dateien heißen `collection-<Datum>.csv` und `finding-<Datum>.csv`.
- Alle JSDoc-Kommentare vollständig (keine Lint-Warnungen mehr); `@iobroker/testing` 6.3.0.
- `eco.felderJson` heißt jetzt `eco.fieldsJson` (Umzug beim Start).
- Einstellungen tragen englische Namen: aus `sammlerAktiv`/`sammlerCloud`/`sammlerCloudInstanz` wurden `collectorActive`/`collectorCloud`/`collectorCloudInstance`, aus `leafDatenpunkte` wurde `leafStates`, aus der Zählertabelle `zaehler` wurde `energyMeters`. Vorhandene Einstellungen werden beim Start einmalig übernommen (Review 03.10.2026).
- Hintergrundschleifen (Eco, Betriebsstunden, Sekunden, Suche, Push-Erneuerung, Leaf-Verlauf) planen den nächsten Lauf erst nach dem Ende des vorigen – keine überlappenden Läufe mehr, wenn ein Gerät langsam antwortet.

### 0.3.38
- **Die Objekt-IDs sind jetzt durchgängig englisch.** Der Diagnosekanal hieß `sammlung` und
  trug ausschließlich deutsche Datenpunktnamen (`befund`, `fortschritt`, `datenJson`,
  `leafVerlaufFein` …), dazu vier deutsche im sonst englischen Kanal `history`
  (`laufendSeit`, `zaehlerStart`, `gemessenLetzter`, `gemessenTotal`) - zusammen 57 von
  446 Objekten. Im Aufnahmeantrag hielt der Prüfer sie deshalb für von Hand angelegte
  Skript-Datenpunkte. Aus `sammlung` wurde `collection`, aus `befund` wurde `finding`,
  aus `laufendSeit` wurde `runningSince`.
- **Beim ersten Start zieht der Adapter um.** Jeder vorhandene Wert wandert an seine neue ID,
  erst danach fällt der alte Punkt weg. Gesammelte Daten gehen nicht verloren - in einer
  laufenden Anlage sind das die Datensätze der Feldsuche, der Leaf-Scan über 882 geprüfte
  Adressen und die Verlaufsaufzeichnung. Eine frisch aufgesetzte Instanz findet nichts
  umzuziehen und schreibt nichts.
- **Aufgezeichnete Verläufe bleiben stehen**, aber unter der alten ID: Die Historie hängt am
  Objekt und zieht nicht mit. Betroffen sind nur die vier Zahlen im Kanal `history`.
- **Wer die alten IDs in eigenen Skripten benutzt, muss nachziehen.** Geprüft vor der
  Umbenennung: In 56 ioBroker-Skripten und in der Android-App des Betreibers kam keine
  einzige davon vor.
- Die IDs stehen jetzt in `lib/ids.js` an einer Stelle statt verstreut im Quelltext.

### 0.3.37
- **Klartext am Rohwert.** `status`, `programType`, `programPhase` und `programId` tragen ihre
  Werteliste jetzt in `common.states`, gebaut aus denselben Tabellen, aus denen auch die
  `…Text`-Datenpunkte kommen – damit können beide nicht auseinanderlaufen. Objektbrowser und VIS
  zeigen den Text, der Wert bleibt eine Zahl. Die `…Text`-Datenpunkte bleiben unverändert.
  Programmtabellen über 64 Einträgen bleiben außen vor; ein Backofen hat 168 davon, und die
  gehören nicht in jedes Objekt.
- **Beschreibungen, wo sie fehlten.** Kein einziges der 446 Objekte trug eine `common.desc`. Alles
  Beschreibbare hat jetzt eine, dazu der ganze Diagnosezweig, die drei Zeitstempel in
  Millisekunden und die fünf Rohwerte, deren Bedeutung nirgends dokumentiert ist. Bei
  `sammlung.leafVerlaufFein` stehen Format und ein Beispiel darin – ohne sie konnte niemand
  erraten, was einzutragen ist.
- **Admin neu geordnet.** „Geräte & Abfrage“ trug 25 Felder aus sechs unabhängigen Themen und ist
  nun in **Geräte** und **Abfrage & Werte** geteilt; die drei Eco-Feldindizes stehen bei der
  Diagnose, neben der Sammlung, die sie ermittelt. 18 Fließtextblöcke sind verschwunden: Ihr
  Inhalt steht als ein bis zwei Sätze unter dem Feld, zu dem er gehört, wo der Admin ihn zeigt.
  Sieben von 69 Feldern hatten vorher eine Hilfe, jetzt sind es 28.
- **Der Diagnosezweig entsteht nur, wenn er benutzt wird.** Seine vierzehn Datenpunkte je Gerät
  standen bisher bei jedem im Baum. Sie setzen jetzt eingeschaltete Datensammlung oder Leaf-Suche
  voraus; Suche und Feinaufzeichnung bringen den Kanal selbst mit, damit sie nicht still
  ausfallen.
- **CSV: Start, Ende und Differenz je Leaf-Feld.** Bisher trug ein Datensatz nur den Schlussstand
  der übrigen Leafs. Bei einem Lebenszähler wie `hoursOfOperation` sagt der über ein einzelnes
  Programm nichts – erst die Differenz tut das, und genau diese Leafs sind der einzige Weg bei
  Geräten, die 2/6195 gar nicht beantworten. Der Adapter liest den Stand jetzt auch bei
  Programmbeginn. Dazu im Ausdruck: die Seriennummer als eigene Spalte, die Adapterversion,
  Teiler und Einheit in den Überschriften, eine Einheit an der Temperatur und ein Vermerk an
  Datensätzen aus der Zeit vor den Zeitstempeln statt stillschweigend leerer Zellen.
- **Zweite Datei mit der Auswertung.** `befund-<Datum>.csv` führt eine Zeile je Feld:
  Übereinstimmung mit dem Vergleichswert, bester Teiler, mittlere und größte Abweichung. Das ist
  die Frage, wegen der die Sammlung läuft, und sie muss nicht mehr von Hand in der
  Tabellenkalkulation nachgebaut werden.
- **Behoben: Die Rolle `value.volume` war zurückgekehrt.** Eine neu hinzugekommene Tabelle führte
  eine Rolle wieder ein, die der ioBroker-Katalog nicht kennt; die Repository-Prüfung meldet sie
  als E1008. Es ist wieder `value`.
- **Objekt-IDs des Diagnosezweigs in einer Tabelle.** Umbenannt ist noch nichts, aber sie stehen
  jetzt in `lib/ids.js` statt verstreut über 180 kB Quelltext – eine spätere Umbenennung ist damit
  eine Änderung an einer Tabelle statt einer Suchaktion.
- **Geräteinterne Messwerte als Datenpunkte.** Der Adapter führt jetzt die Feldtabellen aller
  DOP2-Leafs, die die öffentlichen Reverse-Engineering-Projekte `MieleRESTServer` (akappner) und
  `ha-miele-at-lan` (tiehfood) dokumentieren - 52 Strukturen, darunter die für Backofen,
  Kaffeevollautomat, Störungen und Kommunikationsmodul, nicht nur die der Waschmaschine.
  Angelegt wird ein Datenpunkt erst, wenn das Gerät das Feld tatsächlich liefert; blind entsteht
  nichts. Geschrieben wird aus Abrufen, die ohnehin laufen - es kommt keine einzige Anfrage hinzu.
  Neuer Zweig je Gerät: `detail.<Kanal>.<Feld>`. Abschaltbar im Reiter „Diagnose".
- **Fehlerbehebung: Generic-Wertehüllen wurden an der falschen Stelle gelesen.** Miele verpackt
  jeden Messwert in eine kleine Struktur, und es gibt zwei Bauarten:
  `[Maske, Wert, Deutung]` und `[Maske, min, max, Istwert, Schrittweite]`. Der Adapter las immer
  den zweiten Eintrag - bei der ersten Bauart richtig, bei der zweiten das *Minimum*, und das ist
  bei jedem beobachteten Feld 0. Betroffen waren sieben Felder des Eco-Leaf, darunter
  `heatingTargetTemperature`: Während eines 40-Grad-Programms meldete das Gerät
  `[9, 0, 0, 40, 0, 0]` und der Adapter 0. Die Feldnummern innerhalb von Strukturen bleiben jetzt
  erhalten und werden benutzt.
- **Wasser: das EcoFeedback des Geräts hat Vorrang.** Wo es DOP2 2/1585 gibt, gilt dessen Wert für
  das letzte Programm; nur wo es ihn nicht gibt, zählt der Adapter weiter die Impulse des
  Durchflusszählers (Feld 21 / 200, über 24 Programme gegen den Hauswasserzähler belegt). Der neue
  Datenpunkt `eco.source` (bis 0.3.44 `eco.quelle`) sagt, aus welcher der beiden Quellen ein Wert stammt.
- **Der Datensammler schreibt alle Leafs mit.** Am Programmende liest der Adapter jedes
  antwortende Leaf einmal, schonend (fünf Sekunden zwischen zwei Anfragen, im Hintergrund) und
  hängt den Schlussstand an den Datensatz. Erst das macht die Sammlung für Geräte brauchbar, die
  2/6195 gar nicht beantworten - eine Spülmaschine, die dort schweigt, antwortet auf neunzehn
  andere Adressen. Die CSV führt sie als eigene Spalten, benannt wie `2/119.1 hoursOfOperation`.
- **Der Leaf-Scan durchsucht Unit 14.** Ein Backofen, der alle 882 gescannten Adressen mit 404
  beantwortete, wurde in den falschen Units gefragt: `ha-miele-at-lan` nennt die Programmlisten der
  Gargeräte unter 14/1570 und 14/1571.

### 0.2.1 (2026-08-18)
- Adopt ioBroker development guidelines and conformity rules.
- Translate internal log messages to pure English.
- Add explicit default metadata values (`def`) to all state definitions.
- Sanitize dynamic object IDs against forbidden characters.
- Add local verification test script (`npm run test:local`).
- Add German documentation (`README_de.md`).
- Fix dev-server packaging issue by removing redundant prepare script.
- Clarify step-by-step login instructions and i18n translations.
- Add CHANGELOG_OLD.md for historical pre-rename versions.
- Add per-device connectivity state (`info.connected`).
- Add periodic background discovery for waking/standby appliances.
- Add admin UI configuration for second-precise remaining time polling.
- Refine EcoFeedback state roles and measurement units.

### 0.2.1
- Veröffentlichung über GitHub Actions mit npm-Provenance (Trusted Publishing). Keine funktionalen Änderungen.

### 0.2.0
- Umbenennung von `miele-lokal` in `miele-local`: englischer Adaptername und Titel.
  Erste Version unter dem neuen Paketnamen.