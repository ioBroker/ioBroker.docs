---
chapters: {"pages":{"en/adapterref/iobroker.winctrl/README.md":{"title":{"en":"ioBroker.winctrl"},"content":"en/adapterref/iobroker.winctrl/README.md"},"en/adapterref/iobroker.winctrl/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.winctrl/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.winctrl/README.md
title: ioBroker.winctrl
hash: 4JHeSMVBjjFl65iKywyPREPxFEYMhTJH5AM4HwOaFGM=
---
# ioBroker.winctrl

Steuern Sie Windows-PCs von ioBroker aus über die separate Windows-Begleitanwendung WinCtrl.

Dieser Adapter sendet konfigurierte Aktionsauslöser an den HTTP-Befehlsserver der Companion.
Die Windows-Companion führt die Aktion aus und gibt ihr Ergebnis an ioBroker zurück.
Aktionen können Blockly-Pläne auf Windows-Seite enthalten, zum Beispiel um eine Anwendung zu starten, ein Fenster zu steuern, Tastatureingaben zu senden oder einen Mediaplayer zu bedienen.

Eine Adapterinstanz kann mehrere Windows-PCs steuern. Jeder PC hat eine eigene Adresse,
einen eigenen Port, ein eigenes Token und eigene Datenpunkte.

## Projektstatus

Die aktuelle Version ist 0.2.5. Das passende Windows-Companion finden Sie auf der [Seite mit den Companion-Releases](https://github.com/ZockerFloh7/winctrl-companion/releases).

## Anforderungen

- Node.js 22.19.0 oder neuer, wie in der package.json dieses Adapters angegeben.
- Eine ioBroker-Installation, die mit den Abhängigkeiten des Adapters kompatibel ist.
- Installieren Sie die Windows-Begleitanwendung von der [Seite mit den Versionen der Begleitanwendung](https://github.com/ZockerFloh7/winctrl-companion/releases) (WinCtrl Companion 0.1.2 oder neuer für die PC-Suche).
- Netzwerkzugriff vom ioBroker-Host auf den Befehlsserver-Port jedes PCs.
- Ein konfiguriertes Befehlsserver-Token auf jedem PC.

Der Adapter kann auf einer anderen Maschine als die Windows-PCs laufen, auch in einem ioBroker-Container.
Konfigurieren Sie die erreichbare IP-Adresse oder den Hostnamen jedes PCs. Verwenden Sie 127.0.0.1 nur dann,
wenn der Befehlsserver tatsächlich über die Loopback-Schnittstelle des Adapter-Hosts erreichbar ist.

## Eine Windows-Begleitanwendung vorbereiten

Führen Sie dies auf jedem PC durch:

1. Installieren und starten Sie die kompatible Windows-Anwendung WinCtrl.
2. Konfigurieren Sie die Adresse des Befehlsservers, den Port und ein neues Authentifizierungstoken.
3. Legen Sie eine Aktion an und weisen Sie einen Auslöser wie /netflix zu.
4. Aktivieren Sie die Aktion. Deaktivierte Aktionen können nicht über ihren HTTP-Auslöser aufgerufen werden.
5. Ist die IP-Whitelist der Companion aktiviert, erlauben Sie die Quell-IP, die für Ihren ioBroker-Host sichtbar ist. Das Authentifizierungstoken bleibt weiterhin erforderlich.
6. Testen Sie die Windows-Aktion lokal, bevor Sie sie von ioBroker aus auslösen.

Desktopautomatisierung erfordert die passende interaktive Windows-Sitzung. Aktionen funktionieren auf einem gesperrten Desktop, bei sicherheitsrelevanten Abfragen oder bei Anwendungen mit anderen Berechtigungsstufen möglicherweise nicht wie erwartet. Prüfen Sie jede Aktion auf dem vorgesehenen Windows-PC.

## Installieren Sie den Adapter

Für ein lokal erstelltes Entwicklungspaket:

1. Führen Sie npm pack im Quellverzeichnis des Adapters aus.
2. Installieren Sie die entstandene .tgz-Datei über den Installer für benutzerdefinierte Quellen in ioBroker Admin.
3. Eine Instanz erstellen.

Installieren Sie das Update-ZIP der Windows-Anwendung nicht als ioBroker-Adapterpaket.

## Einen PC hinzufügen

Die PCs werden im Reiter **Device Manager** ("Devices") in ioBroker hinzugefügt, nicht in den Instanzeinstellungen.
Öffnen Sie den Geräte-Reiter, klappen Sie die winctrl-Instanz auf und drücken Sie **Add PC**.

| Feld                     | Bedeutung                                                                     |
| ------------------------ | ----------------------------------------------------------------------------- |
| Name                     | Name, der in ioBroker angezeigt wird und als Präfix für die Datenpunkte dient |
| IP-Adresse oder Hostname | Adresse des Windows-PCs ohne http\://, Port oder Pfad                         |
| Hafen                    | TCP-Port des Befehlsservers; Standard 8085                                    |
| Token                    | Das exakte Token, das in der Windows-Companion konfiguriert ist               |

### PCs im Netzwerk suchen

Klicken Sie im Geräte-Tab auf **Search PCs** statt auf **Add PC**. Der Adapter fragt zuerst nach einem Netzwerk. Geben Sie Ihr LAN-Netzwerk ein, zum Beispiel `192.168.2` oder `192.168.2.0/24`. Anschließend sendet der Adapter eine UDP-Anfrage direkt an jede Adresse in diesem Netzwerk und listet jedes WinCtrl-Companion auf, das antwortet. Der Suchdialog enthält außerdem ein Feld **Search port (UDP)**. Es ist standardmäßig auf 8085 gesetzt und wird zusammen mit dem Netzwerk gespeichert. Verwenden Sie einen anderen Port nur dann, wenn die Suche auf einem anderen UDP-Port antwortet, zum Beispiel über eine Docker-Portzuordnung. Das Companion lauscht innerhalb von Windows immer auf UDP-Port 8085.
Wählen Sie anschließend einen PC aus der Liste, geben Sie dessen Token und optional einen Namen ein. Lassen Sie das Namensfeld leer, um den PC-Namen aus der Antwort zu verwenden. Adresse und Port stammen ebenfalls aus der Antwort. Das zuletzt verwendete Netzwerk und der Such-Port werden gespeichert.

Lassen Sie das Netzwerkfeld leer, um stattdessen eine Broadcast-Suche zu verwenden. Broadcast funktioniert nur,
wenn sich der ioBroker-Host im selben Netzwerksegment befindet. Bei Bridge-Netzwerken in Docker
geben Sie Ihr LAN-Netzwerk ein. Der direkte (Unicast-)Scan funktioniert über das Docker-NAT,
und Host-Netzwerk oder die Weiterleitung von UDP-Ports sind nicht nötig.

Die Suche benötigt:

- WinCtrl Companion 0.1.2 oder neuer (UDP-Erkennung, Befehlsserver gebunden an 0.0.0.0),
- eingehender UDP-Port 8085 ist in der Windows-Firewall auf dem PC erlaubt (die Installationsregel in WinCtrl Companion 0.1.3 oder neuer gilt für alle Netzwerkprofile; ältere Installationsprogramme gelten nur für private und Domänennetzwerke),
- für den Scan: das LAN-Netzwerk, das im Suchdialog eingegeben wird (ein /24 oder ein kleinerer Bereich;
  bis zu 1024 Adressen pro Suche).

Die Antwort enthält nur den Computernamen, den Port des Befehlsservers und die Version der Begleitanwendung.
Das Token wird bei der Suche nie übertragen; Sie müssen es immer selbst eingeben. Ist der Befehlsserver
an 127.0.0.1 gebunden, ist die Erkennung deaktiviert und der PC muss manuell hinzugefügt werden.

Jede Zeile in der Geräteliste zeigt den Verbindungsstatus. Die Aktionen einer Zeile sind
**Fetch the last screenshot**, **Edit settings** und **Remove**. Das Entfernen eines PCs löscht seine
Datenpunkte und den gespeicherten Screenshot.

Die Geräteliste wird im Zustand `winctrl.0.devices` gespeichert. Der Name wird zum Präfix der Datenpunkte:
Ein PC namens `Office` erhält die Datenpunkte `winctrl.0.office.*`. Nach dem Hinzufügen
ist keine Umbenennung möglich. Fügen Sie stattdessen einen neuen PC hinzu und entfernen Sie den alten.

### Aktualisierung von 0.0.x

Ältere Versionen speicherten einen PC in den Instanzeinstellungen. Beim ersten Start verschiebt der Adapter
diesen PC in die Geräteliste. Die alten Datenpunkte `winctrl.0.command` und so weiter werden
nicht mehr verwendet. Skripte müssen die neuen Pfade verwenden, zum Beispiel
`winctrl.0.<pc>.command`.

## Datenpunkte

Jeder PC hat einen eigenen Satz. Ersetzen Sie winctrl.0 durch Ihre Instanz-ID und `office` durch
den Gerätenamen in Kleinbuchstaben, wobei Leerzeichen durch Unterstriche ersetzt werden.

| Datenpunkt              | Typ                            | Beschreibbar | Bedeutung                                                                                |
| ----------------------- | ------------------------------ | ------------ | ---------------------------------------------------------------------------------------- |
| Info-Verbindung         | boolescher Wert                | NEIN         | true, solange mindestens ein konfigurierter PC auf die Verbindungsprüfung antwortet      |
| office.command          | Zeichenkette                   | Ja           | Auszulösende Aktion, z. B. netflix, /media/pause oder /text\_einfuegen?text=Hallo%20Welt |
| office.status           | Nummer                         | NEIN         | 0 = fehlgeschlagen, 1 = Anfrage läuft, 2 = erfolgreich                                   |
| office.response         | Zeichenkette                   | NEIN         | Rückgabewert der Aktion bei Erfolg, andernfalls eine Diagnosemeldung                     |
| office.httpStatus       | Nummer                         | NEIN         | HTTP-Antwortcode; 0, wenn kein Antwortcode erfasst wurde                                 |
| office.lastError        | Zeichenkette                   | NEIN         | Letzter Ausführungsfehler; wird zurückgesetzt, wenn eine neue Ausführung beginnt         |
| office.lastCommand      | Zeichenkette                   | NEIN         | Zuletzt normalisierter Auslöser, der zum Senden vorbereitet wurde                        |
| office.info.connection  | boolescher Wert                | NEIN         | Letztes beobachtetes Ergebnis der Erreichbarkeits- bzw. Authentifizierungsprüfung        |
| office.screenshot.fetch | boolescher Wert (Schaltfläche) | Ja           | Den letzten Screenshot jetzt von diesem PC abrufen                                       |
| office.screenshot.file  | Zeichenkette                   | NEIN         | Gespeicherter Screenshot im ioBroker-Dateispeicher, z. B. winctrl.0/office.png           |
| office.screenshot.time  | Nummer                         | NEIN         | Aufnahmezeitpunkt des gespeicherten Screenshots (ms seit Epoche)                         |
| office.screenshot.error | Zeichenkette                   | NEIN         | Letzter Fehler beim Abrufen des Screenshots; nach einem erfolgreichen Abruf leer         |

httpStatus = 0 kann auch auftreten, bevor eine Anfrage gesendet wird, etwa wenn die Validierung des Auslösers fehlschlägt. Es ist kein ausschließlicher Hinweis auf ein Netzwerk-Timeout.

## Aktion ausführen

Schreiben Sie einen Auslöser in den Befehlsdatenpunkt des PCs mit ack=false.

Beispiel mit dem JavaScript-Adapter von ioBroker:

```javascript
setState('winctrl.0.office.command', 'netflix', false);
```

Der Adapter normalisiert den Auslöser zu /netflix. Während er auf die HTTP-Antwort wartet, setzt er status auf 1. Bei Erfolg setzt er status auf 2, bei Fehler auf 0. Lesen Sie response für den Rückgabetext der Aktion. Ein explizit zurückgegebener leerer String bleibt leer und wird nicht durch OK ersetzt.

Verwenden Sie den Rückgabewert-Block der Windows-Companion, um aus ihrem Blockly-Plan ein Ergebnis zu liefern. Das Schreiben eines Befehls ist nur eine Ausführungsanforderung. Der bestätigte Befehlswert belegt nicht, dass die Aktion erfolgreich war. Prüfen Sie status, response und lastError.

### Parameter übergeben

Hängen Sie Parameter als Query-String an die Aktion an:

```javascript
setState('winctrl.0.office.command', '/text_einfuegen?text=Hallo%20Welt', false);
```

Lesen Sie im Windows-Befehl jeden Wert mit dem Block "Parameter" des Companions und demselben Namen aus, zum Beispiel `text`. Das Companion analysiert den Query-String; Details finden Sie in seiner README. Die normalisierte Aktion mit den Parametern wird in `lastCommand` gespeichert.

Für den Pfadteil gelten dieselben Regeln wie bisher: Buchstaben, Ziffern, `/`, `-` und `_`. `/ping` und `/screenshot/last` bleiben reserviert, auch mit Parametern.

Der Adapter sendet den Query-String an das Companion. Leerzeichen und Nicht-ASCII-Buchstaben funktionieren wie geschrieben, wenn sie in der Mitte eines Wertes stehen. Kodieren Sie Werte mit `encodeURIComponent`, wenn sie `&`, `#`, `%` oder Leerzeichen am Anfang oder Ende enthalten:

```javascript
const text = 'Hallo & Grüße';
setState('winctrl.0.office.command', `/text_einfuegen?text=${encodeURIComponent(text)}`, false);
```

## Screenshots

Erfordert WinCtrl Companion 0.0.4 oder neuer mit dem Block "Screenshot speichern" und dem
Endpunkt /screenshot/last. Ältere Begleitanwendungen antworten mit "does not support screenshots";
in diesem Fall aktualisieren Sie die Begleitanwendung auf dem PC.

1. Erstellen Sie eine Windows-Aktion, zum Beispiel mit dem Auslöser screenshot, die den Block
   "Screenshot speichern" verwendet.
2. Führen Sie sie wie üblich aus:

```javascript
setState('winctrl.0.office.command', 'screenshot', false);
```

Wenn die Aktion einen neuen Screenshot gespeichert hat, meldet die Begleitanwendung dies in ihrer Antwort.
Der Adapter lädt das Bild dann von /screenshot/last und speichert es im ioBroker-Dateispeicher als
winctrl.0/office.png (.jpg oder .bmp, je nach dem auf dem PC gewählten Format). Das geschieht, bevor der Status 2 wird,
sodass die Datei bereits aktualisiert ist, wenn ein Skript auf status = 2 reagiert. screenshot.file und screenshot.time
werden danach aktualisiert.

Drücken Sie screenshot.fetch oder verwenden Sie die Aktion im Geräte-Manager, um den letzten Screenshot manuell abzurufen,
zum Beispiel nach einem Neustart des Adapters. Fehler beim Abrufen werden in
screenshot.error gemeldet und ändern das Ergebnis der Aktion selbst nicht.

Lesen des Bildes in einem JavaScript-Adapter-Skript:

```javascript
on({ id: 'winctrl.0.office.screenshot.time', change: 'any' }, () => {
    const file = getState('winctrl.0.office.screenshot.file').val; // e.g. winctrl.0/office.png
    const [id, ...rest] = file.split('/');
    readFile(id, rest.join('/'), (error, data) => {
        if (error) {
            return log(`Screenshot: ${error}`, 'warn');
        }
        log(`Screenshot: ${data.length} bytes`);
    });
});
```

Das Bild wird immer überschrieben; es wird nur der letzte Screenshot jedes PCs aufbewahrt. Abrufe laufen nach
30 Sekunden ab, und Bilder mit mehr als 50 MB werden abgelehnt. /screenshot/last ist reserviert und kann nicht
als Befehl gesendet werden.

## Ausführungsverhalten und Grenzen

- Ausführungsanfragen haben ein festes Timeout von 600 Sekunden, einschließlich des Lesens des Antworttexts.
- Diese Grenze gilt auch für ansonsten intakte, lang laufende Windows-Aktionen.
- Ein Timeout oder das Herunterfahren des Adapters garantiert nicht, dass eine Windows-Aktion gestoppt wurde.
- Fehlgeschlagene Anfragen werden nicht automatisch wiederholt, um doppelte Ausführungen zu vermeiden.
- Pro PC wird jeweils eine Ausführungsanfrage bearbeitet. Befehle für denselben PC, die während der Bearbeitung
  eintreffen, werden mit einer Warnung im Log abgelehnt und nicht in die Warteschlange gestellt. Andere PCs sind nicht betroffen.
- Leiten Sie aus einem abgelehnten zusätzlichen Befehl kein Ergebnis aus den Datenpunkten der aktiven Anfrage ab. Diese Datenpunkte beschreiben weiterhin die aktive Anfrage.
- Eine Busy-Antwort von Windows (HTTP 409) lässt die neue Anfrage fehlschlagen, da sie nicht gestartet wurde.
- status = 1 bedeutet, dass dieser Adapter auf eine Antwort wartet. Es ist keine unabhängige Bestätigung des aktuellen Zustands des Windows-Workers.
- Nach einem Neustart während einer beobachteten laufenden Anfrage meldet der Adapter das vorherige Ergebnis als unbekannt. Er setzt die Beobachtung dieses Windows-Jobs nicht fort.
- /ping ist für Verbindungsprüfungen reserviert und kann nicht als Befehl gesendet werden.

## Verbindungsüberwachung

Beim Start wird eine Verbindungsprüfung ausgeführt, danach alle 30 Sekunden für jeden PC. Ihr eigenes Timeout
beträgt 4 Sekunden. Neue Prüfungen werden übersprungen, solange eine Ausführungsanfrage oder eine weitere
Prüfung desselben PCs aktiv ist.

Die Companion sollte einen authentifizierten /ping-Endpunkt bereitstellen. Der Adapter erkennt dessen Pong-Antwort. Für ältere Companions ohne nativen Ping-Endpunkt unterstützt er zusätzlich eine bestimmte veraltete JSON-404-Antwort von WinCtrl. Beliebige HTTP-404-Antworten werden nicht akzeptiert.

Der Instanz-Datenpunkt `info.connection` ist wahr, solange mindestens ein konfigurierter PC die Verbindungsprüfung beantwortet. Er ist falsch, wenn kein PC antwortet oder kein PC konfiguriert ist.

Der PC-Datenpunkt `info.connection` ist die letzte Beobachtung, keine dauerhafte Verbindung und keine Garantie dafür, dass die nächste Aktion erfolgreich sein wird. Ein Ausführungsfehler kann ihn trotzdem auf wahr belassen, wenn eine authentifizierte WinCtrl-Antwort empfangen wurde.

## Sicherheit

- HTTP ist unverschlüsselt: Token- und Befehlsverkehr sind während der Übertragung nicht geschützt.
- Verwenden Sie ein vertrauenswürdiges LAN oder VPN. Stellen Sie keinen Befehlsserver über eine Portweiterleitung im Internet bereit.
- Verwenden Sie die IP-Whitelist der Companion und passende Windows-Firewallregeln.
- Die Geräteliste, einschließlich jedes Tokens, wird im Datenpunkt `winctrl.0.devices` in der Objektdatenbank von ioBroker gespeichert. ioBroker-Administratoren und Adapter mit Zugriff auf Objekte können sie lesen. Sie ist nicht verschlüsselt. Schützen Sie ioBroker-Backups daher entsprechend, oder verwenden Sie für den Geräte-Manager einen eigenen ioBroker-Benutzer.
- Ersetzen Sie jedes Token, das versehentlich in einem Log, Screenshot, Repository oder einer Support-Anfrage weitergegeben wurde.
- Aktionen können Anwendungen starten, Eingaben senden und Fenster schließen. Prüfen Sie Pläne, bevor Sie sie aktivieren. Das Schließen von Fenstern kann sich auf nicht gespeicherte Arbeit auswirken.

## Fehlerbehebung

| Symptom                                                  | Überprüfen                                                                                                                                                                                                                                                                                                                               |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kein PC in der Geräteliste                               | Fügen Sie einen im Reiter "Devices" (Geräte) des Geräte-Managers hinzu.                                                                                                                                                                                                                                                                  |
| Die Suche findet keinen PC                               | Prüfen Sie, ob der Befehlsserver 0.0.0.0 verwendet, der PC sich im selben Netzwerk befindet, die Windows-Firewall UDP-Port 8085 erlaubt und Sie das richtige Netzwerk und den richtigen Such-Port eingegeben haben. Bei Bridge-Netzwerken in Docker geben Sie Ihr LAN-Netzwerk ein; Broadcast funktioniert über Docker-NAT hinweg nicht. |
| HTTP 401 oder 403                                        | Prüfen Sie sowohl das Token als auch die IP-Whitelist des Windows-Companions. Der aktuelle Adapter verwendet für diese Antwortcodes eine allgemeine Authentifizierungsmeldung.                                                                                                                                                           |
| Unbekannte oder deaktivierte Aktion                      | Prüfen Sie die Schreibweise des Triggers und ob die Windows-Aktion aktiviert ist.                                                                                                                                                                                                                                                        |
| HTTP 409                                                 | Eine andere Windows-Aktion läuft bereits; die neue Aktion wurde nicht gestartet.                                                                                                                                                                                                                                                         |
| Zeitüberschreitung der Anfrage                           | Prüfen Sie die Verbindung und die Dauer der Aktion. Die Windows-Aktion läuft möglicherweise noch; versuchen Sie nicht blind, sie erneut auszuführen.                                                                                                                                                                                     |
| Ungültige JSON-Antwort                                   | Prüfen Sie Host, Port und das kompatible Companion-Protokoll; stellen Sie sicher, dass die Anfrage WinCtrl erreicht.                                                                                                                                                                                                                     |
| Fenster nicht gefunden                                   | Prüfen Sie den Titel und die Windows-Sitzung oder warten Sie, bis das Fenster verfügbar ist, bevor Sie es bedienen.                                                                                                                                                                                                                      |
| screenshot.error: companion does not support screenshots | Aktualisieren Sie die WinCtrl-Companion-Anwendung auf dem PC.                                                                                                                                                                                                                                                                            |
| screenshot.error: no screenshot available                | Auf dem PC wurde noch keine Aktion mit dem Screenshot-Block ausgeführt.                                                                                                                                                                                                                                                                  |

## Entwicklung

Informationen für Mitwirkende finden Sie in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.winctrl/DEVELOPMENT.md).

Fehlerberichte reichen Sie im Issue-Tracker des Repositorys ein. Fügen Sie niemals Tokens in Berichte ein.

## Changelog
### 0.2.5

- (ZockerFloh7) Command data point supports trigger parameters, e.g. `/text_einfuegen?text=Hallo%20Welt`.
- (ZockerFloh7) PC search accepts a custom name and a custom UDP search port.
- (ZockerFloh7) Added unit tests for the PC search flow and device data point creation.

### 0.2.4

- (ZockerFloh7) PC search now uses the adapter's own timers. Documentation for PC search with Docker and Windows Firewall is corrected.

### 0.2.3

- (ZockerFloh7) PC search can be started again without changing the remembered network.

### 0.2.2

- (ZockerFloh7) Instance connection state: `info.connection` is now true while at least one configured PC answers.

### 0.2.1

- (ZockerFloh7) PC search without broadcast: enter a network (for example 192.168.2) in the search dialog. The adapter then queries each address directly over UDP. This also works when ioBroker runs in Docker with bridge networking. The last network is remembered.

### 0.2.0

- (ZockerFloh7) Search PCs in the local network: the device manager sends a UDP probe on port 8085, lists every WinCtrl companion that answers and adds the selected PC. The token is still entered by hand. Requires WinCtrl Companion 0.1.2 or newer, a command server on 0.0.0.0 and inbound UDP port 8085 in Windows Firewall.

### 0.1.0

- (ZockerFloh7) Multiple Windows PCs per instance: add, edit and remove PCs in the device manager. Each PC gets its own data points and its own screenshot file. The PC from the old instance settings is taken over automatically.

### 0.0.7

- (ZockerFloh7) Compact mode is supported (`common.compact: true`). The adapter can run inside the js-controller process and needs less memory.

### 0.0.6

- (GermanBluefox) Screenshots: fetched automatically after an action that took one, or manually with screenshot.fetch, and stored in the ioBroker file storage. This requires WinCtrl Companion 0.0.4 or newer; older companions answer with "does not support screenshots".
- (@GermanBluefox) The port of the Windows client (`native.port`) is no longer listed by js-controller 8 as a port used by the instance (`common.declareUsedResources: false`)

### 0.0.5

- (ZockerFloh7) Translated state names, descriptions and log messages to English.
- (ZockerFloh7) Moved development notes to DEVELOPMENT.md.
- (ZockerFloh7) Fixed responsive widths in the admin configuration.

### 0.0.4

- (ZockerFloh7) Updated dependencies, metadata and CI configuration for ioBroker repository submission.
- (ZockerFloh7) Configured npm trusted publishing.

### 0.0.3 — public test release

- Token-authenticated HTTP action requests.
- Execution status and returned values.
- Connection monitoring and separate HTTP/error diagnostic data points.
- Fixed execution-request timeout and basic automated checks.

Older entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 ZockerFloh7 <zockerfloh7@posteo.de>

See [LICENSE](https://github.com/ZockerFloh7/ioBroker.winctrl/blob/main/LICENSE) for the full license text.