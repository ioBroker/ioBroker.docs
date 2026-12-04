---
title:       "Funktionspläne (FBD)"
lastChanged: "04.12.2026"
---

# Funktionspläne (FBD)

Ein Funktionsplan ist Logik aus Bausteinen, so wie eine SPS in CFC programmiert
wird: Zeitglieder, Flipflops, Vergleiche und Arithmetik, mit Linien verbunden
und an ioBroker-Datenpunkte angeschlossen. Wer aus der Automatisierungstechnik
kommt, erkennt das sofort wieder. Namen und Verhalten der Bausteine folgen der
Norm IEC 61131-3.

Funktionspläne gehören zum [javascript-Adapter](/adapters/javascript), ab
Version **10.4.0**. Beim Speichern wird der Plan in JavaScript übersetzt und
läuft wie jedes andere Skript dieses Adapters.

<img src="media/fbd_editor.webp" width="900" alt="Ein Funktionsplan im Editor mit Palette, Fläche und Eigenschaften" />

## Wofür sich ein Plan eignet

Ein Funktionsplan ist für Logik gedacht, die dauerhaft läuft: Verzögerungen,
Selbsthaltungen, Schwellwerte, Regelungen. Wer nur auf ein einzelnes Ereignis
reagieren will, ist mit [Blockly](/docs/logic/blockly.md) oder den Regeln meist
schneller am Ziel. Einen Überblick über alle Wege gibt
[Logik & Automatisierung](/docs/logic/README.md).

!> Ein Plan läuft in einem ioBroker-Skript, ohne Echtzeitgarantie. Für
sicherheitsgerichtete Funktionen ist er nicht geeignet. Der Zustand der
Bausteine, etwa ein Zählerstand, bleibt über einen Neustart des Skripts nicht
erhalten.

## Einen Plan anlegen

Im Reiter *Skripte* ein neues Skript anlegen und **Funktionsplan** wählen. Der
Editor hat drei Bereiche:

* **Palette** (links): die Bausteine nach Kategorien, mit Suche. Ein Baustein
  wird auf die Fläche gezogen oder angeklickt. Daneben stehen die Reiter
  **Variablen** (die Datenpunkte, die der Plan liest und schreibt) und
  **Favoriten**.
* **Fläche** (Mitte): Ein Ausgang rechts am Baustein wird mit einem Eingang links
  an einem anderen verbunden. Nur passende Typen lassen sich verbinden, die
  Farbe eines Anschlusses zeigt seinen Typ.
* **Eigenschaften** (rechts): die Einstellungen des gewählten Bausteins. Bei
  Zeitgliedern, Flipflops und Regelungsbausteinen zeigt eine Vorschau ein
  Zeitdiagramm. Der Reiter **Dokumentation** beschreibt jeden Baustein und seine
  Anschlüsse.

Nicht verbundene Eingänge lassen sich direkt im Baustein ändern. Probleme stehen
unten auf der Fläche. Ein Plan mit Fehlern lässt sich speichern, sein Skript
läuft aber nicht und meldet die Fehler im Protokoll. Die Schaltfläche
**FBD → JS** zeigt den erzeugten Code.

Über der Fläche stehen Zoom, **Automatisch anordnen** (stellt die Bausteine
entlang des Datenflusses auf), **Im Plan suchen** (`Strg+F`), das Raster und die
Wahl zwischen geschwungenen und rechtwinkligen Linien. Rückgängig, Kopieren und
Einfügen funktionieren wie gewohnt, auch zwischen zwei Plänen.

## Die Bausteine

| Kategorie | Bausteine |
|---|---|
| ioBroker | `STATE_IN`, `STATE_OUT`, `CONST` |
| Logik | `AND`, `OR`, `XOR`, `NOT` |
| Speicher | `RS`, `SR`, `R_TRIG`, `F_TRIG` |
| Zeit | `TON`, `TOF`, `TP`, `BLINK` |
| Zähler | `CTU`, `CTD`, `CTUD` |
| Vergleich | `GT`, `GE`, `LT`, `LE`, `EQ`, `NE` |
| Auswahl | `SEL`, `MUX`, `LIMIT` |
| Arithmetik | `ADD`, `SUB`, `MUL`, `DIV`, `MIN`, `MAX`, `ROUND` |
| Umwandlung | `TO_BOOL`, `TO_INT`, `TO_REAL`, `TO_TIME`, `TO_STRING`, `CONCAT` |
| Regelung | `HYST`, `RAMP`, `PT1`, `PID`, `CHARCURVE` |
| Kalender | `CLOCK`, `TIMEWINDOW`, `SCHEDULE`, `ASTRO` |
| Meldungen | `LOG`, `NOTIFY`, `SENDTO` |
| Experte | `JS` |

Ein paar Hinweise zu den wichtigsten:

* **`STATE_IN`** liest einen Datenpunkt und wandelt ihn in den gewählten Typ.
  **`STATE_OUT`** schreibt einen Datenpunkt, aber nur, wenn sich der Wert
  ändert. Ändert jemand anderes den Datenpunkt, etwa von Hand oder aus vis,
  bleibt er so, bis sich der Wert im Plan ändert. Wer das wie bei einer SPS
  korrigiert haben möchte, schaltet **Wert zurückschreiben** ein.
* **Zeiten** werden wie `500ms`, `2s`, `1m30s` oder `T#2s` eingegeben,
  Uhrzeiten wie `08:30`.
* **`SCHEDULE`** nimmt ein Cron-Muster, etwa `0 8 * * 1-5` für 8:00 Uhr an
  Werktagen. **`ASTRO`** arbeitet mit Sonnenereignissen und braucht dafür die
  Position aus den Einstellungen des javascript-Adapters.
* **`PID`**, **`HYST`** und **`CHARCURVE`** decken die üblichen Regelungen ab,
  zum Beispiel eine Heizkurve mit `CHARCURVE`.
* **`LOG`**, **`NOTIFY`** und **`SENDTO`** schreiben ins Protokoll, senden eine
  ioBroker-Benachrichtigung oder schicken einen Text an einen Adapter wie
  `telegram.0`. Sie sind begrenzt, damit ein schnell laufender Plan nicht das
  Protokoll oder das Telefon flutet.
* **`JS`** führt eigenen JavaScript-Code aus, falls einmal ein Baustein fehlt.

Die Signaltypen sind `BOOL`, `INT`, `REAL`, `TIME` und `STRING`. Ein `INT` darf
an einen `REAL`-Eingang, andere Umwandlungen geschehen nur über die
Umwandlungsbausteine.

## Eigene Bausteine

Ein Plan kann selbst zum Baustein werden, den andere Pläne beliebig oft
einsetzen, wie ein Funktionsbaustein in der SPS. Dazu in den Einstellungen des
Plans **Dieser Plan ist ein Baustein** einschalten. Die Anschlüsse entstehen aus
den Bausteinen `FB_IN` und `FB_OUT`.

* Ein eigener Baustein greift nicht auf Datenpunkte zu, `STATE_IN` und
  `STATE_OUT` sind darin nicht erlaubt.
* Jede Instanz hat ihren eigenen Zustand: Zwei Instanzen mit einem Timer laufen
  unabhängig voneinander.
* Der Plan, der einen Baustein einsetzt, speichert eine Kopie davon. Gibt es eine
  neuere Fassung, zeigt die Instanz einen Hinweis, und **Aktualisieren**
  übernimmt sie.

## Wie ein Plan läuft

Die Bausteine laufen in der Reihenfolge des Datenflusses. Die Zahl in der Ecke
jedes Bausteins ist seine Position.

* **Ereignisgesteuert**: Enthält der Plan nichts, was von der Zeit abhängt, läuft
  er, sobald sich ein Eingang ändert.
* **Zyklisch**: Sobald ein Zeitglied, ein Regelungsbaustein oder ein
  Kalenderbaustein dabei ist, läuft der Plan regelmäßig, voreingestellt alle
  200 ms. Die Zykluszeit lässt sich in den Einstellungen des Plans zwischen
  50 ms und 10 s einstellen.

Eine Rückkopplung ist nur über einen speichernden Baustein erlaubt, etwa ein
Zeitglied, einen Zähler oder ein Flipflop. Sie wird als Doppelstrich gezeichnet.

## Onlineansicht und Fehlersuche

Die Schaltfläche **Online** rechts über der Fläche zeigt die Werte des laufenden
Plans an jedem Ausgang. BOOL-Leitungen sind grün bei `TRUE` und grau bei
`FALSE`. Ein Doppelklick auf einen eigenen Baustein zeigt seinen Inhalt mit den
Werten genau dieser Instanz.

Solange die Onlineansicht offen ist, lässt sich der Plan steuern:

* **Erzwingen** hält einen Ausgang auf einem festen Wert, gleich was der
  Baustein rechnet.
* **Haltepunkte** (`F9`) halten den Plan vor einem Baustein an.
* **Anhalten / Fortsetzen** (`F8`), **Ein Zyklus** und **Ein Baustein** (`F10`)
  führen den Plan schrittweise aus.

!> Ein erzwungener Wert wirkt auf echte Geräte: Der Plan schreibt seine
Datenpunkte damit. Wird die Onlineansicht geschlossen, gibt der Adapter alle
erzwungenen Werte frei, entfernt die Haltepunkte und läuft normal weiter.

Die ausführliche Beschreibung aller Bausteine und Einstellungen steht in der
Dokumentation des Adapters:
[Funktionspläne (FBD)](https://github.com/ioBroker/ioBroker.javascript/blob/master/docs/de/fbd.md).
