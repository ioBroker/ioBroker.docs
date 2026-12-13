---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/cloud/app.md
title: ioBroker Visu App für iPhone und Android
lastChanged: "13.12.2026"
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
* **Schutz per Face ID, Fingerabdruck oder Code** beim Start der App.
* **Steuerung des Telefons aus ioBroker:** Über die Instanz-ID lässt sich das
  Gerät mit `vis.0.control` gezielt ansprechen, etwa um eine bestimmte Ansicht
  zu öffnen.
* **Wandtablet und Kiosk:** Display wach halten oder dimmen, nach einer Pause
  zur Startseite zurückkehren, Mikrofon und Kamera für Türsprechanlagen.
* **Nur Android:** Widgets auf dem Startbildschirm, und das Gerät selbst als
  Dienst für ioBroker: steuerbar wie ein Fully Kiosk Browser, als AirPlay- und
  Sendspin-Lautsprecher und als Bluetooth-Empfänger für ioBroker.ble. Mehr dazu
  unter [Nur in der Android-App](#nur-in-der-android-app).

Voraussetzung für die Android-App ist Android 8.0 oder neuer. Die App spricht
Deutsch, Englisch und Russisch.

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

## Welche Visualisierungen die App zeigt

Die App zeigt die gängigen Oberflächen von ioBroker. In der Auswahl stehen nur
die Adapter, die in Ihrer Installation auch eine Instanz haben.

| Anwendung | Hinweis |
|---|---|
| **vis-2** | Projekt wählbar, die Liste kommt aus Ihrer Installation |
| **vis** | die klassische vis, Projekt wählbar |
| **Devices** | die fertige Oberfläche des [Devices-Adapters](/docs/viz/devices.md) |
| **Aura** | |
| **3D Home** | der Adapter [home3d](/adapters/home3d), Projekt wählbar |
| **Lovelace** | auch eigene Dashboards über einen Pfad, etwa `/energy/overview` |
| **SmartVis** | die Web-App des Adapters [smartvis](/adapters/smartvis); in der Android-App zusätzlich eine eigene, von der App gezeichnete Fassung mit Räumen, Favoriten, Energie und Bearbeitungsmodus |
| **HomeApp** | lokal, über VPN oder eine eigene Cloud, mit Live-Werten |
| **satellite-display-Tablet** | das Gerät wird zum Tablet des Adapters [satellite-display](/adapters/satellite-display), gekoppelt per QR-Code, mit Kacheln für Karte, Kamera, Verlauf und Energiefluss |
| **URL** | jede beliebige Webseite, etwa eine Kamera, der Router oder Grafana |
| weitere | HABPanel, iQontrol, Jarvis, Material |

Pro Anwendung gibt es einen **URL-Zusatz**, zum Beispiel `?main#Küche` für eine
bestimmte Ansicht. Wählen Sie in einem Projekt **mehrere Anwendungen**, zeigt die
App sie als Tabs. Jeder Tab behält seine Seite, seine Scroll-Position und seine
Verbindung, ein Wechsel zwischen vis-2 und Devices geht also ohne Neuladen.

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
(Bereich **Sonstige**). Eine Nachricht kann bis zu drei Buttons haben. Tippt
jemand auf einen Button, schreibt ioBroker dessen `identifier` in den
Datenpunkt `iot.0.app.devices.<Gerätename>.actionResponse`. Das funktioniert
auch, wenn die App gerade nicht läuft, und eine Antwort wird nur einmal
gesendet: Ein Befehl wie „Tür öffnen“ wird nie doppelt ausgeführt.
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

Auch die Seite selbst kann mit der App sprechen: Eine Visualisierung kann die
Bildschirmhelligkeit setzen, „Display wach halten“ aufheben und mit dem Befehl
`openSettings` die Einstellungen der App öffnen, etwa über einen Knopf in vis-2.

## Gerätedaten an ioBroker

Unter **Sonstige** → **Telemetrie** meldet die App Zustände des Geräts an
ioBroker. Damit lässt sich zum Beispiel eine Anwesenheit erkennen, ein
Wandtablet an der Ladestation überwachen oder das Display abends dunkler
schalten.

| Wert | Bedeutung |
|---|---|
| Akkustand und Ladezustand | Prozent und ob das Gerät am Netzteil hängt |
| Standort | alle 5 Minuten oder alle 50 Meter |
| Helligkeit | wird gemeldet und lässt sich aus ioBroker auch setzen, über `vis.0.<Gerätename>.brightness` |
| `alive` | das Gerät meldet sich noch; daran hängt der Online-Punkt des Geräts |
| `onScreen` | die Visualisierung ist gerade im Vordergrund |

Die Werte landen wahlweise beim **cloud**-Adapter unter
`cloud.X.devices.<Gerätename>` oder bei vis unter `vis.0.<Gerätename>`. Die
Datenpunkte legt der Web- oder cloud-Adapter selbst an.

Die Android-App meldet auch im Hintergrund: alle 15 Minuten, auch im
Energiesparmodus, und nach einem Neustart des Geräts. Für Hersteller, die
Hintergrund-Apps beenden, gibt es die Option, als dauerhafter Dienst zu laufen,
und eine Abkürzung zu den Einstellungen der Akku-Optimierung.

## Wandtablet und Kiosk

Viele nutzen die App auf einem Tablet an der Wand. Dafür gibt es eine Reihe von
Einstellungen unter **Sonstige**:

* **Display:** wach halten, nach einer einstellbaren Zeit auf eine bestimmte
  Helligkeit dimmen, nach einer Pause ohne Berührung zur Startseite
  zurückkehren.
* **Anzeige:** Statusleiste (und unter Android die Navigationsleiste) anzeigen,
  ausblenden oder transparent, Farbe der Statusleiste, feste Ausrichtung, Zoom
  getrennt für Hoch- und Querformat, Zoomen und Scrollen erlauben oder sperren.
* **Neu laden** bei Drehung, beim Zurückkehren in die App oder mit einem
  Doppeltipp mit zwei Fingern. Dabei wird auch der Web-Cache geleert.
* **Türsprechanlage:** Fragt eine Seite nach Mikrofon oder Kamera, etwa ein
  Gegensprech- oder Klingel-Widget, gibt die App sie frei. Ein Klingelton
  spielt auch auf einem Display, das niemand berührt hat.
* **Kamerabilder:** Eine HTTPS-Seite darf Bilder und Frames über HTTP zeigen,
  wie sie viele Kameras liefern.
* **Schutz:** Face ID, Fingerabdruck oder Code für den Start der App oder nur für
  die Einstellungen, damit am Wandtablet niemand die Verbindung ändert.

## Die Einstellungen im Überblick

Die Einstellungen öffnen Sie mit einem **Tipp mit drei Fingern** auf die
Oberfläche, beim ersten Start über die Willkommensseite oder aus der
Visualisierung heraus mit dem Befehl `openSettings`. Sie sind in fünf Bereiche
geteilt. Oben wählen Sie das
**Projekt**, für das sie gelten. Über das Menü daneben legen Sie neue Projekte
an und exportieren oder importieren die Einstellungen, über den Stift benennen
Sie ein Projekt um.

<img src="media/iobroker-visu-app-einstellungen.webp" width="900" alt="Einstellungen der ioBroker Visu App: Fernzugriff über ioBroker Pro, Design und Gerätename, Verhalten der Ansicht, Telemetrie an ioBroker und Hinzufügen eines Matter-Geräts" />

| Bereich | Was dort eingestellt wird |
|---|---|
| **Lokal** | Direkte Verbindung im eigenen Netz: QR-Code, Adresse mit Port, Benutzername und Passwort. |
| **Remote** | Verbindung von unterwegs über ioBroker.pro (Abo- oder Testkonto) oder eine eigene Cloud; **Verbindung prüfen** testet die Zugangsdaten sofort. Unter **WLAN-SSIDs** tragen Sie die Namen Ihrer WLANs zu Hause ein: Dort nutzt die App die lokale Verbindung, überall sonst die Cloud. Ohne WLAN-Liste prüft die App, ob die lokale Adresse antwortet. Ein aktives VPN erkennt sie und kann dann auf die lokale Verbindung umschalten. |
| **Anwendung** | Welche Visualisierung die App öffnet (vis-2, Devices, Aura, 3D Home, eine eigene Adresse und weitere), bei vis-2 das Projekt, die Instanz-ID für `vis.0.control` und ein optionaler URL-Zusatz, etwa für eine Startansicht. Darunter zeigt die App die Adresse, die sie daraus bildet. |
| **Sonstige** | Design (hell, dunkel oder wie das System), Sprache, Gerätename, Schutz des App-Starts per Face ID oder Code sowie das Verhalten der Ansicht: Zoomen, Scrollen, Neuladen durch Herunterziehen, Ausrichtung und das Ausblenden des Home-Indikators. Unter **Telemetrie** meldet die App Akkustand, Standort, Helligkeit und Gerätename an ioBroker, unter **Netzwerk** gibt es VPN-Erkennung und selbstsignierte Zertifikate. |
| **Matter** | Matter-Geräte zu ioBroker hinzufügen: Instanz des Matter-Adapters wählen, dann den Code des Geräts scannen oder den Kopplungscode von Hand eingeben. Das iPhone nutzt dafür die Matter-Kopplung von Apple, Android die der Google Play-Dienste. Ein neues oder zurückgesetztes Gerät wird über seinen QR-Code oder Kopplungscode aufgenommen. Hängt es schon an Google Home oder Apple Home, geben Sie den Einrichtungscode aus deren Freigabemodus ein (Multi-Admin). Die Verbindung zur Installation läuft dabei über das ioBroker.pro-Konto. |

## Zugriff von zu Hause und von unterwegs

Im eigenen Netz verbindet sich die App direkt mit dem ioBroker-Server. Das ist
kostenfrei und braucht keine Anmeldung.

Von unterwegs läuft die Verbindung über die Cloud. Dafür muss weder ein Port
im Router geöffnet noch eine feste Adresse eingerichtet werden. Zwischen lokal
und Cloud wechselt die App von selbst, und die Anmeldung erneuert sie im
Hintergrund: Auch nach dem Aufwachen aus dem Standby ist die Oberfläche ohne
erneute Anmeldung wieder da. Nötig sind der
**cloud**-Adapter und die Pro-Fassung der
[Fernzugriff-Lizenz](/docs/licenses/cloud.md) auf ioBroker.pro. Wie der
Fernzugriff eingerichtet wird, steht unter
[Visualisierungen über die Cloud](/docs/cloud/viz.md).

## Nur in der Android-App

### Widgets auf dem Startbildschirm

Einzelne Datenpunkte lassen sich ohne die App zu öffnen direkt vom
Startbildschirm bedienen:

* **Schalter-Widget:** schaltet einen Datenpunkt ein und aus oder sendet einen
  festen Wert, mit eigenen Farben und Symbolen für Ein und Aus.
* **Wert-Widget:** zeigt eine Zahl mit Einheit, als Halbkreis oder als Balken.
  Hat der Datenpunkt Grenzen, gibt es einen Schieberegler, sonst ein
  Eingabefeld, auch für Nachkommastellen.
* **Wertelisten** wie Lüfterstufen oder der Modus eines Thermostats öffnen eine
  Auswahl mit den Klartexten Ihrer Installation, etwa „Stufe 2“.

Die Widgets aktualisieren sich per Push oder in einstellbaren Abständen.

Jedes Projekt lässt sich außerdem als eigene **App-Verknüpfung** auf den
Startbildschirm legen und so direkt starten.

### Das Gerät als Dienst für ioBroker

Ein Android-Gerät kann nicht nur anzeigen, sondern selbst Dienste für ioBroker
anbieten. Alle folgenden Funktionen sind einzeln abschaltbar
(**Einstellungen** → **Sonstige**) und gelten für das Gerät, nicht für ein
Projekt.

**Steuerbar wie Fully Kiosk Browser.** Das Gerät beantwortet die
REST-Schnittstelle von Fully Kiosk Browser (Standardport 2323, mit Passwort).
Der Adapter [fullybrowser](/adapters/fullybrowser) steuert es deshalb ohne
Änderung, und Music Assistant kann es als „Fully Kiosk Browser“-Player nutzen.
Unterstützt werden unter anderem:

* Bildschirm ein und aus, Bildschirmschoner, Helligkeit,
* eine Seite laden, die Startseite laden, neu laden, Cache und Cookies leeren,
  Text einblenden,
* Töne abspielen, Sprachausgabe, Lautstärke, Vibration,
* die App nach vorn holen, neu starten, beenden oder eine andere App starten,
* ein Foto der Frontkamera und die Bewegungserkennung,
* `deviceInfo` mit den Feldern von Fully, ergänzt um Umgebungslicht,
  Näherungssensor und Lautstärke.

Nicht unterstützte Befehle wie die Kiosk-Sperre antworten mit „Not supported“.
Über den Näherungssensor weckt das Gerät den Bildschirm, sobald jemand davor
steht.

**Bewegungserkennung und MQTT.** Die Frontkamera erkennt Bewegung und weckt auf
Wunsch das Display. Die Empfindlichkeit ist einstellbar, Licht an oder aus im
Raum zählt nicht als Bewegung, und ein dunkel werdender Raum wird gemeldet. Als
MQTT-Client am Broker des fullybrowser-Adapters sendet das Gerät alle 45
Sekunden seine `deviceInfo` und dazu Ereignisse: Bildschirm an und aus,
Bildschirmschoner, Vorder- und Hintergrund, Netzteil eingesteckt oder abgezogen,
Akkustand, `onMotion` und `onDarkness`.

**AirPlay-Lautsprecher.** Das Gerät erscheint als AirPlay-Empfänger für iPhone,
iPad, Mac und Music Assistant. Der Ton kommt aus dem eingebauten Lautsprecher,
über Kabel oder über einen gekoppelten Bluetooth-Lautsprecher. So wird ein
Wandtablet zur Brücke von AirPlay zu Bluetooth. Mehrere Player von Music
Assistant spielen synchron.

**Sendspin-Player.** Für Sendspin, das eigene Protokoll von Music Assistant,
arbeitet das Gerät als verschlüsselter, synchroner Player. Gekoppelt wird über
ein Token aus den Einstellungen; auf Wunsch sind nur gekoppelte Server
zugelassen.

**Bluetooth-Empfänger für ioBroker.ble.** Das Gerät sucht nach
Bluetooth-LE-Sensoren in seiner Nähe, etwa Thermometern mit pvvx- oder
ATC-Firmware, BTHome-Geräten wie Shelly BLU oder Sensoren von Xiaomi, und gibt
die Daten an den Adapter [ble](/adapters/ble) weiter. So ergänzt ein Handy oder
Wandtablet die Sensoren, die der ioBroker-Server selbst nicht empfängt. Das
läuft nur bei lokaler Verbindung über den Web-Adapter, nie über die Cloud, und
am Gerät wird dafür kein Port geöffnet. Im Modus „nur Sensoren“ sucht Android
auch bei ausgeschaltetem Bildschirm weiter. Nötig ist ioBroker.ble in einer
Version nach 1.0.0.

### Diagnose

* **Diagnoseprotokoll:** Eingeschaltet zeichnet es Verbindungsentscheidungen,
  Ladefehler, abgelehnte Zertifikate, REST-Befehle und die Konsole der
  Visualisierung auf. Teilen Sie es über das Teilen-Menü, etwa für ein Issue;
  Passwörter, Tokens und Schlüssel sind darin geschwärzt.
* **Web-Cache leeren:** Nach jedem Update der App geschieht das automatisch
  einmal, damit keine veralteten Dateien einer Visualisierung hängen bleiben.
* **Klare Fehlermeldungen** statt einer weißen Seite, etwa bei einem
  abgelaufenen oder nicht vertrauenswürdigen Zertifikat, mit Hinweis auf die
  Lösung.

## Häufige Fragen

**Wie öffne ich die Einstellungen, wenn die Oberfläche läuft?**
Tippen Sie mit drei Fingern gleichzeitig auf den Bildschirm. In vis-2 können
Sie dafür auch einen Knopf anlegen, der den Befehl `openSettings` an die App
schickt.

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
