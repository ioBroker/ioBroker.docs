---
chapters: {"pages":{"en/adapterref/iobroker.radar2/README.md":{"title":{"en":"radar2 network and bluetooth availability"},"content":"en/adapterref/iobroker.radar2/README.md"},"en/adapterref/iobroker.radar2/docs/test-matrix.md":{"title":{"en":"Validation of the TypeScript migration and network/Bluetooth changes"},"content":"en/adapterref/iobroker.radar2/docs/test-matrix.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.radar2/README.md
title: radar2-Netzwerk- und Bluetooth-Verfügbarkeit
hash: k9dMyRHLI7bGN2QfrKxs7ZItjGJ7eeFpSWiAL4pX56s=
---
![Logo](../../../en/adapterref/iobroker.radar2/admin/radar2.png)

![GitHub-Lizenz](https://badgen.net/github/license/iobroker-community-adapters/ioBroker.radar2)
![Downloads](https://badgen.net/npm/dm/iobroker.radar2)
![GitHub-Commits](https://badgen.net/github/commits/iobroker-community-adapters/ioBroker.radar2)
![GitHub last commit](https://badgen.net/github/last-commit/iobroker-community-adapters/ioBroker.radar2)
![Offene GitHub-Issues](https://badgen.net/github/open-issues/iobroker-community-adapters/ioBroker.radar2)
![NPM-Version](https://badgen.net/npm/v/iobroker.radar2)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/radar2-stable.svg)
![Anzahl der Installationen](https://iobroker.live/badges/radar2-installed.svg)
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.radar2/actions/workflows/test-and-release.yml/badge.svg)

# radar2-Netzwerk- und Bluetooth-Verfügbarkeit

**Version:**

**Tests:**

<!--
## Sentry
**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.**
For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.
-->

## ioBroker-Radar2-Sichtbarkeitstests für Netzwerk- und Bluetooth-Geräte, HP-Drucker, UWZ-Warnungen und EZB-Währungskurse

Dieser Adapter sucht nach Geräten im Netzwerk oder per Bluetooth. Er zeigt außerdem die aktuelle externe IP-Adresse des Netzwerks an, kann den Tintenstand von HP-Druckern auslesen und Wetterwarnungen des UWZ für verschiedene europäische Länder abrufen. Darüber hinaus kann er die täglichen Wechselkurse der EZB abrufen.

Es funktioniert folgendermaßen:

- Mit arp-scan und ping können Geräte im Netzwerk mit IPv4 und IPv6 gefunden werden!
- Empfangt DHCP-Nachrichten, die neue Geräte im Netzwerk ankündigen.
- Es funktioniert auf mehreren Schnittstellen, was bedeutet, dass, wenn Ihr System WLAN und LAN in unterschiedlichen Netzwerken hat, es beide LANs sehen kann.
- Normales Bluetooth und Bluetooth LE werden unterstützt.
- HP-Druckertintenstatus
- Währungsumrechnung der Europäischen Zentralbank für Euro
- UWZ-Wetterwarnungen für das Gebiet, in dem ioBroker eingerichtet ist
- Verwendet arp-scan und ping im Netzwerk als einzige externe Programme, alles andere ist intern in nodejs.
- Der Adapter funktioniert auch ohne Root-Rechte, jedoch sind vor der Installation einige Konfigurationsmaßnahmen erforderlich.
- Jedes Element kann nun mit einer individuellen Zeitdauer konfiguriert werden, bevor es verschwindet, oder es kann auch deaktiviert werden.

Bei bestehenden Installationen bleibt die Überwachung der Tintenstände für kompatible HP-Drucker in Radar2 erhalten. Für eine gezielte Druckerüberwachung über IPP-kompatible Marken und Modelle empfehlen wir den [ioBroker.ipp-Adapter](https://github.com/Voodoo2man/ioBroker.ipp), der Druckerstatus, Verbrauchsmaterial und Seitenzähler unterstützt, sofern der Drucker diese Attribute bereitstellt.

Wenn Sie ein `-` Am Ende eines Namens wird das Gerät nicht in \_notHere oder \_isHere gezählt.

Beginnt eine IP-Adresse mit „http“, interpretiert radar2 sie als URL/Webadresse und versucht, eine Seite vom Server abzurufen. Dies kann genutzt werden, um die Verfügbarkeit von Webservern zu testen (z. B. <http://iobroker.net> ). Im Falle von HTTPS kann es vorkommen, dass der Server nicht erreichbar ist, wenn seine Sicherheitsschlüssel nicht aktuell sind.

Um UWZ zu nutzen, muss Ihr Standort in ioBroker.Admin konfiguriert sein! Ist der Wert für „max messages“ größer als 0, wird jede Warnung in einem separaten Status protokolliert, andernfalls werden sie zusammengefasst. Sie können auch festlegen, ob ein ausführlicher Warntext verwendet werden soll; alle Informationen sind aber auch in einer Kurzfassung verfügbar.

Die Währungen der Europäischen Zentralbank können Sie hier einsehen: `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`

### Geräte in den Einstellungen finden

Öffnen Sie in der laufenden Radar2-Instanz den Bereich **Geräte** und verwenden Sie **Netzwerkgeräte suchen** oder **Bluetooth-Geräte suchen**. Jede Suche öffnet einen eigenen Dialog mit einer eigenen Ergebnistabelle, die den erkannten Namen sowie die IP- bzw. MAC-Adressen oder die Bluetooth-Adresse und die Erkennungsquelle anzeigt. Markieren Sie eine oder mehrere Zeilen (oder wählen Sie alle gefilterten, nicht konfigurierten Ergebnisse aus) und klicken Sie auf **Ausgewählte hinzufügen**. Dadurch wird der Dialog geschlossen und es werden bearbeitbare Zeilen angehängt. Wenn Sie den Dialog ohne Hinzufügen schließen, ändern sich die Einstellungen nicht. Bereits konfigurierte Adressen sind markiert und können nicht erneut ausgewählt werden. Prüfen Sie die Zeilen und speichern Sie wie gewohnt, um die Überwachung zu starten. Vorhandene Zeilen und nicht gespeicherte Änderungen bleiben erhalten; Adressen, die bereits in der Liste stehen, werden nicht doppelt hinzugefügt. Die manuelle Eingabe bleibt für Geräte oder Dienste möglich, die nicht erkannt werden können. Eine Geräte-Zeile muss mindestens einen Namen oder eine Adresse enthalten. Ergänzen oder löschen Sie leere Zeilen, bevor Sie speichern; das gilt auch für Zeilen, die nur Leerzeichen enthalten. Vorhandene Einträge werden niemals automatisch entfernt.

Der Erkennungs-Cache des Adapters wird im Prozess selbst gehalten und läuft nach fünf Minuten ab. Das normale Speichern schreibt Erkennungsergebnisse nicht dauerhaft. Im normalen Erkennungsdialog bestehen die temporären Ergebnisse nur im Komponentenstatus und sind nicht in den Admin-Einstellungsexporten enthalten. Das Aktivieren oder Speichern von Datenpunkten für unbekannte Geräte ist nicht erforderlich. Die Aktualisierung nutzt die bereits zulässige ARP-Konfiguration (IPv4-LAN-Erkennung; nicht verfügbar, wenn gültige ARP-Argumente oder das ausführbare Programm fehlen; eine gezielte Suche kann konfigurierte ARP-Argumente auch dann verwenden, wenn die veraltete knownIPs-Liste die periodische ARP-Abfrage deaktiviert), begrenzte lokale BLE-Scans oder vorhandene BLE-Gateway-Advertisements. Automatische Scans laufen nacheinander; wenn bereits ein Scan läuft, aktualisieren Sie später, um die neuesten Ergebnisse zu erhalten. Die Erkennung funktioniert auch mit einer leeren Liste: Die Instanz bleibt untätig, bis Sie ausdrücklich suchen. Ein konfiguriertes BLE-Gateway wird über ein temporäres Abonnement genutzt, statt den lokalen HCI-Controller zu öffnen. Eine deaktivierte Instanz muss zuerst gestartet werden. Die Netzwerkerkennung durchsucht keine beliebigen IPv6-Teilnetze; IPv6-Adressen werden nur angeboten, wenn sie über bestehende Netzwerkmechanismen beobachtet werden. Klassisches Bluetooth prüft mit l2ping nur bekannte Adressen, nicht die Umgebung nach Geräten. Bluetooth-Geräte mit wechselnden privaten Adressen eignen sich möglicherweise nicht für eine dauerhafte Anwesenheitsüberwachung. Geräte, die offline sind, nicht werben, sich außerhalb des lokalen Netzwerks oder der Funkreichweite befinden oder für den erlaubten Scanner nicht erreichbar sind, erscheinen unter Umständen nicht.

Die Netzwerkerkennung nutzt die konfigurierten DNS-Server des Hosts, um bereits beobachtete lokale IP-Adressen mit verfügbaren Reverse-DNS-Hostnamen (PTR) zu ergänzen. Aussagekräftige Namen, die die Geräte selbst melden, bleiben erhalten. Der Hostname kann vom benutzerdefinierten Anzeigenamen in der Oberfläche des Routers abweichen; Radar2 meldet sich nicht am Router an und liest dessen interne Geräteliste nicht aus. Fehlt Reverse-DNS oder ist es nicht verfügbar, wird der beobachtete Name oder die Adresse verwendet. Die Anwesenheitsüberwachung und vorhandene konfigurierte Gerätenamen bleiben davon unberührt.

### Bluetooth-Nutzung

Radar2 unterstützt die Anwesenheitserkennung über Bluetooth Low Energy (BLE) und klassisches Bluetooth:

- Direktes BLE: Noble (optionale native Node.js-Abhängigkeit) oder der veraltete Linux-Befehl `hcitool lescan`.
- Klassisches Bluetooth: der Linux-Befehl `l2ping`.

Stellen Sie einer MAC-Adresse, die nur BLE unterstützt, in der Gerätekonfiguration `!` voran, um sie vom klassischen Bluetooth-Scan auszuschließen. Die direkte Noble-Unterstützung hängt von der Plattform und einem kompatiblen Controller bzw. Treiber ab; hcitool und l2ping erfordern die veralteten Linux-Werkzeuge. Konfigurieren Sie nur die Scanmethode(n), die Ihre Installation tatsächlich benötigt.

Alternativ können BLE-Geräte über den Adapter [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) empfangen werden. Dieser besitzt den Bluetooth-Stick und teilt ihn mit anderen Adaptern, sodass Radar2 keinen eigenen Stick benötigt. Wählen Sie unter **Netzwerk & Bluetooth** die Option **Automatisch\*\*, um ein aktiviertes BLE-Gateway auf demselben ioBroker-Host zu verwenden. Gibt es mehrere geeignete lokale Instanzen, wird eine zuvor gespeicherte, geeignete automatische Einstellung verwendet; andernfalls wird die erste Instanz gewählt. Entfernte und deaktivierte Instanzen werden bei der automatischen Zuweisung nicht berücksichtigt. Für eine manuelle Zuweisung wählen Sie in derselben Auswahlliste ein bestimmtes, aktiviertes BLE-Gateway. Das ausgewählte Gateway wird beim Start von Radar2 ermittelt; starten Sie Radar2 nach dem Aktivieren, Deaktivieren oder Verschieben einer Gateway-Instanz neu. Startet das ausgewählte Gateway gerade oder ist es vorübergehend nicht erreichbar, wartet Radar2, anstatt um den lokalen BLE-Controller zu konkurrieren. Kann die Zuständigkeit nicht geprüft werden, bleibt der BLE-Scan ausgesetzt; klassische Bluetooth-Prüfungen können dennoch laufen. Ist kein lokales Gateway aktiviert, verwendet der automatische Modus den vorhandenen hcitool-Scanner, sofern ein HCI-Controller aufgeführt ist, andernfalls den bestehenden Noble-Pfad.**

Bestehende konfigurierte Quellen behalten das bisherige Verhalten exakt bei (einschließlich eines explizit ausgewählten Remote-Geräts, eines deaktivierten oder nicht verfügbaren Gateways, der hcitool/Noble-Auswahl und der Adapter-ID). Die alte hcitool/Noble-Auswahl ist im Admin-Expertenmodus sichtbar. Das einzelne Dropdown-Menü für Bluetooth-Quellen listet aktivierte BLE-Gateway-Instanzen und die HCI-Controller der laufenden Instanz unter Linux auf, ohne zu scannen oder Berechtigungen zu ändern. Automatisch bevorzugt ein geeignetes lokales Gateway; die bisherige lokale Bluetooth-Auswahl verwendet die historische `-1`-ID ohne Gateway. Nach dem Anschließen eines Controllers aktualisieren. Ist eine zuvor konfigurierte Quelle oder Inventarliste nicht verfügbar, bleibt die gespeicherte Quelle erhalten, bis sie ausdrücklich geändert wird. Der Controller ergänzt bei Upgrades fehlende native Standardwerte. Daher ist der Modus "bestehende Einstellungen" bewusst der Standard für neue und aktualisierte Installationen; wählen Sie Automatisch ausdrücklich aus, um sich dafür zu entscheiden. Das Dropdown-Menü zeigt die bisherige Quelle an, ohne sie zu ändern: Wird eine Quelle ausdrücklich gewählt, wird die entsprechende native Konfiguration aktualisiert, während nicht zugehörige Einstellungen und die gespeicherte Präferenz für das automatische Gateway unverändert bleiben. Normale BT-Geräte werden weiterhin mit l2ping gefunden. Die Ausschlussliste für Bluetooth-Adressen wird nur angezeigt, wenn das Speichern unbekannter Bluetooth-Geräte aktiviert ist; sie ändert nichts an der Überwachung konfigurierter Geräte.

Bei mehreren lokalen Bluetooth-Controllern wählen Sie den gewünschten hci-Controller aus. Die bisherige lokale Bluetooth-Auswahl verwendet den ersten verfügbaren Controller.
An demselben Adapter können Sie nur ein Gerät verwenden. Wenn Sie mehrere Geräte scannen möchten, benötigen Sie unterschiedliche Adapter (oder Instanzen).

## Installation

Radar2 verwendet das Ping-Dienstprogramm des Betriebssystems für die IP-Anwesenheitserkennung (IPv4 und IPv6); ein natives Node.js-Raw-Socket-Modul ist nicht erforderlich. Auf Debian, Ubuntu und Raspberry Pi OS kann ioBroker `iputils-ping` als Systemabhängigkeit installieren. Ist die automatische Installation nicht verfügbar, installieren Sie es mit dem Paketmanager Ihrer Distribution (auf RPM-basierten Systemen heißt das Paket in der Regel `iputils`). Windows und macOS enthalten eigene Ping-Dienstprogramme. Fehlende oder nicht nutzbare Ping-Dienstprogramme werden im Log und in der System-Health gemeldet, sobald die IP-Erkennung konfiguriert ist.

Für das offizielle [ioBroker-Docker-Image](https://github.com/buanet/ioBroker.docker) fügen Sie `iputils-ping` in der Container-Konfiguration der durch Leerzeichen getrennten `PACKAGES`-Umgebungsvariablen hinzu und erstellen Sie den Container bei Bedarf neu. Behalten Sie eine bestehende Paketliste und das persistente ioBroker-Volume bei. Ping muss für den ioBroker-Dienstbenutzer ausführbar sein. Die MAC-Erkennung mit arp-scan erfordert zusätzlich geeigneten Netzwerkzugriff auf das lokale LAN; die Container-Vernetzung kann dies unabhängig vom Ping einschränken.

Installieren Sie nur die optionalen Linux-Dienstprogramme, die für Ihre konfigurierten Erkennungsmethoden benötigt werden. Zum Beispiel unter Debian/Ubuntu/Raspberry Pi OS:

```bash
# Optional IPv4 MAC discovery and file-capability management
sudo apt-get install arp-scan libcap2-bin
# Optional classic Bluetooth or legacy hcitool scanning
sudo apt-get install bluez
```

Der System-Ping erfordert weder das Hinzufügen von Dateifähigkeiten zu Node.js noch zum Dienstprogramm der ARP-Nachbartabelle. Für direktes Noble-BLE-Scanning hängen die erforderlichen Berechtigungen und die native Treiberkonfiguration von der Plattform und dem gewählten Noble-Transport ab; beachten Sie die [Noble-Dokumentation](https://github.com/stoprocent/noble) und die Sicherheitsrichtlinie des Hosts. Gewähren Sie Node.js keine pauschalen Linux-Netzwerkadministrationsrechte. Alternativ können Sie das BLE-Gateway nutzen, um einen Controller gemeinsam zu verwenden. Der Adapter gewährt beim Start keine Berechtigungen automatisch.

Die Instanzeinstellungen verwenden die native Admin-Oberfläche mit vier Registerkarten für konfigurierte Geräte, Netzwerk und Bluetooth, Intervalle und Dienste sowie Diagnose und Berechtigungen. Bestehende Geräteliste und Adressformate bleiben kompatibel. Unter Diagnose und Berechtigungen verwenden Sie **Berechtigung prüfen**, um den zuletzt ermittelten Berechtigungsstatus anzuzeigen, und **… Berechtigung reparieren** nur, wenn eine Reparatur erforderlich ist. Die Instanz muss laufen; die Reparatur erfordert weiterhin eine ausdrückliche Bestätigung.

Bei klassischem Bluetooth erkennt Radar2 eine fehlende Socket-Berechtigung anhand von `l2ping` und meldet sie im Log und in der System-Health (bei Admin-Versionen, die die Adapter-Health unterstützen). Tritt dies auf, öffnen Sie die Instanzeinstellungen von Radar2 und klicken Sie auf **Bluetooth-Berechtigung reparieren**. Bestätigen Sie die Änderung. Die Reparatur gewährt nur `CAP_NET_RAW` für die root-eigene Systemdatei `l2ping` auf dem Host, auf dem diese Instanz läuft. Sie erfordert den authentifizierten integrierten Admin-Benutzer, js-controller 7.2.5 oder neuer mit authentifizierter Admin-Nachrichtenübermittlung, Linux sowie eine bestehende nicht interaktive sudo-Berechtigung. Beim Start werden keine Rechte geändert. Der nächste erfolgreiche Bluetooth-Scan prüft, ob das Problem behoben ist. Bestehende Dateifähigkeiten werden nicht überschrieben. Ist die Reparatur nicht verfügbar (zum Beispiel bei einer gehärteten oder containerisierten Installation), bitten Sie Ihren Host-Administrator, die Sicherheitsrichtlinie zu prüfen. Auf einem geeigneten Linux-Host kann der Administrator die minimal erforderliche Fähigkeit manuell gewähren, nachdem er die root-eigene, nicht beschreibbare Systemdatei sowie deren übergeordnete Verzeichnisse überprüft und bestätigt hat, dass die Datei keine vorhandenen Fähigkeiten besitzt. Verwenden Sie dafür den tatsächlichen vertrauenswürdigen absoluten Systempfad auf diesem Host, zum Beispiel:

```bash
getcap /usr/bin/l2ping
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_raw=ep /usr/bin/l2ping
```

Bei Verwendung des veralteten BLE-Scanners (hcitool) wird im Systemzustand (System Health) ebenfalls ein lokaler Berechtigungsfehler gemeldet: `hcitoolPermission`. Wählen Sie unter **Diagnose & Berechtigungen** im Bereich Systemberechtigungen die Option **hcitool-Berechtigung reparieren** und bestätigen Sie. Dieselben Schutzmaßnahmen gelten: authenticated-admin, trusted-system-binary, existing-capabilities und non-interactive-sudo. Die Reparatur vergibt nur `CAP_NET_ADMIN` und `CAP_NET_RAW` an hcitool, nicht an Node.js oder hciconfig; beim Start werden keine Rechte geändert. Der nächste erfolgreich gestartete BLE-Scan überprüft die Wiederherstellung. E/A-Fehler oder nicht verfügbare Bluetooth-Controller werden nicht als fehlende Berechtigungen behandelt. Noble und das BLE-Gateway benötigen diese Reparatur nicht. Radar2 beendet seine nativen Scans vor dem Stoppen oder Neustarten mit SIGINT und schaltet den Bluetooth-Controller nicht mehr für jeden veralteten BLE-Scan aus und wieder ein. Starten Sie keine unabhängigen Raw-HCI-Scanner gleichzeitig auf demselben Controller. Ein E/A-Fehler nach einem unterbrochenen Scan ist kein Berechtigungsproblem: Prüfen Sie zuerst auf konkurrierende oder hängengebliebene Scans. Das verifizierte Wiederherstellungsverfahren finden Sie unter [hcitool-Fehlerbehebung](/#/docs/adapterref/iobroker.radar2/docs/test-matrix.md#hcitool-troubleshooting-and-safe-recovery).

Die klassische Bluetooth-Erkennung kann nach einem BlueZ-Paketupdate diese Reparatur erneut erfordern; BLE-Gateway und die reine IP-Erkennung benötigen sie nicht. Wenn Sie Node oder andere Systemwerkzeuge aktualisieren, müssen die oben genannten Berechtigungen gegebenenfalls wiederhergestellt werden.

Unter Windows (und möglicherweise auch unter macOS) gibt es keinen ARP-Scan, was bedeutet, dass nur Ping verwendet wird, aber keine IP- oder MAC-Adressen gescannt werden können!

Auch unter OSX funktioniert Bluetooth möglicherweise überhaupt nicht!

Nach der Installation und Konfiguration des Setup-Adapters können Sie die Demo-Zeilenelemente entfernen.

### Spezielle Informationen für arp-scan:

Wenn ein aktivierter ARP-Scan meldet, dass er keinen Capture-Socket öffnen kann, zeigen das Protokoll und der Systemzustand eine fehlende Berechtigung an. Wählen Sie in den Radar2-Einstellungen unter **Systemberechtigungen** die Option **ARP-Scan-Berechtigung reparieren** und bestätigen Sie. Es gelten dieselben Schutzmaßnahmen wie bei der Bluetooth-Reparatur; arp-scan muss mit libcap-Unterstützung erstellt sein (wie in arp-scan 1.10.0 und neuer verfügbar). Radar2 vergibt nur die erlaubte `CAP_NET_RAW`-Capability an das verifizierte Systemprogramm. Dadurch kann arp-scan selbst die Capability nur beim Öffnen von Sockets aktivieren. Bestehende Datei-Capabilities werden nicht überschrieben. Ist die Reparatur nicht verfügbar, kann der Host-Administrator die Berechtigung prüfen und, falls zuvor keine Capability gesetzt war, die [upstream dokumentierte Capability](https://github.com/royhills/arp-scan/blob/master/NEWS.md) nur auf einer vom Administrator verifizierten, root-eigenen, nicht beschreibbaren Systemdatei in vertrauenswürdigen übergeordneten Verzeichnissen verwenden. Der Pfad ist distributionsabhängig; zum Beispiel:

```bash
getcap /usr/sbin/arp-scan
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_raw=p /usr/sbin/arp-scan
```

Ein erfolgreicher Scan, der null Geräte zurückgibt, ist kein Berechtigungsfehler. Der normale IP-Ping wird fortgesetzt, wenn die ARP-Erfassung keine Berechtigung hat.

Es gibt eine Standard-Befehlszeile `-lgq --retry=5 --timeout=400` Es wurde definiert, dass alle IPv4-Schnittstellen und alle 254 Adressen gescannt werden. Wenn innerhalb von 400 ms keine Antwort erfolgt, werden fünf Wiederholungsversuche unternommen. Um nur eine bestimmte Schnittstelle zu scannen, können Sie beispielsweise Folgendes hinzufügen: ` --interface=br0` Normalerweise werden heutzutage Bridge-Schnittstellen korrekt verwendet, aber in Docker-Umgebungen kann IoT weiterhin erforderlich sein. Der Wert für \`repeat=5\` kann für eine bessere Erkennung auf 6 oder 7 geändert werden; bei Werten über 7 konnte ich keine Verbesserung feststellen. Dasselbe gilt für das Timeout: Auch hier konnte ich bei Werten über 500 keine Verbesserung feststellen.

### Tipp für alle, die von Radar auf Radar2-Adapter oder von Maschine 1 auf Maschine 2 umsteigen

- Wenn Sie Radaradapter verschieben, können Sie die gesamte Geräteliste oder die Einstellungen ganz einfach kopieren.
- - Gehen Sie im Administratorbereich zu Objekte und aktivieren Sie den Expertenmodus.
- - Suchen Sie nach einem Objektbaum, der so genannt wird `system.adapter.radar.0` (Wo `0` (Dies ist die Instanz; falls mehrere Instanzen vorhanden sind, wählen Sie die richtige aus.)
- - Ganz rechts neben dieser Zeile befindet sich ein Button mit einem Stift. Klicken Sie darauf.
- - Im Fenster wählen Sie „Nativ“ aus.
- - Anschließend sollten Sie die Konfigurationsfelder sehen. Markieren Sie den Inhalt des Felds „Geräte“ und kopieren Sie ihn in die Zwischenablage.
- - Führen Sie die gleichen Schritte auf dem Zielrechner durch. `system.adapter.radar2.0` Gehen Sie in Admin/objects und dort auch zu NATIVE.
- - Löschen Sie den Text im Feld „Geräte“ und fügen Sie die alten Einträge aus der Zwischenablage ein.
- - Änderungen speichern

Diese Methode zum Übertragen von Einstellungen funktioniert auch zwischen Systemen, jedoch möglicherweise nicht, wenn der andere Adapter eine andere Struktur aufweist. Die Geräteliste ist für Radar und Radar2 identisch; der einzige Unterschied besteht darin, dass in Radar2 mehrere IP-Adressen/Einträge durch Kommas getrennt werden können.

## Wichtig/Wichtig

- Der Adapter benötigt Node.js >= 22.19.0, js-controller >= 7.2.5 und Admin >= 8.3.5.
- Der Adapter unterstützt unter OSX möglicherweise nicht Bluetooth und ARP-Scan, sondern nur Ping ROR IP, wobei IP- und MAC-Adressen nicht erkannt werden können!
- Der Adapter kann auch unter Windows Probleme mit Bluetooth haben, außerdem ist arp-scan unter Windows nicht verfügbar, daher wird nur ping verwendet, welches keine IP- oder MAC-Adressen erkennen kann!

## Unterschiede zum Radar-Adapter

Radar2 listet Geräte auf, die sofort sichtbar sind, sobald sie verfügbar sind, und zwar für neue IP-Adressen, noch bevor der Scan erneut startet. Radar2 nutzt Node.js-Bibliotheken, um Bluetooth-Geräte zu finden, kann aber jetzt auch im Benutzermodus von iobroker ausgeführt werden und benötigt keinen Root-Zugriff (siehe Installationsvoraussetzungen unten). Sie können mehrere IP-Adressen (jetzt IPv4 UND IPv6) oder Hostadressen (keine URLs) in derselben Zeile konfigurieren, um Geräte auf verschiedenen Wegen anzupingen. `arp-scan` Wird verwendet, um nach MAC-Adressen zu suchen. Es wird (sofern in der Befehlszeile nicht anders angegeben) auf allen Netzwerkschnittstellen mit externer IPv4-Adresse ausgeführt, sodass es keine Geräte anhand von MAC-Adressen in IPv6-Netzwerken erkennt, aber es erkennt jetzt gleichzeitig Geräte in drahtlosen und festen Netzwerken!

Die Verfügbarkeit von Geräten wird unterschiedlich gehandhabt. Jedes Gerät erhält eine `_lasthere` Der Status wird bei jeder Erkennung mit dem aktuellen Datum und der aktuellen Uhrzeit aktualisiert. Am Ende jedes Scans prüft der Adapter alle Einträge unter „Zuletzt hier“, ob sie älter als die aktuelle Uhrzeit – die konfigurierte Abwesenheitsdauer in Minuten – sind. Geräte, die sich noch nie hier befunden haben, besitzen ebenfalls keinen Status. `_lasthere` Zustand!

Website-Überwachung, ECB-Währungsgruppen und die veraltete HP-Tintenüberwachung werden über die eigenen Schaltflächen Website, Währung und HP-Drucker auf dem Reiter **Geräte** hinzugefügt. Ihre separate, kombinierte Liste unterhalb der Gerätetabelle bietet eine Bearbeitung und Löschung über ein Modal-Fenster. Die Intervalle für externe IP, Unwetterwarnungen und Druckerabfragen befinden sich unter **Scanintervalle**. Bestehende Einträge in der Gerätetabelle funktionieren unverändert weiter. Wenn der Adapter läuft, klicken Sie im Reiter Geräte, sofern angezeigt, auf **Dienst-Einstellungen verschieben**, bestätigen Sie, prüfen Sie die neue Dienstliste und speichern Sie wie gewohnt. Die Umwandlung ändert nur den geöffneten Einstellungsdialog, behält ursprüngliche Namen, Objekt-IDs, Zeitangaben und Metadaten bei und schreibt oder startet den Adapter erst beim Speichern neu. Doppelte IDs, gemischte MAC-/Bluetooth-Dienst-Einträge, fehlerhafte URLs und widersprüchliche Felder verhindern die Umwandlung; die ursprüngliche Einrichtung bleibt erhalten.

Geben Sie für neue Websites einen Namen und HTTP(S)-URLs ein (bei Bedarf durch Kommas getrennt). Eine Abwesenheitsverzögerung von -1 verwendet die globale Einstellung, 0 deaktiviert die Überwachung, und positive Werte überschreiben die Verzögerung in Minuten. Wählen Sie Länder bzw. Währungen im Mehrfachauswahlfeld benannter ECB-Gruppen aus. Neue Gruppen sind aktiv und können entfernt statt deaktiviert werden. Zuvor deaktivierte Gruppen bleiben deaktiviert, bis Sie deren Editor ausdrücklich anwenden und die Einstellungen speichern; der Editor erklärt, dass das Anwenden sie wieder aktiviert. Das Öffnen oder Abbrechen ihres Editors, das Bearbeiten anderer Einträge oder das Speichern nicht zusammenhängender Einstellungen aktiviert sie nicht wieder. Die Optionen spiegeln die am 24. Dezember 2026 veröffentlichten [ECB-Referenzkurse](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) wider. Nicht mehr veröffentlichte alte Währungscodes bleiben sichtbar und werden nicht gelöscht; die EZB hat die RUB-Kurse am 1. März 2022 ausgesetzt. Bestehende, kommagetrennte Listen werden als einzelne Auswahlen angezeigt, ohne die gespeicherte Konfiguration zu ändern; das Bearbeiten einer Auswahl speichert nur die ausgewählten Währungscodes. Bei neuen Dienstmigrationen werden die einzelnen Auswahlen automatisch erstellt. Nichts wird gespeichert, bevor Sie die normale Schaltfläche Speichern betätigen. Bei neuen Gruppen und alten HP-Druckern wird das übliche ECB-/HP-ID-Präfix intern abgeleitet; Namen benötigen kein manuell eingegebenes Präfix. Bestehende Gruppen behalten ihre exakten IDs. Währungszustände enthalten den Zielwährungsbetrag pro 1 EUR, wobei der entsprechende ISO-Währungscode (etwa USD, CHF oder GBP) als Einheit dient. Vorhandene kompatible ECB-Kurszustände erhalten fehlende Einheiten, ohne ihre Werte, ihren Verlauf oder explizit angepasste Einheiten zurückzusetzen. Währungs- und externe IP-Prüfungen behalten dasselbe Intervall bei. Verwenden Sie für neue Druckerintegrationen den dedizierten ipp-Adapter. Die alte HP-Abfrage funktioniert weiterhin, mit dem ursprünglichen Mindestintervall von 100 Minuten. Neue Installationen starten mit leeren Dienst-Tabellen statt mit fiktiven ECB- und HP-Beispielen; ein Upgrade fügt keine doppelten Beispieleinträge hinzu.

Die Bluetooth-Funktion wurde aktualisiert, sodass Sie das zu verwendende Bluetooth-Gerät auswählen können (0, 1, ... Standard: -1 = erstes Gerät). Dadurch können Sie mehrere Bluetooth-Sticks verwenden, um verschiedene Adapter wie BLE und radar2 auf demselben Gerät zu betreiben (die Bluetooth-LE-Treiber eines Geräts können nicht gleichzeitig von mehreren Programmen genutzt werden).

Werden IP-Adressen oder Bluetooth-Geräte gefunden, die Sie nicht in Ihrer Geräteliste angegeben haben, werden diese in den Listen „Unbekannte IP-Adressen“ und „Unbekannte Bluetooth-Geräte“ angezeigt und ein Status für jedes Gerät generiert. So können Sie Personen identifizieren, die sich in Ihr Netzwerk einloggen, oder neue Geräte, die integriert werden können. Wenn Sie nicht möchten, dass diese Geräte als unbekannt aufgeführt werden, tragen Sie sie in den entsprechenden Listen „Bekannte IP-Adressen“ bzw. „Bekannte Bluetooth-Geräte“ in der Adapterkonfiguration ein.

Neu ist auch, dass Intervalle für HP-Drucker-, ECB-, UWZ- und normale Scans separat definiert werden können.

## Breaking Change: Migration von Zuständen mit untergeordneten Objekten (nächstes Release)

**Erstellen Sie vor dem Upgrade ein ioBroker-Backup und prüfen Sie Skripte, Aliase, Visualisierungs-Widgets, Szenen, Historieneinstellungen und andere Integrationen, die auf die alten übergeordneten Datenpunkte verweisen.** Ein Datenpunkt muss ein Blattknoten im ioBroker-Objektbaum sein. Radar2 speicherte bisher sowohl einen Wert als auch untergeordnete Objekte unter derselben Objekt-ID. Die nächste Version wandelt diese übergeordneten Objekte unter **denselben Objekt-IDs** in Channels um und behält die vorhandenen IDs der untergeordneten Objekte bei. Die Werte, die bisher direkt unter den übergeordneten IDs gespeichert waren, sind nun in den folgenden Datenpunkten verfügbar. Direkte Lesezugriffe auf die ehemaligen übergeordneten Datenpunkte und deren Subscriptions **müssen angepasst werden**.

| Bisheriger wertetragender Datenpunkt (Beispiel-Instanz 0) | Nach dem Update zu verwendender Datenpunkt                                         |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `radar2.0.MyPhone`                                        | `radar2.0.MyPhone._here` (existierte bereits; identisches Anwesenheitskennzeichen) |
| `radar2.0._ExternalNetwork`                               | `radar2.0._ExternalNetwork.ip`                                                     |
| `radar2.0._uIPs`                                          | `radar2.0._uIPs.list`                                                              |
| `radar2.0._uBTs`                                          | `radar2.0._uBTs.list`                                                              |
| `radar2.0.ECB-Rates`                                      | `radar2.0.ECB-Rates.date`                                                          |
| `radar2.0.HP-Printer`                                     | `radar2.0.HP-Printer.lastUpdate`                                                   |
| `radar2.0.HP-Printer.ink`                                 | `radar2.0.HP-Printer.ink.summary`                                                  |

Die tatsächlichen Gerätenamen hängen von Ihrer konfigurierten Geräteliste ab. Die bestehenden `_lastHere`, `_here`, `_nHere`, `_whatHere`, `lastChanged`, einzelne Einträge für unbekannte IP-Adressen/Bluetooth sowie Datenpunkt-IDs für Währungen und Patronenstände bleiben ebenso unverändert wie `_allHere`, `_isHere`, `_notHere`, `_nHere` und die Datenpunkte für Wetterwarnungen. Die Payload-Formate bleiben ebenfalls unverändert. Ersetzen Sie zum Beispiel `getState('radar2.0.MyPhone')` durch `getState('radar2.0.MyPhone._here')` und aktualisieren Sie alle Subscriptions auf den bisherigen wertetragenden Elternknoten.

Beim Start migriert Radar2 erkannte alte Eltern-Objekte direkt am Ort. Fehlt ein Ersatz-Datenpunkt, wird er aus dem bisherigen Wert initialisiert. Bereits vorhandene Ersatz-Datenpunkte und benutzerdefinierte Einstellungen bleiben erhalten. Fehlende benutzerdefinierte Einstellungen werden nur kopiert, soweit die Berechtigungen dies erlauben. Konflikte werden protokolliert; die bisherigen Einstellungen und der Wert bleiben im nativen Migrationsprotokoll des Channels erhalten. Die Objektberechtigungen des Channels werden auf die Schnittmenge der früheren Objekt- und Datenpunktberechtigungen begrenzt, um dieses Protokoll zu schützen. Ein neu erstellter Ersatz-Datenpunkt übernimmt die bisherige ACL; bestehende Berechtigungen von Ersatz-Datenpunkten werden niemals erweitert. Die Migration ist neustartsicher und löscht nie rekursiv ein Gerät oder ein Kindobjekt. Nicht erkannte oder geschützte alte Objekte sowie in Konflikt stehende Ersatzobjekte müssen manuell geprüft werden. Ist die Hierarchie einer Kategorie oder eines Geräts nicht vorbereitet werden kann, wird die betroffene Scan-Kategorie bzw. das betroffene Gerät übersprungen. Historische Daten, die Logging-Adapter unter den früheren IDs gespeichert haben, werden **nicht** automatisch umgezogen. Skripte, Aliase, VIS-Projekte, Szenen und Historie-Abfragen werden **nicht** automatisch umgeschrieben. Prüfen Sie diese Referenzen und die Logging-Einstellungen vor und nach dem Update und passen Sie sie bei Bedarf selbst an. Wird ein Gerät aus der gespeicherten Konfiguration entfernt, löscht Radar2 beim nächsten Start dessen erkannte, vom Adapter verwaltete Datenpunkte und Channels. Deaktivierte, vorübergehend nicht erreichbare und weiterhin konfigurierte Geräte bleiben erhalten. Unbekannte, manuell gepflegte, geschützte oder in Konflikt stehende Objekte entfernt der Adapter nicht rekursiv; sie können einen Channel zur manuellen Prüfung zurücklassen. Historische Daten und externe Referenzen werden nicht umgeschrieben. Prüfen Sie nach dem Entfernen eines Geräts im System Health auf fehlende Referenzen. Individuell vergebene Objektnamen bleiben erhalten, während frühere automatische Namen, die der ID entsprachen, durch aussagekräftige Namen ersetzt werden.

## Gerätemanager

Öffnen Sie in der ioBroker-Admin-Seite **Geräte** und wählen Sie die Radar2-Instanz aus. Radar2 listet gültige konfigurierte Anwesenheitsüberwachungen für Netzwerk/Bluetooth sowie HTTP(S)-Erreichbarkeitsüberwachungen mit ihren bestehenden Objekt-IDs und Namen auf. Kompakte Karten zeigen die Kategorie der Überwachung und einen einzeiligen, übersetzten Anwesenheits- bzw. Erreichbarkeitsstatus an. Grundlage dafür sind `_here` und der bestehende Zeitstempel `_lastHere`. Die Details zeigen die konfigurierten Methoden und `_whatHere`. Deaktivierte Überwachungen werden als deaktiviert angezeigt, ohne veralteten Anwesenheitsstatus. Die Karten erscheinen nach Abschluss des ersten Scans; öffnen Sie die Seite Geräte während des Adapterstarts erneut oder aktualisieren Sie sie. Daten zur Erkennung von Wetter, Wechselkursen, Druckern und unbekannten Geräten werden nicht als Anwesenheitsüberwachungen dargestellt.

Die Karten sind nur lesend und verwenden die Datenpunkte, die ohnehin durch reguläre Radar2-Scans gepflegt werden. Es finden keine zusätzlichen Scans, keine Datenpunkt-Anlagen und keine Konfigurationsänderungen statt. Um eine Überwachung hinzuzufügen, zu bearbeiten oder zu entfernen, verwenden Sie die normale Konfiguration der Radar2-Instanz (in den Details verlinkt). So vermeiden Sie widersprüchliche Änderungen an derselben Geräteliste.

## Entwicklung

Das Node.js-Backend des Adapters ist in TypeScript geschrieben. Führen Sie `npm ci`, `npm run build`, `npm run check`, `npm run lint` und `npm test` lokal aus. Um die Komponente des Erkennungsdialogs neu zu bauen, führen Sie `npm ci --prefix src-admin` und `npm run build:admin` aus. Die kleine föderierte GUI-API-2-Komponente nutzt die React-, MUI- und GUI-Module von Admin erneut; ihre generierten Dateien sind in einem mit Fingerprint versehenen Verzeichnis `admin/discovery/<build-id>/` enthalten. Der Build aktualisiert alle Schema-Referenzen auf dieselbe Modul-URL und denselben Remote-Namen, um veraltete Caches zu vermeiden, wenn ein anderer Build mit derselben Adapterversion installiert wird. Verwenden Sie `npm run test:integration` für Tests in einer isolierten ioBroker-Controller-Umgebung. Ein Build erzeugt JavaScript in `build/`, das ioBroker zur Laufzeit verwendet. Verwenden Sie `npm pack` nach einem erfolgreichen Build, um ein Testinstallationsarchiv zu erzeugen. Tests mit echter Bluetooth-, Drucker- und LAN-Hardware erfordern kompatible Geräte und ein geeignetes Testnetzwerk. Die verifizierte Berechtigungsreparatur, das Neustartverhalten und die verbleibende Testabdeckung für den Entwicklungskandidaten finden Sie in der [Matrix für Validierung und Hardwaretests](/#/docs/adapterref/iobroker.radar2/docs/test-matrix.md).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (Voodoo2man) Simplified Bluetooth source selection with an automatic mode, detected local controllers and BLE Gateway instances while preserving existing configurations.
- (Voodoo2man) Refreshed the adapter icon.
- (Voodoo2man) Simplified device editing with one labeled Add device button below the list without a duplicate settings view and prevented saving empty device rows.
- (Voodoo2man) Added country and currency selection for ECB groups, preserving existing and historical currency codes and removing the redundant per-group enable control.
- (Voodoo2man) Added dedicated website, currency and legacy printer dialogs and a combined additional-services list on the Devices tab, with optional, non-destructive configuration conversion.
- (Voodoo2man) Replaced the legacy settings page with the native Admin JSONConfig interface.
- (Voodoo2man) Added read-only Device Manager cards and live presence information for configured monitors.
- (Voodoo2man) Added searchable network and Bluetooth device discovery in settings, with automatic address population and a bounded on-demand search for an empty instance.
- (Voodoo2man) **BREAKING CHANGE:** Corrected the object hierarchy: former parent states are now channels, with their values moved to child states. References to the former parent states in scripts, aliases, VIS, scenes and history configurations must be updated; see the migration table above. Existing leaf IDs remain unchanged.
- (Voodoo2man) Migrated the adapter backend to TypeScript and gave the data points meaningful localized names while preserving personalized names.
- (Voodoo2man) Preserved existing child values, settings and legacy migration information, and safely removed adapter-owned objects of devices deleted from the configuration.
- (Voodoo2man) Added System Health findings and administrator-triggered repairs for missing classic Bluetooth, legacy hcitool BLE and ARP scan socket permissions.
- (Voodoo2man) Replaced the outdated native ping dependency with system ping and added diagnostics for missing or unusable ping utilities, including Docker setup guidance.
- (Voodoo2man) Made network discovery more robust with bounded requests and non-overlapping scans, and updated vulnerable dependencies.
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now

### 2.5.0 (2026-11-23)
- (GermanBluefox) BT-LE devices can be received through the ble-gateway adapter, which shares one Bluetooth stick with other adapters
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires node.js >= 22 now
- (copilot) Adapter requires admin >= 7.7.22 now

### 2.4.0 (2025-08-24)
* (Apollon77) Only execute arpscan if there are IPs configured
* (mcm1957) Adapter requires admin >= 7.6.17 now
* (mcm1957) 'debug:' logs are recorded with level 'debug' now [#391].
* (mcm1957) Several issues reported by adapter checker have been fixed.
* (mcm1957) Dependencies have been updated

### 2.3.1 (2025-08-16)
* (Apollon77) Updates dependencies

### 2.3.0 (2025-05-14)
* (speebreaker12) Deprecated 'delObject' call have been replaced to meet current standards.
* (mcm1957) Adapter requires node.js 20, js-controller >= 6.0.11 and admin >= 7.4.10 now
* (mcm1957) Dependencies have been updated

### 2.2.0 (2024-04-13)
* (mcm1957) Adapter requires node.js 18 and js-controller >= 5 now
* (mcm1957) Dependencies have been updated

Older release notes: CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2018-2023, frankjoke <frankjoke@hotmail.com>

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