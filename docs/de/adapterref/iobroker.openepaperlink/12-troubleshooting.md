---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"},"de/adapterref/iobroker.openepaperlink/13-examples.md":{"title":{"de":"Beispiele"},"content":"de/adapterref/iobroker.openepaperlink/13-examples.md"},"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md":{"title":{"de":"Tasten und LED"},"content":"de/adapterref/iobroker.openepaperlink/14-buttons-and-led.md"},"de/adapterref/iobroker.openepaperlink/15-pages.md":{"title":{"de":"Seiten"},"content":"de/adapterref/iobroker.openepaperlink/15-pages.md"},"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md":{"title":{"de":"Hinweis, Blockly und Etikettbild"},"content":"de/adapterref/iobroker.openepaperlink/16-notice-blockly-image.md"},"de/adapterref/iobroker.openepaperlink/17-qr-code.md":{"title":{"de":"QR-Code"},"content":"de/adapterref/iobroker.openepaperlink/17-qr-code.md"}}}
---
# Fehlerbehebung

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md) | Weiter:
[Beispiele](/#/docs/adapterref/iobroker.openepaperlink/13-examples.md)

Die Meldungen des Adapters im Log sind englisch. Sie stehen hier wörtlich, mit Platzhaltern in spitzen Klammern
(`<mac>` ist die MAC des Etiketts, `<key>` der Schlüssel des Access Points). Viele Warnungen kommen nur einmal je Lauf,
Stunde oder Tag; Wiederholungen stehen auf Stufe `debug`.

Wo du nachsiehst:

- **Log** der Instanz (Admin, **Protokolle**).
- Datenpunkte des Etiketts: `content.lastError`, `content.warning`, `content.state`, `preview.apError`.
- Datenpunkte des AP: `aps.<schlüssel>.info.*` und `health.*`; für das KI-Bild `ai.lastError`.
- Erreichbarkeit: `aps.<schlüssel>.info.online` und `tags.<MAC>.status.available`, das Gegenteil in `info.unreachable`
  und `status.unreachable` (seit 0.6.0, siehe [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md#hinweise-zu-einzelnen-datenpunkten)).
- Benachrichtigungen (Glocke im Admin).

## Verbindung und Access Points

| Meldung | Bedeutung und Abhilfe |
|---|---|
| `No access point configured` | Im Reiter **Access Points** ist kein AP eingetragen. Eintragen und speichern. |
| `AP <key> (<address>) not reachable: <reason>; retrying` | Kommt beim Start der Instanz, wenn der AP nach 30 s oder zwei Versuchen nicht antwortet. Adresse, Strom und Netz prüfen; die Weboberfläche des AP im Browser öffnen. Der Adapter versucht es weiter. |
| `AP <key> (<address>) not reachable for 5 min: <reason>; retrying` | Die Verbindung zu einem laufenden AP ist seit 5 min weg. Ist er wieder da, steht `AP <key> reachable again after <n> min` im Log (Stufe info). |
| `UDP search failed: <message>` | Die Suche im Netz ging nicht (zum Beispiel ioBroker in einem Container ohne Broadcast). Den AP von Hand eintragen. |
| `AP key "<given>" is used as "<key>"` | Der Schlüssel enthielt andere Zeichen als a-z, 0-9 und `_`; der Adapter nutzt die bereinigte Form. Im Reiter **Access Points** anpassen. |
| `AP <key>: stopsleep=<n>, maxsleep=<n> keeps tags awake and drains their batteries; recommended: stopsleep 0, maxsleep 10` | Eine Einstellung am AP hält die Etiketten wach. Im Reiter **AP-Einstellungen** die kürzere Wartezeit während der Einrichtung ausschalten und die längste Schlafzeit auf 10 min stellen. |
| `AP <key>: read back differs for <settings>` | Der AP hat eine Einstellung anders gespeichert als geschrieben. Im Reiter **AP-Einstellungen** **Neu lesen**. |
| `AP <key>: reboot blocked by the write guard` | Die [Sendesperre](/#/docs/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md#sendesperre) ist an. |
| `Send guard active, allowed tags: <list>` | Hinweis beim Start: Die Sendesperre ist an, nur diese Etiketten werden beschrieben. |

## Etiketten und Senden

| Meldung (Log oder `content.lastError`) | Bedeutung und Abhilfe |
|---|---|
| `daily limit of <n> sends reached, triggers send again tomorrow (commands still send)` | Die Tagesgrenze ist erreicht. Automatische Sendungen stoppen bis Mitternacht. Auslöser prüfen (zu viele Änderungen?), eine Sammelpause oder einen Mindestabstand setzen, oder die Grenze im Reiter **Schutzgrenzen** erhöhen. Bei der Form `daily limit of <n> sends of this tag reached, ...` gilt die eigene Grenze aus dem Etikett-Dialog (**Höchstens pro Tag**). |
| `Tag <mac>: daily limit of <n> sends reached, sending anyway (command)` | Ein Befehl (Probe, `cmd.send`, Skript) sendet über der Tagesgrenze trotzdem. Einmal am Tag als Warnung. |
| `Tag <mac>: command not sent, content unchanged and daily limit of <n> sends reached` | Über der Tagesgrenze sendet ein Befehl unveränderten Inhalt nicht. |
| `not shown in time (tag offline or transfer failed)` | Das Etikett hat den Inhalt nicht rechtzeitig geholt. Ist es offline (Batterie, Reichweite)? Hängt die Übertragung am zeichnenden AP? Siehe [Zeichnender AP](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#zeichnender-ap). Seit Version 0.7.1 kommt die Meldung nicht mehr, wenn der AP den Inhalt als gleiches Bild verworfen hat und das Etikett ihn also schon zeigt (vorher nach `cmd.send` mit unverändertem Inhalt, bei Bildinhalt und bei geändertem Inhalt, der gleich gezeichnet wird). Dafür braucht der Adapter das Log des AP (Verbindung per WebSocket). |
| `Tag <mac>: content unchanged, sending "refresh" to AP <ap> so that the tag draws it again` | Info nach `cmd.send` (oder einer Sendung mit `force`) ohne Änderung des Inhalts, seit Version 0.8.0 auch bei Bildinhalt mit `/current/<MAC>.raw` am AP: Der AP zeichnet den Inhalt neu, das Etikett holt ihn beim nächsten Check-in. Hat der AP den Inhalt schon vor diesem `refresh` gezeichnet und als gleiches Bild verworfen, folgt nach 5 Sekunden `drew the content before the "refresh" took effect, sending "refresh" again`. |
| `transfer timeout reported by the AP` | Der AP meldet, dass die Übertragung abbrach. Meist Funk: Etikett näher an den AP oder den AP wechseln. Die nächste Sendung versucht es neu. |
| `AP <ap> does not render between <from>:00 and <to>:00 (sleeptime)` | Die Ruhezeit "Keine Updates zwischen" des AP läuft. Steht auch bei automatischen Sendungen in `content.lastError`; diese holt der Adapter nach dem Ende der Ruhezeit nach. Befehle (Probe, `cmd.send`, Skript) scheitern mit dieser Meldung. |
| `write to tag <mac> blocked by write guard` | Die Sendesperre ist an, und das Etikett steht nicht in `settings.sendAllowlist`. |
| `no AP available for this tag` | Kein eingetragener AP kennt das Etikett. Anlernen am AP prüfen oder den AP eintragen. |
| `pending stuck at drawing AP <ap>, re-triggered 3 times today` | Die Übertragung hängt am zeichnenden AP, und das Neu-Auslösen half dreimal nicht. Im Etikett-Dialog den verbindenden AP als zeichnenden wählen. |
| `image deleted at the AP again (<reason>), re-sent <n> times today` | Der Adapter hat das Bild heute schon dreimal neu gesendet, weil der AP die Bilddatei nicht mehr hatte (`Not found`) oder das Etikett neu gestartet ist; der Grund steht in der Klammer. Etikett und AP beobachten (Neustarts, Batterie) und den freien Speicher des AP prüfen. |
| `Tag <mac>: content mode changed to <mode> on the AP, switching content source to "ap" (no further sends)` | Jemand hat am AP eine andere Inhaltsart gewählt. Der Adapter sendet nicht mehr dazwischen. Zum Zurückholen im Etikett-Dialog wieder "Layout aus ioBroker" wählen. |
| `Tag <mac>: AP <apKey> kept the old image (same image), ...` | Info: Der AP hat den gezeichneten Inhalt als gleiches Bild verworfen, das Etikett zeigt ihn schon. Nach einem Befehl (`cmd.send`) folgt `sending "refresh" so that the tag draws it again`, und das Etikett zeichnet neu; bei Bildinhalt nur, wenn der AP `/current/<MAC>.raw` hat (sonst `no /current/<MAC>.raw on the AP to draw it again`). Nach automatischen Sendungen und ohne diese Datei steht `the tag shows this content`, `content.state` wird `shown`. Endet die Zeile mit `but its hash differs from AP <ap>`, hat der zeichnende AP die letzte Übertragung wohl nicht mitbekommen; dann gilt der Inhalt nicht als angezeigt. Für ein Neuzeichnen trotzdem den Befehl **Neu zeichnen** (`cmd.refresh`) nehmen. Bei AP-Firmware ab 3.01 zählt die Zeile nur, wenn die nächste Etikett-Meldung dieses AP (gleich nach der Zeile) dieses Etikett nennt; sonst verwirft der Adapter sie (Debug-Log `not confirmed by a tag message`). |
| `Tag <mac>: AP <apKey> reports low memory while rendering (<text>)` | Dem AP fehlt Speicher beim Zeichnen. Layout vereinfachen oder die JSON-Grenzen im Reiter **Schutzgrenzen** senken, damit es als Bild geht. |
| `Tag <mac>: minimum interval <n> min is shorter than maxsleep <n> min of the drawing AP; the tag fetches at most once per check-in, shorter intervals do not help` | Hinweis: Ein kürzerer Mindestabstand als die Schlafzeit bringt nichts. |
| `Tag <mac>: rotate not written: only 0 and 2 (0° and 180°) work on a display that is not square; ...` | 90° und 270° zerstören das Bild auf Etiketten, die nicht quadratisch sind. Der Datenpunkt springt zurück. Für ein gedreht montiertes Etikett ein Layout mit getauschter Breite und Höhe zuweisen, siehe [Etikett gedreht montieren](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#etikett-gedreht-montieren). |
| Bild steht nach gedrehter Montage auf dem Kopf | Im Etikett-Dialog die andere **Montagerichtung** wählen. Der Adapter sendet das Bild dann einmal neu. |
| Uhrzeit am Rand eines gedreht montierten Etiketts steht quer | Der AP zeichnet seinen Zeitstempel selbst, immer in der Lage des Etikett-Typs. Am AP den Zeitstempel ausschalten. |
| Nach einem Rückweg auf 0.8.0 ist ein gedrehtes Layout abgeschnitten | Versionen bis 0.8.0 kennen gedrehte Layouts nicht. Ein Layout in der normalen Größe zuweisen oder wieder aktualisieren. Übersetzte Texte bleiben lesbar. |
| `Tag <mac>: cron "<expr>" never matches` | Der Cron-Ausdruck des Auslösers passt nie. Im Etikett-Dialog korrigieren. |
| `Tag <mac>: content.trigger not accepted: <parse error>` | In `content.trigger` steht kein gültiger Auslöser. Im Etikett-Dialog neu speichern. |
| `Tag <mac>: drawingApWanted not accepted: <error>` | Als gewünschter zeichnender AP ist nur der AP erlaubt, mit dem das Etikett verbunden ist. |

Im Etikett-Dialog erscheinen dazu Hinweise wie "Nicht angezeigt: Der Inhalt liegt am zeichnenden AP ..., das Etikett ist
aber mit ... verbunden. Den zeichnenden AP in den Einstellungen des Etiketts wechseln." oder "Nicht gesendet: Das Etikett zeigt diesen
Inhalt schon. Der Datenpunkt cmd.send sendet ihn erneut."

## Tasten und LED

| Meldung oder Beobachtung | Bedeutung und Abhilfe |
|---|---|
| Ein Druck kommt nicht an | Ist der AP per WebSocket verbunden (Reiter **Verbindung**)? Bei der Abfrage im Takt gehen die meisten Drücke verloren. Zwei Drücke innerhalb einer Sekunde zählen als einer. |
| Ein Druck zählt doppelt | Das Etikett hat die Antwort des AP nicht empfangen und sich noch einmal gemeldet. Statt "Umschalten" einen festen Wert schreiben, siehe [Tasten und LED](/#/docs/adapterref/iobroker.openepaperlink/14-buttons-and-led.md#tasten). |
| `Tag <mac>: button <n>: <id> does not exist` (auch in `events.lastError`) | Der Datenpunkt der Taste fehlt, ist schreibgeschützt oder passt nicht zum Wert. Im Etikett-Dialog unter **Tasten** korrigieren. Die anderen Aktionen laufen. |
| `Tag <mac>: button <n>: message not sent: <grund>` | Der Melder-Adapter hat die Nachricht abgelehnt. Läuft die Instanz, stimmt der Empfänger? Mit **Testnachricht senden** prüfen. |
| `<instanz> did not confirm the message` | Info: Die Nachricht ist übergeben, der Melder-Adapter hat innerhalb von 10 s nicht geantwortet. |
| `Tag <mac>: button <n> was pressed more than 5 min ago, state and message left out` | Der Druck fiel in eine Verbindungslücke. Der Adapter schreibt nur die Zeiten und quittiert. |
| `Tag <mac>: <n> images after a button press above the daily limit sent today, the next one comes tomorrow` | Info: Die Obergrenze für Bilder nach einem Druck ist erreicht. Aktionen laufen weiter, das Bild kommt am nächsten Tag. |
| `Tag <mac>: LED rule waits, no value in <ids>` | Ein Datenpunkt der LED-Bedingung fehlt oder hat keinen Wert. Solange blinkt nichts. |
| `Tag <mac>: LED rule stopped for today after <n> minutes of flashing` | Info: **Höchstens je Tag (min)** ist erreicht. |
| `this tag has no LED` | Der Etikettentyp nennt keine LED. |
| Die LED blinkt erst nach einer Weile | Das Etikett holt den Befehl beim nächsten Check-in ab, und ein offenes Bild geht vor. |

## Layouts und Datenpunkte

| Meldung | Bedeutung und Abhilfe |
|---|---|
| `Tag <label>: assigned layout <id> does not exist` (`content.warning` `layoutMissing: <id>`) | Das zugewiesene Layout wurde gelöscht oder umbenannt. Im Etikett-Dialog ein anderes wählen. |
| `Tag <label>: state <id> does not exist` / `... has no value yet` (`content.warning` `missing: ...; noValue: ...`) | Ein Datenpunkt des Layouts fehlt oder hat noch keinen Wert. ID im Layout oder in den Parametern prüfen. Das Element zeigt seinen Ersatztext. |
| `Tag <label>: QR code: <reason>` (`content.warning` `qr: <reason>`) | Ein QR-Code fehlt oder ist schwer lesbar. Gründe und Abhilfe: [Wenn der Code fehlt](/#/docs/adapterref/iobroker.openepaperlink/17-qr-code.md#wenn-der-code-fehlt). |
| `not sent: the place of the Wi-Fi code could not be stored` (`content.lastError`) | Der Adapter merkt sich vor jeder Sendung, wo ein WLAN-Code im Bild liegt, damit er ihn in Vorschaubildern verdecken kann. Das Datenverzeichnis der Instanz ist nicht beschreibbar: Speicherplatz und Rechte prüfen, dann neu senden. |
| `Tag <mac>: trigger not active, layout not usable: <message>` | Das Layout lässt sich nicht verwenden. Fehlt ein Pflicht-Parameter, ihn im Etikett-Dialog ergänzen. Lautet `<message>` `Not exists` (eine Sendung schreibt dann `layout not usable: Not exists` in `content.lastError`), gibt es das zugewiesene Layout nicht mehr (gelöscht oder umbenannt): im Etikett-Dialog ein vorhandenes Layout wählen. |
| `layout <id> is assigned to <tags>` | Ein Layout, das Etiketten benutzen, lässt sich nur nach Rückfrage löschen. |
| "Die Änderungen wurden nicht gespeichert: das gespeicherte Layout hat Version ..." | Jemand hat das Layout in einem anderen Fenster gespeichert. Den Entwurf sichern, dann die gespeicherte Fassung laden. |
| `Layout <id>: unchanged template texts now in <sprache>: "..." to "..."` | Info: Der Adapter hat unveränderte Texte einer kopierten Vorlage auf die Systemsprache umgestellt. Abschalten und zurückstellen mit dem Haken **Vorlagentexte auf Englisch lassen**, siehe [Sprache der Vorlagentexte](/#/docs/adapterref/iobroker.openepaperlink/05-layout-editor.md#sprache-der-vorlagentexte). |
| `Layout <id>: no text in <sprache> fits for "...", it stays` | Info: Der übersetzte Text passt nicht in die Breite des Elements, der alte bleibt. Text im Editor selbst eintragen. |
| `Layout <id> skipped, its texts stay as they are: <message>` | Die Layoutdatei ist nicht lesbar oder ungültig. Der Adapter ändert daran nichts. |
| "Vorschau ohne gültigen Wert für: ... Testwerte oder Vorgaben eintragen." | Ein Parameter hat weder Testwert noch Vorgabe. Unter **Testwerte** einen Wert eintragen. |
| `Tag <scope>: history data of element <id> not readable: <message>` | Die Kurve bekommt keine Daten. Wird der Datenpunkt aufgezeichnet? Stimmt die Verlaufs-Instanz im Element? |

## Bilder

| Meldung | Bedeutung und Abhilfe |
|---|---|
| `Image <key> not allowed (only own files, 0_userdata.0 and vis projects)` | Das Bild liegt in einer nicht erlaubten Ablage, oder der Pfad hat eine andere Endung als `.png`, `.jpg` oder `.jpeg` oder andere Zeichen als Buchstaben ohne Umlaute, Ziffern, `_`, `.`, `/`, `-` und Leerzeichen. Datei umbenennen oder über **Bild hochladen** neu ablegen; siehe [Bilder](/#/docs/adapterref/iobroker.openepaperlink/06-images.md). Die Warnung kommt bei jedem Rendern. |
| Bild-Element bleibt leer, nichts im Log | Die Datei fehlt, ist größer als 2 MB oder 2048 Pixel je Seite oder kein PNG/JPEG. Loglevel der Instanz auf `debug` stellen und nach `Image <key> not readable` suchen; Adapter und Pfad prüfen. |

Beim Hochladen (Knopf **Bild hochladen** oder `uploadImage`):

| Meldung | Bedeutung und Abhilfe |
|---|---|
| "Das Bild ist größer als 2 MB" (`picture is larger than <n> MB`) | Die Datei ist größer als 2 MB. Verkleinern. |
| "Nur PNG- und JPEG-Bilder werden unterstützt" (`only PNG and JPEG pictures are supported`) | Andere Formate gehen nicht. Als PNG speichern. |
| `image is <w> x <h> pixels, at most 2048 per side` | Das Bild ist zu groß. Auf höchstens 2048 Pixel je Seite verkleinern. |

## Schriften

| Meldung | Bedeutung und Abhilfe |
|---|---|
| "Schrift ... fehlt auf mindestens einem AP" / "Upload nötig" | Das Layout geht als Bild, bis die Schrift auf allen APs liegt. Hochladen im Reiter **AP-Einstellungen** unter **Schriften und Platz**. |
| "Pixelschrift: als Bild, Firmware von AP ... unbekannt oder älter als 3.01" | Pixelschriften gehen erst ab Firmware 3.01 als JSON. Firmware des AP aktualisieren oder das Bild hinnehmen. |
| "Zum Abgleichen müssen alle APs online und ihre Schriftlisten gelesen sein" | Der genannte AP ist offline oder hat seine Schriften noch nicht gemeldet. AP einschalten, kurz warten, Einstellungen neu öffnen. |
| "Am AP liegt eine andere Datei mit diesem Namen, sie wird nicht überschrieben" | Der Adapter ersetzt nur seine eigenen früheren Fassungen. Die Datei in der Weboberfläche des AP löschen, danach die Schrift hochladen. |
| "Nicht genug freier Platz" | Auf dem AP ist kein Platz für die Schrift. Alte Dateien in der Weboberfläche des AP löschen. |
| `Font upload of <apPath> to AP <ap> failed: <message>` | Das Hochladen brach ab. AP erreichbar? Erneut versuchen. |

## KI-Bild

`ai.lastError` hat die Form `<art>: <meldung>`:

| Art | Bedeutung und Abhilfe |
|---|---|
| `key` | Der Anbieter lehnt den Schlüssel ab (Text des Anbieters). Schlüssel im Reiter **KI-Bild** prüfen und speichern; die Instanz startet dann neu, und die Sperre endet. Ohne Schlüssel fragt der Adapter gar nicht an; das zeigt nur der Editor ("Kein Schlüssel für den Anbieter ..."). |
| `quota` | Guthaben oder Kontingent aufgebraucht. Im Konto beim Anbieter prüfen (bei Gemini: Abrechnung eingerichtet?). Gesperrt bis Mitternacht. |
| `model` | Das Modell gibt es nicht (`model name "<name>" is not valid` oder Antwort des Anbieters). Modell im Reiter **KI-Bild** prüfen. Dieses Modell ist bis zum Neustart gesperrt. |
| `rate` | Zu viele Anfragen. Pause so lange, wie der Anbieter verlangt, sonst 15 Minuten. |
| `rejected` | Der Anbieter hat den Prompt abgelehnt (`Gemini refused the prompt: ...` oder Text des Anbieters). Regeltext ändern. Dieser Prompt ist bis Mitternacht gesperrt; ein erneuter Versuch antwortet `this prompt was refused by the provider today`. |
| `request` | Der Anbieter hat die Anfrage aus anderem Grund abgelehnt (Text des Anbieters). Dieser Prompt wird bis zum Neustart nicht mehr angefragt; Regeltext prüfen. |
| `unreachable` | Anbieter nicht erreichbar (`<provider> not reachable: <why>`). Internetverbindung prüfen. 15 Minuten Pause. |
| `response` | Unerwartete Antwort, zum Beispiel ohne Bild. Meist vorübergehend; 15 Minuten Pause. |

Weitere Meldungen: `daily limit of <n> AI picture requests reached` (Tagesgrenze der Anfragen, bis Mitternacht) und
"Kein Prompt: Der Quell-Datenpunkt hat keinen Wert oder keine Regel passt." im Editor (Quelle prüfen, eine Regel ohne
Wörter als letzte Regel anlegen).

## Überwachung

| Meldung | Bedeutung |
|---|---|
| `AP "<key>": no tag checked in since <time> (<n> watched)` | Kein beobachtetes Etikett meldet sich an diesem AP. Funkmodul, Kanal und Strom des AP prüfen. |
| `Tag <mac or "alias" (mac)>: no check-in since <time>[, expected <time>]` | Ein einzelnes Etikett meldet sich nicht. Batterie, Reichweite, Anlernen prüfen. |
| `AP <key>: radio not online for <n> min` | Das Funkmodul des AP ist nicht online. AP neu starten; hilft das nicht, Funkmodul und Firmware prüfen. |
| `AP <key>: crashed and restarted at <time>: <text>` | Der AP ist abgestürzt und neu gestartet. Häufen sich Abstürze, Firmware und Stromversorgung prüfen und beim Projekt OpenEPaperLink melden. |

Siehe [Überwachung](/#/docs/adapterref/iobroker.openepaperlink/09-monitoring.md).

## Tagesgrenze schon mittags erreicht

Im Etikett-Dialog steht bei **Höchstens pro Tag**, wie viele Sendungen heute automatisch waren und wie viele von Hand.

- **Viele automatische Sendungen:** Unter den Feldern des Auslösers steht, wie oft das Etikett höchstens sendet.
  - Der Mindestabstand ist kürzer als gedacht: Ist er leer und im Reiter **Schutzgrenzen** 0, gilt die Schlafzeit des
    AP, und steht die am AP auf 0, ist es 1 Minute.
  - Eine Kurve unter "Bei Änderung" zeichnet zusätzlich im Takt ihrer Zeitabschnitte neu, bei 24 Stunden auf 250 Pixeln
    etwa alle 6 Minuten. Bis Version 0.7.0 galt das auch unter "Im Takt", zusätzlich zum Takt.
  - Mit **Uhrzeit allein löst aus** und einer Uhrzeit im Layout geht jede Sendung hinaus, auch wenn sich sonst nichts
    geändert hat.
  - Abhilfe: am Etikett einen **Mindestabstand (min)** setzen, zum Beispiel 15. Den Haken **Uhrzeit allein löst aus**
    nur setzen, wenn die Uhrzeit im Layout immer stimmen soll.
- **Viele Sendungen von Hand:** Probe, Editor und `cmd.send` zählen mit. Beim Bauen eines Layouts kommt da schnell
  einiges zusammen; die Grenze gilt ab Mitternacht neu.

Siehe den Abschnitt "Auslöser" in [Etiketten](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md) und [Batterieschutz](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#batterieschutz).

## Etikett zeigt nichts Neues

1. Im Reiter **Etiketten** die Karte ansehen: Marke "Inhalt vom AP"? Dann im Etikett-Dialog "Layout aus ioBroker"
   wählen und die Zuweisung speichern.
2. Auslöser "Nur per Befehl"? Dann sendet nur **Probe senden** oder `cmd.send`.
3. **Probe senden** im Etikett-Dialog: Kommt "Nicht gesendet: Das Etikett zeigt diesen Inhalt schon", ist das Layout
   unverändert. `cmd.send` sendet trotzdem.
4. `content.state` bleibt `sent`? Das Etikett hat noch nicht eingecheckt. Ein Etikett holt Inhalt nur beim Check-in, je
   nach Schlafzeit des AP bis zu einige Minuten.
5. `content.lastError` und das Log lesen (Tabellen oben).

## Ein Problem melden

Hilft nichts davon, melde es im Forum oder als Issue:

- Forum: [Test Adapter openepaperlink](https://forum.iobroker.net/topic/86065)
- GitHub: [Issues](https://github.com/bimmi-iobroker/ioBroker.openepaperlink/issues)

Hilfreich sind:

- Version des Adapters, des js-controllers und die Firmware des AP (`aps.<schlüssel>.info.firmware`).
- Die Zeilen aus dem Log, am besten mit Loglevel `debug` der Instanz (Reiter **Instanzen**, Expertenmodus).
- Bei Darstellungsfehlern ein Bild der Vorschau im Editor und ein Foto des Etiketts.
- Das Layout als Export (enthält keine Datenpunkt-IDs).

Ersetze vor dem Veröffentlichen MAC-Adressen, IP-Adressen und Namen aus deinem Haus.