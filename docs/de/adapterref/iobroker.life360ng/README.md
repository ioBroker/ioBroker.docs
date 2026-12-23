---
chapters: {"pages":{"en/adapterref/iobroker.life360ng/README.md":{"title":{"en":"ioBroker adapter for Life360 (next generation)"},"content":"en/adapterref/iobroker.life360ng/README.md"},"en/adapterref/iobroker.life360ng/docs/en/README.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.life360ng/docs/en/README.md"},"en/adapterref/iobroker.life360ng/docs/en/general.md":{"title":{"en":"Tab: General"},"content":"en/adapterref/iobroker.life360ng/docs/en/general.md"},"en/adapterref/iobroker.life360ng/docs/en/myplaces.md":{"title":{"en":"Tab: My Places"},"content":"en/adapterref/iobroker.life360ng/docs/en/myplaces.md"},"en/adapterref/iobroker.life360ng/docs/en/integration.md":{"title":{"en":"Tab: Integration"},"content":"en/adapterref/iobroker.life360ng/docs/en/integration.md"},"en/adapterref/iobroker.life360ng/docs/en/tracker.md":{"title":{"en":"Tab: Logbook"},"content":"en/adapterref/iobroker.life360ng/docs/en/tracker.md"},"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md":{"title":{"en":"Tab: Map Display"},"content":"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md"},"en/adapterref/iobroker.life360ng/docs/en/notifications.md":{"title":{"en":"Tab: Notifications"},"content":"en/adapterref/iobroker.life360ng/docs/en/notifications.md"},"en/adapterref/iobroker.life360ng/docs/en/advanced.md":{"title":{"en":"Tab: Advanced"},"content":"en/adapterref/iobroker.life360ng/docs/en/advanced.md"},"en/adapterref/iobroker.life360ng/docs/en/help.md":{"title":{"en":"Tab: Help"},"content":"en/adapterref/iobroker.life360ng/docs/en/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.life360ng/README.md
title: ioBroker-Adapter für Life360 (nächste Generation)
hash: AiZlz8fRI5rzz8m7NVqji72C3+ZgW2Ygcvlxz775Xts=
---
![Logo](../../../en/adapterref/iobroker.life360ng/admin/Life360ng.svg)

![Anzahl der Installationen](https://iobroker.live/badges/life360ng-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/life360ng-stable.svg)
![NPM-Version](https://nodei.co/npm/iobroker.life360ng.svg?style=shields&data=v,u,d&color=orange)
![Downloads](https://img.shields.io/npm/dm/iobroker.life360ng.svg)
![COMMUNITY](https://img.shields.io/badge/community%20-ioBroker%20|%20forum-blue.svg)
![MAINTAINER](https://img.shields.io/badge/maintainer-skvarel%20@%20inventwo-yellowgreen.svg)
![KI](https://img.shields.io/badge/ai%20assisted-cursor-blue.svg)
![PayPal-Spende](https://img.shields.io/badge/paypal-donate%20|%20spenden-green.svg)

# ioBroker-Adapter für Life360 (nächste Generation)

---

## Aktualisiert für EU-Nutzer mit moderner tokenbasierter Authentifizierung.

> **Haftungsausschluss:** Dies ist ein inoffizieller, von der Community entwickelter Adapter. Er steht weder in Verbindung mit Life360, Inc. noch wird er von diesem Unternehmen unterstützt. Kostenlos bereitgestellt für die private, nicht kommerzielle Nutzung in der Heimautomatisierung. Die Nutzung erfolgt auf eigene Gefahr. Life360 kann die API jederzeit ohne Vorankündigung deaktivieren oder ändern.

> **Datenschutz:** Alle von Life360 abgerufenen Daten werden ausschließlich auf Ihrem lokalen ioBroker-System gespeichert. Dieser Adapter überträgt **keine** Daten an Dritte oder externe Cloud-Dienste, abgesehen von der Life360-API selbst.

## Beschreibung

Dieser Adapter verbindet sich mit den [Life360](https://www.life360.com)-Cloud-Diensten, um Personen zu verfolgen und die Anwesenheit an definierten Orten zu erkennen. Er ruft Daten zu Kreisen, Mitgliedern und Orten ab und speichert sie als ioBroker-Datenpunkte, die in einem konfigurierbaren Intervall aktualisiert werden.

## Dokumentation

- 🇺🇸 [Dokumentation](/#/docs/adapterref/iobroker.life360ng/docs/en/README.md)
- 🇩🇪 [Dokumentation](https://github.com/inventwo/ioBroker.life360ng/blob/main/docs/de/README.md)

## Konfiguration

### Bearer-Token (für EU-Nutzer erforderlich)

Life360 hat die passwortbasierte Anmeldung für EU-Nutzer deaktiviert. Ein Bearer-Token müssen Sie manuell beschaffen:

1. Öffnen Sie <https://life360.com/login> in Ihrem Browser.
2. Öffnen Sie die Browser-Entwicklertools (**F12**) und wechseln Sie zum Tab **Netzwerk**.
3. Geben Sie Ihre E-Mail-Adresse ein und klicken Sie auf **Weiter**.
4. Geben Sie den Einmalcode ein, der an Ihre E-Mail-Adresse gesendet wurde.
5. Suchen Sie die **POST**-Anfrage mit dem Namen `token` (OPTIONS-Anfragen ignorieren).
6. Kopieren Sie unter **Vorschau** / **Antwort** den Wert von `access_token`.
7. Fügen Sie ihn in das Feld **Bearer-Token** in der Adapter-Konfiguration ein.

> **Hinweis:** Geben Sie das Token OHNE das Wort „Bearer“, OHNE Leerzeichen und OHNE Anführungszeichen ein!!

> **Hinweis:** Tokens sind langlebig (in der Regel mehrere Monate). Ist das Token abgelaufen, zeigt das Adapter-Log einen Verbindungsfehler an. Wiederholen Sie in diesem Fall die oben genannten Schritte, um ein neues Token zu erhalten.

![Token](../../../en/adapterref/iobroker.life360ng/img/readme_anonym.png)

### Meine Orte

Fügen Sie private Orte hinzu, die für die Life360-Cloud-Dienste nicht sichtbar sind. Der Adapter prüft bei jeder Abfrage die Anwesenheit an Ihren eigenen Orten.

- Vergeben Sie einen **Namen** für den Ort.
- Legen Sie die Geoposition fest (Breiten- und Längengrad).
- Legen Sie den Radius in Metern fest.

### Integration

Wählen Sie, welche Life360-Daten verarbeitet werden sollen: Kreise, Orte, Personen.

Unter **Kreise und App-Orte aktualisieren** legen Sie fest, wann der Adapter die Definitionen von Kreisen und Orten aus Life360 neu lädt:

- **Nur beim Neustart der Instanz** (Standard)
- **Alle X Stunden** (konfigurierbar)
- **Einmal täglich**

Die Standorte der Personen werden bei jeder Abfrage weiterhin aktualisiert. Nach Änderungen an Kreisen oder Orten in der Life360-App starten Sie die Instanz neu (Startmodus) oder warten Sie die nächste automatische Aktualisierung ab.

### Standortverfolgung

Aktivieren Sie die Standortverfolgung, um den Personen-Datenpunkten Geopositionsdetails (Breitengrad, Längengrad, `locationName`) hinzuzufügen.

## Hinweise zur Migration / Aktualisierung

### Aktualisierung von 1.0.x auf 1.1.0

Die interne Objekthierarchie wurde umstrukturiert, damit sie den Objekttyp-Regeln von ioBroker entspricht.

**Führen Sie nach der Aktualisierung bitte folgende Schritte aus:**

1. Stoppen Sie die Adapter-Instanz.
2. Löschen Sie alle Objekte des Adapters (in ioBroker-Admin: Objekte → life360ng.0 → Alle löschen).
3. Starten Sie die Adapter-Instanz wieder.
4. Alle Datenpunkte werden automatisch neu angelegt.

> ⚠️ Ihre vorhandenen Skripte und Automatisierungen müssen **nicht** geändert werden – alle Datenpunkt-IDs bleiben gleich.

## Staaten

### circles

Life360-Kreise mit den zugehörigen Orten und der Anwesenheit der Mitglieder.

| Zustand                                              | Typ       | Beschreibung                                                   |
| ---------------------------------------------------- | --------- | -------------------------------------------------------------- |
| `circles.<id>.name`                                  | Text      | Kreisname (z. B. `Family skvarel`)                             |
| `circles.<id>.id`                                    | Text      | Kreis-UUID                                                     |
| `circles.<id>.memberCount`                           | Wert      | Anzahl der Kreismitglieder _(kann null sein)_                  |
| `circles.<id>.createdAt`                             | Datum     | Erstellungsdatum des Kreises                                   |
| `circles.<id>.timestamp`                             | Datum     | Letzte Datenaktualisierung                                     |
| `circles.<id>.places.<placeId>.<memberId>.isPresent` | Indikator | Mitglied ist an diesem Ort anwesend                            |
| `circles.<id>.places.<placeId>.membersPresent`       | Wert      | Anzahl der Mitglieder, die sich aktuell an diesem Ort befinden |

### Info

| Zustand           | Typ             | Beschreibung                            |
| ----------------- | --------------- | --------------------------------------- |
| `info.connection` | boolescher Wert | `true` bei Verbindung zur Life360-Cloud |

### myplaces

Eigene Orte, die in der Adapter-Konfiguration definiert werden (nicht mit der Life360-Cloud synchronisiert).
Struktur: `myplaces.<placeName>.<memberName>.*`

| Zustand                                    | Typ                 | Beschreibung                                            |
| ------------------------------------------ | ------------------- | ------------------------------------------------------- |
| `myplaces.<place>.<member>.distance`       | value.distance      | Entfernung zum Mittelpunkt des Ortes in Metern          |
| `myplaces.<place>.<member>.isPresent`      | Indikator           | Mitglied befindet sich innerhalb des Ortsradius         |
| `myplaces.<place>.<member>.startTimestamp` | Datum               | Zeitstempel, wann das Mitglied den Ort betreten hat     |
| `myplaces.<place>.<member>.timestamp`      | Datum               | Zeitstempel der letzten Prüfung                         |
| `myplaces.<place>.gps-coordinates`         | value.gps           | Mittelpunkt des Ortes als JSON `{"lat":..,"lng":..}`    |
| `myplaces.<place>.latitude`                | value.gps.latitude  | Breitengrad des Ortsmittelpunkts                        |
| `myplaces.<place>.longitude`               | value.gps.longitude | Längengrad des Ortsmittelpunkts                         |
| `myplaces.<place>.members`                 | Liste               | Alle Mitglieder, die gegen diesen Ort geprüft werden    |
| `myplaces.<place>.membersCount`            | Wert                | Gesamtzahl der verfolgten Mitglieder                    |
| `myplaces.<place>.membersPresent`          | Liste               | Namen der Mitglieder, die sich aktuell am Ort befinden  |
| `myplaces.<place>.membersPresentCount`     | Wert                | Anzahl der Mitglieder, die sich aktuell am Ort befinden |
| `myplaces.<place>.radius`                  | Wert                | Konfigurierter Radius in Metern                         |
| `myplaces.<place>.timestamp`               | Datum               | Letzte Datenaktualisierung                              |
| `myplaces.<place>.urlMap`                  | text.url            | OpenStreetMap-Link zum Ort                              |
| `myplaces.<place>.urlMapIframe`            | text.url            | Google-Maps-einbettbare URL                             |

### people

Jedes Mitglied des Life360-Kreises erhält einen eigenen Kanal unter `people.<id>`, wobei `<id>` die Life360-UUID des Mitglieds ist.

| Zustand                         | Typ                           | Beschreibung                                           |
| ------------------------------- | ----------------------------- | ------------------------------------------------------ |
| `people.<id>.avatar`            | text.url                      | URL des Profilbilds                                    |
| `people.<id>.battery`           | value.battery                 | Akkustand in %                                         |
| `people.<id>.createdAt`         | Datum                         | Erstellungsdatum des Kontos                            |
| `people.<id>.disconnected`      | Indikator                     | App ist ausdrücklich getrennt                          |
| `people.<id>.firstName`         | Text                          | Vorname                                                |
| `people.<id>.gps-coordinates`   | value.gps                     | GPS-Position als JSON `{"lat":..,"lng":..}`            |
| `people.<id>.id`                | Text                          | Life360-Mitglieds-UUID                                 |
| `people.<id>.isConnected`       | Indikator.Erreichbar          | App ist verbunden und erreichbar                       |
| `people.<id>.isSharingLocation` | Indikator                     | Standortfreigabe ist aktiv                             |
| `people.<id>.lastName`          | Text                          | Nachname                                               |
| `people.<id>.lastPositionAt`    | Datum                         | Zeitstempel der letzten Positionsaktualisierung        |
| `people.<id>.latitude`          | value.gps.latitude            | Aktueller Breitengrad                                  |
| `people.<id>.locationName`      | Text                          | Aktueller Ortsname (z. B. `Home`)                      |
| `people.<id>.longitude`         | value.gps.longitude           | Aktueller Längengrad                                   |
| `people.<id>.status`            | Text                          | Verbindungsstatus (z. B. `Ok`)                         |
| `people.<id>.timestamp`         | Datum                         | Zeitstempel der letzten Datenaktualisierung            |
| `people.<id>.unreachable`       | indicator.maintenance.unreach | App ist nicht erreichbar (Umkehrung von `isConnected`) |
| `people.<id>.urlMap`            | text.url                      | OpenStreetMap-Link zur aktuellen Position              |
| `people.<id>.urlMapIframe`      | text.url                      | Google-Maps-einbettbare URL                            |
| `people.<id>.urlMapOsmIframe`   | text.url                      | OpenStreetMap-einbettbare URL (iFrame)                 |

> **Hinweis:** `isConnected` gibt an, ob die Life360-App erreichbar ist, während `disconnected` einen ausdrücklichen Trennungszustand anzeigt. Beide können während eines Verbindungsverlusts gleichzeitig `false` sein.

### places

Life360-Orte, die direkt aus der Life360-Cloud synchronisiert werden (in der Life360-App definiert). Diese sind **nur lesbar** und können im Adapter nicht konfiguriert werden.

| Zustand                       | Typ                 | Beschreibung                                         |
| ----------------------------- | ------------------- | ---------------------------------------------------- |
| `places.<id>.name`            | Text                | Ortsname (z. B. `Refugium`)                          |
| `places.<id>.id`              | Text                | Life360-Orts-UUID                                    |
| `places.<id>.circleId`        | Text                | UUID des Kreises, zu dem dieser Ort gehört           |
| `places.<id>.ownerId`         | Text                | UUID des Eigentümers des Ortes                       |
| `places.<id>.gps-coordinates` | value.gps           | Mittelpunkt des Ortes als JSON `{"lat":..,"lng":..}` |
| `places.<id>.latitude`        | value.gps.latitude  | Breitengrad des Ortsmittelpunkts                     |
| `places.<id>.longitude`       | value.gps.longitude | Längengrad des Ortsmittelpunkts                      |
| `places.<id>.radius`          | Wert                | Radius in Metern                                     |
| `places.<id>.timestamp`       | Datum               | Letzte Datenaktualisierung                           |
| `places.<id>.urlMap`          | text.url            | OpenStreetMap-Link zum Ort                           |
| `places.<id>.urlMapIframe`    | text.url            | Google-Maps-einbettbare URL                          |

> **Hinweis:** Für eigene Orte mit Anwesenheitserkennung siehe [myplaces](#myplaces).

> **Life360-Orte nicht verfügbar?** Life360 hat den API-Zugriff auf Cloud-Orte für einige Konten eingeschränkt (insbesondere für kostenlose Konten in der EU). Wenn das Adapter-Log `All place sources returned 0 places` anzeigt, liefert die Life360-API für Ihr Konto keine Ortsdaten mehr. **Workaround:** Definieren Sie Ihre Orte im Tab [My Places](#my-places) - diese funktionieren unabhängig von der Life360-Cloud und bieten dieselbe Anwesenheitserkennung.

### Tracker

Der Adapter enthält einen optionalen GPS-Routenlogger, der die Bewegungen jedes Life360-Mitglieds aufzeichnet und interaktive Leaflet-Karten erzeugt - direkt abrufbar per URL in jedem Browser, in ioBroker Vis oder im Jarvis-Dashboard.

#### So funktioniert es

Bei jedem GPS-Positionsupdate prüft der Tracker, ob die neue Position mindestens **minDistance** Meter vom zuletzt aufgezeichneten Punkt entfernt ist. Falls ja, wird der Punkt an einen GeoJSON-LineString für den aktuellen Tag angehängt. Die vollständige Historie wird in `allTime.geojson` gespeichert, monatliche Sicherungen werden in `currentYear.MM.geojson` geschrieben.

Nach jedem Update wird automatisch eine HTML-Karte (neu) erzeugt und im ioBroker-Dateisystem abgelegt. Sie ist sofort über HTTP erreichbar.

#### Aktivieren des Trackers

1. Öffnen Sie die Adapterkonfiguration.
2. Unter **Tracker / Routenlogger** aktivieren Sie die Aufzeichnung für jede Person.
3. Optional aktivieren Sie für jede Person die **Familienkarte**, um sie in die gemeinsame Familienansicht aufzunehmen.
4. Legen Sie die **Mindestdistanz** (Standard: 20 m) fest, um GPS-Rauschen herauszufiltern.
5. Speichern Sie und starten Sie den Adapter neu.

#### Karten-URLs

Jede Person und die Familiengruppe erhält eine eigene Karten-URL, die als ioBroker-Datenpunkt gespeichert wird:

| Zustand                              | Beschreibung                                                                                  |
| ------------------------------------ | --------------------------------------------------------------------------------------------- |
| `tracker.<Name>.url`                 | Relative URL der individuellen Karte der Person                                               |
| `tracker.<Name>.urlLocal`            | Vollständige URL mit IP-Adresse des ioBroker-Servers und Port des Web-Adapters                |
| `tracker.<Name>.dateFrom`            | Beschreibbar `YYYY-MM-DD` - füllt das Von-Datum der Karte vor und wird als `?from=` angehängt |
| `tracker.<Name>.dateTo`              | Beschreibbar `YYYY-MM-DD` - füllt das Bis-Datum der Karte vor und wird als `?to=` angehängt   |
| `tracker.circle.url`                 | Relative URL der kombinierten Circle-Karte                                                    |
| `tracker.circle.urlLocal`            | Vollständige URL mit IP-Adresse des ioBroker-Servers und Port des Web-Adapters                |
| `tracker.circle.dateFrom` / `dateTo` | Derselbe beschreibbare Datumsbereich für die Circle-Karte                                     |

Das URL-Format lautet:

```
/<namespace>/tracker/<name>.html
/<namespace>/tracker/<name>.html?from=YYYY-MM-DD&to=YYYY-MM-DD
```

Öffnen Sie diese URL in einem beliebigen Browser. Die Karte wird im konfigurierten Abfrageintervall automatisch aktualisiert. Setzen Sie `dateFrom`/`dateTo` aus einem Skript oder Vis, um den sichtbaren Zeitraum zu steuern (z. B. `dateFrom` auf das heutige Datum setzen, wenn eine Wanderung beginnt).

> **Hinweis:** Die Tracker-Karten werden vom [ioBroker-Web-Adapter](https://github.com/ioBroker/ioBroker.web) bereitgestellt. Stellen Sie sicher, dass er installiert und gestartet ist. Der Datenpunkt `urlLocal` wird automatisch aus der IP-Adresse des Servers und dem Port des Web-Adapters (Standard: 8082) gebildet.
>
> Die generierten HTML-, CSS- und JS-Dateien werden im Dateisystem von ioBroker gespeichert und können unter **Admin → Dateien → `life360ng.<instance>/tracker/` ** eingesehen werden.

#### Funktionen der Karte

- **Interaktive Leaflet-Karte** - Verschieben und Zoomen, basierend auf OpenStreetMap
- **Datumsauswahl** - Navigation zwischen allen aufgezeichneten Tagen (vollständige Historie, ohne Begrenzung)
- **Farbcodierte Routen** - jede Person hat eine eigene, konfigurierbare Routenfarbe
- **Start-/Endmarkierungen** - markieren eindeutig die erste und letzte Position des Tages
- **Automatische Aktualisierung** - die Seite lädt sich automatisch neu (Abfrageintervall + 10 s)
- **Familienkarte** - alle aktivierten Personen auf einer gemeinsamen Karte mit Legende
- **Flaggen-Markierungen** - Life360-Orte und eigene benutzerdefinierte Orte (My Places) können als Flaggen auf der Karte angezeigt werden, jeweils mit konfigurierbarer Farbe, Größe und Deckkraft (0,0 = unsichtbar, 1,0 = vollständig sichtbar)

#### Funktionen der Einzelkarte

- **Route-Checkbox:** Jede Einzelpersonenkarte hat eine Checkbox „Route", mit der die Routenanzeige für den gewählten Zeitraum ein- und ausgeschaltet wird. Der Status wird pro Person im Browser gespeichert und bleibt nach einem Neuladen erhalten.
- **Dynamische Datumsauswahl:** Die Datumsbereichsauswahl wird nur angezeigt, wenn die Route aktiviert ist. Ist die Route deaktiviert, wird nur der zuletzt bekannte Punkt angezeigt.
- **Personalisierte Farben:** Die Farbe der Checkbox entspricht der Farbe der Person.
- **Einheitlicher Header:** Die Höhe des Headers bleibt unabhängig vom Status der Checkbox gleich.

#### Tracker-Datenpunkte

##### Konfiguration (`tracker.config.*`)

Alle Farb- und Verhaltenseinstellungen können zur Laufzeit geändert werden - die Karten werden sofort neu gerendert, ohne den Adapter neu zu starten.

| Zustand                  | Typ             | Beschreibung                           |
| ------------------------ | --------------- | -------------------------------------- |
| `tracker.config.enabled` | boolescher Wert | Routenlogger aktivieren / deaktivieren |

##### Daten pro Person (`tracker.<Name>.*`)

| Zustand                                 | Typ                 | Beschreibung                                                           |
| --------------------------------------- | ------------------- | ---------------------------------------------------------------------- |
| `tracker.<Name>.allTime.geojson`        | Zeichenkette (JSON) | Vollständige GeoJSON-Historie (alle Tage)                              |
| `tracker.<Name>.currentYear.MM.geojson` | Zeichenkette (JSON) | Monatliche GeoJSON-Sicherung                                           |
| `tracker.<Name>.mapSize`                | number (KB)         | Dateigröße der erzeugten HTML-Karte                                    |
| `tracker.<Name>.url`                    | text.url            | HTTP-URL der Karte der Person                                          |
| `tracker.<Name>.urlLocal`               | text.url            | HTTP-URL mit IP-Adresse des ioBroker-Servers und Port des Web-Adapters |
| `tracker.<Name>.dateFrom`               | string (YYYY-MM-DD) | Beschreibbar - Von-Datum der Karte / `?from=` in der URL               |
| `tracker.<Name>.dateTo`                 | string (YYYY-MM-DD) | Beschreibbar - Bis-Datum der Karte / `?to=` in der URL                 |

##### Circle-Karte (`tracker.circle.*`)

| Zustand                                 | Typ                 | Beschreibung                                                           |
| --------------------------------------- | ------------------- | ---------------------------------------------------------------------- |
| `tracker.circle.allTime.geojson`        | Zeichenkette (JSON) | Zusammengeführtes GeoJSON aller Circle-Mitglieder                      |
| `tracker.circle.currentYear.MM.geojson` | Zeichenkette (JSON) | Monatliche GeoJSON-Sicherung                                           |
| `tracker.circle.mapSize`                | number (KB)         | Dateigröße der erzeugten HTML-Karte                                    |
| `tracker.circle.url`                    | text.url            | HTTP-URL der kombinierten Circle-Karte                                 |
| `tracker.circle.urlLocal`               | text.url            | HTTP-URL mit IP-Adresse des ioBroker-Servers und Port des Web-Adapters |
| `tracker.circle.dateFrom`               | string (YYYY-MM-DD) | Beschreibbar - Von-Datum der Karte / `?from=` in der URL               |
| `tracker.circle.dateTo`                 | string (YYYY-MM-DD) | Beschreibbar - Bis-Datum der Karte / `?to=` in der URL                 |

#### Einbetten in Vis / Jarvis

Verwenden Sie die Karten-URL in einem **iFrame-Widget** (Vis) oder einer **URL-Kachel** (Jarvis). Binden Sie das iFrame an `urlLocal` (oder `url`), damit Datumsänderungen aus Skripten die eingebettete Karte aktualisieren:

```
/life360ng.0/tracker/<name>.html
/life360ng.0/tracker/<name>.html?from=2026-11-22&to=2026-11-22
```

Die Karte aktualisiert sich selbst - es ist keine zusätzliche Konfiguration nötig.

> **Hinweis:**
>
> - Die vollständige Routenhistorie (`allTime.geojson`) wächst kontinuierlich. Bei einem Abfrageintervall von 60 s und einer Mindestdistanz von 20 m ist mit etwa **1 MB pro Person und Jahr** zu rechnen - das liegt deutlich innerhalb der Dateispeicher-Grenzen von ioBroker.
> - Verwenden Sie **Retention (days)** in der Adapter-Konfiguration, um Daten, die älter als eine bestimmte Anzahl von Tagen sind, automatisch zu entfernen (0 = dauerhaft behalten). Die Bereinigung läuft bei jedem Adapter-Start und einmal täglich.
> - Um die aufgezeichneten Routendaten einer Person manuell zu löschen, aktivieren Sie das Kontrollkästchen **"Clear rec."** in der Personen-Tabelle und speichern die Konfiguration. Der `allTime.geojson` der Person wird auf den zuletzt bekannten Punkt reduziert. Da die Familienkarte aus den individuellen Personendaten erstellt wird, wird sie automatisch ebenfalls aktualisiert. Die monatlichen GeoJSON-Dateien (`currentYear.MM`) bleiben immer unverändert.
> - Die Routenfarben pro Person werden in den Adaptereinstellungen (Reiter Tracker) konfiguriert.

## Unterstützung

Wenn Ihnen unsere Arbeit gefällt und Sie uns unterstützen möchten, freuen wir uns über jede Spende. (Dieser Link führt zu unserem PayPal-Konto und steht in keiner Verbindung zu ioBroker.)

[![Spende](https://github.com/inventwo/ioBroker.life360ng/blob/main/img/support.png)](https://www.paypal.com/donate?hosted_button_id=7W6M3TFZ4W9LW)

## Credits

Dieser Adapter basiert auf der ursprünglichen Arbeit von [MiGoller](https://github.com/MiGoller).<br>
Vielen Dank für die initiale Implementierung und die Idee!
Dieses Repository enthält Optimierungen und weitere Entwicklungen.<br>
Hinweis: Das ursprüngliche [Repository](https://github.com/MiGoller/ioBroker.life360) ist archiviert und wird nicht mehr gepflegt.

## Changelog

<!--
    ### **WORK IN PROGRESS**
-->
### 1.14.0 (2026-12-14)
- (skvarel) Add `people.<id>.unreachable` (role `indicator.maintenance.unreach`, inverse of `isConnected`) for typedetector/vis/iot compatibility (#55)

### 1.13.0 (2026-12-02)
- (skvarel) Tracker map design: optional datapoints for page background, header background and header divider (theme switching, e.g. inventwo widgets; accepts hex and rgb/rgba)

### 1.12.1 (2026-11-26)
- (skvarel) Add HTTPS request timeouts and recover from hung polls after network interruptions; set info.connection false after repeated poll failures (#51)

### 1.12.0 (2026-11-22)
- (skvarel) Configurable refresh for Life360 circles/app places in Integration tab: only on restart (default), every X hours, or once a day (person locations still every poll; reduces Cloudflare 429 on /circles)
- (skvarel) Tracker maps: writable `dateFrom`/`dateTo` states and `?from=&to=` URL params to control the visible day range from scripts/Vis (#11)

### 1.11.9 (2026-11-18)
- (skvarel) Skip Life360 places API calls when places processing is disabled; refresh circles less often in that case (60 min); persist circle IDs across restarts and still fetch members if /circles is rate-limited (fixes #48 follow-ups)

## License

MIT License

Copyright (c) 2026 skvarel <sk@inventwo.com>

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