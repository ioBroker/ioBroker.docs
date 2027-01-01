---
chapters: {"pages":{"en/adapterref/iobroker.lovelace/README.md":{"title":{"en":"ioBroker.lovelace"},"content":"en/adapterref/iobroker.lovelace/README.md"},"en/adapterref/iobroker.lovelace/docs/en/README.md":{"title":{"en":"ioBroker.lovelace — Documentation"},"content":"en/adapterref/iobroker.lovelace/docs/en/README.md"},"en/adapterref/iobroker.lovelace/docs/en/entities.md":{"title":{"en":"Entities"},"content":"en/adapterref/iobroker.lovelace/docs/en/entities.md"},"en/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md":{"title":{"en":"Custom cards, themes & UI tips"},"content":"en/adapterref/iobroker.lovelace/docs/en/cards_and_ui.md"},"en/adapterref/iobroker.lovelace/docs/en/features.md":{"title":{"en":"Features"},"content":"en/adapterref/iobroker.lovelace/docs/en/features.md"},"en/adapterref/iobroker.lovelace/docs/en/theme_migration.md":{"title":{"en":"Migrating themes (2026 frontend update)"},"content":"en/adapterref/iobroker.lovelace/docs/en/theme_migration.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.lovelace/docs/en/features.md
title: Merkmale
hash: dTF+/nSCh/Jiho8bB4KLvB2/0IJMwtexPNd1JF3m0Is=
---
![Logo](../../../../../en/adapterref/iobroker.lovelace/admin/lovelace.png)

# Merkmale

- [Benachrichtigungen](#notifications)
- [Assistent: Chat und Sprachsteuerung](#assist-chat-and-voice-control)
- [Video / Live-Streams](#video--live-streams)
- [Fernseher](#televisions)
- [Wo ein Datenpunkt verwendet wird](#where-a-datapoint-is-used)
- [Für KI-Agenten und Skripte](#for-ai-agents-and-scripts)
- [Fehlerbehebung](#trouble-shooting)

## Benachrichtigungen

Sie können Benachrichtigungen über die `sendTo` Funktionalität oder indem der Zustand in `lovelace.X.notifications.add`:

```js
sendTo('lovelace.0', 'send', {message: 'Message text', title: 'Title'}); // full version
sendTo('lovelace.0', 'send', 'Message text'); // short version
```

oder

```js
setState('lovelace.0.notifications.add', '{"message": "Message text", "title": "Title"}'); // full version
setState('lovelace.0.notifications.add', 'Message text'); // short version
```

## Assistent: Chat und Sprachsteuerung

Die Sprechblase oben in einem Dashboard (auf einem schmalen Bildschirm: "Assistent" im Menü mit den drei Punkten) öffnet einen Dialog für Fragen und Befehle in einfacher Sprache. Wer antwortet, bestimmen Sie.

### ioBroker.assistant

Wählen Sie in den Einstellungen des Adapters eine Instanz von [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant) als **Assistenten-Instanz** aus. Der Dialog spricht dann mit dem Assistenten: Dieser kennt Ihre Geräte, beantwortet Fragen und schaltet Dinge.

- Jeder Benutzer des Frontends hat eine eigene Unterhaltung, sodass eine Nachfrage wie "und in der Küche?" funktioniert. Der Assistent betrachtet die Frage als von `lovelace.0:<user>` kommend.
- **Sprache:** Schalten Sie den Sprachteil von ioBroker.assistant ein (Spracherkennung und, falls Antworten gesprochen werden sollen, eine Stimme). Der Dialog erhält dann ein Mikrofon. Die Aufnahme endet von selbst, sobald Sie aufhören zu sprechen; der Assistent erkennt sie, und seine Antwort wird angezeigt und, sofern er eine Stimme hat, gesprochen. Nach einer Antwort, die eine Frage ist, hört der Dialog erneut zu.
- Browser geben das Mikrofon nur auf Seiten frei, die über `https` (oder von `localhost`) geladen wurden. Ohne diese hat der Dialog kein Mikrofon, unabhängig davon, was der Assistent kann.
- Hinter einem Reverse-Proxy muss eine gesprochene Antwort ankommen, bevor der Proxy das Warten abbricht (nginx: `proxy_read_timeout`, standardmäßig 60 Sekunden): Der Browser fordert sie an, sobald Sie zu sprechen beginnen.

### Eigenes Skript

Ohne eine Assistenten-Instanz wird jede Frage in den Datenpunkt `lovelace.X.conversation` mit `ack=false` geschrieben. Sie können ein Skript schreiben, das auf die Anfrage reagiert und antwortet:

```js
on({id: 'lovelace.0.conversation', ack: false, change: 'any'}, obj => {
   console.log('Question: ' + obj.state.val);
   if (obj.state.val.includes('time')) {
      setState('lovelace.0.conversation', new Date().toString(), true); // true marks this as the answer
   } else {
      setState('lovelace.0.conversation', 'Sorry I don\'t know, what do you want', true);
   }
});
```

## Video / Live-Streams

Sie können ein Video oder einen Livestream (z. B. von einer Türklingel-/Ring-Kamera) mit einem anzeigen. `iframe` Karte zeigt auf die Stream-URL. Für eine feste URL ein einfacher `iframe` Karte mit `url:` Das genügt. Wenn sich die URL ändert (jedes Mal ein neuer Clip / eine neue Live-Session), lesen Sie sie dynamisch aus einem Status mit der [Konfigurationsvorlagenkarte](https://github.com/iantrich/config-template-card) (Installation über HACS).

Ordnen Sie den ioBroker-Zustand zu, der die URL enthält (z. B. `ring.0.doorbell_625818110.Livestream.url`) zu einem `input_text` Entität, dann:

```yaml
type: custom:config-template-card
variables:
  URL: states['input_text.doorbell_625818110_Livestream_url'].state
entities:
  - input_text.doorbell_625818110_Livestream_url
card:
  type: iframe
  url: ${URL}
  aspect_ratio: 100%
  title: Letztes Live Video
```

(Vielen Dank an @Vippis2000 in [#575](https://github.com/ioBroker/ioBroker.lovelace/issues/575) .)

## Fernseher

Ein Gerät mit einem Energiezustand und einem Fernbedienungszustand (`switch.power` + `media.key`) wird als Fernseher erkannt und wird zu einem `media_player` mit `device_class: tv`: Ein- und Ausschalten, Lautstärke, Stummschaltung und die Transporttasten funktionieren wie bei jedem anderen Player. Der Eingang des Fernsehers ist sein `source` (daher zeigt die Medienkarte eine Auswahlliste mit HDMI 1, TV, ...), und die laufende App wird als `app_name` angezeigt. Ein Fernseher ohne eigene Wiedergabe-/Pause-Zustände erhält diese Dienste über die Tasten seiner Fernbedienung.

Home Assistant bietet für alles Übrige keinen Media-Player-Dienst, daher werden diese Zustände zu eigenen Entitäten, die jeweils nach dem Fernseher benannt sind:

- die Tasten der Fernbedienung als `button`-Entitäten, z. B. `button.living_room_tv_channel_up`
- die App als `select`, z. B. `select.living_room_tv_app`, sodass eine App gestartet werden kann
- der Kunstmodus eines Bilderrahmen-Fernsehers als `switch`

Eine Fernbedienung hat bis zu 32 Tasten, was die übrige Entitätenliste überladen würde. Daher bestimmt die Instanzeinstellung **TV-Fernbedienungstasten als Schaltflächen**, was erstellt wird:

- _Nur Navigationstasten_ (Standard): Pfeiltasten, Auswahl, Zurück, Beenden, Home, Menü, Info, Guide sowie Kanal hoch/runter
- _Alle Tasten des Geräts_: zusätzlich die Ziffern, die Farbtasten und die Transporttasten
- _Keine Tastenschaltflächen_: gar keine

Es werden nur die Tasten erstellt, die das Gerät in `common.states` seines Tastenzustands auflistet. Die meisten Adapter listen die Teilmenge auf, die ihr Gerät tatsächlich besitzt, mit eigenen Beschriftungen, und diese Beschriftungen werden für die Namen verwendet.

## Wo ein Datenpunkt verwendet wird

Der Objektbrowser der Administration kann anzeigen, wo ein Datenpunkt verwendet wird (Reiter "Verwendung" eines Objekts, Markierungen im Baum und die Warnung, bevor ein Objekt gelöscht wird). Der Adapter beantwortet diese Frage für jede Entität, die er gerade bereitstellt:

- der Hauptzustand einer Entität (gelesen und geschrieben, wenn eine Karte ihn umschaltet)
- der Zustand hinter einem Attribut, z. B. `brightness` einer Lampe
- die Zustände, die ein Dienstaufruf schreibt, z. B. `climate.set_temperature`

Der Ort wird als `Entity "light.lamp"` zusammen mit `State`, `Attribute "..."` oder `Service "..."` angegeben. Eine selbst konfigurierte Entität zeigt `Manual entity "..."` an und verweist auf die benutzerdefinierten Einstellungen ihres Objekts, eine automatisch erkannte Entität verweist auf die Instanz.

Darüber hinaus wird jede Karte gemeldet, die die Entität anzeigt, und zwar als `Dashboard "Home"` / `View "Living room"` / `Card "Lamp"`. So sehen Sie auch, welche Karte kaputtgehen würde. Karten innerhalb eines Stapels oder einer Sektion gehören zu der Karte, in der sie sich befinden, und die Entitäten einer `custom:auto-entities`-Karte werden über ihren Filter aufgelöst.

Nur laufende Instanzen antworten. Starten Sie die Instanz daher, bevor Sie sich auf die Liste verlassen.

## Für KI-Agenten und Skripte

Ein KI-Agent in Ihrem ioBroker-System (ioBroker.assistant, pi-agent, ein MCP-Server) kann den Adapter fragen, was er leisten kann, und ein Dashboard für Sie erstellen. Allein anhand der ioBroker-Objekt-IDs kann er jedoch keine Karte schreiben: Eine Karte benötigt die `entity_id`, die der Adapter für ein Gerät erstellt hat (`light.living_room_lamp`), und nur der Adapter kennt diese.

Senden Sie `help` an die Instanz, um eine Beschreibung von allem Folgenden in einer für einen Agenten verfassten Form zu erhalten:

```js
sendTo('lovelace.0', 'help', {}, answer => console.log(answer.help));
```

Die Befehle:

| Befehl                                                                                | Was geantwortet wird                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getEntities {search?, domain?, room?, function?, id?, attributes?, limit?, offset?}` | die Entitäten mit ihrer `entity_id`, Name, Raum, Funktion, Gerätklasse, Einheit und dem ioBroker-Datenpunkt hinter jeder Entität. `id` nimmt eine ioBroker-Datenpunkt-ID entgegen und antwortet mit den Entitäten, die daraus erstellt wurden, sodass Sie vom Datenpunkt zu seiner Karte gelangen |
| `getDashboards {}`                                                                    | jedes Dashboard mit seinen Ansichten und der Anzahl der Karten pro Ansicht                                                                                                                                                                                                                        |
| `getDashboardConfig {dashboard?}`                                                     | die gespeicherte Konfiguration eines Dashboards, das Hauptdashboard ohne Namen                                                                                                                                                                                                                    |
| `setDashboardConfig {dashboard?, config}`                                             | speichert eine Konfiguration und zeigt sie in jedem geöffneten Browser an. Antwortet mit `unknownEntities`: den `entity_id` s der Konfiguration, die der Adapter nicht bereitstellt, sodass ein Agent, der eines erfunden hat, dies bemerkt                                                        |
| `getCardTypes {}`                                                                     | die in dieser Instanz installierten benutzerdefinierten Karten, mit dem `custom:...`-Typ, den eine Karte verwenden muss                                                                                                                                                                           |

`setDashboardConfig` ersetzt die gesamte Konfiguration eines Dashboards. Ein Agent sollte sie deshalb zuerst mit `getDashboardConfig` lesen und aufbewahren, denn nur so gelangen Sie wieder zurück. Der Adapter weist den Agenten in seinem `help`-Text darauf hin, aber das Dashboard gehört Ihnen: Bitten Sie um die alte Konfiguration, bevor Sie einen Agenten etwas daran ändern lassen.

### Jeder geöffnete Browser ist ein Bildschirm

Ein Agent kann außerdem über browser\_mod etwas in einem geöffneten Browser anzeigen und dort eine Frage stellen. Das entspricht den Zuständen `instances.<browser>.toast` / `.popup` / `.path`, jedoch als Befehl mit einer Antwort:

| Befehl                                               | Was es tut                                                                                                                                                                                                                                                  |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getScreens {}`                                      | die geöffneten Browser mit ihrem Namen (dem ihres ioBroker-Objekts), ihrem Raum, dem, was sie anzeigen können, und den Ansichten, an die sie gesendet werden können                                                                                         |
| `show {screen?, room?, kind, ..., seconds?, title?}` | `text` eine Benachrichtigung, `view` wechselt zu einer Ansicht, `image` / `url` / `camera` ein Popup mit einem Bild, einer Webseite oder dem Live-Bild einer Kamera-Entität dieser Instanz. Ohne `screen` und `room` erreicht dies jeden geöffneten Browser |
| `hide {screen?}`                                     | schließt das Popup wieder                                                                                                                                                                                                                                   |
| `ask {text, answers, screen?, timeoutSec?}`          | eine Frage mit einer Schaltfläche pro Antwort, und wartet auf das Antippen: `{answer, index}` oder `{timeout: true}`                                                                                                                                        |

Dies sind die Befehle `screen.getScreens`, `screen.show`, `screen.hide` und `screen.ask` des gemeinsamen Katalogs von sendTo-Befehlen. Damit kann ioBroker.assistant mit diesem Adapter, ohne ihn zu kennen, Anweisungen wie „Zeig die Haustürkamera auf dem Küchentablet“ ausführen. Ein Browser ist nur so lange ein Bildschirm, wie er geöffnet ist.

## Fehlerbehebung

Falls Sie den YAML-Code durcheinandergebracht haben und eine leere Seite sehen, aber immer noch das obere Menü vorhanden ist, aktivieren Sie den Bearbeitungsmodus (falls er noch nicht aktiviert ist) über das Menü und öffnen Sie dann das Menü erneut, um auf den "RAW Yaml Editor" zuzugreifen, wo Sie den vollständigen YAML-Code sehen und ihn bereinigen können.

Wenn das nicht hilft, öffnen Sie das Objekt. `lovelace.*.configuration` Schauen Sie im Rohdaten-Editor von ioBroker nach. Sie können das Objekt auch aus einer Sicherung wiederherstellen – es enthält die vollständige Konfiguration Ihrer Visualisierung.