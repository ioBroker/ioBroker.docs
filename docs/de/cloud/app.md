---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/cloud/app.md
title: ioBroker Visu App für iPhone und Android
lastChanged: "12.12.2026"
---

# ioBroker Visu: die App für iPhone und Android

**ioBroker Visu** ist die offizielle App von ioBroker für iPhone, iPad und
Android. Sie zeigt Ihre Visualisierung aus vis-2, Aura oder dem Devices-Adapter
im Vollbild auf dem Telefon, verbindet sich zu Hause direkt mit Ihrem
ioBroker-Server und von unterwegs sicher über die Cloud.

<img src="media/iobroker-visu-app-iphone.webp" width="900" alt="ioBroker Visu App auf drei iPhones: Startseite des Devices-Adapters, Wohnzimmer mit Lichtern und Rollläden und die Auswahl der Visualisierung mit vis-2, Devices, Aura und weiteren" />

Die App gibt es kostenlos in beiden Stores:

* [ioBroker Visu im App Store (iPhone und iPad)](https://apps.apple.com/de/app/iobroker-visu/id1673095774)
* [ioBroker Visu bei Google Play (Android)](https://play.google.com/store/apps/details?id=com.iobroker.visu)

?> **Neue App für Android:** Die ältere Android-App wird aus dem Play Store
entfernt. Wer sie noch auf dem Telefon hat, installiert bitte die neue
**ioBroker Visu** über den Link oben. Die Einstellungen werden dabei neu
eingerichtet, am schnellsten per QR-Code.

## Was die App kann

* **Mehrere Visualisierungen in einer App:** vis-2, Aura, die Oberfläche des
  Devices-Adapters, 3D Home oder eine beliebige Adresse, jeweils im Vollbild,
  ohne Adressleiste und ohne Browser drumherum. Gewechselt wird mit einer
  Auswahl in den Einstellungen.
* **Einrichten per QR-Code:** Adresse, Projekt und Zugangsdaten kommen mit
  einem Scan in die App, statt sie auf dem Telefon einzutippen.
* **Zu Hause und unterwegs:** Im eigenen WLAN verbindet sich die App direkt,
  außerhalb automatisch über die Cloud.
* **Push-Benachrichtigungen** von Ihrem ioBroker auf das Telefon, auf Wunsch
  mit Antwort-Buttons, siehe [Push-Benachrichtigungen](#push-benachrichtigungen).
* **Mehrere Projekte:** etwa das eigene Haus, die Ferienwohnung und das Boot,
  jedes mit eigenen Verbindungsdaten. Die Einstellungen lassen sich exportieren
  und auf einem anderen Telefon wieder importieren.
* **Werte an ioBroker melden:** Akkustand, Standort, Helligkeit und
  Gerätename landen auf Wunsch in ioBroker und stehen dort für Skripte bereit.
* **Matter-Geräte hinzufügen:** Geräte mit Matter-Code direkt aus der App in
  den Matter-Adapter von ioBroker aufnehmen.
* **Schutz per Face ID oder Code** beim Start der App.
* **Steuerung des Telefons aus ioBroker:** Über die Instanz-ID lässt sich das
  Gerät mit `vis.0.control` gezielt ansprechen, etwa um eine bestimmte Ansicht
  zu öffnen.

## Einrichten in drei Schritten

<img src="media/iobroker-visu-app-einrichten.webp" width="900" alt="Einrichtung der ioBroker Visu App: lokale Verbindung mit QR-Code-Scan, Auswahl der Visualisierung, vis-2 mit Projekt und Instanz-ID sowie das Menü für mehrere Projekte" />

1. **App öffnen.** Beim ersten Start zeigt die App die Willkommensseite.
   Tippen Sie auf **Einstellungen öffnen**.
2. **Mit ioBroker verbinden.** Auf der Seite **Lokal** tippen Sie auf
   **QR-Code scannen** und halten das Telefon auf den Code, den der
   Devices-Adapter, vis-2 oder Aura in ioBroker anzeigt. Alternativ tragen Sie
   unter **Host** die Adresse und den Port Ihrer Visualisierung ein, zum
   Beispiel `192.168.1.10:8082`. Ohne Angabe ergänzt die App `http://` und den
   Standardport. Ist die Visualisierung mit einem Kennwort geschützt, gehören
   Benutzername und Passwort darunter.
3. **Visualisierung wählen.** Auf der Seite **Anwendung** legen Sie fest,
   welche Visualisierung die App öffnet: vis-2, Devices, Aura, 3D Home oder
   eine eigene Adresse. Die Liste zeigt nur die Visualisierungen, die in Ihrem
   ioBroker installiert sind. Bei vis-2 wählen Sie zusätzlich das Projekt. Mit
   **Speichern** startet die Oberfläche.

Weitere Häuser oder Wohnungen legen Sie über das Menü neben **Projekt** an.
Dort lassen sich die Einstellungen auch exportieren und importieren, etwa um
ein zweites Telefon in wenigen Sekunden einzurichten.

Wie das Koppeln mit dem Devices-Adapter aussieht, zeigt das Video
[Automatische Visualisierung mit dem Devices-Adapter](https://youtu.be/C-e8j8NHdi0).

## So sieht es aus

### Devices-Adapter

Der [Devices-Adapter](/docs/viz/devices.md) erzeugt aus Ihren Geräten und
Räumen eine fertige Oberfläche: eine Startseite mit Wetter und Zustand des
Hauses, eine Übersicht aller Räume und für jeden Raum seine Lichter, Rollläden,
Fenster und Thermostate. Ein Tipp auf eine Kachel schaltet, ein langer Tipp
öffnet die Einstellung, etwa die Solltemperatur der Heizung.

<img src="media/iobroker-visu-app-devices.webp" width="900" alt="Devices-Adapter in der ioBroker Visu App: Startseite, Raumübersicht, Wohnzimmer mit Geräten und Dialog zur Einstellung der Heizung" />

### vis-2

Mit [vis-2](/docs/viz/README.md) gestalten Sie Ihre Oberfläche frei, Seite für
Seite und Widget für Widget. In der App erscheint sie genau so, wie Sie sie
entworfen haben: hier mit Seiten für Energie, Klima und Geräte.

<img src="media/iobroker-visu-app-vis-2.webp" width="900" alt="vis-2 in der ioBroker Visu App: Energieansicht mit Photovoltaik und Speicher, Klimaansicht und Geräteübersicht" />

Fertige Projekte zum Ausprobieren und Herunterladen gibt es auf
[iobroker.click](https://iobroker.click).

## Push-Benachrichtigungen

ioBroker kann Nachrichten direkt auf das Telefon schicken, etwa „Waschmaschine
fertig“ oder „Fenster im Bad noch offen“. Die Nachrichten laufen über den
**iot**-Adapter. Ausgelöst werden sie auf zwei Wegen:

* **Über einen Datenpunkt:** Schreiben Sie den Text in den Datenpunkt
  `iot.0.app.message`, zum Beispiel aus Blockly, einem Szenario oder von Hand
  in der Objektansicht. Wichtig ist, dass der Wert ohne Bestätigung
  (`ack=false`) geschrieben wird, so wie es Skripte standardmäßig tun.
* **Aus einem Skript** im JavaScript-Adapter:

```js
setState('iot.0.app.title', 'Waschküche'); // optional, Standard ist "ioBroker"
setState('iot.0.app.message', 'Die Waschmaschine ist fertig.');
```

Neben dem Text gibt es weitere Datenpunkte: `iot.0.app.title` für die
Überschrift, `iot.0.app.priority` (`normal` oder `high`) und
`iot.0.app.expire` für die Zeit in Sekunden, nach der eine nicht zugestellte
Nachricht verfällt.

Alles auf einmal geht mit einem JSON-Text in `iot.0.app.message`. Damit lassen
sich auch einzelne Telefone ansprechen, ein Link öffnen und Antwort-Buttons
anzeigen:

```js
setState('iot.0.app.message', JSON.stringify({
    title: 'Haustür',
    message: 'Es hat geklingelt. Tür öffnen?',
    priority: 'high',
    payload: {
        // nur an diese Telefone, ohne Angabe an alle
        devices: JSON.stringify(['iPhone von Max']),
        actions: JSON.stringify([
            { buttonTitle: 'Öffnen', identifier: 'tuer:auf' },
            { buttonTitle: 'Nein', identifier: 'tuer:nein' },
        ]),
    },
}));
```

Die Namen der Telefone sind die **Gerätenamen** aus den Einstellungen der App
(Bereich **Sonstige**). Tippt jemand auf einen Button, schreibt ioBroker dessen
`identifier` in den Datenpunkt `iot.0.app.devices.<Gerätename>.actionResponse`.
Ein Skript, das auf diesen Datenpunkt reagiert, öffnet dann zum Beispiel die
Tür. Alle Möglichkeiten beschreibt die
[Dokumentation des iot-Adapters](/adapters/iot).

## Die App aus ioBroker steuern

Zeigt die App eine vis-2-Oberfläche, lässt sie sich aus ioBroker fernsteuern,
etwa um bei einem Klingeln die Kameraseite zu öffnen. Dafür hat jedes Telefon
eine eigene **Instanz-ID**; sie steht in den Einstellungen unter **Anwendung**.
Gesteuert wird über drei Datenpunkte von vis-2:

* `vis.0.control.instance`: die Instanz-ID des Telefons, oder `FFFFFFFF` für
  alle Geräte,
* `vis.0.control.data`: der Wert für den Befehl, etwa der Name einer Seite,
* `vis.0.control.command`: der Befehl selbst. Erst wenn dieser Datenpunkt
  geschrieben wird, führt die App den Befehl aus.

Beispiel für den JavaScript-Adapter, das auf einem Telefon die Seite
`Kamera` des Projekts `main` öffnet:

```js
setState('vis.0.control.instance', '5f.e5718');
setState('vis.0.control.data', 'main/Kamera');
setState('vis.0.control.command', 'changeView');
```

Weitere Befehle sind unter anderem `refresh` (Oberfläche neu laden), `alert`
(Hinweisfenster), `dialog`, `popup` und `playSound`. Alle Befehle beschreibt
die [Dokumentation von vis-2](/adapters/vis-2).

Meldet die App unter **Sonstige** → **Telemetrie** Akkustand, Standort,
Helligkeit oder Gerätename, legt ioBroker dafür eigene Datenpunkte unter
`vis.0.<Gerätename>` an. Mit ihnen lässt sich zum Beispiel eine Anwesenheit
erkennen oder ein Wandtablet an der Ladestation überwachen.

## Die Einstellungen im Überblick

Die Einstellungen sind in fünf Bereiche geteilt. Oben wählen Sie das
**Projekt**, für das sie gelten. Über das Menü daneben legen Sie neue Projekte
an und exportieren oder importieren die Einstellungen, über den Stift benennen
Sie ein Projekt um.

<img src="media/iobroker-visu-app-einstellungen.webp" width="900" alt="Einstellungen der ioBroker Visu App: Fernzugriff über ioBroker Pro, Design und Gerätename, Verhalten der Ansicht, Telemetrie an ioBroker und Hinzufügen eines Matter-Geräts" />

| Bereich | Was dort eingestellt wird |
|---|---|
| **Lokal** | Direkte Verbindung im eigenen Netz: QR-Code, Adresse mit Port, Benutzername und Passwort. |
| **Remote** | Verbindung von unterwegs über die Cloud, zum Beispiel ioBroker Pro mit E-Mail und Passwort; **Verbindung prüfen** testet die Zugangsdaten sofort. Unter **WLAN-SSIDs** tragen Sie die Namen Ihrer WLANs zu Hause ein: Dort nutzt die App die lokale Verbindung, überall sonst die Cloud. |
| **Anwendung** | Welche Visualisierung die App öffnet (vis-2, Devices, Aura, 3D Home, eine eigene Adresse und weitere), bei vis-2 das Projekt, die Instanz-ID für `vis.0.control` und ein optionaler URL-Zusatz, etwa für eine Startansicht. Darunter zeigt die App die Adresse, die sie daraus bildet. |
| **Sonstige** | Design (hell, dunkel oder wie das System), Sprache, Gerätename, Schutz des App-Starts per Face ID oder Code sowie das Verhalten der Ansicht: Zoomen, Scrollen, Neuladen durch Herunterziehen, Ausrichtung und das Ausblenden des Home-Indikators. Unter **Telemetrie** meldet die App Akkustand, Standort, Helligkeit und Gerätename an ioBroker, unter **Netzwerk** gibt es VPN-Erkennung und selbstsignierte Zertifikate. |
| **Matter** | Matter-Geräte zu ioBroker hinzufügen: Instanz des Matter-Adapters wählen, dann den Code des Geräts scannen oder den Kopplungscode von Hand eingeben. |

## Zugriff von zu Hause und von unterwegs

Im eigenen Netz verbindet sich die App direkt mit dem ioBroker-Server. Das ist
kostenfrei und braucht keine Anmeldung.

Von unterwegs läuft die Verbindung über die Cloud. Dafür muss weder ein Port
im Router geöffnet noch eine feste Adresse eingerichtet werden. Nötig sind der
**cloud**-Adapter und die Pro-Fassung der
[Fernzugriff-Lizenz](/docs/licenses/cloud.md) auf ioBroker.pro. Wie der
Fernzugriff eingerichtet wird, steht unter
[Visualisierungen über die Cloud](/docs/cloud/viz.md).

## Häufige Fragen

**Kostet die App etwas?**
Nein, die App selbst ist kostenlos, und im eigenen Netz fallen keine Kosten an.
Für den Zugriff von unterwegs braucht die App die Pro-Fassung der
[Fernzugriff-Lizenz](/docs/licenses/cloud.md). Der kostenfreie Fernzugriff über
[ioBroker.net](https://iobroker.net) funktioniert im Browser des Telefons.

**Welche Visualisierungen zeigt die App?**
vis-2, Aura, die Oberfläche des Devices-Adapters, 3D Home und jede weitere
Oberfläche mit eigener Adresse. Die App bietet nur an, was in Ihrem ioBroker
installiert ist, und Sie können jederzeit wechseln. Welche zu Ihnen passt, beschreibt
die FAQ [Welche Visualisierung soll ich nehmen?](/docs/faq/_020_usage.md)

**Die App findet meinen ioBroker nicht. Was tun?**
Prüfen Sie, ob das Telefon im selben WLAN ist und ob die Adresse mit Port
stimmt, und rufen Sie dieselbe Adresse testweise im Browser des Telefons auf.
Weitere Hinweise stehen in der FAQ
[Ich finde ioBroker im Netzwerk nicht](/docs/faq/_020_installation.md).

**Ich habe noch die alte Android-App. Muss ich wechseln?**
Ja. Die ältere App wird aus dem Play Store entfernt und nicht mehr
weiterentwickelt. Installieren Sie die neue **ioBroker Visu** und richten Sie
sie per QR-Code ein.

## Fehler melden

Fehler und Wünsche zur App gehören als Issue in das Repository
[ioBroker/Android-And-iPhone-Apps](https://github.com/ioBroker/Android-And-iPhone-Apps).
Erfahrungen mit der iPhone-App sammelt der
[Test-Thread im Forum](https://forum.iobroker.net/topic/84963/iobroker-visu-iphone-native-app).

## Weiterführend

* [Devices-Adapter](/docs/viz/devices.md)
* [Visualisierungen über die Cloud](/docs/cloud/viz.md)
* [Zugangslizenzen](/docs/licenses/cloud.md)
