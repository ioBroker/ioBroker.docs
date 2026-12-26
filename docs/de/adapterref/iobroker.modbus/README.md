---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.modbus/README.md
title: iobroker.modbus
hash: fP5XltSr/btJ0UIPng63sMUZ8zcUlfFar5Hu9rvlqPY=
---
![Logo](../../../en/adapterref/iobroker.modbus/admin/modbus.png)

![Anzahl der Installationen](https://iobroker.live/badges/modbus-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.modbus.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/iobroker.modbus/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/modbus/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.modbus.svg)

# iobroker.modbus

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Verbindet ioBroker mit Geräten, die Modbus sprechen, z. B. Wechselrichter, Wallboxen, Wärmepumpen, Energiezähler und Lüftungsanlagen. Der Adapter liest die Werte des Geräts in ioBroker-Datenpunkte und schreibt geänderte Datenpunkte zurück an das Gerät. Folgende Typen werden unterstützt:

- Modbus TCP (Slave, Master)
- Modbus RTU über seriell (Slave, Master)
- Modbus RTU über TCP (Master)
- Modbus TCP mit SSL/TLS (Master)
- Modbus UDP (Master)

## Schnellstart

In den meisten Fällen ist der Adapter der **Master** und fragt das Gerät nach seinen Werten.

1. Suchen Sie die Modbus-Einstellungen Ihres Geräts: IP-Adresse und Port (meist `502`) oder bei einer seriellen Verbindung die seriellen Einstellungen sowie die **Geräte-ID** (auch Unit-ID oder Slave-ID genannt, meist `1`). Aktivieren Sie Modbus TCP auf dem Gerät, falls es dort deaktiviert ist.
2. Fügen Sie eine Instanz des Adapters hinzu. Wählen Sie auf dem Reiter "Verbindung" den Typ (z. B. "TCP"), den Modus "Master", die Adresse und den Port des Geräts sowie die Geräte-ID.
3. Fügen Sie die Register hinzu, die Sie auslesen möchten:
   - "Aus Vorlagenbibliothek laden" in den Register-Reitern bietet fertige Registerlisten vieler Geräte. "Gerät erkennen" in der Bibliothek versucht, das passende Gerät automatisch zu finden.
   - Ohne Vorlage übernehmen Sie die Registerliste (Modbus-Tabelle) aus dem Handbuch des Geräts und tragen die Register auf den Reitern "Eingangsregister" oder "Haltregister" ein (oder "Coils" / "Diskrete Eingänge" für Ein-/Aus-Werte).
4. Speichern Sie. Die Datenpunkte erscheinen unter `modbus.<instance>`, und `info.connection` steht auf `true`, sobald das Gerät antwortet.
5. Falls etwas nicht funktioniert, siehe [Häufige Probleme](#common-problems).

Nur Register vom Typ "Haltregister" oder "Coil" können geschrieben werden. Schreiben Sie einen Datenpunkt mit `ack = false` (z. B. in der Objektansicht oder in einem Skript), und der Adapter sendet den Wert an das Gerät.

## Häufige Probleme

- **Keine Verbindung / Timeouts:** Prüfen Sie Adresse, Port und ob Modbus TCP auf dem Gerät aktiviert ist. Viele Geräte akzeptieren nur eine Modbus-Verbindung gleichzeitig: Schließen Sie andere Programme, die damit verbunden sind.
- **Falsche Geräte-ID:** Ein Gateway (z. B. ein RS485-zu-TCP-Wandler) leitet die Anfragen mit der im Adapter eingestellten Geräte-ID an das Gerät weiter. Antwortet das Gerät nicht, prüfen Sie die ID in den Einstellungen des Geräts.
- **"Illegal data address" (Exception 2):** Das Gerät besitzt eines der angefragten Register nicht. Der Adapter liest benachbarte Register in einer Anfrage, auch die Adressen dazwischen. Setzen Sie daher "Maximale Adresslücke zum Zusammenfassen" auf `0`. Hilft das nicht, prüfen Sie die Adressen (um eins verschoben? siehe [Aliase als Adresse verwenden](#use-aliases-as-address)) oder setzen Sie "Maximale Länge der Leseanfrage" niedriger.
- **"Illegal function" (Exception 1) beim Schreiben:** Das Gerät akzeptiert den Funktionscode nicht, der für dieses Register verwendet wurde. Setzen Sie die Spalte "FC" des Registers (Expertenmodus) oder aktivieren Sie [Anderen Funktionscode versuchen, wenn ein Schreibvorgang fehlschlägt](#try-the-other-function-code-if-a-write-fails).
- **Seltsame Werte (sehr groß, negativ oder zufällig):** Der Datentyp oder die Byte-Reihenfolge passt nicht, siehe [Datentypen](#data-types). Sind die Werte um den Faktor 10, 100 oder 1000 zu groß, setzen Sie den Faktor, z. B. `0.1`.
- **Werte werden nicht aktualisiert:** "Abfragen" muss für Haltregister aktiviert sein, die gelesen werden sollen.
- **Exception 0x0A oder 0x0B (Gateway-Pfad nicht verfügbar / Zielgerät antwortet nicht):** Das Gateway antwortet, aber das Gerät dahinter nicht: Es ist ausgeschaltet, hat eine andere Geräte-ID oder die RS485-Verkabelung ist fehlerhaft. `info.connection` (oder bei mehreren Geräte-IDs `info.devices.<id>.connected`) ist dann `false`, obwohl die Verbindung zum Gateway funktioniert.
- **Was gesendet und empfangen wird:** Setzen Sie das Log-Level der Instanz auf `silly`. Danach wird jeder Modbus-Frame mit seiner Bedeutung und den Rohbytes protokolliert, z. B. `[modbus REQ] FC3 read holding registers, address 0, quantity 2 (txn 0x0001 unit 1) :: 00 01 00 00 00 06 01 03 00 00 00 02`. Setzen Sie das Level anschließend wieder zurück, da das Log schnell anwächst.

## SSL/TLS-Unterstützung

Für gesicherte Verbindungen zu Geräten, die eine SSL/TLS-Verschlüsselung verlangen (etwa der Kostal KSEM Smart Energy Meter auf Port 802), wählen Sie "TCP mit SSL/TLS" als Verbindungstyp. Verlangt das Gerät ein Client-Zertifikat, wählen Sie es in den Verbindungseinstellungen aus. Die Zertifikate verwalten Sie in den Systemeinstellungen von ioBroker (Reiter "Zertifikate"). Ein selbst signiertes Zertifikat des Geräts wird akzeptiert.

## Einstellungen

### Partner-IP-Adresse

IP-Adresse des Modbus-Partners.

### Hafen

TCP-Port des Modbus-Partners, wenn dieser als Master (Client) konfiguriert ist, oder eigener Port, wenn er als Slave (Server) konfiguriert ist.

### Geräte-ID

Modbus-Geräte-ID (auch Unit-ID oder Slave-ID genannt). Wichtig, wenn eine TCP/Modbus-Brücke verwendet wird. 0 bis 255.

### Mehrere Geräte-IDs

Nur für einen Master. Bei einem Gateway oder einem RS485-Bus mit mehreren Geräten erhält jede Registerzeile ihre eigene "Slave-ID". Unter "Timeouts pro Gerät" kann ein Gerät, das langsam antwortet, einen eigenen Lese-Timeout erhalten. Eine Geräte-ID erscheint dort, nachdem sie in den Registertabellen verwendet wurde. Ein leeres Feld verwendet den globalen "Lese-Timeout".

Jedes Gerät erhält den Status `info.devices.<id>.connected`: `true`, wenn es im letzten Abfragezyklus geantwortet hat. Ein Gerät gilt als antwortend bei jeder Antwort, auch bei einer Exception wie "Illegal data address", nicht aber bei einem Timeout oder bei den Exceptions 0x0A/0x0B, mit denen ein Gateway meldet, dass das Gerät dahinter nicht antwortet. `info.connection` ist nur dann `false`, wenn kein Gerät geantwortet hat.

### Abgefragte Daten als TCP-Slave bereitstellen

Nur für einen Master. Die abgefragten Werte werden zusätzlich als Modbus-TCP-Slave über "Proxy-Bind-Adresse" und "Proxy-Port" angeboten, z. B. für ein zweites System, das dieselben Werte benötigt, während das Gerät nur eine Verbindung erlaubt. Ein Schreibvorgang eines anderen Masters auf diesen Slave wird an das Gerät weitergeleitet. Die Verbindungen der anderen Master werden in `info.connectionSlave` angezeigt.

### Bindungsadresse

Nur für einen Slave: die IP-Adresse des ioBroker-Hosts, auf dem der Slave lauscht. `0.0.0.0` = alle Adressen.

### Typ

Slave (Server) oder Master (Client).

### Gerät auswählen (seriell)

Bei seriellen Verbindungen können Sie die Adressierungsmethode für das Gerät auswählen:

- **Serielle Schnittstelle** : Wählen Sie einen festen Portpfad (z. B. `COM3` oder `/dev/ttyUSB0`).
- **USB-Geräte-ID** : Wählen Sie das Gerät anhand seiner festen USB-Kennung (Hersteller-ID/Produkt-ID/Seriennummer) aus. Der tatsächliche Port wird beim Start ermittelt, sodass die Verbindung auch dann funktioniert, wenn das Betriebssystem einen anderen Portnamen zuweist (z. B. nach einem Neustart oder erneutem Anschließen).

### Verwenden Sie Aliase als Adresse

Normalerweise können alle Register Adressen von 0 bis 65535 haben. Mithilfe von Aliasen lassen sich virtuelle Adressfelder für jeden Registertyp definieren. Normalerweise:

- Die diskreten Eingänge liegen zwischen 10001 und 20000.
- Die Spulen sind von 1 bis 1000.
- Die Eingangsregister reichen von 30001 bis 40000.
- Die Registernummern lauten 40001 bis 60000.

Jeder Alias wird intern einer Adresse zugeordnet, z. B. wird 30011 dem Eingangsregister 10 zugeordnet usw.

### Direkte Adressen

Wird für Binäreingänge und Spulen verwendet. Ohne dieses Flag werden die Bits wie folgt adressiert: `0 => 15, 1 => 14, 2 => 13, ..., 15 => 0` Wenn dieses Flag aktiviert ist, werden die Bits wie folgt adressiert: `0 => 0, 1 => 1, 2 => 2, ..., 15 => 15` Die

### Adressen nicht an 16 Bit (Wort) ausrichten.

Normalerweise sind die Adressen der Spulen und der diskreten Eingänge 16-Bit-ausgerichtet. Beispielsweise werden Adressen von 3 bis 20 an Adressen von 0 bis 32 ausgerichtet. Wenn diese Option aktiviert ist, werden die Adressen nicht ausgerichtet.

### Verwenden Sie nicht mehrere Register.

Unterstützt ein Slave den Befehl "Mehrere Register schreiben" nicht (FC16), aktivieren Sie diese Option: Ein Wert, der länger als ein Register ist, wird Register für Register mit FC6 geschrieben.

### Verwenden Sie ausschließlich mehrere Schreibregister.

Wenn ein Slave nur den Befehl "write multiple registers" unterstützt, können Sie dies aktivieren, sodass die Register immer mit dem Befehl FC15/FC16 beschrieben werden.

### Anderen Funktionscode versuchen, wenn ein Schreibvorgang fehlschlägt

Nur für einen Master. Manche Geräte akzeptieren nur FC6 oder nur FC16, und zwar pro Register: Beispielsweise kann ein Haltregister nur mit FC16 und ein anderes nur mit FC6 geschrieben werden (Issue #811). Ein Haltregister ohne eigenen Funktionscode (Spalte "FC", siehe unten), dessen Schreibvorgang in einen Timeout läuft oder mit `ILLEGAL FUNCTION` beantwortet wird, wird einmal erneut mit dem anderen Funktionscode gesendet. Funktioniert das, wird das Register bis zum Neustart des Adapters damit geschrieben, und das Protokoll nennt den Funktionscode, der in der Spalte "FC" eingetragen werden sollte, um den ersten Versuch zu überspringen. Schlägt auch dieser Versuch fehl, wird nichts gelernt.

Der erste Schreibvorgang eines solchen Registers dauert länger, weil er auf den Timeout wartet. Ging nur die Antwort auf den ersten Versuch verloren, erhält das Gerät den Wert zweimal. Aktivieren Sie diese Option daher nicht für Register, die eine Aktion auslösen.

### Maximale Adresslücke zum Zusammenfassen

Nur für einen Master. Um weniger Anfragen zu benötigen, werden Register mit kleinen Lücken zwischen ihren Adressen in einer Anfrage gelesen, und die Adressen dazwischen werden ebenfalls gelesen. Manche Geräte lehnen eine solche Anfrage ab ("Illegal data address"), weil ihnen die Register in der Lücke fehlen. Setzen Sie die Lücke in diesem Fall auf `0`. Standard ist 10.

### Runde Real auf

Wie viele Nachkommastellen stehen bei Gleitkommazahlen und Gleitkommazahlen?

### Datenabfrageintervall

Zyklisches Abfrageintervall (Nur relevant für Master)

### Wiederverbindungsverzögerung

Wiederverbindungsintervall (Nur relevant für Master)

### Lesezeitüberschreitung

Timeout für Leseanfragen in Millisekunden. Wenn innerhalb dieser Zeit keine Antwort von einem Slave empfangen wird, wird die Verbindung getrennt.

### Pulszeit

Wenn für Spulen ein Impuls verwendet wird, definiert dies das Intervall in Millisekunden, also wie lange der Impuls ist.

### Wartezeit

Wartezeit zwischen dem Abfragen zweier verschiedener Geräte-IDs in Millisekunden.

### Maximale Leseanforderungslänge

Maximale Länge des Befehls READ\_MULTIPLE\_REGISTERS: Anzahl der zu lesenden Register.

Manche Systeme erfordern, dass zunächst eine Schreibanforderung ausgeführt wird, bevor die Daten bei einer Leseanforderung bereitgestellt werden. Sie können diesen Modus erzwingen, indem Sie die „Maximale Leseanforderungslänge“ auf 1 setzen.

„Maximale Leseanforderungslänge (Boolesche Werte)“ ist für Spulen und diskrete Eingänge gleich, als Anzahl der Bits.

**Hinweis:** Einige USB-Modbus-Lösungen (z. B. basierend auf `socat`) können Schwierigkeiten bei der Zusammenarbeit haben `serialport` npm-Modul.

Es gibt ein Software-Gateway [**Modbus RTU <-> Modbus RTU über TCP**](http://mbus.sourceforge.net/index.html) , um die Verwendung des seriellen RTU-über-TCP-Protokolls zu ermöglichen.

Beide Lösungen, **RTU über TCP** und **TCP,** funktionieren gut.

### Leseintervall

Verzögerung zwischen zwei Leseanfragen in Millisekunden. Standardwert: 0.

### Schreibe das Intervall

Verzögerung zwischen zwei Schreibanforderungen in Millisekunden. Standardwert: 0.

### Lesewiederholungen, Schreibwiederholungen, Wiederholungsintervall

Nur für einen Master. Ein Lese- oder Schreibvorgang, der aufgrund eines Timeouts oder Verbindungsverlusts fehlschlägt, wird bis zu dieser Anzahl von Malen (0 = nie, maximal 3) erneut gesendet, bevor er fehlschlägt. Jeder Wiederholungsversuch wird auf der Informationsebene protokolliert. `[retry/k/N] ...` Die Warnung erfolgt erst nach dem letzten Versuch. Eine Modbus-Ausnahme oder eine ungültige Antwort wird nicht wiederholt.

Bei der Option „Verbindung nach einem Timeout aufrechterhalten“ wird ein Wiederholungsversuch über die bestehende Verbindung gesendet. Andernfalls wird die Verbindung zunächst neu hergestellt. Der Abfragezyklus wartet während der Wiederholungsversuche. Halten Sie daher die Anzahl der Wiederholungsversuche gering, wenn mehrere Geräte einen RS485-Bus gemeinsam nutzen. Das Wiederholungsintervall ist die Verzögerung vor jedem Wiederholungsversuch in Millisekunden (Standardwert: 100).

### Verbindung bei Zeitüberschreitung offen halten

Nur für einen Master über TCP, UDP oder TCP mit SSL. Bei Gateways mit mehreren dahinter liegenden Geräten gilt: Antwortet ein Gerät nicht, schlägt nur seine Anforderung fehl, und die Verbindung bleibt für die übrigen Geräte geöffnet. Die Verbindung wird weiterhin neu aufgebaut, wenn kein Gerät mehr antwortet.

### Verbindungsfehler-Protokollierung deaktivieren

Verbindungsfehler werden nicht ins Protokoll geschrieben, z. B. für ein Gerät, das nachts ausgeschaltet wird.

### Status unverändert aktualisieren

Normalerweise wird ein Wert, der sich nicht geändert hat, nicht in ioBroker geschrieben. Dieses Flag ermöglicht es, den Zeitstempel des Werts in jedem Zyklus zu aktualisieren.

### Transaktions-ID von Antworten ignorieren

Nur für einen Master über TCP, UDP oder TCP mit SSL. Normalerweise wird eine Antwort nur dann angenommen, wenn ihre Transaktions-ID mit der der Anfrage übereinstimmt; andernfalls wird sie mit einer Warnung verworfen. `Dropped a response with transaction ID ...` Andernfalls könnte eine veraltete oder doppelte Antwort für die nächste Anfrage verwendet werden, und die Register eines anderen Blocks würden gespeichert (Problem #829). Aktivieren Sie diese Option nur, wenn das Gerät die Transaktions-ID nicht zurückgibt, d. h. jede Antwort verworfen wird.

### Wertbereinigung

Aktivieren Sie die automatische Bereinigung ungültiger Registerwerte (NaN, Unendlich, extreme Gleitkommazahlen wie ±3,4e38). Diese Funktion verhindert, dass fehlerhafte Modbus-Gleitkommazahlen in die ioBroker-Zustände gelangen. Dies ist besonders nützlich für Geräte wie SolarEdge-Wechselrichter, die aufgrund von Timeouts oder internen Skalierungsfehlern gelegentlich ungültige Werte zurückgeben.

Wenn diese Option aktiviert ist, können Sie die Bereinigungsoptionen pro Register konfigurieren:

- **Bereinigen** : Aktivieren Sie die Bereinigung für dieses spezifische Register.
- **Bereinigungsaktion** : Wählen Sie aus, wie ungültige Werte behandelt werden sollen.
  - _Letzten gültigen Wert beibehalten_ : Speichert den letzten bekannten gültigen Wert, wenn ein ungültiger Wert erkannt wird.
  - _Ersetzen durch 0_ : Ersetzt ungültige Werte durch 0
- **Mindestwert** : Optionaler Mindestwertschwellenwert
- **Maximal gültiger Wert** : Optionaler Schwellenwert für den maximal gültigen Wert

Ungültige Werte erkannt:

- `NaN` (Keine Zahl)
- `Infinity` oder `-Infinity`
- Extremwerte von Gleitkommazahlen (≥3,4e38 oder ≤-3,4e38) - typische Modbus-Fehlerwerte
- Werte außerhalb des konfigurierten Minimal-/Maximalbereichs

### Adressen dürfen nicht in die ID aufgenommen werden.

Fügen Sie keine Adresse in die generierte ioBroker-ID ein. `10_Input10` vs `_Input10` Die

### Punkte in ID beibehalten

Mit dieser Flagge wird der Name lauten `Inputs.Input10` Ohne =>`Inputs_Input10` Die

### Adresse in der ID mit Nullen auffüllen

Die Adresse in der ID wird auf 5 Stellen mit führenden Nullen aufgefüllt, sodass die Datenpunkte nach Adresse sortiert werden: `00011_Input` statt
`11_Input`. Das Ändern dieser Option ändert die IDs: Die alten Datenpunkte werden gelöscht. Prüfen Sie daher Skripte, Aliase und Verlaufseinstellungen, die sie verwenden.

### Führendes „\_“ in der ID entfernen, wenn die Adresse nicht enthalten ist

Bei „Adressen nicht in die ID aufnehmen“: `Input10` statt `_Input10`.

### Benachrichtigung bei Lesezugriff

Nur für einen Slave. Liest ein externer Master ein Register, zählt ein Zähler unter `readNotify.<register id>` hoch (je Registertyp wählbar). Mit „Ablaufzeit des Zählers“ läuft der Zählerstatus nach dieser Zeit ohne Lesezugriffe ab (0 = nie), z. B. um zu erkennen, dass der Master nicht mehr liest.

## Parameter für eine einzelne Adressleitung in der Konfiguration

### Adresse

Zu lesende Modbus-Adresse.

### Slave-ID

Falls mehrere Slaves vorhanden sind, handelt es sich hier um die ID, sofern nicht die in der globalen Konfiguration angegebene Standard-ID verwendet wird.

### Name

Dies ist der Name für den Parameter.

### Beschreibung

Parameterbeschreibung.

### Einheit

Einheit des Parameters.

### Typ

Der aus Bus zu lesende Datentyp. Einzelheiten zu den möglichen Datentypen finden Sie im Abschnitt Datentypen.

### Länge

Länge des Parameters. Bei den meisten Parametern wird diese anhand des Datentyps bestimmt, bei Zeichenketten hingegen definiert sie die Länge in Bytes / Zeichen.

### Faktor

Dieser Faktor wird verwendet, um den vom Bus gelesenen Wert für die statische Skalierung zu multiplizieren. Die Berechnung sieht also wie folgt aus: `val = x * Factor + Offset` Die

### Offset

Dieser Offset wird nach der obigen Multiplikation zum gelesenen Wert addiert. Die Berechnung sieht also wie folgt aus: `val = x * Factor + Offset` Die

### Formel

Dieses Feld kann für erweiterte Berechnungen verwendet werden, falls Faktor und Offset nicht ausreichen. **Ist dieses Feld gesetzt, werden Faktor und Offset ignoriert.** Die Formel wird von der Funktion \`eval()\` ausgeführt. Daher werden alle gängigen Funktionen unterstützt, insbesondere mathematische Funktionen. Die Formel muss der JavaScript-Syntax entsprechen und daher Groß- und Kleinschreibung beachten.

In der Formel muss „x“ für den von Modbus gelesenen Wert verwendet werden. Z. B. `x * Math.pow(10, sf['40065'])`

Mithilfe des "sf"-Arrays (siehe obiges Beispiel) können Sie auf andere gelesene Modbus-Werte zugreifen, wenn diese in der Konfiguration als "Skalierungsfaktor" gekennzeichnet sind (siehe unten Informationen zum "SF"-Flag).

Kann die Formel zur Laufzeit nicht ausgewertet werden, schreibt der Adapter eine Warnmeldung in das Protokoll.

Ein weiterer Anwendungsfall für Formeln könnte auch darin bestehen, unplausible Daten mithilfe einer Formel wie einer solchen zu verhindern. `x > 2000000 ? null : x`

Ein einzelnes Bit eines Registers (z. B. eines Statuswortes) kann ebenfalls mit einer Formel gelesen werden: `(x >> 3) & 1` liefert Bit 3 als `0` oder
`1`. Fügen Sie das Register für jedes Bit einzeln hinzu, jede Zeile mit eigenem Namen und eigener Formel.

### Rolle

ioBroker-Rolle zuweisen.

### Zimmer

ioBroker-Raum zuweisen.

### Umfrage

Wenn diese Funktion aktiviert ist, werden die Werte in einem vordefinierten Intervall von einem Slave abgefragt.

### WP

Schreibimpuls

### CW

Zyklisch schreiben

### FC (Expertenmodus, Halteregister)

Funktionscode für Schreibzugriffe auf dieses Register: „FC6“ (einzelnes Register schreiben, eine Anforderung pro Register) oder „FC16“ (mehrere Register schreiben). „Standard“ = gemäß den Einstellungen: FC16 bei „Nur Mehrfach-Schreibregister verwenden“ und bei Registern mit mehr als einem Wort, andernfalls FC6. Für Geräte, die bei einigen Registern nur eines von beiden akzeptieren (Issue #811).

### SF

Verwenden Sie den Wert als Skalierungsfaktor. Dies ist erforderlich für dynamische Skalierungsfaktoren, die auf einigen Systemen über Schnittstellenwerte bereitgestellt werden. Wenn ein Wert mit diesem Flag markiert ist, wird er in einer Variablen mit folgender Namenskonvention gespeichert: `sf['Modbus_address']` Diese Variable kann dann später in beliebigen Formeln für andere Parameter verwendet werden. Beispielsweise kann die folgende Formel Folgendes festlegen: `(x * sf['40065']) + 50;`

### Desinfizieren (Expertenmodus)

Aktivieren Sie die Wertbereinigung für dieses Register. Diese Option ist nur verfügbar, wenn die „Wertbereinigung“ in den Adaptereinstellungen global aktiviert ist.

### Desinfektionsaktion (Expertenmodus)

Wählen Sie die Aktion aus, die ausgeführt werden soll, wenn ein ungültiger Wert erkannt wird:

- **Letzten gültigen Wert beibehalten** : Behält den zuletzt bekannten gültigen Wert bei.
- **Ersetzen durch 0** : Ersetzt den ungültigen Wert durch 0

### Mindestgültig / Maximal gültig (Expertenmodus)

Optionale Mindest- und Höchstwerte für die Bereichsvalidierung. Werte außerhalb dieses Bereichs werden als ungültig behandelt und gemäß der Bereinigungsaktion gelöscht.

## Datentypen

- `uint16be`  - `Unsigned 16 bit (Big Endian): AABB => AABB`
- `uint16le`  - `Unsigned 16 bit (Little Endian): AABB => BBAA`
- `int16be`   - `Signed 16 bit (Big Endian): AABB => AABB`
- `int16le`   - `Signed 16 bit (Little Endian): AABB => BBAA`
- `uint32be`  - `Unsigned 32 bit (Big Endian): AABBCCDD => AABBCCDD`
- `uint32le`  - `Unsigned 32 bit (Little Endian): AABBCCDD => DDCCBBAA`
- `uint32sw`  - `Unsigned 32 bit (Big Endian Word Swap): AABBCCDD => CCDDAABB`
- `uint32sb`  - `Unsigned 32 bit (Big Endian Byte Swap): AABBCCDD => BBAADDCC`
- `int32be`   - `Signed 32 bit (Big Endian): AABBCCDD => AABBCCDD`
- `int32le`   - `Signed 32 bit (Little Endian): AABBCCDD => DDCCBBAA`
- `int32sw`   - `Signed 32 bit (Big Endian Word Swap): AABBCCDD => CCDDAABB`
- `int32sb`   - `Signed 32 bit (Big Endian Byte Swap): AABBCCDD => BBAADDCC`
- `uint64be`  - `Unsigned 64 bit (Big Endian): AABBCCDDEEFFGGHH => AABBCCDDEEFFGGHH`
- `uint64le`  - `Unsigned 64 bit (Little Endian): AABBCCDDEEFFGGHH => HHGGFFEEDDCCBBAA`
- `uint8be`   - `Unsigned 8 bit (Big Endian): AABB => BB`
- `uint8le`   - `Unsigned 8 bit (Little Endian): AABB => AA`
- `int8be`    - `Signed 8 bit (Big Endian): AABB => BB`
- `int8le`    - `Signed 8 bit (Little Endian): AABB => AA`
- `floatbe`   - `Float (Big Endian): AABBCCDD => AABBCCDD`
- `floatle`   - `Float (Little Endian): AABBCCDD => DDCCBBAA`
- `floatsw`   - `Float (Big Endian Word Swap): AABBCCDD => CCDDAABB`
- `floatsb`   - `Float (Big Endian Byte Swap): AABBCCDD => BBAADDCC`
- `doublebe`  - `Double (Big Endian): AABBCCDDEEFFGGHH => AABBCCDDEEFFGGHH`
- `doublele`  - `Double (Little Endian): AABBCCDDEEFFGGHH => HHGGFFEEDDCCBBAA`
- `doublesw`  - `Double (Big Endian Word Swap): AABBCCDDEEFFGGHH => GGHHEEFFCCDDAABB`
- `doublesb`  - `Double (Big Endian Byte Swap): AABBCCDDEEFFGGHH => BBAADDCCFFEEHHGG`
- `string`    - `String 8 bit (Zero-end): ABCDEF\0 => ABCDEF\0`
- `stringle`  - `String 8 bit (Little Endian, Zero-end): ABCDEF\0 => BADCFE\0`
- `string16`  - `String 16 bit (Zero-end): \0A\0B\0C\0D\0E\0F\0\0 => ABCDEF\0`
- `string16le`- `String 16 bit (Little Endian, Zero-end): A\0B\0C\0D\0E\0F\0\0\0 => ABCDEF\0`
- `rawhex`    - `String with value in hex representation AABBCCDD.... => AABBCCDD....`

Die folgende Beschreibung wurde von [hier](http://www.chipkin.com/how-real-floating-point-and-32-bit-data-is-encoded-in-modbus-rtu-messages/) kopiert.

Das Punkt-zu-Punkt-Modbus-Protokoll ist aufgrund seiner einfachen Handhabung eine beliebte Wahl für die Kommunikation mit Remote-Tunnel-Einheiten (RTUs). Das Protokoll selbst regelt die Interaktionen der einzelnen Geräte in einem Modbus-Netzwerk, die Adressvergabe, die Nachrichtenerkennung und die Extraktion grundlegender Informationen aus den Daten. Kurz gesagt, bildet das Protokoll die Grundlage des gesamten Modbus-Netzwerks.

Diese Bequemlichkeit bringt jedoch auch Komplikationen mit sich, und das Modbus-RTU-Nachrichtenprotokoll bildet da keine Ausnahme. Das Protokoll selbst wurde für Geräte mit einer Registerlänge von 16 Bit entwickelt. Daher waren bei der Implementierung von 32-Bit-Datenelementen besondere Überlegungen erforderlich. Die Implementierung sieht die Verwendung von zwei aufeinanderfolgenden 16-Bit-Registern zur Darstellung von 32 Bit Daten bzw. im Wesentlichen 4 Byte Daten vor. Innerhalb dieser vier Byte Daten können Gleitkommadaten einfacher Genauigkeit in eine Modbus-RTU-Nachricht kodiert werden.

### Die Bedeutung der Byte-Reihenfolge

Modbus selbst definiert keinen Gleitkomma-Datentyp, es gilt jedoch als allgemein anerkannt, dass es 32-Bit-Gleitkommadaten gemäß dem IEEE-754-Standard implementiert. Der IEEE-Standard legt die Byte-Reihenfolge der Nutzdaten jedoch nicht eindeutig fest. Daher ist bei der Verarbeitung von 32-Bit-Daten die korrekte Adressierung der Daten von größter Bedeutung.

Beispielsweise sieht die Zahl 123/456,00 gemäß der IEEE-754-Norm für 32-Bit-Gleitkommazahlen einfacher Genauigkeit wie folgt aus:

![Bild 1](../../../en/adapterref/iobroker.modbus/img/img1.png)

Die Auswirkungen unterschiedlicher Byte-Reihenfolgen sind erheblich. Beispielsweise kann die Reihenfolge der 4 Datenbytes, die 123456,00 darstellen, in einem `B A D C` Diese Sequenz wird als „Byte-Swap“ bezeichnet. Bei der Interpretation als IEEE-744-Gleitkommadatentyp ergibt sich jedoch ein ganz anderes Ergebnis:

![Bild 2](../../../en/adapterref/iobroker.modbus/img/img2.png)

Die Anordnung gleicher Bytes in einer „CDAB“-Sequenz wird als „Worttausch“ bezeichnet. Auch hier weichen die Ergebnisse drastisch vom ursprünglichen Wert von 123456,00 ab:

![Bild 3](../../../en/adapterref/iobroker.modbus/img/img3.png)

Darüber hinaus beides `byte swap` und ein `word swap` würde im Wesentlichen die Reihenfolge der Bytes komplett umkehren, um ein weiteres Ergebnis zu erzielen:

![Bild 4](../../../en/adapterref/iobroker.modbus/img/img4.png)

Bei der Verwendung von Netzwerkprotokollen wie Modbus muss selbstverständlich genau darauf geachtet werden, in welcher Reihenfolge die Bytes im Speicher übertragen werden, die sogenannte „Byte-Reihenfolge“.

### Byte-Reihenfolge bestimmen

Das Modbus-Protokoll selbst ist gemäß der Modbus Application Protocol Specification, V1.1.b, als „Big-Endian“-Protokoll deklariert:

**Modbus verwendet eine „Big-Endian“-Darstellung für Adressen und Datenelemente. Das bedeutet, dass bei der Übertragung einer numerischen Größe, die größer als ein Byte ist, das höchstwertige Byte zuerst gesendet wird.**

Big-Endian ist das am häufigsten verwendete Format für Netzwerkprotokolle – so häufig, dass es auch als „Netzwerkordnung“ bezeichnet wird.

Da das Modbus-RTU-Nachrichtenprotokoll Big-Endian ist, muss für den erfolgreichen Austausch eines 32-Bit-Datentyps über eine Modbus-RTU-Nachricht die Byte-Reihenfolge von Master und Slave berücksichtigt werden. Viele RTU-Master- und Slave-Geräte ermöglichen die Auswahl der Byte-Reihenfolge, insbesondere bei softwaresimulierten Einheiten. Es muss lediglich sichergestellt werden, dass beide Einheiten auf dieselbe Byte-Reihenfolge eingestellt sind.

Grundsätzlich bestimmt die Familie des Mikroprozessors eines Geräts dessen Byte-Reihenfolge (Endianness). Typischerweise findet man Big-Endian (das höherwertige Byte wird zuerst gespeichert, gefolgt vom niederwertigen) bei CPUs mit Motorola-Prozessor. Little-Endian (das niederwertige Byte wird zuerst gespeichert, gefolgt vom höherwertigen) findet man hingegen üblicherweise bei CPUs mit Intel-Architektur. Welcher der beiden Stile als „rückständig“ gilt, ist Ansichtssache.

Sind Byte-Reihenfolge und Byte-Reihenfolge jedoch nicht konfigurierbar, müssen Sie die Interpretation des Bytes festlegen. Dies kann durch Anfordern eines bekannten Gleitkommawertes vom Slave erfolgen. Wird ein unmöglicher Wert zurückgegeben, z. B. eine Zahl mit einem zweistelligen Exponenten, muss die Byte-Reihenfolge höchstwahrscheinlich angepasst werden.

### Praktische Hilfe

Die FieldServer Modbus RTU-Treiber bieten verschiedene Funktionsoperationen zur Verarbeitung von 32-Bit-Ganzzahlen und 32-Bit-Gleitkommazahlen. Wichtiger noch: Diese Funktionsoperationen berücksichtigen alle möglichen Byte-Sequenzierungen. Die folgende Tabelle zeigt die FieldServer-Funktionsoperationen, die zwei benachbarte 16-Bit-Register in einen 32-Bit-Ganzzahlwert kopieren.

| Funktionsschlüsselwort | Tauschmodus          | Quellbytes      | Zielbytes |
| ---------------------- | -------------------- | --------------- | --------- |
| 2.i16-1.i32            | N / A                | \[ ab ] \[ cd ] | \[ abcd ] |
| 2.i16-1.i32-s          | Byte- und Worttausch | \[ ab ] \[ cd ] | \[ dcba ] |
| 2.i16-1.i32-sb         | Byte-Tausch          | \[ ab ] \[ cd ] | \[ badc ] |
| 2.i16-1.i32-sw         | Worttausch           | \[ ab ] \[ cd ] | \[ cdab ] |

Die folgende Tabelle zeigt die FieldServer-Funktionsschritte, die zwei benachbarte 16-Bit-Register in einen 32-Bit-Gleitkommawert kopieren:

| Funktionsschlüsselwort | Tauschmodus          | Quellbytes      | Zielbytes |
| ---------------------- | -------------------- | --------------- | --------- |
| 2.i16-1.ifloat         | N / A                | \[ ab ] \[ cd ] | \[ abcd ] |
| 2.i16-1.ifloat-s       | Byte- und Worttausch | \[ ab ] \[ cd ] | \[ dcba ] |
| 2.i16-1.ifloat-sb      | Byte-Tausch          | \[ ab ] \[ cd ] | \[ badc ] |
| 2.i16-1.ifloat-sw      | Worttausch           | \[ ab ] \[ cd ] | \[ cdab ] |

Die folgende Tabelle zeigt die FieldServer-Funktionsschritte, die einen einzelnen 32-Bit-Gleitkommawert in zwei benachbarte 16-Bit-Register kopieren:

| Funktionsschlüsselwort | Tauschmodus          | Quellbytes      | Zielbytes      |
| ---------------------- | -------------------- | --------------- | -------------- |
| 1.float-2.i16          | N / A                | \[ ab ] \[ cd ] | \[ ab ]\[ cd ] |
| 1.float-2.i16-s        | Byte- und Worttausch | \[ ab ] \[ cd ] | \[ dc ]\[ ba ] |
| 1.float-2.i16-sb       | Byte-Tausch          | \[ ab ] \[ cd ] | \[ ba ]\[ dc ] |
| 1.float-2.i16-sw       | Worttausch           | \[ ab ] \[ cd ] | \[ cd ]\[ ab ] |

Angesichts der verschiedenen FieldServer-Funktionsschritte hängt die korrekte Verarbeitung von 32-Bit-Daten von der Auswahl des richtigen Schritts ab. Beobachten Sie das folgende Verhalten dieser FieldServer-Funktionsschritte bei dem bekannten einfachgenauen Dezimal-Gleitkommawert 123456,00:

| 16-Bit-Werte  | Funktionsverschiebung | Ergebnis  | Funktionsverschiebung | Ergebnis      |
| ------------- | --------------------- | --------- | --------------------- | ------------- |
| 0x2000 0x47F1 | 2.i16-1.float         | 123456.00 | 1.float-2.i16         | 0x2000 0x47F1 |
| 0xF147 0x0020 | 2.i16-1.float-s       | 123456.00 | 1.float-2.i16-s       | 0xF147 0X0020 |
| 0x0020 0xF147 | 2.i16-1.float-sb      | 123456.00 | 1.float-2.i16-sb      | 0x0020 0xF147 |
| 0x47F1 0x2000 | 2.i16-1.float-sw      | 123456.00 | 1.float-2.i16-sw      | 0x47F1 0x2000 |

Beachten Sie, dass unterschiedliche Byte- und Wortreihenfolgen die Verwendung der entsprechenden FieldServer-Funktion „move“ erfordern. Sobald die richtige Funktion ausgewählt ist, können die Daten in beide Richtungen konvertiert werden.

Von den zahlreichen Hexadezimal-zu-Gleitkomma-Umrechnern und -Rechnern im Internet ermöglichen nur wenige die Manipulation der Byte- und Wortreihenfolge. Ein solches Programm findet sich unter [www.61131.com/download.htm,](http://www.61131.com/download.htm) wo sowohl Linux- als auch Windows-Versionen heruntergeladen werden können. Nach der Installation wird das Programm als ausführbare Datei mit einer einzigen Benutzeroberfläche gestartet. Es zeigt den Dezimalwert 123456,00 wie folgt an:

![Bild 5](../../../en/adapterref/iobroker.modbus/img/img5.png)

Anschließend können Bytes und/oder Wörter vertauscht werden, um zu analysieren, welche potenziellen Endianness-Probleme zwischen Modbus RTU Master- und Slave-Geräten bestehen könnten.

## Export / Import von Registern

Mit der Export-/Importfunktion können Sie alle Registerdaten (nur eines Typs) in eine TSV-Datei (Tab-Separated Values) konvertieren und wieder zurück, um Daten einfach von einem Gerät auf ein anderes zu kopieren oder das Register in Excel zu bearbeiten.

Sie können Ihre Schemas mit anderen Benutzern in [modbus-templates](https://github.com/ioBroker/modbus-templates) teilen oder dort einige registrierte Schemas finden.

## Test

Im Ordner befinden sich einige Programme. `test` zum Testen der TCP-Kommunikation:

- Ananas32/64 ist ein Slave-Simulator (nur Register und Eingänge, keine Spulen und digitale Eingänge).
- RMMS ist ein Master-Simulator
- mod\_RSsim.exe ist ein Slave-Simulator. Möglicherweise benötigen Sie [das Microsoft Visual C++ 2008 SP1 Redistributable Package,](https://www.microsoft.com/en-us/download/details.aspx?id=5582) um ihn zu starten (aufgrund eines Side-by-Side-Fehlers).

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 9.8.0 (2026-12-19)
* (@GermanBluefox) The selected tab in the settings is visible again with the modern light theme of admin
* (@GermanBluefox, @Schimi1983) A device that does not answer is shown (@iobroker/modbus issue #45): any answer counts, also an exception, but not a timeout or the exceptions 0x0A/0x0B of a gateway whose device is off. With multiple device IDs every device gets the state `info.devices.<id>.connected`. `info.connection` is `false` only if no device answered in the poll cycle, also for a single device behind a gateway that is off. One warning when a device stops answering, one info when it answers again
* (@GermanBluefox) RTU (serial and RTU over TCP): an exception of the device (e.g. "Illegal data address") is reported at once and not after the read timeout
* (@LoPromise, @GermanBluefox) With the log level `silly` every Modbus frame is logged with what it means and the raw bytes, for all connection types, master and slave
* (@GermanBluefox) Updated `@iobroker/modbus` to 7.15.0

### 9.7.0 (2026-12-06)
* (@Schimi1983) README: quick start, common problems, the settings that were missing (e.g. multiple device IDs, max address gap, serving the data as TCP slave) and how to read single bits. The SSL section describes the certificate selection of the settings
* (@Schimi1983) Configuration: the role list of each register tab offers the roles that fit (on/off roles for coils and discrete inputs; number and text roles for registers, followed by the on/off roles for single bits). A new first row gets a fitting role instead of "level". A role that is set but not in the list stays visible and can still be imported in the TSV/CSV/JSON dialog
* (@Schimi1983) A formula of a register is prepared once and not again on every poll, which takes less time per poll. A formula with an error is reported once in the log and not on every poll
* (@Schimi1983) The states of the adapter itself get official roles: `info.pollTime`, `info.adapterStarts` and the read counters under `readNotify` get the role `value`. `info.adapterStarts` is read-only
* (@GermanBluefox) New data types "Double (Big Endian Word Swap)" (`doublesw`, the four registers in reverse order) and "Double (Big Endian Byte Swap)" (`doublesb`, the bytes of each register swapped) (issue #351)
* (@GermanBluefox) Data types in the README: the byte swap types (`uint32sb`, `int32sb`, `floatsb`) swap the bytes inside each register (`BBAADDCC`)
* (@GermanBluefox) Updated `@iobroker/modbus` to 7.14.0

### 9.6.0 (2026-12-05)
* (@GermanBluefox) Function code for writes per holding register: column "FC" (expert mode) with "FC6" or "FC16", for devices that take only one of them for some registers (issue #811)
* (@GermanBluefox) New option "Try the other function code if a write fails": a write that times out or is answered with ILLEGAL FUNCTION is sent once more with the other function code, which is then kept for the register until the restart (issue #811)
* (@GermanBluefox) "Do not use multiple registers": a value longer than one register is written completely. Only its first register was written
* (@Schimi1983) "Write interval" is kept between all writes. A write that came after the others were done was sent at once, and one that came while another write was on the way was sent at the same time
* (@GermanBluefox) Updated `@iobroker/modbus` to 7.13.0

### 9.5.2 (2026-12-05)
* (@Schimi1983) Device ID 0 is kept: it was changed to 1 when the configuration was saved, and the instance setting allows 0 to 255 now (issue #326)
* (@Schimi1983, @GermanBluefox) Updated `@iobroker/modbus` to 7.12.2: "Max address gap to combine" splits the read blocks also before a long register (e.g. a string). The gap was bridged, the block read registers that are not configured, and a device that does not have them rejected the whole block ("Illegal data address", issues #502, #581)
* (@GermanBluefox) Updated dependencies

### 9.5.1 (2026-11-28)
* (@Schimi1983, @GermanBluefox) Updated `@iobroker/modbus` to 7.12.1: a coil or holding register that is not polled keeps the written value after a write. The state was acknowledged with `null`, and a cyclic write of such a register stopped after the first write

## License
The MIT License (MIT)

Copyright (c) 2015-2026 Bluefox <dogafox@gmail.com>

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