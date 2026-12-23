---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md
title: Tasten und LED
hash: sD2uWq/O+JqjR3K6rSSeJ4rt3J7IZZFkWLFC0cMAvhs=
---
# Tasten und LED

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorheriges: [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/docs/en/13-examples.md) | Nächstes: [Seiten](/#/docs/adapterref/iobroker.openepaperlink/docs/en/15-pages.md)

Manche Tags haben Taster, andere eine LED. Ein Tastendruck kann die Zeit speichern, einen Zustand umschalten und eine Nachricht senden; danach zeichnet der Adapter den Tag neu. Die LED blinkt auf Befehl oder solange eine Bedingung zutrifft. Beides ist ab Version 0.9.0 verfügbar.

## Anforderungen

- Der Tag-Typ benennt einen Taster oder eine LED (`info.hasButton`, `info.hasLed`). Erst dann zeigt der [Tag-Dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#tag-dialog) die Abschnitte **Taster** und **LED** an.
- Die Access Points werden per WebSocket verbunden (Standard). Bei Polling gehen die meisten Tastendrücke verloren: Der AP merkt sich einen Tastendruck nur für wenige Sekunden.
- Der Tag ist mit einem AP verknüpft, der im Adapter eingetragen wird.

Getestet wurde mit einem 2,9-Zoll-Tag der M3-Serie. Falls Taster oder LED bei Ihrem Tag anders reagieren, [melden Sie es bitte auf GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues) mit Typ und Firmware.

## Tasten

![Tag-Dialog, Abschnitt Taster](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tag-buttons.png)

Der Tag meldet nicht, wie viele Taster er hat. Der Dialog zeigt daher immer Taster 1 und 2; weitere (bis zu 10, zum Beispiel von Ihnen selbst hinzugefügt) erscheinen nach ihrem ersten Tastendruck. Jeder Taster hat drei Aktionen, allein oder zusammen:

| Aktion                | Wirkung                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Bestätigen**        | Schreibt die Zeit des Tastendrucks in `events.acknowledged`. Die Vorlage [Bestätigen](#template-acknowledge) arbeitet damit.                                  |
| **Datenpunkt setzen** | **Umschalten** invertiert einen Schalter (bei Zahlen zwischen 0 und dem Maximum des Zustands, ohne Maximum 1). **Wert schreiben** schreibt einen festen Wert. |
| **Nachricht senden**  | Sendet einen Text über einen Messaging-Adapter.                                                                                                               |

**Taster speichern** speichert die Einstellungen. Der Adapter schreibt nur die hier eingetragenen Zustände, immer als Befehl (`ack: false`).

**Umschalten oder fester Wert?** Geht die Antwort des AP verloren, meldet der Tag denselben Tastendruck nach etwa 10 Sekunden erneut, und der Adapter zählt ihn als zweiten. "Umschalten" schaltet dann zurück. Wo das eine Rolle spielt, verwenden Sie einen festen Wert.

### Nachricht

Unterstützt werden `telegram`, `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` und `gotify`. Sie können aus den Instanzen wählen, die auf Ihrem System installiert sind.

- Nur `telegram` wird im täglichen Einsatz getestet. Die anderen sechs sind gegen eine Nachbildung getestet, nicht mit dem echten Dienst. Rückmeldungen sind willkommen.
- **Empfänger:** leer = Standard des Messaging-Adapters. Mit `telegram` erhalten alle Benutzer des Bots die Nachricht. Andernfalls je nach Adapter ein Benutzer, ein Gerät, eine Telefonnummer oder eine E-Mail-Adresse; `gotify` hat keinen Empfänger.
- **Platzhalter im Text:** `{{tag}}` (Name des Tags), `{{button}}` (Nummer des Tasters), `{{time}}`, `{{date}}` und `{{state:<id>}}` (Wert eines Zustands). Höchstens 1000 Zeichen.
- **Testnachricht senden** sendet die Nachricht sofort, auch schon vor dem Speichern.

### Das Bild nach einem Tastendruck

Nach jedem Tastendruck zeichnet der Adapter das zugewiesene Layout neu und sendet es, wenn sich etwas geändert hat. Das gilt für jeden Auslöser, auch für "Nur auf Befehl". Wer drückt, steht vor dem Tag, deshalb gilt:

- Mindestintervall und Ruhezeit halten dieses Bild nicht zurück.
- Es zählt zum Tageslimit. Ist das Limit erreicht, gehen nach einem Tastendruck noch bis zu 20 weitere Bilder pro Tag hinaus (Einstellung der Instanz im Reiter **Schutzgrenzen**). **Bilder nach einem Tastendruck oberhalb des Tageslimits** senkt den Wert für einen Tag.
- Danach wartet das Bild bis zum nächsten Tag (`events.imageDue`). Bestätigen, Zustand und Nachricht laufen immer.
- Während der Zeit "Keine Aktualisierungen zwischen" des AP zeichnet der AP nichts. Das Bild folgt danach.
- Schlägt das Senden fehl, versucht der Adapter es alle 30 Minuten erneut, bis zu achtmal, aber nicht während der Ruhezeit.

Der Tag holt das neue Bild bei seiner nächsten Anmeldung ab. Nach einem Tastendruck meldet sich ein M3-Tag (Firmware 45) nach etwa 10 Sekunden erneut, danach im normalen Zyklus. Liegt das Bild bis dahin noch nicht beim AP, dauert es einen normalen Zyklus länger. Adapter und AP können den Tag nicht früher zur Anmeldung bewegen.

Beispiel, zweimal gemessen mit einem 2,9"-M3-Tag (Firmware 45) und zwei APs: Der Zustand wurde wenige Millisekunden nach dem Tastendruck gesetzt, das Bild lag nach etwa 3 Sekunden beim AP und erschien nach 10 Sekunden auf dem Display. Wie lange es bei Ihnen dauert, hängt vom Anmeldezyklus Ihres Tags ab, davon, wie lange der Adapter zum Zeichnen des Layouts braucht, und davon, wie stark der AP ausgelastet ist. Das ist eine Messung, kein Versprechen.

### Ereignisse für Skripte

Jeder Tastendruck wird unter `tags.<MAC>.events` gespeichert (siehe [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md#tagsmacevents)). Ein Skript reagiert so:

```js
on({ id: 'openepaperlink.0.tags.<MAC>.events.button1', change: 'ne' }, () => {
    setState('0_userdata.0.light', true);
});
```

### Grenzen

- Zwei Tastendrücke innerhalb einer Sekunde zählen als einer.
- Bei hinzugefügten Tastern (3 bis 10) zählt ein zweiter Tastendruck desselben Tasters erst nach einem neuen Bild oder nach etwa 5 Minuten.
- Tastendrücke, während der Adapter keine Verbindung zum AP hat, gehen größtenteils verloren.
- Findet der Adapter nach einer Unterbrechung einen Tastendruck, der älter als 5 Minuten ist, schreibt er nur die Zeiten und bestätigt. Zustand und Nachricht werden ausgelassen, damit nicht eine Stunde später ein Licht einschaltet.

## Vorlage "Bestätigen"

![Vorlage Bestätigen: erledigt und fällig](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/examples/acknowledge.png)

Wann wurden die Pflanzen gegossen, der Filter gewechselt, die Katze gefüttert? Die Vorlage zeigt "vor 3 Tagen" seit dem letzten Tastendruck und, wenn Sie möchten, einen Balken **fällig**.

1. Kopieren Sie im Reiter **Layouts** mit **Aus Bibliothek** das Layout "Bestätigen" in der Größe Ihres Tags.
2. Weisen Sie das Layout im Tag-Dialog zu. Der Dialog füllt den Parameter **done** selbst aus (`events.acknowledged` dieses Tags). **title** ist die Überschrift, **dueDays** die Anzahl Tage bis "fällig" (0 = nie).
3. Wählen Sie **Bei Änderung** als Auslöser und drücken Sie **Zuweisung speichern**.
4. Schalten Sie unter **Taster** für Taster 1 die Option **Bestätigen** ein und drücken Sie **Taster speichern**.

Der Adapter zeichnet den Text um Mitternacht erneut, in der Ruhezeit nach deren Ende. Um später "gestern erledigt" einzutragen, schreiben Sie die Zeit (Millisekunden seit 1970) in `events.acknowledged`.

**Eigene Layouts:** Jedes Wertelement hat das Format **Zeit seit**, und bei "Sichtbar wenn" und den Farben lautet die Bedingung **Tage seit**, siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md#time-since).

## LED

![Dialog des Tags, Abschnitt LED](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/tag-led.png)

**Farbe**, **Blinken** und **Geschwindigkeit** gelten für **Jetzt blinken** und für die Regel. **Jetzt blinken** sendet zehn Durchgänge, **Blinken stoppen** beendet sie. Der Tag holt einen LED-Befehl wie ein Bild bei seinem nächsten Check-in ab. Der Adapter sendet LED-Befehle und Bilder nacheinander: Während ein Bild unterwegs ist, wartet die LED, und umgekehrt, höchstens zwei Minuten.

### Blinken, solange eine Bedingung gilt

Sie legen die Bedingung wie im Layout-Editor fest, auch mehrere mit "und" oder "oder" und mit **Tage seit**. Solange sie gilt, blinkt die LED, bis sie nicht mehr gilt.

- **Ein Tastendruck heißt gesehen:** Die LED bleibt dann aus, bis die Bedingung einmal falsch war und wieder wahr wird.
- **Höchstens pro Tag (Min.):** Standard ist 240 Minuten, danach ist es bis Mitternacht vorbei.
- **Kein Blinken in der Ruhezeit des Tags:** standardmäßig eingeschaltet. Schalten Sie es für einen Wasseralarm aus.
- Hat ein Zustand der Bedingung keinen Wert, blinkt nichts, und der Adapter schreibt eine Warnung in das Protokoll.
- Schlägt der Adapter fehl, stoppt die LED spätestens nach etwa 10 Minuten.

Die Regel sendet keine Bilder und zählt nicht zum Tageslimit. Blinken kostet Akku: Rot blinkt am meisten, Blau und Grün etwa halb so viel.

### Unterschiede zwischen Tags

- **M3-Tags mit Firmware 44 oder neuer:** Das Muster läuft über die Check-ins weiter und stoppt nach einem Tastendruck von selbst.
- **M3-Tags mit älterer Firmware:** Ein Muster läuft nur bis zum nächsten Check-in. Der Dialog nennt die benötigte Version.
- **Andere Tags:** Die Regel sendet kurze Muster von etwa zwei Minuten mit kleinen Pausen. Manche nehmen während eines Musters keinen Stopp an und blinken pro Gruppe noch einmal.

### LED aus Skripten

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#0000ff', count: 3, speed: 300, pause: 2000, repeats: 5 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Alle Felder außer `mac` sind optional. Der Zustand `cmd.led` nimmt dasselbe JSON (ohne `mac`); `{}` blinkt mit den Standardwerten.

| Feld      | Werte                                                                        | Standard  |
| --------- | ---------------------------------------------------------------------------- | --------- |
| `color`   | `#rrggbb` oder eine Liste von bis zu drei Farben                             | `#ff0000` |
| `count`   | 1 bis 15 Blinkimpulse pro Farbe                                              | 2         |
| `speed`   | 100 bis 1500 ms zwischen den Blinkimpulsen                                   | 300       |
| `pause`   | 0 bis 25500 ms nach jedem Durchgang                                          | 3000      |
| `repeats` | 1 bis 255 Durchgänge                                                         | 10        |
| `flash`   | 1 bis 10 ms pro Blinkimpuls; über 3 ms wird es kaum heller, kostet aber Akku | 2         |

Der Tag kennt nur 256 Farben und Durchgänge. Der Adapter bietet kein Dauerlicht und kein endloses Blinken an: Wenn er ausfiele, könnte es niemand beenden.

## NFC

Hält jemand ein Telefon an einen Tag mit NFC, schreibt der Adapter die Zeit in `events.nfc`. Der Adapter bietet nicht an, einen Link oder die Zugangsdaten eines Gäste-WLANs auf den NFC-Chip zu schreiben: In einem Test mit einem M3-Tag (Firmware 45) kam der Link beim Tag an, der Tag schrieb ihn aber nicht auf den Chip und meldete trotzdem Erfolg. Ein QR-Code als [Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/06-images.md) im Layout erfüllt denselben Zweck.

## Zurück zu einer älteren Version

Bei 0.8.0 bleiben Layouts, Zuordnungen und Auslöser erhalten. Schaltflächen, Nachrichten und LED-Regel haben dort keine Funktion und arbeiten nach einem neuen Update wieder. "Zeit seit" zeigt bei 0.8.0 das Datum an. Bedingungen mit "Tage seit" wertet 0.8.0 falsch aus: "mindestens n Tage" ist dort immer wahr. Die Vorlage "Bestätigen" ist dagegen geschützt, ihr Balken bleibt aus.