---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.opnsense/README.md
title: ioBroker.opnsense
hash: S741hg7D3e5ECv7eLRhuvIWPf/W6cuUmN6TELewxPpE=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.opnsense.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.opnsense.svg)
![Anzahl der Installationen](https://iobroker.live/badges/opnsense-installed.svg)
![Testen und Veröffentlichen](https://github.com/AlanSRU/ioBroker.opnsense/workflows/Test%20and%20Release/badge.svg)

[![Logo](https://github.com/AlanSRU/ioBroker.opnsense/blob/main/admin/opnsense.png)](https://opnsense.org)

# ioBroker.opnsense

## OPNsense-Adapter für ioBroker

Überwacht und steuert eine [OPNsense®](https://opnsense.org/)-Firewall über die in OPNsense integrierte API. Auf der Firewall ist kein Plugin nötig. Eine Adapter-Instanz kommuniziert mit einer Firewall; legen Sie für jede Firewall eine Instanz an, auch für jeden Knoten eines HA-Paares.

Das bietet der Adapter:

- **System**: Version, verfügbare Updates (mit täglicher Update-Prüfung), CPU-Auslastung, Last, Speicher, Swap, Festplatten- und mbuf-Auslastung, Temperatur, Betriebszeit
- **Schnittstellen**: Linkstatus, Adressen, MAC, Medium, Leitungsgeschwindigkeit, Zähler für Bytes, Pakete und Fehler sowie Live-Empfangs- und Senderaten in bit/s
- **Gateways**: Online-Status, Latenz, Standardabweichung, Paketverlust
- **Dienste**: Laufstatus jedes Dienstes, optional mit Schaltflächen zum Starten, Stoppen und Neustarten
- **Netzwerk und Anwesenheit**: DHCP-Leases (Dnsmasq und Kea) und ARP-Tabelle, zusammengeführt zu einer Hostliste, DHCP-Pool-Auslastung; Anwesenheitsgeräte mit einem entprellten `present`-Flag, Zeitpunkt der letzten Sichtung und einer Wake-on-LAN-Schaltfläche
- **VPN**: OpenVPN-Server (verbundene Clients) und -Clients, WireGuard-Tunnel und -Peers, IPsec-Tunnel
- **CARP**: Schalter zum Aktivieren und für den Wartungsmodus, Master-/Backup-Status pro CARP-virtueller IP
- **Firewall**: Regeln, optional mit Ein-/Aus-Schalter (wird sofort angewendet), Aliase
- **Steuerung**: optionale Schaltflächen für Neustart und Herunterfahren
- **Skripte**: `sendTo`-Befehle für Wake-on-LAN, Dienste, Regeln, Aliase und die Hostliste

OPNsense ist eine eingetragene Marke der Deciso B.V. Dieser Adapter ist ein Community-Projekt und steht in keiner Verbindung zur Deciso B.V. oder zum OPNsense-Projekt und wird von diesen nicht unterstützt. Das Logo ist das offizielle OPNsense-Logo, unverändert verwendet gemäß der [OPNsense-Markenrichtlinie](https://opnsense.org/legal-guidelines/).

## Anforderungen

- OPNsense 26.7 oder neuer (entwickelt und getestet mit 26.7.10)
- Für Wake-on-LAN: das Plugin **os-wol** (System > Firmware > Plugins)
- Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, admin 7.8.23 oder neuer

## Einrichtung der Firewall

1. Legen Sie unter **System > Access > Users** einen eigenen Benutzer für ioBroker an. Dieser braucht weder eine Login-Shell noch ein Passwort, das Sie kennen müssen (aktivieren Sie „Generate a scrambled password“).
2. Vergeben Sie die Berechtigungen für die Funktionen, die Sie nutzen (**Effective privileges** beim Benutzer oder bei einer Gruppe). Nur-Lese-Nutzung:

   | Besonderheit                                   | Berechtigung                                                          |
   | ---------------------------------------------- | --------------------------------------------------------------------- |
   | Verbindungsprüfung, Systemstatus (immer nötig) | Lobby: Dashboard                                                      |
   | Versions- und Update-Informationen             | System: Firmware                                                      |
   | CPU-Auslastung                                 | Diagnostics: System Activity                                          |
   | Schnittstellen                                 | Status: Interfaces, Reporting: Traffic                                |
   | Gateways                                       | System: Gateways                                                      |
   | Dienste (auch Starten/Stoppen/Neustarten)      | Status: Services                                                      |
   | DHCP-Leases und -Pools                         | Services: Dnsmasq DNS/DHCP: Settings und/oder Services: DHCP: Kea(v4) |
   | ARP-Tabelle, Anwesenheit                       | Diagnostics: ARP Table                                                |
   | Anwesenheitsprüfung per Ping                   | Diagnostics: Ping                                                     |
   | CARP (auch die Schalter)                       | Interfaces: Virtual IPs: Status                                       |
   | WireGuard / OpenVPN / IPsec                    | VPN: WireGuard: Status / Status: OpenVPN / Status: IPsec              |
   | Firewall-Regeln (auch der Schalter)            | Firewall: Rules \[new]                                                |
   | Aliase                                         | Firewall: Aliases                                                     |
   | Hinzufügen/Entfernen von Alias-Einträgen       | Diagnostics: PF Table IP addresses                                    |
   | Wake-on-LAN                                    | Services: Wake on LAN                                                 |
   | Neustart und Herunterfahren                    | Diagnostics: Reboot System, Diagnostics: Halt system                  |

   Fehlende Berechtigungen führen nicht zum Absturz des Adapters: Er protokolliert einmalig, welcher Endpunkt abgelehnt wurde, und arbeitet mit dem Rest weiter. Mehrere dieser Berechtigungen erlauben auch Änderungen auf der Firewall (OPNsense trennt bei den meisten Seiten nicht zwischen Lesen und Schreiben). Vergeben Sie deshalb nur die Berechtigungen, die Sie tatsächlich nutzen.
3. Bearbeiten Sie den Benutzer und klicken Sie unter **API keys** auf **+**. Der Browser lädt eine Datei mit Schlüssel und Secret herunter; das Secret wird nur einmal angezeigt.

## Einrichtung des Adapters

### Verbindung

| Einstellung                    | Bedeutung                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Adresse der Firewall           | IP-Adresse oder Hostname der OPNsense-Weboberfläche                                                                                                                                                                                                                                                                                                                    |
| Protokoll / Port               | Üblicherweise HTTPS auf Port 443. Bei einfachem HTTP werden die API-Zugangsdaten unverschlüsselt übertragen; vermeiden Sie das.                                                                                                                                                                                                                                        |
| Zertifikatsprüfung             | **Trust only this certificate fingerprint** (Standard) funktioniert mit dem selbstsignierten Zertifikat von OPNsense und erkennt trotzdem einen anderen Server. **Verify with trusted CAs** benötigt ein Zertifikat einer öffentlichen oder lokal vertrauenswürdigen CA, dessen Name zur Adresse passt. **Do not verify** ist unsicher und nur für Testzwecke gedacht. |
| Zertifikats-Fingerprint        | SHA-256-Fingerprint des Zertifikats der Firewall. **Read certificate fingerprint** trägt ihn ein; vergleichen Sie ihn vor dem Speichern mit **System > Trust > Certificates** auf der Firewall. Wird das Zertifikat der Firewall erneuert, lesen Sie es erneut ein.                                                                                                    |
| API-Schlüssel / API-Secret     | Aus der Datei, die die Firewall beim Erstellen des Schlüssels heruntergeladen hat                                                                                                                                                                                                                                                                                      |
| Zeitüberschreitung der Anfrage | Zeitlimit für einen einzelnen API-Aufruf (2–60 s)                                                                                                                                                                                                                                                                                                                      |

**Test connection** prüft die Werte im Formular, bevor Sie sie speichern.

### Daten

Der Adapter fragt in vier Gruppen ab, jede mit eigenem Intervall:

| Gruppe                        | Standard     | Reichweite |
| ----------------------------- | ------------ | ---------- |
| Schnittstellen und Gateways   | 10 s         | 5–3600 s   |
| System, Dienste, VPN, CARP    | 30 s         | 10–3600 s  |
| DHCP-Leases, ARP, Anwesenheit | 60er Jahre   | 15–3600 s  |
| Versionen, Regeln, Aliase     | 300 Sekunden | 60–86400 s |

Alle API-Aufrufe laufen nacheinander ab, und jede Gruppe wartet, bis ihr vorheriger Lauf abgeschlossen ist, damit eine langsame Firewall nicht überlastet wird. Befehle (Schalter, Schaltflächen, Skriptbefehle) werden vor wartenden Statusabfragen ausgeführt; mehr als 20 wartende Befehle werden abgelehnt. Jede Funktion lässt sich einzeln abschalten; ihre Objekte werden dann beim Start des Adapters gelöscht, außer bei Datenpunkten mit Historie oder anderen benutzerdefinierten Einstellungen (das Protokoll gibt an, welche). Das Abschalten von **Read DHCP leases and ARP table** löscht außerdem die Anwesenheitsgeräte mit den von Ihnen vergebenen Namen. Firewall-Regeln und Aliase sind standardmäßig deaktiviert. Mit **Only rules whose description contains** können Sie die Regeln auf diejenigen beschränken, die Sie markiert haben, etwa mit `[iob]` in der Beschreibung.

**Check for firmware updates once a day** (standardmäßig aktiviert) veranlasst die Firewall, den Paketserver zu kontaktieren, sofern die Firewall oder jemand anderes nicht bereits innerhalb des letzten Tages geprüft hat. Ohne Prüfung weiß OPNsense nicht, ob ein Update verfügbar ist, und `system.updateAvailable` bleibt leer. Die Prüfung benötigt die Berechtigung „System: Firmware“.

### Netzwerk und Anwesenheit

- **DHCP-Leases und ARP-Tabelle auslesen** füllt den Ordner `network` mit Anzahlen und einer JSON-Hostliste. Dnsmasq und Kea werden unterstützt. Für jeden DHCP-Bereich wird außerdem die Poolgröße, die aktiven Leases darin und die Auslastung in Prozent gemeldet (`network.dhcp.<interface>`).
- **Anwesenheitsgeräte**: eine Zeile pro Gerät, das Sie verfolgen möchten, mit einem Namen, der MAC-Adresse und optional der OPNsense-Schnittstelle (`lan`, `opt1`, …) für Wake-on-LAN. Wenn Sie **Aktiv** abwählen, wird ein Gerät pausiert, seine Objekte (und deren Verlaufseinstellungen) bleiben erhalten. Das Löschen der Zeile entfernt die Objekte.
- **Für jeden gesehenen Host ein Gerät anlegen** fügt für jede MAC-Adresse, die die Firewall kennt, ein Gerät hinzu. Namen, die Sie diesen Geräten in der Objektansicht geben, bleiben erhalten.
- **Nach der letzten Sichtung weiterhin als anwesend führen** vermeidet falsche "abwesend"-Ereignisse, wenn ein Telefon kurz in den Schlafmodus wechselt.
- **Anwesenheitsgeräte vor der Meldung als abwesend prüfen** (standardmäßig aktiviert): Wenn ein Gerät aus der Anwesenheitsliste nicht mehr gesehen wird, pingt die Firewall dessen letzte Adresse für einige Sekunden an, höchstens drei Geräte pro Netzwerkabfrage, wobei sie sich abwechseln, wenn mehrere warten. Ein Gerät, das noch vorhanden ist, antwortet (zumindest auf die ARP-Anfrage der Firewall, auch wenn es Pings ignoriert) und bleibt anwesend. Dafür werden das Recht "Diagnostics: Ping" und eine Schonfrist benötigt, die länger ist als das Netzwerk-Abfrageintervall. Die Ping-Jobs heißen "ioBroker presence probe (opnsense.0)" und werden sofort wieder entfernt.

Ein Gerät gilt als gesehen, wenn es einen aktuellen Eintrag in der ARP-Tabelle der Firewall hat. FreeBSD behält ARP-Einträge bis zu 20 Minuten, daher kann es bis zu dieser Zeit dauern, bis ein Gerät, das das Netzwerk verlassen hat, als abwesend gemeldet wird. Ein Gerät, das zurückkehrt, wird gesehen, sobald es Datenverkehr über die Firewall sendet.

Objekte von Dingen, die aus der Firewall verschwinden (ein entferntes Gateway, Peer, DHCP-Bereich oder Anwesenheitseintrag), werden gelöscht, außer wenn für eines davon ein Verlauf oder eine andere benutzerdefinierte Einstellung konfiguriert ist: Diese bleiben erhalten, und das Protokoll weist einmal pro Start darauf hin.

### Kontrolle

- **Starten, Stoppen und Neustarten von Diensten erlauben** erstellt die Dienst-Schaltflächen (standardmäßig deaktiviert). Dienste, die OPNsense als essenziell kennzeichnet (zum Beispiel die Weboberfläche oder die Paketfilterung), erhalten nur eine Neustart-Schaltfläche.
- **Ein- und Ausschalten von Firewall-Regeln erlauben** macht `firewall.rules.<uuid>.enabled` zu einem schreibbaren Schalter und erlaubt den Skriptbefehl `setRuleEnabled` (standardmäßig deaktiviert). Ohne diese Option werden die Regeln nur lesend angezeigt.
- **Hinzufügen und Entfernen von Alias-Einträgen erlauben** erlaubt die Skriptbefehle `aliasAddEntry` und `aliasRemoveEntry` (standardmäßig deaktiviert). Die Alias-Objekte sind in jedem Fall schreibgeschützt.
- **Neustart und Herunterfahren der Firewall erlauben** erstellt `control.reboot` und `control.halt` (standardmäßig deaktiviert). Wer in ioBroker Datenpunkte schreiben darf, kann dann Ihr Netzwerk lahmlegen.

## Sicherheit

- **Zertifikats-Pinning.** Im Standardmodus schließt der Adapter den TLS-Handshake ohne CA-Validierung ab (das Zertifikat von OPNsense ist selbstsigniert). Anschließend vergleicht er den SHA-256-Fingerabdruck des Zertifikats mit dem von Ihnen gespeicherten. Nur bei exakter Übereinstimmung wird der Socket an die HTTP-Schicht übergeben, sodass die API-Zugangsdaten niemals an einen Server gesendet werden, der die Prüfung nicht besteht. "Zertifikat-Fingerabdruck auslesen" öffnet eine Verbindung, die lediglich das Zertifikat liest und nichts sendet.
- **Zugangsdaten** (API-Schlüssel und -Secret) werden verschlüsselt gespeichert und sind für andere Adapter nicht sichtbar. Sie werden niemals protokolliert.
- **Minimale Berechtigungen.** Geben Sie dem API-Benutzer nur die Berechtigungen für die Funktionen, die Sie nutzen (siehe Tabelle oben).

## Objekte

| Objekt                             | Inhalt                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                  | Firewall erreichbar und API antwortet. Wird nach zwei aufeinanderfolgenden fehlgeschlagenen Aufrufen auf false gesetzt.                                                                                                                                                                                                                   |
| `system.*`                         | `version`, `versionName`, `updateAvailable`, `latestVersion`, `updateStatus`, `updateNeedsReboot`, `lastUpdateCheck`, `hostname`, `osVersion`, `cpuModel`, `cpuUsage`, `load1/5/15`, `memoryUsage`, `memoryTotal`, `swapUsage`, `diskUsage`, `mbufInUse`, `temperature` (nur wenn das Gerät einen Sensor hat), `uptime` (s), `uptimeText` |
| `interfaces.<id>.*`                | `up`, `status`, `enabled`, `description`, `device`, `ipv4`, `subnetv4`, `ipv6`, `subnetv6`, `mac`, `mtu`, `media`, `lineRate`, `gateway`, `rxBytes`, `txBytes`, `rxRate`, `txRate` (bit/s), Pakete, Fehler, `collisions`                                                                                                                  |
| `gateways.<name>.*`                | `online` (und dessen Kehrwert `unreachable`), `status`, `statusText`, `latency` (ms), `latencyStdDev`, `packetLoss` (%), `address`, `monitorIp`                                                                                                                                                                                           |
| `services.<id>.*`                  | `running`, `description`, Schaltflächen `start`, `stop`, `restart`. Dienste mit mehreren Instanzen erhalten die Instanz in ihrer ID, zum Beispiel `dpinger_WAN_DHCP`.                                                                                                                                                                     |
| `network.*`                        | `leaseCount`, `arpCount`, `onlineCount`, `hosts` (JSON)                                                                                                                                                                                                                                                                                   |
| `network.dhcp.<interface>.*`       | `size`, `used`, `free`, `utilization` (%) der DHCP-Pools                                                                                                                                                                                                                                                                                  |
| `devices.<mac>.*`                  | `present` (und der Kehrwert `unreachable`), `lastSeen`, `ip`, `hostname`, `mac`, `interface`, `leaseEnds`, Schaltfläche `wake`                                                                                                                                                                                                            |
| `vpn.openvpn.servers.server<id>.*` | `description`, `running`, `clientCount`, `clients` (JSON)                                                                                                                                                                                                                                                                                 |
| `vpn.openvpn.clients.client<id>.*` | `connected` (und der Kehrwert `unreachable`), `state`, `connectedSince`, `virtualAddress`, `remoteHost`, Byte-Zähler                                                                                                                                                                                                                      |
| `vpn.wireguard.<tunnel>.*`         | `up`, `device`, `listenPort`, `peerCount`, `connectedPeers`, und `peers.<key>.connected` / `unreachable` / `latestHandshake` / `endpoint` / `allowedIps` / Byte-Zähler                                                                                                                                                                    |
| `vpn.ipsec.<name>.*`               | `connected` (und der Kehrwert `unreachable`), `description`, `localAddress`, `remoteAddress`, `version`, `installedFor` (s), Byte-Zähler                                                                                                                                                                                                  |
| `carp.*`                           | Schalter `enabled` und `maintenanceMode`, `demotion`; `vips.<if>_vhid<n>.master` / `status` / `address` (nur bei Firewalls mit CARP)                                                                                                                                                                                                      |
| `firewall.rules.<uuid>.*`          | `enabled` (ein Schalter, wenn das Schalten erlaubt ist), `description`, `interface`, `action`, `direction`, `uuid`. Nur Regeln, die Sie erstellt haben (Firewall > Regeln); automatische und veraltete Regeln werden ausgelassen.                                                                                                         |
| `firewall.aliases.<name>.*`        | `entries` (JSON), `entryCount`, `resolvedCount`, `type`, `enabled`, `description`. Nur Aliase, die Sie erstellt haben.                                                                                                                                                                                                                    |
| `control.reboot`, `control.halt`   | Nur wenn dies in den Einstellungen erlaubt ist                                                                                                                                                                                                                                                                                            |

Werte, die die Firewall nicht meldet, werden weggelassen und nicht durch Platzhalter ersetzt.

## Skriptbefehle

Alle Befehle antworten mit `{ result }` oder `{ error }`.

```js
// Wake a host (the interface is optional when the MAC is in a lease, the ARP table or the presence list)
sendTo('opnsense.0', 'wakeOnLan', { mac: 'aa:bb:cc:dd:ee:ff', interface: 'lan' }, res => log(JSON.stringify(res)));

// Restart a service; `service` is the key under services.* or the OPNsense service id
sendTo('opnsense.0', 'serviceAction', { service: 'unbound', action: 'restart' }, res => log(JSON.stringify(res)));

// Switch a firewall rule by its UUID (Firewall > Rules) and apply
sendTo('opnsense.0', 'setRuleEnabled', { uuid: '39a2eb3c-ce3f-4d0c-9280-e827e8b940d3', enabled: true }, res => log(JSON.stringify(res)));

// Add an address to, or remove it from, a host or network alias (takes effect at once)
sendTo('opnsense.0', 'aliasAddEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));
sendTo('opnsense.0', 'aliasRemoveEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));

// Current host list (MAC, IP, host name, interface, online)
sendTo('opnsense.0', 'getHosts', {}, res => log(JSON.stringify(res.result)));
```

`setRuleEnabled` benötigt **Firewall-Regeln** und **Schalten von Firewall-Regeln ein und aus erlauben** in den Instanz-Einstellungen aktiviert, die Alias-Befehle benötigen **Firewall-Aliase** und **Hinzufügen und Entfernen von Alias-Einträgen erlauben**, und `serviceAction` benötigt die Dienststeuerung; andernfalls antworten sie mit einem Fehler.
`setRuleEnabled` wirkt nur auf Regeln, die der Adapter unter `firewall.rules` auflistet, daher können Regeln, die durch "Only rules whose description contains" ausgeschlossen sind, nicht geschaltet werden.

## Bekannte Einschränkungen

- **Das Schalten einer Regel wendet alle ausstehenden Regeländerungen an.** Der Adapter ruft die Filteranwendung von OPNsense auf, die auch in der Weboberfläche gespeicherte, aber noch nicht angewendete Regelbearbeitungen anwendet. Wenden Sie diese dort zuerst an oder machen Sie sie rückgängig. Änderungen an Alias-Einträgen sind davon nicht betroffen.
- **Höchstens 9999 Einträge pro Liste.** OPNsense beantwortet Abfragen zu Firewall-Regeln, ARP, DHCP-Leases und Diensten mit höchstens 9999 Zeilen, wenn keine Seitengröße angegeben wird; darüber hinaus sieht der Adapter nur die ersten 9999. Die Alias-Befehle sind nicht betroffen: Diese lesen die gesamte Alias-Tabelle.
- **ISC-DHCP-Leases werden nicht gelesen.** Bei OPNsense 26.x ist ISC DHCP ein Plugin, dessen Lease-API der Adapter noch nicht verwendet; Dnsmasq und Kea werden unterstützt. Die ARP-Tabelle zeigt weiterhin ISC-Clients an.
- **Wake-on-LAN benötigt das Plugin os-wol**, und die Schnittstelle muss eine statische IPv4-Adresse haben (OPNsense berechnet daraus die Broadcast-Adresse).
- **Alias-Änderungen aus Skripten** werden in die laufende Firewall-Tabelle und den Alias-Inhalt übernommen. Sie sind für Host- und Netzwerk-Aliase gedacht; URL-Tabellen und GeoIP-Aliase werden von der Firewall selbst aktualisiert.
- **Anwesenheit beruht auf dem, was die Firewall sieht.** Das Verlassen wird gemeldet, sobald der ARP-Eintrag der Firewall abgelaufen ist (bis zu 20 Minuten) plus die Karenzzeit.
- **Eine Firewall pro Instanz.** Für ein HA-Paar fügen Sie pro Knoten eine Instanz hinzu; jede meldet ihren eigenen CARP-Status.
- Endpunkte, die eine Firewall nicht anbietet (Plugin nicht installiert, fehlende Berechtigung), werden übersprungen und einmalig protokolliert und alle 30 Minuten erneut versucht.

## Fehlerbehebung

| Log-Meldung                                           | Ursache                                                                                                                                                                                 |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Authentication failed`                               | Falscher Key oder Secret, oder der Benutzer wurde deaktiviert.                                                                                                                          |
| `The API user lacks the privilege "Lobby: Dashboard"` | Der Adapter benötigt diese Berechtigung, um die Verbindung zu prüfen.                                                                                                                   |
| `Certificate fingerprint mismatch`                    | Das Zertifikat der Firewall hat sich geändert (erneuert oder ersetzt) oder ein anderes Gerät antwortet unter dieser Adresse. Lesen Sie den Fingerabdruck erneut aus und prüfen Sie ihn. |
| `TLS check failed`                                    | "Verify with trusted CAs" ist ausgewählt, aber das Zertifikat ist selbstsigniert oder für einen anderen Namen ausgestellt.                                                              |
| `The API user may not read …`                         | Dem API-Benutzer fehlt die Berechtigung für diesen Endpunkt. Der Rest funktioniert weiterhin.                                                                                           |
| `… is not available on this firewall`                 | Eine Funktion benötigt ein Plugin, das nicht installiert ist, zum Beispiel os-wol.                                                                                                      |

Wiederholte identische Fehler werden einmalig protokolliert; der Adapter versucht es mit wachsenden Pausen (bis zu 5 Minuten) erneut und protokolliert, wenn die Verbindung wieder besteht.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.3.2 (2026-12-17)

- (Alan Paris) A failed lease or ARP query no longer drops or renames hosts in `network.hosts`, in the `getHosts` answer or in the Wake-on-LAN lookup: they keep what the last complete poll knew.

### 0.3.1 (2026-12-16)

- (Alan Paris) With certificate fingerprint checking, a connection or TLS handshake that gets no answer now ends after
  the request timeout. Before, it could hold up all polling and commands.
- (Alan Paris) A failed first request (for example a wrong API key or certificate fingerprint) no longer logs
  "Connected to OPNsense" and briefly sets `info.connection`.
- (Alan Paris) A failed network query no longer writes wrong values: without the ARP table the online count and host
  list keep their last values, and after a failed lease query the lease count and DHCP pools do, instead of dropping
  to 0 or being removed.
- (Alan Paris) Rule switching (state and `setRuleEnabled`) acts only on rules the adapter lists. Rules kept for their
  history settings, or excluded by the description filter, are refused.
- (Alan Paris) Names you give to folders and states in the admin are kept on restart.
- (Alan Paris) Two entries with similar names can no longer end up with the same object id.
- (Alan Paris) Roles: `running` states use `indicator`, the WireGuard listen port uses `value`.
- (Alan Paris) README: switching a rule applies all pending rule changes.

### 0.3.0 (2026-12-12)

- (Alan Paris) **Breaking:** the script commands `aliasAddEntry` / `aliasRemoveEntry` need the new setting "Allow adding
  and removing alias entries" (off by default)
- (Alan Paris) The alias commands read the whole alias table, so removing an entry also works on tables with more than
  9999 entries
- (Alan Paris) README: lists of more than 9999 entries are a known limitation

### 0.2.0 (2026-12-12)

- (Alan Paris) **Breaking:** switching firewall rules, by state or by script, needs the new setting "Allow switching
  firewall rules on and off" (off by default); without it the rules are read-only. The script commands
  `setRuleEnabled` and `aliasAddEntry` / `aliasRemoveEntry` also need "Firewall rules" or "Firewall aliases" turned on
- (Alan Paris) Service control is off by default for new instances
- (Alan Paris) "Test connection" and "Read certificate fingerprint" answer only the admin, and the test never sends the
  saved API key and secret to another host
- (Alan Paris) Rule and CARP switches accept only true or false; commands run one at a time
- (Alan Paris) Presence: a failed ARP query no longer reports devices away, a ping answer from an address now used by
  another device is ignored, and auto-tracked hosts that disappear turn absent
- (Alan Paris) Presence probes take turns when more devices wait than one poll can probe
- (Alan Paris) A failed startup is logged and retried after a minute instead of leaving the adapter half started
- (Alan Paris) Replies over 32 MiB are refused; ping jobs are labelled per instance
- (Alan Paris) Commands go ahead of waiting status queries, and at most 20 may wait
- (Alan Paris) A rule change is read back after applying; a rule that did not change is reported and its switch reset
- (Alan Paris) CodeQL code scanning
- (Alan Paris) New `unreachable` states (role `indicator.maintenance.unreach`) next to `present`, `online` and
  `connected`, as the type detector expects

### 0.1.0 (2026-12-03)

- (Alan Paris) Initial release: system and update status, interfaces, gateways, services, DHCP/ARP host list and presence,
  OpenVPN, WireGuard, IPsec, CARP, firewall rules and aliases, Wake-on-LAN, optional reboot/shutdown

## License

MIT License

Copyright (c) 2026 Alan Paris <alan.paris@scottish.rugby>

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