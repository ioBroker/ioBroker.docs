---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# QR-Code

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Hinweis, Blockly und Etikettbild](/#/docs/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md)

Ab Version 0.10.0 zeigt ein Etikett QR-Codes: den Zugang zu einem Gäste-WLAN, einen Link oder einen Text. Wer den Code mit dem
Handy scannt, verbindet sich mit dem WLAN oder öffnet die Seite.

![Vorlagen "Gäste-WLAN" und "Link als QR-Code" in 250x122, 296x128, 400x300 und 128x296](../../docs/images/de/qr-templates.png)

Ein Layout mit QR-Code geht immer als Bild an das Etikett, nie als JSON.

## Gäste-WLAN einrichten

Du brauchst den Namen des WLANs und das Passwort. Nimm ein **Gäste-Netz**, nie dein Hauptnetz: Wer das Etikett sieht, kommt in das
Netz.

1. **Datenpunkt für das Passwort anlegen:** Im Admin unter **Objekte** in `0_userdata.0` einen Datenpunkt vom Typ **Zeichenkette**
   anlegen, zum Beispiel `0_userdata.0.gast_passwort`, und das Passwort als Wert eintragen. Beim Typ "Zahl" gingen führende Nullen
   verloren.
2. **Vorlage kopieren:** Im Reiter **Layouts** auf **Aus Bibliothek**, die Größe des Etiketts wählen und "Gäste-WLAN" kopieren.
3. **Zuweisen:** Im Reiter **Etiketten** das Etikett öffnen, "Layout aus ioBroker" und die Vorlage wählen. Unter **Parameter**:
   - `ssid`: der Name des WLANs, genau wie am Router (Groß- und Kleinschreibung zählt).
   - `security`: leer lassen für WPA (gilt auch für WPA2). Andere Werte stehen unter [Verschlüsselung](#werte-von-security).
   - `password`: **password aus** auf "Datenpunkt" stellen und den Datenpunkt aus Schritt 1 wählen.
   - `title`: Überschrift, leer = Vorgabe.
4. Unter den Parametern steht, ob der Code auf diesem Etikett lesbar ist.
5. Als **Auslöser** "Bei Änderung" wählen. Dann bekommt das Etikett einen neuen Code, sobald du das Passwort im Datenpunkt änderst.
6. **Zuweisung speichern**, dann **Probe senden**.

![Etikett-Dialog mit den Parametern der Vorlage "Gäste-WLAN"](../../docs/images/de/qr-dialog.png)

### Name und Verschlüsselung aus dem Adapter unifi

Mit dem Adapter `unifi` kommen Name und Verschlüsselung direkt vom Controller. Stelle dafür **ssid aus** und **security aus** auf
"Datenpunkt":

| Parameter | Datenpunkt |
|---|---|
| `ssid` | `unifi.0.default.wlans.<wlan>.name` |
| `security` | `unifi.0.default.wlans.<wlan>.security` |
| `password` | dein eigener Datenpunkt, zum Beispiel `0_userdata.0.gast_passwort` |

`<wlan>` ist das Kürzel deines Gäste-Netzes in der Objektliste, `default` der Name der Site. Das Passwort liefert `unifi` nicht. Ohne
`unifi` trägst du Name und Verschlüsselung als Text ein; mehr ist nicht nötig.

### Scannen

- **iPhone (ab iOS 11):** Kamera-App auf den Code halten und auf den Hinweis zum WLAN tippen.
- **Android (ab 10):** In den WLAN-Einstellungen den QR-Scanner öffnen. Bei vielen Geräten geht auch die Kamera-App.

## Link

Die Vorlage "Link als QR-Code" hat die Parameter `link` (die Adresse mit `https://`), `title` (Überschrift) und `caption` (eine Zeile
darunter, leer = keine). Je kürzer der Link, desto größer die Kästchen und desto leichter der Scan.

`link` kann auch aus einem Datenpunkt kommen: **link aus** auf "Datenpunkt" stellen.

Ein Link mit Zugangsschlüssel in der Adresse ist **nicht** geschützt: Er steht im Layout oder in den Parametern, und die Vorschau des
Adapters zeigt Codes mit Link oder Text lesbar. [Geschützt](#wo-das-passwort-steht) sind nur WLAN-Codes.

## QR-Code im eigenen Layout

![QR-Code im Layout-Editor mit den Feldern für einen WLAN-Zugang](../../docs/images/de/qr-element.png)

Im [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md) fügt **QR-Code** unter "Elemente" einen Code ein.

- **Inhalt des Codes:** "Link oder Text" oder "WLAN-Zugang".
- **Link oder Text:** fester Text, oder mit den Knöpfen daneben ein Datenpunkt oder ein Parameter.
- **WLAN-Zugang:** Der Editor legt die Parameter `ssid`, `security` und `password` selbst an. Unter **Passwort aus** wählst du
  "Parameter des Etiketts", "Datenpunkt" oder "Kein Passwort (offenes Netz)". Ein Passwort im Klartext nimmt das Layout nicht an, sonst
  stünde es in jedem Export. Bei "Kein Passwort" stellt der Editor die Verschlüsselung auf `open`.
- **Verstecktes Netz:** nur für WLANs, die ihren Namen nicht senden. iPhones verbinden sich damit nicht per Code.

Der Code ist immer schwarz auf weiß, mit dem vorgeschriebenen Rand von 4 Kästchen. Farbregeln wirken nicht auf ihn. Unter den Feldern
steht, wie gut er lesbar ist.

**Ans Etikett senden** nimmt nur die Vorgaben der Parameter. Ein WLAN-Code mit Name und Passwort aus Parametern braucht deshalb eine
Zuweisung im [Etikett-Dialog](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#layout-zuweisen).

## Wann ein Code lesbar ist

Entscheidend ist, wie viele Pixel ein Kästchen des Codes breit ist:

| Pixel je Kästchen | Ergebnis |
|---|---|
| 3 oder mehr | gut lesbar |
| 2 | wird gezeichnet, aber nur aus der Nähe und nicht mit jedem Handy lesbar; Warnung im Dialog und in `content.warning` |
| 1 | wird nicht gezeichnet, der Rest des Layouts schon |

Im Editor lässt sich ein Code nicht kleiner ziehen, als sein Inhalt bei 3 Pixeln braucht. Ragt er über den Rand des Etiketts, zählt nur der
sichtbare Teil. Kommt der Inhalt aus einem Parameter oder
Datenpunkt, rechnet der Editor mit einem Beispiel (WLAN: 111 x 111 Pixel); ist der echte Inhalt länger, siehst du es im
Etikett-Dialog.

So viel passt bei 3 Pixeln in einen Code über die ganze kurze Seite des Etiketts:

| Kurze Seite | Link oder Text | WLAN: Name und Passwort zusammen |
|---|---|---|
| 80 | nicht lesbar | nicht lesbar |
| 104 | 32 Zeichen | 14 Zeichen |
| 122 | 53 Zeichen | 35 Zeichen |
| 128 | 78 Zeichen | 60 Zeichen |
| 136 bis 144 | 106 Zeichen | 88 Zeichen |
| ab 152 | 134 Zeichen und mehr | 116 Zeichen und mehr |

Umlaute und die Zeichen `\ ; , : "` zählen doppelt. In 160x80 gibt es keine der beiden Vorlagen, in 212x104 nur "Link als QR-Code".

## Werte von `security`

| Wert von `security` | Code |
|---|---|
| leer, `WPA`, `WPA2`, `wpapsk` | WPA mit Passwort |
| `WPA2/WPA3` und andere Mischformen | WPA mit Passwort |
| `WPA3`, `SAE` | WPA mit dem Zusatz "nur WPA3". Ältere Handys können damit nichts anfangen |
| `WEP` | WEP mit Passwort |
| `open`, `none`, `nopass` | offenes Netz ohne Passwort |
| `wpaeap`, `enterprise`, `802.1X`, `radius` | nicht möglich: Der Code entfällt |

Groß- und Kleinschreibung zählt nicht.

## Wo das Passwort steht

Das Passwort steht nur im Code, nicht als Text auf dem Etikett. Für alles andere gilt:

- **Verdeckt:** Vorschaubilder im Etikett-Dialog und auf den Kacheln, das Bild aus `getTagImage` und die Dateien unter
  `openepaperlink.0.previews` zeigen statt des WLAN-Codes ein Feld mit "QR". Der Editor zeichnet immer ein Beispielpasswort.
- **Auch andere Codes verdeckt:** Im Bild, das der Adapter vom Access Point liest (auch bei `getTagImage`), ist jeder QR-Code verdeckt, auch
  ein Link oder ein Code im Bild eines anderen Programms. Der Adapter kann dort nicht sicher erkennen, was ein Code enthält. Das Etikett
  selbst zeigt jeden Code normal. Lesbar bleibt im Bild nur die Inhaltsart "QR-Code" des Access Points.
- **Nie enthalten:** Log, `content.lastError`, `content.warning`, Fehlerberichte (Sentry) und exportierte Layouts. Nach einem Import trägst
  du das Passwort am Etikett neu ein.
- **Nur im Code wirksam:** Setzt du den Parameter oder Datenpunkt des Passworts im selben Layout auch in einen Text ein, bleibt er dort leer.
- **Lesbar in ioBroker:** Als Text eingetragen steht das Passwort in `tags.<MAC>.content.params` (bei Seiten in `content.pages`), als
  Datenpunkt nur in deinem Datenpunkt. Der Datenpunkt ist besser: eine Stelle, eigene Rechte. Sicherungen von ioBroker enthalten beides.
- **Lesbar im Heimnetz:** Das Bild mit dem Code liegt auf dem Access Point und ist dort ohne Anmeldung abrufbar. Wer in deinem Heimnetz ist, kann
  das Gäste-Passwort also lesen.
- **Grenze:** Steht der Log von ioBroker auf Stufe `silly`, schreibt ioBroker selbst jede Änderung eines Datenpunkts mit Wert ins Log. Ein
  Verlaufs-Adapter speichert `content.params`, wenn du das einschaltest.

## Wenn der Code fehlt

Der Grund steht in `content.warning` des Etiketts und einmal als Warnung im Log, nie mit dem Inhalt des Codes:

| `content.warning` | Bedeutung und Abhilfe |
|---|---|
| `qr: name missing` | Der WLAN-Name ist leer. Parameter `ssid` oder den Datenpunkt prüfen. |
| `qr: password missing` | Das Passwort ist leer. Datenpunkt prüfen, bei einem offenen Netz `security` auf `open` stellen. |
| `qr: text missing` | Link oder Text ist leer. |
| `qr: security not supported` | Die [Verschlüsselung](#werte-von-security) geht nicht mit einem QR-Code. |
| `qr: hard to read` | 2 Pixel je Kästchen: Der Code ist da, aber schwer zu scannen. Kürzerer Inhalt oder größeres Etikett. |
| `qr: too small` | Der Inhalt ist zu lang für das Element. Der Code entfällt. |
| `qr: password used outside the code` | Das Passwort steht im Layout auch an anderer Stelle. Dort bleibt es leer. |

Verbindet sich das Handy nicht, obwohl es den Code liest, stimmen Name, Passwort oder Verschlüsselung nicht. Netze nur mit WPA3 und
versteckte Netze gehen nicht mit jedem Handy.

## Zurück auf eine ältere Version

Versionen bis 0.9.0 lesen Layouts mit QR-Code weiter, zeigen an seiner Stelle aber eine leere Fläche. **Vor** dem Wechsel zurück gibst du
jedem Etikett mit WLAN-Code ein anderes Layout und wartest, bis es angezeigt wird. Sonst legt die ältere Version beim Start das Bild
mit dem lesbaren Code bei ihren Vorschaubildern ab.