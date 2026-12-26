---
chapters: {"pages":{"en/adapterref/iobroker.tractive-gps/README.md":{"title":{"en":"ioBroker.tractive-gps"},"content":"en/adapterref/iobroker.tractive-gps/README.md"},"en/adapterref/iobroker.tractive-gps/README_DE.md":{"title":{"en":"ioBroker.tractive-gps"},"content":"en/adapterref/iobroker.tractive-gps/README_DE.md"},"en/adapterref/iobroker.tractive-gps/docs/DEVELOPMENT.md":{"title":{"en":"Developer documentation for ioBroker.tractive-gps"},"content":"en/adapterref/iobroker.tractive-gps/docs/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tractive-gps/README.md
title: ioBroker.tractive-gps
hash: CF75uarTuYuZAtmwcFoYxczKNsMe6TToZ3+iVPi3Dtg=
---
![Logo](../../../en/adapterref/iobroker.tractive-gps/admin/tractive-gps.png)

![GitHub-Lizenz](https://img.shields.io/github/license/iobroker-community-adapters/ioBroker.tractive-gps)
![Downloads](https://img.shields.io/npm/dm/iobroker.tractive-gps.svg)
![GitHub repo size](https://img.shields.io/github/repo-size/iobroker-community-adapters/ioBroker.tractive-gps)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/tractive-gps/svg-badge.svg)
![GitHub-Commit-Aktivität](https://img.shields.io/github/commit-activity/m/iobroker-community-adapters/ioBroker.tractive-gps)
![GitHub-Commits seit dem letzten Release (nach Datum)](https://img.shields.io/github/commits-since/iobroker-community-adapters/ioBroker.tractive-gps/latest)
![GitHub last commit](https://img.shields.io/github/last-commit/iobroker-community-adapters/ioBroker.tractive-gps)
![GitHub-Issues](https://img.shields.io/github/issues/iobroker-community-adapters/ioBroker.tractive-gps)
![NPM-Version](https://img.shields.io/npm/v/iobroker.tractive-gps.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/tractive-gps-stable.svg)
![Anzahl der Installationen](https://iobroker.live/badges/tractive-gps-installed.svg)

# ioBroker.tractive-gps

**Version:**

## Haftungsausschluss

Alle in diesem Projekt erwähnten Produkt- und Firmennamen, Logos und Marken gehören ihren jeweiligen Eigentümern. Tractive und die zugehörigen Namen, Logos und Marken sind Eigentum der Tractive GmbH oder ihrer jeweiligen Eigentümer. Ihre Verwendung dient ausschließlich der Identifizierung und impliziert keine Zugehörigkeit zu, Unterstützung durch oder Empfehlung seitens der Tractive GmbH oder ihrer verbundenen Unternehmen. Dies ist ein privates, nicht-kommerzielles Projekt, das zu Freizeitzwecken entwickelt wurde.

## Sentry

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Informationen und Anweisungen zum Deaktivieren der Fehlerberichterstattung finden Sie in der [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 unterstützt.

## Beschreibung

Der Adapter verbindet ioBroker mit einem Tractive-Konto und stellt aktuelle Informationen zu Haustieren und GPS-Trackern als ioBroker-Status bereit. Dadurch können Standorte, Akkustände, Verbindungsstatus, Haustierinformationen und unterstützte Tracker-Funktionen in Automatisierungen und Visualisierungen genutzt werden.

Der Adapter nutzt eine inoffizielle Schnittstelle zum Tractive-Dienst. Ein funktionierendes Tractive-Konto und ein aktives Abonnement für die Tracker sind erforderlich. Dieser Community-Adapter steht in keiner Verbindung zu Tractive und wird von Tractive weder unterstützt noch gefördert.

> [Deutsche Dokumentation](/#/docs/adapterref/iobroker.tractive-gps/README_DE.md)

## Anforderungen

- Node.js 22.13 oder neuer
- js-controller 7.2.2 oder neuer
- Admin 7.8.23 oder neuer
- VIS 1 oder VIS 2 Version 2.20.x oder neuer, bei Verwendung eines enthaltenen Widgets
- Ein Tractive-Konto mit mindestens einem zugehörigen Tracker

## Merkmale

- Ruft die tatsächlichen Namen und Details der mit dem Konto verknüpften Haustiere ab.
- Liefert die aktuellen GPS-Koordinaten, die Höhe, die Geschwindigkeit, die Positionsgenauigkeit, die Entfernung vom konfigurierten ioBroker-Standort und den Zeitpunkt der letzten Aktualisierung.
- Löst optional Koordinaten in eine lesbare Adresse auf.
- Liefert Informationen zum Akkustand, Ladezustand, verwendeter Position und Quelle (`KNOWN_WIFI` /`GPS`), Heim-/Abwesenheitsstatus, Online-Status und Energiesparstatus.
- Bietet Informationen zu Modell, Firmware, Hardwareversion, Funktionen, Geschlecht, Geburtsdatum, Größe, Gewicht und weiteren verfügbaren Daten.
- Unterstützt Live-Tracking, LED- und Summer-Befehle, wenn der Tracker die entsprechende Fähigkeit meldet.
- Stellt ausgewählte nützliche Daten in einem strukturierten lokalen Zustandsbaum bereit und speichert alle abgerufenen Konto-, Abonnement-, Anteils-, Haustier-, Tracker-, Positions- und Hardwaredaten in einem JSON-Snapshot, mit Ausnahme von Anmeldekennwörtern und Zugriffstoken.
- Beinhaltet responsive Karten für VIS 1 und VIS 2 mit einem Haustierbild, einer interaktiven Karte, einer Reichweitenanzeige, dem Tracker-Status und Bedienelementen.
- Unterstützt ein von Tractive bereitgestelltes Bild oder ein benutzerdefiniertes Bild, das auf ioBroker hochgeladen wurde.
- Erkennt fehlende oder veraltete Trackerdaten, ohne vorhandene Objekte automatisch zu löschen.

## Konfiguration

Öffnen Sie die Adapterinstanz und konfigurieren Sie die folgenden Einstellungen:

| Einstellung                          | Beschreibung                                                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| E-Mail                               | E-Mail-Adresse des Tractive-Kontos.                                                                                             |
| Passwort                             | Passwort des Tractive-Kontos. Es wird im standardmäßigen verschlüsselten Konfigurationsformat von ioBroker gespeichert.         |
| Abstimmungsintervall                 | Zeitabstand zwischen regelmäßigen Positionsaktualisierungen in Sekunden, von 120 bis 3600 (2 bis 60 Minuten).                   |
| Koordinaten in eine Adresse auflösen | Fordert eine lesbare Adresse für die aktuellen Koordinaten an. Deaktivieren Sie diese Option, wenn keine Adresse benötigt wird. |

Verwenden Sie **die Testverbindung** , um die eingegebenen Anmeldeinformationen zu überprüfen. Speichern Sie alle Einstellungen mit der üblichen ioBroker- **Speichern-** Schaltfläche am unteren Rand der Konfigurationsseite.

Das gespeicherte Passwort wird im Passwortfeld maskiert angezeigt und ändert sich nur, wenn Sie ein neues eingeben.

### Datenaktualisierungsplan

- Die Positionen werden gemäß dem konfigurierten Aktualisierungsintervall aktualisiert.
- Akku- und Hardwareinformationen werden alle 15 Minuten aktualisiert.
- Haustierprofile, Bilder und andere statische Details werden bei der täglichen vollständigen Synchronisierung aktualisiert.
- Nach dem Start des Adapters wird außerdem eine vollständige Synchronisierung durchgeführt.

Tractive kann Anfragen vorübergehend mit dem HTTP-Statuscode 429 einschränken. Der Adapter verteilt die Anfragen, pausiert alle Anfragen, sobald eine solche Einschränkung gemeldet wird, und versucht es automatisch erneut. Eine erfolgreiche Aktualisierung wird angezeigt in `info.lastSuccessfulSync` Und `info.dataFresh` Die

## Objekte und Zustände

Die wichtigsten Objekte sind wie folgt gruppiert:

```text
tractive-gps.0
├── info
│   ├── connection
│   ├── dataFresh
│   ├── lastSync
│   ├── lastSuccessfulSync
│   ├── currentApi
│   ├── refresh
│   └── status
├── account.*
├── subscriptions.<subscription-id>.*
├── pets.<pet-id>
│   ├── info.*
│   ├── activity.*
│   └── media.*
├── trackers.<tracker-id>
│   ├── info.*
│   ├── status.*
│   ├── location.*
│   ├── hardware.*
│   └── commands.*
```

### Adapterinformationen

- `info.connection`: Zeigt an, ob die letzte Synchronisierung erfolgreich war.
- `info.dataFresh`: Gibt an, ob aktuell nutzbare Daten verfügbar sind.
- `info.lastSync` Zeitpunkt des letzten Synchronisationsversuchs.
- `info.lastSuccessfulSync` Zeitpunkt der letzten erfolgreichen Synchronisierung.
- `info.refresh` Schaltfläche zum manuellen Starten einer vollständigen Synchronisierung.
- `info.status` Aktueller Adapterstatus.
- `info.currentApi`: Vollständiger JSON-Snapshot der aktuell verfügbaren Tractive-Daten.

### Haustiere

Die folgenden Staaten `pets.<pet-id>.*` Enthält nützliche Informationen zum Haustierprofil, die Tracker-Zuordnung, Aktivitätsziele und das Profilbild. Leere Felder und interne API-Felder werden ausgelassen.

### Tracker

Die folgenden Staaten `trackers.<tracker-id>.*` enthalten Tracker-Identifikation, Betriebs- und Online-Status, Position, Positionsquelle, Entfernung vom ioBroker-Systemstandort, Adresse, Batterieinformationen und unterstützte Befehle. `location.sensorUsed` enthält die Traktionspositionsquelle. `status.home` wird abgeleitet von `KNOWN_WIFI` oder `GPS` Es gibt kein Duplikat. `connectionType` Status. Die Breiten- und Längengradangaben des ioBrokers werden in den Systemeinstellungen konfiguriert.

### Vollständige API-Daten

Nur für Skripte, Automatisierungen und Visualisierungen relevante Werte werden als einzelne Zustände erstellt. Leere Werte, API-Metadaten, interne Versionsfelder und doppelte Darstellungen werden ausgelassen. Die vollständige, unveränderte kombinierte Antwort bleibt als ein einziger JSON-Wert verfügbar. `info.currentApi` Anmeldekennwörter und Zugriffstoken werden dort niemals hinzugefügt.

## Tracker-Befehle

Die folgenden beschreibbaren Zustände werden nur dann erstellt, wenn sie vom ausgewählten Tracker unterstützt werden:

- `trackers.<tracker-id>.commands.liveTracking`
- `trackers.<tracker-id>.commands.led`
- `trackers.<tracker-id>.commands.buzzer`

Stellen Sie den gewünschten Zustand ein auf `true` oder `false` Der Zustand wird bestätigt, nachdem Tractive den Befehl angenommen hat.

## VIS-Widgets

Der Adapter beinhaltet einen klassischen `PetTrackerCard` für VIS 1 und ein natives `PetTrackerCard` Für VIS 2 (Version 2.15.2 oder neuer). Das klassische VIS 1-Widget ist weiterhin neben dem aktualisierten VIS 2-Widget verfügbar.

### Karte einrichten

1. Öffnen Sie den VIS-Editor und fügen Sie einen hinzu `PetTrackerCard` aus dem Tractive GPS-Widget-Set.
2. Weisen Sie die Haustierzustände von `pets.<pet-id>` und die entsprechenden Tracker-Zustände von `trackers.<tracker-id>` Das Haustier `info.trackerId` identifiziert den zugehörigen Tracker.
3. Wählen Sie das Bild, die Kartenoptionen und die Befehlszustände wie unten beschrieben aus.
4. Speichern Sie die Ansicht und öffnen Sie den Laufzeitmodus, um die Befehlsschalter zu verwenden.

Fügen Sie für jedes Haustier oder jeden Tracker eine separate Karte hinzu. Die responsive Karte gruppiert Informationen in die Abschnitte Standort, Tracker und Haustier. Die VIS 2-Karte passt sich dem gewählten hellen oder dunklen Design und dessen Akzentfarbe an.

Die Karte kann Folgendes anzeigen:

- Name, Art, Geschlecht, Alter und Gewicht des Haustiers
- Name des Trackers und Online-Status,
- Haustierbild aus der Gegend `media.localProfilePictureUrl` Zustand,
- interaktive Leaflet/OpenStreetMap-Karte,
- gemeldeter oder manuell konfigurierter Positionsradius
- Akkustand, Positionsquelle, Anwesenheits-/Abwesenheitsstatus und Entfernung von ioBroker,
- Letzte Aktualisierung, Adresse, Energiesparmodus, Ladestatus, Geschwindigkeit, Höhe und Positionsgenauigkeit
- Schalter für Summer, LED und Live-Tracking bei unterstützten Trackern.

Wählen Sie für das Tractive-Bild Folgendes aus `pets.<pet-id>.media.localProfilePictureUrl` Der Bildstatus enthält die URL der im lokalen ioBroker-Dateispeicher abgelegten Kopie. Falls kein Bild zurückgegeben wird oder es nicht geladen werden kann, wählen Sie im Bereich **„Darstellung** “ des Widgets ein benutzerdefiniertes Bild aus oder laden Sie es hoch.

Die Karte kann automatisch den gesamten Genauigkeits- oder Entfernungsbereich ausfüllen. Minimaler und maximaler Zoomfaktor, Interaktionsmöglichkeiten, Entfernungsmessquelle und ein manueller Radius lassen sich im Widget konfigurieren. Zum Anzeigen der Karte werden Kartenkacheln von OpenStreetMap heruntergeladen.

Die Entfernung ist die Luftlinie zum konfigurierten ioBroker-Standort, nicht die im Laufe des Tages zurückgelegte Strecke. Die Anzeige „Zuhause/Abwesend“ wird aus der Positionsquelle abgeleitet: `KNOWN_WIFI` bedeutet einen bekannten WLAN-Standort; `GPS` wird als abwesend angezeigt. Es handelt sich nicht um einen separat verifizierten Heim-Geofence.

Um die Befehlsschalter zu verwenden, weisen Sie ihnen die entsprechenden Parameter zu. `trackers.<tracker-id>.commands.*` Zustände im **Befehlsbereich** des Widgets. Befehle sind während der Bearbeitung der VIS-Ansicht deaktiviert und werden im Laufzeitmodus aktiviert.

## Datenschutz und Sicherheit

- Das Passwort wird mithilfe des verschlüsselten Konfigurationsmechanismus von ioBroker gespeichert.
- Zugriffstoken werden im Speicher gehalten und automatisch aktualisiert.
- Ausgewählte Konto- und Abonnementinformationen werden im logischen Objektbaum gespeichert. Die vollständig abgerufenen API-Daten werden lokal gespeichert. `info.currentApi`. Schützen Sie den Zugriff auf den ioBroker-Objektbaum entsprechend.
- Passwörter und Zugriffstoken werden niemals dem API-Statusbaum hinzugefügt und bleiben durch die verschlüsselte Konfiguration oder im Speicher geschützt.
- Genaue Positionen werden lokal in ioBroker-Zuständen gespeichert, da sie für den Zweck des Adapters erforderlich sind.
- Die umgekehrte Geokodierung ist optional und sendet, falls aktiviert, Koordinaten an den Adressdienst von Tractive.
- Die Fehlerberichterstattung von Sentry richtet sich nach der globalen ioBroker Sentry-Konfiguration.
- Die API-Antworttexte und der vollständige lokale Snapshot werden nicht in das Adapterprotokoll geschrieben oder explizit an Sentry übermittelt.

## Fehlerbehebung

- **Verbindungstest fehlgeschlagen:** Überprüfen Sie die E-Mail-Adresse, das Passwort, die Internetverbindung und den ausgehenden HTTPS-Zugriff.
- **Es werden keine Haustiere oder Tracker angezeigt:** Überprüfen Sie, ob die Tracker dem konfigurierten Tractive-Konto zugewiesen sind, und starten Sie dann die Adapterinstanz neu.
- **Daten sind nicht aktualisiert:** Prüfen `info.status`, `info.dataFresh`, Und `info.lastSuccessfulSync` Die
- **Es wird der HTTP-Fehler 429 gemeldet:** Lassen Sie die Instanz aktiv. Der Adapter pausiert Anfragen und versucht es nach Ablauf des Transaktionslimits automatisch erneut.
- **Es wird keine Adresse angezeigt:** Aktivieren Sie die umgekehrte Geokodierung in der Adapterkonfiguration.
- **Ein Befehl fehlt:** Der Tracker hat die erforderliche Fähigkeit nicht gemeldet.
- **Das Haustierbild fehlt:** Zuweisen `localProfilePictureUrl` zum Widget oder wählen Sie ein benutzerdefiniertes Bild aus.
- **VIS 2-Widget fehlt oder ist nach einem Update leer:** Prüfen Sie, ob Sie VIS 2 in Version 2.15.2 oder neuer verwenden. Starten Sie VIS 2 neu und laden Sie den Browser ohne Cache. Bestehende Widget-Einstellungen müssen für dieses Update nicht neu erstellt werden.

## Entwicklerdokumentation

Informationen für Mitwirkende finden Sie in [der Entwicklerdokumentation](/#/docs/adapterref/iobroker.tractive-gps/docs/DEVELOPMENT.md) .

## Credits

Ursprünglich erstellt von [xXBJXx](https://github.com/xXBJXx) und betreut von der ioBroker Community Adapters Organisation.

## Changelog
### 4.1.0 (2026-12-20)
- (GermanBluefox) Trackers without active subscription (NO_SUBSCRIPTION) no longer cause a warning on every poll (#418)
- (GermanBluefox) Trackers in power saving mode no longer cause the warning "invalid tracker hardware response" every 15 minutes; the last known battery and hardware values are kept (#453)
- (GermanBluefox) The settings page uses the standard ioBroker configuration (JsonConfig) instead of an own React page
- (GermanBluefox) The adapter is installed from npm only; an installation from GitHub is no longer possible, because the repository no longer contains the built files

### 4.0.1 (2026-11-05)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (mcm1957) The native VIS 2 widget requires VIS 2 >=2.20.x due to React 19/MUI 9 usage

### 4.0.0 (2026-10-12)

- (xXBJXx) BREAKING: the native VIS 2 widget now requires VIS 2 >=2.15.2 for React 19/MUI 9 support; backend-only and classic VIS 1 installations remain supported.
- (xXBJXx) Kept the pet marker and accuracy circle visible when changing map zoom limits or interaction settings.
- (xXBJXx) Updated the locked Moment dependency to 2.31.0 to fix the locale path-traversal vulnerability and added regression tests (GHSA-4p3w-j4w9-5jqw).
- (xXBJXx) Updated the test dependencies and removed duplicate test packages while retaining the intentional development-server fork (#387; supersedes #379).
- (xXBJXx) Aligned Admin and widget dependencies, superseding overlapping updates (#324, #346, #347, #349, #350, #351, #352, #361, #363, #365, #367, #369, #372, #373, #374, #376, #380, #382, #385, #386).
- (xXBJXx) Kept VIS 2 optional for backend-only and VIS 1 installations and corrected the Ukrainian seconds translation (#355).
- (xXBJXx) Rebuilt the VIS 2 widget for React 19 and MUI 9 compatibility, updated the module-federation runtime, and replaced the React-Leaflet wrapper with direct Leaflet integration ([ioBroker/ioBroker.vis-2#689](https://github.com/ioBroker/ioBroker.vis-2/issues/689)).
- (xXBJXx) Fixed VIS 2 theme compatibility and updated the widget setup instructions; the classic VIS 1 widget remains available.

### 3.1.0 (2026-08-25)

- (xXBJXx) Addressed repository-checker findings for dependencies, metadata, documentation, and adapter-managed timers (#319).
- (xXBJXx) Added and correctly registered a classic VIS 1 pet tracker card alongside the native VIS 2 widget, including the pet image, Leaflet map, location and tracker details, automatic theme colors, and tracker command controls.

### 3.0.0 (2026-08-24)

- (xXBJXx) BREAKING: rewritten for Node.js 22, js-controller 7.2.2, and Admin 8.
- (xXBJXx) Configured Sentry through ioBroker's adapter integration (#4).
- (xXBJXx) Replaced stored authorization data with in-memory authentication, automatic token renewal, request validation, retry handling, and account-wide rate limiting (#16, #115, #213, #231).
- (xXBJXx) Added the `pets.*`, `trackers.*`, and health object structures.
- (xXBJXx) Fixed pet names and added all available pet profile states with corrected height and weight units.
- (xXBJXx) Fixed missing state definitions for API fields that were not known in advance (#81, #113, #305; supersedes #114 and #175).
- (xXBJXx) Replaced the duplicate API hierarchy with a curated account, subscription, pet, tracker, position, and hardware state tree while retaining the complete JSON snapshot.
- (xXBJXx) Restored `sensor_used` and distance-from-ioBroker information based on PR #3, added home/away information, and removed the duplicate `connectionType` state.
- (xXBJXx) Fixed Tractive CDN profile-picture URLs and added home/away status and distance to the VIS 2 card.
- (xXBJXx) Cached Tractive profile pictures in ioBroker so VIS 2 can display CDN files delivered as binary downloads.
- (xXBJXx) Fixed profile-picture storage by using a dedicated ioBroker `meta` file container.
- (xXBJXx) Added the local profile-picture URL, textual charging state, speed, and altitude to the curated states and VIS 2 card.
- (xXBJXx) Fixed recognition of relative ioBroker file URLs in `localProfilePictureUrl`.
- (xXBJXx) Added live tracking, LED, and buzzer commands for supported trackers.
- (xXBJXx) Added buzzer, LED, and live-tracking controls to the VIS 2 card.
- (xXBJXx) Reorganized the VIS 2 card into compact command, location, tracker, and pet sections.
- (xXBJXx) Updated the release tooling and added fixed-version Lerna support for the private npm workspaces.
- (xXBJXx) Rebuilt the adapter configuration for Admin 8 and removed the invalid jsonConfig configuration (#176).
- (xXBJXx) Added the VIS 2 `PetTrackerCard` widget with pet image, Leaflet/OpenStreetMap map, range display, and tracker information.
- (xXBJXx) Added support for Tractive profile images and custom ioBroker images.
- (xXBJXx) Added automatic light and dark theme colors to the VIS 2 widget.
- (xXBJXx) Added configurable map interaction, automatic range fitting, and minimum and maximum zoom.
- (xXBJXx) Switched password storage to ioBroker's server-side AES encryption and automatic migration of older passwords.
- (xXBJXx) Reduced recurring API traffic and added separate update intervals for positions, battery information, and static profile data.
- (xXBJXx) Added adaptive HTTP 429 handling, global request pauses, conservative retries, and cached address lookup.
- (xXBJXx) Migrated linting to ESLint 9 and `@iobroker/eslint-config` (#45).
- (xXBJXx) Added Node.js 24 to the CI test matrix (#116).
- (xXBJXx) Migrated automated npm releases to Trusted Publishing with GitHub OIDC (#169).
- (xXBJXx) Updated repository metadata and schema configuration, superseding maintenance PRs #214, #215, #216, and #291.
- (xXBJXx) Updated dependencies and workspace tooling, superseding PRs #91, #140, #147, #203, #211, #220, #256, #281, #298, #301, and #303.
- (xXBJXx) Updated tests, documentation, and privacy safeguards.

Earlier changes are documented in CHANGELOG_OLD.md.

## License

Copyright (c) 2023-2026 ioBroker Community Developers <iobroker-community-adapters@gmx.de>  
Copyright (c) 2023 xXBJXx <issi.dev.iobroker@gmail.com>

MIT License. See [LICENSE](https://github.com/iobroker-community-adapters/ioBroker.tractive-gps/blob/main/LICENSE).