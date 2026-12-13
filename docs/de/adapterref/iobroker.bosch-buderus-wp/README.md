---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.bosch-buderus-wp/README.md
title: ioBroker.bosch-buderus-wp
hash: 4TIAM6ypoh0dD5FvXmq2D//AvLxc1UPYbqV9XPZIbVs=
---
![Logo](../../../en/adapterref/iobroker.bosch-buderus-wp/admin/bosch-buderus-wp.png)

![Testen und Release](https://github.com/septa-cr/ioBroker.bosch-buderus-wp/workflows/Test%20and%20Release/badge.svg)
![Lizenz](https://img.shields.io/github/license/septa-cr/ioBroker.bosch-buderus-wp)
![Spenden](https://img.shields.io/badge/Donate-PayPal-ffc439.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.bosch-buderus-wp.svg)
![Anzahl der Installationen](https://iobroker.live/badges/bosch-buderus-wp-installed.svg)
![NPM](https://nodei.co/npm/iobroker.bosch-buderus-wp.png?downloads=true)

# ioBroker.bosch-buderus-wp

**[🇩🇪 Deutsche Anleitung](https://github.com/septa-cr/ioBroker.bosch-buderus-wp/blob/main/docs/de/README.md)**

## Adapter Buderus MX400 / Bosch K 40 RF für ioBroker

Dieser Adapter liest die Daten einer **Wärmepumpe** (Buderus und andere) über die offizielle **lokale API** des **LAN- und Funkmoduls Buderus MX400 / Bosch K 40 RF** aus. Die Verbindung verläuft direkt in Ihrem Heimnetzwerk. Ein Cloud-Konto wird nicht benötigt.

<img src="docs/img/mx400.png" alt="Buderus LAN and radio module MX400 (left) and Bosch Connect-Key K 40 RF (right)" width="420">

_Das Buderus LAN- und Funkmodul MX400 (links) und der Bosch Connect-Key K 40 RF (rechts). Der Adapter kommuniziert mit diesem Modul und wurde mit dem MX400 getestet._

Das MX400 ist das Internet-Gateway und Funkmodul der Heizungsanlage. Es sitzt in einem Steckplatz der Wärmepumpe und verbindet diese über LAN oder WLAN mit dem Heimnetzwerk. Laut Hersteller wird dieselbe lokale API auch vom Bosch Connect-Key K 40 RF sowie vom K 40 RF von IVT, Vulcano und Worcester angeboten. Der Adapter wurde mit einem Buderus MX400 entwickelt und getestet.

Hersteller: [Buderus](https://www.buderus.de) · [Produktinformationen zum MX400 (Buderus, PDF)](https://www.buderus.de/resource/blob/84532/5f174d97fdbaf3201210da560b2364a7/18_Buderus_ISH-2025_LAN-%20und-Funkmodul-MX400.pdf)

> **Hinweis:** Die API des Herstellers ist derzeit **nur lesend**. Der Adapter kann alle Werte anzeigen, aber keine Einstellungen der Wärmepumpe ändern.

## Merkmale

- **Liest alle verfügbaren Werte automatisch.** Beim Start prüft der Adapter jede Ressource aus der API-Spezifikation des Herstellers und legt nur für diejenigen Datenpunkte an, die Ihre Anlage tatsächlich bereitstellt. Zusätzlich werden alle vom Gerät selbst gemeldeten Signale gelesen.
- **Namen in 11 Sprachen** für alle Datenpunkte (Englisch, Deutsch, Russisch, Portugiesisch, Niederländisch, Französisch, Italienisch, Spanisch, Polnisch, Ukrainisch, Chinesisch), mit den passenden Einheiten (°C, kWh, %, l/h …) und entsprechenden Rollen
- **Energiezähler** (z. B. Gesamtverbrauch, Heizung, Warmwasser) als separate Datenpunkte für erzeugte Wärme, Verdichter und Elektroheizstab
- **Verlaufsdaten** für Verbrauch, Starts, Betriebszeit und Temperaturen: Tageswerte der letzten 31 Tage, Monatswerte der letzten 12 Monate sowie _heute_ und _diesen Monat_. Temperaturen werden als Mittelwerte angezeigt, Energiewerte als Summen.
- **Komplexe Antworten** wie Fehlermeldungen oder Systeminformationen werden in einzelne Datenpunkte aufgeteilt, und die vollständige Antwort ist zusätzlich als JSON verfügbar.
- **Sensor-Sonderwerte** (Kurzschluss, Leerlauf, Durchfluss zu gering …) werden nicht als Messwerte angezeigt, der Datenpunkt bleibt stattdessen leer.
- **Verbindungsanzeige** (`info.connection`) in der Instanzliste
- **Schonend für das Gerät:** Werte, die sich selten ändern (Verlaufsdaten, WLAN-Liste), werden nur einmal pro Stunde gelesen. Ressourcen, die beim Start nicht geantwortet haben, werden stündlich erneut abgefragt. Die Liste der auf Ihrem MX400 gefundenen Ressourcen wird gespeichert, sodass der Adapter nach einem Neustart sofort betriebsbereit ist. Sie wird einmal täglich oder beim Klick auf eine Schaltfläche in den Einstellungen aktualisiert.
- **Nur echte Änderungen werden geschrieben:** Ein Wert wird nur dann in seinen Datenpunkt geschrieben, wenn er sich geändert hat. So bleibt die Last für Logging-Adapter wie History oder InfluxDB gering.

<img src="docs/img/display.jpg" alt="System overview on the display of the heat pump" width="500">

_Die Systemübersicht auf dem Display der Wärmepumpe. Werte wie Außentemperatur, Vor- und Rücklauftemperatur, Warmwassertemperatur und Betriebsdruck sind auch in ioBroker verfügbar._

## Anforderungen

- Buderus-Wärmepumpe mit dem **LAN- und Funkmodul MX400** (oder einem anderen unterstützten K 40 RF-Gateway) mit **Gateway-Firmware 15.00.01 oder neuer**
- Das MX400 und ioBroker müssen im selben lokalen Netzwerk sein.
- Ein **API-Token** für das MX400 (siehe unten)
- ioBroker mit js-controller 6.0.11 oder neuer und Admin 7.6.20 oder neuer
- Node.js 22 oder neuer

## Erstellen des API-Tokens

Das Token wird **einmalig** mit den Werten `Login` und `Pass` vom Aufkleber oder Informationsblatt des MX400 erstellt. Das Token läuft nicht ab. Bewahren Sie es daher sicher auf und behandeln Sie es wie ein Passwort.

### Option 1: direkt in den Adaptereinstellungen (empfohlen)

Die Adapter-Instanz muss dafür laufen (grün in der Instanzliste), da die laufende Instanz das Token anfordert.

1. Geben Sie die **IP-Adresse** des MX400 in den Einstellungen ein.
2. Geben Sie **Login** und **Pass** ein (Bindestriche werden automatisch entfernt). Diese beiden Werte werden nicht gespeichert.
3. Drücken Sie die Tasten **WLAN** und **Wireless** am MX400 gleichzeitig für eine Sekunde. Die LEDs blinken kurz blau.
4. **Innerhalb von 5 Minuten** klicken Sie in den Einstellungen auf **API-Token anfordern**. Das Token erscheint im Feld _API-Token_. Um eine Sicherungskopie des Tokens außerhalb von ioBroker aufzubewahren (zum Beispiel in einem Passwort-Manager), aktivieren Sie unter dem Feld die Option **API-Token anzeigen**. Das Token wird dann angezeigt und kann über die Schaltfläche daneben kopiert werden.
5. Klicken Sie auf **Speichern**.

Fordern Sie das Token nur einmal an und bewahren Sie es auf: Jede Anfrage erzeugt ein neues Token auf dem MX400, und dessen Speicher für Tokens ist begrenzt (Fehler `507 Token database full`). Laut Hersteller kann ein Token nur mit dem Token selbst widerrufen werden, siehe Anleitung des Herstellers.

### Option 2: manuell mit curl

Kurzzusammenfassung der Anleitung des Herstellers:

1. Ermitteln Sie die IP-Adresse des MX400 in Ihrem Router.

2. Entfernen Sie alle Bindestriche aus dem Wert `Pass`.

3. Drücken Sie die Tasten **WLAN** und **Wireless** am MX400 gleichzeitig für eine Sekunde. Die LEDs blinken kurz blau.

4. **Innerhalb von 5 Minuten** fordern Sie das Token an (Port 9442):

   ```bash
   curl --insecure --request POST "https://IP-ADDRESS:9442/auth/token" \
     --header "Content-Type: application/x-www-form-urlencoded" \
     --data-urlencode "grant_type=password" \
     --data-urlencode "username=LOGIN" \
     --data-urlencode "password=PASS-WITHOUT-HYPHENS" \
     --data-urlencode "client_name=iobroker"
   ```

   Unter Windows (PowerShell) schreiben Sie `curl.exe` statt `curl` und fassen den Befehl in eine einzige Zeile ohne das `\` zusammen.

5. Kopieren Sie den Wert von `access_token` aus der Antwort und tragen Sie ihn im Feld _API-Token_ ein.

Die vollständige Anleitung mit Fehlerbehebung: [K 40 RF API-Dokumentation (Bosch Home Comfort)](https://github.com/bosch-home-comfort/api-docs/blob/main/docs/k-40-rf.md)

## Installation

Installieren Sie den Adapter über die Adapterliste der ioBroker-Admin-Oberfläche: Öffnen Sie **Adapter**, suchen Sie nach _Buderus MX400_ und installieren Sie ihn. Erstellen Sie anschließend eine Instanz des Adapters.

## Konfiguration

| Einstellung                 | Beschreibung                                                                  |
| --------------------------- | ----------------------------------------------------------------------------- |
| IP-Adresse des MX400        | IP-Adresse des MX400 in Ihrem Netzwerk, z. B. `192.168.178.xxx`               |
| API-Token                   | Das wie oben beschrieben erstellte Token. Es wird verschlüsselt gespeichert.  |
| Login / Pass                | Nur einmalig zum Anfordern des Tokens benötigt. Sie werden nicht gespeichert. |
| Abfrageintervall (Sekunden) | Wie oft die Werte gelesen werden. Standard 60, Minimum 10                     |

Beim ersten Start prüft der Adapter alle Ressourcen der API. Das dauert etwa ein bis zwei Minuten. Im Log wird danach angezeigt, wie viele Ressourcen Ihr System bereitstellt, zum Beispiel: _"Search finished: 1286 paths checked, 118 present …"_.

## Datenpunkte

| Ordner                                     | Inhalt                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `info.connection`                          | Verbindung zum MX400 (true/false)                                                               |
| `info.discoveredPaths`                     | Interne Liste der auf Ihrem MX400 gefundenen Ressourcen (JSON)                                  |
| `info.diagnosis`                           | Diagnosebericht für Forenbeiträge (JSON, nur wenn aktiviert, siehe unten)                       |
| `signals.*`                                | Alle vom Gerät gemeldeten Signale, z. B. Außentemperatur, Vorlauftemperatur, Verdichterdrehzahl |
| `heatSources.*`                            | Wärmepumpe: Temperaturen, Verdichterleistung, Anlagendruck, Energiezähler                       |
| `heatingCircuits.hc1.*`                    | Heizkreis 1: Raumtemperatur, Sollwerte, Pumpe und Status                                        |
| `dhwCircuits.dhw1.*`                       | Warmwasser: Temperatur, Sollwert, Status                                                        |
| `devices.device1.*`                        | Gekoppelte Funkgeräte, z. B. Raumregler                                                         |
| `recordings.*`                             | Verlaufsdaten (`daily`, `monthly`, `today`, `thisMonth`)                                        |
| `calculated.cop.*`                         | Berechnete Leistungszahl (COP), siehe unten                                                     |
| `calculated.schema`                        | Daten für das Anlagenschema (JSON, nur wenn aktiviert, siehe unten)                             |
| `system.*`, `gateway.*`, `notifications.*` | Systeminformationen, Gateway, Fehlermeldungen                                                   |

Welche Ordner und Werte angezeigt werden, hängt von Ihrem System ab.

### Berechnete Werte (COP)

Der Adapter berechnet die Leistungszahl (COP) selbst und schreibt sie in `calculated.cop`: die erzeugte Wärme geteilt durch die verbrauchte elektrische Energie. Diese Werte werden **vom Adapter berechnet**, das Gerät meldet sie nicht.

| Ordner                   | Werte                                                                                                                     |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `calculated.cop.heating` | COP Heizen: `today`, `yesterday`, `thisMonth`, `lastMonth`                                                                |
| `calculated.cop.dhw`     | COP Warmwasser: `today`, `yesterday`, `thisMonth`, `lastMonth`                                                            |
| `calculated.cop.total`   | COP gesamt: `today`, `yesterday`, `thisMonth`, `lastMonth` und `sinceStart` (seit dem Start der Energiezähler des Geräts) |

- Die erzeugte Wärme und der Strom stammen aus den Verlaufsdaten und den Energiezählern des Geräts (`recordings.heatSources.emon.*` und `heatSources.emon.*`). Der Strom ist die Energie des Verdichters plus die des Elektroheizstabs, so wie das Gerät sie meldet. Die API sagt nicht, ob Pumpen und Lüfter enthalten sind; der COP basiert daher nur auf Verdichter und Elektroheizstab.
- Wurde in einem Zeitraum kein Strom verbraucht (zum Beispiel Warmwasser am frühen Morgen), bleibt der Wert leer, statt eine falsche Zahl anzuzeigen.
- Die Verlaufsdaten werden einmal pro Stunde abgefragt, daher können die Werte für `today` und `yesterday` bis zu eine Stunde verzögert sein. Für abgeschlossene Monate meldet das Gerät ganze Kilowattstunden, daher ist `lastMonth` etwas weniger genau als `today`.
- Werte werden nur angelegt, wenn Ihr Gerät die passenden Verlaufsdaten bereitstellt.

### Erkennen des Betriebszustands

- `heatSources.hs1.refrigerant.status` zeigt, was der Kältemittelkreislauf gerade tut: `heating`, `cooling`, `defrost`, `dhw` (Warmwasserladung), `idle` und weitere. Die möglichen Werte hängen vom Gerät ab und können leicht von der Beschreibung des Herstellers abweichen. Der Adapter verwendet die Liste, die Ihr Gerät selbst meldet. Bei einer Buderus WLW186i wurden während des Matching-Betriebs die Werte `heating`, `defrost` und `dhw` beobachtet.
- `heatSources.flameStatus` ("Wärmequelle in Betrieb") gibt nur an, ob die Wärmequelle läuft (ein/aus). Der Wert bleibt `on`, während geheizt, Warmwasser geladen und abgetaut wird, weil der Verdichter in allen drei Fällen weiterläuft.
- In unseren Tests zeigten die Signale `signals.SRC.IntDHW.HeatUpActive`, `DHURunning` und `ExtraActive` die Warmwasserladung **nicht** an (`DHURunning` und `ExtraActive` blieben aus, während `refrigerant.status` `dhw` war; `HeatUpActive` hat die Zustände FALSE, HEAT und POSTHEAT, aber wir haben nicht geprüft, was es während der Warmwasserladung anzeigt). Verwenden Sie dafür bitte `refrigerant.status`.

### Diagnosebericht

Wenn in Ihrem System etwas fehlt oder falsch aussieht, kann der Adapter einen kurzen Bericht erstellen, den Sie in einen Forenbeitrag einfügen können. Aktivieren Sie ihn in den Adaptereinstellungen auf dem Tab **Diagnose** (standardmäßig ist er deaktiviert) und speichern Sie. Anschließend erscheint der Datenpunkt `info.diagnosis`. Wenn Sie ihn wieder deaktivieren, wird der Datenpunkt gelöscht.

Der Bericht enthält die Adapterversion, einige Gerätemerkmale (Marke, Firmware, Anlagentyp, Wärmepumpentyp), die Pfade, die noch keinen lesbaren Namen haben, und die festen Werte, die noch keinen Text haben. Er enthält **keine Messwerte, keine IP-Adresse, keine Seriennummern und keine sonstigen personenbezogenen Daten**. Bitte prüfen Sie ihn trotzdem, bevor Sie ihn veröffentlichen.

Zum Kopieren öffnen Sie das Objekt `bosch-buderus-wp.0.info.diagnosis` in der Admin-Oberfläche (Tab Objekte), klicken auf den Wert und kopieren den Text. Nennen Sie in Ihrem Beitrag außerdem das Modell Ihrer Wärmepumpe. Bitte fügen Sie den Bericht in einen Codeblock ein (Schaltfläche `</>` im Forum-Editor), damit der Thread übersichtlich bleibt.

### Anlagenschema (experimentell)

Der Adapter kann eine Seite anbieten, die den Betriebszustand der Wärmepumpe (Heizen, Warmwasser, Abtauen) und einige Werte zeigt. Sie ist **noch in Entwicklung**: Die Seite zeichnet das Anlagenschema (Außengerät mit Kältekreislauf, Innengerät, Warmwasserspeicher, Heizkörper). Die Rohre ändern ihre Farbe mit dem Betriebszustand, und die Temperaturen stehen an ihren Sensoren. Die Werte sind außerdem in einer Tabelle unter der Zeichnung aufgeführt.

- Schalten Sie sie in den Adapter-Einstellungen auf dem Reiter **Anlagenschema** ein (standardmäßig ist sie aus) und speichern Sie. Dann schreibt der Adapter den Datenpunkt `calculated.schema` (einen kurzen JSON-Text mit dem Betriebszustand und den Werten) und hält ihn aktuell. Wenn Sie sie wieder ausschalten, wird der Datenpunkt gelöscht.
- Die Seite wird vom ioBroker-**Web-Adapter** ausgeliefert, daher muss eine Web-Instanz installiert sein. Die Schaltfläche **Anlagenschema öffnen** im selben Reiter öffnet die Seite (der Adapter übernimmt den Port von der ersten aktivierten Web-Instanz und die Adresse vom Host; dies ist noch nicht mit mehreren Netzwerkkarten getestet). Oder Sie öffnen sie von Hand im Browser unter `http://<IP of ioBroker>:<web port>/bosch-buderus-wp/index.html` (zum Beispiel `http://192.168.1.10:8082/bosch-buderus-wp/index.html`).
- Im selben Reiter wählen Sie das Erscheinungsbild der Seite: automatisch (wie der Browser), hell oder dunkel.
- Sanft bewegte Punkte zeigen die Flussrichtung in den aktiven Rohren. Sie können sie im selben Reiter ausschalten ("Animate the flow direction").
- Die Seite liest nur den einen Datenpunkt `calculated.schema` (und `info.connection`) alle fünf Sekunden, und nur solange sie in einem Browser geöffnet ist.
- Das Diagramm ist für eine Wärmepumpe WLW186i/176i mit Innengerät TP70 gezeichnet. Bei anderen Systemen können Werte fehlen oder falsch zugeordnet sein.
- Die Sensornamen (T0, TC0, TC3 und so weiter) folgen dem Buderus-Beispielschema für die WLW186i/176i TP70. T0 (Heizungsvorlauf) und TC0 (Rücklauf) stimmen mit der Buderus-App überein. Andere Zuordnungen, zum Beispiel TC1 (Vorlauf der Wärmepumpe, `signals.SRC.IntFlowTemp`) und die Position der Sensoren im Schema, sind vom Hersteller nicht bestätigt.

### Verlaufsdiagramme (experimentell)

Der Adapter kann auf einer zweiten Seite den Verlauf von Werten über die Zeit zeigen, zum Beispiel die Temperaturen der letzten 12 Stunden. Der Adapter speichert die Werte **nicht** selbst: Die Seite liest sie aus einem bereits installierten History-Adapter (InfluxDB, History oder SQL). So bleibt der Verlauf der Werte auch nach einem Neustart erhalten.

- Wählen Sie die Adapter-Instanz im Tab **History charts** der Adapter-Einstellungen aus. Dort können Sie außerdem bis zu vier Diagramme einrichten (Titel, Linien- oder Balkendiagramm, Zeitraum beim Öffnen der Seite) und bis zu fünf Datenpunkte pro Diagramm festlegen. Jedes Diagramm hat eine feste Nummer (1 bis 4), die Sie in der Tabelle der Datenpunkte auswählen, sowie ein Häkchen **Active**: Deaktivieren Sie es, um ein Diagramm auf der Seite auszublenden, ohne seine Datenpunkte zu löschen. In der Spalte **Chart** der Tabelle der Datenpunkte können Sie **Off** wählen, um einen Datenpunkt in der Tabelle zu behalten, ohne ihn anzuzeigen. Einige Beispiele sind bereits eingetragen; ändern Sie sie nach Belieben und speichern Sie anschließend.
- **Der History-Adapter muss die Datenpunkte aufzeichnen.** Schalten Sie die Aufzeichnung für jeden gewählten Datenpunkt selbst ein (Ansicht Objekte, Zahnradsymbol des Datenpunkts, dann Ihre History-Instanz). Der Adapter erledigt das nicht für Sie. Nur aufgezeichnete Datenpunkte liefern Werte.
- Empfohlene Einstellungen für jeden aufgezeichneten Datenpunkt (im selben Dialog): Schalten Sie **nur Änderungen aufzeichnen** ein und setzen Sie **gleiche Werte trotzdem aufzeichnen (Sekunden)** auf **300**. Ohne die zweite Einstellung wird ein Wert, der sich nicht ändert, nicht erneut gespeichert, und die Linie im Diagramm kann unterbrochen aussehen. Die Blockzeit (zum Beispiel 60000 ms, also höchstens ein Wert pro Minute) ist optional und nur für Werte nützlich, die sich sehr schnell ändern, etwa die Drehzahl des Verdichters. Die genauen Namen der Felder hängen von Ihrem History-Adapter ab.
- Wenn die Einstellungen gespeichert sind, schreibt der Adapter den Datenpunkt `calculated.charts` (einen kurzen JSON-Text mit der History-Instanz, den Diagrammen, den Namen und den Einheiten der Datenpunkte). Ohne History-Instanz wird er gelöscht.
- Die Seite wird wie das Anlagenschema vom ioBroker-**Web-Adapter** ausgeliefert. Die Schaltfläche **Verlaufsdiagramme öffnen** im selben Reiter öffnet sie (oder Sie öffnen `http://<IP of ioBroker>:<web port>/bosch-buderus-wp/charts.html` von Hand). Die Seite fragt den History-Adapter über den Web-Adapter ab (dafür benötigt der Web-Adapter keine Anmeldung). Dies geschieht nur, solange die Seite geöffnet ist, und die Werte werden einmal pro Minute erneuert.
- Auf der Seite können Sie den Zeitraum für alle Diagramme wählen (10 Minuten bis 7 Tage) oder einen freien Bereich eingeben ("Custom range"). Außerdem können Sie jedes Diagramm zwischen Linie und Balken umschalten. Balken zeigen den Durchschnitt pro Balken. Datenpunkte mit unterschiedlichen Einheiten in einem Diagramm erhalten eine zweite Achse auf der rechten Seite (höchstens zwei verschiedene Einheiten pro Diagramm). Das Erscheinungsbild (automatisch, hell oder dunkel) wird vom Reiter **Anlagenschema** übernommen.
- Die Seite fragt gemittelte Werte ab (etwa 300 Punkte pro Datenpunkt). Unterstützt der History-Adapter das nicht, werden stattdessen die gespeicherten Werte verwendet.

## Sicherheitshinweise

- Das MX400 verwendet ein selbstsigniertes Zertifikat. Wie vom Hersteller empfohlen, prüft der Adapter das Zertifikat daher nur für diese Verbindung nicht. Die Daten werden trotzdem verschlüsselt übertragen. Verwenden Sie den Adapter nur in einem vertrauenswürdigen lokalen Netzwerk.
- Das Token wird verschlüsselt in ioBroker gespeichert und ist nur dem Adapter selbst zugänglich.

## Unterstützung

Der Adapter ist kostenlos. Wenn Sie mir einen Kaffee spendieren möchten, würde ich mich darüber freuen:

- **Fehler und Ideen:** Bitte melden Sie sie als [Issue auf GitHub](https://github.com/septa-cr/ioBroker.bosch-buderus-wp/issues).
- **Fragen und Testberichte:** Bitte nutzen Sie das [ioBroker-Forum](https://forum.iobroker.net/topic/85916) im Testthread des Adapters.

## Hinweis zur Beteiligung von KI

Dieser Adapter wurde mit Unterstützung eines KI-Assistenten (Claude von Anthropic) entwickelt. Er wurde mit einer echten Buderus MX400 auf einem Raspberry Pi 5 getestet. Die Übersetzungen der Datenpunktnamen ins Russische, Portugiesische, Niederländische, Französische, Italienische, Spanische, Polnische, Ukrainische und Chinesische wurden ebenfalls mit KI-Unterstützung erstellt und nicht von Muttersprachlern geprüft. Korrekturen sind willkommen.

## Haftungsausschluss

Dieser Adapter ist ein privates Projekt und steht in keiner Verbindung zur Bosch Thermotechnik GmbH oder zu Buderus. Alle Produkt- und Firmennamen sind Marken ihrer jeweiligen Inhaber. Die Nutzung erfolgt auf eigene Gefahr.

## Changelog

### 0.3.2 (2026-12-01)

- (septa-cr) History charts: the lines are no longer redrawn at every renewal of the values, so the page stays calm; the default titles are empty (the page shows "Chart 1" to "Chart 4")
- (septa-cr) Plant diagram and history charts: a button in the header leads to the other page
- (septa-cr) Plant diagram: the status display has a fixed width, defrosting is greyish blue, and hot water is blue and fills with the colour of heating as the cylinder reaches the target temperature

### 0.3.1 (2026-11-29)

- (septa-cr) History charts: each chart has a fixed number (1-4) and an "Active" checkbox in the settings
- (septa-cr) History charts: lines are now also drawn for short periods (10 minutes, 1 hour); fixed the axis for series with constant values
- (septa-cr) Settings: one "Add data point" button instead of two plus signs, narrower table columns

### 0.3.0 (2026-11-29)

- (septa-cr) History charts (experimental): new page with up to four charts (lines or bars) that read their values from a history adapter (InfluxDB, History or SQL); the new tab "History charts" in the settings holds the history instance, the charts and their data points, and the button "Open history charts" opens the page; period from 10 minutes to 7 days or a free range, second axis for another unit, latest, minimum, maximum and average values
- (septa-cr) Plant diagram: the list of all values stands next to the diagram (a button shows or hides it), and on phones the diagram uses the full width of the screen (the legend is left out there, the header and the button are smaller, zooming still works)
- (septa-cr) Plant diagram: the button and the legend stand a little higher and no longer reach into the box of the indoor unit; the note below the diagram names the hydraulic scheme of the manufacturer as its source
- (septa-cr) Update of @iobroker/testing to 6.3.4; the integration test uses the latest stable js-controller until js-controller 8 is stable

### 0.2.2 (2026-11-28)

- (septa-cr) Plant diagram: the drip pan temperature TA4 is shown below the evaporator, the low and high pressure (PL1, PH1) moved into the compressor box, and while defrosting the labels of the suction gas and the hot gas change sides, because the sensors sit at the compressor
- (septa-cr) Plant diagram: new values are shown where the system delivers them: the state and power of the additional heater (instead of "operation unknown"), room temperature, humidity and dew point at the radiator, the target and the after-heating of the hot water cylinder, TR1 at the compressor and the speed of the pump PC0
- (septa-cr) Plant diagram: soft moving dots show the flow direction in the active pipes; the new option "Animate the flow direction" in the tab "Plant diagram" switches them off

### 0.2.1 (2026-11-28)

- (septa-cr) Plant diagram: the radiator card now shows the flow target and the room target, the labels of the heating circuit flow (T0) and the heat pump return (TC0) are clearer, and the system pressure is shown in the heading of the indoor unit
- (septa-cr) The settings tab "Plant diagram" now says that a change of the appearance can take up to one polling interval to show
- (septa-cr) Clearer names: the evaporator temperature TL2 is named neutrally, and the pump flows carry their codes PC0 and PC1

### 0.2.0 (2026-11-28)

- (septa-cr) New experimental plant diagram: in the new tab "Plant diagram" of the settings you can switch on the data point `calculated.schema` (off by default). A page for the web adapter draws the plant diagram with the operating state (heating, hot water, defrosting) and the current values; the appearance can be light, dark or automatic, and a button opens the page. It is drawn for a heat pump WLW186i/176i with indoor unit TP70
- (septa-cr) The donate button now sits at the top right of the connection tab

### 0.1.0 (2026-11-27)

- (septa-cr) New calculated data points `calculated.cop.*`: the coefficient of performance (COP) for heating, hot water and in total, for today, yesterday, this month and last month, and in total since the start of the counters
- (septa-cr) Code comments are now English; the README no longer claims that `HeatUpActive` stayed off during hot water charging; the downloads and stable badges were removed

### 0.0.13 (2026-11-26)

- (septa-cr) The data point "Burner in operation" is now called "Heat source in operation", which fits a heat pump better
- (septa-cr) The data points for the pumps PC0 and PC1 now say which pump it is: primary circuit pump and heating circuit pump (meaning taken from the glossary of a community knowledge base)
- (septa-cr) The status of the refrigerant circuit now also has texts for the values off, dhw (hot water), pool and pool_heat, which Buderus devices report; the README now explains how to recognise the operating state

### 0.0.12 (2026-11-25)

- (septa-cr) Units are now written the usual way: "min" instead of "mins" and "dB" instead of "db"; the parts of the installation date (day, month, year) no longer show a unit
- (septa-cr) The fields of the update, system information and device lists (e.g. gateway ID, timestamp, module serial number) and their folders now have readable names in all languages
- (septa-cr) Status values with fixed values (e.g. refrigerant circuit status, heating circuit status) now show a readable text next to the value in the object list (English, taken from the manufacturer's API description)
- (septa-cr) New diagnosis report for forum posts: in the new tab "Diagnosis" of the settings you can switch on the data point `info.diagnosis` (off by default). It contains the adapter version, device type, paths without a name and fixed values without a text, but no measured values and no personal data
- (septa-cr) Status texts now also match values that the gateway writes differently (upper/lower case, underscores) and use the value list reported by the gateway, so more values show a readable text
- (septa-cr) Data points with a list of states (e.g. EEBUS status, holiday mode) no longer stay empty: the value is kept and the object list shows the text next to it

### 0.0.11 (2026-11-24)

- (septa-cr) The sensor designation T0 (confirmed with the manufacturer's app) is now part of the name of the system flow temperature
- (septa-cr) The system pressure is now called "Systemdruck" in German, as in the manufacturer's app
- (septa-cr) The second return temperature (TC0, from the signal list) is now named "Heat pump return temperature" so that the two data points can be told apart
- (septa-cr) The names of the data points for dehumidification and the groundwater pump and of their folders are now translated in all languages

### 0.0.10 (2026-11-24)

- (septa-cr) Fixed: a data point with custom settings (e.g. logging) is no longer deleted when an old data point has to be replaced; a warning is written to the log instead
- (septa-cr) The error text for a full token memory (HTTP 507) was corrected: according to the manufacturer a token can only be revoked with the token itself
- (septa-cr) The warning about a timer when the adapter is stopped no longer appears
- (septa-cr) Update of `@iobroker/testing` to 6.3.2, badges added to the README

### 0.0.9 (2026-11-14)

- (septa-cr) Fixed: no data point is created below another data point any more (error messages); an old data point of this kind is removed automatically
- (septa-cr) The energy counters (kWh) now use the role `value.energy` instead of the outdated `value.power.consumption`, the system pressure (bar) uses the role `value`
- (septa-cr) Log messages and error texts are now in English
- (septa-cr) The polling interval is now also limited to 10 to 3600 seconds in the code
- (septa-cr) The sensor designations TC0, TC1, TW1 and TR4 are now part of the names of the matching temperature data points

### 0.0.8 (2026-11-03)

- (septa-cr) New: the API token can be displayed in the settings (checkbox "Show API token" with a copy button), so that a backup of it can be kept outside ioBroker
- (septa-cr) The sensor designations PH1, PL1, TR1, TR3, TR5, TR6, TC3 and TA4 are now part of the names of the matching temperature data points

### 0.0.7 (2026-11-02)

- (septa-cr) The adapter was renamed from buderus-mx400 to bosch-buderus-wp, as it supports several brands (instance and data point IDs change, please create a new instance)
- (septa-cr) Title, description and keywords now also name the Bosch K 40 RF (and IVT, Vulcano, Worcester)
- (septa-cr) README: new photo of the modules, note on AI involvement

### 0.0.6 (2026-10-23)

- (septa-cr) Data point names are now available in all recommended languages (Russian, Portuguese, Dutch, French, Italian, Spanish, Polish, Ukrainian, Chinese) in addition to German and English
- (septa-cr) The file with the names is more compact: numbered names (heating circuit 1 to 4 etc.) are generated from templates
- (septa-cr) The field `_pass` is now declared as protected and encrypted in `io-package.json`

### 0.0.5 (2026-10-23)

- (septa-cr) New: the API token can be requested directly in the adapter settings (Login and Pass of the MX400, button "Request API token"), curl is no longer needed
- (septa-cr) New: the list of resources found on the MX400 is stored and reused at the next start, it is refreshed once a day or via a button in the settings
- (septa-cr) Values are only written when they change (`setStateChanged`)
- (septa-cr) Documentation: required Admin version corrected (7.6.20)

### 0.0.4 (2026-10-22)

- (septa-cr) Adjusted to the requirements of the ioBroker repository: minimum Node.js 22, tests with Node.js 22, 24 and 26, automated releases via trusted publishing, updated contact address and installation notes

Older changelog entries can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 septa-cr <septamobile@gmail.com>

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