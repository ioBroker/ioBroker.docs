---
chapters: {"pages":{"en/adapterref/iobroker.snapmaker-u1/README.md":{"title":{"en":"ioBroker.snapmaker-u1"},"content":"en/adapterref/iobroker.snapmaker-u1/README.md"},"en/adapterref/iobroker.snapmaker-u1/README-German.md":{"title":{"en":"ioBroker.snapmaker-u1"},"content":"en/adapterref/iobroker.snapmaker-u1/README-German.md"},"en/adapterref/iobroker.snapmaker-u1/docs/spoolman.md":{"title":{"en":"Native Spoolman integration"},"content":"en/adapterref/iobroker.snapmaker-u1/docs/spoolman.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.snapmaker-u1/docs/spoolman.md
title: Native Spoolman-Integration
hash: P5zmcZwTPeTQjapJLdx5eWsGBIbNlbchM+oBTyw7ma4=
---
# Native Spoolman-Integration

Aktivieren Sie die optionale Integration und konfigurieren Sie die Basis-URL des Spoolman-Servers, z. B. `http://spoolman:7912/` ohne `/api/v1`. Der Adapter liest `GET api/v1/spool/{id}` für AFC-Lanes E0-E3. Weisen Sie Spulen in der bestehenden Klipper/AFC-Oberfläche zu; Änderungen werden beim nächsten Druckerabruf erkannt. Es werden keine Druckerbefehle, AFC-Zuweisungen oder Verbrauchsschreibvorgänge ausgeführt. AFC/Moonraker erfasst den Verbrauch weiterhin, um Doppelzählungen zu vermeiden.

## Konfiguration

| Einstellung                                 | Standard    | Bedeutung                                                                                                                                 |
| ------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Integration aktivieren                      | aus         | Nativen Dienst starten                                                                                                                    |
| Basis-URL                                   | leer        | HTTP(S)-Server, keine eingebetteten Zugangsdaten, keine Query- oder Fragment-Angaben                                                      |
| Leerzeichen aus der Status-ID entfernen     | 30 Sekunden | Aktualisierung der Gewichte, 5-3600 Sekunden; geänderte Lane-IDs umgehen den Cache. Bestehende konfigurierte Intervalle bleiben erhalten. |
| Warnung / Leer-Schwelle                     | 300 / 100 g | Streng unterhalb des Schwellenwerts; Leer muss kleiner als Warnung sein                                                                   |
| Wochentage Beginn / Ende                    | 7 / 22      | Montag bis Freitag Warnzeiten                                                                                                             |
| Wochenende Beginn / Ende                    | 10 / 20     | Samstag/Sonntag Warnzeiten                                                                                                                |
| Leer-Alarme auf das Zeitfenster beschränken | aus         | Kritische Alarme umgehen das Zeitfenster, entsprechend dem mitgelieferten Skript                                                          |
| Telegram aktiviert                          | aus         | Nur senden, während print\_stats.state printing ist                                                                                       |
| Telegram-Instanz                            | telegram.0  | Installierte Telegram-Adapterinstanz                                                                                                      |
| Telegram-Empfänger                          | leer        | Telegram-Benutzer, oder konfigurierte Empfänger, wenn leer                                                                                |

Die Zeitfensterstunden verwenden die Zeitzone des ioBroker-Hosts (z. B. Europe/Vienna), Bereich 0-24, Beginn inklusive und Ende exklusive. Zeitfenster über Mitternacht werden unterstützt; gleiche Grenzen bedeuten den ganzen Tag. Die Erkennungsverzögerung wird durch das Abrufintervall des Druckers bestimmt; die Aktualisierung über die API wird beim nächsten Druckerabruf ausgewertet, nachdem das Intervall abgelaufen ist.

Für eine schnelle Aktualisierung konfigurieren Sie sowohl das Abrufintervall des Druckers als auch das Aktualisierungsintervall von Spoolman (z. B. jeweils 5 Sekunden). Ein zuvor gespeichertes Spoolman-Intervall von 300 Sekunden wird durch die Aktualisierung des Adapters nicht automatisch geändert. HTTP-Anfragen und die Verarbeitungszeit der Zustände erhöhen die Verzögerung beim Abruf.

`apiConnected` zeigt den Zustand der nativen Überwachung an und ist keine unabhängige Prüfung des Spoolman-Servers, solange der Drucker offline ist. Ein fehlgeschlagener Druckerabruf macht ihn ungültig und setzt `druck_laeuft` zurück; Spulenzuweisungen, Gewichte und Benachrichtigungssperren bleiben erhalten. Eine Wiederverbindung erzwingt einen frischen API-Abruf. Ein ordnungsgemäßer Stopp des Adapters wartet auf die Schreibvorgänge für den Offline-Zustand. Nach einem abrupten Abbruch des Prozesses können gespeicherte Zustände veraltet bleiben; prüfen Sie daher auch `system.adapter.snapmaker-u1.0.alive`, wenn Sie die Verfügbarkeit anzeigen.

## Native Datenpunkte

Die Datenpunkte unter `snapmaker-u1.0.spoolman` (Instanznummer ersetzen) sind bestätigt und schreibgeschützt.

| Weg                                                        | Bedeutung                                                                                                                                                                                        |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| apiConnected                                               | Die native Überwachung hat einen erfolgreichen Spoolman-Snapshot und einen verfügbaren Drucker; false beim Start, bei Drucker- oder API-Fehlern und bei einem ordnungsgemäßen Stopp des Adapters |
| lastError / lastUpdate                                     | Fehler der nativen Integration / Zeitstempel des letzten erfolgreichen API-Abrufs                                                                                                                |
| warnzeit\_aktiv / druck\_laeuft                            | Warnzeitfenster / Druckflag                                                                                                                                                                      |
| aktiv.1 … aktiv.4                                          | Feste Zuordnung T0/E0 … T3/E3                                                                                                                                                                    |
| aktiv.N.active / extruder / lane / spool\_id               | Identität der Zuweisung                                                                                                                                                                          |
| aktiv.N.name / material / color                            | Filamentname, Material, color\_hex                                                                                                                                                               |
| aktiv.N.initial\_weight / used\_weight / remaining\_weight | Gramm; das API-Feld remaining\_weight ist maßgeblich                                                                                                                                             |
| aktiv.N.status                                             | INAKTIV, OK, WARN, LEER                                                                                                                                                                          |
| aktiv.N.warnung / alarm                                    | Benachrichtigung für diese Zuweisung übermittelt; bleibt über Neustarts erhalten                                                                                                                 |

Warn- und Kritisch-Sperren sind getrennt. Spulenwechsel oder Entladen setzen sie zurück; ein Gewicht bei oder über dem Warnschwellenwert aktiviert beide wieder. Druckstart und Öffnen des Zeitfensters werden bei jedem Druckerabruf anhand der zwischengespeicherten Gewichte ausgewertet. Fehlgeschlagene Telegram-Übermittlungen werden später erneut versucht; die Zustellung hängt von Telegram ab. Ein Prozessstopp zwischen Übermittlung und Speichern der Sperre kann zu einem Duplikat führen.

Fehlende oder archivierte Spulen, unbekannte Gewichte, unvollständige AFC-Telemetrie und API-Fehler behalten den vorherigen Steckplatz-Snapshot bei, setzen apiConnected=false und melden lastError. Unbekannte Gewichte lösen niemals Nullgewicht-Alarme aus. Alle vier Lanes werden vor der Veröffentlichung validiert. Prüfen Sie lastUpdate auf die Aktualität der Daten und info.connection auf die Verfügbarkeit des Druckers. Solange der Drucker offline ist, steht kein neuer Snapshot zur Verfügung. HTTP-Anfragen werden serialisiert, durch ein Timeout begrenzt und beim Entladen abgebrochen; neuere wartende Snapshots ersetzen veraltete Antworten.

## VIS-1-Migration und Abnahme

Der Adapter veröffentlicht Spoolman-Daten ausschließlich unter `snapmaker-u1.N.spoolman`. Binden Sie die drei VIS-HTML-Widgets direkt an diese nativen Datenpunkte. Die bisherigen Skriptpfade unter `0_userdata.0.3DDrucker.Spoolman` werden vom Adapter weder angelegt noch aktualisiert. Vorhandene Benutzerdaten werden nicht gelöscht.

1. Lassen Sie das bestehende Skript während des Vergleichs aktiv; native Telegram-Benachrichtigungen bleiben deaktiviert.
2. Vergleichen Sie alle vier nativen Steckplätze mit Spoolman. Testen Sie Zuweisungen, Gewichte, Material, Austausch, Aufheben einer Zuweisung, Ausfall und Wiederherstellung der API sowie den Neustart des Adapters.
3. Migrieren Sie die VIS-Widgets auf die nativen Datenpunkte des Adapters und verifizieren Sie alle drei Widgets.
4. Testen Sie native Telegram-Benachrichtigungen auf dem aktiven Server, während die Benachrichtigungen des alten Skripts deaktiviert sind: WARN, LEER, Leerlauf/Drucken, Zeitfenster, wiederholte Abrufe und Neustart.
5. Nach erfolgreicher Abnahme deaktivieren Sie das alte Skript manuell. Rollback: Deaktivieren Sie native Telegram-Benachrichtigungen, stellen Sie die vorherigen Widget-Bindungen wieder her und aktivieren Sie das Skript erneut.

Für die native Überwachung sind kein SSH, keine SQLite-Executable und kein klipper-moonraker-Adapter erforderlich.

## Entwicklung

Führen Sie npm ci, npm run check, npm run build, npm test und npm run lint aus. Die Tests verwenden simulierte HTTP- und ioBroker-State-APIs und senden niemals echte Benachrichtigungen. Die Hardware-Abnahme bleibt offen, bis die obige Checkliste abgeschlossen ist.

Geprüft gegen die [ioBroker-Anforderungen](https://github.com/ioBroker/ioBroker.repositories) und [Best Practices](https://www.iobroker.com/docs/dev/bestpractices.md): Adapter-Core-APIs, typisierte Objekte, Rollen und Einheiten, bestätigte Schreibvorgänge nur bei Änderungen, strukturierte Hierarchie, begrenzte HTTP-Anfragen, Bereinigung beim Entladen, kein direkter Datenbankzugriff. Siehe [Spoolman-API-Quellcode](https://github.com/Donkie/Spoolman/blob/master/spoolman/api/v1/spool.py) und die /docs Ihres Servers für API-Details.