---
chapters: {"pages":{"en/adapterref/iobroker.e3oncan/README.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.md"},"en/adapterref/iobroker.e3oncan/lib/data-points.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/lib/data-points.md"},"en/adapterref/iobroker.e3oncan/README.de.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.de.md"},"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md":{"title":{"en":"Raw-Gateway-API (open3e-esp32 ↔ ioBroker.e3oncan)"},"content":"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.e3oncan/README.de.md
title: ioBroker.e3oncan
hash: 7LD7++yKJ/nofrQ1bFZkhkqU9+7HGlsOWalJrTTsd/w=
---
![Logo](../../../en/adapterref/iobroker.e3oncan/admin/e3oncan_small.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.e3oncan.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.e3oncan.svg)
![Anzahl der Installationen](https://iobroker.live/badges/e3oncan-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/e3oncan-stable.svg)
![NPM](https://nodei.co/npm/iobroker.e3oncan.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/MyHomeMyData/ioBroker.e3oncan/workflows/Test%20and%20Release/badge.svg)

# ioBroker.e3oncan

## e3oncan Adapter für ioBroker

> **Hinweis:** Die Navigationslinks in diesem Dokument funktionieren am besten in der [GitHub-Ansicht](/#/docs/adapterref/iobroker.e3oncan/README.de.md) . Relative Links zu anderen Dokumenten (zB [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md) ) öffnen ebenfalls auf GitHub.

> Dieses Dokument ist die deutsche Version der Dokumentation. [Englische Version: README.md](/#/adapters/e3oncan)

## Inhaltsverzeichnis

- [Übersicht](#übersicht)
- [Was ist neu in v1.5.0](#was-ist-neu-in-v150)
- [Was ist neu in v1.4.0](#was-ist-neu-in-v140)
- [Was ist neu in v1.3.0](#was-ist-neu-in-v130)
- [Was ist neu in v1.2.0](#was-ist-neu-in-v120)
- [Schnellstart](#schnellstart)
- [Konfigurationsanleitung](#konfigurationsanleitung)
  - [Schritt 1 – CAN-Adapter](#schritt-1--can-adapter)
  - [Alternative: open3e-esp32-Gateway](#alternative-open3e-esp32-gateway)
  - [Schritt 2 – Gerätescan und Energiezähler-Erkennung](#schritt-2--gerätescan-und-energiezähler-erkennung)
  - [Schritt 3 – Datenpunktscan](#schritt-3--datenpunktscan)
  - [Schritt 4 – Zuweisungen und Zeitpläne](#schritt-4--zuweisungen-und-zeitpläne)
- [Bus-Guard](#bus-guard)
- [Bus-Topologie-Analyse und Anlagenprofil](#bus-topologie-analyse-und-anlagenprofil)
- [e3oncan Datenpunkte-Seite](#e3oncan-datenpunkte-seite)
- [Datenpunkte lesen](#datenpunkte-lesen)
- [Datenpunkte schreiben](#datenpunkte-schreiben)
- [Rohschnittstelle des Gateways](#rohschnittstelle-des-gateways)
- [Datenpunkte und Metadaten](#datenpunkte-und-metadaten)
- [Energiezähler](#energiezähler)
  - [E380 – Daten und Einheiten](#e380--daten-und-einheiten)
  - [E3100CB – Daten und Einheiten](#e3100cb--daten-und-einheiten)
- [FAQ und Einschränkungen](#faq-und-einschränkungen)
- [Spenden](#spenden)
- [Änderungsprotokoll](#changelog)

---

## Übersicht

Viessmann-Geräte der E3-Serie (One Base Ökosystem) tauschen über den CAN-Bus eine große Datenmenge aus. Dieser Adapter klinkt sich in diese Kommunikation ein und stellt die Daten in ioBroker zur Verfügung.

Zwei Betriebsmodi arbeiten unabhängig voneinander und können kombiniert werden:

| Modus         | Beschreibung                                                                                                                                                                                  |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sammeln**   | Hört passiv auf den CAN-Bus und erzeugt Daten in Echtzeit, während die Geräte sie austauschen. Es werden keine Anfragen gesendet. Ideal für sich schnell ändernde Werte wie Energiefluss.     |
| **US-SonCAN** | Liest und schreibt Datenpunkte aktiv über das UDS-Protokoll (Universal Diagnostic Services over CAN). Erforderlich für Sollwerte, Zeitprogramme und Daten, die nicht spontan gesendet werden. |

Welche Modi verfügbar sind, hängt von der Gerätekonfiguration ab. Weitere Details in der [Diskussion zur Gerätetopologie](https://github.com/MyHomeMyData/ioBroker.e3oncan/discussions/34) . Anwendungsbeispiele sind in der [Diskussion zu Anwendungsfällen](https://github.com/MyHomeMyData/ioBroker.e3oncan/discussions/35) zu finden.

> Wichtige Teile dieses Adapters basieren auf dem [open3e](https://github.com/open3e) -Projekt. Eine Python-basierte Collect-only-Implementierung mit MQTT ist unter [E3onCAN](https://github.com/MyHomeMyData/E3onCAN) verfügbar.

---

## Was ist neu in v1.5.0

- **Bus-Guard:** Der Adapter sendet keine Anfragen, solange ein anderes Gerät ein Steuergerät programmiert (Inbetriebnahme, Software-Update), z. B. am internen CAN-Bus der Vitocal 200-A ie. Die Funktion ist dieselbe wie in open3e und open3e-esp32. Sie ist standardmäßig eingeschaltet; der Zustand steht in `info.busguard`, die Einstellungen sind auf dem Tab **CAN Adapter**. Mit dem Gateway wird dessen eigener Bus-Guard angezeigt und genutzt. Siehe [Bus-Guard](#bus-guard).
- **Namen der Heizkreise** (DIDs 627–634) werden in jeder Länge bis 40 Byte dekodiert, auch nach einer Umbenennung in ViCare, und können geschrieben werden. Auf manchen Geräten (z. B. Vitodens) wurden diese Namen bisher als rohe Datenpunkte `06xx_DeviceSpecific` gespeichert. Sie werden beim Start des Adapters auf `06xx_CentralHeating…CircuitName` umgestellt - **bitte Skripte prüfen, die die alten Namen verwenden**. Details siehe [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md#v150-2026-12-05).
- Weitere Änderungen siehe [Changelog](#changelog).

---

## Was ist neu in v1.4.0

- **Anlagenprofil:** Nach einem Datenpunktscan beginnt die Topologie-Ansicht (Schaltfläche **Topology** auf der Datenpunkte-Seite) mit einem Profil der Anlage: Wärmeerzeuger, Steuergeräte, Kältekreis oder Kessel, Fühler, Warmwasser, Puffer, Heizstab, Stromspeicher, Heizkreise und die Aktoren und Sensoren, die das Gerät selbst meldet. Das Profil steht außerdem als JSON in `info.plantProfile`. Siehe [Bus-Topologie-Analyse und Anlagenprofil](#bus-topologie-analyse-und-anlagenprofil).
- **Datenpunkte** auf den aktuellen Stand von open3e gebracht; DID 1238 listet jetzt die verbauten Aktoren und Sensoren eines Geräts.

---

## Was ist neu in v1.3.0

- **Scan-Status:** Geräte- und Datenpunktscan läuft im Hintergrund. Eine Statuszeile unter den Scan-Schaltflächen zeigt den Fortschritt und das Endergebnis, grün bei Erfolg und rot bei einem Fehler. Der Gerätescan speichert die Geräteliste selbst; Um sie zu sehen, die Seite neu laden (F5). Damit ist auch die leere Geräteliste nach einem Gateway-Scan mit Admin 7.8.25 oder neuer behoben.
- **Gateway-Konfiguration:** Das Feld für den MQTT-Broker heißt jetzt _Vom Gateway genutzter MQTT-Broker_ , die Voreinstellung ist `mqtt://localhost` Die
- **Datenpunkte und Aufzählungen** auf den aktuellen Stand von open3e gebracht; die Texte von `OpStates` wurden korrigiert.
- **Tab Datenpunkte** : Beschreibungstexte der Abrufintervalle werden beim Speichern nicht mehr gelöscht.

---

## Was ist neu in v1.2.0

### Nur ein ESP32 am CAN-Bus, alles über TCP/IP

Mit dem [open3e-esp32](https://github.com/boonkerz/open3e-esp32) -Gateway genügt am Viessmann-CAN-Bus ein ESP32 mit CAN-Transceiver. Der ioBroker-Rechner benötigt keinen CAN-Adapter: Er kommuniziert vollständig über TCP/IP mit dem Gateway, über dessen REST-API (UDS-Lesen und -Schreiben) und einen MQTT-Broker (passiv empfangene Frames). Die Funktionalität des Adapters bleibt gleich: Geräte- und Datenpunktscan, Collect, Energiezähler, Zeitpläne und Schreibzugriffe. Schreibzugriffe zusätzlich voraussetzen, dass _Rohes Schreiben freigeben_ im Gateway aktiviert ist. Lokaler CAN-Adapter funktioniert unverändert weiter. Die Einrichtung ist unter [Alternative: open3e-esp32-Gateway](#alternative-open3e-esp32-gateway) beschrieben.

### Rohschnittstelle für eigenen Decoder

Das Gateway stellt rohe UDS-Daten und rohe CAN-Frames für Software bereit, die sie selbst dekodiert. Im Gateway-Betrieb nutzt der Adapter diesen Weg; Die Bedeutung der Bytes bleibt beim eigenen Codec von ioBroker. Siehe [Rohschnittstelle des Gateways](#rohschnittstelle-des-gateways) .

### Gateway-Zustand und Selbstheilung

Der Verbindungszustand folgt dem eigenen Zustand des Gateways. Wird das Gateway fehlerhaft, zeigt das Protokoll an, ob der Broker oder der CAN-Bus die Ursache ist, und die Verbindung wird als getrennt markiert. Meldet sich das Gateway wieder gesund, startet sich der Adapter neu, um die Verbindung wiederherzustellen.

---

## Schnellstart

**Voraussetzungen**

- Ein USB-to-CAN- oder CAN-Adapter, der mit dem internen oder internen CAN-Bus des Viessmann-E3-Geräts verbunden ist.
- Ein Linux-basiertes Hostsystem (nur Linux wird unterstützt).
- Der CAN-Adapter ist aktiv und im System sichtbar, z. B. als `can0` (prüfen mit `ifconfig`).
- Zur Einrichtung des CAN-Adapters siehe das [open3e-Projekt-Wiki](https://github.com/open3e/open3e/wiki/020-Inbetriebnahme-CAN-Adapter-am-Raspberry) .

> **Wichtig:** Stellen Sie sicher, dass kein anderer UDSonCAN-Client (z. B. open3e) läuft, während dieser Adapter zum ersten Mal eingerichtet wird. Parallele UDS-Kommunikation verursacht Fehler in beiden Anwendungen.

**Ersteinrichtung – Kurzübersicht**

1. Adapter installieren und Konfigurationsdialog öffnen.
2. CAN-Adapter auf dem Tab **CAN-Adapter** konfigurieren und speichern.
3. E3-Geräte auf der Tab **Liste der UDS-Geräte** scannen.
4. Datenpunkte auf dem Tab **Liste der Datenpunkte** scannen (dauert bis zu 5 Minuten).
5. Leseintervalle auf dem Tab **Zuweisungen** einrichten und speichern.

Die detaillierten Schritte sind in der [Konfigurationsanleitung](#konfigurationsanleitung) weiter unten beschrieben.

> **Nach einem Node.js-Upgrade:** Native Module dieses Adapters muss neu kompiliert werden, wenn sich die Node.js-Version ändert. Falls der Adapter nach einem Node.js-Upgrade nicht gestartet wird, Adapter gestoppt, `iob rebuild` auf der Kommandozeile ausführen und Adapter neu starten.

---

## Konfigurationsanleitung

### Schritt 1 – CAN-Adapter

Öffnen Sie den Adapterkonfigurationsdialog und wechseln Sie zum Tab **CAN-Adapter** .

- Namen der CAN-Schnittstelle eingeben (Standard: `can0`).
- **Mit Adapter verbinden** für jede gewünschte Schnittstelle aktivieren.
- **SPEICHERN** drücken. Die Adapterinstanz wird neu gestartet und stellt die CAN-Bus-Verbindung her.

Falls ein zweiter CAN-Bus vorhanden ist (z. B. interner Bus), kann er hier als zweiter Adapter konfiguriert werden. Ein zweiter **Zuweisungs** -Tab erscheint, sobald der zweite Adapter konfiguriert ist.

### Alternative: open3e-esp32-Gateway

Anstelle eines lokalen CAN-Adapters kann ein Bus über ein [open3e-esp32](https://github.com/boonkerz/open3e-esp32) -Gateway gelesen werden. Stellen Sie für diese Bus- **Verbindungsart** auf _open3e-esp32-Gateway_ und tragen Sie ein:

- **Gateway-REST-URL** , z. B. `http://open3e-esp32.local`
- **Vom Gateway genutzter MQTT-Broker** , z. B. `mqtt://localhost`, und das **MQTT-Basis-Topic** . Hier denselben Broker eintragen, der in den Einstellungen des Gateways steht, häufig der MQTT-Adapter von ioBroker. Das Basis-Topic muss mit der Einstellung sein `mqtt.baseTopic` des Gateways übereinstimmen (Standard `open3e`).

  > **Hinweis:** `localhost` Funktioniert nur aus Sicht des Adapters, wenn der Broker auf dem ioBroker-Rechner läuft. In den Einstellungen des Gateways selbst muss stattdessen die Netzwerkadresse dieses Rechners stehen. Mit `localhost` Würde das Gateway den Broker bei sich selbst suchen.
- **MQTT-Benutzername und -Passwort** , falls der Broker sie verlangt.

Bei jedem Start teilt der Adapter dem Gateway mit, welche CAN-IDs weitergeleitet werden sollen. Die Liste ergibt sich aus den Energiezählern und den Collect-IDs Ihrer Geräte, Sie müssen sie daher nicht auf dem Gateway konfigurieren.

Das Gateway benötigt open3e-esp32 in Version 0.2.0 oder neuer. Diese Version stellt die Raw-API Version 1 bereit, die der Adapter erwartet. Der Adapter protokolliert beim Start die gefundene Firmware-Version.

Regeln im Gateway-Betrieb:

- **Die eigene Datenpunktauswahl des Gateways (Datenpunkte-Seite) ist unabhängig von der in ioBroker.** Konfigurieren Sie die zu lesenden Datenpunkte und ihre Zeitpläne wie gewohnt in ioBroker; open3e-esp32 fragt parallel dazu seine eigene Auswahl ab und veröffentlicht sie auf seinen eigenen dekodierten MQTT-Topics, ohne dass sich beide Wege in die Quere kommen. Die einzige Einstellung, die der Adapter auf dem Gateway selbst verwaltet, ist die Liste der weitergeleiteten rohen CAN-IDs (siehe oben): Eine manuelle Änderung in der Web-Oberfläche des Gateways gilt nur bis zum nächsten Neustart des Adapters.
- **Schreibzugriff auf Datenpunkte erfordern _Rohes Schreiben freigeben_ im Gateway.** Im Gateway-Betrieb laufen alle Schreibzugriffe über den rohen Schreibpfad des Gateways. Aktivieren Sie **Rohes Schreiben freigeben** im Gateway unter **Einstellungen → Bus** , neben _Schreiben freigeben_ . Der Adapter setzt diesen Schalter nicht selbst, weil er die Datenpunktprüfungen von open3e umgeht.
- **Auf einem Bus darf nur ein Master senden.** Betreiben Sie keine weitere open3e-Instanz, etwa auf einem Raspberry Pi, am selben Bus.

### Schritt 2 – Gerätescan und Energiezähler-Erkennung

Zum Tab **Liste der UDS-Geräte** wechseln und **Scan** drücken.

- Der Scan läuft im Hintergrund und dauert von einigen Sekunden (lokaler CAN-Bus) bis etwa zwei Minuten (Gateway). Fortschritt und Ergebnis zeigt die Zeile **Scan-Status** unter der Schaltfläche an.
- Am Ende speichert der Adapter die Geräteliste selbst in der Konfiguration, und die Instanz wird neu gestartet. Um die Liste im geöffneten Konfigurationsdialog zu sehen, die Seite neu laden (F5). Hat sich nichts geändert, wird nichts gespeichert. Das Endergebnis im Scan-Status erscheint grün oder rot, wenn der Scan fehlgeschlagen ist oder kein Gerät gefunden hat.
- Alle auf dem Bus gefundenen E3-Geräte werden aufgelistet. Die Geräte können in der zweiten Spalte umbenannt werden – diese Namen werden als Bezeichner im ioBroker-Objektbaum verwendet. Nach dem Umbenennen **SPEICHERN** drücken.

> Während des Gerätescans liegt der Adapter auch die Datenformatkonfiguration des Geräts (Datenpunkt 382) aus, einschließlich Temperatureinheiten (°C oder °F) und Datums-/Zeitformaten. Diese werden gespeichert und beim nächsten Datenpunktscan verwendet.

**Energiezähler-Erkennung**

Während der Gerätescan läuft, startet der Adapter passiv auf dem CAN-Bus auf Broadcasts von E380- und E3100CB-Energiezählern. Es ist keine zusätzliche Scanzeit erforderlich — die Erkennung läuft parallel. Das Ergebnis wird gespeichert und angezeigt:

- Im Adapterkonfigurationsdialog (Tab **Liste der UDS-Geräte** ) als Textzusammenfassung.
- In der **e3oncan Datenpunkte** -Seite als einzelne Karten für jeden erkannten Zählertyp (siehe [unten](#e3oncan-datenpunkte-seite) ).

### Schritt 3 – Datenpunktscan

Tab **Liste der Datenpunkte** öffnen, **Scan starten …** drücken und mit **OK** bestätigen.

> **Geduld** – der Scan kann bis zu 5 Minuten dauern. Er läuft im Hintergrund; Fortschritt und Ergebnis zeigt die Zeile **Scan-Status** unter der Schaltfläche an.

Was der Scan tut:

- Ermittelt alle verfügbaren Datenpunkte für jedes Gerät.
- Fügt Metadaten (Beschreibung, Einheit, Lese-/Schreibzugriff) zu jedem Datenpunkt-Objekt hinzu.
- Setzt physikalische Einheiten gemäß der in Schritt 2 gefundenen Datenformatkonfiguration.
- Erstellt den vollständigen Objektbaum für jedes Gerät in ioBroker.
- Erkennt sammelfähige Geräte, indem passiv auf deren Zeitübertragungen auf dem CAN-Bus geauscht wird (keine zusätzliche Scanzeit — läuft parallel). Ein Pin-Symbol erscheint im Gerätekarten-Header der **e3oncan Datenpunkte** -Seite für jedes erkannte Gerät.

Dieser Schritt ist für die reine Lesenutzung nicht unbedingt erforderlich, wird aber **dringend empfohlen** – und ist **notwendig** , wenn Datenpunkte geschrieben werden sollen.

**Datenpunktwerte während des Scans im Objektbaum speichern**

Standardmäßig schreibt der Scan auch den aktuellen Wert jedes Datenpunkts in den Objektbaum (`json` -, `raw` - und `tree` -Staaten). Das Verhalten kann über die Option **Datenpunktwerte im Objektbaum während des Scans speichern** oberhalb der Scan-Schaltfläche angepasst werden. Wenn diese Option deaktiviert ist, werden die Adapterwerte und Metadaten für bereits vorhandene Datenpunkt-Objekte aktualisiert, erstellt aber keine neuen — diese werden automatisch angelegt, wenn nach dem Scan erstmals Daten empfangen werden.

Diese Option ist nützlich, wenn eine große Anzahl von State-Schreibvorgängen während des Scans vermieden werden soll (z. B. auf Systemen mit vielen Geräten). Wenn zuvor ein Scan mit gespeicherten Werten durchgeführt wurde und jetzt ein sauberer Neuanfang gewünscht wird, kann sterben `json` -, `raw` - oder `tree` -Unterobjekte eines Geräts aus dem ioBroker-Objektbaum werden gelöscht — der Adapter legt sie automatisch neu an, wenn er das nächste Mal Daten empfängt. **Hinweis:** Das gleichzeitige Löschen vieler Objekte veranlasst ioBroker, viele interne Ereignisse auf einmal auszulösen, was kurzzeitig den RAM-Verbrauch erhöhen kann. Auf Systemen mit knappem Arbeitsspeicher besser in kleinen Batches löschen.

> **Hinweis zu History-Adaptern:** Das Löschen von Objekten löscht **nicht** die historischen Daten, die von einem History-Adapter (History, InfluxDB, SQL) gespeichert wurden. Die aufgezeichneten Werte bleiben im Backend des Adapters erhalten und erscheinen in Diagrammen wieder, sobald die State-ID neu erstellt wurde. Die History-Abonnement-Konfiguration (das „enabled“-Flag am Objekt) geht jedoch beim Löschen verloren und muss am neuen Objekt manuell wieder aktiviert werden.

> **Warnung:** Den `info` -Kanal niemals löschen (z. B. `e3oncan.0.info`). Er enthält Scan-Ergebnisse, Energiezähler-Erkennungen, Verzögerungen, Aktiv-Flags, Bus-Topologie-Zusammenfassungen und den CAN-Verbindungsstatus. Ein Löschen führt zum Verlust von Konfigurationsdaten, die nicht automatisch wiederhergestellt werden können.

**Bus-Topologie-Analyse**

Nach dem Scan erzeugt der Adapter automatisch eine Bus-Topologie-Zusammenfassung und ein Anlagenprofil und speichert sie im `info`-Kanal: `info.topology` (JSON), `info.plantProfile` (JSON) und `info.topologyHtml` (HTML). Weitere Details unter [Bus-Topologie-Analyse und Anlagenprofil](#bus-topologie-analyse-und-anlagenprofil) weiter unten.

Nach dem Scan können die Datenpunkte über die **e3oncan Datenpunkte** -Seite durchsucht und verwaltet werden (siehe [unten](#e3oncan-datenpunkte-seite) ).

### Schritt 4 – Zuweisungen und Zeitpläne

Die empfohlene Vorgehensweise zum Konfigurieren von Leseintervallen und geräteindividuellem Collect-Modus ist die **e3oncan Datenpunkte** -Seite (siehe [unten](#e3oncan-datenpunkte-seite) ).

**Energiezähler**

Wenn der Gerätescan E380- oder E3100CB-Energiezähler erkannt hat, erscheint für jeden erkannten Zähler eine Karte in der **e3oncan Datenpunkte-** Seite. Das Sammeln mit dem **Collect-** Schalter auf der Karte aktivieren. Im Feld **Verzögerung(en)** das Mindestintervall zwischen Wertaktualisierungen in ioBroker einstellen. Der Standardwert von 5 Sekunden wird empfohlen – Energiezähler übertragen mehr als 20 Werte pro Sekunde, und ein Wert von 0 würde ioBroker stark belasten.

**Speichern & Schließen** drücken, wenn fertig. Den Objektbaum prüfen, ob Daten gesammelt werden.

---

## Bus-Guard

Die Kennung einer UDS-Anfrage auf dem CAN-Bus sagt, welches Gerät angesprochen wird, nicht wer fragt. Am internen CAN-Bus mancher Geräte (z. B. Vitocal 200-A ie) spricht die Regelung der Anlage selbst per UDS mit den anderen Einheiten. Bei Inbetriebnahme und Software-Updates öffnet sie Sitzungen, startet Routinen, setzt Einheiten zurück und lädt Daten auf sie. Eine Anfrage des Adapters mitten in einer solchen Übertragung erreicht denselben Empfänger und kann sie stören.

Der Bus-Guard beobachtet alle Diagnose-Nachrichten auf dem UDS-Bus (CAN-IDs `0x680`–`0x6FF`) und hält den Adapter ruhig:

- **Programmierung eines Steuergeräts** (Sitzungswechsel, Reset, Routine, Download durch ein anderes Gerät): Es wird nichts gesendet, bis der Bus für die **Sperrzeit** (Standard 10 Minuten) frei von solchen Nachrichten war. Jede weitere Nachricht dieser Art verlängert die Sperre. Zyklische Abfragen werden ausgelassen, nicht nachgeholt. Schreibzugriffe werden mit einer Warnung im Log abgelehnt. Ein Geräte- oder Datenpunktscan wird abgebrochen; die Geräteliste und die Datenpunkte des letzten vollständigen Scans bleiben unverändert.
- **Normale Anfragen eines anderen Geräts**: Bevor der Adapter eine Anfrage an dasselbe Gerät sendet, wartet er auf eine Lücke von 150 ms, höchstens 1,5 s.

Der Bus-Guard ist standardmäßig eingeschaltet, auch am externen Bus, wo er normalerweise nie aktiv wird. Er kann auf dem Tab **CAN Adapter** ausgeschaltet und die Sperrzeit geändert werden. Nach dem Start des Adapters hört er 2 s mit, bevor die erste Anfrage gesendet wird; vor einem Scan muss er mindestens 10 s mitgehört haben. Eine Sperre bleibt über einen Neustart des Adapters erhalten.

Der Zustand steht in `info.busguard`: `state` (`free`/`hold`), der Dienst und die CAN-ID, die die Sperre ausgelöst haben (`sid`, `id`), `since`, `until`, `remaining` und Zähler. Mit `info.busguard.release` lässt sich eine Sperre vorzeitig beenden, wenn feststeht, dass die Inbetriebnahme abgeschlossen ist. Die nächste Programmier-Nachricht startet eine neue Sperre.

Mit einem **open3e-esp32-Gateway** schützt der eigene Bus-Guard des Gateways den Bus. Der Adapter zeigt dessen Zustand in `info.busguard` und leitet `release` an das Gateway weiter. Vom Gateway abgelehnte Anfragen werden wie oben behandelt.

Der Bus-Guard ist derselbe wie in open3e und open3e-esp32 (gleiche Einordnung und Parameter). Ein Unterschied: Der Adapter wartet nur nach Verkehr zu dem Gerät auf eine Lücke, das er als Nächstes anspricht, weil er mehrere Geräte parallel abfragt. Auch mit Bus-Guard wird empfohlen, den Adapter während einer Inbetriebnahme oder eines Software-Updates zu stoppen: Der Bus-Guard kann die erste Nachricht eines solchen Ablaufs nicht vorhersehen.

---

## Bus-Topologie-Analyse und Anlagenprofil

Nach dem Datenpunktscan wertet der Adapter alle während des Scans gesammelten Topologie-Daten aus, leitet ein Profil der Anlage ab und speichert das Ergebnis in drei States im `info`-Kanal:

| Zustand             | Rolle  | Inhalt                                                                                                                                                                                   |
| ------------------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.topology`     | `json` | Strukturiertes JSON: Liste aller UDS-zugänglichen Geräte und aller Topologie-Elemente, dedupliziert über alle Topologie-Matrizen                                                         |
| `info.plantProfile` | `json` | Strukturiertes JSON: Anlagenprofil (siehe unten)                                                                                                                                         |
| `info.topologyHtml` | `html` | Fertig gerendertes HTML: Anlagenprofil, danach die Tabellen der Geräte und Topologie-Elemente, farbkodiert nach Bus-Typ, mit **UDS**-Badge für Geräte, die auch über UDS erreichbar sind |

Die Schaltfläche **Topology** auf der [e3oncan Datenpunkte-Seite](#e3oncan-datenpunkte-seite) zeigt `info.topologyHtml` an.

**Anlagenprofil**

Das Anlagenprofil beschreibt die Konfiguration der Anlage: Wärmeerzeuger (Wärmepumpe oder Gas-Brennwertgerät, mit Nennleistung), die Rolle jedes Steuergeräts, Kältekreis oder Kessel, Durchfluss- und Drucksensor, Umschaltventil, Warmwasser, Zirkulationspumpe, Puffer, Solar, Heizstab, Stromspeicher (z. B. Vitocharge VX3: Wechselrichter und Batterie), Heizkreise sowie die Aktoren und Sensoren, die das Gerät in DID 1238 meldet. Auch ein Stromspeicher an einem eigenen CAN-Bus bekommt ein Profil.

Es wird daraus abgeleitet, welche Datenpunkte der Scan gefunden hat und welche Werte sie beim Scan hatten; ein Fühler, der mit dem Status `not_available` antwortet, ist zum Beispiel nicht verbaut. Das funktioniert mit und ohne Speichern der Datenpunktwerte beim Scan. Ein Scan nur ausgewählter Datenpunkte behält das bisherige Profil. Die Erkennungsregeln folgen der Anlagenansicht von [open3e-esp32](https://github.com/boonkerz/open3e-esp32) von boonkerz.

**Anzeige der HTML-Tabelle**

Am einfachsten lässt sich die Topologie in ioBroker mit einem Dashboard-Tool anzeigen, das HTML-States rendern kann:

- **jarvis** : **stateHTML** -Widget hinzufügen →`e3oncan.x.info.topologyHtml` auswählen.
- **vis / vis2** : Widget **basic – String (unmaskiert)** oder **HTML** →`e3oncan.x.info.topologyHtml` auswählen.

> **Hinweis:** Die Staaten `info.topology` und `info.topologyHtml` kann für den Standard-ioBroker-Admin-State-Editor-Dialog zu groß sein. Dies ist eine bekannte Einschränkung des Admin-UI für große String-States. Die Zustände werden korrekt geschrieben und können normal von Skripten und Widgets verwendet werden.

---

## e3oncan Datenpunkte-Seite

Die **e3oncan Datenpunkte** -Seite ist die zentrale Stelle zum Durchsuchen von Datenpunkten und zum Konfigurieren von Geräten von UDSonCAN-Leseintervallen und individuellem Collect-Modus. Sie öffnen sich in einem Browser-Tab, wenn in der ioBroker-Admin-Instanzansicht auf die Schaltfläche **Datenpunkte** in der Instanzzeile des Adapters geklickt wird.

**Datenpunkte durchsuchen**

Alle Geräte und erkannten Energiezähler werden als aufklappbare Karten angezeigt, standardmäßig zusammengeklappt für einen schnellen Überblick über das gesamte System. Ein Klick auf den Karten-Header klappt die Karte auf. Das Suchfeld filtert nach Name oder ID, passende Karten werden automatisch ausgeklappt.

Wenn für ein Gerät noch kein Datenpunktscan durchgeführt wurde, erscheint oben auf der Seite ein Warnbanner als Erinnerung. Wenn ein Scan vorhanden ist, die in v1.x eingeführte Collect-Auto-Erkennung aber noch nicht ausgeführt wurde, empfiehlt ein Info-Banner einen erneuten Scan. Dieser Hinweis kann pro Instanz dauerhaft ausgeblendet werden (Schaltfläche **Nicht mehr anzeigen** ).

**Gerätekarten**

Jede Gerätekarte listet ihre Datenpunkte mit ID, Name, Codec und Zeitplaneinstellungen auf. Der Collect-Schalter und die minimale Aktualisierungszeit erscheinen im Karten-Header. Wenn während des Datenpunktscans Collect-Traffic vom Gerät erkannt wurde, wird im Karten-Header ein grünes Pin-Symbol als Bestätigung angezeigt. Sind Datenpunkte eingeplant, erscheint ein grünes **N-** Badge – ein Klick darauf klappt die Karte auf und zeigt nur die eingeplanten Datenpunkte. Nochmaliger Klick auf das Badge hebt den Filter auf; Ein Klick auf den Karten-Header hebt den Filter auf und klappt die Karte ein oder vollständig auf, je nachdem, ob das Badge sie geöffnet hatte.

**Energiezähler-Karten**

Wenn während des Gerätescans Energiezähler erkannt wurden (siehe [Schritt 2](#schritt-2--gerätescan-und-energiezähler-erkennung) ), erscheint oben auf der Seite für jeden erkannten Zähler eine Karte. Den **Collect-** Schalter zum Aktivieren der Datenerfassung verwenden und im Feld **Verzögerung(s)** das Mindestintervall zwischen Wertaktualisierungen in ioBroker einstellen.

**Zeitpläne**

Für jeden Datenpunkt kann Folgendes eingestellt werden:

- **Beim Start** aktivieren – der Datenpunkt wird einmal beim Start des Adapters gelesen.
- **Intervall (s)** eingeben – der Datenpunkt wird in diesem Abstand wiederholt gelesen.

Beide Optionen können kombiniert werden. Den Zeitplan-Filter (Alle / Beim Start / Intervall) verwenden, um schnell auf bereits eingeplante Datenpunkte zu fokussieren.

**Topologie**

Die Schaltfläche **Topology** in der Toolbar öffnet Anlagenprofil und Bus-Topologie in einem modalen Dialog. Beides wird automatisch nach jedem Datenpunktscan erstellt (siehe [Bus-Topologie-Analyse und Anlagenprofil](#bus-topologie-analyse-und-anlagenprofil)). Die Schaltfläche ist deaktiviert, solange noch keine Topologie-Daten vorliegen.

**Speichern**

**Speichern** drückt die Änderungen an, ohne den Tab zu schließen. **Speichern & Schließen** speichert und schließt den Tab und kehrt zur Instanzansicht zurück. **Verwerfen & Schließen** schließt den Tab ohne Speichern – es wird kein Adapter-Neustart ausgelöst. Ein **nicht gespeichertes Änderungs** -Badge erscheint, sobald ausstehende Änderungen vorhanden sind.

> **Hinweis:** Beim Speichern werden die Zeitpläne aller in diesem Tab angezeigten Geräte aus dem aktuellen UI-Zustand neu aufgebaut. Zeitpläne für Geräte, die hier nicht aufgeführt sind (z. B. direkt im Adapterkonfigurationsdialog angelegt), bleiben unverändert erhalten. Existieren für dasselbe Gerät Zeitpläne an beiden Stellen, überschreibt der Datenpunkte-Tab beim Speichern. Doppelte Einträge werden automatisch entfernt.

---

## Datenpunkte lesen

Datenpunkte werden automatisch gemäß den konfigurierten Zeitplänen gelesen. Die Werte erscheinen im ioBroker-Objektbaum unter dem Gerätenamen, aufgeteilt in `json` -, `raw` - und `tree` -Unterobjekte mit lesbaren Namen und Metadaten.

**Einzelnen Datenpunkt auf Abruf lesen**

Jeder Datenpunkt kann jederzeit abgefragt werden, ohne Rücksicht auf den Staat `e3oncan.0.<GERÄT>.cmnd.udsReadByDid` bearbeitet und eine Liste von Datenpunkt-IDs eingegeben wird, z. B. `[3350, 3351, 3352]`. Wenn der Datenpunkt auf dem Gerät verfügbar ist, erscheint der Wert im Objektbaum und kann in Leseintervallen verwendet werden.

Der numerische Scanbereich ist derzeit begrenzt (z. B. 256–3338 in Version 0.11.0). Mit `udsReadByDid` Es können Datenpunkte außerhalb dieses Bereichs abgerufen werden.

---

## Datenpunkte schreiben

Das Schreiben wird bewusst einfach gehalten: Den Wert des entsprechenden Status in ioBroker ändern und speichern, **ohne** das Kontrollkästchen `Bestätigt` (ack) zu aktivieren. Der Adapter erkennt den unbestätigten Schreibvorgang und sendet ihn an das Gerät.

Etwa 2,5 Sekunden nach dem Schreiben liest der Adapter den Datenpunkt vom Gerät zurück und speichert den bestätigten Wert. Wenn der Status danach nicht bestätigt ist, prüfen Sie bitte das Adapter-Log auf Fehlerdetails.

**Whitelist beschreibbarer Datenpunkte**

Das Schreiben ist auf Datenpunkte einer Whitelist beschränkt, gespeichert unter:

```
e3oncan.0.<GERÄT>.info.udsDidsWritable
```

Die Liste kann durch Bearbeiten dieser Staaten erweitert werden. Speichern **ohne** `Bestätigt` zu aktivieren.

Einige Datenpunkte können auch nach der Aufnahme in die Whitelist nicht geändert werden – das Gerät liefert dann eine negative Antwort. Der Adapter versucht es dann mit einem alternativen Dienst (nur interner CAN-Bus). Schreibvorgänge immer durch Prüfen des bestätigten Werts verifizieren.

---

## Rohschnittstelle des Gateways

Das open3e-esp32-Gateway bietet zwei rohe Wege für Software, die CAN-Daten selbst dekodiert:

- **AUSRUHEN:** `GET /api/rawread` liefert die unveränderten UDS-Antwortbytes für bis zu 10 Datenpunkt-IDs pro Anfrage. `POST /api/rawwrite` sendet rohe Wertbytes mit Dienst `0x2E`, und nur bei aktiviertem _Rohes Schreiben freigeben_ im Gateway.
- **MQTT:** CAN-IDs aus der Einstellung `rawCanIds` des Gateways bleiben unverändert `<Basis-Topic>/raw/<ID-hex>` veröffentlicht, z. B. als `{"dlc": 8, "data": "21fa01b3...", "ts": 1725455669123}` Die

Keiner der beiden Wege verwendet den open3e-Codec oder die Datenpunkt-Datenbank, auf dem Gateway wird auch nichts dekodiert oder geprüft. Im Gateway-Betrieb nutzt ioBroker.e3oncan diese Schnittstelle, und der eigene Codec entscheidet, was die Bytes bedeuten. Protokolldetails und die Scan-Endpunkte stehen in [docs/raw-gateway-api.md](/#/docs/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md) .

## Datenpunkte und Metadaten

Ausführliche Informationen zur Struktur der Datenpunkte, zur Funktionsweise von Varianten-Datenpunkten und Metadaten sowie zur Handhabung von Temperatur-, Datums- und Zeitformaten sind in [data-points.md](/#/docs/adapterref/iobroker.e3oncan/lib/data-points.md) (englisch) zu finden.

---

## Energiezähler

Energiezähler werden während des Gerätescans automatisch erkannt. Eine manuelle Konfiguration ist nicht erforderlich. Der Adapter vergibt einen State-Namen im ioBroker-Objektbaum basierend darauf, wo jeder Zähler gefunden wurde:

| Kanal   | CAN-Adresse | Staatsname |
| ------- | ----------- | ---------- |
| UDS CAN | 98          | `e380`     |
| UDS CAN | 97          | `e380_97`  |
| 2. CAN  | 98          | `e380_98`  |
| 2. CAN  | 97          | `e380_97`  |

`e380` (ohne Suffix) wird für CAN-Adresse 98 auf dem UDS-CAN-Kanal verwendet, um die Abwärtskompatibilität mit bestehenden Installationen zu erhalten. `e3100cb` Wird immer für den E3100CB verwendet.

Die Collect-Verzögerung (Standard 5 s) kann pro Zählertyp in der **e3oncan Datenpunkte** -Seite angepasst werden. Änderungen werden nach einem Adapter-Neustart wirksam.

### E380 – Daten und Einheiten

Es werden bis zu zwei E380-Energiezähler unterstützt. Die Datenpunkt-IDs hängen von der CAN-Adresse des Geräts ab:

- **CAN-Adresse 97:** Datenpunkte mit geraden IDs
- **CAN-Adresse 98:** Datenpunkte mit ungeraden IDs

| AUSWEIS  | Daten                                   | Einheit |
| -------- | --------------------------------------- | ------- |
| 592, 593 | Wirkleistung L1, L2, L3, Gesamt         | W       |
| 594, 595 | Blindleistung L1, L2, L3, Gesamt        | var     |
| 596, 597 | Betragsstrom L1, L2, L3; cosPhi         | A, -    |
| 598, 599 | Spannung L1, L2, L3; Frequenz           | V, Hz   |
| 600, 601 | Kumulierter Bezug, Einspeisung          | kWh     |
| 602, 603 | Gesamtwirkleistung, Gesamtblindleistung | W, var  |
| 604, 605 | Kumulierter Bezug                       | kWh     |

### E3100CB – Daten und Einheiten

| AUSWEIS  | Daten                                 | Einheit |
| -------- | ------------------------------------- | ------- |
| 1385\_01 | Kumulierter Bezug                     | kWh     |
| 1385\_02 | Kumulierte Einspeisung                | kWh     |
| 1385\_03 | Status: −1 = Einspeisung / +1 = Bezug | —       |
| 1385\_04 | Gesamtleistung                        | W       |
| 1385\_08 | Leistung L1                           | W       |
| 1385\_12 | Leistung L2                           | W       |
| 1385\_16 | Leistung L3                           | W       |
| 1385\_05 | Blindleistung Gesamt                  | var     |
| 1385\_09 | Blindleistung L1                      | var     |
| 1385\_13 | Blindleistung L2                      | var     |
| 1385\_17 | Blindleistung L3                      | var     |
| 1385\_06 | Betragsstrom L1                       | A       |
| 1385\_10 | Betragsstrom L2                       | A       |
| 1385\_14 | Betragsstrom L3                       | A       |
| 1385\_07 | Spannung L1                           | V       |
| 1385\_11 | Spannung L2                           | V       |
| 1385\_15 | Spannung L3                           | V       |

---

## FAQ und Einschränkungen

**Warum Collect und UDSonCAN kombinieren?**

Collect liefert Echtzeitdaten für alles, was die Geräte untereinander austauschen – schnell wechselnde Werte wie Energiefluss und langsam wechselnde wie Temperaturen, jeweils aktualisiert in dem Moment, in dem sie sich ändern. UDSonCAN ermöglicht den Zugriff auf Daten, die nicht spontan gesendet werden, standardmäßige Grenzwerte und Konfigurationswerte. Die Kombination beider Modi liefert das vollständigste und aktuellste Bild des Systems.

**Welche Geräte unterstützen den Collect-Modus?**

Derzeit ist das Collect-Protokoll bekannt für:

- Vitocal / HPMUMASTER (Collect-ID `0x693`, interner CAN-Bus)
- Vitocharge VX3 und Vitoair / EMCUMASTER (Collect-ID `0x451`, externer und interner CAN-Bus)

Die Collect-CAN-IDs werden beim Gerätescan anhand des UDS-Gerätenamens automatisch zugewiesen. Ein Gerät, das nicht in der Liste steht, erhält automatisch keine Collect-ID; Sie kann manuell in der Adapterkonfiguration eingetragen werden.

**Kann open3e gleichzeitig genutzt werden?**

Ja, mit Einschränkungen. Wenn in diesem Adapter nur der Collect-Modus verwendet wird, kann open3e ohne Einschränkungen parallel laufen. Wenn UDSonCAN hier genutzt wird, open3e nicht gleichzeitig für dieselben Geräte betreiben — das verursacht sporadische Kommunikationsfehler in beiden Anwendungen.

**Der Adapter funktioniert nach einem Node.js-Upgrade nicht mehr. Was war das?**

Dieser Adapter verwendet native Module, die bei einem Wechsel der Node.js-Version neu kompiliert werden müssen. Adapter stoppen, `iob rebuild` auf der Kommandozeile ausführen, dann Adapter neu starten. Falls das Problem weiterhin besteht, bitte ein Issue eröffnen.

**Was ist der Unterschied zum open3e-Projekt?**

- Direkte Integration in ioBroker: Konfiguration über Dialoge, Daten direkt im Objektbaum sichtbar.
- Echtzeit-Collect-Modus zusätzlich zu UDSonCAN.
- Das Schreiben von Daten ist einfacher: einfach einen State-Wert ändern und ohne Bestätigung speichern.
- Kein MQTT erforderlich (MQTT ist natürlich über die normale ioBroker-Konfiguration verfügbar).
- 64-Bit-Integer-Kodierung beim Schreiben ist auf Werte unterhalb von 2^52 (4.503.599.627.370.496) begrenzt. Das Dekodieren funktioniert korrekt über den vollen 64-Bit-Bereich.

**Können Datenpunkte außerhalb des Scanbereichs abgefragt werden?**

Ja. Den State `e3oncan.0.<GERÄT>.cmnd.udsReadByDid` bearbeiten und eine Liste von Datenpunkt-IDs eingeben, z. B. `[3350, 3351, 3352, 3353]`. Verfügbare Datenpunkte erscheinen im Objektbaum und können in Leseintervallen verwendet werden. Nicht verfügbare Datenpunkte erzeugen eine „Negative Response“-Meldung im Log.

---

## Spenden

<a href="https://www.paypal.com/donate/?hosted_button_id=WKY6JPYJNCCCQ"><img src="https://raw.githubusercontent.com/MyHomeMyData/ioBroker.e3oncan/main/admin/bluePayPal.svg" height="40"></a>\
&#x20;Wenn Ihnen dieses Projekt gefällt – oder Sie einfach großzügig sind – würde ich mich über ein Bier freuen. Prost! :Biere:

## Lizenz

MIT-Lizenz

Copyright © 2024–2026 MyHomeMyData <juergen.bonfert@gmail.com>

Hiermit wird jeder Person, die eine Kopie dieser Software und der zugehörigen Dokumentationsdateien (die „Software“) erhält, unentgeltlich die Erlaubnis erteilt, die Software ohne Einschränkung zu nutzen, einschließlich, aber nicht beschränkt auf die Rechte zur Nutzung, Vervielfältigung, Änderung, Zusammenführung, Veröffentlichung, Verbreitung, Unterlizenzierung und/oder zum Verkauf von Kopien der Software, und Personen, denen die Software zur Verfügung gestellt wird, dies unter den folgenden Bedingungen zu gestatten:

Der obige Urheberrechtshinweis und dieser Genehmigungshinweis müssen in allen Kopien oder wesentlichen Teilen der Software enthalten sein.

DIE SOFTWARE WIRD OHNE MÄNGELGEWÄHR UND OHNE JEGLICHE AUSDRÜCKLICHE ODER STILLSCHWEIGENDE GEWÄHRLEISTUNG, EINSCHLIESSLICH, ABER NICHT BESCHRÄNKT AUF DIE GEWÄHRLEISTUNG DER MARKTGÄNGIGKEIT, DER EIGNUNG FÜR EINEN BESTIMMTEN ZWECK UND DER NICHTVERLETZUNG VON RECHTEN DRITTER, BEREITGESTELLT. IN KEINEM FALL HAFTEN DIE AUTOREN ODER COPYRIGHT-INHABER FÜR ANSPRÜCHE, SCHÄDEN ODER SONSTIGE HAFTUNG, UNABHÄNGIG DAVON, OB DIESE AUF VERTRAG, UNERLAUBTER HANDLUNG ODER ANDERWEITIG BERUHEN UND IM ZUSAMMENHANG MIT DER SOFTWARE ODER DEREN NUTZUNG ODER ANDEREN UMSTÄNDEN ENTSTEHEN.

## Changelog

### Historie der Änderungen

Die Changelog-Einträge sind in der englischen Verison der (README.MD)[README.MD#changelog] verfügbar.

### Ältere Versionen

Ältere Changelog-Einträge sind in CHANGELOG_OLD.md zu finden.