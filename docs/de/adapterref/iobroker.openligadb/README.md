---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openligadb/README.md
title: ioBroker-Adapter zum Abrufen von Fußballspielergebnissen aus OpenLigaDB
hash: b2BwNMXkJv0wqJhU52COnt94gNxYYkp7dRsl8RIvkgA=
---
![Logo](../../../en/adapterref/iobroker.openligadb/admin/openligadb_n.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.openligadb.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.openligadb.svg)
![Anzahl der Installationen](https://iobroker.live/badges/openligadb-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/openligadb-stable.svg)
![nycrc-Konfiguration auf GitHub](https://img.shields.io/nycrc/oweitman/iobroker.openligadb?preferredThreshold=functions)
![NPM](https://nodei.co/npm/iobroker.openligadb.png?downloads=true)

ioBroker-Adapter zum Abrufen von Fußball-Spielergebnissen von OpenLigaDB
## Übersicht
Adapter zum Abrufen von Spieldaten für Fußball oder andere Spiele von `openligadb.de`. Dieser Adapter enthält Widgets, die sowohl in vis-1/2 als auch in Aura funktionieren.

## Konfiguration
Fügen Sie eine Instanz des Adapters hinzu und klicken Sie auf das Schraubenschlüssel-Symbol. Im Formular können Sie die Abkürzung einer Liga und einer Saison hinzufügen.
Die verfügbaren Ligen, Saisons und Abkürzungen finden Sie unter `openligadb.de`. Wenn sich eine Saison über zwei Jahre erstreckt, geben Sie nur das Startjahr ein.

Beispieldaten für 1. German Bundliga sind `shortcut = bl1 season = 2026`

Wenn Sie die Konfiguration gespeichert und geschlossen haben, müssen kurze Zeit später neue Datenpunkte für Ihre Liga und Saison vorhanden sein.

## Widgets
Tatsächlich sind 5 Widgets verfügbar. Bitte geben Sie openligadb in den Widget-Filter ein.
In Aura sind nur die Web-Components-Widgets verfügbar.
In vis-1 sind sowohl Standard-Widgets als auch Web-Components-Widgets verfügbar.
Die Web Components sind jeweils am Suffix "wc" erkennbar.

### Tabelle 4
![Widget-Tabelle 4](../../../en/adapterref/iobroker.openligadb/widgets/openligadb/img/table.png)

Dies ist die klassische Tabellenansicht. Die Tabelle enthält mehrere Spalten.

- MP = Anzahl der gespielten Spiele
- G = Gewinne
- D = Zeichnen
- L = Verluste
- Tordifferenz
- Punkte = Punktestand
- T = Trend

#### Attributtabelle
| Attribute                           | Gruppe                | Beschreibung                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| allmatches | | Wählen Sie den Datenpunkt `allmatches` aus. (Hinweis: Im Legacy-Widget wurde stattdessen `table` verwendet.) Dieser Datenpunkt wird während der Konfiguration erstellt, nachdem eine Liga/Saison erfolgreich eingerichtet wurde. Er enthält alle Spieldaten für die ausgewählte Liga/Saison im JSON-Format. Alle Tabellenansichten (Modi) werden aus diesem Datensatz abgeleitet. |
| mode                                |                       | Legt den Modus der Tabellenansicht fest. Verfügbare Optionen: Gesamt (`1total`), Heim (`2home`), Auswärts (`3away`), Erste Halbzeit (`4round1`), Zweite Halbzeit (`5round2`).                                                                                                                                                                                         |
| mode_binding | | Alternative zu `mode`, gedacht für die dynamische Steuerung über Binding. Akzeptiert dieselben Werte wie `mode`. Wenn ein gültiger Wert angegeben wird, überschreibt er das Attribut `mode`. In der Regel kann dieses Feld leer bleiben. In aura können Sie einen Datenpunkt auswählen. In vis1/2 ist es möglich, einen lokalen_ Datenpunkt zu verwenden. |
| mode_binding                        |                       | Alternative zu `mode`, gedacht für die dynamische Steuerung über ein Binding. Akzeptiert dieselben Werte wie `mode`. Wenn ein gültiger Wert angegeben wird, überschreibt er das Attribut `mode`. In der Regel kann dieses Feld leer bleiben. In Aura können Sie einen Datenpunkt auswählen. In vis1/2 ist es möglich, einen lokalen_Datenpunkt zu verwenden.                                       |
| maxicon                             |                       | Maximale Größe des Team-Icons (gilt sowohl für Breite als auch für Höhe).                                                                                                                                                                                                                                                                          |
| shortname | | Zeigt den Kurznamen des Teams anstelle des vollständigen Teamnamens an, sofern dieser im Datensatz verfügbar ist. |
| highlight | | Hebt Teams hervor, deren Namen mit den angegebenen Begriffen übereinstimmen. Mehrere Begriffe können durch Semikolons getrennt werden (`;`). Übereinstimmungen werden in `<b>`-Tags eingeschlossen. Zusätzliche Formatierungen können über die CSS-Klasse `favorite` oder durch die Definition benutzerdefinierter Klassen pro Hervorhebung angewendet werden (siehe [Hervorhebungsformatierung](#individual-formatting-the-highlights)). |
| filter                              |                       | Filtert die Tabelle nach Teamnamen. Mehrere Filterbegriffe können durch Semikolons getrennt werden (`;`).                                                                                                                                                                                                                                               |
| Filter                              |                       | Filtert die Tabelle nach Teamnamen. Mehrere Filterbegriffe können durch Semikolons (`;`) getrennt werden.                                                                                                                                                                                                                                               |
| iconup,icondn,iconst                | Icons der Attributgruppe | Definiert benutzerdefinierte Symbole für Trendindikatoren (aufwärts, abwärts, stabil).                                                                                                                                                                                                                                                                              |
| lastgamecount in der Attributgruppe | Erweiterte Einstellungen | Begrenzt die Tabellenberechnung auf eine bestimmte Anzahl aktueller Spieltage relativ zum angezeigten Spieltag (`currgameday` oder `showgameday`). Beispiel: `showgameday` = 10 und `lastgamecount` = 5 → nur die Spieltage 6-10 werden berücksichtigt. |
| lastgamecount in der Attributgruppe | Erweiterte Einstellungen | Begrenzt die Tabellenberechnung auf eine bestimmte Anzahl von letzten Spieltagen relativ zum angezeigten Spieltag (`currgameday` oder `showgameday`). Beispiel: `showgameday` = 10 und `lastgamecount` = 5 → es werden nur die Spieltage 6-10 berücksichtigt.                                                                                                       |

**Bemerkungen für Aura:**

Derzeit enthalten die Web-Komponenten in Aura und Vis keinen Dateiauswahldialog. Daher muss der Pfadname manuell eingegeben werden.

Damit das Scrollen innerhalb der Komponente aktiviert werden kann, muss die Einstellung "Klick auf die Komponente" auf "Komponente" gesetzt werden.

**Applies only to web components:**

Die Felder für Symbole akzeptieren auch HTTP(S)-Links, Base64-kodierte Bilder oder reinen SVG-Code.

### Spiele des Gameday v2
![Widget-Spieltag](../../../en/adapterref/iobroker.openligadb/widgets/openligadb/img/gameday.png)

Dieses Widget zeigt den Spieltag an. Je nach Einstellung kann es immer den aktuellen Spieltag, den Spieltag relativ zum aktuellen Spieltag oder einen bestimmten Spieltag anzeigen.
Außerdem lässt sich die Anzahl der angezeigten Spieltage festlegen.

#### Attribut-Spiel der Gametage
| Attribut        | Gruppe            | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| allmatches       |                   | Hier muss ein Datenpunkt mit dem Namen **allmatches** ausgewählt werden. Dieser Datenpunkt wird nach der Konfiguration der Liga/Saison erstellt, sofern die Konfiguration gültig ist. Er enthält alle Spiele und Ergebnisse einer Liga/Saison im JSON-Format. Findet ein Spieltag heute statt, werden das Datum (**todaygameheader**) und das entsprechende Spiel (**todaygame**) mit CSS-Klassen versehen.                               |
| currgameday      |                   | Hier muss ein Datenpunkt namens **currgameday** ausgewählt werden. Dieser Datenpunkt wird nach der Konfiguration von Liga/Saison erstellt, sofern die Konfiguration gültig ist. Sein Wert wird vom Adapter anhand des aktuellen Datums berechnet. Der aktuelle Spieltag wechselt auf halbem Weg zwischen dem letzten Spiel des vorherigen Spieltags und dem ersten Spiel des nächsten Spieltags.                                         |
| maxicon          |                   | Maximale Größe des Team-Icons in x- oder y-Richtung.                                                                                                                                                                                                                                                                                                                                                  |
| shortname        |                   | Zeigt den Kurznamen anstelle des Teamnamens an, sofern er in den bereitgestellten Daten vorhanden ist.                                                                                                                                                                                                                                                                                               |
| showgoals        |                   | Zeigt Informationen zu den Torschützen an.                                                                                                                                                                                                                                                                                                                                                             |
| highlight        |                   | Hier können ein oder mehrere Begriffe eingegeben werden, durch Semikolons (;) getrennt, die hervorgehoben werden sollen. Die Suche erfolgt nur innerhalb der Teamnamen. Passende Namen werden mit HTML-`<b>`-Tags umschlossen. Weitere Formatierungen lassen sich über die CSS-Klasse **"favorite"** anwenden. Außerdem kann pro Hervorhebung eine eigene CSS-Klasse definiert werden. (siehe [Hervorhebungsformatierung](#individual-formatting-the-highlights)). |
| showgameday      | Erweiterte Einstellungen | Wenn dieses Feld leer ist, wird immer der aktuelle Spieltag angezeigt. Wird eine positive Zahl eingegeben, wird der angegebene Spieltag angezeigt (sofern verfügbar). Wird eine negative Zahl eingegeben, wird der Spieltag relativ zum aktuellen angezeigt (z. B. entspricht -1 dem vorherigen Spieltag).                                                                                                             |
| showgamedaycount | Erweiterte Einstellungen | Normalerweise bleibt dieses Feld leer oder enthält 1, d. h., genau ein Spieltag wird angezeigt. Wird eine andere Zahl eingetragen, werden so viele Spieltage angezeigt, beginnend mit der in **showgameday** festgelegten Einstellung.                                                                                                                                                                                 |
| showweekday      | Erweiterte Einstellungen | Zeigt optional den Wochentag vor dem Datum an.                                                                                                                                                                                                                                                                                                                                                       |

**Bemerkungen für Aura:**

Damit das Scrollen innerhalb der Komponente aktiviert werden kann, muss die Einstellung "Klick auf die Komponente" auf "Komponente" gesetzt werden.

#### Benutzerdefiniertes CSS-Styling für Games of Gameday
Bestimmte Elemente der Anzeige wurden mit **CSS-Klassen** markiert, für die sich anschließend nach Wunsch ein bestimmtes Format definieren lässt:

| CSS-Klasse      | Betroffenes Element         | Hinweise                                                                                                                                                |
| --------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| favorite        | Spieltagskopfzeile (Datum/Uhrzeit) | Ermöglicht die Formatierung von Datum und Uhrzeit, wenn das Lieblingsteam an diesem Spieltag spielt. Kann optional mit der CSS-Klasse `todaygameheader` kombiniert werden. |
| favorite        | Teamname                    | Ermöglicht die individuelle Formatierung des Teamnamens.                                                                                                |
| todaygame       | Gesamte Spielzeile          | Wird angewendet, wenn das Spiel am heutigen Tag stattfindet.                                                                                            |
| todaygameheader | Spieltagskopfzeile (Datum/Uhrzeit) | Wird angewendet, wenn das Datum des Spieltags dem aktuellen Tag entspricht. |

##### Beispiel: Anzeige einer Kopfzeile für einen Spieltag (allgemeines Datum)
```css
.oldb-tt tr.favorite {
    color: yellow;
}
```

##### Beispiel-Teamname
```css
.oldb-tt b.favorite {
    color: blue;
}
```

##### Beispielzeile eines Spiels
```css
.oldb-tt .todaygame {
    color: red;
}
```

##### Beispielhafte Anzeige-Überschrift für einen Spieltag (heutiges Datum)
```css
.oldb-tt .todaygameheader {
    color: lightgreen;
}
```

##### Beispiele
###### Beispiele für die Bindung im Attribut showgameday
Dieses Feld kann bei Bedarf auch mithilfe von vis-binding berechnet und befüllt werden.
Beispiele für einen relativ berechneten Spieltag: |

```text
    Previous matchday
    {a:openligadb.0.bl1.2019.currgameday;a-1} or
    Next matchday
    {a:openligadb.0.bl1.2019.currgameday;a+1}
```

Da die Verknüpfung im vis-Bearbeitungsmodus nicht berechnet wird,

Wenn Binding im Bearbeitungsmodus verwendet wird, wird immer der aktuelle Spieltag angezeigt.

### Spiele deiner Lieblingsvereine 2
Dieses Widget zeigt die kommenden Spiele Ihrer Lieblingsmannschaften aus einer oder mehreren Ligen an. Nach Auswahl der Anzahl der anzuzeigenden Ligen wird für jede Liga eine eigene Konfigurationsgruppe angezeigt, in der die folgenden Einstellungen vorgenommen werden können.

Wenn das Spiel heute stattfindet, werden die entsprechenden Spiele (todaygame) mit CSS-Klassen markiert.

#### Attribut
| Attribut        | Gruppe   | Beschreibung                                                                                                                                                                                                                                                                                                                                                    |
| ---------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| leaguecount      | General | Gibt die Anzahl der abzufragenden Ligen an. Für jede Liga wird eine eigene Konfigurationsgruppe angezeigt.   |
| maxicon          | Allgemein | Maximale Größe des Team-Icons in x- oder y-Richtung.                                                                                                                                                                                                                                                                                                      |
| showresult       | Allgemein | Legt fest, ob Übereinstimmungsergebnisse angezeigt werden sollen, sofern verfügbar.                                                                                                                                                                                                                                                                            |
| showabbreviation | Allgemein | Um Spiele aus verschiedenen Ligen zu unterscheiden, kann pro Konfiguration eine eigene Abkürzung festgelegt werden. Diese Option steuert, ob diese Abkürzung angezeigt wird.                                                                                                                                                                                  |
| showweekday      | Allgemein | Zeigt optional den Wochentag vor dem Datum an. Die folgenden Attribute in der Gruppe **League** können sich je nach Wert von **leaguecount** wiederholen.                                                                                                                                                                                                        |
| allmatches       | League  | Hier muss ein Datenpunkt mit dem Namen <b>allmatches</b> ausgewählt werden. Dieser Datenpunkt wird nach der Konfiguration der Liga/Saison erstellt, sofern die Konfiguration gültig ist. Er enthält alle Spiele und Ergebnisse einer Liga/Saison im JSON-Format.                                                                                                                             |
| currgameday      | League  | Ein Datenpunkt namens <b>currgameday</b> muss hier ausgewählt werden. Dieser Datenpunkt wird erstellt, nachdem die Liga/Saison konfiguriert wurde, sofern die Konfiguration gültig ist. Sein Wert wird vom Adapter anhand des aktuellen Datums berechnet. Der aktuelle Spieltag wechselt auf halbem Weg zwischen dem letzten Spiel des vorherigen Spieltags und dem ersten Spiel des nächsten Spieltags. |
| showgameday      | League  | Wenn dieses Feld leer ist, wird der aktuelle Spieltag verwendet. Wenn eine positive Zahl eingegeben wird, wird der angegebene Spieltag verwendet (sofern verfügbar). Wenn eine negative Zahl eingegeben wird, wird der Spieltag relativ zum aktuellen bestimmt (z. B. entspricht -1 dem vorherigen Spieltag).                                                                                 |
| showgamedaycount | League  | Legt fest, wie viele Spieltage angezeigt werden sollen. Wenn das Feld leer bleibt, werden alle verbleibenden Spieltage angezeigt (maximal 9999 Spieltage). Wird eine Zahl eingegeben, werden die Spiele für so viele Spieltage angezeigt, beginnend bei der in **showgameday** festgelegten Einstellung.                                                                                                      |
| Kurzname         | Liga    | Zeigt anstelle des Teamnamens den Kurznamen an, sofern dieser in den bereitgestellten Daten vorhanden ist.                                                                                                                                                                                                                                                    |
| Abkürzung | Liga | Abkürzung, die angezeigt wird, wenn **showabbreviation** aktiviert ist. |
| highlight        | League  | Hier können ein oder mehrere Begriffe eingegeben werden, getrennt durch Semikolons (;), um Lieblingsteams zu kennzeichnen. Die Suche erfolgt nur innerhalb der Teamnamen. Weitere Formatierungen können über die CSS-Klasse <b>"favorite"</b> angewendet werden. Außerdem kann pro Highlight eine eigene CSS-Klasse definiert werden. (siehe [Hervorhebungsformatierung](#individual-formatting-the-highlights) ). |

**Bemerkungen für Aura:**

Damit das Scrollen innerhalb der Komponente aktiviert werden kann, muss die Einstellung "Klick auf die Komponente" auf "Komponente" gesetzt werden.

#### Benutzerdefiniertes CSS-Styling für Spiele der Lieblingsvereine
```css
.todaygame {
    color: red;
}

.todaygameheader {
    color: yellow;
}
```

#### Beispiele für das Spiel "Lieblingsvereine"
##### Beispiele für Bindungen im Attribut `showgameday` für Game of Favorite Clubs
Dieses Feld kann auch mit `vis-binding` berechnet und befüllt werden.

Beispiele für einen relativ berechneten Spieltag:

```css
Previous matchday
{a:openligadb.0.bl1.2019.currgameday;a-1} or
Next matchday
{a:openligadb.0.bl1.2019.currgameday;a+1}
```

Since the binding is not calculated in the vis edit mode, when using binding in edit mode, the current match day is always displayed.

### Pivot-Tabelle 2
Dieses Widget zeigt alle Spiele und Ergebnisse als Pivot-Tabelle an.

#### Attribut-Pivot-Tabelle
| Attribut          | Gruppe   | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| allmatches         | Allgemein | Hier muss ein Datenpunkt namens **allmatches** ausgewählt werden. Dieser Datenpunkt wird nach der Konfiguration der Liga/Saison erstellt, sofern die Konfiguration gültig ist. Er enthält alle Spiele und Ergebnisse einer Liga/Saison im JSON-Format.                                                                                                                                                                     |
| currgameday        | General | Ein Datenpunkt namens **currgameday** muss hier ausgewählt werden. Dieser Datenpunkt wird nach der Konfiguration der Liga/Saison erstellt, sofern die Konfiguration gültig ist. Sein Wert wird vom Adapter anhand des aktuellen Datums berechnet. Der aktuelle Spieltag wechselt auf halbem Weg zwischen dem letzten Spiel des vorherigen Spieltags und dem ersten Spiel des nächsten Spieltags.                                         |
| maxicon            |         | Maximale Größe des Team-Icons in X- oder Y-Richtung.                                                                                                                                                                                                                                                                                                                                                  |
| sort4e             |         | Legt die Sortierkriterien fest, die angewendet werden sollen.                                                                                                                                                                                                                                                                                                                                            |
| shortname          |         | Zeigt den Kurznamen anstelle des Teamnamens an, sofern er in den bereitgestellten Daten vorhanden ist.                                                                                                                                                                                                                                                                                                                   |
| Hervorgehobene am Anfang | | Zeigt hervorgehobene Teams am Anfang der Tabelle an. |
| highlight          |         | Hier können ein oder mehrere Begriffe eingegeben werden, getrennt durch Semikolons (;), die hervorgehoben werden sollen. Die Suche erfolgt nur innerhalb der Teamnamen. Übereinstimmende Namen werden mit HTML `<b>`-Tags umschlossen. Weitere Formatierungen können über die CSS-Klasse **"favorite"** angewendet werden. Zusätzlich kann pro Hervorhebung eine eigene CSS-Klasse definiert werden. (siehe [Hervorhebungsformatierung](#individual-formatting-the-highlights)). |

**Bemerkungen für Aura:**

Damit das Scrollen innerhalb der Komponente aktiviert werden kann, muss die Einstellung "Klick auf die Komponente" auf "Komponente" gesetzt werden.

#### Benutzerdefiniertes CSS-Styling für Pivot-Tabelle
| CSS-Klasse | Betrifft welches Element | Beispiel |
| --------- | ------------------------------------- | ------- |
| Lieblingsstück | Teamnamen, ausgewählt über **Markierung** |         |

#### Pivot-Tabellen-Beispiele
##### Beispiel: Teamname über Markierung ausgewählt
```css
.oldb-tt .favorite {
    color: yellow;
}
```

### Ziel-Getter 2
Dieses Widget zeigt alle Torschützen an.

#### Attribute-Getter
| Attribut     | Gruppe   | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| goalgetters   | General | Ein Datenpunkt mit dem Namen **goalgetters** muss hier ausgewählt werden. Dieser Datenpunkt wird nach der Konfiguration der Liga/Saison erstellt, sofern die Konfiguration gültig ist. Er enthält alle Torschützen der aktuellen Saison.                                                                                                                                                                                          |
| maxcount      |         | Begrenzt die Anzahl der anzuzeigenden Torschützen.                                                                                                                                                                                                                                                                                                                                                       |
| sortorder     |         | Legt die Sortierreihenfolge fest.                                                                                                                                                                                                                                                                                                                                                                        |
| onlyhighlight |         | Zeigt nur Einträge an, die dem Hervorhebungsfilter entsprechen.                                                                                                                                                                                                                                                                                                                                     |
| highlight     |         | Hier können ein oder mehrere Begriffe eingegeben werden, getrennt durch Semikolons (;), die hervorgehoben werden sollen. Die Suche erfolgt nur innerhalb der Spielernamen. Übereinstimmende Namen werden mit HTML `<b>` Tags umschlossen. Eine detailliertere Formatierung kann über die CSS-Klasse **"favorite"** angewendet werden. Zusätzlich kann pro Hervorhebung eine eigene CSS-Klasse definiert werden. (siehe [Hervorhebungsformatierung](#individual-formatting-the-highlights) ). |

**Bemerkungen für Aura:**

Damit das Scrollen innerhalb der Komponente aktiviert werden kann, muss die Einstellung "Klick auf die Komponente" auf "Komponente" gesetzt werden.

### Zusätzliche Informationen zu den Widgets
#### Individual formatting the highlights
In dem Feld `highlight` können Sie verschiedene Teams und benutzerdefinierte CSS-Klassennamen angeben.

```text
vfb[cssvfb];bayern[cssbayern]
```

Definieren Sie diese dann im CSS-Tab von vis. Beachten Sie die CSS-Klassennamen, die in den spitzen Klammern des Filters stehen. Dieselben Regeln gelten für VIS-1 und die Web Component:

```css
.oldb-tt .cssvfb {
    color: red;
}
.oldb-tt .cssbayern {
    color: yellow;
}
```

## Rezepte zur Wiederverwendung
### Tabellenmodus über Schaltflächen steuern
1. Erstellen Sie ein **table v2**-Widget und konfigurieren Sie es, wie in dieser Dokumentation beschrieben.
2. Weisen Sie in den Widget-Einstellungen unter der Gruppe **Sichtbarkeit** Ihren erstellten Datenpunkt zu.
3. Duplizieren Sie dieses Widget und platzieren Sie die Kopien nebeneinander, sodass a

insgesamt **drei Instanzen** sind in der Ansicht vorhanden.

4. Stellen Sie in den Sichtbarkeitseinstellungen jedes Widgets den Wert für die „Condition value“ ein

to one of the following values (one per widget): `total`, `home`, `away`

5. Erstellen Sie ein neues Widget: **Radiobuttons ValueList**

(im Standardpaket von vis enthalten).

6. In diesem Widget wählen Sie unter der Gruppe **General** die von Ihnen erstellte Objekt-ID aus.
7. Geben Sie im Feld <b>Werte</b> Folgendes ein:

`total;home;away` (dieser Wert muss mit den Werten übereinstimmen, die in den Sichtbarkeitseinstellungen der Widgets verwendet werden)

8. Geben Sie im Feld **Texte** Folgendes ein:

`Total;Home;Away`

9. Öffnen Sie die vis-Laufzeitumgebung und testen Sie die Einrichtung.
10. Sobald alles funktioniert, platzieren Sie die Widgets genau übereinander

so that they appear as a single widget.

Dieses Verfahren ist in erster Linie für vis anwendbar. Für aura wurde es nicht im Detail getestet.

### Scrollender Effekt (Lauftext) für eine Widget-Zeile
Das sieht am besten aus, wenn nur eine oder wenige Zeilen angezeigt werden, z. B. im <b>FavGame-Widget</b>.

`#w00000` ist die ID des Widgets, das animiert werden soll.

Expand

```css
#w00000 .oldb-tt {
    max-width: 100vw; /* iOS needs this */
    overflow: hidden;
}

#w00000 .oldb-tt tbody {
    display: inline-block;
    padding-left: 100%;
    animation: marquee 10s linear infinite;
}

/* Make it move */
@keyframes marquee {
    0% {
        transform: translateX(0);
    }
    100% {
        transform: translateX(-100%);
    }
}
```

### Steuern Sie den Spieltag über die +/- -Schaltflächen oder wählen Sie ihn direkt über ein Listenfeld aus
![Steuerelemente](../../../en/adapterref/iobroker.openligadb/widgets/openligadb/img/controlbuttons.png)

Für diese Steuerung muss ein zusätzlicher Datenpunkt vom Typ Zahl angelegt werden.
In diesem Beispiel wurde er javascript.0.bl1.spieltag benannt.

Dank an bommel_030. Die 4 Steuerelemente für den Import finden Sie hier:

Expand

```text
    [{"tpl":"_tplGroup","data":{"members":["w00065","w00066","g00001"],"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","attrCount":"1","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"widgetSet":null,"style":{"top":38.28125,"left":"663px","width":"141px","height":"37px"}},{"tpl":"tplIconInc","data":{"oid":"javascript.0.bl1.spieltag","repeat_delay":"800","repeat_interval":"800","src":"","step":"-1","minmax":"1","text":"-","g_last_change":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"name":"spieltag_minus","g_visibility":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","g_gestures":false,"g_signals":false,"signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false},"style":{"left":"0%","top":"16.22%","background":"#303030","width":"17.73%","height":"67.57%","z-index":"50","font-family":"","background-color":"#303030","font-weight":"bolder","border-width":"2px","border-radius":"10px","box-shadow":"2px 2px 3px rgba(20, 20, 20, 50)","color":"white","border-style":"solid","border-color":"white","font-size":""},"widgetSet":"jqui","grouped":true,"groupName":"w00065"},{"tpl":"tplIconInc","data":{"oid":"javascript.0.bl1.spieltag","repeat_delay":"800","repeat_interval":"800","src":"","step":"+1","minmax":"34","text":"+","gestures-offsetX":0,"gestures-offsetY":"-1","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis.0/VIS/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis.0/VIS/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis.0/VIS/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"g_last_change":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"name":"spieltag_plus","g_visibility":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide"},"style":{"left":"82.27%","top":"16.22%","background":"#303030","width":"17.73%","height":"67.57%","z-index":"50","font-family":"","background-color":"#303030","font-weight":"bolder","border-width":"2px","border-radius":"10px","box-shadow":"2px 2px 3px rgba(20, 20, 20, 50)","color":"white","border-style":"solid","border-color":"white"},"widgetSet":"jqui","grouped":true,"groupName":"w00066"},{"tpl":"_tplGroup","data":{"members":["w00064","w00059"],"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","attrCount":"1","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"widgetSet":null,"style":{"top":"0%","left":"21.99%","width":"56.74%","height":"100%"},"grouped":true,"groupName":"g00001"},{"tpl":"tplJquiSelectList","data":{"oid":"javascript.0.bl1.spieltag","g_fixed":true,"g_visibility":false,"g_css_font_text":true,"g_css_background":true,"g_css_shadow_padding":true,"g_css_border":true,"g_gestures":false,"g_signals":false,"values":"1;2;3;4;5;6;7;8;9;10;11;12;13;14;15;16;17;18;19;20;21;22;23;24;25;26;27;28;29;30;31;32;33;34","texts":"1. Spieltag;2. Spieltag;3. Spieltag;4. Spieltag;5. Spieltag;6. Spieltag;7. Spieltag;8. Spieltag;9. Spieltag;10. Spieltag;11. Spieltag;12. Spieltag;13. Spieltag;14. Spieltag;15. Spieltag;16. Spieltag;17. Spieltag;18. Spieltag;19. Spieltag;20. Spieltag;21. Spieltag;22. Spieltag;23. Spieltag;24. Spieltag;25. Spieltag;26. Spieltag;27. Spieltag;28. Spieltag;29. Spieltag;30. Spieltag;31. Spieltag;32. Spieltag;33. Spieltag;34. Spieltag","height":"150","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"no_style":true,"class":"","lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"open":false,"name":"spieltag_liste","visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide"},"style":{"left":"0%","top":"54.77%","height":"45.95%","width":"100%","background":"","box-shadow":"","border-radius":"5px","padding-left":"","padding-right":"","margin-right":"","color":"","font-weight":"bolder","border-width":"2px","border-style":"solid","border-color":"white","background-color":""},"widgetSet":"jqui","grouped":true,"groupName":"w00064"},{"tpl":"tplIconState","data":{"oid":"javascript.0.bl1.spieltag","g_fixed":true,"g_visibility":false,"g_css_font_text":true,"g_css_background":true,"g_css_shadow_padding":false,"g_css_border":true,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"text":"Heute","invert_icon":false,"value":"{openligadb.0.bl1.2019.currgameday}"},"style":{"left":"0%","top":"0%","color":"white","background":"#303030","font-size":"small","font-weight":"normal","height":"45.95%","border-width":"2px","border-style":"solid","border-color":"white","width":"100%"},"widgetSet":"jqui","grouped":true,"groupName":"w00059"}]
```

### Anzeige bestimmter Eigenschaften, wenn eines Ihrer Lieblingsteams heute spielt
**Beispiel 1** Das HTML-Widget erhält einen grünen Hintergrund, wenn Bayern heute spielt.

Der Binding-Ausdruck wird hier im Feld „background-color“ auf der Registerkarte „CSS Background“ platziert.

```text
    {a:openligadb.0.bl1.2019.currgameday;vis.binds["openligadb"].checkTodayFavorite('openligadb.0.bl1.2019.allmatches','bayern')?'red':'green'}
```

Expand

```text
    [{"tpl":"tplHtml","data":{"g_fixed":false,"g_visibility":false,"g_css_font_text":false,"g_css_background":true,"g_css_shadow_padding":false,"g_css_border":true,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","refreshInterval":"0","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0},"style":{"left":"445px","top":"589px","background":"{a:openligadb.0.bl1.2019.currgameday;vis.binds[\"openligadb\"].checkTodayFavorite('openligadb.0.bl1.2019.allmatches','bayer')?'red':'green'}","width":"70px","height":"70px","border-radius":"10px"},"widgetSet":"basic"}]
```

### Auswahl des Tabellenmodus für das Tabellen-Widget
Dieses HTML-Widget steuert den Modus des Tabellen-Widgets.
Der Datenpunkt, der im folgenden Widget verwendet wird, lautet:

`javascript.0.tablemode`

Dies muss wie folgt an das Attribut `mode_binding` im Tabellen-Widget gebunden werden:

```text
    {javascript.0.tabellemodus}
```

Hier ist der Widget-Code für den Import.

Expand

```text
    [{"tpl":"tplJquiRadioList","data":{"oid":"javascript.0.tabellemodus","g_fixed":true,"g_visibility":false,"g_css_font_text":true,"g_css_background":true,"g_css_shadow_padding":false,"g_css_border":false,"g_gestures":false,"g_signals":false,"g_last_change":false,"visibility-cond":"==","visibility-val":1,"visibility-groups-action":"hide","values":"1total;2home;3away;4round1;5round2","texts":"Gesamt;Heim;Auswärts;Hinrunde;Rückrunde","signals-cond-0":"==","signals-val-0":true,"signals-icon-0":"/vis/signals/lowbattery.png","signals-icon-size-0":0,"signals-blink-0":false,"signals-horz-0":0,"signals-vert-0":0,"signals-hide-edit-0":false,"signals-cond-1":"==","signals-val-1":true,"signals-icon-1":"/vis/signals/lowbattery.png","signals-icon-size-1":0,"signals-blink-1":false,"signals-horz-1":0,"signals-vert-1":0,"signals-hide-edit-1":false,"signals-cond-2":"==","signals-val-2":true,"signals-icon-2":"/vis/signals/lowbattery.png","signals-icon-size-2":0,"signals-blink-2":false,"signals-horz-2":0,"signals-vert-2":0,"signals-hide-edit-2":false,"lc-type":"last-change","lc-is-interval":true,"lc-is-moment":false,"lc-format":"","lc-position-vert":"top","lc-position-horz":"right","lc-offset-vert":0,"lc-offset-horz":0,"lc-font-size":"12px","lc-font-family":"","lc-font-style":"","lc-bkg-color":"","lc-color":"","lc-border-width":"0","lc-border-style":"","lc-border-color":"","lc-border-radius":10,"lc-zindex":0,"class":""},"style":{"left":"54px","top":"356px","background":"black","font-size":"xx-small"},"widgetSet":"jqui"}]
```

## Spezielle Funktionen
### Vis.binds\["openligadb"\].checkTodayFavorite(ObjectID,Favorites)
JavaScript-Funktion, um zu prüfen, ob heute ein Spiel für ein oder mehrere Teams stattfindet. Diese Funktion kann über das vis-Binding verwendet werden. Aufgrund der Anforderungen des Bindings sind einige Dinge zu beachten.

Diese Funktion kann zum Beispiel wie folgt im Binding verwendet werden.

Zu Testzwecken kann die folgende Notation in ein HTML-Widget eingegeben werden. Das Ergebnis ist dann entweder "ja" oder "nein", je nachdem, ob der Suchbegriff heute in den Teamnamen gefunden wurde.

Alle Anführungszeichen (einfach und doppelt) müssen genau so eingegeben werden, wie sie angezeigt werden.

#### Schema
```text
    {a:oid;vis.binds["openligadb"].checkTodayFavorite('oid_allmatches','clubsuche1,clubsuche2')?'ja':'nein'}
```

#### Praxisbeispiel
```text
    {a:openligadb.0.bl1.2024.currgameday;vis.binds["openligadb"].checkTodayFavorite('openligadb.0.bl1.2024.allmatches','bayern')?'ja':'nein'}
```

#### Bedeutung der Parameter
```text
<table><tbody><tr><td>oid</td><td>An arbitrary data point that triggers the update. It is recommended to choose, for example, currgameday,<br>as this is updated simultaneously with allmatches.</td></tr><tr><td>oid_allmatches</td><td>Name of an allmatches data point for the respective league/season.</td></tr><tr><td>clubsuche</td><td>One or more names (can also be partial names), separated by commas (,). Please note:<br>This field corresponds to the highlight field in the widgets. Multiple search terms only need to be separated by commas here, not by semicolons as in the widgets.</td></tr></tbody></table>
```

Die Dokumentation zu den vis-Widgets ist innerhalb von vis oder [Widget-Dokumentation/Deutsch](https://htmlpreview.github.io/?https://github.com/oweitman/ioBroker.openligadb/blob/master/widgets/openligadb/doc.html) verfügbar.

## `sendTo` Befehle
### `getMatchData`
Die Daten von OpenLigaDB nach Liga, Saison und Zeitraum anfordern.

#### Pflichtparameter
| `Parameter` | `Example`          | `Type`   | `Description`                              |
| `league`    | `bl1`              | `string` | `identifier of the league, see openlogadb` |
| `season`    | `2024`             | `string` | `name of the season, see openlogadb`       |
| `datefrom` | `2024-09-01T00:00` | `string` | `date in ISO notation` |
| `datetill` | `2024-09-10T00:00` | `string` | `date in ISO notation` |
| `datetill`  | `2024-09-10T00:00` | `string` | `Datum in ISO-Notation`                     |

#### Beispiel sendTo
```javascript
sendTo(
    'openligadb.0',
    'getMatchData',
    {
        league: 'bl1',
        season: '2024',
        datefrom: '2024-09-01T00:00',
        datetill: '2024-09-10T00:00',
    },
    function (matches) {
        console.log(matches);
    },
);
```

## Todo
- Validierung im Widget, falls der Benutzer nicht den richtigen Datenpunkt auswählt
- Übersetzung
- ~~Dokumentation für neue Widgets Pivottable und Goalgetters~~
- ~~Tabellenmodi um 1. Runde, 2. Runde erweitern~~
- ~~neues Widget mit Pivot-Tabelle der gespielten Spiele~~
- ~~neue Widget-Goal-Getter-Rangliste mit Sortierfunktion~~
- ~~Tabelle um Trendzeichen erweitern (Pfeil nach oben/unten, Punkt bei keiner Änderung)~~
- ~~Tabelle um Berechnung mit den letzten x Spielen erweitern~~
- ~~Tabelle erweitern, um die Rangliste für einen definierten Spieltag zu berechnen~~
- ~~Dokumentations-Adapter / Widget~~
- ~~Problem mit dynamischem "with" der Club-Spalte beheben~~
- ~~neues Widget: nächste x Spiele des Vereins~~
- ~~Widget-Gameday-Einstellung für Start Gameday und Länge (-1,3 = vorherige anzeigen)

Spieltag und 3 Spieltage danach)~~

- ~~Ersatzwert für den Bearbeitungsmodus, wenn showgameday mit Binding gesetzt ist~~
- ~~Lieblingsverein hervorheben~~
- ~~steuerbarer Gameday im Gameday-Widget~~

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
   ### **WORK IN PROGRESS**
-->
### 2.0.0 (2026-12-10)

- add webcomponents for aura

### 1.9.5 (2026-11-16)

- remove 27.x from test matrix
- add old changelog
- update worklfow
- remove word.js
- improve error handling in requests
- update packages

### 1.9.3 (2026-03-29)

- translate widgets
- translate readme
- move widgetscript to dist folder
- remove unused scripts
- release
- fix workflow

### 1.9.1 (2025-08-26)

- test remove node 18,extend to node 24
- fix calcCurrentGameDay if games array is empty

### 1.9.0 (2025-08-04)

- revert to node 18
- move to axios
- use ioUtils
- move to class
- improve currgameday calc if the season didnt start

### 1.8.1 (2025-01-23)

- adjust breakpoints in jsonConfig as a workaround for the new table/card-elements

### 1.8.0 (2024-10-27)

- move widget documentation from html file to readme
- adjust and prove responsive design for jsonconfig
- implement individual color settings for highlite and filters for each widget

### 1.7.0 (2024-09-16)

- fix quotes

### 1.6.0 (2024-09-16)

- reimplement checkTodayFavorite

### 1.5.0 (2024-09-15)

- Addition of a CSS example for the Pivot Table widget
- add `sendTo` command to getMatchData
- remove deprecated widgets
- addition widget option "only logo" to supress the teamname

### 1.4.11 (2024-08-09)

- fix issues from adapter checker

### 1.4.10 (2024-08-02)

- switch to eslint 9
- adjust markdownlint settings to be compatible with prettier

### 1.4.9 (2024-06-13)

- fix if no game exist for team1/team2
- somme prettier changes
- launch config for vscode

### 1.4.8 (2024-06-06)

- release

### 1.4.7 (2024-06-04)

- update dependencies

### 1.4.6 (2024-06-01)

- fix yml structure

### 1.4.5 (2024-06-01)

- fix yml structure

### 1.4.4 (2024-06-01)

- Enable NPM Publish
- Enable dependabot
- fix checks from adapter checker

### 1.4.3 (2024-06-01)

- remove files from eslint check

### 1.4.2 (2024-06-01)

- fix double qoutes
- remove files from eslint check

## License

MIT License

Copyright (c) 2025-2026 <oweitman@gmx.de>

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