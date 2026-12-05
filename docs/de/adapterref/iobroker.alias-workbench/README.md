---
chapters: {"pages":{"en/adapterref/iobroker.alias-workbench/README.md":{"title":{"en":"ioBroker.alias-workbench"},"content":"en/adapterref/iobroker.alias-workbench/README.md"},"en/adapterref/iobroker.alias-workbench/README_de.md":{"title":{"en":"ioBroker.alias-workbench"},"content":"en/adapterref/iobroker.alias-workbench/README_de.md"},"en/adapterref/iobroker.alias-workbench/docs/changes-detailed.md":{"title":{"en":"Changes in detail"},"content":"en/adapterref/iobroker.alias-workbench/docs/changes-detailed.md"},"en/adapterref/iobroker.alias-workbench/docs/aenderungen-ausfuehrlich.md":{"title":{"en":"Änderungen im Einzelnen"},"content":"en/adapterref/iobroker.alias-workbench/docs/aenderungen-ausfuehrlich.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.alias-workbench/README.md
title: ioBroker.alias-workbench
hash: L2FFV8vHUvwu1pgGBykC66YE+oLyvswMHz9xEzojdtM=
---
<img src="admin/alias-workbench.png" width="80" align="right" alt="logo">

# ioBroker.alias-workbench

Für alle, die Aliase verwenden – egal, von welchem Adapter das Gerät stammt:
HomeMatic, Tasmota, Zigbee, Shelly, Matter oder jedes andere. Die Werkbank erstellt
Aliase so, dass vis, Alexa und der Geräte-Adapter sie verstehen, und zeigt während
des Aufbaus an, ob sie brauchbar sind. Fertige Vorlagen werden für HomeMatic und
Tasmota mitgeliefert; für jedes andere Gerät erstellen Sie die Vorlage einmal selbst
und speichern sie als eigene Vorlage. Bei Tasmota prüft sie außerdem den Weg zum
Gerät: fehlende Befehlspunkte, deaktiviertes Publizieren, verzögerte Rückmeldungen.

_(Diese Anleitung auf Deutsch: [README\_de.md](/#/docs/adapterref/iobroker.alias-workbench/README_de.md).)_

---

## Warum

Ein Alias ist schnell erstellt und sieht danach immer in Ordnung aus. Ob er
brauchbar ist, entscheiden Dinge, die Sie **nicht sehen** können:

- ob die **Rollen** so gewählt sind, dass der Typ-Detektor ein Gerät erkennt
- ob die **Quelle** überhaupt existiert und einen Wert liefert
- ob die **Lesefunktion** eine Zahl oder `undefined` zurückgibt
- ob der **Schreibpfad** funktioniert

Ein Werkzeug, das nur Datenpunkte verknüpft, hilft bei keinem dieser Punkte.
Dieser Adapter zeigt alle vier schon während des Aufbaus an, nicht erst Stunden
später im Log.

### Warum ein Admin-Tab und keine Einstellungsseite

Die Werkbank ist ein **Admin-Tab** (`adminTab` in `io-package.json`) und läuft
ohne Adapterprozess (`mode: none`). Das ist bewusst so gewählt: Sie ist ein
interaktiver Editor – links ein Objektbaum, rechts der Entwurf mit Live-Werten,
ein Probelauf, bevor etwas geschrieben wird, ein Quellentausch, ein Vorlagenblatt.
Dafür taugt keine jsonConfig-Seite, die für Einstellungen gebaut ist. Die eigentlichen
Einstellungen der Instanz liegen dagegen auf einer normalen jsonConfig-Seite
(`adminUI.config: "json"`, in alle elf Sprachen übersetzt). Ohne Prozess verbraucht der Adapter keinen
Speicher, solange niemand den Tab geöffnet hat.

## Was es tut

![Die Werkbank mit ausgewähltem Gerät](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/01-device.png)

_Eine Tasmota-Steckdose im Baum ausgewählt: was der Detektor daraus macht, welche Vorlage gewonnen hat und jeder Datenpunkt mit dem Wert, den er jetzt liefert._

**Das Wesentliche zuerst, alles Weitere auf Wunsch.** Nach einem Klick auf ein Gerät
zeigt die Werkbank zunächst eine kurze Ansicht: als was das Gerät erkannt wurde,
Raum, Funktion, Ort und Name, eine Ampel aus den Prüfungen und eine Vorschau, wie der
Alias im Objektbrowser aussehen wird. Passt alles, ist der nächste Klick "Alias erstellen".
Für weitere Einstellungen wechseln Sie oben rechts zu **Detail** – dort steht alles,
was unten beschrieben wird. In welcher Ansicht ein Gerät öffnet, legt die Einstellung
_Bei Auswahl eines Geräts anzeigen_ fest.

**Live-Bericht des Detektors.** Der echte `@iobroker/type-detector` läuft gegen einen
Entwurf Ihres Alias, während Sie ihn bearbeiten. Ändern Sie eine Rolle, ändert sich der
Bericht mit – Sie sehen sofort, ob Sie ein Gerät gebaut haben oder einen Haufen loser
Werte, welche Mustersteckplätze belegt sind und welche noch frei sind.

**Live-Wertvorschau.** Jeder Datenpunkt zeigt, was seine Lesefunktion _jetzt gerade_
zurückgibt, neben dem Rohwert der Quelle. Eine Formel, die `undefined` ergibt oder
einen Fehler wirft, ist sichtbar, bevor etwas geschrieben wird.

![Eine geöffnete Datenpunktzeile](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/03-datapoint.png)

_Eine Zeile geöffnet: woher sie liest, welches JSON-Feld, die Lesefunktion, die Rolle – und der Mustersteckplatz, den diese Rolle füllt._

**JSON wird ohne eigene Formel aufgelöst.** Viele Geräte liefern ihre Messwerte nicht als
einzelne Datenpunkte, sondern als ein einziges JSON – Tasmota packt alles in
`tele/SENSOR`. Findet die Werkbank in einer Quelle gültiges JSON, zerlegt sie es und bietet
seine Felder in einer Auswahlliste an: `ENERGY.Power`, `ENERGY.Total`, `Wifi.Signal`. Ein Klick genügt,
die passende Formel erscheint von selbst – und in der abgesicherten Form:

```js
JSON.parse(val)?.ENERGY?.Power ?? null
```

Das `?.` ist keine Dekoration. `tele/SENSOR` ist ein Sammelbehälter, dessen Inhalt
von Gerät zu Gerät und von Nachricht zu Nachricht variiert; der nackte
`JSON.parse(val).ENERGY.Power`-Zugriff schlägt fehl, sobald `ENERGY` fehlt – der Alias liefert dann gar
nichts, und die Steuerung schreibt eine Warnung ins Log. Mit `?.` ist das Ergebnis
schlicht `null`. Und ist das Feld `0`, erhalten Sie `0`, nicht "kein Wert":
`??` greift nur bei `null` und `undefined`.

Das funktioniert in beide Richtungen. Trägt eine Zeile bereits eine Formel, liest die
Werkbank sie zurück und zeigt das gemeinte Feld an, statt "eigene Formel" – auch in der
nackten Schreibweise ohne `?.`. Nur was wirklich mehr tut als einen Feldzugriff
(`JSON.parse(val)?.POWER === "ON"`), bleibt eine eigene Formel und wird nicht angefasst. Und was Sie selbst
geschrieben haben, bleibt erhalten: Weicht Ihre Formel von der ab, die die Vorlage vorschlägt,
weist die Zeile darauf hin – geändert wird sie nur auf Ihren Wunsch.

**Rolle, Raum und Funktion werden ebenfalls in Ordnung gehalten.** Ein Alias ist mehr als
ein Bündel von Datenpunkten. Die Werkbank pflegt die drei Dinge, die ein Gerät in ioBroker
als Gerät erkennbar machen:

- **Die Rollen der Punkte** stammen aus der Vorlage oder dem Muster und folgen Ihnen, wenn Sie das Muster wechseln. `switch.light` passt nicht zu einem `socket`-SET. Die Rollenauswahl ist nach Mustersteckplatz gruppiert und zeigt an, welchen Steckplatz eine Rolle füllen würde und ob dieser noch frei ist. Wo ein Steckplatz mehrere Schreibweisen akzeptiert, werden alle angeboten: `LOWBAT` akzeptiert ebenso `indicator.lowbat` wie `indicator.maintenance.lowbat`, sodass die Schreibweise, die Ihre eigene Hardware verwendet, darunter ist. Veraltete Schreibweisen werden nicht angeboten.
- **Die Rolle des Kanals** ist der Gerätetyp selbst (`light`, `blind`, `thermostat`), so wie ihn der Geräteadapter des Admins führt - daran erkennen ihn andere Adapter.
- **Raum und Funktion** liegen nicht am Objekt, sondern in `enum.rooms.*` und `enum.functions.*`. Der Workbench schlägt beides vor - den Raum aus der Quelle, ihrem Namen oder dem Zielordner, die Funktion aus der Vorlage oder dem erkannten Gerätetyp -, trägt den Alias beim Schreiben dort ein und entfernt ihn wieder, wenn Sie die Zuordnung ändern. Verschieben Sie den Alias, wandert die Zuordnung mit; andere Mitglieder derselben Aufzählung bleiben unberührt.
- **Und ihre Bilder.** Der Admin liefert fertige Raum- und Funktionsvorlagen mit Icons mit. Wo einer bestehenden Aufzählung keine fehlt - bei aus einer Homematic CCU gespiegelten war das nie der Fall -, ergänzt der Workbench sie. Neben dem Feld sehen Sie vorher, was passieren wird. Siehe [Raum und Funktion](#room-and-function).

Nichts davon geschieht unbemerkt: Jede dieser Änderungen erscheint im Trockenlauf, bevor etwas geschrieben wird - auch die an Aufzählungen, schließlich handelt es sich dabei um fremde Objekte.

**Vorlagen.** Eine Vorlage beschreibt, wie aus einer Gerätequelle ein fertiges Alias-Gerät wird. Vorlagen sind einfache JSON-Dateien, eine pro Vorlage - siehe [Vorlagenformat](#template-format). Sechzehn liefert der Adapter mit: vier für Tasmota, einen einfachen Messpunkt und elf für Homematic - siehe [Was die mitgelieferten Vorlagen abdecken](#what-the-shipped-templates-cover).

**Eigene Vorlagen.** Bauen Sie ein Gerät - von Hand oder durch Anpassen einer mitgelieferten Vorlage - und speichern Sie es als eigene Vorlage. Was sich ableiten lässt, wird abgeleitet; was sich nicht ableiten lässt, wird abgefragt. Bevor etwas gespeichert wird, läuft ein Testlauf der neuen Vorlage gegen jedes Gerät im System und zeigt, auf welche Geräte sie passt, welche Vorlage dort gewinnt und welche Geräte dabei den Besitzer wechseln würden. Siehe [Eigene Vorlagen speichern](#saving-your-own-templates).

**Tasmota und MQTT.** Ein Tasmota-Gerät kommt über den MQTT-Adapter als Satz roher Topics an: `cmnd/`, `stat/`, `tele/` - kein Gerät, nur Datenpunkte. Der Workbench baut daraus nicht nur den Alias, sondern prüft auch den Weg zum Gerät:

- **Fehlende Befehlspunkte.** Ein `cmnd.POWER`, der nicht existiert, wird auf Knopfdruck angelegt - mit dem richtigen Topic und einer passenden Rolle.
- **Stumme Punkte.** Sie existieren, dürfen aber nicht senden: `publish` ist ausgeschaltet. Ein Alias, der über sie schaltet, tut nichts, und man sieht es nirgends. Der Workbench weist darauf hin und aktiviert das Senden auf Wunsch.
- **Verzögerte Rückmeldung.** Ohne `SetOption59` meldet Tasmota eine Änderung erst mit der nächsten Telemetrie - der Alias zeigt minutenlang den alten Wert. Der Workbench fragt das Gerät ab und schaltet die Einstellung ein.
- **Befehle abfragen.** Ist die Befehlsliste eines Geräts unbekannt, fragt der Workbench das Gerät (Status 11). Eine reine Abfrage, die nichts schaltet und nichts ändert.

**Bekannte Ausnahme: Schreiben in den Namensraum des MQTT-Adapters.** Normalerweise schreibt der Workbench nur nach `alias.*` und `enum.*`. Die Tasmota-Helfer sind die einzige Ausnahme. Das Anlegen eines Sendepunkts, das Aktivieren des Sendens, das Abfragen des Geräts und SetOption59 brauchen einen `cmnd`-Datenpunkt unter `mqtt-client.0.…`, und der Workbench legt ihn dort an oder ändert ihn. Das ist **standardmäßig deaktiviert**. Aktiviert wird es in den Instanzeinstellungen (_Anlegen und Ändern von Datenpunkten im MQTT-Adapter erlauben_). Ohne diese Option zeigt der Workbench, was zu tun wäre, und schreibt nichts außerhalb seines eigenen Namensraums.

Wenn Sie Ihre Tasmota-Geräte so anbinden, brauchen Sie für den Gerätaufbau keinen separaten Adapter: MQTT liefert die Daten, der Workbench macht daraus Geräte.

**Geräte mit mehreren Ausgängen.** Eine Steckdosenleiste oder ein Ventilblock hat `POWER1`, `POWER2`, … Da ein `socket`-Muster genau einen `SET` hat, wird jeder Ausgang zu einem eigenen Kanal, gruppiert unter einem gemeinsamen Ordner. Die Ausgangsnummern werden aus dem gelesen, was tatsächlich existiert - Lücken sind erlaubt.

**Verschieben, umbenennen, Quelle tauschen.** Eine ID lässt sich im Objektspeicher nicht ändern, deshalb heißt Verschieben immer: neu anlegen, Aufzählungszuordnungen verschieben, altes löschen - in dieser Reihenfolge, damit ein Fehler zwei Aliase zurücklässt statt keinen. Das Tauschen der Quelle lässt den Alias unverändert und zeigt ihn nur neu auf die Quelle, was Sie wollen, wenn ein Gerät ausgefallen ist. Siehe [Quelle tauschen](#swapping-a-source).

**Wer verweist auf diesen Alias?** Bei einem bestehenden Alias durchsucht das Feld **Verwendet in** auf Klick nach seiner ID und der ID seiner Quelle: in Skripten, Aufzählungen, den Einträgen am Datenpunkt selbst (`common.custom`, etwa Historie oder Sprachassistenten), allen geladenen Objekten und den Dateien von Instanzordnern wie `vis.0` und `vis-2.0`. Beim Verschieben und Entfernen nennt der Workbench die Skripte, die den Alias verwenden, bevor etwas geschieht.

**Fehlende Plätze erraten.** Ein Gerät, das auf kein Muster passt, ist oft kein unbekanntes Gerät - es fehlt lediglich eine Rolle. **Fehlende Plätze erraten** setzt Rollen im Entwurf und lässt den Erkenner erneut entscheiden. Es läuft nur auf diesen Knopf, nie bei der normalen Erkennung, jede geratene Zeile ist markiert, und solange eine geratene Zuordnung unentschieden ist, bleiben die Schreibknöpfe gesperrt. Nicht zu entscheiden gilt nicht mehr stillschweigend als Ja.

![Der Trockenlauf](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/02-dry-run.png)

_Der Trockenlauf, bevor etwas geschrieben wird: elf Objekte, zehn neu, eines würde überschrieben - jeweils mit Ziel und Quelle._

**Nichts wird ohne Testlauf geschrieben.** Der Testlauf listet jedes Objekt auf, das angelegt, geändert oder entfernt würde, als vollständiges JSON. Bei allem, was sich ändert, werden **Vorher und Nachher nebeneinander** dargestellt, Zeile gegen Zeile, sodass Sie sehen, _was_ sich ändert und nicht nur, _dass_ sich etwas ändert. Reihenfolge der Felder und nachgestellte Kommas werden zuerst normalisiert, sonst würden ohne Grund halb so viele Zeilen markiert. Erst danach können Sie schreiben. Existiert eine Quelle nicht, wird das Schreiben blockiert: Der js-controller merkt sich eine fehlende Quelle dauerhaft, und nur das Löschen und Neuanlegen des Objekts behebt das.

## Status

![Die Prüfungen](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/06-checks.png)

_Die Prüfungen laufen parallel und verändern nichts. Hier schlägt eine davon fehl: Der Alias würde fertig aussehen, aber sein Schalter könnte nicht senden, weil das Veröffentlichen am MQTT-Befehlspunkt deaktiviert ist._

- Die Anwendung läuft als Admin-Tab; der Adapter selbst startet keinen Prozess (`mode: none`). Die Instanz existiert nur, um die Einstellungen zu speichern.
- Die Oberfläche ist in allen elf Admin-Sprachen verfügbar, mit einem einzigen Wörterbuch unter `admin/i18n/`, das vom Tab und von der Einstellungsseite gemeinsam genutzt wird. Eine unbekannte Sprache fällt auf Englisch zurück.
- 16 mitgelieferte Vorlagen: elf für Homematic, vier für Tasmota und eine einfache Messstelle. Geräte anderer Adapter werden auch ohne Vorlage anhand ihrer Rollen erkannt; mit einer eigenen Vorlage ist das nächste Gerät derselben Art mit einem Klick angelegt.
- **Grenzen der Suche "Referenziert in":** Datenpunktwerte werden nicht durchsucht (zum Beispiel eine als JSON gespeicherte Konfiguration), und IDs, die im Code zusammengesetzt werden (`'alias.0.' + room + '.Light'`), können durch keine Textsuche gefunden werden. Das Feld weist selbst darauf hin.

## Installation

Öffnen Sie die ioBroker-Admin-Oberfläche, gehen Sie zu **Adapter**, suchen Sie nach **Alias Workbench** und legen Sie eine Instanz an. Laden Sie danach die Admin-Oberfläche neu und wählen Sie **Alias Workbench** im linken Menü.

## Warum der Baum Geräte anzeigt, die nicht existieren

Bei MQTT legt ioBroker nur Objekte für die Datenpunkte selbst an. Ein Topic wie `SmartHome/Bastelzimmer/Gartenpumpe/stat/POWER` erzeugt ein einziges Objekt für `stat.POWER` - die Ebene `Gartenpumpe` ist nur ein Teil des Namens, kein Objekt.

Der Typ-Detektor sucht jedoch nach einem `channel` oder `device`, unter dem er Datenpunkte gruppieren kann. Er findet keines und erkennt daher kein Gerät, sodass Alexa, Matter und Material nichts haben, woran sie sich anhängen können.

Diese Lücke füllt der Alias: `alias.0.…Gartenpumpe` ist ein echter Kanal mit passenden Rollen darunter. Die Workbench erlaubt es Ihnen daher, einen nicht existierenden Knoten im Baum auszuwählen und daraus ein Gerät aufzubauen.

## Was ein bestehender Alias beisteuert

![Ein bestehender Alias im Bearbeitungsmodus](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/05-alias.png)

_Ein Alias, der bereits existiert. Seine eigenen Rollen und Formeln haben Vorrang vor der Vorlage, die freien Steckplätze des Lichtmusters sind unten aufgelistet, und die drei Verwaltungsschaltflächen erscheinen nur in diesem Modus._

Wählen Sie eine Quelle, die bereits einen Alias hat, gewinnt der Alias. Rolle, Typ, Einheit, Werteliste, Beschriftung, Formeln, beide Quellen und die Häkchen stammen aus dem Gespeicherten - und zwar in **beiden** Ansichten, "Alias anlegen" und "Alias bearbeiten".

Früher trug dieselbe Zeile je nach Tab eine andere Rolle, und das Aktualisieren wirkte in jedem Tab anders. Jetzt ändert das Aktualisieren für sich allein nichts.

Verlangt die Vorlage etwas anderes, zeigt die Zeile das an - _"Vorlage: sensor.window"_ - und eine Schaltfläche oberhalb der Liste bietet an, die Vorlage anzuwenden. Das ist ein Klick, niemals eine Nebenwirkung. Die Beschriftung ist davon ausgenommen: Der Anzeigename gehört dem, der ihn eingegeben hat.

## Eine Quelle austauschen

Ein Gerät geht kaputt und wird ersetzt. Der Alias soll dabei genau so bleiben, wie er ist - gleiche ID, gleiche Aufzeichnung, gleicher Raum und gleiche Funktion - und nur auf eine andere Stelle verweisen. **Quelle tauschen…** erledigt genau das und ändert nur `common.alias.id` pro Datenpunkt sowie `native.quelle` am Kanal.

Jeder Datenpunkt wird in drei Schritten zugeordnet, und der Dialog zeigt an, welcher Schritt verwendet wurde:

1. **gleicher relativer Pfad** unterhalb des neuen Geräts - `…ABC.1.STATE` → `…XYZ.1.STATE`
2. **über die Vorlagenzeile** - findet `LOWBAT` auf einem Gerät, das es als `LOWBAT` schreibt, wo das alte `LOW_BAT` sagte
3. **geraten** anhand von Name oder Rolle - bewusst schwach, und als **geraten** markiert, damit Sie es prüfen

Zeilen ganz ohne Treffer werden rot und bieten ein Kontrollkästchen an: _diesen Punkt beim Tauschen entfernen_. Lassen Sie es unangekreuzt, bleibt der Punkt bestehen und zeigt weiterhin auf die alte Quelle - erlaubt, aber sichtbar.

Zwei Dinge prüft der Dialog besonders sorgfältig. Er nennt die alte Quelle auch dann, wenn das Gerät **nicht mehr vorhanden** ist - das ist der Normalfall bei "Gerät defekt". Und er warnt, wenn die neue Quelle anders misst: _"Achtung: ACTUAL: Wertebereich 0..100 → 0..255"_. Der Alias behält seine Formeln; zählt das neue Gerät anders, stimmen die Zahlen danach nicht mehr, und sonst würde Sie nichts darauf hinweisen.

## Raum und Funktion

Beides liegt in `enum.rooms.*` / `enum.functions.*`, nicht am Objekt - deshalb schreibt die Workbench an dieser einen Stelle außerhalb von `alias.`. Alles andere außerhalb dieses Namensraums wird niemals angefasst.

Der Vorschlag stammt der Reihe nach von: dem Raum, der bereits an der Quelle oder einem ihrer Kanäle hinterlegt ist, dem Gerätenamen (`FK_Max_Spielzimmer` → `Max_Spielzimmer`), dem Zielordner. Die Funktion kommt aus dem Feld `enumFunction` der Vorlage oder, wenn die Vorlage keines hat, aus dem erkannten Typ.

Der Admin liefert 62 Funktions- und 58 Raumvorlagen, jeweils mit Bild. Die Workbench kopiert sie nicht; sie liest sie zur Laufzeit aus dem eigenen Bundle des Admins aus, sodass nie zwei Listen auseinanderlaufen. Schlägt das fehl, zeigt das Feld stillschweigend nur das an, was tatsächlich vorhanden ist, und vermerkt dies in der letzten Zeile, statt ohne ersichtlichen Grund leer zu wirken.

**Das Bild wird angezeigt, bevor es geschrieben wird.** Neben jedem der beiden Felder steht das Bild der gewählten Aufzählung: ausgefüllt, wenn bereits eines gespeichert ist, verblasst mit einer kleinen Ecke **neu**, wenn die Werkbank beim Schreiben eines hinzufügen würde, und gar nichts, wenn der Katalog den Namen nicht kennt oder der Schalter ausgeschaltet ist. Die Einstellungsseite ist so direkt in der Zeile sichtbar, statt aus einem Probelauf erraten werden zu müssen.

## Einstellungen

Die Instanz hat keinen Prozess; ihre Einstellungen bestimmen nur, wie die Werkbank schreibt. Vier Schalter, alle standardmäßig eingeschaltet - und wenn `native` völlig fehlt, gelten dieselben Standardwerte, statt dass alles als ausgeschaltet zählt:

| Schalten           | Was es tut                                                                                                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ikonRaeume`       | ein fehlendes Bild zu einem **Raum** hinzufügen                                                                                                                          |
| `ikonFunktionen`   | dasselbe für eine **Funktion**                                                                                                                                           |
| `ikonErsetzen`     | auch einen Eintrag ersetzen, der kein Bild ist. Die Standardräume von ioBroker enthalten `icon: "Bedroom"` - ein bloßes Wort, das als defektes Kästchen dargestellt wird |
| `vorlagenVomAdmin` | die Raum- und Funktionsvorlagen des Admins überhaupt anbieten                                                                                                            |

Der Tab liest sie **einmal beim Laden**. Nach dem Speichern laden Sie den Tab neu.

## Was die mitgelieferten Vorlagen abdecken

Der Adapter bringt sechzehn Vorlagen mit. Vier für Tasmota, einen für einen einfachen Messpunkt - und elf für Homematic, wo das Interessante nicht ist, dass eine Vorlage passt, sondern dass die **richtige** passt. Die Geräte sehen in den Daten ähnlich aus; was sie unterscheidet, ist jeweils ein einziger Datenpunkt:

| Unterschieden nach                               | Was ist was                                                                                                      |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `1.WORKING`                                      | Schaltaktor, kein Fensterkontakt - beide haben `1.STATE`                                                         |
| `2.STATE`                                        | Mehrkanal-Aktor; die Einkanal-Vorlage lehnt ab, wenn dieser vorhanden ist                                        |
| `1.LEVEL_REAL` gegenüber `1.STOP`                | Dimmer gegenüber Rollladen - beide haben `1.LEVEL`                                                               |
| `1.ERROR`                                        | klassischer Fensterkontakt gegenüber HmIP, der einen booleschen Wert aus einer Zahl berechnet                    |
| `0.SABOTAGE`                                     | für den HmIP-Kontakt erforderlich. Ohne ihn passten `1.STATE` + `0.LOW_BAT` auf zwölf Geräte, acht davon Aktoren |
| `1.LEVEL` / `1.HUMIDITY` / `4.SECTION`           | Heizkörperventil gegenüber Wandthermostat gegenüber Heizgruppe                                                   |
| `1.TEMPERATURE` gegenüber `1.ACTUAL_TEMPERATURE` | ein einfacher Sensor gegenüber einem, der außerdem einen Wert setzt                                              |

Die eigenen Empfänger der CCU - `HM-RCV-50`, `HmIP-RCV-50`, `RPI-RF-MOD` - passen absichtlich auf nichts. Fünfzig nackte `LEVEL`-Kanäle sind kein Gerät.

Wird eine Vorlage abgelehnt, nennt die Auswahl den Grund: _"1.LEVEL fehlt"_, nicht _"passt nicht"_. Ein Grund, auf den Sie nicht reagieren können, ist kein Grund.

**Zur Rolle Verbrauch.** Vier Vorlagen (`messpunkt`, `tasmota-lampe`, `tasmota-mehrfach`, `tasmota-steckdose`) geben der Zeile `CONSUMPTION` die Rolle `value.energy.consumed`. Das ist die richtige: Die Einheit ist Wh, also **Energie** und nicht Leistung, und gehört daher unter `value.energy.*` statt zu den Watt in `value.power.*`. Genau deshalb ist `value.power.consumption` in der [Liste der Zustandsrollen](https://github.com/ioBroker/ioBroker.docs/blob/master/docs/en/dev/stateroles.md) von ioBroker durchgestrichen.

Bis `@iobroker/type-detector` 6.0.2 gab es ohnehin keine Wahl: Das Muster `consumption` erkannte `CONSUMPTION` nur mit der durchgestrichenen Rolle, und ein Punkt mit der korrekten fiel stillschweigend aus dem erkannten Gerät heraus. Gemeldet als [Issue 334](https://github.com/ioBroker/ioBroker.type-detector/issues/334), behoben in PR 339; seit 6.0.3 akzeptiert die Stelle beides (`/^value\.(energy\.consumed|power\.consumption)$/`).

**Wer einen solchen Alias mit einem älteren Detektor liest, verliert den Punkt.** Betroffen ist nicht die Werkbank, sondern jeder Adapter, der den Alias liest - und jeder bringt seine **eigene** Detektorversion mit, manche über npm, manche in sein Frontend eingebacken, wo kein `package.json` sie verrät. Gemessen an einem Live-System am 14.10.2026:

| Leser                              | Version                           | akzeptiert `value.energy.consumed`?                       |
| ---------------------------------- | --------------------------------- | --------------------------------------------------------- |
| `iobroker.admin`, Geräteverwaltung | in ein Frontend-Asset eingebacken | nein - das Bundle enthält nur `value\.power\.consumption` |
| `iobroker.devices`                 | in ein Frontend-Asset eingebacken | nein, ebenso                                              |
| `iobroker.matter`                  | 5.0.15 über npm                   | nein, `/^value\.power\.consumption$/`                     |
| `@iobroker/mcp-server`             | 6.0.1 über npm                    | nein, gleiche Linie                                       |
| `iobroker.hm-rpc`                  | 4.6.4, oberste Ebene              | nein - liest aber keine Aliase                            |

Gemessen wurde am Muster selbst und nicht an einer Versionsnummer: In beiden eingebackenen Bundles erscheint `energy.consumed` nirgends. Der Verbrauch fehlt dort also, bis der lesende Adapter nachzieht. Bestehende Aliase mit der alten Rolle bleiben überall erkannt, der Ausdruck akzeptiert sie weiterhin. Jede der vier Zeilen nennt den Grund in einem Feld `_role`.

### Rollenwissen neben den Zeilen

Eine Vorlage kann `extraPoints` enthalten: Rollen für Datenpunkte, die keine eigene Zeile bekommen. Ohne sie zeigte "alle Datenpunkte des Geräts" bei den meisten Zeilen _keine Rolle_, weil hm-rpc das Feld einfach leer lässt. Ein `*.NAME`-Platzhalter wirkt pro Kanal, sodass `2.LEVEL` und `3.RAMP_TIME` abgedeckt sind, ohne jeden Kanal einzeln aufzulisten. Das ändert nichts daran, welche Vorlage gewinnt - angereichert werden nur die Rohzeilen.

## Eigene Vorlagen speichern

Die Schaltfläche **Als Vorlage speichern …** macht das gerade betrachtete Gerät wieder zu einer Vorlage. Pfade werden relativ zum Gerät, `JSON.parse(val).ENERGY.Power` wird wieder zu `jsonField: "ENERGY.Power"`, und Rollen, Einheiten und Formeln bleiben erhalten.

Was eine Vorlage von sich aus nicht wissen kann, ist, **welche Datenpunkte ein Gerät zu genau dieser Art von Gerät machen**. Das ist eine Aussage über alle künftigen Geräte, deshalb fragt der Dialog nach:

- **erforderliche Datenpunkte** - vorgeschlagen (alles mit einem Schreibpfad ist standardmäßig erforderlich), von Ihnen mit einem Häkchen pro Zeile entschieden. Jeder zusätzliche erforderliche Punkt macht die Vorlage genauer und zugleich spröder.
- **Inhaltsprüfungen** - werden überall vorgeschlagen, wo ein JSON-Feld gelesen wird. Genau das unterscheidet "Steckdose" von "Steckdose mit Messung", daher werden sie angeboten, aber nicht angehakt.
- **Namenshinweis** - wird nie abgeleitet. Ein Namenshinweis dient ausschließlich dazu, Gleichstände zwischen Vorlagen aufzulösen, die gleich gut passen; MQTT kann eine Lampe nicht von einem PC unterscheiden.
- **Mehrere Ausgänge** - ein Haken plus die Nummer, die diesen Ausgang kennzeichnet. `stat.POWER1` wird dann zu `stat.POWER%N%`; ersetzt wird nur am Ende eines Pfadsegments, damit `ENERGY.Power` unverändert bleibt. Verweist der Entwurf noch auf die anderen Ausgänge, weist der Dialog darauf hin: Eine solche Vorlage würde dann nur genau auf dieses eine Gerät passen.
- **Darf nicht existieren** - Datenpunkte, deren Vorhandensein die Vorlage ausschließt.

Anschließend zeigt der Probelauf, was die Erkennung tatsächlich erfasst, bevor etwas gespeichert wird.

### Vorlagen verwalten

Die dritte Ansicht neben **Quellen** und **Aliasen** ist **Vorlagen**: Dort sehen Sie jede Vorlage mit ihrer Erkennung, ihren Datenpunkten, einem dauerhaften Probelauf und dem rohen JSON. Alles, was eine eigene Vorlage betrifft, lässt sich dort ändern: Name, Rang, Namenshinweis, die erforderlichen und die ausgeschlossenen Datenpunkte sowie jeder einzelne Datenpunkt selbst - ein Klick auf eine Zeile öffnet dessen Rolle, Typ, Einheit, Pfade, Formeln und Markierungen. Datenpunkte lassen sich hinzufügen und entfernen. Der Probelauf darunter reagiert auf jede Änderung, sodass Sie sehen, welche Auswirkung eine Bearbeitung auf die Erkennung hat, bevor Sie speichern.

Mitgelieferte Vorlagen lassen sich nicht bearbeiten - so bleiben sie immer in dem Zustand, in dem sie ausgeliefert wurden. _Bearbeitbare Kopie erstellen_ legt Ihnen eine Kopie unter derselben ID an, die das Original überdeckt; löschen Sie diese Kopie, erscheint die mitgelieferte Vorlage wieder. _Duplizieren_ bei einer eigenen Vorlage vergibt ihr eine neue ID, für eine Variante, die neben dem Original steht, statt es zu ersetzen.

Der Import akzeptiert eine Vorlage pro Datei, und zwar exakt im Format unter `admin/vorlagen/`. Beim Import wird nichts gespeichert: Die Datei erscheint zunächst als Vorschau, mit einer Zeile, die angibt, was das Speichern bewirken würde - anlegen, die eigene Version ersetzen oder eine mitgelieferte überdecken.

Ihre Vorlagen liegen in `native.vorlagen` des Objekts der Instanz, sodass sie `iobroker upload` und Adapter-Updates überdauern und Teil eines Backitup-Backups sind. Hat eine eigene Vorlage dieselbe `id` wie eine mitgelieferte, überdeckt sie diese. Speicher- und Austauschformat sind dasselbe JSON, daher kann eine gelungene Vorlage unverändert in das Paket übernommen werden.

### Wie eine Vorlage ausgewählt wird

Passen mehrere Vorlagen, entscheidet folgende Reihenfolge über den Sieger:

1. **wie viele Datenpunkte die Vorlage tatsächlich verifiziert hat** - erforderliche Punkte, bei Geräten mit mehreren Ausgängen je Ausgang, plus Inhaltsprüfungen, die positiv ausfielen
2. **der Namenshinweis**, bei Übereinstimmung
3. **eine eigene Vorlage** vor einer mitgelieferten
4. ** `priority` **, damit dasselbe Gerät immer auf die gleiche Weise erkannt wird

Die Reihenfolge ist wichtig. Dass zuerst die Belege gezählt werden, verhindert, dass eine absichtlich erstellte Vorlage gegen eine mitgelieferte verliert, deren Stichwort zufällig im Gerätenamen vorkommt.

Beachten Sie, was Schritt 3 für Aktualisierungen bedeutet: Eine eigene Vorlage **kann von einer mitgelieferten Vorlage bei `priority` nicht überholt werden**. Dieser Schritt steht in der Reihenfolge über `priority`, sodass keine künftige Version dieses Adapters einer Vorlage, die Sie erstellt haben, ein Gerät unbemerkt wegnehmen kann. `priority` entscheidet nur bei Gleichstand zwischen Vorlagen derselben Herkunft. Deshalb wird eine neue eigene Vorlage auch nur innerhalb der eigenen Vorlagen nummeriert; die mitgelieferten Nummern werden dabei vollständig ignoriert.

Eine mitgelieferte Vorlage kann bei Schritt 1 trotzdem gewinnen, indem sie streng mehr Datenpunkte verifiziert. Das ist beabsichtigt: Mehr Belege sollen gewinnen. Es betrifft nur Geräte, die Sie noch nicht angelegt haben, denn ein fertiggestellter Alias speichert die Vorlage, aus der er stammt, und behält sie bei.

## Was eine Vorlage standardmäßig anhakt

Ob ein Datenpunkt einen Platz im Typerkennungs-Muster hat, ist **nicht** das Kriterium. Das entscheidet nur, _wo_ der Punkt landet: innerhalb des Geräts oder in einem separaten Info-Gerät. Ob jemand ihn braucht, sagt es nichts aus. Das Muster `thermostat` hat 24 Plätze, `socket` hat 14; dort ist alles aufgeführt, was jemals in einem solchen Gerät stehen könnte, bis hin zu Frequenz und Scheinleistung.

Das Kriterium ist der Zweck: **Haken Sie an, was Sie zum Betrieb des Geräts brauchen und um zu bemerken, wenn etwas nicht stimmt.** Sollwert, Istwert und die Signale, die einen Ausfall ankündigen: `LOWBAT`, `UNREACH`.

Nicht angehakt werden Diagnosewerte: Signalstärke, Betriebszeit, Rampenzeiten, Sperrmarkierungen. Diese haken Sie an, wenn Sie einem Problem nachgehen.

Die **Batteriespannung** scheint in die erste Gruppe zu gehören: Sie sinkt über Wochen sichtbar, während `LOW_BAT` erst umschaltet, wenn der Wechsel ohnehin fällig ist. Trotzdem bleibt sie unangehakt, weil der Detektor keinen Platz dafür hat. Muster werden aus zwei gemeinsamen Gruppen zusammengesetzt:

```
maintenance  WORKING UNREACH LOWBAT MAINTAIN ERROR DIRECTION
             CONNECTED RSSI ON_TIME BATTERY   value.battery   unit %
metering     ELECTRIC_POWER CURRENT VOLTAGE CONSUMPTION
             FREQUENCY SPEED POWER            value.voltage   unit V
```

`VOLTAGE` steht zwischen Strom und Verbrauch: Es ist die **Netzspannung eines Messgeräts**, nicht die Zellspannung eines Sensors. Ein Fensterkontakt hat keine Messgruppe und damit auch keinen Spannungsplatz; der vorhandene Platz, `BATTERY`, bedeutet einen Prozentwert. Volt in einen der beiden zu schreiben, ist falsch, deshalb wird der Punkt angeboten und weggelassen.

Zwei Dinge setzen diese Regel außer Kraft:

- Ein Datenpunkt, der dieselbe **Quelle** liest wie ein bereits angehakter, wird nie angehakt. Andernfalls stünde derselbe Wert zweimal im Alias, und die siebte Prüfung meldet dies zu Recht. Homematic-Schaltaktoren haben keinen separaten Rückmeldewert: `1.STATE` ist beides, daher bleibt bei ihnen `ON_ACTUAL` unangehakt.
- Wo der Zweck ein Tick verlangt, das Muster aber **keinen Slot** hat, sollten Sie abwägen: Der Punkt landet dann in einem Info-Gerät neben dem richtigen. Bei einem einzelnen Wert lohnt sich das selten, und die Vorlage muss das ausdrücklich sagen: `note`. Prüfen Sie außerdem, was ein Slot **bedeutet**, bevor Sie ihn verwenden. Ein übereinstimmender Name ist nicht gleichbedeutend mit einem übereinstimmenden Zweck, wie der Spannungsfall oben zeigt.

## Vorlagenformat

![Ein Vorlagenblatt](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/04-template.png)

_Eine mitgelieferte Vorlage, schreibgeschützt: Kopfzeile, was existieren muss und was nicht existieren darf, damit sie passt, sowie ihre Datenpunkte. "Eigene Kopie" macht sie bearbeitbar._

Pro Vorlage eine JSON-Datei unter `admin/vorlagen/`. Beispiel:

```jsonc
{
  "id": "tasmota-steckdose",
  "version": 1,
  "rang": 20,
  "name": { "en": "Tasmota socket", "de": "Tasmota-Steckdose" },
  "geraetetyp": "socket",

  "erkennung": {
    "erforderlich": ["stat.POWER", "cmnd.POWER"],
    "inhalt": { "tele.SENSOR": "ENERGY" },
    "namenshinweis": "steckdose|dose|plug|socket"
  },

  "zustaende": [
    { "name": "SET", "rolle": "switch", "typ": "boolean",
      "lesen": "stat.POWER", "schreiben": "cmnd.POWER",
      "schreibformel": "val ? \"ON\" : \"OFF\"" },

    { "name": "ELECTRIC_POWER", "rolle": "value.power", "einheit": "W",
      "lesen": "tele.SENSOR", "feld": "ENERGY.Power", "optional": true },

    { "name": "TODAY", "rolle": "value", "einheit": "kWh",
      "lesen": "tele.SENSOR", "feld": "ENERGY.Today",
      "optional": true, "vorgabeAus": true }
  ]
}
```

| Schlüssel             | Bedeutung                                                                                            |
| --------------------- | ---------------------------------------------------------------------------------------------------- |
| `detection.required`  | Diese Datenpunkte müssen existieren, andernfalls passt die Vorlage nicht                             |
| `detection.content`   | Der genannte Datenpunkt muss dieses Feld in seinem JSON enthalten                                    |
| `detection.forbidden` | Diese Datenpunkte dürfen **nicht** existieren, andernfalls passt die Vorlage nicht                   |
| `detection.nameHint`  | Entscheidet nur zwischen Vorlagen, die gleich gut passen                                             |
| `priority`            | Letztes Entscheidungskriterium, damit dasselbe Gerät immer auf dieselbe Weise erkannt wird           |
| `optional`            | Der Zustand wird übersprungen, wenn seine Quelle oder ihr JSON-Feld fehlt                            |
| `offByDefault`        | Vorgeschlagen, aber nicht geprüft - siehe **Was eine Vorlage standardmäßig ankreuzt** weiter unten   |
| `jsonField`           | Erzeugt die Lesefunktion `JSON.parse(val).<field>`                                                   |
| `multiple` + `%N%`    | Ein Gerät pro Ausgang; die Anzahl wird aus dem Vorhandenen ermittelt                                 |
| `valueList`           | Werteliste für den Datenpunkt - Slots wie EFFECT werden ohne sie nicht erkannt                       |
| `absolute`            | `read` ist eine vollständige Objekt-ID und nicht relativ zum Gerät - dasselbe Objekt für jedes Gerät |
| `caption`             | Der Anzeigename des Datenpunkts, falls er sich vom Slot-Namen unterscheiden soll                     |
| `decimals`            | Nachkommastellen für die Wertanzeige                                                                 |

`forbidden` ist das, was eine einzelne Steckdose wirklich von einer Mehrfach-Steckdose unterscheidet: Die einzelne hat keinen `stat.POWER2`. Ein fehlender Datenpunkt zählt bewusst **nicht** als Nachweis, da sonst eine Liste erfundener Ausschlüsse den Punktestand einer Vorlage künstlich erhöhen könnte.

Datenpunktnamen werden als Ausweichlösung ohne Berücksichtigung der Groß- und Kleinschreibung verglichen, weil MQTT die Schreibweise übernimmt, wie sie veröffentlicht wurde. Dieselbe Geräte-Familie sendet `cmnd.POWER` auf dem einen Gerät und `cmnd.power` auf dem nächsten.

## Hintergrund

```
source (e.g. mqtt-client.0.…)
   ↓  a template is matched and applied
draft in memory  →  object image  →  type-detector  →  report
   ↓  dry run
alias.0.<folder>.<device>          channel + states with common.alias
```

Der Entwurf verändert die Objektdatenbank nie. Der Detektor läuft gegen ein Abbild des Entwurfs, weshalb der Bericht sofort reagiert und beim Experimentieren nichts kaputtgehen kann.

Der Typ-Detektor ist eine echte npm-Abhängigkeit und wird mit esbuild für den Browser gebündelt. Er wird niemals in den Quellbaum kopiert. Eine eingefrorene Kopie, die von der Bibliothek abweicht, war die größte Schwäche des bisherigen Alias-Managers.

## Entwicklung

Nach dem Klonen laden Sie die Abhängigkeiten wie bei jedem Node-Projekt üblich, und führen danach das Build-Skript aus:

```bash
npm run build      # bundles @iobroker/type-detector into admin/detector.js
```

`npm run build` betrifft **nur** das Detektor-Bundle. Die Module des Tabs werden unverändert ausgeliefert. Ein Modul bearbeiten und den Tab neu laden - mehr braucht es für den Zyklus nicht. Auf einer laufenden Installation cacht der Admin Adapterdateien, daher ist `iobroker upload
alias-workbench` nach dem Kopieren nötig, damit der Browser die Änderung sieht.

Es gibt ein einziges Wörterbuch, `admin/i18n/`, mit allen elf Sprachen. Der Admin lädt es für die Einstellungsseite (`jsonConfig` mit `"i18n": true`). Der Tab lädt dieselben Dateien aus `admin/js/sprache.js`. Eine Sprache, die nicht in der Liste steht, fällt auf Englisch zurück. Achten Sie auf Zeichenketten, die direkt in `admin/tab.html` stehen: Sie werden zur Laufzeit ersetzt, und eine, die niemand angebunden hat, bleibt in allen Sprachen unbemerkt auf Englisch.

Der Tab besteht aus **34 ES-Modulen** unter `admin/js/`, die der Browser als Module lädt. Dafür gibt es keinen Build-Schritt. Das gesamte Styling liegt in einer einzigen Datei, `admin/css/werkbank.css`. Da eine Modulgrenze falsch überschritten werden kann, und der Browser das erst zur Laufzeit bemerkt, prüft `npm test` vor jedem Commit, dass alles noch gebündelt wird, dass jeder Bezeichner deklariert oder importiert ist und dass alle elf Sprachdateien dieselben Schlüssel enthalten.

## Hintergrund

- [@iobroker/type-detector](https://github.com/ioBroker/ioBroker.type-detector) - entscheidet, was als Gerät zählt, anhand von Rollen statt Namen
- [Tasmota](https://tasmota.github.io/docs/) - die Geräte-Familie, die die mitgelieferten Vorlagen abdecken
- [ioBroker-Aliase](https://github.com/ioBroker/ioBroker.docs) - Aliase sind ein Kernmerkmal des js-controllers, nicht eines einzelnen Adapters

## Changelog

### 0.15.0 (2026-12-03)
* **A short view on the right — the first impression no longer overwhelms.** After clicking a device, the workbench now shows a summary by default: what it recognised the device as, room, function, place and name (the same fields as before), a traffic light from the checks, and a preview of how the alias will look in the object browser — new rows green, changed ones orange, removed ones struck through, with the device's current values. If everything fits, "Create alias" right below the preview is all that is left; next to it are "Checks" and "I need to set more". Template box, pattern choice, MQTT card and the row list are still there: the switch **Short | Detail** at the top right shows today's view unchanged.
* **Rows a check is about are marked.** In the detailed view, a row named by a check now carries a sign in front of its name — red ✕ for an error, orange ! for a hint, the text of the check as tooltip; a click opens the row. Before, you only saw it in the "Checks" dialog and had to look for the row. The traffic light of the short view also shows what the MQTT card reports in its header (offline, send points missing, delayed feedback).
* **"N send points missing" only where the alias needs them.** The yellow chip in the header of the MQTT card counted every command the device knows and that has no point yet — `Sleep`, `SleepMode` … —, so it stood at almost every Tasmota although hardly anyone needs them. Now it only counts missing send points a ticked row of the alias wants to write to. The expanded card and the dialog still list all of them. The same goes for "N cannot send": only send points the alias writes to count.
* **A Tasmota with the factory topic is filed like any other.** With `%prefix%/%topic%/` the device lies under `cmnd`, `stat` and `tele`; the suggested place came from the branch you clicked — `alias.0.cmnd.<device>`, `alias.0.stat.<device>` … Now all three branches suggest the same place, formed like for every other Tasmota (`alias.0.<level above the prefix>.<device>`).
* **Empty room or function is marked.** The field turns orange with "pick a room" / "pick a function", and the traffic light of the short view says why it matters (Alexa, vis and the device adapter find devices by room; functions make groups such as "all lights"). A click on the hint jumps into the field. Nothing is blocked — a meter, for instance, simply belongs to no room.
* **Choosing the output in the short view.** For devices with several outputs (Tasmota power strip, multi-relay), the box "Recognised as …" now has the output selection too; switching it is the same as switching it in the template box.
* **With neighbouring branches, every row names its branch.** After "Add neighbouring branches" (Matter puts switch and measurements in separate endpoints), each row says where it reads from — "from ElectricalSensor-2", "from OnOffPlugInUnit-1", "from info". The same when only one branch is clicked and the existing alias reads from several.
* **No false "slot already taken".** If a role fits two slots (`button.long` fits PRESS and PRESS_LONG of the button pattern), the row's detail no longer claims it does not count while it sits on the second one.
* **Findings read as findings; a button without a value is none.** In the traffic light and at the row mark, a failed check now says what is wrong ("Source has no value yet" instead of "source has a value: PRESS"). Buttons (`button…`) that were never pressed are an orange hint ("Button not pressed yet") instead of an error.
* **Buttons without the three dots.** "Create alias …", "Move …", "Remove alias …" and the other buttons that open a dialog first are now labelled without the trailing "…", in all eleven languages.
* **In the short view, "Update alias" is only active when something would change.** On an existing alias where nothing is different, it is grey with "No changes" next to it; changing room, function, place or name — or a newer template — makes it active. A changed room or function now also turns the channel row of the preview orange.
* **From the traffic light straight to the spot.** Every line of the traffic light can be clicked, and so can "Show in the detailed view": it switches to Detail and opens the area where you can act — the MQTT card for send points and feedback, the row itself for a finding about a row — expanded and scrolled into view.
* **The empty right side is a card.** Before anything is picked, a card with an arrow to the left, a heading, the explanation of the mode and — when creating — three numbered steps; already when the tab opens.
* **Each device opens in the short view — or as set.** New setting "Show when a device is picked" (section "Short and detailed view"): *Short view* (default) — every device opens short, the switch only holds until the next one; *Always the detailed view*; *Remember the last choice*. The tooltip of the switch says where to set it.

### 0.14.1 (2026-11-22)
* **What goes into the database is English; what is only shown follows your language.** Three places were still German. The value list of the Tasmota colour effects (`Scheme`, slot EFFECT of the colour light template) is now `single colour, wake up, cycle colours up, cycle colours down, random` — it is written into the alias and the send point and stays there, so it is English like the value lists of the device adapters; the template is now version 7, and an existing alias shows the difference and takes the new list with "Reset to template". A send point the workbench creates now carries the fixed description `created by the Alias Workbench` instead of a text in the language of whoever clicked. And the descriptions in the "Create send points" dialog ("brightness 0 to 100" …) come from the language files, in all eleven languages. The command knowledge file has English field names.

### 0.14.0 (2026-11-22)
* **Creating data points in the MQTT adapter is now a setting, and it is off by default.** The Tasmota helpers need `cmnd` points under `mqtt-client.0.…` — to query a device (`Status`, `TelePeriod`), to switch on SetOption59, and as the send point of an alias. That is outside the workbench's own area (`alias.*`, `enum.*`); the review of the repository request flagged it, and it was accepted as an exception. Now it is a decision for whoever runs the workbench: *Allow creating and changing data points in the MQTT adapter* in the instance settings. With it off, the MQTT card says so at the top, and every button that would write there opens a dialog naming the data points it would create, with a button straight into the settings — nothing is written. Reading, detection and aliases on existing points work as before. The setting is read fresh before each of these writes, so switching it on takes effect without reloading the workbench. **If you used these helpers before: switch it on once after the update.**
* **The four settings now carry English names.** `ikonRaeume`, `ikonFunktionen`, `ikonErsetzen` and `vorlagenVomAdmin` became `iconRooms`, `iconFunctions`, `iconReplace` and `templatesFromAdmin`. The ioBroker checklist asks for English object ids where they are the adapter's own, and these are — they were German because that is how the workbench was built, not because anything required it.
* **A conversion runs once at startup, and it is not optional.** Renaming alone would have been silent damage: `einst()` reads the settings out of the instance object, would no longer find the old keys and would fall back to the defaults — and all four default to **on**. Anyone who had switched one off would have had it back on without a word. So an instance still carrying old names opens a modal dialog at startup that names the count and says there is no way back. "Not now" does not close it; the workbench does not work until the conversion has run. Afterwards the old keys are gone, the values are kept — a setting that was off stays off — and your own templates in the same object are untouched. A second run finds nothing.
* **One place knows the old names, and only one.** `admin/js/migration.js` is it; every other file in the adapter knows the English names only. The alternative — reading both spellings everywhere — would have meant 92 places in the adapter, each a second truth, and none of them ever going away again. The module stays: not every installation updates next week, and it costs nothing when nothing matches.
* **And a trap that only showed up on deployment.** `iobroker upload` carries the defaults from `io-package.json` into existing instances. After a deployment the four English keys are therefore already present — with their default **on**, not with the user's value — while the old ones still sit beside them. The first draft would have given the new value precedence and so made exactly the silent jump the conversion is meant to prevent. Now the old value wins, and the result no longer depends on the order of the keys in the object. Found on the live system, reproduced and recorded on the test system.
* **And the same conversion for the aliases themselves.** The fields the workbench writes on its aliases were German: `quelle`, `vorlage`, `vorlageVersion`, `ausZustand`, `geraetetyp`, `musterVonHand`, `vonHand`, `angelegtVon`, `attrappeAus`. Now `source`, `template`, `templateVersion`, `templateState`, `deviceType`, `deviceTypeManual`, `manual`, `createdBy`, `mockedFrom`. The same dialog does it at startup and names the number of affected objects — only those carrying one of our fields are counted, so an alias built by hand in the admin is left alone. Only `native` is touched: no `common.alias`, no role, no formula, no unit. No value moves and nothing switches. Checked against 109 objects — `common` stayed identical on **all** of them, `native` changed on exactly the 100 affected. If the run is cut short because the tab is closed, the dialog names exactly the remaining ones next time.
* **The conversion no longer hangs on an object that has gone in the meantime.** If an alias named in the dialog was deleted before "Convert" was clicked, the button stayed on "Converting…" for good: the object was missing, a step threw, and the run never finished. Now every object is read fresh from the database before it is written; one that has gone is skipped and not counted, and is never created again. A step that throws or gets no answer within 15 seconds ends up in the error list, and the rest still run.
* **A half-built alias no longer fills the log.** When an alias was selected that has a point without `common.alias.id`, the workbench subscribed to `alias.….*`; the controller rejects such a pattern as a whole, and the admin wrote `Error on "subscribeForeignStates": Alias … has no target` into the ioBroker log on every selection. Now the points with a target are subscribed individually and the one without is left out — it has no value that could change.
* **Your own templates now live under `templates`.** The key in the instance configuration used to be `vorlagen`. Only the key is renamed — the template underneath stays identical character for character. Its **field names** (`zustaende`, `rolle`, `typ` …) are deliberately left for later: they cannot be caught by a pattern, because the same words mean other things elsewhere in the code — `z.typ` is a template field while the `typ:` right beside it is a draft field, both on the same line. That will be a step of its own.
* **The template format is English — and better named, not just translated.** Every field of a template has a new name: `points` instead of `zustaende`, `detection` with `required`, `forbidden`, `content` and `nameHint`, per point `role`, `type`, `unit`, `read`, `write`, `readFormula`, `writeFormula`, `readFallback`, `offByDefault` and so on. Where a translation fell short there is a better name: `priority` says what the number is for (which template wins); `points` rather than "states", which gets confused with the value list `common.states` and with the detector's slots; `jsonField`, because the field is a path **inside a JSON**; `enumFunction`, because `function` is a keyword and the ioBroker enumeration is meant. The 16 shipped templates are converted, **your own templates are converted by the same startup dialog**, content and all. An old exported file is **refused** on import — with a sentence saying it comes from an older version, instead of a puzzling "no rows". The field-name table in this README has been updated.
* **The mock file is English too.** "Export as mock" now writes `root`, `createdAt`, `createdBy`, `source`, `nativeIncluded`, `objects` and per entry `path`, `virtual`, `value` (format 2). An older file (format 1) is refused on import with a note to export it again.
* **“SET hat schon SET” now says what it means.** When another row holds the place a role points to, the hint read “{place} already holds {row}” — with both named the same it read like nonsense. Now the sentence says what triggers it, what blocks it and what follows: “The role “state” makes ACTUAL the place SET in the socket pattern, but the row SET already holds it. So ACTUAL does not count towards the device.” Then either the advice to pick another place or — when both rows read the same data point — “Both read stat.POWER, so ACTUAL only shows the same thing again.”
* **No more regular expression under “Role”.** It read “matches /^switch(\.active)?$|^state$/ → slot SET in the socket pattern, expects boolean” — the type-detector's matching pattern. Now: “With the role “state” the row belongs on the place SET in the socket pattern. The place requires the type boolean.” On the device and in the template sheet. If the place is already taken, the line is left out, because the yellow sentence below says the same.
* **An existing alias point is matched to the right template row again.** When two template rows read the same source — `hm-schaltaktor-lampe` has SET (switches) and ON_ACTUAL (only reports) both on `1.STATE` — the last one used to win. A switching alias point `STATE` was taken for ON_ACTUAL, showed “differs from the template”, and “Apply template values” turned the switch into a read-only sensor without a write target: after updating, the light could no longer be switched. Now the write direction decides: a writing alias point takes the writing row, a reading one the reading row.
* **Changing the pattern no longer renames rows blindly.** Switching an existing alias from socket to light turned its point `STATE` into `SET` (updating would have deleted `STATE` and created `SET`), turned the unticked switch lock `INHIBIT` into a second `SET` with role `switch.light`, and left three rows named `SET`. Now unticked rows stay as they are, a row that already exists in the alias gets the new role but keeps its name, and no name is given twice.
* **“Apply template values” takes the template's pattern along.** An alias whose switch had the role `switch` opens as a socket. Applying a light template turned the point into `switch.light` but left the pattern on socket — whose SET only takes `switch` — so the pattern showed “not detected”. Now the button sets the pattern to the template's device type as well, and the header no longer claims it was chosen by hand.
* **The pattern says when the template means another one.** An existing alias keeps the pattern its roles say — that is the truth about it — but the pattern header now adds “the template is built for Light, the existing alias is set up as Socket”.
* **The blue button no longer turns white under the mouse**, and an empty line between the pattern note and the buttons below it is gone.
* **Two buttons say what they do.** “Take template values” is now **“Reset to template”** — whatever differs from the template on the alias goes back to the template, the pattern included. “Suggest free slots” is now **“Guess missing places”**, because it is a guess, not knowledge. Found along the way: in five languages the guess button read “free slot machines” (Spanish, French, Dutch, Polish, Chinese), in four “free-of-charge slots” — all retranslated.
* **“Reset to template” also ticks what the template would tick.** An existing alias with only `STATE` gets `WORKING`, `LOWBAT` and `UNREACH` ticked, as the template intends; nothing is unticked, so no point of the alias disappears through this button. The number on the button counts these rows too.
* **The list shows what will be added to the alias and what will be removed.** A newly ticked row looked exactly like one already in the alias; only the change card on updating said “new”. Under an existing alias, a ticked row whose point does not exist yet now carries a green “will be added”, an unticked row whose point exists a red “will be removed” — the same rule the change card uses.
* **The row marks answer one question: what happens to the point on writing.** Under an existing alias: “will be added”, “will be changed” (formerly “differs from the saved alias”; the tooltip names the fields, now including the caption), “will be removed” — no mark means it stays as it is. The mark “changed” is gone: it only said “something was clicked here”, stood twice next to “differs from the saved alias”, and stayed after a value was set back. For a new alias the rows carry no such mark, since everything is new; “differs from the template” now works there too, because the template values are kept from the start.
* **The orange bar no longer offers a row the template switched off.** It read “INHIBIT fits on SET, but is not ticked — tick it”: the switch lock of a Homematic actuator has the role `switch`, and ticking it would have made the lock the socket's switch. A row the template leaves off by default is no substitute for a required place. Its claim “would work with ‘Suggest free places’” was also computed on the roles from before “Apply template values”; the forecast is now dropped when the rows change.

### 0.13.0 (2026-11-02)
* **The type detector is now 6.2.0, and that adds a device type: `tv`.** The workbench therefore offers 52 patterns instead of 51, with twenty places for a television — `POWER`, `KEY`, `VOLUME`, `INPUT`, `APP`, `ART_MODE` and the rest. 6.1.0 brought an ES module build along the way, which is what makes the shipped bundle smaller (66 KB instead of 70). The consumption role is unchanged from 6.0.3: both roles are recognised, the current one is suggested. Measured on 2026-11-02 over all patterns: 752 places instead of 732, and the role derivation is untouched — the same eight places take their role from the expression, the same nineteen have none.
* **The consumption point now carries the role it should: `value.energy.consumed`.** The unit is Wh, which is energy and not power, so it belongs under `value.energy.*` and not with the watts in `value.power.*` — which is why the ioBroker roles list strikes `value.power.consumption` through. Up to `@iobroker/type-detector` 6.0.2 there was no choice anyway: the pattern `consumption` matched the struck-through role alone, and a point carrying the correct one dropped out of the detected device without a word — the socket was still recognised, just without its consumption, and that is how it reached vis, Alexa and the device manager. Reported as [issue 334](https://github.com/ioBroker/ioBroker.type-detector/issues/334) with the finding, fixed in PR 339, released as 6.0.3 on 2026-10-14. The detector now accepts both roles, and the four shipped templates (`messpunkt`, `tasmota-lampe`, `tasmota-mehrfach`, `tasmota-steckdose`) write the correct one.
* **What that costs, said plainly — and who has caught up by now.** An alias is read not by the workbench but by every adapter that reads it, and each carries its own detector version — some over npm, some baked into its frontend where no `package.json` reveals it. One older than 6.0.3 accepts the struck-through role only. That is why the change was held back for three weeks and measured again on 2026-11-02 on the pattern itself rather than on a version number: the admin's **device manager** (from 8.3.6, 2026-10-29) and **iobroker.devices** (from 4.2.7, 2026-10-25) now carry the new role in their baked bundle. **iobroker.matter** is still at 1.3.1 from 2026-07-23 and therefore on type-detector 5.0.15 — but its main branch already requires `^6.0.1`, so its next release gets it by itself. Anyone using an older reader will find a consumption point newly built from one of the four templates missing there. Existing aliases are untouched: the expression still accepts the old role, so they stay recognised either way.

### 0.12.0 (2026-10-14)
**Swapping the source**
* **Swapping now asks the same recognition as the tree.** The existing stages all started from the **old** source — path, remembered template, names, roles. Yet swapping asks the same question the workbench answers anyway when you click a device: which point **there** is the `ELECTRIC_POWER`? Now, before guessing, the draft of the **new** source is computed and mapped through its pattern slots — template first, otherwise the detector. That carries in **both** directions, which was the point: to a device that labels its points (Matter: `role: value.power`, `unit: W`) the detector answers; to one that labels nothing, the template does. Measured at `mqtt-client.0.SmartHome.PC_Jonas`: all ten points without `common.role`, type `mixed`, the type detector makes `info` of it — but the Tasmota template knows that `stat.POWER` is the status point and the power sits in `tele.SENSOR` under `ENERGY.Power`. Swapping from Matter back to MQTT previously found **0 of 7** points; now 6 of 7, with separate read and write sources.
* **And the formulas come along.** They belong to the source, not to the alias: `JSON.parse(val)?.ENERGY?.Power ?? null` describes how to get a power reading out of a Tasmota telemetry message. Left in place when swapping to Matter, the point sat silently at `null` — four readings empty with no error at all, and `SET` would have written the string from `val ? "ON" : "OFF"` onto a boolean. Each direction now brings its own: none towards Matter, the JSON formula again back to Tasmota.
* **A point no stage can find can be named by hand.** Until now the only choices were "remove" or leave it. The row now offers a list of every point on the new device, with role and unit beside it. What you pick there carries the mark "by hand" and the note that **formula, unit and value range stay as they are on the alias** — the workbench knows nothing about that point, so it changes nothing about it.
* **When the unit changes, the numbers sit beside it — nothing is decided for you.** Tasmota delivers `ENERGY.Total` in kWh, Matter `CONSUMPTION` in Wh: the same meter, factor 1000, invisible. Nothing is converted automatically, because the labelling itself is unreliable — Matter writes the unit `mA` on `CURRENT` and delivers amperes (0.926 at 245 W and 228 V). An automation that believed the label would have made 926 A of it. Instead the row states the finding ("on the alias A · new source: none"), shows what the alias displays today, and offers **two free fields**: unit and factor, both at the current state. The result recomputes as you type. Where the workbench knows something, a shortcut sits beside the field (`Wh`, `/ 1000`) — a suggestion from the labelling, checkable against the numbers above. Free fields, because fixed buttons fail where the target carries **no** unit at all: a JSON collector point has none, the unit sits in the field. This is only shown when the **new source** delivers something other than the old one — swapping between devices of the same kind shows nothing.
* **When swapping, the remembered template is checked against the new source.** An alias remembers which template it came from, and the workbench keeps applying it until you explicitly change it — exactly right for a like-for-like replacement. For a differently built device it was not, and the bad part was the silence: after swapping a Tasmota socket for a Matter one, the channel still read "Tasmota socket, forced, ✕ cmnd.POWER" — and the **formulas** from that same template stayed on the points. `JSON.parse(val)?.ENERGY?.Power ?? null` is meant for a telemetry JSON; Matter delivers a plain number, and the point sat at `null`. Four readings were empty with no error anywhere, and `SET` would have written the string from `val ? "ON" : "OFF"` onto a boolean. The dialog now checks the remembered template against the **new** device: if it still fits, nothing changes; if it does not, it says why, how many points carry formulas, and — if a different template fits the new source — which one. Plus a pre-ticked box that drops the remembering and the formulas along with it. **Nothing is decided automatically**: the formula belongs to the source, not to the alias, and on the way back to MQTT it is needed again — deleting it silently would be the same mistake as silently keeping it. `native.geraetetyp` and the whole of `common` are left untouched; the swap changes the source, not what the device is.
* **Source swapping now also asks the alias point itself.** Until now all three mapping stages started from the **old source** — its path, its template row, the name or role of the old state. That works while both devices are built alike and fails completely once they are not: moving an alias from a Tasmota socket to a Matter socket produced **0 out of 8** mappings, for two devices that do the same thing. Both reasons were on the source side, never on the target — `mqtt-client` keeps no roles, and five of the eight points read from **one** telemetry JSON. Yet the answer is already in the alias: `ELECTRIC_POWER` carries `role: value.power`, and the new device holds exactly one point of that name with that role. So before guessing, the **alias point** is asked. If **name and role** match and the point exists exactly once, that counts like a path hit and the row carries the grey mark "from alias"; if only the **role** matches, and it too exactly once, it is a suggestion marked "guessed". Two points of the same role cancel each other out instead of one being picked. In the measured case that is six out of eight, spread over **both** Matter endpoints; `TODAY` and `YESTERDAY` stay empty because the new device has no such thing.
* **If one point at the new device both reads and writes, it may do so.** The rule "the write target is never the read source" guards against a guessed status point (`stat.POWER` instead of `cmnd.POWER`). Where a single point can do both — `OnOffPlugInUnit-1.SET` on Matter, `1.STATE` on Homematic — it was too strict and reported "no write target found" at exactly the point meant for it. The exception applies only to the evidenced hit via the alias point, and only when both sides are writable; a status point such as `ACTUAL` still gets none.

**Tree**
* **Several branches can be selected as one device.** Some adapters spread one device across sibling branches: Matter stores a socket as a folder without data points of its own, holding two `device` nodes — the switch in one, the readings in the other. The folder was not selectable, and each endpoint on its own produced half a device: at the switch the detector recognised a socket and offered the five readings as "to be created", while the neighbouring branch already had them. **Ctrl-click** now adds a branch to the selection or takes it out; the selection moves to the common parent, and every branch involved is marked in the tree. The same sits in the **context menu**, for anyone without a keyboard, and in the header of the right-hand side as a button **"Add neighbouring branches (N)"** — where the adapter provides evidence, the tooltip says so (Matter writes the same node id to every endpoint). Point names are shortened where they are unambiguous: `OnOffPlugInUnit-1.SET` becomes `SET`. Not for Tasmota — there the branch carries meaning, and the templates address `stat.POWER` and `tele.SENSOR`. **Nothing is merged automatically**: many devices can sit side by side under one node, and only a person knows what counts as one device.
* **Right-click a node → "Export as mock device".** Everything below that node goes into a file: the objects and the values they carry right now. The point is not backup but rebuilding — from that file a device can be recreated elsewhere, so a template can be built for a device you do not own. What goes in is a positive list, not a filter: `native` is dropped entirely, and from `common` only `name`, `role`, `type`, `unit`, `read`, `write`, `min`, `max`, `def` and `states` are kept. `states` has to come along, otherwise the type detector does not recognise the slots with `statesDefined`. Paths are relative to the exported node, which is why the mock device matches the same templates somewhere else. Levels without an object of their own are recorded as such. 
* **Before writing the file, the workbench shows what goes into it.** One row per entry with value, path, type, role and name — and a checkbox per value: untick what should not travel, and the object still stays. Values that look like an IP, a MAC or an identifier are highlighted. Above that stands what travels even without `native`: identifiers often sit **in the path and in the names too**, and leaving out `native` does not remove those. Measured on a HomeMatic central: twelve such places, although the file carries no `native` at all.
* **And read back in.** Right-click → "Import mock device …" takes such a file and builds a device from it again — **always under `0_userdata.0.wb-attrappe.<name>`, never at the original path.** That is not a rule but a way of building: a foreign export cannot overwrite a real device. The templates still match, because they check relative names (`stat.POWER`, `1.LEVEL`) and not the root. Beforehand a dialog shows every object that would appear, with a name to change; a file that does not fit is rejected with a reason. Measured: an HmIP wall thermostat, exported and imported as a mock device, is recognised there by the same template — same device type, the same eleven filled slots.

### 0.11.0 (2026-10-11)
**Templates**
* **Template notes are German and English.** The description, the recognition note and each row note are `{ "de", "en" }`. The tab shows the admin language, otherwise English, otherwise German. The name hint stays one search pattern (`licht|lampe|light|…`): it matches the device name, which does not follow the admin language.
* **One dictionary for the settings page and the tab.** Both live in `admin/i18n/`, all eleven languages, the same keys. The tab loads that same file. An unknown language falls back to English. The tab used to keep its own dictionary at `admin/sprachen/`, German and English only.

**Identifiers**
* **Object ids no longer contain umlauts.** An id may only contain unaccented letters, digits, `-` and `_`. `Küche` in the name field becomes `Kueche` (`ä`/`Ä` to `ae`/`Ae`, `ö`/`Ö` to `oe`/`Oe`, `ü`/`Ü` to `ue`/`Ue`, `ß` to `ss`). The same applies to "Place under", the move dialog and the name of a new point. Dots in the folder field stay, they separate the levels. An alias whose id already contains an umlaut is left as it is, until the name field is left again.
* **Rooms and functions keep the umlaut.** The room is still called `Wohnküche`. When the folder is taken from it, the folder is `Wohnkueche` and the path is `alias.0.Wohnkueche.…`.
* **Typing a folder by hand does not rename the room suggestion.** `Küche` in "Place under" becomes the folder `Kueche`. The question below still names the room `Küche`. Confirming it creates `enum.rooms.Küche`, not `enum.rooms.Kueche`.

**Value list and thermostats**
* **Shipped templates can now be opened row by row**, read-only. Until now the row view was reserved for your own templates: to see which fallback sources, formulas or notes a shipped one carries, you had to make an own copy first — and were left with a copy you never wanted. Every field in the block is disabled, so no working copy is created by looking.
* The **‚must be present‘ mark** now shows whether the row itself is mandatory, not whether its read path appears in the recognition list — two different questions that had been shown under one word. At the HmIP heating group one row was marked where four are mandatory; the Tasmota templates marked none at all. The same applied to the checkbox in the expanded row, so there was nowhere in the interface showing the truth. Counted across all 16 templates, 15 now show a different number — each matching what the template file says.
* That checkbox also **silently edited the recognition list**. Ticking SET on the Tasmota light template would have bound it to `stat.POWER`, a point the MQTT adapter only creates once the device has been switched at least once. It now sets only what it says; the recognition list is edited in its own field above.
* The row overview marks rows that have **fallback read paths** („+3 fallback“). Previously only the first path was shown and the others were invisible until the row was expanded.
* The **device type** field in the template sheet is now a search field with its own list instead of a 52-entry dropdown. Typing searches both names — `socket` and `Steckdose` both find it — just as the pattern chooser has always done. A dropdown cannot be searched, and since the label starts with the translated name, the browser’s type-ahead never found the raw one.
* The detail row now has a **value list** field (`common.states`). Until now it could only be inherited from a template — not seen, not created, not changed, although the workbench wrote it all along. Where the source carries one and the draft does not, a button offers to take it over, and "yields" shows the text for the value instead of the bare number. Both deviation comparisons include it; against the existing object in both directions, so a list can no longer disappear silently.
* **Fixed**: the HmIP radiator and heating-group templates read the valve opening from `1.VALVE_STATE`. On HmIP that is a state code 0-8 (ADAPTION_DONE, TOO_TIGHT, ERROR_POSITION, …), not a percentage — a thermostat reporting code 4 showed "4 %". They now read `1.LEVEL`, which the radiator template already required for detection anyway.

**MQTT**
* The card now says whether the device is reporting: a red "offline" chip when the broker published the last will, a yellow "not reporting" chip when the device claims to be online but no telemetry has arrived within three telemetry periods, and nothing at all when there is no information. Only an explicit offline counts as offline — other firmwares use other words, and an unknown one means "do not know", not "gone". A retained "Online" can be years old: a device that runs for a year never repeats it.
* "Ask the device" now also fetches the device IP and the telemetry period, and the button appears whenever one of the three is missing — not only when the command list is incomplete. Neither is reported by the device on its own: the IP only in `tele/INFO2` (sent once at boot) or `stat/STATUS5` (on request), the period only on request. Previously a device with a complete command list offered no button at all, so there was no way to get either.
* The telemetry period was read from `tele/STATE`, where Tasmota does not put it — measured across 36 devices, not one carried the field. It is now asked for and remembered, so the SetOption59 hint names the real number instead of leaving it out.
* `Status 5` is now requested twice, like `Status 11`: on first contact the MQTT adapter only creates the answer object and discards the value. Captured on the broker — the answer was published, the value never arrived.
* A Tasmota using the factory FullTopic `%prefix%/%topic%/` is now treated as one device. The MQTT adapters map the topic straight onto the object path, so such a device is spread over `tele.<name>`, `stat.<name>` and `cmnd.<name>` with no node holding it together — the MQTT card did not appear, and a send point created one level up would have been shared with the next device on the same prefix. Both layouts now yield the same relative names, so the shipped templates apply unchanged, and the card says how many branches were joined.
* Only the factory prefixes `cmnd`/`stat`/`tele` count as a prefix. A structural fallback for renamed ones turned out to merge unrelated nodes — measured against a live installation it joined the L1 phases of eight different AC sources into one device — and Victron data and a renamed Tasmota are indistinguishable in the object tree.
**Admin enumerations**
* **The room and function catalogue works again under Admin 8.0.x.** Admin ships 58 room and 62 function templates, translated and with icons; the workbench reads them from its bundles instead of keeping a copy of its own. Since Admin 8.0.x they sit elsewhere and in a different notation — no longer as JSON text in a dedicated "Enums" chunk, but as plain JavaScript inside a shared module of nearly eight megabytes. Two things were in the way: a three-megabyte size limit skipped exactly the right file, and the search pattern required `JSON.parse`. Both notations are now read. Anyone who saw only the existing entries instead of 120 templates under Admin 8 gets them back; under Admin 7 nothing changes.
* The result is then kept **in the adapter's file area** and is only fetched again when Admin rewrites its bundles — recognised by the bundle names rather than the version number, so an interim build is noticed too. While it is being fetched, a note in the bottom right explains why it takes a few seconds that one time. For storage the workbench creates an `alias-workbench.0` object of type `meta` on first use; the file area does not exist otherwise, because the workbench has no backend.
* **The pattern names now come from the store as well.** `socket` → “Socket” is also taken from Admin, because the type detector only knows raw type names — and since Admin 8 that map sits in the same shared module as the room catalogue. Both now share one store, so it is fetched once instead of twice. Measured on the second opening of the tab: **404 instead of 2,255 KB under Admin 8.0.14**, 419 instead of 864 KB under Admin 7.8.23, with no request above 100 KB in either case. Both interface languages are taken along, so switching language does not trigger the fetch again.
* **Fixed: the “n sources” chip counted one device twice** when an alias reads from two nodes, one of which sits below the other. Until now only siblings were merged — so `…Solar_Balkon.stat` and `…Solar_Balkon.tele` were, but `…inverter.HM600.ch0` and `…inverter.HM600` were not. `Solar.Balkon.Einspeisung` therefore showed “4 sources” although the HM600 is a single inverter. A source that sits below another source now counts towards it — under the same condition as before: only if the deeper node has no object of its own (that is how MQTT creates its key levels) or the ancestor is a `device` (that is where Homematic keeps its channels). Two `channel` objects stay separate even when one sits below the other — those are two devices.
* **Fixed: a German leftover in the English tab.** In the change card a hand-added row without a name showed „(ohne Namen)“ — hardcoded instead of translated, in an otherwise entirely English interface. The text now comes from the language files (`diff.noName`).

### 0.10.0 (2026-09-20)
**Detection and patterns**
* Picking another pattern re-ticks the rows and leaves them alone while the new pattern does not apply yet.
* Guessing gives every datapoint one slot only, and a contradicting unit rules a slot out — a start delay in seconds does not become an actual temperature.
* The pattern field names what is really missing, groups included (“SET / SET_HEATING / SET_COOLING”). The legend says why a pattern does not apply and offers the matching button.
* The hint “might fit better” only suggests patterns that apply afterwards.
* For “Information” the field reads “✓ 24 points” instead of “24/31 filled” — that pattern takes any number of points.
* The message “No remaining datapoint fits” no longer sits above the orange legend and names the rows decided by hand.

**Free slots**
* A slot can be created once, and every slot is listed once.
* “Suggest free slots” now sits in the blue box next to the pattern; the button for the whole device is called “Load all datapoints of the device” and sits above the list.

**The detail row of a point**
* New: “Name” and “Slot in the pattern” — the slot fills in role, type, unit and value list.
* “reads from” and “writes to” are wider, the formula is called “read formula” and sits below.
* If the slot already belongs to another row, the workbench says so instead of blaming the type. A pure measured value no longer gets a write target.

**Templates**
* “Apply template values” no longer deletes a value list.
* A template without a name can be imported and then named.
* A skipped row gives the reason: point missing, no JSON, or field missing.
* “Update template” leaves the detection as it was; an exported template can be imported again.

**Source swap**
* If one point fails, the note on the alias stays on the old source — the swap can be finished afterwards.
* The greyed-out button gives its own reason.
* The hint “one level up” only appears where it helps.

**Deleting and moving**
* The delete dialog only warns about channels that really lie below the alias.
* After a move the source knows its alias again right away; “to the source →” no longer jumps somewhere vague.

**Room and function**
* A room is found in the middle of a device name too (“Heizung_Badezimmer INT0000001”).
* Picking with the keyboard works like the mouse, and the offer “file it under … as well?” no longer opens a row of its own.
* If rooms and functions cannot be loaded, the fields say so themselves.

**Tasmota and MQTT**
* The IP is found on older firmware too (`tele.INFO2` in both forms).
* The card no longer claims a switched-off point sends; “allow sending” switches the link back on as well.
* Creating several send points at once yields the same objects as creating them one by one — `POWER`, `Fade` and `LedTable` as `mixed`, so the write formula takes effect.
* A HomeMatic actuator without a template no longer drags maintenance points along.
* “Ask” for SetOption59 only counts what arrived after sending; if no answer comes, “No answer …” is shown and the button stays for a re-check.
* The “MQTT device” card opens again on devices without a row from `tele/…`.

**Display**
* The number on a tree node counts what lies below it.
* A node without an object of its own is marked “VIR”, the device card sorts like the tree.
* A button reads along and stays a button; the misleading “never changes” badge is gone.
* JSON fields with a dot in their name can be selected.

All changes in detail, with cause and measurement: [docs/changes-detailed.md](/#/docs/adapterref/iobroker.alias-workbench/docs/changes-detailed.md).

Older entries: CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Ricardo Hipp <ricardo.hipp@googlemail.com>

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