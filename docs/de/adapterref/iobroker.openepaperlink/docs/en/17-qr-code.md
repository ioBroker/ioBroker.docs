---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"},"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/13-examples.md"},"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md":{"title":{"en":"Buttons and LED"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/14-buttons-and-led.md"},"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md":{"title":{"en":"Pages"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/15-pages.md"},"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md":{"title":{"en":"Notice, Blockly and tag image"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md"},"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md":{"title":{"en":"QR code"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/17-qr-code.md
title: QR-Code
hash: lG4HaLrPzSSeiqRDEMkDdVyf9uo8R8lJYbn2ZC6HX1s=
---
# QR-Code

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Notice, Blockly und Tag-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/16-notice-blockly-image.md)

Ab Version 0.10.0 kann ein Tag QR-Codes anzeigen: den Zugang zu einem Gäste-WLAN, einen Link oder einen Text. Wer den Code mit einem Smartphone scannt, verbindet sich mit dem WLAN oder öffnet die Seite.

![Vorlagen "Gäste-WLAN" und "Link als QR-Code" in 250x122, 296x128, 400x300 und 128x296](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/qr-templates.png)

Ein Layout mit QR-Code wird immer als Bild an den Tag gesendet, nie als JSON.

## Gäste-WLAN einrichten

Sie benötigen den Namen des WLANs und sein Passwort. Verwenden Sie ein **Gäste-Netzwerk**, niemals Ihr Hauptnetzwerk: Wer den Tag sieht, gelangt in das Netzwerk.

1. **Datenpunkt für das Passwort anlegen:** Erstellen Sie im Admin unter **Objekte** einen Datenpunkt vom Typ **string** in `0_userdata.0`, zum Beispiel `0_userdata.0.guest_password`, und tragen Sie das Passwort als Wert ein. Beim Typ "number" würden führende Nullen verloren gehen.
2. **Vorlage kopieren:** Drücken Sie im Tab **Layouts** auf **Aus Bibliothek**, wählen Sie die Größe des Tags und kopieren Sie "Gäste-WLAN".
3. **Zuweisen:** Öffnen Sie den Tag im Tab **Tags**, wählen Sie "Layout von ioBroker" und die Vorlage. Unter **Parameter**:
   - `ssid`: der Name des WLANs, genau wie im Router (Groß- und Kleinschreibung zählen).
   - `security`: leer lassen für WPA (auch richtig für WPA2). Weitere Werte finden Sie unter [Verschlüsselung](#encryption).
   - `password`: Stellen Sie **Passwort aus** auf "Datenpunkt" und wählen Sie den Datenpunkt aus Schritt 1.
   - `title`: Überschrift, leer = Standard.
4. Unterhalb der Parameter zeigt der Dialog an, ob der Code auf diesem Tag lesbar ist.
5. Wählen Sie als **Auslöser** "Bei Änderung". Der Tag erhält dann einen neuen Code, sobald Sie das Passwort im Datenpunkt ändern.
6. **Zuweisung speichern**, dann **Testanzeige senden**.

![Tag-Dialog mit den Parametern der Vorlage "Gäste-WLAN"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/qr-dialog.png)

### Name und Verschlüsselung vom Adapter unifi

Mit dem Adapter `unifi` kommen Name und Verschlüsselung direkt vom Controller. Stellen Sie **SSID aus** und **Sicherheit aus** auf "Datenpunkt":

| Parameter  | Zustand                                                            |
| ---------- | ------------------------------------------------------------------ |
| `ssid`     | `unifi.0.default.wlans.<wlan>.name`                                |
| `security` | `unifi.0.default.wlans.<wlan>.security`                            |
| `password` | Ihr eigener Datenpunkt, zum Beispiel `0_userdata.0.guest_password` |

`<wlan>` ist der Kurzname Ihres Gäste-Netzwerks in der Objektliste, `default` der Name der Site. `unifi` liefert das Passwort nicht. Ohne `unifi` geben Sie Name und Verschlüsselung als Text ein; mehr ist nicht nötig.

### Scannen

- **iPhone (iOS 11 oder neuer):** Richten Sie die Kamera-App auf den Code und tippen Sie auf den Hinweis zum WLAN.
- **Android (10 oder neuer):** Öffnen Sie den QR-Scanner in den WLAN-Einstellungen. Auf vielen Geräten funktioniert auch die Kamera-App.

## Link

Die Vorlage "Link als QR-Code" hat die Parameter `link` (die Adresse mit `https://`), `title` (Überschrift) und `caption` (eine Zeile darunter, leer = keine). Je kürzer der Link, desto größer die Quadrate und desto leichter das Scannen.

`link` kann auch aus einem Datenpunkt stammen: Stellen Sie **Link aus** auf "Datenpunkt".

Ein Link mit einem Zugangsschlüssel in der Adresse ist **nicht** geschützt: Er steht im Layout oder in den Parametern, und die Vorschau des Adapters zeigt Codes mit Link oder Text in lesbarer Form. Nur WLAN-Codes sind [geschützt](#where-the-password-is).

## QR-Code im eigenen Layout

![QR-Code im Layout-Editor mit den Feldern für einen WLAN-Zugang](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/qr-element.png)

Im [Layout-Editor](/#/docs/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md) fügt **QR-Code** unter "Elemente" einen Code hinzu.

- **Inhalt des Codes:** "Link oder Text" oder "WLAN-Zugang".
- **Link oder Text:** ein fester Text, oder ein Datenpunkt bzw. Parameter mit den Schaltflächen daneben.
- **WLAN-Zugang:** Der Editor legt die Parameter `ssid`, `security` und `password` selbstständig an. Unter **Passwort aus** wählen Sie "Parameter des Tags", "Datenpunkt" oder "Kein Passwort (offenes Netzwerk)". Das Layout akzeptiert kein Passwort im Klartext, da es in jedem Export enthalten wäre. Bei "Kein Passwort" setzt der Editor die Verschlüsselung auf `open`.
- **Verstecktes Netzwerk:** nur für ein WLAN, das seinen Namen nicht sendet. iPhones verbinden sich damit nicht per Code.

Der Code ist immer schwarz auf weiß mit dem vorgeschriebenen Rand von 4 Quadraten. Farbregeln haben darauf keinen Einfluss. Unterhalb der Felder zeigt der Editor an, wie gut lesbar der Code ist.

**An den Tag senden** verwendet nur die Standardwerte der Parameter. Ein WLAN-Code mit Name und Passwort aus Parametern braucht daher eine Zuweisung im [Tag-Dialog](/#/docs/adapterref/iobroker.openepaperlink/docs/en/04-tags.md#assign-a-layout).

## Wann ein Code lesbar ist

Entscheidend ist, wie viele Pixel ein Quadrat des Codes breit ist:

| Pixel pro Quadrat | Ergebnis                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 3 oder mehr       | gut lesbar                                                                                                                   |
| 2                 | wird gezeichnet, ist aber nur aus der Nähe und nicht mit jedem Smartphone lesbar; Warnung im Dialog und in `content.warning` |
| 1                 | wird nicht gezeichnet, der Rest des Layouts schon                                                                            |

Im Editor können Sie einen Code nicht kleiner machen, als sein Inhalt bei 3 Pixeln benötigt. Ragt er über den Rand des Tags hinaus, zählt nur der sichtbare Teil. Stammt der Inhalt aus einem Parameter oder Datenpunkt, rechnet der Editor mit einem Beispiel (WLAN: 111 x 111 Pixel); ist der echte Inhalt länger, meldet der Tag-Dialog dies.

So viel passt bei 3 Pixeln in einen Code über die gesamte kurze Seite des Tags:

| Kurze Seite   | Link oder Text       | WLAN: Name und Passwort zusammen |
| ------------- | -------------------- | -------------------------------- |
| 80            | nicht lesbar         | nicht lesbar                     |
| 104           | 32 Zeichen           | 14 Zeichen                       |
| 122           | 53 Zeichen           | 35 Zeichen                       |
| 128           | 78 Zeichen           | 60 Zeichen                       |
| 136 bis 144   | 106 Zeichen          | 88 Zeichen                       |
| 152 oder mehr | 134 Zeichen und mehr | 116 Zeichen und mehr             |

Buchstaben mit Akzenten und die Zeichen `\ ; , : "` zählen doppelt. In 160x80 gibt es keine der beiden Vorlagen, in 212x104 nur "Link als QR-Code".

## Verschlüsselung

| Wert von `security`                        | Code                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------ |
| leer, `WPA`, `WPA2`, `wpapsk`              | WPA mit Passwort                                                         |
| `WPA2/WPA3` und andere Mischformen         | WPA mit Passwort                                                         |
| `WPA3`, `SAE`                              | WPA mit dem Zusatz "nur WPA3". Ältere Telefone können es nicht verwenden |
| `WEP`                                      | WEP mit Passwort                                                         |
| `open`, `none`, `nopass`                   | offenes Netzwerk ohne Passwort                                           |
| `wpaeap`, `enterprise`, `802.1X`, `radius` | nicht möglich: der Code wird weggelassen                                 |

Groß- und Kleinschreibung spielen keine Rolle.

## Wo das Passwort steht

Das Passwort steht nur im Code, nicht als Text auf dem Tag. Für alles andere gilt:

- **Verdeckt:** Vorschaubilder im Tag-Dialog und auf den Kacheln, das Bild aus `getTagImage` und die Dateien in
  `openepaperlink.0.previews` zeigen an Stelle des Wi-Fi-Codes ein Feld mit "QR". Der Editor zeichnet immer ein Beispielpasswort.
- **Andere Codes sind ebenfalls verdeckt:** Im Bild, das der Adapter vom Access Point liest (auch mit `getTagImage`), wird jeder QR-Code verdeckt, selbst
  ein Link oder ein Code im Bild eines anderen Programms. Der Adapter kann dort nicht sicher erkennen, was ein Code enthält. Der Tag selbst zeigt jeden
  Code ganz normal an. Im Bild bleibt nur der Inhaltstyp "QR-Code" des Access Points lesbar.
- **Nie enthalten:** Log, `content.lastError`, `content.warning`, Fehlerberichte (Sentry) und exportierte Layouts. Nach einem Import geben Sie das
  Passwort am Tag erneut ein.
- **Nur im Code gespeichert:** Wenn Sie den Parameter oder Datenpunkt des Passworts zusätzlich in einen Text desselben Layouts einfügen, bleibt er dort leer.
- **In ioBroker lesbar:** Als Text eingegeben steht das Passwort in `tags.<MAC>.content.params` (bei Seiten in `content.pages`); als Datenpunkt steht es
  nur in Ihrem Datenpunkt. Der Datenpunkt ist vorzuziehen: ein Ort und eigene Rechte. Backups von ioBroker enthalten beides.
- **Im Heimnetz lesbar:** Das Bild mit dem Code liegt auf dem Access Point und kann dort ohne Anmeldung abgerufen werden. Wer in Ihrem
  Heimnetz ist, kann das Gastpasswort lesen.
- **Grenze:** Steht das Log von ioBroker auf Stufe `silly`, schreibt ioBroker selbst jede Änderung eines Datenpunkts mit ihrem Wert in das Log. Ein
  History-Adapter speichert `content.params`, wenn Sie das einschalten.

## Wenn der Code fehlt

Der Grund steht in `content.warning` des Tags und einmal als Warnung im Log, niemals mit dem Inhalt des Codes:

| `content.warning`                    | Bedeutung und was zu tun ist                                                                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `qr: name missing`                   | Der Wi-Fi-Name ist leer. Prüfen Sie den Parameter `ssid` oder den Datenpunkt.                                                             |
| `qr: password missing`               | Das Passwort ist leer. Prüfen Sie den Datenpunkt; setzen Sie bei einem offenen Netzwerk `security` auf `open`.                            |
| `qr: text missing`                   | Der Link oder Text ist leer.                                                                                                              |
| `qr: security not supported`         | Die [Verschlüsselung](#encryption) funktioniert nicht mit einem QR-Code.                                                                  |
| `qr: hard to read`                   | 2 Pixel pro Quadrat: Der Code ist vorhanden, lässt sich aber schwer scannen. Verwenden Sie einen kürzeren Inhalt oder einen größeren Tag. |
| `qr: too small`                      | Der Inhalt ist zu lang für das Element. Der Code wird weggelassen.                                                                        |
| `qr: password used outside the code` | Das Passwort wird auch an anderer Stelle im Layout verwendet. Dort bleibt es leer.                                                        |

Liest das Telefon den Code, verbindet sich aber nicht, sind Name, Passwort oder Verschlüsselung falsch. Netzwerke mit nur WPA3 und versteckte Netzwerke funktionieren nicht mit jedem Telefon.

## Zurück zu einer älteren Version

Versionen bis 0.9.0 lesen Layouts mit einem QR-Code weiterhin, zeigen an dessen Stelle aber einen leeren Bereich. **Bevor** Sie zurückwechseln, geben Sie jedem Tag mit
einem Wi-Fi-Code ein anderes Layout und warten, bis es angezeigt wird. Andernfalls speichert die ältere Version beim Start das Bild mit dem lesbaren Code unter ihren Vorschaubildern.