---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.pfsense/README.md
title: ioBroker.pfsense
hash: ir5T+mbysPtlmgrRaBSQ083DQiZmnflzwmVI9k9ejng=
---
![Logo](../../../en/adapterref/iobroker.pfsense/admin/pfsense.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.pfsense.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.pfsense.svg)
![Anzahl der Installationen](https://iobroker.live/badges/pfsense-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/pfsense-stable.svg)
![NPM](https://nodei.co/npm/iobroker.pfsense.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/AlanSRU/ioBroker.pfsense/workflows/Test%20and%20Release/badge.svg)

# ioBroker.pfsense

## pfSense-Adapter für ioBroker

Überwacht und steuert eine [pfSense®](https://www.pfsense.org/)-Firewall (Community Edition oder pfSense Plus) über das
Community-Paket [pfSense REST API](https://pfrest.org/). Eine Adapter-Instanz kommuniziert mit einer Firewall; legen Sie für jede Firewall
eine eigene Instanz an, auch für jeden Knoten eines HA-Paares.

Der Adapter bietet folgende Funktionen:

- **System**: Version, CPU, Last, Speicher, Swap, Festplatten- und mbuf-Auslastung, Temperatur, Betriebszeit, Version des REST-API-Pakets und Update-Kennzeichen
- **Schnittstellen**: Linkstatus, Adressen, MAC, Medien, Byte-, Paket- und Fehlerzähler sowie Live-Empfangs- und Senderaten in bit/s
- **Gateways**: Online-Status, Latenz, Standardabweichung, Paketverlust
- **Dienste**: Lauf- und Aktivierungsstatus jedes Dienstes, optional mit Schaltflächen zum Starten, Stoppen und Neustarten
- **Netzwerk und Anwesenheit**: DHCP-Leases und ARP-Tabelle, zusammengeführt zu einer Host-Liste; Anwesenheitsgeräte mit entprelltem `present`-Kennzeichen, Zeitpunkt der letzten Sichtung und einer Wake-on-LAN-Schaltfläche
- **VPN**: OpenVPN-Server (verbundene Clients) und -Clients, WireGuard-Tunnel und -Peers (Verbindungsstatus anhand des Handshakes), IPsec-Tunnel (aufgebaut oder getrennt)
- **CARP**: Schalter zum Aktivieren und für den Wartungsmodus sowie Master-/Backup-Status pro CARP-virtueller IP
- **Firewall**: Regeln, Aliase und ein Kennzeichen für ausstehende Änderungen, optional mit Schaltern und einer Schaltfläche zum Übernehmen
- **Steuerung**: optionale Schaltflächen zum Neustarten und Herunterfahren
- **Skripte**: `sendTo` Befehle für Wake-on-LAN, Dienste, Regeln, Aliase und die Host-Liste

pfSense ist eine eingetragene Marke von Electric Sheep Fencing LLC / Rubicon Communications LLC (Netgate). Dieser Adapter ist ein Community-Projekt und steht in keiner Verbindung zu Netgate oder den Autoren des REST-API-Pakets und wird von ihnen nicht unterstützt.

## Anforderungen

- pfSense CE 2.8.1 oder neuer bzw. pfSense Plus 25.11 oder neuer
- Das [pfSense REST API](https://pfrest.org/)-Paket v2.x auf der Firewall. Es ist nicht im pfSense-Paketmanager verfügbar; folgen Sie der [Installationsanleitung](https://pfrest.org/INSTALL_AND_CONFIG/) des Pakets. Der Adapter wurde mit Paket v2.10 entwickelt.
- Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, admin 7.8.23 oder neuer

## Einrichtung der Firewall

1. Installieren Sie das REST-API-Paket (siehe oben) und öffnen Sie auf der Firewall **System > REST API**.
2. Stellen Sie unter **Einstellungen** sicher, dass die Authentifizierung **Key** aktiviert ist (oder **Basic**, falls Sie Benutzername und Passwort verwenden möchten), und dass die Schnittstelle, über die ioBroker sich verbindet, zugelassen ist.
3. Legen Sie unter **System > User Manager** einen eigenen Benutzer für ioBroker an. Für den reinen Lesezugriff genügen die Berechtigungen der benötigten `api-v2-…-get`-Endpunkte (`api-v2-status-system-get` wird immer benötigt, da der Adapter es zur Prüfung der Verbindung verwendet); für die Steuerfunktionen fügen Sie die passenden `…-post`/`…-patch`-Berechtigungen hinzu (oder auf einem Testsystem einfach `page-all`). Fehlende Berechtigungen führen nicht zum Absturz des Adapters: Er protokolliert einmalig, welcher Endpunkt abgelehnt wurde, und arbeitet mit dem Rest weiter.
4. Erstellen Sie unter **System > REST API > Keys** einen API-Schlüssel für diesen Benutzer und kopieren Sie ihn.

## Einrichtung des Adapters

### Verbindung

| Einstellung                    | Bedeutung                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Adresse der Firewall           | IP-Adresse oder Hostname der pfSense-Weboberfläche                                                                                                                                                                                                                                                                                                                                  |
| Protokoll / Port               | Üblicherweise HTTPS auf Port 443. Klartext-HTTP überträgt den API-Schlüssel unverschlüsselt; verwenden Sie es nach Möglichkeit nicht.                                                                                                                                                                                                                                               |
| Zertifikatsprüfung             | **Nur diesen Zertifikats-Fingerprint vertrauen** (Standard) funktioniert mit dem selbstsignierten Zertifikat von pfSense und erkennt dennoch einen anderen Server. **Mit vertrauenswürdigen CAs prüfen** erfordert ein Zertifikat einer öffentlichen oder lokal vertrauenswürdigen CA, dessen Name zur Adresse passt. **Nicht prüfen** ist unsicher und nur zu Testzwecken gedacht. |
| Zertifikats-Fingerprint        | SHA-256-Fingerprint des Zertifikats der Firewall. Mit **Zertifikats-Fingerprint auslesen** wird er eingetragen; vergleichen Sie ihn vor dem Speichern mit **System > Certificates** auf der Firewall. Wenn das Zertifikat der Firewall erneuert wird, lesen Sie den Fingerprint erneut aus.                                                                                         |
| Authentifizierung              | API-Schlüssel (empfohlen) oder Benutzername und Passwort                                                                                                                                                                                                                                                                                                                            |
| Zeitüberschreitung der Anfrage | Zeitlimit für einen einzelnen API-Aufruf (2–60 s)                                                                                                                                                                                                                                                                                                                                   |

**Verbindung testen** prüft die Werte im Formular, bevor Sie sie speichern.

### Daten

Der Adapter fragt in vier Gruppen ab, jede mit eigenem Intervall:

| Gruppe                        | Standard     | Reichweite |
| ----------------------------- | ------------ | ---------- |
| Schnittstellen und Gateways   | 10 s         | 5–3600 s   |
| System, Dienste, VPN, CARP    | 30 s         | 10–3600 s  |
| DHCP-Leases, ARP, Anwesenheit | 60er Jahre   | 15–3600 s  |
| Versionen, Regeln, Aliase     | 300 Sekunden | 60–86400 s |

Alle API-Aufrufe laufen nacheinander ab, und jede Gruppe wartet, bis ihr vorheriger Lauf abgeschlossen ist, damit eine langsame Firewall nie überlastet wird. Befehle haben Vorrang vor wartenden Abfragen, und höchstens 20 Befehle können in der Warteschlange stehen. Jede Funktion lässt sich einzeln deaktivieren. Firewall-Regeln und Aliase sind standardmäßig deaktiviert; mit **Nur Regeln, deren Beschreibung enthält** können Sie die Regeln auf die von Ihnen markierten beschränken, beispielsweise mit `[iob]` in deren Beschreibung.

### Netzwerk und Anwesenheit

- **DHCP-Leases und ARP-Tabelle auslesen** füllt den Kanal `network` mit Anzahlen und einer JSON-Host-Liste. Beide DHCP-Backends von pfSense (ISC und Kea) werden unterstützt. Für jeden aktivierten IPv4-DHCP-Server meldet der Adapter zusätzlich die Poolgröße, die darin aktiven Leases und die Auslastung in Prozent (`network.dhcp.<interface>`); der primäre Bereich und etwaige zusätzliche Pools werden zusammengezählt, während statische Zuordnungen und abgelaufene Leases nicht mitgezählt werden. Dafür ist die Berechtigung `api-v2-services-dhcp_servers-get` erforderlich.
- **Anwesenheitsgeräte**: eine Zeile pro Gerät, das Sie verfolgen möchten, mit einem Namen, der MAC-Adresse und optional der pfSense-Schnittstelle (`lan`, `opt1`, …) für Wake-on-LAN. Wenn Sie **Aktiv** abwählen, wird ein Gerät pausiert, seine Objekte (und deren Verlaufseinstellungen) bleiben jedoch erhalten; das Löschen der Zeile entfernt sie.
- **Für jeden gesehenen Host ein Gerät anlegen** fügt für jede MAC-Adresse, die die Firewall kennt, ein Gerät hinzu. Namen, die Sie diesen Geräten in der Objektansicht geben, bleiben erhalten.
- **Nach der letzten Sichtung weiter als anwesend führen** verhindert falsche Meldungen „abwesend“, wenn ein Telefon kurz in den Ruhemodus wechselt.
- **Geräte in der Anwesenheitsliste vor dem Melden als abwesend prüfen** (standardmäßig aktiviert): Wenn ein Gerät der Anwesenheitsliste nicht mehr gesehen wird, pingt die Firewall seine letzte Adresse einmal pro Netzwerkabfrage während der Schonfrist an. Ein Gerät, das noch vorhanden ist, antwortet (zumindest auf die ARP-Anfrage der Firewall, auch wenn es Pings ignoriert) und bleibt anwesend. Ein Ping an ein Gerät, das das Netzwerk verlassen hat, dauert etwa 11 Sekunden, daher werden pro Abfrage höchstens drei Geräte geprüft; wenn mehrere warten, wechseln sich die Geräte ab. Dafür sind das Privileg `api-v2-diagnostics-ping-post` und eine Schonfrist erforderlich, die länger als das Abfrageintervall des Netzwerks ist.

Objekte von Elementen, die aus der Firewall verschwinden (ein entfernter Gateway, Peer, DHCP-Pool oder Anwesenheitseintrag), werden gelöscht, außer wenn für eines von ihnen ein Verlauf oder eine andere benutzerdefinierte Einstellung konfiguriert ist: Diese bleiben erhalten, und das Protokoll weist dies einmal pro Start aus. Löschen Sie sie in der Objektansicht, wenn Sie sie nicht mehr benötigen.

`leaseEnds` geht davon aus, dass pfSense standardmäßig Lease-Zeiten in UTC anzeigt. Ist in den DHCP-Server-Einstellungen die Option "Change DHCP display lease time from UTC to local time" aktiviert, weicht der Wert um die UTC-Abweichung der Firewall ab.

Ein Gerät gilt als gesehen, wenn es einen ARP-Eintrag auf der Firewall hat oder seine DHCP-Lease als online gemeldet wird. FreeBSD behält ARP-Einträge bis zu 20 Minuten, daher kann es bis zu dieser Zeit dauern, bis ein Gerät, das das Netzwerk verlassen hat, als abwesend gemeldet wird. Ein Gerät, das zurückkehrt, wird als gesehen erkannt, sobald es Datenverkehr über die Firewall sendet (Telefone und Laptops tun dies sofort; ein stiller Server womöglich nicht).

### Kontrolle

- **Starten, Stoppen und Neustarten von Diensten erlauben** erzeugt die Dienst-Schaltflächen (für neue Instanzen standardmäßig deaktiviert).
- **Ein- und Ausschalten von Firewall-Regeln erlauben** aktiviert die Regelschalter und die Schaltfläche zum manuellen Anwenden, wenn **Firewall-Regeln** aktiviert ist. Die Option ist standardmäßig deaktiviert. Bestehende Instanzen, die Regeln steuern, müssen diese Einstellung nach dem Update aktivieren.
- **Hinzufügen und Entfernen von Alias-Einträgen erlauben** aktiviert die Alias-Skriptbefehle, wenn **Firewall-Aliase** aktiviert ist. Die Option ist standardmäßig deaktiviert, und Alias-Objekte sind schreibgeschützt.
- **Neustart und Herunterfahren der Firewall erlauben** erzeugt `control.reboot` und `control.halt` (standardmäßig deaktiviert). Jede Person, die Datenpunkte in ioBroker schreiben darf, kann dann Ihr Netzwerk lahmlegen.

## Sicherheit

- **Zertifikats-Pinning.** Im Standardmodus führt der Adapter den TLS-Handshake ohne CA-Validierung durch (das Zertifikat von pfSense ist selbstsigniert) und vergleicht anschließend den SHA-256-Fingerabdruck des Zertifikats mit dem gespeicherten Wert. Nur wenn beide exakt übereinstimmen, wird die Verbindung an die HTTP-Schicht übergeben. Der API-Schlüssel oder das Passwort wird somit niemals an einen Server gesendet, der die Prüfung nicht besteht. Die Schaltfläche "Zertifikats-Fingerabdruck auslesen" öffnet eine Verbindung, die das Zertifikat nur liest und nichts sendet.
- **Zugangsdaten** (API-Schlüssel, Benutzername, Passwort) werden verschlüsselt gespeichert und sind für andere Adapter nicht sichtbar. Sie werden niemals protokolliert.
- **Minimale Berechtigungen.** Geben Sie dem API-Benutzer nur die Berechtigungen für die Funktionen, die Sie nutzen. Steuerungsfunktionen (Dienste, Regeln, Aliase, CARP, Neustart) benötigen Schreibrechte; ohne sie schlagen diese Befehle fehl, alles andere funktioniert weiterhin.

## Objekte

| Objekt                                      | Inhalt                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                           | Firewall erreichbar und API antwortet. Wird nach zwei aufeinanderfolgenden fehlgeschlagenen Aufrufen auf false gesetzt.                                                                                                                                                                                                                      |
| `system.*`                                  | `version`, `hostname`, `apiVersion`, `apiUpdateAvailable`, `cpuUsage`, `load1/5/15`, `memoryUsage`, `swapUsage`, `diskUsage`, `mbufUsage`, `temperature` (nur wenn das Gerät einen Sensor besitzt), `uptime` (s), …                                                                                                                          |
| `interfaces.<id>.*`                         | `up`, `status`, `ipv4`, `ipv6`, `mac`, `media`, `rxBytes`, `txBytes`, `rxRate`, `txRate` (bit/s), Fehler, …                                                                                                                                                                                                                                  |
| `gateways.<name>.*`                         | `online`, `unreachable`, `status`, `latency` (ms), `latencyStdDev`, `packetLoss` (%), `monitorIp`                                                                                                                                                                                                                                            |
| `services.<name>.*`                         | `running`, `enabled`, `description`, Schaltflächen `start`, `stop`, `restart`. Dienste, die mehrfach laufen (z. B. zwei OpenVPN-Server), erhalten die Beschreibung in ihrer ID. Die REST-API kann solche Dienste nicht starten, stoppen oder neu starten (ihr Dienstmodell erfordert eindeutige Namen), daher haben sie keine Schaltflächen. |
| `network.*`                                 | `leaseCount`, `arpCount`, `onlineCount`, `hosts` (JSON)                                                                                                                                                                                                                                                                                      |
| `network.dhcp.<interface>.*`                | `size`, `used`, `free`, `utilization` (%) der DHCP-Pools                                                                                                                                                                                                                                                                                     |
| `devices.<mac>.*`                           | `present`, `unreachable`, `lastSeen`, `ip`, `hostname`, `mac`, `interface`, `leaseEnds`, Schaltfläche `wake`                                                                                                                                                                                                                                 |
| `vpn.openvpn.servers.server<id>.*`          | `clientCount`, `clients` (JSON), `port`, `mode`                                                                                                                                                                                                                                                                                              |
| `vpn.openvpn.clients.client<id>.*`          | `connected`, `unreachable`, `state`, `virtualAddress`, `remoteHost`                                                                                                                                                                                                                                                                          |
| `vpn.wireguard.<tunnel>.*`                  | `up`, `peerCount`, `connectedPeers`, Byte-Zähler sowie `peers.<key>.connected` / `unreachable` / `latestHandshake` / `endpoint`                                                                                                                                                                                                              |
| `vpn.ipsec.con<id>.*`                       | `connected`, `unreachable`, `state`, `establishedFor` (s), `remoteGateway`                                                                                                                                                                                                                                                                   |
| `carp.*`                                    | Schalter `enabled` und `maintenanceMode`; `vips.<if>_vhid<n>.master` / `status` (nur bei Firewalls mit CARP)                                                                                                                                                                                                                                 |
| `firewall.rules.<tracker>.*`                | `enabled` (ein Schalter, wenn das Umschalten von Regeln erlaubt ist), `description`, `interface`, `action`. Die Tracker-ID ist die stabile Regel-ID von pfSense.                                                                                                                                                                             |
| `firewall.aliases.<name>.*`                 | `entries` (JSON), `entryCount`, `type`                                                                                                                                                                                                                                                                                                       |
| `firewall.pendingChanges`, `firewall.apply` | Nicht übernommene Firewall-Änderungen sowie eine Schaltfläche zum Übernehmen, wenn das Umschalten von Regeln erlaubt ist                                                                                                                                                                                                                     |
| `control.reboot`, `control.halt`            | Nur wenn dies in den Einstellungen erlaubt ist                                                                                                                                                                                                                                                                                               |

Werte, die die Firewall nicht meldet, werden weggelassen und nicht durch Platzhalter ersetzt. Schnittstellen, Gateways, Dienste, Tunnel, Regeln und Aliase, die auf der Firewall entfernt werden, werden beim nächsten Abruf aus ioBroker entfernt, sofern sie nicht Verlaufseinstellungen haben (siehe oben).

## Skriptbefehle

Alle Befehle antworten mit `{ result }` oder `{ error }`.

```js
// Wake a host (the interface is optional when the MAC is in a lease, the ARP table or the presence list)
sendTo('pfsense.0', 'wakeOnLan', { mac: 'aa:bb:cc:dd:ee:ff', interface: 'lan' }, res => log(JSON.stringify(res)));

// Restart a service; `service` is the key used under services.*
sendTo('pfsense.0', 'serviceAction', { service: 'unbound', action: 'restart' }, res => log(JSON.stringify(res)));

// Switch a firewall rule by tracker id and apply
sendTo('pfsense.0', 'setRuleEnabled', { tracker: 1700000123, enabled: false }, res => log(JSON.stringify(res)));

// Add an address to, or remove it from, an alias (and apply)
sendTo('pfsense.0', 'aliasAddEntry', { alias: 'blocked_hosts', entry: '10.0.0.50', detail: 'Tablet' }, res => log(JSON.stringify(res)));
sendTo('pfsense.0', 'aliasRemoveEntry', { alias: 'blocked_hosts', entry: '10.0.0.50' }, res => log(JSON.stringify(res)));

// Apply pending firewall changes
sendTo('pfsense.0', 'applyFirewall', {}, res => log(JSON.stringify(res)));

// Current host list (MAC, IP, host name, interface, online)
sendTo('pfsense.0', 'getHosts', {}, res => log(JSON.stringify(res.result)));
```

`setRuleEnabled` und `applyFirewall` erfordern **Firewall-Regeln** und **Ein- und Ausschalten von Firewall-Regeln erlauben**.
`setRuleEnabled` wirkt nur auf Regeln, die mit "Nur Regeln, deren Beschreibung enthält" übereinstimmen.
Die Alias-Befehle erfordern **Firewall-Aliase** und **Hinzufügen und Entfernen von Alias-Einträgen erlauben**.
`serviceAction` erfordert **Starten, Stoppen und Neustarten von Diensten erlauben**.

## Bekannte Einschränkungen

- **Das Übernehmen von Änderungen wendet alle ausstehenden Änderungen an.** Das Umschalten einer Regel, das Ändern eines Alias-Eintrags sowie `firewall.apply` /
  `applyFirewall` rufen den Übernahme-Endpunkt von pfSense auf. Dieser wendet auch alle anderen Änderungen an, die in der pfSense-Weboberfläche noch ausstehen (das Banner "Apply Changes"). Übernehmen oder verwerfen Sie Ihre eigenen Änderungen dort, bevor Sie diese Funktionen aus ioBroker verwenden.

- **OpenVPN-Dienste können nicht gestartet, gestoppt oder neu gestartet werden**, sobald mehr als eine OpenVPN-Instanz vorhanden ist. Das REST-API-Paket weist diese Anfragen zurück, weil mehrere Dienste denselben Namen `openvpn` tragen ([pfSense-pkg-RESTAPI#953](https://github.com/pfrest/pfSense-pkg-RESTAPI/issues/953)). Der Adapter zeigt deren Status an, erstellt jedoch keine Schaltflächen dafür. Die Tunnelstatus in `vpn.openvpn.*` sind davon nicht betroffen.

- **WireGuard hat keinen Verbindungsstatus.** Ein Peer gilt als verbunden, wenn sein letzter Handshake weniger als 3 Minuten alt ist. Ein verlorener Peer wird daher mit einer Verzögerung von bis zu 3 Minuten gemeldet.

- **Die Anwesenheitserkennung basiert auf dem, was die Firewall sieht.** Das Verlassen wird gemeldet, sobald der ARP-Eintrag der Firewall abgelaufen ist (bis zu 20 Minuten, typischerweise etwa 12) zuzüglich der Schonfrist. Ein zurückkehrendes Gerät wird erkannt, sobald es Datenverkehr sendet.

- **Endzeiten von DHCP-Leases** setzen voraus, dass pfSense DHCP-Lease-Zeiten in UTC anzeigt (Standardeinstellung).

- **Eine Firewall pro Instanz.** Bei einem HA-Paar fügen Sie für jeden Knoten eine Instanz hinzu; jede meldet ihren eigenen CARP-Status.

- Der Adapter liest nur das, was das REST-API-Paket bereitstellt. Endpunkte, die eine Firewall nicht unterstützt (älteres Paket, fehlendes optionales Paket wie WireGuard, fehlende Berechtigung), werden übersprungen und einmalig protokolliert.

## Fehlerbehebung

| Log-Meldung                                                                   | Ursache                                                                                                                                                                               |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `No REST API answer … Is the pfSense REST API package installed and enabled?` | Das Paket fehlt, oder die Adresse verweist auf etwas anderes als die pfSense-Weboberfläche.                                                                                           |
| `Authentication failed`                                                       | Falscher Schlüssel oder falsches Passwort, oder die Authentifizierungsmethode ist unter System > REST API > Einstellungen deaktiviert.                                                |
| `Certificate fingerprint mismatch`                                            | Das Zertifikat der Firewall wurde geändert (erneuert oder ersetzt), oder ein anderes Gerät antwortet unter dieser Adresse. Lesen Sie den Fingerabdruck erneut aus und prüfen Sie ihn. |
| `TLS check failed`                                                            | "Mit vertrauenswürdigen CAs prüfen" ist ausgewählt, aber das Zertifikat ist selbstsigniert oder für einen anderen Namen ausgestellt.                                                  |
| `The API user may not read …`                                                 | Dem API-Benutzer fehlt die Berechtigung für diesen Endpunkt. Der Rest funktioniert weiter.                                                                                            |
| `… is not available … package is not installed`                               | Eine Funktion benötigt ein pfSense-Paket, das nicht installiert ist, zum Beispiel WireGuard.                                                                                          |

Wiederholt auftretende identische Fehler werden einmalig protokolliert; der Adapter versucht es weiter mit immer längeren Pausen (bis zu 5 Minuten) und protokolliert, wenn die Verbindung wieder steht.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.4.0 (2026-12-17)

- (Alan Paris) The user name for basic authentication is now stored encrypted, like the password. An existing one is encrypted on the first start, which restarts the instance once.
- (Alan Paris) An address an interface no longer has (IPv4, IPv6, prefix length, gateway) is cleared instead of keeping its old value. `interfaces.*.ipv6` now has the role `info.ip`.
- (Alan Paris) Controls kept because of their history settings turn read-only once they no longer do anything: rule switches that are gone or no longer match the description filter, and the buttons of a feature that was switched off.

### 0.3.1 (2026-12-16)

- (Alan Paris) With certificate fingerprint checking, a connection or TLS handshake that gets no answer now ends after
  the request timeout. Before, it could hold up all polling and commands.
- (Alan Paris) A failed first request (for example a wrong API key or certificate fingerprint) no longer logs
  "Connected to pfSense" and briefly sets `info.connection`.
- (Alan Paris) When CARP, network or services are switched off, their switches and buttons are removed or made
  read-only instead of being silently ignored.
- (Alan Paris) Rule switching (state and `setRuleEnabled`) acts only on rules that match "Only rules whose description
  contains".
- (Alan Paris) Names you give to folders and states in the admin are kept on restart.
- (Alan Paris) Two entries with similar names can no longer end up with the same object id.
- (Alan Paris) Roles: `services.*.running` uses `indicator`, OpenVPN and WireGuard ports use `value`.
- (Alan Paris) New neutral adapter icon; the pfSense logo is no longer used.
- (Alan Paris) README: applying firewall changes also applies changes pending in the pfSense web interface.

### 0.3.0 (2026-12-12)

- (Alan Paris) **Breaking:** switching firewall rules (by state or by script) and applying firewall changes need the new
  setting "Allow switching firewall rules on and off" (off by default); without it the rules are read-only.
- (Alan Paris) Service control is off by default for new instances.
- (Alan Paris) **Breaking:** `aliasAddEntry` and `aliasRemoveEntry` require Firewall aliases and the new setting
  "Allow adding and removing alias entries" (off by default).
- (Alan Paris) Firewall commands run one at a time ahead of waiting polls. The adapter reads rule changes back by tracker.
  Buttons act only on true, and switches require a boolean.
- (Alan Paris) Connection testing and fingerprint reads are restricted to the instance settings. Connection tests use
  credentials supplied in the form.
- (Alan Paris) Presence probes take turns, ignore replies from reassigned addresses and preserve presence when ARP is
  unavailable. Auto-tracked hosts are marked away after the grace period when they disappear.
- (Alan Paris) Startup failures trigger a restart after one minute, and API replies are limited to 32 MiB.
- (Alan Paris) Gateways, presence devices and VPN connections expose an `unreachable` state for ioBroker's type detector.
- (Alan Paris) CodeQL code scanning

### 0.2.1 (2026-11-30)

- (Alan Paris) Includes the 0.2.0 changes, which were not published to npm

### 0.2.0 (2026-11-30)

- (Alan Paris) DHCP pool utilization per interface (`network.dhcp.<interface>`)
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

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