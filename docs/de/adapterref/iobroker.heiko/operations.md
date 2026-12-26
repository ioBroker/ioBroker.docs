---
chapters: {"pages":{"de/adapterref/iobroker.heiko/README.md":{"title":{"de":"ioBroker.heiko"},"content":"de/adapterref/iobroker.heiko/README.md"},"de/adapterref/iobroker.heiko/guide.md":{"title":{"de":"HEIKO · Einrichtung und Fehlerhilfe"},"content":"de/adapterref/iobroker.heiko/guide.md"},"de/adapterref/iobroker.heiko/controls.md":{"title":{"de":"Steuerungen und State-Semantik"},"content":"de/adapterref/iobroker.heiko/controls.md"},"de/adapterref/iobroker.heiko/operations.md":{"title":{"de":"Installation und Betrieb"},"content":"de/adapterref/iobroker.heiko/operations.md"},"de/adapterref/iobroker.heiko/validation.md":{"title":{"de":"Validierung und Belege"},"content":"de/adapterref/iobroker.heiko/validation.md"}}}
---
# Installation und Betrieb

[English](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/operations.md) | [Deutsch](/#/docs/adapterref/iobroker.heiko/operations.md)

Diese Anleitung behandelt Installation und Betrieb des ioBroker-Adapters.

## Installation über Admin

Im gewählten Repository nach **heiko** suchen. Erst nach der Aufnahme in diesen Katalog ist die Installation dort möglich. Vor dem Start Bindeadresse, Port, Weiterleitung und Rohdatenspeicherung prüfen. Bei einem Update die bestehende Instanz behalten. [Schnellstart](/#/adapters/heiko#schnellstart)

## W600-Bridge konfigurieren

Paketvorgaben: Bridge aktiviert, Listener `0.0.0.0:8899`, Upstream-Weiterleitung an `www.myheatpump.com:18899` deaktiviert, lokales Auto-ACK deaktiviert, direkte W600-Schreibzugriffe deaktiviert, Rohframe-Aufbewahrung deaktiviert, Cloud-API deaktiviert und Cloud-Schreibzugriffe deaktiviert.

Das W600 ist TCP-Client und initiiert die Verbindung zum ioBroker-Listener. Der Adapter öffnet die ausgehende Verbindung zum konfigurierten Upstream. Für einen lokalen Test an Loopback binden. Bei einer Installation Bind-Adresse und Firewall vor dem Start prüfen; den Listener nicht im öffentlichen Internet verfügbar machen. Ein reines Dokumentationsbeispiel ist Adapter `192.0.2.10:8899` und W600 `192.0.2.20`; diese Adressen sind für Beispiele reserviert.

Nur erforderliche Verbindungen erlauben: W600 zum Adapter-Listener und bei aktivierter Weiterleitung den ioBroker-Host zu `www.myheatpump.com`, TCP-Port `18899`. Aktiviertes Upstream-Forwarding leitet Datenblöcke in beide Richtungen unverändert weiter und dekodiert eine passive Kopie, einschließlich herstellerseitiger CMD05-Frames. `directWritesEnabled` und `cloudWritesEnabled` steuern nur vom Adapter initiierte Schreibzugriffe; sie filtern keine weitergeleiteten Daten und sind keine Firewall-Regeln. Bei `autoAckWithoutUpstream=true` werden gültige CMD01-/CMD02-Frames lokal bestätigt, wenn der Upstream nicht verfügbar ist, sowohl bei absichtlicher Deaktivierung als auch bei Verbindungsabbruch. Lokale ACKs emulieren weder Cloud noch App. Die lokale Integrationssuite prüfte Bridge-Datenstrom und ACK-Verhalten mit Loopback-Fixtures, nicht mit einem Live-Upstream oder physischen W600.

## Instanzen und Sitzungen

Eine Bridge-Instanz pro Wärmepumpe verwenden und für jede Instanz auf demselben Host einen eigenen Listen-Port festlegen. Jedes W600 auf Host und Port seiner Instanz konfigurieren. Telemetrie mehrerer W600-Clients kann denselben Instanz-Namensraum nutzen; direkte Schreibzugriffe werden nur bei genau einer aktiven W600-Sitzung angenommen und bei Mehrdeutigkeit abgewiesen. Nach einer Wiederverbindung aktualisiert der erste erkannte CMD01- oder CMD02-Frame die Direkt-Schreibbereitschaft.

`bridge.activeClients`, `info.connection`, `info.bridgeListening`, `meta.last_seen` und `bridge.upstreamConnected` zeigen verschiedene Teile des Verbindungspfads. Ein TCP-Socket allein belegt weder aktuelle Telemetrie noch einen aktiven Upstream. Bedingungen für direkte und Cloud-Schreibzugriffe stehen unter [Steuerungen](/#/docs/adapterref/iobroker.heiko/controls.md).

## Backup, Update, Rollback und Entfernung

Vor einem Update:

1. Ein wiederherstellbares ioBroker-Backup erstellen und die Konfiguration der `heiko`-Instanz dokumentieren.
2. Das vorherige Adapterpaket aufbewahren und die installierte Version notieren.
3. Skripte und Aliase anhand der [ID-Tabelle](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/en/migration.md) auf `confirmedSettings.*` umstellen. Alte Messreihen bleiben unter der bisherigen ID.
4. Das Update in Admin installieren und die Konfiguration vor dem Start prüfen.

Die Aktivierung des Updates startet den Adapter neu und unterbricht W600-/Upstream-Verbindungen kurz. Diese Unterbrechung einplanen; nicht den gesamten ioBroker-Controller neu starten. Eine Mapping-Schema-Aktualisierung kann alte Telemetrie leeren, bis neue gültige Frames eintreffen. Nach dem Update Instanzgesundheit, Listener, W600-Verbindung, Telemetrieaktualität und Upstream getrennt prüfen. Abhängige Skripte und Steuerungen vor dem Fortsetzen von Automationen kontrollieren.

Für eine Rückkehr die Sicherung der vorherigen Version samt Instanzkonfiguration wiederherstellen und die genannten Zustände prüfen. Die Rückkehr wurde nicht am Gerät getestet.

Vor der Entfernung den W600-/Netzwerkpfad wiederherstellen, der vor der lokalen Bridge verwendet wurde, falls die Wärmepumpe für ihre MyHeatPump-Verbindung von diesem Adapter abhängt. Danach Instanz stoppen/deaktivieren und abhängige Skripte sowie Objektnutzer prüfen, bevor sie entfernt wird. Die Entfernung einer aktiven Bridge kann Telemetrie und App-Zugriff unterbrechen.

## Fehlersuche

| Symptom | Prüfung |
| --- | --- |
| `info.bridgeListening` ist false | Bridge-Aktivierung und Host/Port prüfen, Portbelegung kontrollieren und Adapterfehler ansehen. |
| Listener aktiv, aber `info.connection` false | Prüfen, ob das W600 als TCP-Client auf Host/Port dieser Instanz zeigt und sie über Routing/Firewall erreichen kann. |
| `info.connection` true, aber `meta.last_seen` veraltet | TCP-Verbindung ist keine aktuelle Telemetrie. Reglerdatenpfad, `diagnostics.realtimeUpdates` und Zeitstempel prüfen. |
| `bridge.upstreamConnected` ist false | `upstreamEnabled`, DNS/Netzwerkzugriff auf `www.myheatpump.com:18899`, `bridge.lastUpstreamError` und Wiederverbindungszähler prüfen. Lokales Auto-ACK ist standardmäßig aus und stellt keinen Cloud-/App-Zugriff her. |
| Messwerte fehlen oder sind null | `-99`, NaN, null und nicht endliche Werte bedeuten nicht verfügbar, nicht null. Optionale Sensoren gibt es nicht in jeder Konfiguration. |
| `control.directWriteReady` ist false | Prüfen, ob Direktschreiben aktiviert, genau eine W600-Sitzung aktiv und ein gültiger Frame-Kontext eingetroffen ist. Nach Wiederverbindung aktualisiert der erste erkannte CMD01- oder CMD02-Frame die Bereitschaft. |
| Cloud-Schreibzugriffe werden abgewiesen | Cloud-API-/Schreibfreigabe, `control.deviceOnline`, Geräteauswahl und bei Nutzung der W600-Bridge den Upstream prüfen. `control.available` allein beweist keinen Online-Status. |
| Eine Bridge funktioniert, die zweite kann nicht lauschen | Den Instanzen unterschiedliche Ports zuweisen und jedes W600 auf die vorgesehene Instanz zeigen lassen. |

`status.compressorDemand` ist abgeleitete Regleraktivität, keine Inverter-Startfreigabe oder Relaisrückmeldung. `status.compressorRunning` bildet `realtime.Frequency > 0` gemäß gemeldetem Wert ab. Keiner der States ist ein elektrischer Nachweis oder eine Sicherheits-/Steuerintegritätsprüfung.

## Anonymisierte Diagnosedaten

Für einen Supportbericht genügen Adapterversion, Node.js-/js-controller-/Admin-Versionen, betroffene Objekt-IDs und boolesche Werte, relatives Alter von `meta.last_seen` und eine anonymisierte Fehlerkategorie. Vor dem Teilen Benutzernamen, Kennwörter, Cloud-Tokens, Geräte-IDs, Seriennummern, MAC-Adressen, private Hostnamen/-IP-Adressen, genaue Pfade, Roh-Hex, vollständige Logs und haushaltsbezogene Telemetrie entfernen.

`retainRawFrames=false` unterdrückt rohe Frame-/Diagnose-Payloads, bereinigt Roh-/Payload-Felder in Schreibprotokollen und leert gespeicherte Frame-/CMD05-Historie. Strukturierte Telemetrie sowie vom Bediener eingegebenes `command.rawHex` und dessen Ergebnis fallen nicht darunter und bleiben vertraulich. Exporte auch bei deaktivierter Rohframe-Aufbewahrung prüfen.