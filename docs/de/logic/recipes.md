---
title:       "Rezepte"
lastChanged: "05.12.2026"
---

# Rezepte: fertige Automationen

Licht bei Bewegung, Heizung herunter bei offenem Fenster, eine Nachricht, wenn
die Waschmaschine fertig ist: Solche Automationen braucht fast jeder. Ein
**Rezept** ist eine solche Automation, fertig geschrieben, aber ohne feste
Objekt-IDs. Beim Anlegen wählt man die eigenen Geräte aus, und der Skript-Editor
des [javascript-Adapters](/adapters/javascript) macht daraus ein fertiges Skript.
Programmieren muss man dafür nicht.

!> Rezepte gibt es ab **javascript 10.6.1**, Rezepte in JavaScript und
TypeScript ab **10.7.0**. Ältere Versionen blenden die Rezepte aus, die sie
nicht ausführen können. Solange diese Versionen noch nicht im `stable` stehen,
stellt man in den [Systemeinstellungen](/docs/admin/settings.md) das Repository
auf `latest` um und aktualisiert den Adapter javascript.

## Was ein Rezept ist

Ein Rezept besteht aus einer Automation mit Platzhaltern und einer Liste von
Eingaben: welche Geräte, welche Zeiten, welche Schwellwerte. Beim Anlegen setzt
der Editor die gewählten Geräte und Werte in die Platzhalter ein.

Ein Rezept kann in [Blockly](/docs/logic/blockly.md),
[JavaScript](/docs/logic/javascript.md) oder
[TypeScript](/docs/logic/typescript.md) geschrieben sein. Heraus kommt ein ganz
normales Skript derselben Sprache im Ordner **Rezepte** (`script.js.Rezepte.*`).
Es lässt sich ansehen, ändern, umbenennen und verschieben wie jedes andere
Skript. Eine eigene Laufzeit gibt es nicht, der javascript-Adapter führt es aus
wie alle anderen Skripte.

Die Rezepte stammen aus dem Katalog
[ioBroker.recipes](https://github.com/ioBroker/ioBroker.recipes) auf GitHub. In
der Liste steht neben jedem Rezept, in welcher Sprache es geschrieben ist.
Bisher sind die Rezepte im Katalog in Blockly geschrieben, bis auf ein erstes
Beispiel in TypeScript. Bei einem Blockly-Rezept sieht man vor dem Anlegen auch
das JavaScript, das aus den Blöcken entsteht.

## Ein Rezept anwenden

Begonnen wird wie bei jedem neuen Skript, mit dem **Plus** im Skript-Editor.
Über den Kacheln für Regeln, Blockly, JavaScript und TypeScript steht die Zeile
*Oder mit einer fertigen Automation beginnen und die eigenen Geräte wählen* und
rechts daneben die Schaltfläche **Rezepte ansehen**.

<img src="media/rezepte_neu.webp" width="900" alt="Der Dialog für ein neues Skript mit der Schaltfläche Rezepte ansehen" />

### 1. Rezept wählen

Links steht die Liste der Rezepte mit einer Suche und Schlagwörtern wie
*licht*, *fenster* oder *energie*. Rechts stehen zum gewählten Rezept die
Beschreibung, die Eingaben, die gleich gebraucht werden, und eine Vorschau der
Blöcke oder, bei einem Rezept in JavaScript oder TypeScript, des Codes.

<img src="media/rezepte_waehlen.webp" width="900" alt="Die Liste der Rezepte mit Beschreibung und Vorschau" />

Bei einem Rezept in JavaScript oder TypeScript steht in der Vorschau noch der
Name der Eingabe, wo später das eigene Gerät steht.

<img src="media/rezepte_code.webp" width="900" alt="Ein Rezept in TypeScript mit dem Code in der Vorschau" />

### 2. Geräte zuordnen

Für eine Geräte-Eingabe bietet die Liste nur passende Geräte an, nach Räumen
sortiert. Erkannt werden sie über die Rollen der Datenpunkte, genauso wie in den
anderen Gerätelisten von ioBroker. Beim Rezept *Licht bei Bewegung* erscheinen
bei den Lampen deshalb nur Lampen und Dimmer, beim Bewegungsmelder nur
Bewegungsmelder. Neben jedem Gerät steht sein Typ.

<img src="media/rezepte_geraete.webp" width="900" alt="Zuordnung der Geräte, nach Räumen sortiert und mit Gerätetyp" />

Manche Eingaben sind kein Gerät, sondern ein einzelner Datenpunkt, etwa die
Leistung einer Waschmaschine. Dafür öffnet sich die Objektauswahl, bereits nach
passender Rolle und passendem Typ gefiltert. Zeiten, Schwellwerte und Texte
haben Vorgaben, die man übernehmen oder ändern kann. Unten links steht, was noch
fehlt, bevor es weitergeht.

?> Damit die passenden Geräte erscheinen, müssen ihre Datenpunkte sinnvolle
[Rollen](/docs/basics/roles.md) haben. Die Sortierung nach Räumen kommt aus den
[Kategorien](/docs/basics/enums.md).

### 3. Prüfen und anlegen

Der letzte Schritt zeigt das Skript mit den gewählten Geräten: bei Blockly die
fertigen Blöcke und darunter zum Aufklappen das erzeugte JavaScript, bei
JavaScript und TypeScript den fertigen Code. **Anlegen** speichert das Skript im
Ordner `Rezepte` und startet es auf Wunsch sofort.

<img src="media/rezepte_pruefen.webp" width="900" alt="Vorschau der fertigen Blöcke vor dem Anlegen" />

Das Rezept berücksichtigt dabei die Art des Geräts: Ein Dimmer bekommt zum
Beispiel eine Helligkeit von 100 Prozent, eine schaltbare Lampe ein *wahr*.

### Das fertige Skript

Das Skript sieht aus wie jedes andere Skript seiner Sprache. Ein Hinweis darüber
zeigt, aus welchem Rezept und welcher Version es stammt.

<img src="media/rezepte_skript.webp" width="900" alt="Ein aus einem Rezept angelegtes Blockly-Skript mit Hinweis auf das Rezept" />

Im Objekt des Skripts merkt sich der Editor unter `common.recipe`, woraus es
entstanden ist: Name und Version des Rezepts, die IDs der gewählten Geräte, die
eingestellten Werte und eine Prüfsumme (SHA-256) des erzeugten Codes: bei
Blockly des JavaScripts aus den Blöcken, bei JavaScript und TypeScript des
ganzen Skripts. An der Prüfsumme erkennt er später, ob das Skript von Hand
geändert wurde.

## Updates

Hat der Katalog eine neuere Version eines Rezepts, erscheint über dem Skript ein
Hinweis mit der Schaltfläche **Aktualisieren**.

<img src="media/rezepte_update_hinweis.webp" width="900" alt="Hinweis auf eine neuere Version des Rezepts über dem Skript" />

Das Update erzeugt das Skript mit den gespeicherten Einstellungen neu. Die
Geräte müssen also nicht wieder gewählt werden, nur Eingaben, die die neue
Version zusätzlich braucht, werden abgefragt. Vor dem Speichern zeigt ein
Vergleich, was sich ändert.

<img src="media/rezepte_update.webp" width="900" alt="Vergleich vor dem Update mit Warnung vor verlorenen eigenen Änderungen" />

!> Wurde das Skript nach dem Anlegen von Hand geändert, gehen diese Änderungen
beim Update verloren. Der Dialog warnt davor. Wer seine Änderungen behalten
möchte, wählt stattdessen **Abkoppeln**: Das Skript bleibt dann, wie es ist,
bekommt aber keine Updates mehr aus dem Katalog.

## Was im Katalog steht

Bisher enthält der Katalog diese Rezepte, die ersten acht in Blockly:

| Rezept | Was es tut |
|---|---|
| Licht bei Bewegung | Schaltet Lampen bei Bewegung ein und nach einer Wartezeit ohne Bewegung wieder aus, auf Wunsch nur bei Dunkelheit. Ausgeschaltet wird nur, was das Rezept selbst eingeschaltet hat. |
| Treppenhauslicht | Ein Taster schaltet die Lampen für eine eingestellte Zeit ein, ein erneuter Druck startet die Zeit neu. |
| Rollläden nach Sonne | Öffnet morgens mit der Sonne, aber nicht vor einer eingestellten Uhrzeit, und schließt abends bei Sonnenuntergang. |
| Heizung absenken bei offenem Fenster | Senkt die Solltemperatur, wenn ein Fenster oder eine Tür zu lange offen ist, und stellt danach die vorherige Temperatur wieder her. |
| Fenster zu lange offen | Meldet jedes Fenster und jede Tür, die länger als eingestellt offen ist. Gekippt zählt als offen. |
| Waschmaschine ist fertig | Meldet, wenn die Leistung nach dem Waschen eine Weile unter einer Schwelle bleibt. |
| Einschalten bei PV-Überschuss | Schaltet eine Steckdose ein, wenn die Photovoltaik genug einspeist, und wieder aus, wenn der Überschuss fehlt. Schaltet nur aus, was es selbst eingeschaltet hat, und bemerkt, wenn jemand die Steckdose von Hand ausschaltet. |
| Wassermelder | Warnt bei Wasser und schaltet auf Wunsch Steckdosen ab, etwa von Waschmaschine oder Pumpe. |
| Durchschnittstemperatur | Schreibt den Durchschnitt mehrerer Temperatursensoren in einen Datenpunkt, zum Beispiel unter `0_userdata.0`, sobald sich einer davon ändert. Thermostate zählen mit ihrer gemessenen Temperatur, Sensoren ohne Wert zählen nicht mit. In TypeScript geschrieben, braucht javascript 10.7.0. |

Meldungen schreiben die Rezepte ins Log und, wenn ein Datenpunkt angegeben ist,
auch dorthin, zum Beispiel nach `telegram.0.communicate.response`. So kommt die
Nachricht direkt aufs Telefon.

## Eine eigene Automation als Rezept teilen

Ein Blockly-, JavaScript- oder TypeScript-Skript lässt sich als Rezept
exportieren. Dafür gibt es in der Werkzeugleiste des Skripts das Symbol **Als
Rezept exportieren**.

<img src="media/rezepte_export.webp" width="900" alt="Der Dialog Als Rezept exportieren" />

Der Dialog listet alle Datenpunkte, die das Skript verwendet. Für jeden wird
entschieden, ob er zu einer Eingabe wird. Gehört ein Datenpunkt zu einem
erkannten Gerät, schlägt der Dialog das Gerät mit seinem Typ vor, sonst wird er
eine einfache Datenpunkt-Eingabe. Dazu kommen Titel und Beschreibung auf
Englisch und Deutsch und der eigene GitHub-Benutzername. **Herunterladen**
speichert das Rezept als JSON-Datei.

Bei JavaScript und TypeScript sucht der Export die IDs in Texten in
Anführungszeichen (`'...'` oder `"..."`), nicht in Kommentaren. Eine gewählte ID
wird samt Anführungszeichen durch einen Platzhalter ersetzt. Beim Anlegen wird
jeder Platzhalter im Code wieder zu einem vollständigen Wert: eine ID zu einem
Text mit Anführungszeichen (`"hm-rpc.0.ABC.1.STATE"`), eine Zahl zu einer Zahl,
ein Schalter zu `true` oder `false`. Ein solches Rezept besteht aus zwei Dateien,
die einzeln heruntergeladen werden: `<id>.json` mit Texten und Eingaben und
`<id>.js` oder `<id>.ts` mit dem Code.

<img src="media/rezepte_export_code.webp" width="900" alt="Ein TypeScript-Skript als Rezept exportieren, mit zwei Dateien zum Herunterladen" />

Wer den Code danach von Hand anpasst, schreibt einen Platzhalter deshalb ohne
Anführungszeichen:

```js
const motion = {{motion.ACTUAL}};   // wird zu: const motion = "hm-rpc.0.ABC.1.STATE";
const delay = {{delay}} * 1000;     // wird zu: const delay = 120 * 1000;
```

`'{{motion.ACTUAL}}'` oder ein Platzhalter in einem Template-String ergäbe einen
Text mit Anführungszeichen darin, die Prüfung des Katalogs lehnt das ab. Alle
Platzhalter beschreibt die
[README des Katalogs](https://github.com/ioBroker/ioBroker.recipes#platzhalter).

In den Katalog kommt das Rezept über einen Pull Request mit dieser Datei, bei
JavaScript und TypeScript mit beiden Dateien. Wie
das geht, beschreibt die
[CONTRIBUTING.md des Katalogs](https://github.com/ioBroker/ioBroker.recipes/blob/main/CONTRIBUTING.md#deutsch).
Ein GitHub-Konto ist dafür nötig. Die Rezepte im Katalog stehen unter der
MIT-Lizenz.

Damit ein Rezept auch bei anderen läuft, gelten ein paar Regeln:

* Jede Objekt-ID kommt aus einer Eingabe, keine steht fest im Skript.
* Gestartete Timer werden wieder gestoppt oder ersetzt, damit sie sich nicht
  anhäufen.
* Das Skript hängt weder von Datenpunkten ab, die es selbst anlegt, noch von
  anderen Skripten.
* Texte, die der Nutzer sieht, kommen aus einer Text-Eingabe, damit sie sich
  übersetzen lassen.
* Werte werden mit *Zustandswert nehmen* gelesen, nicht mit *Wert vom Objekt
  ID*. Letzteres scheitert, wenn die javascript-Instanz beim Start nicht alle
  Datenpunkte abonniert. Im Code entspricht dem `await getStateAsync(id)` oder
  `getState(id, callback)`, nicht `getState(id).val`.
* In einem Blockly-Rezept sind Bausteine mit freiem Code, also `exec` und
  Funktionen mit eigenem JavaScript, nicht erlaubt. Wer Code braucht, schreibt
  das Rezept in JavaScript oder TypeScript.

Vieles davon prüft der Katalog nach dem Öffnen des Pull Requests automatisch,
bei JavaScript und TypeScript auch die Syntax des fertig ausgefüllten Codes.
Die Typen eines TypeScript-Rezepts prüft er nicht, das zeigt erst der Test in
ioBroker.
Den Rest sieht sich ein Maintainer an: ob das Rezept mit allen erlaubten
Gerätetypen funktioniert, nur tut, was die Beschreibung sagt, keine
Endlosschleifen oder sich stapelnden Timer enthält und allgemein genug für alle
ist. Im Pull Request sollte stehen, mit welchen Geräten getestet wurde.

JavaScript und TypeScript dürfen jede Funktion der Skript-API nutzen, verboten
ist keine. Deshalb liest der Maintainer den Code: Er muss lesbar sein, also
nicht minifiziert und nicht erst zur Laufzeit geladen oder zusammengebaut.
Befehle mit `exec`, Zugriffe auf Dateien und Anfragen an andere Server gehören
nur hinein, wenn die Beschreibung sagt, warum.

Wer ein bestehendes Rezept verbessert, erhöht dessen Version. Alle, die es
nutzen, bekommen das Update dann wie oben beschrieben angeboten.

## Gut zu wissen

* **Katalog:** Die Adresse steht in den Einstellungen der javascript-Instanz
  unter **Katalog der Rezepte**. Leer bedeutet der offizielle Katalog. Hier
  lässt sich auch die Adresse eines anderen Katalogs eintragen.
* **Ohne Internet:** Der Adapter hält den Katalog eine Stunde im Speicher und
  speichert die zuletzt geladene Fassung. Ist der Katalog nicht erreichbar,
  zeigt der Editor diese Fassung.
* **Versionen:** Rezepte, die eine neuere Version des javascript-Adapters
  brauchen, werden ausgeblendet. Vor 10.7.0 sind das alle Rezepte in
  JavaScript und TypeScript.

Die ausführliche Beschreibung steht in der Dokumentation des Adapters:
[Rezepte: fertige Automationen](https://github.com/ioBroker/ioBroker.javascript/blob/master/docs/de/recipes.md).
