---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ai-server/README.md
title: ioBroker.ai-server
hash: bf1UgawnW7cH9QU6Xv4VXyciZ+ij+FwrRNaS1zOZw2k=
---
![Logo](../../../en/adapterref/iobroker.ai-server/admin/ai-server.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.ai-server.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.ai-server.svg)
![Anzahl der Installationen](https://iobroker.live/badges/ai-server-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/ai-server-stable.svg)
![NPM](https://nodei.co/npm/iobroker.ai-server.png?downloads=true)
![Testen und Release](https://github.com/ioBroker/ioBroker.ai-server/workflows/Test%20and%20Release/badge.svg)

# ioBroker.ai-server

## Adapter ai-server für ioBroker

Führt ein lokales großes Sprachmodell mit [Ollama](https://ollama.com) aus und verwaltet dessen Modelle.
Die Fragen an das Modell bleiben in Ihrem Netzwerk, ein Cloud-Konto ist nicht nötig.

Was der Adapter tut:

- startet Ollama in einem Docker-Container (über `@iobroker/plugin-docker`) oder verbindet sich mit einem Ollama-Server, der bereits
  in Ihrem Netzwerk läuft;
- lädt Modelle herunter, lädt, entlädt und löscht sie, zeigt sie als Objekte und im Reiter "Models" mit ihrer Größe an und
  löscht auf Wunsch Modelle, die eine Zeit lang nicht verwendet wurden;
- beantwortet Anfragen an das Modell über `sendTo` und über Datenpunkte;
- zeigt den Zustand des Servers, die Warteschlange und die Geschwindigkeit der letzten Antwort an.

Was der Adapter nicht tut:

- Er steuert ioBroker-Geräte nicht selbst und führt keine Tool-Aufrufe des Modells aus. Das ist Aufgabe des
  Adapters oder Skripts, das die Anfrage sendet.
- Das Modell läuft nicht im Prozess des Adapters. Es läuft in Ollama.
- Ollama hat keine Benutzerverwaltung: Jede Person, die seinen Port erreichen kann, kann es verwenden und ändern (siehe "Bind address").

Andere Adapter (javascript, admin, ai-toolbox, ai-assistant) können den Ollama-Endpunkt direkt verwenden, siehe
[Verwendung durch andere Adapter](#use-by-other-adapters).

## Erste Schritte

1. **Den Host vorbereiten.** Für das Backend "Docker container" muss Docker installiert sein und der Benutzer `iobroker` muss
   in der Gruppe `docker` sein, siehe [Voraussetzungen](#requirements). Ohne Docker installieren Sie Ollama selbst und verwenden das
   Backend "External Ollama server".
2. **Adapter installieren und eine Instanz anlegen.** Beim ersten Start wird das Image von Ollama heruntergeladen, was
   mehrere Minuten dauert, siehe [Der erste Start dauert mehrere Minuten](#the-first-start-takes-several-minutes). Die Instanz
   ist bereit, wenn `info.connection` den Wert `true` hat und `info.status` den Wert `ready`.
3. **Die Instanzeinstellungen prüfen.** Der Reiter "Docker" zeigt, ob Docker verwendet werden kann. Die Standardwerte eignen sich für einen Start:
   Hardware "CPU", Bind-Adresse `127.0.0.1`, Port 11434.
4. **Ein Modell herunterladen.** Klicken Sie im Reiter "Models" auf "Download model" und geben Sie einen Namen ein, z. B. `qwen3:1.7b`. Wählen Sie ein
   Modell, das in den freien Arbeitsspeicher passt, siehe [Arbeitsspeicher](#memory).
5. **Es als Standardmodell festlegen.** Wählen Sie es im Reiter "General" als "Default model" aus (heruntergeladene Modelle sind mit ✓ markiert)
   und speichern Sie. Anfragen ohne Modellangabe verwenden es.
6. **Eine Frage stellen.** Geben Sie im Reiter "Chat" der Instanzeinstellungen eine Frage ein und drücken Sie die Eingabetaste, siehe
   [Reiter "Chat"](#tab-chat). Die erste Antwort dauert länger, da das Modell zuerst in den Arbeitsspeicher geladen wird. Ohne den Reiter
   (admin älter als 8.0.1) schreiben Sie die Frage in `ai-server.0.chat.prompt` im Reiter "Objects"; die Antwort erscheint
   in `ai-server.0.chat.response`. Wenn keine Antwort kommt, zeigen `info.lastError` und das Log den Grund an.
7. **Die Geschwindigkeit prüfen.** Unter jeder Antwort zeigt der Chat an, wie lange sie gedauert hat und wie schnell das Modell schreibt (auch in
   `metrics.lastDuration` und `metrics.tokensPerSecond`): Bei 5 Tokens pro Sekunde dauert eine Antwort mit 100 Tokens (etwa
   75 Wörter) 20 Sekunden. Ist das zu langsam, probieren Sie ein kleineres Modell; sind die Antworten schlecht, ein größeres.
8. **Verwenden Sie es.** In Skripten mit `sendTo` siehe [Anfragen an das Modell](#requests-to-the-model), oder in anderen Adaptern über
   den OpenAI-kompatiblen Endpunkt, siehe [Verwendung durch andere Adapter](#use-by-other-adapters).

## Anforderungen

- js-controller 7.1.0 oder neuer, admin 7.8.21 oder neuer (der Reiter "Chat" benötigt admin 8.0.1 oder neuer), Node.js 22.19 oder
  neuer.
- Für das Backend "Docker container":
  - ein Linux-Host (z. B. Raspberry Pi OS, Debian, Ubuntu) mit Docker Engine 20.10 oder neuer;
  - der Benutzer `iobroker` benötigt Zugriff auf den Docker-Socket. Fügen Sie ihn der Gruppe `docker` hinzu und starten Sie ioBroker neu:
    ```bash
    sudo usermod -aG docker iobroker
    iob restart
    ```
  - Images: `ollama/ollama:latest` für die CPU, `ollama/ollama:rocm` für AMD-Grafikkarten (ROCm).
    Die Modelle werden im Docker-Volume `iob_ai_server_0_models` gespeichert (für Instanz 0), siehe
    [Wo die Modelle gespeichert werden](#where-the-models-are-stored). Dieses Volume ist nicht Teil des ioBroker-Backups:
    Modelle sind mehrere GB groß und können jederzeit erneut heruntergeladen werden.
- Für das Backend "External Ollama server": ein laufendes Ollama, das vom ioBroker-Host aus erreichbar ist. Unter Windows
  installieren Sie [Ollama for Windows](https://ollama.com/download) und verwenden dieses Backend.

### Erinnerung

Ein Modell benötigt etwa so viel freien Arbeitsspeicher (RAM) wie seine Download-Größe, zuzüglich 1-2 GB. Die Liste in den Instanzeinstellungen
bietet diese Modelle an:

| Modell        | Download-Größe | Benötigter freier Arbeitsspeicher |
| ------------- | -------------- | --------------------------------- |
| `qwen3:1.7b`  | 1.4 GB         | etwa 3 GB                         |
| `llama3.2:3b` | 2.0 GB         | etwa 3-4 GB                       |
| `qwen3:4b`    | 2.5 GB         | etwa 4 GB                         |
| `qwen3.5:4b`  | 3.3 GB         | etwa 5 GB                         |
| `qwen3:8b`    | 5.2 GB         | etwa 7 GB                         |
| `qwen3.5:9b`  | 6.6 GB         | etwa 8 GB                         |
| `gemma4:e4b`  | 6.6 GB         | etwa 8 GB                         |
| `gpt-oss:20b` | 13.8 GB        | etwa 16 GB                        |

Auf einem Raspberry Pi bleiben Sie bei kleinen Modellen (bis etwa 4 Mrd. Parameter, z. B. `qwen3:1.7b` oder `llama3.2:3b`).
Ohne Grafikkarte dauern die Antworten größerer Modelle lange. Noch kleinere Modelle wie `qwen3:0.6b` antworten
schneller, aber ihre Antworten sind deutlich weniger zuverlässig.

## Konfiguration

Registerkarte **Allgemein** :

Oben zeigt der Reiter die Adressen der Ollama-API und der OpenAI-kompatiblen API für die aktuellen Einstellungen an,
solange die Instanz läuft. Bei der Bind-Adresse `127.0.0.1` steht dort, dass nur Adapter auf demselben Host sie erreichen.

| Einstellung                     | Bedeutung                                                                                                         |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Backend                         | "Docker container (managed by ioBroker)" oder "External Ollama server"                                            |
| URL des externen Servers        | nur für den externen Server, z. B. `http://192.168.1.50:11434`                                                    |
| Standardmodell                  | wird für Anfragen ohne Modellangabe verwendet, beim Start heruntergeladen, falls es fehlt (siehe unten)           |
| Standardmodell geladen halten   | das Standardmodell ist immer bereit, siehe [Das Standardmodell geladen halten](#keeping-the-default-model-loaded) |
| Ungenutzte Modelle löschen nach | Anzahl Tage, `0` (Standard) = nie, siehe [Löschen ungenutzter Modelle](#deleting-unused-models)                   |
| Zeitüberschreitung der Anfrage  | maximale Dauer einer Anfrage an das Modell in Sekunden (Standard: 300)                                            |
| Parallele Anfragen              | wie viele Anfragen gleichzeitig an das Modell gesendet werden (Standard: 1)                                       |
| Maximale Warteschlangenlänge    | Anfragen, die über diese Anzahl wartender Anfragen hinausgehen, schlagen sofort fehl (Standard: 10)               |

Tab **Docker** (nur für das Backend "Docker container"):

| Einstellung                                 | Bedeutung                                                                                                                                                                                      |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Docker-Status                               | zeigt an, ob Docker auf dem Host verwendet werden kann                                                                                                                                         |
| Hardware                                    | "CPU" oder "AMD GPU (ROCm)". ROCm benötigt `/dev/kfd` und `/dev/dri` auf dem Host                                                                                                              |
| Bindungsadresse                             | `127.0.0.1` (Standard): Nur dieser Host erreicht Ollama. `0.0.0.0`: Das gesamte Netzwerk erreicht Ollama, **ohne jegliches Passwort**. Der Adapter schreibt dann eine Warnung in das Protokoll |
| Hafen                                       | Port von Ollama auf dem Host (Standard: 11434)                                                                                                                                                 |
| Modell im Speicher behalten                 | wie lange ein Modell nach der letzten Anfrage geladen bleibt: `5m`, `1h`, `0` (sofort entladen) oder `-1` (dauerhaft)                                                                          |
| Container-Image automatisch aktualisieren   | standardmäßig aus. Wenn aktiviert, wird beim Start der Instanz ein neueres `ollama/ollama`-Image heruntergeladen                                                                               |
| Container beim Stoppen der Instanz anhalten | standardmäßig aus, damit ein Neustart des Adapters das Modell im Speicher behält                                                                                                               |

Wenn Sie die Hardware ändern oder zum externen Server wechseln, stoppt die Instanz beim Neustart nach dem Speichern den Container der vorherigen Auswahl.
Der Container wird nur gestoppt, nicht gelöscht: Wenn Sie zurückwechseln, wird derselbe Container wieder gestartet, zusammen mit den heruntergeladenen Modellen.

NVIDIA-Grafikkarten werden noch nicht unterstützt.

## Modelle

Ollama startet ohne Modell. Wählen Sie das **Standardmodell** in den Instanzeinstellungen (Tab "General"):
Die Liste zeigt die heruntergeladenen Modelle, mit ✓ markiert, und einige empfohlene mit ihrer Download-Größe.
Jeder andere Name aus [ollama.com/library](https://ollama.com/library) kann eingegeben werden, z. B. `qwen3:14b`.
Wenn das Standardmodell noch nicht heruntergeladen ist, lädt der Adapter es beim Start der Instanz herunter.

Prüfen Sie zuerst den freien Speicher, siehe [Speicher](#memory).

Um weitere Modelle herunterzuladen, verwenden Sie "Download model" im Tab "Models" (siehe unten), tragen Sie den Namen in `ai-server.0.control.pull` ein oder verwenden Sie `sendTo`. Der Fortschritt wird in `control.pullProgress` (0-100 %) angezeigt, Fehler im Protokoll und in `info.lastError`. Es läuft immer nur ein Download gleichzeitig.

### Wo die Modelle gespeichert werden

Beim Backend "Docker container" werden die Modelle im Docker-Volume `iob_ai_server_0_models` (für Instanz 0) im Datenverzeichnis von Docker auf dem Host gespeichert. Dieser Befehl zeigt den Pfad:

```bash
sudo docker volume inspect iob_ai_server_0_models --format '{{ .Mountpoint }}'
```

Standardmäßig befindet es sich `/var/lib/docker/volumes/iob_ai_server_0_models/_data` auf der Systemplatte, auf einem Raspberry Pi meist auf der SD-Karte. Um die Modelle auf einer SSD zu speichern, verschieben Sie das Datenverzeichnis von Docker (`data-root`, siehe die [Docker-Dokumentation](https://docs.docker.com/engine/daemon/#daemon-data-directory)). Dabei werden alle Volumes des Hosts verschoben, außerdem die Images und Container, sofern Docker nicht den containerd-Image-Store verwendet (dann bleiben sie in `/var/lib/containerd`). Alle Container werden in der Zwischenzeit gestoppt. Beispiel für eine SSD, die unter `/ssd` eingehängt ist:

1. Docker stoppen und dessen Daten kopieren:
   ```bash
   sudo systemctl stop docker docker.socket
   sudo mkdir -p /ssd/docker-data
   sudo cp -a /var/lib/docker/. /ssd/docker-data/
   ```
2. Tragen Sie das neue Verzeichnis in `/etc/docker/daemon.json` ein (legen Sie die Datei an, falls sie nicht existiert; falls sie existiert, fügen Sie die Zeile zu den übrigen Einstellungen hinzu):
   ```json
   { "data-root": "/ssd/docker-data" }
   ```
3. Docker starten und das Verzeichnis prüfen:
   ```bash
   sudo systemctl start docker
   sudo docker info --format '{{ .DockerRootDir }}'
   ```

Wenn alles wieder läuft, kann das alte Verzeichnis `/var/lib/docker` gelöscht werden.

Beim Backend "External Ollama server" liegen die Modelle dort, wo dieser Server sie speichert: standardmäßig `/usr/share/ollama/.ollama/models` unter Linux, `~/.ollama/models` unter macOS und `C:\Users\<user>\.ollama\models` unter Windows, oder im Verzeichnis der Umgebungsvariablen `OLLAMA_MODELS`.

### Tab "Models"

Der Tab "Models" der Instanzeinstellungen zeigt pro heruntergeladenem Modell eine Karte mit:

- der Größe auf dem Datenträger, der Anzahl der Parameter und der Quantisierung;
- ob das Modell geladen ist und ob es das Standardmodell ist;
- wann es zuletzt verwendet wurde und, falls [Ungenutzte Modelle löschen](#deleting-unused-models) aktiviert ist, wann es gelöscht wird;
- Schaltflächen zum Laden, Entladen und Löschen des Modells. Vor dem Löschen fragt ein Dialog nach einer Bestätigung und zeigt an, wie viel Speicherplatz freigegeben wird.

Über den Karten wird die Gesamtgröße aller Modelle angezeigt, und mit "Download model" wird ein neues Modell mit einem Fortschrittsdialog heruntergeladen. Wird der Browser in der Zwischenzeit geschlossen, läuft der Download weiter. Dieselbe Ansicht befindet sich im Tab "Devices" von admin, sofern dieser Tab aktiviert ist.

Die Markierungen "loaded" und "default model" auf den Karten benötigen admin 8.0.1 oder neuer; ältere Versionen zeigen sie nicht an.

### Standardmodell geladen halten

Ollama entlädt ein Modell nach der in "Keep model in memory" eingestellten Zeit (Standard: 5 Minuten). Die nächste Anfrage muss es zuerst wieder laden, was je nach Modell von wenigen Sekunden bis zu Minuten dauert. Mit "Keep the default model loaded" (Tab "General") ist das Standardmodell immer bereit:

- Es wird beim Start der Instanz geladen sowie innerhalb von 30 Sekunden nach seinem Download.
- Anfragen an das Modell halten es dauerhaft geladen (`keep_alive: -1`). Andere Modelle verwenden weiterhin "Keep model in memory".
- Alle 30 Sekunden prüft der Adapter, ob es noch geladen ist. Hat eine Anfrage an ein anderes Modell es aus dem Speicher verdrängt, wird es erneut geladen, sobald kein anderes Modell mehr geladen ist. Beim Backend "Docker container" ist immer nur ein Modell gleichzeitig geladen, daher geschieht dies erst nach "Keep model in memory" des anderen Modells. Hat eine Anfrage eines anderen Adapters direkt an Ollama eine Zeit zum Entladen gesetzt (Ollama verwendet für Anfragen ohne `keep_alive` "Keep model in memory"), wird es wieder dauerhaft geladen gehalten.
- Wird es absichtlich entladen (Schaltfläche, `unloadModel`, Tab "Models"), bleibt es entladen, bis es erneut geladen oder verwendet wird oder die Instanz neu startet.
- Wenn es nicht geladen werden kann, z. B. weil der Speicher zu klein ist, wird der Fehler in das Log und in `info.lastError` geschrieben, und der nächste Versuch erfolgt nach 10 Minuten.

Das Modell belegt die ganze Zeit seinen Speicher: etwa seine Größe plus 1-2 GB, siehe [Speicher](#memory). Das ist bei "Keep model in memory" = `-1` anders: Es hält jedes Modell geladen, das benutzt wurde, lädt aber beim Start keines und auch nicht nach der Benutzung eines anderen Modells.

### Löschen nicht verwendeter Modelle

Mit "Delete unused models after" (Tab "General") werden Modelle, die seit der angegebenen Anzahl von Tagen nicht verwendet wurden, von der Festplatte gelöscht, um Speicherplatz freizugeben. Ein Modell gilt als verwendet:

- solange es geladen ist; dies wird alle 30 Sekunden geprüft, auch für Anfragen, die andere Adapter direkt an Ollama senden;
- wenn es eine Anfrage über diesen Adapter beantwortet (`chat`, `generate`, `chat.prompt`).

Der Zeitpunkt der letzten Verwendung steht in `models.<id>.lastUsed`. Ein Modell, das der Adapter zum ersten Mal sieht, gilt in diesem Moment als verwendet, sodass die Tage erst ab der Aktivierung der Option oder ab dem neuen Modell zu zählen beginnen. Modelle werden einmal pro Stunde geprüft, das erste Mal eine Stunde nach der Verbindung mit Ollama. Das Standardmodell, geladene Modelle und ein Modell, das gerade heruntergeladen wird, werden nie automatisch gelöscht.

Nicht als Verwendung gezählt werden: Anfragen, während die Instanz gestoppt ist, sowie kurze Anfragen anderer Adapter an ein Modell, das danach sofort wieder entladen wird ("Keep model in memory" = `0`). Gelöschte Modelle können jederzeit erneut heruntergeladen werden.

Jedes heruntergeladene Modell erhält einen Kanal unterhalb von `models`, z. B. `models.qwen3_4b` für `qwen3:4b`:

| Zustand         | Bedeutung                                                   |
| --------------- | ----------------------------------------------------------- |
| `name`          | ursprünglicher Name, z. B. `qwen3:4b`                       |
| `size`          | Größe auf der Festplatte in Bytes                           |
| `parameterSize` | Anzahl der Parameter, z. B. `4.0B`                          |
| `quantization`  | z.B `Q4_K_M`                                                |
| `loaded`        | das Modell ist im Speicher                                  |
| `lastUsed`      | Zeitpunkt der letzten Verwendung (geladen oder beantwortet) |
| `load`          | Schaltfläche: Modell in den Speicher laden                  |
| `unload`        | Schaltfläche: Modell aus dem Speicher entfernen             |

Ollama lädt ein Modell bei der ersten Anfrage selbstständig und entlädt es nach der Zeit, die unter "Keep model in memory" eingestellt ist. `loaded` wird alle 30 Sekunden aktualisiert. In Ollama gelöschte Modelle verschwinden aus den Objekten; `control.refresh` liest die Liste sofort neu ein, z. B. nachdem ein Modell über die Ollama-Kommandozeile heruntergeladen wurde.

### Verwalten von Modellen mit `sendTo`

Jeder Befehl wird mit `{ result }` oder `{ error }` beantwortet.

| Befehl        | Nachricht               | Ergebnis                                                          |
| ------------- | ----------------------- | ----------------------------------------------------------------- |
| `listModels`  | `{}`                    | `[{ name, size, parameterSize, quantization, loaded }]`           |
| `pull`        | `{ model: 'qwen3:4b' }` | `{ started: true }` sofort, Fortschritt in `control.pullProgress` |
| `deleteModel` | `{ model: 'qwen3:4b' }` | `{ deleted: true }`                                               |
| `loadModel`   | `{ model: 'qwen3:4b' }` | `{ loaded: true }`                                                |
| `unloadModel` | `{ model: 'qwen3:4b' }` | `{ unloaded: true }`                                              |

```js
const answer = await sendToAsync('ai-server.0', 'listModels', {});
if (answer.error) {
    log(answer.error, 'warn');
} else {
    for (const model of answer.result) {
        log(`${model.name}: ${(model.size / 1e9).toFixed(1)} GB${model.loaded ? ', loaded' : ''}`);
    }
}
```

## Anfragen an das Modell

### Tab "Chat"

Der Tab "Chat" in den Instanzeinstellungen dient dazu, die Modelle auszuprobieren. Wählen Sie ein heruntergeladenes Modell, geben Sie eine Nachricht ein und drücken Sie Enter (Shift+Enter beginnt eine neue Zeile). Jede Nachricht wird zusammen mit dem gesamten Gespräch gesendet, sodass das Modell weiß, was zuvor gesagt wurde; "Clear the chat" beginnt ein neues. Unter jeder Antwort werden das Modell, die Dauer, die Anzahl der Tokens und die Geschwindigkeit in Tokens pro Sekunde angezeigt; die Tokens des Prompts werden als Tooltip angezeigt.

- "System prompt" wird mit jeder Nachricht gesendet, z. B. `Answer briefly in German.`
- "Think before answering" lässt ein Denkmodell zuerst nachdenken; das Nachdenken kann über der Antwort geöffnet werden. Die Option ist standardmäßig ausgeschaltet, da sie um ein Vielfaches länger dauert.
- Das Gespräch bleibt erhalten, solange die Einstellungen geöffnet sind, auch beim Wechsel der Tabs, wird aber nicht gespeichert.
- Die Nachrichten durchlaufen wie alle anderen Anfragen die Warteschlange (siehe [Warteschlange und Metriken](#queue-and-metrics)) und aktualisieren die Datenpunkte `metrics.*`.

Der Tab benötigt Admin 8.0.1 oder neuer.

### Mit `sendTo`

| Befehl        | Nachricht                                                                                        | Ergebnis                                                                                              |
| ------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| `chat`        | `{ model?, messages: [{ role, content, images? }], system?, options?, format?, tools?, think? }` | `{ message, model, durationMs, promptTokens, completionTokens, tokensPerSecond }`                     |
| `generate`    | `{ model?, prompt, system?, options?, format?, think? }`                                         | `{ response, thinking?, model, durationMs, promptTokens, completionTokens, tokensPerSecond }`         |
| `chatStart`   | als `chat`                                                                                       | `{ id }` sofort                                                                                       |
| `chatResult`  | `{ id, wait? }`                                                                                  | `{ done: false }` während das Modell arbeitet, danach `{ done: true, … }` mit dem Ergebnis von `chat` |
| `status`      | `{}`                                                                                             | `{ connected, status, version, baseUrl, loadedModels }`                                               |
| `getEndpoint` | `{}`                                                                                             | `{ ollama, openai }`, z. B. `http://127.0.0.1:11434` und `…/v1`                                       |

- Ohne `model` wird das Standardmodell der Instanzeinstellungen verwendet.
- `chatStart` und `chatResult` sind für Clients gedacht, die nach einer Weile nicht mehr auf eine Antwort warten, etwa der Browser nach 30 Sekunden. `chatResult` wartet bis zu `wait` Millisekunden (höchstens 25000, Standard 0) auf die Antwort des Chats, der mit `id` gestartet wurde. Jedes Ergebnis wird nur einmal zurückgegeben; Ergebnisse, die niemand abholt, werden nach 10 Minuten vergessen.
- `system` wird den Nachrichten als Systemnachricht vorangestellt.
- `options`, `format`, `tools` und `think` werden unverändert an Ollama übergeben, siehe die [Ollama API](https://docs.ollama.com/api/chat). Der Adapter führt Tool-Aufrufe nicht selbst aus: `message.tool_calls` wird an die aufrufende Anwendung zurückgegeben, die das Ergebnis als Nachricht mit der Rolle `tool` zurücksendet.
- Denkmodelle (z. B. `qwen3`) denken, bevor sie antworten, sofern `think: false` nicht angegeben ist. Das Nachdenken wird separat in `message.thinking` zurückgegeben, nicht in `content`. Auf einem Raspberry Pi 5 dauerte eine kurze Frage an `qwen3:0.6b` mit Nachdenken 22 s und ohne 0,4 s.

```js
const answer = await sendToAsync('ai-server.0', 'chat', {
    system: 'Answer in one sentence.',
    messages: [{ role: 'user', content: 'Why is the sky blue?' }],
    think: false,
});
if (answer.error) {
    log(answer.error, 'warn');
} else {
    log(answer.result.message.content);
}
```

### Mit Datenpunkten

Schreiben Sie eine Frage in `chat.prompt`; die Antwort erscheint in `chat.response`. `chat.running` ist währenddessen `true`.
`chat.model` wählt das Modell aus (leer = Standardmodell) und `chat.system` legt einen Systemprompt fest. Das Denken ist ausgeschaltet, da es um ein Vielfaches länger dauert. Setzen Sie `chat.think` auf `true`, damit ein denkendes Modell zuerst nachdenkt (ein Modell, das nicht denken kann, antwortet dann mit einem Fehler). Alle drei werden beim Schreiben der Frage gelesen. Jede Frage wird für sich allein beantwortet, ohne die vorherigen.

### Warteschlange und Metriken

Höchstens "Parallel requests" Anfragen (`chat`, `generate`, `chat.prompt`) laufen gleichzeitig, weitere warten.
Warten mehr als "Maximum queue length" Anfragen, schlägt eine neue sofort fehl. `info.status` ist `busy`, solange Anfragen laufen.

Nach jeder Antwort schreibt der Adapter `metrics.lastDuration` (ms, ohne die Zeit in der Warteschlange), `metrics.tokensPerSecond`, `metrics.promptTokens` und `metrics.completionTokens`.

Prompts und Antworten werden nur auf der Stufe `debug` protokolliert, auf 200 Zeichen gekürzt.

## Staaten

| Zustand                    | Bedeutung                                                             |
| -------------------------- | --------------------------------------------------------------------- |
| `info.connection`          | Ollama-Antworten                                                      |
| `info.status`              | `starting`, `ready`, `busy`, `error` oder `stopped`                   |
| `info.backendVersion`      | Version von Ollama                                                    |
| `info.lastError`           | letzter Fehler                                                        |
| `models.<id>.*`            | heruntergeladene Modelle, siehe [Modelle](#models)                    |
| `control.pull`             | Modellnamen eingeben, um es herunterzuladen                           |
| `control.pullProgress`     | Fortschritt des Downloads in %                                        |
| `control.refresh`          | Schaltfläche: Liste der Modelle erneut einlesen                       |
| `chat.model`               | Modell für `chat.prompt`, leer = Standardmodell                       |
| `chat.system`              | Systemprompt für `chat.prompt`                                        |
| `chat.think`               | denkendes Modell vor der Antwort nachdenken lassen (Standard `false`) |
| `chat.prompt`              | Schreiben einer Frage startet die Anfrage                             |
| `chat.response`            | Antwort auf die letzte Frage                                          |
| `chat.running`             | eine Frage wird beantwortet                                           |
| `metrics.lastDuration`     | Dauer der letzten Anfrage in ms                                       |
| `metrics.tokensPerSecond`  | Geschwindigkeit der letzten Antwort                                   |
| `metrics.promptTokens`     | Tokens des letzten Prompts                                            |
| `metrics.completionTokens` | Tokens der letzten Antwort                                            |

Während Ollama startet, ist `info.status` `starting`. Beim ersten Start lädt Docker zuerst das Image von Ollama herunter, was mehrere Minuten dauern kann. Wenn Docker nicht verwendet werden kann, ist `info.status` `error` und das Protokoll nennt den Grund.

## Verwendung durch andere Adapter

Die Adresse von Ollama wird oben im Reiter "General" der Instanzeinstellungen angezeigt und von `sendTo('ai-server.0', 'getEndpoint', {})` zurückgegeben:

- Ollama-API: `http://127.0.0.1:11434`
- OpenAI-kompatible API: `http://127.0.0.1:11434/v1` (mit `/v1/chat/completions` und `/v1/models`)

Ollama benötigt keinen API-Schlüssel. Wo ein Schlüssel eingegeben werden muss, funktioniert jeder beliebige Text, Ollama ignoriert ihn.

`127.0.0.1` funktioniert nur für Adapter auf demselben Host wie Ollama. Wenn der andere Adapter auf einem anderen Host läuft (Multihost), setzen Sie "Bind address" auf `0.0.0.0` und verwenden Sie die IP-Adresse des Ollama-Hosts, z. B. `http://192.168.1.10:11434/v1`.
Dann kann jede Person im Netzwerk Ollama ohne Passwort nutzen. Schützen Sie den Port daher bei Bedarf mit einer Firewall.

Kleine lokale Modelle sind deutlich langsamer als Cloud-Modelle und machen mehr Fehler, besonders bei Tools. Machen Sie das Modell zum Standardmodell und aktivieren Sie "Keep the default model loaded" (siehe [Das Standardmodell geladen halten](#keeping-the-default-model-loaded)), damit keine Antwort auf das Laden des Modells warten muss.

### admin: Systemeinstellungen, Reiter "AI"

Seit admin 8.3.5 können die KI-Einstellungen einmalig für alle Adapter eingerichtet werden:

- Provider: "Custom (OpenAI-compatible)"
- Basis-URL: `http://127.0.0.1:11434/v1`
- API-Schlüssel: leer lassen
- Modell: der Name wie in Ollama, z. B. `qwen3:4b`. Die Test-Schaltfläche liest die Liste der Modelle aus Ollama ein.

Der Assistent von admin sendet bei jeder Anfrage die ioBroker-Tools mit. Wählen Sie daher ein Modell, das Tool-Aufrufe unterstützt, z. B. eines der `qwen3`-Modelle (mit "tools" auf [ollama.com/library](https://ollama.com/library) markiert).

### javascript

- javascript 10.4.8 und neuer: Belassen Sie "Credentials type" auf "System-wide AI settings" und richten Sie den Reiter "AI" von admin wie oben beschrieben ein.
- Eigene Einstellungen (auch ältere Versionen): "Credentials type" = "Manual", "Custom API Base URL" = `http://127.0.0.1:11434/v1`, "API key (optional)" leer lassen, mit "Test Custom API" prüfen. Das Modell wird im KI-Chat des Skripteditors gewählt.

Skripte können die `sendTo`-Befehle dieses Adapters verwenden, siehe [Anfragen an das Modell](#requests-to-the-model).

### ai-toolbox und ai-assistant

Beide haben einen Reiter "Custom" für einen eigenen Inferenzserver:

- "URL for Inference Server": `http://127.0.0.1:11434/v1/chat/completions`. Hier ist die vollständige Adresse nötig, einschließlich `/chat/completions`.
- API-Token: beliebiger Text oder leer.
- Tragen Sie die Modelle namentlich in die Tabelle ein, z. B. `qwen3:4b`, speichern Sie die Einstellungen und wählen Sie dann das Modell im Tool (ai-toolbox) bzw. in den allgemeinen Einstellungen (ai-assistant) aus.

ai-toolbox wartet höchstens 30 Sekunden auf eine Antwort, und dies lässt sich nicht ändern. Halten Sie das Modell geladen und verwenden Sie ein kleines. Erhöhen Sie in ai-assistant "Timeout (in seconds)" (Standard 30) auf 120 oder mehr, wenn eine CPU verwendet wird.

## Fehlerbehebung

Fehler werden in das Protokoll und in `info.lastError` geschrieben. Stellen Sie die Protokollstufe der Instanz auf `debug`, um jede Anfrage zu sehen. Prompts und Antworten werden dabei auf 200 Zeichen gekürzt.

**Die Instanz läuft nach dem ersten Start mehrere Minuten lang nicht.** Das Image von Ollama wird heruntergeladen, siehe [Der erste Start dauert mehrere Minuten](#the-first-start-takes-several-minutes).

** `info.status` ist `error`, im Log steht "Docker is not available on this host".** Docker ist nicht installiert, oder der Benutzer `iobroker` hat keinen Zugriff darauf. Installieren Sie Docker Engine und fügen Sie `iobroker` der Gruppe `docker` hinzu (siehe [Anforderungen](#requirements)), oder verwenden Sie das Backend "External Ollama server".

**Im Log steht "Ollama does not answer yet".** Der Container startet noch, oder der externe Server ist nicht erreichbar. Der Adapter versucht es weiterhin. Prüfen Sie bei dem externen Server die URL: `http://<address>:11434/api/version` im Browser aufgerufen muss die Version von Ollama anzeigen.

**Der Tab "Docker" meldet, dass Docker nicht geprüft werden kann.** Der js-controller des Hosts, auf dem die Instanz läuft, ist zu alt, um Docker für Admin zu prüfen. Es fehlt nur die Anzeige; der Adapter verwendet Docker trotzdem.

**"No model given and no default model set in the instance settings".** Wählen Sie im Tab "General" ein Standardmodell aus, oder nennen Sie das Modell in der Anfrage (`model` in `sendTo`, `chat.model` für die Datenpunkte).

**Ollama meldet, dass das Modell nicht gefunden wird.** Das Modell ist nicht heruntergeladen, oder der Name ist falsch geschrieben. Namen werden wie in Ollama geschrieben, mit dem Tag nach dem Doppelpunkt, z. B. `qwen3:1.7b`. Die heruntergeladenen Modelle werden im Tab "Models" aufgelistet.

**"model requires more system memory".** Das Modell passt nicht in den freien Speicher. Wählen Sie ein kleineres Modell (siehe [Speicher](#memory)) oder entladen Sie andere Modelle.

**"Ollama did not answer within 300 s".** Das Modell ist auf dieser Hardware zu langsam für diese Anfrage. Verwenden Sie ein kleineres Modell, schalten Sie das Denken aus (`think: false`) oder erhöhen Sie "Request timeout".

**Die erste Antwort nach einer Pause dauert deutlich länger.** Das Modell wurde entladen und muss erneut geladen werden. Aktivieren Sie "Keep the default model loaded" (siehe [Das Standardmodell geladen halten](#keeping-the-default-model-loaded)), oder erhöhen Sie "Keep model in memory", z. B. auf `1h`.

## Bekannte Einschränkungen

### Der erste Start dauert mehrere Minuten

Beim ersten Start lädt `@iobroker/plugin-docker` das Image `ollama/ollama:latest`, bevor der Adapter selbst startet. Bis der Download abgeschlossen ist, wird die Instanz als nicht laufend angezeigt. Das Log zeigt `Pulling image ollama/ollama:latest for own container iob_ai_server_0_ollama. This may take some time...`. Auf einem Raspberry Pi 5 hat das etwa 5 Minuten gedauert. Spätere Starts sind schnell, da das Image bereits vorhanden ist.

### NVIDIA-Grafikkarten

Noch nicht unterstützt: `@iobroker/plugin-docker` kann keine GPU (`gpus: all`) an den Container übergeben. Verwenden Sie die CPU, eine AMD-Karte mit ROCm oder ein Ollama, das direkt auf dem Host installiert ist, mit dem Backend "External Ollama server".

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (GermanBluefox) the npm package no longer contains the build manifest of Vite (`admin/custom/.vite`)

### 0.1.1 (2026-11-04)
* (GermanBluefox) the package is published by GitHub Actions with npm provenance (trusted publishing), no functional
  changes

### 0.1.0 (2026-11-03)
* (GermanBluefox) initial release: Ollama in Docker (CPU or AMD ROCm) or an external Ollama server
* (GermanBluefox) models: list, download with progress, load, unload, delete; default model is downloaded at start
* (GermanBluefox) requests via `sendTo` (`chat`, `generate`, `status`, `getEndpoint`) and via the states `chat.*`
* (GermanBluefox) queue for parallel requests, metrics of the last answer
* (GermanBluefox) tab "Models" (device manager): size and last use of every model, load, unload, delete, download with
  progress
* (GermanBluefox) option to delete models that were not used for a number of days
* (GermanBluefox) tab "Chat" in the instance settings to try the models; `chat` and `generate` return `tokensPerSecond`;
  `chatStart` and `chatResult` for clients that stop waiting after a while, like the browser after 30 seconds
* (GermanBluefox) option "Keep the default model loaded": the default model is loaded at the start and stays ready
* (GermanBluefox) the tab "General" shows the addresses of the Ollama API and of the OpenAI-compatible API

Older changes can be found in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 GermanBluefox <dogafox@gmail.com>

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