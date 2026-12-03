---
chapters: {"pages":{"en/adapterref/iobroker.coffeelink/README.md":{"title":{"en":"ioBroker.coffeelink"},"content":"en/adapterref/iobroker.coffeelink/README.md"},"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.coffeelink/README.md
title: ioBroker.coffeelink
hash: FBIMetJJEg8PEsLMkoCb71KA8x2kk2zqLjnf0C98s5s=
---
# ioBroker.coffeelink

Status und Zähler aus der De'Longhi Coffee Link Cloud auslesen. LAN aktivieren für direkte Statistiken und lokale Steuerung an PrimaDonna Soul Geräten.

[De'Longhi Coffee Link Geräte](https://www.delonghi.com/)

## Installation und Testversionen

Installieren Sie das veröffentlichte npm-Paket mit `iobroker add coffeelink`.

Vorab-Builds und Versionshinweise sind auf der [GitHub-Releases-Seite](https://github.com/chrvidal/ioBroker.coffeelink/releases) verfügbar. LAN-Steuerungen wurden an einem PrimaDonna Soul ECAM612.55 getestet. Rückmeldungen zu anderen PrimaDonna Soul Modellen sind willkommen.

## Aufstellen

1. Fügen Sie im ioBroker Admin eine Coffee-Link-Instanz hinzu.
2. Geben Sie E-Mail-Adresse und Passwort aus der Coffee-Link-App ein. ioBroker verschlüsselt das gespeicherte Passwort.
3. Speichern Sie die Instanz. Das standardmäßige Cloud-Abfrageintervall beträgt 15 Minuten.

Der Cloud-Modus ist schreibgeschützt und funktioniert ohne lokale Verbindung zum Gerät. Der Adapter unterstützt europäische (EU) Coffee-Link-Konten. Ein Konto in einer anderen Region kann auch bei korrekten Zugangsdaten einen Anmeldefehler erhalten. Ein Cloud-Status „online“ bedeutet, dass der Dienst das Gerät als online meldet. Prüfen Sie die Zeitstempel von Status und Zählern, wenn Sie wissen müssen, wie aktuell ein Wert ist.

### Lokales Netzwerk

Der lokale Zugriff ist optional. Er wurde mit einem PrimaDonna Soul ECAM612.55 getestet. Der Adapter erkennt die Familien ECAM610, ECAM612 und ECAM613 als PrimaDonna Soul. Andere Coffee-Link-Modelle zeigen nur den Zweig `cloud` an. Ist LAN aktiviert und auf dem Konto kein unterstütztes Gerät vorhanden, lautet der LAN-Status `unsupported-model`.

1. Wählen Sie **Enable LAN** und geben Sie die LAN-IPv4-Adresse des Geräts ein. Der Adapter verwendet die Host-Adresse, die über die Route zum Gerät gewählt wird.
2. Speichern Sie, um lokale Statistiken und Steuerungen zu aktivieren. Der Adapter registriert jeweils ein Gerät. Die Registrierung kann die lokale Verbindung der offiziellen Coffee-Link-App unterbrechen.
3. Prüfen Sie `info.lan.status`. Der Wert `verified` bedeutet, dass der Adapter authentifizierte Gerätedaten empfangen hat. Befindet sich zwischen Host und Gerät eine Firewall, muss das Gerät den Host über TCP-Port 10275 erreichen können. Bestehende Installationen mit einem benutzerdefinierten Callback-Port behalten diesen bei.

Wenn LAN-Callbacks fünf Minuten ausbleiben, prüft der Adapter die Verbindung mit einer Leseanfrage, bevor er sich erneut registriert. Die lokale Verbindung der App kann unterbrochen werden, wenn sich der Adapter erneut registriert.

## Objekte

Jedes Gerät erscheint unter `coffeelink.<instance>.machines.<id>`.

| Zweig                  | Inhalt                                                                          |
| ---------------------- | ------------------------------------------------------------------------------- |
| `cloud.counters`       | Von Coffee Link gemeldete Lebensdauerzähler                                     |
| `cloud.diagnostics`    | Wann die Cloud ihre Kaffee- und Milchsummen zuletzt geändert hat                |
| `lan.statistics`       | Direkte gerätweite Summen für Getränke, Wasser, Entkalkung und sonstige Wartung |
| `lan.control`          | Ein/Aus, Stopp, Abschaltverzögerung und Wasserhärte                             |
| `lan.control.profiles` | Benannte Geräteprofile mit Getränketasten für die manuelle Nutzung              |
| `lan.diagnostics`      | Lesetasten und die Ergebnisse der LAN-Anfragen                                  |

Die Cloud-Summen können hinter den Werten am Gerät zurückbleiben. Verwenden Sie die LAN-Statistiken, um sie mit den Summen auf dem Display des Geräts zu vergleichen. Liefert eine Aktualisierung der Statistiken nur einige Seiten, behält der Adapter für die fehlenden Seiten die bisherigen Werte und meldet ein Teilergebnis. Die vom Adapter angezeigten Getränkezahlen sind Gerätesummen. Cloud-Wartungszähler können vom Gerät abweichen: Am Referenzgerät ECAM612.55 lag der Filterzähler in der Cloud bei 0, während die LAN-Statistiken 35 meldeten. Für die Filtersumme bevorzugen Sie `lan.statistics.filters`. Die Bedeutung des Cloud-Zählers für Kaffeesatz wurde nicht überprüft. Gehen Sie nicht davon aus, dass er dieselben Ereignisse zählt wie `lan.statistics.grounds`.

Beim Aktualisieren bleiben veraltete Objekte mit History-, SQL-, InfluxDB- oder anderen benutzerdefinierten Einstellungen zusammen mit ihren übergeordneten Kanälen erhalten. Diese veralteten Datenpunkte werden nicht mehr aktualisiert. Übertragen Sie die Einstellungen auf die aktuellen Datenpunkte, bevor Sie die alten Objekte manuell entfernen. Der Adapter schreibt eine Warnung ins Protokoll, wenn er ein veraltetes Objekt beibehält.

### Bedienelemente

Um eine Taste zu betätigen, schreiben Sie `true` mit `ack: false`. Der Adapter setzt die Taste nach dem Empfang der Anfrage zurück. Prüfen Sie `lan.diagnostics.result` auf das Ergebnis. `pending` bedeutet, dass eine Getränkeanfrage noch läuft. `sent` bedeutet, dass der Befehl an das Gerät gesendet wurde. Bestätigen Sie die Getränke- oder Ein-/Aus-Aktion am Gerät.

Verwenden Sie die Getränketasten direkt am Gerät, wenn das Getränkemenü bereit ist und eine Tasse untergestellt ist. Setzen Sie bei Milchgetränken die Milchkaraffe an. Das Gerät kann einen zwischengespeicherten Bereitschaftsbericht zurückgeben. Prüfen Sie daher das Display, bevor Sie eine Getränketaste drücken.

Öffnen Sie **Controls → Profiles** und wählen Sie ein Profil und ein Getränk. Der Adapter verwendet die beim Start vom Gerät gemeldeten Namen und behält die Profil-Slot-Nummern in den Objekt-IDs bei. Jede Taste verwendet das Profil ihres eigenen Ordners, unabhängig von der Auswahl am Display des Geräts. Vor dem Start eines Getränks liest der Adapter das Rezept dieses Profils über LAN. Kann das Gerät es nicht bestätigen, meldet die Taste `recipe-unconfirmed` und überspringt die Zubereitung. Das gespeicherte Rezept bleibt unverändert. Coffee Pot und Tea werden über das Display des Geräts bedient.

Am ECAM612.55 entsprach ein aus einem benannten Profil zubereiteter Kaffee der gespeicherten Tassengröße. Der Adapter wiederholt nun unterbrochene Lesevorgänge für Status und Rezept und wartet, bis das Gerät eine in der Warteschlange stehende Anfrage abholt. Die Wiederholungstests laufen automatisiert. Ob ein Getränk beim ersten Tastendruck nach dem Aufwecken oder einer erneuten LAN-Verbindung startet, muss noch an der Hardware bestätigt werden. Dasselbe gilt für die zusätzlichen Getränkerezepte und den Stopp-Befehl.

Das Aufwecken aus erreichbarem Standby und das Ausschalten wurden am ECAM612.55 geprüft. Sobald das WLAN-Modul offline geht, schalten Sie das Gerät am Display ein.

| Einstellung     | Akzeptierte Werte                               |
| --------------- | ----------------------------------------------- |
| `autoOff`       | `0` 15 min, `1` 30 min, `2` 1 h, `3` 3 h        |
| `waterHardness` | `0` bis `3` für die Stufen 1 bis 4 des Displays |

Verwenden Sie `lan.diagnostics.readSettings`, um die aktuellen Einstellungen zu laden. Schreibvorgänge gelten erst als bestätigt, nachdem die Maschine einen übereinstimmenden Wert zurückgibt. Ergebnisse werden in `autoOffResult` und `waterHardnessResult` angezeigt. Der Zweig für Diagnose bietet außerdem `readStatus` und `readStatistics` an.

### Aktualisierung von Entwicklungsversionen

Der neue LAN-Schalter ersetzt die drei Entwicklungsschalter. Bestehende aktive LAN-Einstellungen funktionieren weiterhin, bis Sie eine neue Auswahl speichern. Bestehende schreibgeschützte LAN-Einstellungen behalten deaktivierte Steuerelemente, bis Sie den neuen Schalter ausdrücklich aktivieren. Geben Sie die Adresse der Maschine ein, bevor Sie speichern, falls das Feld leer ist.

Aktualisieren Sie Skripte und Dashboards, die die alten Pfade **Drinks** oder **Automation** verwenden. Eine Getränke-Schaltfläche befindet sich nun unter ihrem Profil, zum Beispiel `lan.control.profiles.profile1.cappuccino` für Profil 1. Verwenden Sie `info.lan.status` und `info.lan.lastAuthenticatedAt` für die LAN-Diagnose.

### Melden eines Problems

Geben Sie die Adapter-Version und das Maschinenmodell an. Kopieren Sie bei LAN-Problemen die genauen Werte von `info.lan.status` und `info.lan.lastAuthenticatedAt` aus der Instanz. `registered` bedeutet, dass die Maschine die Callback-Adresse akzeptiert hat, `encrypted` bedeutet, dass Schlüssel ausgetauscht wurden, und `verified` bedeutet, dass authentifizierte Daten eingetroffen sind. Wenn Sie `register-http-<code>` oder einen anderen Fehler sehen, geben Sie den vollständigen Status an.

Geben Sie bei einem verpassten Getränkebefehl den Profilplatz, `lan.diagnostics.result` und an, ob die Maschine gerade aufgewacht oder neu verbunden wurde. Halten Sie Kontodaten, Seriennummern der Maschinen und LAN-Schlüssel aus öffentlichen Berichten heraus.

Die Entwicklerdokumentation ist in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.coffeelink/DEVELOPMENT.md) verfügbar.

## Changelog

Older releases are documented in CHANGELOG_OLD.md.

<!--
Unindent this heading when adding changes for the next release:
    ### **WORK IN PROGRESS**
-->

### 0.2.8

- Keep obsolete objects with custom settings and retain parent channels while child objects remain.
- Translate all configuration labels in the ten non-English languages.
- Move contributor instructions to DEVELOPMENT.md.
- Update the locked cross-spawn dependency to 7.1.2.

### 0.2.7

- Correct the machines container to a folder so devices precede channels.
- Create command buttons as write-only and migrate existing buttons without changing their IDs or personal settings.

### 0.2.6

- Use Intel macOS runners for all supported Node.js versions during arm64 runner capacity constraints.
- Keep update metadata limited to npm releases and use the token-free Trusted Publishing path.

### 0.2.5 (GitHub CI candidate; not published to npm)

- Remove GitHub-only preview versions from the ioBroker update metadata.
- Keep their development history in this README and CHANGELOG_OLD.md.

### 0.2.4

- Add shared ioBroker lint checks, updated test tools and dependency updates.
- Enable tag-triggered npm Trusted Publishing and GitHub releases after successful tests.
- Support a manually published first version without attempting to publish it twice.
- Add consistent release tooling and retain older release notes separately.
- Categorize the adapter under household devices.

### 0.2.3

- Retry undelivered LAN writes for auto-off delay and water hardness.
- Read the setting back if its acknowledgement is missing or the LAN session changes.

### 0.2.2

- Move unanswered or incomplete automatic LAN statistics reads to the debug log.
- Include ioBroker integration test diagnostics in Windows CI logs.

### 0.2.1

- Restore the PrimaDonna Soul LAN connection after a network or power outage.
- Check for a response before replacing an idle LAN session.
- Report unsupported LAN models and document what to include in a LAN bug report.

### 0.2.0

- Discover named machine profiles and give each profile its own drink buttons.
- Read the saved recipe over LAN for every drink, including Coffee and Espresso.
- Retry the notification for an uncollected LAN request and recover from a
  session change during recipe preparation.
- Report pending drink requests and ignore repeat presses while a request is active.
- Remove the old Drinks folder and the default drink-profile setting.

## License

MIT

Copyright (c) 2026 chrvidal <christian_vidal@icloud.com>

[License text](https://github.com/chrvidal/ioBroker.coffeelink/blob/main/LICENSE)