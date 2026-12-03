---
chapters: {"pages":{"en/adapterref/iobroker.alias-workbench/README.md":{"title":{"en":"ioBroker.alias-workbench"},"content":"en/adapterref/iobroker.alias-workbench/README.md"},"en/adapterref/iobroker.alias-workbench/README_de.md":{"title":{"en":"ioBroker.alias-workbench"},"content":"en/adapterref/iobroker.alias-workbench/README_de.md"},"en/adapterref/iobroker.alias-workbench/docs/changes-detailed.md":{"title":{"en":"Changes in detail"},"content":"en/adapterref/iobroker.alias-workbench/docs/changes-detailed.md"},"en/adapterref/iobroker.alias-workbench/docs/aenderungen-ausfuehrlich.md":{"title":{"en":"Änderungen im Einzelnen"},"content":"en/adapterref/iobroker.alias-workbench/docs/aenderungen-ausfuehrlich.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.alias-workbench/README.md
title: ioBroker.alias-workbench
hash: HeinIPgQQkil890GRVeQHCHWeUkbuecf7IWbFlJ6D7g=
---
<img src="admin/alias-workbench.png" width="80" align="right" alt="logo">

# IoBroker.alias-workbench
Erstellt Aliase auf komfortable Weise - Geräte, die vis, Alexa und der Device-Adapter verstehen. Vorlagen erledigen die Arbeit: mitgelieferte für HomeMatic und Tasmota, eigene für alles andere. Für Tasmota wird außerdem der Pfad zum Gerät geprüft: fehlende Befehlspunkte, deaktiviertes Publizieren, verzögerte Rückmeldung.

*(Diese Anleitung auf Deutsch: [README_de.md](/#/docs/adapterref/iobroker.alias-workbench/README_de.md).)*

---

## Warum
Ein Alias ist schnell erstellt und sieht danach immer gut aus. Ob er taugt, entscheiden Dinge, die Sie **nicht sehen** können:

- ob die **Rollen** so gewählt sind, dass der Type-Detector ein Gerät erkennt
- ob die **Quelle** überhaupt existiert und einen Wert enthält
- ob die **read-Funktion** eine Zahl oder `undefined` zurückgibt
- ob der **Schreibpfad** funktioniert

Ein Tool, das nur Datenpunkte verknüpft, hilft bei keinem davon. Dieser Adapter zeigt alle vier bereits während des Aufbauens an, nicht erst Stunden später im Log.

### Warum ein Admin-Tab und keine Einstellungsseite
Der Workbench ist ein <b>Admin-Tab</b> (`adminTab` in `io-package.json`) und läuft ohne Adapter-Prozess (`mode: none`). Das ist bewusst so gewählt: Er ist ein interaktiver Editor mit einem Objektbaum links, dem Entwurf mit Live-Werten rechts, einem Probelauf, bevor etwas geschrieben wird, einem Quellenwechsel und einem Vorlagenblatt. Nichts davon passt in eine jsonConfig-Seite, die für Einstellungen gedacht ist.
Die eigentlichen Einstellungen der Instanz liegen dagegen auf einer normalen jsonConfig-Seite (`adminUI.config: "json"`, vier Schalter, in alle elf Sprachen übersetzt). Ohne Prozess belegt der Adapter keinen Speicher, solange niemand den Tab geöffnet hat.

## Funktionsumfang
![Die Werkbank mit ausgewähltem Gerät](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/01-device.png)

Eine Tasmota-Steckdose im Objektbaum ausgewählt: was der Detektor daraus macht, welche Vorlage sich durchgesetzt hat und welche Datenpunkte es gibt, jeweils mit dem Wert, den sie aktuell zurückgeben.

**Live-Detektor-Bericht.** Der echte `@iobroker/type-detector` läuft gegen einen Entwurf Ihres Alias, während Sie ihn bearbeiten. Ändern Sie eine Rolle, ändert sich der Bericht entsprechend. Sie sehen sofort, ob Sie ein Gerät gebaut oder nur eine Ansammlung loser Werte erstellt haben, und welche Muster-Slots belegt und welche noch frei sind.

**Vorschau der Live-Werte.** Jeder Datenpunkt zeigt, was seine Lesefunktion *jetzt gerade* zurückgibt, neben dem Rohwert der Quelle. Eine Formel, die `undefined` liefert oder einen Fehler auslöst, ist sichtbar, bevor etwas geschrieben wird.

![Eine Datenpunkt-Zeile wurde geöffnet](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/03-datapoint.png)

*Eine Zeile wird geöffnet: woher sie liest, welches JSON-Feld, die Lesefunktion, die Rolle - und der Musterplatz, den diese Rolle ausfüllt.*

**JSON wird ohne eigene Formel entpackt.** Viele Geräte liefern ihre Messwerte nicht als einzelne Datenpunkte, sondern als ein einziges JSON - ein Tasmota packt alles in `tele/SENSOR`. Wo die Workbench in einer Quelle gültiges JSON findet, zerlegt sie es und bietet dessen Felder in einer Auswahlliste an: `ENERGY.Power`, `ENERGY.Total`, `Wifi.Signal`. Ein Klick genügt, die passende Formel erscheint von selbst - und zwar in der abgesicherten Form:

```js
JSON.parse(val)?.ENERGY?.Power ?? null
```

Das `?.` ist kein Beiwerk. `tele/SENSOR` ist ein Auffangbecken, dessen Inhalt sich von Gerät zu Gerät und von Nachricht zu Nachricht unterscheidet. Das bloße `JSON.parse(val).ENERGY.Power` schlägt fehl, sobald `ENERGY` fehlt: Der Alias liefert dann überhaupt nichts, und die Steuerung schreibt eine Warnung in das Protokoll.
Mit `?.` ist das Ergebnis schlicht `null`. Und wenn das Feld `0` ist, erhalten Sie `0` und nicht "kein Wert": `??` greift nur bei `null` und `undefined` ein.

Es funktioniert in beide Richtungen. Wenn eine Zeile bereits eine Formel enthält, liest die Workbench sie aus und zeigt das Feld an, das sie meint, statt "custom formula" - auch bei der einfachen Schreibweise ohne `?.`. Nur etwas, das tatsächlich mehr tut, als auf ein Feld zuzugreifen (`JSON.parse(val)?.POWER === "ON"`), bleibt eine "custom formula" und wird nicht verändert. Was Sie selbst geschrieben haben, bleibt außerdem erhalten: Wenn Ihre Formel von der abweicht, die die Vorlage vorschlägt, zeigt die Zeile das an. Geändert wird sie nur, wenn Sie es ausdrücklich verlangen.

**Rolle, Raum und Funktion werden ebenfalls in Ordnung gehalten.** Ein Alias ist mehr als ein Bündel von Datenpunkten, und die Workbench pflegt die drei Dinge, die ein Gerät in ioBroker als Gerät erkennbar machen:

- **Die Rollen der Punkte** stammen aus der Vorlage oder dem Muster, und sie

Behalten Sie beim Wechsel des Musters im Blick, dass `switch.light` nicht zu einem `socket`-SET passt. Die Rollenauswahl ist nach Musterplatz gruppiert und zeigt an, welchen Platz eine Rolle belegen würde und ob dieser noch frei ist. Akzeptiert ein Platz mehrere Schreibweisen, werden alle angeboten: `LOWBAT` akzeptiert `indicator.lowbat` genauso wie `indicator.maintenance.lowbat` - die Schreibweise Ihrer eigenen Hardware ist also in jedem Fall dabei. Veraltete Schreibweisen werden nicht angezeigt.

- **Die Rolle des Channels** ist der Gerätetyp selbst (`light`, `blind`,

`thermostat`), so wie der Geräte-Adapter von admin sie speichert - genau daran erkennen sie andere Adapter.

- **Raum und Funktion** befinden sich nicht im Objekt selbst, sondern in `enum.rooms.*` und

`enum.functions.*`. Die Workbench schlägt beides vor - den Raum aus der Quelle, dessen Name oder der Zielordner, sowie die Funktion aus der Vorlage oder der erkannte Gerätetyp - trägt dort beim Schreiben den Alias ein und entfernt ihn wieder, wenn Sie die Zuordnung ändern. Verschieben Sie den Alias, wandert die Zuordnung mit; andere Mitglieder derselben Aufzählung bleiben unberührt.

- **Und ihre Bilder.** Der Admin liefert fertige Raum- und Funktionsvorlagen

Vorlagen mit Icons. Wo eine vorhandene Enumeration keine hat - solche, die von einer Homematic CCU gespiegelt wurden, haben nie welche - füllt die Workbench sie aus. Neben dem Feld sehen Sie vorab, was passieren wird. Siehe [Raum und Funktion](#room-and-function).

Nichts davon geschieht im Verborgenen: Jede dieser Änderungen erscheint im Testlauf, bevor etwas geschrieben wird - auch die an Aufzählungen, die schließlich Objekte anderer Personen sind.

**Templates.** Ein Template beschreibt, wie aus einer Gerätequelle ein fertiges Alias-Gerät wird. Templates sind einfache JSON-Dateien, eine pro Template - siehe [Template-Format](#template-format). Sechzehn werden mit dem Adapter mitgeliefert: vier für Tasmota, einen einfachen Messpunkt und elf für Homematic - siehe [Was die mitgelieferten Vorlagen abdecken](#what-the-shipped-templates-cover).

**Eigene Vorlagen.** Erstellen Sie ein Gerät - von Hand oder durch Anpassung einer mitgelieferten Vorlage - und speichern Sie es als eigene Vorlage. Was sich ableiten lässt, wird abgeleitet; was nicht abgeleitet werden kann, wird abgefragt. Bevor etwas gespeichert wird, läuft ein Probelauf: Die neue Vorlage wird gegen alle Geräte im System geprüft und zeigt, auf welche Geräte sie passt, welche Vorlage dort gewinnt und welche Geräte den Besitzer wechseln würden. Siehe [Eigene Vorlagen speichern](#saving-your-own-templates).

**Tasmota und MQTT.** Ein Tasmota-Gerät wird über den MQTT-Adapter als Gruppe roher Topics bereitgestellt: `cmnd/`, `stat/`, `tele/` - kein Gerät, nur Datenpunkte. Die Workbench erstellt daraus nicht nur den Alias, sondern prüft zusätzlich auch den Pfad zum Gerät:

- **Fehlende Befehlspunkte.** Ein `cmnd.POWER`, der nicht existiert, wird angelegt unter

per Knopfdruck - mit dem richtigen Thema und einer passenden Rolle.

- **Stumme Punkte.** Diese existieren, dürfen aber nicht senden: `publish` ist

aus. Ein Alias, der über sie schaltet, bewirkt nichts, und davon ist nichts zu sehen. Die Workbench weist darauf hin und aktiviert es auf Anfrage.

- **Verzögerte Rückmeldung.** Ohne `SetOption59` meldet Tasmota eine Änderung nur

mit der nächsten Telemetrie - der Alias zeigt noch minutenlang den alten Wert an. Die Workbench fragt das Gerät ab und schaltet die Einstellung ein.

- **Abfrage der Befehle.** Ist die Befehlsliste eines Geräts unbekannt, erfolgt eine Abfrage

das Gerät (Status 11). Eine einfache Abfrage, die nichts schaltet und nichts verändert.

**Bekannte Ausnahme: Schreiben in den Namensraum des MQTT-Adapters.** Normalerweise schreibt die Workbench nur in `alias.*` und `enum.*`. Die Tasmota-Hilfsfunktionen sind die einzige Ausnahme. Das Anlegen eines Sendepunkts, das Aktivieren des Sendens, das Abfragen des Geräts und SetOption59 benötigen alle einen Datenpunkt `cmnd` unter `mqtt-client.0.…`, und die Workbench legt ihn dort an oder ändert ihn. Diese Option ist **standardmäßig deaktiviert**. Sie wird in den Instanzeinstellungen aktiviert (*Erstellen und Ändern von Datenpunkten im MQTT-Adapter erlauben*). Ohne sie zeigt die Workbench an, was zu tun wäre, und schreibt nichts außerhalb des eigenen Namensraums.

Binden Sie Ihre Tasmota-Geräte auf diese Weise ein, dann benötigen Sie für die Gerätestruktur keinen separaten Adapter: MQTT liefert die Daten, und die Workbench wandelt sie in Geräte um.

**Geräte mit mehreren Ausgängen.** Eine Steckdosenleiste oder ein Ventilmanifold hat `POWER1`, `POWER2`, … Da ein Muster `socket` genau einen `SET` hat, wird jeder Ausgang zu einem eigenen Kanal, der unter einem gemeinsamen Ordner gruppiert wird. Die Ausgangsnummern werden anhand dessen ermittelt, was tatsächlich vorhanden ist - Lücken sind erlaubt.

**Verschieben, umbenennen, Quelle tauschen.** Eine ID kann im Objektspeicher nicht geändert werden. Verschieben heißt deshalb immer: neues Objekt anlegen, die Enum-Zugehörigkeiten übertragen, altes Objekt löschen. Diese Reihenfolge sorgt dafür, dass bei einem Fehler zwei Aliase statt keines übrig bleiben. Beim Tauschen der Quelle bleibt der Alias unverändert und verweist nur neu, was Sie wollen, wenn ein Gerät ausfällt. Siehe [Austauschen einer Quelle](#swapping-a-source).

**Fehlende Stellen erraten.** Ein Gerät, das zu keinem Muster passt, ist oft kein unbekanntes Gerät - es fehlt lediglich eine Rolle. **Fehlende Stellen erraten** setzt Rollen im Entwurf und lässt den Detektor erneut entscheiden. Dies läuft nur bei Betätigung dieser Schaltfläche, niemals während der normalen Erkennung. Jede erratene Zeile wird markiert, und solange eine Vermutung unentschieden ist, bleiben die Schreib-Schaltflächen gesperrt. Nicht zu entscheiden gilt nicht mehr stillschweigend als Ja.

![Der Testlauf](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/02-dry-run.png)

*Der Probelauf vor dem Schreiben: elf Objekte, davon zehn neu, eines würde überschrieben - jeweils mit Ziel und Quelle.*

**Ohne Probelauf wird nichts geschrieben.** Der Probelauf listet jedes Objekt auf, das erstellt, geändert oder entfernt würde, als vollständiges JSON. Für alles, was sich ändert, stellt er **Vorher und Nachher nebeneinander** dar, Zeile für Zeile, damit Sie sehen, *was* sich ändert, statt nur, *dass* sich etwas ändert. Die Reihenfolge der Felder und abschließende Kommas werden zuerst normalisiert, sonst leuchten fast alle Zeilen ohne Grund auf. Erst danach kann geschrieben werden. Existiert eine Quelle nicht, wird das Schreiben blockiert: Der js-controller merkt sich eine fehlende Quelle dauerhaft, und nur das Löschen und Neuanlegen des Objekts behebt dies.

## Status
![Die Prüfungen](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/06-checks.png)

Die Prüfungen laufen nebenher und verändern nichts. Hier schlägt eine davon fehl: Der Alias würde fertig aussehen, aber sein Schalter könnte nicht senden - das Veröffentlichen ist am MQTT-Befehlspunkt deaktiviert.

Frühes Stadium. Verwendbar, aber noch nicht fertig.

- Funktioniert als Admin-Tab; der Adapter selbst startet keinen Prozess (`mode: none`).

Die Instanz existiert nur, um die Einstellungen zu tragen.

- Oberfläche in allen elf Admin-Sprachen, jeweils 712 Schlüssel - ein Wörterbuch unter

`admin/i18n/`, gemeinsam genutzt vom Tab und der Einstellungsseite. Eine unbekannte Sprache greift auf Englisch zurück

- 16 mitgelieferte Vorlagen: elf Homematic, vier Tasmota, ein einfacher Messpunkt
- **Fehlend:** „wer verwendet diesen Alias“ - vis-Views, Alexa- und Google-Namen können das nicht

von hier aus durchsucht werden, daher warnt Sie ein Umbenennen, anstatt so zu tun, als sei die Suche vollständig. Das Exportieren einer Vorlage in eine Datei und das anschließende Einlesen funktioniert, ist aber der am wenigsten getestete Weg.

## Installation
Öffnen Sie den ioBroker-Admin, wechseln Sie zu **Adapter**, suchen Sie nach **Alias Workbench** und legen Sie eine Instanz an. Laden Sie anschließend den Admin neu und wählen Sie im linken Menü **Alias Workbench** aus.

## Warum der Baum Geräte anzeigt, die nicht existieren
Bei MQTT erstellt ioBroker nur Objekte für die Datenpunkte selbst. Ein Topic wie `SmartHome/Bastelzimmer/Gartenpumpe/stat/POWER` erzeugt ein Objekt für `stat.POWER` - die Ebene `Gartenpumpe` ist nur Teil eines Namens, kein Objekt.

Der Type-Detector sucht jedoch nach einem `channel` oder `device`, unter dem er Datenpunkte gruppieren kann. Er findet keinen, daher erkennt er kein Gerät, und Alexa, Matter und Material haben nichts, woran sie sich anhängen könnten.

Diese Lücke schließt der Alias: `alias.0.…Gartenpumpe` ist ein echter Channel mit passenden Rollen darunter. Die Workbench erlaubt es daher, einen solchen nicht existierenden Knoten im Baum auszuwählen und daraus ein Gerät aufzubauen.

## Welchen Beitrag ein bestehender Alias leistet
![Ein vorhandener Alias im Bearbeitungsmodus](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/05-alias.png)

*Ein Alias, der bereits existiert. Seine eigenen Rollen und Formeln haben Vorrang vor der Vorlage, die freien Slots des Lichtmusters sind unten aufgeführt, und die drei Verwaltungsschaltflächen erscheinen nur in diesem Modus.*

Wählen Sie eine Quelle, die bereits einen Alias hat, dann gewinnt der Alias. Rolle, Typ, Einheit, Wertliste, Beschriftung, Formeln, beide Quellen und die Ticks werden aus dem Gespeicherten übernommen - in **beiden** Ansichten, "create alias" und "edit alias".

Zuvor hatte dieselbe Zeile je nach Registerkarte eine unterschiedliche Rolle, und das Aktualisieren wirkte sich in jeder Registerkarte anders aus. Jetzt bewirkt das Aktualisieren für sich allein nichts mehr.

Wenn die Vorlage etwas anderes verlangt, weist die Zeile darauf hin - *"Template: sensor.window"* - und eine Schaltfläche über der Liste bietet an, sie anzuwenden. Das ist ein Klick, niemals eine Nebenwirkung. Die Beschriftung ist davon ausgenommen: Der Anzeigename gehört demjenigen, der ihn eingegeben hat.

## Austauschen einer Quelle
Ein Gerät geht kaputt und wird ersetzt. Der Alias soll genau so bleiben, wie er ist - gleiche ID, gleiche Aufzeichnung, gleicher Raum und gleiche Funktion - und nur auf ein anderes Ziel verweisen. **Quelle tauschen…** erledigt das und ändert nur `common.alias.id` pro Datenpunkt sowie `native.quelle` am Kanal.

Jeder Datenpunkt wird in drei Schritten abgeglichen, und der Dialog zeigt an, welcher Schritt verwendet wurde:

1. **gleicher relativer Pfad** unter dem neuen Gerät - `…ABC.1.STATE` → `…XYZ.1.STATE`
2. **über die Vorlagenzeile** - findet `LOWBAT` auf einem Gerät, das es so schreibt

`LOWBAT`, wo die alte Version `LOW_BAT` lautete

3. **guessed** aus Name oder Rolle abgeleitet - bewusst schwach gehalten und als **guessed** gekennzeichnet, damit

Sie prüfen es.

Zeilen ohne jede Übereinstimmung werden rot markiert und bieten eine Checkbox an: *diesen Punkt beim Tauschen entfernen*. Bleibt sie unangekreuzt, bleibt der Punkt erhalten und zeigt weiterhin auf die alte Quelle - das ist zulässig, aber sichtbar.

Zwei Dinge behandelt der Dialog besonders sorgfältig. Er nennt die alte Quelle auch dann, wenn das Gerät <b>nicht mehr vorhanden</b> ist, denn das ist der Normalfall bei „Gerät defekt". Und er warnt dort, wo die neue Quelle anders misst: <i>"Achtung: ACTUAL: value range 0..100 → 0..255"</i>. Der Alias behält seine Formeln bei. Zählt das neue Gerät anders, sind die Zahlen danach falsch, und nichts anderes würde Sie darauf aufmerksam machen.

## Raum und Funktion
Beide liegen in `enum.rooms.*` / `enum.functions.*`, nicht auf dem Objekt - damit ist dies die einzige Stelle, an der die Workbench außerhalb von `alias.` schreibt. Außerhalb dieses Namensraums wird nichts anderes jemals verändert.

Der Vorschlag ergibt sich aus folgenden Angaben, in dieser Reihenfolge: dem Raum, der bereits der Quelle oder einem ihrer Kanäle zugeordnet ist, dem Gerätenamen (`FK_Max_Spielzimmer` → `Max_Spielzimmer`) und dem Zielordner. Die Funktion stammt aus dem Feld `enumFunction` der Vorlage oder, wenn die Vorlage kein solches Feld hat, aus dem erkannten Typ.

Der Admin liefert 62 Funktions- und 58 Raumvorlagen aus, jeweils mit einem Bild. Die Workbench kopiert sie nicht, sondern liest sie zur Laufzeit direkt aus dem eigenen Paket des Admins aus. Dadurch gibt es nie zwei Listen, die mit der Zeit auseinanderdriften. Schlägt das fehl, zeigt das Feld stillschweigend nur die vorhandenen Einträge an und vermerkt dies in der letzten Zeile, anstatt ohne ersichtlichen Grund leer zu wirken.

**Das Bild wird vor dem Schreiben angezeigt.** Neben jedem der beiden Felder steht das Bild des gewählten Enums: ausgefüllt, wenn bereits einer gespeichert ist, verblasst mit einer kleinen Ecke **neu**, wenn die Workbench beim Schreiben einen hinzufügen würde, und gar nichts, wenn der Katalog den Namen nicht kennt oder der Schalter ausgeschaltet ist. So ist die Einstellungsseite direkt in der Zeile sichtbar, anstatt sie aus einem Probelauf erraten zu müssen.

## Einstellungen
Die Instanz hat keinen Prozess; ihre Einstellungen bestimmen nur, wie die Workbench schreibt.
Vier Schalter, alle standardmäßig aktiviert - und falls `native` vollständig fehlt, gelten dieselben Standardwerte, anstatt dass alles als deaktiviert gilt:

| Schalter | Funktion |
|---|---|
| `ikonRaeume` | fehlendes Bild zu einem **Raum** hinzufügen |
| `ikonErsetzen` | Ersetzen Sie auch einen Eintrag, der kein Bild ist. Die Standardräume von ioBroker enthalten `icon: "Bedroom"` - ein bloßes Wort, das als defektes Kästchen dargestellt wird |
| `vorlagenVomAdmin` | Raum- und Funktionsvorlagen des Admins überhaupt anbieten |
| `vorlagenVomAdmin` | überhaupt die Raum- und Funktionsvorlagen des Admins anbieten |

Die Registerkarte liest sie **einmal beim Laden** ein. Nach dem Speichern laden Sie die Registerkarte neu.

## Was die mitgelieferten Vorlagen abdecken
Der Adapter bringt sechzehn Vorlagen mit. Vier für Tasmota, einen einfachen Messpunkt - und elf für Homematic, wo das Interessante nicht ist, dass eine Vorlage passt, sondern dass die **richtige** passt. Die Geräte sehen sich in den Daten ähnlich; was sie unterscheidet, ist jeweils ein einzelner Datenpunkt:

| Unterscheidbar an | Welches ist welches |
|---|---|
| `1.WORKING` | Schaltaktor, kein Fensterkontakt - beide haben `1.STATE` |
| `1.LEVEL_REAL` gegenüber `1.STOP` | Dimmer gegenüber Rollladen - beide haben `1.LEVEL` |
| `1.ERROR` | klassischer Fensterkontakt vs. HmIP, der aus einer Zahl einen Booleanwert berechnet |
| `0.SABOTAGE` | erforderlich für den HmIP-Kontakt. Ohne diese Angabe passten `1.STATE` + `0.LOW_BAT` auf zwölf Geräte, acht davon Aktoren |
| `1.LEVEL` / `1.HUMIDITY` / `4.SECTION` | Heizkörperventil vs. Wandthermostat vs. Heizgruppe |
| `1.TEMPERATURE` vs `1.ACTUAL_TEMPERATURE` | ein einfacher Sensor vs etwas, das zusätzlich einen Wert setzt |
| `1.TEMPERATURE` vs. `1.ACTUAL_TEMPERATURE` | ein reiner Sensor vs. etwas, das zusätzlich einen Wert setzt |

Die eigenen Empfänger der CCU - `HM-RCV-50`, `HmIP-RCV-50`, `RPI-RF-MOD` - passen absichtlich auf nichts. Fünfzig blanke `LEVEL`-Kanäle sind kein Gerät.

Wenn eine Vorlage abgelehnt wird, nennt der Picker den Grund: *"1.LEVEL missing"*, nicht *"does not fit"*. Ein Grund, auf den Sie nicht reagieren können, ist kein Grund.

**Zur Verbrauchsrolle.** Vier Vorlagen (`messpunkt`, `tasmota-lampe`, `tasmota-mehrfach`, `tasmota-steckdose`) weisen der Zeile `CONSUMPTION` die Rolle `value.energy.consumed` zu. Das ist die richtige: Die Einheit ist Wh, also **Energie** und nicht Leistung, daher gehört sie unter `value.energy.*` und nicht zu den Watt in `value.power.*`. Genau deshalb ist `value.power.consumption` im ioBroker [Liste der Datenpunkt-Rollen](https://github.com/ioBroker/ioBroker.docs/blob/master/docs/en/dev/stateroles.md) durchgestrichen.

Bis einschließlich `@iobroker/type-detector` 6.0.2 gab es ohnehin keine Wahl: Das Muster `consumption` erkannte `CONSUMPTION` nur mit der durchgestrichenen Rolle, und ein Datenpunkt mit der korrekten Rolle fiel stillschweigend aus dem erkannten Gerät heraus. Gemeldet als [Issue 334](https://github.com/ioBroker/ioBroker.type-detector/issues/334), behoben in PR 339, und seit 6.0.3 akzeptiert die Stelle beide (`/^value\.(energy\.consumed|power\.consumption)$/`).

**Einen Alias mit einem älteren Detektor zu lesen, verfehlt seinen Zweck.** Betroffen ist nicht die Workbench, sondern jeder Adapter, der den Alias liest. Jeder bringt dabei seine **eigene** Detektorversion mit, manche über npm, manche fest in sein Frontend eingebaut, wo kein `package.json` sie verrät. Gemessen an einem Live-System am 14.10.2026:

| Leser | Version | akzeptiert `value.energy.consumed`? |
| `iobroker.admin`, Geräte-Manager | in ein Frontend-Asset eingebettet | nein - das Bundle enthält nur `value\.power\.consumption` |
| `iobroker.devices` | in ein Frontend-Asset eingebettet | nein, ebenso |
| `iobroker.matter` | 5.0.15 über npm | nein, `/^value\.power\.consumption$/` |
| `@iobroker/mcp-server` | 6.0.1 über npm | nein, gleiche Zeile |
| `iobroker.hm-rpc` | 4.6.4, oberste Ebene | nein - aber es liest Aliase nicht |
| `iobroker.hm-rpc` | 4.6.4, oberste Ebene | nein - aber es liest keine Aliase |

Dies wurde am Muster selbst gemessen und nicht an einer Versionsnummer: In beiden fertig erstellten Bundles taucht `energy.consumed` nirgends auf. Die Auswertung fehlt dort daher, bis der Lese-Adapter nachzieht. Bestehende Aliase mit der alten Rolle werden überall weiterhin erkannt, der Ausdruck akzeptiert sie also weiterhin. In jeder der vier Zeilen steht der Grund in einem Feld `_role`.

### Rollenwissen neben den Zeilen
Eine Vorlage kann `extraPoints` enthalten: Rollen für Datenpunkte, die keine eigene Zeile erhalten. Ohne diese Angabe zeigte "alle Datenpunkte des Geräts" bei den meisten Zeilen <i>keine Rolle</i> an, weil hm-rpc das Feld einfach leer lässt. Eine Wildcard `*.NAME` gilt pro Kanal, sodass `2.LEVEL` und `3.RAMP_TIME` abgedeckt sind, ohne dass jeder Kanal einzeln aufgeführt werden muss. Es ändert nichts daran, welche Vorlage gewinnt - nur die Rohzeilen werden angereichert.

## Eigene Vorlagen speichern
Die Schaltfläche **Als Vorlage speichern …** verwandelt das gerade betrachtete Gerät wieder in eine Vorlage. Pfade werden relativ zum Gerät, `JSON.parse(val).ENERGY.Power` wird wieder zu `jsonField: "ENERGY.Power"`, und Rollen, Einheiten und Formeln bleiben erhalten.

Was eine Vorlage allein nicht wissen kann, ist, welche Datenpunkte ein Gerät zu genau diesem Gerätetyp machen. Dabei handelt es sich um eine Aussage über alle zukünftigen Geräte, daher fragt der Dialog:

- **Erforderliche Datenpunkte** - vorgeschlagen (alles mit einem Schreibpfad wird benötigt durch

default), von Ihnen mit einem Häkchen pro Zeile entschieden. Jeder zusätzlich geforderte Punkt macht die Vorlage gleichzeitig präziser, aber auch brüchiger.

- **Inhaltsprüfungen** - überall dort vorgeschlagen, wo ein JSON-Feld gelesen wird. Das ist, was

unterscheidet "socket" von "socket with metering", daher wird es angeboten, aber nicht angehakt.

- **Namenshinweis** - wird nie abgeleitet. Er dient nur dazu, Gleichstände zwischen passenden Vorlagen aufzulösen.

genauso gut; MQTT kann eine Lampe nicht von einem PC unterscheiden.

- **mehrere Ausgänge** - ein Häkchen plus die Nummer, die diesen Ausgang identifiziert.

`stat.POWER1` wird dann zu `stat.POWER%N%` und nur am Ende eines Pfadsegments ersetzt, sodass `ENERGY.Power` unverändert bleibt. Wenn der Entwurf noch auf die anderen Ausgaben verweist, weist der Dialog darauf hin: Eine solche Vorlage würde immer nur zu diesem einen Gerät passen.

- **darf nicht existieren** - Datenpunkte, deren Vorhandensein die Vorlage ausschließt.

Dann zeigt der Testlauf, was die Erkennung tatsächlich erfasst, bevor etwas gespeichert wird.

### Verwaltung
Die dritte Ansicht neben **Sources** und **Aliases** ist **Templates**: Hier finden Sie jede Vorlage mit ihrer Erkennung, ihren Datenpunkten, einem dauerhaft verfügbaren Test und dem rohen JSON. Alles, was eine Ihrer Vorlagen betrifft, lässt sich dort ändern: Name, Rang, Namenshinweis, die erforderlichen und verbotenen Datenpunkte sowie jeder einzelne Datenpunkt selbst. Ein Klick auf eine Zeile öffnet dessen Rolle, Typ, Einheit, Pfade, Formeln und Flags. Datenpunkte lassen sich hinzufügen und entfernen. Der Test unten reagiert auf jede Änderung, sodass Sie vor dem Speichern sehen, welche Auswirkung eine Bearbeitung auf die Erkennung hat.

Ausgelieferte Vorlagen können nicht bearbeitet werden - so bleiben sie immer in dem Zustand, in dem sie ausgeliefert wurden. *Editierbare Kopie erstellen* legt eine Kopie mit derselben ID an, die das Original überdeckt. Wird diese Kopie gelöscht, erscheint die ausgelieferte Vorlage wieder.
*Duplizieren* bei einer eigenen Vorlage vergibt eine neue ID. So entsteht eine Variante, die neben dem Original steht, statt es zu ersetzen.

Der Import akzeptiert pro Datei genau eine Vorlage, und zwar in exakt dem Format unter `admin/vorlagen/`. Beim Import wird nichts gespeichert: Die Datei erscheint zunächst als Vorschau, mit einer Zeile, die angibt, was das Speichern bewirken würde: eine Vorlage anlegen, Ihre eigene Version ersetzen oder eine mitgelieferte Vorlage überschatten.

Ihre Vorlagen liegen in `native.vorlagen` des Instanz-Objekts, sodass sie `iobroker upload` und Adapter-Updates überstehen und Teil eines Backitup-Backups sind. Eine eigene Vorlage mit derselben `id` wie eine mitgelieferte überdeckt diese. Speicher- und Austauschformat sind dasselbe JSON, daher kann eine gut gelungene Vorlage unverändert in das Paket übernommen werden.

### Wie eine Vorlage ausgewählt wird
Wenn mehrere Vorlagen passen, wird der Gewinner in folgender Reihenfolge ermittelt:

1. **wie viele Datenpunkte die Vorlage tatsächlich verifiziert hat** - benötigte Punkte, pro

Ausgabe für Geräte mit mehreren Ausgängen, plus Inhaltsprüfungen, die den Wert true ergaben

2. **der Namenshinweis**, falls er zutrifft
3. **eigene Vorlage** statt einer mitgelieferten
4. ** `priority` **, damit dasselbe Gerät immer auf dieselbe Weise erkannt wird

Die Reihenfolge ist wichtig. Wenn Sie zuerst die Belege zählen, verliert eine bewusst erstellte Vorlage nicht gegen eine ausgelieferte, deren Wort zufällig im Gerätenamen vorkommt.

Beachten Sie, was Schritt 3 für Aktualisierungen bedeutet: Eine Ihrer Vorlagen kann bei `priority` nicht von einer mitgelieferten Vorlage verdrängt werden. Dieser Schritt steht in der Reihenfolge über `priority`, sodass keine künftige Version dieses Adapters einer von Ihnen erstellten Vorlage unbemerkt ein Gerät wegnehmen kann. `priority` entscheidet nur bei Gleichstand zwischen Vorlagen derselben Herkunft. Deshalb wird eine neue Vorlage von Ihnen aus Ihren eigenen Vorlagen nummeriert und die mitgelieferten Nummern werden vollständig ignoriert.

Eine mitgelieferte Vorlage kann bei Schritt 1 trotzdem gewinnen, indem sie mehr Datenpunkte verifiziert. Das ist beabsichtigt - mehr Nachweise sollten gewinnen - und betrifft nur Geräte, die Sie noch nicht angelegt haben: Ein fertiggestellter Alias vermerkt die Vorlage, aus der er stammt, und behält sie bei.

## Was ein Template standardmäßig ankreuzt
Ob ein Datenpunkt einen Slot im Type-Detector-Muster hat, ist **nicht** das Kriterium. Das entscheidet nur, *wo* der Punkt landet: innerhalb des Geräts oder in einem separaten Info-Gerät. Es sagt nichts darüber aus, ob ihn jemand braucht. Das `thermostat`-Muster hat 24 Slots, `socket` hat 14. Alles, was jemals in einem solchen Gerät stehen könnte, ist dort aufgelistet, bis hin zu Frequenz und Scheinleistung.

Das Kriterium ist der Zweck: **Markieren Sie, was Sie benötigen, um das Gerät zu bedienen und um zu erkennen, wenn etwas nicht stimmt.** Sollwert, Istwert und die Signale, die auf einen Fehler hinweisen - `LOWBAT`, `UNREACH`.

Nicht angehakt lassen: Diagnosen. Signalstärke, Betriebszeit, Anlaufzeiten, Sperrflags. Sie setzen diese Haken, wenn Sie einem Problem nachgehen.

Die Batteriespannung gehört eigentlich in die erste Gruppe - sie sinkt über Wochen hinweg sichtbar ab, während `LOW_BAT` erst umspringt, wenn der Wechsel bereits fällig ist.
Sie bleibt trotzdem unangekreuzt, weil der Detektor dafür keinen Platz vorsieht. Muster werden aus zwei gemeinsamen Gruppen zusammengesetzt:

```
maintenance  WORKING UNREACH LOWBAT MAINTAIN ERROR DIRECTION
             CONNECTED RSSI ON_TIME BATTERY   value.battery   unit %
metering     ELECTRIC_POWER CURRENT VOLTAGE CONSUMPTION
             FREQUENCY SPEED POWER            value.voltage   unit V
```

`VOLTAGE` steht zwischen Strom und Verbrauch: Es ist die **Netzspannung eines Messgeräts**, nicht die Zellenspannung eines Sensors. Ein Fenstersensor hat überhaupt keine Messgruppe, weshalb er keinen Spannungs-Datenpunkt besitzt. `BATTERY` ist dagegen der Datenpunkt, den er tatsächlich hat, und er steht für einen Prozentwert. Volt in einen der beiden Datenpunkte zu schreiben ist falsch, daher wird der Punkt angeboten und weggelassen.

Zwei Dinge setzen das außer Kraft:

- Ein Punkt, der **dieselbe Quelle** liest wie ein bereits abgehakter, wird nie

Angehakt. Andernfalls steht derselbe Wert zweimal im Alias, und die siebte Prüfung meldet ihn zu Recht. Homematic-Schaltaktoren haben keinen separaten Rückmeldewert - `1.STATE` ist beides -, daher bleibt deren `ON_ACTUAL` ausgeschaltet.

- Wo der Zweck "tick" angibt, das Muster aber **keinen Slot** hat, wägen Sie es ab: der

Der Punkt landet in einem Info-Gerät neben dem echten. Für einen einzelnen Wert lohnt sich das selten, und die Vorlage `note` muss darauf hinweisen. Und prüfen Sie, was ein Slot **bedeutet**, bevor Sie ihn verwenden - ein passender Name ist kein passender Zweck, wie der Spannungsfall oben zeigt.

## Vorlagenformat
![Ein Vorlagenblatt](https://raw.githubusercontent.com/RicardoHipp/ioBroker.alias-workbench/main/docs/04-template.png)

*Eine mitgelieferte Vorlage, nur lesbar: Kopfzeile, was vorhanden sein muss und was nicht vorhanden sein darf, damit sie passt, sowie ihre Datenpunkte. "Own copy" macht sie bearbeitbar.*

Eine JSON-Datei pro Vorlage unter `admin/vorlagen/`. Beispiel:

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

| Schlüssel | Bedeutung |
|---|---|
| `detection.required` | diese Datenpunkte müssen existieren, andernfalls passt die Vorlage nicht |
| `detection.forbidden` | diese Datenpunkte dürfen **nicht** existieren, andernfalls passt die Vorlage nicht |
| `detection.nameHint` | entscheidet nur bei einem Gleichstand zwischen Vorlagen, die gleich gut passen |
| `priority` | letztes Kriterium bei Gleichstand, damit dasselbe Gerät immer auf dieselbe Weise erkannt wird |
| `optional` | der Datenpunkt wird übersprungen, wenn seine Quelle oder das JSON-Feld fehlt |
| `offByDefault` | vorgeschlagen, aber nicht angehakt - siehe **Was eine Vorlage standardmäßig anhakt** unten |
| `jsonField` | erstellt die Lesefunktion `JSON.parse(val).<field>` |
| `multiple` + `%N%` | ein Gerät pro Ausgang; die Zahlen werden aus dem tatsächlich Vorhandenen ermittelt |
| `valueList` | Wertliste für den Datenpunkt - Slots wie EFFECT werden ohne eine solche nicht erkannt |
| `absolute` | `read` ist eine vollständige Objekt-ID, nicht relativ zum Gerät - dasselbe Objekt für jedes Gerät |
| `caption` | der Anzeigename des Datenpunkts, falls er vom Slot-Namen abweichen soll |
| `decimals` | Nachkommastellen für die Wertanzeige |
| `decimals` | Nachkommastellen für die Anzeige des Werts |

`forbidden` ist das, was eine Einzel-Steckdose wirklich von einer Steckdose mit mehreren Ausgängen unterscheidet: Der Einzel-Steckdose fehlt `stat.POWER2`. Ein fehlender Datenpunkt zählt bewusst **nicht** als Beleg - andernfalls könnte eine Liste erfundener Ausschlüsse die Bewertung einer Vorlage künstlich aufblähen.

Datenpunktnamen werden als Fallback groß- und kleinschreibungsunabhängig abgeglichen, weil MQTT die Schreibweise beibehält, die beim Veröffentlichen verwendet wurde: Dieselbe Gerätefamilie sendet `cmnd.POWER` bei dem einen Gerät und `cmnd.power` bei dem nächsten.

## Unter der Haube
```
source (e.g. mqtt-client.0.…)
   ↓  a template is matched and applied
draft in memory  →  object image  →  type-detector  →  report
   ↓  dry run
alias.0.<folder>.<device>          channel + states with common.alias
```

Der Entwurf berührt niemals die Objektdatenbank. Der Detektor arbeitet mit einem Abbild des Entwurfs, weshalb der Bericht sofort reagiert und beim Experimentieren nichts kaputtgehen kann.

Der type-detector ist eine echte npm-Abhängigkeit, die mit esbuild für den Browser gebündelt wird. Er wird niemals in das Quellverzeichnis kopiert - eine eingefrorene Kopie, die von der Bibliothek abweicht, war die größte Schwäche des bisherigen Alias-Managers.

## Entwicklung
Installieren Sie nach dem Klonen die Abhängigkeiten wie bei jedem Node-Projekt üblich und führen Sie anschließend das Build-Skript aus:

```bash
npm run build      # bundles @iobroker/type-detector into admin/detector.js
```

`npm run build` berührt **nur** das Detektor-Bundle. Die eigenen Module des Tabs werden unverändert ausgeliefert. Ein Modul zu bearbeiten und den Tab neu zu laden ist der gesamte Zyklus. Auf einer laufenden Installation zwischenspeichert der admin Adapter-Dateien, daher ist `iobroker upload alias-workbench` nach dem Kopieren nötig, damit der Browser die Änderung sieht.

Es gibt ein einziges Wörterbuch, `admin/i18n/`, für alle elf Sprachen. Der Admin lädt es für die Einstellungsseite (`jsonConfig` mit `"i18n": true`). Der Tab lädt dieselben Dateien aus `admin/js/sprache.js`. Eine Sprache, die nicht in der Liste steht, fällt auf Englisch zurück. Achten Sie auf Zeichenketten, die direkt in `admin/tab.html` geschrieben sind: Sie werden zur Laufzeit ersetzt, und eine, die niemand angebunden hat, bleibt in allen Sprachen unbemerkt auf Englisch stehen.

Der Tab besteht aus **30 ES-Modulen** unter `admin/js/`, die der Browser als Module lädt. Es gibt dafür keinen Build-Schritt, und das Styling liegt in einer einzigen Datei, `admin/css/werkbank.css`. Da eine Modulgrenze auf falsche Weise überschritten werden kann, die der Browser erst zur Laufzeit bemerkt, prüft `npm test` vor jedem Commit, dass sich weiterhin alles bündeln lässt, dass jeder Bezeichner deklariert oder importiert ist und dass alle elf Sprachdateien dieselben Schlüssel enthalten.

## Hintergrund
- [@iobroker/type-detector](https://github.com/ioBroker/ioBroker.type-detector) -

entscheidet, was als Gerät zählt, anhand von Rollen statt Namen

- [Tasmota](https://tasmota.github.io/docs/) - die Gerätefamilie, die ausgeliefert

Vorlagen-Cover

- [ioBroker-Aliase](https://github.com/ioBroker/ioBroker.docs) - Aliase sind ein

Kernfunktion des js-controllers, nicht eines Adapters

## Changelog

### **WORK IN PROGRESS**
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

### 0.9.12 (2026-09-18)
* The small **type badges in the tree** (DEV, CHA, FOL …) now all have the same width. A node without an object of its own shows just a dot there, and its badge was narrower — its name fell out of line.
* **“Move …” did nothing on some aliases.** Creating alias points by hand in the admin often yields an alias without its own channel object — the node shows in the tree but is not an object itself. The workbench displayed the “Move …” button there, but clicking it opened no dialog and said nothing. Such an alias is now moved exactly like one with a channel; a missing channel is not created along the way.
* **No German left in the English interface.** Three places were hard-wired German: the type badge in the detail row (“Zahl”), the “Datenpunkt” field next to “writes to” and the screen-reader label of the tick boxes (“SET anlegen”). The fixed default texts in `tab.html` are now English — before, 44 German texts were only translated at runtime. The two browser-console messages are English now as well.
* The tab's **menu entry** now has the adapter's name in all eleven admin languages. Before, it existed in German and English only, and every other language showed “Alias Workbench”.
* **Why `value.power.consumption`** — four shipped templates give consumption this role, which the ioBroker roles list marks as deprecated. That is deliberate: the type-detector 6.0.x recognises consumption only with exactly this role. The reason is now written into every affected template (field `_rolle`) and into the README. The README also explains why the workbench is an admin tab rather than a settings page.
* **The object count in the header grew the longer the tab stayed open.** Only devices, channels, folders and states are meant to be counted — and only those are loaded. When following changes, however, the workbench took in every changed object type: after switching the system language, `system.config` sat in its store and the count read 3146 instead of 3145, likewise after every saved instance setting or adapter update. Following changes now applies the same rule as loading.
* **Values from another node did not update at a source.** When you select a source that already has an alias, the list also shows that alias’s rows — and they often read from somewhere else. The electricity meter shows three rows “from Solar.Netz”: import, smoothed import and house consumption. Their value was fetched once on selection and then froze; it stayed at 428 W for hours while the system reported 22 W. Only the selected node was subscribed; the rows’ sources were only added in “Edit alias” mode. The workbench now subscribes to everything it displays — including a source you point a row to by hand in the detail view. The header accordingly shows two subscriptions instead of one on the electricity meter.
* The legend above the list claimed **“The light pattern does not apply right now: SET requires boolean, number is set. That is why no row has a place.”** — on a device whose SET row carries `switch.light`/`boolean` and is perfectly fine. The culprit was `0_AES_KEY`: hm-rpc gives it the role `state` and the type `number`, and `state` is allowed on the light pattern’s SET place. The check asks per row “your role would fit a place, your type does not” — it never looks at who ended up holding the place, and the message then printed the PLACE instead of the row it was about. The sentence was wrong at the end too: five rows did have a place. The type reason now only applies when the named place really did stay empty; otherwise the ordinary legend is back, and every placeless row is tinted instead of just one. The case the message was built for — SET itself in the wrong type, place stays empty — is unchanged.
* Rows carried **“differs from the template”** where no template was in force at all — and flagged the better value while doing so. What was really compared was the raw draft, that is the bare role of the source point: on a switch actuator, after “— no template —”, `SET` showed the badge and below it “The template wants: **switch**”, while the alias holds `switch.light`, which even fits the `light` pattern. Same on `UNREACH`, where `indicator.maintenance.unreach` counted as the deviation and `indicator.unreach` as the target. And it was not only the dismissed case: on a device for which a template is **never** found, the same badge appeared. The rule now: with no template in force — dismissed or never found — no template value is recorded, so the badge, the detail line, the `←` button and the **template** filter button all drop out. Rows keep what the alias holds; that is the stock rule and has nothing to do with templates. With a template everything stays as it was — a real deviation is still shown.
* With **“— no template —”** the **output** picker stayed on screen if you came from the multi-output template — coming via any other template it was gone. Two routes, two answers on the same device. Worse: using the leftover picker brought the dismissed template **silently back** (measured: after switching to `Licht_Esstisch` the field read “HomeMatic switch actuator with several outputs” again). An output does not belong to the device but to the template’s `mehrfach` block — without it there is no placeholder and so nothing to choose; of 17 bundled templates exactly two carry such a block. The raw draft no longer inherits it, and the channels go through “one sub-folder per channel” instead. **And everything is ticked now.** The raw draft used to tick whatever had a place in the detected pattern; on two **identical** channels the detector picked one of them — the second — so `Licht_Esstisch` stood ticked and `Licht_Bar` empty. Which one it picks is chance, and guessing is not the job of a draft without a template: dropping the template means picking the points yourself.
* The expander in the template box read **“Why this template +”** and always wanted the right-hand edge. With a long name and two badges — “HomeMatic roller shutter actuator”, chosen by hand, forced — it no longer found room there and took **a line of its own**; the box grew without anything having been added. It is now a **question mark**, with the sentence in the tooltip. What was left out stays visible as a short badge (`4 WITHOUT SOURCE`) — nobody should have to go looking for the fact that points are missing — and the sentence behind it now reads “4 left out because the source is missing” instead of “Left out because the source is missing: 4”. The header no longer wraps at all: room is made by the template name, which is shortened and shown in full in its tooltip; the id stays put, because `hm-rollladen…` is no longer an id. Expanded, the question mark is filled.
* **A push-button is not simply any write-only point.** The workbench left the read source empty on every row whose source carried `read: false`. But HomeMatic uses that flag for two different things, counted across every device in the house: for a button press (`PRESS_SHORT` 100 points, `RAMP_STOP` 3, `STOP` 1, `OLD_LEVEL` 3 — all with `native.TYPE: ACTION`) **and** for a setting that stays put (`ON_TIME` 20 points, `RAMP_TIME` 3 — `TYPE: FLOAT`). That is why the living-room dimmer showed “never changes” on `ON_TIME` with an empty “reads from” field — on a value in seconds that one does set at the source now and then. Measured: an alias put on `1.ON_TIME`, the source set to 30 directly, and the alias showed 30. So `read: false` does not block reading. The read source is now left empty only where a button press is really meant: `native.TYPE: ACTION`, or a role starting with `button`. `OLD_LEVEL` is the case where the role is not enough — it is called `value.dimmer`.
* **“— no template —”** is now in the template picker. Once the workbench had detected a template it could only be swapped for another one, never dropped: the first entry of the list was a mere heading with an empty value, and the branch bailed out on an empty value. Anyone wanting to create all points of a device without a template’s defaults had no way to get there. The choice now rebuilds the draft without any template — ticked is whatever has a place in the detected pattern — and target, folder, name, room and function stay as they were.
* The mark on a row whose source only writes read **“reports nothing”**. That sounded like a fault — as if the device were mute. What is meant is different: the value stays where it was written and never reports back by itself. It now reads **“never changes”**, and the same in the “target does not read” check.
* **“One sub-folder per channel”** — the button next to “create as one device” serves a different purpose, and nothing said so: it **mirrors the folder structure of the source**. A container for the device, one channel each below it, the states below those. **The ticks now decide what appears**: one sub-folder for every channel that contributes at least one ticked row, holding exactly those rows. Before, the path built a fresh draft per channel and ticked whatever that channel’s pattern offered — things appeared that nobody had chosen (on the test device the maintenance channel got three points instead of the two ticked ones), and channels with nothing chosen were created all the same. Edits made by hand on a row — role, type, unit, formula, caption — now travel with it. **Information channels count too**: they used to be dropped, so the button said “3 of them” while six channels stood in the tree next to it — and clicking `general` on its own has long given a draft (“Information ✓ 7/14 filled”) that could be created. **The maintenance channel gets its own folder** instead of being copied into every output: `UNREACH` exists only in channel 0 of the dimmer, so that is where it belongs; whoever wants it with the light takes “create as one device”. The copying had produced nonsense — 206 raw data points of a lawn mower in each of four drafts, the three meter phases of a Shelly SHEM-3 counted as “shared” instead of as channels of their own. **Virtual channels drop out by themselves**: on a HomeMatic dimmer nothing is ticked in the two `VIRTUAL_DIMMER` channels, so nothing is created there. **States directly on the device** stay in the container, which is then created as a channel instead of a folder. **And the hint is right again**: it computed `targetFolder + channel` while writing uses `targetFolder + device + channel` — on the dishwasher it promised `alias.0.Commands` and created `alias.0.Dishwasher.Commands`, on the living-room dimmer it read `alias.0.1`, `alias.0.2`, `alias.0.3`. It now names the id, the number of ticked points and the detected type. The label says so too: “one sub-folder per channel, N of them …” instead of “one device per channel”
* On a **multi-output device** the draft adopted the ticks of a foreign alias. The workbench asked "is there already an alias for this device?" and answered with the one that reads **most often** from it. On Ricardo's power strip that is the consumption alias with six points from `tele.SENSOR` — it beat `RF1000` with two points from `stat.POWER1`. Output 1 then showed ELECTRIC_POWER and CONSUMPTION ticked, SET unticked, and the pattern field reported **"✕ SET missing"** on a device with a working SET. The majority rule is right for a single-output device and the wrong question for a multi-output one. The right question is: **does this alias belong to the output currently selected?** That is not guessed from names but asked of the template — which of its paths carry the placeholder? Exactly those tell the outputs apart (`stat.POWER%N%`, `cmnd.POWER%N%`); everything else (`tele.SENSOR`, `tele.LWT`) is shared. This also removes the trap from I31: `tele.INFO2` does carry a two, but no placeholder. For output 1 the bare `cmnd.POWER` counts as well — with Tasmota, POWER without a number is a second name for POWER1, measured at the device: a query to `cmnd/POWER` is answered with `{"POWER1":"ON"}`, and a topic `stat/POWER` does not exist. **The bug only hit the first glance**: coming through the tree brought the wrong stock, switching the output asked nothing at all and the template defaults won — the same output looked different depending on how you got there. All three paths now ask the same question. Single-output devices never enter the new branch by construction; without the new argument `aliasFuer` behaves line for line as before.
* **The target line now follows the same alias.** On a multi-output device it always showed the output number — `alias.0.Bastelzimmer.Steckdosenleiste.POWER1`, an ID that does not exist — and reported "will be created", while `RF1000` stood right next to it. Clicking would have put a second alias beside the existing ones. The source said: "the workbench cannot know what the individual output is called." That held as long as it could only ask about the device. The target line now points at `…Steckdosenleiste.RF1000` with the badge "already exists", and "update alias" hits it. Where no alias exists for the output yet — the garden valve island — the proposal from the output number stays, and so does "will be created".
* The **SetOption59** note appeared on every Tasmota device, including where it has no effect. It claimed an alias would show "the old value for minutes after switching" — but on the power strip not a single row reads from `tele/STATE`; they all read from `stat.POWERn`, which the device sends immediately on every command (measured: 1.07 s). "For minutes" also assumed the Tasmota default of 300 seconds; on that strip it is ten (measured: `tele/STATE` every ten seconds). The block now only appears when a row really reads from `tele/…` **and** writes to `cmnd/…`, names those rows, and reads the interval from `TelePeriod`; if it is not in the telegram the text says "on the telemetry cycle" instead of inventing a number. The same applies to the chip in the header. And the check "feedback is immediate" no longer reports "all fine" where there was nothing to check, but **"no row affected — all read from stat/…"** with a grey dot instead of a tick. Card and check ask the same function and can no longer drift apart.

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