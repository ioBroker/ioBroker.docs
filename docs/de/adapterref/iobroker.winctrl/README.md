---
chapters: {"pages":{"en/adapterref/iobroker.winctrl/README.md":{"title":{"en":"ioBroker.winctrl"},"content":"en/adapterref/iobroker.winctrl/README.md"},"en/adapterref/iobroker.winctrl/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.winctrl/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.winctrl/README.md
title: ioBroker.winctrl
hash: d3jTXB0JXt2N5KYS1YvPLjKd3CgTpx5V+00S3zc/d7w=
---
# ioBroker.winctrl

Steuern Sie einen Windows-PC von ioBroker aus über die separate Windows-Companion-Anwendung WinCtrl.

Dieser Adapter sendet konfigurierte Aktionsauslöser an den HTTP-Befehlsserver der Companion.
Die Windows-Companion führt die Aktion aus und gibt ihr Ergebnis an ioBroker zurück.
Aktionen können Blockly-Pläne auf Windows-Seite enthalten, zum Beispiel um eine Anwendung zu starten, ein Fenster zu steuern, Tastatureingaben zu senden oder einen Mediaplayer zu bedienen.

## Projektstatus

Version 0.0.3 ist eine öffentliche Testveröffentlichung.

## Anforderungen

- Node.js 22.19.0 oder neuer, wie in der package.json dieses Adapters angegeben.
- Eine ioBroker-Installation, die mit den Abhängigkeiten des Adapters kompatibel ist.
- Laden Sie die Windows-Companion-Anwendung herunter: [WinCtrl Companion v0.0.3](https://github.com/ZockerFloh7/winctrl-companion/releases/download/v0.0.3/WinCtrl-0.0.3-windows-x64.exe).
- Netzwerkzugriff vom ioBroker-Host auf den Port des Windows-Befehlsservers.
- Ein konfiguriertes Token für den Befehlsserver.

Der Adapter kann auf einer anderen Maschine als der Windows-PC laufen, einschließlich eines ioBroker-Containers. Konfigurieren Sie die erreichbare IP-Adresse oder den Hostnamen des Windows-PCs. Verwenden Sie 127.0.0.1 nur, wenn der Befehlsserver tatsächlich über die Loopback-Schnittstelle des Adapter-Hosts erreichbar ist.

## Windows-Companion vorbereiten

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
3. Öffnen Sie die Einstellungen der Adapter-Instanz und konfigurieren Sie die Verbindung.

Installieren Sie das Update-ZIP der Windows-Anwendung nicht als ioBroker-Adapterpaket.

## Instanzeinstellungen

| Einstellung | Bedeutung                                                               |
| ----------- | ----------------------------------------------------------------------- |
| clientIp    | IP-Adresse oder Hostname des Windows-PCs, ohne http\://, Port oder Pfad |
| Hafen       | TCP-Port des Befehlsservers; Standard 8085                              |
| Token       | Das exakte Token, das in der Windows-Companion konfiguriert ist         |

Der Adapter verwendet HTTP GET und sendet das Token als Authorization: Bearer-Header. Geben Sie das Token nicht in Befehlswerten oder Auslösernamen an.

## Datenpunkte

Ersetzen Sie winctrl.0 bei Bedarf durch Ihre tatsächliche Instanz-ID.

| Datenpunkt      | Typ             | Beschreibbar | Bedeutung                                                                         |
| --------------- | --------------- | ------------ | --------------------------------------------------------------------------------- |
| Befehl          | Zeichenkette    | Ja           | Auszuführender Aktionsauslöser, z. B. netflix oder /media/pause                   |
| Status          | Nummer          | NEIN         | 0 = fehlgeschlagen, 1 = Anfrage läuft, 2 = erfolgreich                            |
| response        | Zeichenkette    | NEIN         | Rückgabewert der Aktion bei Erfolg, andernfalls eine Diagnosemeldung              |
| httpStatus      | Nummer          | NEIN         | HTTP-Antwortcode; 0, wenn kein Antwortcode erfasst wurde                          |
| lastError       | Zeichenkette    | NEIN         | Letzter Ausführungsfehler; wird zurückgesetzt, wenn eine neue Ausführung beginnt  |
| lastCommand     | Zeichenkette    | NEIN         | Zuletzt normalisierter Auslöser, der zum Senden vorbereitet wurde                 |
| Info-Verbindung | boolescher Wert | NEIN         | Letztes beobachtetes Ergebnis der Erreichbarkeits- bzw. Authentifizierungsprüfung |

httpStatus = 0 kann auch auftreten, bevor eine Anfrage gesendet wird, etwa wenn die Validierung des Auslösers fehlschlägt. Es ist kein ausschließlicher Hinweis auf ein Netzwerk-Timeout.

## Aktion ausführen

Schreiben Sie einen Auslöser mit ack=false auf winctrl.0.command.

Beispiel mit dem JavaScript-Adapter von ioBroker:

```javascript
setState('winctrl.0.command', 'netflix', false);
```

Der Adapter normalisiert den Auslöser zu /netflix. Während er auf die HTTP-Antwort wartet, setzt er status auf 1. Bei Erfolg setzt er status auf 2, bei Fehler auf 0. Lesen Sie response für den Rückgabetext der Aktion. Ein explizit zurückgegebener leerer String bleibt leer und wird nicht durch OK ersetzt.

Verwenden Sie den Rückgabewert-Block der Windows-Companion, um aus ihrem Blockly-Plan ein Ergebnis zu liefern. Das Schreiben eines Befehls ist nur eine Ausführungsanforderung. Der bestätigte Befehlswert belegt nicht, dass die Aktion erfolgreich war. Prüfen Sie status, response und lastError.

## Ausführungsverhalten und Grenzen

- Ausführungsanfragen haben ein festes Timeout von 600 Sekunden, einschließlich des Lesens des Antworttexts.
- Diese Grenze gilt auch für ansonsten intakte, lang laufende Windows-Aktionen.
- Ein Timeout oder das Herunterfahren des Adapters garantiert nicht, dass eine Windows-Aktion gestoppt wurde.
- Fehlgeschlagene Anfragen werden nicht automatisch wiederholt, um doppelte Ausführungen zu vermeiden.
- Pro Adapter-Instanz wird jeweils nur eine Ausführungsanfrage bearbeitet. Weitere Befehle, die eingehen, während die Instanz beschäftigt ist, werden mit einer Warnung im Log abgelehnt und nicht in eine Warteschlange gestellt.
- Leiten Sie aus einem abgelehnten zusätzlichen Befehl kein Ergebnis aus den Datenpunkten der aktiven Anfrage ab. Diese Datenpunkte beschreiben weiterhin die aktive Anfrage.
- Eine Busy-Antwort von Windows (HTTP 409) lässt die neue Anfrage fehlschlagen, da sie nicht gestartet wurde.
- status = 1 bedeutet, dass dieser Adapter auf eine Antwort wartet. Es ist keine unabhängige Bestätigung des aktuellen Zustands des Windows-Workers.
- Nach einem Neustart während einer beobachteten laufenden Anfrage meldet der Adapter das vorherige Ergebnis als unbekannt. Er setzt die Beobachtung dieses Windows-Jobs nicht fort.
- /ping ist für Verbindungsprüfungen reserviert und kann nicht als Befehl gesendet werden.

## Verbindungsüberwachung

Eine Verbindungsprüfung läuft beim Start und danach alle 30 Sekunden. Ihr eigenes Timeout beträgt 4 Sekunden. Neue Prüfungen werden übersprungen, solange eine Ausführungsanfrage oder ein anderer Ping aktiv ist.

Die Companion sollte einen authentifizierten /ping-Endpunkt bereitstellen. Der Adapter erkennt dessen Pong-Antwort. Für ältere Companions ohne nativen Ping-Endpunkt unterstützt er zusätzlich eine bestimmte veraltete JSON-404-Antwort von WinCtrl. Beliebige HTTP-404-Antworten werden nicht akzeptiert.

info.connection ist die letzte Beobachtung, keine dauerhafte Verbindung und keine Garantie, dass die nächste Aktion erfolgreich sein wird. Ein Ausführungsfehler kann dazu führen, dass der Wert weiterhin true ist, wenn eine authentifizierte WinCtrl-Antwort empfangen wurde.

## Sicherheit

- HTTP ist unverschlüsselt: Token und Befehlsverkehr sind auf dem Übertragungsweg nicht geschützt.
- Verwenden Sie ein vertrauenswürdiges LAN oder VPN. Stellen Sie den Befehlsserver nicht über eine Portweiterleitung ins Internet bereit.
- Verwenden Sie die IP-Whitelist der Companion und passende Windows-Firewallregeln.
- Das Token-Feld ist maskiert und in protectedNative aufgeführt. Das bedeutet nicht, dass das gespeicherte Token durch diesen Adapter verschlüsselt wurde.
- Schützen Sie ioBroker-Backups und Konfigurationsdateien, die Zugangsdaten enthalten.
- Ersetzen Sie jedes Token, das versehentlich in einem Log, Screenshot, Repository oder einer Support-Anfrage weitergegeben wurde.
- Aktionen können Anwendungen starten, Eingaben senden und Fenster schließen. Prüfen Sie Pläne, bevor Sie sie aktivieren. Das Schließen von Fenstern kann sich auf nicht gespeicherte Arbeit auswirken.

## Fehlerbehebung

| Symptom                                 | Überprüfen                                                                                                                                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Token in den Instanzeinstellungen fehlt | Geben Sie das Companion-Token in den Adapter-Einstellungen ein und speichern Sie es.                                                                                           |
| HTTP 401 oder 403                       | Prüfen Sie sowohl das Token als auch die IP-Whitelist des Windows-Companions. Der aktuelle Adapter verwendet für diese Antwortcodes eine allgemeine Authentifizierungsmeldung. |
| Unbekannte oder deaktivierte Aktion     | Prüfen Sie die Schreibweise des Triggers und ob die Windows-Aktion aktiviert ist.                                                                                              |
| HTTP 409                                | Eine andere Windows-Aktion läuft bereits; die neue Aktion wurde nicht gestartet.                                                                                               |
| Zeitüberschreitung der Anfrage          | Prüfen Sie die Verbindung und die Dauer der Aktion. Die Windows-Aktion läuft möglicherweise noch; versuchen Sie nicht blind, sie erneut auszuführen.                           |
| Ungültige JSON-Antwort                  | Prüfen Sie Host, Port und das kompatible Companion-Protokoll; stellen Sie sicher, dass die Anfrage WinCtrl erreicht.                                                           |
| Fenster nicht gefunden                  | Prüfen Sie den Titel und die Windows-Sitzung oder warten Sie, bis das Fenster verfügbar ist, bevor Sie es bedienen.                                                            |

## Entwicklung

Informationen für Mitwirkende finden Sie in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.winctrl/DEVELOPMENT.md).

Fehlerberichte reichen Sie im Issue-Tracker des Repositorys ein. Fügen Sie niemals Tokens in Berichte ein.

## Changelog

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