---
chapters: {"pages":{"en/adapterref/iobroker.anker-solix/README.md":{"title":{"en":"ioBroker.anker-solix"},"content":"en/adapterref/iobroker.anker-solix/README.md"},"en/adapterref/iobroker.anker-solix/docs/docker-buanet.md":{"title":{"en":"Anker Solix im buanet/iobroker-Container"},"content":"en/adapterref/iobroker.anker-solix/docs/docker-buanet.md"},"en/adapterref/iobroker.anker-solix/CREDITS.md":{"title":{"en":"Credits & acknowledgments"},"content":"en/adapterref/iobroker.anker-solix/CREDITS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.anker-solix/README.md
title: ioBroker.anker-solix
hash: NZpy+D7t5/D3111nLLQ6FEkAq+9NPh2Y66Y/IefrkcU=
---
# ioBroker.anker-solix

![NPM-Version](https://img.shields.io/npm/v/iobroker.anker-solix.svg)

ioBroker-Adapter für **Anker Solix**-Energiesysteme (Solarbank, Smart Meter, PPS, EV-Ladegerät und mehr). Er basiert auf der Home-Assistant-Integration [thomluther/ha-anker-solix](https://github.com/thomluther/ha-anker-solix) und verwendet dieselbe inoffizielle **solixapi**-Python-Bibliothek.

> **Unterstützte Betriebssysteme**
>
> | Betriebssystem | Status                                                                                        |
> | -------------- | --------------------------------------------------------------------------------------------- |
> | **Linux**      | Primäres Produktionsziel - **CI-getestet** (Docker, NAS, Raspberry Pi, …)                     |
> | **Windows**    | **Unterstützt und getestet** unter ioBroker für Windows (Python 3.12+)                        |
> | **macOS**      | **Nicht unterstützt** - die automatische Installation von Python/venv wurde nicht verifiziert |
>
> Installation über npm / `package.json`-Katalog: ** `linux` ** und ** `win32` ** ausschließlich. Details: [Unterstützte Plattformen](#supported-platforms).

Eine kleine **Python-Bridge** (persistenter Daemon, wie bei HA) fragt die Anker-Cloud und optional MQTT ab und stellt die Werte als ioBroker-Datenpunkte bereit. Optionale Entitätsgruppen (seit v0.9.0) spiegeln den Umfang von HA wider: Standardmäßig ist nur **Core** aktiviert, um die API-Last zu begrenzen.

## Inhaltsverzeichnis

1. [Haftungsausschluss und Nutzungsbedingungen](#disclaimer--usage-terms)
2. [Unterstützte Plattformen](#supported-platforms)
3. [So funktioniert dieser Adapter in ioBroker](#how-this-adapter-works-in-iobroker)
4. [Voraussetzungen und Installation](#requirements--installation)
5. [Konfiguration](#configuration)
6. [Anker-Konto und Login-Cache](#anker-account--login-cache)
7. [Einschränkungen](#limitations)
8. [Unterstützte Geräte](#supported-devices)
9. [Datenpunktstruktur und Entitätsgruppen](#state-structure--entity-groups)
10. [MQTT](#mqtt-managed-devices)
11. [Hinweise zu speziellen Geräten](#special-device-notes)
12. [Fehlerbehebung bei Login und Abfrage](#troubleshooting-login--poll)
13. [Dienste](#services)
14. [Danksagungen und weiterführende Literatur](#credits--further-reading)
15. [Änderungsprotokoll](#changelog)
16. [Veröffentlichung](#publishing-npm--iobroker-catalog)

---

## Haftungsausschluss und Nutzungsbedingungen

Dieser Adapter ist **nicht** mit Anker verbunden. Marken und Produktnamen gehören ihren jeweiligen Eigentümern.

Der Adapter verwendet eine **inoffizielle** Python-Bibliothek, um mit der **Cloud-API** von Anker Power zu kommunizieren (wie die mobile App). Diese API kann sich jederzeit ändern oder funktionsunfähig werden. Unsachgemäße Einstellungen können Geräte beeinträchtigen. Mit dem Aktivieren der Instanz (Registerkarte **Account**) akzeptieren Sie diese Risiken. Zukünftige Adapter-Updates können die Überwachung oder Steuerungsfunktionen erweitern.

---

## Unterstützte Plattformen

| Plattform                                             | Status                       | Anmerkungen                                                                                                                                                                                                                                     |
| ----------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Linux** (Debian, Ubuntu, Docker, Proxmox, NAS, RPi) | **Primär / CI-getestet**     | Für den Produktionseinsatz empfohlen; Python-3.12+-venv (`python3-venv`, `python3-pip`)                                                                                                                                                         |
| **Windows** (ioBroker für Windows)                    | **Unterstützt und getestet** | Auf einem realen ioBroker-Windows-Host verifiziert; das Installationsprogramm versucht `py -3.13`, `py -3.12` und danach die Pfade unter Program Files; bei Bedarf **pythonPath** im Admin setzen; installiert ** `tzdata` ** für `Europe/Berlin` |
| **macOS**                                             | **Nicht unterstützt**        | Theoretisch derselbe Unix-Codepfad wie unter Linux, die automatische Python/venv-Bereitstellung wurde jedoch **nicht getestet** - keine Unterstützung über den npm-Katalog (`package.json` hat kein `darwin`)                                   |

**Linux** bleibt das Hauptziel für ioBroker-Installationen. **Windows** wird im Code vollständig unterstützt und manuell verifiziert; GitHub Actions führt die Adapter-Tests auf ** `ubuntu-latest` ** und ** `windows-latest` ** aus. **macOS** wird bis zum Test der Python-Installation nicht in die Unterstützungsaussagen aufgenommen.

---

## So funktioniert dieser Adapter in ioBroker

| Schicht                                | Rolle                                                                                                 |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Node.js-Adapter**                    | Instanzkonfiguration, Zeitplanung, ioBroker-Datenpunkte, Steuerungswarteschlange                      |
| **Python-Bridge** (`python/bridge.py`) | Langlebige Sitzung: API + optional MQTT (wie bei HA)                                                  |
| **solixapi**                           | Cloud-Login, Standorte/Geräte, Energiestatistiken, MQTT-Zuordnung                                     |
| **authcache**                          | `iobroker-data/<instance>/authcache/<email>.json` - wird nach erfolgreichem API-Login wiederverwendet |

Das Abfrageintervall sollte **60-180 s** betragen (dieselbe Empfehlung wie bei HA). Die Standortliste wird in jedem Zyklus aktualisiert; Geräte- und Standortdetails sowie Energiedaten werden in einem langsameren Intervall abgefragt (`deviceDetailMultiplier`, standardmäßig bei jeder 10. Abfrage).

> **Wichtig:** Bei Cloud-Geräten ist die Anker-API **zwingend erforderlich** (MQTT allein reicht für vollständige Systemdaten nicht aus). Ausnahme: Der Modus **nur Modbus** verwendet lokale TCP-Verbindungen und benötigt keine Cloud-Zugangsdaten. Dieser Adapter ersetzt **keine** lokalen BLE-Integrationen - siehe [Zusätzliche Ressourcen](#credits--further-reading).

---

## Voraussetzungen und Installation

- ioBroker **js-controller >= 6**, **admin >= 7.6**
- **Node.js >= 22**
- **Python 3.12+** auf dem ioBroker-Host (empfohlen bzw. Anforderung des Upstream-Projekts):
  - **Linux:** `python3-venv` + `python3-pip` (Debian/Ubuntu) - primäres Produktionsziel
  - **Windows:** Python 3.12+ von python.org oder `py -3.12`; das Installationsprogramm des Adapters übernimmt venv und ** `tzdata` **
  - **macOS:** **nicht unterstützt** (automatische Python-Installation nicht verifiziert)
  - **Ausnahme (nach bestem Bemühen):** Linux-**Docker-Container** auf Basis von **Debian 12 Bookworm** (z. B. `buanet/iobroker:latest-v11`) dürfen die System-**Python 3.11** verwenden, wenn Python 3.12 nicht über apt verfügbar ist. Bare-Metal-Installationen von Bookworm, andere Distributionen sowie Container, die nicht auf Bookworm basieren, benötigen weiterhin **3.12+**. Möglichst sollten Sie Python 3.12+ in einem dauerhaften Pfad installieren und **pythonPath** entsprechend setzen.

Die Python-Abhängigkeiten werden im Adapterordner installiert (`python/.venv` oder `python/site-packages`). Seit v0.2.0: automatisch beim Start (**Optionen** → `autoInstallPython`) oder über die Schaltfläche **Python-Abhängigkeiten installieren**.

Installation über ioBroker (empfohlen):

```bash
iobroker install anker-solix
```

Nach lokalen Änderungen an den Adapterdateien die Instanz hochladen:

```bash
iobroker upload anker-solix
```

**Multihost:** `--host "PC(SmartHome)"` mit Anführungszeichen verwenden, wenn der Name Sonderzeichen enthält.

Vorhandenen alten symbolischen Link entfernen: `rm -f /opt/iobroker/node_modules/iobroker.AnkerSolix`

Manuelle Python-Einrichtung (falls erforderlich):

```bash
cd node_modules/iobroker.anker-solix
python3 -m venv python/.venv && python/.venv/bin/pip install -r python/requirements.txt
```

### Home Assistant (ioBroker-Add-on)

Die offizielle **ioBroker**-App auf Home Assistant OS hat oft `python3`, aber **kein `pip` ** und **kein `python3-venv` **. Installieren oder aktualisieren Sie den Adapter über den ioBroker-Katalog bzw. npm (`iobroker install anker-solix`). Ab **0.10.72** erkennt der Installer dieses Profil und versucht Folgendes:

1. virtualenv in `python/.venv` (oder `--without-pip` + pip innerhalb des venv)
2. `get-pip.py` mit `--break-system-packages`, wenn das System-Python PEP 668 verwendet
3. `pip install --target python/site-packages` als Fallback

In der Instanz-Administration: **Optionen** → **Python-Abhängigkeiten installieren**, oder starten Sie die Instanz neu, nachdem **autoInstallPython** aktiviert wurde.

Falls in den Logs weiterhin `No module named pip` erscheint, öffnen Sie das ioBroker- bzw. SSH-Terminal auf dem Host und führen Sie aus:

```bash
cd /data/iobroker/node_modules/iobroker.anker-solix
node tools/install-python.js
iobroker restart anker-solix.0
```

Kopieren Sie ** `authcache/<email>.json` ** aus einer funktionierenden Anker-Installation (z. B. ha-anker-solix) nach `iobroker-data/anker-solix.0/authcache/`, um beim ersten Login ein Captcha zu vermeiden.

### Lokales Modbus (optional)

Neuere Anker-Geräte (Solarbank 4 / Max AC / Max, Smart Meter Gen 2, Smart Plug Gen 2, **SOLIX X1 HES**, **V1 Smart EV Charger**) können **lokal über Modbus TCP** (Port 502) abgefragt werden. Die Registerzuordnungen folgen den [offiziellen Modbus-Protokollen von Anker](https://support.ankersolix.com/) sowie den von der Community verifizierten X1-Zuordnungen ([anker-x1-ha](https://github.com/afewyards/anker-x1-ha)).

1. Aktivieren Sie **Modbus TCP** in der Anker-App (Solarbank: System / Three-Party Control; **X1**: Professional-App → Kommunikationseinstellungen; **V1 EV Charger**: Einstellungen → Integrationen).
2. Adapter-Administration → **Modbus (lokal)** → Kanal aktivieren und die IP-Adresse jedes Geräts hinzufügen.
3. Optional: Aktivieren Sie **nur Modbus (keine Cloud)**, wenn Sie keine Anmeldung bei der Anker-Cloud wünschen. Dann sind Python, Zugangsdaten und Nutzungsbedingungen nicht erforderlich; die Instanz ist **grün**, sobald mindestens ein Modbus-Gerät verbunden ist (andernfalls gelb).
4. Sensoren: `anker-solix.0.modbus.<name>.sensors.*` (SOC, PV, Netz, Batterie, SN, …).
5. Steuerungen: `anker-solix.0.modbus.<name>.control.*`
   - Solarbank: `operating_mode`, SOC-Grenzwerte, `backup_soc_enable`, `battery_power_direction` + `battery_power_setpoint` (Sollwert nur im Modus **third\_party\_control**; setzen Sie zuerst die Richtung; Laden wird als negative Watt geschrieben).
   - Smart Plug Gen 2: `power_switch`.
   - Smart Meter Gen 2: nur lesend.

Ohne **Nur Modbus** wird die Cloud-Anmeldung weiterhin für ältere Geräte und MQTT genutzt. Die Solarbank 3 ist **nicht** in den offiziellen Modbus-Zuordnungen von Anker enthalten. Hat ein anderer Modbus-Client das Gerät gerade abgefragt, erhält die erste Abfrage unter Umständen **connection refused**, bis die Sperrzeit dieses Clients abgelaufen ist; das nächste Abfrageintervall versucht es erneut.

### Docker (`buanet/iobroker`)

Das offizielle Image enthält **Python 3.11**. Ab **0.10.87** akzeptiert der Adapter dies auf Debian-12-Bookworm-Containern als **Best Effort** - ein eigenes Image ist nicht erforderlich. **3.12 oder neuer** wird weiterhin empfohlen (upstream) und ist auf Bare-Metal-Systemen sowie auf Hosts ohne Bookworm weiterhin erforderlich. Anleitung: **[docs/docker-buanet.md](/#/docs/adapterref/iobroker.anker-solix/docs/docker-buanet.md)** (optionale Dateien für Python 3.12 unter [`docs/docker/`](https://github.com/MatthiasUlrich1/ioBroker.anker-solix/blob/main/docs/docker/), PDF: [docs/Anker-Solix-buanet-Docker-Anleitung.pdf](https://github.com/MatthiasUlrich1/ioBroker.anker-solix/blob/main/docs/Anker-Solix-buanet-Docker-Anleitung.pdf)).

---

## Konfiguration

1. Instanz erstellen: `iobroker add anker-solix`
2. **Konto:** Anker-E-Mail-Adresse, Passwort, Ländercode (z. B. `DE`) - **nach der Passworteingabe speichern**
3. **Konto:** Nutzung der inoffiziellen API akzeptieren (Kontrollkästchen am Ende des Tabs)
4. **Optionen:** Abfrageintervall 60-180 s, **MQTT** bei Bedarf, `deviceDetailMultiplier` (HA-Standard: 10)
5. **Geräte:** **Geräte laden**, optionaler Filter nach Standort-ID / Geräte-SN
6. **Objekte** (v0.9.0+): optionale Gruppen aktivieren; standardmäßig ist nur **Core** aktiv → nach Änderungen den **Adapter neu starten**

Verwenden Sie **nicht** die Schaltfläche **Anker-Login-Cache leeren**, es sei denn, Sie benötigen eine bewusste erneute Anmeldung (falsches Konto, beschädigte Datei). Das Leeren erzwingt eine neue Cloud-Anmeldung und löst auf Server-Hosts häufig ein Captcha aus - siehe [Fehlerbehebung](#troubleshooting-login--poll).

---

## Anker-Konto und Login-Cache

Nach der **ersten erfolgreichen API-Anmeldung** speichert der Adapter die Tokens unter:

`iobroker-data/anker-solix.0/authcache/<your-email>.json`

(Der Dateiname muss exakt der E-Mail-Adresse unter **Konto** entsprechen.)

Seit Anker-App **3.10** (Mitte 2025) kann ein Konto häufig auf **mehreren Clients parallel** genutzt werden (App + ioBroker + HA). Ältere Dokumentation zu „nur ein Token“ ist heute weniger relevant, doch eine **fehlgeschlagene erneute Anmeldung** von ioBroker aus kann die Datei weiterhin nicht aktualisieren, wenn Anker ein Captcha zurückgibt.

**Geteilte bzw. Mitgliederkonten:** Ein familiengeteiltes Konto sieht unter Umständen weniger API-Details als das Konto des Eigentümers (wie bei HA).

Weitere Hinweise zu Konten: [HA INFO.md - Konten](https://github.com/thomluther/ha-anker-solix/blob/main/INFO.md).

---

## Einschränkungen

- **Inoffizielle API** - keine Dokumentation; Endpunkte können sich jederzeit ändern.
- **EU- vs. COM-Cloud** - falsches **Land** in der Konfiguration führt dazu, dass die Anmeldung zwar gelingt, aber **keine Systeme/Geräte** angezeigt werden. Wechseln Sie das Land nicht nach der Kopplung der Geräte.
- **Veraltete Cloud-Daten**, wenn das WLAN des Geräts offline ist; nutzen Sie die Verbindungsanzeigen für Cloud/MQTT, sofern aktiviert.
- **MQTT**-Aktualisierungen hängen vom Veröffentlichungszyklus des Geräts ab; manche Werte gibt es nur bei einem **Echtzeit-Trigger** (hohe Last bei Dauerbetrieb).
- **Eigenständige Geräte** (PPS, Ladegerät, Kühlbox, die nicht in einem Energiesystem eingebunden sind) liefern **wenig oder keine API-Energiedaten** - MQTT kann erforderlich sein ([HA-Einschränkungen](https://github.com/thomluther/ha-anker-solix#limitations)).
- **Dynamischer Tarif** über Nordpool hinaus: Prognose- bzw. Preisentitäten können falsch oder nur lesbar sein.
- **Captcha (100032)** bei direkter API-Anmeldung von VPS/VPN/Rechenzentren aus - siehe [Fehlerbehebung](#troubleshooting-login--poll). Kopieren Sie `authcache` aus HA oder einer anderen funktionierenden Installation, wenn ioBroker sich einmal nicht anmelden kann.

Zum Hinzufügen von Geräten können Sie anonymisierte Daten über den HA-[Export der Systeme](https://github.com/thomluther/ha-anker-solix/blob/main/INFO.md#export-systems-action) oder [anker-solix-api export\_system.py](https://github.com/thomluther/anker-solix-api#export_systempy) exportieren.

---

## Unterstützte Geräte

Hersteller: [Anker SOLIX](https://www.anker.com/anker-solix) ([Support / Downloads](https://support.ankersolix.com/)). Die Cloud-Abdeckung entspricht [ha-anker-solix](https://github.com/thomluther/ha-anker-solix#supported-sensors-and-devices) (über solixapi). In ioBroker erscheinen die Daten unter Datenpunkt-IDs nach Gerätetyp (`solarbank`, `smartmeter`, `combiner_box`, `system`, `modbus`, …).

| Gerätetyp                    | Beispiele                                                                                    | Cloud / MQTT            | Lokales Modbus                  |
| ---------------------------- | -------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------- |
| **System / Standort**        | Energiesystem aus der Anker-App (= API-„Standort")                                           | Ja                      | —                               |
| **Solarbank**                | E1600 (Gen1), SB2 Pro/Plus/AC, SB3 E2700, **SB4 E5000 Pro**, **Solarbank Max / Max AC** (XE) | API + MQTT              | **SB4, Max, Max AC** (Port 502) |
| **combiner\_box**            | Power Dock (Multisystem) - zusammengeführte Steuerungen, sofern zutreffend                   | Ja                      | —                               |
| **smartmeter**               | Anker Dreiphasen, US-Zähler, Shelly 3EM / 3EM Pro, **Smart Meter Gen 2** (AE1X0)             | Ja                      | **Gen 2** (nur lesend)          |
| **inverter**                 | MI80 eigenständig (virtueller Standort in der API)                                           | Ja                      | —                               |
| **smartplug**                | Smart Plug 2500 W, **Smart Plug Gen 2**                                                      | Ja                      | **Gen 2** (`power_switch`)      |
| **pps** / **solarbank\_pps** | Mobile Stromspeicher, z. B. C300/C300X (A1722/A1723), **S2000** (AS220)                      | größtenteils MQTT       | —                               |
| **ev\_charger**              | V1 Smart EV Charger                                                                          | größtenteils MQTT       | **Modbus TCP** (lokal)          |
| **vehicle**                  | Virtuelle Elektrofahrzeuge für Ladegerät-Konten                                              | überwiegend lesend      | —                               |
| **powerpanel** / **hes**     | US Power Panel, X1 HES                                                                       | eingeschränkte API      | **X1 Modbus TCP** (lokal)       |
| **charger**                  | Prime / Ladestationen                                                                        | MQTT                    | —                               |
| **home\_backup**             | E10, AX170                                                                                   | sehr eingeschränkte API | —                               |

**Solarbank 3** hat in diesem Adapter Cloud/MQTT, ist aber **nicht** in Ankers offiziellen Modbus-Registertabellen enthalten.

Geräte-Hierarchie (wie HA die Entitäten strukturiert): [Diskussion #239](https://github.com/thomluther/ha-anker-solix/discussions/239). Einrichtung des lokalen Modbus: [Lokales Modbus (optional)](#local-modbus-optional).

---

## Datenpunktstruktur und Entitätsgruppen

Typische Pfade (Instanz `anker-solix.0`):

- `anker-solix.0.solarbank.<deviceId>.sensors.*` - Leistung, SOC usw.
- `anker-solix.0.solarbank.<deviceId>.control.*` - beschreibbare Steuerungen, sofern unterstützt
- `anker-solix.0.<device>.<id>.statistics.*` - Tageswerte in kWh (Aktivierung unter **Objekte** → Energiestatistiken)
- `…statistics.week.*` / `statistics.month.*` / `statistics.year.*` - Summen für Kalenderwoche, Monat und Jahr in kWh (getrennte Entitätsgruppen; werden bei der Detailaktualisierung abgefragt, nicht in jedem Zyklus)
- **Standort mit Combiner:** Statistiken nur unter `combiner_box.<id>.statistics.*` (nicht doppelt auf `system.*` oder jedem `solarbank.*`). **Ohne Combiner:** je `solarbank.*` (und `smartmeter.*` für Netzwerte). API-Abfragen erfolgen weiterhin **einmal pro Standort**.
- `anker-solix.0.smartmeter.<deviceId>.sensors.*`
- `anker-solix.0.services.*` - Export, Zeitplan, Aktualisierung (Schaltflächen-Datenpunkte)
- `anker-solix.0.info.connection`, `anker-solix.0.info.pythonReady`

**Entitätsgruppen** (Admin → **Objekte**): ordnen sich den HA-Funktionssätzen zu - Leistungsflüsse, Diagnose, PPS, EV-Ladegerät, HES, Standortpreis, Kontoinformationen usw. Deaktivierte Gruppen werden von API-Abfragen ausgeschlossen, um die Last zu reduzieren.

---

## Über MQTT verwaltete Geräte

Aktivieren Sie **MQTT** unter **Optionen**, wenn Sie Live-Daten oder Steuerungen benötigen, die die Cloud-API nicht bereitstellt (viele PPS-/EV-/Ladegerätefunktionen).

- Zusätzliche Sensoren und Steuerungen stammen aus MQTT-Zuordnungen in solixapi (von der Community je Modell dekodiert).
- **Echtzeit-Auslöser** und **Statusabfrage** verhalten sich wie HA-Schaltflächen - eine dauerhafte Automatisierung rund um die Uhr erhöht den Datenverkehr und hält die Geräte wach ([Abschnitt HA MQTT](https://github.com/thomluther/ha-anker-solix#mqtt-managed-devices)).
- **Hybride Steuerungen** (SOC-Reserve der Station, AC-Grenzwerte, Netzeinspeisung bei Multisystem) benötigen MQTT und API, wie auch in HA.
- Geräte im **MQTT-Lokalmodus** (z. B. E10 hinter einem Power Dock) werden über das Hub-Gerät weitergeleitet - siehe [HA INFO - MQTT-Lokalmodus](https://github.com/thomluther/ha-anker-solix/blob/main/INFO.md#devices-in-mqtt-local-mode).

Dekodierung neuer Modelle: [MQTT-Richtlinien](https://github.com/thomluther/anker-solix-api/discussions/222), Werkzeug `mqtt_monitor.py` in [anker-solix-api](https://github.com/thomluther/anker-solix-api).

---

## Hinweise zu Sondergeräten

Zusammengefasst aus dem [README der HA-Integration](https://github.com/thomluther/ha-anker-solix); das Verhalten bei Cloud/MQTT ist über solixapi dasselbe. Hinweise zum lokalen Modbus sind adapterspezifisch.

### Solarbank 4 E5000 Pro / Solarbank Max / Max AC

Cloud: derselbe Abfragepfad wie bei anderen Solarbanks (API + optional MQTT). Die **Tageswerte in kWh** (`statistics.daily_*`) werden bei **Detailabfragen** abgerufen (alle `deviceDetailMultiplier` Zyklen, Standard etwa 10), nicht in jeder Minute - prüfen Sie das Protokoll auf `Daily kWh statistics updated`. **Mit Power Dock/Combiner:** Werte gibt es nur unter `combiner_box.<SN>.statistics.*`, nicht unter jedem `solarbank.*`. Starten Sie den Adapter neu, nachdem Sie **Objekte → Tagesstatistiken** aktiviert haben. Wochen-, Monats- und Jahressummen laufen nach dem Abendzeitplan (23:00 / 23:15 / 23:30 Europe/Berlin).

**Lokales Modbus TCP** (offizielle Tabellen): Aktivieren Sie Modbus in der Anker-App (System / Three-Party Control) und öffnen Sie anschließend Admin → **Modbus (lokal)**. Typische Modellcodes sind AE103 (SB4). Datenpunkte: `anker-solix.0.modbus.<name>.sensors.*` und `.control.*` (Betriebsmodus, SOC-Grenzen, Batterie-Sollwert in **third\_party\_control**). **Nur Modbus** überspringt Cloud/Python; die Instanz-LED leuchtet grün, sobald mindestens ein Modbus-Gerät verbunden ist.

Hat ein anderer Modbus-Client das Gerät gerade abgefragt, kann die erste Abfrage **Verbindung abgelehnt** melden, bis die Sperrzeit dieses Clients abgelaufen ist - beim nächsten Abfrageintervall wird erneut versucht.

### Smart Meter Gen 2 / Smart Plug Gen 2

Cloud-Entitäten wie bei anderen Zählern/Steckdosen. **Lokales Modbus:** Der Gen-2-Zähler ist **nur lesbar** (Leistung/Spannung/Strom je Phase). Der Smart Plug Gen 2 stellt `power_switch` bereit. Jedes Gerät benötigt eine eigene IP-Adresse (Port 502).

### Eigenständige Wechselrichter (MI80)

Keine vollständige „Energiesystem"-Einheit der App, aber die Cloud erfasst die Erträge. Die API legt einen **virtuellen Standort** an. Der WLAN-Status des Wechselrichters in der API ist häufig falsch; der Cloud-Verbindungsstatus ist zuverlässiger. Ändern Sie die Wechselrichter-Grenzwerte **nicht** dauerhaft (Schreibzyklen der Hardware).

### Solarbank 1 (E1600)

Die Cloud aktualisiert sich etwa alle **60 s** während des Ladens/Entladens; im Standby etwa stündlich. **Fehler im Zeitplan:** Ein einzelner ganztägiger API-Slot kann die Einspeisung auf **0 W** setzen - verwenden Sie in der App mindestens 2 Slots, wenn das Ausgabe-Preset genutzt wird. Die tägliche Entladestatistik seit Mitte 2024 enthält umgangenen PV-Strom (ebenfalls falsch in der App). MQTT-Überwachung und -Steuerung ab HA v3.4+/3.5+.

### Solarbank 2 + intelligente Zähler

Das Cloud-Intervall beträgt oft **\~5 Minuten**; Steueränderungen können bis zu **\~6 Minuten** benötigen, bis sie in den Sensoren erscheinen. Bei gemeinsam genutzten Konten waren Entitäten in der Vergangenheit nicht verfügbar (Korrektur auf Seiten von Anker). Einige API-Pfade für das **Ausgangslimit** sind noch unbekannt.

### Solarbank 2 AC

Zeitabhängige Tarife über Steuerelemente, sofern unterstützt; Cloud-Aktualisierungen können nach intensiver App-Nutzung stocken ([HA #211](https://github.com/thomluther/ha-anker-solix/issues/211)).

### Kombiniert SB2 + kaskadierte SB1

Summen und Statistiken in der Anker-Cloud spiegeln nur die **SB2** wider; die SB1 ist teilweise eine „Blackbox". Erzwungener Mindestzeitplan auf der SB1, wenn die SB2 manuell betrieben wird - einige ioBroker/HA-Steuerelemente zeigen daher absichtlich **nicht verfügbar** an. Für korrekte Lade- und Entladeenergie summieren Sie die Batterieleistung **pro Gerät**, nicht nur die NETTO-Leistung des Systems ([HA-Details](https://github.com/thomluther/ha-anker-solix#combined-solarbank-2-systems-containing-cascaded-solarbank-1-devices)).

### Solarbank 3

Smart-Modus, dynamischer Preis, Zeitfenster-Modi - oft nur über die API **umschaltbar** (zuerst in der App konfigurieren). MwSt. und Gebühren beim dynamischen Preis können nur **im Cache** angepasste Werte sein. Die Nordpool-Prognose ist am zuverlässigsten.

### Multisystem mit Power Dock

Bis zu 4 SB3-Geräte; gemeinsame Stationseinstellungen (Nutzungsmodus, SOC-Reserve, Netzeinspeisung). Steuerelemente werden in der Integrationslogik auf dem **Combiner / Power Dock** zusammengefasst. Cloud-Daten können bei frühen Installationen verzögert sein. Das **AC-Ausgangslimit** des Multisystems lässt sich möglicherweise nicht über die API ändern.

### Stationssteuerung

SOC-Reserve, PV-/AC-Limits und Netzeinspeisung erfordern oft **API + MQTT** (hybrid). PV-Fremdanlagen und EV-Freigabeschalter werden meist einmalig in der App eingerichtet und sind nicht für die Automatisierung verfügbar.

### PPS / Solarbank PPS (F3000 + US-Zähler)

Automatisierungsorientierte Heimnotstromversorgung in den USA; Steuerung hauptsächlich über MQTT.

### SOLIX C300X (A1723) / C300 (A1722) / S2000 (AS220)

Aktivieren Sie **MQTT** für Live-Telemetrie und Steuerung - die Cloud-API stellt bei diesen tragbaren Powerstationen nur den SOC bereit. Über MQTT stehen folgende Funktionen zur Verfügung: Schalter für AC-/DC-Ausgang, Licht- und Anzeigemodus, Timeouts für Anzeige und Gerät, AC-(Wieder-)Ladegrenze, Schalter zum Speichern des Ports sowie Sensoren für Temperatur, verbleibende Laufzeit, Leistung pro USB-C- und USB-A-Port und Ladestatus.

### EV-Ladegerät (V1)

Die meisten Messwerte und Steuerungen laufen über MQTT; Mitgliedskonten werden unterstützt. Die Betriebsmodi sind auf eine Zustandsmaschine im Stil von HA abgebildet - prüfen Sie in ioBroker vor dem Skripten die verfügbaren Steuerungsoptionen. Statistiken zum Ladeverlauf sind nicht implementiert (verwenden Sie stattdessen den Datenpunktverlauf).

### Fahrzeuge

Virtuelle Geräte pro Konto-EV; Anlage über den Adapter nicht möglich - sie werden beim Aktualisieren erkannt.

### Power Panel & HES (X1)

Begrenzte API-Leistung; die Umgehungslösung verwendet **\~5-Minuten-Mittelwerte** aus Energiestatistiken (**\~80 MB pro Tag** zusätzlicher Datenverkehr pro System, wenn aktiviert). Deaktivieren Sie bei Bedarf speicherintensive Kategorien unter **Objekte**.

**Lokales Modbus (X1):** Aktivieren Sie Modbus TCP in der App **Anker Solix Professional**, dann Admin → **Modbus (lokal)** → Profil **SOLIX X1 HES** (oder automatische Erkennung). Zustände unter `modbus.<name>.sensors.*` sowie Steuerungen für den Arbeitsmodus und den Batterie-Sollwert (VPP-/Drittanbieter-Modus). Der X1 akzeptiert jeweils nur **einen Modbus-TCP-Client**.

### V1 Smart EV Charger (lokales Modbus)

Cloud-/MQTT-Entitäten bleiben bei Nutzung des Anker-Kontos verfügbar. Für **rein lokale** Steuerung aktivieren Sie Modbus TCP unter **Integrationen** in der Anker-App und fügen das Profil **V1 Smart EV Charger** hinzu. Steuerungen: Laden starten/stoppen, maximaler Strom (6-32 A). Das Ladegerät unterstützt bis zu **zwei** gleichzeitige Modbus-Clients.

### Home Backup (E10, AX170)

Nahezu **keine** Cloud-API für die Systemenergie; die E10 läuft häufig im **lokalen MQTT-Modus** über die Dockingstation.

### Sonstige / eigenständige Geräte

Vollständige API nur innerhalb eines **Energiesystems**; andernfalls sind MQTT und Dekodierung durch die Community erforderlich.

---

## Fehlerbehebung bei Anmeldung / Abfrage

### Keine `authcache/<email>.json`

Die Datei wird erst nach einer **erfolgreichen** API-Anmeldung erstellt. Wenn jede Anmeldung ein Captcha verlangt, kopieren Sie eine funktionierende Datei aus [ha-anker-solix](https://github.com/thomluther/ha-anker-solix) (`custom_components/anker_solix/solixapi/authcache/`) nach `iobroker-data/anker-solix.0/authcache/`, mit demselben Dateinamen wie unter **Konto**.

### `(100032) Captcha id empty`

Anker blockiert bestimmte Anmeldungen über **Server/VPN** an der API. Die Bibliothek kann Captchas nicht lösen.

1. Bestätigen Sie die Anmeldung in der App im selben LAN; wählen Sie das richtige **Land**; auf dem ioBroker-Host darf kein VPN aktiv sein.
2. **Löschen Sie den Anmeldecache nicht**, um Captchas zu umgehen.
3. Kopieren Sie `authcache` von HA oder melden Sie sich erneut an, sobald die Cloud verfügbar ist.
4. Warten Sie nach vielen fehlgeschlagenen Versuchen 15-30 Minuten.
5. Verwenden Sie Adapter **≥ 0.9.3\*, damit ein gültiger Cache beim Neustart nicht verworfen wird.**

Ab **0.9.4+** zeigt das Protokoll den genauen Pfad des Caches an.

### Ratenbegrenzung (26161 / 429)

Erhöhen Sie das Abfrageintervall und reduzieren Sie die aktivierten Gruppen unter **Objekte**; der Adapter wiederholt Anfragen und kann kurzzeitig auf eine Einzelbrücke zurückfallen.

---

## Dienstleistungen

Zustände unter `anker-solix.0.services.*` (zum Auslösen auf `true` setzen):

- `get_schedule`, `clear_schedule`, `export_systems`, `get_system_info`, `refresh_devices`

Verwendet `selectedDeviceId` / `selectedSiteId` aus der Konfiguration. Siehe Registerkarte **Objekte** im Admin (Hinweis zu Diensten).

---

## Danksagungen und weiterführende Literatur

| Ressource                                                                                             | Inhalt                                                                      |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [thomluther/ha-anker-solix](https://github.com/thomluther/ha-anker-solix)                             | Vollständige README, **INFO.md** (Konfiguration, MQTT, Einspeisung, Tarife) |
| [thomluther/anker-solix-api](https://github.com/thomluther/anker-solix-api)                           | Python-API, Einspeisung, mqtt\_monitor                                      |
| [HA-Diskussionen](https://github.com/thomluther/ha-anker-solix/discussions)                           | Energie-Dashboard, Nulleinspeisung, Effizienz                               |
| [SolixBLE](https://github.com/flip-dots/SolixBLE)                                                     | Lokales BLE (nicht Cloud)                                                   |
| [ha-anker-solix-official](https://github.com/anker-charging/ha-anker-solix-official)                  | Offizielles Modbus (lokale Geräte)                                          |
| [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md) | PV-Prognose (optionale Eingabe zur Vermeidung von Abregelung)               |

Deutsche Anleitungen und Videos, die aus der [HA-README](https://github.com/thomluther/ha-anker-solix#additional-resources) verlinkt sind, gelten sinngemäß auch für Daten und Grenzwerte; die Anbindung erfolgt über ioBroker-Datenpunkte statt über HA-Entitäten.

---

## Vermeidung von Abregelung (optional)

Tab **Abregelungsvermeidung** / **Curtailment avoidance**: erfordert den Adapter [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md). (Früher basierend auf [ioBroker.solarprognose](https://www.iobroker.net/#en/adapters/adapterref/iobroker.solarprognose/README.md) / solarprognose.de - umgestellt, da **solarprognose.de eingestellt wird** und diese Datenquelle nicht mehr tragfähig ist.) Setzen Sie den **Anlagenpfad** (z. B. `pvforecast.0.plants.pv`); Leistungswerte werden aus `{path}.power.hoursToday.*` gelesen. **Prognoseauflösung** (60 / 30 / 15 Minuten, Standard **60**) muss mit dem in pvforecast konfigurierten Intervall übereinstimmen. **Nur Steuerung:** Modus **manuell** + ** `ac_output_limit` ** (AC-Ausgang / Einspeisung). **Ändert nicht** die Grundeinstellungen der Station (Einspeisegrenze, `allow_grid_export`, Voreinstellung Hauslast, AC-Ladegrenze). **Vorher:** `ac_output_limit` = Live-PV. **Aktiv:** `missing_charge_wh`, `max_charge_w` = `missing_charge_wh` ÷ `remaining_hours`, `export_w` = `live_pv_w` − `max_charge_w`, `ac_output_limit` = `export_w`. **Nachher:** ausgewählten Modus wiederherstellen. Zustände: `curtailment.live_pv_w`, `missing_charge_wh`, `max_charge_w`, `export_w`, `remaining_hours`.

**Admin:** Kontrollkästchen _Combiner-Box vorhanden_ - ohne Combiner: Geräte-ID + Solarbank-Typ + Batterie in Wh; mit Combiner: Combiner-ID + bis zu **4** Solarbank-Steckplätze (jeder Steckplatz kann _keine_ sein). **Combiner:** Gesamte AC-Grenze = **Summe** der Grenzen je Einheit (SB2 **1000** W, SB3 Pro **1200** W, SB4 Pro **2500** W). **Eigenständig:** immer **800** W.

---

## VIS / VIS-2 Dashboard (Energy Home)

Widget-Set **anker-solix** im VIS/VIS-2-Editor:

| Widget                      | Zweck                                                                                                      |
| --------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **Energy Home**             | Fotorealistischer Haus-Hintergrund, Live-PV / Haus / Netz / Batterie / E-Auto (manuelle Zustandsbindungen) |
| **HTML Dashboard**          | Beliebiger `dashboard.sites.*.html`-Zustand (live, Energie, Einstellungen, …)                              |
| **Site Dashboard (Tablet)** | Wie HTML Dashboard, für ca. 900×700 px ausgelegt                                                           |
| **Multi-Site-Übersicht**    | Binden an `anker-solix.0.dashboard.overview.html`                                                          |

**Wichtig:** Widgets sind nur ab **GitHub main / 0.10.100+** enthalten. npm **0.10.90** enthält sie **nicht**.

Ab **0.10.104** kopiert der Adapter `widgets/` beim Start in den Dateispeicher von VIS/VIS-2 und löst einen VIS-2-Neuaufbau aus. Nach Installation oder Aktualisierung:

1. Starten Sie die Instanz **anker-solix** neu (oder warten Sie auf die automatische Synchronisierungsmeldung im Log).
2. Laden Sie den VIS/VIS-2-Editor neu (**F5**).
3. Öffnen Sie im Widget-Auswahldialog das Set **anker-solix**.

Fehlen weiterhin Widgets, führen Sie auf dem ioBroker-Host folgenden Befehl aus:

```bash
iobroker upload vis widgets
iobroker upload vis-2 widgets
iobroker restart vis
iobroker restart vis-2
```

Laden Sie den Editor danach erneut. Weisen Sie bei **Energy Home** die Datenpunkte in den Widget-Einstellungen zu: **Zustandsbindungen**, **Netzflüsse**, **Batterie**.

Optionaler Import der VIS-2-Ansicht: `widgets/anker-solix/views/energy-home.vis2.json`.

Aktivieren Sie **Leistungsflüsse** und **Energiestatistiken** unter **Objekte** des Adapters, um Werte für die Fußzeile (Eigenverbrauch, heutige PV) zu erhalten.

---

## HTML-Dashboards (im Stil von solix4)

Inspiriert von **[ioBroker.solix4](https://github.com/michihorn64/ioBroker.solix4)** von **Michael Horn ([@michihorn64](https://github.com/michihorn64))** - vielen Dank für das ursprüngliche Dashboard-Konzept! Details: [CREDITS.md](/#/docs/adapterref/iobroker.anker-solix/CREDITS.md).

Nach jeder erfolgreichen Abfrage schreibt der Adapter **eigenständiges HTML** (dunkles Design, Live-Energiefluss, Einstellungen, Tageswerte in kWh, Diagnose, Geräteliste) in Zeichenkettenzustände mit der Rolle `html`:

| Zustand                                             | Inhalt                                              |
| --------------------------------------------------- | --------------------------------------------------- |
| `anker-solix.0.dashboard.sites.<siteKey>.live.html` | Live-Leistungsfluss (Solar → Haus ↔ Netz, Batterie) |
| `…dashboard.html`                                   | Live und Einstellungen kombiniert (Tablet-Layout)   |
| `…energy.html`                                      | Tageskacheln in kWh + Autarkie / Eigenverbrauch     |
| `…settings.html`                                    | Grenzwerte und Modi (nur lesend)                    |
| `…diagnosis.html`                                   | Warnungen, MQTT, Gerätezustand                      |
| `…devices.html`                                     | Geräteinventar                                      |
| `anker-solix.0.dashboard.overview.html`             | Vergleich mehrerer Anlagen                          |

`<siteKey>` sind die ersten 8 Zeichen der Anker-Anlagen-ID (wie bei solix4).

**VIS / VIS-2:** Fügen Sie das Widget **HTML Dashboard** (Set **anker-solix**) hinzu und binden Sie es z. B. an `anker-solix.0.dashboard.sites.<siteKey>.dashboard.html`, oder verwenden Sie das allgemeine VIS-**HTML**-Widget. Auf Tablet-Größe (ca. 900×700 px) skalieren. Das HTML wird bei jeder Abfrage des Adapters aktualisiert.

Aktivieren Sie **Objekte → Tagesstatistiken** für die kWh-Kacheln und **Leistungsflüsse** für die Live-Leistungswerte.

---

## Veröffentlichung (npm & ioBroker-Katalog)

**npm:** Veröffentlichung über einen Git-Tag (`v*`) und CI-Deployment, sobald [adapter check](https://adaptercheck.iobroker.in/) erfolgreich ist. Die Veröffentlichung nutzt **npm Trusted Publishing** (OIDC aus GitHub Actions - ohne langlebiges npm-Token). Klassische Automatisierungstoken werden von npm ab **Januar 2027** als veraltet eingestuft; dieser Adapter nutzt bereits Trusted Publishing. Registrieren Sie das Paket in [ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories), sobald es auf npm verfügbar ist.

**Vor jeder Veröffentlichung** (erzwungen durch `npm run test:package` → `test/io-package-policy.js`; lokal auszuführen über `npm run verify:ci` vor jedem Push):

1. Erhöhen Sie `version` in `package.json` und `io-package.json` (muss übereinstimmen).
2. Fügen Sie dem Changelog dieser README einen Abschnitt `### x.y.z` hinzu (E6006).
3. Fügen Sie **einen** neuen `common.news`-Eintrag für die Version hinzu, die Sie gerade taggen oder veröffentlichen; behalten Sie **höchstens 7** News-Schlüssel - npm-veröffentlichte Versionen plus diese Releaseversion (E1036/E2004). Nur auf GitHub veröffentlichte Zwischenversionen dürfen **nicht** in `common.news` erscheinen. Verschieben Sie entfernten Text nach CHANGELOG\_OLD.md. Dokumentieren Sie alle Versionen im Changelog dieser README.
4. Admin `jsonConfig.json`: Die Überschrift `size` muss **≤ 5** sein (verwenden Sie `5` für die kleinste Überschriftsebene).
5. Fügen Sie dem npm-Paket `files` keine Dateien im Wurzelverzeichnis hinzu, sofern nicht nötig (`CHANGELOG_OLD.md` bleibt außerhalb des Pakets).
6. `package.json` `os` muss mit der OS-Matrix in `test-and-release.yml` (E3027) übereinstimmen. Halten Sie die Admin-`i18n/*.json` synchron mit `en.json` (W5604/W5605).
7. Fügen Sie **kein** `prepare`-Skript hinzu (E0094). Führen Sie nach dem Klonen einmal `npm run setup:githooks` aus, damit der Pre-Push-Hook `verify:ci` ausführt.

---

## Changelog

### 0.10.115

- **Fix (#27):** Repo checker **E1144** — translate `common.news` locales for 0.10.114 (and ship localized 0.10.115 news)

### 0.10.114

- **Fix (#24):** AS220 **SOLIX S2000** — MQTT `ac_charge_limit` / `ac_input_limit` minimum **100 W** (was 200 W); entity metadata max **2400 W** (device variant still clamps via `ac_input_limit_max`)
- Includes **0.10.113** (never published separately): MQTT push telemetry between polls (#26)

### 0.10.113

- **Feature (#26):** Push MQTT telemetry into ioBroker states between polls (~1.5s debounce) so PPS/live sensors update faster than `scanInterval` (still min 30s for cloud HTTP). Shipped in npm **0.10.114**.

### 0.10.112

- **Feature (#24):** PPS **SOLIX S2000** (AS220) — MQTT map `_A1783_0421`: remaining runtime, AC output fields; sensors `pps_ac_output_power`, `pps_remaining_time_hours`; writable `pps_min_soc` / `pps_max_soc` via MQTT `soc_limits` (`python/solixapi/mqttmap.py`, `python/bridge.py`, `python/extended_entities.py`)

### 0.10.111

- **Fix (#24):** MQTT `realtime_trigger` refresh — PPS **SOLIX S2000** (AS220) and similar devices receive live telemetry over MQTT without keeping the Anker mobile app connected (`python/ha_api_client.py`)

### 0.10.110

- **Feature (#22):** Main battery SOC — `device_soc` sensor under Diagnostics (`value.battery`, %)
- **Repo checker (#14):** `@iobroker/testing` 6.3.2 (E0036); macOS (`darwin`) added to `package.json` `os` and CI matrix; `testing-action-check@v2` (S3044)
- **Workflows:** Dependabot automerge PR #21 closed — changes already covered by #14

### 0.10.109

- **Feature (#24):** PPS **SOLIX S2000** (AS220) — native MQTT device classification and telemetry map (reuses C2000 Gen 2 path where applicable)
- **Feature (#25):** PPS **SOLIX C300X** (A1723) — expanded MQTT telemetry; writable AC/DC limits, light, and display controls

### 0.10.108

- **Feature (#20):** Solarbank 3 / A17C5 — expansion battery states (`expansion_packs`, `exp_1…5_soc` / `soh` / `temperature`) under Diagnostics; live PV power per input (`pv_1…4_power`, cloud fallback `solar_power_1…4`) plus `pv_1…4_name` from `pv_name` under Power flows (thanks [@hwiedermann](https://github.com/hwiedermann))

### 0.10.107

- **Install / native builds:** npm `overrides` force `node-gyp` `^10.2.0` so optional native peers (e.g. `diskusage` / `unix-dgram` from the js-controller stack) build on Python 3.12+ and Node 24 without `ModuleNotFoundError: No module named 'distutils'`
- **Compatibility:** adapter `engines` stay `>= 22` (CI 22/24/26); override uses node-gyp 10.x (supports Node 18+) so older host toolchains are not restricted by node-gyp 12/13 engines

### 0.10.106

- **Fix (#15):** Solarbank 3 / A17C5 station SOC limits — writable `charge_upper_limit` / `discharge_lower_limit` (param type 18); legacy `min_soc` no longer the active Gen3 control; missing detail-poll values no longer reset to 0 (thanks [@TMHEINE](https://github.com/TMHEINE))
- **Repo checker (#14):** `@iobroker/testing` ≥ 6.2.1 (E0036)
- **Workflows (#18):** Dependabot automerge uses `pull_request` instead of `pull_request_target` (GitHub Nov 2026 policy)

### 0.10.105

- **npm release:** publishes GitHub improvements since 0.10.90 (VIS widgets/HTML dashboards, SB4 daily kWh, Node 22/24/26 CI, repo-checker fixes)
- **Repo checker (#12):** `common.news` for current version (E1036); tagging clears W2002/W3032
- **Stable path (#13):** prepares adapter for first inclusion in the stable repository

### 0.10.104

- **VIS / VIS-2:** widget set **anker-solix** is copied to VIS file storage on adapter start; VIS-2 catalog rebuild triggered automatically
- **VIS widgets:** **HTML Dashboard**, **Site Dashboard (tablet)**, **Multi-site Overview** (bind `dashboard.*.html` states) plus existing **Energy Home**

### 0.10.103

- **HTML dashboards** (solix4-style): live flow, settings, daily kWh, diagnosis, devices, overview under `dashboard.sites.*.html` — inspired by [ioBroker.solix4](https://github.com/michihorn64/ioBroker.solix4) (Michael Horn / michihorn64); see [CREDITS.md](/#/docs/adapterref/iobroker.anker-solix/CREDITS.md)

### 0.10.102

- **Fix:** daily kWh statistics for SB4 / Power Dock — info/warn logs when cloud fetch runs or returns empty; recover poll state that could skip daily energy forever; fallback to `solarbank.*.statistics.*` when combiner site has no `combiner_box` object yet
- **Admin:** hint under energy statistics (daily vs week/month/year schedule, combiner path)

### 0.10.101

- **Modbus (local):** profiles for **Anker SOLIX X1 HES** and **V1 Smart EV Charger** (official protocol register maps; X1 little-endian 32-bit and string decode; existing Solarbank/Gen2 profiles unchanged)

### 0.10.100

- **VIS Energy Home:** duplicate grid-to-home flow line fixed — remove legacy `grid` SVG paths, show only import or export line at a time (GitHub-only)

### 0.10.99

- **VIS Energy Home:** VIS-1 duplicate grid/battery cards fixed — widget destroy/cleanup on re-render, legacy card removal, cache-busted CSS/JS (GitHub-only)

### 0.10.98

- **VIS Energy Home:** single always-visible grid and battery power cards; label and value switch between import/export and charge/discharge while flow lines show direction (GitHub-only)

### 0.10.97

- **VIS Energy Home:** grid and battery power cards share one slot each and toggle by active flow — Grid → Home vs PV → Grid, Entladen vs Laden (GitHub-only)

### 0.10.96

- **VIS Energy Home:** energy flow lines realigned to the Home hub (PV, grid import/export, battery charge/discharge, EV); SVG coordinates now match card positions (GitHub-only)

### 0.10.95

- **VIS Energy Home:** separate cards for Grid → Home, PV → Grid, SOC, charge, and discharge; dedicated flow lines per direction; widget settings grouped into Grid flows and Battery (GitHub-only)

### 0.10.94

- **VIS Energy Home:** removed auto-discovery and card hiding; all states (PV, home, grid import/export, SOC, battery charge/discharge, EV, footer) are assigned manually in widget settings (GitHub-only)

### 0.10.93

- **VIS Energy Home:** grid uses `grid_to_home_power` (import) vs `photovoltaic_to_grid_power` (export); battery uses `bat_charge_power` vs `bat_discharge_power`; energy line animation direction matches flow (GitHub-only)

### 0.10.92

- **VIS / VIS-2 Energy Home:** clean house background (no baked-in UI); slim animated SVG energy lines and cards as overlays; broader auto-discovery (system, combiner, smartmeter, solarbank, modbus, ev_charger); all cards always visible; live view subscribes discovered states (GitHub-only until next npm release)

### 0.10.91

- **VIS / VIS-2:** first **Energy Home** widget (auto state discovery, combiner/modbus aware); `restartAdapters` vis + vis-2; requires `iobroker upload anker-solix` after install (GitHub-only until next npm release)

### 0.10.90

- **Modbus only:** skip Anker cloud/Python when the checkbox is enabled; no credentials or usage terms required; instance LED is green when at least one local Modbus device is connected
- **Docs:** README supported devices + special notes for SB4 / Max / Modbus Gen 2; valid state roles for usage-mode and EV-charger lists; Modbus admin i18n

### 0.10.89

- **Admin:** fix GUI error when opening **Modbus (local)** (`hidden` must use `data.enableModbus`; table `items` as array with `attr`)
- **Docker:** buanet guide uses stock Python **3.11** as default (0.10.87 best-effort); 3.12 image/userscript optional

### 0.10.88

- **Modbus (optional):** local TCP poll and control for official devices (Solarbank 4 / Max AC / Max, Smart Meter Gen 2, Smart Plug Gen 2); cloud Python bridge unchanged
- **Docker:** buanet/iobroker Python guide (`docs/docker-buanet.md`)

### 0.10.87

- **Python:** Debian 12 Bookworm Docker containers (e.g. buanet v11) accept system Python **3.11** as best-effort; all other hosts still require **3.12+**

### 0.10.86

- **Solarbank 1 (E1600):** writable `preset_charge_priority` (0–100 %) and `preset_discharge_priority` (switch) via `set_home_load` — not applicable to SB2/SB3

### 0.10.85

- **Admin:** curtailment hint/path labels use new i18n keys so Admin no longer keeps stale solarprognose.de text after the pvforecast switch

### 0.10.84

- **Curtailment:** switch forecast source from solarprognose.de / [ioBroker.solarprognose](https://www.iobroker.net/#en/adapters/adapterref/iobroker.solarprognose/README.md) to [ioBroker.pvforecast](https://www.iobroker.net/#en/adapters/adapterref/iobroker.pvforecast/README.md) because **solarprognose.de is shutting down**. Plant path (`…power.hoursToday`); resolution option 60/30/15 min (default 60). (0.10.82/0.10.83 were not published: CI lint / unpublished news entries.)

### 0.10.83

- **Fix:** CI lint for curtailment/pvforecast (`prettier`, `require-await`, redundant type unions) — not published (see 0.10.84)

### 0.10.82

- **Curtailment:** switch to pvforecast (solarprognose.de shutting down) — not published (CI lint failure; see 0.10.84)

### 0.10.81

- **Repository review (mcm1957):** restore standard `test-and-release` workflow — adapter tests on every push/tag (Linux + Windows matrix), deploy only after all jobs succeed (no `always()` / no skipped-tests workaround); declare **`linux` + `win32`** in `package.json`; README: Windows supported & tested, **macOS not supported**

### 0.10.80

- **Object dump fix:** persist `periodScheduleOffsetSec` via `extendForeignObjectAsync` on `system.adapter.<instance>` (avoids invalid `anker-solix.0.system.adapter.*` object without `type`/`common`, E3004/E3007)

### 0.10.79

- **Repository re-review:** per-instance period energy schedule jitter; sensor-kind state name migration; remove unused `curtailmentModeBefore`; document Linux + **tested Windows** support

### 0.10.78

- **Adapter-check:** use `adapter.setTimeout` instead of plain `setTimeout` (E5005)

### 0.10.77

- **Repository review:** English-only log messages; English default state names and list labels (common.name/common.states)

### 0.10.76

- **Object structure:** list controls use role `state` (`max_total_ac_output`, EV charger mode lists; E1008/E1009)

### 0.10.75

- **Object structure (PR review):** folder → device → channel hierarchy before states (E3009); valid ioBroker roles/types (E1008/E1009/E1011)
- **Dev:** `@alcalzone/release-script` 5.2.1 (E0036)

### 0.10.74

- **TypeScript 6** (W0083); `tsconfig.json` adds mocha types for `tsc --noEmit`
- **CI:** `testing-action-adapter` and `testing-action-deploy` use `@v1` (S3043/S3044); `testing-action-check` stays `@v2.0.0` (no floating `@v2` tag)
- **Tests:** `npm pack` must exclude `CHANGELOG_OLD.md` (S9508)

### 0.10.73

- **README:** removed discouraged GitHub-URL installation section (adapter-check **E6013**)
- **Tests:** `test/io-package-policy.js` guards against GitHub URL install text in README

### 0.10.72

- **Repository checker:** admin i18n synced for all languages (W5604/W5605); `package.json` `os` aligned with Linux CI (E3027)
- **Tests:** `test/i18n-policy.js` and E3027 check in `test/io-package-policy.js`

### 0.10.71

- **Python install:** detects host profile (Linux server, **Home Assistant** ioBroker add-on, **Windows**, container)
- **HA:** venv-first, `get-pip.py` with `--break-system-packages` / `PIP_BREAK_SYSTEM_PACKAGES` for PEP 668
- **Windows:** tries `py -3.13`, `py -3.12`, Program Files paths; parses `--version` (no broken shell `-c` check); adds **`tzdata`** for `Europe/Berlin`
- **Bridge:** uses resolved Python spawn spec (`py -3.12` args) consistently in daemon and one-shot mode
- Deps check: `aiohttp` + `ZoneInfo("Europe/Berlin")` before skipping install

### 0.10.70

- **Repository / CI:** `common.news` capped at 7 npm-published versions; workflow concurrency per ioBroker.example; admin header `size` ≤ 5; automated checks in `test/io-package-policy.js`; `CHANGELOG_OLD.md` excluded from npm package

### 0.10.69

- **Curtailment:** after midnight (Europe/Berlin) phase `inactive` until solarprognose forecast signature changes; then safe `modeAfter` release (no export while waiting)

### 0.10.68

- **Admin:** Python install button at bottom of **Options** tab

### 0.10.67

- **Admin:** removed **Devices** tab and cloud device reload; device filter on **Objects**; **Login cache** tab rightmost

### 0.10.66

- **Admin:** device list and login-cache status via `useNative` responses

### 0.10.65

- **Login cache** tab: backup/restore; auto-backup after first login

### 0.10.64

- **Curtailment admin:** hint text; combiner vs standalone field toggle fix

### 0.10.63

- **Fix** `bat_discharge_power`; admin: terms under **Account**, **Objects** tab, curtailment UI (combiner / solarprognose link)

### 0.10.31

- **Week/month/year statistics:** fetched once per day after **23:00 / 23:15 / 23:30** (Europe/Berlin) on the next detail poll, not every detail refresh

### 0.10.30

- **Week/month statistics:** fetched like Home Assistant (`energy_daily`, `device_sn` empty for site totals); avoids `energy_analysis` 10003 with combiner SN; year still via `energy_analysis`

### 0.10.29

- **Curtailment:** instance setting *Minimum live PV (W)* (`curtailmentMinPvW`, default 50); fix ESLint/Prettier CI failure on 0.10.28

### 0.10.28

- **Curtailment:** manual mode and `ac_output_limit` only when live PV ≥ 50 W — no midnight feed-in from forecast (fixes 4800 W at `livePv=0`)

### 0.10.27

- Period `energy_analysis`: per-call retry on 10003, partial metrics if only some calls fail; uses combiner/solarbank SN; success log only when kWh values exist

### 0.10.26

- **Week/month period stats:** fetched on first detail refresh when only period groups are enabled (not after ~30 min); week interval = every detail refresh (was every 3rd); log line `Period statistics updated (week)`

### 0.10.25

- **Fix:** `curtailment.soc_percent` state object is created on start (was missing since 0.10.16)

### 0.10.24

- **Fix:** `NameError: needs_daily_energy_poll` / missing `PERIOD_YEAR` imports in **0.10.23** (incomplete release)

### 0.10.23

- **Fix:** missing `_update_energy_periods` crashed the bridge daemon (`AttributeError`) → one-shot fallback and extra 429 load
- **Year/month/week only:** skips daily `poll_device_energy` (no “today” entity group); period `energy_analysis` only every Nth detail refresh (year ≈ 8×)
- On 429: no one-shot fallback; period stats back off 30 min; parallel polls skipped

### 0.10.22

- Energy statistics (daily + week/month/year) only on **combiner_box** when a combiner exists; no duplicate states under `system.*` or each `solarbank.*`

### 0.10.21

- **Fix:** `IoBrokerAnkerApiClient` stored no `config` → daemon crashed (`AttributeError`), one-shot bridge fallback, extra API load and **429** rate limits
- Week/month/year `energy_analysis` calls are **rotated** (one period per detail refresh) instead of all three at once

### 0.10.20

- Period energy statistics (week / month / year) use subfolders: `statistics.week.*`, `statistics.month.*`, `statistics.year.*` (instead of flat `week_*` under `statistics.*`)
- Release **0.10.19** tag had no npm deploy (CI lint); install **0.10.20** or newer

### 0.10.18

- Entity groups **Weekly / monthly / yearly energy statistics** (`enableEnergyStatisticsWeek|Month|Year`): kWh totals for current calendar week, month, and year via Anker `energy_analysis` API

### 0.10.17

- **Fix:** Stale `build/` still ran old curtailment code that set **grid export limit** (`grid_export_limit`) to up to **4800 W** on adapter start (App: *Netzeinspeisungs-Leistungsgrenze* → *Anpassen*). Rebuilt `build/` from current TypeScript; tests verify compiled curtailment never touches feed-in controls

### 0.10.16

- Combiner sensor **`total_state_of_charge`**: cloud total or capacity-weighted average of all site solarbanks (poll + ioBroker state)
- Curtailment uses total SOC for `missing_charge_wh`, `max_charge_w`, and `soc_percent`

### 0.10.15

- Curtailment: **`ac_output_limit` via API only** (no MQTT) to avoid station side effects
- Fix SOC handling when combiner had no SOC (`max_charge_w` wrong); ensure `missing_charge_wh` state exists on upgrade

### 0.10.14

- Curtailment: **only** manual mode + **`ac_output_limit`** (no `grid_export_limit`, `allow_grid_export`, home load preset, AC charge limit)
- New state `curtailment.missing_charge_wh`; active phase: export = live PV − calculated max charge

### 0.10.12

- Curtailment combiner: export via **`ac_output_limit`** (`max_load`); home load preset 0 W (superseded by 0.10.14+)

### 0.10.11

- Curtailment: prefer **`system.{siteId}.sensors.total_pv_power`** for live PV

### 0.10.10

- Curtailment combiner: export via `set_output_power` (later replaced); 4800 W cap; more PV sensors for `live_pv_w`

### 0.10.9

- Curtailment active phase: AC output = full PV (intermediate behaviour; refined in 0.10.14+)

### 0.10.8

- Curtailment: **before** = instant export = live PV; **active** = slow battery charge + export surplus

### 0.10.7

- Curtailment: export limit follows live PV; updates when generation sensors change

### 0.10.6

- Curtailment: manual mode, no charge, export limit from hourly forecast (also before curtailment window)

### 0.10.5

- Curtailment: read [ioBroker.solarprognose](https://www.iobroker.net/#en/adapters/adapterref/iobroker.solarprognose/README.md) forecast (kW → W, path `11h.power`)

### 0.10.4

- Curtailment Admin: combiner checkbox, device ID + solarbank type (standalone) or 4 slots with “none” (combiner); no usage-mode change before curtailment window

### 0.10.3

- CI: curtailment unit tests use Mocha/Chai (fixes adapter-check lint)

### 0.10.2

- Curtailment AC limits: standalone 800 W; combiner per unit SB2 1000, SB3 1200, SB4 2500 W

### 0.10.1

- Curtailment: Combiner limit = sum of per-unit profiles (max 4 mixed solarbanks)

### 0.10.0

- Optional **curtailment avoidance** via solarprognose forecast (Admin tab, `curtailment.*` states)

### 0.9.9

- `package.json` keyword `ioBroker`; entity group headers with schema `size` property

### 0.9.8

- Admin UI: all option/entity fields with lg/xl breakpoints; CI release fix

### 0.9.7

- Adapter-check: npm news sync, admin responsive layout, README copyright, npm package excludes Python cache

### 0.9.6

- Adapter-check compliance: Node 22+, admin UI sizes, compact-mode Python install, dependabot

### 0.9.5

- Admin warning before **Clear Anker login cache**; log after clear

### 0.9.4

- Log exact `authcache` path when login cache file is missing

### 0.9.3

- **Fix:** Valid `authcache` no longer treated as failed login after restart (captcha 100032)

### 0.9.2

- Keep `authcache` on re-auth; reload token on 401 before forced login

### 0.9.1

- Captcha error 100032 mapping and README troubleshooting

### 0.9.0

- Configurable **entity groups** (HA-style); API scope follows enabled groups

### 0.8.1

- Fix Python bridge `ApiCategories.device_parm` crash

### 0.8.0

- Daily energy statistics under `statistics.*`

### 0.7.0

- Usage mode `preset_usage_mode`, AC fast charge switch

### 0.6.0

- Persistent bridge daemon, HA-aligned poll, multisystem controls, rate-limit fixes (see CHANGELOG_OLD.md for 0.6.1–0.6.5)

### 0.5.0

- Python auto-install, device selection, staggered polling, repository rename (see CHANGELOG_OLD.md for 0.2.0–0.4.2)

Older release notes: CHANGELOG_OLD.md and git history.

---

## License

Copyright (c) 2026 MatthiasUlrich1 info@my-smart-home-support.de

MIT — see [LICENSE](https://github.com/MatthiasUlrich1/ioBroker.anker-solix/blob/main/LICENSE)