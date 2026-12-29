---
chapters: {"pages":{"en/adapterref/iobroker.radar2/README.md":{"title":{"en":"radar2 network and bluetooth availability"},"content":"en/adapterref/iobroker.radar2/README.md"},"en/adapterref/iobroker.radar2/docs/test-matrix.md":{"title":{"en":"Validation of the TypeScript migration and network/Bluetooth changes"},"content":"en/adapterref/iobroker.radar2/docs/test-matrix.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.radar2/README.md
title: radar2-Netzwerk- und Bluetooth-Verfügbarkeit
hash: UnpX5EzSHQrDDxw+4PyFL2kOrYhp+m1xf1ykpWHE0aI=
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

# Radar2 Netzwerk- und Bluetooth-Verfügbarkeit
<b>Version:</b>

**Tests:**

<!--

## Sentry

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen, wie Sie die Fehlerberichterstattung deaktivieren können, finden Sie unter [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.
-->
## Sichtbarkeitstests für ioBroker radar2 für Netzwerk- und Bluetooth-Geräte, HP-Drucker, UWZ-Warnungen und ECB-Währungen
Dieser Adapter versucht, die angegebenen Geräte im Netzwerk oder über Bluetooth zu finden. Er zeigt außerdem die aktuelle externe IP-Adresse des Netzwerks an, kann den Tintenstatus von HP-Druckern auslesen und Wetterwarnungen von UWZ für mehrere europäische Länder abrufen. Zudem kann er die täglichen Währungswechselkurse der EZB auslesen.

Es funktioniert, indem:

* Geräte im Netzwerk mit arp-scan und ping mit IPv4 und IPv6 suchen!
* Lauscht auf DHCP-Nachrichten, die neue Geräte im Netzwerk ankündigen.
* Es funktioniert über mehrere Schnittstellen, was bedeutet, dass Ihr System beide LANs sehen kann, wenn WLAN und LAN in unterschiedlichen Netzwerken liegen.
* Normale Bluetooth- und Bluetooth-LE-Verbindungen werden unterstützt
* HP-Drucker-Tintenstatus
* Wechselkurs der Europäischen Zentralbank für Euero
* UWZ-Wetterwarnungen für den Bereich, auf den ioBroker eingestellt ist
* Verwendet arp-scan und ping im Netzwerk als einzige externen Programme, alles andere ist intern in Node.js umgesetzt.
* Der Adapter funktioniert auch ohne Root-Rechte, jedoch sind vor der Installation einige Konfigurationsschritte erforderlich
* Jedes Element kann nun mit einer individuellen Zeit konfiguriert werden, nach der es verschwindet, oder es kann ebenfalls deaktiviert werden.

Für bestehende Installationen behält Radar2 die Tintenstandsüberwachung für kompatible HP-Drucker bei. Für eine gezielte Druckerüberwachung über IPP-kompatible Marken und Modelle empfehlen wir den [ioBroker.ipp-Adapter](https://github.com/Voodoo2man/ioBroker.ipp), der Druckerstatus, Verbrauchsmaterialien und Seitenzähler unterstützt, soweit der Drucker diese Attribute bereitstellt.

Wenn Sie am Ende eines Namens ein `-` anhängen, wird das Gerät nicht in _notHere oder _isHere gezählt.

Wenn die IP-Adresse mit 'http' beginnt, interpretiert radar2 sie als URL/Webadresse und versucht, eine Seite vom Server zu lesen. Auf diese Weise lässt sich die Erreichbarkeit von Webservern testen, zum Beispiel von http://iobroker.net. Bei https kann es jedoch vorkommen, dass der Server nicht erreichbar ist, wenn er nicht über aktualisierte Sicherheitsschlüssel verfügt!

Um UWZ zu verwenden, müssen Sie Ihren Standort im ioBroker.Admin konfiguriert haben! Ist der Wert von "max messages" >0, wird jede Warnung in einem separaten Datenpunkt gespeichert, andernfalls werden sie zusammengefasst.
Sie können außerdem festlegen, ob Sie den langen Warntext verwenden möchten. Alle Informationen sind jedoch auch im kurzen Text verfügbar.

Die Währungen der Europäischen Zentralbank können hier eingesehen werden: `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml`

### Geräte in den Einstellungen finden
In der laufenden Radar2-Instanz öffnen Sie **Devices** und verwenden **Search network devices** oder **Search Bluetooth devices**. Jede Suche öffnet einen eigenen Dialog mit einer eigenen Ergebnistabelle (auf schmalen Bildschirmen untereinander und mit Beschriftung pro Zeile). Diese zeigt den beobachteten Namen, die IP- bzw. MAC-Adressen oder die Bluetooth-Adresse sowie die Erkennungsquelle an. Markieren Sie eine oder mehrere Zeilen (oder wählen Sie alle gefilterten, noch nicht konfigurierten Ergebnisse aus) und klicken Sie auf **Add selected**. Der Dialog wird dann geschlossen und bearbeitbare Zeilen werden angehängt. Wenn Sie den Dialog ohne Hinzufügen schließen, ändern sich die Einstellungen nicht. Bereits konfigurierte Adressen sind markiert und können nicht erneut ausgewählt werden. Prüfen Sie die Zeilen und speichern Sie anschließend wie gewohnt, um die Überwachung zu starten. Bestehende Zeilen und nicht gespeicherte Änderungen bleiben erhalten. Adressen, die bereits in der Liste stehen, werden nicht doppelt hinzugefügt. Die manuelle Eingabe bleibt möglich für Geräte oder Dienste, die nicht erkannt werden können. Eine Geräte-Zeile muss mindestens einen Namen oder eine Adresse enthalten. Füllen Sie leere Zeilen aus oder löschen Sie sie, bevor Sie speichern. Das gilt auch für Zeilen, die nur Leerzeichen enthalten. Bestehende Einträge werden niemals automatisch entfernt.

Die Geräteerkennung steht dem integrierten Admin-Benutzer und aktivierten Mitgliedern der Gruppe administrators zur Verfügung. Wenn eine Admin-Instanz bewusst ohne Anmeldung und ohne Zugriffsbeschränkungen konfiguriert ist, wird auch deren konfiguriertes Administratorkonto unterstützt, sofern der Controller den Nachrichtenbenutzer nicht übermittelt. Benannte Nicht-Administratoren werden abgewiesen. Die automatische Reparatur der Systemberechtigungen erfordert eine angemeldete Administratorin bzw. einen angemeldeten Administrator (den integrierten Admin-Benutzer oder ein aktiviertes Mitglied der Gruppe administrators).

Der Discovery-Cache des Adapters ist prozesslokal und läuft nach fünf Minuten ab. Ein normales Speichern persistiert keine Discovery-Ergebnisse. Im normalen Discovery-Dialog existieren die temporären Ergebnisse nur im Komponentenzustand und sind nicht in den Exporten der Admin-Einstellungen enthalten. Das Aktivieren oder Speichern von Zuständen für unbekannte Geräte ist nicht erforderlich. Beim Aktualisieren wird die vorhandene, erlaubte arp-scan-Konfiguration für die IPv4-LAN-Discovery bevorzugt (auch dann, wenn die veraltete knownIPs-Liste das periodische ARP deaktiviert). Ist arp-scan nicht verfügbar oder schlägt fehl, prüft ein eingebauter Fallback direkt angebundene private IPv4-Subnetze mit dem Ping-Dienstprogramm des Hosts und liest für MAC-Adressen die Nachbartabelle des Systems aus. Unter Linux, Windows und macOS mit funktionsfähigem System-Ping sind dafür kein zusätzliches Paket und keine zusätzlichen Berechtigungen nötig. Der Fallback wird nur ausgeführt, wenn er im Suchdialog angefordert wird. Er ist auf 512 Adressen begrenzt, beschränkt sehr große Subnetze auf den lokalen /24-Anteil und schließt die eigenen Adressen des Hosts aus. Geräte, die Ping blockieren und keine neue Nachbarzuordnung erzeugen, werden unter Umständen nicht gefunden. Ein gemeldeter eingeschränkter Bereich ist kein vollständiges Inventar. Die Bluetooth-Discovery verwendet begrenzte lokale BLE-Scans oder vorhandene Werbenachrichten eines BLE-Gateways. Automatische Scans werden nacheinander ausgeführt; läuft bereits ein Scan, aktualisieren Sie später, um die neuesten Ergebnisse zu erhalten. Die Discovery funktioniert auch mit einer leeren Liste: Die Instanz bleibt im Leerlauf, bis Sie eine Suche ausdrücklich starten. Ein konfiguriertes BLE-Gateway wird über ein temporäres Abonnement genutzt, statt den lokalen HCI-Controller zu öffnen. Eine deaktivierte Instanz muss zuerst gestartet werden. Die Netzwerk-Discovery durchsucht keine beliebigen IPv6-Subnetze; IPv6-Adressen werden angeboten, wenn sie über vorhandene Netzwerkmechanismen beobachtet werden. Der klassische Bluetooth-l2ping prüft nur bekannte Adressen und führt keine Inquiry nach Geräten in der Umgebung durch. Bluetooth-Geräte mit wechselnden privaten Adressen sind unter Umständen nicht für eine dauerhafte Anwesenheitsüberwachung geeignet. Geräte, die offline sind, nicht werben, sich außerhalb des lokalen Netzwerks oder der Funkreichweite befinden oder für den erlaubten Scanner nicht erreichbar sind, erscheinen unter Umständen nicht.

Die Netzwerkerkennung verwendet die konfigurierten DNS-Server des Hosts, um bereits beobachtete lokale IP-Adressen um verfügbare Reverse-DNS-Hostnamen (PTR) zu ergänzen. Aussagekräftige Namen, die von den Geräten selbst gemeldet werden, bleiben erhalten. Der Hostname kann von einer benutzerdefinierten Anzeigebezeichnung in der Oberfläche des Routers abweichen; Radar2 meldet sich nicht am Router an und liest auch nicht dessen private Geräteregistrierung aus. Fehlt Reverse-DNS oder ist es nicht verfügbar, wird auf den beobachteten Namen oder die Adresse zurückgegriffen; die Anwesenheitsüberwachung und bereits konfigurierte Gerätenamen werden dadurch nicht verändert.

### Bluetooth-Nutzung
Radar2 unterstützt Bluetooth Low Energy (BLE) und klassische Bluetooth-Anwesenheitserkennung:

- Direkte BLE-Verbindung: Noble (optionale native Node.js-Abhängigkeit) oder der veraltete Linux-Befehl <span translate="no" data-n="1"></span>.
- Klassisches Bluetooth: der Linux-Befehl <span translate="no" data-n="1"></span>.

Stellen Sie einer BLE-only-MAC-Adresse `!` in der Gerätekonfiguration voran, um sie vom klassischen Bluetooth-Scan auszuschließen. Die direkte Unterstützung von Noble hängt von der Plattform und dem kompatiblen Controller bzw. Treiber ab; hcitool und l2ping erfordern die veralteten Linux-Werkzeuge. Konfigurieren Sie nur die Scan-Methode(n), die für Ihre Installation benötigt werden.

Alternativ können BT-LE-Geräte über den [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway)-Adapter empfangen werden: Dieser verwaltet den Bluetooth-Stick und teilt ihn mit anderen Adaptern, sodass Radar2 keinen eigenen Stick benötigt. Wählen Sie unter <b>Netzwerk & Bluetooth</b> die Option <b>Automatisch</b>, um ein aktiviertes BLE-Gateway auf demselben ioBroker-Host zu verwenden. Sind mehrere geeignete lokale Instanzen vorhanden, wird eine zuvor gespeicherte, geeignete automatische Einstellung verwendet, andernfalls wird die erste Instanz gewählt. Remote- und deaktivierte Instanzen werden bei der automatischen Weiterleitung nicht berücksichtigt. Wählen Sie für die manuelle Weiterleitung ein bestimmtes aktiviertes BLE-Gateway im selben Dropdown-Menü aus. Das ausgewählte Gateway wird beim Start von Radar2 ermittelt. Starten Sie Radar2 nach dem Aktivieren, Deaktivieren oder Verschieben einer Gateway-Instanz neu. Wenn das ausgewählte Gateway gerade startet oder vorübergehend offline ist, wartet Radar2, anstatt mit ihm um den lokalen BLE-Controller zu konkurrieren. Kann die Zugehörigkeit nicht geprüft werden, bleibt das BLE-Scanning ausgesetzt; klassische Bluetooth-Prüfungen können dennoch ausgeführt werden. Ist kein aktiviertes lokales Gateway vorhanden, verwendet der automatische Modus den bestehenden hcitool-Scanner, sofern ein HCI-Controller aufgelistet ist, andernfalls den bestehenden Noble-Pfad.

Vorhandene konfigurierte Quellen behalten das bisherige Verhalten genau bei (einschließlich eines explizit ausgewählten Remote-Geräts, eines deaktivierten oder nicht verfügbaren Gateways, der hcitool/Noble-Auswahl und der Adapter-ID). Die veraltete hcitool/Noble-Auswahl ist im Admin Expert mode sichtbar. Das einzelne Dropdown-Menü für Bluetooth-Quellen listet aktivierte BLE-Gateway-Instanzen und die Linux-HCI-Controller der laufenden Instanz auf, ohne zu scannen oder Berechtigungen zu ändern. Automatisch bevorzugt ein geeignetes lokales Gateway. Die bisherige lokale Bluetooth-Auswahl verwendet die historische `-1`-ID ohne Gateway. Nach dem Verbinden eines Controllers aktualisieren. Wenn eine zuvor konfigurierte Quelle oder Inventarliste nicht verfügbar ist, bleibt die gespeicherte Quelle erhalten, bis sie ausdrücklich geändert wird. Der Controller ergänzt bei Upgrades fehlende native Standardwerte. Daher ist der Modus für bestehende Einstellungen bewusst der Standard für neue und aktualisierte Installationen. Wählen Sie Automatisch explizit aus, um es zu aktivieren. Das Dropdown-Menü zeigt die bisherige Quelle an, ohne sie zu ändern. Die ausdrückliche Auswahl einer Quelle aktualisiert die entsprechende native Konfiguration, während nicht zugehörige Einstellungen und die gespeicherte Präferenz für das automatische Gateway unverändert bleiben. Normale BT-Geräte werden weiterhin mit l2ping gefunden. Die Ausschlussliste für Bluetooth-Adressen wird nur angezeigt, wenn das Speichern unbekannter Bluetooth-Geräte aktiviert ist. Sie ändert nichts an der Überwachung konfigurierter Geräte.

Bei mehreren lokalen Bluetooth-Controllern wählen Sie den gewünschten HCI-Controller aus. Eine zuvor getroffene Auswahl des lokalen Bluetooth-Controllers verwendet den ersten verfügbaren Controller.
Auf demselben Adapter können Sie nur ein Gerät verwenden. Wenn Sie mehrere Geräte scannen möchten, benötigen Sie unterschiedliche Adapter bzw. Instanzen.

Installation
Radar2 nutzt für die IP-Präsenzerkennung (IPv4 und IPv6) das Dienstprogramm ping des Betriebssystems; ein natives Node.js-Raw-Socket-Modul ist nicht erforderlich. Auf Debian, Ubuntu und Raspberry Pi OS installiert ioBroker `iputils-ping` und `arp-scan` als deklarierte Linux-Systemabhängigkeiten, sofern sein Paketinstaller verfügbar ist. Letzteres ermöglicht die IPv4-Geräteerkennung bei Bedarf, ohne dass eine separate manuelle Installation nötig ist; die periodische ARP-Konfiguration bleibt unverändert. Ist die automatische Installation nicht verfügbar, installieren Sie das Paket mit dem Paketmanager Ihrer Distribution (auf RPM-basierten Systemen heißt das Paket in der Regel `iputils`). Windows und macOS enthalten eigene ping-Dienstprogramme und verwenden die integrierte Netzwerkerkennung als Ausweichlösung. Fehlende oder nicht nutzbare ping-Dienstprogramme werden im Log und in der System Health gemeldet, wenn die IP-Erkennung konfiguriert ist. Die üblichen Installations- und Aktualisierungswege von ioBroker installieren die Betriebssystemabhängigkeiten. Die Installation eines Test-Tarballs oder einer GitHub-URL mit `iob url` führt diesen Schritt in js-controller 8.0.2 nicht aus; verwenden Sie zur Überprüfung der automatischen Abhängigkeitsinstallation den regulären Release-Installationsweg. Ist arp-scan nicht verfügbar, verwendet die Suche automatisch die integrierte Ausweichlösung und zeigt den tatsächlichen Scan-Status an, einschließlich eines gegebenenfalls eingeschränkten Bereichs.

Fehlt noch die Übersetzung dieses Fragments? Bitte sende mir den englischen Originaltext als ioBroker-Dokumentation, dann übersetze ich ihn ins Deutsche.

Falls der Host die Systemabhängigkeiten nicht automatisch installieren kann, installieren Sie die fehlenden Hilfsprogramme mit dessen Paketmanager. Installieren Sie optionale Bluetooth- und Fähigkeitsverwaltungswerkzeuge nur bei Bedarf. Zum Beispiel unter Debian/Ubuntu/Raspberry Pi OS:

```bash
# IPv4 MAC discovery (fallback if automatic installation failed) and file-capability management
sudo apt-get install arp-scan libcap2-bin
# Optional classic Bluetooth or legacy hcitool scanning
sudo apt-get install bluez
```

Für System-Ping ist es nicht erforderlich, Node.js oder dem Dienstprogramm für die ARP-Nachbartabelle Capabilities für Dateien hinzuzufügen. Für direktes Noble-BLE-Scanning hängen die erforderlichen Berechtigungen und die Einrichtung des nativen Treibers von der Plattform und dem gewählten Noble-Transport ab. Beachten Sie dazu [Noble-Dokumentation](https://github.com/stoprocent/noble) und die Sicherheitsrichtlinie des Hosts. Erteilen Sie Node.js keine pauschalen Linux-Netzwerkadministrations-Capabilities. Alternativ können Sie das BLE-Gateway verwenden, um einen Controller gemeinsam zu nutzen. Der Adapter erteilt beim Start nicht automatisch Berechtigungen.

Die Instanz-Einstellungen verwenden die native Admin-Oberfläche mit drei Registerkarten für konfigurierte Geräte und zusätzliche Dienste, Netzwerk und Bluetooth sowie Diagnose und Berechtigungen. Bestehende Gerätelisten und Adressformate bleiben kompatibel. Unter Diagnose und Berechtigungen werden die drei Berechtigungskategorien in klar getrennten Zeilen angezeigt, jeweils mit einem Häkchen und einer Reparaturaktion. Verwenden Sie **Berechtigung prüfen**, um den zuletzt ermittelten Berechtigungsstatus anzuzeigen, und **<span translate="no" data-n="1"></span>-Berechtigung reparieren**, nur wenn eine Reparatur erforderlich ist. Die Instanz muss laufen; die Reparatur erfordert weiterhin eine ausdrückliche Bestätigung. Wird unter Linux eine fehlende Berechtigung erkannt, bietet der Dialog einen sichtbaren, kopierbaren manuellen SSH-Reparaturbefehl an. Dieser prüft vor jeder Änderung das Systemprogramm, die Verzeichnisse und die vorhandenen Berechtigungen. Führen Sie ihn niemals auf einem anderen Host aus. Er wird nicht automatisch ausgeführt. Kann die Reparatur nicht abgeschlossen werden, wenden Sie sich an Ihren Host-Administrator.

Bei klassischem Bluetooth erkennt Radar2 eine fehlende Socket-Berechtigung von `l2ping` und meldet sie im Log sowie in der Systemzustandsanzeige (bei Admin-Versionen, die die Adapter-Zustandsanzeige unterstützen). Tritt dies auf, öffnen Sie die Einstellungen der Radar2-Instanz und klicken auf **Bluetooth-Berechtigung reparieren**. Bestätigen Sie die Änderung. Die Reparatur gewährt nur `CAP_NET_RAW` für die root-eigene systemweite ausführbare Datei `l2ping` auf dem Host, auf dem diese Instanz läuft. Sie erfordert einen authentifizierten Administrator (den integrierten Admin oder ein aktiviertes Mitglied der Gruppe administrators), js-controller 7.2.5 oder neuer mit authentifizierter Admin-Kommunikation, Linux sowie eine bereits vorhandene nicht interaktive sudo-Berechtigung. Beim Start werden keine Rechte verändert. Der nächste erfolgreiche Bluetooth-Scan prüft, ob das Problem behoben ist. Bestehende Datei-Capabilities werden nicht überschrieben. Ist die Reparatur nicht verfügbar (zum Beispiel bei einer gehärteten oder containerisierten Installation), bitten Sie Ihren Host-Administrator, die Sicherheitsrichtlinie zu prüfen. Auf einem geeigneten Linux-Host kann der Administrator die minimale Capability manuell vergeben, nachdem er die root-eigene, nicht beschreibbare systemweite ausführbare Datei sowie deren übergeordnete Verzeichnisse überprüft und bestätigt hat, dass die Datei keine vorhandenen Capabilities besitzt. Verwenden Sie dafür den tatsächlichen vertrauenswürdigen absoluten Systempfad auf diesem Host, zum Beispiel:

```bash
getcap /usr/bin/l2ping
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_raw=ep /usr/bin/l2ping
```

Bei Verwendung des veralteten BLE-Scanners (hcitool) wird außerdem ein lokaler Berechtigungsfehler im Systemzustand als `hcitoolPermission` gemeldet. Wählen Sie unter **Diagnose & Berechtigungen** im Bereich Systemberechtigungen die Option **hcitool-Berechtigung reparieren** aus und bestätigen Sie. Dabei gelten dieselben Schutzmechanismen wie bisher: ein authentifizierter Administrator, ein vertrauenswürdiges Systemprogramm, bereits vorhandene Capabilities und nicht interaktives sudo. Die Reparatur gewährt hcitool nur `CAP_NET_ADMIN` und `CAP_NET_RAW`, nicht Node.js oder hciconfig; beim Start werden keine Rechte geändert. Der nächste erfolgreich gestartete BLE-Scan bestätigt die Wiederherstellung. E/A-Fehler oder nicht verfügbare Bluetooth-Controller werden nicht als fehlende Berechtigungen behandelt. Noble und das BLE-Gateway benötigen diese Reparatur nicht. Radar2 beendet seine nativen Scans mit SIGINT, bevor es sie stoppt oder neu startet, und schaltet den Bluetooth-Controller für jeden veralteten BLE-Scan nicht mehr aus und wieder ein. Betreiben Sie keine unabhängigen Raw-HCI-Scanner gleichzeitig am selben Controller. Ein E/A-Fehler nach einem unterbrochenen Scan ist kein Berechtigungsproblem: Prüfen Sie zuerst auf konkurrierende oder hängengebliebene Scans. Das verifizierte Wiederherstellungsverfahren finden Sie unter [Fehlerbehebung bei hcitool](/#/docs/adapterref/iobroker.radar2/docs/test-matrix.md#hcitool-troubleshooting-and-safe-recovery).

Wenn ein verifizierter Berechtigungsfehler des veralteten hcitool eine manuelle Reparatur erfordert, verwenden Sie den tatsächlichen, vertrauenswürdigen absoluten Pfad auf dem Linux-Host und überprüfen Sie ihn wie oben beschrieben:

```bash
getcap /usr/bin/hcitool
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_admin,cap_net_raw=ep /usr/bin/hcitool
```

Die klassische Bluetooth-Erkennung benötigt dies möglicherweise erneut nach einem BlueZ-Paketupdate. BLE-Gateway und IP-only-Erkennung benötigen dies nicht. Wenn Sie Node oder andere Systemtools aktualisieren, müssen die oben genannten Berechtigungen gegebenenfalls wiederhergestellt werden.

### Windows, macOS und Docker
Die Reparaturen der Berechtigungen für l2ping, das veraltete hcitool und arp-scan in Radar2 sind Linux-spezifisch. Windows und macOS verwenden für die Überwachung von IP-Adressen und Hostnamen die eingebauten Ping-Dienstprogramme; die Linux-ARP- und klassischen Bluetooth-Methoden stehen dort nicht zur Verfügung. Für BLE wählen Sie ein kompatibles BLE-Gateway oder verwenden, sofern unterstütztes Hardware- und Treiber-Setup vorhanden ist, den direkten Noble-Scanner (deaktivieren Sie im Expertenmodus die Option <b>use hcitool lescan</b>). Die native BLE-Verfügbarkeit hängt von der Umgebung ab und wurde nicht auf allen Plattformen validiert.

- **Windows:** Aktivieren Sie Bluetooth unter Einstellungen > Bluetooth & Geräte und stellen Sie sicher, dass ein kompatibler Treiber installiert ist; siehe [Microsoft Bluetooth-Einstellungen](https://support.microsoft.com/en-us/windows/hardware/bluetooth/turn-bluetooth-on-or-off-in-windows) und die [Noble-Plattformanforderungen](https://github.com/stoprocent/noble). Verwenden Sie keine Linux-Capability-Befehle.
- **macOS:** Aktivieren Sie Bluetooth in den Systemeinstellungen. Erteilen Sie unter Datenschutz & Sicherheit > Bluetooth der Anwendung, auf der ioBroker läuft, den Zugriff, sofern macOS dies verlangt; siehe <a data-n="1">Apple-Datenschutz- und Sicherheitseinstellungen</a>. Noble liefert unter Umständen keine MAC-Adresse für ein Gerät, das zuvor noch nicht verbunden war. Können Sie das Gerät über direkte BLE-Erkennung nicht identifizieren, verwenden Sie die IP-Überwachung oder ein kompatibles BLE-Gateway.
- **Docker:** Installieren Sie in dem ioBroker-Container nur die benötigten Werkzeuge über den unterstützten Image-Mechanismus (für das offizielle Image siehe [dessen Dokumentation](https://github.com/buanet/ioBroker.docker)). Öffnen Sie ein Terminal im Container, in dem Radar2 läuft, nicht auf dem Host, und führen Sie dort den bereitgestellten Befehl aus; eine vorhandene Root-Shell erfordert kein sudo. Ob der Container Dateifähigkeiten, Raw-Sockets und Bluetooth nutzen kann, hängt von seiner Netzwerkkonfiguration, dem Gerätezugriff und der Sicherheitsrichtlinie ab. Bricht der Befehl ab oder schlägt die Erkennung weiterhin fehl, konsultieren Sie die Dokumentation des Images oder Ihren Host-Administrator; erweitern Sie die Rechte des Containers nicht unkontrolliert. Ein BLE-Gateway ist eine Alternative zum lokalen Bluetooth-Zugriff.

Nach der Installation und dem Einrichten der Adapterkonfiguration können Sie die Demo-Zeilen entfernen.

### Sonderinformationen für arp-scan:
Wenn ein aktiviertes ARP-Scan meldet, dass kein Capture-Socket geöffnet werden kann, zeigen das Protokoll und die Systemzustandsanzeige eine fehlende Berechtigung an. Wählen Sie in den Radar2-Einstellungen unter **System permissions** die Option **Repair ARP scan permission** und bestätigen Sie. Es gelten dieselben Schutzmaßnahmen wie bei der Bluetooth-Reparatur; arp-scan muss mit libcap-Unterstützung erstellt sein (wie in arp-scan 1.10.0 und neuer verfügbar). Radar2 gewährt der verifizierten Systemdatei nur die erlaubte Fähigkeit `CAP_NET_RAW`. Dadurch kann arp-scan selbst die Fähigkeit nur während des Öffnens von Sockets aktivieren. Bestehende Datei-Capabilities werden nicht überschrieben. Ist die Reparatur nicht verfügbar, kann der Host-Administrator die Berechtigung prüfen und, sofern zuvor keine Capability gesetzt war, [Upstream dokumentierte Funktionalität](https://github.com/royhills/arp-scan/blob/master/NEWS.md) nur auf einer vom Administrator verifizierten, root-eigenen, nicht beschreibbaren ausführbaren Systemdatei in vertrauenswürdigen übergeordneten Verzeichnissen verwenden. Der Pfad hängt von der Distribution ab; zum Beispiel:

```bash
getcap /usr/sbin/arp-scan
# Only if the verified executable is here and getcap produces no output:
sudo setcap cap_net_raw=p /usr/sbin/arp-scan
```

Ein erfolgreicher Scan, der null Geräte zurückgibt, ist kein Berechtigungsfehler. Der normale IP-Ping wird weiterhin ausgeführt, wenn der ARP-Erfassung die Berechtigung fehlt.

Die standardmäßigen **ARP-Scan-Argumente** lauten `-lgq --retry=5 --timeout=400`. Die Wiederholungseinstellung begrenzt die Gesamtzahl der Versuche pro Host, und das Timeout ist die anfängliche Antwortzeit in Millisekunden. Standardmäßig scannt Radar2 seine infrage kommenden IPv4-Schnittstellen. Um das Scannen auf eine bestimmte Schnittstelle zu beschränken, hängen Sie z. B. `--interface=br0` oder `--interface=wlan0` an.

Wenn ein ARP-Scan in einem WLAN-Netzwerk Probleme verursacht, können Sie optional `--interval=<milliseconds>` an die bestehenden ARP-Scan-Argumente anhängen, um die Rate zu verringern, mit der Anfragen gesendet werden. Beginnen Sie mit einer kleinen Erhöhung und prüfen Sie die Scandauer und die Ergebnisse. Große Intervalle können dazu führen, dass Scans in ein Timeout laufen: `--interval=200` benötigt etwa 51 Sekunden für einen Durchlauf über ein /24-Netzwerk, vor weiteren Versuchen. Radar2 begrenzt die Ausführung des ARP-Befehls auf 60 Sekunden. Lassen Sie die Standardargumente unverändert, sofern keine Anpassung notwendig ist. Weitere Details finden Sie in der [arp-scan-Handbuch](https://manpages.debian.org/trixie/arp-scan/arp-scan.1.en.html).

### Tipp für den Wechsel von radar zu radar2-adapter oder von einer Maschine auf eine andere Maschine
* Wenn Sie Radar-Adapter verschieben, können Sie die gesamte Geräteliste oder die Einstellungen ganz einfach kopieren, indem Sie
* - Gehen Sie im Admin zu den Objekten und aktivieren Sie den Expertenmodus
* - Suchen Sie nach einem Objektbaum mit dem Namen `system.adapter.radar.0` (wobei `0` die Instanz ist. Falls Sie mehrere Instanzen haben, wählen Sie die richtige aus.)
* - Ganz rechts in dieser Zeile befindet sich eine Schaltfläche mit einem Stift. Klicken Sie darauf.
* - Im Fenster wählen Sie NATIVE aus
* - in den Konfigurationsfeldern sehen Sie dann die Felder, wählen Sie den Inhalt des Feldes 'devices' aus und kopieren Sie ihn in die Zwischenablage.
* - tun Sie dasselbe auf dem Zielrechner, indem Sie in Admin/Objekte `system.adapter.radar2.0` auswählen und dann ebenfalls zu NATIVE gehen.
* - Lösche den Text im Feld 'devices' und füge die alten Werte aus der Zwischenablage ein
* - Änderungen speichern

Diese Methode, Einstellungen zu übertragen, funktioniert auch zwischen Systemen, kann aber versagen, wenn der andere Adapter eine andere Struktur hat. Die Geräteliste ist für radar und radar2 identisch. Der einzige Unterschied besteht darin, dass Sie in radar2 mehrere IP-Adressen pro Eintrag angeben können, getrennt durch ','.

## Wichtig
* Der Adapter erfordert Node.js >= 22.19.0, js-controller >= 7.2.5 und Admin >= 8.3.5.
* Der Adapter kann unter OSX möglicherweise weder Bluetooth noch arp-scan verwenden. Es ist nur ping möglich, womit IP-MAC-Adressen nicht erkannt werden können!
* Der Adapter kann auch unter Windows Probleme mit Bluetooth haben. Außerdem ist arp-scan unter Windows nicht verfügbar, daher wird nur ping verwendet, das jedoch keine IP- und MAC-Adressen erkennen kann!

## Unterschiede zum radar-Adapter
Radar2 setzt Geräte, die sofort gesehen werden, sobald sie sichtbar werden, und bei neuen IPs sogar bevor der Scan erneut startet.
Radar2 verwendet Node.js-Bibliotheken, um Bluetooth-Geräte zu finden, und kann nun auch im Benutzerbereich von ioBroker laufen, ohne Root-Zugriff zu benötigen (siehe unten die Installationsvoraussetzungen).
Sie können in einer Zeile mehr als eine IP-Adresse (jetzt sowohl IPv4 ALS AUCH IPv6) oder einen Host-Namen (keine URLs) konfigurieren, was es ermöglicht, Geräte auf mehreren Wegen zu pingen.
`arp-scan` wird verwendet, um nach MAC-Adressen zu suchen. Es läuft (sofern in seiner Befehlszeile nicht anders angegeben) auf allen Netzwerkschnittstellen, die eine externe IPv4-Adresse haben. Geräte auf Basis von MAC-Adressen über IPv6 werden also nicht erkannt, dafür aber nun gleichzeitig Geräte in drahtlosen und festen Netzwerken!

Die Verfügbarkeit von Geräten wird unterschiedlich behandelt. Jedes Gerät erhält einen <span translate="no" data-n="1"></span>-Datenpunkt, der bei jeder Erkennung mit dem aktuellen Datum und der aktuellen Uhrzeit aktualisiert wird. Am Ende jedes Scans prüft der Adapter alle lasthere-Einträge, ob sie älter sind als die aktuelle Zeit minus die konfigurierten Minuten der Abwesenheit. Geräte, die noch nie anwesend waren, haben ebenfalls keinen <span translate="no" data-n="2"></span>-Datenpunkt!

Für jedes überwachte Netzwerk- oder Bluetooth-Gerät verwenden Sie das Dropdown-Menü **Away delay** in der Gerätetabelle: Mit „Default“ wird die globale Away-Verzögerung angezeigt und verwendet, mit „Manual“ können Sie die Verzögerung in Sekunden eingeben (auch weniger als eine Minute), und „Disabled“ behält die Gerätekonfiguration bei, deaktiviert jedoch die Anwesenheitsauswertung für das Gerät. Die tatsächliche Erkennung ist durch die Scan-Häufigkeit begrenzt. Bereits vorhandene Minuteneinstellungen pro Gerät werden in Sekunden angezeigt, ohne dass sich ihre gespeicherten Werte ändern. Der Erkennungsdialog bietet dieselbe Auswahl für alle ausgewählten neuen Geräte an; standardmäßig ist „Default“ vorausgewählt, und bereits konfigurierte Geräte werden dadurch nicht verändert.

Website-Überwachung, ECB-Währungsgruppen und die Überwachung älterer HP-Tintenpatronen werden über die eigenen Schaltflächen **Website**, **Währung** und **HP-Drucker** auf der Registerkarte **Geräte** hinzugefügt. Ihre separate, kombinierte Liste unterhalb der Gerätetabelle ermöglicht das Bearbeiten im Dialogfenster und das Löschen. Die Registerkarte **Geräte** enthält eine Standardzeile für den gemeinsamen Netzwerk- und Bluetooth-Scan sowie die Abwesenheitsverzögerung, beide in Sekunden. Bestehende Einstellungen in Minuten bleiben unverändert, bis eine ausdrückliche, ganzzahlige Standardverzögerung in Sekunden eingegeben wird; ältere Installationen behalten ihre bestehende, scan-abhängige Anpassung bei. Die zusätzliche Dienstetabelle zeigt den Überwachungsstatus, das wirksame Abfrageintervall und die Abwesenheitsverzögerung der Website an; die Intervall-Auswahlliste zeigt den übernommenen Standardwert an, ohne eine eigene Zeile für den Dienststandard. Warnungen zur externen IP-Adresse und zum Wetter sind feste Zeilen mit eigenen Bearbeitungsdialogen. Die separate Registerkarte **Scan-Intervalle** wird nicht mehr benötigt. Bestehende Einträge in der Gerätetabelle funktionieren unverändert weiter. Wenn der Adapter läuft, klicken Sie auf der Registerkarte **Geräte** - sofern angezeigt - auf **Bestehende Dienst-Einstellungen übernehmen**, bestätigen Sie, prüfen Sie die neue Dienstliste und speichern Sie wie gewohnt. Die Umwandlung ändert nur den geöffneten Einstellungsdialog, behält die ursprünglichen Namen, Objekt-IDs, Zeitangaben und Metadaten bei und schreibt oder startet den Adapter erst beim Speichern neu. Doppelte IDs, gemischte MAC- und Bluetooth-Diensteinträge, fehlerhafte URLs und widersprüchliche Felder verhindern die Umwandlung; die ursprüngliche Konfiguration bleibt dann erhalten.

Bei neuen Websites geben Sie einen Namen und HTTP(S)-URLs ein (bei Bedarf durch Kommas getrennt). Die Verzögerung bei Abwesenheit bietet Standard (verwendet die globale Einstellung), Aus (deaktiviert die Überwachung) und Manuell (Verzögerung in Minuten eingeben). Zeilen für Websites, ECB-Währungen und HP-Drucker haben jeweils eigene Abfrageintervalle, Standard oder Manuell. Manuelle Abfragen von Websites erfolgen mindestens alle 1 Minute, ECB-Abfragen mindestens alle 60 Minuten und HP-Tintenabfragen mindestens alle 100 Minuten. Bestehende Zeilen ohne Überschreibung behalten den bisherigen Standardrhythmus. Die explizite Überwachung von Websites berücksichtigt abgeschlossene HTTP-Prüfungen, nicht das Alter einer fehlerfreien Beobachtung; ihre Fehlertoleranz beginnt mit dem ersten beobachteten Fehler nach einer erfolgreichen Prüfung, und Statusaktualisierungen erfolgen in der gemeinsamen Präsenzzusammenfassung. Die HP-Überwachung kann Aktiv oder Aus sein und prüft nur die Tinte. Währungen besitzen keinen zusätzlichen Ein-/Aus-Schalter. Bestehende numerische und Zeichenketten-Einstellungen behalten ihre gespeicherten Werte, bis sie ausdrücklich geändert werden. Länder bzw. Währungen wählen Sie in der Mehrfachauswahl benannter ECB-Gruppen. Neue Gruppen sind aktiv und können entfernt statt deaktiviert werden. Zuvor deaktivierte Gruppen bleiben deaktiviert, bis Sie ihren Editor ausdrücklich übernehmen und die Einstellungen speichern; der Editor erklärt, dass das Übernehmen sie reaktiviert. Das Öffnen oder Abbrechen ihres Editors, das Bearbeiten anderer Einträge oder das Speichern nicht zusammenhängender Einstellungen reaktiviert sie nicht. Die Optionen spiegeln die am 24. Dezember 2026 veröffentlichten [ECB reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) wider. Alte, nicht veröffentlichte Währungscodes bleiben sichtbar und werden nicht gelöscht; die EZB hat die RUB-Kurse am 1. März 2022 ausgesetzt. Bestehende kommagetrennte Listen werden als einzelne Auswahlen angezeigt, ohne die gespeicherte Konfiguration zu ändern; das Bearbeiten einer Auswahl speichert nur die ausgewählten Währungscodes. Neue Service-Migrationen erstellen die einzelnen Auswahlen automatisch. Nichts wird gespeichert, bis Sie die übliche Schaltfläche Speichern betätigen. Für neue Gruppen und alte HP-Drucker wird das übliche ID-Präfix ECB- bzw. HP- intern abgeleitet; Namen benötigen kein manuell eingegebenes Präfix. Bestehende Gruppen behalten ihre exakten IDs. Währungs-Datenpunkte enthalten den Betrag der Zielwährung pro 1 EUR, wobei der entsprechende ISO-Währungscode (etwa USD, CHF oder GBP) als Einheit dient. Vorhandene kompatible ECB-Kurs-Datenpunkte erhalten fehlende Einheiten, ohne ihre Werte, ihren Verlauf oder ausdrücklich angepasste Einheiten zurückzusetzen. Währungsgruppen übernehmen zunächst das bisherige Intervall für externe IP/ECB; einzelne Währungsintervalle lassen sich unabhängig vom Intervall für die externe IP ändern. Bestehende geerbte Standardwerte bleiben erhalten. Verwenden Sie für neue Druckerintegrationen den dedizierten ipp-Adapter. Die bisherige HP-Abfrage funktioniert weiterhin, mit dem ursprünglichen Mindestintervall von 100 Minuten. Neue Installationen starten mit leeren Dienst-Tabellen statt mit fiktiven ECB- und HP-Beispielen; ein Upgrade fügt keine doppelten Beispieleinträge hinzu.
Die Ermittlung des MAC-Adressen-Herstellers erfolgt nun intern und nicht mehr über das Web. Nur beim Start des Adapters wird die Datei lib/vendor.json geladen. Ist diese Datei älter als 31 Tage, wird eine neue Version aus dem Web heruntergeladen - ausschließlich beim Start des Adapters!

Der Bluetooth-Teil wurde so aktualisiert, dass Sie das zu verwendende Bluetooth-Gerät festlegen können (0, 1, ... Standard: -1 = erstes). Auf diese Weise können Sie mehrere BT-Sticks verwenden, um mehrere Adapter wie BLE und radar2 auf demselben Gerät zu betreiben (Bluetooth-LE-Treiber für ein Gerät können nicht gleichzeitig von mehreren Programmen angesprochen werden).

Wenn IP-Adressen oder Bluetooth-Geräte gefunden werden, die Sie nicht in Ihrer Geräteliste angegeben haben, werden sie in den Listen für unbekannte IP- und BT-Adressen angezeigt, und für jede davon wird ein Datenpunkt erzeugt. Auf diese Weise können Sie Personen erkennen, die sich in Ihr Netzwerk einloggen, oder neue Geräte, die eingebunden werden können.
Wenn Sie nicht möchten, dass diese Geräte als unbekannt aufgelistet werden, fügen Sie ihre Adressen unter **Netzwerk & Bluetooth** in den jeweiligen Listen für bekannte IP- bzw. Bluetooth-Adressen hinzu. Jede Adresse wird als entfernbares Chip angezeigt. Geben Sie eine neue IP/MAC- oder Bluetooth-MAC-Adresse ein und drücken Sie Enter oder +, oder fügen Sie eine durch Kommas, Leerzeichen oder Zeilenumbrüche getrennte Liste ein. Ungültige neue Adressen werden abgelehnt, und neue IPv6/MAC-Adressen werden normalisiert. Tatsächlich doppelte Adressen werden nicht hinzugefügt; zuvor gespeicherte Schreibweisen bleiben unverändert, bis sie ausdrücklich bearbeitet werden. Daher kann eine korrigierte Adresse hinzugefügt werden, falls eine alte Schreibweise zur Laufzeit nicht übereinstimmt. Bestehende Speicherformate für Zeichenketten und Arrays bleiben erhalten. Eine leere Liste bekannter IP-Adressen deaktiviert weiterhin das periodische ARP-Scanning, und die Bluetooth-Liste bleibt nur sichtbar, wenn das Speichern unbekannter Bluetooth-Geräte aktiviert ist. Die Überwachung konfigurierter Geräte bleibt davon unberührt.

Außerdem neu ist, dass die Intervalle für HP-Printer, ECB-, UWZ- und normale Scans getrennt definiert werden können. In der Zeile für Wetterwarnungen unter **Geräte** können Sie den Warntext bearbeiten und entweder Kurz oder Ausführlich wählen. Die bestehenden Zeichenketten `false` und `true` sowie die älteren booleschen Werte werden weiterhin unterstützt; unbekannte alte Werte verwenden Kurz, bis sie ausdrücklich geändert werden.

<a id="migration-der-übergeordneten-zustände"></a>

## Breaking change: Migration von Datenpunkten mit untergeordneten Objekten (nächstes Release)
Beim Upgrade von einer Version 2.x oder früher auf das Migrations-Release 3.0 (einschließlich seiner Vorabversionen) zeigt Admin eine spezielle Warnung mit einem Link zu dieser Anleitung an und bittet um Bestätigung.

**Vor dem Upgrade ein ioBroker-Backup erstellen und Skripte, Aliase, Visualisierungs-Widgets, Szenen, Verlaufseinstellungen und andere Integrationen überprüfen, die auf die alten übergeordneten Datenpunkte verweisen.** Ein Datenpunkt muss ein Blatt im ioBroker-Objektbaum sein. Radar2 speicherte bisher sowohl einen Wert als auch untergeordnete Objekte unter derselben Objekt-ID. Die nächste Version wandelt diese übergeordneten Objekte in Channels um, und zwar unter **denselben Objekt-IDs**, wobei die bestehenden IDs der untergeordneten Objekte erhalten bleiben. Die Werte, die bisher direkt unter den übergeordneten IDs gespeichert waren, sind nun unter den folgenden Datenpunkten verfügbar. Direkte Lesezugriffe und Subscriptions auf die früheren übergeordneten Datenpunkte **müssen angepasst werden**.

| Früherer Wert führende Datenpunkt-Zustand (Beispiel Instanz 0) | Nach dem Upgrade zu verwendender Zustand |
| --- | --- |
| `radar2.0.MyPhone` | `radar2.0.MyPhone._here` (bereits vorhanden; identisches Vorhandensein-Flag) |
| `radar2.0._uIPs` | `radar2.0._uIPs.list` |
| `radar2.0._uBTs` | `radar2.0._uBTs.list` |
| `radar2.0.ECB-Rates` | `radar2.0.ECB-Rates.date` |
| `radar2.0.HP-Printer` | `radar2.0.HP-Printer.lastUpdate` |
| `radar2.0.HP-Printer.ink` | `radar2.0.HP-Printer.ink.summary` |
| `radar2.0.HP-Printer.ink` | `radar2.0.HP-Printer.ink.summary` |

Die tatsächlichen Gerätenamen hängen von Ihrer konfigurierten Geräteliste ab. Die vorhandenen `_lastHere`, `_here`, `_nHere`, `_whatHere`, `lastChanged`, einzelnen Einträge für unbekannte IPs/Bluetooth, Währungs- und Patronenstatus-IDs sowie `_allHere`, `_isHere`, `_notHere`, `_nHere` und Wetterwarnstatus bleiben unverändert. Die Nutzlastformate bleiben ebenfalls unverändert. Ersetzen Sie zum Beispiel `getState('radar2.0.MyPhone')` durch `getState('radar2.0.MyPhone._here')` und aktualisieren Sie alle Abonnements des alten, wertetragenden übergeordneten Datenpunkts.

Beim Start migriert Radar2 erkannte Legacy-Parent-Objekte direkt am Ort, initialisiert einen fehlenden Ersatz-Datenpunkt aus dem bisherigen Wert und behält bereits vorhandene Ersatz-Datenpunkte sowie benutzerdefinierte Einstellungen bei. Fehlende benutzerdefinierte Einstellungen werden nur dort kopiert, wo die Berechtigungen es erlauben; Konflikte werden protokolliert, und die bisherigen Einstellungen und Werte bleiben im nativen Migrationsdatensatz des Kanals erhalten. Die Objektberechtigungen des Kanals sind auf die Schnittmenge aus den bisherigen Objekt- und Datenpunktberechtigungen beschränkt, um diesen Datensatz zu schützen. Ein neu erstellter Ersatz-Datenpunkt übernimmt die bisherige ACL; bestehende Berechtigungen von Ersatz-Datenpunkten werden niemals erweitert. Die Migration ist neustartsicher und löscht niemals rekursiv ein Gerät oder ein untergeordnetes Objekt. Nicht erkannte oder geschützte Legacy-Objekte sowie in Konflikt stehende Ersatzobjekte bleiben zur manuellen Prüfung erhalten; die betroffene Scan-Kategorie oder das betroffene Gerät wird übersprungen, wenn seine Hierarchie nicht vorbereitet werden kann. Historische Datensätze, die Logging-Adapter unter den bisherigen IDs gespeichert haben, werden **nicht** automatisch umgezogen. Skripte, Aliase, VIS-Projekte, Szenen und Verlaufsabfragen werden **nicht** automatisch umgeschrieben. Prüfen Sie diese Referenzen sowie die Logging-Einstellungen vor und nach dem Upgrade und passen Sie sie bei Bedarf selbst an. Wird ein Gerät aus der gespeicherten Konfiguration entfernt, löscht Radar2 beim nächsten Start dessen erkannte, vom Adapter verwaltete Datenpunkte und Kanäle. Deaktivierte, vorübergehend nicht erreichbare und weiterhin konfigurierte Geräte bleiben erhalten. Der Adapter entfernt nicht rekursiv unbekannte, manuell gepflegte, geschützte oder in Konflikt stehende Objekte; diese können zur manuellen Prüfung in einem Kanal verbleiben. Historische Datensätze und externe Referenzen werden nicht umgeschrieben; prüfen Sie nach dem Entfernen eines Geräts die Systemzustandsanzeige auf fehlende Referenzen. Vorhandene individuelle Objektnamen bleiben erhalten, während bisherige automatische Namen aus IDs durch aussagekräftige Namen ersetzt werden.

## Gerätemanager
Öffnen Sie im ioBroker-Admin die Seite <b>Geräte</b> und wählen Sie die Instanz Radar2 aus. Radar2 listet gültig konfigurierte Anwesenheitsüberwachungen für Netzwerk und Bluetooth sowie Erreichbarkeitsüberwachungen für HTTP(S) auf und verwendet dabei die vorhandenen Objekt-IDs und Namen. Kompakte Karten kennzeichnen die Kategorie der Überwachung und zeigen einen einzeiligen, übersetzten Anwesenheits- bzw. Erreichbarkeitsstatus an, der auf `_here` und dem vorhandenen Zeitstempel `_lastHere` basiert, als einzeiliger nativer Indikator. Die Details zeigen die konfigurierten Methoden und `_whatHere`. Deaktivierte Überwachungen werden als deaktiviert angezeigt, ohne veralteten Anwesenheitsstatus. Die Karten erscheinen, nachdem der erste Scan abgeschlossen ist. Falls die Seite Geräte während des Adapterstarts geöffnet wurde, laden Sie sie neu. Wetter-, Wechselkurs-, Drucker- und Daten zur Erkennung unbekannter Geräte werden nicht als Anwesenheitsüberwachungen dargestellt.

Die Karten sind schreibgeschützt und verwenden die Zustände, die bereits durch normale Radar2-Scans gepflegt werden. Es findet kein zusätzlicher Scan statt, es werden keine Zustände angelegt und keine Konfiguration geändert. Um einen Monitor hinzuzufügen, zu bearbeiten oder zu entfernen, verwenden Sie die normale Konfiguration der Radar2-Instanz (verlinkt in den Details). Dadurch werden widersprüchliche Änderungen an derselben Geräteliste vermieden.

## Entwicklung
Der Node.js-Adapter-Backend ist in TypeScript geschrieben. Führen Sie `npm ci`, `npm run build`, `npm run check`, `npm run lint` und `npm test` lokal aus. Um die Discovery-Dialog-Komponente neu zu bauen, führen Sie `npm ci --prefix src-admin` und `npm run build:admin` aus. Die kleine GUI-API-2-Federated-Komponente verwendet die React-/MUI-/GUI-Module von Admin wieder, und ihre generierten Dateien sind in einem mit einem Fingerprint versehenen `admin/discovery/<build-id>/`-Verzeichnis enthalten. Der Build aktualisiert alle Schema-Referenzen auf dieselbe Modul-URL und denselben Remote-Namen, um veraltete Caches nach der Installation eines anderen Builds mit derselben Adapter-Version zu vermeiden. Verwenden Sie `npm run test:integration` für Tests in einem isolierten ioBroker-Controller. Ein Build erzeugt JavaScript in `build/`, das von ioBroker zur Laufzeit verwendet wird. Verwenden Sie `npm pack` nach einem erfolgreichen Build, um ein Testinstallationsarchiv zu erzeugen. Echte Bluetooth-, Drucker- und LAN-Tests erfordern kompatible Hardware und ein geeignetes Testnetzwerk. Siehe [Validierungs- und Hardware-Testmatrix](/#/docs/adapterref/iobroker.radar2/docs/test-matrix.md) für den Entwicklungskandidaten, einschließlich der verifizierten Berechtigungsreparatur, des Neustartverhaltens und der verbleibenden Testabdeckung.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (@Voodoo2man) **BREAKING CHANGE:** Corrected the object hierarchy: former parent states are now channels, with their values moved to child states. References in scripts, aliases, VIS, scenes and history configurations must be updated; see the migration table above. Existing leaf IDs remain unchanged.
- (@Voodoo2man) Migrated the entire adapter backend to TypeScript and updated vulnerable dependencies.
- (@Voodoo2man) Upgraded the backend to TypeScript 7 and switched to the shared ioBroker Oxlint/Oxfmt development tooling.
- (@Voodoo2man) Modernized the responsive settings interface, simplified device editing and address entry, and refreshed the adapter icon.
- (@Voodoo2man) Added network and Bluetooth device discovery with multi-selection and automatic address entry, including a built-in network search when arp-scan is unavailable.
- (@Voodoo2man) Simplified Bluetooth source selection with automatic detection of local controllers and BLE Gateway instances.
- (@Voodoo2man) Added configurable per-device away delays in seconds and individual polling intervals for websites, currency exchange rates and HP printer ink monitoring.
- (@Voodoo2man) Simplified website, currency, printer and weather warning settings, including currency/country selection and weather warning detail.
- (@Voodoo2man) Added Device Manager cards with live presence information for configured monitors.
- (@Voodoo2man) Switched to system ping and improved network and Bluetooth diagnostics in System Health, including guided permission repair and automatic Linux arp-scan installation.
- (@Voodoo2man) Added meaningful localized data point names, preserved existing custom names and settings, and safely removed adapter-owned objects for deleted devices.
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