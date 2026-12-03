---
chapters: {"pages":{"en/adapterref/iobroker.miele-local/README.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README.md"},"en/adapterref/iobroker.miele-local/README_de.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README_de.md"},"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md":{"title":{"en":"Ein unbekanntes Miele-Gerät erkunden"},"content":"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.miele-local/README.md
title: ioBroker.miele-local
hash: I3pKGfbSOn7oOI0YrAxUpCuHQk2FgL9K57uSO4lA638=
---
![Logo](../../../en/adapterref/iobroker.miele-local/admin/miele-local.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.miele-local.svg)
![Lizenz: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

# IoBroker.miele-local
*Lesen Sie dies in einer anderen Sprache: [Deutsche Dokumentation](/#/docs/adapterref/iobroker.miele-local/README_de.md).*

Dieser Adapter verbindet moderne **Miele@Home**-Geräte **lokal, ohne Internet**. Er spricht das lokale Miele-Protokoll (`MieleH256` / DOP2) direkt über das LAN - ohne Cloud-Konto während des Betriebs und ohne Umweg über die Drittanbieter-API von Miele.

> Die einmalige Anmeldung mit Ihrem Miele-Konto dient nur dazu, den haushaltsweiten lokalen Schlüssel (GroupID/GroupKey) abzurufen. Danach läuft der Adapter offline, und die Miele-App funktioniert unverändert weiter.

**Was es tut:** liest den Live-Status jedes Geräts im Klartext aus, zeichnet jedes abgeschlossene Programm mit dessen Verbrauch auf und startet, stoppt und pausiert die Geräte - sofern Sie dies erlauben.
**Was es benötigt:** ein Login sowie entweder mDNS in Ihrem Netzwerk oder die IP-Adressen der Geräte.

## Schnellstart
1. Installieren Sie den Adapter und erstellen Sie eine Instanz.
2. Wählen Sie auf dem Reiter **Login** Ihr Land aus und folgen Sie den drei folgenden Schritten.
3. Fügen Sie die erfasste `miele://…`-Adresse ein und klicken Sie auf **Fetch GroupKey**.
4. Speichern. Der Adapter findet Ihre Geräte und legt deren Datenpunkte an.

Wenn der Adapter in einem Docker-Container mit Bridge-Networking läuft, findet die Erkennung nichts - geben Sie die IP-Adressen daher manuell auf dem Tab **Appliances** ein. Siehe [Netzwerk](#network-ports-docker-push).

### Die Anmeldung, Schritt für Schritt
Die endgültige Adresse verwendet das Schema `miele://` der mobilen App. Desktop-Browser können sie nicht öffnen. Die Seite bleibt daher bei einem drehenden Ladesymbol stehen, und Sie lesen die Adresse selbst aus dem Browser aus.

1. **Bereiten Sie die DevTools vor.** Klicken Sie auf **Anmeldeseite öffnen** - ein neuer Tab öffnet sich. Drücken Sie dort **F12**, wechseln Sie

zur Registerkarte **Network** wechseln und das Protokoll beibehalten:

- **Chrome / Edge / Brave:** Aktivieren Sie **Preserve log**.
- **Firefox:** Zahnrad-Symbol ⚙️ → **Protokolle beibehalten**.
2. **Anmelden.** Geben Sie die E-Mail-Adresse und das Passwort Ihres Miele-App-Kontos ein. Die Seite bleibt danach hängen bei

ein sich drehendes Rad oder die Meldung eines fehlgeschlagenen Ladevorgangs - so sieht hier Erfolg aus.

3. **Adresse kopieren.** Scrollen Sie im Tab „Netzwerk“ zum letzten (meist roten) Eintrag, der beginnt mit

`redirect?redirect_uri=miele…` oder `miele://oauth2-code/…`. Rechtsklick → **Copy URL**, fügen Sie die URL in das Feld **miele:// redirect URL** ein und klicken Sie auf **Fetch GroupKey**.

GroupID und GroupKey werden anschließend in der Instanzkonfiguration gespeichert, wobei der Schlüssel verschlüsselt wird. Dieses Verfahren müssen Sie nie wieder durchführen.

**Anmeldung schlägt mit `invalid_request … unknown contextId` fehl?** Der Anmeldedienst von Miele wechselt während der Anmeldung zwischen zwei Domains und verliert seine Sitzung, wenn ein Werbeblocker oder ein strikter Schutz für Cookies von Drittanbietern dazwischenfunkt. Öffnen Sie die Anmeldeseite in einem privaten Fenster ohne Erweiterungen.

**Umzug auf ein anderes System.** GroupID und GroupKey ändern sich nie. Ein Backup der ioBroker-Konfiguration (z. B. BackItUp) übernimmt sie; auf einem frischen System dauert es zwei Minuten, die Anmeldung zu wiederholen. Die Admin-Seite zeigt den Schlüssel nur als Platzhalter an.

## Was Sie erhalten
Jedes Gerät wird zu einem Device mit seiner Seriennummer als ID. Darunter:

### `state` - was das Gerät gerade tut
| Datenpunkt | Bedeutung |
|---|---|
| `status` | Betriebszustand. Die Zahl enthält den Klartext als Werteliste, sodass der Objektbrowser und VIS "In use" anstelle von `5` anzeigen. |
| `programId` / `programText` | laufendes Programm |
| `programPhase` / `programPhaseText` | Phase innerhalb des Programms |
| `remainingMinutes`, `elapsedMinutes`, `startInMinutes` | Zeiten in Minuten |
| `remainingSeconds`, `elapsedSeconds` | auf die Sekunde genau, falls aktiviert |
| `estimatedEndTime` / `estimatedEndTimeText` | voraussichtliches Ende (Zeitstempel in ms / `HH:MM`) |
| `progress` | Programmfortschritt in % (verstrichen / (verstrichen + verbleibend)), 0, solange nichts läuft |
| `temperature`, `targetTemperature` (zuzüglich Zonen 2 und 3) | Temperaturen |
| `signalDoor`, `signalInfo`, `signalFailure` | Tür- und Signal-Flags |
| `mobileStart` | MobileStart auf dem Gerät aktiviert (drittes Element von `RemoteEnable`) |
| `fullRemoteControl` | Fernsteuerung in den Geräteeinstellungen aktiviert (erstes Element) |
| `smartGrid` | SmartGrid aktiviert, nur Waschmaschinen und Trockner (zweites Element) |
| `light`, `spinningSpeed`, `dryingStepText` | gerätespezifisch |
| `light`, `spinningSpeed`, `dryingStepText` | gerätespezifisch |

Die Rohwerte und ihre `…Text`-Gegenstücke existieren absichtlich nebeneinander: Der Rohwert ist das, was Sie vergleichen und grafisch darstellen, der Text ist das, was angezeigt wird. Seit 0.3.37 enthält der Rohwert selbst die Klartextliste, daher wird der Text-Datenpunkt an den meisten Stellen nicht mehr benötigt.

**Sprache der Texte.** Die `…Text`-Datenpunkte sind auf Deutsch geschrieben oder auf Englisch, wenn die Option "State names in German" deaktiviert ist. Daran hat sich nichts geändert, Skripte vergleichen gegen diese Namen.
Die Karten des Gerätemanagers verwenden sie nicht: Seit 0.5.1 zeigt eine Karte den Rohwert zusammen mit einer Werttabelle in der **Systemsprache** von ioBroker (alle elf Admin-Sprachen). Status, Programmtyp, Trocknungsschritt und Phase sind in jeder Sprache vollständig. Programmnamen stammen aus den Community-Übersetzungen von Home Assistant. Für Polnisch kommen die Programme von Waschmaschine und Wäschetrockner aus der polnischen Bedienungsanleitung von Miele (`lib/werte_eigen.js`, nur Namen, die dort wortwörtlich vorkommen). Wenn keine der beiden Quellen einen Namen liefert (Ukrainisch vollständig, Polnisch für die übrigen Geräte und für Programme, die in der Anleitung fehlen, Russisch und Niederländisch teilweise), zeigt die Karte den englischen Namen an. Es wird nichts geraten. Ein unbekannter Rohwert wird als seine Zahl angezeigt.

**Textdatenpunkte in einer anderen Sprache (optional).** *Polling & Werte → Sprache der Textdatenpunkte* schreibt `statusText`, `programText`, `programPhaseText`, `programTypeText` und `dryingStepText` sowie die Wertelisten der Roh-Datenpunkte in einer der elf Admin-Sprachen statt auf Deutsch oder Englisch. Wo für eine Sprache keine Übersetzung vorliegt, wird der englische Text geschrieben. Programmnamen stammen aus Home Assistant und bei Miele-Waschmaschinen und -Wäschetrocknern für Polen aus den polnischen Bedienungsanleitungen von Miele, wie auf den Karten. Die Standardeinstellung belässt alles, wie es war.

Bei ausgeschalteter Option "State names in German" bleiben Datenpunktnamen und -beschreibungen absichtlich als einfacher englischer Text erhalten. Ein mehrsprachiger Name würde im deutschsprachigen Admin wieder den deutschen Namen einblenden und die Option damit überflüssig machen.

### `control` - Befehle (nur mit aktivierter Gerätesteuerung)
`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`: Schreiben Sie `true`, um den Befehl zu senden. Der Adapter bestätigt jeden Befehl, der Grund für einen Fehlschlag steht im Kommentar des Datenpunkts.
`canStart`, `canStop`, `canPause`, `canPowerOn`, `canPowerOff` (schreibgeschützt) zeigen an, ob der Befehl im aktuellen Zustand sinnvoll ist und vom Gerät unterstützt wird. Die Gerätekarten zeigen damit ihre Schaltflächen an, VIS kann dasselbe tun.

### `info` - Was ist das Gerät
`connected`, `techType`, `fabNumber`, `matNumber`, `deviceType`, `xkmType`, `xkmVersion`, `protocolVersion`, `operatingHours`, und die Abfragezähler `pollTotal`, `pollErrors`, `pollRetries`, `pollErrorRate`. `lastError` enthält den Grund, warum die letzte Anfrage fehlgeschlagen ist.

### `eco` - Energie und Wasser
`eco.energy` (kWh), `eco.energyWh` (Wh), `eco.water` (l), sofern das Gerät sie bereitstellt, sowie `eco.source`, das angibt, aus welcher Quelle ein Wert stammt. Ausgelesen wird er über DOP2; bisher liefern ihn nur Waschmaschinen. **Die Energie ist keine Messung:** Eine Waschmaschine meldet die Heizenergie, die sie für den Hauptwaschgang *plant* - geplante Heizdauer × Nennleistung der Heizung bei 230 V (WCR860: 2020 W). Er wird einmal beim Start des Heizvorgangs festgelegt und nie aktualisiert; er enthält weder Motor, Pumpen und Elektronik noch die Heizenergie anderer Phasen, und Kalt- oder Kurzprogramme melden 0. An einer WCR860 gemessen trifft er die tatsächliche Heizenergie normaler Warmprogramme auf wenige Prozent genau, nicht aber den Gesamtverbrauch. Für einen echten Wert tragen Sie den Zählerstand eines Messsteckers auf dem Tab **Polling & values** ein - der Adapter erfasst dann, was jedes Programm tatsächlich aufgenommen hat.

Der Adapter fragt außerdem den Gerätekontext `2/1585` (und `2/391`) unabhängig vom Waschmaschinen-Leaf `2/6195` ab. Seine Werte erscheinen unter `detail.ecoFeedback` (nur, wenn das Gerät sie tatsächlich speichert): Energie und Wasser des letzten Programms (6.3/6.4), Lebenszeitzähler (6.5/6.6) und TwinDos-/AutoDos-Behälter (6.7). Die Werte des „letzten Programms“ ersetzen `eco.*` **nicht** - während eines Durchlaufs zeigen sie weiterhin das vorherige Programm. Geräte ohne `2/6195` (z. B. ein Geschirrspüler) erhalten ihren Verbrauch pro Programm aus der **Differenz der Lebenszeitzähler** zwischen Start und Ende; dann übernimmt `eco.*` diesen Wert, und `eco.source` gibt an, `Appliance (lifetime counters 2/1585)`.

### `history` und `stats` - was ausgeführt wurde
Jedes abgeschlossene Programm wird mit Dauer, Programm, Energie- und Wasserverbrauch erfasst. Die Geräte selbst speichern nichts, daher beginnt der Verlauf erst, wenn Sie die Funktion einschalten, und kann nachträglich nicht ergänzt werden. `history.cyclesJson` enthält die letzten Programme, `stats.week`, `stats.month`, `stats.year` und `stats.total` die daneben stehenden Summen.

### `control` - nur, wenn Sie es zulassen
`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`. Das Schreiben von `true` löst den Befehl aus, danach setzt sich der Datenpunkt selbst zurück. Befehle funktionieren nur, wenn **MobileStart / remote control** am Gerät aktiviert ist, und manche Firmware-Versionen lehnen DOP2-Schreibvorgänge grundsätzlich ab.

`powerOn` und `powerOff` schalten wie die Miele-App (seit 0.4.3): Sie schreiben den Gerätezustand in das DOP2-Leaf `2/1586` (4 = ein, 1 = aus). Wenn das Gerät schläft und mit HTTP 500 antwortet, wird es mit `{"DeviceAction":2}` aufgeweckt und der Schreibvorgang wiederholt, höchstens zweimal. Erst danach wird der ältere UserRequest `2/1583` versucht. Kaffeemaschinen mit Protokollversion 2 werden über Dop1 geschaltet. Anschließend wird der Status erneut gelesen; der Kommentar `c` des Datenpunkts gibt an, welcher Weg funktioniert hat und ob sich der Status geändert hat. Schlägt es fehl, erklärt `c` den HTTP-Status: **404** = das Kommunikationsmodul bietet keine DOP2-Steuerung (z. B. XKM EK057), **403** = die Fernsteuerung ist am Gerät ausgeschaltet, **500** = das Gerät nimmt den Befehl in seinem aktuellen Zustand nicht an. Mit der Instanz-Log-Stufe **debug** wird jeder Schritt mit Ressource, HTTP-Status und der Antwort als Hex protokolliert (ohne Schlüssel).

## Einstellungen
| Reiter | Inhalt |
|---|---|
| **Login** | Land, der geführte Login, die erfasste Adresse |
| **Geräte** | mDNS-Erkennung, der Fallback-IP-Scan, manuelle IP-Adressen |
| **Polling & Werte** | Poll-Intervalle, Namen der deutschen Bundesländer, Zeitangaben mit Sekundengenauigkeit, EcoFeedback, Energiezähler, Geräteinterna |
| **Push & Ports** | der optionale Echtzeitkanal und dessen eingehender Port, der optionale Zeitserver |
| **Steuerung** | der Schalter, der die beschreibbaren Datenpunkte erstellt |
| **History** | Aufzeichnung abgeschlossener Programme, Ringpuffer, Aufbewahrung, History-Adapter |
| **Diagnose** | alles zur Fehlersuche und Feldzuordnung - standardmäßig deaktiviert |
| **Fortgeschritten** | GroupID und GroupKey manuell |

Jedes Feld zeigt seine Erklärung direkt darunter im Admin an; diese Seite wiederholt sie nicht.

## Netzwerk: Ports, Docker, Push
| Richtung | Port | Zweck | Erforderlich |
|---|---|---|---|
| eingehend | TCP *Push-Port* (Standard: 18082) | Geräte senden Aktualisierungen an ioBroker | nur mit Push |
| ein/aus | UDP 5353 (mDNS) | Discovery und Push-Registrierung | für Discovery |
| ausgehend | TCP 80 → Geräte | Datenpunkte lesen, Befehle senden | ja |
| ausgehend | TCP 443 → miele-iot.com | GroupKey abrufen | nur Anmeldung |
| eingehend | TCP *Zeitserver-Port* (Standard 8780) | Geräte holen ihre Uhrzeit ab | nur mit dem Zeitserver |

Ohne Push wird **kein eingehender Port** benötigt. Für mDNS müssen ioBroker und die Geräte im selben Broadcast-Segment liegen. Getrennte IoT-WLANs oder VLANs, Firewalls (einschließlich der Windows-Firewall auf einem Testrechner) und Router, die Multicast filtern, verhindern die Erkennung ebenso. In all diesen Fällen ist die manuelle IP-Liste der zuverlässige Weg.

**Docker.** In einem Container mit Bridge-Networking wird Multicast nicht weitergeleitet, daher findet die Erkennung nichts. IP-Adressen von Hand eingeben, dann funktioniert das Polling normal. Push funktioniert dort gar nicht, weil die Geräte den Container nicht erreichen können: Die Callback-Adresse liegt hinter NAT.
Zuverlässiger Push benötigt `network_mode: host`.

**Funktionsweise von Push.** Der Adapter registriert sich pro Gerät als Haushalts-Peer (`PUT /Devices/<series>/SuperVision/<own-fab>`) und abonniert mit einer Callback-URL. Das Gerät sendet Änderungen danach ungefragt innerhalb einer Sekunde. Nicht jedes Modul kann dies: Die älteren XKM EK037 und EK057 nehmen das Abonnement an, senden aber nichts. Polling bleibt der zuverlässige Weg.

## Zeitserver für die Geräte (optional)
Miele-Geräte halten ihre Uhrzeit nicht per NTP, sondern über eine eigene HTTP-Anfrage aktuell. Das Kommunikationsmodul löst `ntp.mcs2.miele.com` auf und fragt alle 30 Sekunden nach, bis es eine Antwort erhält:

```
GET http://ntp.mcs2.miele.com/V2/NTP/ HTTP/1.1
Host: ntp.mcs2.miele.com
Accept: application/vnd.miele.v1+json
```

Miele beantwortet `{"time":<Unix seconds>}`. Ein Gerät **ohne Internetzugang** (IoT-Netzwerk ohne Ausgang) erhält diese Antwort nie: Seine Uhr driftet, und es bleibt nach der Umstellung möglicherweise auf Sommerzeit. Eine DHCP-NTP-Option oder ein NTP-Server in Ihrem Netzwerk hilft nicht - das Gerät verwendet kein NTP.

Der Adapter kann dieselbe Antwort auch in Ihrem Netzwerk geben. Aktivieren Sie **Push & Ports → Zeitanfrage der Geräte beantworten** (standardmäßig deaktiviert) und wählen Sie einen Port (Standard: 8780). **Allein bewirkt dies nichts**: Das Ziel ist im Modul fest vorgegeben, daher müssen Sie die Geräte umleiten - eine der folgenden Möglichkeiten:

1. **Router: Destination-NAT / Portweiterleitung.** Quelle = die Miele-Geräte, Ziel

`ntp.mcs2.miele.com` (derzeit `52.136.223.17`; prüfen mit `nslookup`) TCP 80, auf die IP-Adresse von ioBroker und den hier eingestellten Port übersetzt. In UniFi: *Settings → Routing → NAT → Destination NAT*.
Der Dienst kann auf einem hohen Port bleiben; der Router übernimmt die Umsetzung von 80 auf den Port.
**Wenn sich ioBroker im selben Subnetz wie die Geräte befindet**, fügen Sie für diesen Datenfluss zusätzlich eine Source-NAT (Masquerade, z. B. auf die eigene Adresse des Routers) hinzu. Andernfalls antwortet ioBroker dem Gerät direkt, die Antwort kommt nicht von der Adresse, die das Gerät angesprochen hat, und wird verworfen.
Erlauben Sie den Datenfluss außerdem in der Firewall des Routers, falls diese den Verkehr innerhalb dieses Netzwerks oder dieser Zone filtert.

2. **DNS-Umleitung** (AdGuard Home, Pi-hole, dnsmasq): `ntp.mcs2.miele.com` → ioBroker-IP. Der

Das Gerät verbindet sich anschließend mit Port 80 dieser IP, daher muss der Dienst dort erreichbar sein: Bei Docker bilden Sie Host-Port 80 auf den konfigurierten Port (`-p 80:8780`) ab. Ohne Docker setzen Sie entweder Port 80 (erfordert Root-Rechte oder `CAP_NET_BIND_SERVICE`) oder leiten Port 80 über die Host-Firewall weiter. Port 80 darf auf diesem Host nicht von einem anderen Webserver belegt sein.

**Docker:** Bei Bridge-Networking muss der Port im Port-Mapping des Containers enthalten sein. Soll ein neuer Port hinzugefügt werden, muss der Container neu erstellt werden. Ist einer der zugeordneten Ports nicht in Verwendung, verwenden Sie diesen.
**Firewall:** Eine Firewall auf dem Host (z. B. Synology DSM) muss TCP-Verbindungen auf diesen Port von den Geräten aus erlauben.

**Prüfung:** `info.timeServer.running` ist `true`; `info.timeServer.requests`, `lastRequest`, `lastClient` und `info.timeServer.clients.<ip>.*` zählen jede beantwortete Anfrage. Je nach Docker-Konfiguration und Source-NAT kann der Absender statt des Geräts als Docker-Gateway (z. B. `172.17.0.1`) oder als Router erscheinen. Wenn nichts ankommt, liegt das Problem an der Weiterleitung oder der Firewall, nicht am Adapter.

**Grenzen:** Der Dienst liefert nur **UTC**. Die Zeitzone und die Sommerzeit werden vom Gerät selbst angewendet (eingestellt am Gerät oder in der Miele-App). Alles außer `GET /V2/NTP/` erhält einen 404. Anfragen werden nur auf Debug-Level protokolliert.

### Die Uhr des Geräts auf lokaler Zeit halten (optional)
Manche Geräte übernehmen die UTC-Zeit korrekt, wenden die Sommerzeit aber nach eigenem Zeitplan an. Ein Backofen H2469BP lief nach der Umstellung am 25.10.2026 noch nach Sommerzeit-Stunden. **Push & ports → Gerätezeit auf lokaler Zeit halten** (standardmäßig deaktiviert) prüft beim Start und danach stündlich alle Geräte über `Settings/TimeSync`. Weicht die Uhr eines Geräts von der lokalen Zeit des ioBroker-Hosts (Zeitzone des ioBroker-Hosts bzw. Containers) um mehr als 2 Minuten ab, wird sie mit einer signierten Anfrage korrigiert. Diese Anfrage enthält nur `DateTime`. `NTPEnabled`, `UTCOffset` und `TimeMaster` bleiben unverändert. Jede Korrektur wird auf Info-Ebene protokolliert. `<appliance>.info.timeSync.lastDeviation` (Sekunden, positiv = Gerät geht vor) und `lastSet` zeigen das Ergebnis. Geräte, die `TimeSync` nicht melden, bleiben unberührt. G5840 und WCR860 antworten etwa mit 503 und werden daher ausgelassen. Die Funktion arbeitet ohne den oben genannten Zeitserver und ohne "Allow control".

## Datenschutz
Der Adapter speichert **keine personenbezogenen Daten**. GroupID, GroupKey und Refresh-Token werden nur in der verschlüsselten Instanzkonfiguration oder in ioBroker-Objekten gespeichert. Es werden keine Daten an Dritte übertragen. Im normalen Betrieb besteht überhaupt keine Cloud-Verbindung.

Eine Ausnahme, die Sie kennen sollten: Die Sammlung der Diagnosedaten erfasst die **Start- und Endzeit jedes Programms**. Diese bleiben in Ihrer Instanz. Wenn Sie die Sammlung oder deren CSV-Export jedoch an Dritte weitergeben, geben Sie diese Zeiten mit weiter.

## Kompatibilität und Grenzen
- Getestet mit einer Waschmaschine (WCR860/EK037), einem Geschirrspüler (G5840/EK037) und einem Backofen

(H2469BP/EK057).

- Kühlgeräte sind lokal in der Regel nur lesbar; die Firmware lehnt Schreibvorgänge ab.
- Control benötigt MobileStart am Gerät; einige Firmware-Versionen antworten auf DOP2-Schreibvorgänge mit 404 oder 500.
- EcoFeedback ist nicht überall verfügbar. Die hier getestete Spülmaschine liefert keine Energie- oder Wasserdaten

Zähler über einen beliebigen lesbaren Endknoten - bei diesem Gerät müssen die Werte aus der Cloud bezogen werden.

- Push ist eine Zusatzfunktion nach bestem Bemühen, Polling ist der Standard.

## Diagnose
Alles in diesem Abschnitt ist **standardmäßig deaktiviert** und wird für den täglichen Betrieb nicht benötigt. Er dient einem einzigen Zweck: der Beantwortung der Frage, welches Rohfeld Ihres *Geräts* Energie- und Wasserwerte enthält. Die Feldnummern unterscheiden sich je nach Serie, und die Standardwerte im Adapter stammen von einem WCR860.

**Rohfelder.** Schreibt alle Felder des Eco-Leaf nach `eco.fieldsJson` statt nur der beiden ausgewerteten.

**Datenerfassung.** Erfasst pro abgeschlossenem Programm einen Datensatz mit Modell, Programm, allen Rohfeldern und am Ende dem Endzustand jedes antwortenden Leafs. Um daraus eine Zuordnung zu erstellen, benötigt der Adapter einen Referenzwert. Dieser stammt entweder von einem Cloud-Adapter oder wird nach einem Programm von Hand in `collection.inputEnergy` und `collection.inputWater` eingetragen. `collection.progress` zeigt, was noch fehlt, und `collection.finding` enthält das Ergebnis: welches Feld passt, mit welchem Divisor und wie genau.

**Leaf-Scan.** DOP2 adressiert Daten als `unit/attribute`, und nur wenige dieser Adressen sind irgendwo dokumentiert. Der Scan durchläuft den Adressraum so behutsam, dass das Modul nicht überlastet wird. `collection.scanJson` sammelt, was geantwortet hat, einschließlich Seriennummer, MAC, IP und WLAN-Name. **Zum Teilen verwenden Sie `collection.scanJsonAnonym` **: die gleichen Daten, wobei diese maskiert sind. Adressen, deren Antwort der Adapter noch nicht dekodieren kann, werden so gespeichert, wie sie geantwortet haben, mit dem Fehlertext und den Rohbytes, damit der Scan immer abgeschlossen wird. `collection.trendLeaf` zeichnet einen einzelnen Leaf während eines Programms genau auf. Das Feld, dessen Wert mit dem Verbrauch steigt, ist das gesuchte.

**CSV-Export.** Die Schaltfläche auf der Registerkarte Diagnostics schreibt zwei Tabellen in den Dateibereich der Instanz und öffnet die erste:

- `collection-<date>.csv` - eine Zeile pro Programm: Zeiten, Programm, die Referenzwerte, jeden Rohwert

Feld in einer eigenen Spalte, und für jedes Blattfeld den Wert zu Beginn, den Wert am Ende und die Differenz zwischen beiden. Bei Lebensdauerzählern ist nur diese Differenz aussagekräftig.

- `finding-<date>.csv` - eine Zeile pro Feld: wie gut es mit der Referenz übereinstimmt, der beste Divisor,

den Durchschnitt und die größte Abweichung. Das ist die Antwort, für die die Sammlung da ist.

Semikolon-getrennt, Dezimalkomma, BOM - ein Doppelklick öffnet sie in einer Tabellenkalkulation.

**Ein unbekanntes Gerät erkunden.** [docs/geraet-erkunden.md](/#/docs/adapterref/iobroker.miele-local/docs/geraet-erkunden.md) (Deutsch) beschreibt den gesamten Ablauf der Reihe nach: wann gescannt werden sollte, wie sich eine Ablehnung von einem Besetztzeichen unterscheiden lässt, wie eine Reihe von Zahlen zu lesen ist, sobald man eine hat, und was ein neu verstandenes Feld braucht, bevor es zu einem Datenpunkt wird. Es hält außerdem fest, was *nicht* funktioniert hat, damit niemand denselben Weg noch einmal geht.

## Rechtliches / Haftungsausschluss
Dies ist ein **inoffizielles, privat entwickeltes** Projekt und steht **in keiner Verbindung mit [Miele & Cie. KG](https://www.miele.com/)**. Es wurde weder von diesem Unternehmen befürwortet noch geprüft. "Miele", "Miele@home" und verwandte Namen sind Marken von [Miele & Cie. KG](https://www.miele.com/) und werden hier nur beschreibend verwendet, um die Kompatibilität anzuzeigen. Informationen zu den Geräten selbst erhalten Sie vom Hersteller unter <https://www.miele.com/>.

Der Adapter nutzt ein lokales Protokoll, das durch <b>Reverse Engineering</b> öffentlich dokumentiert wurde. Die Nutzung erfolgt <b>auf eigene Gefahr</b>. Je nach Gerät und Firmware kann sie Garantieansprüche beeinträchtigen. Die Software wird unter der MIT-Lizenz <b>ohne jegliche Gewährleistung</b> bereitgestellt (siehe LICENSE). Der Autor haftet nicht für Schäden an Geräten, Daten oder sonstige Folgen der Nutzung.

## Danksagungen
Besonderer Dank gilt [meistermopper](https://github.com/meistermopper), einem erfahrenen Entwickler von ioBroker-Adaptern, der diesen Adapter ungefragt überprüft und wesentliche Verbesserungen beigetragen hat: eine periodische Hintergrunderkennung für Geräte, die aus dem Standby aufwachen, einen Verbindungsstatus pro Gerät, korrigierte Rollen und Einheiten der Datenpunkte, explizite Standardwerte für alle Datenpunkte sowie eine deutsche Dokumentation. Die Arbeit ist in Version 0.3.0 eingeflossen.

Das lokale Protokoll (`MieleH256`, DOP2, Provisionierung) basiert auf der öffentlichen Reverse-Engineering-Arbeit der Projekte `MieleRESTServer` (akappner), `home-assistant-miele-mobile` und `ha-miele-at-lan`.

## Danksagungen
Die Programm- und Phasentabellen in `lib/enums.js` sowie die Zuordnung der Gerätetypen zu den Tabellen stammen aus [Home Assistant](https://github.com/home-assistant/core) (Apache License 2.0, © Home Assistant Authors), übernommen über [ha-miele-at-lan](https://github.com/tiehfood/ha-miele-at-lan) (MIT, © tiehfood) und gegengeprüft mit [ioBroker.miele-unbound](https://github.com/meistermopper/ioBroker.miele-unbound) (MIT, © meistermopper). Vielen Dank an alle drei Projekte.

Die Übersetzungen der Status-, Phasen- und Programmnamen in `lib/werte_ha.js` (angezeigt auf den Karten des Geräte-Managers) sind die Community-Übersetzungen der Home-Assistant-Miele-Integration (Apache License 2.0, © Home Assistant Authors), extrahiert mit `tools/werte-uebersetzungen.js`. Lücken und einige Korrekturen stehen in `lib/werte_eigen.js`.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.6.1 (2026-11-24)
- (SmarthomeElektroniker) `state.mobileStart` read the wrong element of `RemoteEnable`. The appliance reports `[remote control, SmartGrid, MobileStart]` in the same order as the Miele cloud (`fullRemoteControl`, `smartGrid`, `mobileStart`); until now the second element (SmartGrid) was shown as MobileStart, so MobileStart stayed `false` and washing machines with SmartGrid enabled showed it as `true`. New states `state.fullRemoteControl` (all appliances) and `state.smartGrid` (washing machines, dryers, washer-dryers). Thanks to Reinfelderjung for the precise report with raw values
- (SmarthomeElektroniker) German: washing machine programme 50 (`dark_garments`) is now „Dunkles“ (was „Dunkles/Jeans“, which is programme 10048 `dark_jeans`), as shown on a WCR860. **Visible change:** the German `state.programText` changes accordingly
- (SmarthomeElektroniker) Polish: „Expres 20“ (washing machine) and „Expres“ (tumble dryer) with one s, the spelling of the newer appliances (control panels WWF 664 and TWF 760 WP). Thanks to @KPIotr89 for the feedback
- (SmarthomeElektroniker) Polling: right after switching on (status 2 "On") an appliance is polled at the active interval for 5 minutes. Directly after switching on, `/State` still reports programme 0; status 3 "Programmed" with the selected programme only follows later (WCR860: at the next poll). At the idle interval (2 min) that next poll could come after the appliance had already been switched off again, so the selected programme never showed up

### 0.6.0 (2026-11-19)
- (SmarthomeElektroniker) DOP2 parser reads type 33 (list of structures, AStruct). Until now a leaf containing it (e.g. `2/1585`, `2/17`, `2/131`) failed completely with "Unknown DOP2 field type 33".
- (SmarthomeElektroniker) The device context `2/1585` (and `2/391` as fallback) is queried independently of the washing-machine leaf `2/6195`. Values of the appliance's own EcoFeedback (fields 6.3–6.6, 6.29, 6.31) honour the unit type (121/46 = Wh, 45 = kWh, 44 = l) and are only created if the appliance keeps them; TwinDos/AutoDos containers (6.7) appear as JSON. Appliances without `2/6195` (dishwasher) get energy and water per programme from the difference of the lifetime counters 6.5/6.6. The "last programme" values no longer replace `eco.*` while a programme runs.
- (SmarthomeElektroniker) Leaf scan: answers that cannot be decoded count as answered (status 200, error text and raw bytes kept separately), so the scan always completes. New `collection.scanJsonAnonym` without serial number, module number, MAC, IP and Wi-Fi name, for sharing.
- (SmarthomeElektroniker) Leaf scan is now slow and gentle: each appliance has its own independent pace, at most one request every 25 s per appliance and never two at once to the same appliance - a hanging appliance no longer holds up the others; the scan gives way while the regular polling of that appliance is running (during a programme at most one per minute per appliance, where a 500 never counts), back-off of 5 → 30 min after connection errors. Rejections (404/500) only become final after two answers at least 6 h apart while the module is proven awake; 500s from old scans are asked again. `14/1565` is masked in `scanJsonAnonym`.
- (SmarthomeElektroniker) `/State.ExtendedState` is logged (debug) and kept as raw hex in `collection.extendedState`, for diagnostics only.
- (SmarthomeElektroniker) Names according to the measurements of 13.11.2026 (object IDs unchanged): `eco.energy`/`eco.energyWh` "Heating energy (setpoint at 230 V)", `detail.process.heatingEnergy`/`heatingTime` "(setpoint)", field 16 `energyConsumed` "Drive energy" in Wh (final value kept after the programme), field 4 "Elapsed time".
- (SmarthomeElektroniker) Debug log: one line per appliance for 2/6195, 2/1585, 2/391 and ExtendedState, without the full serial number.
- (SmarthomeElektroniker) Debug log: no more "final phase" / "final reading attempt" lines for appliances that have rejected the eco leaf and both context leaves - nothing was queried there anyway.
- (KPIotr89) New option **Language of the text states** (Polling & values): `statusText`, `programText`, `programPhaseText`, `programTypeText`, `dryingStepText` and the value lists of the raw states in any of the eleven admin languages. Default unchanged (German or English, following "State names in German"); missing translations fall back to English. Polish programme names for washing machines and tumble dryers, word for word from Miele's Polish operating instructions, also on the device manager cards. Thanks to @KPIotr89 for the contribution (PR #23)

### 0.5.2 (2026-11-12)
- (SmarthomeElektroniker) Fix: a card could show "not connected" and still offer the On button (or the light). After a stop or restart of the adapter the `control.can*` states kept their last value, and appliances not found at start kept them as well. Now the adapter clears them on stop and for every appliance not found at start; an appliance that is not reachable or reports status 255 ("not connected") gets no button at all
- (SmarthomeElektroniker) The light button now also follows two read-only states, `control.canLightOn` and `control.canLightOff` (exactly one is true while the appliance is reachable). The card looks as before
- (SmarthomeElektroniker) German texts: `fan_plus` is now „Heißluft plus“ (was „Umluft“, also in the combined modes with moisture plus and microwave), `eco_fan_heat` „Eco-Heißluft“, programme `automatic` „Automatik“ (was „Automatic“), drying steps 4–7 corrected (they had wrong names) to „Handbügelfeucht 1/2“, „Maschinenbügelfeucht“, „Glätten“. **Visible change:** the German `state.programText` and `state.dryingStepText` change accordingly - scripts that compare against the old German text must be adjusted
- (SmarthomeElektroniker) French: the Off button reads „Éteindre“ (was „Arrêt“) and On „Allumer“, so Off and Stop („Arrêter“) are clearly distinguishable

### 0.5.1 (2026-11-12)
- (SmarthomeElektroniker) Device manager cards show status, programme, phase, programme type and drying step in the system language of ioBroker, in all eleven admin languages. Until now the card showed the `…Text` states, which the adapter writes only in German or English. The card now uses the raw values (`state.status`, `programId`, `programPhase`, `programType`, `dryingStep`) with a value table in the system language; the `…Text` states are unchanged, scripts that compare against them keep working
- (SmarthomeElektroniker) Translations: the community translations of the Home Assistant Miele integration, own translations where a language is missing there (Ukrainian, Polish, large parts of Russian and Dutch, status 144/145) and a few corrections. Programme names only from Home Assistant, otherwise English - nothing guessed
- (SmarthomeElektroniker) Descriptions of `control.can*` and `state.progress` in all eleven languages

### 0.5.0 (2026-11-12)
- (SmarthomeElektroniker) Device manager support (`@iobroker/dm-utils`, issue #22, suggested by mcm1957): one card per appliance for the running operation. The header shows name and model, the serial number appears once below it. Status, programme, phase, start time, remaining time and estimated end (large), plus a progress bar; empty values are hidden instead of showing as blank lines. Fault, door open, notices on the appliance display and a locked remote start (MobileStart) are shown as coloured lines while they are active. Expanding the card shows further values (temperatures, elapsed time, spin speed, light, MobileStart, EcoFeedback, operating hours). Deliberately no configuration actions on the cards
- (SmarthomeElektroniker) With device control enabled the card shows only the commands that make sense right now and that the appliance supports: off → On; ready/programmed → Start, Off; running → Pause, Stop; paused → Start, Stop; end/fault → Off. Start only with MobileStart, Pause only on washing machines and dryers, no switching of fridges and hobs. The buttons follow the state live; every command except the light asks for confirmation and writes the existing `control.*` states
- (SmarthomeElektroniker) The light is a single toggle button: symbol, label and tooltip show the current state, a click switches to the opposite, without confirmation. The percentage sits right next to the progress bar
- (SmarthomeElektroniker) Fix: manual inputs, the scan switch and the fine recording of the data collection (`collection.*`) had no effect since the channel was renamed from `sammlung` in 0.3.38
- (SmarthomeElektroniker) New states `control.canPowerOn`, `canPowerOff`, `canStart`, `canPause`, `canStop` (read only, also usable in VIS) and `state.progress` (programme progress in %)

### 0.4.3 (2026-11-10)
- (SmarthomeElektroniker) `control.powerOn`/`powerOff` now switch like the Miele app: DOP2 leaf `2/1586` (appliance state 4 = on, 1 = off), on HTTP 500 wake-up with `{"DeviceAction":2}` and retry (at most two rounds), the previous UserRequest `2/1583` only as fallback; coffee machines with protocol version 2 via Dop1 object 1101. The effect is checked by reading the status again, failures are explained by HTTP status (403/404/500), RemoteEnable is only logged, every step is in the debug log

### 0.4.2
- (SmarthomeElektroniker) Maintenance: trimmed the version news in `io-package.json` (repository checker W1032/W2004), no functional change

### 0.4.1
- (SmarthomeElektroniker) New option **Keep the appliance clock on local time** (Push & ports, off by default): checks `Settings/TimeSync` at start and every hour and sets the appliance clock to the local time of ioBroker if it differs by more than 2 minutes. Only the `DateTime` field is written. States `info.timeSync.lastSet` and `info.timeSync.lastDeviation` per appliance

### 0.4.0
- (SmarthomeElektroniker) New optional **Miele time server** (Push & ports, off by default): answers the appliances' HTTP time request `GET http://ntp.mcs2.miele.com/V2/NTP/` with `{"time":<Unix seconds>}`, so appliances without internet keep the right time. The appliances must be redirected to it (destination NAT on the router or a DNS rewrite) - see "Time server for the appliances". Answered requests are counted under `info.timeServer.*`, per sender under `info.timeServer.clients.*`
- (SmarthomeElektroniker) Leaf table: `DateTimeInfo` is attribute 122 in unit 14 (`14/122`), not `2/122`

### 0.3.47
- (SmarthomeElektroniker) A command under `control.*` that cannot be executed (control disabled, appliance not connected, HTTP error, connection error) is now acknowledged (`val=false`, `ack=true`) with the reason in the state comment `c` and a matching quality `q`. Until now it stayed unacknowledged - one `control.powerOn` stood there for 52 days
- (SmarthomeElektroniker) Unacknowledged commands left over from before a restart are closed on start and are **not** sent to the appliance
- (SmarthomeElektroniker) `remainingMinutes`/`remainingHHMM` are 0 while the appliance is off, finished or not connected (status 1/7/255), and no end time is calculated. A G5840 reported a remaining time of 0:01 while switched off
- (SmarthomeElektroniker) A lost connection to an appliance and its return are logged once at info level (until now only at debug)
- (SmarthomeElektroniker) The IP fallback search ("Search the subnet for the new IP if a device drops out") also runs in the background when mDNS discovery is off - exactly the Docker bridge setup it is meant for. It only probes appliances that currently fail, and searches every /24 network that has a missing appliance, not only the network of the first configured IP

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

Permission is hereby granted, free of charge, to any person obtaining a copy of this
software and associated documentation files (the "Software"), to deal in the Software
without restriction. See the [LICENSE](https://github.com/SmarthomeElektroniker/ioBroker.miele-local/blob/main/LICENSE) file for the full text.