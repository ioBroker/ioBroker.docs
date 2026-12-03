---
chapters: {"pages":{"en/adapterref/iobroker.life360ng/README.md":{"title":{"en":"ioBroker adapter for Life360 (next generation)"},"content":"en/adapterref/iobroker.life360ng/README.md"},"en/adapterref/iobroker.life360ng/docs/en/README.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.life360ng/docs/en/README.md"},"en/adapterref/iobroker.life360ng/docs/en/general.md":{"title":{"en":"Tab: General"},"content":"en/adapterref/iobroker.life360ng/docs/en/general.md"},"en/adapterref/iobroker.life360ng/docs/en/myplaces.md":{"title":{"en":"Tab: My Places"},"content":"en/adapterref/iobroker.life360ng/docs/en/myplaces.md"},"en/adapterref/iobroker.life360ng/docs/en/integration.md":{"title":{"en":"Tab: Integration"},"content":"en/adapterref/iobroker.life360ng/docs/en/integration.md"},"en/adapterref/iobroker.life360ng/docs/en/tracker.md":{"title":{"en":"Tab: Logbook"},"content":"en/adapterref/iobroker.life360ng/docs/en/tracker.md"},"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md":{"title":{"en":"Tab: Map Display"},"content":"en/adapterref/iobroker.life360ng/docs/en/mapdisplay.md"},"en/adapterref/iobroker.life360ng/docs/en/notifications.md":{"title":{"en":"Tab: Notifications"},"content":"en/adapterref/iobroker.life360ng/docs/en/notifications.md"},"en/adapterref/iobroker.life360ng/docs/en/advanced.md":{"title":{"en":"Tab: Advanced"},"content":"en/adapterref/iobroker.life360ng/docs/en/advanced.md"},"en/adapterref/iobroker.life360ng/docs/en/help.md":{"title":{"en":"Tab: Help"},"content":"en/adapterref/iobroker.life360ng/docs/en/help.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.life360ng/docs/en/tracker.md
title: Registerkarte: Fahrtenbuch
hash: udeGwyVDxDuYVIiWwiLR6GdY1cKtZ5eYmj/wXlGGkj8=
---
![Logo](../../../../../en/adapterref/iobroker.life360ng/admin/Life360ng.svg)

### Die nächste Generation

[zurück zur Startseite](/#/docs/adapterref/iobroker.life360ng/docs/en/README.md)

(ab Version 1.4.0 – nur die neueste Version bietet den vollen Funktionsumfang)

# Tab: Logbuch

## Logbuch- und Kartenfunktionen

Der ioBroker life360ng-Adapter bietet umfassende Logbuch- und Kartenfunktionen für jede verfolgte Person:

- **Einzelkarten für jede Person:** Für jede Person mit aktiviertem Tracking steht eine eigene Karte zur Verfügung, die die zurückgelegten Routen (GeoJSON-basiert) und die aktuelle Position zeigt.
- **Familienkarte:** Zusätzlich zeigt eine Familienkarte die Routen aller aktivierten Personen gemeinsam an.
- **Integrierter Datepicker:** Das Karten-HTML enthält einen Kalender, mit dem Sie einen bestimmten Tag auswählen und die Route für diesen Tag anzeigen können.
- **Flexible Integration:** Karten können direkt im Browser geöffnet oder als iframe in Visualisierungen (z. B. ioBroker VIS) eingebettet werden.
- **Kartendarstellung:** Farben, Routenstil, Ortsmarkierungen und Layout werden im Tab [Kartenanzeige](/#/docs/adapterref/iobroker.life360ng/docs/en/mapdisplay.md) konfiguriert.

Alle Details zu Konfiguration und Nutzung finden Sie unten sowie in der Adapterkonfiguration.

## Verwendung der Personenkarte und der Familienkarte

Der ioBroker life360ng-Adapter bietet zwei Kartentypen zur Visualisierung von Bewegungsdaten:

### 1. Personenkarte

Jede Person mit aktiviertem Tracking erhält eine eigene Karte. Diese Karte zeigt die zurückgelegten Routen als farbige Linien (GeoJSON-basiert) und die aktuellen Positionen an.

- **Aktivierung:** Aktivieren Sie die gewünschte Person im Adapter unter "Tracker" (`enabled`).
- **Eigene Karte:** Die Option `ownMap` steuert, ob für diese Person eine eigene Karte erstellt wird.
- **Zugriff:** Die Karten-URL finden Sie im Objektbaum unter `life360ng.<instance>.tracker.<person>.url`.

### 2. Familienkarte

Die Familienkarte zeigt die Routen aller aktivierten Personen gemeinsam auf einer Karte.

- **Aktivierung:** Mindestens eine Person muss im Tracker die Option `familyMap` aktiviert haben.
- **Zugriff:** Die URL für die Kreiskarte ist unter `life360ng.<instance>.tracker.circle.url` verfügbar.

> Alle Einstellungen zur Darstellung der Karte (Farben, Routenstil, Ortsmarkierungen, Layout) finden Sie im Tab **[Kartenanzeige](/#/docs/adapterref/iobroker.life360ng/docs/en/mapdisplay.md)**.

### 3. Datepicker

Das Karten-HTML enthält einen Datepicker. Damit können Sie einen bestimmten Tag auswählen und die Route für diesen Tag anzeigen. Standardmäßig wird die aktuelle Route angezeigt. Der Datepicker ist besonders nützlich, um Bewegungen an bestimmten Tagen nachzuvollziehen.

**Hinweis:** Die Darstellung kann je nach verwendetem Browser variieren.

#### Standard-Anzeigebereich

Unter **Allgemein → Standardansicht (Tage)** konfigurieren Sie, wie viele Tage standardmäßig angezeigt werden, wenn die Karte geöffnet wird.

| Wert         | Wirkung                              |
| ------------ | ------------------------------------ |
| 1 (Standard) | Nur die heutige Route wird angezeigt |
| 2            | Heute und gestern                    |
| N            | Heute und die N−1 vorherigen Tage    |

Jedes Mal, wenn die Karte geöffnet wird, wird das Startdatum auf heute minus (N−1) Tage gesetzt, basierend auf dem konfigurierten Wert. Eine manuelle Anpassung des Datepickers ändert die Ansicht nur für die aktuelle Sitzung.

#### Steuerung des Datumsbereichs aus ioBroker

Beschreibbare Datenpunkte aktualisieren die Karten-URL, damit Vis/Skripte den sichtbaren Tagesbereich festlegen können:

| Zustand                              | Beschreibung                                           |
| ------------------------------------ | ------------------------------------------------------ |
| `tracker.<person>.dateFrom`          | Von-Datum (`YYYY-MM-DD`) → wird als `?from=` angehängt |
| `tracker.<person>.dateTo`            | Bis-Datum (`YYYY-MM-DD`) → wird als `?to=` angehängt   |
| `tracker.circle.dateFrom` / `dateTo` | Dasselbe gilt für die Kreiskarte                       |

Wenn sich diese Datenpunkte ändern, werden `url` und `urlLocal` neu erstellt. Binden Sie Ihr Vis-iframe an `urlLocal`, damit es den neuen Bereich übernimmt. Leere Werte entfernen die Abfrageparameter, und die Karte greift auf den Standard-Anzeigebereich zurück.

Beispiel: Setzen Sie zu Beginn einer Wanderung `dateFrom` (und optional `dateTo`) auf das heutige Datum - das iframe zeigt dann die heutige Route.

> Die Filterung erfolgt tagesgenau (nicht stündlich). Für "letzte 5 Stunden" setzen Sie `dateFrom` per Skript auf heute; ein echter Filter auf Stundenebene ist derzeit nicht verfügbar.

---

### 4. Hamburger-Menü (☰)

Klicken Sie auf das Symbol ☰ in der oberen rechten Ecke, um das Einstellungsfenster zu öffnen. Die Einstellungen werden pro Karte im Sitzungsspeicher des Browsers gespeichert und bleiben erhalten, bis der Tab geschlossen wird.

| Option                     | Beschreibung                                                                                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Route**                  | Zeigt die zurückgelegte Route als farbige Linie auf der Karte an. Ist Route aktiviert, wird außerdem eine Auswahl für den Datumsbereich angezeigt.                   |
| **Orte**                   | Zeigt Life360-Orte als Flaggen-Markierungen auf der Karte an.                                                                                                        |
| **Radius der Orte**        | Zeigt den konfigurierten Radiuskreis um jeden Life360-Ort an.                                                                                                        |
| **Meine Orte**             | Zeigt benutzerdefinierte Orte (Meine Orte) als Flaggen-Markierungen auf der Karte an.                                                                                |
| **Radius der Meinen Orte** | Zeigt den Radiuskreis um jeden benutzerdefinierten Ort an.                                                                                                           |
| **Tageshervorhebung**      | Aktiviert die interaktive Tageshervorhebung (siehe unten).                                                                                                           |
| **Fußzeile**               | Blendet die Legende unterhalb der Karte ein oder aus.                                                                                                                |
| **Kartengröße**            | Zeigt die aktuellen Kartenabmessungen in der Kopfzeile an.                                                                                                           |
| **Auto-Refresh**           | Lädt die Seite automatisch im konfigurierten Abfrageintervall neu. Standardmäßig aktiviert. Deaktivieren Sie die Option, um die aktuelle Ansicht einzufrieren.       |
| **Live Follow**            | Verschiebt die Karte bei jedem Laden der Seite zur neuesten GPS-Position der ausgewählten Person. Das Aktivieren von Live Follow aktiviert automatisch Auto-Refresh. |
| **↻ Neu laden**            | Lädt die Karte vollständig neu.                                                                                                                                      |

#### Live Follow

Wenn **Live Follow** aktiviert ist, verschiebt sich die Karte nach jeder Aktualisierung der Seite automatisch zur neuesten GPS-Position der verfolgten Person. So können Sie einer Person in Echtzeit folgen, ohne die Karte zu bedienen.

- Das Aktivieren von Live Follow **aktiviert automatisch Auto-Refresh**, damit die Seite regelmäßig neu lädt und neue Positionen übernimmt.
- Das Deaktivieren von Live Follow deaktiviert **nicht** Auto-Refresh - danach werden beide unabhängig voneinander gesteuert.
- In der **Kreiskarte** wird die zu verfolgende Person durch die aktuell fokussierte Person bestimmt (die zuletzt in der Legende angeklickte). Ist kein Fokus gesetzt, folgt die Karte der Person, deren Route angezeigt wird.
- Die verfolgte Position ist der letzte aufgezeichnete GPS-Punkt des ausgewählten Tagesbereichs.

#### Tageshervorhebung

Wenn **Tageshervorhebung** aktiviert ist, können Routen auf der Karte interaktiv hervorgehoben werden:

- **Hover (Mauszeiger über einer Linie):** Die Route dieses Tages wird vorübergehend hervorgehoben - die Linie wird dicker und alle anderen Tage werden ausgeblendet. Wenn Sie den Mauszeiger wegbewegen, kehrt der normale Zustand zurück. Ein Tooltip zeigt das Datum der Route an.
- **Klick auf eine Linie:** Die Hervorhebung ist fixiert. Die Route bleibt aktiv, und ein Popup erscheint mit dem Datum (Personenkarte) bzw. mit Name und Datum (Familienkarte). Ein erneuter Klick auf dieselbe Linie oder auf den Kartenhintergrund hebt die Fixierung wieder auf.
- **Klick auf einen Marker:** Öffnet das Popup für diesen Marker (Start- oder Endpunkt des Tages), ohne die Tageshervorhebung auszulösen.

> **Hinweis:** Sobald eine Route per Klick fixiert ist, wird der Hover-Tooltip auf den Linien unterdrückt - die fixierte Ansicht bleibt unverändert.

> Die generierten HTML-, CSS- und JS-Dateien werden im ioBroker-Dateisystem gespeichert. Sie können sie unter **Admin → Dateien → `life360ng.<instance>/tracker/` ** einsehen und verwalten.

---

## Erläuterung der Punkte und Pins auf den Karten

| Typ            | Grund                |
| -------------- | :------------------- |
| Dunkle Punkte: | Startpunkt des Tages |
| Helle Punkte:  | Endpunkt des Tages   |
| Pin/Marker:    | Aktuelle Position    |

---

## Datenverwaltung

Die Routendaten (`allTime.geojson`) wachsen mit der Zeit. Der Adapter bietet zwei Möglichkeiten, die Dateigrößen im Griff zu behalten:

### Automatische Bereinigung (Aufbewahrungsdauer)

Unter **Allgemein → Aufbewahrung (Tage)** können Sie festlegen, wie viele Tage Routendaten aufbewahrt werden sollen. Ältere Tage werden bei jedem Start des Adapters und einmal täglich automatisch entfernt. Ein Wert von `0` bedeutet eine unbegrenzte Aufbewahrung.

### Manuelle Bereinigung für einzelne Personen

Die **Personentabelle** enthält die Spalte **"Clear rec."**. Aktivieren Sie das Kontrollkästchen für eine Person und speichern Sie die Konfiguration. Die `allTime.geojson` dieser Person wird auf die zuletzt bekannte Position reduziert.

> ⚠️ Da die Familienkarte aus den einzelnen Personendaten erstellt wird, aktualisiert das Löschen der Aufzeichnungen einer Person automatisch auch die Familienkarte.
> Die monatlichen GeoJSON-Dateien (`currentYear.MM`) bleiben davon immer unberührt.