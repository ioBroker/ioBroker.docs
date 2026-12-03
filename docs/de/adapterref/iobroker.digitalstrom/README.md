---
chapters: {"pages":{"en/adapterref/iobroker.digitalstrom/README.md":{"title":{"en":"ioBroker.digitalstrom"},"content":"en/adapterref/iobroker.digitalstrom/README.md"},"en/adapterref/iobroker.digitalstrom/README_de.md":{"title":{"en":"ioBroker.digitalstrom"},"content":"en/adapterref/iobroker.digitalstrom/README_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.digitalstrom/README.md
title: ioBroker.digitalstrom
hash: Zj910Hb1TNjoJscsl2L6x35Tvkhn0ck7Niu/5BhZBTw=
---
![Logo](../../../en/adapterref/iobroker.digitalstrom/admin/digitalstrom.png)

![Anzahl der Installationen](https://iobroker.live/badges/digitalstrom-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.digitalstrom.svg)
![Testen und Release](https://github.com/ioBroker/ioBroker.digitalstrom/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/digitalstrom/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.digitalstrom.svg)

# ioBroker.digitalstrom

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

**Deutsche Version: [README\_de.md](/#/docs/adapterref/iobroker.digitalstrom/README_de.md)**

## Digitalstrom-Adapter für ioBroker

Unterstützung für digitalSTROM-Geräte über DSS

> Seit Version 2.4 wurde der Adapter grundlegend überarbeitet: Die ursprüngliche Bibliotheksschicht wurde ersetzt, der Admin-Dialog wurde von Grund auf neu aufgebaut, die moderne Smart-Home-API des dSS wird neben der klassischen Schnittstelle genutzt und eine große Anzahl an Laufzeitfehlern wurde behoben. Details finden Sie im Changelog.

## Installation

Installieren Sie den Adapter über die Adapterliste im Admin. Der aktuelle Entwicklungsstand kann auf der Kommandozeile mit `iobroker url https://github.com/ioBroker/ioBroker.digitalstrom` installiert werden.

Voraussetzungen: Node.js 22 oder neuer, js-controller 6.0.11 oder neuer und Admin 7.6.17 oder neuer. Das Objekt-Warnlimit auf dem Reiter Einstellungen benötigt js-controller 7.1.0 oder neuer.

## Zwei Schnittstellen, ein Team

Ein digitalSTROM-Server bietet zwei Schnittstellen, die jeweils eigene Stärken haben - und dieser Adapter nutzt beide bewusst als Team:

- Die **klassische Schnittstelle** (App-Token) ist der Basiszugriff des Adapters: Tastendrücke, Sensorwerte und binäre Eingänge treffen als **Ereignisse in Echtzeit** ein, und **jeder Schaltbefehl** läuft über sie.
- Die **Smart Home API** (`/api/v1`, dSS-Firmware 1.19 oder neuer) ist der Lese-Turbo: **alle Messwerte und alle Ausgangswerte der Geräte** (Helligkeit, Jalousiepositionen, Farbwerte) kommen gebündelt in **jeweils einer einzigen Anfrage** statt einer Anfrage pro Wert an. Zusätzlich liefert sie die Raumtemperatur-Sollwerte jeder Zone, die in digitalSTROM vergebenen Szenennamen sowie einen Websocket für Änderungsbenachrichtigungen, mit dem der Adapter Werte abgleicht, die am ioBroker vorbei geändert wurden - zum Beispiel durch eine Drittanbieter-App. Eine fahrende Jalousie enthält darin keinen Wert, wohl aber ihren gesamten Fahrweg, daher wird die Position berechnet und folgt der Bewegung live.

**Beide werden mit demselben Zugangsdatum geöffnet**: dem App-Token aus der Einrichtung. Die Smart Home API benötigt keinen zweiten Schlüssel - ein separater API-Schlüssel bleibt als Option verfügbar und wird vorrangig verwendet, wenn einer konfiguriert ist.

Zusammen bedeutet das: Der Adapter **startet in Sekunden statt in Minuten**, auch bei großen Installationen, Werte sind nach Szenenaufrufen schnell wieder aktuell, und das dSS wird spürbar weniger belastet - deutlich innerhalb der Anfragerichtlinien von digitalSTROM. Das alles bei voller Zuverlässigkeit: Jede Aufgabe der Smart Home API fällt automatisch auf den klassischen Weg zurück, sodass der Adapter mit der klassischen Schnittstelle allein vollständig funktionsfähig bleibt.

Der **Reiter Status** der Instanzeinstellungen zeigt diese Aufgabenteilung live an - welche Schnittstelle gerade Ereignisse, Messwerte und Ausgangswerte liefert und wie viel jede davon in den letzten 10 Minuten tatsächlich geleistet hat:

![Reiter Status: die Aufgabenteilung zwischen den beiden Schnittstellen, live](../../../en/adapterref/iobroker.digitalstrom/docs/admin-status.png)

## Konfiguration

Der Reiter Verbindung führt durch die Einrichtung: die Serveradresse (einmal eingegeben - sie dient beiden Schnittstellen), das App-Token als Basiszugriff (direkt im Dialog mit Ihren dSS-Zugangsdaten erstellt, die nicht gespeichert werden - die Instanz muss dafür laufen) sowie ein Schalter für die empfohlene Beschleunigung. **Das App-Token öffnet beide Schnittstellen**, daher benötigt die Smart Home API kein zweites Zugangsdatum - ein separater API-Schlüssel bleibt als Option hinter einem Link verfügbar:

![Reiter Verbindung des Konfigurationsdialogs](../../../en/adapterref/iobroker.digitalstrom/docs/admin-connection.png)

Das Abfrageintervall, das Verhalten des Adapters und das Objekt-Warnlimit finden sich auf dem Reiter Einstellungen:

![Reiter Einstellungen des Konfigurationsdialogs](../../../en/adapterref/iobroker.digitalstrom/docs/admin-settings.png)

Der Reiter Hinweise fasst die Geschichte zu „Warum zwei Schnittstellen?" und den Hinweis zum Zertifikat direkt im Dialog zusammen:

![Reiter Hinweise des Konfigurationsdialogs](../../../en/adapterref/iobroker.digitalstrom/docs/admin-notes.png)

Zusätzlich zu den Verbindungseinstellungen können Sie die folgenden Einstellungen nach Bedarf anpassen:

- **Messwerte und Ausgangswerte über die Smart Home API lesen**: Eine Anfrage bedient alle Stromkreise, eine Statusanfrage alle Geräteausgänge. Benötigt ein dSS mit Firmware 1.19 oder neuer - und sonst nichts: Das App-Token öffnet auch diese Schnittstelle. Die Aktivierung ist unbedenklich: Antwortet die Smart Home API nicht, übernimmt automatisch der klassische Weg und der Adapter läuft unverändert weiter. Bei einer neuen Instanz ist der Schalter ausgeschaltet - aktivieren Sie ihn in Schritt 3 des Reiters Verbindung.
- **Datenabfrage-Intervall**: Wie oft, in Sekunden, die Leistungs- und Energiewerte Ihrer Stromkreise (dSMs) gelesen werden. Standard 100s, Minimum 60s: Ein Wert zwischen 0 und 60 wird auf 60s angehoben, 0 schaltet die Abfrage der Messwerte vollständig aus, und ein Wert, der keine Zahl ist, fällt auf den Standard zurück. Warum 100s: Die digitalSTROM-Regeln 8 und 9 erlauben höchstens eine zyklische Abfrage pro Minute und Stromkreis. Auf der klassischen Schnittstelle liest ein Zyklus zwei Werte pro Stromkreis (`getConsumption` und `getEnergyMeterValue`), und der nächste Zyklus startet erst, wenn sie beantwortet sind. Daher dauert ein Zyklus etwa 20s länger als das eingestellte Intervall - gemessen an einem echten DSS: 60s ergibt \~1,5 Anfragen pro Minute und Stromkreis, 100s genau 1,0. Kürzere Intervalle ab 60s bleiben möglich, überschreiten dann aber die Richtlinie. Bei eingeschalteter Smart Home API liest eine einzige Anfrage pro Zyklus die Werte aller Stromkreise.
- **Szenen-Voreinstellungswerte verwenden**: digitalSTROM arbeitet hauptsächlich mit Szenen, und bei Licht und Jalousien hat viele Szenen einen bekannten Ausgangswert. Ist diese Option aktiviert und wird eine Szene aufgerufen, schreibt der Adapter diesen Voreinstellungswert sofort in die Ausgangs-Datenpunkte; die echten Werte werden kurz danach gelesen (solange **Geräte-Ausgangswerte aktiv abfragen** aktiviert ist). Bei eingeschalteter Smart Home API nutzen Jalousien die Voreinstellung nicht: Solange die Ausgangswerte abgefragt werden, folgt stattdessen ihre echte Position der Bewegung. Eine Voreinstellung kann vom echten Wert abweichen, zum Beispiel wenn auf einem Gerät eine lokale Priorität gesetzt ist.
- **Actively request Device Output values**: Der Adapter liest die Ausgabewerte aller Geräte beim Start und erneut nach Szenen, die ein Gerät betreffen. Mit eingeschalteter Smart Home API ist das eine gebündelte Statusabfrage; ohne sie werden die Werte einzeln über die klassische Schnittstelle gelesen, und diese Anfragen laufen über den digitalSTROM-Bus. Falls das in Ihrer Installation ein Problem darstellt, schalten Sie die Option aus - die Ausgangszustände werden dann nicht mehr vom DSS gelesen. Diese Option steuert nur das **Lesen** der Ausgabewerte vom DSS - das Schreiben (z. B. das Setzen einer Jalousieposition oder eines Lamellenwinkels oder eines Dimmerwerts) funktioniert immer, unabhängig von dieser Einstellung.
- **Delete unknown objects on startup**: Wenn aktiviert, werden beim Start des Adapters alle ioBroker-Objekte gelöscht, die nicht Teil der aktuellen DSS-Struktur sind. Warnung: Auch Objekte von Geräten, die nur vorübergehend nicht erreichbar sind (z. B. ein abgeschalteter Stromkreis), werden gelöscht - einschließlich ihrer individuellen Einstellungen wie History- oder InfluxDB-Konfigurationen! Deshalb ist diese Option standardmäßig deaktiviert; verwaiste Objekte werden dann nur im Log aufgelistet.
- **Validate TLS certificate of the DSS**: Standardmäßig wird das Zertifikat des DSS nicht geprüft, da der DSS ein selbstsigniertes Zertifikat verwendet. Aktivieren Sie diese Option nur, wenn Ihr DSS ein gültiges Zertifikat besitzt. Siehe dazu den Sicherheitshinweis unten.

Nachdem Sie die Einstellungen mit einem App-Token gespeichert haben, startet der Adapter automatisch neu. Er liest die Struktur Ihrer Installation (Stockwerke, Räume, Gruppen, Stromkreise und Geräte) und legt die ioBroker-Objekte dafür an. Je nach Größe der Installation und Leistung Ihres Systems dauert das eine Weile - mehrere tausend Objekte sind schnell erreicht, lassen Sie dem Adapter daher Zeit. Er hört bereits auf die dSS-Ereignisse, während er die Objekte aufbaut (siehe die Verhaltenshinweise).

Sobald die Statusanzeige der Instanz grün ist und das Log "Subscribed to states ..." anzeigt, ist alles bereit, und Sie können z. B.:

- Szenen für die gesamte Wohnung, Räume, Gruppen oder einzelne Geräte aufrufen oder rückgängig machen
- Datenpunkte und Sensorwerte auslesen; für Räume können Sie zusätzlich Sensorwerte übermitteln
- die Werte von binären Eingängen, Sensoren, Tastern und Ausgängen einsehen

### Warngrenze für Objekte

ioBroker (js-controller 7.1.0 oder neuer) warnt, wenn eine Instanz **mehr Objekte als ihre Warngrenze für Objekte** hat. Eine digitalSTROM-Installation umfasst leicht mehrere tausend Objekte, daher schlägt dieser Adapter eine Grenze von 10000 vor. Bereits bestehende Instanzen haben oft noch 5000 - bei mehr Objekten als diesem Wert warnt ioBroker bei jedem Start, obwohl nichts falsch ist.

Die Karte **Object warning limit** auf dem Reiter Einstellungen zeigt die eingestellte Grenze, den Standardwert des Adapters und den Zustand. Um die Grenze zu ändern, geben Sie eine ganze Zahl wie `10000` ein und drücken Sie **Save**:

![Ändern der Warngrenze für Objekte](../../../en/adapterref/iobroker.digitalstrom/docs/admin-warnlimit-save.png)

Gut zu wissen:

- Die Grenze steuert nur die Warnung. Sie erstellt, löscht oder verbirgt keine Objekte, und sie macht digitalSTROM und ioBroker weder langsamer noch schneller.
- Die neue Grenze gilt ab dem **nächsten Start** der Instanz. Das Speichern der Grenze allein startet die Instanz nicht neu.
- Eine bereits angezeigte Warnung wird nicht automatisch zurückgenommen - bestätigen Sie sie in Admin unter **Hosts**.
- Ein guter Wert liegt etwas über der tatsächlichen Anzahl an Objekten, die die Warnung im Log angibt ("This instance has ... objects").

### Sicherheitshinweis zur TLS-Zertifikatsprüfung

Die Option **Validate TLS certificate of the DSS** ist standardmäßig deaktiviert und bleibt deaktiviert - ein digitalSTROM-Server wird mit einem selbstsignierten Zertifikat ausgeliefert, daher würde eine standardmäßige Aktivierung der Prüfung jede bestehende Installation brechen.

Das bedeutet: Die Verbindung zum DSS ist verschlüsselt, aber der Adapter prüft nicht, _mit wem_ er kommuniziert. In einem lokalen Netzwerk, das Sie kontrollieren, ist das in der Regel vertretbar. Wer den Datenverkehr im Netzwerk umleiten kann (ARP-Spoofing, ein kompromittierter Router, ein unsicheres WLAN), könnte sich jedoch zwischen ioBroker und dem DSS dazwischenschalten und würde dann den App-Token und jeden Befehl sehen.

Empfehlungen in dieser Reihenfolge:

1. Halten Sie den DSS und ioBroker in einem vertrauenswürdigen, abgetrennten Netzwerksegment und leiten Sie die DSS-Verbindung nicht über das Internet oder ein unsicheres WLAN.
2. Wenn Ihr DSS ein Zertifikat von einer öffentlichen CA besitzt (z. B. hinter einem Reverse-Proxy mit gültigem Zertifikat) oder von Ihrer eigenen CA, der Node.js auf dem ioBroker-Host bereits vertraut (zum Beispiel über die Umgebungsvariable `NODE_EXTRA_CA_CERTS`), geben Sie den Hostnamen ein, für den das Zertifikat ausgestellt wurde, und aktivieren Sie die Option.
3. Migrationsweg, falls Sie eine Prüfung mit dem ursprünglichen selbstsignierten Zertifikat wünschen: Dafür wird das Zertifikat selbst benötigt. Der Adapter unterstützt derzeit weder eine eigene CA-Datei noch einen Zertifikats-Fingerprint. Beides wäre technisch möglich (`ca` / `checkServerIdentity` des TLS-Agenten von Node.js) und ist als mögliche künftige Erweiterung vorgemerkt. Bis dahin ist Option 1 oder 2 der richtige Weg.

Der App-Token wird verschlüsselt gespeichert (`encryptedNative`), nicht an andere Adapter weitergegeben (`protectedNative`), nicht ins Log geschrieben und im Admin-Dialog maskiert angezeigt. Dasselbe gilt für den optionalen Smart Home API-Schlüssel.

## Zustands- und Objektstruktur

Der Adapter stellt zwei Datenstrukturen bereit. Die Wohnungsstruktur mit Etagen, Zonen (Räumen) und Gruppen sowie zusätzlich die Struktur der Stromkreise/dSMs und der angeschlossenen Geräte mit ihren Detaildaten.

Die Strukturen enthalten verschiedene "Datentypen":

- Szenen: Szenen sind als Schalter umgesetzt. Wird der Wert auf "true" gesetzt, wird ein "callScene"-Befehl für diese Szene gesendet. Der Wert "false" sendet einen "undoScene"-Befehl für diese Szene - es liegt beim DSS-Server zu entscheiden, ob "undo" ein gültiger Befehl ist! Wenn ein callScene- oder undoScene-Befehl vom DSS-Server als Ereignis ausgelöst wird, wird die betreffende Szene mit ack=true auf "true" bzw. "false" gesetzt. Szenen, die eine Bewegung auslösen, statt eine Position anzuwählen (Stop, Increment, Decrement, Area Stepping Continue, Impulse), fallen selbstständig auf "false" zurück, siehe die Verhaltenshinweise
- Datenpunkte: Die Datenpunkte des Systems werden angezeigt und sind nur lesbar. Die benutzerdefinierten Datenpunkte der Wohnung (`apartment.userStates`) können ebenfalls gesetzt werden - der neue Wert wird an den DSS weitergeleitet.
- Sensorwerte werden aktualisiert, wenn ein Ereignis sie auslöst. Die meisten Sensorwerte einer Zone können zusätzlich geschrieben werden: Der neue Wert wird als "pushSensorValue" an den Server gesendet, und es liegt am Server, ob er den Wert akzeptiert! Dies ist vor allem für Temperatur- oder Feuchtigkeitswerte relevant.

### Wohnungsobjekt und Zustände

![Wohnungsgegenstände](../../../en/adapterref/iobroker.digitalstrom/img/dss-apartment.png)

Für die Wohnung wird eine Struktur mit der Bezeichnung „floor“."zone" erstellt, in der sich folgende Unterstrukturen befinden:

- Pro Gerätegruppe wird ein Unterordner erstellt, der die verfügbaren Gruppenszenen enthält.
- Szenen für diese Zone
- Zustände für diese Zone; in Räumen, die die Klimasteuerung passiv kühlt, auch der schreibgeschützte `passiveCooling`
- Sensorwerte für diese Zone

Auf Wohnungsebene sind alle Gerätegruppen mit ihren Szenen verfügbar.

Auf Wohnungsebene sind auch Sensoren (einschließlich Außenwerte), Zustände und Benutzerzustände enthalten.

### Geräteobjekte und Zustände

![Geräteobjekte](../../../en/adapterref/iobroker.digitalstrom/img/dss-devices.png)

Die Geräte sind mit "circuit/dSM"."deviceID" strukturiert und die darin enthaltene Substruktur umfasst:

- Geräteszenen werden nur für dieses Gerät ausgelöst.
- Gerätesensoren, die vom System gemeldet werden. Daher können die Werte leer sein.
- Ausgangswerte (z. B. state/brightness für Lichter und position/angle für Rollläden/Jalousien) befinden sich direkt unterhalb des Geräts. digitalSTROM-Lichter und Rollläden/Jalousien bieten die volle benannte Funktionalität. Ein Joker (Black) mit einem Ausgang, etwa eine geschaltete Steckdose, hat seinen Ausgangswert ebenfalls lesbar, und vDC-Geräte (Hue, Sonos) erreichen ihre Kanäle über das Lesen des benannten Kanals. Geräte-Sensoren und Ausgangskanäle ohne Schreibpfad sind schreibgeschützt, zum Beispiel alle Kanäle einer mehrkanaligen vDC-Lampe (Hue-Farb- und Farbtemperaturlampen, einschließlich Helligkeit) sowie die Sonos-Kanäle.
- Tasten und Binäreingaben werden ebenfalls durch Zustände dargestellt und sind schreibgeschützt.

## Verhaltenshinweise

- **Schnell aufeinanderfolgende Schreibvorgänge**: Wird ein neuer Wert auf denselben Ausgang geschrieben, während ein älterer Wert noch in der Anfragewarteschlange steht, wird der ältere ersetzt (der zuletzt geschriebene Wert gewinnt), um die Anfrageraten-Limits des DSS einzuhalten. Die ersetzte Anfrage wird als "superseded" gemeldet, und ihr Wert wird nie als geschrieben bestätigt. Ein Schreibvorgang, der bereits an den DSS gesendet wurde, wird nie ersetzt - der neuere Wert wird anschließend gesendet.
- **Host-Feld**: IP-Adressen, DNS-Namen, vollständige URLs und IPv6-Adressen (in eckigen Klammern) werden akzeptiert. Ohne explizit angegebenen Port wird 8080 verwendet. Zugangsdaten, Pfade oder Query-Strings im Host-Feld werden abgelehnt.
- **Ein fahrender Ausgang**: Während sich ein Rollladen bewegt, meldet der dSS keinen Wert, sondern kündigt die Fahrt an - wo sie beginnt, wohin sie führt und das Zeitfenster, das sie benötigt. Aus diesen Angaben wird die Position während der Fahrt berechnet und folgt der Bewegung. Im Moment, in dem das angekündigte Ende erreicht ist, wird nichts geschrieben, sodass der Datenpunkt nie das Ziel meldet, bevor der Rollladen dort angekommen ist. Der tatsächliche Wert folgt innerhalb von etwa zwei Sekunden.
- **User-Datenpunkte**: Ein User-Datenpunkt wird nur dann an den dSS weitergeleitet, wenn sich sein Wert tatsächlich ändert. Ein Skript, das alle paar Minuten denselben Wert erneut setzt, verursacht daher keinerlei Anfragen. Der vom dSS gemeldete Wert wird aus beiden Richtungen nachverfolgt, sodass ein Datenpunkt, den jemand im dSS geändert hat, niemals irrtümlich als unverändert erkannt wird.
- **Momentane Szenen und Tastendrücke**: Stop, Increment, Decrement, Area Stepping Continue und Impulse sind Befehle, keine Positionen. Der dSS sendet dafür ein callScene und niemals das undoScene, das sie wieder freigeben würde. Ihr `scenes.<name>` wird daher auf true gesetzt und fällt eine halbe Sekunde später auf false zurück, sodass eine Regel darauf bei jedem Tastendruck feuert und nicht nur beim allerersten. Eine Wiederholung innerhalb dieser halben Sekunde setzt die Freigabe neu, anstatt eine zweite Flanke hinzuzufügen, da ein Wandschalter sein Stop wiederholt. `scenes.sceneId` wird nicht freigegeben und liefert weiterhin, welche Szene zuletzt aufgerufen wurde. `<device>.<n>.button` folgt derselben Regel aus demselben Grund: Der dSS meldet einen Tastendruck und nimmt ihn nie zurück, daher wird er auf true gesetzt und fällt eine halbe Sekunde später zurück. `buttonClickType` und `buttonHoldCount` werden nicht freigegeben, da sie den Tastendruck beschreiben, der stattgefunden hat, nicht den Moment.
- **Die ersten zwei Minuten nach einem Start**: Der Adapter abonniert die dSS-Ereignisse, bevor er seine Objekte erstellt hat. Dadurch geht während des Aufbaus einer großen Installation nahezu nichts verloren. Sensorwerte, Zustände und binäre Eingänge, die in diesem Zeitfenster eintreffen, werden angewendet, sobald die Objekte existieren, zusätzlich zum anfänglichen Snapshot. Szenenaufrufe und Tastendrücke in diesem Zeitfenster werden bewusst NICHT nachträglich verarbeitet, denn auf einen Tastendruck, der Minuten zuvor erfolgte, zu reagieren, wäre schlimmer, als ihn zu verpassen. Die zuletzt aufgerufene Szene jeder ZONE GROUP wird am Ende des Starts erneut gelesen, sodass eine dort verpasste Gruppenszene korrigiert wird. Eine Szene, die der dSS für ein einzelnes Gerät gemeldet hat, wird dagegen nicht korrigiert und bleibt bis zum nächsten Aufruf, der sie erreicht, unverändert.
- **Ein Zustand, den der dSS nicht kennt**: Der dSS meldet einige Ein/Aus-Zustände, zum Beispiel den Raumzustand `heating`, als "unknown", solange er keine Information hat. Wo der Adapter einen solchen Zustand als true/false anzeigt, hat er keinen Wert (null), bis der dSS active oder inactive meldet. Ein Datenpunkt, der die Formulierung des dSS beibehält, etwa ein User-Datenpunkt oder ein Gerätedatenpunkt, zeigt stattdessen das Wort "unknown" an. Das Schreiben von null in einen Datenpunkt sendet nichts an den dSS.
- **Ein nicht erreichbarer dSS**: Antwortet der dSS beim Start nicht (etwa während eines Neustarts, bei der Installation eines Updates oder wenn das Netzwerk ausgefallen ist), bleibt der Adapter in Betrieb und fragt alle 5 Minuten erneut nach, anstatt sich selbst neu zu starten. Die erste fehlgeschlagene Prüfung wird als Fehler protokolliert, der angibt, was zu prüfen ist. Weitere Prüfungen werden nur auf Debug-Ebene protokolliert, und ein anderer Fehler wird erneut gemeldet. Eine Info-Zeile zeigt an, wann der dSS wieder antwortet und wie lange er nicht erreichbar war. Danach wird der Start fortgesetzt. Bis dahin bleibt `info.connection` auf false. Ein dSS, der antwortet, aber das App-Token ablehnt, wird als abgelehnte Anmeldung gemeldet, mit dem Hinweis, das Token zu prüfen, und auf dieselbe Weise erneut abgefragt.

## Bekannte Probleme / Systemdesigneffekte

- Das digitalSTROM-System ist von Grund auf szenenzentriert: Die meisten Aktionen sind Szenenaufrufe statt einzelner Wertschreibvorgänge, und der Adapter bildet dieses Modell ab. Bei aktivierter Smart Home API treffen die tatsächlichen Ausgangswerte zusätzlich gebündelt in einer Statusanfrage ein und bleiben so aktuell, ohne zusätzlichen Bus-Verkehr.
- Die Werte können leer sein, wenn sie vom System nicht gemeldet wurden.
- Binäreingänge wurden ursprünglich ohne Hardware zum Testen implementiert. Inzwischen ist bestätigt, dass sie funktionieren: Bewegungsmelder und Fenstergriffe melden sich darüber. Der Datenpunkt behält die Zahl bei, die das DSS meldet, damit die Verlaufsdaten vergleichbar bleiben, aber die Zahlen sind benannt: `inactive`/`active` für einen normalen Binäreingang und `closed`/`open`/`tilted` für einen Fenstergriff, der drei statt zwei Positionen meldet.
- Die vollständige benannte Ausgabefunktionalität - Helligkeit, Position und Winkel - ist für digitalSTROM Light (Yellow, GE-) und Shade/Blind (Gray, GR-) Geräte implementiert. Ein vDC-Licht mit einem einzelnen Ausgabekanal (eine dimmbare Hue-Lampe wie die LWV001) nimmt ebenfalls einen Helligkeitswert entgegen. Ein vDC-Licht mit mehreren Kanälen (Hue-Farb- und Farbtemperaturlampen) wird in allen seinen Kanälen gelesen, einschließlich der Helligkeit, und wird über seine Szenen geschaltet und gedimmt. Von einem Rollladen mit Innen- und Außenkanälen (GR-KL300) lassen sich nur Position und Winkel des Außenkanals setzen. Ein Joker (Black) mit einem Ausgang wird ebenfalls gelesen und folgt seinen Szenen, sein Wert bleibt jedoch der reine, schreibgeschützte Ausgabewert ohne benannte Bedeutung.
- vDC-Geräte (Hue-Lampen, Sonos-Player) lesen ihre Ausgabekanäle über die benannte Leseoperation `device/getOutputChannelValue2` - geprüft gegen ein dSS20 1.19.13. Die Audiolautstärke und der Einschaltzustand von Sonos-Playern sowie die Farbwerte von vDC-Lichtern werden mit und ohne Smart Home API übertragen. Lehnt ein dSS den Aufruf für ein Gerät ab, wird dies pro Gerät gemerkt. Abgesehen von ihren Ausgabekanälen gibt es keine vDC-spezifische Behandlung, daher sind Logs und Berichte zu anderer vDC-Hardware weiterhin willkommen.
- Die Raumtemperaturregelung ist für die Räume implementiert, die das DSS tatsächlich regelt: Der Reglermodus und der Reglerzustand werden gelesen, der Betriebsmodus folgt den Szenen der Gruppe 48 und lässt sich setzen, und der Sollwert jedes Betriebsmodus wird gelesen und ist schreibbar. Räume ohne aktiven Regler erhalten bewusst keine solchen Objekte.
- Die Lüftung wird durch die Gruppenszenen, den Wohnungs-Lüftungsstatus und die beiden booleschen Ausgabekanäle (Schwingmodus, automatische Intensität) abgedeckt. Lüftungsgeräte haben darüber hinaus keine eigene Funktionalität, da keine entsprechende Hardware zum Testen zur Verfügung stand. Logs und Berichte sind willkommen.
- Wenn der Konfigurationsdialog nur als schmaler Streifen von etwa 150 px unter dem Titel erscheint, aktualisieren Sie Admin: Admin 8.0.11 zeigte Adapterdialoge so an, Admin 8.0.15 zeigt sie wieder normal an.

## Wie man Probleme und Funktionswünsche meldet

Bitte verwenden Sie dafür die [GitHub-Issues](https://github.com/ioBroker/ioBroker.digitalstrom/issues).

Am besten stellen Sie den Adapter auf den Debug-Log-Modus ein (Instanzen -> Expertenmodus -> Spalte Log-Level). Holen Sie dann bitte die Logdatei von der Festplatte (Unterverzeichnis "log" im ioBroker-Installationsverzeichnis, nicht aus Admin, da Admin die Zeilen abschneidet). Bitte fügen Sie einen Verweis auf das relevante GitHub-Issue hinzu und beschreiben Sie außerdem, was zu welchem Zeitpunkt im Log zu sehen sein sollte.

## Danksagungen und Lizenz

Dieser Adapter wurde ursprünglich von **Apollon77 <<iobroker@fischer-ka.de>>** geschrieben und unter der MIT-Lizenz auf [ioBroker/ioBroker.digitalstrom](https://github.com/ioBroker/ioBroker.digitalstrom) veröffentlicht. Die gesamte Anerkennung für die ursprüngliche Arbeit gebührt dieser Person.

Die Überarbeitung ab Version 2.4.0 wurde von André Schmitz (2026) durchgeführt. Sie wird unter derselben MIT-Lizenz veröffentlicht; der ursprüngliche Copyright-Hinweis bleibt unverändert in [LICENSE](https://github.com/ioBroker/ioBroker.digitalstrom/blob/master/LICENSE) erhalten.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 3.0.0 (2026-11-27)

* The maintained fork (https://github.com/mrandreschmitz/ioBroker.digitalstrom) was brought back
  into this repository. Repository URLs point here again, the Sentry plugin is configured again,
  and the release workflow publishes to npm again
* (GermanBluefox) Updating from 2.3.0 keeps the App-Token: 2.3.0 stored it in plain text, it is now
  taken over and stored encrypted automatically instead of having to be entered again
* (GermanBluefox) Removed the development scripts under `scripts/` that were only used to explore the
  Smart Home API (they were not part of the package)
* (GermanBluefox) The adapter was refactored to TypeScript: the sources are in `src/` and are compiled to
  `build/`, `tasks.ts` builds the backend and the admin interface, the tests use `node:assert` instead of
  chai, and the workflow uses the ioBroker testing actions with npm trusted publishing
* (GermanBluefox) Installing the adapter directly from GitHub is no longer possible (`common.nogit`), because the
  package has to be built first. Install it from npm as usual
* (GermanBluefox) When the dSS answers a structure request without an error text, the log now shows its answer
  instead of "[object Object]"

### 2.4.27 (2026-10-09)

* **Names the dSS still stores with HTML codes are shown with the real characters.** 2.4.26 corrected such a name
  only when the dSS reported it without the codes today. A dSS keeps a name the way old firmware stored it until it
  is set again, so `getCircuits` can still answer `Büro &amp; Duschbad` - on a real installation three circuit
  folders kept that name after the update, and no correction was logged. Every name from the dSS is now decoded
  before its object is created, so the one-time correction of 2.4.26 takes effect at the first start and the log
  says so. A name you changed yourself is not touched, and no ID changes
* **`INVALID scenecall` is gone.** A scene call that finds no scene state is logged with zone, group and scene. Two
  kinds are expected and go to debug: the climate control calls the scenes of group 48 in every room at its switch
  times, also in rooms without heating, and a command such as Stop on group level only exists as a device scene
  state. Any other one is named once per run at info, then at debug
* **Energy meter values are rounded to whole watt hours.** `EnergyMeterValue` carried values such as
  `4009.7331175000004` kWh, now it is `4009.733`. The total is rounded, not the step, so nothing adds up
* **Unchanged meter readings are not written again.** `PowerConsumption` and `EnergyMeterValue` are polled every 100 s
  and were written every time, although two thirds of the power readings and a third of the meter readings repeated
  the value before. They are now written when the value changes, so the timestamp of these states only moves with a
  change; `info.apiActivity` shows that the meters are still read
* **A value another adapter or a script writes into a polled state is corrected again.** The adapter remembers what
  is in each state so that a poll can skip an unchanged value but still correct a foreign one. The acknowledged echo
  of a foreign write was stored under the ID with the namespace, the polls compared the ID without it, so such a
  value was never noticed. This affected the reconciliation of the device outputs as well
* **The debug log is about half as long.** A command (`ack = false`) is still logged at debug; the confirmations, mostly
  the adapter's own writes and `info.apiActivity` every 30 s, are logged at silly
* **An unknown addon state is named once at info.** States of dSS addons that have no object, such as
  `operationmode.3.NotUsed` of the climate control, were only visible in a debug log. They are now reported once per
  run like any other unknown state. The internal helper states `<dsuid>_open-tilded` and `queue-active` stay at debug

### 2.4.26 (2026-09-26)

* **Rooms no longer report heating as active while the dSS does not know.** As long as it has no information,
  the dSS answers the room state `heating` with "unknown". The adapter counted this word as true, so every room
  showed heating active, and every start logged one warning per room. Such a state now stays empty (null) until the
  dSS reports active or inactive, and the warnings are gone. This applies to every state the adapter shows as
  true/false. States that keep the wording of the dSS, such as the device states (`states.0`, ...) and the user
  states, show the word "unknown" as before. A null that a script writes into a state is no longer sent to the dSS
  as "inactive"
* **States the adapter cannot write are marked read-only.** This covers the colour and brightness channels of
  multi-channel vDC lights (Hue), the volume and power state of Sonos players, the indoor channels of GR-KL300
  blinds, the output value of a joker, all device sensors, the outdoor sensors and `buttonClickType`. These states
  carried no write flag at all, so the admin offered to edit them although a change had no effect. The states that
  can be written (scenes, lights, blinds, single-channel outputs, room sensors, user states, the set points under
  `temperatureControl.setpoints`) are unchanged. A device sensor such as "Room Temperature Set Point" only reports
  the value of the device and is read-only as well; a vis widget or script that still writes it now causes the
  js-controller warning `Read-only state ... has been written without ack-flag`. The room temperature is set
  through `temperatureControl.setpoints.*` or `OperationMode`. The flag is corrected automatically on the first
  start
* **Names stored with HTML codes are corrected once.** Older dSS firmware kept the names of circuits, rooms and
  devices with HTML codes, for example `Schlafen &amp; Bad` instead of `Schlafen & Bad`, and the objects created
  back then kept that name, because the adapter leaves object names alone so that your own renames survive. Such
  a name is now replaced once by the name the dSS reports today, and the log says so. A name you changed yourself
  is not touched
* **The startup report no longer asks for an issue about the second input of a 2-way button.** When the push
  buttons of a shade terminal block such as the GR-KL300 are wired as a 2-way switch, the dSS couples the second
  input to the first and lists the pair as one device, while it keeps a state for the second input. The adapter
  found no device for that state and asked for a GitHub issue. It now names such a state on debug together with
  the device it belongs to, and the info line only lists states that really cannot be assigned
* **A restart the adapter asks for is no longer logged as a warning.** Instead of
  `Terminated (-100): Without reason`, ioBroker now logs `Terminated (START_IMMEDIATELY_AFTER_STOP): restarting
  because ...` with the reason at info level. The instance shuts down cleanly before it restarts. In compact
  mode that keeps the old instance from running on next to the new one, and the restart follows after 1 s
  instead of 30 s. In compact mode the adapter writes the reason in an info line of its own, and the line of
  ioBroker says `Without reason`: js-controller would log a reason handed over there as a warning of the host
* **An unreachable dSS no longer fills the log.** While the dSS could not be reached at startup, the adapter ended
  its process every 5 minutes and started again: one night on a real installation produced 102 restarts, 204 error
  lines and 101 warnings. It now keeps running and asks again every 5 minutes. There is one error that says what to
  check, and one info line with the duration when the dSS answers again. A different error in between, for example
  a refused login, is reported once more. A dSS that refuses the App-Token is reported as a refused login, not as
  unreachable
* **A state of the dSS the adapter does not know yet is named once.** `Unhandled State Change` for a state without
  an object was logged at info level every time it changed: a room crossing its passive cooling threshold wrote
  the same line four times in five hours. It is now logged once per run at info level, and every further change
  of it at debug level. The line says that a state added in the dSS after the adapter started gets its object at
  the next start, and asks to report the name only if it is still reported after a restart
* **Rooms under passive cooling have a read-only state for it.** The climate control of the dSS keeps a state for
  each room it cools passively: active while the room temperature is above the passive cooling threshold set for
  that room, inactive once it drops below. The dSS keeps such states of its apps apart from the other states, so
  the adapter never read it and only logged each change as `Unhandled State Change`. It is now read at startup
  and becomes `apartment.<floor>.<room>.states.passiveCooling` (true/false), with a value right after the start
  and every change the dSS reports. A dSS that does not offer these states starts as before. When reading them
  fails at a start, the states of the last start stay, with their last value, until the dSS reports a change

### 2.4.25 (2026-09-17)

* **An outdoor sensor no longer disappears when the dSS reports no value for it.** The dSS leaves a value out of
  its answer once it has gone stale - an outdoor brightness sensor stops sending in the dark - and the state was
  then not created at all. A sensor that ioBroker already knows keeps its object and its last value now
* **The apartment state `heating_water_system` keeps the wording of the dSS.** A real installation answers
  "hot water", and as a boolean every word but "inactive" collapsed to true, so the operating mode was lost. An
  apartment state without an active/inactive pair is no longer written to the dSS either

### 2.4.24 (2026-09-17)

* **Commands that follow each other quickly keep their order.** A waiting command was merged into an identical
  older one even when another command had been queued in between: on, off, on ended off, and a brightness value
  set while the light was being switched off could be lost. The merged command now moves to the end of the
  queue, so the last wish wins while identical commands still go to the dSS only once
* **A value that keeps changing no longer postpones everything.** Every new value restarted the 500 ms wait, so
  nothing was sent at all while a slider was moving - and a command for another device of the same circuit
  waited just as long. The wait is bounded now: the queue keeps sending while the changes continue, with the
  same minimum distance between two requests
* **The notification channel comes back after a failed login.** When the session login failed while the Smart
  Home websocket was reconnecting, no further attempt followed until the adapter was restarted. The login is
  part of the retry now, and a stop during the login no longer opens a connection afterwards

### 2.4.23 (2026-09-17)

* **The object warning limit can be seen and changed on the settings tab.** Instances that were created before
  this adapter suggested 10000 often still have 5000, and ioBroker then warns at every start. The card shows
  the limit that is really set, the adapter default and the state, explains what the limit does and what it
  does not do, and saves a new value with the normal Save button - without restarting the instance. The new
  limit applies from the next start
* **Closing the dialog with unsaved changes asks only once.** Before, the dialog and Admin both asked
  "discard?" one after the other

### 2.4.22 (2026-09-01)

* **The adapter listens while it is still building.** For 149.7 seconds after the start
  nothing reached ioBroker - every button press, every window contact and every sensor
  reading between "starting" and the active subscription was gone for good. Almost none of
  that was waiting for the dSS: the classic structure read was answered 2.6 seconds after
  the start, the remaining 147 s are parsing it and creating 5231 objects. The subscription
  moves to the front now, and the level values that arrive while the objects are built are
  applied afterwards - on top of the initial snapshot and never before it, because the
  snapshot is the older picture. Button presses and scene calls are deliberately NOT caught
  up: acting on a press two minutes late is worse than losing it, and the scenes are
  re-read at the end of the start anyway. The five zone reads of the build-up also stopped
  sitting on a 10 s grid, which alone was 50.6 s of waiting on an empty queue
* **A poll no longer re-asserts a value that has not moved.** 7661 of 11015 state writes in
  a three hour log carried the value that was already there - 69.6 %, and 197 of the 316
  state ids held exactly ONE value for the whole run. The five minute reconcile rewrote
  ~151 output values every time and changed one of them in three hours; the zone
  temperature states were rewritten after every sync, 875 of 885 identical. Only the
  polling and reconciling paths compare now: an event keeps being published even when the
  number repeats, because "the dSS reported this now" is a message of its own, and so does
  the confirmation of a command, which has to reach its acknowledgement. What is in a state
  is tracked from both directions, so a value another adapter wrote is still corrected
* **A Stop lets go again.** `scenes.Stop` went true on the first press and stayed true: the
  dSS sends the callScene and never the undoScene that would release it - six of them in
  three hours, not one counterpart - so a rule on it fired once and never again. Stop,
  Increment, Decrement, Area Stepping Continue and Impulse are released after half a
  second, and a repeat re-arms that instead of adding a second edge, because a wall switch
  repeats its Stop (measured three times within 481 ms while the blind never moved). A
  blind driven to Maximum keeps its latch - it really IS at Maximum - and the scenes of the
  temperature control group, where the same numbers mean lasting modes, are untouched.
  `scenes.sceneId` still answers which scene was called last
* **A pressed button lets go again.** `<device>.<n>.button` had exactly the problem the
  momentary scenes had, on the state right next to them: the dSS reports a press and never
  takes it back, so the state stayed true from the first press to the end of the run and a
  rule on it fired once. It is released after half a second now, from both paths that set
  it - the button event and the scene call a wall switch produces. `buttonClickType` and
  `buttonHoldCount` keep their values; they describe the press, not the moment
* **Five apartment states finally carry a value.** `daylight`, `daynight`,
  `daynight_indoors`, `twilight` and `holiday` were created empty and stayed empty, because
  the adapter read only the word a state describes itself with. The dSS sends these five
  with a raw value and no word at all - measured: `{"name":"daylight","value":true,
  "script_id":"solar_computer"}` - so there was nothing to read. Both forms are taken now,
  and the conversion handles a boolean as well as "off"
* **A vDC read counts as a read, and may be repeated.** The status tab showed the chip
  "classic" next to 0 output reads while 136 of them were running for four Sonos players:
  the named channel read is called `getOutputChannelValue2` and matched no counter. The
  same read was also missing from the retryable requests, although for a Sonos player it is
  the ONLY path to volume and power state
* **Six devices stop being called "(undefined)".** `outputMode 64` is a heating valve
  terminal and was not in the map. An unknown mode no longer reaches the object name at
  all; it is logged instead. Existing installations keep the name they have
* **Four apartment states say what the dSS really sends.** They declared "true"/"false"
  while the dSS answers "active"/"inactive". The values were right anyway through the
  fallback, but a write would have sent the wrong word - and the only line that said so sat
  on debug and fired five times unseen. It warns once per state now
* **The startup report stops asking for issues about our own decisions.** Of the 45 states
  it listed as unassignable, 42 belonged to zones and groups this adapter had itself
  decided not to build objects for. They are subtracted now, so what is left are the names
  that really belong to nobody
* **The cluster locks get the words the dSS answers with.** `user_lock` and
  `operation_lock` were created without a value mapping, so their write handler could only
  ever warn - the path behind it had never run
* **The hourly probe of a learned channel stops costing four answers.** A channel the
  status never answers is probed once an hour so the learning cannot latch forever, and
  that probe spent the full follow-up budget: twelve of the eighty-four status requests of
  a three hour run, healing nothing. It rides along with one status request now
* **Three numbers meant something else than they looked like.** `info.apiActivity`
  announced a ten minute window and measured between nine and ten, 4.9 % low and always in
  the same direction. The shutdown printed a long-poll deadline where it read like a
  duration, suggesting 15 s for an unload that took 116 ms. And "Plan next queue entry"
  named the entry that had just finished while the priority in the same line belonged to
  the one being planned

* **A blind no longer gets the guessed scene value written first.** The preset was the stand-in
  for a position nobody could know while the blind travelled - with the Smart Home API the real
  one arrives about two seconds later and follows the movement, so the guess only added a jump.
  It also carries the value of the GROUP scene, which is not always where the individual device
  travels: measured on a real installation, a blind was written 50 while it went to 60, and that
  wrong value stood for 21 seconds. Without the Smart Home API the preset stays exactly as it was
* **A user state is only written to the dSS when its value really changes.** Scripts that
  re-assert their states every few minutes had every single write forwarded, even when the dSS
  already held that value - measured: 31 pointless requests in 40 minutes, by then the largest
  remaining load on the classic interface. The value the dSS reports is tracked from both
  directions, so a state someone changed in the dSS is never mistaken for unchanged
* **A travelling output no longer reports its target before it arrives.** The interpolation used
  to clamp at the target, so once the announced end had passed while the dSS still said "moving",
  the state claimed the blind was there - seen on a real travel 2.1 seconds early. Nothing is
  written in that moment now; the real value follows within about two seconds, because the channel
  keeps its fast schedule for a short grace period after the announced end (a device stuck on
  "moving" still runs into the normal follow-up handling)

* **A joker with an output follows its scenes.** A switched socket has an output value, but no
  read path of its own: it only ever arrived with the next reconciliation - measured on a real
  installation, the value of a socket switched on at 10:20:04 appeared at 10:21:02, 57 seconds
  later. It is now read at startup and right after a scene call, through the same bundled status
  request every other device type uses, so a whole room still costs ONE read. Without the Smart
  Home API nothing changes: a joker output has no other way to be read, and the reconciliation
  stays responsible

### 2.4.21 (2026-08-31)

* **vDC devices (Hue, Sonos and friends) read their outputs at all for the first time.** They have
  no typed device path of their own, so the generic branch left them without any read: one channel
  got an offset read the dSS cannot answer for them ("Could not find item. deviceOutputIndex:255"),
  several channels got nothing but a debug line. Their values existed only where the Smart Home API
  status happened to carry them. Now the named read `device/getOutputChannelValue2` serves them -
  verified live against a dSS20 1.19.13: the audio volume and power state of Sonos players get
  values for the first time ever, and the colour values of vDC lights work without the Smart Home
  API too. One answer carries every channel of a device and concurrent requests coalesce into one.
  A scene call refreshes the values right away as well: through the bundled status request, or -
  without the Smart Home API - through one named read for the device the scene addressed directly.
  Native terminals keep their offset read (filtered by the structure flag), and a dSS that rejects
  the named call is remembered per device
* **Metering sensors the dSS marks invalid are read once at startup** (low priority, one bus read
  per sensor): active power, output current and apparent power of measuring terminals. A device
  with constant consumption - a printer in standby - may not send a sensor event for months, so
  these states stayed empty since their objects were created. Energy meter and high range current
  natives have unverified resolutions and deliberately stay with the events
* **The Smart Home API key is optional now.** The new API also accepts the login of the classic
  interface as a cookie - measured against a dSS20 1.19.13 for every endpoint this adapter reads
  AND for the notification websocket. Without a key the adapter simply uses the login it has
  anyway, so the Smart Home path needs no second credential. And a key the dSS rejects (revoked,
  or replaced by a newer one of the same name) no longer takes the path down: the adapter says so
  once, switches to the login and keeps going. A configured key stays the primary path - it is
  permanent and needs no renewal
* **A blind now follows its travel live instead of jumping at the end.** The status leaves the
  value out while an output moves - but it carries the whole journey: where the travel started,
  where it goes, and the window it takes. Every movement brings its own window from the dSS, so
  a slow awning and a fast roller shutter are equally right and nothing is assumed. The position
  is computed from it and written during the travel, the channel stays open for the real final
  value, the next read is due right after the travel ends instead of on the fixed 15 s grid, and
  a running travel no longer burns the follow-up budget (measured live on a dSS20 1.19.13: a full
  travel from 100 to 0 in 24.8 s)
* **The CIE x/y colour coordinates arrive correctly scaled.** The channel scale delivers them as
  0..1 while the states hold 0..10000 - since 2.4.18 rounding collapsed every coordinate to 0
  or 1 on the Smart Home API path; the new named read applies the same corrected factor

### 2.4.20 (2026-08-31)

* **The power level alias scales correctly.** The live smoke test of 2.4.19 refuted the assumed
  0..100 scale of the `level` field: a switched socket powering a device reported `level: 1` and the
  `powerLevel` state showed "1 %". The field is 0..1 (matching the structure, which normalizes the
  switch threshold to 0..1 as well) and is now scaled and clamped to the 0..100 state

### 2.4.19 (2026-08-31)

* **`info.outputApi` no longer ping-pongs between the two APIs.** On hybrid installations single
  channels the status structurally never delivers (measured live: the outputs of audio devices are
  missing from the status entirely) made the state flip to "classic" about a minute after every
  reconciliation and back with the next one - roughly every five minutes, around the clock. Classic
  reads the sync hands over for such single channels no longer report; "classic" now shows while
  the status request itself fails, while the Smart Home path pauses in its backoff, with the option
  off - or once at adapter start when a generic single-channel device (neither light, shade nor
  joker hardware) delivers its initial value via the deliberately classic read
* **Channels the status never answers are learned** after two exhausted follow-up budgets and go to
  the classic read immediately - their values arrive ~60 s earlier and the pointless follow-up
  status requests (four per trigger, ~59 KB each) stop. A later status answer that carries such a
  channel again heals the learning automatically
* **Two id mismatches of the status are resolved by aliases**, so the affected channels are served
  by the Smart Home API after all: a switched socket (SW-KL200) reports its declared `powerLevel`
  as the `level` field of a `powerState` output, and blinds (GR-KL300) report the single class-64
  shade bank only under the `...Outside` ids although they declare the `...Indoor` channels as
  well - the classic read would have delivered the identical value to both. The `powerLevel` state
  of such sockets gets a value for the first time ever
* The helper states of the dSS window-states addon (`<dsuid>_open-tilded`) log at debug instead of
  info level - the window state itself arrives via the binary input and the device state anyway
* **The status tab shows live what each interface actually did** in the last 10 minutes
  (`info.apiActivity`, published every 30 s): received events and sent commands of the classic API,
  meter and status reads of the Smart Home API and its notifications - the proof that a path really
  works, not just that it is configured

### 2.4.18 (2026-08-31)

* **Device output values can be read through the Smart Home API.** With the option enabled, the
  initial reads at startup and the re-reads after every scene call are served by ONE apartment
  status request (~59 KB, ~100 ms for every device at once) instead of one throttled classic read
  per output channel - the part of the startup that could take minutes on large installations.
  The status delivers each output already in the scale of the ioBroker states, verified offline
  against a real object export: every comparable value matches, and 132 channel states the classic
  path never managed to fill (hue, colortemp, x, y of the lights) finally get their values
* The rules learned from live measurements are built in: an output that is currently **moving
  carries no value** in the status and keeps its last state (asked again after 15 s, at most four
  times, then the classic read has the last word); an answer that was already on its way never
  satisfies a trigger that arrived after it left; boolean channels stay on the classic read; a
  failed status request falls back to the classic reads at once and pauses the Smart Home path for
  five minutes. With the option off, the values behave exactly as before - the only difference is
  that requests which never worked are no longer sent (a light's colortemp read always went out
  broken and only ever produced a warning)
* **The new-API client cannot hang any more.** A connection dying in the middle of a response body
  used to leave the request pending forever - no error, no retry. The classic client always had
  this handler, the new one was missing it. A wrong password during key creation now surfaces the
  actual answer of the dSS instead of a generic sentence
* **The API key dialog uses the app token from the form.** Creating the app token and the API key
  in one visit used to fail with "Please create or enter the App-Token first", because the instance
  only knew the SAVED token. A stored API key that does not look like one (typically: js-controller
  could not decrypt it after a backup restore) is called out at startup instead of an anonymous
  HTTP 401, and a dSS without /api/v1 (HTTP 404) backs off to the maximum right away and says so
  once instead of warning every hour
* Groundwork hardening of the notification websocket (still unused): dead connections are detected
  by pinging after 30 s of silence and reconnecting after 90 s, fragmented messages are capped in
  total size, and the debounce defaults follow the measured reality (5 s coalescing, 15 s maximum)
* **The notification websocket is now used - as a deliberately throttled safety net.** Every meter
  tick fires a payload-free notification (measured: 17 in 75 seconds), while buttons and scenes are
  already reported precisely by the classic events. A notification therefore triggers a
  reconciliation of all output values at most every five minutes: it catches what happens past
  ioBroker - a third-party app writing an output directly - without adding steady load. The channel
  reconnects on its own, and a dSS without it changes nothing
* **Each status answer also refreshes the room temperature control of every zone** - setpoint and
  control value, verified degree- and percent-identical against a real installation; the operation
  modes stay with the classic path. And the scene names given in digitalSTROM are loaded once from
  the new API to fill the gaps the classic naming leaves
* **The settings explain the hybrid approach and show it working.** The connection tab walks
  through three numbered steps - server address (entered once, it serves both interfaces), the app
  token as the base access in its natural order (credentials first, the created token lands below),
  and the Smart Home API key as the accelerator - side by side on a PC screen. A new status tab
  shows the division of labour live: which interface currently delivers events, meter values and
  output values, backed by the new state `info.outputApi`, the counterpart of `info.meteringApi`

### 2.4.15 (2026-08-30)

* **The dialog scrolls by itself now.** It used `minHeight: 100%` and relied on the surrounding frame
  to provide the scrolling. Where that frame does not scroll, everything below the first screen height
  was unreachable and the lowest button stayed under the save bar - which is why more bottom spacing in
  2.4.12 and 2.4.14 did not help. With `height: 100vh` and its own `overflow-y` the content is reachable
  in either case; verified against a deliberately non scrolling frame, 71 px clear below the last button

### 2.4.14 (2026-08-30)

* **The meter values can optionally be read through the new Smart Home API.** One request for all
  circuits instead of two per circuit - measured on a dSS 1.19.13 with six circuits: 12 requests in
  734 ms become one in 114 ms, which takes the steady load of this adapter from about 8.7 to about
  2.1 requests per minute
* The switch is **off by default** and every failure falls back to the classic API, so nothing changes
  until it is turned on. The API key is created from the EXISTING app token, no password is needed
  again
* Values and states stay identical. Both APIs were compared against each other beforehand: five of six
  circuits matched to the watt second, the sixth differed by exactly the time between the two reads.
  The unit is watt seconds, so the conversion `value / 3600 / 1000` is unchanged - note that the API
  declares `Wh`, which is demonstrably wrong and would have been off by a factor of 3600

### 2.4.13 (2026-08-30)

* **One long-poll instead of nine.** `subscribeEvents()` gave every event name its own
  subscription id, so nine `event/get` long-polls were open at the same time, each of them
  re-established every 40 seconds. The DSS allows many event names on ONE subscription id -
  that is what openHAB and the Home Assistant integrations do - and answers all of them
  through a single `event/get`. All events now share the id from the configuration (42 by
  default), which removes the biggest steady load the adapter put on the DSS. Nothing about
  the events themselves changes
* Two details follow from that: a re-subscribe after a failed poll registers **every** name of
  the channel again, because the DSS loses the whole subscription id and not just the one name
  whose poll failed; and the polling only starts after the last subscription, so no event can
  be missed while a subscription is still on its way. Unsubscribing at the end is one request
  instead of nine
* The lowest button of a tab needed more room below the save bar of the admin than 2.4.12 gave
  it. The design preview (`npm run dev:admin`, `preview.html`) now shows a stand-in of that bar
  so the spacing can be checked without the admin
* New: `scripts/probe-smarthome-api.js` reads a DSS through the new Smart Home API
  (`/api/v1` plus the notification websocket) and writes every answer to a directory. It is the
  groundwork for the decision whether the adapter can be moved to that API

### 2.4.12 (2026-08-30)

* **The app token was decrypted twice.** It was named in the `encryptedFields` option of
  `GenericApp` and, at the same time, in `encryptedNative` of io-package.json - and
  `onPrepareLoad` decrypts its own list plus the fields of `encryptedNative`. Decrypting twice
  returns the ciphertext, so the dialog would have shown an unusable value and saving from
  there would have stored a token the adapter cannot use. `encryptedNative` alone is
  authoritative now, and a test makes sure the field is not declared in both places again
* The lowest button of a tab sat directly underneath the save bar of the admin, which is fixed
  to the bottom edge. The content keeps room below it now

### 2.4.11 (2026-08-30)

* **Fixed a configuration dialog that could not connect.** The React dialog introduced in
  2.4.10 only reported `Socket connection could not be initialized: Error: Socket library could
  not be loaded!` and stayed empty. `@iobroker/socket-client` does not bring socket.io along,
  it expects the page to have loaded it as a global - admin serves it at
  `/lib/js/socket.io.js`. The page loads it now and offers `registerSocketOnLoad`, so the
  client is told when the library is there instead of polling for it. A test checks both,
  because the dialog is unusable without them and nothing else notices

### 2.4.10 (2026-08-30)

* **The configuration dialog is a React application of its own now.** jsonConfig describes a
  form, it does not design one - headers were rendered as full width bars in the primary colour
  of the admin theme, and the colours set for them only ever reached the text. The dialog is
  written directly instead: a light surface independent of the admin theme, raised cards per
  topic, a header with the adapter icon and tabs with icons. The app token can be revealed and
  says whether it is stored. Sources live in `src-admin`, the build lands in `admin` and is
  committed, because the adapter is installed straight from this repository. All eleven
  languages were taken over from the former `admin/jsonConfig.json`, nothing was translated
  anew. `npm run build:admin` builds it, `npm run dev:admin` serves `preview.html` for looking
  at the layout, and the workflow rebuilds the bundle and fails if it differs from the
  committed one
* This also removes a whole class of error: the credentials for creating an app token used to
  travel through a JavaScript template literal in `jsonData`, where a quote in a password could
  break the message. They are now passed as a plain object. The 43 tests that guarded the
  jsonConfig and that escaping were dropped, 6 new ones check the built interface, the
  agreement of the eleven translation files and that every text the dialog asks for exists
* **Binary inputs name their values.** The state kept the bare number of the DSS, so a window
  handle read 1, 2 or 3 without anything saying what that meant. Observed on an EnOcean window
  handle (F6-10-00), each position checked against the readable device state of the same
  handle: closed 1, open 2, tilted 3. Every other binary input keeps two values, 1 inactive and
  2 active. The type stays `number`, so existing history data remains comparable
* Dependency updates: `@apollon/iobroker-tools` 0.3.0, `actions/checkout` 7,
  `actions/setup-node` 7, `@types/node` 26, `@types/sinon` 22, `@types/proxyquire` 1.3.31,
  `@alcalzone/release-script-plugin-license` 5.2.2. chai 6, sinon-chai 4, chai-as-promised 8
  and TypeScript 7 were deliberately not taken: the chai family is ESM only, which the type
  check of a CommonJS project rejects, and `@typescript-eslint` pins TypeScript below 6.1

### 2.4.9 (2026-08-30)

* **Fixed an invalid admin configuration.** The two dividers of the layout introduced in 2.4.5
  carried a colour of the digitalSTROM palette, but the schema only allows `primary` and
  `secondary` for that property. admin therefore rejected the whole config with
  `digitalstrom has an invalid jsonConfig` and fell back to a generic dialog. The colour now
  lives in `style`/`darkStyle`, where a free colour is allowed. Two new tests check the enum
  constrained properties of the schema, so this class of error cannot come back unnoticed
* The release workflow of this fork no longer tries to publish to npm - the package name
  belongs to the upstream project. A pushed tag `v<version>` now only creates the GitHub
  release, and its text comes from the message of the annotated tag

### 2.4.8 (2026-08-30)

* Removed the App-Token migration note from the admin dialog and from the readme. No public
  release ever shipped the misplaced `encryptedNative` declaration, so a permanent hint about
  a migration nobody has to do would only confuse. The adapter still detects a token it cannot
  read back and says so in the log, now without referring to a version history

### 2.4.7 (2026-08-30)

* **The default data polling interval is 100s instead of 60s.** Measured against a productive
  installation with 6 metering circuits: a cycle reads two values per circuit
  (`getConsumption` + `getEnergyMeterValue`) and the timer for the next cycle only starts once
  both are answered, so a cycle takes roughly 20s longer than the configured interval. With 60s
  that resulted in a measured 1.53 requests per minute and circuit - one and a half times what
  the digitalSTROM rules 8/9 allow. 100s gives a cycle of about 120s and therefore exactly 1.0.
  The claim in 2.4.4 that 60s complies with those rules counted only one read per cycle and was
  wrong. The minimum stays at 60s: lower values remain possible, they are now just honestly
  documented as exceeding the guideline instead of being called compliant

### 2.4.6 (2026-08-30)

Built from the object export and the debug log of a productive installation.

* **Room temperature control.** Every room the DSS really regulates gets a channel
  `temperatureControl` with `ControlMode` (which kind of controller), `ControlState` (who
  owns the set point) and `OperationMode` - a readable, writable mirror of the group 48
  scenes that follows every scene call. Rooms with `ControlMode: 0` deliberately stay
  without those objects, so it is visible at a glance which rooms are regulated at all
* **Set points per operation mode.** They are read with `zone/getTemperatureControlValues`
  and written with `zone/setTemperatureControlValues`. The field names are taken from the
  answer instead of being hard coded, and the states are only created when the DSS really
  answered - a firmware without that endpoint gets no set point objects rather than dead ones
* `NominalValue` stays writable but only takes effect when the zone is under external
  control (`ControlState` = external). With the internal controller the DSS overwrites the
  pushed value - use `OperationMode` or the set points instead
* **Cluster states.** `cluster.<id>.user_lock` and `cluster.<id>.operation_lock` had no
  object at all, although the group folder of the cluster exists. They are created below
  `apartment.groups.<id>.states` now
* **Group states with a dot in their name.** `status.malfunction` and `status.service` of
  the ventilation groups were dropped by a pattern that only matched a single segment. They
  are created as nested states now, including the channel in between
* The check for rooms that belong to no floor evaluated `isValid` as a plain truthiness
  check. A real DSS does not send that flag for a zone at all, which silenced the check
  completely. It now only skips a zone that the DSS explicitly marks as invalid or as not
  present (`isPresent: false`, e.g. the dS zone 65534 for unassigned devices)

### 2.4.5 (2026-08-30)

* Redesigned the admin configuration. The options are split into the tabs **Connection**,
  **Settings** and **Notes** instead of one long page, with section headers, info boxes and
  switch cards in the digitalSTROM colours (`#00662E` / `#7FC241`, taken from the logo)
* The new **Notes** tab explains the certificate check
* No option was renamed and none was dropped - existing instance settings are taken over
  unchanged. A test now asserts that every option of `native` still has a control

### 2.4.4 (2026-08-14)

Found by a systematic multi-agent review of the whole adapter. All of these defects already
existed in 2.4.2 and earlier - they fail silently, which is why they never showed up as an error.

* **A scene called for a whole room never reached the device handlers.** `zoneDevices` is only
  keyed by the real device groups (1, 2, 8 ...), never by the broadcast group 0, so the fan-out
  found nothing - and the forwarding loop that runs afterwards is marked as "forwarded", which
  disabled it as well. Effect: after every "room off" the states `brightness`,
  `shadePositionOutside` and `shadeOpeningAngle*` kept their old value until the next group
  scene hit the same device or the adapter restarted, without a single log line. The adapter
  triggers this case itself: its own room scene states send `zone/callScene` without a groupID
* **The App-Token is now really stored encrypted.** `encryptedNative` and `protectedNative` were
  declared inside `common` instead of at the root of io-package.json, where `ioBroker.AdapterObject`
  expects them. Neither took effect, so the token was kept in plain text in the object database,
  was readable by every other adapter and was contained in every backup in the clear.
  **Migration:** a token that was saved by an older version cannot be decrypted and is read back
  as garbage. Open the adapter configuration once, enter the App-Token again (or create a new one
  with your DSS login) and save. The adapter now detects this case and says exactly that instead
  of only reporting a failed login
* **Every press of the first button was dropped on some devices.** The state of button 0 was only
  created for `buttonActiveGroup` 1..8, while the click type and hold count states of the same
  button were always created - and the event handler aborts when the plain button state is
  missing. On a keypad whose button is unassigned, on broadcast, or in a group above 8, buttons
  2..n worked while button 1 only produced `INVALID Button click`
* Button click type and hold count were written with the raw DSS string into a state declared as
  a number, so js-controller warned on every press and the `states` mapping did not resolve
* `EXTRANOUS ZONE found <id>` was logged for every regular room at every adapter start: the check
  ran synchronously while the rooms are processed through `setImmediate`, so its bookkeeping was
  still empty
* **"Request device output values actively" = false suppressed the scene preset values as well.**
  The option is documented to control only the reads; the preset values belong to "Use scene
  preset values". The gate sat in front of the device handler instead of in front of the read
* The output channel `shadePositionIndoor` was named "Shade Position **Outside** (curtains)".
  Existing objects keep their old name - ioBroker preserves the name on update

### 2.4.3 (2026-08-12)

**Runtime fixes**
* Event recovery could hang forever: a successful `event/subscribe` reset the error counter, so a DSS that accepted the subscription but answered every `event/get` with HTTP 500 never reached the error limit. The adapter stayed green and re-subscribed every two seconds without ever processing an event again. The counter is now only cleared by a really successful `event/get`, the backoff grows and the defined `eventError` / restart path is reached reliably
* The stop is a real barrier now: asynchronous startup callbacks that finish during or after the unload no longer create timers, requests, state subscriptions or `connected = true`, `DSS.requestAsync()`/`httpRequest()` reject every request after `stop()`, and a still running App-Token dialog is tracked and closed by the unload (no late `sendTo` and no late log lines from that flow)
* **Request Device Output values actively = false** disabled the whole blind control: detection of position/angle, the write handlers and the initial read were in one block, so with the option switched off no write command reached the DSS at all. Writing is now independent of the option, which only controls whether output values are *read* (initially and after scene events, for blinds and lights alike)
* Scene 22 and scene 25 were both called "Preset 24" and therefore shared one state id. The remaining handler controlled scene 25, scene 22 was not reachable. Scene 22 is called "Preset 14" again (as the code comment already said) and a test now checks all generated scene state ids for uniqueness
* Queue coalescing is re-entrant: the queue entry is replaced *before* the superseded callbacks run. A value that is enqueued synchronously from a superseded callback (typical for a moving slider) is no longer overwritten by the older call. Guaranteed: the newest value is sent exactly once, a replaced value is never sent, every callback finishes exactly once, no callback is lost
* A superseded write is no longer reported as a warning. The message `Error while set State for apartment-user: SupersededError: ... was superseded by a newer value` was normal last-write-wins coalescing, not a DSS error. Expected queue cancellations are now classified centrally (`DSSQueue.isExpectedQueueError`) and only logged at debug level for all consumers (apartment, apartment-user, circuit, device output, zone, group). Real network, DSS and response errors still produce a warning
* Events could get lost during startup: the handlers were only registered after *all* subscriptions were done, while every single subscription starts polling as soon as it succeeded. The handlers are now registered before the first poll can emit anything (and never twice). In addition the artificial two second wait before subscribing was removed, and once the subscription is active the last called scenes are checked once with the lowest priority so scene calls during a long startup are applied afterwards

**Further fixes**
* The boolean output channels `airLouverAuto` (ventilation swing mode) and `airFlowAuto` (ventilation auto intensity) accepted only numbers and rejected `true`/`false` - they are switchable again and are sent to the DSS as 0/1. Invalid types are still rejected in a controlled way
* The apartment ventilation status (sensor 60) was created as a boolean, which turned every status code other than 0 into `true`. It is a numeric state again and keeps all DSS status codes (0 = OK, 2 = Malfunction, 4 = Service, 6 = Malfunction+Service)
* Heating and ventilation groups activated the generic scene state (e.g. `Preset0`) on startup while every event toggled the special one (e.g. `HeatingOff`). The initial state is now resolved via the state map, exactly like the event handling does
* Apartment specific cluster names no longer leak between adapter instances: every structure gets its own copy of the group type map and the module constants are never modified at runtime
* Host normalization: an explicitly configured default port was replaced by the DSS default port 8080 when the host ended with a slash (`https://dss.local:443/` became `https://dss.local:8080`, the same for `http://...:80/` and IPv6). Fixed for host names, IPv4, IPv6, with and without trailing slash
* A request timeout produced by the adapter itself now carries a structured marker (`code: 'ETIMEDOUT'`), so the retry classifier recognizes it and a safe read is repeated once. Write requests are still never repeated
* `apartment/getReachableGroups` (a pure startup read) may be repeated once after a connection error

**Configuration and maintenance**
* The minimum data polling interval is 60s now instead of 10s. digitalSTROM rules 8/9 allow at most one cyclic read per minute and circuit, and one cycle already issues several measurement reads per circuit. Configured values between 1 and 59 are raised to 60s, 0 still disables polling completely. **If you configured a value below 60s, the effective interval changes with this update**
* The App-Token is no longer displayed as plain text in the admin dialog (it was already stored encrypted and protected)
* CodeQL updated from the unsupported v2 to v4
* Node.js 22 is the minimum required version (Node 20 is end of life), CI and release run on Node 22 and 24
* The Dependabot auto-merge workflow was hardened: it no longer checks out pull request code, runs only for pull requests really opened by Dependabot, uses the automatically provided `GITHUB_TOKEN` with minimal permissions instead of a personal access token, and pins the official `dependabot/fetch-metadata` action to a full commit SHA. Merging now happens through GitHub auto-merge, so required checks have to pass first. The policy became stricter: production dependencies only for patch updates, development dependencies for patch and minor updates
* The whole project is free of type errors now: `npm run typecheck` (`tsc --noEmit` with `strict` and `checkJs`) runs in CI and must stay green. All types are declared with JSDoc - no suppressions, no weakened compiler options
* DSS states that belong to no device, circuit, room, group or the apartment are reported once with their exact name instead of silently having no object at all
* Dev dependency updates: 0 known vulnerabilities at all. The findings in mocha and @iobroker/testing are fixed through npm `overrides` (serialize-javascript, diff, esbuild) instead of downgrading the test tooling

### 2.4.2 (2026-08-02)
* Do not use HTTP keep-alive anymore. The DSS closes idle connections, which caused sporadic "socket hang up" errors on the next request (2.3.0 did not use keep-alive either)
* Add the missing role to the binary input states (no more "property common.role missing" warnings)
* Map boolean states via the value mapping reported by the DSS and understand the usual off words (off/inactive/no/0) instead of turning every non-empty string into true
* Convert values delivered by the DSS to the type declared for the object. The DSS reports numbers as strings, which produced "has to be type number but received type string" messages for sensor values, scene ids and states
* Retry a **read** request once when the connection was closed without an answer ("socket hang up"). Actions with side effects (`callScene`, `undoScene`, `event/raise`, `state/set`, `pushSensorValue`, output writes) are never repeated automatically - after a connection error the DSS may already have executed them, so a repeat could trigger the scene or an external automation a second time
* Do not write state values before the corresponding objects exist (no more "has no existing object" warnings during startup)
* Log unsupported output channels (e.g. the media channels of dS audio devices) at debug/info level instead of flooding the log with warnings
* Use a separate connection pool for the event long-polls. With 9 parallel long-polls the shared pool (4 sockets) could block every normal command like a scene call indefinitely
* Fix the request queue merging two writes to the same output: a newer value could be acknowledged although only the older value was sent to the DSS. Now the newest pending value wins, an already running write is no longer overtaken, and a replaced write is reported as superseded instead of successful
* Isolate queue callbacks: a throwing callback no longer stalls the request queue of that circuit
* Rework the event retry handling: polling and re-subscribe errors now share one bounded exponential backoff with a single timer per event and reliably end in the defined error path
* Report failed event subscriptions during startup instead of continuing with a green connection indicator without any events
* Normalize DSS events defensively - an event without source/properties, an unusable entry or a throwing handler no longer ends the polling loop
* Remove the `process.exit()` fallback so the adapter can never terminate the shared host process in compact mode
* Make stopping fully idempotent: every caller is answered exactly once, the DSS client and its agents are closed even if unsubscribing hangs, and running requests are aborted
* Close the temporary DSS client of the App-Token creation in every case
* Accept and validate all common host formats (IP, DNS name, URL, IPv6 with and without port) and reject credentials, paths or query strings in the host field
* Keep `clickType: 0` ("Single Tip") instead of turning it into -1
* Resolve the initial zone scene via the zone scene names as well, so room scenes are marked correctly and unknown scenes no longer produce an "undefined" state path
* Validate the polling interval independently of the admin UI - invalid values can no longer create an aggressive timer, and 0 now really disables polling
* Fix the legacy call signature of `queueSetOutputValue()` which could send the priority string as output value
* Give the meter states a `type` and interpret written booleans correctly (the strings "false"/"0" are no longer treated as true)
* Migrate the admin configuration to JsonConfig (replaces the deprecated Materialize UI, works in current and future admin versions)
* Automatically re-initialize when the DSS reports a changed apartment model (`model_ready` event) - structure changes and DSS restarts are now picked up without a manual adapter restart
* Migrate to ESLint 9 with @iobroker/eslint-config and Prettier, remove the gulp based build tooling
* Add real unit tests for the DSS client, the request queue and structure helpers
* Replace the unmaintained ds-wrapper library with an own implementation based on native Node.js https. This removes the deprecated `request` dependency including known vulnerabilities (CVE-2025-7783 in form-data, CVE-2023-26136 in tough-cookie)
* Add timeouts to all DSS requests. Hanging requests could previously block the command queue of a circuit, stop the meter data polling and freeze event polling forever
* Treat DSS error responses (`ok: false`) as errors. Previously a lost event subscription (e.g. after a DSS restart) resulted in a tight polling loop without events ever arriving
* Fix the event polling error counter (`x = x++` bug) so re-subscription and adapter restart actually happen after repeated errors
* Fix error propagation of failed event subscriptions on startup (failures were silently swallowed and the adapter pretended to be connected)
* Do not delete objects of devices that are unknown/unreachable during startup anymore. This previously destroyed history/InfluxDB configurations. Deletion is now an opt-in via the new "Delete unknown objects on startup" setting
* Store the App-Token encrypted (`encryptedNative`/`protectedNative`) and do not write it to the log anymore
* Change the admin password field to a real password input
* Remove the `uncaughtException` handler. Crashes now properly terminate the adapter so js-controller can restart it (previously the adapter stayed alive as a zombie doing nothing)
* Set `info.connection` to `false` when all meter requests fail, so a dead DSS connection becomes visible
* Add a startup watchdog: if initialization does not finish within 10 minutes the adapter restarts
* Route `getReachableScenes` startup requests through the request queue instead of firing them all at once
* Add optional TLS certificate validation ("Validate TLS certificate of the DSS" setting, off by default because the DSS uses a self-signed certificate)
* Fix operator precedence bugs in the UMV min/max handling and the shade angle update
* Fix `states` definition of buttonClickType objects so the click type labels are shown in admin
* Fix last-scene tracking for group undoScene calls
* Skip `undefined` initial values to avoid js-controller warnings
* Clear pending queue entries and timers properly on adapter stop
* Normalize all boolean settings centrally. A value stored as the string `"false"` (e.g. from a script or a restored backup) was treated as true - for "Delete unknown objects on startup" that could have deleted objects including their history settings
* Handle an invalid host without crashing: neither the adapter start nor the App-Token dialog throws anymore, the dialog gets a proper error message and the adapter waits for a corrected configuration instead of restarting in a loop
* Give every adapter instance its own object helper. In compact mode two instances shared one helper, so the instance started last received the object and state writes of the other one
* Stop the request queue on unload. A control command arriving during the shutdown could otherwise queue new work and create a new timer after the DSS client was already closed
* Insert the login data of the App-Token dialog JSON safe. Passwords containing quotes, backslashes, line breaks or tabs broke the request
* Do not log the DSS username anymore
* Report a device that does not deliver an output value (e.g. a blind without tilt) once instead of warning after every scene - the value is re-read after each scene call
* Report requests aborted by the adapter stop as debug instead of flooding the log with warnings
* Update dependencies, remove manual Sentry integration (handled by the js-controller plugin), require Node.js >= 20, js-controller >= 6.0.11 and admin >= 7.6.17

### 2.3.0 (2021-08-01)
* (Apollon77) Add support for use defined properties on apartment level

### 2.2.1 (2021-07-26)
* (Apollon77) Optimize for js-controller 3.3
* (Apollon77) Optimize get/set Value handling for new devices

### 2.2.0 (2021-04-16)
* (Apollon77) Add support for integrated (IC) devices (SW, GE, GR)

### 2.1.0 (2021-04-13)
* (Apollon77) prevent crashes (Sentry IOBROKER-DIGITALSTROM-5)
* (Apollon77) Fix EnergyMeterValue
* (Apollon77) further optimizations and adding new outout channel types

### 2.0.5 (2020-03-14)
* (Apollon77) BREAKING: binaryInput are now numbers intead of booleans because it can have values other then true/false
* (Apollon77) BREAKING: Some states are converted to strings to allow all values to be passed
* (Apollon77) Fixes on some outputValues 
* (Apollon77) add new sunelevation and sunazimuth values

### 1.0.2 (2020-02-10)
* (Apollon77) trigger buttons on scene calls also if scene is normally not allowed but came from the device
* (Apollon77) fix button logic
* (Apollon77) also add sensor type 255, but without name and unit because unknown
* (Apollon77) Switch Sentry to iobroker own instance hosted in germany
* (Apollon77) user states are optional now
* (Apollon77) add button states for devices wth more then 1 button

### 1.0.0 (2020-01-31)
* (Apollon77) bump version to 1.0.0
* (Apollon77) update dependecies
* (Apollon77) change default loglevel to info

### 0.5.5 (2020-01-29)
* (Apollon77) fix smaller errors
* (Apollon77) send Sentry reports to own server

### 0.5.0 (2020-01-19)
* (Apollon77) add buttons for more device types (also vDC) and try to detect button triggers

### 0.4.10 (2020-01-19)
* (Apollon77) state changes added
* (Apollon77) Fixed shade position control

### 0.4.9 (2020-01-18)
* (Apollon77) add unknown weather sensor "windgust"
* (Apollon77) change handling of Input types
* (Apollon77) Fix controlling of shaders

### 0.4.7 (2020-01-17)
* (Apollon77) fix error when writing vdc output values

### 0.4.6 (2020-01-17)
* (Apollon77) fix missing datatypes for some states (mainly sensors and output values)

### 0.4.5 (2020-01-17)
* (Apollon77) fix error in sentry reporting

### 0.4.4 (2020-01-17)
* (Apollon77) fix error (Sentry IOBROKER-DIGITALSTROM-7)

### 0.4.2 (2020-01-16)
* (Apollon77) fix wrong scene state updates if same scene is triggered twice
* (Apollon77) also trigger scene update for all groups if scene was called on zone or to all zones and groups when done on apartment

### 0.4.1 (2020-01-16)
* (Apollon77) also add basic scenes to room groups

### 0.4.0 (2020-01-15)
* (Apollon77) add userActions as states and allow to trigger the actions

### 0.3.3 (2020-01-15)
* (Apollon77) fixes for scene lists
* (Apollon77) add some special szenes to more groups

### 0.3.2 (2020-01-14)
* (Apollon77) fixes for adapter start

### 0.3.1 (2020-01-14)
* (Apollon77) fixes
* (Apollon77) make sure to initialize scenes, states and sensors really on startup - values will be overwritten if delivered with ack=true!
* (Apollon77) add all Presets (0-44) to Room/Zone and Group states 
* (Apollon77) also for unknown device types try to initialize output value IF only one is there (assuming it is offset/index 0!) Please check and report back!
* (Apollon77) make some initial processing async to block eventLoop less

### 0.3.0 (2020-01-14)
* (Apollon77) further optimize (lower) delays and timeouts, please give feedback!
* (Apollon77) add "stateId" State for each scenes folder with the scene number. This is updated with the scenes and also controllable.
* (Apollon77) scenes will not be cleared at the beginning and initialized with the "lastSceneId" returned from DSS; initialization may take some seconds longer!
* (Apollon77) update dependencies
* (Apollon77) increase loglevel of some "invalid cases" to warn to better see if they happen
* (Apollon77) fix handling of binaryInput events

### 0.2.2 (2020-01-13)
* (Apollon77) optimize event subscription logic and timeouts (should prevent "error 500 cases", now tries to resubscribe)

### 0.2.1 (2020-01-13)
* (Apollon77) optimize brightness handling
* (Apollon77) optimize error and reconnection handling

### 0.2.0 (2020-01-12)
* (Apollon77) initial official testing release (still GitHub)

### 0.1.x
* (Apollon77) initial release and finalization

## License
MIT License

Copyright (c) 2020-2021 Apollon77 <iobroker@fischer-ka.de>
Copyright (c) 2026 André Schmitz (fork, maintenance and modifications)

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