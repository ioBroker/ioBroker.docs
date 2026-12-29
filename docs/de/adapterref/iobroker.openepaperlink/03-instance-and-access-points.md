---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Instanz und Access Points

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Installation](/#/docs/adapterref/iobroker.openepaperlink/02-installation.md) | Weiter: [Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md)

## Instanz anlegen

Legt der Admin nach der Installation keine Instanz an, öffnest du links im Menü **Instanzen** und drückst beim Adapter
**openepaperlink** das Pluszeichen (**Instanz hinzufügen**). Danach öffnest du die Einstellungen der Instanz
(Schraubenschlüssel oder Klick auf den Namen `openepaperlink.0`).

Die Instanzeinstellungen haben neun Reiter: **Access Points**, **Verbindung**, **Überwachung**, **Schutzgrenzen**,
**KI-Bild**, **Etiketten**, **AP-Einstellungen**, **Geister** und **Layouts**. Die Reiter Etiketten, AP-Einstellungen,
Geister und Layouts sprechen mit der laufenden Instanz; sie funktionieren erst, wenn die Instanz läuft und die Access
Points gespeichert sind.

## Reiter "Access Points"

![Reiter "Access Points" mit zwei Access Points](../../docs/images/de/access-points.png)

Jede Zeile ist ein Access Point:

- **Adresse (Host oder Host:Port):** IP-Adresse oder Hostname des AP, mit Port, wenn er nicht 80 ist.
- **Schlüssel (a-z, 0-9, _):** ein kurzer Name wie `ap1` oder `kueche`. Er wird Teil der Objekt-IDs
  (`openepaperlink.0.aps.<schlüssel>.*`) und erscheint überall in der Oberfläche als Name des AP. Später nicht mehr
  ändern, sonst legt der Adapter den AP unter dem neuen Schlüssel neu an.

**Access Points suchen** schickt eine UDP-Suche ins lokale Netz und trägt gefundene Access Points in die Tabelle ein.
Der Knopf geht nur, solange die Instanz läuft. Danach **Speichern**. Mit dem Pluszeichen fügst du eine Zeile von Hand
hinzu, die Pfeile ändern die Reihenfolge.

Nach dem Speichern startet die Instanz neu, verbindet sich mit jedem AP und legt die Objekte
`aps.<schlüssel>.*` und `tags.<MAC>.*` an (siehe [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md)). Die Etiketten erscheinen im Reiter
[Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md).

## Reiter "Verbindung"

| Feld | Vorgabe | Bedeutung |
|---|---|---|
| Verbindungsart | WebSocket (empfohlen) | WebSocket meldet jede Änderung sofort. "Abfrage" fragt den AP im Takt ab, für Netze, in denen WebSocket nicht durchkommt. |
| Abfrageintervall (s) | 60 | Nur bei "Abfrage". |
| Etikett offline nach überfälligem Check-in (min) | 10 | So lange nach dem erwarteten Check-in gilt ein Etikett noch als erreichbar (`status.available`). |
| Etiketten, die kein AP mehr kennt, nach (Tagen) als Geister markieren | 30 | Siehe [Geister](#reiter-geister). |
| Batterie schwach unter (V) | 2,4 | Grenze für `status.lowBat`. |
| Vorlagentexte auf Englisch lassen | aus | Aus: Vorlagen der Bibliothek und unveränderte Kopien haben Texte in der Systemsprache. An: Sie sind englisch, schon umgestellte Texte werden beim Neustart der Instanz zurückgestellt. Siehe [Sprache der Vorlagentexte](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#sprache-der-vorlagentexte). |

## Reiter "AP-Einstellungen"

![Reiter "AP-Einstellungen" mit zwei Access Points](../../docs/images/de/ap-settings.png)

Jede Karte zeigt einen AP mit Zustand (online, offline, "Funkmodul nicht online"), Schlüssel und Adresse, Firmware,
Kanal und der Zahl der Einträge in seiner Datenbank. Ein Klick auf die Karte öffnet die Einstellungen des AP. Sie sind
dieselben wie in der Weboberfläche des AP:

- Name, LED-Helligkeit, TFT-Helligkeit, Sprache der Inhalte, Zeitzone (POSIX-Zeitzone), Zeitstempel anzeigen.
- **Längste Schlafzeit zwischen Check-ins** und **Kürzere Wartezeit während der Einrichtung**: bestimmen, wie oft die
  Etiketten aufwachen. Kurze Zeiten machen Änderungen schneller sichtbar und leeren die Batterien. Hält eine Einstellung
  die Etiketten wach, warnt der Adapter im Log und setzt `aps.<schlüssel>.info.sleepWarning`. Empfohlen: kürzere Wartezeit
  aus, längste Schlafzeit 10 min.
- **Keine Updates zwischen** (zwei Stunden, gleiche Uhrzeit = aus): Ruhezeit des AP. In dieser Zeit zeichnet der AP
  nichts; der Adapter holt automatische Sendungen danach nach.
- **Vorschaubilder**, **Nächtlicher Neustart**, **Etikettenliste sperren**.
- **Funk:** Kanal, Sub-GHz-Kanal, Bluetooth, WLAN-Sendeleistung und AP-Erkennung (Multicast oder Broadcast). Jede
  Änderung hier braucht vor dem Speichern eine Rückfrage; ein Kanalwechsel lässt alle Etiketten den AP neu suchen. US-Kanäle sind in Europa nicht erlaubt.
- **Neustart** startet den AP neu (mit Rückfrage). Die Etiketten behalten ihren Inhalt.
- **Neu lesen** liest die Einstellungen erneut vom AP. Dabei sucht der AP auch nach anderen APs im Netz.
- **Schriften und Platz:** zeigt die Schriften aller APs nebeneinander, siehe [Schriften und Platz](#schriften-und-platz).

Die Einstellungen stehen auch als Datenpunkte unter `aps.<schlüssel>.settings.*`. Was dort beschreibbar ist, schreibt der
Adapter an den AP und liest es zurück.

### Schriften und Platz

![Tabelle "Schriften und Platz" mit zwei Access Points](../../docs/images/de/ap-fonts.png)

Der JSON-Weg braucht Schriften auf dem AP (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#schriften)). Alle APs sollten
dieselben Schriften haben, denn jeder AP kann ein Etikett zeichnen. Die Tabelle steht in den Einstellungen jedes AP und
zeigt immer alle APs:

- Oben steht je AP der freie Speicher, in jeder Zeile eine Schrift mit Herkunft (mitgeliefert, vom Adapter erzeugt,
  fremd) und Größe.
- Je AP steht dort **vorhanden**, **fehlt** oder **andere Größe**. Verglichen werden Name und Größe.
- **Benutzt von** nennt die gespeicherten Layouts, die diese Schrift verwenden.
- **Hochladen** legt eine Schrift auf jeden AP, dem sie fehlt (nach Rückfrage, mit Platzprüfung). Liegt am AP eine
  andere Datei mit demselben Namen, heißt der Knopf **Prüfen und ersetzen**: Eine frühere Fassung des Adapters ersetzt er
  nach Rückfrage, jede andere Datei bleibt unverändert.

**Schriften abgleichen** zeigt alle Schriften des Adapters, die auf mindestens einem AP fehlen, mit Größe, Ziel-APs und
dem freien Platz danach. Angehakt sind die Schriften, die schon auf einem AP liegen oder die ein Layout braucht; die
Haken lassen sich ändern. Erst der Knopf **Hochladen** startet die Übertragung, danach steht zu jeder Schrift das
Ergebnis. Der Abgleich ersetzt nur frühere Fassungen des Adapters, andere Dateien bleiben unverändert. Fremde Schriften lädt der Adapter nicht hoch: Sie lassen
sich in der Weboberfläche des AP übertragen. Zum Abgleichen müssen alle APs online sein.

## Reiter "Geister"

"Geister" sind Etiketten, die es nur noch an einer Stelle gibt:

- **ioBroker-Objekte ohne Eintrag an einem AP:** Kein AP kennt das Etikett mehr (Batterie leer, abgebaut, an einem
  anderen AP angelernt), aber die Objekte `tags.<MAC>.*` stehen noch. Hat sich das Etikett seit der eingestellten Zahl von
  Tagen (Reiter **Verbindung**) nicht mehr gemeldet, wird es hier aufgeführt.
- **Veraltete Einträge an den Access Points:** Ein AP führt das Etikett noch in seiner Datenbank, aber es hat sich
  seit dieser Zahl von Tagen an keinem AP gemeldet.

**Entfernen** löscht die gewählten Einträge: in ioBroker die Objekte, an den APs per Löschbefehl (der AP gibt das
Löschen an alle APs weiter). Datenpunkte mit Einstellungen anderer Adapter (`common.custom`, etwa eine Aufzeichnung mit
History oder InfluxDB) bleiben stehen; der Dialog nennt sie, und erst der Haken **Auch diese löschen, ihre Einstellungen
gehen verloren** nimmt sie mit. Meldet sich ein entferntes Etikett wieder, legt der Adapter es neu an.

## Sendesperre

Für einen Umzug oder einen Probelauf gibt es im Reiter **Schutzgrenzen** den Schalter **Sendesperre: nur Etiketten aus
der Freigabeliste beschreiben**. Solange er an ist, gehen Inhalte, Etikett-Einstellungen und Befehle nur an die
Etiketten im Datenpunkt `openepaperlink.0.settings.sendAllowlist` (JSON-Liste der MACs, leer = keines).
AP-Einstellungen, AP-Neustarts und das Hochladen von Schriften sind gesperrt. Beim Start schreibt der Adapter eine
Warnung mit den freigegebenen Etiketten ins Log.

## Mehrere Access Points

Ein Etikett funkt immer mit einem AP (**verbindender AP**). Gezeichnet wird es von
einem AP, den du wählst (**zeichnender AP**). Sind beide verschieden, gibt der zeichnende AP das Bild an den
verbindenden weiter. Das klappt meistens, kann aber hängen bleiben (siehe [Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#zeichnender-ap)).