---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.hass/README.md
title: ioBroker.hass
hash: euTDWOC/nX4y9FekfyXy4HNo3CA1S9NBf9Wv2j7gP6c=
---
![Logo](../../../en/adapterref/iobroker.hass/admin/hass.svg)

![Anzahl der Installationen](https://iobroker.live/badges/hass-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.hass.svg)
![Testen und Release](https://github.com/ioBroker/ioBroker.hass/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/hass/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.hass.svg)

# ioBroker.hass

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Dieser Adapter ermöglicht die Verbindung von Home Assistant mit ioBroker.

## Verwendung

Erstellen Sie in HASS ein Langzeittoken und verwenden Sie es als Passwort (kopieren Sie es auch in das Wiederholungsfeld).

Anschließend sollten alle Attribute aller Geräte ausgelesen werden. Dienste können steuerbar sein (z. B. „turn\_on“). Zur Steuerung von Diensten haben Sie zwei Möglichkeiten:

### Legen Sie einen direkten Wert fest.

Setzen Sie den Status auf einen Wert namens ack=false, der kein String ist (z. B. Boolean true). Dann wird der Befehl auch in HASS ohne zusätzliche Dienstdaten ausgelöst. Dies funktioniert nur, wenn der Dienst genau ein zu sendendes Feld hat – in diesem Fall wird der Wert als dieses Feld gesendet! Hat der Dienst mehrere Felder, finden Sie im Log eine Warnung mit weiteren Details zu den möglichen Feldern.

```
Please make sure to provide a stringified JSON as value to set relevant fields! Please refer to the Readme for details!
Allowed field keys are: temperature, target_temp_high, target_temp_low, hvac_mode
```

### Legen Sie einen JSON-String fest, um ein oder mehrere Felder anzugeben.

Setzen Sie den Status auf einen String-Wert ack=false, der ein serialisiertes JSON-Objekt ist, um den Dienst aufzurufen und das JSON-Objekt als Dienstdaten zu verwenden.

Für die letzte Option bei light.turn\_off mit z.B. `{"transition":10,"flash":"short"}` Diese beiden Servicedaten werden mit dem Aufruf an HASS gesendet. Die verfügbaren Felder mit ihren genauen Datendefinitionen finden Sie in der JSON-Definition des ioBroker-Objekts. `native` Der Abschnitt "Felder" würde im obigen Beispiel wie folgt aussehen:

```json5
{
    // ...
    native: {
        "fields": {
            "transition": {
                "name": "Transition",
                "description": "Duration it takes to get to next state.",
                "selector": {
                    "number": {
                        "min": 0,
                        "max": 300,
                        "unit_of_measurement": "seconds"
                    }
                }
            },
            "flash": {
                "name": "Flash",
                "description": "If the light should flash.",
                "advanced": true,
                "selector": {
                    "select": {
                        "options": [
                            "long",
                            "short"
                        ]
                    }
                }
            }
        },
        "entity_id": "light.mi_control_hub_light",
        "attr": "turn_off",
        "type": "light"
    }
    //...
}
```

Für einige Dienste wie set\_speed ist es erforderlich, sie mit einem JSON-Objekt aufzurufen, wie zum Beispiel `{speed: "high"}` Im Allgemeinen müssen die erforderlichen Werte bereitgestellt werden. In diesem Fall sieht die Felddefinition beispielsweise so aus:

```json5
{
    //...
    native: {
        "fields": {
            "speed": {
                "name": "Speed",
                "description": "Speed setting.",
                "required": true,
                "example": "low",
                "selector": {
                    "text": null
                }
            }
        }
        // ...
    }
    // ...
}
```

## Konfiguration

Es gibt einen guten Artikel über diesen Zusammenhang.

Bitte schauen Sie hier nach: <https://www.smarthomejetzt.de/mit-iobroker-auf-eine-home-assistant-hass-io-installation-und-die-geraete-zugreifen/>

**Leider nur auf Deutsch, aber [Google Translate funktioniert recht gut.](https://translate.google.com/translate?hl=en\&sl=de\&tl=en\&u=https%3A%2F%2Fwww.smarthomejetzt.de%2Fmit-iobroker-auf-eine-home-assistant-hass-io-installation-und-die-geraete-zugreifen%2F)**

### Sichere Verbindung (wss)

Aktivieren Sie **Secure**, wenn Home Assistant über HTTPS erreichbar ist. Verwendet Home Assistant ein selbstsigniertes Zertifikat oder ein Zertifikat Ihrer eigenen (privaten) CA, schlägt die Verbindung mit `self-signed certificate` oder `self-signed certificate in certificate chain` fehl. In diesem Fall können Sie entweder

- aktivieren Sie **Ignore certificate errors**. Das Zertifikat von Home Assistant wird dann überhaupt nicht geprüft. Verwenden Sie diese Option daher nur in vertrauenswürdigen Netzwerken, oder
- die Zertifikatsprüfung beibehalten und Node.js dem CA-Speicher Ihres Betriebssystems vertrauen lassen (dort, wo Ihre eigene CA installiert ist): `iobroker object extend system.adapter.hass.0 '{"common":{"nodeProcessParams":["--use-system-ca"]}}'`

## Entitätsausschlussfilter

Optional kann eingeschränkt werden, welche Home Assistant-Entitäten mit ioBroker synchronisiert werden.

Jede nicht leere Zeile ohne Kommentar im Feld **„Ausschlussmuster“** ist ein Glob (nur `*` ist ein Platzhalter und entspricht jeder beliebigen Zeichenfolge, einschließlich `.` Die Übereinstimmung unterscheidet zwischen Groß- und Kleinschreibung und ist an die vollständige ID gebunden. Es gibt zwei Arten von Mustern:

- **Entitätsmuster** (alle Muster, die nicht mit beginnen) `entities.`) werden mit dem vollständigen `entity_id` (z.B `switch.living_room`) nur.
- **Objektpfadmuster** beginnen mit `entities.` und werden mit der ioBroker-Objekt-ID ohne Instanzpräfix abgeglichen (z. B. `entities.sensor.living_room_temperature.device_class` Das Instanzpräfix kann enthalten sein (z. B. `hass.0.entities.…` Daher funktionieren auch IDs, die aus dem Objektbrowser kopiert wurden.

Eine Entität, die einem Entitätsmuster entspricht oder deren Kanal `entities.<entity_id>` entspricht einem Objektpfadmuster, ist:

- wird übersprungen, wenn Objekte erstellt oder aktualisiert werden (erste Synchronisierung und erneute Synchronisierungen).
- Wird bei Zustandsänderungen in HASS ignoriert (es werden keine Zustandsschreibvorgänge in ioBroker ausgelöst)

Einzelne Status-, Attribut- oder Serviceobjekte, die einem Objektpfadmuster entsprechen, werden einzeln übersprungen. Dies kann verwendet werden, um irrelevante Attribute wie beispielsweise … zu entfernen. `device_class` oder `state_class` ohne den Sensor selbst zu verlieren. Entitätsmuster stimmen niemals mit Objektpfaden überein: `*battery*` Entfernt Batterieeinheiten, aber nicht die `battery_level` Attribut anderer Entitäten.

Zeilen, die mit beginnen `#` werden als Kommentare behandelt.

Beispiele:

```
# Drop every entity whose name starts with `iob_`, regardless of domain:
*.iob_*

# Drop sensors only:
sensor.iob_*

# Drop a whole ioBroker object subtree:
entities.device_tracker.*

# Drop noisy attributes from all synced entities while keeping the main state:
entities.*.*.device_class
entities.*.*.state_class
```

Aktivieren Sie die **Option „Ausführliche Filterprotokollierung“** , um alle ausgeschlossenen Elemente zu protokollieren. `entity_id` einzeln während der ersten Synchronisierung (erfordert Adapter-Protokollierungsstufe) `info` oder `debug` Bei nachfolgenden Synchronisierungen wird nur die Gesamtzahl ausgegeben, um das Protokoll übersichtlich zu halten.

Eine leere Musterliste führt dazu, dass sich der Adapter genauso verhält wie in früheren Versionen.

## Große Anlagen

Der js-controller gibt eine Warnung aus, wenn eine Adapterinstanz mehr Objekte enthält als das festgelegte Warnlimit (standardmäßig 5000). Da eine Home Assistant-Installation dieses Limit leicht überschreiten kann, ist im Adapter standardmäßig ein Limit von 30000 festgelegt (js-controller >= 7.1.2). Sollte die Warnung weiterhin für eine bestehende Instanz angezeigt werden, erhöhen Sie den Wert von `system.adapter.hass.<instance>.objectsWarnLimit` oder die Anzahl der Objekte mit Objektpfadmustern reduzieren (siehe oben).

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
<!--
	### **WORK IN PROGRESS**
-->
### 2.3.1 (2026-11-30)
* (@GermanBluefox) The port of Home Assistant (`native.port`) is no longer listed by js-controller 8 as a port used by the instance (`common.declareUsedResources: false`)

### 2.3.0 (2026-11-24)
* (GermanBluefox) Do not show the misleading 'Allowed field keys' hint for services without fields (#79)
* (GermanBluefox) Added the option "Ignore certificate errors" to connect to Home Assistant with a self-signed certificate (#88)
* (GermanBluefox) Fixed the issues reported by the repository checker (#217)

### 2.2.1 (2026-11-18)
* (GermanBluefox) Avoid unhandled promise rejections (DB closed) during shutdown (#184)

### 2.2.0 (2026-11-15)
- (@GermanBluefox) State changes received during a resync or after a reconnect are no longer overwritten by the older snapshot
- (@GermanBluefox) An invalid access token stops the connection attempts instead of retrying every 3 seconds
- (@GermanBluefox) Requests pending when the connection is lost now fail with "connection lost" instead of never being answered

### 2.1.2 (2026-10-13)
- (@GermanBluefox) Fixed the build: 2.1.1 was not published to npm

Older changes can be found in CHANGELOG_OLD.md.

## License

The MIT License (MIT)

Copyright (c) 2018-2026 bluefox <dogafox@gmail.com>

See [LICENSE](https://github.com/ioBroker/ioBroker.hass/blob/master/LICENSE).