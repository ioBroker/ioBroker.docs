---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md
title: Abhängigkeitssicherheit: 0.10.110
hash: CsGyr97ukEAPY/X+EI4hSGYm4bCTiZWDuyG4Ex0yOi0=
---
# Abhängigkeitssicherheit: 0.10.110

Prüfdatum: 2026-11-17. Diese Version ist ein Testkandidat und keine abgeschlossene Hardwarevalidierung oder Freigabe für das ioBroker-Repository.

## Änderungen

Die alte SDK-Version bleibt als mitgelieferter Quellcode erhalten, da die aktuelle Upstream-Version 1.0 alpha die XML-Protokolle entfernt, die ältere Roboter benötigen. Ein direktes Upgrade würde die Unterstützung dieser Modelle entfernen. Die ursprünglichen Lizenzen und Quellenangaben bleiben unter vendor und THIRD\_PARTY\_NOTICES.md erhalten.

Der Adapter deklariert nun seine tatsächlichen Abhängigkeiten direkt, unter anderem:

| Komponente                        | Gewählte Version |
| --------------------------------- | ---------------- |
| Axios                             | 1.21.1           |
| @xmldom/xmldom                    | 0.9.12           |
| @cypress/request, ersetzt request | 4.0.1            |
| ws                                | 8.23.0           |
| Mocha, nur für die Entwicklung    | 12.0.3           |

Der native Canvas-Rasterrenderer wird von diesem Adapter nicht verwendet und ist im mitgelieferten Quellcode deaktiviert. Der SVG-Renderer des Adapters sowie die rohen Karten- und Raumgeometriedaten bleiben erhalten. Dadurch entfallen der frühere optionale Installer für native Canvas und seine Archivabhängigkeit aus der Laufzeitinstallation dieses Adapters.

Ein nur für die Entwicklung gültiges Override fixiert aktualisierte Versionen von glob, minimatch und node-forge für die Testwerkzeuge. Die Laufzeitkorrekturen hängen nicht von diesen Overrides ab. Ein Prototyp mit Overrides und npm-shrinkwrap wurde verworfen, nachdem eine saubere Installation beim Verbraucher erneut die alten Abhängigkeiten ausgewählt hatte. Eine shrinkwrap-Datei wird nicht mitgeliefert.

## Nachweis

- Ursprüngliche Laufzeitprüfung: 15 betroffene Paketeinträge, davon 3 als kritisch eingestuft. Diese Zahlen umfassen indirekte bzw. aggregierte Einträge und sind keine 15 nachgewiesenen Exploits im Adapter.
- Aktualisierter Entwicklungsbaum: npm audit meldet keine Schwachstellen.
- Frische Installation beim Verbraucher aus dem gepackten Adapter, ohne Entwicklungsabhängigkeiten und ohne Overrides beim Verbraucher: npm audit meldet keine Schwachstellen.
- Die aktualisierten Laufzeitmodule werden innerhalb der Installation beim Verbraucher aufgelöst, nicht aus dem Entwicklungsarbeitsbereich.
- 50 Verhaltens- und Protokolltests sind erfolgreich, darunter echte XML-Konvertierung, lokale BOSH-POSTs, WebSocket-Stanzas, das Abweisen von CDATA-Injektionen und die Behandlung von HTTP-Weiterleitungen.
- Der Modell-Routing-Test behält die Routen für DEEBOT 900, das ältere XMPP/N79 und das moderne T30 bei. Die Host-Kennung ist in diesem Offline-Test synthetisch; er belegt die Verfügbarkeit der Module und das Routing, nicht die Verbindung zu Robotern oder zur Cloud.
- Paketprüfung: 50 Prüfungen erfolgreich. Lokale Zeitüberschreitungen beim Herunterladen des Schemas waren vorübergehend; das offizielle Schema wurde zusätzlich unabhängig validiert.

## Verbleibende Prüfungen vor der Veröffentlichung

Den neuen GitHub-Workflow gegen 0.10.110 ausführen, einschließlich des Tests mit echtem Controller-Start und des Tests zum Aufbau der Transportschicht. Anmeldung am Konto, Karten, Raum- und Individualbereichsbefehle sowie Stationsberichte auf echten Robotern bestätigen, insbesondere bei Luna und Sky. Der frühere grüne Workflow deckte 0.10.109 ab, nicht diese Änderungen.

Der Verbrauchertest installiert mit npm --ignore-scripts, um das JavaScript-Paket zu prüfen und auszuführen, ohne nicht zugehörige Installationsskripte des Hosts. Die eigentliche Installation und der Start des ioBroker-Adapters werden separat durch den GitHub-Integrationstest abgedeckt.

Die Ergebnisse der Audits hängen von den Sicherheitshinweisen der Registry zum Prüfdatum ab. Sie sind kein Nachweis der Schwachstellenfreiheit, kein Penetrationstest und keine Aussage über Abhängigkeiten anderer Adapter auf einem bestehenden ioBroker-Server. Einige beibehaltene XMPP-Unterstützungspakete sind veraltet, obwohl im geprüften Baum keine gemeldeten Audit-Befunde vorliegen; ein Ersatz durch eine neue Protokollimplementierung würde eigene Entwicklung und Hardwaretests erfordern.

## Update: 2026-11-18 – Version 0.10.112

Version 0.10.112 wurde auf GitHub und npm veröffentlicht.

Validierung:

- 60 automatisierte Adaptertests erfolgreich.
- 50 ioBroker-Paketprüfungen erfolgreich.
- GitHub Actions erfolgreich.
- npm audit meldete bei der geprüften Installation keine Schwachstellen.
- 48 Vendor-Dateien anhand dokumentierter SHA-256-Prüfsummen geprüft.
- Praxistest mit Luna und Sky erfolgreich: Verbindungsstatus und aktualisierte Statusdaten wurden bestätigt.

Für die nächste Version wurden die 14 fest eingetragenen Laufzeit-Abhängigkeitsversionen auf kompatible SemVer-Bereiche umgestellt. Die package-lock.json wurde entsprechend aktualisiert.

Nach diesen Änderungen wurden erneut 60 Adaptertests und 50 ioBroker-Paketprüfungen erfolgreich ausgeführt.

Noch offen:

- Langzeitstabilität und Neustartverhalten weiter prüfen.
- Weitere Gerätefunktionen praktisch testen.
- npm-Owner-Einladung an bluefox: Annahme noch nicht bestätigt.
- Offizielle Aufnahme ins ioBroker-Latest-Repository.

Die Sicherheitsprüfungen gelten für den jeweiligen Prüfzeitpunkt. Sie garantieren weder vollständige Schwachstellenfreiheit noch die langfristige Kompatibilität zukünftiger Abhängigkeitsversionen.

Eine neue Adapterversion wurde für diese Änderungen noch nicht erstellt.