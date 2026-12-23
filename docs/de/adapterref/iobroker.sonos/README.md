---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sonos/README.md
title: ioBroker.sonos
hash: j4QqlLU3qooHIvNJJxXC8L5sh9KEDXXzKFF5yVjMSWo=
---
![Logo](../../../en/adapterref/iobroker.sonos/admin/sonos.png)

![Anzahl der Installationen](https://iobroker.live/badges/sonos-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.sonos.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/ioBroker.sonos/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/sonos/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sonos.svg)

# ioBroker.sonos

SONOS-Geräte mit ioBroker steuern und überwachen.

## Widgets

Der Adapter liefert ein Widget für beide Visualisierungsadapter. Beide werden mit dem Adapter installiert; **vis** und **vis-2** werden automatisch neu gestartet, der Editor muss jedoch manuell neu geladen werden (Strg+F5).

**Sonos Control** schaltet zwischen Räumen um, steuert die Wiedergabe, erstellt Gruppen und startet Favoriten, Wiedergabelisten, Titel in der Warteschlange, zuletzt gehörte Titel und Quellen. Binden Sie es an eine _Instanz_ , zum Beispiel `sonos.0` - nicht auf einen einzelnen Staat wie z.B. `play` Das Widget erkennt selbstständig alle Sprecher dieser Instanz.

Jeder gefundene Lautsprecher wird oben als Symbol angezeigt. Die Gruppenzugehörigkeit wird über die Kontrollkästchen aktiviert/deaktiviert. Gehört ein Raum zu einer Gruppe, wird im Wiedergabebereich der Titel der Gruppe angezeigt, nicht der letzte lokale Titel dieses Raums. Die Bibliotheksschaltflächen ( **Favoriten** , **Wiedergabelisten** , **Warteschlange** , **Zuletzt gehört** , **Quellen** ) öffnen darunter ein Fenster. Unter **„Zuletzt gehört** “ werden die letzten Titel des ausgewählten Raums angezeigt.

![Sonos-Steuerung – Player](../../../en/adapterref/iobroker.sonos/img/widget-player.png)

_Räume, Gruppierung und aktuelle Wiedergabe_

![Sonos-Steuerung – Favoriten](../../../en/adapterref/iobroker.sonos/img/widget-favorites.png)

_Die Bibliotheksknöpfe öffnen ein Blatt unterhalb der Räume._

![Sonos-Steuerung – Quellen](../../../en/adapterref/iobroker.sonos/img/widget-sources.png)

_Quellen: TuneIn, die Musikbibliothek, Netzwerkfreigaben, Line-In und HDMI-Anschluss des Fernsehers_

![Sonos-Steuerung – TV-HDMI](../../../en/adapterref/iobroker.sonos/img/widget-hdmi.png)

_TV HDMI: Titel, TV-Format, Stummschaltung, Nachtmodus, Ton- und Sprachverbesserung_

### vis-2 und vis 1

Es gibt zwei Implementierungen von **Sonos Control** unter derselben Template-ID. `tplSonosControl`: eine React-Version für vis-2 (`src-widgets`) und die ursprüngliche jQuery-Version für vis 1 (`widgets/sonos.html`).

Jeder Editor zeigt immer nur eines davon an. Denn der Adapter deklariert `common.visWidgets`, vis-2 Skips `widgets/sonos.html` vollständig und lädt das React-Widget; vis 1 kennt keine React-Widget-Sets und lädt stattdessen das jQuery-Widget. Ansichten, die mit dem vis-1-Widget erstellt wurden, behalten ihre `oid` Bindung, wenn sie in vis-2 geöffnet werden.

vis-2 bietet zusätzlich **Sonos Room** , einen Lautsprecher als kompakte Karte mit Cover, Titel, Transport- und Lautstärkeregelung. Die letzte Taste öffnet die gleiche Quellenauswahl in einem Dialog, sodass eine einzelne Karte auch einen Favoriten, eine Playlist oder eine Quelle starten kann. Es gibt kein vis-1-Pendant.

In vis-2 kann jeder Teil der Sonos-Steuerung (Räume, Gruppen, Lautstärke, Bibliothek) deaktiviert werden, und das Widget kann in einem bestimmten Raum gestartet werden.

### Quellen

**Die Quellensuche** durchsucht TuneIn Radio, die Musikbibliothek, Netzwerkfreigaben und Line-In über das Inhaltsverzeichnis des Lautsprechers. Musikdienste werden nur angezeigt, wenn sie vom Haushalt gemeldet werden. Dienste mit einem SMAPI-Katalog (z. B. Spotify) können nach einmaliger Anmeldung durchsucht werden. Dienste ohne solchen Katalog zeigen nur die in der Sonos App als Favoriten oder Playlist gespeicherten Titel an.

**Das TV-Signal** wird nur auf Lautsprechern wiedergegeben, die über einen HDMI- oder optischen Eingang verfügen (Arc, Beam, Playbar, Playbase, Ray, Amp). Über den TV-Eingang stehen keine Transportsteuerungen zur Verfügung – Wiedergabe, Pause, Suche, nächster und vorheriger Titel sind nicht möglich; Stummschaltung, Nachtmodus und Sprachverbesserung hingegen schon.

## Widgets für ioBroker.devices

Neben den vis-Widgets liefert der Adapter zwei Widgets für das Dashboard des **ioBroker.devices** -Adapters. Diese werden dort mit **+ → SONOS Player** / **SONOS Rooms** hinzugefügt, und jedes Widget verfügt über einen eigenen Einstellungsdialog – es muss kein Status manuell ausgewählt werden.

**Der SONOS Player** ist ein einzelner Lautsprecher. In den Einstellungen werden die Instanz und der Lautsprecher abgefragt; die Lautsprecherliste stammt vom Adapter selbst und stimmt daher immer mit den Geräten auf der Registerkarte _„SONOS-Geräte“_ überein.

| Größe    | Was gezeigt wird                                                                                           |
| -------- | ---------------------------------------------------------------------------------------------------------- |
| 1x1      | Das Cover als Hintergrund, der Sprecher, Titel, Künstler, Wiedergabestatus und der Fortschritt             |
| 2x0,5    | Ein Streifen: Titelbild auf dem verschwommenen Cover, Sprecher, Titel, Künstler, Fortschritt               |
| 2x1, 2x2 | Das große Cover zeigt den Lautsprecher und den Wiedergabestatus, Titel, Interpret und Fortschrittsanzeige. |

Die Kacheln sind wie der Mediaplayer von ioBroker.devices aufgebaut: Ein Klick öffnet den vollständigen Player als Dialog – Cover, Titel, Interpret und Album, der Fortschrittsregler zum Springen innerhalb des Titels, vorheriger/Wiedergabe-Pause/nächster Titel, Zufallswiedergabe, Wiederholung (aus → alle → ein Titel), Stummschaltung, Lautstärke und die Quellenauswahl.

Cover, Fortschrittsanzeige, Lautstärke, Zufallswiedergabe/Wiederholung und die Quellenauswahl können einzeln deaktiviert werden. Bei einem Lautsprecher, der den TV-Eingang wiedergibt, sind die Transporttasten und die Fortschrittsanzeige ausgeblendet, da der HDMI-Eingang nicht gesteuert werden kann – Stummschaltung, Lautstärke und Quellenauswahl bleiben erhalten.

Über die Schaltfläche „Quelle“ wird dieselbe Auswahl wie im vis-Widget angezeigt – Favoriten, Wiedergabelisten, die Warteschlange, zuletzt gespielte Titel und die durchsuchbaren Quellen des Sprechers – als zweiter Dialog über dem Player geöffnet.

**SONOS Rooms** visualisiert den gesamten Haushalt in einem Widget: Anzahl der Lautsprecher, Musikwiedergabe und Lautstärke. Die kleinen Widgets zeigen den Zähler und öffnen die Liste in einem Dialog; 2x1 und 2x2 zeigen die Liste direkt an.

Jede Zeile verfügt außerdem über eine Quellenauswahltaste, die die Quellenauswahl für den jeweiligen Lautsprecher öffnet, sodass ein Favorit oder eine Wiedergabeliste gestartet werden kann, ohne die Übersicht zu verlassen.

Es bildet außerdem Gruppen: Durch Klicken auf die Verknüpfungsschaltfläche eines Sprechers wird dieser als Gruppenmaster festgelegt, und durch Klicken auf die Verknüpfungsschaltfläche jedes anderen Sprechers wird dieser der Gruppe hinzugefügt oder wieder entfernt. Ein zweites Klicken auf den Master beendet diesen Modus.

## Webkomponenten

Die gleichen beiden Widgets – und die Registerkarte „Steuerung“ der Instanzeinstellungen – existieren auch als Webkomponenten für jeden Host, der dies unterstützt.[`@iobroker/web-components`](https://github.com/ioBroker/web-components) - Aura, vis-2, ioBroker.devices, admin. Der Adapter listet sie auf in `common.webComponents` Jedes dieser Module ist ein einzelnes ES-Modul mit einem zugehörigen Manifest. `admin/webcomponents/` React kommt vom Host, die Komponente selbst kommuniziert nur mit dem Socket des Hosts – im Adapter muss dafür nichts ausgeführt werden.

| Element               | Name                  | Was es zeigt                                                                                                                                                                                                         |
| --------------------- | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `<iob-sonos-player>`  | SONOS-Player          | Ein Lautsprecher: Cover, Titel, Interpret, Fortschritt, vorheriger/Wiedergabe/Pause/nächster Titel, Zufallswiedergabe, Wiederholung, Stummschaltung, Lautstärke und Quellenauswahl                                   |
| `<iob-sonos-rooms>`   | SONOS-Räume           | Jeder Lautsprecher einer Instanz: Was er abspielt, Wiedergabe/Pause, Lautstärke, Quellenauswahl und Gruppierung mit den Verknüpfungsschaltflächen, wie im Geräte-Widget.                                             |
| `<iob-sonos-control>` | SONOS-Kontrollzentrum | Die Registerkarte „Steuerung“ der Instanzeinstellungen als Dashboard: Alle Lautsprecher mit den von ihnen abgespielten Titeln sowie für den ausgewählten Lautsprecher der Player, seine Gruppe und seine Bibliothek. |

**Der SONOS-Player** ist mit dem Kanal des Lautsprechers konfiguriert (`sonos.0.root.<speaker>` Die Instanz stammt von diesem Gerät – und ein optionaler Titel. Cover, Fortschrittsanzeige, Zufallswiedergabe/Wiederholung, Lautstärke und die Quellenauswahl können deaktiviert werden. Zwei optionale Zeilen des vis-2-Players lassen sich aktivieren: die Chips zum Umschalten auf einen anderen Lautsprecher der Instanz und die Gruppenumschalter. Der Player passt sich der Größe seiner Verpackung an: Nicht benötigte Teile werden weggelassen, bis auf eine Leiste mit Lautsprecher, Titel, Wiedergabetaste und einer Taste zum Öffnen des gesamten Players in einem Dialogfenster. Am TV-Eingang einer Soundbar werden anstelle der Transportoptionen Nachtton und Sprachverbesserung angezeigt.

**SONOS Rooms** wird mit der Instanz konfiguriert. Lautstärke, Quellenauswahl und Gruppierung können deaktiviert und nicht erreichbare Lautsprecher ausgeblendet werden. Ein kleines Feld zeigt lediglich die Anzahl der aktuell wiedergebenden Lautsprecher an; ein Klick öffnet die Liste in einem Dialogfeld.

**Das SONOS Control Center** wird mit der ausgewählten Instanz und optional dem zuerst ausgewählten Lautsprecher konfiguriert. Links werden alle Lautsprecher mit ihren Wiedergaben aufgelistet; rechts werden der Player des ausgewählten Lautsprechers (Cover, Titel, Fortschritt, Transport, Lautstärke), seine Gruppe (Lautsprecher hinzufügen und entfernen, Gruppenlautstärke) und seine Bibliothek angezeigt – Favoriten, Wiedergabelisten, Warteschlange, zuletzt gespielte Titel sowie die verfügbaren Quellen und Musikdienste. Die Lautsprecherliste, die Gruppe und die Bibliothek können ausgeblendet werden. In einem schmalen Feld werden die Lautsprecher als Schaltflächenleiste am oberen Rand angezeigt, und in einem schmalen oder unteren Feld werden Player, Gruppe und Bibliothek nacheinander per Tabulator ausgewählt. Wenn die Instanz gestoppt ist, wird dies angezeigt.

Alle haben eine Akzentfarbe; alles andere ergibt sich aus dem Thema des Gastgebers, hell oder dunkel.

## Registerkarte „Steuerung“ im Adminbereich

Die Instanzeinstellungen verfügen über einen dritten Tab, **„Steuerung“** . Es handelt sich um denselben Player wie in der visuellen Ansicht, jedoch innerhalb der Administrationsoberfläche: Wählen Sie links einen Lautsprecher aus und steuern Sie ihn rechts – Wiedergabe, Fortschritt, Lautstärke, Gruppierung und die Bibliothek mit Favoriten, Wiedergabelisten, Warteschlange, zuletzt gespielten Titeln und Quellen.

Dies dient der Überprüfung, ob ein neu hinzugefügter Lautsprecher tatsächlich antwortet, ohne die Adapterkonfiguration zu verlassen. Der Tab kommuniziert mit der laufenden Instanz und bleibt daher leer, solange die Instanz gestoppt ist.

Die gleiche Ansicht ist für Dashboards wie für die Webkomponente **SONOS Control Center** verfügbar (`<iob-sonos-control>` (siehe [Webkomponenten](#web-components) ).

## Steuerseite im Browser

Der Adapter liefert eine Steuerungsseite für den **Webadapter** mit. Diese ist erreichbar unter

```
http://<ioBroker>:8082/sonos/
```

und bietet die gleichen Funktionen wie das Vis-Widget: die Raum-Chips, die aktuell abgespielte Musik mit Cover, Transport, Fortschritt, Lautstärke, die Gruppierungs-Kontrollkästchen und die Quellenauswahl mit Favoriten, Wiedergabelisten, Warteschlange, zuletzt abgespielten Titeln und den durchsuchbaren Quellen des Lautsprechers.

Es wird keine Web-Erweiterung verwendet. `iobroker upload sonos` setzt die `www/` Der Adapter speichert den Ordner im ioBroker-Dateispeicher, und der Webadapter stellt die Datei von dort bereit – seine Catch-All-Route liest den ersten Pfadabschnitt der URL als Adapternamen. Dies ist derselbe Mechanismus, den der Adapter bereits verwendet, um eine TTS-Datei an einen Sprecher zu übergeben.

Die Seite kommuniziert über den Socket der Webinstanz, die sie bereitstellt, mit ioBroker und übernimmt daher deren Authentifizierung und Benutzerrechte. Der Socket-Client ist nicht im Lieferumfang enthalten: Die Seite fragt den Webadapter danach. `socket.io.js` und ruft ab, was diese Instanz verwendet – socket.io oder `@iobroker/ws` Die

`?instance=sonos.1` Heft die Seite an eine Instanz an, `?room=Kitchen` öffnet die Seite auf einem bestimmten Lautsprecher. Sind diese nicht vorhanden, greift die Seite auf die zuletzt verwendete Instanz und den zuletzt verwendeten Lautsprecher zurück, die beide im Browser gespeichert sind; erst wenn noch nichts gespeichert ist, öffnet sie die erste Instanz und deren ersten Lautsprecher.

Im Adminbereich erscheint die Seite auch als Kachel in der Übersicht, neben den Kacheln der anderen Adapter.

## Erreichbarkeit

Jeder Lautsprecher wird alle 30 Sekunden darauf geprüft, ob er eine Verbindung annimmt. Zwei Zustände zeigen das Ergebnis:

- ** `alive` **: `true` solange der Lautsprecher erreichbar ist (Rolle `indicator.reachable`)
- ** `unreach` **: das Gegenstück zu `alive`, `true` solange der Lautsprecher nicht erreichbar ist (Rolle `indicator.maintenance.unreach`).
  Der Typ-Detektor liest diesen für die Geräte und Dashboards; `indicator.reachable` ist veraltet.

`alive` wechselt erst dann auf `false`, wenn zwei Prüfungen hintereinander fehlschlagen, damit ein einzelnes verlorenes Paket im WLAN nicht dazu führt, dass sich der Zustand ändert.

## Umgang mit Gruppen

- Bundesstaaten für die Verwaltung von SONOS-Gruppen:
  - ** `coordinator` **: setzt bzw. liest den Koordinator, also den SONOS-Lautsprecher, der als Master die Gruppe steuert. Dafür wird die IP-Adresse (Kanalname) des SONOS-Lautsprechers benötigt, die jedoch mit Unterstrich `_` statt Punkt `.` geschrieben wird, also z. B. `192_168_0_100` für die IP-Adresse `192.168.0.100`. Gehört das Gerät keiner Gruppe an, entspricht der Wert dem eigenen Kanalnamen (IP).
  - ** `group_volume` **: die Lautstärke der Gruppe
  - ** `group_muted` **: Stummstatus der Gruppe.
  - ** `add_to_group` **: Fügt einen bestimmten SONOS-Lautsprecher dem SONOS-Lautsprecher hinzu, unter dem sich dieser Datenpunkt befindet. Verwenden Sie die IP-Adresse mit Unterstrichen (siehe oben).
  - ** `remove_from_group` **: Entfernt einen bestimmten SONOS-Lautsprecher von dem SONOS-Lautsprecher, unter dem sich dieser Datenpunkt befindet. Verwenden Sie die IP-Adresse mit Unterstrichen (siehe oben).

\*) Diese Statusangaben werden aktualisiert, wenn Änderungen in der SONOS-App vorgenommen werden.

## Stereopaare

Zwei in der SONOS App mit einem Raum gekoppelte Lautsprecher – einer spielt links, der andere rechts – werden nur über einen der beiden gesteuert, der andere wird von SONOS ausgeblendet. Jeder Kanal zeigt an, ob sein Lautsprecher zu einem Paar gehört.

- ** `pair_role` **: `left` oder `right` für einen Lautsprecher eines Stereopaars, sonst leer
- ** `pair_partner` **: der andere Lautsprecher des Paars, als IP-Adresse mit Unterstrichen wie `coordinator`, z. B. `192_168_1_21`

Der Kanal eines gekoppelten Lautsprechers erhält im Objektbaum eine Beschreibung, die seinen Partner benennt und angibt, welcher der beiden das Paar steuert. Der ausgeblendete Lautsprecher meldet keine Wiedergabe und keine Lautstärkeregelung und nimmt keine Befehle entgegen: Verwenden Sie den Kanal seines Partners. Er benötigt keinen eigenen Kanal; falls er einen besitzt, nur `alive` und was zum Gerät selbst gehört -`led`, `button_lock`, die Batterie - funktionieren Sie dort.

## Batterie

Lautsprecher mit Akku – Move und Roam – erhalten zwei weitere Statusmeldungen, sobald sie diese melden:

- ** `battery_level` **: der Ladestand in Prozent
- ** `battery_charging` **: `true`, solange der Lautsprecher auf seiner Ladestation steht oder über USB mit Strom versorgt wird

Der Batteriestand wird alle 5 Minuten ausgelesen. Ein Lautsprecher im Ruhemodus behält seine letzten Werte bei. `alive` zeigt an, ob sie aktuell sind. Nur die S2-Firmware meldet den Akku auf diese Weise.

## Status-LED, Tastensperre und Sleep-Timer

- ** `led` **: schaltet die Status-LED des Lautsprechers ein oder aus
- ** `button_lock` **: `true` sperrt die Tasten am Lautsprecher
- ** `sleep_timer` **: Minuten, bis die Gruppe die Wiedergabe beendet. Schreiben Sie die Minuten, um den Schlaftimer zu setzen, `0`, um ihn abzubrechen. Er gehört zur Gruppe, daher zeigt jeder Lautsprecher der Gruppe dieselbe Zeit an, und ein Schreibvorgang auf einem beliebigen Lautsprecher setzt ihn für die gesamte Gruppe.

`led` Und `button_lock` Sie werden erstellt, sobald ein Gerät sie meldet, daher erhält ein Gerät ohne Tasten keine `button_lock` Sie werden alle 5 Minuten vorgelesen. `sleep_timer` jede Minute.

Ein Boost oder eine Bridge ist kein Player, daher wird er/sie von der Suche nicht gefunden. Um die Status-LED zu aktivieren, fügen Sie die IP-Adresse in den Einstellungen zu den Geräten hinzu; `led` erscheint dann unter seinem Kanal.

## Alarm

Die Alarme der SONOS-App sind unter `sonos.0.alarms`, ein Kanal pro Alarm, benannt nach der von SONOS vergebenen ID, z. B. `sonos.0.alarms.17` Änderungen, die in der SONOS-App vorgenommen werden, werden innerhalb einer Minute angezeigt.

Jeder Alarm hat diese Zustände, alle bis auf `next_start` kann geschrieben werden:

- ** `enabled` **: schaltet den Wecker ein oder aus
- ** `time` **: Startzeit als `hh:mm`, in der Ortszeit des SONOS-Haushalts
- ** `recurrence` **: `ONCE`, `DAILY`, `WEEKDAYS`, `WEEKENDS` oder `ON_`, gefolgt von den Wochentagen, 0 ist Sonntag: `ON_135` klingelt am Montag, Mittwoch und Freitag
- ** `duration` **: wie lange der Wecker spielt, `hh:mm`
- ** `volume` **: 0 bis 100
- ** `room` **: der Raum, der den Wecker abspielt; schreiben Sie den Namen oder die IP-Adresse eines anderen Lautsprechers, um den Wecker dorthin zu verlegen
- ** `source` **: was der Wecker abspielt; schreiben Sie den Titel eines SONOS-Favoriten, eine URI oder `SONOS Chime`
- ** `play_mode` **: `NORMAL`, `REPEAT_ALL`, `SHUFFLE_NOREPEAT` oder `SHUFFLE` (Zufallswiedergabe und Wiederholung)
- ** `include_grouped` **: Die mit dem Raum gruppierten Räume spielen den Wecker ebenfalls ab
- ** `next_start` **: wann der Wecker das nächste Mal klingelt, als Zeitstempel in ms; `null`, solange er deaktiviert ist
- ** `delete` **: löscht den Wecker

Um einen Alarm zu erstellen, schreiben Sie JSON an `sonos.0.alarms.create`. Nur `room` Und `time` sind erforderlich, die anderen Einstellungen sind wie die oben genannten Zustände benannt:

```json
{"room": "Bedroom", "time": "06:45", "recurrence": "WEEKDAYS", "volume": 15, "source": "Radio Bob"}
```

Die nicht ausgewählten Einstellungen beginnen mit „täglich“, „für eine Stunde“ und dem SONOS-Gong in Lautstärke 20.

Jeder Lautsprecher hat außerdem ** `alarm_next` **: wann der nächste aktivierte Wecker seines Raums klingelt. Ein Skript kann diesen Wert beispielsweise nutzen, um zehn Minuten bevor die Musik beginnt ein Weckerlicht einzuschalten:

```js
let timer;
on({ id: 'sonos.0.root.192_168_1_50.alarm_next' }, obj => {
    clearTimeout(timer);
    if (obj.state.val) {
        timer = setTimeout(() => setState('hue.0.Bedroom.on', true), obj.state.val - 10 * 60000 - Date.now());
    }
});
```

`next_start` Und `alarm_next` werden in der Zeitzone des ioBroker-Hosts berechnet, die mit der Zeitzone des SONOS-Haushalts übereinstimmen muss.

## Für KI-Agenten

`sendTo('sonos.0', 'help', {})` antwortet mit `{ help: '...', commands: [{ command, write }] }`: ein Text für einen KI-Agenten (z. B. ioBroker.pi-agent oder der MCP-Server mit `send_to`), der die Lautsprecher und ihre Zustände, Gruppen, Favoriten und Playlists beschreibt, das Durchsuchen der Musikbibliothek und der Musikdienste mit `media_browse` und `media_play`, Durchsagen, die Wecker und die Nachrichten sowie beschreibt, wie zu handeln ist (Räume statt Kanäle, Änderungen nur auf Anfrage, Ergebnis prüfen). `commands` listet die Nachrichten auf, `write: true` für diejenigen, die etwas ändern (`send`, `play`, `playSound`). Eine unbekannte Nachricht wird mit `{ error, commands }` beantwortet, und zwar mit der Liste aller Nachrichten; zuvor wurde mit der Nachricht selbst geantwortet.

Die Nachrichten `getPlayers`, `getMedia`, `play` und `playSound` folgen dem gemeinsamen Befehlskatalog von ioBroker.assistant (in `commands` mit `standard` markiert), sodass jeder Player-Adapter auf dieselbe Weise aufgerufen werden kann:

- `getPlayers` antwortet mit `{ players: [{ id, name, room, roomId, online, active, kinds }] }`.
- `getMedia { list: "favorites" | "playlists", search?, limit?, offset? }` antwortet mit `{ items: [{ type, uri, name, image? }] }`.
- `play { uri?, device?, positionSec?, shuffle? }` spielt ein Element von `getMedia`, eine URL ab oder setzt die Wiedergabe fort, und antwortet mit `{ ok: true, device }`, wenn der Lautsprecher abspielt (`pending: true` nach 12 s) oder `{ error, reason }`.
- `playSound { url | file, device?, room?, volume? }` spielt einen Sound wie `tts` auf einem Lautsprecher, den Lautsprechern eines Raums oder auf allen ab und antwortet mit `{ ok: true, devices }`, wann er abgespielt wurde.

## Verwendung mit dem sayIt-Adapter

Um den [Sayit-Adapter](https://github.com/ioBroker/ioBroker.sayit) mit diesem SONOS-Adapter zu verwenden, stellen Sie sicher, dass der [Web-Adapter](https://github.com/ioBroker/ioBroker.web) ebenfalls instanziiert ist und ausgeführt wird. Der Web-Adapter ist erforderlich, damit der SONOS-Adapter die vom Sayit-Adapter generierte MP3-Datei lesen kann.

sayIt schreibt die URL der MP3-Datei an `sonos.X.root.<speaker>.tts` Die Lautsprecher laden die Datei vom Webadapter. Daher müssen die Lautsprecher diese URL erreichen können: Der Webadapter darf keine Authentifizierung erfordern, und die Adresse in der URL muss die des ioBroker-Hosts in Ihrem Netzwerk sein.

Kann der Lautsprecher eine Datei nicht abspielen – weil er die URL nicht laden kann oder das Format nicht unterstützt –, protokolliert der Adapter den Fehler, stellt die Lautstärke und Wiedergabe wieder her und fährt mit der nächsten Ansage fort. Ältere Versionen ließen die Lautstärke auf 0 und spielten keine Ansagen mehr ab, bis der Adapter neu gestartet wurde.

## Favoriten & Warteschlange in VIS

Nutzungszustände `favorites_list_html` Und `queue_html` Mit einem einfachen HTML-Widget in VIS lassen sich Wiedergabelisten und die aktuelle Wiedergabeliste anzeigen. Durch Klicken auf eine Zeile wird die entsprechende Wiedergabeliste oder der Titel sofort abgespielt.

Das Schreiben von `favorites_set` oder `playlist_set` startet den Favoriten bzw. die Playlist. Setzen Sie ** `autoplay` ** des Lautsprechers auf `false`, um sie nur zu laden, ohne die Wiedergabe zu starten (Standard: `true`).

Für eine eigene Benutzeroberfläche sind dieselben Listen als JSON verfügbar: `favorites_list_array`, `playlist_list_array` Und `queue_array` Die `queue` Verbindet die Spuren mit einem Komma und kann nicht zuverlässig wieder getrennt werden, daher verwenden Sie `queue_array` - es trägt eins `{ artist, title, album, cover }` Eintrag pro Spur, und der Index eines Eintrags ist der Wert für `current_track_number` Formatieren Sie die Tabelle mit den folgenden CSS-Klassen:

### Favoriten

- `sonosFavoriteTable`: ganze Lieblingstafel
- `sonosFavoriteRow`: Zeilen mit Favoriteninformationen
- `sonosFavoriteNumber` Anzahl der Favoriten
- `sonosFavoriteCover` Albumcover des Lieblingsalbums (Bild aufnehmen mit `.sonosFavoriteCover img`)
- `sonosFavoriteTitle` Name des Favoriten

### Warteschlange

- `.sonosQueueTable`: gesamte Tabelle
- `.sonosQueueRow`: Zeilen mit Streckeninformationen
- `.currentTrack`: wurde der Zeile hinzugefügt, die den aktuell abgespielten Titel enthält.
- `.sonosQueueTrackNumber`: Nummer oder Spur
- `.sonosQueueTrackCover` Albumcover des Titels (Bild aufnehmen mit `.sonosQueueTrackCover img`)
- `.sonosQueueTrackArtist` Name des Künstlers
- `.sonosQueueTrackAlbum` Name des Albums (verwenden `display:none` (falls nicht erforderlich)
- `.sonosQueueTrackTitle` Name des Titels

Bei langen Listen hinzufügen `overflow:auto;` oder `overflow-y:auto;` zum einfachen HTML-Widget. Bitte beachten Sie: Das Hervorheben des aktuell abgespielten Favoriten wird nicht unterstützt.

### Beispiel-CSS

```
.sonosFavoriteTable {
    color: #bbb;
    font-size: 12px;
}
.sonosFavoriteRow {
    cursor: pointer;
}
.sonosFavoriteNumber {}
.sonosFavoriteCover img {
    width: 30px;
    height: 30px;
}
.sonosFavoriteTitle {}

.sonosQueueTable {
    color: #bbb;
    font-size: 12px;
}
.sonosQueueRow {
    display: table-row;
    cursor: pointer;
}
.sonosQueueRow.currentTrack {
    color: #fff;
    font-weight: bold;
}
.sonosQueueTrackNumber {}
.sonosQueueTrackCover img {
    width: 30px;
    height: 30px;
    display: table-column;
}
.sonosQueueTrackArtist {
    display: table-row;
}
.sonosQueueTrackAlbum {
    display: none;
}
.sonosQueueTrackTitle {
    display: table-row;
}
```

## Entwicklung

Fünf Frontends befinden sich neben dem Adapter, alle mit Vite erstellt – die ersten drei zusätzlich mit Modulföderation:

| Quellen              | Build-Ausgabe          | Geladen von                                                |
| -------------------- | ---------------------- | ---------------------------------------------------------- |
| `src-widgets/`       | `widgets/sonos/`       | vis-2                                                      |
| `src-admin/`         | `admin/custom/`        | die Registerkarte **„Steuerung“** der Instanzeinstellungen |
| `src-devices/`       | `admin/dm-widgets/`    | das Dashboard von ioBroker.devices                         |
| `src-web/`           | `www/`                 | der **Webadapter** , bei `/sonos/`                         |
| `src-webcomponents/` | `admin/webcomponents/` | jeder Host von Webkomponenten (Aura, vis-2, Geräte, Admin) |

```bash
npm run npm            # install the adapter and all five front-ends
npm run build          # all five of them plus the adapter - what CI and npm publish run
npm run build:widgets  # the vis-2 widget set         -> widgets/sonos/
npm run build:web      # the control page             -> www/
npm run build:admin    # the Control tab component    -> admin/custom/
npm run build:devices  # the ioBroker.devices widgets -> admin/dm-widgets/
npm run build:wc       # the web components           -> admin/webcomponents/
npm run build:all      # the same as build, in a single tasks.mts run
```

Sie alle werden angetrieben von `tasks.mts`, welcher Knoten direkt aus dem Quellcode mit eigener Typbereinigung ausgeführt wird - es gibt keinen Build-Schritt für das Build-Skript, sondern `npm run check:ts` Es wird eine Typprüfung durchgeführt und Syntaxfehler, die nicht entfernt werden konnten, werden zurückgewiesen.

`admin/custom/` Und `admin/dm-widgets/` werden festgeschrieben, da ein Cold Module Federation Build den gesamten gemeinsam genutzten GUI-Stack vorab erstellt und mehrere Minuten dauert. `npm run build` baut sie zusammen mit allem anderen wieder auf. `npm run build:admin` /`npm run build:devices` Erneuern Sie nur einen davon – in jedem Fall die Ausgabe speichern, wenn etwas darunter liegt `src-admin/` oder `src-devices/` geändert.

`admin/webcomponents/` ist ebenfalls engagiert. Jede Webkomponente ist ein eigenständiger Vite-Build (`vite build --mode player|rooms`), weil ein Host genau eine Datei pro Komponente importiert; der Build schreibt außerdem das Manifest neben das Modul und schlägt fehl, wenn es die Prüfung nicht besteht. `@iobroker/web-components` Die Texte stammen aus den i18n-Dateien von `src-devices` Und `src-widgets`, die Namen aus den ioBroker.devices-Widgets in `io-package.json` Die

`src-devices` verfügt über ein Entwickler-Geschirr: `cd src-devices && npm start` öffnet die Widgets auf `http://localhost:3000` gegen einen echten ioBroker-Administrator am `localhost:8081` sodass sie weiterentwickelt werden können, ohne dass ein Umbau erforderlich ist. `ioBroker.devices` jedes Mal.

`src-web` hat dasselbe: `cd src-web && npm start` dient der Steuerungsseite auf `http://localhost:3000` und leitet den Socket, den Socket-Client und die Coverbilder an eine Webinstanz weiter. `localhost:8082` Die Seite erkennt ihren Entwicklungsserver über diesen Port, daher kann er nicht geändert werden – und weil `src-devices` Hört auch auf 3000, es kann jedoch immer nur eines der beiden Kabelbäume gleichzeitig laufen.

## Zu erledigen

- Machen `@svrooij/sonos` die Standardeinstellung, sobald sich das experimentelle Backend in realen Haushalten bewährt hat, und fallen lassen `sonos-discovery`

## Konfiguration

- Webserver - \[optional] Gibt an, ob der Webserver aktiviert ist oder nicht.
- Aktualisierung der verstrichenen Zeit (ms) – Intervall in ms, wie oft der Timer während der Wiedergabe aktualisiert werden soll. (Standardwert: 2000)
- Einblenden (Text-zu-Sprache) – Intervall in Millisekunden, in dem die Lautstärke zu Beginn einer Ansage erhöht wird. 0 deaktiviert das Einblenden. (Standardwert: 0)
- Ausblenden (Text-zu-Sprache) – Intervall in Millisekunden, über das die Lautstärke am Ende einer Ansage verringert wird. 0 deaktiviert das Ausblenden. (Standardwert: 0)
- Sonos-Bibliothek – welche Client-Bibliothek mit den Lautsprechern kommuniziert, siehe unten
- Ereignisport - nur für `@svrooij/sonos` Der TCP-Port, an den die Lautsprecher ihre Ereignisse senden. Ändern Sie ihn nur, wenn er bereits von einem anderen Programm verwendet wird. (Standard: 6329)
- Household-ID - \[optional] der SONOS-Haushalt, mit dem die Instanz verbunden wird, siehe unten

### Mehrere SONOS-Systeme in einem Netzwerk

Bei zwei SONOS-Systemen (Haushalten) im selben Netzwerk, z. B. einem S1- und einem S2-System, antworten beide auf die Suche. Der Adapter fragt daher beim Start die konfigurierten Lautsprecher nach ihrem Haushalt und verbindet sich nur mit dem Haushalt des ersten Lautsprechers, der antwortet; das Protokoll zeigt an, welcher es ist (`Using SONOS household ... (from <ip>)`). Das Feld `Household ID` in den Einstellungen überschreibt dies. Lassen Sie es leer, um den Haushalt von den konfigurierten Lautsprechern auszulesen.

Um beide Systeme zu steuern, verwenden Sie je eine Instanz pro Haushalt, jeweils konfiguriert mit den Lautsprechern des eigenen Haushalts.

### Lautsprecher mit einer neuen IP-Adresse

Der Kanal eines Lautsprechers wird nach der Adresse benannt, die er bei seiner Hinzufügung hatte (`root.192_168_1_50` Wenn der Lautsprecher zum ersten Mal an dieser Adresse gefunden wird, wird der Kanal an seine serielle ID gebunden (`RINCON_...`, gespeichert in `native.uuid` Wenn der Router dem Lautsprecher später eine andere Adresse zuweist, behält dieser seinen Kanal und seine Zustände – Skripte und Ansichten funktionieren weiterhin – und das Protokoll gibt die neue Adresse nur einmal an. Ein anderer Lautsprecher, der die alte Adresse erhält, übernimmt den Kanal nicht. Die Suche in den Einstellungen bietet keinen verschobenen Lautsprecher ein zweites Mal an.

Ein Lautsprecher, der einen anderen ersetzt – z. B. ein neues Modell mit der festen Adresse des alten – übernimmt den Kanal mit seinen Einstellungen, sobald der alte Lautsprecher nicht mehr Teil des SONOS-Systems ist. Entfernen Sie ihn in der SONOS-App, falls er dort noch aufgeführt ist. Solange der alte Lautsprecher noch zum System gehört und eine andere Adresse hat, bleibt der Kanal ihm zugeordnet und wird einmalig im Protokoll vermerkt. Um den Kanal trotzdem zu übertragen, löschen Sie ihn. `uuid` im nativen Teil des Kanals (Admin → Objekte) und starten Sie die Instanz neu.

### Sonos-Bibliothek

Der Adapter liefert zwei Clientbibliotheken mit, und die Einstellung wählt eine davon aus. Ansonsten ändert sich nichts: Die Zustände, ihre Namen und ihre Werte sind in beiden Fällen identisch.

| Einstellung                     | Bibliothek        | Status                                    |
| ------------------------------- | ----------------- | ----------------------------------------- |
| `sonos-discovery (default)`     | `sonos-discovery` | Was der Adapter schon immer verwendet hat |
| `@svrooij/sonos (experimental)` | `@svrooij/sonos`  | Instandgehaltener Ersatz, wird getestet   |

`sonos-discovery` Da es seit 2022 keine neue Version gab und eine seiner Abhängigkeiten den Adapter beim Start beschädigte, wird derzeit ein Ersatz vorbereitet. Dieser wird hier angeboten, damit er in realen Haushalten getestet werden kann – im CI ist keine SONOS-Hardware vorhanden, und die Bereiche, die nur von realen Lautsprechern abgedeckt werden, können in Tests nicht berücksichtigt werden.

Wenn Sie es ausprobieren, sind folgende Anwendungsfälle interessant: Gruppierung und Auflösung der Lautsprechergruppe, Ansagen während der Wiedergabe, Starten eines Favoriten oder einer Playlist, der TV-Eingang einer Soundbar und die Suche in einem Musikdienst. **Stellen Sie die Einstellungen wieder auf die Standardeinstellungen zurück, falls etwas nicht wie erwartet funktioniert,** und melden Sie bitte Ihre Beobachtungen. Diese Einstellung dient dazu, dass niemand den Adapter downgraden muss, um den funktionierenden Zustand wiederherzustellen.

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 4.9.2 (2026-12-19)
* (@GermanBluefox) The adapter no longer stops (UNCAUGHT_EXCEPTION) when a speaker does not answer a request of sonos-discovery in time or answers with an error; it logs a warning instead (#432)

### 4.9.1 (2026-12-19)
* (@GermanBluefox) TTS: if the transport of the speaker is not the queue (e.g. a soundbar falling back to the direct URI of the last announcement), the announcement is set via the transport URI and the previous transport URI is restored afterwards (#465)
* (@GermanBluefox) Fixed: `remove_from_group` did nothing without a log entry for some speakers (#464)
* (@GermanBluefox) Radio favorites (e.g. x-rincon-mp3radio) are started directly with their metadata, so the station artwork is kept (#463)
* (@GermanBluefox) With several SONOS systems (e.g. S1 and S2) in one network, the adapter attaches only to the household of the configured speakers instead of the first one that answers the discovery; an optional `Household ID` in the settings overrides it (#462)
* (@GermanBluefox) `speech.playSound` with a file from the ioBroker file storage that is empty or missing answers `NOT_FOUND` instead of failing; updated `@iobroker/types` to 8.0.0

### 4.9.0 (2026-12-05)
* (@GermanBluefox) Added the state `unreach` (role `indicator.maintenance.unreach`), the inverse of `alive`: the type-detector reads `unreach` for every device type and has deprecated `indicator.reachable`, which it still reads only for media players. `alive` stays as it is
* (@GermanBluefox) Fixed Spotify playlists and albums from `media_browse` failing with HTTP 500: they are played via the queue now and use the account serial that the speakers report (#458)

### 4.8.1 (2026-11-23)
* (@GermanBluefox) Added the standard commands of the shared catalog: media.getPlayers, media.getMedia, media.play, speech.playSound
* (@GermanBluefox) Updated `@iobroker/testing` to 6.3.3: the integration tests stop the adapter again with js-controller 8.0.0-alpha.23 and newer, which blocked the release of 4.8.0

### 4.7.0 (2026-11-19)
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`
* (@GermanBluefox) Fixed the adapter stopping with "XmlError: Attribute value expected" when a speaker reports `<Cloud queue error>` (a queue of a streaming service started from the SONOS app that cannot be resumed): the value is kept as text and the rest of the event is processed. Reported to the library as [svrooij/node-sonos-ts#235](https://github.com/svrooij/node-sonos-ts/issues/235)
* (@GermanBluefox) Added the message `help`: describes the states, groups, media browsing, announcements, alarms and messages for an AI agent (e.g. ioBroker.pi-agent); an unknown message answers with an error and the list of messages instead of the message itself; declared with `common.supportedMessages.help`

Older changes can be found in CHANGELOG_OLD.md

## License

The MIT License (MIT)

Copyright (c) 2014-2026, bluefox <dogafox@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.