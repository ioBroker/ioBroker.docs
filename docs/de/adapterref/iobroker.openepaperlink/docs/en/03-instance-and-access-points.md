---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md
title: Instanz und Zugriffspunkte
hash: 8/mulYuLEQQvgy2LDzrElVZMaupd3/j9ujfFLX56d5w=
---
# Instanz und Zugangspunkte

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorherige: [Installation](/#/docs/adapterref/iobroker.openepaperlink/docs/en/02-installation.md) | Nächste: [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md)

## Erstellen Sie eine Instanz

Falls der Administrator nach der Installation keine Instanz anlegt, öffnen Sie **Instanzen** im linken Menü und klicken Sie
auf das Pluszeichen (**Instanz hinzufügen**) beim Adapter **openepaperlink**. Öffnen Sie danach die Einstellungen der Instanz (Schraubenschlüssel oder ein
Klick auf den Namen `openepaperlink.0`).

Die Instanzeinstellungen haben neun Reiter: **Zugangspunkte**, **Verbindung**, **Überwachung**, **Schutzgrenzen**,
**KI-Bild**, **Tags**, **Einstellungen Zugangspunkte**, **Geister** und **Layouts**. Die Reiter Tags, Einstellungen Zugangspunkte,
Geister und Layouts sprechen mit der laufenden Instanz. Sie funktionieren nur, wenn die Instanz läuft und die Zugangspunkte gespeichert sind.

## Reiter "Zugangspunkte"

![Reiter "Zugangspunkte" mit zwei Zugangspunkten](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/access-points.png)

Jede Zeile ist ein Zugangspunkt:

- **Adresse (Host oder Host:Port):** IP-Adresse oder Hostname des Zugangspunkts, mit dem Port, falls dieser nicht 80 ist.
- **Schlüssel (a-z, 0-9, \_):** ein kurzer Name wie `ap1` oder `kitchen`. Er wird Teil der Objekt-IDs
  (`openepaperlink.0.aps.<key>.*`) und erscheint überall in der Oberfläche als Name des Zugangspunkts. Ändern Sie ihn
  später nicht, sonst legt der Adapter den Zugangspunkt unter dem neuen Schlüssel erneut an.

**Zugangspunkte suchen** sendet eine UDP-Suche ins lokale Netzwerk und trägt die gefundenen Zugangspunkte in die Tabelle ein.
Die Schaltfläche funktioniert nur, während die Instanz läuft. Speichern Sie danach mit **Speichern**. Mit dem Pluszeichen fügen Sie eine Zeile von Hand hinzu, die Pfeile
ändern die Reihenfolge.

Nach dem Speichern startet die Instanz neu, verbindet sich mit jedem Zugangspunkt und legt die Objekte `aps.<key>.*` und `tags.<MAC>.*` an (siehe
[Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md)). Die Tags erscheinen im Reiter [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md).

## Reiter "Verbindung"

| Feld                                                                       | Standard              | Bedeutung                                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verbindungstyp                                                             | WebSocket (empfohlen) | WebSocket meldet jede Änderung sofort. "Polling" fragt den Zugangspunkt in einem Intervall ab, für Netzwerke, in denen WebSocket nicht durchkommt.                                                                                                                                                                               |
| Abfrageintervall (s)                                                       | 60                    | Nur für "Polling".                                                                                                                                                                                                                                                                                                               |
| Tag als offline werten nach überfälliger Rückmeldung (Min)                 | 10                    | So lange nach der erwarteten Rückmeldung gilt ein Tag noch als erreichbar (`status.available`).                                                                                                                                                                                                                                  |
| Tags, die kein Zugangspunkt mehr kennt, nach (Tagen) als Geister markieren | 30                    | Siehe [Geister](#tab-ghosts).                                                                                                                                                                                                                                                                                                    |
| Niedriger Akkustand unter (V)                                              | 2.4                   | Grenzwert für `status.lowBat`.                                                                                                                                                                                                                                                                                                   |
| Die Texte der Bibliotheksvorlagen auf Englisch belassen                    | aus                   | Aus: Vorlagen der Bibliothek und unbearbeitete Kopien haben Texte in der Systemsprache. An: Sie sind auf Englisch; bereits geänderte Texte bleiben beim Neustart der Instanz erhalten. Siehe [Sprache der Vorlagentexte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#language-of-the-template-texts). |

## Reiter "Einstellungen Zugangspunkte"

![Reiter "Einstellungen Zugangspunkte" mit zwei Zugangspunkten](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ap-settings.png)

Jede Karte zeigt einen Zugangspunkt mit seinem Zustand (online, offline, "Funkmodul nicht online"), Schlüssel und Adresse, Firmware, Kanal
und die Anzahl der Einträge in seiner Datenbank. Ein Klick auf die Karte öffnet die Einstellungen des Zugangspunkts. Sie entsprechen denen in der
Weboberfläche des Zugangspunkts:

- Name, LED-Helligkeit, TFT-Helligkeit, Inhaltssprache, Zeitzone (POSIX-Zeitzone), Zeitstempel anzeigen.
- **Längster Schlaf zwischen Rückmeldungen** und **Kürzere Wartezeit bei Einrichtung**: Sie bestimmen, wie oft die Tags aufwachen. Kurze
  Zeiten machen Änderungen schneller sichtbar, entladen aber die Akkus. Hält eine Einstellung die Tags dauerhaft wach, warnt der Adapter im
  Protokoll und setzt `aps.<key>.info.sleepWarning`. Empfohlen: Kürzere Wartezeit bei Einrichtung aus, längster Schlaf 10 min.
- **Keine Aktualisierungen zwischen** (zwei Uhrzeiten, gleiche Stunde = aus): Ruhezeit des Zugangspunkts. In dieser Zeit verbraucht der Zugangspunkt keinen Strom für Anzeigen.
  Der Adapter holt danach automatische Sendungen nach.
- **Vorschaubilder**, **Nächtlicher Neustart**, **Tagliste sperren**.
- **Funk:** Kanal, Sub-GHz-Kanal, Bluetooth, Sendeleistung WLAN und AP-Erkennung (Multicast oder Broadcast). Jede Änderung hier
  erfordert vor dem Speichern eine Bestätigungsabfrage. Ein Kanalwechsel sorgt dafür, dass alle Tags den Zugangspunkt erneut suchen. US-Kanäle
  sind in Europa nicht zulässig.
- **Neustart** startet den Zugangspunkt neu (nach einer Bestätigungsabfrage). Die Tags behalten ihren Inhalt.
- **Erneut einlesen** liest die Einstellungen erneut vom Zugangspunkt. Dies veranlasst den Zugangspunkt außerdem, andere Zugangspunkte im Netzwerk zu suchen.
- **Schriftarten und Speicherplatz:** zeigt die Schriftarten aller APs nebeneinander, siehe [Schriftarten und Speicherplatz](#fonts-and-space).

Die Einstellungen stehen außerdem als Datenpunkte unter `aps.<key>.settings.*` zur Verfügung. Der Adapter schreibt, was dort schreibbar ist,
an den Zugangspunkt und liest es zurück.

### Schriftarten und Speicherplatz

![Tabelle "Schriftarten und Speicherplatz" mit zwei Access Points](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/ap-fonts.png)

Die JSON-Übertragung benötigt Schriftarten auf dem AP (siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#fonts)). Alle APs sollten dieselben
Schriftarten haben, da jeder AP ein Tag zeichnen kann. Die Tabelle befindet sich in den Einstellungen jedes APs und zeigt immer alle APs an:

- Die Kopfzeile zeigt den freien Speicher jedes APs. Jede Zeile ist eine Schriftart mit ihrer Herkunft (mit dem Adapter mitgeliefert, vom Adapter erstellt, andere Herkunft) und Größe.
- Für jeden AP steht dort **Auf dem AP**, **Nicht auf dem AP** oder **Andere Größe**. Name und Größe werden verglichen.
- **Verwendet von Layouts** listet die gespeicherten Layouts auf, die diese Schriftart verwenden.
- **Jetzt hochladen** spielt eine Schriftart auf jeden AP, der sie nicht besitzt (nach einer Bestätigungsabfrage und mit einer Prüfung des Speicherplatzes). Hat der AP eine andere Datei mit demselben Namen, heißt die Schaltfläche **Prüfen und ersetzen**: Sie ersetzt nach einer Bestätigungsabfrage eine frühere Version des Adapters, andere Dateien bleiben unverändert.

**Schriftarten angleichen** zeigt alle Schriftarten des Adapters, die auf mindestens einem AP fehlen, mit Größe, Ziel-APs und dem anschließend freien Speicherplatz. Schriftarten, die bereits auf einem AP vorhanden sind oder die ein Layout benötigt, sind angehakt; die Haken können Sie ändern. Nur die Schaltfläche **Jetzt hochladen** startet die Übertragung. Anschließend zeigt jede Schriftart ihr Ergebnis. Das Angleichen ersetzt nur frühere Versionen des Adapters, andere Dateien bleiben unverändert. Der Adapter lädt keine Schriftarten anderer Herkunft hoch: Diese übertragen Sie über die Weboberfläche des APs. Für das Angleichen müssen alle APs online sein.

## Reiter "Geister"

"Geister" sind Tags, die nur an einer Stelle existieren:

- **ioBroker-Objekte ohne Eintrag bei einem Zugangspunkt:** Kein Zugangspunkt kennt den Tag mehr (leerer Akku, abgebaut, an einem anderen Zugangspunkt gekoppelt),
  aber die Objekte `tags.<MAC>.*` sind noch vorhanden. Hat der Tag seit der eingestellten Anzahl von Tagen (Reiter **Verbindung**) nicht mehr gemeldet, wird er
  hier aufgelistet.
- **Veraltete Einträge bei den Zugangspunkten:** Ein Zugangspunkt hat den Tag noch in seiner Datenbank, aber er hat seit
  dieser Anzahl von Tagen bei keinem Zugangspunkt mehr gemeldet.

**Entfernen** löscht die ausgewählten Einträge: die Objekte in ioBroker und bei den Zugangspunkten per Löschbefehl (der Zugangspunkt gibt die
Löschung an alle Zugangspunkte weiter). Datenpunkte mit Einstellungen anderer Adapter (`common.custom`, zum Beispiel eine Aufzeichnung mit History
oder InfluxDB) bleiben erhalten. Der Dialog nennt sie, und nur das Kontrollkästchen **Auch diese löschen; ihre Einstellungen gehen verloren** entfernt
sie ebenfalls. Meldet sich ein entfernter Tag erneut, legt der Adapter ihn wieder an.

## Sendeschutz

Für einen Umzug oder einen Probelauf hat der Reiter **Schutzgrenzen** den Schalter **Sendeschutz: nur an Tags in der
Erlaubnisliste schreiben**. Solange er eingeschaltet ist, gehen Inhalte, Tag-Einstellungen und Befehle nur an die Tags im Datenpunkt
`openepaperlink.0.settings.sendAllowlist` (JSON-Liste von MAC-Adressen, leer = keine). Zugangspunkt-Einstellungen, Neustarts von Zugangspunkten und Schriftuploads
sind blockiert. Beim Start schreibt der Adapter eine Warnung mit den erlaubten Tags in das Protokoll.

## Mehrere Zugangspunkte

Ein Tag ist immer mit einem AP verbunden (**verknüpfter AP**). Ein AP, den Sie auswählen, zeichnet ihn (**zeichnender AP**). Wenn sich beide unterscheiden, gibt der zeichnende AP das Bild an den verknüpften AP weiter. Das funktioniert meistens, kann aber auch hängen bleiben (siehe [Tags](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#drawing-ap)).