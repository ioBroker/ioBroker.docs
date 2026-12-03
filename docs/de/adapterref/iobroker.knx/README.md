---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.knx/README.md
title: ioBroker.knx
hash: BwyHBdkN4IQ9wWY+fxT9guN1GUrXKrC4Tk9wr9d9L4Y=
---
![Logo](../../../en/adapterref/iobroker.knx/admin/knx.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.knx.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.knx.svg)
![NPM](https://nodei.co/npm/iobroker.knx.png?downloads=true)

# ioBroker.knx

**Dieser Adapter verwendet Sentry-Bibliotheken, um Exceptions und Code-Fehler automatisch an die Entwickler zu melden.**
Weitere Details sowie Informationen dazu, wie Sie die Fehlermeldung deaktivieren können, finden Sie in der [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!
Die Sentry-Meldung wird ab js-controller 3.0 verwendet.
Der Entwickler erhält keine weiteren speziellen Informationen über System, Konfiguration, Benutzer oder Umgebung.
Falls keine Lizenz gefunden wird, werden zusätzlich die Adapterversion und die Host-ID gemeldet.

#### Inhaltsverzeichnis

- [Beschreibung](#description)
- [Anforderungen](#requirements)
- [Lizenzanforderungen](#license-requirements)
- [Merkmale](#features)
- [Schnellstart & Installation](#quick-start--installation)
- [Anleitung - Schritt für Schritt](#how-to-use--step-by-step-guide)
  - [1. Installation & Aktivierung der Lizenz](#1-install--activate-the-license)
  - [2. Gateway & KNX IP Secure konfigurieren](#2-configure-gateway--knx-ip-secure)
  - [3. ETS-Projekt importieren (`.knxproj`) & Dialog prüfen](#3-import-ets-project-knxproj--review-dialog)
  - [4. Objekte, Flags & Datenpunkttypen (DPT)](#4-objects-flags--data-point-types-dpt)
  - [5. GA-Tools: Eigenschaften, Mehrfachauswahl, Status-Aktor & Direktsteuerung](#5-ga-tools-properties-multiselect-status-actuator--direct-control)
  - [6. Direct Link: KNX mit fremden ioBroker-Datenpunkten verbinden](#6-direct-link-connect-knx-with-foreign-iobroker-states)
  - [7. Best Practices & Fehlerbehebung](#7-best-practices--troubleshooting)
- [Geplante Funktionen](#planned-features)
- [Änderungsprotokoll](#changelog)

## Beschreibung

- **English:** Dieser Adapter verbindet ioBroker mit Standard-KNX/IP-Gateways, einschließlich **KNX IP Secure (TCP Tunneling)**, und importiert `.knxproj`-Projektdateien, die aus ETS exportiert wurden (ETS 4 bis ETS 6.4+). Er erstellt automatisch den Objektbaum der Gruppenadressen, ordnet Geräte Räumen zu, erkennt Aktor-Status-Paare und ermöglicht es, KNX-Gruppenadressen direkt mit jedem anderen ioBroker-Adapter zu verknüpfen.
- **Deutsch:** [Ausführliche bebilderte Anleitung auf Deutsch (How-to-Use)](https://github.com/ioBroker/ioBroker.knx/blob/master/docs/de/README.md)
- **Русский:** [Installation und grundlegende Konfiguration des Adapters](https://github.com/ioBroker/ioBroker.knx/blob/master/docs/ru/README.md)

> **Wichtig:** Ab KNX-Adapter Version 2.x wird die Lizenzierung über [https://iobroker.net](https://iobroker.net/) verwaltet. Halten Sie `js-controller` und `admin` stets auf dem neuesten Stand.
>
> **Bevor Sie beginnen:** Stellen Sie sicher, dass jedem Kommunikationsobjekt in Ihrem ETS-Projekt ein gültiger DPT zugewiesen ist und die Geräte in Ihrer Gebäudestruktur platziert sind.

## Anforderungen

- **Node.js** `>= 22.19.0`
- **ioBroker.admin** `>= 7.6.20`
- **ioBroker.js-controller** `>= 6.0.11`

Ohne diese Mindestversionen kann der Adapter nicht installiert werden oder funktioniert möglicherweise nicht ordnungsgemäß.

## Lizenzanforderungen

- **Bis zu 500 Datenpunkte:** Kostenlos, ohne Registrierung und ohne Lizenzschlüssel.
- **Mehr als 500 Datenpunkte:** Erfordert eine Jahres- oder Dauerlizenz von <https://iobroker.net/www/pricing>.

Um diesen Adapter in ioBroker zu verwenden, müssen Sie die Quellcode-Lizenz ([CC-NC-BY](#license)) akzeptieren.

## Merkmale

- **KNX/IP-Tunneling & KNX IP Secure (TCP Tunneling):** Volle Unterstützung für standardmäßiges UDP-Tunneling und verschlüsseltes KNX IP Secure mit Import des `.knxkeys`-Keyrings (Zugangsdaten AES-192-CBC-verschlüsselt gespeichert).
- **ETS 4 - ETS 6.4+ `.knxproj`-Import:** Importiert einfache und **passwortgeschützte** ETS-Projektdateien (funktioniert zuverlässig sowohl über HTTPS als auch über unverschlüsseltes HTTP).
- **Interaktiver ETS-Import-Prüfdialog:** Erkennt fehlende oder ungültige DPTs, fehlende Flags und doppelte IDs, bevor Objekte geschrieben werden. Bietet nach Bitgröße gefilterte DPT-Vorschläge und Sammelkorrekturen und übernimmt Änderungen per **Hot-Reload, ohne den Adapter neu zu starten**.
- **Nicht blockierende Startsynchronisierung:** Liest im Hintergrund die Anfangswerte von `R`+`W` Gruppenadressen, ohne die Betriebsbereitschaft des Adapters oder Live-Telegramme zu blockieren.
- **ETS-ähnliche Objektstruktur & Raumzuordnung:** Erstellt die GA-Hierarchie automatisch und ordnet Geräte Räumen zu (ideal für VIS / MobileUI / Material).
- **Automatische Erkennung von Aktor-Status-Paaren:** Verknüpft Aktor-GAs und Status-GAs heuristisch und hält beide synchron.
- **GA-Tools:** Leistungsstarke Web-Oberfläche, um GA-Eigenschaften, Flags, DPTs und Aktor-Status-Beziehungen zu prüfen und stapelweise zu bearbeiten sowie die Buskommunikation über die **Direktsteuerung** zu testen.
- **Direct-Link-Engine (KNX ↔ fremde ioBroker-Datenpunkte):** Verknüpfen Sie beliebige Nicht-KNX-Datenpunkte aus ioBroker (Zigbee, Homematic, Shelly, Hue, WLED, Wettersensoren, Zeit/Datum usw.) direkt mit einer KNX-GA, **auch wenn bereits eine Status-GA-Beziehung konfiguriert ist**. Dazu gehören Richtungssteuerung, **DPT1-Umschaltung (Ein/Aus)**, Wertinvertierung, Min/Max-Skalierung, Typkonvertierungen (RGB, Datum/Uhrzeit, 14-Byte-Strings), `GroupValueRead`-Antworten sowie Echo- und Schleifenschutz.
- **100 % lokal:** Während des Betriebs ist keine Cloud- oder Internetverbindung erforderlich.

## Schnellstart & Installation

1. Öffnen Sie die ioBroker-Admin-Oberfläche und wechseln Sie zum Reiter **Adapter**.
2. Suchen Sie nach **KNX** (`iobroker.knx`) und klicken Sie auf **Installieren (+)**.
3. Sobald die Instanz (`knx.0`) erstellt ist, öffnet sich die Konfigurationsseite des Adapters automatisch.

---

## Anleitung - Schritt für Schritt

### 1. Installation & Aktivierung der Lizenz

> Wenn Ihr ETS-Projekt **500 oder weniger Gruppenadressen** verwendet, können Sie diesen Schritt überspringen und direkt zu [Schritt 2](#2-configure-gateway--knx-ip-secure) gehen.

Beim ersten Start zeigt der Adapter Ihren aktuellen Lizenzstatus und Ihre Host-ID an:

- **(1)** Ihre **System-/Host-ID** (erforderlich beim Erstellen einer Lizenz auf `iobroker.net`).
- **(2)** Klicken Sie hier, um den Lizenzdialog zu öffnen.

![Lizenz beim ersten Start](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-first-start-mod.jpg)

Sie haben zwei Möglichkeiten, Ihre Lizenz hinzuzufügen:

- **(1)** Rufen Sie Ihre Lizenz direkt online über Ihr `iobroker.net`-Konto ab, **oder**
- **(2)** Fügen Sie einen Lizenzschlüssel ein, den Sie manuell auf [https://iobroker.net](https://iobroker.net/) erstellt haben.

![Lizenzoptionen](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-1-Install-License-mod.jpg)

Bei der Online-Abfrage **(1)** geben Sie Ihre `iobroker.net`-Zugangsdaten ein:

![Online-Lizenz-Anmeldung](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-2-Install-License-online-mod.jpg)

Wählen Sie die Lizenz aus, die Ihrer Host-ID zugewiesen ist:

![Online-Lizenz auswählen](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-3-Install-License-online-mod.jpg)

Bestätigen und speichern Sie den Dialog. Der Adapter schaltet nun die lizenzierte Anzahl an Datenpunkten frei:

![Angewandte Lizenz speichern](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-2-4-Install-License-online-mod.jpg)

---

### 2. Gateway & KNX IP Secure konfigurieren

Öffnen Sie den Tab **CONFIGURATION** Ihrer `knx.0`-Instanz, um die KNX-Gateway-Verbindung, optionale KNX-IP-Secure-Einstellungen und den ETS-Projekt-Upload zu konfigurieren:

![KNX-Adapter-Konfiguration & KNX IP Secure](../../../en/adapterref/iobroker.knx/docs/pictures/knx-config-secure-import.jpg)

#### Standard-Gateway-Einstellungen

| #        | Feld                          | Beschreibung                                                                                                                                                                                                   |
| -------- | ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **(1)**  | **KNX-Gateway-IP**            | IPv4-Adresse Ihrer KNX/IP-Schnittstelle oder Ihres Routers (z. B. `192.168.1.20`).                                                                                                                             |
| **(2)**  | **KNX-Gateway-Port**          | Port des KNX/IP-Gateways (Standard: `3671`).                                                                                                                                                                   |
| **(3)**  | **Physikalische KNX-Adresse** | Individuelle KNX-Adresse, die von dieser ioBroker-Instanz verwendet wird (z. B. `1.1.250`). **Wichtig:** Diese darf **nicht** die physikalische Adresse des Gateways selbst sein und **nicht** auf `.0` enden! |
| **(4)**  | **KNX-Pakete pro Sekunde**    | Ratenbegrenzung für ausgehende KNX-Telegramme (Standard: `20`-`25`, maximal empfohlen `40`). Senken Sie diesen Wert, wenn Ihr Gateway bei hoher Busbelastung die Verbindung verliert.                          |
| **(5)**  | **Lokale ioBroker-IP**        | Lokale Netzwerkschnittstellen-IP, an die gebunden wird (`0.0.0.0` bindet an alle Schnittstellen; wählen Sie auf Hosts mit mehreren Netzwerkschnittstellen oder bei Docker-Setups eine bestimmte LAN-IP aus).   |
| **(6)**  | **loglevel**                  | Ausführlichkeit des Adapter-Logs (`Info` für den Normalbetrieb; für die Fehlersuche auf `Debug` / `Silly` umschalten).                                                                                         |
| **(11)** | **KNX-Adapter-Lizenzierung**  | Zeigt Ihre Host-ID, die Gültigkeit der Lizenz sowie die Anzahl aktiver Datenpunkte im Vergleich zum Limit an.                                                                                                  |
| **(12)** | **GA-TOOLS**                  | Wechselt zur Verwaltungsansicht von [GA-Tools](#5-ga-tools-properties-multiselect-status-actuator--direct-control).                                                                                            |

#### KNX IP Secure (TCP-Tunneling)

Wenn Ihre KNX/IP-Schnittstelle **KNX IP Secure** verwendet, aktivieren und konfigurieren Sie es direkt in der Karte **KNX IP Secure**:

- **(7) KNX IP Secure (TCP-Tunneling) aktivieren:** Aktiviert das verschlüsselte KNX-IP-Secure-Tunneling über TCP (Port `3671`).
- **(8) `.KNXKEYS`-DATEI IMPORTIEREN:** Klicken Sie, um den aus ETS exportierten `.knxkeys`-Schlüsselbund hochzuladen (ETS → Projekt → Sicherheitsschlüsselbund exportieren). Geben Sie bei Aufforderung das Passwort des Schlüsselbunds ein.
  - Der Adapter liest automatisch die **Schnittstelle**, verfügbare **Tunneling-Benutzer**, **Benutzer-ID**, **Benutzerpasswort** und die **individuelle Tunneling-Adresse** aus (und wählt automatisch einen gültigen Tunneling-Slot aus).
  - **Wichtig:** Wählen Sie immer einen **Tunneling-Benutzer** (`User ID >= 2`) und **nicht** den Inbetriebnahme-Benutzer (`User ID = 1`), sofern Ihr Gateway dies nicht ausdrücklich verlangt.
  - Alle sensiblen Zugangsdaten (Passwörter / Schlüssel) werden in ioBroker **mit AES-192-CBC verschlüsselt** gespeichert.

> Klicken Sie unten auf der Konfigurationsseite auf **Speichern**, um Ihre Gateway-Einstellungen zu übernehmen.

---

### 3. ETS-Projekt importieren (`.knxproj`) & Überprüfungsdialog

In der Karte **KNX-Projektdatei hochladen** (siehe Screenshot oben):

- **(9) Nur neue Datenpunkte importieren:**
  - **Aktiviert (Standard):** Bestehende ioBroker-KNX-Objekte, benutzerdefinierte Flags, Statusbeziehungen und Direktverknüpfungen bleiben erhalten; es werden nur neu erkannte Gruppenadressen hinzugefügt.
  - **Deaktiviert:** Erstellt auch bestehende Gruppenadressen-Objekte aus der `.knxproj`-Datei neu.
- **(10) Drag & Drop / Dateiauswahl:** Legen Sie Ihren `.knxproj`-Export aus **ETS 4, ETS 5 oder ETS 6 (bis ETS 6.4+)** hier ab oder klicken Sie, um ihn auszuwählen.
  - **Passwortgeschützte `.knxproj`-Dateien** werden vollständig unterstützt - eine Passwortabfrage erscheint automatisch (funktioniert sowohl über HTTPS als auch über HTTP).

#### ETS-Importprüfung & Korrekturdialog

Bevor Objekte in ioBroker geschrieben werden, validiert der Adapter jede eingelesene Gruppenadresse (Vorhandensein des DPT und Bitgrößen-Kompatibilität mit der Größe des ETS-Kommunikationsobjekts, Lese-/Schreib-Flags und doppelte Objekt-IDs). Sobald Probleme erkannt werden, öffnet sich automatisch der Dialog **ETS-Importprüfung & Korrektur**:

![ETS-Importprüfung und Korrekturdialog](../../../en/adapterref/iobroker.knx/docs/pictures/knx-import-review-dialog.jpg)

- **Übersichts-Chips (oben):** Ermöglichen es, die Gesamtzahl der Objekte, fehlende/ungültige DPTs, fehlende Flags oder doppelte IDs schnell zu filtern oder zu erkennen.
- **Intelligente, nach Bitgröße gefilterte DPT-Auswahlliste:** Hat eine GA einen fehlenden oder inkompatiblen DPT, beschränkt die Auswahlliste die Optionen automatisch auf DPTs, die der **exakten Bitlänge** des ETS-Kommunikationsobjekts entsprechen (z. B. _nur 1-Bit-DPTs_: `DPT1.001 — Switch`, `DPT1.002 — Boolean`, `DPT1.008 — Up/Down`).
- **Massen-Schnellkorrektur-Schaltflächen:**
  - **Doppelte IDs eindeutig machen** - löst kollidierende Objekt-IDs automatisch auf.
  - **Fehlende Lese-/Schreib-Flags aktivieren** - setzt sinnvolle Standardwerte für Objekte ohne Flags.
  - **Ungelöste abwählen** - überspringt Zeilen mit noch ungelösten Fehlern, damit Sie alle gültigen Objekte sauber importieren können.
- **Änderungen übernehmen & importieren:** Schreibt die ausgewählten Objekte in ioBroker und **lädt den laufenden Adapter automatisch neu - kein manueller Neustart erforderlich!**
- **Nicht blockierende Startsynchronisierung:** Nach der Verbindung (oder dem Neuladen) liest der Adapter im Hintergrund Anfangswerte für GAs mit Lese- und Schreibfähigkeit, ohne den normalen KNX-Betrieb zu blockieren.

---

### 4. Objekte, Flags & Datenpunkttypen (DPT)

#### Objektbaum

Unter `knx.0` bildet der Adapter Ihre ETS-Gruppenadressen-Hierarchie ab (Hauptgruppe → Mittelgruppe → Gruppenadresse). Geräte werden außerdem entsprechend Ihrer ETS-Gebäudestruktur Räumen zugeordnet.

#### Zuordnung von ETS-Flags zu ioBroker-Flags

Beim Import analysiert der Adapter alle mit jeder Gruppenadresse verbundenen Kommunikationsobjekt-Referenzen (COR) und übersetzt die KNX-Flags in ioBroker-`common.read`- / `common.write`-Flags:

| KNX Read (`R`) | KNX Write (`W`) | KNX Transmit (`T`) | ioBroker `read` | ioBroker `write` | Verhalten                                                                                    |
| :------------: | :-------------: | :----------------: | :-------------: | :--------------: | -------------------------------------------------------------------------------------------- |
|        –       |        –        |          –         |        –        |         –        | Der Wert wird passiv bei `GroupValue_Read` / Busverkehr aktualisiert                         |
|       `x`      |        –        |          –         |       `x`       |        `x`       | Das Schreiben eines beliebigen Werts in diesen Datenpunkt löst ein KNX `GroupValue_Read` aus |
|        –       |       `x`       |          –         |        –        |        `x`       | Das Schreiben in diesen Datenpunkt sendet ein KNX `GroupValue_Write` an den Bus              |
|        –       |        –        |         `x`        |       `x`       |         –        | Der Datenpunkt wird aktualisiert, wenn der Bus `GroupValue_Response` / `Write` sendet        |
|       `x`      |        –        |         `x`        |       `x`       |        `x`       | Empfängt Bus-Aktualisierungen **und** ermöglicht das Auslösen eines `GroupValue_Read`        |

#### Automatische Erkennung von Status-Aktor-Zuordnungen

ETS-Exporte speichern nicht explizit, welche Status-GA zu welcher Aktor-GA gehört. Beim Import gleicht der Adapter heuristisch Paare ab, deren Namen `"status"` / `"state"` (oder ähnlich) enthalten, mit >90 % Namensähnlichkeit und kompatiblen DPTs.
_Tipp: Verwenden Sie in ETS eine einheitliche Benennung, z. B. `GF Living Ceiling Light Switch` und `GF Living Ceiling Light Switch Status`._

#### Datapoint-Typen (DPT)

Alle standardmäßigen KNX-Association-DPTs werden unterstützt (`DPT1` bis `DPT232` und darüber hinaus), einschließlich:

- **Einzelwerte & Zeichenketten:** z. B. `DPT1.001` (boolescher Schalter), `DPT5.001` (0–100 %), `DPT9.001` (°C-Gleitkomma), `DPT16.001` (14-Byte-Text), `DPT10`/`DPT11`/`DPT19` (Zeit/Datum/Datum-Zeit).
- **Zusammengesetzte DPTs mit mehreren Feldern:** z. B. `DPT3.007` (Dimmsteuerung: 1-Bit-Richtung + 3-Bit-Schrittanzahl, dargestellt als `"0,5"`), `DPT232.600` (RGB-Farbe als `#RRGGBB` oder `[r, g, b]`).

---

### 5. GA-Tools: Eigenschaften, Mehrfachauswahl, Status-Aktor- & Direct Control

Wechseln Sie zum Tab **GA-TOOLS** **(12)**, um Gruppenadressen zu prüfen, zu bearbeiten, zu verknüpfen und zu testen, ohne Ihr ETS-Projekt erneut zu importieren.

#### Einzelne GA-Eigenschaften prüfen und bearbeiten

![GA-Tools-Eigenschaften](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-6-GATools-mod.jpg)

1. **GA-Baum & Auswahl:** Durchsuchen oder filtern Sie Ihre Gruppenadressen.
2. **Ausgewählter GA-Name:** Zeigt die vollständige ioBroker-Objekt-ID und die GA-Nummer an.
3. **ioBroker-Flags:** Schalten Sie die Flags `read` / `write` / `autoread` direkt um.
4. **DPT-Auswahl:** Ändern oder weisen Sie den KNX-Datapoint-Typ zu (z. B. wenn einer GA in ETS kein DPT zugewiesen war).
5. **Erkannte Aktor-GA** / **6. Erkannte Status-GA:** Zeigt erkannte oder manuell verknüpfte Aktor- bzw. Status-Gegenstücke an.

#### Stapelbearbeitung mit Mehrfachauswahl

Wählen Sie mehrere Gruppenadressen (ohne bestehende Beziehungen) aus, um gemeinsame Eigenschaften (wie Flags oder DPT) in einem Schritt zu ändern:

![GA-Tools-Mehrfachauswahl](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-4-GATools-mod.jpg)

1. Mehrere ausgewählte GAs.
2. Eigenschaften, die für die Stapelbearbeitung verfügbar sind.
3. Während der Mehrfachauswahl gesperrte Eigenschaften (z. B. einzelne Beziehungen).

#### Status-Aktor-Beziehungen verwalten

Anzeigen oder entfernen Sie eine bestehende Status-Aktor-Verknüpfung:

![GA-Tools: Beziehung anzeigen/entfernen](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-2-GATools-mod.jpg)

1. Zeigt die aktuell gepaarte Aktor-GA und Status-GA an.
2. Klicken Sie darauf, um die Beziehung zu löschen, wenn sie falsch zugeordnet wurde.

Um manuell eine neue Status-Aktor-Beziehung zu erstellen, wählen Sie die GA **(1)**, klicken Sie auf die Verknüpfungsschaltfläche **(2)** und wählen Sie im Baumdialog die passende Gegenstück-GA **(3)** aus:

![GA-Tools: Beziehung erstellen](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-5-GATools-mod.jpg)

#### Direct Control (Live-Test am Bus)

Jede ausgewählte Gruppenadresse in GA-Tools bietet außerdem ein Akkordeon **Direct Control**:

- **Vom Bus lesen (`GroupValue_Read`):** Sendet eine sofortige Leseanforderung an den KNX-Bus und zeigt die live empfangene Antwort samt Zeitstempel an.
- **Auf den Bus schreiben (`GroupValue_Write`):** Sendet einen Testwert direkt an den KNX-Bus (z. B. einen `DPT1.001`-Schalter umschalten oder einen `DPT5.001`-Dimmwert schreiben), ohne die Admin-Oberfläche zu verlassen - ideal für Inbetriebnahme und Überprüfung der DPTs.

---

### 6. Direct Link: KNX mit fremden ioBroker-Datenpunkten verbinden

**Direct Link** verbindet eine beliebige KNX-Gruppenadresse mit einem beliebigen Nicht-KNX-ioBroker-Datenpunkt (z. B. Zigbee-Taster, Homematic-Schalter, Shelly-Relais, Philips Hue / WLED-Leuchten, Sonos-Player, Wetterstationen oder Zeit-/Datumsadapter), **ohne JavaScript oder Blockly-Regeln zu schreiben**.

![Architektur und Datenfluss von Direct Link](../../../en/adapterref/iobroker.knx/docs/pictures/knx-directlink-flow.jpg)

Wichtige Funktionen der Direct-Link-Engine:

- **Volle Koexistenz mit Status-GA-/Aktor-GA-Beziehungen:** Sie können einen Direct Link an eine KNX-Aktor-GA anbinden, **auch wenn diese bereits mit einer Status-GA gepaart ist**!
- **Automatische `GroupValue_Read`-Antworten:** Sendet ein KNX-Gerät ein `GroupValue_Read` auf einer verknüpften GA (Richtung `both` oder `toKnx`), antwortet der Adapter automatisch mit dem aktuellen Wert des fremden ioBroker-Datenpunkts.
- **Echo- & Schleifenschutz:** Verhindert Rückkopplungsschleifen zwischen KNX und fremden Adaptern (einschließlich Alias-Objekten und Toleranz bei der DPT9-Gleitkomma-Rundung).

#### Direct Link in GA-Tools konfigurieren

![GA-Tools-Direct-Link-Konfiguration](../../../en/adapterref/iobroker.knx/docs/pictures/knx-gatools-directlink.jpg)

1. **(1) Wählen Sie die KNX-Gruppenadresse** im linken Baum aus (verknüpfte GAs sind mit einem Link-Symbol markiert).
2. **(2) Status-Aktor-Beziehung (optional):** Eine verknüpfte Status-GA (z. B. `1/1/11`) kann direkt neben Direct Link aktiv bleiben und wird automatisch als aktueller Zustandsbezug verwendet, wenn der Modus **Toggle** aktiviert ist!
3. **(3) Ziel-ioBroker-Datenpunkt:** Klicken Sie auf das Lupensymbol, um einen beliebigen fremden ioBroker-Datenpunkt aus dem Objektbrowser auszuwählen:

![Direct-Link-Objektbrowser](../../../en/adapterref/iobroker.knx/docs/pictures/knxV2-3-8-GATools-DirectLink-mod.jpg)

Wählen Sie den gewünschten Nicht-KNX-Datenpunkt **(1)** aus und bestätigen Sie mit **OK (2)**.

4. **(4) Richtung:** Wählen Sie, in welche Richtung Werte fließen:
   - **Bidirektional (`both`):** Änderungen in KNX aktualisieren den fremden Datenpunkt, und Änderungen am fremden Datenpunkt werden an KNX gesendet.
   - **Nur ioBroker -> KNX (`toKnx`):** Leitet nur Aktualisierungen fremder ioBroker-Datenpunkte an den KNX-Bus weiter (ideal für Taster, Sensoren, Wetterdaten oder Zeitsynchronisation).
   - **Nur KNX -> ioBroker (`fromKnx`):** Leitet nur KNX-Telegramme an den fremden ioBroker-Datenpunkt weiter (ideal für KNX-Wandschalter, die Hue/Shelly/Sonos steuern).
5. **(5) Optionen für Direktverknüpfungen:** Passen Sie das Verhalten mit den Schaltern an und klicken Sie auf **SAVE** (oder **DELETE**, um die Verknüpfung zu entfernen).

#### Vollständige Referenz der Optionen für Direktverknüpfungen

| Option                                                      | Verfügbar für                                       | Standard        | Beschreibung                                                                                                                                                                                                                                        |
| ----------------------------------------------------------- | --------------------------------------------------- | --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Richtung**                                                | Alle DPTs                                           | `Bidirectional` | `both` (KNX ↔ ioBroker), `toKnx` (ioBroker → KNX) oder `fromKnx` (KNX → ioBroker).                                                                                                                                                                  |
| **Initiale Synchronisierung beim Start/bei der Verbindung** | Alle DPTs                                           | `Off`           | Synchronisiert den Anfangswert automatisch, sobald der Adapter startet und sich mit dem KNX-Gateway verbindet.                                                                                                                                      |
| **Wiederholt identische Werte senden**                      | Alle DPTs                                           | `Off`           | Leitet Ereignisse auch dann weiter, wenn der neue Wert dem vorherigen Wert entspricht (unverzichtbar für zustandslose Taster wie Zigbee `single_click`, die immer `true` senden).                                                                   |
| **Nur bestätigte Werte (`ack=true`)**                       | Alle DPTs                                           | `Off`           | Verarbeitet nur bestätigte Zustandsaktualisierungen (`ack=true`) vom fremden Adapter und ignoriert unbestätigte Befehlszustände (`ack=false`).                                                                                                      |
| **Umschalten (ein/aus)**                                    | `DPT1.*` (1 Bit), wenn die Richtung `toKnx` enthält | `Off`           | Liest bei jedem eingehenden fremden Auslöser den aktuellen Zustand der **verknüpften Status-GA** (oder der GA selbst, falls keine Status-GA verknüpft ist) und sendet den **invertierten** booleschen Wert (`true → false`, `false → true`) an KNX. |
| **Wert invertieren**                                        | `DPT1.*` / numerische DPTs                          | `Off`           | Invertiert boolesche Werte (`true ↔ false`) oder spiegelt numerische Bereiche (`min ↔ max`).                                                                                                                                                        |
| **Min-/Max-Bereich skalieren**                              | Numerische DPTs (z. B. `DPT5`, `DPT7`, `DPT9`)      | `Off`           | Skaliert Werte linear zwischen dem `common.min`/`common.max` des fremden Datenpunkts (z. B. `0..255`) und dem Wertebereich des KNX-DPT (z. B. `0..100%`).                                                                                           |

#### Unterstützte Typen fremder Datenpunkte & automatische Konvertierungen

| Fremder ioBroker `common.type` | Automatische Konvertierung mit KNX-DPT                                                                                                                                                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `boolean`                      | Wird direkt auf `DPT1.*` abgebildet (sowie `0`/`1` für numerische DPTs); unterstützt **Invertieren** und **Umschalten**.                                                                                                                                 |
| `number`                       | Wird auf `DPT5`, `DPT6`, `DPT7`, `DPT8`, `DPT9`, `DPT12`, `DPT13`, `DPT14`, `DPT17`, `DPT18`, `DPT20` abgebildet; optional **lineare Min-/Max-Skalierung** & **Invertieren**; `> 0` / `0` für `DPT1.*`.                                                  |
| `string`                       | Wird auf `DPT16.*` (14-Byte-ASCII-/ISO-8859-1-Text), `DPT232.600` (RGB-Hex-Zeichenketten `#RRGGBB`), `DPT10`/`DPT11`/`DPT19` (ISO-Datums-/Zeitzeichenketten) abgebildet oder analysiert numerische/boolesche Zeichenketten (`"true"`, `"on"`, `"42.5"`). |
| `array` / `object` / `mixed`   | Unterstützt RGB-Arrays `[r, g, b]` / `{r, g, b}` für `DPT232.600`, `Date` / Zeitstempel für `DPT10`/`DPT11`/`DPT19` sowie generische Werte für `mixed`-Datenpunkte.                                                                                      |
| `file`                         | Nicht unterstützt (wird automatisch herausgefiltert).                                                                                                                                                                                                    |

#### Praktische Rezepte für Direktverknüpfungen

- **Zigbee- / Homematic-Funktaster → KNX-Licht umschalten (mit Status-GA):**
  1. Stellen Sie sicher, dass Ihre KNX-Aktor-GA (z. B. `1/1/10`, `DPT1.001`) ihre Status-GA (`1/1/11`) in der **Zustands-Aktor-Beziehung** verknüpft hat.
  2. Wählen Sie unter **Direktverknüpfung** den Tasterereignis-Datenpunkt aus (z. B. `zigbee.0.xxxx.single_click`).
  3. Setzen Sie **Richtung** = `Only ioBroker -> KNX`.
  4. Aktivieren Sie **Wiederholt identische Werte senden** (damit aufeinanderfolgende `true`-Klicks immer auslösen).
  5. Aktivieren Sie **Nur bestätigte Werte (`ack=true`)** und **Umschalten (ein/aus)**.
  6. Ergebnis: Bei jedem Tastendruck wird der tatsächliche KNX-Lichtstatus (`1/1/11`) gelesen und das Licht zuverlässig EIN oder AUS geschaltet!
- **Philips-Hue- / WLED-Dimmer (`0..255`) ↔ KNX-Dimmer (`DPT5.001`, `0..100%`):**
  1. Wählen Sie die KNX-`DPT5.001`-GA aus und verknüpfen Sie den Helligkeitsdatenpunkt von Hue/WLED.
  2. Setzen Sie **Richtung** = `Bidirectional` und aktivieren Sie **Min-/Max-Bereich skalieren**.
  3. Ergebnis: `0..255` und `0..100%` werden in beiden Richtungen nahtlos umgerechnet, ohne Echo-Schleifen.
- **Wetterstation-Temperatur → KNX-Display (`DPT9.001`):**
  1. Wählen Sie die KNX-GA für die Außentemperatur (`DPT9.001`) aus und verknüpfen Sie den Datenpunkt des Wettersensors.
  2. Setzen Sie **Richtung** = `Only ioBroker -> KNX` und aktivieren Sie **Initiale Synchronisierung beim Start/bei der Verbindung**.
  3. Ergebnis: KNX-Raumcontroller erhalten Temperaturaktualisierungen automatisch und können die Temperatur außerdem jederzeit über `GroupValue_Read` abfragen.

---

### 7. Best Practices & Fehlerbehebung

- **Zuerst ein sauberes ETS-Projekt anlegen:** Weisen Sie jedem Kommunikationsobjekt gültige DPTs zu und vermeiden Sie Sonderzeichen `",./;&%$§[]"` in GA-Namen.
- **Einheitliche GA-Benennung:** Benennen Sie Aktor- und Status-GAs einheitlich (z. B. `GF Living Light Switch` und `GF Living Light Switch Status`), damit die automatische Zuordnung direkt funktioniert.
- **Regel für die physikalische Adresse:** Die konfigurierte **physikalische KNX-Adresse** darf **nicht** mit der physikalischen Adresse des KNX/IP-Gateways übereinstimmen und darf **nicht** auf `.0` enden (wichtig bei Verwendung von Linienkopplern).
- **Probleme mit KNX IP Secure:** Prüfen Sie, ob Sie einen **Tunneling-Benutzer (`User ID >= 2`)** ausgewählt haben und nicht den Inbetriebnahme-Benutzer (`User ID = 1`), ob Ihr Gateway KNX IP Secure TCP Tunneling auf Port `3671` unterstützt und ob die `.knxkeys`-Datei mit der aktuell programmierten ETS-Sicherheitskonfiguration übereinstimmt.
- **Buslast / Verbindungsabbrüche:** Halten Sie **KNX-Pakete pro Sekunde** bei oder unter `40` (typisch `15`-`25` bei älteren Gateways). Trennt das Gateway beim Start Verbindungen, reduzieren Sie die Paketrate.
- **Erreichbarkeit des Gateways:** Ist das KNX/IP-Gateway nicht erreichbar, versucht der Adapter automatisch erneut, eine Verbindung herzustellen. Setzen Sie **loglevel** im Reiter „Konfiguration“ auf `Debug`, um Verbindungs- oder Telegrammdetails im ioBroker-Log einzusehen.

## Geplante Funktionen

- ESF-Import
- GA-Mon Busüberwachungstool

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Vielen Dank für die Unterstützung und Hilfe.

- blauer Fuchs
- foxriver76

## Changelog

### 2.0.50 (2026-11-29)

* **KNX IP Secure (TCP Tunneling):** added full KNX IP Secure support including `.knxkeys` ETS keyring import, tunneling user selection, and AES-192-CBC encrypted credential storage
* **ETS Import Review & Correction Dialog:** added interactive pre-import validation with bit-size-filtered DPT suggestions, bulk quick-fixes, hot-reload without adapter restart, and non-blocking background startup synchronization for RW states
* **Direct Link Overhaul:**
  * Direct Link can now coexist with Status-GA / Actuator-GA relations
  * added direction control (`both`, `toKnx`, `fromKnx`), initial sync, repeated-value forwarding, `ack=true` filter, value inversion, min/max linear scaling, multi-type conversions (RGB, Date/Time, 14-byte strings), and echo/loop protection
  * added **Toggle (switch on/off)** option for `DPT1.*` group addresses (reads linked Status-GA or own state and sends inverted value on trigger)
* **GA-Tools Direct Control:** added live Read/Write testing directly inside GA-Tools
* migrated backend and admin UI codebase to TypeScript
* fixed KNX telegram Repeat flag (`R`) and Priority bits in `easy-knx` (prevents repeated-flag telegrams and
  system-priority bus congestion since v2.0.31) (#357, #353)
* fixed KNXnet/IP disconnect request handling and disconnect channel ID logging (#375)
* fixed Direct Link state selection in GA-Tools (`SimpleTreeView` item selection & alias object hierarchy) and prevented
  endless state update loops with alias states (#374, #334)
* fixed password-protected ETS6 project import over plain HTTP (pure-JS PBKDF2-SHA256 fallback when
  `window.crypto.subtle` is unavailable) (#434)
* fixed crash on startup/read when a linked foreign state is missing or `null` and added GA/state name to warning logs
  (#382)
* fixed crash/dropped writes when `state.from` is `undefined` (#364)
* improved large ETS project import performance (`syncObjects` batch lookup), error reporting, and reliable adapter
  restart after import (#377)
* fixed crash of the ETS project import (DOMParser mimeType, @xmldom/xmldom 0.9) (#424, #412)
* fixed crash of the ETS project import for projects without group addresses and for some incomplete DPTs
* a failing ETS project import no longer terminates the adapter
* fixed: a second ETS project import without adapter restart contained the group addresses of the previous import
* fixed invalid common.min/max for boolean states (ETS 4 projects)
* added Node.js 26 to CI test workflow and verified Node.js 26 compatibility (#401)
* updated illustrated How-to-Use documentation (English `README.md` and German `docs/de/README.md`)
* maintenance and dependency updates

### 2.0.41 (2026-08-09)

* maintenance and dependency updates

### 2.0.40 (2026-04-05)

* fixed connection state response handling

### 2.0.39 (2026-04-05)

* added support for ETS 6.4.1
* bug fixing
* dependency updates

### 2.0.38 (2026-03-01)

* 0

### 2.0.37 (2026-02-20)

* dependency updates
* bug fix in adapter configuration

### 2.0.35 (2026-02-05)

* dependency updates
* bug fixing in GA-Tools
* feature enhancements in GA-Tools

### 2.0.33 (2025-06-22)

* unstable knx-connection problem solved

### 2.0.31 (2025-05-22)

* updated the adapter import schema for ETS 6.3.1
* nodejs >= 22 is required

### 2.0.30 (2024-12-22)

* fixed GUI errors, starting redesign GA-Tools

### 2.0.29 (2024-12-11)

* updated the adapter import schema for ETS 6.3.0
* nodejs >= 20 is required

### 2.0.28

* Update license related data and fix package version

### 2.0.27 (02.05.2024)

* updated the adapter import schema for ETS 6.2.2
* fixed UTF-8 error

### 2.0.26 (28.03.2024)

* updated the adapter import schema for ETS 6.2.1
* nodejs >= 18 is required

### 2.0.25 (03.03.2024)

* updated the adapter import schema for ETS 6.2.0
* small bug-fixes

### 2.0.24 (24.11.2023)

* updated the adapter import schema for ETS 6.1.1

### 2.0.23 (11.10.2023)

* corrected wrong GW Port after adapter upgrade
* allow self-defined values for min and max
* some small other fixes

### 2.0.22 (04.07.2023)

* added import specification, solved problems in GaTools

### 2.0.21 (17.06.2023)

* fixed license handling

### 2.0.20 (16.06.2023)

* fixed license handling with js-controller Version > 5

### 2.0.19 (29.05.2023)

* added ETS V6.1.0 import
* required node version >= 16.13.1

### 2.0.18 (08.04.2023)

* fixed send-delay
* small changes

### 2.0.17 (14.10.2022)

* added ETSv6.0.6 import
* major changes in Adapter Config UI
* fixed change of port settings for LAN-GW

### 2.0.16 (04.09.2022)

* added ETSv6.0.5 import

### 2.0.15 (02.06.2022)

* fixed import error with extrem large KNX catalogue files
* fixed unrecognized connection breaks

### 2.0.14 (08.04.2022)

* added ETSv6.0.4 (override 6.0.3)
* small bugfixes

### 2.0.13 (12.03.2022)

* added ETSv5.7.7 import
* fixed "unknown value" bug
* some other small fixes

### 2.0.12 (25.02.2022)

* fixed handling of undefined DP
* updated the data point types
* fix warning with incompatible DPT in future
* the biggest issue of all: I get shocked because of the war in Ukraine. My thoughts are with the people of Ukraine, I
  am infinitely sorry for what is happening to them and their country. It is an inhuman shame.
* can't fix it, but I appeal to everyone: Be neighbors and not enemies. Respect the other and do not fight yourselves.

### 2.0.11

* fixed password handling for projects from upgraded ETS

### 2.0.10

* import of ETS6.0.2 projects **ETS6.0.1 not possible**
* bugfixes

### 2.0.9

* import password protected project files
* bug fixes

### 2.0.8

* fixed bug with unackn write
* fixed bug in linkedState

### 2.0.7

* fixed bug with unable to write on KNX

### 2.0.6

* fixed problem on ETSv6 import
* many small bugfixes
* implemented GA-Tools directLink feature

### 2.0.5

* fixed problem on ETSv4 import
* corrected some messages
* corrected DPT14.x min and max range

### 2.0.4

* fixed DPT9.xxx calculation
* implemented date-and-time DPT19.00x
* fixed confusing "no license error"
* small bugfixes

### 2.0.3 (2021-12-04)

* fixed counting 1st Datapoint
* automaticly remove old V1 license", preventing confusion after upgrade from V1 to V2

### 2.0.1

* fixed problem with license acceptance

### 2.0.0 (2021-11-15) **Major release**

* Breaking change! => new license is neccessary V1 Licenses will not work => V1 business Licenses can changed to V2
* complete refactoring of knx-admin
* added Tool for handling GA in knx-admin
* fixed many bugs (in knx-stack, on importing ETS Projects, reconnect and timeouts)
* added new datapoint types
* added import till ETS V6
* changed license management

### 1.0.46 (2021-03-23)

* New admin GUI

### 1.0.45 (2021_03_22)

* import of ETS v5.7.5 projects

### 1.0.44 (2021_01_22)

* fixed act and state handling
* added some new datapoint types
* fix facility and room recognition and device allocation

### 1.0.42 (2020_09_03)

* Fixed problem with missing index_m.html

### 1.0.41

* fixed bug on GroupValue_Response event
* corrected connection to Gira GW

### 1.0.40

* fixed some import errors for ETS 5.7.x
* fixed bug on GroupValue_Response event

### 1.0.39

* fixed import error

### 1.0.38

* fixed some bugs on import
* show warning if import-file is password protected

### 1.0.37 (2010-01-31)

* update for ETS 5.7.3 import

### 1.0.36 (2019-10-16)

* some bugs fixed

### 1.0.35 (2019-09-15)

* fixed permanent reconnects, if no traffic on knx-bus

### 1.0.34 (2019-09-15)

* changes on importer for detecting project-id

### 1.0.33 (2019-09-12)

* fixed bug while writing to bus
* added units to states
* fixed "read/write of undefined" error

### 1.0.32 (2019-09-03)

* updated importer for ETS V5.7.2, some changes in KNX-stack state-machine

### 1.0.31

* some fixes on ETS5.7.2 importer
* small changes in knx-stack statemachine
* added (again) phys address to admin config dialog
* fixed bug in deviceTree generation

### 1.0.30

* new Importer for ETS5.7.2 knxproj files
* extended accepted Data point types
* new adapter configuration menu
* implemented a switch for the user to decide to use "true" and "false" or "0" or "1" for binary values
* fixed bug in GroupValue_Read
* implemented a selector for local network interface for KNX to Gateway communication
* extended State Object for later features
* fixed some small other bugs

### 1.0.20

* fixed bug in handling KNX-data packages, which occurs periodical reconnects
* fixed bug in KNX-project file upload procedure

### 1.0.19

* reverted to true/false handling for DPT1.x

### 1.0.18

* fixed upload issue with ETS5.6.x project files
* switched values for "boolean" from 1 and 0 to true false
* fixed recognition of role set for DPT1.x to switch
* fixed DPT16.xxx writing to KNX-Bus with values < 14Byte

### 1.0.17 (2018-08-16)

* Better state processing
* Add configurable package rate
* corrected Bug in "import only new objects"

### 1.0.15 (2018-07-18)

* change ChID on reconnect
* on Startup read wait for response of State channel or timeout

### 1.0.13 (2018-07-04)

* elimination of special signs while importing
* small bug-fixes

### 1.0.12 (2018-06-19)

* reduced and sorted log output
* small bug-fixes
* NEW Feature: request State/Val of stateObject from KNX-Bus

### 1.0.11 (2018-05-27)

* fixed DPT1 correcting value problem
* fixed reconnect problem
* other small optimizations and fixes

### 1.0.10 (2018-05-04)

* closing local port in case of undefined connection state
* added advanced debug-level via adapter-config
* many fixes

### 1.0.9 (2018-04-29)

* changed to state-wise processing
* fixed "disconnect-request"
* changed connection handling with knxd
* many small fixes

### 1.0.8 (2018-04-04)

* modified package queue
* fixed ACK if sending to KNX-Bus
* many small fixes

### 1.0.7 (2018-03-16)

* fixed Adapter-lock while uploading projects

### 1.0.6 (2018-03-11)

* fixed connection problem
* corrected package counter

### 1.0.5 (2018-03-01)

* fixed empty objects, related to DPT1 (error message \[object Object\] unknown Input value)
* fixed path variable
* fixed bug with GA's containing a "/" in the name (on proj-import)
* start implementing crosswise property update on corresponding DPT (on proj-import)

### 1.0.4 (2018-02-27)

* schema update for room enumeration coming up with ETS 5.6

### 1.0.2 (2018-02-27)

* kleine Fehler beseitigt

### 1.0.1 (2018-02-26)

* fixed certificate error

### 1.0.0 (2018-02-25)

* substitution of used KNX-stack with own from scratch build stack
* implemented full scale of DPT according to "System Specifications, Interworking, Datapointtypes" from KNX Association
* hardening connection handling for tunneling connections
* upgrade Adapter-configuration Interface to be ready with Admin3
* removed "Delay Slider" because of the new knx-stack
* many other small changes
* fixed post-comma values to scale-value of DPT
* implemented "add" mode for knx project upload (existing Objects stay as they are, only new Objects where added)

### 0.8.6 (2017-06-17)

* some small bug-fixes
* insert slider to set a sendDelay for slow KNX/LAN Gateways to prevent connection loss

### 0.8.5 (2017-06-05)

* project loader rebuild, dpt13-fix

### 0.8.3 (2017-04-24)

* added act channel update of corresponding state
* fix bug in state-vis update
* optimized knxproj upload

### 0.8.2 (2017-02-26)

* implemented device-config parsing from knxproj
* better choice of state/val of DP objects

### 0.8.1 (2017-02-06)

* fixed DPT1 switch problem

### 0.8.0 (2017-02-xx) comming soon

### 0.7.3 (2016-12-22)

* (chefkoch009) more DPT's are supported
* faster Startup
* implemented generation of room list with device dependencies

### 0.7.2 (2016-11-20)

* (chefkoch009) added necessary dependencies

### 0.7.1 (2016-11-19)

* (chefkoch009) Support standard KNX/LAN Gateways.

### 0.7.0 (2016-10-13)

* (chefkoch009) Support of project export

### 0.6.0 (2016-07-20)

* (chefkoch009) redesign

### 0.5.0

* (vegetto) include vis widget

#### 0.4.0

* (bluefox) fix errors with grunt

#### 0.2.0

* (bluefox) initial release

## License

The CC-NC-BY License (CC-NC-BY)

Copyright (c) 2016-2026 K.Ringmann info@punktnetzwerk.net

THE WORK IS PROVIDED UNDER THE TERMS OF THIS CREATIVE
COMMONS PUBLIC LICENSE ("CCPL" OR "LICENSE"). THE WORK IS PROTECTED BY
COPYRIGHT AND/OR OTHER APPLICABLE LAW. ANY USE OF THE WORK OTHER THAN AS
AUTHORIZED UNDER THIS LICENSE OR COPYRIGHT LAW IS PROHIBITED.

BY EXERCISING ANY RIGHTS TO THE WORK PROVIDED HERE, YOU ACCEPT AND AGREE
TO BE BOUND BY THE TERMS OF THIS LICENSE. TO THE EXTENT THIS LICENSE MAY
BE CONSIDERED TO BE A CONTRACT, THE LICENSOR GRANTS YOU THE RIGHTS
CONTAINED HERE IN CONSIDERATION OF YOUR ACCEPTANCE OF SUCH TERMS AND
CONDITIONS.

Read full license text in [LICENSE](https://github.com/ioBroker/ioBroker.knx/blob/master/LICENSE)