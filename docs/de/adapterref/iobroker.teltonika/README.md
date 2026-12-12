---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.teltonika/README.md
title: ioBroker Teltonika
hash: 5/iovqkLsv4xOC/tywF6JaSobviSkIfK1L7MCvckCsM=
---
![Anzahl der Installationen](https://iobroker.live/badges/teltonika-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.teltonika.svg)
![Testen und Release](https://github.com/ioBroker/ioBroker.teltonika/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/teltonika/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.teltonika.svg)

<img src="admin/teltonika.svg" height="100px"/>

# ioBroker Teltonika

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Dieser Adapter liest Daten von Teltonika-Routern über MQTT und von Teltonika-Geräten über SNMP aus.

Router verbinden sich selbstständig über MQTT mit dem Adapter. Geräte ohne MQTT-Publisher, etwa die verwalteten Switches der TSW-Reihe, werden stattdessen per SNMP abgefragt. Tragen Sie diese auf dem Reiter SNMP ein oder lassen Sie sie vom Netzwerk-Scan finden. Ein Router, der beide Verfahren unterstützt, wird ausschließlich über SNMP gelesen.

Über MQTT können folgende Informationen gelesen werden:

- Temperatur ('RUT2', 'RUT9', 'RUTX', 'RUT3', 'RUT1', 'TRB2', 'TRB5', 'OTD', 'RUTM', 'RUTC')
- Signalstärke
- Mobilfunkbetreiber
- Netzwerkstatus
- Verbindungstyp (2G/3G/4G/5G)
- WAN-IP-Adresse
- Betriebszeit
- Name
- Digitaleingang 1 ('RUT9')
- Digitaleingang 2 ('RUT9')
- Analogeingang ('RUT9', 'TRB2', 'TRB141')
- Status Pin 2 ('TRB2')
- Status Pin 3 ('RUT1', 'RUT2', 'RUT9', 'RUTX', 'RUT3', 'TRB1', 'TRB2', 'TRB5', 'RUTM')
- Status Pin 4 ('RUT1', 'RUT2', 'RUT9', 'RUTX', 'RUT3', 'TRB1', 'TRB2', 'TRB5', 'RUTM')

## Verwendung

Schritte:

- Starten Sie zuerst die Instanz
- Öffnen Sie an Ihrem Router die MQTT-Einstellungen ![Einstellungen](../../../en/adapterref/iobroker.teltonika/img/settings.png)
  - Aktivieren Sie den MQTT-Publisher
  - Tragen Sie als MQTT-Broker-Adresse die Adresse Ihrer ioBroker-Instanz ein
  - Legen Sie den MQTT-Broker-Port fest. Wichtig: Der Standardport dieses Adapters ist 1885, damit er sich nicht mit anderen MQTT-Adaptern überschneidet
  - Einstellungen speichern
  - Manche Router müssen neu gestartet werden, damit die Einstellungen übernommen werden
- Nach einiger Zeit werden die Datenpunkte in der Adapter-Instanz angelegt

**Hinweis**: Getestet wurde nur mit `RUTC` und `TSW202` Geräten.

### Anmeldung und Zugangsdaten

Wenn auf dem Reiter MQTT _Benutzer_ und _Passwort_ gesetzt sind, muss sich ein Router mit diesen Daten anmelden (in den Einstellungen des MQTT-Publishers am Router). Eine abgelehnte Anmeldung wird pro Router einmal als Warnung protokolliert. Der Router versucht die Anmeldung alle paar Sekunden erneut, solange er läuft. Deshalb werden die Wiederholungen nur auf Debug-Ebene protokolliert, bis die Anmeldung erfolgreich ist.

Statt die Anmeldung im Adapter einzutragen, können Sie sie aus dem zentralen Credential-Speicher von ioBroker übernehmen (admin 7.9.0 oder neuer, _Einstellungen → Credentials_). Wählen Sie dafür auf dem Reiter MQTT unter _Credential_ ein Credential mit Login und Passwort aus. Für die Web-API wählen Sie je Gerät unter _Web-Credential_ auf dem Reiter SNMP aus. Ein Credential kann mehreren Geräten und Instanzen dienen, und admin zeigt an, welche Instanzen es verwenden. Wird es geändert, startet die Instanz mit der neuen Anmeldung neu. Ein Credential, das nicht gelesen werden kann, etwa weil es gelöscht wurde oder kein Login enthält, wird als Fehler protokolliert. Der MQTT-Server wird dann nicht gestartet, da er sonst jeden Router ohne Passwort akzeptieren würde. Die Web-API des betreffenden Geräts bleibt ebenfalls deaktiviert.

### SNMP

Geräte ohne MQTT-Publisher werden über SNMP abgefragt:

- Aktivieren Sie den SNMP-Agenten am Gerät unter _Services → SNMP → SNMP Settings_ und legen Sie eine Read-only-Community fest
- Öffnen Sie im Adapter den Reiter _SNMP_, geben Sie einen Adressbereich ein und drücken Sie _Scan_, oder fügen Sie das Gerät manuell hinzu
- Unterstützt werden derzeit die Familien `RUTC` und `TSW2`. Andere Modelle greifen auf die Werte zurück, die alle Teltonika-Geräte gemeinsam haben (Seriennummer, Name, Betriebszeit, CPU). Um die Werte vollständig auszulesen, laden Sie die MIB vom Gerät unter _SNMP System Summary_ herunter, legen Sie sie in `MIBs/` ab und führen Sie `npm run generate-oids` aus.

Neben den oben aufgeführten Werten liefert SNMP auch Statistiken pro Port bei Switches (Link, Geschwindigkeit, Duplex, übertragene Bytes und Raten) sowie die benannten digitalen Ein- und Ausgänge eines Routers.

Außerdem liest SNMP die IPv4-Adressen aller Geräte, Router und Switches gleichermaßen aus der Standard-IP-MIB aus:

- `<device>.lan` enthält die Adresse im lokalen Netzwerk, neben `wan`, das nur die Adresse des Modems enthält. Es ist die Adresse der LAN-Bridge (`br-lan` bei einem Router, `br0.1` bei einem TSW-Switch).
- `<device>.addresses.<interface>` enthält je einen Zustand pro Schnittstelle, ohne Loopback. Bei einem Router mit kabelgebundenem WAN ist dies der einzige Ort, an dem seine Adresse erscheint (`addresses.wan`). Das Modem erscheint als `qmimux0` oder ähnlich.

IPv6 ist auf diesem Weg nicht verfügbar, da die Geräte die IP-MIB-Tabelle, die es enthalten würde, leer lassen.

Vier weitere Zweige sind verfügbar, aber standardmäßig **deaktiviert**, weil sie den Standort des Geräts und identifizierbare Clients offenlegen und sich bei jeder Abfrage ändern:

- _GPS-Position_: Breitengrad, Längengrad, Genauigkeit, Satelliten und Zeitpunkt des Fixes
- _WLAN-Funkmodule und Netzwerke_: Funkstatus und Kanal sowie je SSID die Verschlüsselung, der Modus und die Anzahl der Clients
- _Hotspot-Sitzungen_: die IP, der Benutzer und der Autorisierungsstatus jeder Sitzung
- _WLAN-Clientliste_: `<device>.wifiClients.count` und `<device>.wifiClients.list`, wobei letzterer die MAC-Adresse und SSID jeder verbundenen Station als JSON enthält

Nur die Anzahl und dieser eine JSON-Datenpunkt: Ein Kanal je MAC-Adresse würde jedes Telefon, das jemals dem Netzwerk beigetreten ist, im Objektbaum hinterlassen. Für die Geräte, auf die es ankommt, nutzen Sie stattdessen die unten beschriebene Anwesenheitserkennung. Sie benötigt diesen Zweig nicht.

### Gegenwart

Jede Zeile des Reiters _Anwesenheit_ steht für eine Person, ähnlich wie beim Adapter fb-checkpresence. Sie enthält eine oder mehrere MAC-Adressen, durch Kommas getrennt (etwa ein Telefon und eine Uhr oder die Adressen, die ein Telefon in zwei Netzwerken verwendet), sowie optional eine Gruppe. Die Person gilt als anwesend, solange einer der abgefragten Router eine ihrer Adressen als mit seinem WLAN verbunden meldet. Der Objektbaum entspricht dem des ioBroker.tr-064-Adapters, sodass die Widgets beider Adapter ihn gleich auslesen:

```
teltonika.<n>.presence.persons.<name>.present                    boolean
teltonika.<n>.presence.persons.<name>.lastArrival / lastDeparture number  — ms, 0 = not known yet
teltonika.<n>.presence.persons.<name>.presentSince / absentSince number  — minutes, 0 in the other state
teltonika.<n>.presence.persons.<name>.presentToday / absentToday number  — minutes since midnight
teltonika.<n>.presence.persons.<name>.history                    json    — last comings and goings, newest first
teltonika.<n>.presence.persons.<name>.devices                    string  — the addresses seen within the grace period
teltonika.<n>.presence.persons.<name>.lastSeen / router / ssid           — the last sighting
teltonika.<n>.presence.present / allPresent                      boolean — anybody / everybody at home
teltonika.<n>.presence.presentCount / absentCount / presentNames / absentNames / json
teltonika.<n>.presence.groups.<group>.*                                  — the same for the persons of one group
teltonika.<n>.presence.guests.present / count / names / json             — stations of the *Guest SSIDs*
teltonika.<n>.presence.unknown.present / count / names / json            — stations nobody watches (option)
```

Der Kanal einer Person verweist auf ihren Datenpunkt `present` in `common.statusStates.onlineId`. So zeigt admin die Person im Objektbaum wie ein Gerät als online oder offline an.

Die Abreise ist die letzte Sichtung, nicht das Ende der Schonfrist. Die erste Auswertung nach der Einrichtung ist kein Ereignis: `lastArrival` und `lastDeparture` bleiben 0, bis die Person zum ersten Mal kommt oder geht. Zeiten, Summen und Verlauf bleiben nach einem Neustart erhalten. Für einen längeren Verlauf aktivieren Sie eine Verlaufsinstanz (history, sql, influxdb) für `present` - die Widgets lesen die Ereignisse daraus.

Nur die konfigurierten Personen erhalten eigene Datenpunkte; Gäste und unbekannte Stationen werden nur als Anzahl und in einer JSON-Liste erfasst, sodass der Objektbaum nicht die Adresse jedes Besuchers speichert. Deshalb funktioniert die Anwesenheitserkennung auch ohne aktivierte _Wi-Fi-Client-Liste_.

Die Adressen müssen nicht von Hand eingetragen werden: Mit **Verbundene Geräte auslesen** fragt der Adapter jedes konfigurierte SNMP-Gerät nach seiner Assoziationsliste ab und ergänzt alle noch nicht aufgeführten Einträge als inaktive Zeilen mit dem Namen `client_<last three octets>`. Das Protokoll nennt dann jede Station mit ihrer SSID und gibt an, ob ihre Adresse eine zufällige ist. So lässt sich ein Telefon von einem Drucker unterscheiden, denn iOS und Android erzeugen pro Netzwerk eine _lokal verwaltete_ Adresse, während ein Drucker oder ein Fernseher die fest eingebrannte Adresse verwendet. Benennen Sie die relevanten Zeilen um, aktivieren Sie _Aktiv_ und löschen Sie den Rest. Die Schaltfläche spricht mit der laufenden Instanz, starten Sie diese daher zuerst.

Drei Dinge sollten Sie wissen, bevor Sie Automatisierungen darauf aufbauen:

- **Geben Sie die MAC-Adresse ein, die der Router anzeigt**, unter _Status → Wireless_, nicht die auf dem Telefon aufgedruckte. Telefone verwenden pro Netzwerk eine eigene zufällige Adresse. Sie bleibt stabil, solange das Netzwerk dem Telefon bekannt ist, und ändert sich erneut, nachdem das Netzwerk vergessen und wieder beigetreten wurde.
- Ein Telefon verschwindet im Schlafmodus aus der Assoziationsliste und taucht Sekunden später wieder auf. Eine Sichtung zählt daher für die **Schonfrist** (standardmäßig 180 s oder pro Zeile), sodass das Verlassen erst entsprechend spät erkannt wird, das Ankommen dagegen sofort. Unterhalb von etwa einer Minute beginnen die Zustände zu flackern.
- Ausgelesen wird ausschließlich über **SNMP**. Der MQTT-Publisher eines Routers liefert eine feste Menge an Parametern, zu denen seine Clients nicht gehören. Ein Router, der nur über MQTT angebunden ist, meldet daher keine Anwesenheit.

### Ports schalten

Tragen Sie für ein Gerät eine _Schreib-Community_ ein, dann lassen sich seine Ports über `<device>.ports.<name>.enabled` schalten. Bleibt das Feld leer, liest der Adapter nur, und der Datenpunkt wird ohne Schreibrecht angelegt.

Das Schalten erfolgt über `ifAdminStatus` des Standard-IF-MIB, weil die Teltonika-MIB überhaupt keine schreibbaren Objekte bereitstellt.

Ein Port ist nur schaltbar, wenn sein Name genau einer Schnittstelle entspricht. Beim TSW202 gilt das für alle Ports, da beide Tabellen `port1` bis `port8` lauten. Ein RUTC meldet vier Ports mit dem Namen `LAN` gegenüber den Schnittstellen `lan1` bis `lan4`, die sich nicht sicher zuordnen lassen, daher ist nur sein Port `WAN` schaltbar.

### Portnamen

Der Kanal eines Ports erhält den Namen der Beschreibung, die am Gerät eingestellt ist (_Port-Einstellungen → Beschreibung_ bei einem TSW-Switch). So wird `ports.port1` im Objektbaum und in den Widgets als "Kameramast" angezeigt. Der Name kommt über SNMP (`ifAlias`), ohne dass eine Web-Anmeldung nötig ist, und folgt einer Änderung der Beschreibung am Gerät. Wird sie dort gelöscht, kehrt der Kanal zum Portnamen zurück. Ein in ioBroker vergebener Name wird nie überschrieben. Wie beim Schalten muss der Port dafür seiner Schnittstelle zugeordnet sein, daher benennt ein RUTC nur seinen Port `WAN`.

### PoE schalten

SNMP erreicht PoE nicht: Die Geräte antworten mit keinen Objekten unter der POWER-ETHERNET-MIB. Stattdessen wird die **Web-API** des Geräts verwendet, die die Anmeldedaten der WebUI benötigt. Tragen Sie für das Gerät das _Web-Passwort_ ein (und den _Web-Benutzer_, falls dieser nicht `admin` ist) oder wählen Sie einen _Web-Zugang_ aus (siehe [Anmeldung und Zugangsdaten](#login-and-credentials)). Jeder Port mit PoE erhält dann drei Datenpunkte, die bei jeder Abfrage gelesen werden:

- `<device>.ports.<name>.poe` - der PoE-Ausgang, schaltbar
- `<device>.ports.<name>.poeActive` - ein Gerät bezieht Strom. `false` bei eingeschaltetem `poe` bedeutet, dass kein PoE-Verbraucher angeschlossen ist, zum Beispiel ein Uplink.
- `<device>.ports.<name>.poePower` - die aufgenommene Leistung in W

Ohne Passwort wird die Web-API nie angesprochen und kein PoE-Datenpunkt angelegt. Die SFP-Käfige haben kein PoE und erhalten keinen dieser Datenpunkte.

- Der Adapter kommuniziert per HTTPS mit dem Gerät und akzeptiert dessen selbstsigniertes Zertifikat, da das Gerät dieses Zertifikat selbst erzeugt.
- Die Web-API steht ab TSW-Firmware 1.4 zur Verfügung. Verwenden Sie ein Konto mit dem Recht, die Port-Einstellungen zu ändern.
- Ein falsches Passwort oder eine nicht erreichbare WebUI wird einmalig protokolliert; die SNMP-Werte des Geräts sind davon nicht betroffen.

### Netzwerkkarte

Der Reiter _Netzwerk_ in den Instanzeinstellungen zeigt, welches Gerät wo angeschlossen ist, wahlweise als Grafik oder als Tabelle: den Router, die Switches darunter und jedes Gerät an seinem Switch-Port oder in seinem WLAN, mit Hostname, IP-Adresse, MAC-Adresse und Hersteller. Die Geräte der Personen aus dem Reiter _Anwesenheit_ sind markiert, und ein Gerät einer Person, das nicht vorhanden ist, wird ebenfalls aufgeführt. Die Ansicht entspricht der Mesh-Topologie von ioBroker.tr-064.

Alles kommt über SNMP von den konfigurierten Geräten und wird abgefragt, sobald der Reiter es verlangt (solange er geöffnet ist alle 30 Sekunden):

- Die ARP-Tabelle des Routers benennt die Geräte im LAN mit ihrer IP-Adresse, und dessen DNS-Server liefert ihre Namen;
- die Adresstabelle eines TSW-Switches zeigt, hinter welchem Port ein Gerät gesehen wurde (BRIDGE-MIB). Ein Gerät hängt an dem Port, der die wenigsten Adressen sieht, wobei die Ports zum Router ausgenommen werden. So ergibt sich bei einer Kette Router -> Switch -> Switch das richtige Bild, und mehrere Geräte an einem Port hängen hinter einem unmanaged Switch;
- die WLAN-Stationen eines Routers oder Access Points werden mit ihrer SSID angezeigt.

Ein Gerät, das allein an einem Port hängt, erhält den Namen dieses Ports, wenn es keinen Host-Namen besitzt. Wenn Sie also die Ports in der WebUI des Switches benennen (_Port names_ unten), werden damit auch die Kameras benannt. Ein Gerät, das nur noch im ARP-Cache des Routers bekannt ist, wird als getrennt angezeigt. Teltonika meldet über SNMP weder das Band noch das Signal einer WLAN-Station, weshalb beides nicht angezeigt wird. Dieselbe Auskunft steht Skripten als Meldung `network` zur Verfügung.

### Widgets für den Geräte-Manager

Für den Adapter _devices_ sind drei Komponenten registriert:

- **Teltonika devices** - jeder Router und Switch einer Instanz als Kachel: Erreichbarkeit, ein Streifen mit dem Linkstatus jedes Ports und bei einem Router Betreiber, Verbindungstyp und Signal. Ein Klick öffnet die vollständige Detailansicht mit der Frontplatte, den digitalen Ein- und Ausgängen sowie den WAN-Adressen.
- **Teltonika ports** - die Frontplatte eines einzelnen Geräts auf einer eigenen Kachel mit Link, Geschwindigkeit, Duplex und übertragenen Bytes je Port. Die Ports werden so dargestellt, wie sie auch auf der Hardware aufgedruckt sind: ungerade Nummern in der oberen Reihe, gerade darunter, Glasfaser-Käfige in einer eigenen Gruppe. Das Gerät wird über eine Auswahlliste gewählt, die der Adapter füllt. Ein Klick auf die Kachel öffnet denselben Detaildialog für dieses eine Gerät.
- **Teltonika person** - eine Person der Anwesenheitserkennung, ausgewählt über den Namen, mit Foto oder Symbol, den Texten und Farben aus den Einstellungen, seit wann sie anwesend bzw. abwesend ist sowie der letzten Ankunft und Abfahrt. Ein Klick öffnet die Kommen-und-Gehen-Liste.

Ein Router zeigt zusätzlich seine **WAN-Schnittstellen** so an, wie mwan3 sie verfolgt: Name, Failover-Status (`online`, `standby`, `notracking`), ob die Schnittstelle aktiviert ist, und seit wann sie aktiv ist. Beachten Sie, dass die Adressspalte der WebUI hier kein Gegenstück hat: Über SNMP meldet mwan3 die Hosts, zu denen es Pings sendet, um eine Verbindung zu beurteilen, nicht die Adresse, die die Schnittstelle selbst besitzt. Die Adressen selbst finden Sie in `<device>.addresses`, benannt nach dem Netzwerkgerät (`wan`, `qmimux0`) und nicht nach der mwan3-Schnittstelle (`wan`, `mob1s1a1`).

Wenn eine Write-Community konfiguriert ist, lässt sich ein Port über die Frontplatte schalten. Ein Port, dessen PoE-Ausgang eingeschaltet ist, trägt einen gelben Blitz, der blass wird, solange keine Leistung abgerufen wird, und sein Tooltipp nennt die aufgenommene Leistung. Dafür ist der Web-Login erforderlich (siehe _Switching PoE_), da SNMP überhaupt keine PoE-Daten liefert. Die Detailansicht listet dann die PoE-Ports mit Beschreibung und Leistung auf, jeweils mit einem Schalter. In der Widget-Komponente _Teltonika ports_ erscheinen diese Schalter nur dort, wo das Schalten in den Einstellungen erlaubt ist, genau wie bei den Ports selbst.
Kachel und Detailansicht zeigen die LAN-Adresse neben der WAN-Adresse. Eine WAN-Schnittstelle zeigt ihre eigene Adresse, sofern das Netzwerkgerät denselben Namen trägt (`wan`).

Die Widgets ermitteln die Geräte aus dem Objektbaum und nicht aus der Adapterkonfiguration, da sich MQTT-Router selbst ankündigen und SNMP-Geräte bei ihrer ersten Abfrage erscheinen.

### Widgets für vis-2

Die Geräteansichten und die Anwesenheitserkennung sind als Widget-Set für **vis-2** verfügbar (Set _Teltonika_):

- **Teltonika devices** - alle Geräte einer Instanz, dargestellt als Zusammenfassung (Anzahl der Geräte online, Port-Streifen), als eine Kachel pro Gerät oder mit der vollständigen Detailansicht jedes Geräts direkt im Widget. Ein Klick auf die Zusammenfassung oder eine Kachel öffnet den Detaildialog.
- **Teltonika ports** - die Frontplatte eines Geräts, ausgewählt aus einer Liste der Geräte der Instanz, oder dessen vollständige Detailansicht innerhalb des Widgets.
- **Person** - eine Person, ausgewählt über ihren Namen. Symbol, Bild und Text für anwesend und abwesend lassen sich frei wählen, ebenso die Farben. Angezeigt wird, seit wann die Person zu Hause bzw. unterwegs ist, wann sie zuletzt gekommen und gegangen ist, die Summen für heute und - sofern das Widget hoch genug ist - die letzten Kommen-und-Gehen-Vorgänge. Diese Daten stammen aus einer Historien-Instanz (history, sql, influxdb), sofern eine davon `present` protokolliert, andernfalls aus dem Datenpunkt `history` des Adapters. Über eine Schaltfläche in der Kopfzeile der Historie werden die Kommen-und-Gehen-Vorgänge der eingestellten Tage als CSV-Datei heruntergeladen, die Excel direkt öffnet (UTF-8, `;` als Trennzeichen, `,` in Englisch und Chinesisch). Mit der Option _Show Excel export_ lässt sich diese Schaltfläche ausblenden.
- **Presence** - die Personen, optional nur einer Gruppe, nur die anwesenden oder die anwesenden zuerst, mit der Angabe, seit wann sie zu Hause bzw. unterwegs sind, sowie der Anzahl der Gäste.

Das Schalten von Ports und PoE aus den Widgets ist standardmäßig deaktiviert und muss in den Einstellungen des Widgets aktiviert werden.

### Webkomponenten

Die vier vis-2-Widgets gibt es auch als Web-Komponenten (`@iobroker/web-components`), aufgeführt in `common.webComponents`, für Hosts wie Aura, vis-2, admin und ioBroker.devices: `<iob-teltonika-devices>`, `<iob-teltonika-ports>`, `<iob-teltonika-person>` und `<iob-teltonika-presence>`. Jede ist ein einzelnes Modul in `admin/webcomponents/` neben ihrem Manifest; React stellt der Host bereit. Sie übernehmen die Farben des Themes des Hosts, passen ihren Inhalt an die ihnen zugewiesene Box an und schreiben nichts, solange der Host im Bearbeitungsmodus ist. Die Person wird als Kanal `teltonika.<n>.presence.persons.<name>` ausgewählt, und ein Klick darauf zeigt die Kommen-und-Gehen-Vorgänge in einem Dialog des Hosts. Die Personen-Komponente bietet denselben Excel-Export wie das vis-2-Widget, sowohl in ihrer Historie als auch im Dialog. Die Quellen befinden sich in `src-webcomponents/` (`npm run build:wc`).

### Nachrichten für Skripte und KI-Agenten

`sendTo('teltonika.0', 'help', {})` beantwortet `{ help, commands }`: eine Beschreibung aller Nachrichten (`presence`, `teltonika:getDevices`, `teltonika:getWifiClients`, `network`, `scan`) und der Zustände, die umgeschaltet werden können (Ports und PoE). Sie ist für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren geschrieben; `commands` listet jede Nachricht mit `write: true`, wenn sie etwas verändert.

### Traps

Der Adapter kann auf SNMP-Traps lauschen. Aktivieren Sie dies im Reiter _SNMP_ und tragen Sie unter _Services → SNMP → Trap Settings_ dieses Gerät als Ziel ein, damit es an diesen Host sendet. Beachten Sie, dass Port 162 unter Linux privilegiert ist, weshalb gegebenenfalls ein höherer Port verwendet werden muss.

Jede Benachrichtigung erscheint als `<device>.traps.<name>`, das den Zeitpunkt ihres letzten Eingangs enthält, und `<device>.traps.last` nennt die jeweils neueste. Die meisten Teltonika-Benachrichtigungen deklarieren keine Nutzdaten - von den sieben, die ein RUTC definiert, enthält nur `signalChangeNotification` etwas. Ein Trap wird daher aufgezeichnet und löst anschließend sofort eine Abfrage dieses Geräts aus, aus der die eigentlichen Werte stammen. Ein TSW202 definiert überhaupt keine Traps.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 1.4.0 (2026-12-10)
* (@GermanBluefox) User and password of the MQTT server and the web login of every SNMP device can be taken from the central credential storage of ioBroker (Settings → Credentials). Requires admin 7.9.0 or newer
* (@GermanBluefox) A router with a wrong MQTT login is reported once as a warning; its retries every few seconds are logged at debug level only, so they no longer flood the log
* (@GermanBluefox) The channel of a person (`presence.persons.<name>`) shows the person as online or offline in the object tree of admin (`common.statusStates.onlineId`)
* (@GermanBluefox) Widget "Person" (vis-2) and the web component `<iob-teltonika-person>`: the comings and goings can be exported as a CSV file for Excel, like in ioBroker.tr-064
* (@GermanBluefox) Added the message "help": a description of all messages and switchable states for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the tab "Network" to the instance settings: the router, the switches and every device at its switch port or in its Wi-Fi, as a graph or a table (ARP, BRIDGE-MIB and Wi-Fi stations over SNMP), like the mesh topology of ioBroker.tr-064; also as the message "network"
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 1.3.0 (2026-11-08)
* (@GermanBluefox) Added the web components `<iob-teltonika-devices>`, `<iob-teltonika-ports>`, `<iob-teltonika-person>` and `<iob-teltonika-presence>` (`@iobroker/web-components`) for Aura, vis-2, admin and other hosts

### 1.2.0 (2026-11-02)
* (@GermanBluefox) Added the LAN address of every SNMP device as `<device>.lan`, and all its IPv4 addresses per interface under `<device>.addresses`, read from the IP-MIB
* (@GermanBluefox) Added switching PoE per port (`<device>.ports.<name>.poe`) over the Web API of the device, with whether a device draws power (`poeActive`) and how much (`poePower`), for devices with a web password configured (the user defaults to `admin`)
* (@GermanBluefox) Port channels are named after the description set on the device (`ifAlias`), unless renamed in ioBroker
* (@GermanBluefox) The widgets show the LAN address, the address of a WAN interface, the port descriptions and a bolt on ports with PoE on; the device detail lists the PoE ports with a switch each

### 1.1.2 (2026-10-14)
* (@GermanBluefox) The occupied ports - MQTT (TCP) and, if enabled, the SNMP trap receiver (UDP) - are reported to js-controller 8 (`registerUsedResource`)

### 1.1.1 (2026-10-14)
* (@GermanBluefox) Added presence detection like fb-checkpresence: a person with the MAC addresses of its devices and an optional group becomes `presence.persons.<name>` with present, last arrival and departure, since when, the sums of the day and the last comings and goings; groups, guests (by SSID) and unknown stations are summarised
* (@GermanBluefox) Added the widgets "Person" (one person, chosen by name, with free icons, pictures, texts and colours, last arrival and departure and the comings and goings) and "Presence" (list of the persons) for vis-2, and "Teltonika person" for ioBroker.devices
* (@GermanBluefox) Added the optional Wi-Fi client list, with the MAC address and SSID of every associated station as JSON
* (@GermanBluefox) Added a button that fills the presence table from the devices currently connected to the routers, named after the host name the router knows or the manufacturer of the MAC address
* (@GermanBluefox) Fixed the log being flooded with `received pubrel ... for unknown messageId`: a QoS 2 release is now always answered, which is what stops the router from repeating it
* (@GermanBluefox) Removed the `retransmitInterval` and `retransmitCount` settings, which were read and never used, and gave an unreleased QoS 2 message an expiry instead of keeping it for the life of the connection
* (@GermanBluefox) Fixed the build: the type declarations of net-snmp were missing, so 1.1.0 was never published

## License

The MIT License (MIT)

Copyright (c) 2025-2026, bluefox <dogafox@gmail.com>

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