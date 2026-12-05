---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/cloud/app.md
title: App (Android und iOS)
lastChanged: "05.12.2026"
---

# Die offizielle App

Für ioBroker gibt es eine offizielle App für Android und iOS. Sie zeigt die
eigenen Visualisierungen auf dem Telefon an und verbindet das Telefon mit der
Installation zu Hause.

* [Android](https://play.google.com/store/apps/details?id=com.iobroker.visu)
* [iOS](https://apps.apple.com/de/app/iobroker-visu/id1673095774)

Beide heißen **ioBroker Visu**. Für das iPhone gibt es seit Oktober 2026 eine
neue, native Fassung, die die bisherige iOS-App ersetzt.

## Was die App kann

* Die eigene Oberfläche im Vollbild anzeigen und bedienen: vis-2, vis,
  Lovelace und einige ältere Visualisierungen.
* Werte des Geräts an ioBroker zurückmelden, etwa den Ladezustand des Akkus.

## Mit ioBroker koppeln

Die Oberfläche des [Devices-Adapters](/docs/viz/devices.md) lässt sich per
**QR-Code** in die App übertragen: Der Adapter zeigt den Code an, die App scannt
ihn. Wie das aussieht, zeigt das
Video [Automatische Visualisierung mit dem Devices-Adapter](https://youtu.be/C-e8j8NHdi0).

Die Einstellungen der älteren Android-App, etwa Adressen für zu Hause und
unterwegs, Spracherkennung und Akku-Meldungen, beschreibt die Seite
[Visu App](/docs/viz/app.md).

## Fehler melden

Fehler und Wünsche zur App gehören als Issue in das Repository
[ioBroker/Android-And-iPhone-Apps](https://github.com/ioBroker/Android-And-iPhone-Apps).
Erfahrungen mit der iPhone-App sammelt der
[Test-Thread im Forum](https://forum.iobroker.net/topic/84963/iobroker-visu-iphone-native-app).

## Zugriff von zu Hause und von unterwegs

Im eigenen Netz verbindet sich die App direkt mit dem ioBroker-Server. Das ist
kostenfrei und braucht keine Anmeldung.

Von unterwegs läuft die Verbindung über die Cloud, damit weder ein Port
geöffnet noch eine feste Adresse eingerichtet werden muss. Dafür sind der
**cloud**-Adapter und eine
[Zugangslizenz](/docs/licenses/cloud.md) nötig. Wie der Fernzugriff eingerichtet
wird, steht unter [Visualisierungen über die Cloud](/docs/cloud/viz.md).

## Weiterführend

* [Visualisierungen über die Cloud](/docs/cloud/viz.md)
* [Zugangslizenzen](/docs/licenses/cloud.md)
