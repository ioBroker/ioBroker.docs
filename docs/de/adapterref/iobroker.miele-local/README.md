---
chapters: {"pages":{"en/adapterref/iobroker.miele-local/README.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README.md"},"en/adapterref/iobroker.miele-local/README_de.md":{"title":{"en":"ioBroker.miele-local"},"content":"en/adapterref/iobroker.miele-local/README_de.md"},"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md":{"title":{"en":"Ein unbekanntes Miele-Gerät erkunden"},"content":"en/adapterref/iobroker.miele-local/docs/geraet-erkunden.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.miele-local/README.md
title: ioBroker.miele-local
hash: 7fHZboY52xSHqcGQhiIju+6xSEAXmhbCs1rXXwwvbtQ=
---
![Logo](../../../en/adapterref/iobroker.miele-local/admin/miele-local.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.miele-local.svg)
![Lizenz: MIT](https://img.shields.io/badge/license-MIT-blue.svg)

# ioBroker.miele-local

_Lesen Sie diese Dokumentation in einer anderen Sprache: [Deutsche Dokumentation](/#/docs/adapterref/iobroker.miele-local/README_de.md)._

Dieser Adapter verbindet moderne **Miele\@Home**-Geräte **lokal, ohne Internet**.
Er spricht das lokale Miele-Protokoll (`MieleH256` / DOP2) direkt über das LAN - kein Cloud-Konto
während des Betriebs, kein Umweg über die 3rd-Party-API von Miele.

> Die einmalige **Anmeldung** mit Ihrem Miele-Konto dient nur dazu, den haushaltsweiten
> lokalen Schlüssel (GroupID/GroupKey) zu erhalten. Danach läuft der Adapter offline, und die Miele-App
> funktioniert unverändert weiter.

**Was er leistet:** Er liest den Live-Status jedes Geräts im Klartext aus, protokolliert jedes abgeschlossene
Programm mit seinem Verbrauch und startet, stoppt und pausiert die Geräte, sofern Sie dies erlauben.
**Was er benötigt:** eine Anmeldung und entweder mDNS in Ihrem Netzwerk oder die IP-Adressen der Geräte.

## Schnellstart

1. Installieren Sie den Adapter und erstellen Sie eine Instanz.
2. Wählen Sie auf dem Tab **Login** Ihr Land aus und folgen Sie den drei Schritten unten - an einem Computer in einem Desktop-Browser, ohne Telefon.
3. Fügen Sie die erfasste `miele://…`-Adresse ein und klicken Sie auf **Fetch GroupKey**.
4. Speichern Sie. Der Adapter findet Ihre Geräte und legt deren Datenpunkte an.

Läuft der Adapter in einem Docker-Container mit Bridge-Netzwerk, findet die Erkennung nichts. Geben Sie
in diesem Fall die IP-Adressen manuell auf dem Tab **Appliances** ein. Siehe [Network](#network-ports-docker-push).

### Die Anmeldung Schritt für Schritt

**Der gesamte Login wird an einem Computer in einem Desktop-Browser** (Chrome, Edge, Brave oder Firefox) durchgeführt.
Sie benötigen weder ein Telefon noch die Miele-App, sondern nur die E-Mail-Adresse und das Passwort Ihres Miele-Kontos.

Die finale Adresse des Logins beginnt mit `miele://` - ein Formular, das für die mobile App gedacht ist, wobei die App selbst nicht benötigt wird. Desktop-Browser können solche Adressen nicht öffnen, daher bleibt die Seite bei einem sich drehenden Rad stehen, und Sie lesen die Adresse selbst aus dem Browser aus.

1. **DevTools vorbereiten.** Klicken Sie auf **Open login page** - ein neuer Tab öffnet sich. Drücken Sie dort **F12**, wechseln Sie
   zum Tab **Network** und behalten Sie das Protokoll bei:
   - **Chrome / Edge / Brave:** Aktivieren Sie **Preserve log**.
   - **Firefox:** Zahnrad-Symbol ⚙️ → **Persist Logs**.
2. **Anmelden.** Geben Sie E-Mail-Adresse und Passwort Ihres Miele-App-Kontos ein. Die Seite bleibt danach bei einem
   sich drehenden Rad hängen oder meldet ein fehlgeschlagenes Laden - genau so sieht hier der Erfolg aus.
3. **Adresse kopieren.** Scrollen Sie im Tab Network zum letzten (meist roten) Eintrag, der mit
   `redirect?redirect_uri=miele…` oder `miele://oauth2-code/…` beginnt. Klicken Sie mit der rechten Maustaste → **Copy URL**, fügen Sie
   sie in das Feld **miele:// redirect URL** ein und klicken Sie auf **Fetch GroupKey**.

GroupID und GroupKey werden anschließend in der Instanzkonfiguration gespeichert, der Schlüssel verschlüsselt. Dieses Verfahren
müssen Sie nie wiederholen.

**US-Konten.** Melden Sie sich mit dem Land `us` an. Einen US-REST-Host gibt es nicht, daher liest der Adapter den
GroupKey aus der Region **EU**. Danach läuft alles wie gewohnt lokal.

**Anmeldung schlägt mit `invalid_request … unknown contextId` fehl?** Der Anmeldedienst von Miele wechselt während der Anmeldung
zwischen zwei Domains und verliert seine Sitzung, wenn ein Werbeblocker oder ein strikter Schutz vor Drittanbieter-Cookies eingreift.
Öffnen Sie die Anmeldeseite in einem privaten Fenster ohne Erweiterungen.

**Umzug auf ein anderes System.** GroupID und GroupKey ändern sich nie. Ein Backup der ioBroker-
Konfiguration (z. B. mit BackItUp) übernimmt sie; auf einem neuen System dauert die Anmeldung erneut zwei
Minuten. Die Admin-Seite zeigt den Schlüssel nur als Platzhalter an.

## Was Sie erhalten

Jedes Gerät wird zu einem Device, dessen ID die Seriennummer ist. Darunter gilt:

### `state` - was das Gerät gerade tut

| Zustand                                                 | Bedeutung                                                                                                                                   |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `status`                                                | Betriebszustand. Der Zahlenwert trägt die Klartextbezeichnung als Werteliste, sodass der Objektbrowser und VIS "In use" statt `5` anzeigen. |
| `statusText`                                            | dasselbe als Text. Beibehalten für Setups, die ihn bereits auslesen.                                                                        |
| `programId` / `programText`                             | laufendes Programm                                                                                                                          |
| `programPhase` / `programPhaseText`                     | Phase innerhalb des Programms                                                                                                               |
| `remainingMinutes`, `elapsedMinutes`, `startInMinutes`  | Zeiten in Minuten                                                                                                                           |
| `remainingSeconds`, `elapsedSeconds`                    | auf die Sekunde genau, falls aktiviert                                                                                                      |
| `estimatedEndTime` / `estimatedEndTimeText`             | voraussichtliches Ende (Zeitstempel in ms / `HH:MM`)                                                                                        |
| `progress`                                              | Fortschritt des Programms in % (verstrichen / (verstrichen + verbleibend)), 0, solange nichts läuft                                         |
| `remainingEstimated`                                    | `true` während verbleibender Zeit, verstrichener Zeit, Endzeit und Fortschritt werden vom Adapter geschätzt (siehe unten)                   |
| `temperature`, `targetTemperature` (plus Zonen 2 und 3) | Temperaturen                                                                                                                                |
| `signalDoor`, `signalInfo`, `signalFailure`             | Tür- und Signalmarker                                                                                                                       |
| `mobileStart`                                           | MobileStart am Gerät aktiviert (drittes Element von `RemoteEnable`)                                                                         |
| `fullRemoteControl`                                     | Fernsteuerung in den Geräteeinstellungen aktiviert (erstes Element)                                                                         |
| `smartGrid`                                             | SmartGrid aktiviert, nur bei Waschmaschinen und Trocknern (zweites Element)                                                                 |
| `light`, `spinningSpeed`, `dryingStepText`              | gerätespezifisch                                                                                                                            |

Die Rohwerte und ihre `…Text`-Gegenstücke existieren bewusst nebeneinander: Der Rohwert ist das,
was Sie vergleichen und grafisch darstellen, der Text ist das, was Sie anzeigen. Seit Version 0.3.37 trägt der Rohwert selbst
die Klartextliste, daher wird der Textdatenpunkt an den meisten Stellen nicht mehr benötigt.

**Sprache der Texte.** Die `…Text`-Datenpunkte sind auf Deutsch geschrieben, oder auf Englisch, wenn die
Option "State names in German" deaktiviert ist - daran hat sich nichts geändert, Skripte vergleichen mit ihnen. Die Gerätekarten
im Geräte-Manager verwenden sie nicht: Seit Version 0.5.1 zeigt eine Karte den Rohwert zusammen mit einer Wertetabelle in der
**Systemsprache** von ioBroker (alle elf Admin-Sprachen). Status, Programmtyp, Trocknungsschritt und Phase sind in jeder Sprache
vollständig. Programmnamen stammen aus den Community-Übersetzungen von Home Assistant; für Polnisch stammen die Programme von Waschmaschine
und Trockner aus Mieles polnischer Bedienungsanleitung (`lib/werte_eigen.js`, nur Namen, die dort wortwörtlich vorkommen).
Wo keine der beiden Quellen einen Namen liefert (Ukrainisch vollständig, Polnisch für die übrigen Geräte und für Programme,
die in der Anleitung fehlen, Russisch und Niederländisch teilweise), zeigt die Karte den englischen Namen - es wird nichts geraten.
Ein unbekannter Rohwert erscheint als seine Zahl.

**Textzustände in einer anderen Sprache (optional).** _Polling & Werte → Sprache der Textzustände_
schreibt `statusText`, `programText`, `programPhaseText`, `programTypeText` und `dryingStepText` - sowie
die Wertelisten der Rohzustände - in einer der elf Administrator-Sprachen statt auf Deutsch oder
Englisch. Wo für eine Sprache keine Übersetzung vorliegt, wird der englische Text geschrieben. Programmnamen stammen
aus Home Assistant und bei polnischen Waschmaschinen und Trocknern aus der polnischen Bedienungsanleitung von Miele, wie auf den Karten. Die Voreinstellung lässt alles so, wie es war.

Ist "Zustandsnamen auf Deutsch" deaktiviert, bleiben Zustandsnamen und -beschreibungen bewusst einfacher englischer Text. Ein mehrsprachiger Name würde im deutschen Administrator wieder den deutschen Namen anzeigen, und die Option wäre sinnlos.

### `control` - Befehle (nur bei aktivierter Gerätesteuerung)

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`: Schreiben Sie `true`, um den
Befehl zu senden. Der Adapter bestätigt jeden Befehl; der Grund für einen Fehlschlag steht im Kommentar des Zustands.
`canStart`, `canStop`, `canPause`, `canPowerOn`, `canPowerOff` (nur lesbar) zeigen an, ob der
Befehl im aktuellen Zustand sinnvoll ist und vom Gerät unterstützt wird. Die Gerätekarten zeigen ihre Schaltflächen anhand dieser Werte an, VIS kann dasselbe tun.

**Verbleibende Zeit bleibt stehen.** Manche Geräte melden die verbleibende Zeit nur einmal, beim Start des Programms, und aktualisieren sie in `/State` nicht, während Display und App herunterzählen (beobachtet beim Wäschetrockner TE100CWP). Wenn die ersten Werte eines laufenden Programms (Status 5, verbleibende Zeit

> 0, verstrichene Zeit 0) mindestens 3 Minuten und mindestens zwei weitere Abfragen unverändert bleiben, zählt der Adapter selbst herunter: anfängliche verbleibende Zeit minus die laufende Zeit laut Uhr, nie unter 0 (bei 0 zeigt die Gerätekarte "almost finished", der Fortschrittsbalken bleibt bei 99 % stehen und die Endzeit ist "now"). Verstrichene Zeit, Endzeit und Fortschritt folgen dieser Schätzung. Geräte, die selbst zählen, werden nie geschätzt, auch wenn sie später im Programm zeitweise eine verbleibende Zeit melden. Nach einem Neustart des Adapters während einer Schätzung läuft diese nahtlos weiter. `state.remainingEstimated` ist währenddessen `true`, und die Gerätekarte markiert die verbleibende Zeit mit "≈". Während einer Pause bleibt die Schätzung stehen. Am Ende des Programms, beim Ausschalten oder sobald das Gerät selbst neue Werte meldet, gelten wieder die Werte des Geräts.

### `info` - Was das Gerät ist

`connected`, `techType`, `fabNumber`, `matNumber`, `deviceType`, `xkmType`, `xkmVersion`,
`localControl`, `protocolVersion`, `operatingHours`, sowie die Abfragezähler `pollTotal`,
`pollErrors`, `pollRetries`, `pollErrorRate`. `lastError` enthält den Grund, warum die letzte Anfrage fehlgeschlagen ist.

`connected` ist so lange wahr, wie das WLAN-Modul des Geräts antwortet. Bei den bisher bekannten Geräten bleibt das Modul auch im ausgeschalteten Zustand erreichbar, daher bleibt `connected` wahr. Ob das Gerät eingeschaltet oder ausgeschaltet ist, zeigt `state.status` an, soweit das Gerät dies meldet.
`unreachable` ist immer das Gegenteil von `connected` (Rolle `indicator.maintenance.unreach`, verwendet vom Typerkennungs-Modul von vis und iot).

`localControl` wird aus `xkmType` abgeleitet und zeigt auf einen Blick, ob das Gerät lokal gesteuert werden kann: `no` für die nur lesbare Klasse EK057 (jeder DOP2-Schreibzugriff antwortet mit 404), `yes` für die Klasse EK057S (DOP2 und Befehle werden akzeptiert), `unknown` für andere oder fehlende Modultypen. Wenn der Modultyp nichts aussagt, setzt auch ein abgeschlossener Blattscan, bei dem keine einzige Adresse antwortete und mindestens eine mit 404 abgelehnt wurde, `no`: Ein solches Modul spricht überhaupt kein DOP2.

### `eco` - Energie und Wasser

`eco.energy` (kWh), `eco.energyWh` (Wh), `eco.water` (l), soweit das Gerät sie liefert, dazu
`eco.source`, das angibt, aus welcher Quelle ein Wert stammt. Gelesen wird über DOP2; bisher liefern nur Waschmaschinen diese Werte. **Die Energie ist keine Messung:** Eine Waschmaschine meldet die Heizenergie, die sie für den Hauptwaschgang
_einplant_ - geplante Heizzeit × die Nennleistung der Heizung bei 230 V (WCR860: 2020 W).
Sie wird einmal gesetzt, sobald das Heizen beginnt, und nie aktualisiert. Sie enthält weder Motor, Pumpen und
Elektronik noch die Heizung anderer Phasen; kalte und kurze Programme melden 0. An einer
WCR860 gemessen trifft sie die tatsächliche Heizung normaler Warmwaschprogramme auf wenige Prozent genau, nicht aber den Gesamtverbrauch. Für einen echten Wert tragen Sie den Zählerstand eines Messsteckers auf dem Reiter **Polling & Werte** ein - der Adapter erfasst dann, was jedes Programm tatsächlich verbraucht hat.

Der Adapter fragt außerdem den Gerätekontext `2/1585` (und `2/391`) ab, unabhängig vom Waschmaschinen-Blatt `2/6195`. Seine Werte erscheinen unter `detail.ecoFeedback` (nur, wenn das Gerät sie tatsächlich speichert): Energie und Wasser des letzten Programms (6.3/6.4), Lebenszeitzähler (6.5/6.6) und TwinDos/AutoDos-Behälter (6.7). Die Werte des "letzten Programms" ersetzen `eco.*` **nicht** - während eines Laufs zeigen sie weiterhin das vorherige Programm. Geräte ohne `2/6195` (z. B. eine Spülmaschine) erhalten ihren Verbrauch pro Programm aus der **Differenz der Lebenszeitzähler** zwischen Start und Ende; dann trägt `eco.*` diesen Wert, und `eco.source` gibt `Appliance (lifetime counters 2/1585)` an.

### `history` und `stats` - was gelaufen ist

Jedes abgeschlossene Programm wird mit Dauer, Programm, Energie und Wasser erfasst. Die Geräte selbst speichern nichts, daher beginnt der Verlauf, sobald Sie die Funktion einschalten, und kann nicht rückwirkend ergänzt werden. `history.cyclesJson` enthält die letzten Programme, `stats.week`, `stats.month`,
`stats.year` und `stats.total` die daneben stehenden Summen.

### `control` - nur wenn Sie es erlauben

`start`, `stop`, `pause`, `powerOn`, `powerOff`, `lightOn`, `lightOff`. Das Schreiben von `true` löst den Befehl aus; der Zustand setzt sich selbst zurück. Befehle funktionieren nur, solange **MobileStart / Fernsteuerung** am Gerät aktiviert ist, und einige Firmware-Versionen lehnen DOP2-Schreibzugriffe grundsätzlich ab.

`powerOn` und `powerOff` schalten wie die Miele-App (seit 0.4.3): Sie schreiben den Gerätezustand in das DOP2-Blatt `2/1586` (4 = ein, 1 = aus). Ist das Gerät im Ruhezustand und antwortet mit HTTP 500, wird es mit `{"DeviceAction":2}` aufgeweckt und der Schreibvorgang wird wiederholt, höchstens zweimal. Erst danach wird das ältere UserRequest `2/1583` versucht. Kaffeemaschinen mit Protokollversion 2 werden über Dop1 geschaltet. Anschließend wird der Status erneut gelesen; der Kommentar `c` des Zustands gibt an, welcher Weg funktioniert hat und ob sich der Status geändert hat. Schlägt der Vorgang fehl, erklärt `c` den HTTP-Status: **404** = das Kommunikationsmodul bietet keine DOP2-Steuerung (z. B. XKM EK057), **403** = die Fernsteuerung ist am Gerät ausgeschaltet, **500** = das Gerät nimmt den Befehl in seinem aktuellen Zustand nicht an. Mit der Instanz-Log-Stufe **debug** wird jeder Schritt protokolliert, mit Ressource, HTTP-Status und der Antwort als Hex (ohne Schlüssel).

## Einstellungen

| Tab                 | Inhalt                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------------------- |
| **Login**           | Land, der geführte Login, die erfasste Adresse                                                              |
| **Geräte**          | mDNS-Erkennung, der Fallback-IP-Scan, manuelle IP-Adressen                                                  |
| **Abfrage & Werte** | Abfrageintervalle, deutsche Zustandsnamen, sekundengenaue Zeiten, EcoFeedback, Energiezähler, Geräteinterna |
| **Push & Ports**    | der optionale Echtzeitkanal und sein eingehender Port, der optionale Zeitserver                             |
| **Steuerung**       | der Schalter, der die schreibbaren Datenpunkte erzeugt                                                      |
| **Geschichte**      | Aufzeichnung abgeschlossener Programme, Ringpuffer, Aufbewahrung, History-Adapter                           |
| **Diagnose**        | alles zur Fehlersuche und Feldzuordnung - standardmäßig deaktiviert                                         |
| **Erweitert**       | GroupID und GroupKey manuell                                                                                |

Jedes Feld hat seine Erklärung direkt darunter in der Admin-Oberfläche; diese Seite wiederholt sie nicht.

## Netzwerk: Ports, Docker, Push

| Richtung  | Hafen                                 | Zweck                                      | Erforderlich           |
| --------- | ------------------------------------- | ------------------------------------------ | ---------------------- |
| eingehend | TCP _Push-Port_ (Standard 18082)      | Geräte senden Aktualisierungen an ioBroker | nur mit Push           |
| ein/aus   | UDP 5353 (mDNS)                       | Erkennung und Push-Registrierung           | für die Erkennung      |
| ausgehend | TCP 80 → Geräte                       | Zustände lesen, Befehle senden             | Ja                     |
| ausgehend | TCP 443 → miele-iot.com               | den GroupKey abrufen                       | nur für den Login      |
| eingehend | TCP _Zeitserver-Port_ (Standard 8780) | Geräte rufen ihre Uhrzeit ab               | nur mit dem Zeitserver |

Ohne Push wird **kein eingehender Port** benötigt. Für mDNS müssen ioBroker und die Geräte im selben Broadcast-Segment liegen. Getrennte IoT-WLANs oder VLANs, Firewalls (auch die Windows-Firewall auf einem Testrechner) und Router, die Multicast filtern, verhindern die Erkennung ebenso. In all diesen Fällen ist die manuelle IP-Liste der zuverlässige Weg.

**Docker.** In einem Container mit Bridge-Netzwerk wird Multicast nicht weitergeleitet, daher findet die Erkennung nichts - tragen Sie die IP-Adressen manuell ein, dann funktioniert die Abfrage normal. Push funktioniert dort gar nicht, weil die Geräte den Container nicht erreichen können: Die Callback-Adresse liegt hinter NAT. Zuverlässiger Push erfordert `network_mode: host`.

**So funktioniert Push.** Der Adapter registriert sich pro Gerät als Haushaltspartner (`PUT /Devices/<series>/SuperVision/<own-fab>`) und abonniert mit einer Callback-URL. Das Gerät sendet Änderungen dann unaufgefordert, innerhalb einer Sekunde. Nicht jedes Modul kann das: Die älteren XKM EK037 und EK057 nehmen das Abonnement an, senden aber nichts. Die Abfrage bleibt der zuverlässige Weg.

## Zeitserver für die Geräte (optional)

Miele-Geräte halten ihre Uhr mit **einer eigenen HTTP-Anfrage, nicht per NTP**. Das Kommunikationsmodul löst `ntp.mcs2.miele.com` auf und fragt alle 30 Sekunden, bis es eine Antwort erhält:

```
GET http://ntp.mcs2.miele.com/V2/NTP/ HTTP/1.1
Host: ntp.mcs2.miele.com
Accept: application/vnd.miele.v1+json
```

Miele antwortet mit `{"time":<Unix seconds>}`. Ein Gerät **ohne Internetzugang** (IoT-Netz ohne Ausgang) erhält diese Antwort nie: Seine Uhr läuft ab, und es bleibt möglicherweise nach der Umstellung auf der Sommerzeit. Ein DHCP-NTP-Option oder ein NTP-Server im Netzwerk hilft nicht - das Gerät verwendet kein NTP.

Der Adapter kann dieselbe Antwort aus Ihrem Netzwerk geben. Aktivieren Sie unter **Push & Ports → Zeitanfrage der Geräte beantworten** (standardmäßig aus) und wählen Sie einen Port (Standard 8780). **Allein bewirkt das nichts**: Das Ziel ist im Modul fest eingestellt, daher müssen Sie die Geräte umleiten - eine der folgenden Möglichkeiten:

1. **Router: Ziel-NAT / Portweiterleitung.** Quelle = die Miele-Geräte, Ziel `ntp.mcs2.miele.com` (derzeit `52.136.223.17`; prüfen mit `nslookup`) TCP 80, umgesetzt auf die IP von ioBroker und den hier eingestellten Port. Bei UniFi: _Einstellungen → Routing → NAT → Ziel-NAT_. Der Dienst kann auf einem hohen Port bleiben; der Router übernimmt die Umsetzung von 80 auf den Port. **Liegt ioBroker im selben Subnetz wie die Geräte**, fügen Sie für diesen Fluss zusätzlich ein Quell-NAT (Masquerade, z. B. auf die eigene Adresse des Routers) hinzu - sonst antwortet ioBroker dem Gerät direkt, die Antwort kommt nicht von der Adresse, an die das Gerät gefragt hat, und wird verworfen. Erlauben Sie den Fluss außerdem in der Firewall des Routers, falls dieser Datenverkehr innerhalb dieses Netzes oder dieser Zone filtert.
2. **DNS-Umleitung** (AdGuard Home, Pi-hole, dnsmasq): `ntp.mcs2.miele.com` → IP von ioBroker. Das Gerät verbindet sich dann mit **Port 80** dieser IP, daher muss der Dienst dort erreichbar sein: Bei Docker bilden Sie Host-Port 80 auf den konfigurierten Port ab (`-p 80:8780`); ohne Docker setzen Sie entweder Port 80 (erfordert root oder `CAP_NET_BIND_SERVICE`) oder leiten 80 über die Host-Firewall weiter. Port 80 darf auf diesem Host nicht von einem anderen Webserver belegt sein.

**Docker:** Bei Bridge-Networking muss der Port in der Port-Zuordnung des Containers enthalten sein. Das Hinzufügen erfordert das Neuerstellen des Containers. Wenn einer der zugeordneten Ports ungenutzt ist, verwenden Sie diesen.
**Firewall:** Eine Firewall auf dem Host (z. B. Synology DSM) muss TCP-Verbindungen auf diesen Port von den Geräten zulassen.

**Prüfung:** `info.timeServer.running` ist `true`; `info.timeServer.requests`, `lastRequest`,
`lastClient` und `info.timeServer.clients.<ip>.*` zählen jede beantwortete Anfrage. Je nach
Docker-Setup und Source-NAT kann der Absender als Docker-Gateway (z. B. `172.17.0.1`) oder
als Router statt als Gerät erscheinen. Wenn nichts ankommt, liegt das Problem an der Weiterleitung oder der Firewall, nicht am Adapter.

**Einschränkungen:** Der Dienst liefert **nur UTC**. Zeitzone und Sommerzeit werden vom Gerät selbst angewendet
(einzustellen am Gerät oder in der Miele-App). Alle Anfragen außer `GET /V2/NTP/` erhalten eine 404-Antwort.
Anfragen werden nur auf Debug-Ebene protokolliert.

### Gerätezeit auf Ortszeit halten (optional)

Manche Geräte zeigen die UTC-Zeit korrekt an, wenden die Sommerzeit aber nach eigenem Zeitplan an. Ein Backofen
H2469BP lief nach der Umstellung am 25.10.2026 noch mit Sommerzeit. Mit **Push & Ports → Gerätezeit auf Ortszeit halten**
(standardmäßig deaktiviert) wird jedes Gerät beim Start und danach stündlich über `Settings/TimeSync` geprüft. Weicht die Gerätezeit
von der Ortszeit von ioBroker (Zeitzone des ioBroker-Hosts bzw. Containers) um mehr als 2 Minuten ab, wird sie mit einer signierten
Anfrage korrigiert, die nur `DateTime` enthält (`NTPEnabled`, `UTCOffset` und `TimeMaster` bleiben unverändert).
Jede Korrektur wird auf Info-Ebene protokolliert; `<appliance>.info.timeSync.lastDeviation` (Sekunden, positiv = Gerät voraus) und
`lastSet` zeigen das Ergebnis. Geräte, die `TimeSync` nicht melden (z. B. G5840,
WCR860 antworten mit 503), bleiben unberührt. Die Funktion arbeitet ohne den oben genannten Zeitserver und ohne
"Steuerung erlauben".

## Datenschutz

Der Adapter speichert **keine personenbezogenen Daten**. GroupID, GroupKey und Refresh-Token liegen nur in der
verschlüsselten Instanzkonfiguration oder in ioBroker-Objekten. Es werden keine Daten an Dritte übertragen; im
Normalbetrieb besteht gar keine Cloud-Verbindung.

Eine Ausnahme sollten Sie kennen: Die Diagnosedatensammlung erfasst die **Start- und Endzeit jedes Programms**.
Diese Daten bleiben in Ihrer Instanz. Wenn Sie die Sammlung oder deren CSV-Export jedoch weitergeben, geben Sie diese Zeiten mit weiter.

## Kompatibilität und Einschränkungen

- Getestet mit einer Waschmaschine (WCR860/EK037), einer Geschirrspülmaschine (G5840/EK037) und einem Backofen
  (H2469BP/EK057).
- Kältegeräte sind in der Regel nur lokal lesbar; die Firmware lehnt Schreibzugriffe ab.
- Die Steuerung setzt MobileStart am Gerät voraus. Einige Firmware-Versionen beantworten DOP2-Schreibzugriffe mit 404 oder 500.
- EcoFeedback ist nicht überall verfügbar. Die hier getestete Geschirrspülmaschine stellt über keinen lesbaren Datenpunkt einen Energie- oder Wasserzähler bereit. Für dieses Gerät müssen die Werte aus der Cloud bezogen werden.
- Push ist eine Zusatzfunktion nach dem Best-Effort-Prinzip; im Standard wird per Polling abgefragt.

## Diagnostik

Alles in diesem Abschnitt ist **standardmäßig deaktiviert** und für den täglichen Betrieb nicht nötig. Er dient einer Frage:
Welches Rohfeld _Ihres_ Geräts enthält Energie und Wasser? Die Feldnummern unterscheiden sich je nach Baureihe, und die
Voreinstellungen des Adapters stammen von einer WCR860.

**Rohfelder.** Schreibt alle Felder des Eco-Blatts nach `eco.fieldsJson` statt nur der beiden ausgewerteten.

**Datensammlung.** Erfasst pro abgeschlossenem Programm einen Datensatz: Modell, Programm, alle Rohfelder und am Ende den
Endzustand jedes antwortenden Blatts. Um daraus eine Zuordnung zu erstellen, benötigt der Adapter einen Referenzwert. Dieser stammt
entweder von einem Cloud-Adapter oder wird nach einem Programm manuell in `collection.inputEnergy` und `collection.inputWater` eingetragen.
`collection.progress` zeigt, was noch fehlt, und `collection.finding` enthält das Ergebnis: welches Feld passt, mit welchem
Teiler und wie genau.

**Blatt-Scan.** DOP2 adressiert Daten als `unit/attribute`, und nur wenige dieser Adressen sind irgendwo dokumentiert. Der Scan durchläuft den Adressraum so behutsam, dass das Modul nicht überlastet wird; `collection.scanJson` sammelt alles, was geantwortet hat - einschließlich Seriennummer, MAC, IP und WLAN-Name. **Zum Teilen verwenden Sie `collection.scanJsonAnonym` **: dieselben Daten, wobei diese maskiert sind. Adressen, deren Antwort der Adapter noch nicht dekodieren kann, werden als beantwortet mit dem Fehlertext und den Rohbytes gespeichert, sodass der Scan immer vollständig abläuft. `collection.trendLeaf` zeichnet ein einzelnes Blatt während eines laufenden Programms genau auf - das Feld, dessen Wert mit dem Verbrauch wächst, ist das, das Sie suchen.

**CSV-Export.** Die Schaltfläche auf dem Reiter Diagnose schreibt zwei Tabellen in den Dateibereich der Instanz und öffnet die erste:

- `collection-<date>.csv` enthält eine Zeile pro Programm: Zeiten, Programm, die Referenzwerte, jedes Rohfeld in einer eigenen Spalte und für jedes
  Blattfeld den Wert zu Beginn, am Ende und die Differenz zwischen beiden. Bei Zählern, die die Gesamtlaufzeit zählen, ist nur die Differenz aussagekräftig.
- `finding-<date>.csv` enthält eine Zeile pro Feld: wie gut es zur Referenz passt, der beste Teiler, der Mittelwert und die größte Abweichung.
  Diese Tabelle ist die eigentliche Antwort, für die die Datensammlung da ist.

Semikolon-getrennt, Dezimalkomma, mit BOM. Ein Doppelklick öffnet die Dateien in einer Tabellenkalkulation.

**Ein unbekanntes Gerät erkunden.** [docs/geraet-erkunden.md](/#/docs/adapterref/iobroker.miele-local/docs/geraet-erkunden.md) (Deutsch)
beschreibt das gesamte Vorgehen der Reihe nach: wann gescannt werden sollte, wie sich eine Ablehnung von einem Belegt-Signal unterscheiden lässt, wie man eine Zahlenreihe liest, sobald man eine hat, und was ein neu verstandenes Feld braucht, bevor es zu einem Datenpunkt wird. Außerdem wird festgehalten, was _nicht_ funktioniert hat, damit niemand dieselben Schritte wiederholt.

## Rechtliches / Haftungsausschluss

Dies ist ein **inoffizielles, privat entwickeltes** Projekt und steht **in keiner Verbindung zu
[Miele & Cie. KG](https://www.miele.com/)**; es wurde weder von diesem Unternehmen unterstützt noch geprüft. "Miele",
"Miele\@home" und verwandte Namen sind Marken der
[Miele & Cie. KG](https://www.miele.com/) und werden hier nur beschreibend verwendet, um die Kompatibilität anzugeben. Informationen zu den Geräten selbst erhalten Sie beim Hersteller unter <https://www.miele.com/>.

Der Adapter verwendet ein lokales Protokoll, das durch **Reverse Engineering** öffentlich dokumentiert wurde. Die Nutzung erfolgt **auf eigene Gefahr**; je nach Gerät bzw. Firmware kann sie Auswirkungen auf Garantieansprüche haben. Die Software wird unter der MIT-Lizenz **ohne jegliche Gewährleistung** bereitgestellt (siehe LICENSE). Der Autor haftet nicht für Schäden an Geräten, Daten oder sonstige Folgen der Nutzung.

## Danksagungen

Besonderer Dank gilt **[meistermopper](https://github.com/meistermopper)**, einem erfahrenen Entwickler von ioBroker-Adaptern, der diesen Adapter ungefragt geprüft und wesentliche Verbesserungen beigesteuert hat: periodische Hintergrundsuche für Geräte, die aus dem Standby aufwachen, einen Verbindungsstatus pro Gerät, korrigierte Rollen und Einheiten der Datenpunkte, explizite Standardwerte für alle Datenpunkte sowie deutsche Dokumentation. Seine Arbeit ist in Version 0.3.0 eingeflossen.

Das lokale Protokoll (`MieleH256`, DOP2, Provisionierung) basiert auf der öffentlichen Reverse-Engineering-Arbeit der Projekte `MieleRESTServer` (akappner), `home-assistant-miele-mobile` und `ha-miele-at-lan`.

## Credits

Die Programm- und Phasentabellen in `lib/enums.js` sowie die Zuordnung von Gerätetypen zu den Tabellen stammen von [Home Assistant](https://github.com/home-assistant/core) (Apache-Lizenz 2.0, © Home Assistant Authors). Übernommen wurden sie über [ha-miele-at-lan](https://github.com/tiehfood/ha-miele-at-lan) (MIT, © tiehfood) und gegengeprüft anhand von [ioBroker.miele-unbound](https://github.com/meistermopper/ioBroker.miele-unbound) (MIT, © meistermopper). Vielen Dank an alle drei Projekte.

Die Übersetzungen der Status-, Phasen- und Programmnamen in `lib/werte_ha.js` (angezeigt auf den Gerätekarten des Geräteverwalters) sind die Community-Übersetzungen der Home-Assistant-Miele-Integration (Apache-Lizenz 2.0, © Home Assistant Authors), extrahiert mit `tools/werte-uebersetzungen.js`. Lücken und einige Korrekturen finden sich in `lib/werte_eigen.js`.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.7.5 (2026-12-19)
- (SmarthomeElektroniker) Appliance type names fixed: the table behind the object name was shifted from type 16 on. Type 27 is the induction hob (it was named "microwave", e.g. KMDA7876), 18 the cooker hood, 19-21 the fridges/freezers, 23 the robot vacuum, 25 the warming drawer, 67 the dialog oven; types 3-9, 14, 31-34, 45, 68, 73 and 74 now have a name too. Hobs (14, 27, 74) no longer get power, start/stop or light buttons on the device card, and commands written to `control.*` of a hob are refused (issue #35). Thanks to LeideX

### 0.7.4 (2026-12-18)
- (SmarthomeElektroniker) New state `info.unreachable` per appliance (role `indicator.maintenance.unreach`), always the inverse of `info.connected`. The type detector used by vis and iot no longer evaluates the role `indicator.reachable`; `info.connected` stays unchanged for existing scripts (issue #34)
- (SmarthomeElektroniker) Login help (Login tab and README): it now says up front that the login is done on a computer in a desktop browser and that neither a phone nor the Miele app is needed. Thanks to deta

### 0.7.3 (2026-12-06)
- (SmarthomeElektroniker) Programme phases that are in no known table are now reported once per appliance and value in the log (info), e.g. 11000, which the tumble dryer TE100CWP reports from switching on until the end of the programme. The raw value stays in `state.programPhase`, the text reads „Phase 11000“ - the adapter does not invent a name. If you know what your appliance shows in such a phase, please report it. Thanks to Merlin123
- (SmarthomeElektroniker) Phase tables updated from Home Assistant: tumble dryer 525 (hygiene drying), washing machine 11052 (paused) and 11053 (cancelled), including German names and the translations for the device cards
- (SmarthomeElektroniker) Privacy: info, warning and error lines in the log no longer contain the full serial number - only the model and the last four digits („TE100CWP …1746“), like the debug lines since 0.7.0. This also covers serial numbers inside error messages and object IDs and the long fabrication number some appliances append to TechType. The object IDs keep the full serial number. Thanks to Merlin123

### 0.7.2 (2026-12-04)
- (GermanBluefox) The TCP ports of the push listener (`pushPort`, only with push enabled) and of the Miele time server (`timeServerPort`/`timeServerBind`, only when it is enabled) are reported to js-controller 8 once they listen (`common.declareUsedResources`). js-controller lists them per host and warns when a port is used twice; older js-controller versions are not affected

### 0.7.1 (2026-12-04)
- (SmarthomeElektroniker) Remaining time that stands still is now estimated: some appliances (e.g. the tumble dryer TE100CWP) report the remaining time in `/State` only at the start of the programme and never count it down. If the first values of a running programme (elapsed time 0) stay unchanged for at least 3 minutes and two further polls, the adapter counts down by the clock (never below 0, paused during a pause, the appliance's own values win as soon as they change). Elapsed time, end time and progress follow; the new state `state.remainingEstimated` and a "≈" line on the device card show that the values are estimated. Thanks to Merlin123 for the field report and the debug log
- (SmarthomeElektroniker) `info.localControl` is `no` instead of `unknown` when the leaf scan has completed and not a single address answered, even if `xkmType` is empty (such a module does not speak DOP2). Thanks to Merlin123

### 0.7.0 (2026-12-03)
- (SmarthomeElektroniker) Control: on **HTTP 404** the comment `c` of a rejected command now states clearly that the module offers no local DOP2 control (read-only, EK057 class) instead of the misleading „is MobileStart enabled?“ question. Other HTTP errors keep the MobileStart hint. Thanks to gr2m for the detailed field report (Issue #25)
- (SmarthomeElektroniker) New state `info.localControl`, derived from `xkmType`: `no` for the read-only EK057 class, `yes` for the EK057S class (DOP2 and commands accepted), `unknown` otherwise — so you can see at a glance whether your appliance is locally controllable
- (SmarthomeElektroniker) **Privacy fix** in the anonymised leaf scan (`scanJsonAnonym`): the BSSID of the access point in leaf `14/1568` (field 14) is now masked reliably — even a purely numeric BSSID that the MAC detection does not recognise. The radio diagnostics (frequency, channel, RSSI) stay visible (Issue #25)
- (SmarthomeElektroniker) Leaf scan no longer hangs: if a scan started while an EK057S appliance was off, the wake check answered 500 repeatedly and the scan stopped counting forever. A status change now re-enables the wake check. Status 12 (service / empty water tank, e.g. DGC 7880 X) is scanned instead of blocking the scan (Issue #25)
- (SmarthomeElektroniker) `DishWasherProgramId` 217 is „Normal“ (G7766, Issue #25)
- (SmarthomeElektroniker) **Privacy fix** in the debug log: some appliances (e.g. the tumble dryer TE100CWP) append the full serial number to `TechType`; the short appliance label in log lines (model + last four digits) printed it anyway. The model name is now cut off before the number. Thanks to Merlin123 for the field report
- (SmarthomeElektroniker) More diagnostics at log level debug: the raw `/State` answer (without `ExtendedState`) whenever it changes, the HTTP status of DOP2 leaf `2/256` (live remaining/elapsed time) whenever it changes, and the reason whenever the leaf scan starts waiting (during a programme it only asks after 10 minutes without a status change, then at most once a minute). This helps to find out why remaining time and progress stand still on some appliances (forum report by Merlin123)
- (SmarthomeElektroniker) README: note for US accounts (log in with country `us`, GroupKey read from region EU, no US REST host) and a table of known appliances by XKM type (EK057 read-only vs. EK057S full DOP2 control)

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