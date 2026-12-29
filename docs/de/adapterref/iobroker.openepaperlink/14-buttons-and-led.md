---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Tasten und LED

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Beispiele](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md) | Weiter: [Seiten](/#/docs/adapterref/iobroker.openepaperlink/15-pages.md)

Manche Etiketten haben Tasten, manche eine LED. Ein Tastendruck kann die Zeit festhalten, einen Datenpunkt schalten und
eine Nachricht senden, danach zeichnet der Adapter das Etikett neu. Die LED blinkt auf Befehl oder solange eine Bedingung gilt.
Beides gibt es ab Version 0.9.0.

## Voraussetzungen

- Der Etikettentyp nennt eine Taste oder eine LED (`info.hasButton`, `info.hasLed`). Nur dann zeigt der
  [Etikett-Dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-dialog) die Abschnitte **Tasten** und **LED**.
- Die Access Points sind per WebSocket verbunden (Vorgabe). Bei der Abfrage im Takt gehen die meisten Drücke verloren: Der AP
  merkt sich einen Druck nur wenige Sekunden.
- Das Etikett ist mit einem AP verbunden, der im Adapter eingetragen ist.

Getestet ist das mit einem 2,9-Zoll-Etikett der M3-Reihe. Funktionieren Tasten oder LED an deinem Etikett anders, hilft eine
[Meldung auf GitHub](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues) mit Typ und Firmware.

## Tasten

![Etikett-Dialog, Abschnitt Tasten](../../docs/images/de/tag-buttons.png)

Das Etikett meldet nicht, wie viele Tasten es hat. Der Dialog zeigt deshalb immer Taste 1 und 2; weitere (bis 10, etwa
nachgerüstete) erscheinen nach ihrem ersten Druck. Je Taste gibt es drei Aktionen, einzeln oder zusammen:

| Aktion | Wirkung |
|---|---|
| **Quittieren** | Schreibt die Zeit des Drucks nach `events.acknowledged`. Damit arbeitet die Vorlage [Quittieren](#vorlage-quittieren). |
| **Datenpunkt setzen** | **Umschalten** kehrt einen Schalter um (bei Zahlen zwischen 0 und dem Höchstwert des Datenpunkts, ohne Höchstwert 1). **Wert schreiben** schreibt einen festen Wert. |
| **Nachricht senden** | Sendet einen Text über einen Melder-Adapter. |

**Tasten speichern** übernimmt die Einstellungen. Der Adapter schreibt nur die Datenpunkte, die hier eingetragen sind, und
immer als Befehl (`ack: false`).

**Umschalten oder fester Wert?** Geht die Antwort des AP verloren, meldet das Etikett denselben Druck nach rund 10 Sekunden noch
einmal, und der Adapter zählt ihn als zweiten. "Umschalten" schaltet dann zurück. Wo das stört, nimm einen festen Wert.

### Nachricht

Unterstützt sind `telegram`, `pushover`, `signal-cmb`, `whatsapp-cmb`, `email`, `pushsafer` und `gotify`. Zur Wahl stehen die
Instanzen, die auf deinem System installiert sind.

- Im Alltag erprobt ist nur `telegram`. Die anderen sechs sind gegen einen Nachbau getestet, nicht mit dem echten Dienst.
  Rückmeldungen dazu sind willkommen.
- **Empfänger:** leer = Vorgabe des Melder-Adapters. Bei `telegram` bekommen dann alle Nutzer des Bots die Nachricht. Sonst je nach
  Adapter Nutzer, Gerät, Telefonnummer oder E-Mail-Adresse; `gotify` kennt keinen Empfänger.
- **Platzhalter im Text:** `{{tag}}` (Name des Etiketts), `{{button}}` (Nummer der Taste), `{{time}}`, `{{date}}` und `{{state:<id>}}`
  (Wert eines Datenpunkts). Höchstens 1000 Zeichen.
- **Testnachricht senden** schickt die Nachricht sofort, auch vor dem Speichern.

### Das Bild nach dem Druck

Nach jedem Druck zeichnet der Adapter das zugewiesene Layout neu und sendet es, wenn sich etwas geändert hat. Das gilt für
jeden Auslöser, auch für "Nur per Befehl". Wer drückt, steht vor dem Etikett, deshalb gilt:

- Mindestabstand und Ruhezeit bremsen dieses Bild nicht.
- Es zählt zur Tagesgrenze. Ist sie erreicht, gehen trotzdem noch bis zu 20 Bilder am Tag nach einem Druck hinaus (Instanzeinstellung
  im Reiter **Schutzgrenzen**). **Bilder nach einem Druck über der Tagesgrenze** senkt den Wert für ein einzelnes Etikett.
- Danach wartet das Bild bis zum nächsten Tag (`events.imageDue`). Quittierung, Datenpunkt und Nachricht laufen immer.
- In der Zeit "Keine Updates zwischen" des AP zeichnet der AP nichts. Das Bild kommt danach.
- Scheitert das Senden, versucht es der Adapter alle 30 Minuten erneut, höchstens achtmal und nicht in der Ruhezeit.

Das Etikett holt das neue Bild bei seinem nächsten Check-in. Nach einem Druck meldet sich ein M3 (Firmware 45) nach etwa 10 Sekunden
wieder, danach im normalen Takt. Ist das Bild bis dahin nicht beim AP, dauert es einen normalen Takt länger. Adapter und AP können den
Check-in nicht vorziehen.

Beispiel, zweimal gemessen an einem M3 mit 2,9" (Firmware 45) und zwei APs: Der Datenpunkt stand wenige Millisekunden nach dem Druck,
das Bild war nach etwa 3 Sekunden beim AP und nach 10 Sekunden auf dem Display. Wie lange es bei dir dauert, hängt vom Check-in-Takt
deines Etiketts ab, davon, wie lange der Adapter das Layout zeichnet, und davon, wie beschäftigt der AP ist. Das ist ein Messwert,
keine Zusage.

### Ereignisse in Skripten

Jeder Druck steht unter `tags.<MAC>.events` (siehe [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md#tagsmacevents)). Ein Skript reagiert so:

```js
on({ id: 'openepaperlink.0.tags.<MAC>.events.button1', change: 'ne' }, () => {
    setState('0_userdata.0.licht', true);
});
```

### Grenzen

- Zwei Drücke innerhalb einer Sekunde zählen als einer.
- Bei nachgerüsteten Tasten (3 bis 10) zählt ein zweiter Druck derselben Taste erst nach einem neuen Bild oder nach rund
  5 Minuten.
- Was gedrückt wird, während der Adapter keine Verbindung zum AP hat, geht meist verloren.
- Findet der Adapter nach einer Unterbrechung einen Druck, der älter als 5 Minuten ist, schreibt er nur die Zeiten und quittiert.
  Datenpunkt und Nachricht entfallen, damit kein Licht eine Stunde später angeht.

## Vorlage "Quittieren"

![Vorlage Quittieren: erledigt und fällig](../../docs/images/de/examples/acknowledge.png)

Wann wurde zuletzt gegossen, der Filter gewechselt, die Katze gefüttert? Die Vorlage zeigt "vor 3 Tagen" seit dem letzten Druck und
auf Wunsch einen Balken **fällig**.

1. Im Reiter **Layouts** mit **Aus Bibliothek** "Quittieren" in der Größe des Etiketts kopieren.
2. Im Etikett-Dialog das Layout zuweisen. Den Parameter **done** trägt der Dialog selbst ein (`events.acknowledged` dieses Etiketts).
   **title** ist die Überschrift, **dueDays** die Zahl der Tage bis "fällig" (0 = nie).
3. Als Auslöser **Bei Änderung** wählen, **Zuweisung speichern**.
4. Unter **Tasten** bei Taste 1 **Quittieren** einschalten, **Tasten speichern**.

Den Text zeichnet der Adapter um Mitternacht neu, in der Ruhezeit nach deren Ende. "Gestern erledigt" trägst du nach, indem du
die Zeit (Millisekunden seit 1970) in `events.acknowledged` schreibst.

**Eigene Layouts:** Das Format **Zeit seit** gibt es für jedes Wert-Element, die Bedingung **Tage seit** bei "Sichtbar wenn" und bei
den Farben, siehe [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#zeit-seit).

## LED

![Etikett-Dialog, Abschnitt LED](../../docs/images/de/tag-led.png)

**Farbe**, **Anzahl Blitze** und **Geschwindigkeit** gelten für **Jetzt blinken** und für die Regel. **Jetzt blinken** schickt zehn
Runden, **Blinken stoppen** beendet sie. Das Etikett holt einen LED-Befehl wie ein Bild beim nächsten Check-in ab. Der Adapter
schickt LED-Befehle und Bilder nacheinander: Ist ein Bild unterwegs, wartet die LED, und umgekehrt, höchstens zwei Minuten.

### Blinken, solange eine Bedingung gilt

Die Bedingung stellst du ein wie im Layout-Editor, auch mehrere mit "und" oder "oder" und mit **Tage seit**. Gilt sie, blinkt die LED,
bis sie nicht mehr gilt.

- **Tastendruck heißt gesehen:** Die LED bleibt dann aus, bis die Bedingung einmal nicht mehr galt und wieder eintritt.
- **Höchstens je Tag (min):** Vorgabe 240 Minuten, danach ist bis Mitternacht Schluss.
- **Kein Blinken in der Ruhezeit des Etiketts:** Vorgabe an. Für einen Wasseralarm schaltest du es aus.
- Hat ein Datenpunkt der Bedingung keinen Wert, blinkt nichts, und der Adapter schreibt eine Warnung ins Log.
- Fällt der Adapter aus, hört die LED nach spätestens rund 10 Minuten auf.

Die Regel sendet keine Bilder und zählt nicht zur Tagesgrenze. Jedes Blinken kostet Batterie: rote Blitze am meisten, blaue und grüne
etwa halb so viel.

### Unterschiede der Etiketten

- **M3-Etiketten mit Firmware ab 44:** Das Muster läuft über die Check-ins weiter und stoppt nach einem Tastendruck von selbst.
- **M3-Etiketten mit älterer Firmware:** Ein Muster läuft nur bis zum nächsten Check-in. Der Dialog nennt die nötige Version.
- **Andere Etiketten:** Die Regel schickt kurze Muster von rund zwei Minuten mit kleinen Lücken. Manche nehmen während
  eines Musters keinen Stopp an und blitzen einmal mehr je Gruppe.

### LED aus Skripten

```js
sendTo('openepaperlink.0', 'led', { mac, color: '#0000ff', count: 3, speed: 300, pause: 2000, repeats: 5 });
sendTo('openepaperlink.0', 'ledStop', { mac });
```

Alle Felder außer `mac` sind wahlfrei. Dasselbe JSON (ohne `mac`) nimmt der Datenpunkt `cmd.led`; `{}` blinkt mit den Vorgaben.

| Feld | Werte | Vorgabe |
|---|---|---|
| `color` | `#rrggbb` oder eine Liste von bis zu drei Farben | `#ff0000` |
| `count` | 1 bis 15 Blitze je Farbe | 2 |
| `speed` | 100 bis 1500 ms zwischen den Blitzen | 300 |
| `pause` | 0 bis 25500 ms nach jeder Runde | 3000 |
| `repeats` | 1 bis 255 Runden | 10 |
| `flash` | 1 bis 10 ms je Blitz; über 3 ms wird es kaum heller, kostet aber Batterie | 2 |

Das Etikett kennt nur 256 Farben und rundet. Dauerlicht und Blinken ohne Ende bietet der Adapter nicht an: Fiele er aus, könnte
niemand es beenden.

## NFC

Hält jemand ein Handy an ein Etikett mit NFC, schreibt der Adapter die Zeit nach `events.nfc`. Einen Link oder die Zugangsdaten eines
Gäste-WLAN auf den NFC-Chip zu schreiben, bietet der Adapter nicht an: Im Test mit einem M3-Etikett (Firmware 45) kam der Link beim Etikett an,
es schrieb ihn aber nicht auf den Chip und meldete trotzdem Erfolg. Ein QR-Code als [Bild](/#/docs/adapterref/iobroker.openepaperlink/06-images.md) im Layout erfüllt denselben
Zweck.

## Zurück auf eine ältere Version

Auf 0.8.0 bleiben Layouts, Zuweisungen und Auslöser erhalten. Tasten, Nachrichten und LED-Regel sind dort ohne Funktion und gelten
nach einem erneuten Update wieder. "Zeit seit" zeigt auf 0.8.0 das Datum. Bedingungen mit "Tage seit" wertet 0.8.0 falsch aus: "mindestens
n Tage" ist dort dauerhaft wahr. Die Vorlage "Quittieren" ist dagegen geschützt, ihr Balken bleibt aus.