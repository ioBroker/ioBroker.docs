---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ble/README.md
title: ioBroker.ble
hash: OHUx6n6Bb8BqveH1VzQRX0Q4KGM4k7GXkWaq4xt+fGk=
---
![Testen und Veröffentlichen](https://github.com/iobroker-community-adapters/ioBroker.ble/actions/workflows/test-and-release.yml/badge.svg)
![Anzahl der Installationen](https://iobroker.live/badges/ble-stable.svg?break_cache=1)

<img src="admin/ble.png" height="48" />

# ioBroker.ble

Überwachen Sie Bluetooth Low Energy (BLE)-Beacons und protokollieren Sie deren Informationen. Aktuell werden nur die Daten der _beworbenen_ Dienste aufgezeichnet. Mit der nRF Connect App (Dienstdaten-UUIDs) können Sie die beworbenen Dienste überwachen. Das Verbinden und Lesen/Schreiben von Dienstmerkmalen wird in einer zukünftigen Version unterstützt.

## Installation

Dieser Adapter benötigt zusätzliche Bibliotheken zum Kompilieren. Ausführliche Anweisungen finden Sie unter <https://github.com/sandeepmistry/noble#prerequisites> . Auf Raspberry Pi und ähnlichen Geräten sollte dies funktionieren: `sudo apt-get install bluetooth bluez libbluetooth-dev libudev-dev libcap2-bin`

Wenn der Adapter startet, aber keine Verbindung zu Ihrem Bluetooth-Gerät herstellt, überprüfen Sie bitte Folgendes: `info.driverState` Status in ioBroker. Wenn es so ist `unauthorized` Du musst geben `node` zusätzliche Berechtigungen. Unter Linux ist dies ganz einfach wie

```bash
sudo setcap cap_net_raw+eip $(eval readlink -f `which node`)
```

was erfordert `libcap2-bin` muss installiert werden.

### Aufbauend auf dem Quellcode

Das kompilierte `build/`-Verzeichnis wird nicht in Git verfolgt. Erstellen Sie den Adapter aus einem Quellcode-Checkout mit `npm ci`, gefolgt von `npm run build`. Veröffentlichte npm-Pakete enthalten die kompilierten Dateien; die direkte Installation von GitHub ist mit `common.nogit` deaktiviert.

## Konfiguration

Wählen Sie zuerst die **Bluetooth-Quelle** aus, von der die BLE-Advertisements stammen:

- **Bluetooth-Adapter dieses Hosts**: Der Adapter scannt selbst. Wählen Sie den **Bluetooth-Adapter** (Dongle) in der Liste aus: Sie zeigt den Namen, die MAC-Adresse und den Bus (USB/UART) jedes Adapters an und markiert einen Adapter, den bereits eine andere Instanz verwendet (⚠, benötigt js-controller 8). Der Adapter wird anhand seiner MAC-Adresse gespeichert, die - anders als die Nummer `hciX` - nach einem Neustart nicht wechselt. Der Adapter meldet den verwendeten Bluetooth-Adapter an js-controller 8, der warnt, wenn er doppelt verwendet wird.
- **Geteilt mit anderen Adaptern (ble-gateway)**: Immer nur ein Programm kann gleichzeitig mit einem Bluetooth-Adapter scannen. Wenn andere Adapter ebenfalls Bluetooth benötigen (z. B. victron-ble, mopeka), installieren Sie den Adapter [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway): Er besitzt den Bluetooth-Adapter und teilt die empfangenen Advertisements mit allen angemeldeten Adaptern. Wählen Sie seine Instanz unter **ble-gateway-Instanz** aus.
- **Scan-Server auf einem anderen Computer**: Ein anderer Computer scannt mit seinem eigenen Bluetooth-Adapter und sendet die Advertisements über das Netzwerk, siehe [Scannen auf einem anderen Computer](#scanning-on-another-computer).
- **Keine, nur Werbesendungen von Apps und anderen Adaptern**: Die Instanz scannt sich nicht selbst und zeichnet nur auf, was ihr zugestellt wird, siehe [Werbesendungen von Apps und anderen Adaptern](#advertisements-from-apps-and-other-adapters).

Einstellungen älterer Versionen funktionieren weiterhin: Die Quelle wird aus ihnen abgeleitet. Eine neue Instanz verwendet eine laufende ble-gateway-Instanz desselben Hosts, falls vorhanden.

Wählen Sie unter **Plugins** die Plugins aus, die die Daten Ihrer Geräte dekodieren (siehe unten); sie fügen ihre Dienste selbst hinzu. Einstellungen älterer Versionen listen die Plugins als Text auf: Sie werden einmalig in die Liste übernommen, `mi-flora` wird zu `xiaomi`. Geben Sie unter **Überwachte Dienste** die UUIDs weiterer beworbener Dienste ein, die Sie aufzeichnen möchten (wie in der App nRF Connect angezeigt), oder `*` für alle.

### Geräte

Der Reiter **Geräte** der Einstellungen listet die aufgezeichneten Geräte mit ihrer Signalstärke und ihren Werten auf. Dort können sie umbenannt und gelöscht werden.
**Nach Geräten suchen** empfängt für einige Sekunden alle Geräte in Reichweite - nicht nur die überwachten Dienste - und listet die neuen mit Name, MAC-Adresse, Signalstärke, Diensten, Hersteller und dem Plugin auf, das ihre Daten versteht. Die ausgewählten Geräte werden sofort angelegt; falls nötig, werden ihre Dienste zu den überwachten Diensten hinzugefügt und ihr Plugin wird aktiviert (der Adapter startet dann neu).

### Scannen auf einem anderen Computer

Der Scanprozess des Adapters kann als Server auf einem anderen Computer mit Bluetooth laufen, z. B. einem Raspberry Pi in der Nähe der Geräte. Kopieren Sie [`bin/blerp.js`](https://github.com/iobroker-community-adapters/ioBroker.ble/blob/master/bin/blerp.js) aus diesem Repository auf diesen Computer, installieren Sie daneben die Bluetooth-Bibliothek und starten Sie ihn:

```bash
npm install @stoprocent/noble
node blerp.js --listenPort 8734 --hciDevice 0
```

Wählen Sie anschließend in den Einstellungen **Scan-Server auf einem anderen Computer** und geben Sie dessen Adresse als `host:port` ein, z. B. `192.168.1.20:8734`. Der Adapter sendet die überwachten Dienste und die Firmenkennungen der Plugins, die Herstellerdaten auslesen (z. B. `ruuvi-tag`), an den Server und verbindet sich erneut, wenn die Verbindung abbricht. Server älterer Versionen scannen nur nach den Diensten ihrer Kommandozeile (`-s fe95 ...`) und empfangen keine Geräte, die ausschließlich Herstellerdaten senden; aktualisieren Sie dafür `blerp.js`.

### Werbesendungen von Apps und anderen Adaptern

Apps und andere Adapter können die empfangenen Werbesendungen an den Adapter weiterleiten - unabhängig davon, welche Bluetooth-Quelle ausgewählt ist. So kann ein Telefon oder ein Wandtablet die Geräte in seiner Nähe zu denen hinzufügen, die der Host empfängt. Die App [ioBroker.visu](https://play.google.com/store/apps/details?id=com.iobroker.visu) für Android macht dies mit **Bluetooth an ioBroker.ble weiterleiten** (Einstellungen, Reiter Sonstiges), über den lokalen Web-Adapter und nur, solange sie lokal mit der Installation verbunden ist, niemals über die Cloud.

Die Nachricht lautet `gateway:advertisements`, wie bei ioBroker.ble2, sodass ein Sender beide Adapter bedient:

```js
sendTo('ble.0', 'gateway:advertisements', {
    gatewayId: 'kitchen-tablet', // 1 to 64 letters, digits, "_", "-" or "."
    items: [
        {
            address: 'a4:c1:38:12:34:56',
            rssi: -67,
            addressType: 'public', // optional: "public" | "random"
            connectable: false, // optional
            data: 'AgEGExYaGFY0EjjBpOQIrBEaC1sBBQoLCUFUQ18xMjM0NTY=', // the raw advertisement, base64
        },
    ],
});
// answers { error: null, result: { accepted, rejected } }
```

`data` ist die Werbesendung in der empfangenen Form - ihre AD-Strukturen, optional gefolgt von denen der Scan-Antwort. Der Sender muss daher nicht wissen, was die Plugins daraus lesen. Höchstens 500 Einträge pro Nachricht. Ein Sender wird durch seine Instanz und `gatewayId` identifiziert, z. B. `web.0:kitchen-tablet` für die App, und wird beim Start und beim Ende der Übermittlung im Log genannt. Die überwachten Dienste wählen die Geräte wie bei jeder anderen Quelle aus, und **Nach Geräten suchen** listet auch die übermittelten auf.

## Plugin-System

Der Adapter unterstützt Erweiterungen über Plugins. Diese definieren, welche angebotenen Dienste abgehört werden sollen und wie die Daten übersetzt werden. Die Plugin-Struktur ist in <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/plugin.ts> definiert, und ein Beispiel für ein funktionierendes Plugin finden Sie hier: <https://github.com/AlCalzone/ioBroker.ble/blob/master/src/plugins/_default.ts>

Falls Sie ein Gerät besitzen, das speziell kodierte Informationen über Werbung sendet, können Sie gerne einen Pull Request mit einem neuen Plugin dafür erstellen.

### Unterstützte Plugins

- `"xiaomi"` Alle Xiaomi Bluetooth-Sensoren, einschließlich
  - [Pflanzensensor für Flower Care](https://xiaomi-mi.com/sockets-and-sensors/xiaomi-huahuacaocao-flower-care-smart-monitor/)
  - [Mijia Temperatur- und Feuchtigkeitssensor](https://www.banggood.com/Xiaomi-Mijia-Bluetooth-Thermometer-Hygrometer-with-LCD-Screen-Magnetic-Suction-Wall-Stickers-p-1232396.html?cur_warehouse=USA)
  - [Mückenschutzmittel](https://www.aliexpress.com/item/32883859984.html)
- `"ruuvi-tag"` [Ruuvi Tag](https://tag.ruuvi.com/) Multisensor mit Firmware-Versionen v1 und v2. **Ungetestet, bitte geben Sie Feedback!**
- `"eddystone"`: [Eddystone](https://github.com/google/eddystone)-Beacons (Dienstdaten `feaa`): UID-, URL-, unverschlüsselte TLM- und EID-Frames.
- `"switchbot"`: Temperatur-, Luftfeuchtigkeits- und Batterie-Werbesendungen der SwitchBot-Meter-Familie (`fd3d` oder `0d00`).
- `"mi-scale"`: Xiaomi Mi Scale V1 und V2 (Dienstdaten `181d` und `181b`): Gewicht und ob der Wert stabilisiert ist.
- `"mopeka"`: Mopeka Pro Check LPG-Tanksensoren (Standard-Sensortyp `0x03`). `accelerationX` und `accelerationY` zeigen die vom Beschleunigungssensor gemessene Neigung in g; der Bereich endet bei etwa ±0,125 g (±7 Grad). Welche Achse wohin zeigt, hängt davon ab, wie der Sensor montiert ist.
- `"govee"`: Govee-H5072- und H5075-Thermometer (Temperatur, Luftfeuchtigkeit, Batterie) aus den Herstellerdaten `ec88`.
- `"atc"`: Temperatur, Luftfeuchtigkeit, Batteriestand und Spannung aus unverschlüsselten ATC1441- und PVVX-Custom-Werbesendungen (`181a`).
- `"magicswitchbot"`: Batteriestand und Passwortstatus aus MagicSwitchBot-Werbesendungen (Herstellerdaten, Firmenkennung `0x0502`). Das Gerät lässt sich mit dem Befehl `runMagicSwitchBotAction` schalten, siehe [Geräte steuern](#controlling-devices).
- `"igrill"`: Erkennt das Weber iGrill mini anhand seiner beworbenen 128-Bit-Dienst-UUID. Aktivieren Sie **Erstellung von Geräten ohne beworbene Daten erlauben** und **Neue Geräte akzeptieren**, um die erste Werbesendung aufzuzeichnen. Die Werbesendung liefert nur Identität und RSSI; Temperaturen werden nicht gelesen.
- `"cycling-power"`: Sensoren mit dem Cycling-Power-Dienst (`1818`), siehe [Cycling Power](#cycling-power). Aktivieren Sie **Erstellung von Geräten ohne beworbene Daten erlauben**, wenn der Sensor keine Daten sendet.
- `"parrot"`: Parrot-Flower-Power-Pflanzensensoren, siehe [Parrot Flower Power](#parrot-flower-power). Aktivieren Sie **Erstellung von Geräten ohne beworbene Daten erlauben**, wenn der Sensor keine Daten sendet.
- `"comet-blue"`: Eurotronic-Comet-Blue-Thermostate: Temperaturen auslesen und Sollwerte ändern, siehe [Geräte steuern](#controlling-devices).
- `"bthome"` Sensoren, die das [BTHome](https://bthome.io) -Protokoll verwenden. Dies ist derzeit auf folgende Systeme beschränkt: `v2` Überarbeitung des Protokolls und unterstützt keine verschlüsselten Pakete.
- `"qingping"`: Qingping-Temperatur- und Luftfeuchtigkeitssensoren, die ihre Werte als Dienstdaten mit der UUID `fdcd` senden (Temperatur, Luftfeuchtigkeit, Batterie).

Für Mopeka wählen Sie das Plugin `mopeka` und aktivieren **Neue Geräte akzeptieren**, während der Sensor erkannt wird. Der Sensor sendet nur Hersteller-Daten; das Plugin fordert diese explizit an, daher werden sie auch dann empfangen, wenn die Services gefiltert sind. Viele andere Geräte verwenden dieselbe Firmenkennung (`0x0059`, Nordic Semiconductor); diese werden nicht aufgezeichnet, weil ein Gerät, das den Filter nur über seine Hersteller-Daten passiert, nur von einem Plugin aufgezeichnet wird, das diese versteht. Bei einem Scan-Server auf einem anderen Computer muss dafür `blerp.js` auf dem neuesten Stand sein.

Das Plugin erstellt `levelRaw` (unkalibrierter Ultraschallwert), `temperature` (°C), `batteryVoltage` (V), `battery` (CR2032-Schätzung) und `readingQuality` (0: kein gültiges Echo, 1: niedrig, 2: mittel, 3: hoch). Ein Messwert mit Qualität 0 setzt den Rohwert auf `null` zurück; Batterie und Temperatur werden weiterhin aktualisiert. Die Umrechnung des Rohwerts in Füllstand in Prozent, Volumen oder Gewicht erfordert eine Kalibrierung für den Tank und dessen Inhalt. Das Standard-Layout von Pro Check ist gegen [ESPHome](https://github.com/esphome/esphome/blob/dev/esphome/components/mopeka_pro_check/mopeka_pro_check.cpp) und [mopeka-iot-ble](https://github.com/Bluetooth-Devices/mopeka-iot-ble/blob/main/src/mopeka_iot_ble/parser.py) geprüft. Andere Mopeka-Sensortypen werden von diesem Plugin nicht unterstützt.

Für einen Govee H5072 oder H5075 wählen Sie das Plugin `govee`. Die Thermometer senden ihre Messung als Hersteller-Daten mit der Firmenkennung `0xec88`, gefolgt von einem Apple-iBeacon-Block, der keine Sensorwerte enthält. Das Plugin fordert diese Hersteller-Daten explizit an. Solange das Plugin aktiviert ist, meldet der Scan die Advertisements und Scan-Responses aller Geräte getrennt (`NOBLE_REPORT_ALL_HCI_EVENTS` von noble), auch wenn alle Services überwacht werden, sodass die iBeacon-Scan-Response die Messung nicht ersetzen kann. Ein Scan-Server auf einem anderen Computer benötigt dafür einen aktuellen `blerp.js`. Scanner, die nur den letzten Hersteller-Block liefern (z. B. einige andere Bluetooth-Backends), können die Messung nicht bereitstellen.

Bei der pvvx-Firmware wählen Sie in den Firmware-Einstellungen **ATC1441** oder **PVVX (Custom)** und wählen das Plugin `atc`. Diese Formate übertragen Temperatur, Luftfeuchtigkeit und Batterie im selben Paket. Der Scanner muss die Bluetooth-MAC-Adresse bereitstellen und die Service-Daten `181a` weiterleiten. Das Plugin `xiaomi` bleibt für den MiBeacon-Modus verfügbar, in dem ein Batteriepaket getrennt von Temperatur und Luftfeuchtigkeit eintreffen kann.

#### Verschlüsselte Xiaomi-MiBeacon-Geräte

Um authentifizierte Xiaomi-MiBeacon-v4- oder v5-Advertisements zu lesen, wählen Sie das Plugin **Xiaomi** und geben in den Einstellungen des Geräts (Zahnrad-Symbol im Reiter **Geräte**) den 32-stelligen hexadezimalen Bindkey ein. Verwenden Sie den Bindkey, der beim Koppeln oder Konfigurieren des Sensors vergeben wurde. Der Bindkey wird verschlüsselt im Geräte-Objekt gespeichert. Ohne Bindkey werden verschlüsselte Advertisements ignoriert. In den Einstellungen früherer Versionen eingegebene Bindkeys werden zu den Geräten verschoben.

Für Thermometer, die MiBeacon v2 oder v3 senden, geben Sie den 24-stelligen Xiaomi-Bindkey ein. Diese Firmware-Versionen senden die Messwerte verschlüsselt, jedoch ohne Authentifizierungs-Tag, daher prüft der Adapter nur die Struktur des Pakets und akzeptiert ausschließlich Temperatur-, Luftfeuchtigkeits- und Batteriewerte innerhalb ihrer üblichen Bereiche. Kontakt- und andere Ereignisse werden aus v2- und v3-Frames nicht dekodiert; Ausnahme sind die Tastenereignisse der Yeelight-Dimmer (siehe unten).

Der Xiaomi Door and Window Sensor 2 (MCCGQ02HL) veröffentlicht `contactOpen` und `doorLeftOpen` aus seinen Kontaktereignissen. Er sendet diese verschlüsselt und benötigt daher seinen Bindkey. Ein Paket, das nur den Status enthält, enthält nicht den Türzustand.

Die Yeelight-Dimmer YLKG07YL und YLKG08YL veröffentlichen Tastendrücke und Drehungen als `dimmerAction`; Drehungen setzen außerdem `dimmerSteps`. Geben Sie den hexadezimalen Bindkey des Geräts ein: den 24-stelligen Schlüssel für die ursprünglichen MiBeacon-v3-Dimmer. Neuere Dimmer YLYKQ-0004 und YLYKQ-0005 senden authentifizierte MiBeacon-v5-Frames und akzeptieren entweder einen 32-stelligen oder einen 24-stelligen Schlüssel, den der Adapter für v5 erweitert.

#### Geräte, die nicht mehr empfangen werden

Der Datenpunkt `rssi` behält den letzten Wert, wenn ein Gerät nicht mehr vorhanden ist. Mit der Einstellung **RSSI nach Inaktivität zurücksetzen \[s]** wird er auf 0 gesetzt, wenn von dem Gerät für diese Zeit nichts empfangen wurde. Das nächste Advertisement schreibt die Signalstärke sofort wieder. Wählen Sie eine Zeit, die deutlich länger ist als das Intervall, in dem das Gerät sendet.

#### Anwesenheitserkennung

Im Reiter **Geräte** öffnet das Zahnrad-Symbol eines Geräts dessen Einstellungen. Ist **Anwesenheitserkennung** aktiviert, erhält das Gerät den Datenpunkt `present`. Jedes empfangene Paket erhöht einen Zähler um eins, der Zähler sinkt wieder, solange nichts empfangen wird. Das Gerät gilt als anwesend, sobald der Zähler **Pakete bis Anwesenheit** (Standard 3) erreicht, und als abwesend, wenn der Zähler auf null gesunken ist, spätestens jedoch **Zeit ohne Pakete bis Abwesenheit** (Standard 60 s) nach dem letzten Paket. Wählen Sie Werte, die zur Sendehäufigkeit Ihres Geräts passen. Nach einem Neustart des Adapters startet jedes Gerät als abwesend.

#### Batterie des Mi Flora

Der Pflanzensensor sendet seinen Batteriestand nicht, der Adapter muss sich mit ihm verbinden. Aktivieren Sie **Batterie einmal täglich auslesen** in den Einstellungen des Geräts (Zahnrad-Symbol im Reiter **Geräte**). Der Datenpunkt `battery` wird dann einmal täglich aktualisiert, solange der Sensor empfangen wird; nach einem fehlgeschlagenen Versuch versucht der Adapter es nach 15 Minuten erneut. Dies erfordert die Bluetooth-Quelle ble-gateway.

#### Stromzyklus

Leistungssensoren (Kurbelarme, Pedale, Smart-Trainer) senden ihre Werte nur über eine Verbindung. Wählen Sie das Plugin **Cycling Power**, zeichnen Sie den Sensor auf und aktivieren Sie in dessen Einstellungen (Zahnradsymbol im Tab **Devices**) die Option **Measure cycling power**. Solange der Sensor empfangen wird, verbindet sich der Adapter und schreibt die momentane Leistung in `cyclingPower`. Nach 10 s ohne Wert trennt er die Verbindung. Dafür wird die Bluetooth-Quelle ble-gateway benötigt.

#### Parrot Flower Power

Der Sensor gibt seine Werte nur über eine Verbindung heraus. Wählen Sie das Plugin **Parrot Flower Power**, zeichnen Sie den Sensor auf und aktivieren Sie in dessen Einstellungen (Zahnradsymbol im Tab **Devices**) die Option **Read values every 15 minutes**. Der Adapter schreibt dann `moisture`, `temperature`, `sunlight` (tägliches Lichtintegral) und `battery`; nach einem fehlgeschlagenen Versuch wiederholt er ihn nach 5 Minuten. Dafür wird die Bluetooth-Quelle ble-gateway benötigt.

#### Alte Geräte löschen

Im Tab **Devices** entfernt **Delete old devices** alle Geräte, von denen seit einer bestimmten Anzahl von Tagen (Standard 30) keine Meldung mehr eingegangen ist, nach einer Sicherheitsabfrage. Geräte, die einem Raum, einer Funktion oder einem anderen Enum zugeordnet sind, sowie Geräte, deren Datenpunkte Einstellungen eines anderen Adapters besitzen (z. B. history), bleiben erhalten. Ein Gerät, das nur umbenannt wurde, bleibt nicht erhalten.

#### Uhr des LYWSD02

Die Uhr kann von Hand gestellt werden (siehe [Geräte steuern](#controlling-devices)) oder automatisch einmal am Tag: Aktivieren Sie **Uhr automatisch stellen** in den Einstellungen des Geräts (Zahnradsymbol im Reiter **Geräte**). Der Adapter stellt die Uhr auf die Zeit seines Hosts, wenn die Uhr empfangen wird, und erneut, wenn die Sommerzeit beginnt oder endet. Schlägt das fehl, versucht er es nach 15 Minuten erneut und speichert die Zeit in `lastTimeSync`. Die Uhr unterstützt nur Zeitzonen mit einer ganzen Anzahl von Stunden. Bei anderen Zeitzonen protokolliert der Adapter eine Warnung und stellt keine Verbindung her. Die Einstellung erscheint bei Geräten, die anhand ihrer Daten als LYWSD02 erkannt wurden. Dafür werden das Plugin **Xiaomi** und die Bluetooth-Quelle ble-gateway benötigt.

#### Uhr von Thermometern mit pvvx-Firmware

Die Option **Uhr automatisch stellen** ist auch für Thermometer mit der [pvvx-Firmware](https://github.com/pvvx/ATC_MiThermometer) verfügbar, bei Modellen, die die Uhrzeit anzeigen können. Der Adapter prüft die Firmware über die Verbindung, stellt die lokale Zeit seines Hosts ein und speichert sie in `lastTimeSync`. Das Thermometer kennt keine Zeitzonen. Beginnt oder endet die Sommerzeit, wird die Uhr erneut gestellt, sobald das Thermometer empfangen wird. Benötigt wird die Bluetooth-Quelle ble-gateway, und ein Thermometer mit PIN-Code ist nicht erreichbar.

Die Einstellung erscheint bei Geräten des Plugins `atc` sowie bei Geräten des Plugins **BTHome**, die den Standardnamen der Firmware senden (z. B. `ATC_123456` mit dem Ende der MAC-Adresse). Bei einem umbenannten Thermometer, das BTHome sendet, oder im MiBeacon-Modus erscheint sie nicht. Stellen Sie in diesem Fall auf **PVVX (Custom)** um und wählen Sie das Plugin `atc`, bis das Gerät einmal empfangen wurde.

#### Geräte steuern

Einige Plugins können Geräte steuern. Sie verbinden sich über den Adapter [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) mit dem Gerät, daher muss die Bluetooth-Quelle auf **Shared with other adapters (ble-gateway)** eingestellt sein. ble-gateway verbindet sich mit dem Bluetooth-Adapter seines Hosts oder mit einem entfernten Funkmodul, das Verbindungen unterstützt. Die Befehle antworten mit `{ result }` oder `{ error }`.

**SwitchBot Bot** (Plugin `switchbot`):

```js
sendTo('ble.0', 'switchBot', { address: 'AA:BB:CC:11:22:33', action: 'press' }, answer => {
    log(JSON.stringify(answer)); // { result: { action: 'press' } } or { error: '...' }
});
```

Die Aktionen sind `press`, `on`, `off` und `stop`. Bots, die mit einem Passwort geschützt sind, werden nicht unterstützt.

**LYWSD02-Uhr** (Plugin `xiaomi`):

```js
sendTo('ble.0', 'syncLywsd02Clock', { address: 'AA:BB:CC:11:22:33' }, answer => {
    log(JSON.stringify(answer)); // { result: { time: 1767323045000 } } or { error: '...' }
});
```

Stellt die Uhr eines Xiaomi LYWSD02 mit Werkseinstellungs-Firmware auf die Zeit und Zeitzone des ioBroker-Hosts ein. Zeitzonen mit halben Stunden werden vom Gerät nicht unterstützt. Der Adapter führt dies nicht selbstständig aus; rufen Sie es aus einem Skript mit einem Zeitplan auf, zum Beispiel einmal täglich.
**Comet Blue Thermostate** (Plugin `comet-blue`):

```js
sendTo('ble.0', 'readCometBlue', { address: 'AA:BB:CC:11:22:33', pin: '0' }, answer => {
    log(JSON.stringify(answer)); // { result: { temperature: 21.5, manualSetpoint: 18, ecoSetpoint: 17, comfortSetpoint: 20, battery: 77 } }
});
sendTo('ble.0', 'setCometBlueSetpoints', { address: 'AA:BB:CC:11:22:33', pin: '0', manualSetpoint: 20.5 });
```

`pin` ist die PIN des Thermostats als Zeichenkette (`'0'`, falls keine gesetzt wurde). Die Solltemperaturen `manualSetpoint`, `ecoSetpoint` und `comfortSetpoint` akzeptieren Werte von 8 bis 28 °C in Schritten von 0,5; nur die angegebenen werden geändert. Die Werte werden bei Bedarf gelesen und nicht in Datenpunkten gespeichert.

**MagicSwitchBot** (Plugin `magicswitchbot`):

```js
sendTo('ble.0', 'runMagicSwitchBotAction', { address: 'AA:BB:CC:11:22:33', action: 'push', pin: '123456' }, answer => {
    log(JSON.stringify(answer)); // { result: { action: 'push' } } or { error: '...' }
});
```

Die Aktionen sind `on`, `off` und `push`. `pin` ist die sechsstellige PIN des Geräts; lassen Sie sie weg, wenn keine PIN gesetzt ist. Die Antwort erfolgt, sobald das Gerät die Aktion angenommen hat. Befehle für dasselbe Gerät werden nacheinander ausgeführt.

#### Verschlüsselte BTHome-Geräte

Um verschlüsselte BTHome-v2-Advertisements auszulesen, wählen Sie das Plugin **BTHome** und geben Sie den Bindkey in den Einstellungen des Geräts ein (Zahnradsymbol im Tab **Devices**). Der Bindkey besteht aus 32 hexadezimalen Ziffern und kann auch in der UUID-Schreibweise eingegeben werden, die in BTHome-Werkzeugen verwendet wird. Der Bindkey wird verschlüsselt im Geräteobjekt gespeichert. Bindkeys, die in den Einstellungen früherer Versionen eingegeben wurden, werden in die Geräte verschoben.

Der Adapter authentifiziert jedes Paket (AES-128-CCM, siehe die [BTHome-Spezifikation](https://bthome.io/encryption/)) und akzeptiert nur Pakete mit einem höheren Zähler als dem letzten. Der Zähler wird im Speicher gehalten und beginnt nach einem Neustart von vorn. Geräte ohne Bindkey senden weiterhin unverschlüsselte Daten wie bisher. Bei einem Gerät mit Bindkey werden unverschlüsselte und nicht authentifizierte Pakete ignoriert. Der Scanner muss die echte Bluetooth-MAC-Adresse des Geräts liefern.

#### Xiaomi LYWSD03MMC Temperatur- und Luftfeuchtesensor

Die Werkseitige Firmware sendet verschlüsselte Xiaomi-Messwerte. Für passive Messwerte ohne Bindkey flashen Sie die benutzerdefinierte Firmware [ATC\_MiThermometer](https://github.com/pvvx/ATC_MiThermometer) und konfigurieren Sie sie so, dass sie unverschlüsseltes BTHome v2 sendet.

1. Vergleichen Sie die Hardware-Revision des Sensors mit der Geräteliste des Projekts ATC\_MiThermometer. Folgen Sie dessen Anleitung für diese Revision, einschließlich etwaiger Sonderschritte für das erste Update.
2. Öffnen Sie bei einem Gerät mit Bluetooth den [TelinkMiFlasher](https://pvvx.github.io/ATC_MiThermometer/TelinkMiFlasher.html) in einem Browser, der Web Bluetooth unterstützt. Verbinden Sie sich mit dem Thermometer und folgen Sie der [Anleitung zur Firmware-Aktualisierung](https://github.com/pvvx/ATC_MiThermometer#flashing-or-updating-the-firmware-ota).
3. Verbinden Sie sich im Flasher erneut, nachdem der Sensor neu gestartet wurde. Stellen Sie den Advertising-Typ auf **BTHome v2**, lassen Sie die Verschlüsselung des Advertisings deaktiviert und speichern Sie die Einstellungen.
4. Wählen Sie in den Einstellungen der Instanz das Plugin **BTHome** und speichern Sie. Aktivieren Sie **Accept new devices** (oder verwenden Sie **Scan for devices** im Tab Devices) und warten Sie auf die nächste Advertisement-Meldung des Sensors. Der Adapter legt die Datenpunkte für Temperatur, Luftfeuchtigkeit und Batterie unter der Bluetooth-Adresse des Sensors an.

Halten Sie den Sensor während der Aufzeichnung in der Nähe des Scanners.

## Credits

Dieser Adapter wäre ohne die großartige Arbeit von @AlCalzone (<https://github.com/alcalzone>) nicht möglich gewesen, der die früheren Versionen dieses Adapters erstellt hat.

## Changelog
<!--
	Placeholder for next release:
	### __WORK IN PROGRESS__
-->
### __WORK IN PROGRESS__
- (SimonFischer04) The clock of thermometers with pvvx firmware can be set automatically once a day, switched on per device. This clock and the one of the LYWSD02 are also set when daylight saving time begins or ends
- (SimonFischer04) The clock of the LYWSD02 can be set automatically once a day, switched on per device
- (SimonFischer04) Removed the setting **Further plugins**: all plugins are in the list, `mi-flora` became `xiaomi`
- (SimonFischer04) `info.driverState` shows `driverError` when the Bluetooth driver cannot be loaded, and the log names Node.js version and platform
- (SimonFischer04) Added the plugin `cycling-power`: instantaneous power of cycling power sensors through ble-gateway (#376)
- (SimonFischer04) Added the plugin `parrot`: values of the Parrot Flower Power through ble-gateway (#53)
- (SimonFischer04) Delete devices that were not received for a long time, in the tab **Devices** (#306)
- (SimonFischer04) The message `The value of "offset" is out of range` of the Bluetooth library is logged as debug instead of error (#697)
- (SimonFischer04) Bindkeys of Xiaomi and BTHome sensors are set per device in the tab **Devices**; entries of the former tables are taken over
- (SimonFischer04) Read the battery of the Mi Flora plant sensor through ble-gateway, switched on per device (#106)
- (SimonFischer04) Optional reset of the RSSI to 0 for devices that are no longer received (#757)
- (SimonFischer04) Presence detection per device, set up in the tab **Devices**: state `present` (#29)
- (SimonFischer04) `xiaomi`: set the clock of the LYWSD02 through ble-gateway (`syncLywsd02Clock`) (#259)
- (SimonFischer04) Added the plugin `comet-blue`: read and set the temperatures of Comet Blue thermostats through ble-gateway (#21)
- (SimonFischer04) `mopeka`: tilt of the sensor (`accelerationX`, `accelerationY`) (#890)
- (SimonFischer04) `switchbot` controls the SwitchBot Bot through ble-gateway (`switchBot`: press, on, off, stop) (#366)

### 1.3.0 (2026-12-18)
- (SimonFischer04) Plugins can offer commands that control devices through ble-gateway; `magicswitchbot` switches the MagicSwitchBot (`runMagicSwitchBotAction`: on, off, push) (#533)

### 1.2.0 (2026-12-17)
- (SimonFischer04) Xiaomi: soil moisture values above 100 % (faulty readings of the Flower Care) are ignored and no longer overwrite the last valid value (#395)
- (GermanBluefox) A device that passes the service filter only through its manufacturer data is recorded only by a plugin that understands it, not as raw data by the default plugin
- (SimonFischer04) Added the plugin `mopeka` for Mopeka Pro Check LPG tank sensors (raw level, temperature, battery) (#890)
- (SimonFischer04) Added the plugin `govee` for the Govee thermometers H5072 and H5075 (temperature, humidity, battery); while the plugin is enabled, the scan reports advertisements and scan responses separately, so their manufacturer data is kept when a scan response with iBeacon data follows (#862)
- (SimonFischer04) Xiaomi: a status-only or incomplete frame no longer hides the following measurements of the same device for an hour, e.g. the MiBeacon mode of the pvvx firmware; a device stays recognized for an hour after its last valid event (#750)
- (SimonFischer04) Added the plugin `atc` for thermometers with the ATC1441 or PVVX Custom format of the pvvx firmware (temperature, humidity, battery, battery voltage) (#750)
- (SimonFischer04) Added the plugin `magicswitchbot` for MagicSwitchBot devices: battery level and password status from the advertisements (#533)
- (SimonFischer04) Xiaomi: button and rotation events of the Yeelight YLKG07YL and YLKG08YL dimmers (`dimmerAction`, `dimmerSteps`), including short 24-digit bindkeys for MiBeacon v5 (#52)
- (SimonFischer04) Added the plugin `igrill`: the Weber iGrill mini is recognized by its advertised service (temperatures are not read yet) (#165)
- (SimonFischer04) Xiaomi: thermometers that send encrypted MiBeacon v2 or v3 (24-digit bindkey) are decoded: temperature, humidity and battery (#371)
- (SimonFischer04) BTHome: encrypted BTHome v2 advertisements are decoded with a bindkey per device (setting **BTHome bindkeys**)
- (SimonFischer04) Plugins can ask for the manufacturer data of a company identifier although services are monitored (local scan, scan server, ble-gateway and pushed advertisements); the Ruuvi Tag formats 3 and 5, which carry no service, are received again, and a valid frame is no longer hidden by an earlier unrelated frame of the same device (#377)
- (SimonFischer04) Xiaomi: authenticated MiBeacon v4 and v5 advertisements are decoded with a bindkey per device (setting **Xiaomi MiBeacon bindkeys**); the Xiaomi Door and Window Sensor 2 reports `contactOpen` and `doorLeftOpen` (#459, #371)
- (SimonFischer04) Xiaomi: advertisements with optional I/O capabilities (e.g. the LYWSD02) are decoded correctly, truncated advertisements no longer produce partial values (#365)
- (SimonFischer04) Xiaomi: when a scan result contains several MiBeacon frames, the latest value of each measurement is used (#518)
- (SimonFischer04) The compiled `build/` directory is no longer tracked in Git (`common.nogit` is set); build from source with `npm ci` and `npm run build`
- (SimonFischer04) Added the plugin `eddystone` for Eddystone beacons (UID, URL, TLM and EID frames) (#655)
- (SimonFischer04) Added the plugin `switchbot` for SwitchBot Meter thermometers (temperature, humidity, battery) (#694)
- (SimonFischer04) Added the plugin `mi-scale` for the Xiaomi Mi Scale V1 and V2 (#148, #398)
- (SimonFischer04) Documented how to set up the Xiaomi LYWSD03MMC with the ATC_MiThermometer firmware and BTHome v2

### 1.1.0 (2026-12-16)
- (GermanBluefox) Apps and other adapters can deliver BLE advertisements via `sendTo` (`gateway:advertisements`, the message of ble2), in addition to the Bluetooth source; the ioBroker.visu app for Android does it while it is connected locally
- (GermanBluefox) New Bluetooth source "None": the instance records only advertisements that apps and other adapters deliver
- (XHunter74) Added the plugin `qingping` for Qingping temperature and humidity sensors
- (GermanBluefox) BTHome: the object IDs 0x55 to 0x67 are read (e.g. signed counts, power and current, direction, precipitation, light level, volume storage), as well as the button events `hold_press` and `hold_release` (#875)
- (GermanBluefox) BTHome: an unknown object ID no longer discards the whole advertisement; the values before it are recorded
- (GermanBluefox) BTHome: states with spaces or brackets in their name (e.g. `distance_mm`, `uv_index`, `battery_charging`) get their values now; the empty old states (e.g. `distance (mm)`) can be deleted
- (GermanBluefox) BTHome: values are rounded to the precision of the protocol (25.06 instead of 25.060000000000002)
- (GermanBluefox) Xiaomi: the mosquito repellent reports whether it is switched on (`switch`) and what is left of its tablet (`consumable`); the old states `unknown_0x1012` and `unknown_0x1013` can be deleted (#754)

### 1.0.0 (2026-12-11)
- (copilot) Adapter requires js-controller >= 7.2.5 now
- (copilot) Adapter requires admin >= 8.3.5 now
- (copilot) Adapter requires Node.js >= 22.19.0 now
- (mcm1957) Adapter has been migrated to iobroker-community-adapters organisation
- (GermanBluefox) Fixed issues reported by repository checker (#988)
- (GermanBluefox) The advertisements can be received through the [ble-gateway](https://github.com/ioBroker/ioBroker.ble-gateway) adapter, so the bluetooth adapter can be shared with other adapters
- (GermanBluefox) The used Bluetooth adapter (HCI device) is reported to js-controller 8, which warns when it is used twice
- (GermanBluefox) The settings page uses JSON config now; the React page and its dependencies were removed
- (GermanBluefox) Updated dependencies, among them @stoprocent/noble 2, yargs 18, ESLint 10 and TypeScript 6
- (GermanBluefox) The settings start with the Bluetooth source (this host, ble-gateway or a scan server on another computer) and show only the fields it needs
- (GermanBluefox) The Bluetooth adapter is selected from a list with its name, MAC address and bus, and is stored by its MAC address
- (GermanBluefox) The plugins are selected from a list that tells which devices they understand; further ones can be entered as text
- (GermanBluefox) New tab "Devices": lists the recorded devices and scans for new ones in range, which can be added with one click
- (GermanBluefox) The connection to the scan server on another computer is restored after it was lost, and the server scans for the monitored services of the adapter

### 0.14.1 (2025-02-09)
* Fixed compatibility issues with newer OS and Node.js versions (#874)

## License
The MIT License (MIT)

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2017-2025 AlCalzone <d.griesel@gmx.net>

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