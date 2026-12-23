---
chapters: {"pages":{"en/adapterref/iobroker.mhi-wfrac/README.md":{"title":{"en":"ioBroker.mhi-wfrac"},"content":"en/adapterref/iobroker.mhi-wfrac/README.md"},"en/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md":{"title":{"en":"Local WF-RAC simulator"},"content":"en/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mhi-wfrac/tools/wfrac-simulator/README.md
title: Lokaler WF-RAC-Simulator
hash: oxSMxs1GyGdmVv1ORCWg9bm3Q+hc6XNxo9PD+zAii2o=
---
# Lokaler WF-RAC-Simulator

Ein reiner Entwicklungs-Simulator für HTTP/HTTPS-Geräte. Führen Sie mehrere Firmware-Profile parallel zu
ioBroker aus, ändern Sie deren Firmware während der Adapter läuft und reproduzieren Sie Ausfälle.
Er ist eigenständig und verwendet nur Node.js-Built-ins. Node.js 22 oder neuer ist erforderlich.
Nichts unter `tools/` ist im veröffentlichten Adapterpaket enthalten.

## Ausführung mit dem Devcontainer

Der Devcontainer startet alle drei Simulatoren automatisch. Nach einer Änderung der
Konfiguration führen Sie einmal **Dev Containers: Rebuild Container** aus. Der Ports-Tab von VS Code
zeigt beschriftete Einträge `wfrac-legacy`, `wfrac-v2` und `wfrac-zt`.

Um nur die Simulatoren manuell zu starten oder neu zu bauen, führen Sie auf dem **Host** im Repository-Stammverzeichnis aus:

```sh
docker compose -p iobrokermhi-wfrac_devcontainer -f .devcontainer/docker-compose.yml up -d --build wfrac-legacy wfrac-v2 wfrac-zt
```

Der oben genannte Projektname entspricht dem aktuellen Devcontainer dieses Repositorys. Dies verwendet dessen bestehendes Compose-Netzwerk. Fügen Sie in der Adapterkonfiguration
diese Hostnamen in der Spalte IP/Adresse hinzu (ohne Schema oder Port):

| Adresse in ioBroker | Anfangs-Firmware                       | Dashboard auf dem Host  |
| ------------------- | -------------------------------------- | ----------------------- |
| `wfrac-legacy`      | WF-RAC 010/131, HTTP, V1               | <http://localhost:8181> |
| `wfrac-v2`          | WF-RAC-HTTPS 033/222, HTTPS, V2        | <http://localhost:8182> |
| `wfrac-zt`          | WCBN4612L 054/999, Modell 3, HTTPS, V2 | <http://localhost:8183> |

Jede Einheit lauscht im Compose-Netzwerk auf dem Geräte-Port **51443**. Die Geräte-Ports
werden nicht auf den Host veröffentlicht; der Adapter innerhalb des Devcontainers kann sie direkt erreichen.
Dashboard-Ports sind nur am Loopback des Hosts gebunden. Innerhalb des Devcontainers lauten die Steuer-URLs
`http://wfrac-legacy:8181`, `http://wfrac-v2:8182` und
`http://wfrac-zt:8183`. Wenn Sie für den Devcontainer einen eigenen
Compose-Projektnamen verwenden, verwenden Sie beim Starten dieser Dienste denselben `-p NAME`,
damit sie dem gleichen Netzwerk beitreten.

Um nur die Simulator-Dienste zu stoppen und ioBroker zu erhalten:

```sh
docker compose -p iobrokermhi-wfrac_devcontainer -f .devcontainer/docker-compose.yml stop wfrac-legacy wfrac-v2 wfrac-zt
```

Nach Änderungen an den Simulator-Quellen führen Sie den Befehl `up -d --build` erneut aus.

## Direkte Ausführung mit Node.js

```sh
npm run simulator
```

Standardgerät: HTTPS auf `127.0.0.1:51443`, Profil `https-v1`.
Dashboard: <http://127.0.0.1:8080>. Konfigurieren Sie den Adapter mit `127.0.0.1`, falls er im
selben Netzwerk-Namespace läuft. Ein Host-Prozess und ein ioBroker-Container haben unterschiedliche Loopback-Schnittstellen;
verwenden Sie für den Devcontainer das Compose-Setup.

Optionale Umgebungsvariablen:

| Variable           | Standard                                          |
| ------------------ | ------------------------------------------------- |
| `SIM_PROFILE`      | `https-v1`                                        |
| `SIM_MAC`          | `020000000001` (12 Hex-Zeichen ohne Trennzeichen) |
| `SIM_HOST`         | `127.0.0.1`                                       |
| `SIM_DEVICE_PORT`  | `51443`                                           |
| `SIM_CONTROL_PORT` | `8080`                                            |

Zum Beispiel `SIM_PROFILE=wfrac-v1 SIM_CONTROL_PORT=8181 npm run simulator`.
Jede gleichzeitig betriebene Einheit benötigt eine eigene Geräte-IP/eigenen Container oder einen anderen Geräte-Port;
der Adapter selbst verwendet immer 51443.

## Profile und Protokollverhalten

| Profil     | Zweig        | Funk / MCU | Modell | Schreibzugriffe | Transport |
| ---------- | ------------ | ---------- | ------ | --------------- | --------- |
| `wfrac-v1` | WF-RAC       | 010 / 131  | 0      | V1              | HTTP      |
| `wfrac-v2` | WF-RAC       | 010 / 142  | 0      | V2              | HTTP      |
| `https-v1` | WF-RAC-HTTPS | 025 / 200  | 1      | V1              | HTTPS     |
| `https-v2` | WF-RAC-HTTPS | 033 / 222  | 1      | V2              | HTTPS     |
| `zt-v1`    | WCBN4612L    | 039 / 999  | 3      | V1              | HTTPS     |
| `zt-v2`    | WCBN4612L    | 054 / 999  | 3      | V2              | HTTPS     |

Profile deklarieren die erwarteten Schreib-API-Versionen ausdrücklich; der Simulator ruft den Versionserkenner
des Adapters nicht auf. Ältere Profile sind repräsentative Testkonfigurationen und keine Behauptung, dass jede aufgelistete
Kombination von echter Hardware erfasst wurde.

Unterstützte POST-Endpunkte unter `/beaver/command/`:

- `getDeviceInfo`: Identität; funktioniert ohne Kontoregistrierung.
- `getAirconStat`: Firmware, Kontoanzahl und ein gültiger Base64-Statusrahmen.
- `updateAccountInfo`, `deleteAccountInfo`: vierplätzige V1-Tabelle; V2 verwendet die MAC der Einheit.
- `setAirconStat`: erfordert eine Registrierung, wendet Befehlsflags an und gibt den aktualisierten Status zurück.

V2-Schreibzugriffe erfordern `apiVer: "2.0"`, die MAC als Operator-/Konto-ID und `opemode: 0`
für `setAirconStat`. Leseanfragen funktionieren weiterhin mit V1-Umschlägen. Eine falsche V1-Registrierung
auf V2 erhält Ergebnis 20. Statusschreibvorgänge im alten Format auf `https-v2` erhalten Ergebnis
2\. Antwort-Umschläge behalten `apiVer: "1.0"` bei.

Die Rahmenimplementierung ist unabhängig vom Adapter-Coder und prüft beide CRCs.
Leistung, Modus, Zieltemperatur, Lüftergeschwindigkeit und vertikale/horizontale Schwenkung werden modelliert.
Sensortemperaturen und Energieverbrauch liefern feste Basistelemetrie; es gibt kein thermisches Modell.

Protokollgrundlage: [blues-sechseck WF-RAC-Modulreferenz](https://github.com/blues-sechseck/Mitsubishi-WF-RAC-Integration/blob/main/docs/wf-rac-module-reference.md),
insbesondere die Kontoverwaltung V2. Dank an deren Autor für die Dokumentation des Protokolls.

## Steuerung und wiederholbare Szenarien

Das Dashboard steuert Ein-/Ausschaltung und Einstellungen, Firmware-Profil, Verfügbarkeit, das Löschen von Konten und
einmalige Ergebnisinjektion. Es zeigt die letzten 200 Anfragen einschließlich ihres Umschlags und des
zurückgegebenen Ergebnisses. Der Steuerserver bleibt verfügbar, wenn das Gerät offline ist.
Firmware-Wechsel behalten MAC, Einstellungen und Konten bei und heben die Schreibsperre auf.
Verwenden Sie Profilpaare desselben Zweigs, um ein tatsächliches Firmware-Upgrade nachzustellen. Ein Neustart des
Prozesses/Containers setzt den Simulator zurück; es gibt keine persistente Speicherung.

Steuer-Endpunkte auf dem konfigurierten Dashboard-Port (8080 eigenständig, 8181–8183 in Compose):

- `GET /api/status`: aktuelle Einstellungen, Profile, Konten und Anfrageprotokoll.
- `POST /api/control`: ändert die unten aufgeführten Felder.
- `POST /api/scenario`: plant `{ "steps": [...] }` relativ zum Zeitpunkt der Anfrage.
- `DELETE /api/scenario`: bricht ausstehende Szenarioschritte ab.

```sh
curl -X POST http://localhost:8181/api/control \
  -H 'Content-Type: application/json' \
  -d '{"availability":"refused"}'

curl -X POST http://localhost:8181/api/control \
  -H 'Content-Type: application/json' \
  -d '{"profile":"wfrac-v2","availability":"online"}'
```

Verfügbarkeitsmodi: `online`, `refused` (Listener geschlossen, aktive Sockets werden zerstört) und `timeout` (Anfragen werden angenommen, aber nie beantwortet, bis der Client ein Timeout auslöst).
Verwenden Sie **Delay next response** mit `15000` ms, um eine langsame, aber erfolgreiche Antwort mit dem 20-Sekunden-Timeout des Adapters zu testen, oder `25000` ms, um ein Timeout und Wiederholungsversuche auszulösen.
Die nächste eingehende Geräteanfrage verbraucht die Verzögerung (einschließlich einer Hintergrundabfrage).
Der Befehl wird sofort angewendet; nur seine Antwort wird verzögert. Ein durch Timeout abgebrochener Schreibvorgang kann daher trotzdem wirksam geworden sein. Das Protokoll zeigt `responseDelayMs` und `delivered`.
Jede simulierte Einheit hat eine einzige Warteschlange, die von allen Clients gemeinsam genutzt wird. Nach jeder abgeschlossenen oder getrennten Anfrage wartet sie eine Sekunde, bevor sie die nächste verarbeitet. Die Zeitsteuerung der Warteschlange erscheint im Protokoll als `startedAt` und `finishedAt`. Steuerungsanfragen verwenden einen separaten Server und werden durch die Geräte-Warteschlange nicht aufgehalten. Der Adapter erzwingt außerdem eine Pause von einer Sekunde zwischen seinen eigenen Anfragen an jede Einheit, einschließlich Initialisierung und direkter Befehlshilfen; Axios-Wiederholungen warten ohnehin mindestens drei Sekunden. Anfragen an andere Einheiten haben unabhängige Warteschlangen.

Weitere Steuerelemente: `nextResponseDelayMs` (0–120000, einmalig; 0 bricht ab), `state`, `nextResult` (nicht negative ganze Zahl, einmalig bei der nächsten Geräteanfrage; `null` bricht ab), `clearAccounts`, `clearLog` und `lockSeconds`.
Beispielzustand: `{ "state": { "power": true, "targetTemperature": 22.5 } }`.

Das Dashboard akzeptiert dieses Szenario direkt oder nimmt es, in `{ "steps": ... }` verpackt, per POST entgegen:

```json
[
    { "afterMs": 0, "control": { "profile": "https-v1", "availability": "online" } },
    { "afterMs": 20000, "control": { "availability": "refused" } },
    { "afterMs": 40000, "control": { "profile": "https-v2", "availability": "online" } }
]
```

Führen Sie es gegen `wfrac-v2` aus, um ein Upgrade von 025/200 auf 033/222 nachzustellen. Der Adapter sollte während des Ausfalls `online: false` / `unreachable: true` veröffentlichen, dann eine neue Firmware erkennen, sich mit V2 registrieren und die Steuerung wieder aufnehmen. Das Anfrageprotokoll macht den Ablauf nachvollziehbar. Berücksichtigen Sie das konfigurierte Abfrageintervall und die Verzögerungen der Axios-Wiederholungen.

## Tests und Grenzen

```sh
npm run test:integration:simulator
npm run check
npm run lint
```

Die eigenen Tests des Simulators befinden sich in `tools/wfrac-simulator/simulator.test.js`.
Adaptertests, die den Simulator verwenden, liegen unter `test/simulator/adapter.js`.
`npm run test:simulator` führt nur die Simulatortests und die Dashboard-Logik aus; `npm run test:integration:simulator` führt sowohl die Socket-Tests des Adapters als auch die des Simulators aus; `npm run test:integration` führt diese Suite vor den ioBroker-Startup-Tests aus. Die Suite benötigt etwa 40 Sekunden, einschließlich eines echten 20-sekündigen Client-Timeouts mit anschließendem Axios-Wiederholungsversuch. Sie prüft Frames mit dem Coder des Adapters, Registrierung, Upgrades, Erholung nach Timeout oder Verweigerung, fehlerhafte Anfragen, CRC-Ablehnung, Szenarien und die gemeinsam genutzte Anfragewarteschlange.
`npm run test:js` bleibt schnell und umfasst nur Unit-Tests und die Dashboard-Logik.

Dies ist ein Protokollsimulator, kein exakter Firmware-Emulator. Es werden kein mDNS, MQTT/Cloud, keine Wi-Fi-Provisionierung, kein physisches OTA und keine Eigenheiten älterer TLS-Implementierungen modelliert. Der Simulator reiht vollständige HTTP-Anfragen in die Warteschlange ein; ein inaktiver Socket, der keine Anfrage sendet, blockiert die Warteschlange bisher nicht.
Die Schreibsperre in V1 dauert 60 Sekunden; V2 verwendet das gemeldete Ein-Sekunden-Fenster als Simulationsentscheidung (eine clientübergreifende Sperre in V2 ist durch die Referenz nicht belegt). `lockSeconds: 0` deaktiviert das zeitgesteuerte Fenster für manuelle Tests. Die Ablehnung bei voller Tabelle verwendet Ergebnis 2 als Konvention des Simulators. Nicht alle modellspezifischen Befehlsfähigkeiten sind implementiert. Unbekannte Befehle werden abgelehnt.

Das HTTPS-Zertifikat und der Schlüssel in `certs/` sind öffentliche **Testfixtures** und dürfen niemals für ein echtes Gerät oder einen Produktivserver verwendet werden. Die Steuer-API hat keine Authentifizierung; betreiben Sie sie nur auf Loopback oder im privaten Entwicklungsnetz.