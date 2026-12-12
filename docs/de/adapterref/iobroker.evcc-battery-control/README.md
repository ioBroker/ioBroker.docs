---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.evcc-battery-control/README.md
title: ioBroker.evcc-battery-control
hash: //r9PTw1byAZkYa7YFbAcZVZ+dKvGvw1ly1WZzlWuwA=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.evcc-battery-control.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.evcc-battery-control.svg)
![Anzahl der Installationen](https://iobroker.live/badges/evcc-battery-control-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/evcc-battery-control-stable.svg)
![Testen und Release](https://github.com/Schimi1983/ioBroker.evcc-battery-control/workflows/Test%20and%20Release/badge.svg)
![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)

<img src="admin/evcc-battery-control.png" alt="Logo" width="100">

# ioBroker.evcc-battery-control

**🇩🇪 Deutsches Handbuch: [doc/de/README.md](https://github.com/Schimi1983/ioBroker.evcc-battery-control/blob/main/doc/de/README.md)**

Verbindet Ihre Hausbatterien mit [evcc](https://evcc.io) und hält die Leistung an Ihrem Netzzähler bei **0 W**: Wenn das Haus Strom aus dem Netz bezieht, entladen sich die Batterien; wenn Ihre Solaranlage ins Netz einspeist, werden sie geladen. Funktioniert mit einer oder mehreren Batterien, auch verschiedener Hersteller. evcc entscheidet, was die Batterien tun sollen (z. B. nachts günstig aus dem Netz laden, nicht entladen, während das Auto schnell lädt). Ohne evcc betreibt der Adapter eine reine Nulleinspeisung.

> ℹ️ Dies ist ein Community-Projekt, nicht Teil von evcc und nicht der [evcc-Adapter](https://github.com/Newan/ioBroker.evcc) (der die Ladepunkte und Fahrzeuge von evcc in ioBroker anzeigt).

> ⚠️ **Frühe Version (0.x).** Testen Sie sie, während Sie Ihre Anlage beobachten. Lassen Sie niemals zwei Steuerungen gleichzeitig auf dieselbe Batterie schreiben (z. B. diesen Adapter und die Automatisierung eines anderen Adapters oder eines Skripts).

> ⚠️ **Nutzung auf eigene Gefahr.** Der Adapter steuert das Laden und Entladen Ihrer Batterien. Es wird keine Gewährleistung übernommen und keine Haftung für Schäden an Batterien, Wechselrichtern oder anderen Geräten, für den Verlust einer Herstellergarantie, für Kosten (z. B. Strom aus dem Netz, entgangene Einspeisevergütung) oder für sonstige Folgen seiner Nutzung. Zendure, evcc und alle anderen Produktnamen gehören ihren jeweiligen Eigentümern; dieses Projekt ist mit ihnen nicht verbunden.

## Was Sie benötigen

- Ein **Netzzähler** in ioBroker, der die Leistung am Hausanschluss in Watt anzeigt: **positiv = Bezug aus dem Netz, negativ = Einspeisung** – z. B. ein Shelly 3EM, ein Tibber Pulse (lokal) oder ein Auslesekopf am Stromzähler (Adapter smartmeter).
- Eine oder mehrere **Batterien, deren Leistung sich in ioBroker einstellen lässt**, zum Beispiel:
  - **Zendure** (SolarFlow 2400 AC / AC+, 800 Pro, Hyper 2000 …) mit der offiziellen lokalen MQTT-Anbindung von Zendure: In der Zendure-App aktivieren Sie sie und lassen das Gerät auf einen MQTT-Broker in ioBroker zeigen (z. B. den MQTT-Adapter als Server). Keine Cloud, kein Zendure-Konto. Zendure kann diese Schnittstelle mit einem Firmware-Update ändern.
  - eine Batterie, die ein **anderer Adapter** bereits einbindet: zendure-solarflow, victron-gx oder Fronius GEN24 über den Adapter modbus,
  - **jede andere Batterie**, deren Ladezustand Sie auslesen und deren Leistung Sie in ioBroker setzen können.
- Optional: **evcc**, verbunden mit ioBroker über MQTT.

## Aufstellen

Installieren Sie den Adapter, **starten Sie die Instanz** und öffnen Sie deren Einstellungen. Gerätelisten und Suchschaltflächen funktionieren nur, während die Instanz läuft. Felder mit **ⓘ** zeigen eine Erklärung, wenn Sie den Mauszeiger darüber bewegen.

### 1. Allgemein: Netzzähler

Drücken Sie **Netzzähler suchen**. Der Zähler wird eingetragen, wenn er eindeutig ist: ein Tibber Pulse (lokale Daten im Tibberlink-Adapter aktiviert), ein Auslesekopf für intelligente Zähler oder ein einzelner Shelly 3EM. Bitte prüfen Sie, ob er den gesamten Hausanschluss misst. Andernfalls wählen Sie seinen Datenpunkt mit dem Objektbrowser aus. Wenn Ihr Zähler die Einspeisung als positiv anzeigt, aktivieren Sie **Vorzeichen umkehren**.

### 2. Batterien

Ein Eintrag pro Batterie – legen Sie ihn mit **+** an:

1. **Name**, z. B. `Garage`. Die Werte der Batterie erscheinen unter diesem Namen (`devices.Garage`).
2. **Gerätetyp** – wie die Batterie angeschlossen ist:

   | Gerätetyp                                      | Was Sie wählen / benötigen                                                                                                                                                                                                                                                                                                         |
   | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Zendure (lokales MQTT oder eigener Broker)     | das Gerät aus der Liste (Modell und Seriennummer); ein Gerät an einem eigenen Broker wird als „eigener Broker“ angezeigt, siehe [eigener MQTT-Broker](#zendure-on-an-own-mqtt-broker-experimental)                                                                                                                                 |
   | Zendure über den Adapter **zendure-solarflow** | das Gerät aus der Liste; schalten Sie die eigene Automatisierung dieses Adapters für das Gerät aus                                                                                                                                                                                                                                 |
   | Victron GX über den Adapter **victron-gx**     | das Gerät aus der Liste; ESS-Modus 3 (externe Steuerung), „Modbus-Steuerung“ in victron-gx aktiviert; einphasige Anlagen                                                                                                                                                                                                           |
   | Fronius GEN24 über den Adapter **modbus**      | das Gerät aus der Liste; Speichersteuerung aktiviert, Fronius-GEN24-Vorlage des Adapters modbus, `StorCtl_Mod` = 3; evcc darf diese Batterie nicht steuern. Die SunSpec-Skalierungsfaktoren (`…_SF`-Register) werden automatisch angewendet, wenn sie abgefragt werden; im Adapter modbus muss also kein Faktor eingetragen werden |
   | Andere – Datenpunkte selbst auswählen          | die Datenpunkte, siehe [Eigene Datenpunkte](#own-data-points)                                                                                                                                                                                                                                                                      |
   | Regelt sich selbst (nur beobachten)            | eine Batterie, die ihr eigener Wechselrichter bereits steuert, z. B. Fronius GEN24 mit BYD, gesteuert von evcc; siehe [Batterie, die sich selbst regelt](#battery-that-regulates-itself)                                                                                                                                           |

   Bei einem gerätespezifischen Eintrag aus einer Liste werden Datenpunkte, Vorzeichen und Einheiten für Sie ausgefüllt. Die Adaptervorlagen sind als _ungetestet_ gekennzeichnet, bis ein Nutzer mit dem jeweiligen Gerät sie bestätigt hat.
3. **Leistung und Kapazität:** maximale Lade-/Entladeleistung (Zendure: 0 = das, was das Gerät kann), **Kapazität** (nutzbar, z. B. `8.04` kWh – Komma oder Punkt), und für alle außer Zendure **min./max. Laden** in %.
4. **Priorität** (nur bei mehreren Batterien): Batterien mit _erste_ nehmen die Leistung zuerst, die nächsten bekommen nur, was übrig bleibt – z. B. wenn die erste voll oder leer ist. Alle gleich = nach Ladezustand ausgeglichen.
5. **Diese Batterie steuern:** Deaktivieren Sie das Feld, um eine Batterie unberührt zu lassen (z. B. für Wartungsarbeiten) – der Eintrag bleibt erhalten.

> Kommen Sie von 0.4.x? Ihre Einträge aus den alten Reitern „Zendure“ und „Andere Batterien“ werden beim ersten Start automatisch nach „Batterien“ verschoben – Namen und Werte bleiben gleich.

#### Zendure

- **IP-Adresse** (empfohlen): Der Adapter berücksichtigt dann eine in der Zendure-App gesenkte Ladeleistung (das Gerät meldet sie nicht über MQTT) und prüft direkt am Gerät, dass smartMode eingeschaltet bleibt. Meldet das Log HTTP 404, hat das Gerät keine lokale Schnittstelle – lassen Sie das Feld leer.
- Falls Ihr Gerät in der Liste fehlt, tragen Sie es von Hand ein als `<MQTT folder>.<serial number>`, z. B. `mqtt.0.Zendure.ABC123`.
- **smartMode** wird vom Adapter selbst eingeschaltet: Das Gerät hält die häufigen Änderungen in seinem Arbeitsspeicher und schont so seinen Flash-Speicher.
- **Geräte ohne smartMode** (ältere Modelle, z. B. Hyper 2000 oder ACE 1500) schreiben jeden Befehl in ihren Flash-Speicher. Der Adapter erkennt dies und sendet Befehle dann höchstens alle 20 s und nur bei Änderungen von 30 W oder mehr – die Regelung ist dadurch langsamer, ein Hinweis im Log informiert Sie darüber.
- **Was Sie zusätzlich sehen** unter `devices.<name>`: Modell und Firmware, Batteriezustand und verbleibende Zeit, wie vom Gerät gemeldet, kälteste/wärmste Batterie-Pack sowie die Differenz der Zellspannungen. Unter `devices.<name>.packs.<serial>` finden sich die Werte jedes Batterie-Packs. Diese Werte dienen nur der Information; die Regelung verwendet sie nicht.

#### Eigene Datenpunkte

| Feld                                       | Was einzutragen ist                                                                                                                                                                                                                     |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Anklagepunkt                               | Zustand mit dem Ladestand in %                                                                                                                                                                                                          |
| Steuerung über                             | **ein Sollwert (+/-)**: ein Wert in Watt, + Laden / − Entladen (Haken bei "Invertieren" setzen, wenn Ihr Gerät + für Entladen erwartet) – oder **Laden + Entladen**: je ein Wert                                                        |
| Gemessene Leistung                         | optional, aber empfohlen: ruhigere Regelung bei voller/leerer Batterie, und die Testschaltflächen können die Richtung prüfen                                                                                                            |
| Erweitert → Einheit des Sollwerts          | Watt oder **Prozent** einer Referenzleistung ("100 % entsprechen") – für Geräte, die Prozentwerte erwarten                                                                                                                              |
| Erweitert → erneut schreiben alle          | 0 = nur bei Änderungen; für Geräte, die nach einem Timeout auf ihre eigene Regelung zurückfallen, kürzer als dieses Timeout einstellen                                                                                                  |
| Erweitert → Richtung nur über 0 W wechseln | für Geräte mit einem Relais zwischen Laden und Entladen: Die Batterie geht zuerst auf 0 W, die neue Richtung wird übernommen, sobald die gemessene Leistung nahe 0 W liegt (wird für die Vorlage zendure-solarflow automatisch gesetzt) |

**Richtung testen** vor dem ersten Start (alle Typen außer Zendure): Schalten Sie die Regelung aus (`control.enabled` = false) und drücken Sie **Test: Laden 100 W** bzw. **Test: Entladen 100 W**. Die Batterie läuft 30 s lang mit 100 W und geht danach wieder auf 0 W zurück; der Adapter teilt Ihnen mit, ob sie in die richtige Richtung gelaufen ist oder ob Sie "Invertieren" setzen müssen. Speichern ist dafür nicht nötig.

#### Batterie, die sich selbst regelt

Für eine Hausbatterie, die bereits eine eigene Regelung besitzt (z. B. eine BYD an einem Fronius GEN24, oder eine Batterie, die evcc direkt steuert), neben einer Batterie, die der Adapter steuert (z. B. eine Zendure). Der Adapter schreibt **niemals** an diese Batterie – er liest sie nur aus und entscheidet, wann die anderen Batterien arbeiten dürfen:

- Die anderen Batterien **laden** nur, wenn diese Batterie (nahezu) voll ist – **Andere Batterien laden ab** (Standard 95 %).
- Sie **entladen** nur, wenn diese Batterie (nahezu) leer ist – **Andere Batterien entladen bei** (Standard 10 %). Tragen Sie die im Wechselrichter eingestellte Mindestladung ein oder einen Wert knapp darüber.
- **Hysterese** (Standard 3 %) verhindert, dass sie ständig um diese Werte herum ein- und ausschalten.
- Zwischen diesen Werten arbeitet die Hausbatterie vollständig selbstständig und die anderen Batterien bleiben auf 0 W.
- Energie wird nie von einer Batterie in die andere verschoben: Während diese Batterie entlädt, laden die anderen nicht, und umgekehrt. Tragen Sie dafür ihre **gemessene Leistung** ein (ein Wert +/− oder je ein Wert für Laden und Entladen).
- Fehlen ihre Werte oder verliert ihr Adapter die Verbindung, gehen die anderen Batterien auf 0 W.
- Ein fester evcc-Modus (Laden aus dem Netz, Halten …) gilt in jedem Fall auch für die anderen Batterien.

| Feld               | Was einzutragen ist                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Anklagepunkt       | ihr Ladestand in %. Beim Modbus-Adapter und einem Fronius GEN24 (`ChaState`) wird der Skalierungsfaktor `ChaState_SF` automatisch angewendet, sofern er abgefragt wird                       |
| Gemessene Leistung | dringend empfohlen: + Laden / − Entladen (Haken bei "Invertieren" setzen, wenn es umgekehrt ist), oder – wenn **Leistung kommt als** "zwei Datenpunkte" – je ein Wert für Laden und Entladen |

Benötigt mindestens eine Batterie, die der Adapter steuert. Der Selbsttest ist nicht möglich, solange eine solche Batterie eingerichtet ist, und die Testschaltflächen existieren für sie nicht.

### 3. evcc (optional)

Setzen Sie den Haken bei **evcc verwenden** und wählen Sie evcc und dessen Batterie aus den Listen. Was evcc benötigt, ist unter [evcc](#evcc) beschrieben.

### 4. Speichern

Das Log zeigt, welche Batterien gefunden wurden und was die Regelung tut. Messen Sie danach jede Batterie einmal aus (siehe [Selbsttest](#self-test)).

## Alltägliche Nutzung

Alle Werte finden Sie im Objektbaum unter `evcc-battery-control.0`:

| Zustand                            | Bedeutung                                                                                                                                                                                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `control.enabled`                  | Regelung ein-/ausschalten. Aus = alle Batterien gehen auf 0 W                                                                                                                                           |
| `control.followOptimizer`          | den Vorschlägen des evcc-Optimierers folgen (aus = nur Nulleinspeisung)                                                                                                                                 |
| `control.externalStop`             | durch einen [externen Watchdog](#external-watchdog-optional) auf `true` gesetzt: Alle Batterien gehen auf 0 W und bleiben dort, bis Sie den Wert wieder auf `false` setzen (auch nach einem Neustart)   |
| `control.switchThreshold`          | Mindestleistung pro Batterie für einen Wechsel zwischen Laden und Entladen (schützt das Relais), Standard 100 W                                                                                         |
| `status.info`                      | was die Regelung gerade tut, in Klartext                                                                                                                                                                |
| `status.power`                     | Leistung aller Batterien zusammen (+ Laden / − Entladen)                                                                                                                                                |
| `status.grid`                      | Netzleistung, mit der die Regelung arbeitet (+ Bezug / − Einspeisung)                                                                                                                                   |
| `status.gridSensor`                | `OK` oder warum dem Netzzähler im Moment nicht vertraut wird                                                                                                                                            |
| `devices.<name>.*`                 | Leistung, Ladestand, Status und Grenzwerte je Batterie                                                                                                                                                  |
| `devices.<name>.test.start`        | diese Batterie ausmessen (siehe [Selbsttest](#self-test))                                                                                                                                               |
| `status.tuning`                    | woher die Regelungseinstellungen stammen (Selbsttest oder Einstellungen)                                                                                                                                |
| `info.heartbeat` / `info.failsafe` | Zeitpunkt des letzten Regelzyklus (etwa alle 10 s, solange der Adapter regelt) und die MQTT-Nachrichten, die alle Batterien auf 0 W setzen – für einen [externen Watchdog](#external-watchdog-optional) |
| `devices.<name>.capacity`          | Kapazität aus den Einstellungen (kWh)                                                                                                                                                                   |

`<name>` ist der Name der Batterie aus den Einstellungen. Im Objektbaum enthält er nur Buchstaben, Ziffern, `_` und `-`; Umlaute und andere Sonderzeichen werden ersetzt (`Küche oben` → `Kueche_oben`). Batterien, die mit Version 0.5.3 oder älter angelegt wurden, behalten ihre ID.

### Sicherheit

- Liefert der Netzzähler keine Werte mehr (oder unplausible), werden die Batterien auf 0 W gesetzt, bis er wieder funktioniert.
- Sendet evcc 5 Minuten lang keine Daten, werden seine Befehle ignoriert (kein endloses Laden aus dem Netz).
- Wenn der Adapter gestoppt wird, werden alle Batterien auf 0 W gesetzt.
- Ein Zendure-Gerät wechselt nur dann zwischen Laden und Entladen, wenn es ohne Last läuft (das schützt das Relais); dasselbe gilt für andere Batterien mit "Richtungswechsel nur über 0 W". Kleine Richtungswechsel (unterhalb von `control.switchThreshold`) werden bei allen Batterien zurückgehalten.
- Bei getrennten Sollwerten für Laden und Entladen wird die nicht benutzte Richtung auf 0 W gesetzt und bestätigt, bevor die andere geschrieben wird.
- Das Log warnt, wenn die Regelung oszilliert oder eine Batterie deutlich langsamer reagiert als beim Selbsttest. Die Abstimmung wird dabei nicht automatisch geändert - wiederholen Sie in diesem Fall den Selbsttest.
- Diese Schutzmechanismen verringern die Risiken, können sie aber nicht ausschließen - die Nutzung erfolgt auf eigene Gefahr (siehe den Hinweis oben).

### Externer Watchdog (optional)

Wenn ioBroker hart abstürzt oder das Netzwerk ausfällt, kann der Adapter die Batterien nicht mehr auf 0 W setzen, und z. B. ein Zendure behält den letzten Befehl bei. Wenn Ihr MQTT-Broker **außerhalb von ioBroker** läuft (z. B. Mosquitto oder EMQX auf einem anderen Server), kann ein kleiner Watchdog dort übernehmen. Der Adapter stellt dafür zwei Datenpunkte bereit - lassen Sie Ihren MQTT-Adapter beide (retained) veröffentlichen:

- `info.heartbeat`: Zeitpunkt des letzten Regelzyklus (ms seit 1970), wird etwa alle 10 s aktualisiert, solange der Adapter die Batterien regelt.
- `info.failsafe`: Die MQTT-Nachrichten, die **alle** Batterien auf 0 W setzen (`mqtt`), sowie die Batterien, die nicht über MQTT erreichbar sind (`other`, mit `revertsByItself` = das Gerät fällt nach einem Timeout auf seine eigene Regelung zurück, z. B. Fronius GEN24). Er wird aus allen konfigurierten Batterien aufgebaut, neue Batterien werden also automatisch berücksichtigt.

Der Watchdog kann außerdem `true` auf `control/externalStop` veröffentlichen (lassen Sie Ihren MQTT-Adapter diesen abonnieren): Der Adapter hält dann alle Batterien auf 0 W, auch nachdem ioBroker wieder läuft, bis Sie den Datenpunkt wieder auf `false` setzen.

Nur Batterien, deren Sollwerte zu einer MQTT-Adapter-Instanz gehören (z. B. Zendure), können erreicht werden; Batterien anderer Adapter (Modbus, victron-gx ...) benötigen einen eigenen Schutz. Beispiel (Bash mit mosquitto-clients und jq; das Topic-Präfix hängt von Ihrem MQTT-Adapter ab, die Uhren beider Server müssen synchron sein):

```bash
#!/bin/bash
BROKER=192.168.1.10                       # broker the batteries are connected to
PREFIX=evcc-battery-control/0             # as published by your MQTT adapter
while true; do
  hb=$(mosquitto_sub -h "$BROKER" -t "$PREFIX/info/heartbeat" -C 1 -W 20 2>/dev/null)
  fs=$(mosquitto_sub -h "$BROKER" -t "$PREFIX/info/failsafe" -C 1 -W 5 2>/dev/null) && [ -n "$fs" ] && plan=$fs
  if [ $(( $(date +%s%3N) - ${hb:-0} )) -gt 60000 ] && [ -n "$plan" ]; then
    echo "$plan" | jq -r '.mqtt[] | "\(.topic)\t\(.payload)"' |
      while IFS=$'\t' read -r topic payload; do mosquitto_pub -h "$BROKER" -t "$topic" -m "$payload"; done
  fi
  sleep 10
done
```

## Selbsttest

Jede Batterie reagiert mit einer anderen Verzögerung - ein lokales Gerät innerhalb weniger Sekunden, eine über eine Cloud gesteuerte Batterie deutlich langsamer. Der Selbsttest misst dies, anschließend richtet der Adapter die Regelung auf die **langsamste** Batterie ein, damit sie nicht oszilliert.

1. Wählen Sie einen ruhigen Moment: kein Kochen, Waschen oder Laden des Autos. Wenn evcc die Batterie in einem festen Modus hält (z. B. hold), schalten Sie `control.followOptimizer` für den Test aus und danach wieder ein.
2. Drücken Sie `devices.<name>.test.start` (eine Batterie nach der anderen).
3. Die Batterie lädt und entlädt sich einige Male mit einer kleinen Leistung (bis zu 400 W, höchstens die Hälfte dessen, was sie leisten kann); die anderen Batterien behalten ihre Leistung. Dies dauert etwa 5-10 Minuten. `devices.<name>.test.state` zeigt den Fortschritt an.
4. Die Ergebnisse stehen in `devices.<name>.test.*`. Sobald **alle** Batterien gemessen sind, verwendet die Regelung sie automatisch (`status.tuning`). Löschen Sie diesen Ordner nicht: Ohne die Ergebnisse greift die Regelung auf den Wert aus den Einstellungen zurück.

| Ergebnis       | Bedeutung                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `deadTime`     | Sekunden, bis das Messgerät die erste Reaktion zeigt                                                                                                    |
| `responseTime` | Sekunden, bis das Messgerät etwa zwei Drittel zeigt - die Regelung wird mit diesem Wert abgestimmt                                                      |
| `settleTime`   | Sekunden, bis 90 % erreicht sind                                                                                                                        |
| `gain`         | Welcher Anteil der angeforderten Leistung am Messgerät ankommt (etwa 100 % ist richtig; deutlich weniger: Grenzwerte, Einheiten oder Vorzeichen prüfen) |

Der Test stoppt von selbst, wenn ein Verbraucher mehrfach einschaltet, das Netzmessgerät nicht plausibel ist, evcc einen festen Modus anfordert oder die Regelung ausgeschaltet wird. `devices.<name>.test.stop` stoppt ihn manuell. Wiederholen Sie den Test nach einem Firmware-Update oder wenn Sie das Netzmessgerät wechseln.

## evcc

Bei evcc folgen die Batterien den Batteriemodi von evcc:

| evcc-Modus    | Was die Batterien tun                                                                           |
| ------------- | ----------------------------------------------------------------------------------------------- |
| Normal        | Nulleinspeisung; mit dem Optimierer auch dessen Plan ("X W laden, Rest einspeisen")             |
| holddischarge | kein Entladen, Überschuss wird weiterhin geladen                                                |
| charge        | Laden aus dem Netz (mit der vom Optimierer geplanten Leistung, andernfalls mit voller Leistung) |
| holdcharge    | kein Laden, der Hausverbrauch wird weiterhin gedeckt                                            |
| discharge     | Entladen ins Netz (das Gerät muss die Rückspeisung erlauben)                                    |

Der Adapter zeigt evcc alle Batterien als **eine** Batterie (`evcc-battery-control.0.evcc.*`): Leistungen und Kapazitäten werden addiert, der Ladestand ist der nach Kapazität gewichtete Mittelwert (solange eine Kapazität fehlt, zählen alle gleich). Lassen Sie Ihren MQTT-Adapter die Datenpunkte von `evcc-battery-control.0.*` veröffentlichen und fügen Sie in evcc ein Batteriemessgerät hinzu, zum Beispiel:

```yaml
meters:
  - name: home_battery
    type: custom
    usage: battery
    power:
      source: mqtt
      topic: evcc-battery-control/0/evcc/power
    soc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/soc
    capacity: 5.76 # kWh, see evcc-battery-control.0.evcc.capacity
    minsoc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/minSoc
    maxsoc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/maxSoc
    batterymode:
      source: mqtt
      topic: evcc-battery-control/0/control/evccMode
    batterymodes: [normal, hold, charge, holdcharge, discharge]
```

Eine [Batterie, die sich selbst regelt](#battery-that-regulates-itself), gehört nicht zu dieser Batterie: evcc liest sie selbst aus (z. B. ein Fronius GEN24 mit BYD als eigenem Messgerät), sodass nichts doppelt gezählt wird und evcc sie wie bisher regelt.

Die Topics hängen von den Einstellungen Ihres MQTT-Adapters ab. `batterymodes` teilt evcc mit, welche Modi die Batterie anbietet (nötig für einen MQTT-Batteriemodus, siehe die [evcc-Dokumentation](https://docs.evcc.io/en/user-defined-devices)). Entfernen Sie `discharge`, wenn Ihr Gerät nicht ins Netz einspeisen darf.

Weitere Werte für evcc: `evcc.maxChargePower`, `evcc.maxDischargePower`, `evcc.minSoc`, `evcc.maxSoc`, `evcc.pvPower`.

## Experteneinstellungen

Meist müssen Sie nichts ändern: Nach dem Selbsttest stimmt sich die Regelung selbst ab ("Automatisch abstimmen", standardmäßig aktiviert). Die Standardwerte (KP 0,3, KI 0,1, Totband 15 W, Zyklus 2 s) wurden mit Zendure-Geräten und einem Shelly 3EM getestet, wo es 5-6 s von einem Befehl bis zur Anzeige im Messgerät dauert.

### Zendure an einem eigenen MQTT-Broker (experimentell)

Anstatt des offiziellen lokalen MQTT von Zendure (in der App aktiviert) kann ein Zendure-Gerät auch an einen eigenen MQTT-Broker (z. B. Mosquitto) melden, der die Zendure-Cloud ersetzt. Diese Methode wurde von **maxclaudi** entwickelt - vielen Dank, dass Sie sie geteilt haben! Hintergründe, sein zURLtool und die ESP-Bridge finden Sie im [Thread von maxclaudi im ioBroker-Forum](https://forum.iobroker.net/topic/82263).

> ⚠️ Die Umstellung eines Geräts auf einen eigenen Broker wird von Zendure nicht unterstützt: Die Garantie kann verloren gehen, und die App sowie Firmware-Updates über die Cloud funktionieren nicht mehr. Führen Sie dies nur durch, wenn Sie wissen, wie Sie wieder zurückwechseln können.

1. Betreiben Sie einen MQTT-Broker, z. B. Mosquitto.
2. Stellen Sie das Gerät auf diesen Broker um (mit zURLtool oder der ESP-Bridge, siehe Thread).
3. Fügen Sie eine Instanz des MQTT-Adapters als **Client** zu diesem Broker hinzu und lassen Sie sie `/<productKey>/<deviceId>/#` abonnieren.
4. Sobald das Gerät meldet, erscheint es in der Geräteliste des Typs "Zendure (lokales MQTT oder eigener Broker)" als "eigener Broker". Wählen Sie es wie jedes andere Zendure-Gerät aus.
5. Aktivieren Sie im Tab **Experte** die Option **Zendure-Geräte an einem eigenen MQTT-Broker** und wählen Sie Ihr **Land** aus: Das Gerät benötigt den Netzstandard Ihres Landes.

Dort können Sie außerdem die kleinste Ladeleistung festlegen (0 oder mindestens dieser Wert wird gesendet, Standard 50 W) sowie die Schrittweiten für Laden und Entladen (Standard 50 und 10 W; das ace 1500 benötigt Ladeschritte von 100 W). Unterhalb von 100 W akzeptiert das Gerät bei der Entladung nur die Werte 30, 60, 90 und 100 W - der Adapter verwendet diese automatisch. Der Adapter startet die regelmäßigen Meldungen des Geräts, fragt alle 15 Minuten sämtliche Werte ab, übermittelt dem Gerät die Uhrzeit (es besitzt keine eigene Uhr) und schaltet den smartMode ein. Diese Verbindung ist neu und bisher nur an wenigen Geräten getestet. Bitte melden Sie Probleme in den GitHub-Issues.

**Werte und Einstellungen des Geräts:** Alle Werte, die das Gerät meldet, erscheinen unter `devices.<name>.properties` und werden so benannt, wie das Gerät sie sendet. Unter `devices.<name>.control` können Sie Einstellungen ändern, etwa das Lade- bzw. Entladelimit (`minSoc`, `socSet`), die maximale Leistung, die Lampe oder den Lüfter. `acMode`, `inputLimit`, `outputLimit` und `setAutoInputOutputLimit` (− Laden / + Entladen) funktionieren nur, wenn die Steuerung ausgeschaltet ist (`control.enabled` = false). Andernfalls würden zwei Steuerungen auf einen Akku wirken. smartMode und Land werden nur unter `properties` angezeigt und lassen sich hier nicht ändern.

## Unterstützung

Der Adapter ist und bleibt kostenlos. Wenn er Ihnen nützlich ist und Sie sich bedanken möchten, können Sie die Entwicklung unterstützen:

Fehlerberichte und Ideen in den [Issues](https://github.com/Schimi1983/ioBroker.evcc-battery-control/issues) sind genauso hilfreich.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.1 (2026-12-10)

- (Schimi1983) Settings of a battery that regulates itself: own switch "Take this battery into account" instead of "Control this battery", and the hint about the self test now names the correct tab ("Expert").

### 0.6.0 (2026-12-10)

- (Schimi1983) New device type "Regulates itself (only observe)" for a house battery with its own control (e.g. Fronius GEN24 with BYD controlled by evcc): the other batteries charge only when it is full and discharge only when it is empty, with hysteresis, and never move energy between the batteries. It is not part of the evcc battery of the adapter, so nothing is counted twice ([#2](https://github.com/Schimi1983/ioBroker.evcc-battery-control/issues/2)).
- (Schimi1983) New state `control.externalStop`: an external watchdog can stop all batteries until the state is reset.

### 0.5.4 (2026-12-10)

- (Schimi1983) Fixed: Fronius GEN24 template ignored the SunSpec scale factors - with the raw modbus values (e.g. `ChaState` 790 = 7.9 %, `InWRte` 10000 = 100 %) the state of charge and the setpoints were wrong by a factor of 100. The `…_SF` registers are now applied unless a factor is already entered in the modbus adapter.
- (Schimi1983) Battery names in object ids now only use letters, digits, `_` and `-` (umlauts and other special characters are replaced, e.g. `Küche` → `Kueche`), so the ids stay valid in future ioBroker versions. Batteries that already exist keep their ids, so scripts and history keep working.

### 0.5.3 (2026-12-08)

- (Schimi1983) Oscillation warning: swings that the house load explains (e.g. an induction hob pulsing) no longer count - it warned in the field while the control was only following the load.

### 0.5.2 (2026-12-08)

- (Schimi1983) External watchdog: `info.heartbeat` (time of the last control cycle) and `info.failsafe` (MQTT messages that set every battery to 0 W, built from all battery types), with an example in the README.
- (Schimi1983) Fronius GEN24 template: warning when the revert timeout `InOutWRte_RvrtTms` is 0.

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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