---
title:       "Protokolle"
lastChanged: "05.12.2026"
---

# Reiter Protokolle

Hier laufen die Meldungen des Systems auf. Die neueste steht oben. Wenn etwas
nicht funktioniert, ist das die erste Stelle, an der man nachsieht.

?> Erscheint der Menüpunkt **Protokolle** rot, gibt es einen Fehler. Die Zahl
daneben nennt die Anzahl.

## Die Werkzeugleiste

<img src="media/admin_protokolle_leiste.png" alt="Die Werkzeugleiste des Reiters Protokolle" width="900" />

| Nr. | Funktion |
| --- | -------- |
| 1 | **Log aktualisieren.** |
| 2 | **Ausgabe pausieren.** Statt des Symbols erscheint dann die Zahl der neuen, noch nicht angezeigten Meldungen. Praktisch, wenn man eine bestimmte Zeile in Ruhe lesen will. |
| 3 | **Log löschen**: leert nur die Anzeige im Browser. |
| 4 | **Von der Disk dauerhaft löschen**: löscht die Protokolldatei auf dem Host. |
| 5 | **Prozess-ID ein-/ausblenden.** |
| 6 | **Farben ein-/ausblenden**: hebt Fehler rot und Warnungen gelb hervor. |
| 7 | **Ausgaberichtung umkehren**: neueste Meldung oben oder unten. |
| 8 | **Nur Fehler anzeigen.** Die Zahl daneben nennt die vorhandenen Fehler. |
| 9 | **Fehler und Warnungen anzeigen.** |
| 10 | **Log herunterladen**: lädt die vollständige Tagesdatei aus `/opt/iobroker/log`. |
| 11 | Die **Größe** der aktuellen Protokolldatei. |

Rechts daneben steht der Host. In einem
[Multihost-System](/docs/config/multihost.md)
wird dort umgeschaltet. Ab Admin 8.3.16 gibt es dort auch **Alle Hosts**: Dann
stehen die Meldungen aller Hosts zusammen in einer Liste.

Ab Admin 8.0.15 gibt es außerdem einen Knopf, der die gerade angezeigten
Einträge als Textdatei **exportiert**, also genau das, was nach dem Filtern
übrig bleibt.

## Die Liste

<img src="media/admin_protokolle_liste.png" alt="Die Protokollliste mit Quelle, Zeit, Stufe und Nachricht" width="900" />

Die Spalten sind **Quelle** (die Instanz oder der Host), **Zeit**, die
**Log-Stufe** und die **Nachricht**. Über die Felder in der Kopfzeile lässt sich
filtern: nach Quelle, nach Mindest-Log-Stufe und nach einem Text in der
Nachricht.

Die Log-Stufen von der ausführlichsten zur knappsten:

| Stufe | Wofür |
| ----- | ----- |
| `silly` (im Dialog **Alles**) | Wirklich jede Meldung. Nur, wenn `debug` nicht ausreicht. |
| `debug` | Auch interne Abläufe. Für die Fehlersuche, danach wieder zurückstellen. |
| `info` | Der Normalfall: Start, Stopp, Verbindungen. |
| `warn` | Etwas ist ungewöhnlich, läuft aber weiter. |
| `error` | Etwas hat nicht funktioniert. |

Die Stufe wird je Instanz im Reiter
[Instanzen](/docs/admin/instances.md)
eingestellt, die Vorgabe für neue Instanzen in den
[Systemeinstellungen](/docs/admin/settings.md).

## In den Logdateien suchen

Ab **Admin 8.0.15** durchsucht der Reiter nicht nur das, was gerade auf dem
Bildschirm steht, sondern die Logdateien des gewählten Hosts, auch die älteren,
rotierten und mit gzip gepackten Dateien.

* **Tippen** in das Feld für die Nachricht filtert wie bisher nur die
  angezeigten Einträge.
* **Enter** sucht mit diesem Text in den Logdateien. Dabei gelten alle Filter
  der Tabelle, also auch Quelle und Log-Stufe.
* Die **Zeitspalte** legt den Bereich fest: von den neuesten Einträgen bis zu
  30 Tagen zurück.

Neue Meldungen kommen während der Suche weiter live dazu. Mehrzeilige Einträge
wie Stacktraces bleiben zusammen. Die Suche beruht auf dem Adapter
[logsearch](https://github.com/disaster123/ioBroker.logsearch) von disaster123.

?> Für die Suche in den Dateien braucht der Benutzer das Recht `execute`. Wie
weit sie zurückreicht, hängt auch davon ab, wie viele Tage der Host seine
Logdateien aufbewahrt.

## Gelesene Fehler

Ab **Admin 8.3.26** lassen sich Fehler und Warnungen als gelesen markieren. Die
Zähler am Menüpunkt und in der Werkzeugleiste zählen danach nur noch neue
Meldungen. So fällt sofort auf, wenn nach einer bekannten Meldung eine neue
dazukommt.

## Lange Meldungen

!> In der Liste werden lange Zeilen abgeschnitten. Wer einer Meldung wirklich
auf den Grund gehen will, lädt die Protokolldatei herunter und sieht dort nach.
Oft steht die eigentliche Ursache in den Zeilen davor.

## Wenn im Protokoll ein Fehler steht

Zwei Dinge helfen fast immer weiter:

1. **Die erste Fehlermeldung suchen, nicht die letzte.** Ein Fehler zieht oft
   Folgefehler nach sich; interessant ist der Anfang der Kette.
2. **Die Log-Stufe der betroffenen Instanz auf `debug` stellen**, die Instanz neu
   starten und die Meldungen noch einmal ansehen.

Führt das nicht weiter, hilft das
[Forum](https://forum.iobroker.net/). Dorthin gehört der Auszug aus der
heruntergeladenen Protokolldatei, nicht ein Bildschirmfoto der Liste.
