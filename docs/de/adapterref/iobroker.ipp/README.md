---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ipp/README.md
title: ioBroker Internet Printing Protocol
hash: ceAcJf+Ghtkd1PbLdYCIw3Y7fF62Sth1KZQRirmDTYY=
---
# ioBroker Internet Printing Protocol

![NPM-Version](https://img.shields.io/npm/v/iobroker.ipp.svg)
![Anzahl der Installationen](https://iobroker.live/badges/ipp-installed.svg)

![Illustration zur Netzwerkdruckerüberwachung](../../../en/adapterref/iobroker.ipp/admin/ipp-banner.jpg)

## ioBroker Internet Printing Protocol Adapter

Der Adapter fragt konfigurierte Netzwerkdrucker mithilfe des Internet Printing Protocol (IPP) ab und veröffentlicht Informationen zur Verfügbarkeit (schreibgeschützt), zum Druckerstatus, zum Toner- oder Tintenstand sowie zu unterstützten Seitenzählern. Er verwendet `Get-Printer-Attributes` Die Kompatibilität basiert auf IPP/2.0; die Geräte- und Firmware-Unterstützung variiert, daher werden optionale Attribute möglicherweise nicht von allen Druckern gemeldet. Die Kompatibilität hängt von der IPP-Implementierung des jeweiligen Druckers ab; es wurde kein bestimmtes Gerät hinsichtlich dieser Implementierung getestet.

Für das Protokollmodell und die Attributdefinitionen siehe [RFC 8011](https://www.rfc-editor.org/rfc/rfc8011.html) .

Es werden Node.js 22 oder neuer, Admin 8.2.0 oder neuer und js-controller 7.2.2 oder neuer benötigt.

## Konfiguration

Konfigurieren Sie das Abfrageintervall und das Anforderungs-Timeout oben auf der Konfigurationsseite des Adapters. Fügen Sie Drucker darunter im Device Manager hinzu und verwalten Sie sie. Verwenden Sie dessen Aktionen **Drucker hinzufügen**, **Drucker suchen**, **Bearbeiten** und **Entfernen**. Die Druckerkarten zeigen den konfigurierten Host, den aktuellen Verbindungsstatus und, sofern gemeldet, das Modell an. Beim Entfernen eines Druckers oder bei der Bereinigung von Altbeständen behält der Adapter einen Objektbaum bei, wenn ein untergeordneter Datenpunkt `common.custom`-Einstellungen hat, und schreibt eine Warnung ins Protokoll. Ein entfernter Drucker wird nicht mehr abgefragt, daher können beibehaltene Werte veralten. Wenn Sie die benutzerdefinierten Einstellungen übertragen oder entfernt haben, können Sie die beibehaltenen Objekte bei Bedarf manuell löschen.

Druckerkonfigurationen verwenden pro Instanz einen gesicherten Dateispeicher (zum Beispiel `ipp.0/printer-config.json`). Alte `native.printers`- und pro Instanz gespeicherte Dateien werden automatisch migriert. Die bisherige gemeinsame `ipp/printer-config.json` muss manuell über den Device Manager der entsprechenden Instanz wiederhergestellt werden. Bestehende `info`-IDs bleiben weiterhin nutzbar, neue Drucker können jedoch `info` nicht verwenden.

## Automatische Druckererkennung

Verwenden Sie im Device Manager die Aktion **Drucker suchen**, um `_ipp._tcp`- und `_ipps._tcp`-Dienste per mDNS auf verfügbaren IPv4- und IPv6-Schnittstellen zu finden (bis zu zehn Sekunden). Der Scan kombiniert Datensätze aus mehreren Antworten und fordert SRV-/TXT-Details an. Er kontaktiert keine Drucker und sendet keine Druckaufträge.

Prüfen Sie jedes Ergebnis, bevor Sie es hinzufügen. Der angekündigte SRV-Datensatz liefert Host und Port; TXT `rp` liefert den Ressourcenpfad. Fehlt `rp` oder ist ungültig, prüfen Sie den Pfad vor dem Speichern. IPPS wird bevorzugt, wenn beide Protokolle denselben Drucker identifizieren, und bestehende Konfigurationen werden übersprungen. `ioBroker.discovery` kann eine Adapter-Instanz vorschlagen, Drucker fügen Sie hier jedoch einzeln hinzu.

Die Erkennung benötigt Multicast-mDNS, das das Druckernetzwerk erreichen muss. Firewalls oder isolierte VLANs können es blockieren. Es findet kein Subnetz- oder Portscan statt. Das Debug-Logging meldet die Anzahl der Antworten, Dienst-Datensätze und akzeptierten Ergebnisse.

| Einstellung               | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AUSWEIS                   | Stabiler Objektbaumbezeichner; verwenden Sie 1-32 Buchstaben, Ziffern, Unterstriche oder Bindestriche. Deutsche Umlaute werden transliteriert (`ä` Zu `ae`, `ö` Zu `oe`, `ü` Zu `ue`, `ß` Zu `ss` Die ID kann nach ihrer Erstellung nicht mehr geändert werden, da sie die Status-IDs des Druckers bestimmt.                                                                                        |
| Etikett                   | Anzeigename für den Drucker.                                                                                                                                                                                                                                                                                                                                                                        |
| Gastgeber                 | Drucker-Hostname oder IP-Adresse ohne Schema, Port, Anmeldeinformationen, Pfad, Abfrage, Fragment oder eingebettete Leerzeichen. IPv6-Literale müssen in eckige Klammern gesetzt werden.                                                                                                                                                                                                            |
| Hafen                     | IPP-Port; Standardwert ist `631` Die                                                                                                                                                                                                                                                                                                                                                                |
| IPP-Ressourcenpfad        | Absoluter Ressourcenpfad ohne `..`, Leerzeichen, Abfrage oder Fragment; Standardwert ist `/ipp/print` Die                                                                                                                                                                                                                                                                                           |
| Verwenden Sie TLS         | Verwenden Sie IPPS über TLS.                                                                                                                                                                                                                                                                                                                                                                        |
| TLS-Zertifikat überprüfen | Empfohlen mit IPPS. Wenn die Option nicht aktiviert ist, ist die Verbindung verschlüsselt, der Drucker wird jedoch nicht authentifiziert. Lassen Sie die Option nur in einem vertrauenswürdigen Netzwerk und bei einem Drucker deaktiviert, dessen Zertifikat nicht überprüft werden kann. Die bisherige Standardeinstellung (deaktiviert) und die gespeicherten Einstellungen bleiben unverändert. |

Das Abfrageintervall ist standardmäßig auf 60 Sekunden eingestellt und kann zwischen 10 Sekunden und 24 Stunden variieren. Das Anfrage-Timeout beträgt standardmäßig 5000 ms und ist auf 500–30000 ms begrenzt; es stellt eine feste Frist für die vollständige Anfrage und Antwort dar, einschließlich langsamer oder unvollständiger Antworten. Der Adapter sendet ausschließlich schreibgeschützte Daten. `Get-Printer-Attributes` Es handelt sich um einen reinen Funktionsmodus; er sendet keine Druckaufträge und ändert keine Druckereinstellungen. Konfigurieren Sie nur Drucker, die einen IPP-Endpunkt am ausgewählten Host, Port und Ressourcenpfad bereitstellen.

Leere Platzhalterzeilen werden beim Start und der Migration ignoriert. Andere ungültige Druckzeilen werden mit einer Warnung übersprungen, die die ungültigen Felder identifiziert. Die Debug-Protokollierung meldet konfigurierte Feldnamen und Werttypen, ohne die konfigurierten Werte auszugeben.

Wenn ein Drucker ausgeschaltet oder vorübergehend nicht erreichbar ist, markiert der Adapter ihn ohne Warnung im Protokoll als offline; Verbindungs- und Timeout-Details sind im Debug-Modus verfügbar. Fehler im IPP-Protokoll, TLS und in der Konfiguration werden weiterhin als Warnungen angezeigt.

## Staaten

Jeder Drucker hat die Kanäle `status`, `supplies`, `counters` und `details`.

- **Status:** `status.unreach` ist der Verbindungsindikator (`true`, wenn offline, `false`, wenn erreichbar; Rolle `indicator.maintenance.unreach`). Der bestehende `status.online`-Zustand bleibt aus Kompatibilitätsgründen daneben erhalten und ist zur Entfernung vorgesehen. Modell-, Meldungs- und numerische Zustände werden veröffentlicht, sofern unterstützt. Ein nicht erreichbarer Drucker hat den Zustand `0` (`off`), und seine letzten Messwerte bleiben im Offline-Zustand erhalten. Modellwerte verwenden den vollständigen `printer-make-and-model`; Meldungen verwenden englische IPP-Reason/State-Bezeichnungen.
- **Verbrauchsmaterial:** Toner- und Tintenstände werden direkt als Prozentwerte aus IPP `marker-levels` übernommen. Anzeigenamen verwenden erkannte Bezeichnungen für Markertyp und Farbe oder greifen auf `Supply N` zurück. Wird ein bestätigter Austausch im selben IPP-Markersteckplatz vorgenommen, wird der alte numerische Messwert gelöscht, ohne dessen Zustands- und Verlaufseinstellungen zu entfernen. Fehlt ein Steckplatz im Drucker oder sind die Daten ungültig, bleibt der letzte Messwert erhalten und sein Zeitstempel wird nicht aktualisiert.
- **Zähler:** `pages_completed`, `impressions_completed` und `media_sheets_completed` werden nur angelegt, wenn sie gemeldet werden. Fehlende Zähler- und Detailwerte werden nach einer erfolgreichen Abfrage gelöscht, auch nach einem Neustart.
- **Details:** Zurückgegebene skalare numerische, boolesche und Zeichenkettenattribute, die nicht bereits an anderer Stelle dargestellt werden, werden bereitgestellt. Ausgenommen sind Attribute, die der Adapter ausdrücklich ausschließt (etwa Fähigkeits- und Standardfelder sowie rohe Markerwerte). Arrays und Objekte werden weggelassen. IDs leiten sich von den Attributnamen ab und können sich bei nicht kanonischen Namen oder Kollisionen ändern.

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.5.0 (2026-12-22)

- (Voodoo2man) Cleared readings for replaced toner and ink markers without deleting state objects, and clarified IPPS certificate verification.
- (Voodoo2man) Updated dependencies to address npm audit findings and improved CI validation.
- (Voodoo2man) Added the `unreach` state with the new `indicator.maintenance.unreach` role alongside `online`.

### 0.4.1 (2026-11-25)

- (Voodoo2man) Improved discovery across IPv4 addresses and scoped IPv6 interfaces, matched DNS-SD names case-insensitively, and combined split mDNS service records with diagnostics.

### 0.4.0 (2026-11-22)

- (Voodoo2man) Added manual IPP/IPPS printer discovery with review-before-save in the Device Manager and shared-instance detection support for `ioBroker.discovery`.

### 0.3.0 (2026-11-19)

- (Voodoo2man) Exposed printer online/offline status in ioBroker Admin.
- (Voodoo2man) Preserved custom states in printer objects during cleanup.
- (Voodoo2man) Prevented empty legacy printer rows from causing startup warnings.

### 0.2.1 (2026-11-11)

- (Voodoo2man) Hardened printer configuration storage with normalized request timeouts, safer migration, per-instance file isolation, and cleanup of owned orphaned legacy roots.
- (Voodoo2man) Treated temporary printer gateway errors as offline states without warning-level logs.
- (Voodoo2man) Improved published printer data with stable detail IDs, English IPP reason labels, complete model names, and scalar text details that may retain printer-localized wording.
- (Voodoo2man) Combined basic settings and printer management on one configuration page.

Older release notes are available in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 Voodoo2man <Voodoo2man@outlook.de>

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