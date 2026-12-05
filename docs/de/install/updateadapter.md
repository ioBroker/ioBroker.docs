---
title:       "Adapter updaten"
lastChanged: "05.12.2026"
---

# Adapter aktualisieren und zurückstufen

Adapter sind der Teil von ioBroker, der sich am häufigsten bewegt. Sie werden
einzeln aktualisiert - es gibt keinen Grund, alle auf einmal zu erneuern, und
mehrere gute Gründe dagegen.

## Im Admin

Unter *Adapter* trägt jeder Eintrag seine installierte Version und die, die im
Repository liegt. Ist eine neuere vorhanden, erscheint der Pfeil zum
Aktualisieren. Ein Klick darauf zeigt zuerst die Änderungen der neuen Version -
diese Liste ist es wert, gelesen zu werden, denn dort steht, wenn eine Version
etwas verlangt oder abschafft.

<img src="media/update_dialog_backup.webp" width="800" alt="Der Update-Dialog mit dem letzten Backup, der Schaltfläche Jetzt Backup erstellen und den Änderungen" />

Ab **Admin 8.3.17** hilft der Dialog zusätzlich:

* **Backup vorher.** Ist [BackItUp](/adapters/backitup) installiert, steht oben,
  wann und wohin das letzte Backup ging.
  **Jetzt Backup erstellen** startet ein Backup, bevor man aktualisiert. Das
  letzte Backup zeigt auch die Übersicht des Admin.
* **Neue Hauptversion.** Springt die erste Zahl der Version, etwa von 6.x auf
  7.0, ist das Update markiert und muss eigens bestätigt werden. Bei einer
  neuen Hauptversion steht in den Änderungen fast immer etwas, das man vorher
  wissen sollte.
* **Node.js zu alt.** Braucht ein Adapter eine neuere Node.js-Version, als der
  Host hat, startet der Admin die Installation gar nicht erst und sagt, welche
  Version nötig ist. Dann zuerst [Node.js aktualisieren](/docs/install/updatenode.md).
* **Version ignorieren.** Wer eine bestimmte Version auslassen will, wählt
  *Version … ignorieren*. Für diese Version wird dann kein Update mehr
  angeboten.

Liegt die Node.js-Version eines Hosts unter der empfohlenen, erinnert der Admin
außerdem regelmäßig mit einer Meldung daran.

Die ausführliche Beschreibung der Adapterverwaltung steht im
[Tutorial zur Adapterverwaltung](/docs/tutorial/adapter.md).

## Auf der Konsole

```bash
iob update --updatable      # zeigt nur, was aktualisierbar ist - ändert nichts
iob upgrade <adapter>       # aktualisiert genau diesen Adapter
iob upgrade                 # aktualisiert alle Adapter (nicht den js-controller)
```

?> `iob update` **ändert nichts**. Es liest nur nach, was im Repository steht.
   Verändert wird erst mit `iob upgrade`.

## Zurückstufen

Manchmal soll es nicht die neueste Version sein: weil eine Fassung einen Fehler
mitbringt, oder weil eine ältere gebraucht wird, bis ein anderer Adapter
nachzieht.

`iob upgrade <adapter>` setzt den Adapter auf die Version, die im eingestellten
Repository steht - **auch dann, wenn das eine niedrigere ist**. Ein Repository
lässt sich dem Befehl auch direkt mitgeben:

```bash
iob upgrade <adapter> <repository-url>
```

Beim Wechsel von *Latest* zurück auf *Stable* geschieht dasselbe von selbst.

!> Ein Zurückstufen ist kein sauberer Rückwärtsgang. Datenpunkte und
   Einstellungen, die die neuere Version angelegt hat, bleiben stehen, und die
   ältere Version kennt sie nicht. Vor dem Zurückstufen also
   [sichern](/docs/install/update.md), und
   danach die Instanz aufmerksam beobachten.

## Aus GitHub installieren

Wenn eine Fehlerbehebung noch nicht veröffentlicht ist, lässt sich ein Adapter
direkt aus dem Quelltext installieren - im Admin über *Adapter aus eigener URL
installieren* im Expertenmodus.

!> Solche Fassungen sind Vorabversionen. Sie werden **nicht** über das normale
   Update erneuert und bleiben stehen, bis man sich selbst darum kümmert. Für
   eine Anlage im Alltag ist das der falsche Weg; für einen Test in einer
   zweiten Instanz ist er richtig.

## Nach dem Update

* Läuft die Instanz wieder? Unter *Instanzen* muss sie grün sein.
* Steht etwas im Protokoll? Warnungen direkt nach einem Update sind der
  häufigste Hinweis auf eine Einstellung, die sich geändert hat.
* Kommen die Werte an? Ein Blick in die Objekte des Adapters genügt.

## Weiterlesen

* [Updates durchführen](/docs/install/update.md) - die Reihenfolge der drei Schichten
* [Backup](/docs/config/backup.md) - vor einem großen Update
* [Repositories](/docs/basics/repositories.md) - Stable und Latest
* [Adapterfehler](/docs/trouble/adapter.md) - wenn ein Adapter nach dem Update nicht startet
