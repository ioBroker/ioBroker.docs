---
title:       "Kategorien"
lastChanged: "05.12.2026"
---

# Reiter Kategorien

Kategorien ordnen Datenpunkte nach **Räumen** und **Funktionen**. Ein Datenpunkt
kann in beiden stehen: das Deckenlicht im Wohnzimmer gehört zum Raum
*Wohnzimmer* und zur Funktion *Licht*.

?> Dieser Reiter hieß früher **Aufzählungen**. Intern heißen die Objekte
weiterhin `enum.rooms.*` und `enum.functions.*`.

Der Nutzen liegt bei allem, was darauf aufbaut: Visualisierungen, Sprachsteuerung
über Alexa oder Google Home und Skripte greifen darüber auf Gruppen von Geräten
zu. „Schalte das Licht im Wohnzimmer aus" funktioniert nur, wenn Raum und
Funktion gepflegt sind.

Oben im Reiter stehen drei Bereiche:

| Bereich | Wofür |
|---|---|
| **Kategorien** | Räume und Funktionen anlegen, umbenennen und ihre Mitglieder pflegen |
| **Zuordnung** | eine Tabelle aller erkannten Geräte, um Lücken zu schließen |
| **Assistent** | die Ersteinrichtung in fünf Schritten |

## Kategorien

### Funktionen

<img src="media/admin_kategorien_funktionen.webp" alt="Der Bereich Kategorien mit den Funktionen" width="900" />

Links steht die Liste der Kategorien, die Zahl dahinter nennt die Zahl der
Mitglieder. Rechts stehen die Mitglieder der gewählten Kategorie: oben das Gerät
oder der Kanal, darunter eingerückt die Datenpunkte. Am rechten Rand jeder Zeile
zeigen kleine Schilder, in welchen anderen Kategorien der Eintrag noch steht, das
**X** entfernt ihn aus der aktuellen.

Über der Liste sitzen ein **Filter** und ein **+**, das eine neue Kategorie
anlegt. Über den Mitgliedern stehen der interne Name der Kategorie, etwa
`enum.functions.Aktor`, und die Schaltflächen:

| Schaltfläche | Wirkung |
|---|---|
| **Objekte hinzufügen** | öffnet die Auswahl und nimmt mehrere Datenpunkte auf einmal auf |
| **+** | legt eine untergeordnete Kategorie an |
| Stift | ändert Name, Symbol und Farbe |
| Blätter | dupliziert die Kategorie |
| Papierkorb | löscht sie, die Datenpunkte selbst bleiben |

### Räume

<img src="media/admin_kategorien_raeume.webp" alt="Der Bereich Kategorien mit den Raeumen" width="900" />

Die Räume funktionieren genauso. Der farbige Balken links am Eintrag ist die
Farbe der Kategorie, sie macht lange Listen übersichtlich.

Räume dürfen verschachtelt werden: *Erdgeschoss* kann *Wohnzimmer* und *Küche*
enthalten. Die eingerückten Einträge in der Liste zeigen diese Ebenen.

### Die Objektliste

<img src="media/admin_kategorien_objektliste.webp" alt="Die ausgeklappte Objektliste neben den Kategorien" width="900" />

Am rechten Rand liegt die **Objektliste** als Schublade. Ein Klick auf den
senkrechten Schriftzug klappt sie auf und zeigt den Objektbaum. Von dort lässt
sich ein Eintrag auf eine Kategorie ziehen. Wer viele Datenpunkte auf einmal
zuordnen will, ist mit **Objekte hinzufügen** schneller.

## Zuordnung

<img src="media/admin_kategorien_zuordnung.webp" alt="Der Bereich Zuordnung mit der Tabelle aller Geraete" width="900" />

Dieser Bereich dreht die Sache um: Statt von der Kategorie auszugehen, listet er
alle Geräte und Kanäle auf und zeigt in zwei Spalten, welcher Raum und welche
Funktion daran hängen. Über **+** kommt eine Zuordnung dazu, über das **X** an
einem Schild geht sie weg.

Oben stehen die Werkzeuge, um die Lücken zu finden:

* ein **Filter** für den Namen
* eine Auswahl der **Instanz**, etwa nur `alias.0`
* die Schalter **Alle**, **Ohne Raum** und **Ohne Funktion**, jeweils mit Anzahl
* **Nur erkannte Geräte**, das die Liste auf das beschränkt, was ioBroker als
  Gerät erkannt hat

Der Weg über **Ohne Raum** und **Ohne Funktion** ist der schnellste Weg zu einer
vollständig gepflegten Anlage: die Liste wird abgearbeitet, bis die Zahl auf null
steht.

## Assistent

<img src="media/admin_kategorien_assistent.webp" alt="Der Assistent, Schritt Raeume" width="900" />

Der Assistent richtet Räume und Funktionen in fünf Schritten ein: **Etagen**,
**Räume**, **Funktionen**, **Geräte zuordnen**, **Übersicht**. In den Schritten
Räume und Funktionen stehen fertige Vorschläge als Kacheln bereit, angehakt und
mit *Bereits vorhanden* beschriftet sind die, die es schon gibt. Was fehlt, wird
angeklickt, eigene Namen kommen über **Benutzerdefiniert** dazu.

Etagen sind optional. Für eine Wohnung lässt man sie weg, in einem Haus ist jede
Etage selbst ein Raum, der die Räume dieser Etage enthält. Der Knopf unten rechts
heißt **Anlegen und weiter**, solange etwas Neues ausgewählt ist, sonst nur
**Weiter**. Daran sieht man, ob ein Schritt etwas verändert.

?> Vorhandene Räume und Funktionen bleiben unverändert, der Assistent legt nur an
und ordnet zu. Er eignet sich deshalb auch für eine Anlage, die schon läuft.

### Schritt 4: Geräte zuordnen

Hier passiert die eigentliche Arbeit. Der Schritt zeigt die Geräte und Kanäle
als Tabelle. Darüber stehen ein Suchfeld für Namen, eine Auswahl der Instanz und
die drei Reiter **Alle**, **Ohne Raum** und **Ohne Funktion**, jeweils mit der
Anzahl. Ein Schalter rechts blendet Objekte aus, denen ohnehin nichts
zuzuordnen ist.

<img src="media/admin_kategorien_assistent_geraete.webp" alt="Schritt 4 des Assistenten: Tabelle der Geräte mit Raum, Funktion und erkanntem Typ" width="900" />

Die Spalte **Erkannter Typ** zeigt, was die Typerkennung aus dem Objekt gelesen
hat, etwa Dimmer, Bewegungsmelder oder Jalousie. Dazu schlägt der Assistent die
passende Funktion vor, blau dargestellt. Ein Klick übernimmt sie. Hat das
übergeordnete Gerät schon einen Raum, wird derselbe Raum für seine Kanäle
vorgeschlagen.

Sobald Zeilen angekreuzt sind, erscheint über der Tabelle eine Leiste mit
**Raum setzen**, **Funktion setzen** und **Vorschläge übernehmen**. Damit geht
es am schnellsten:

1. Den Raum ins Suchfeld tippen, wenn er in den IDs vorkommt, zum Beispiel
   „Küche“, in der Kopfzeile alles ankreuzen und **Raum setzen**.
2. Danach den Filter leeren, alles ankreuzen und **Vorschläge übernehmen**.
   Vorher kurz über die Spalte *Erkannter Typ* schauen, denn die Erkennung ist
   gut, aber nicht unfehlbar.

<img src="media/admin_kategorien_assistent_auswahl.webp" alt="Mehrfachauswahl im Assistenten mit den Aktionen Raum setzen, Funktion setzen und Vorschläge übernehmen" width="900" />

Alternativ arbeitet man die Reiter **Ohne Raum** und **Ohne Funktion** leer
oder nimmt sich eine Instanz nach der anderen vor.

!> **Der Assistent speichert sofort.** Jede Zuordnung ist geschrieben, sobald
sie gesetzt ist. Es gibt keinen Speichern-Knopf am Ende, und **Abbrechen**
schließt nur das Fenster, ohne etwas zurückzunehmen. Ein versehentlich gesetzter
Raum lässt sich jederzeit korrigieren, im Assistenten oder oben unter
[Zuordnung](#zuordnung).

Der fünfte Schritt, **Übersicht**, fasst zusammen, was angelegt wurde und wie
viele Objekte jetzt Raum und Funktion haben.

?> Zuordnen lässt sich ein Datenpunkt auch direkt im Reiter
[Objekte](/docs/admin/objects.md) über die
Spalten *Raum* und *Funktion*. Alle Wege ändern dieselben Objekte.

?> Empfohlen ist, Raum und Funktion dem **Kanal** oder dem **Gerät** zuzuordnen.
So arbeitet auch der Assistent, und die Datenpunkte darunter gehören damit
automatisch dazu. Eine Zuordnung direkt am einzelnen **Datenpunkt** funktioniert
ebenfalls, etwa wenn nur ein Wert eines Geräts in einen Raum gehört.
