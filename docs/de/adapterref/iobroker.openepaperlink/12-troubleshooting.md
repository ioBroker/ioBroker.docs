---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
---
# Fehlerbehebung

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Sentry und Datenschutz](/#/docs/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md)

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
| `not shown in time (tag offline or transfer failed)` | Das Etikett hat den Inhalt nicht rechtzeitig geholt. Ist es offline (Batterie, Reichweite)? Hängt die Übertragung am zeichnenden AP? Siehe [Zeichnender AP](/#/docs/adapterref/iobroker.openepaperlink/04-tags.md#zeichnender-ap). |
| `transfer timeout reported by the AP` | Der AP meldet, dass die Übertragung abbrach. Meist Funk: Etikett näher an den AP oder den AP wechseln. Die nächste Sendung versucht es neu. |
| `AP <ap> does not render between <from>:00 and <to>:00 (sleeptime)` | Die Ruhezeit "Keine Updates zwischen" des AP läuft. Steht auch bei automatischen Sendungen in `content.lastError`; diese holt der Adapter nach dem Ende der Ruhezeit nach. Befehle (Probe, `cmd.send`, Skript) scheitern mit dieser Meldung. |
| `write to tag <mac> blocked by write guard` | Die Sendesperre ist an, und das Etikett steht nicht in `settings.sendAllowlist`. |
| `no AP available for this tag` | Kein eingetragener AP kennt das Etikett. Anlernen am AP prüfen oder den AP eintragen. |
| `pending stuck at drawing AP <ap>, re-triggered 3 times today` | Die Übertragung hängt am zeichnenden AP, und das Neu-Auslösen half dreimal nicht. Im Etikett-Dialog den verbindenden AP als zeichnenden wählen. |
| `image deleted at the AP again (<reason>), re-sent <n> times today` | Der Adapter hat das Bild heute schon dreimal neu gesendet, weil der AP die Bilddatei nicht mehr hatte (`Not found`) oder das Etikett neu gestartet ist; der Grund steht in der Klammer. Etikett und AP beobachten (Neustarts, Batterie) und den freien Speicher des AP prüfen. |
| `Tag <mac>: content mode changed to <mode> on the AP, switching content source to "ap" (no further sends)` | Jemand hat am AP eine andere Inhaltsart gewählt. Der Adapter sendet nicht mehr dazwischen. Zum Zurückholen im Etikett-Dialog wieder "Layout aus ioBroker" wählen. |
| `Tag <mac>: AP <apKey> kept the old image (same image)` | Nach einer Sendung ohne Änderung (zum Beispiel `cmd.send`) hat der AP das gleiche Bild nicht neu gezeichnet. Das Etikett zeigt den richtigen Inhalt; für ein echtes Neuzeichnen den Befehl **Neu zeichnen** nehmen. |
| `Tag <mac>: AP <apKey> reports low memory while rendering (<text>)` | Dem AP fehlt Speicher beim Zeichnen. Layout vereinfachen oder die JSON-Grenzen im Reiter **Schutzgrenzen** senken, damit es als Bild geht. |
| `Tag <mac>: minimum interval <n> min is shorter than maxsleep <n> min of the drawing AP; the tag fetches at most once per check-in, shorter intervals do not help` | Hinweis: Ein kürzerer Mindestabstand als die Schlafzeit bringt nichts. |
| `Tag <mac>: cron "<expr>" never matches` | Der Cron-Ausdruck des Auslösers passt nie. Im Etikett-Dialog korrigieren. |
| `Tag <mac>: content.trigger not accepted: <parse error>` | In `content.trigger` steht kein gültiger Auslöser. Im Etikett-Dialog neu speichern. |
| `Tag <mac>: drawingApWanted not accepted: <error>` | Als gewünschter zeichnender AP ist nur der AP erlaubt, mit dem das Etikett verbunden ist. |

Im Etikett-Dialog erscheinen dazu Hinweise wie "Nicht angezeigt: Der Inhalt liegt am zeichnenden AP ..., das Etikett ist
aber mit ... verbunden. Den zeichnenden AP in den Einstellungen des Etiketts wechseln." oder "Nicht gesendet: Das Etikett zeigt diesen
Inhalt schon. Der Datenpunkt cmd.send sendet ihn erneut."

## Layouts und Datenpunkte

| Meldung | Bedeutung und Abhilfe |
|---|---|
| `Tag <label>: assigned layout <id> does not exist` (`content.warning` `layoutMissing: <id>`) | Das zugewiesene Layout wurde gelöscht oder umbenannt. Im Etikett-Dialog ein anderes wählen. |
| `Tag <label>: state <id> does not exist` / `... has no value yet` (`content.warning` `missing: ...; noValue: ...`) | Ein Datenpunkt des Layouts fehlt oder hat noch keinen Wert. ID im Layout oder in den Parametern prüfen. Das Element zeigt seinen Ersatztext. |
| `Tag <mac>: trigger not active, layout not usable: <message>` | Das Layout lässt sich nicht verwenden. Fehlt ein Pflicht-Parameter, ihn im Etikett-Dialog ergänzen. Lautet `<message>` `Not exists` (eine Sendung schreibt dann `layout not usable: Not exists` in `content.lastError`), gibt es das zugewiesene Layout nicht mehr (gelöscht oder umbenannt): im Etikett-Dialog ein vorhandenes Layout wählen. |
| `layout <id> is assigned to <tags>` | Ein Layout, das Etiketten benutzen, lässt sich nur nach Rückfrage löschen. |
| "Die Änderungen wurden nicht gespeichert: das gespeicherte Layout hat Version ..." | Jemand hat das Layout in einem anderen Fenster gespeichert. Den Entwurf sichern, dann die gespeicherte Fassung laden. |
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